// Viviendas (A3): una baldosa de vivienda = un lote de borde a borde con 6-8 casas formales o 9-12 ranchos informales, según CAL.casas.
// Qué casa va en cada región lo dice su clima (game/clima.js) y la dibuja casas.js.
// INV: el contenido sale de cambios.viviendas (Ocupacion.placeHouses): se compara por tile.idx; la que sale se hunde
//      400 ms y la que entra sube 600 ms; al cambiar la informalidad se hunde 300 y sube 500 (como los edificios).
// INV: las casas de familias en paro (house.unemployed) quedan a oscuras de noche (bandera B de color; ver materiales.js).
// INV: comparte lotes y picking con edificios.js a través de ciudad(ctx): cero llamadas de dibujo propias.
// INV: cada casa es su propio Grupo y entra/sale con escala UNIFORME desde su centro y con retraso propio. Escalar solo en y
//      dejaba el techo de zinc tendido como una losa gris con rayas en el lote (parecía suciedad, no una casa).
// INV: toda cadena de animación (sale → alta de la variante) se calcula desde el t1 del evento, no desde el reloj del
//      cuadro: con ?congelar el reloj no avanza y un `nace = now` dejaría la casa en escala 0 para siempre.
import * as THREE from 'three';
import { MEDIO, LOTE, clamp, lerp, facil, hash } from './comun.js';
import { ciudad, registrar, olvidar, colorConBanderas, animarCiudad, encolar } from './materiales.js';
import { casaDe, zonaDe } from '../clima.js';
import { SUELO, pintor, ponerCasa } from './casas.js';

const TOP = 0.012;

const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4();
function pz(g, lote, x, y, z, w, h, d, color, ry = 0, rx = 0, rz = 0) {
  _e.set(rx, ry, rz); _q.setFromEuler(_e);
  const local = new THREE.Matrix4().compose(_v.set(x, y, z), _q, _s.set(w, h, d));
  const c = color?.isColor ? color.clone() : new THREE.Color(color);
  const id = lote.poner(_m.multiplyMatrices(g.base, local), c);
  const p = { lote, id, local, color: c };
  g.piezas.push(p);
  return p;
}
const baseDe = (x, y, z, sy, out = new THREE.Matrix4()) => out.compose(_v.set(x, y, z), _q.identity(), _s.set(1, sy, 1));
const baseU = (x, y, z, k, out = new THREE.Matrix4()) => out.compose(_v.set(x, y, z), _q.identity(), _s.set(k, k, k));

