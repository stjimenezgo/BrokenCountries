// Vías (A4): troncales fijas por los bordes de baldosa entre las capitales y el vecino, calles locales entre lotes,
// faroles ∝ infra, tráfico ∝ ventas, puertos con contenedores, grúas pórtico y barcos. ruta() lo usa eventos.js (camión de mudanza).
// INV: ninguna vía cruza un lote: todo va por los bordes de baldosa (la calle de 0,12 u entre lotes) y la esquina se
//      redondea con radio ≤ 0,05. Las troncales dependen solo del mapa y del relieve, nunca de la ocupación.
// INV: lo que se mueve sale de cuadro.t (o cuadro.now): con ?congelar todo queda quieto y reproducible. Sin estado entre cuadros
//      más allá del suavizado de cantidades, que salta directo al objetivo cuando dt = 0.
// INV: sin rayas ni líneas amarillas: la troncal es una cinta oscura con bordillo claro; la destapada, tierra con huellas.
import * as THREE from 'three';
import { SECTORS } from '../../config.js';
import { MITAD, MEDIO, hash, REGION_CODIGO, PALETA, clamp, lerp, suave, baldosaExt } from './comun.js';
import { materialPaisaje, ConstructorGeo } from './vegetacion.js';

const RUTAS = [['caribe', 'antioquia'], ['caribe', 'santanderes'], ['antioquia', 'andina'], ['santanderes', 'andina'], ['andina', 'llanos'],
  ['antioquia', 'pacifico'], ['andina', 'pacifico'], ['pacifico', 'vecino'], ['llanos', 'vecino']];
const TRANSABLES = ['agro', 'manufactura', 'mineria', 'tecnologia'];
const LADOS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const HW_TRONCAL = 0.046, HW_CALLE = 0.040, DY_VIA = 0.007, PUENTE = 0.035, UMBRAL_PAV = 0.6;
const COLOR_CARRO = ['#c62828', '#1565c0', '#eeeeee', '#263238', '#f9a825', '#2e7d32', '#6d4c41', '#90a4ae', '#8e24aa', '#e0e0e0'];
const BOX = new THREE.BoxGeometry(1, 1, 1).toNonIndexed().attributes.position;
// Lo único que ConstructorGeo.agregar lee de una geometría: posiciones sueltas, sin índice. Clonar y escalar un BoxGeometry entero por caja costaba más que armar la pieza.
const caja = (w, h, d) => {
  const p = new THREE.BufferAttribute(new Float32Array(BOX.array), 3);
  for (let k = 0; k < p.array.length; k += 3) { p.array[k] *= w; p.array[k + 1] *= h; p.array[k + 2] *= d; }
  return { index: null, attributes: { position: p } };
};

// Suelo de la vía en GLSL, compartido por la calzada y por la luz de los faroles para que ambas den EXACTAMENTE el mismo color
// (misma rejilla de grano en coordenadas de mundo): la luz del farol es el suelo iluminado, no un disco aparte encima.
// pav = 1 asfalto con grano y bordillo claro; pav = 0 tierra con huellas; lat = −1..1 a lo ancho de la vía.
const GLSL_SUELO_VIA = `
uniform float uPav[8]; uniform vec3 uTierra;
vec3 sueloVia(vec2 xz, float lat0, vec2 regs, vec3 asfalto) {
  int ra = int(regs.x + 0.5), rb = int(regs.y + 0.5);
  float pa = ra > 0 ? uPav[ra] : 1.0, pb = rb > 0 ? uPav[rb] : 1.0;
  float pav = min(pa, pb);
  float lat = abs(lat0), aw = fwidth(lat) + 1e-4;
  float fade = 1.0 - smoothstep(0.25, 0.7, aw);
  vec2 c = floor(xz * 45.0);
  float g = fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453);
  float fg = fwidth(xz.x * 45.0) + fwidth(xz.y * 45.0);
  float aag = 1.0 - smoothstep(0.4, 1.0, fg);
  vec3 asf = asfalto * (1.0 + aag * (g - 0.5) * 0.14);
  vec3 tie = uTierra * (1.0 + aag * (g - 0.5) * 0.22);
  float surco = 1.0 - smoothstep(0.10 - aw, 0.10 + aw, abs(lat - 0.45));
  float borde = smoothstep(0.80 - aw, 0.80 + aw, lat);
  asf *= 1.0 + 0.30 * borde * fade;
  tie *= 1.0 - 0.20 * surco * fade;
  return mix(tie, asf, pav);
}`;

// Cola de prioridad binaria para Dijkstra.
class Cola {
  constructor() { this.k = []; this.v = []; }
  get n() { return this.k.length; }
  push(key, val) {
    let i = this.k.length; this.k.push(key); this.v.push(val);
    while (i > 0) { const p = (i - 1) >> 1; if (this.k[p] <= key) break; this.k[i] = this.k[p]; this.v[i] = this.v[p]; i = p; }
    this.k[i] = key; this.v[i] = val;
  }
  pop() {
    const key = this.k[0], val = this.v[0], kl = this.k.pop(), vl = this.v.pop(), n = this.k.length;
    if (n) {
      let i = 0;
      for (;;) { let c = 2 * i + 1; if (c >= n) break; if (c + 1 < n && this.k[c + 1] < this.k[c]) c++; if (this.k[c] >= kl) break; this.k[i] = this.k[c]; this.v[i] = this.v[c]; i = c; }
      this.k[i] = kl; this.v[i] = vl;
    }
    return [key, val];
  }
}

