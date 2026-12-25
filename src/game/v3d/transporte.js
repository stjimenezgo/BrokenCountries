// El transporte público (game/transporte.js): la línea de cada región con sus paradas y vehículos, los cables y las lanchas de los ríos. En todas las partidas; las estaciones de quien juega
// (fijas.obras de tipo 'estacion', ya listas) se suman a la línea de su región.
// INV: la línea va por esquinas de baldosa, por donde van las calles; rodea cordillera y mar, y cruza un río solo si no hay otro paso (costo()).
// INV: solo lee cambios; no escribe en w. La línea se rehace únicamente cuando cambian sus paradas (firma).
import * as THREE from 'three';
import { MITAD, clamp } from './comun.js';
import { ciudad } from './materiales.js';
import { LINEAS } from '../transporte.js';

const N1 = MITAD * 2 + 1, ALTO_METRO = 0.17, PARA = 1.6;   // PARA: segundos quieto en cada parada
const LANCHAS = { meta: 2, magdalena: 3, atrato: 2, guaviare: 1, caqueta: 1, orinoco: 1, putumayo: 1 };
const GRIS = '#b9bcc0', BLANCO = '#f4f6f7', VIDRIO = '#2b3a48';
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _u = new THREE.Vector3(), _e = new THREE.Euler();