export function crearViviendas(ctx) {
  const { kit, relieve, CAL } = ctx;
  const R = ciudad(ctx), { L } = R;
  const prueba = !!ctx.opciones?.prueba;
  const tiles = new Map();   // idx → { h, x, z, y0, lote, casas: [{ g, x, z, ret }], muros: [{ p, base }], estado, t1, nace, luego }
  const pr = { kl: 1 };

  function caidaLote(x, z, y0) {
    let mn = y0; const m = LOTE / 2 + 0.02;
    for (const [a, b] of [[-m, -m], [m, -m], [-m, m], [m, m], [0, -m], [0, m], [-m, 0], [m, 0]]) mn = Math.min(mn, relieve.alturaEn(x + a, z + b));
    return y0 - mn;
  }
  // Lote: sube/baja en y. Casa: escala uniforme con retraso propio (ret en 0..1 reparte la entrada en el 45 % inicial).
  const pose = (r, now) => {
    pr.kl = 1;
    if (r.estado === 'entra') { const e = now - r.nace; pr.kl = e <= 0 ? 0.001 : Math.max(0.001, facil.salida(e / 250)); }
    else if (r.estado === 'sale') pr.kl = Math.max(0.001, 1 - facil.entradaSalida((now - r.t1) / r.durSale));
    return pr;
  };
  const kCasa = (r, c, now) => {
    if (r.estado === 'entra') { const d = r.durEntra ?? 600, e = (now - r.nace - c.ret * 0.45 * d) / (0.55 * d); return Math.max(0.001, facil.rebote(e, 1.05)); }
    if (r.estado === 'sale') { const d = r.durSale, e = (now - r.t1 - c.ret * 0.45 * d) / (0.55 * d); return Math.max(0.001, 1 - facil.entradaSalida(e)); }
    return 1;
  };
  const poner = (r, p, now) => {
    if (!r.lote) return;   // INV: levantar() va en la cola de materiales (encolar); hasta entonces la baldosa existe sin piezas
    r.lote.ponerBase(baseDe(r.x, r.y0, r.z, p.kl, _m));
    for (const c of r.casas) c.g.ponerBase(baseU(r.x + c.x, r.y0, r.z + c.z, kCasa(r, c, now), _m));
  };

  function oscurecer(r, oscura) {
    r.oscura = oscura;
    for (const m of r.muros) {
      const c = oscura ? colorConBanderas(m.base, { oscura: true }) : m.base.clone();
      m.p.color.copy(c); m.p.lote.color(m.p.id, c);
    }
  }

  function levantar(r, now) {
    const h = r.h, t = h.tile, inf = !!h.informal;
    r.y0 = relieve.alturaLote(t);
    const p = pose(r, now);
    r.lote = kit.grupo(baseDe(r.x, r.y0, r.z, p.kl));
    r.casas = []; r.muros = [];
    pz(r.lote, inf ? L.loteI : L.loteF, 0, 0, 0, LOTE, TOP, LOTE, SUELO[zonaDe(t)][inf ? 0 : 1]);
    const caida = caidaLote(r.x, r.z, r.y0);
    if (caida > 0.012) pz(r.lote, L.tal, 0, -(caida + 0.04), 0, LOTE * 1.1, caida + 0.04 + 0.004, LOTE * 1.1, inf ? '#8a6f50' : '#8c867a');
    const [mn, mx] = CAL.casas;
    const celdas = inf ? 12 : 9, cols = inf ? 4 : 3;
    const n = Math.min(celdas, Math.round(inf ? lerp(mx - 3, mx, hash(t.i, t.j, 5)) : lerp(mn - 1, mn + 1, hash(t.i, t.j, 5))));
    const orden = Array.from({ length: celdas }, (_, k) => k).sort((a, b) => hash(t.i, t.j, 100 + a) - hash(t.i, t.j, 100 + b));
    for (let k = 0; k < n; k++) {
      const c = orden[k], ci = c % cols, cj = Math.floor(c / cols);
      const x = (ci - (cols - 1) / 2) * (inf ? 0.2 : 0.27) + (hash(t.i, t.j, 200 + c) - 0.5) * 0.03;
      const z = (cj - 1) * 0.27 + (hash(t.i, t.j, 300 + c) - 0.5) * 0.03;
      // La casa es su propio Grupo con origen en su centro: sus piezas van en coordenadas locales (0, TOP, 0).
      const casa = { g: kit.grupo(baseU(r.x + x, r.y0, r.z + z, 1)), x, z, ret: hash(t.i, t.j, 1000 + c) };
      r.casas.push(casa);
      // La misma casa que se ve por dentro del barrio, a la escala de estas celdas, que son más grandes.
      ponerCasa(pintor(casa.g, 0, TOP, 0, hash(t.i, t.j, 400 + c) < 0.5 ? 1 : 0, inf ? 1.45 : 1.75, 1.25), L, casaDe(t, c, inf), (n) => hash(t.i, t.j, 1300 + 100 * n + c), false, (p) => r.muros.push({ p, base: p.color.clone() }));
    }
    r.oscura = false;
    if (h.unemployed) oscurecer(r, true);
    registrar(R, r.lote, h.tile.idx); for (const c of r.casas) registrar(R, c.g, h.tile.idx);
    poner(r, p, now);
  }
  function soltar(r) { r.gen = (r.gen ?? 0) + 1; for (const g of [r.lote, ...(r.casas ?? []).map((c) => c.g)]) if (g) { olvidar(R, g); g.quitar(); } r.lote = null; r.casas = []; r.muros = []; }

  const retraso = (tile, region) => {
    const cap = ctx.map.capitals?.[region] ?? ctx.map.capitals?.andina;
    return cap ? clamp(Math.hypot(tile.i - cap.i, tile.j - cap.j) / 12) * 1100 : 0;
  };
  // `ya` = aparece hecha (primer sync de una prueba); `reveal` = ola desde la capital (partida nueva); si no, sube 600 ms.
  function alta(h, now, { reveal = false, ya = false, dur = 600 } = {}) {
    const t = h.tile;
    const r = { h, idx: t.idx, x: t.i - MEDIO, z: t.j - MEDIO, estado: ya ? 'estable' : 'entra', nace: reveal ? now + retraso(t, h.region) : now, durEntra: reveal ? 700 : dur };
    tiles.set(t.idx, r);
    r.lote = null; r.casas = []; r.muros = [];
    encolar(R, r, (ahora) => levantar(r, ahora));   // TRAMPA: levantar() de ~300 baldosas en un solo sync costaba 6-12 ms; la cola reparte 3 ms por cuadro
  }

  const api = {
    aplicar(c) {
      if (c.reset) { for (const r of tiles.values()) soltar(r); tiles.clear(); }
      const reveal = !!c.reset && !prueba;
      const dentro = c.oc?.fijas?.dentro;   // en «en el terreno» los barrios los dibuja interior.js
      const nuevas = new Map((c.viviendas ?? []).filter((h) => !dentro?.has(h.tile.idx)).map((h) => [h.tile.idx, h]));
      for (const [idx, r] of [...tiles]) {
        const h = nuevas.get(idx);
        if (!h) { if (r.estado !== 'sale') { r.estado = 'sale'; r.t1 = c.now; r.durSale = 400; r.luego = null; } continue; }
        if (!!h.informal !== !!r.h.informal) { r.estado = 'sale'; r.t1 = c.now; r.durSale = 300; r.luego = h; continue; }
        if (r.estado === 'sale' && r.luego == null) { soltar(r); tiles.delete(idx); continue; }   // volvió antes de irse: se rehace
        r.h = h;
        if (h.unemployed !== r.oscura && r.muros.length) oscurecer(r, !!h.unemployed);
      }
      const altas = [...nuevas].filter(([idx]) => !tiles.has(idx));
      if (reveal) altas.sort(([, a], [, b]) => retraso(a.tile, a.region) - retraso(b.tile, b.region));   // la cola es FIFO: se construye en el orden de la ola
      for (const [, h] of altas) alta(h, c.now, { reveal, ya: !!c.reset && prueba });
    },
    actualizar(cuadro) {
      const now = cuadro.now;
      animarCiudad(ctx, cuadro);
      for (const [idx, r] of tiles) {
        if (r.estado === 'entra') {
          poner(r, pose(r, now), now);
          if (now - r.nace >= Math.max(600, r.durEntra ?? 600)) { r.estado = 'estable'; poner(r, pose(r, now), now); }
        } else if (r.estado === 'sale') {
          poner(r, pose(r, now), now);
          if (now - r.t1 >= r.durSale) {
            const luego = r.luego;
            soltar(r); tiles.delete(idx);
            if (luego) alta(luego, r.t1 + r.durSale, { dur: 500 });   // variante: sube 500 ms con el tipo nuevo (desde el t1, no desde `now`)
          }
        }
      }
    },
    cuantas() { return tiles.size; },
    estados() { const o = {}; for (const r of tiles.values()) o[r.estado] = (o[r.estado] ?? 0) + 1; return o; },
    dispose() { for (const r of tiles.values()) soltar(r); tiles.clear(); },
  };
  ctx.servicios.viviendas = api;
  return api;
}
