// Sociales (A5): huelga (multitud que marcha en lazo con pancartas), epidemia (medallón con cruz y carpas sanitarias)
// y crimen alto (caseta con baliza y patrullas). Todo es geometría opaca y facetada, escrita cada cuadro en Pools.
// INV: se lee cuadro.w en cada cuadro, así «Negociar» (w.macro.strike) se nota enseguida; los tiempos de inicio y fin
//      salen de c.now (aplicar) o de cuadro.now (cambios de w entre syncs), nunca de performance.now ni de dt.
// INV: cantidades del modelo → N personas, carpas y patrullas están en formulas() (la página de prueba las imprime).
// TRAMPA: las carpas ocupan baldosas libres: baldosas() las devuelve por si la vegetación quiere esquivarlas.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { hash } from '../map.js';
import { PALETA, aMundo, clamp, facil, colorDe } from './comun.js';
import { Pool, matriz, crearPiezas, escalaMin } from './humo.js';

const CAMISAS = ['#e53935', '#fdd835', '#1e88e5', '#fafafa', '#e53935', '#fdd835', '#43a047'].map(colorDe);
const PIEL = ['#8d5a3c', '#c68e64', '#a8704a', '#e0b08a'].map(colorDe);
const K = {
  blanco: colorDe('#f4f2ee'), azul: colorDe(PALETA.efectos.patrullaFranja), oscuro: colorDe('#2b2f33'), cristal: colorDe('#25384d'),
  grava: colorDe(PALETA.suelo.grava), poste: colorDe('#3a3f44'), posteClaro: colorDe('#8c9399'), cruz: colorDe(PALETA.efectos.cruz), cruzFondo: colorDe(PALETA.efectos.cruzFondo),
  carpa: colorDe('#fbfaf7'), pared: colorDe('#e9e2d1'), caja: colorDe('#7aa6c2'), pancarta: colorDe('#f4f1ea'), amarilla: colorDe('#fdd835'),
  palo: colorDe('#5b4a3a'), rojo: colorDe('#d32f2f'), borde: colorDe('#e4dccb'), rojoLuz: colorDe('#ff2a1f'), rojoApag: colorDe('#4a0d0a'), azulLuz: colorDe('#3a86ff'), azulApag: colorDe('#101a44'),
};

// Cajas con color por vértice fundidas en una geometría (el coche de la patrulla).
function geoDeCajas(lista) {
  const partes = lista.map(([x0, x1, y0, y1, z0, z1, hex]) => {
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const n = g.toNonIndexed(); n.deleteAttribute('uv');
    const c = new THREE.Color(hex), cnt = n.attributes.position.count, a = new Float32Array(cnt * 3);
    for (let i = 0; i < cnt; i++) a.set([c.r, c.g, c.b], i * 3);
    n.setAttribute('color', new THREE.BufferAttribute(a, 3));
    return n;
  });
  return mergeGeometries(partes);
}
// Persona: piernas oscuras y torso (el color de la camisa multiplica ambos), prismas de 6 lados.
function geoPersona() {
  const parte = (g, y, v) => {
    g.translate(0, y, 0);
    const n = g.toNonIndexed(); n.deleteAttribute('uv');
    const cnt = n.attributes.position.count, a = new Float32Array(cnt * 3);
    for (let i = 0; i < cnt; i++) a.set([v, v, v], i * 3);
    n.setAttribute('color', new THREE.BufferAttribute(a, 3));
    return n;
  };
  return mergeGeometries([parte(new THREE.CylinderGeometry(0.36, 0.4, 0.44, 6), 0.22, 0.26), parte(new THREE.CylinderGeometry(0.42, 0.5, 0.56, 6), 0.72, 1)]);
}
function geoPatrulla() {
  return geoDeCajas([
    [-0.0425, 0.0425, 0.006, 0.022, -0.02, 0.02, '#f4f2ee'], [-0.04, 0.04, 0.011, 0.016, -0.0205, 0.0205, PALETA.efectos.patrullaFranja],
    [-0.022, 0.014, 0.022, 0.034, -0.016, 0.016, '#f4f2ee'], [-0.0205, 0.0125, 0.025, 0.032, -0.0165, 0.0165, '#25384d'],
    [-0.008, 0.004, 0.034, 0.0375, -0.012, 0.012, '#222428'],
    ...[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([sx, sz]) => [sx * 0.027 - 0.007, sx * 0.027 + 0.007, 0, 0.012, sz * 0.0205 - 0.0035, sz * 0.0205 + 0.0035, '#17191c']),
  ]);
}

