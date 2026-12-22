// Las baldosas por dentro, en «en el terreno»: 8 × 8 lotes con casas, calles y obras pequeñas (src/toque/interior.js).
// INV: el contenido sale de cambios.oc.fijas.dentro (idx → interior) y viviendas.js deja de dibujar esas baldosas; sin fijas (las demás
//      partidas) no dibuja nada.
// INV: la tubería va enterrada: solo se ve en la baldosa que se mira por dentro y con esa herramienta en la mano (mirar), y en gris el tramo que no llega a la entrada.
// INV: una baldosa se rehace entera cuando cambia su firma; comparte lotes y selección con edificios.js a través de ciudad(ctx).
import * as THREE from 'three';
import { LOTE, PALETA, PISO, clamp, facil, hash } from './comun.js';
import { ciudad, registrar, olvidar, colorConBanderas, TANQUE } from './materiales.js';
import { CHICAS, N, PASO, conectados, posDe, vecinos } from '../../toque/interior.js';

const T0 = 0.013, MS = 700;
const BLANCO = '#f2f4f5', ROJO = '#d8323f', AZUL = '#2f6fd0', AGUA = '#2aa9ea', PASTO = '#5f9e3f', GRIS = '#8c9096', ASFALTO = '#77746f', AMARILLO = '#ffc23d', MADERA = '#8a5a34', LADRILLO = '#c96f43';
const MUROS_RANCHO = ['#a9825a', '#9a7450', '#b08d68', '#7fa3b0', '#a88f6a'], PASTEL = PALETA.suelo.paredesPastel;