export function crearVias(ctx) {
  const { kit, relieve, map, CAL, U } = ctx;
  const N1 = map.cols + 1, NN = N1 * N1;
  const nodo = (a, b) => b * N1 + a;
  const nodoA = (n) => n % N1, nodoB = (n) => (n / N1) | 0;
  const clave = (n1, n2) => (n1 < n2 ? n1 * 4096 + n2 : n2 * 4096 + n1);
  const cod = (id) => REGION_CODIGO[id] ?? 0;
  const suelo = (x, z) => Math.max(relieve.alturaEn(x, z), PUENTE);   // sobre un río la vía va en puente
  const Hn = new Float32Array(NN);
  for (let b = 0; b < N1; b++) for (let a = 0; a < N1; a++) Hn[nodo(a, b)] = relieve.alturaEn(a - MITAD, b - MITAD);
  const geos = [], mats = [], lotes = [];

  // ---------------------------------------------------------------- red de esquinas
  // Una arista une dos esquinas vecinas de baldosa; sirve si al menos una de las dos baldosas que separa es región.
  function infoArista(n1, n2) {
    const a = nodoA(n1), b = nodoB(n1), a2 = nodoA(n2), b2 = nodoB(n2);
    const ts = b === b2 ? [[Math.min(a, a2), b - 1], [Math.min(a, a2), b]] : [[a - 1, Math.min(b, b2)], [a, Math.min(b, b2)]];
    const reg = ts.map(([i, j]) => map.at(i, j)).filter((t) => t && t.region);
    if (!reg.length) return null;
    // `cuesta`: lo que se sube y se baja en medio de la arista (la cresta de una cordillera no se ve en las esquinas), más el puente si cruza un río.
    const m = relieve.alturaEn((a + a2) / 2 - MITAD, (b + b2) / 2 - MITAD), cruza = reg.length > 1 && reg[0].rio && reg[1].rio;
    return { cuesta: 6 * (Math.abs(Hn[n1] - m) + Math.abs(Hn[n2] - m)) + (cruza ? 1.5 : 0), extranjero: reg.length < 2, rc: [cod(reg[0].region), reg[1] ? cod(reg[1].region) : 0] };
  }
  const infoCache = new Map();
  const infoDe = (n1, n2) => { const k = clave(n1, n2); if (!infoCache.has(k)) infoCache.set(k, infoArista(n1, n2)); return infoCache.get(k); };
  const troncalesUsadas = new Map();   // clave de arista → veces usada por una troncal

  // Dijkstra sobre la red. inicios = [[nodo, costo0]]; esMeta(nodo). Devuelve la lista de nodos o null.
  function dijkstra(inicios, esMeta, preferirTroncal) {
    const dist = new Float64Array(NN).fill(Infinity), prev = new Int32Array(NN).fill(-1), cola = new Cola();
    for (const [n, c] of inicios) if (c < dist[n]) { dist[n] = c; cola.push(c, n); }
    while (cola.n) {
      const [d, u] = cola.pop();
      if (d > dist[u]) continue;
      if (esMeta(u)) { const r = []; for (let k = u; k >= 0; k = prev[k]) r.push(k); return r.reverse(); }
      const ua = nodoA(u), ub = nodoB(u);
      for (const [da, db] of LADOS) {
        const va = ua + da, vb = ub + db;
        if (va < 0 || vb < 0 || va >= N1 || vb >= N1) continue;
        const v = nodo(va, vb), info = infoDe(u, v);
        if (!info) continue;
        const k = clave(u, v);
        let c = (1 + info.cuesta) * (info.extranjero ? 1.6 : 1) * (troncalesUsadas.has(k) ? (preferirTroncal ? 0.45 : 0.55) : 1);
        c += d;
        if (c < dist[v]) { dist[v] = c; prev[v] = u; cola.push(c, v); }
      }
    }
    return null;
  }
  const esquinasDe = (t) => [nodo(t.i, t.j), nodo(t.i + 1, t.j), nodo(t.i, t.j + 1), nodo(t.i + 1, t.j + 1)];

  // Esquina del contorno de la capital más cercana al destino (así las troncales de una capital salen por lados distintos).
  const esquinaHacia = (cap, dest) => {
    let mejor = -1, md = Infinity;
    for (const n of esquinasDe(cap)) { const d = Math.hypot(nodoA(n) - dest.i - 0.5, nodoB(n) - dest.j - 0.5); if (d < md) { md = d; mejor = n; } }
    return mejor;
  };

  // Redondea cada esquina con una curva de radio pequeño (corte ≤ corte en cada pierna) y remuestrea a paso fijo.
  function pulir(pts, corte = 0.06, paso = 0.05) {
    const out = [pts[0]];
    for (let k = 1; k < pts.length - 1; k++) {
      const p = pts[k - 1], c = pts[k], q = pts[k + 1];
      const l1 = Math.hypot(p[0] - c[0], p[1] - c[1]), l2 = Math.hypot(q[0] - c[0], q[1] - c[1]);
      const cr = (c[0] - p[0]) * (q[1] - c[1]) - (c[1] - p[1]) * (q[0] - c[0]);
      if (Math.abs(cr) < 1e-6 || !l1 || !l2) { out.push(c); continue; }
      const c1 = Math.min(corte, l1 / 2), c2 = Math.min(corte, l2 / 2);
      const A = [c[0] + (p[0] - c[0]) / l1 * c1, c[1] + (p[1] - c[1]) / l1 * c1], B = [c[0] + (q[0] - c[0]) / l2 * c2, c[1] + (q[1] - c[1]) / l2 * c2];
      for (let s = 0; s <= 4; s++) { const t = s / 4, u = 1 - t; out.push([u * u * A[0] + 2 * u * t * c[0] + t * t * B[0], u * u * A[1] + 2 * u * t * c[1] + t * t * B[1]]); }
    }
    out.push(pts[pts.length - 1]);
    // Remuestreo por longitud de arco.
    const acum = [0];
    for (let k = 1; k < out.length; k++) acum.push(acum[k - 1] + Math.hypot(out[k][0] - out[k - 1][0], out[k][1] - out[k - 1][1]));
    const largo = acum[acum.length - 1], n = Math.max(2, Math.ceil(largo / paso)), res = [];
    let seg = 0;
    for (let k = 0; k <= n; k++) {
      const s = (k / n) * largo;
      while (seg < out.length - 2 && acum[seg + 1] < s) seg++;
      const f = (s - acum[seg]) / Math.max(1e-9, acum[seg + 1] - acum[seg]);
      res.push([lerp(out[seg][0], out[seg + 1][0], f), lerp(out[seg][1], out[seg + 1][1], f)]);
    }
    return res;
  }

  // ---------------------------------------------------------------- troncales fijas
  const troncales = [], aristas = new Map();
  for (const [A, B] of RUTAS) {
    const ca = map.capitals[A], cb = map.capitals[B];
    const n0 = esquinaHacia(ca, cb), n1 = esquinaHacia(cb, ca);
    const ns = dijkstra([[n0, 0]], (n) => n === n1, false);
    if (!ns) continue;
    for (let k = 1; k < ns.length; k++) {
      const key = clave(ns[k - 1], ns[k]);
      troncalesUsadas.set(key, (troncalesUsadas.get(key) ?? 0) + 1);
      if (!aristas.has(key)) {
        const a = Math.min(ns[k - 1], ns[k]), b = Math.max(ns[k - 1], ns[k]);   // siempre ascendente: +x o +z
        aristas.set(key, { n1: a, n2: b, a: nodoA(a), b: nodoB(a), a2: nodoA(b), b2: nodoB(b), rc: infoDe(a, b).rc });
      }
    }
    const pts = pulir(ns.map((n) => [nodoA(n) - MITAD, nodoB(n) - MITAD]));
    const x = Float32Array.from(pts, (p) => p[0]), z = Float32Array.from(pts, (p) => p[1]), y = new Float32Array(pts.length), acum = new Float32Array(pts.length);
    for (let k = 0; k < pts.length; k++) { y[k] = suelo(x[k], z[k]) + DY_VIA + 0.004; if (k) acum[k] = acum[k - 1] + Math.hypot(x[k] - x[k - 1], z[k] - z[k - 1]); }
    troncales.push({ a: A, b: B, x, z, y, acum, largo: acum[pts.length - 1], rc: [cod(A), cod(B)], vA: 0, vB: 0 });
  }
  const troncalKeys = new Set(aristas.keys());

  // Punto y tangente (unitaria, con y) a la distancia s de una ruta.
  function en(r, s, out, tan) {
    s = clamp(s, 0, r.largo - 1e-4);
    let lo = 0, hi = r.acum.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (r.acum[m] <= s) lo = m; else hi = m; }
    const f = (s - r.acum[lo]) / Math.max(1e-6, r.acum[hi] - r.acum[lo]);
    out.set(lerp(r.x[lo], r.x[hi], f), lerp(r.y[lo], r.y[hi], f), lerp(r.z[lo], r.z[hi], f));
    if (tan) tan.set(r.x[hi] - r.x[lo], r.y[hi] - r.y[lo], r.z[hi] - r.z[lo]).normalize();
  }

  // ---------------------------------------------------------------- material de calzada (asfalto o tierra por infra)
  const uPav = { value: new Float32Array(8).fill(1) };
  function materialCalzada(asfalto, tierra) {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.93, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const uA = { value: new THREE.Color(asfalto) }, uT = { value: new THREE.Color(tierra) };
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { uPav, uAsfalto: uA, uTierra: uT });
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec2 aRegs; attribute float aLat; varying vec2 vRegs; varying float vLat; varying vec2 vXZ;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRegs = aRegs; vLat = aLat; vXZ = position.xz;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
varying vec2 vRegs; varying float vLat; varying vec2 vXZ; uniform vec3 uAsfalto;
${GLSL_SUELO_VIA}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
diffuseColor.rgb = sueloVia(vXZ, vLat, vRegs, uAsfalto);`);
    };
    m.customProgramCacheKey = () => 'calzada-v2';
    mats.push(m);
    return m;
  }
  const matTroncal = materialCalzada(PALETA.suelo.viaTroncal, PALETA.suelo.viaDestapada);
  const matCalle = materialCalzada(PALETA.suelo.calleLocal, PALETA.suelo.viaDestapada);

  // Tiras y discos de unión pegados al relieve. lista = [{a, b, a2, b2, rc}] con a2 ≥ a y b2 ≥ b.
  function geoCalzada(lista, hw) {
    const P = [], Nn = [], R = [], L = [], I = [], nodos = new Map(), tmp = new THREE.Vector3(), SEG = 10;
    for (const e of lista) {
      const ax = e.a - MITAD, az = e.b - MITAD, dx = e.a2 - e.a, dz = e.b2 - e.b, lx = -dz, lz = dx, base = P.length / 3;
      for (let s = 0; s <= SEG; s++) {
        const px = ax + dx * s / SEG, pz = az + dz * s / SEG;
        relieve.normalEn(px, pz, tmp);
        for (const lado of [-1, 1]) {
          const x = px + lx * lado * hw, z = pz + lz * lado * hw;
          P.push(x, suelo(x, z) + DY_VIA, z); Nn.push(tmp.x, tmp.y, tmp.z); R.push(e.rc[0], e.rc[1]); L.push(lado);
        }
        if (s < SEG) { const q = base + s * 2; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
      }
      for (const [a, b] of [[e.a, e.b], [e.a2, e.b2]]) if (!nodos.has(nodo(a, b))) nodos.set(nodo(a, b), { x: a - MITAD, z: b - MITAD, rc: e.rc });
    }
    for (const nd of nodos.values()) {
      const c = P.length / 3;
      relieve.normalEn(nd.x, nd.z, tmp);
      P.push(nd.x, suelo(nd.x, nd.z) + DY_VIA, nd.z); Nn.push(tmp.x, tmp.y, tmp.z); R.push(nd.rc[0], nd.rc[1]); L.push(0);
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * 6.2832, x = nd.x + Math.cos(a) * hw, z = nd.z + Math.sin(a) * hw;
        P.push(x, suelo(x, z) + DY_VIA, z); Nn.push(tmp.x, tmp.y, tmp.z); R.push(nd.rc[0], nd.rc[1]); L.push(1);
      }
      for (let k = 0; k < 12; k++) I.push(c, c + 1 + ((k + 1) % 12), c + 1 + k);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3));
    g.setAttribute('aRegs', new THREE.Float32BufferAttribute(R, 2));
    g.setAttribute('aLat', new THREE.Float32BufferAttribute(L, 1));
    g.setIndex(I);
    g.computeBoundingSphere();
    geos.push(g);
    return g;
  }
  const meshTroncal = new THREE.Mesh(geoCalzada([...aristas.values()], HW_TRONCAL), matTroncal);
  meshTroncal.name = 'vias-troncales'; meshTroncal.receiveShadow = true; meshTroncal.frustumCulled = false;
  ctx.grupos.suelo.add(meshTroncal);
  let meshCalles = null, calles = [], firmaCalles = '';

  // ---------------------------------------------------------------- piezas con máscara: faroles, vehículos y barcos
  const matP = materialPaisaje(ctx, { nombre: 'vias-p', rugosidad: 0.55, metal: 0.25 });
  const matLiso = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.2 });
  mats.push(matP, matLiso);
  const G = (f) => { const g = f(new ConstructorGeo()).geometria(); geos.push(g); return g; };
  const geoFarol = G((g) => g
    .agregar(new THREE.CylinderGeometry(0.0026, 0.0034, 0.088, 5).translate(0, 0.044, 0), { color: '#5b6168' })
    .agregar(caja(0.034, 0.004, 0.004), { pos: [0.015, 0.088, 0], color: '#5b6168' })
    .agregar(caja(0.026, 0.0085, 0.018), { pos: [0.034, 0.0855, 0], color: '#ffe3a8', mat: 2 }));   // cabeza opaca y emisiva de noche
  const faros = (g, x, z) => g.agregar(caja(0.003, 0.004, 0.006), { pos: [x, 0.0115, z], color: '#fff2c8', mat: 2 });
  const geoCarro = G((g) => {
    g.agregar(caja(0.060, 0.012, 0.026), { pos: [0, 0.010, 0], mat: 1, grad: [0.75, 1.05] })
      .agregar(caja(0.030, 0.010, 0.022), { pos: [-0.005, 0.0205, 0], color: '#26313c' })
      .agregar(caja(0.024, 0.0025, 0.020), { pos: [-0.005, 0.0265, 0], mat: 1 })
      .agregar(caja(0.003, 0.004, 0.006), { pos: [-0.0305, 0.0115, 0.008], color: '#b32020' }).agregar(caja(0.003, 0.004, 0.006), { pos: [-0.0305, 0.0115, -0.008], color: '#b32020' });
    faros(g, 0.0305, 0.008); faros(g, 0.0305, -0.008);
    for (const [x, z] of [[0.02, 0.0135], [0.02, -0.0135], [-0.02, 0.0135], [-0.02, -0.0135]]) g.agregar(caja(0.010, 0.007, 0.004), { pos: [x, 0.0035, z], color: '#16191d' });
    return g;
  });
  const geoCamion = G((g) => {
    g.agregar(caja(0.026, 0.022, 0.026), { pos: [0.040, 0.0165, 0], color: '#e8e5de' })
      .agregar(caja(0.005, 0.009, 0.022), { pos: [0.0525, 0.0225, 0], color: '#26313c' })
      .agregar(caja(0.070, 0.027, 0.028), { pos: [-0.012, 0.0215, 0], mat: 1, grad: [0.78, 1.06] })
      .agregar(caja(0.106, 0.006, 0.020), { pos: [0, 0.0055, 0], color: '#23272c' });
    faros(g, 0.0535, 0.009); faros(g, 0.0535, -0.009);
    for (const [x, z] of [[0.04, 0.0135], [0.04, -0.0135], [-0.03, 0.0135], [-0.03, -0.0135], [-0.012, 0.0135], [-0.012, -0.0135]]) g.agregar(caja(0.010, 0.008, 0.004), { pos: [x, 0.004, z], color: '#16191d' });
    return g;
  });
  // Casco de barco: planta convexa extruida (la proa apunta a +x) más casa de popa, chimenea y luces.
  const geoBarco = G((g) => {
    const planta = [[-0.34, -0.05], [0.16, -0.056], [0.30, -0.022], [0.38, 0], [0.30, 0.022], [0.16, 0.056], [-0.34, 0.05]];
    const y0 = -0.022, y1 = 0.032, ref = [0, (y0 + y1) / 2, 0];
    const top = planta.map(([x, z]) => [x, y1, z]), bot = planta.map(([x, z]) => [x, y0, z]), n = planta.length;
    for (let k = 1; k < n - 1; k++) { g.triFuera(top[0], top[k], top[k + 1], ref, '#ffffff', 1, [1.05, 1.05, 1.05]); g.triFuera(bot[0], bot[k], bot[k + 1], ref, '#ffffff', 1, [0.5, 0.5, 0.5]); }
    for (let k = 0; k < n; k++) {
      const m = (k + 1) % n;
      g.triFuera(top[k], bot[k], bot[m], ref, '#ffffff', 1, [0.95, 0.7, 0.7]); g.triFuera(top[k], bot[m], top[m], ref, '#ffffff', 1, [0.95, 0.7, 0.95]);
    }
    g.agregar(caja(0.012, 0.004, 0.11), { pos: [-0.34, 0.022, 0], color: '#2a2e33' });
    g.agregar(caja(0.095, 0.050, 0.092), { pos: [-0.26, 0.057, 0], color: '#f0eee8' })
      .agregar(caja(0.060, 0.022, 0.096), { pos: [-0.27, 0.093, 0], color: '#f0eee8' })
      .agregar(caja(0.052, 0.008, 0.098), { pos: [-0.2755, 0.0975, 0], color: '#23303c' })
      .agregar(new THREE.CylinderGeometry(0.009, 0.011, 0.04, 6).translate(0, 0.02, 0), { pos: [-0.30, 0.104, 0], color: '#b8402e' })
      .agregar(caja(0.006, 0.006, 0.006), { pos: [-0.27, 0.13, 0.03], color: '#ff4d4d', mat: 2 })
      .agregar(caja(0.006, 0.006, 0.006), { pos: [-0.27, 0.13, -0.03], color: '#4dff88', mat: 2 })
      .agregar(caja(0.006, 0.006, 0.006), { pos: [0.31, 0.04, 0], color: '#fff2c8', mat: 2 });
    return g;
  });
  // Estela del barco: dos brazos de Kelvin y un rastro central hechos de rayas gruesas separadas, todo plano, opaco y de borde duro (sin alfa ni espuma difusa).
  // TRAMPA: brazos continuos y finos (0,04 u de ancho por 0,75 de largo) se leen como palillos desde la cámara alta; las rayas cortas se leen como espuma.
  // Se dibuja en el marco del barco (+x = proa) y se escala con su velocidad: quieto en el muelle no se ve.
  const geoEstela = G((g) => {
    const raya = (x0, z0, x1, z1, w0, w1, col) => {
      const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), nx = -dz / L, nz = dx / L;
      const a = [x0 + nx * w0 / 2, 0, z0 + nz * w0 / 2], b = [x0 - nx * w0 / 2, 0, z0 - nz * w0 / 2], c = [x1 - nx * w1 / 2, 0, z1 - nz * w1 / 2], d = [x1 + nx * w1 / 2, 0, z1 + nz * w1 / 2];
      g.triFuera(a, b, c, [0, -1, 0], col, 0, [1, 0.92, 0.92]).triFuera(a, c, d, [0, -1, 0], col, 0, [1, 0.92, 1]);
    };
    for (const l of [-1, 1]) for (let k = 0; k < 5; k++) {   // brazo a 17,7°: 5 rayas que se afinan y se alejan
      const t0 = k * 0.2, t1 = t0 + 0.16, w = 0.062 * (1 - 0.13 * k);
      raya(-0.30 - 0.75 * t0, l * (0.06 + 0.24 * t0), -0.30 - 0.75 * t1, l * (0.06 + 0.24 * t1), w, w * 0.9, '#eef9f6');
    }
    raya(-0.36, 0, -0.52, 0, 0.13, 0.10, '#d5ece8'); raya(-0.58, 0, -0.70, 0, 0.085, 0.06, '#d5ece8'); raya(-0.76, 0, -0.84, 0, 0.05, 0.035, '#d5ece8');
    return g;
  });
  // Ave decorativa: dos alas en V y un cuerpo; el aleteo es una escala en y de la instancia. NO es un dato del modelo (ambiente, como el agua).
  const geoAve = G((g) => {
    const AL = '#f4f2ec', PT = '#3a3f46';
    for (const l of [-1, 1]) {
      g.triFuera([0.020, 0.004, 0], [-0.018, 0.010, 0], [-0.004, 0.022, l * 0.070], [0, -0.01, 0], AL, 0, [1.08, 1.0, 1.0]);
      g.triFuera([-0.004, 0.022, l * 0.070], [-0.018, 0.010, 0], [-0.030, 0.026, l * 0.082], [0, -0.01, 0], PT, 0, [1, 1, 1]);
    }
    g.triFuera([0.034, 0.003, 0], [-0.022, 0.012, 0.007], [-0.022, 0.012, -0.007], [0, -0.01, 0], AL, 0, [1.0, 0.9, 0.9]);
    return g;
  });
  const lFarol = kit.lote(geoFarol, matP, 640, { sombra: false, nombre: 'farol' });
  const lEstela = kit.lote(geoEstela, matP, 12, { sombra: false, recibe: false, nombre: 'estela' });
  const lAve = kit.lote(geoAve, matP, 24, { sombra: false, recibe: false, nombre: 'ave' });
  const lCarro = kit.lote(geoCarro, matP, 360, { nombre: 'carro' });
  const lCamion = kit.lote(geoCamion, matP, 160, { nombre: 'camion' });
  const lBarco = kit.lote(geoBarco, matP, 12, { nombre: 'barco' });
  const lCaja = kit.lote('caja', matLiso, 420, { nombre: 'puerto-caja' });
  // Luz del farol sobre la calzada: una elipse OPACA y plana, alargada a lo largo de la vía (semieje AX_POZO ≤ 0,25 u, ancho = el de la vía),
  // con el MISMO suelo de la calzada (sueloVia, mismo grano) y dos bandas duras de luz cálida por emisivo (núcleo y borde, aa por fwidth).
  // Sin alfa, sin mezcla y sin disco aparte: de día no se ve (no emite) y el lote se oculta.
  // TRAMPA: la región y el tipo de vía van en instanceColor (r, g = código de región / 8; b = 1 si es calle local), no en un atributo propio:
  //         el kit rehace la malla al crecer y un InstancedBufferAttribute propio se perdería.
  const geoPozo = (() => {
    const n = 16, P = [0, 0, 0], N = [0, 1, 0], I = [];
    for (let k = 0; k < n; k++) { const a = (k / n) * 6.2832; P.push(Math.cos(a), 0, Math.sin(a)); N.push(0, 1, 0); }
    for (let k = 0; k < n; k++) I.push(0, 1 + ((k + 1) % n), 1 + k);   // arriba (+y): centro, rim(a + Δ), rim(a)
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I);
    g.computeBoundingSphere(); geos.push(g); return g;
  })();
  const AX_POZO = 0.095;   // semieje a lo largo de la vía: ≤ 0,12 u (pedido de los jueces); el lateral es el de la calzada
  const uLuz = { value: 0 }, uCalor = { value: new THREE.Color('#ffbd66') }, uAsfT = { value: new THREE.Color(PALETA.suelo.viaTroncal) }, uAsfC = { value: new THREE.Color(PALETA.suelo.calleLocal) }, uTierraP = { value: new THREE.Color(PALETA.suelo.viaDestapada) };
  const matPozo = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.93, metalness: 0, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  matPozo.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uPav, uTierra: uTierraP, uAsfT, uAsfC, uLuz, uCalor });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vE; varying vec2 vRegs; varying vec2 vXZ; varying float vCalle;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvE = position.xz; vRegs = floor(instanceColor.rg * 8.0 + 0.5); vCalle = instanceColor.b; vXZ = (instanceMatrix * vec4(position, 1.0)).xz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec2 vE; varying vec2 vRegs; varying vec2 vXZ; varying float vCalle; uniform vec3 uAsfT; uniform vec3 uAsfC; uniform vec3 uCalor; uniform float uLuz;
${GLSL_SUELO_VIA}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
diffuseColor.rgb = sueloVia(vXZ, vE.y * 0.85, vRegs, mix(uAsfT, uAsfC, vCalle));`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float r = length(vE), w = fwidth(r) + 1e-4;
  float nucleo = 1.0 - smoothstep(0.50 - w, 0.50 + w, r);
  totalEmissiveRadiance += uCalor * (mix(0.05, 0.20, nucleo) * uLuz); }   // luz propia (no albedo × color: salía un marrón sucio)`);
  };
  matPozo.customProgramCacheKey = () => 'pozo-v5';
  mats.push(matPozo);
  const lPozo = kit.lote(geoPozo, matPozo, 640, { sombra: false, recibe: true, nombre: 'farol-luz' });
  lotes.push(lFarol, lPozo, lCarro, lCamion, lBarco, lCaja, lEstela, lAve);

  // ---------------------------------------------------------------- faroles (∝ infra: separación 0,35/infra)
  const faroles = [];          // { x, z, y, ang, rc (código de región), rank, id, local }
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);
  const infraReg = new Float32Array(8).fill(0.8);
  function candidatosFarol(e, hw, local) {
    const ax = e.a - MITAD, az = e.b - MITAD, dx = e.a2 - e.a, dz = e.b2 - e.b, lx = -dz, lz = dx, out = [];
    [1 / 6, 1 / 2, 5 / 6].forEach((t, k) => {
      const lado = ((e.a + e.b + k) & 1) ? 1 : -1, off = hw + 0.004;
      const x = ax + dx * t + lx * lado * off, z = az + dz * t + lz * lado * off;
      // El brazo (+x local) apunta al eje de la calle: dirección = −lado·lateral.
      const vx = -lx * lado, vz = -lz * lado;
      out.push({ x, z, y: relieve.alturaEn(x, z), ang: Math.atan2(-vz, vx), rc: e.rc[0] || e.rc[1], rcs: e.rc, hw, cx: ax + dx * t, cz: az + dz * t, tx: dx, tz: dz,
        rank: (hash(e.a * 31 + e.a2, e.b * 17 + e.b2, 50 + k) + k * 0.381966) % 1, id: -1, local });
    });
    return out;
  }
  for (const e of aristas.values()) faroles.push(...candidatosFarol(e, HW_TRONCAL, false));
  // La luz cae sobre el eje de la vía, a la altura del suelo y con su pendiente: base (tangente, normal del terreno, lateral).
  const _cPozo = new THREE.Color(), _t3 = new THREE.Vector3(), _n3 = new THREE.Vector3(), _b3 = new THREE.Vector3();
  function matrizPozo(f) {
    relieve.normalEn(f.cx, f.cz, _n3);
    _t3.set(f.tx, 0, f.tz); _t3.addScaledVector(_n3, -_t3.dot(_n3)).normalize();
    _b3.crossVectors(_t3, _n3);   // x × y = z: base directa
    _m.makeBasis(_t3.multiplyScalar(AX_POZO), _n3, _b3.multiplyScalar(0.85 * f.hw));
    return _m.setPosition(f.cx, relieve.alturaEn(f.cx, f.cz) + DY_VIA + 0.0035, f.cz);
  }
  function refrescarFaroles() {
    for (const f of faroles) {
      const infra = f.rc ? infraReg[f.rc] : 0.8;
      const ver = f.rank < Math.min(CAL.nivel === 'celular' ? 0.5 : 1, clamp(infra, 0, 1));
      if (ver && f.id < 0) {
        _q.setFromEuler(_e.set(0, f.ang, 0)); _m.compose(_p.set(f.x, f.y, f.z), _q, _s); f.id = lFarol.poner(_m, '#ffffff');
        f.pozo = lPozo.poner(matrizPozo(f), _cPozo.setRGB(f.rcs[0] / 8, f.rcs[1] / 8, f.local ? 1 : 0));
      } else if (!ver && f.id >= 0) { lFarol.quitar(f.id); lPozo.quitar(f.pozo); f.id = -1; f.pozo = -1; }
    }
  }

  // ---------------------------------------------------------------- calles locales (entre baldosas ocupadas de la misma región)
  function reconstruirCalles(ocupadas) {
    const lista = [];
    for (const idx of ocupadas) {
      const t = map.tiles[idx];
      if (!t?.region) continue;
      const der = map.at(t.i + 1, t.j), aba = map.at(t.i, t.j + 1), rc = [cod(t.region), 0];
      if (der && der.region === t.region && ocupadas.has(der.idx)) lista.push({ n1: nodo(t.i + 1, t.j), n2: nodo(t.i + 1, t.j + 1), a: t.i + 1, b: t.j, a2: t.i + 1, b2: t.j + 1, rc });
      if (aba && aba.region === t.region && ocupadas.has(aba.idx)) lista.push({ n1: nodo(t.i, t.j + 1), n2: nodo(t.i + 1, t.j + 1), a: t.i, b: t.j + 1, a2: t.i + 1, b2: t.j + 1, rc });
    }
    const nuevas = lista.filter((e) => !troncalKeys.has(clave(e.n1, e.n2)));
    const firma = nuevas.map((e) => e.n1 * 4096 + e.n2).sort().join(',');
    if (firma === firmaCalles) return;
    firmaCalles = firma;
    if (meshCalles) { ctx.grupos.suelo.remove(meshCalles); meshCalles.geometry.dispose(); geos.splice(geos.indexOf(meshCalles.geometry), 1); meshCalles = null; }
    for (const f of faroles) if (f.local && f.id >= 0) { lFarol.quitar(f.id); lPozo.quitar(f.pozo); }
    for (let k = faroles.length - 1; k >= 0; k--) if (faroles[k].local) faroles.splice(k, 1);
    calles = nuevas;
    if (nuevas.length) {
      meshCalles = new THREE.Mesh(geoCalzada(nuevas, HW_CALLE), matCalle);
      meshCalles.name = 'vias-calles'; meshCalles.receiveShadow = true; meshCalles.frustumCulled = false;
      ctx.grupos.suelo.add(meshCalles);
      for (const e of nuevas) faroles.push(...candidatosFarol(e, HW_CALLE, true));
    }
    refrescarFaroles();
  }

  // ---------------------------------------------------------------- puertos, contenedores, grúas y barcos
  const puertos = [];          // contrato: [{ region, x, z }]
  const P_DOCK = 0.5, P_LEJOS = 13;
  function ubicarPuerto(region) {
    const cap = map.capitals[region];
    let mejor = null, md = Infinity;
    for (const t of map.tiles) if (t.region === region && t.hito?.id === 'puerto') for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const q = map.at(t.i + di, t.j + dj) ?? baldosaExt(map, t.i + di, t.j + dj);
      if (!q.water) continue;
      const d = Math.hypot(t.i - cap.i, t.j - cap.j);
      if (d < md) { md = d; mejor = { t, dx: di, dz: dj }; }
    }
    if (!mejor) return null;
    const cx = mejor.t.i - MEDIO, cz = mejor.t.j - MEDIO;
    let s = 0.5;
    for (let k = 0; k < 110; k++) { const x = cx + mejor.dx * k * 0.02, z = cz + mejor.dz * k * 0.02; if (relieve.alturaEn(x, z) < -0.004) { s = k * 0.02; break; } }
    const x = cx + mejor.dx * s, z = cz + mejor.dz * s;
    return { region, x, z, dx: mejor.dx, dz: mejor.dz, ang: Math.atan2(-mejor.dz, mejor.dx), tile: mejor.t };
  }
  const infraPuertos = ['caribe', 'pacifico'].map(ubicarPuerto).filter(Boolean);
  for (const p of infraPuertos) puertos.push({ region: p.region, x: p.x, z: p.z });
  const baseGrupo = (p, ang, s = 1, off = 0, lat = 0, y = 0) => {
    // local +x = hacia el mar (dir); +z = lateral. off y lat se miden en ese marco.
    const x = p.x + p.dx * off - p.dz * lat, z = p.z + p.dz * off + p.dx * lat;
    return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ang, 0)), new THREE.Vector3(s, s, s));
  };
  // Muelle fijo + grúa pórtico (se mueve con el barco atracado).
  for (const p of infraPuertos) {
    p.muelle = kit.grupo(baseGrupo(p, p.ang));
    p.muelle.pieza(lCaja, 0.425, -0.06, 0, 1.05, 0.097, 0.34, '#9a958c')
      .pieza(lCaja, 0.425, 0.0372, 0.162, 1.05, 0.004, 0.012, '#d8d2c4').pieza(lCaja, 0.425, 0.0372, -0.162, 1.05, 0.004, 0.012, '#d8d2c4');
    p.grua = kit.grupo(baseGrupo(p, p.ang));
    const RJ = '#d84315';
    for (const [x, z] of [[-0.05, 0.15], [-0.05, -0.15], [0.05, 0.15], [0.05, -0.15]]) p.grua.pieza(lCaja, x, 0.037, z, 0.012, 0.15, 0.012, RJ);
    p.grua.pieza(lCaja, 0, 0.185, 0, 0.012, 0.012, 0.64, RJ).pieza(lCaja, 0, 0.17, 0.15, 0.14, 0.012, 0.012, RJ).pieza(lCaja, 0, 0.17, -0.15, 0.14, 0.012, 0.012, RJ)
      .pieza(lCaja, 0, 0.197, 0, 0.03, 0.022, 0.034, '#f2b705');
    p.contenedores = kit.grupo(baseGrupo(p, p.ang));
    p.barcos = [];
  }
  const grupoBarcos = new Map();   // barco → Grupo
  // Ventas por región y sector (de w.firms) para el tráfico, los camiones y los puertos.
  const ventas = {}, ventasT = {}, porSector = {};
  let ventasTot = 1e-6;
  function leerVentas(w) {
    for (const o of [ventas, ventasT, porSector]) for (const k of Object.keys(o)) delete o[k];
    ventasTot = 1e-6;
    for (const f of w.firms) {
      const r = w.regions[f.region].id;
      ventas[r] = (ventas[r] ?? 0) + f.sales; ventasTot += f.sales;
      (porSector[r] ??= {})[f.sector] = (porSector[r]?.[f.sector] ?? 0) + f.sales;
      if (TRANSABLES.includes(f.sector)) ventasT[r] = (ventasT[r] ?? 0) + f.sales;
    }
  }
  const sectorTop = (r) => { const s = porSector[r]; if (!s) return null; return Object.entries(s).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null; };
  const colorSector = (k) => new THREE.Color(k && SECTORS[k] ? SECTORS[k].color : '#7a8a96');
  // Reparte n contenedores entre los sectores transables según las ventas de la región (mayor resto). Devuelve hex:
  // TRAMPA: Grupo.pieza del kit ignora un THREE.Color (queda blanco); solo respeta cadenas o números.
  function colorContenedores(r, n) {
    const s = porSector[r] ?? {}, tot = TRANSABLES.reduce((a, k) => a + (s[k] ?? 0), 0);
    const pesos = TRANSABLES.map((k) => (tot > 0 ? (s[k] ?? 0) / tot : 0.25) * n), base = pesos.map(Math.floor);
    let faltan = n - base.reduce((a, b) => a + b, 0);
    pesos.map((p, k) => [p - base[k], k]).sort((a, b) => b[0] - a[0]).forEach(([, k]) => { if (faltan-- > 0) base[k]++; });
    const lista = [];
    base.forEach((c, k) => { for (let q = 0; q < c; q++) lista.push(SECTORS[TRANSABLES[k]].color); });
    // Mezclados de forma determinista para que los colores no queden en bloques.
    return lista.map((c, k) => [hash(k, n, 77), c]).sort((a, b) => a[0] - b[0]).map((a) => a[1]);
  }
  function armarPuertos(w) {
    leerVentas(w);
    const tCar = ventasT.caribe ?? 0, tPac = ventasT.pacifico ?? 0, suma = tCar + tPac;
    for (const p of infraPuertos) {
      const part = suma > 0 ? (ventasT[p.region] ?? 0) / suma : 0.5;
      p.part = part;
      p.contenedores.quitar();
      const n = clamp(Math.round(8 + 16 * part), 8, 24), cols = colorContenedores(p.region, n);
      p.nCont = n;
      for (let k = 0; k < n; k++) {
        const fila = k % 6, piso = Math.floor(k / 12) % 2, lado = Math.floor(k / 6) % 2 ? 1 : -1;
        p.contenedores.pieza(lCaja, 0.16 + fila * 0.078, 0.037 + piso * 0.0262, lado * 0.075, 0.07, 0.026, 0.028, cols[k]);
      }
      // Barcos por puerto = 1 + round(3·participación). Cada uno trae su carga en los colores del puerto.
      for (const b of p.barcos) { grupoBarcos.get(b)?.quitar(); grupoBarcos.delete(b); if (b.estela >= 0) lEstela.quitar(b.estela); }
      p.barcos = [];
      const nb = 1 + Math.round(3 * part);
      for (let k = 0; k < nb; k++) {
        const b = { p, k, lado: k % 2 ? 1 : -1, tam: 0.9 + 0.2 * hash(p.region.length, k, 90), periodo: 78 + 14 * hash(k, 3, 91), fase: (k / nb + 0.31 * hash(p.region.length, 7, 92)) % 1, oculto: false };
        const g = kit.grupo(baseGrupo(p, 0));
        const cascos = ['#8e2b2b', '#1f3b5c', '#2f4f3a', '#5a2d6e', '#1d5c63'];
        g.pieza(lBarco, 0, 0, 0, 1, 1, 1, cascos[Math.floor(hash(p.region.length, k, 93) * cascos.length)]);
        const carga = colorContenedores(p.region, 14);
        for (let q = 0; q < 14; q++) {
          const nivel = q >= 10 ? 1 : 0, c = nivel ? 1 + ((q - 10) >> 1) : q % 5, lat = nivel ? ((q - 10) & 1 ? 0.036 : -0.036) : (q < 5 ? -0.036 : 0.036);
          g.pieza(lCaja, -0.13 + c * 0.075, 0.032 + nivel * 0.0262, lat, 0.07, 0.026, 0.028, carga[q]);
        }
        b.estela = lEstela.poner(_m.makeScale(1e-4, 1e-4, 1e-4), '#ffffff');
        grupoBarcos.set(b, g); p.barcos.push(b);
      }
    }
  }
  const sua = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  // Pose de un barco en el instante t (s): entra, atraca 12 s, sale marcha atrás y gira, y espera fuera de vista.
  function poseBarco(b, t) {
    const u = ((t / b.periodo) + b.fase) % 1, E1 = 0.24, E2 = 0.40, E3 = 0.64;
    let s, giro = 0, visible = true, atracado = 0;
    if (u < E1) { const f = u / E1; s = lerp(P_LEJOS, P_DOCK, 1 - Math.pow(1 - f, 2.2)); atracado = suave01(f, 0.9); }
    else if (u < E2) { s = P_DOCK; atracado = 1; }
    else if (u < E3) { const f = (u - E2) / (E3 - E2); s = lerp(P_DOCK, P_LEJOS, f * f); giro = sua(1.5, 3.0, s); atracado = 1 - suave01(f, 0.12); }
    else visible = false;
    return { s, giro, visible, atracado };
  }
  const suave01 = (f, a) => (f < a ? 0 : sua(a, 1, f));

  // ---------------------------------------------------------------- tráfico
  const POOL = 56;
  for (const r of troncales) {
    r.pool = [];
    for (let k = 0; k < POOL; k++) r.pool.push({ s0: hash(r.rc[0] * 9 + r.rc[1], k, 1) * r.largo, vel: 0.42 + 0.24 * hash(r.rc[0], k, 2), dir: k % 2 ? 1 : -1, camion: hash(r.rc[1], k, 4) < 0.3, ci: Math.floor(hash(r.rc[0] + 3, k, 3) * COLOR_CARRO.length), id: -1 });
    r.objetivo = 3; r.actual = 3;
  }
  let factorHuelga = 1, objHuelga = 1;
  const colorCamion = (r, v) => colorSector(sectorTop(v.dir > 0 ? r.a : r.b));
  function repartirTrafico(w) {
    leerVentas(w);
    const tope = Math.max(4, Math.round(175 * CAL.trafico));
    let sw = 0;
    for (const r of troncales) { r.vA = ventas[r.a] ?? 0; r.vB = ventas[r.b] ?? 0; r.peso = ((r.vA + r.vB) / (2 * ventasTot)) * (0.55 + 0.45 * Math.min(1.6, r.largo / 12)); sw += r.peso; }
    const libre = Math.max(0, tope - 2 * troncales.length);
    for (const r of troncales) r.objetivo = clamp(2 + libre * (r.peso / Math.max(1e-9, sw)), 2, POOL);
  }
  // Vehículos agrandados a propósito (a 30 u de la cámara un carro de 0,06 u mide 5 px y el tráfico no se lee): como la persona de 0,03 u.
  const ESC_CARRO = 1.5, ESC_CAMION = 1.35, _sv = new THREE.Vector3(1, 1, 1);
  const _pos = new THREE.Vector3(), _tan = new THREE.Vector3();
  function poseVehiculo(r, v, t) {
    const largo = r.largo, s = (((v.s0 + v.dir * v.vel * t) % largo) + largo) % largo;
    en(r, s, _pos, _tan);
    if (v.dir < 0) _tan.negate();
    const lh = Math.hypot(_tan.x, _tan.z) || 1, carril = 0.019, k = v.camion ? ESC_CAMION : ESC_CARRO;
    _pos.x += (-_tan.z / lh) * carril; _pos.z += (_tan.x / lh) * carril;
    _q.setFromEuler(_e.set(0, Math.atan2(-_tan.z, _tan.x), Math.atan2(_tan.y, lh), 'YXZ'));
    return _m.compose(_pos, _q, _sv.set(k, k, k));
  }
  function sincronizarTrafico(dt) {
    const k = dt > 0 ? 1 - Math.exp(-dt / 0.7) : 1;
    factorHuelga += (objHuelga - factorHuelga) * k;
    for (const r of troncales) {
      r.actual += (r.objetivo * factorHuelga - r.actual) * k;
      const n = Math.round(r.actual);
      for (let q = 0; q < POOL; q++) {
        const v = r.pool[q], quiere = q < n;
        if (quiere && v.id < 0) {
          const lote = v.camion ? lCamion : lCarro;
          v.lote = lote; v.id = lote.poner(_m.identity(), v.camion ? colorCamion(r, v) : COLOR_CARRO[v.ci]);
        } else if (!quiere && v.id >= 0) { v.lote.quitar(v.id); v.id = -1; }
      }
    }
  }

  // ---------------------------------------------------------------- ruta() para la mudanza: Dijkstra por los bordes + esquinas redondeadas
  function ruta(desde, hacia) {
    const metas = new Set(esquinasDe(hacia));
    const inicios = esquinasDe(desde).map((n) => [n, Math.hypot(nodoA(n) - MITAD - (desde.i - MEDIO), nodoB(n) - MITAD - (desde.j - MEDIO)) * 0.5]);
    const ns = dijkstra(inicios, (n) => metas.has(n), true) ?? [];
    const pts = [[desde.i - MEDIO, desde.j - MEDIO], ...ns.map((n) => [nodoA(n) - MITAD, nodoB(n) - MITAD]), [hacia.i - MEDIO, hacia.j - MEDIO]];
    const fino = pulir(pts, 0.06, 0.12);
    const v3 = fino.map(([x, z]) => new THREE.Vector3(x, suelo(x, z) + DY_VIA + 0.013, z));
    const curva = new THREE.CatmullRomCurve3(v3, false, 'centripetal');
    curva.arcLengthDivisions = 80;   // 200 por defecto: de sobra para una mudanza y el doble de caro
    return { curva, largo: curva.getLength() };
  }

  // ---------------------------------------------------------------- obstáculo para árboles (vegetacion.js lo consulta)
  const porNodo = new Map();
  for (const e of aristas.values()) for (const n of [e.n1, e.n2]) { if (!porNodo.has(n)) porNodo.set(n, []); porNodo.get(n).push(e); }
  function bloqueaArbol(x, z, margen = 0) {
    const a = Math.floor(x + MITAD), b = Math.floor(z + MITAD), lim = HW_TRONCAL + 0.012 + margen;
    for (let da = 0; da <= 1; da++) for (let db = 0; db <= 1; db++) {
      const es = porNodo.get(nodo(a + da, b + db));
      if (!es) continue;
      for (const e of es) {
        const x0 = e.a - MITAD, z0 = e.b - MITAD, x1 = e.a2 - MITAD, z1 = e.b2 - MITAD;
        const cx = clamp(x, Math.min(x0, x1), Math.max(x0, x1)), cz = clamp(z, Math.min(z0, z1), Math.max(z0, z1));
        if (Math.hypot(x - cx, z - cz) < lim) return true;
      }
    }
    for (const p of infraPuertos) {   // huella del muelle y su patio: s ∈ [−0,3; 1,1] a lo largo del mar, ±0,55 lateral
      const rx = x - p.x, rz = z - p.z, s = rx * p.dx + rz * p.dz, lat = -rx * p.dz + rz * p.dx;
      if (s > -0.3 - margen && s < 1.1 + margen && Math.abs(lat) < 0.55 + margen) return true;
    }
    return false;
  }

  // ---------------------------------------------------------------- aves (ambiente)
  // Bandadas que giran sobre el mar frente a cada puerto y sobre la selva. INV: sin dato del modelo; solo cuadro.t. De noche se esconden.
  const bandadas = [];
  {
    const cuantas = CAL.nivel === 'celular' ? 3 : CAL.nivel === 'medio' ? 5 : 6, centros = infraPuertos.map((p) => ({ cx: p.x + p.dx * 2.3 - p.dz * 0.9, cz: p.z + p.dz * 2.3 + p.dx * 0.9, R: 1.1, n: cuantas }));
    if (CAL.nivel !== 'celular') centros.push({ cx: 2.5, cz: 8.5, R: 1.5, n: cuantas - 1 });
    centros.forEach((c, bi) => {
      const y0 = Math.max(0.05, relieve.alturaEn(c.cx, c.cz));
      for (let k = 0; k < c.n; k++) bandadas.push({ ...c, id: lAve.poner(_m.makeScale(1e-4, 1e-4, 1e-4), '#ffffff'), th: hash(bi, k, 120) * 6.2832, R2: c.R * (0.75 + 0.5 * hash(bi, k, 121)), w: 0.26 + 0.08 * hash(bi, k, 122), y: y0 + 0.55 + 0.3 * hash(bi, k, 123), aleteo: 4.5 + 2.5 * hash(bi, k, 124), fase: hash(bi, k, 125) * 6.2832, oculto: true });
    });
  }
  function moverAves(t, noche) {
    for (const a of bandadas) {
      if (noche) { if (!a.oculto) { lAve.mover(a.id, _m.makeScale(1e-4, 1e-4, 1e-4)); a.oculto = true; } continue; }
      a.oculto = false;
      const th = a.th + a.w * t, planeo = 0.5 + 0.5 * Math.sin(t * 0.35 + a.fase);
      const ala = planeo > 0.55 ? 1 : 0.5 + 0.5 * Math.sin(t * a.aleteo + a.fase);   // planeo con las alas abiertas; si no, aleteo
      _q.setFromEuler(_e.set(0.12, -(th + Math.PI / 2), 0, 'YXZ'));
      _m.compose(_p.set(a.cx + Math.cos(th) * a.R2, a.y + 0.03 * Math.sin(t * 0.6 + a.fase), a.cz + Math.sin(th) * a.R2), _q, _sv.set(0.8, 0.3 + 0.9 * ala, 0.8 * (0.6 + 0.4 * ala)));
      lAve.mover(a.id, _m);
    }
  }

  // ---------------------------------------------------------------- ciclo
  let primera = true, ultimoW = null, cuadros = 0;
  // Calentamiento: la primera llamada en frío cuesta ~2 ms (JIT); así la primera mudanza real ya entra en el tope de 2 ms.
  // Va en el cuadro 30, no al crear: durante la carga son ms que espera el jugador, y un temporizador puede vencer antes del primer cuadro.
  const calentar = () => { const cs = Object.values(map.capitals ?? {}).filter(Boolean); if (cs.length > 1) { ruta(cs[0], cs[cs.length - 1]); ruta(cs[cs.length - 1], cs[0]); } };
  const api = {
    aplicar(c) {
      if (c.w) {
        ultimoW = c.w;
        repartirTrafico(c.w);
        armarPuertos(c.w);
        for (const r of c.w.regions) infraReg[cod(r.id)] = r.infra;
        if (primera || c.reset) for (const r of c.w.regions) uPav.value[cod(r.id)] = r.infra >= UMBRAL_PAV ? 1 : 0;
        for (const r of troncales) for (const v of r.pool) if (v.camion && v.id >= 0) v.lote.color(v.id, colorCamion(r, v));
      }
      reconstruirCalles(c.ocupadas);
      refrescarFaroles();
      primera = false;
    },
    actualizar(cuadro) {
      if (++cuadros === 30) calentar();
      const { dt, t, w } = cuadro;
      objHuelga = w?.macro?.strike > 0 ? 0.4 : 1;
      if (w) for (const r of w.regions) { const k = cod(r.id), obj = r.infra >= UMBRAL_PAV ? 1 : 0, cur = uPav.value[k]; uPav.value[k] = dt > 0 ? cur + clamp(obj - cur, -dt / 3, dt / 3) : obj; }
      for (const m of [matP]) { const pr = m.userData.propios; pr.uDesat.value = 0; pr.uViento.value = 0; pr.uEmis.value = CAL.faros ? 1 : 0.35; }
      uLuz.value = clamp((U.uNoche.value - 0.15) / 0.6, 0, 1) * (CAL.faros ? 1 : 0.6);
      lPozo.malla.visible = uLuz.value > 0.01;
      sincronizarTrafico(dt);
      moverAves(t, U.uNoche.value > 0.55);
      for (const r of troncales) for (let q = 0; q < POOL; q++) { const v = r.pool[q]; if (v.id >= 0) v.lote.mover(v.id, poseVehiculo(r, v, t)); }
      // Barcos y grúas.
      for (const p of infraPuertos) {
        let ocupado = 0, sCarga = 0.3;
        for (const b of p.barcos) {
          const g = grupoBarcos.get(b), ps = poseBarco(b, t);
          if (!ps.visible) { if (!b.oculto) { g.ponerBase(_m.makeScale(1e-4, 1e-4, 1e-4)); lEstela.mover(b.estela, _m.makeScale(1e-4, 1e-4, 1e-4)); b.oculto = true; } continue; }
          b.oculto = false;
          const hacia = Math.PI;      // proa hacia la costa al entrar; al salir gira hasta mirar al mar
          const bob = Math.sin(t * 1.3 + b.k * 2) * 0.004;
          g.ponerBase(baseGrupo(p, p.ang + hacia - hacia * ps.giro, b.tam, ps.s, b.lado * 0.27, 0.012 + bob));
          // Estela ∝ velocidad (diferencia de la pose 0,3 s atrás: determinista con ?congelar); en el muelle no hay.
          const antes = poseBarco(b, t - 0.3), vel = antes.visible ? Math.abs(ps.s - antes.s) / 0.3 : 0, ls = clamp((vel - 0.05) / 1.0);
          if (ls > 0.02) lEstela.mover(b.estela, baseGrupo(p, p.ang + hacia - hacia * ps.giro, b.tam, ps.s, b.lado * 0.27, 0.006).multiply(_m.makeScale(0.35 + 0.65 * ls, 1, 0.4 + 0.6 * ls)));
          else lEstela.mover(b.estela, _m.makeScale(1e-4, 1e-4, 1e-4));
          if (ps.atracado > ocupado) { ocupado = ps.atracado; }
        }
        sCarga = lerp(0.3, 0.5 + 0.13 * Math.sin(t * 0.9), suave(0, 1, ocupado));
        p.grua.ponerBase(baseGrupo(p, p.ang, 1, sCarga - 0.0, 0, 0));
      }
    },
    // El gobernador baja CAL.trafico en vivo: se reparte de nuevo con el último mundo y sincronizarTrafico converge en el cuadro.
    alCambiarCalidad() { if (ultimoW) repartirTrafico(ultimoW); },
    ruta,
    puertos,
    bloqueaArbol,
    // Datos para la página de pruebas: troncales, calles y puertos.
    red() { return { troncales: troncales.map((r) => ({ a: r.a, b: r.b, x: Array.from(r.x), z: Array.from(r.z), largo: r.largo })), aristas: [...aristas.values()], calles, hw: { troncal: HW_TRONCAL, calle: HW_CALLE }, infraPuertos: infraPuertos.map((p) => ({ region: p.region, x: p.x, z: p.z, dx: p.dx, dz: p.dz })), pav: Array.from(uPav.value) }; },
    stats() {
      const t = (g) => (g.index ? g.index.count : g.attributes.position.count) / 3;
      const vehiculos = lCarro.usados + lCamion.usados;
      let tris = t(meshTroncal.geometry) + (meshCalles ? t(meshCalles.geometry) : 0);
      tris += lPozo.usados * 16 + lFarol.usados * t(geoFarol) + lCarro.usados * t(geoCarro) + lCamion.usados * t(geoCamion) + lBarco.usados * t(geoBarco) + lCaja.usados * 12 + lEstela.usados * t(geoEstela) + lAve.usados * t(geoAve);
      const porRuta = troncales.map((r) => ({ a: r.a, b: r.b, largo: +r.largo.toFixed(1), ventas: +((r.vA + r.vB) / (2 * ventasTot)).toFixed(3), objetivo: +r.objetivo.toFixed(1), n: r.pool.filter((v) => v.id >= 0).length }));
      const puertosInfo = infraPuertos.map((p) => ({ region: p.region, part: +(p.part ?? 0).toFixed(2), barcos: p.barcos.length, esperados: 1 + Math.round(3 * (p.part ?? 0)), contenedores: p.nCont ?? 0 }));
      return { porRuta, puertos: puertosInfo, huelga: +factorHuelga.toFixed(2), triangulos: Math.round(tris), vehiculos, faroles: lFarol.usados, pozos: lPozo.usados, alfa: mats.some((m) => m.transparent), barcos: infraPuertos.reduce((a, p) => a + p.barcos.length, 0), aves: bandadas.length, contenedores: lCaja.usados, rutas: troncales.length, aristas: aristas.size, calles: calles.length };
    },
    dispose() {
      for (const p of infraPuertos) { p.muelle.quitar(); p.grua.quitar(); p.contenedores.quitar(); }
      for (const g of grupoBarcos.values()) g.quitar();
      grupoBarcos.clear();
      ctx.grupos.suelo.remove(meshTroncal);
      if (meshCalles) ctx.grupos.suelo.remove(meshCalles);
      for (const l of lotes) l.dispose();
      for (const g of geos) g.dispose();
      for (const m of mats) m.dispose();
    },
  };
  ctx.servicios.vias = api;
  return api;
}