// Lazo cuadrado de esquinas redondas (semilado h, radio rc), por longitud de arco s ∈ [0,1), en el sentido de las agujas
// del reloj visto desde arriba. Devuelve la posición relativa al centro y la dirección unitaria en o.{x,z,dx,dz}.
function lazo(h, rc, s, o) {
  const a = h - rc, L = 2 * a, A = (Math.PI * rc) / 2, P = 4 * L + 4 * A;
  let d = (((s % 1) + 1) % 1) * P;
  const rectas = [[-a, -h, 1, 0], [h, -a, 0, 1], [a, h, -1, 0], [-h, a, 0, -1]];
  const esquinas = [[a, -a, -Math.PI / 2], [a, a, 0], [-a, a, Math.PI / 2], [-a, -a, Math.PI]];
  for (let q = 0; q < 4; q++) {
    if (d < L) { const [x, z, dx, dz] = rectas[q]; o.x = x + dx * d; o.z = z + dz * d; o.dx = dx; o.dz = dz; return o; }
    d -= L;
    if (d < A) { const [cx, cz, f0] = esquinas[q], f = f0 + d / rc; o.x = cx + rc * Math.cos(f); o.z = cz + rc * Math.sin(f); o.dx = -Math.sin(f); o.dz = Math.cos(f); return o; }
    d -= A;
  }
  return o;
}
const perimetro = (h, rc) => 4 * 2 * (h - rc) + 2 * Math.PI * rc;

const LANES = [0.435, 0.478, 0.522, 0.565];     // semilados del lazo: del borde del lote a la calle
const RC = 0.06, V_MARCHA = 0.085, V_PATRULLA = 0.11;