const arbol = (p, L, x, z, h) => { p(L.met, x, T0, z, 0.007, h * 0.5, 0.007, '#6b4a2e'); p(L.copa, x, T0 + h * 0.35, z, h * 0.8, h, h * 0.8, '#4d8f3a'); };
// Coordenadas desde el centro de la obra. Las de 2 × 2 lotes miden 0,22 de lado; las de uno, 0,11.
const DIBUJO = {
  poste(p, L) { p(L.met, 0, T0, 0, 0.007, 0.13, 0.007, GRIS); p(L.met, 0.014, T0 + 0.13, 0, 0.034, 0.005, 0.007, GRIS); p(L.emi, 0.026, T0 + 0.123, 0, 0.018, 0.007, 0.013, '#ffe7a8'); },
  salud(p, L) {
    p(L.fach, 0, T0, -0.008, 0.092, 1.5 * PISO, 0.07, BLANCO); p(L.liso, 0, T0 + 1.5 * PISO, -0.008, 0.098, 0.006, 0.076, '#dfe5e8');
    p(L.emi, 0, T0 + 1.5 * PISO + 0.006, -0.008, 0.044, 0.005, 0.014, ROJO); p(L.emi, 0, T0 + 1.5 * PISO + 0.006, -0.008, 0.014, 0.006, 0.044, ROJO);
    p(L.liso, 0, T0 + 0.035, 0.034, 0.05, 0.005, 0.02, ROJO);
  },
  escuela(p, L) {
    p(L.fach, 0, T0, -0.065, 0.2, 2 * PISO, 0.065, '#f4c95d'); p(L.teja, 0, T0 + 2 * PISO, -0.065, 0.075, 0.03, 0.21, PALETA.suelo.teja, Math.PI / 2);
    p(L.fach, -0.072, T0, 0.025, 0.056, PISO, 0.11, '#f4c95d'); p(L.teja, -0.072, T0 + PISO, 0.025, 0.066, 0.022, 0.12, PALETA.suelo.teja);
    p(L.liso, 0.035, T0, 0.035, 0.13, 0.004, 0.12, '#3f8f6b'); p(L.liso, 0.035, T0 + 0.004, 0.035, 0.12, 0.001, 0.004, BLANCO);
    p(L.met, 0.09, T0, 0.09, 0.006, 0.12, 0.006, '#dfe5e8'); p(L.ban, 0.093, T0 + 0.08, 0.09, 0.055, 0.035, 0.055, AMARILLO);
  },
  policia(p, L) {
    p(L.fach, 0, T0, -0.012, 0.09, 1.6 * PISO, 0.06, BLANCO); p(L.liso, 0, T0 + 0.6 * PISO, -0.012, 0.093, 0.014, 0.063, AZUL); p(L.liso, 0, T0 + 1.6 * PISO, -0.012, 0.096, 0.006, 0.066, AZUL);
    p(L.emi, 0, T0 + 1.6 * PISO + 0.006, -0.012, 0.022, 0.012, 0.012, '#5cc8ff'); p(L.liso, 0.015, T0, 0.038, 0.042, 0.013, 0.02, AZUL); p(L.liso, 0.015, T0 + 0.013, 0.038, 0.022, 0.009, 0.017, BLANCO);
  },
  cancha(p, L) {
    p(L.liso, 0, T0, 0, 0.21, 0.004, 0.17, '#4e9a45');
    for (const [x, z, w, d] of [[0, 0.075, 0.19, 0.004], [0, -0.075, 0.19, 0.004], [0.095, 0, 0.004, 0.154], [-0.095, 0, 0.004, 0.154], [0, 0, 0.004, 0.154]]) p(L.liso, x, T0 + 0.004, z, w, 0.001, d, BLANCO);
    for (const x of [-0.095, 0.095]) { for (const z of [-0.025, 0.025]) p(L.met, x, T0, z, 0.005, 0.035, 0.005, BLANCO); p(L.met, x, T0 + 0.035, 0, 0.005, 0.005, 0.055, BLANCO); }
  },
  muro(p, L) {
    for (let y = 0; y < 3; y++) for (let k = 0; k < 3; k++) p(L.lad, (k - 1) * 0.034, T0 + y * 0.022, 0.02 - y * 0.014, 0.032, 0.02, 0.045 - y * 0.008, (k + y) % 2 ? '#a7a294' : '#8f8a7d');
    p(L.liso, 0, T0, 0.046, 0.102, 0.006, 0.012, AGUA);
  },
  bomberos(p, L) {
    p(L.fach, 0, T0, -0.018, 0.092, 1.6 * PISO, 0.056, ROJO); p(L.liso, 0, T0 + 1.6 * PISO, -0.018, 0.098, 0.006, 0.062, BLANCO); p(L.met, -0.036, T0 + 1.6 * PISO, -0.03, 0.014, 0.05, 0.014, BLANCO); p(L.emi, -0.036, T0 + 1.6 * PISO + 0.05, -0.03, 0.018, 0.008, 0.018, AMARILLO);
    for (const x of [-0.022, 0.022]) p(L.liso, x, T0, 0.0105, 0.032, 0.036, 0.003, BLANCO);
    p(L.liso, 0.012, T0 + 0.004, 0.036, 0.056, 0.02, 0.02, ROJO); p(L.met, 0.006, T0 + 0.026, 0.036, 0.044, 0.004, 0.008, BLANCO);
  },
  parque(p, L) {
    p(L.liso, 0, T0, 0, 0.102, 0.004, 0.102, PASTO); p(L.liso, 0, T0 + 0.004, 0, 0.102, 0.001, 0.018, '#d9c39a');
    arbol(p, L, -0.03, -0.03, 0.075); arbol(p, L, 0.032, -0.028, 0.06); arbol(p, L, 0.03, 0.034, 0.068); p(L.met, -0.025, T0 + 0.004, 0.026, 0.034, 0.01, 0.011, MADERA);
  },
  tienda(p, L) {
    p(L.fach, 0, T0, -0.012, 0.086, 1.2 * PISO, 0.062, '#f0b27a'); p(L.liso, 0, T0 + 1.2 * PISO, -0.012, 0.092, 0.005, 0.068, '#c9743a');
    for (let k = 0; k < 4; k++) p(L.liso, -0.03 + k * 0.02, T0 + 0.036, 0.03, 0.02, 0.004, 0.03, k % 2 ? BLANCO : ROJO, 0, 0.35);
    p(L.liso, 0.03, T0, 0.036, 0.018, 0.014, 0.014, AMARILLO);
  },
  mercado(p, L) {
    p(L.liso, 0, T0, 0, 0.21, 0.004, 0.21, '#b9ad97');
    [[-0.055, -0.055, ROJO], [0.055, -0.055, AMARILLO], [-0.055, 0.05, AZUL], [0.055, 0.05, '#3f9e5a']].forEach(([x, z, c]) => {
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p(L.met, x + a * 0.036, T0, z + b * 0.03, 0.004, 0.045, 0.004, MADERA);
      p(L.liso, x, T0, z, 0.06, 0.02, 0.028, MADERA); p(L.liso, x, T0 + 0.02, z, 0.054, 0.007, 0.022, c === AMARILLO ? '#e8743a' : '#8cc152'); p(L.zincA, x, T0 + 0.045, z, 0.09, 0.022, 0.076, c);
    });
  },
};
function enObra(p, L, a) {
  p(L.liso, 0, T0, 0, 0.09 * a, 0.01, 0.08 * a, '#a9a294'); p(L.lad, 0, T0 + 0.01, -0.03 * a, 0.08 * a, 0.03, 0.01, LADRILLO); p(L.lad, -0.035 * a, T0 + 0.01, 0, 0.01, 0.022, 0.06 * a, LADRILLO);
  p(L.met, 0.036 * a, T0, -0.03 * a, 0.008, 0.17, 0.008, AMARILLO); p(L.met, 0, T0 + 0.16, -0.03 * a, 0.1 * a, 0.007, 0.007, AMARILLO);
}