export function crearTransporte(ctx) {
  const { kit, relieve, map } = ctx, { L } = ciudad(ctx), pocas = ctx.CAL.nivel === 'celular';
  // TRAMPA: la calzada (vias.js) lleva polygonOffset −2: sin uno mayor, el carril queda debajo de ella aunque esté más alto.
  const matCarril = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const lCarril = kit.lote('caja', matCarril, 256, { nombre: 'transporte-carril', sombra: false, recibe: true });
  const suelo = (x, z) => Math.max(0.012, relieve.alturaEn(x, z));
  const lineas = new Map();   // región → { firma, fijo: Grupo, moviles }
  const sueltos = [];         // cables y lanchas: { moviles, fijo }

  // ---------------------------------------------------------------- el camino
  // Lo que cuesta ir de una esquina a la de al lado: mira las dos baldosas que separa esa calle.
  function costo(a, b, da, db, region) {
    const t1 = da ? map.at(Math.min(a, a + da), b - 1) : map.at(a - 1, Math.min(b, b + db)), t2 = da ? map.at(Math.min(a, a + da), b) : map.at(a, Math.min(b, b + db));
    let c = 1;
    for (const t of [t1, t2]) c += !t || t.water || t.foreign ? 40 : t.sierra ? 12 : t.rio ? 5 : t.region !== region ? 3 : t.siembra !== ' ' ? 0.6 : 0;
    return c;
  }
  function camino([a0, b0], [a1, b1], region) {
    const cuesta = new Map([[b0 * N1 + a0, 0]]), de = new Map(), cola = [[0, a0, b0]], fin = b1 * N1 + a1;
    while (cola.length) {
      let m = 0; for (let k = 1; k < cola.length; k++) if (cola[k][0] < cola[m][0]) m = k;
      const [c, a, b] = cola.splice(m, 1)[0], n = b * N1 + a;
      if (n === fin) break;
      if (c > cuesta.get(n)) continue;
      for (const [da, db] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = a + da, y = b + db, q = y * N1 + x;
        if (x < 0 || y < 0 || x >= N1 || y >= N1) continue;
        const d = c + costo(a, b, da, db, region);
        if (d < (cuesta.get(q) ?? Infinity)) { cuesta.set(q, d); de.set(q, n); cola.push([d, x, y]); }
      }
    }
    const L = []; for (let n = fin; n != null; n = de.get(n)) L.unshift([n % N1, Math.floor(n / N1)]);
    return L;
  }
  // Une las paradas de la más cercana en la más cercana, desde la primera.
  function enOrden(P) {
    const falta = P.slice(1), L = [P[0]];
    while (falta.length) { const [a, b] = L.at(-1); falta.sort((p, q) => Math.hypot(p[0] - a, p[1] - b) - Math.hypot(q[0] - a, q[1] - b)); L.push(falta.shift()); }
    return L;
  }

  // ---------------------------------------------------------------- lo que se mueve
  // Recorrido de puntos [x, y, z] con sus distancias; las paradas son distancias donde se queda quieto. Va y vuelve.
  function recorrido(pts, paradas) {
    const s = [0]; for (let k = 1; k < pts.length; k++) s.push(s[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][2] - pts[k - 1][2]));
    return { pts, s, largo: s.at(-1), paradas: paradas.map((k) => s[k]) };
  }
  function enRuta(r, d, sentido, lado) {
    d = clamp(d, 0, r.largo);
    let k = 1; while (k < r.s.length - 1 && r.s[k] < d) k++;
    const f = (d - r.s[k - 1]) / Math.max(1e-6, r.s[k] - r.s[k - 1]), a = r.pts[k - 1], b = r.pts[k], g = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, ux = ((b[0] - a[0]) / g) * sentido, uz = ((b[2] - a[2]) / g) * sentido;
    return { x: a[0] + (b[0] - a[0]) * f - uz * lado, y: a[1] + (b[1] - a[1]) * f, z: a[2] + (b[2] - a[2]) * f + ux * lado, giro: Math.atan2(-uz, ux), cae: Math.atan2((b[1] - a[1]) * sentido, g) };
  }
  // Dónde va un vehículo al segundo t: { d, sentido }. Tiempo de ida = largo / v + paradas; la vuelta es el espejo.
  function donde(r, v, t) {
    const n = r.paradas.length, ida = r.largo / v + n * PARA, u = ((t % (2 * ida)) + 2 * ida) % (2 * ida), vuelve = u > ida;
    let q = vuelve ? 2 * ida - u : u;
    for (const s of r.paradas) { const llega = s / v; if (q < llega) break; if (q < llega + PARA) { q = llega; break; } q -= PARA; }
    return { d: q * v, sentido: vuelve ? -1 : 1 };
  }
  const MODULO = {
    metro: (g, k) => { g.pieza(L.liso, 0, 0, 0, 0.115, 0.044, 0.036, BLANCO).pieza(L.liso, 0, 0.016, 0, 0.1155, 0.014, 0.0366, VIDRIO).pieza(L.liso, 0, 0.004, 0, 0.1155, 0.008, 0.0366, k.color); },
    bus: (g, k) => { g.pieza(L.liso, 0, 0.004, 0, 0.082, 0.034, 0.03, k.color).pieza(L.liso, 0, 0.02, 0, 0.0826, 0.011, 0.0306, VIDRIO).pieza(L.liso, 0, 0, 0, 0.06, 0.008, 0.032, '#1f2226'); },
    cabina: (g, k) => { g.pieza(L.liso, 0, -0.05, 0, 0.034, 0.034, 0.03, k.color).pieza(L.liso, 0, -0.04, 0, 0.0346, 0.014, 0.0306, VIDRIO).pieza(L.met, 0, -0.018, 0, 0.004, 0.022, 0.004, GRIS); },
    lancha: (g, k) => { g.pieza(L.liso, 0, 0, 0, 0.13, 0.018, 0.04, k.color).pieza(L.liso, 0.07, 0.004, 0, 0.03, 0.014, 0.024, k.color).pieza(L.liso, -0.012, 0.045, 0, 0.09, 0.004, 0.044, BLANCO).pieza(L.liso, -0.012, 0.018, 0, 0.07, 0.016, 0.026, '#dd6f4a'); for (const s of [-0.045, 0.022]) g.pieza(L.met, s, 0.018, 0, 0.004, 0.028, 0.03, GRIS); },
  };
  const PASO = { metro: 0.122, bus: 0.088, cabina: 0, lancha: 0 }, TALLA = { metro: 1, bus: 1, cabina: 1.5, lancha: 1.7 };
  function vehiculos(r, tipo, color, cuantos, modulos, v, lado) {
    const M = [];
    for (let n = 0; n < cuantos; n++) for (let q = 0; q < modulos; q++) { const g = kit.grupo(new THREE.Matrix4()); MODULO[tipo](g, { color }); M.push({ tipo, g, r, v, lado, fase: (n / cuantos) * 2 * (r.largo / v + r.paradas.length * PARA), atras: (q - (modulos - 1) / 2) * PASO[tipo] }); }
    return M;
  }
  const mover = (M, t) => { for (const m of M) { const { d, sentido } = donde(m.r, m.v, t + m.fase), p = enRuta(m.r, d - m.atras, sentido, m.lado); m.g.ponerBase(_m.compose(_v.set(p.x, p.y, p.z), _q.setFromEuler(_e.set(0, p.giro, p.cae, 'YZX')), _u.setScalar(TALLA[m.tipo]))); } };

  // ---------------------------------------------------------------- la línea de una región
  // Un tramo recto entre dos puntos, como una caja inclinada.
  const barra = (g, lote, a, b, ancho, alto, color) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], h = Math.hypot(dx, dz); g.pieza(lote, a[0], a[1], a[2], 1, 1, 1, color); const p = g.piezas.at(-1); p.local.compose(_v.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), _q.setFromEuler(_e.set(0, Math.atan2(-dz, dx), Math.atan2(dy, h), 'YZX')), new THREE.Vector3(Math.hypot(h, dy) + 0.004, alto, ancho)); p.lote.mover(p.id, p.local); };
  function parada(g, x, y, z, along, l) {
    const w = along ? 0.26 : 0.075, d = along ? 0.075 : 0.26, ox = along ? 0 : 0.075, oz = along ? 0.075 : 0;
    if (l.sistema === 'metro') { g.pieza(L.liso, x, y - 0.012, z, along ? 0.42 : 0.2, 0.012, along ? 0.2 : 0.42, '#dfe3e2').pieza(L.zincC, x, y + 0.085, z, along ? 0.42 : 0.19, 0.01, along ? 0.19 : 0.42, l.color); for (const s of [-0.16, 0.16]) for (const q of [-0.085, 0.085]) g.pieza(L.met, x + (along ? s : q), y, z + (along ? q : s), 0.01, 0.086, 0.01, GRIS); return; }
    for (const s of [-1, 1]) { const px = x + ox * s, pz = z + oz * s; g.pieza(L.liso, px, y, pz, w, 0.014, d, '#d8d6cf').pieza(L.zincC, px, y + 0.075, pz, w * 1.05, 0.008, d * 1.15, l.color); for (const q of [-0.11, 0.11]) g.pieza(L.met, px + (along ? q : 0), y + 0.014, pz + (along ? 0 : q), 0.007, 0.062, 0.007, GRIS); }
    g.pieza(L.met, x + ox * 1.4 + (along ? 0.16 : 0), y, z + oz * 1.4 + (along ? 0 : 0.16), 0.008, 0.15, 0.008, GRIS).pieza(L.emi, x + ox * 1.4 + (along ? 0.16 : 0), y + 0.14, z + oz * 1.4 + (along ? 0 : 0.16), 0.045, 0.045, 0.045, l.color);
  }
  function trazar(region, l, P) {
    const nodos = [], son = [];
    enOrden(P).forEach((p, k, O) => { const c = k ? camino(O[k - 1], p, region).slice(1) : [p]; nodos.push(...c); son.push(nodos.length - 1); });
    const g = kit.grupo(new THREE.Matrix4()), metro = l.sistema === 'metro', PASOS = 4, pts = [], de = [];
    nodos.forEach(([a, b], k) => { if (k) { const [c, d] = nodos[k - 1]; for (let s = 1; s < PASOS; s++) { const x = c + ((a - c) * s) / PASOS - MITAD, z = d + ((b - d) * s) / PASOS - MITAD; pts.push([x, suelo(x, z), z]); } } de.push(pts.length); pts.push([a - MITAD, suelo(a - MITAD, b - MITAD), b - MITAD]); });
    if (metro) {   // el viaducto no baja y sube con cada loma: toma lo más alto de su vecindad
      const h = pts.map((p) => p[1]); pts.forEach((p, k) => { p[1] = Math.max(...h.slice(Math.max(0, k - 3), k + 4)) + ALTO_METRO; });
    } else for (const p of pts) p[1] += 0.0085;
    for (let k = 1; k < pts.length; k++) {
      if (metro) { barra(g, L.liso, [pts[k - 1][0], pts[k - 1][1] - 0.022, pts[k - 1][2]], [pts[k][0], pts[k][1] - 0.022, pts[k][2]], 0.1, 0.02, '#c9ccce'); if (k % 2 === 0) { const y0 = relieve.alturaEn(pts[k][0], pts[k][2]) - 0.02; g.pieza(L.cilL, pts[k][0], y0, pts[k][2], 0.026, pts[k][1] - 0.02 - y0, 0.026, '#b3b6b9'); } }
      else barra(g, lCarril, pts[k - 1], pts[k], 0.052, 0.002, l.color);
    }
    for (const k of son) { const i = de[k], q = pts[Math.min(pts.length - 1, i + 1)], r = pts[Math.max(0, i - 1)]; parada(g, pts[i][0], pts[i][1] + (metro ? 0 : 0.002), pts[i][2], Math.abs(q[0] - r[0]) >= Math.abs(q[2] - r[2]), l); }
    const ruta = recorrido(pts.map((p) => [p[0], p[1] + (metro ? 0 : 0.003), p[2]]), son.map((k) => de[k]));
    const cuantos = Math.max(1, Math.round((ruta.largo / (metro ? 5 : 3.2)) * (pocas ? 0.6 : 1)));
    return { fijo: g, moviles: vehiculos(ruta, l.sistema, l.color, cuantos, metro ? 3 : 2, metro ? 0.62 : 0.42, metro ? 0.022 : 0.0175) };
  }
  const quitar = (o) => { o.fijo?.quitar(); for (const m of o.moviles) m.g.quitar(); };

  // Cables: torres, cable y cabinas que van y vuelven.
  for (const l of Object.values(LINEAS)) if (l.cable) {
    const [[a, b], [c, d]] = l.cable, g = kit.grupo(new THREE.Matrix4()), n = Math.max(2, Math.round(Math.hypot(c - a, d - b))), T = [];
    for (let k = 0; k <= n; k++) { const x = a + ((c - a) * k) / n - MITAD, z = b + ((d - b) * k) / n - MITAD, y = relieve.alturaEn(x, z); T.push([x, y + 0.27, z]); g.pieza(L.met, x, y - 0.03, z, 0.022, 0.3, 0.022, GRIS).pieza(L.met, x, y + 0.27, z, 0.05, 0.012, 0.05, '#d8452f'); }
    for (let k = 1; k <= n; k++) barra(g, L.met, T[k - 1], T[k], 0.006, 0.006, '#2f3338');
    sueltos.push({ fijo: g, moviles: vehiculos(recorrido(T, [0, n]), 'cabina', '#d8452f', pocas ? 2 : 4, 1, 0.24, 0) });
  }
  // Lanchas: por dentro del país, donde el cauce ya lleva agua a la vista.
  for (const r of relieve.rios) {
    const pts = r.puntos.filter(([u, v]) => map.at(Math.floor(u), Math.floor(v))?.rio === r.id && relieve.alturaEn(u - MITAD, v - MITAD) < 0).map(([u, v]) => [u - MITAD, 0.004, v - MITAD]);   // r.puntos van en baldosas
    if (pts.length > 3) sueltos.push({ fijo: null, moviles: vehiculos(recorrido(pts, [0, pts.length - 1]), 'lancha', r.id === 'meta' ? '#f2b01e' : '#f4f6f7', pocas ? 1 : LANCHAS[r.id] ?? 1, 1, 0.2, 0.03) });
  }

  return {
    aplicar(c) {
      for (const [region, l] of Object.entries(LINEAS)) {
        const mias = [...(c.oc.fijas?.obras.values() ?? [])].filter((o) => o.tipo === 'estacion' && o.tile.region === region && o.listaEn <= c.w.t).map((o) => [o.tile.i, o.tile.j]);
        const P = [...l.paradas, ...mias], firma = P.join(';'), o = lineas.get(region);
        if (o?.firma === firma) continue;
        if (o) quitar(o);
        lineas.set(region, { firma, P, ...trazar(region, l, P) });
      }
    },
    actualizar(cuadro) { const t = cuadro.now / 1000; for (const o of lineas.values()) mover(o.moviles, t); for (const o of sueltos) mover(o.moviles, t); },
    vehiculos: () => [...lineas.values(), ...sueltos].flatMap((o) => o.moviles).map((m) => ({ tipo: m.tipo, x: m.g.base.elements[12], z: m.g.base.elements[14] })),   // con lineas(), para las pruebas de pantalla
    lineas: () => Object.fromEntries([...lineas].map(([k, o]) => [k, o.P])),
    dispose() { for (const o of [...lineas.values(), ...sueltos]) quitar(o); lineas.clear(); sueltos.length = 0; matCarril.dispose(); },
  };
}