export function crearSociales(ctx) {
  const { CAL, grupos, kit, relieve, map } = ctx;
  const gPersona = geoPersona(), gPatrulla = geoPatrulla();
  const gCaja = kit.geometria('caja'), gIco = kit.geometria('ico0'), gCil = kit.geometria('cil20'), gTecho = kit.geometria('dosAguas'), gTalud = kit.geometria('talud');
  const matFx = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0.1 });
  const matVc = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, vertexColors: true });
  const matLuz = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const sombras = CAL.nivel === 'alto';
  const pCuerpo = new Pool(grupos.efectos, gPersona, matVc, 256, { sombra: sombras, nombre: 'soc-cuerpos' });
  const pCabeza = new Pool(grupos.efectos, gIco, matFx, 256, { sombra: sombras, nombre: 'soc-cabezas' });
  const pCaja = new Pool(grupos.efectos, gCaja, matFx, 256, { sombra: CAL.nivel !== 'celular', nombre: 'soc-cajas' });
  const pTecho = new Pool(grupos.efectos, gTecho, matFx, 16, { sombra: CAL.nivel !== 'celular', nombre: 'soc-techos' });
  const pCil = new Pool(grupos.efectos, gCil, matFx, 32, { sombra: CAL.nivel !== 'celular', nombre: 'soc-cilindros' });
  const pCoche = new Pool(grupos.efectos, gPatrulla, matVc, 32, { sombra: sombras, nombre: 'soc-patrullas' });
  const pLuz = new Pool(grupos.efectos, gCaja, matLuz, 64, { sombra: false, recibe: false, nombre: 'soc-luces' });
  const pEmblema = new Pool(grupos.efectos, gCil, matLuz, 8, { sombra: false, recibe: false, nombre: 'soc-emblema' });
  const pTalud = new Pool(grupos.efectos, gTalud, matFx, 16, { sombra: CAL.nivel !== 'celular', nombre: 'soc-taludes' });
  const pools = [pCuerpo, pCabeza, pCaja, pTecho, pCil, pCoche, pLuz, pEmblema, pTalud];
  const { marco, pz } = crearPiezas();
  const humo = () => ctx.servicios.humo;

  const regs = new Map();             // id de región → estado
  let ocupadas = new Set(), version = 0;
  const tmp = { x: 0, z: 0, dx: 0, dz: 0 }, tmpC = new THREE.Color();

  function reg(id) {
    let R = regs.get(id);
    if (!R) {
      const cap = map.capitals[id], { x, z } = aMundo(cap.i, cap.j);
      R = { id, idx: [...Object.keys(map.capitals)].indexOf(id), cap, x, z, y: relieve.alturaLote(cap), huelga: null, epi: null, crimen: null, personas: null };
      regs.set(id, R);
    }
    return R;
  }

  // ------------------------------------------------------------ cantidades
  const nGente = (CALgente, lfShare, strike) => Math.min(CALgente, Math.round(CALgente * (0.4 + 0.6 * lfShare / 0.34) * clamp(strike / 0.08, 0.3, 1)));
  const nCarpas = (sick) => clamp(1 + Math.floor(sick / 0.02), 1, 4);
  const nPatrullas = (ratio) => clamp(1 + Math.floor((ratio - 1.15) / 0.15), 1, 4);

  // Baldosas libres cerca de la capital (misma región, sin lote ni vivienda), planas primero; conserva las ya elegidas.
  function elegirCarpas(R, n) {
    const previas = R.epi.carpas.filter((c) => !ocupadas.has(c.tile.idx));
    const usadas = new Set(previas.map((c) => c.tile.idx));
    // Cuanto más alto el zócalo de grava (borde de terraza), peor candidata: un zócalo alto se lee como un plinto.
    const cand = (map.byRegion[R.id] ?? []).filter((t) => !t.water && !ocupadas.has(t.idx) && !usadas.has(t.idx)).map((t) => {
      // La explanada se nivela a la altura del centro (no a la del punto más alto de la baldosa): en ladera queda la mitad de zócalo.
      const { x, z } = aMundo(t.i, t.j), top = relieve.alturaEn(x, z);
      const bajo = Math.min(top, ...[[-0.31, -0.31], [0.31, -0.31], [-0.31, 0.31], [0.31, 0.31]].map(([a, b]) => relieve.alturaEn(x + a, z + b)));
      const alto = Math.max(0.012, top - bajo + 0.01);
      return { tile: t, x, z, y: bajo, alto, t0: null, ry: hash(t.i, t.j, 66) < 0.5 ? 0 : Math.PI / 2, p: Math.hypot(t.i - R.cap.i, t.j - R.cap.j) + 14 * relieve.pendiente(t) + 60 * alto };
    }).sort((a, b) => a.p - b.p);
    const out = previas.slice(0, n);
    for (const c of cand) {
      if (out.length >= n) break;
      delete c.p; out.push(c);
    }
    return out;
  }

  // Estado desde w: arranques y finales de cada efecto con el reloj `now`. inicial = partida nueva (ya está todo armado).
  function refrescar(w, now, inicial = false) {
    if (!w) return;
    const strike = w.macro?.strike ?? 0;
    const lfTot = w.regions.reduce((a, r) => a + r.lf, 0) || 1;
    const t0 = inicial ? now - 6000 : now;
    for (const r of w.regions) {
      const R = reg(r.id);
      // Huelga
      const N = strike > 0 ? nGente(CAL.gente, r.lf / lfTot, strike) : 0;
      if (N > 0) {
        if (!R.huelga) R.huelga = { t0, tFin: null, N };
        else if (R.huelga.tFin != null) { R.huelga.t0 = now; R.huelga.tFin = null; }
        R.huelga.N = N;
      } else if (R.huelga && R.huelga.tFin == null) R.huelga.tFin = now;
      // Epidemia
      if (r.sick > 0.02) {
        if (!R.epi) R.epi = { t0, tFin: null, carpas: [], sick: r.sick, nPedido: -1, ver: -1 };
        else if (R.epi.tFin != null) { R.epi.t0 = now; R.epi.tFin = null; R.epi.carpas = []; R.epi.nPedido = -1; }
        R.epi.sick = r.sick;
        const n = nCarpas(r.sick);
        if (R.epi.nPedido !== n || R.epi.ver !== version) {       // solo si cambió el pedido o el suelo ocupado (no cada cuadro)
          R.epi.nPedido = n; R.epi.ver = version;
          const prev = R.epi.carpas, nuevas = elegirCarpas(R, n);
          nuevas.forEach((c, k) => { const p = prev.find((q) => q.tile.idx === c.tile.idx); c.t0 = p ? p.t0 : (inicial ? now - 6000 : now + 500 + k * 400); });
          R.epi.carpas = nuevas;
        }
      } else if (R.epi && R.epi.tFin == null) R.epi.tFin = now;
      // Crimen
      const ratio = r.crime / r.crimeBase;
      if (ratio > 1.15) {
        if (!R.crimen) R.crimen = { t0, tFin: null, n: 1 };
        else if (R.crimen.tFin != null) { R.crimen.t0 = now; R.crimen.tFin = null; }
        R.crimen.n = nPatrullas(ratio); R.crimen.ratio = ratio;
      } else if (R.crimen && R.crimen.tFin == null) R.crimen.tFin = now;
    }
  }

  // ------------------------------------------------------------ huelga
  function personasDe(R) {
    if (R.personas) return R.personas;
    const n = Math.max(CAL.gente, 1);
    // Una columna densa de 4 carriles (la marcha), no puntos sueltos: se lee como multitud desde lejos. along = metros tras la cabeza.
    R.personas = Array.from({ length: n }, (_, k) => ({
      lane: LANES[k % 4], along: Math.floor(k / 4) * 0.064 + (k % 2) * 0.03 + 0.012 * hash(R.idx, k, 50), ph: hash(R.idx, k, 51) * 6.283, camisa: CAMISAS[Math.floor(hash(R.idx, k, 52) * CAMISAS.length)],
      piel: PIEL[Math.floor(hash(R.idx, k, 53) * 4)], pancarta: k % 6 === 0 ? (k % 12 === 0 ? K.pancarta : K.rojo) : null, alto: 0.94 + 0.12 * hash(R.idx, k, 54),
      bandera: k === 1,                       // abandera la marcha: asta alta con bandera roja, se ve desde la vista general
    }));
    return R.personas;
  }
  // INV: la figura mide ×2,2 respecto de 0,037 u (exagerada a propósito) y nunca baja de ~8 px en pantalla: desde la vista general
  // la marcha se lee como un bloque compacto de colores con pancartas rojas y blancas. N sigue formulas(), no cambia.
  function dibujarHuelga(R, now, cuadro) {
    const H = R.huelga;
    const pres = H.tFin == null ? facil.salida((now - H.t0) / 1500) : 1 - facil.entradaSalida((now - H.tFin) / 2000);
    if (pres <= 0.005) { if (H.tFin != null && now - H.tFin >= 2000) R.huelga = null; return; }
    const t = now / 1000, N = Math.min(H.N, personasDe(R).length);
    const pers = personasDe(R);
    const kp = Math.max(2.2, escalaMin(cuadro, R.x, R.y, R.z, 0.037, 6.5, 4)), ks = Math.min(kp, 2.6), kq = Math.min(kp * 1.36, 4.2);   // figura, separación del bloque, pancartas (≈ ×3 de cerca)
    for (let k = 0; k < N; k++) {
      const p = pers[k], h = 0.5 + (p.lane - 0.5) * ks, P = perimetro(h, RC);
      lazo(h, RC, R.idx * 0.17 + (t * V_MARCHA - p.along * ks) / P, tmp);
      let x = R.x + tmp.x, z = R.z + tmp.z;
      if (H.tFin != null) { const f = (1 - pres) * 0.8 / Math.max(0.2, Math.hypot(tmp.x, tmp.z)); x += tmp.x * f; z += tmp.z * f; } // se dispersan hacia afuera
      const dentro = Math.abs(tmp.x) < 0.45 && Math.abs(tmp.z) < 0.45;
      const y = Math.max(relieve.alturaEn(x, z), dentro ? R.y : -9) + Math.abs(Math.sin(t * 9 + p.ph)) * 0.005 * kp;
      const ry = Math.atan2(-tmp.dz, tmp.dx), e = pres * p.alto;
      pCuerpo.poner(matriz(x, y, z, ry, 0.037 * pres * kp, 0.037 * e * kp, 0.037 * pres * kp, 0.05 * Math.sin(t * 9 + p.ph), 0), p.camisa);
      pCabeza.poner(matriz(x, y + 0.035 * e * kp, z, ry, 0.027 * pres * kp), p.piel);
      if (p.pancarta) {
        marco(x, y, z, ry, 0, kq);                                  // el marco escala las piezas: poste, tablero y franja
        const franja = p.pancarta === K.rojo ? K.pancarta : K.rojo;
        pz(pCaja, 0.004, 0.02, 0.02, 0.005 * pres, 0.15 * e, 0.005 * pres, K.palo);
        pz(pCaja, 0.004, 0.115 * e, 0.02, 0.1 * pres, 0.052 * pres, 0.006, p.pancarta);
        pz(pCaja, 0.004, 0.133 * e, 0.02, 0.101 * pres, 0.012 * pres, 0.0076, franja);
      }
      if (p.bandera) {
        marco(x, y, z, ry, 0, kq);
        const on = Math.sin(t * 3 + p.ph) * 0.12;
        pz(pCaja, 0.0, 0.01, -0.03, 0.006 * pres, 0.22 * e, 0.006 * pres, K.palo);                         // asta
        pz(pCaja, -0.05, 0.14 * e, -0.03, 0.1 * pres, 0.07 * pres, 0.005, K.rojo, 0, on);                  // bandera que ondea
        pz(pCaja, -0.05, 0.158 * e, -0.03, 0.101 * pres, 0.014 * pres, 0.0066, K.pancarta, 0, on);
      }
    }
  }

  // ------------------------------------------------------------ epidemia
  function dibujarEpidemia(R, now, cuadro) {
    const E = R.epi, cam = cuadro.camara?.position;
    const pres = E.tFin == null ? facil.rebote((now - E.t0) / 500) : 1 - facil.salida((now - E.tFin) / 500);
    if (E.tFin != null && now - E.tFin >= 600) { R.epi = null; return; }
    if (pres > 0.005) {
      // Medallón de frente a la cámara en un poste junto a la capital, latiendo ±12 % a 0,64 Hz.
      const t = now / 1000, px = R.x - 0.5, pz0 = R.z + 0.5, base = Math.max(relieve.alturaEn(px, pz0), R.y);
      const hy = base + 1.32 + Math.sin(t * 1.5) * 0.015, puls = pres * (1 + 0.12 * Math.sin(t * Math.PI * 2 * 0.64));
      const dx = (cam?.x ?? 1) - px, dz = (cam?.z ?? 1) - pz0, ry = Math.atan2(dx, dz), ax = Math.sin(ry), az = Math.cos(ry);
      pCil.poner(matriz(px, base, pz0, 0, 0.009, hy - base - 0.17 * puls, 0.009), K.posteClaro);
      const D = 0.34 * puls;
      // El emblema va sin iluminar (material de luz): se lee como un icono, igual de nítido a toda hora.
      pEmblema.poner(matriz(px - ax * 0.011, hy, pz0 - az * 0.011, ry, D * 1.1, 0.014, D * 1.1, Math.PI / 2, 0), K.cruz);              // aro rojo
      pEmblema.poner(matriz(px - ax * 0.002, hy, pz0 - az * 0.002, ry, D, 0.02, D, Math.PI / 2, 0), K.cruzFondo);                       // disco blanco
      const cz = 0.022 * puls, bx = px + ax * cz, bz = pz0 + az * cz;
      pLuz.poner(matriz(bx, hy - 0.095 * puls, bz, ry, 0.056 * puls, 0.19 * puls, 0.008), K.cruz);                                    // cruz
      pLuz.poner(matriz(bx, hy - 0.028 * puls, bz, ry, 0.19 * puls, 0.056 * puls, 0.008), K.cruz);
    }
    // Carpas sanitarias: una a una, sobre una explanada de color plano con borde. La explanada (talud de grava + losa con bordillo) se
    // apoya en el relieve y no cambia de tamaño; la carpa, un prisma cerrado (paredes + techo a dos aguas) sobre la losa, sí crece
    // desde la vista general (tamaño mínimo ~20 px).
    E.carpas.forEach((c) => {
      const k = facil.rebote((now - c.t0) / 450) * (E.tFin == null ? 1 : 1 - facil.salida((now - E.tFin) / 500));
      if (k <= 0.005) return;
      marco(c.x, c.y, c.z, c.ry);
      pz(pTalud, 0, 0, 0, 0.66, c.alto, 0.66, K.grava);
      pz(pCaja, 0, c.alto, 0, 0.545, 0.006, 0.545, K.borde);           // bordillo claro
      pz(pCaja, 0, c.alto + 0.006, 0, 0.5, 0.002, 0.5, K.grava);        // losa plana de grava
      const kc = escalaMin(cuadro, c.x, c.y, c.z, 0.32, 20, 1.7) * k;
      marco(c.x, c.y + c.alto + 0.008, c.z, c.ry, 0, kc);
      pz(pCaja, 0, 0, 0, 0.3, 0.055, 0.27, K.pared);
      pz(pTecho, 0, 0.055, 0, 0.32, 0.1, 0.29, K.carpa);
      // Cruz sobre los dos faldones del techo (en el plano de la pendiente): la cámara siempre ve una, gire como gire la carpa.
      const ang = -Math.atan2(0.1, 0.16), cy = 0.055 + 0.05 + 0.003;
      for (const s of [1, -1]) {
        pz(pLuz, 0.078 * s, cy, 0, 0.115, 0.004, 0.03, K.cruz, ang * s);
        pz(pLuz, 0.078 * s, cy, 0, 0.03, 0.004, 0.115, K.cruz, ang * s);
      }
      pz(pCaja, 0.12, 0, 0.2, 0.09, 0.04, 0.07, K.caja);               // cajas de suministros
      pz(pCaja, 0.2, 0, 0.12, 0.07, 0.03, 0.07, K.caja, 0, 0.5);
    });
  }

  // ------------------------------------------------------------ crimen
  function dibujarCrimen(R, now) {
    const Cr = R.crimen;
    const pres = Cr.tFin == null ? facil.rebote((now - Cr.t0) / 500) : 1 - facil.salida((now - Cr.tFin) / 500);
    if (Cr.tFin != null && now - Cr.tFin >= 600) { R.crimen = null; return; }
    if (pres <= 0.005) return;
    const t = now / 1000, bx = R.x + 0.37, bz = R.z - 0.37, by = R.y;
    // Caseta: base de grava, cuerpo blanco con franja azul, ventanas y techo; el mástil lleva la baliza.
    marco(bx, by, bz, 0, 0, pres);
    pz(pCaja, 0, 0, 0, 0.17, 0.018, 0.17, K.grava);
    pz(pCaja, 0, 0.018, 0, 0.11, 0.07, 0.11, K.blanco);
    pz(pCaja, 0, 0.048, 0, 0.114, 0.016, 0.114, K.azul);
    pz(pCaja, 0.0555, 0.062, 0, 0.002, 0.022, 0.07, K.cristal); pz(pCaja, 0, 0.062, 0.0555, 0.07, 0.022, 0.002, K.cristal);
    pz(pCaja, 0, 0.088, 0, 0.135, 0.009, 0.135, K.oscuro);
    pz(pCil, 0, 0.097, 0, 0.012, 0.25, 0.012, K.poste);
    pz(pCil, 0, 0.345, 0, 0.05, 0.014, 0.05, K.oscuro);
    const on = Math.floor(t * 3) % 2 === 0, a = t * 6, ox = Math.cos(a) * 0.016, oz = -Math.sin(a) * 0.016;
    marco(bx, by, bz, a, 0, pres);
    pz(pLuz, 0.014, 0.359, 0, 0.026, 0.032, 0.036, on ? K.rojoLuz : K.rojoApag);
    pz(pLuz, -0.014, 0.359, 0, 0.026, 0.032, 0.036, on ? K.azulApag : K.azulLuz);
    humo()?.luz(bx, by + 0.4, bz, on ? '#ff2a1f' : '#2f6bff', 0.7 * pres, 0.8);
    // Patrullas: salen una a una de la caseta y dan vueltas por la calle que rodea la capital.
    const h = 0.535, P = perimetro(h, RC), n = Cr.n;
    const sNE = (2 * (h - RC) + (Math.PI * RC) / 4) / P;    // punto del lazo más cercano a la caseta (esquina nordeste)
    for (let k = 0; k < n; k++) {
      const salida = (now - Cr.t0 - k * 3000) / 1000;
      const e = clamp(salida / 0.8);
      if (e <= 0.01) continue;
      lazo(h, RC, sNE + (Math.max(0, salida) * V_PATRULLA) / P, tmp);
      const x = R.x + tmp.x, z = R.z + tmp.z, y = Math.max(relieve.alturaEn(x, z), -9) + 0.003;
      const ry = Math.atan2(-tmp.dz, tmp.dx);
      pCoche.poner(matriz(x, y, z, ry, e * 1.3), null);
      marco(x, y, z, ry, 0, e * 1.3);
      pz(pLuz, -0.003, 0.0385, -0.008, 0.008, 0.007, 0.008, on ? K.rojoLuz : K.rojoApag);
      pz(pLuz, -0.003, 0.0385, 0.008, 0.008, 0.007, 0.008, on ? K.azulApag : K.azulLuz);
    }
  }

  // ------------------------------------------------------------ ciclo
  const api = {
    aplicar(c) {
      if (c.reset) regs.clear();
      ocupadas = c.ocupadas ?? ocupadas; version++;
      refrescar(c.w, c.now, c.reset);
    },
    actualizar(cuadro) {
      const now = cuadro.now;
      if (cuadro.w) refrescar(cuadro.w, now);
      for (const p of pools) p.empezar();
      for (const R of regs.values()) {
        if (R.huelga) dibujarHuelga(R, now, cuadro);
        if (R.epi) dibujarEpidemia(R, now, cuadro);
        if (R.crimen) dibujarCrimen(R, now);
      }
      for (const p of pools) p.terminar();
    },
    alCambiarCalidad(C) { const a = C.nivel === 'alto'; pCuerpo.sombra = a; pCabeza.sombra = a; pCoche.sombra = a; },
    baldosas() { const s = new Set(); for (const R of regs.values()) for (const c of R.epi?.carpas ?? []) s.add(c.tile.idx); return s; },
    formulas: () => ({
      gente: 'N = min(CAL.gente, round(CAL.gente·(0,4 + 0,6·lfShare/0,34)·clamp(strike/0,08, 0,3, 1)))',
      carpas: 'carpas = clamp(1 + floor(sick/0,02), 1, 4)',
      patrullas: 'patrullas = clamp(1 + floor((crime/crimeBase − 1,15)/0,15), 1, 4)',
      nGente, nCarpas, nPatrullas,
    }),
    estado() {
      const o = { huelga: {}, epidemia: {}, crimen: {} };
      for (const R of regs.values()) {
        if (R.huelga) o.huelga[R.id] = R.huelga.N;
        if (R.epi) { o.epidemia[R.id] = R.epi.carpas.length; (o.zocalos ??= {})[R.id] = R.epi.carpas.map((c) => ({ i: c.tile.i, j: c.tile.j, alto: +c.alto.toFixed(3) })); }
        if (R.crimen) o.crimen[R.id] = R.crimen.n;
      }
      return o;
    },
    presupuesto: () => ({ tri: pools.reduce((a, p) => a + p.triangulos, 0), llamadas: pools.reduce((a, p) => a + p.llamadas, 0) }),
    dispose() {
      regs.clear();
      for (const p of pools) p.dispose();
      gPersona.dispose(); gPatrulla.dispose(); matFx.dispose(); matVc.dispose(); matLuz.dispose();
    },
  };
  ctx.servicios.sociales = api;
  return api;
}