const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4();

export function crearInterior3D(ctx) {
  const { kit, relieve } = ctx, R = ciudad(ctx), { L } = R;
  const tiles = new Map();   // idx → { firma, g, x, y, z, nace }
  let mirada = null, tubos = false, ultimo = null;

  const mat = new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false });
  const pts = [];
  for (let k = 0; k <= N; k++) { const a = (k - N / 2) * PASO, b = (N / 2) * PASO; pts.push(a, 0, -b, a, 0, b, -b, 0, a, b, 0, a); }
  const rejilla = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)), mat);
  rejilla.visible = false; rejilla.name = 'interior-rejilla'; rejilla.renderOrder = 4;
  ctx.grupos.efectos.add(rejilla);

  const base = (o, k) => _m.compose(_v.set(o.x, o.y, o.z), _q.identity(), _s.set(1, Math.max(0.001, k), 1));
  const soltar = (o) => { olvidar(R, o.g); o.g.quitar(); };
  const firmaDe = (I, t, paro) => [I.tile.idx, I.tile.idx === mirada, I.tile.idx === mirada && tubos && [...I.tubo].join(), paro, I.casas.map((h) => `${+h.informal}${+(h.dano != null)}`).join(''), [...I.calle].join(), I.obras.map((o) => `${o.tipo}${o.c}${o.listaEn <= t}`).join()].join('|');

  function levantar(I, t, paro, firma, nace) {
    const T = I.tile, o = { firma, x: T.i - 12.5, z: T.j - 12.5, y: relieve.alturaLote(T), nace };
    const g = o.g = kit.grupo(base(o, 1)), h = (n, k) => hash(T.i, T.j, n + k);
    const p = (lote, x, y, z, w, hh, d, color, ry = 0, rx = 0, rz = 0) => g.pieza(lote, x, y, z, w, hh, d, color, ry, rx, rz);
    const en = (c, ancho = 1) => { const q = posDe(T, c, ancho); return [q.i - T.i, q.j - T.j]; };
    const ranchos = I.casas.filter((k) => k.informal).length > I.casas.length / 2;
    p(L.tal, 0, -0.3, 0, LOTE * 1.1, 0.304, LOTE * 1.1, ranchos ? '#8a6f50' : '#8c867a');
    if (!I.casas.length) p(L.liso, 0, 0, 0, LOTE, 0.012, LOTE, '#7fa056');
    else p(ranchos ? L.loteI : L.loteF, 0, 0, 0, LOTE, 0.012, LOTE, ranchos ? PALETA.suelo.loteInformal : PALETA.suelo.loteFormal);
    const muro = (c) => (paro ? colorConBanderas(c, { oscura: true }) : c);
    for (const c of I.calle) {
      const [x, z] = en(c);
      p(L.liso, x, 0.012, z, PASO, 0.004, PASO, ASFALTO);
      if (T.idx === mirada) for (const v of vecinos(c)) if (v > c && I.calle.has(v)) { const [a, b] = en(v), lado = a !== x; p(L.liso, (x + a) / 2, 0.016, (z + b) / 2, lado ? 0.045 : 0.006, 0.001, lado ? 0.006 : 0.045, AMARILLO); }
    }
    for (const casa of I.casas) {
      const [x, z] = en(casa.c), c = casa.c, pisos = h(500, c) < 0.35 ? 2 : 1, y = T0 + pisos * PISO;
      if (casa.dano != null) {   // sin techo, un muro en pie y el resto en el suelo
        const muroC = casa.informal ? MUROS_RANCHO[Math.floor(h(600, c) * MUROS_RANCHO.length)] : PASTEL[Math.floor(h(600, c) * PASTEL.length)], techo = casa.informal ? PALETA.suelo.zinc : PALETA.suelo.teja;
        p(L.liso, x, T0, z, 0.094, 0.005, 0.094, '#6f6459'); p(L.lad, x, T0, z - 0.036, 0.084, PISO * 0.8, 0.01, muroC); p(L.lad, x - 0.036, T0, z, 0.01, PISO * 0.45, 0.07, muroC);
        p(L.liso, x + 0.012, T0 + 0.012, z + 0.012, 0.08, 0.005, 0.06, techo, 0.5, 0.35, 0.2);
        for (let n = 0; n < 4; n++) p(L.liso, x + (h(510 + n, c) - 0.5) * 0.08, T0, z + (h(520 + n, c) - 0.3) * 0.06, 0.018, 0.012, 0.014, n % 2 ? muroC : '#9a9086', h(530 + n, c) * 3);
      } else if (casa.informal) {
        p(L.lad, x, T0, z, 0.082, pisos * PISO, 0.082, muro(MUROS_RANCHO[Math.floor(h(600, c) * MUROS_RANCHO.length)]));
        p(L.zincC, x, y + 0.006, z, 0.102, 0.005, 0.102, h(800, c) < 0.7 ? PALETA.suelo.zinc : '#8a5a3c', 0, (h(700, c) - 0.5) * 0.2, 0.08);
        if (h(950, c) < 0.4) p(L.cilL, x + 0.02, y + 0.008, z - 0.015, 0.024, 0.026, 0.024, TANQUE);
      } else {
        const ry = h(400, c) < 0.5 ? Math.PI / 2 : 0;
        p(L.fach, x, T0, z, 0.094, pisos * PISO, 0.078, muro(PASTEL[Math.floor(h(600, c) * PASTEL.length)]), ry);
        p(L.teja, x, y, z, 0.102, 0.034, 0.09, h(700, c) < 0.75 ? PALETA.suelo.teja : '#9c4a2c', ry);
      }
    }
    for (const b of I.obras) {
      const a = CHICAS[b.tipo].ancho, [x, z] = en(b.c, a), q = (lote, px, py, pz, w, hh, d, color, ry, rx) => p(lote, x + px, py, z + pz, w, hh, d, color, ry, rx);
      if (b.listaEn <= t) DIBUJO[b.tipo](q, L); else enObra(q, L, a);
    }
    if (T.idx === mirada && tubos) {
      const si = conectados(I, 'tubo');
      for (const c of I.tubo) {
        const [x, z] = en(c), color = si.has(c) ? AGUA : GRIS;
        p(L.emi, x, 0.017, z, 0.026, 0.008, 0.026, color);
        for (const v of vecinos(c)) {
          const casa = I.que.get(v)?.casa;
          if (!(I.tubo.has(v) && v > c) && !(casa && !I.tubo.has(v))) continue;
          const [a, b] = en(v), lado = a !== x;
          p(L.emi, (x + a) / 2, 0.018, (z + b) / 2, lado ? PASO : 0.016, 0.006, lado ? 0.016 : PASO, color);
        }
      }
    }
    registrar(R, g, T.idx);
    g.ponerBase(base(o, nace == null ? 1 : 0));
    return o;
  }

  const api = {
    aplicar(c) {
      ultimo = c;
      const D = c.oc.fijas?.dentro ?? new Map(), paro = new Set(c.viviendas.filter((x) => x.unemployed).map((x) => x.tile.idx));
      for (const [idx, o] of tiles) if (!D.has(idx) || c.reset) { soltar(o); tiles.delete(idx); }
      for (const [idx, I] of D) {
        const firma = firmaDe(I, c.w.t, paro.has(idx)), o = tiles.get(idx);
        if (o?.firma === firma) continue;
        if (o) soltar(o);
        tiles.set(idx, levantar(I, c.w.t, paro.has(idx), firma, o ? null : c.now));   // solo la baldosa nueva sube; la que cambia se rehace en su sitio
      }
    },
    // La baldosa que se mira por dentro (o null): se le ve la rejilla y, con conTubos, la tubería.
    mirar(tile, conTubos = false) {
      if ((tile?.idx ?? null) === mirada && conTubos === tubos) return;
      mirada = tile?.idx ?? null; tubos = conTubos;
      rejilla.visible = !!tile;
      if (tile) rejilla.position.set(tile.i - 12.5, relieve.alturaLote(tile) + 0.0185, tile.j - 12.5);
      if (ultimo) api.aplicar({ ...ultimo, reset: false });
    },
    get mirando() { return mirada != null; },
    actualizar(cuadro) {
      for (const o of tiles.values()) {
        if (o.nace == null) continue;
        const k = clamp((cuadro.now - o.nace) / MS);
        o.g.ponerBase(base(o, facil.salida(k)));
        if (k >= 1) o.nace = null;
      }
    },
    dispose() { for (const o of tiles.values()) soltar(o); tiles.clear(); ctx.grupos.efectos.remove(rejilla); rejilla.geometry.dispose(); mat.dispose(); },
  };
  return api;
}
