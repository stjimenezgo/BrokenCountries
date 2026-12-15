// Humo, polvo y luces de efectos (A5).
// Bocanadas de geometría facetada y OPACA: nacen pequeñas, crecen y se encogen hasta desaparecer (sin alfa, sin desenfoque).
// INV: todo depende de cuadro.now (nunca de performance.now ni de dt): con ?congelar la columna queda poblada y quieta.
// INV: un emisor nace con `desde` (ms del reloj de animación) y al primer cuadro se «rellenan» las bocanadas que ya
//      habrían salido entre `desde` y `now`; sin `desde` arranca con la columna entera (chimeneas que ya humeaban).
// TRAMPA: las bocanadas son instancias de UNA malla que se reescribe entera cada cuadro (Pool); no uses kit.lote aquí.
// Además del contrato exporta Pool, matriz y facetar, que reutilizan eventos.js y sociales.js.
import * as THREE from 'three';
import { hash } from '../map.js';
import { PALETA, clamp, lerp } from './comun.js';

// ------------------------------------------------------------ utilidades compartidas
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
// Matriz de traslación + giros (orden YXZ: primero el rumbo) + escala. Devuelve una matriz COMPARTIDA: úsala ya.
export function matriz(x, y, z, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0) {
  _e.set(rx, ry, rz, 'YXZ'); _q.setFromEuler(_e);
  return _m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
}

// Piezas en un marco local (la grúa, el camión, la gente con pancarta): marco(x, y, z, rumbo, cabeceo, escala) fija el marco
// del conjunto y pz(pool, lx, ly, lz, w, h, d, color, rz, ry, rx) pone una caja o cilindro (origen en su base) en ese marco.
export function crearPiezas() {
  const F = new THREE.Matrix4(), L = new THREE.Matrix4(), W = new THREE.Matrix4();
  const q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3();
  return {
    marco: (x, y, z, ry = 0, pitch = 0, esc = 1) => F.compose(p.set(x, y, z), q.setFromEuler(e.set(0, ry, pitch, 'YXZ')), s.set(esc, esc, esc)),
    pz(pool, lx, ly, lz, w, h, d, color, rz = 0, ry = 0, rx = 0) {
      L.compose(p.set(lx, ly, lz), q.setFromEuler(e.set(rx, ry, rz, 'YXZ')), s.set(w, h, d));
      pool.poner(W.multiplyMatrices(F, L), color);
    },
  };
}

// Píxeles CSS que mide 1 u en el punto (x, y, z) con la cámara del cuadro. INV: solo lectura de cuadro.camara y cuadro.alto.
export function pxPorU(cuadro, x, y, z) {
  const c = cuadro?.camara;
  if (!c || !cuadro.alto) return 60;
  const d = Math.max(1, Math.hypot(c.position.x - x, c.position.y - y, c.position.z - z));
  return cuadro.alto / (2 * d * Math.tan((c.fov * Math.PI) / 360));
}
// Factor (≥ 1, ≤ tope) que hace que algo de `tamU` unidades mida al menos `pxMin` píxeles: lo importante no se pierde desde la vista general.
export const escalaMin = (cuadro, x, y, z, tamU, pxMin, tope = 4) => clamp(pxMin / (pxPorU(cuadro, x, y, z) * tamU), 1, tope);

// Normales planas (facetado) y sin atributos de más.
export function facetar(g) {
  const n = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(n.attributes)) if (k !== 'position' && k !== 'color') n.deleteAttribute(k);
  n.computeVertexNormals();
  return n;
}

// Pool: una InstancedMesh que se reescribe en cada cuadro (empezar → poner… → terminar). Crece ×2 si se llena.
// Se usa para todo lo que se mueve o cambia cada cuadro (gente, bocanadas, llamas): una sola subida por malla.
export class Pool {
  constructor(padre, geo, mat, cap = 64, { sombra = false, recibe = true, nombre = '' } = {}) {
    this.padre = padre; this.geo = geo; this.mat = mat;
    this.opts = { sombra, recibe, nombre };
    this.cap = Math.max(1, cap | 0); this.n = 0;
    this.tri = (geo.index ? geo.index.count : geo.attributes.position.count) / 3;
    this.malla = this._crear(this.cap);
  }
  _crear(cap) {
    const m = new THREE.InstancedMesh(this.geo, this.mat, cap);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3);
    m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    m.frustumCulled = false;                  // las instancias abarcan el mapa: la esfera envolvente quedaría vieja
    m.castShadow = this.opts.sombra; m.receiveShadow = this.opts.recibe;
    m.name = this.opts.nombre; m.count = 0; m.visible = false;
    this.padre.add(m);
    return m;
  }
  empezar() { this.n = 0; }
  poner(m4, color) {
    if (this.n >= this.cap) this._crecer();
    const i = this.n++, M = this.malla;
    m4.toArray(M.instanceMatrix.array, i * 16);
    if (color) { const a = M.instanceColor.array; a[i * 3] = color.r; a[i * 3 + 1] = color.g; a[i * 3 + 2] = color.b; }
    else { const a = M.instanceColor.array; a[i * 3] = a[i * 3 + 1] = a[i * 3 + 2] = 1; }
  }
  terminar() {
    const M = this.malla, n = this.n;
    M.count = n; M.visible = n > 0;
    if (!n) return;
    M.instanceMatrix.clearUpdateRanges(); M.instanceMatrix.addUpdateRange(0, n * 16); M.instanceMatrix.needsUpdate = true;
    M.instanceColor.clearUpdateRanges(); M.instanceColor.addUpdateRange(0, n * 3); M.instanceColor.needsUpdate = true;
  }
  _crecer() {
    const vieja = this.malla, cap = this.cap * 2, nueva = this._crear(cap);
    nueva.instanceMatrix.array.set(vieja.instanceMatrix.array); nueva.instanceColor.array.set(vieja.instanceColor.array);
    this.padre.remove(vieja); vieja.dispose();
    this.cap = cap; this.malla = nueva;
  }
  set sombra(v) { this.malla.castShadow = !!v; }
  get triangulos() { return this.malla.visible ? this.n * this.tri : 0; }
  get llamadas() { return this.malla.visible ? 1 : 0; }
  dispose() { this.padre.remove(this.malla); this.malla.dispose(); }
}

// Bocanada: icosfera de 80 caras con abolladuras deterministas (la misma función de la posición en los vértices
// repetidos, así no se abre) y un oscurecimiento hacia abajo por color de vértice (volumen sin luces extra).
// detalle 2 (320 caras) y abolladura baja = bocanada de humo denso más redonda: con 80 caras y abolladuras fuertes se leía como roca.
function geoBocanada(detalle = 1, abolla = 0.16) {
  const g = new THREE.IcosahedronGeometry(1, detalle);
  const p = g.attributes.position;
  for (let k = 0; k < p.count; k++) {
    const x = p.getX(k), y = p.getY(k), z = p.getZ(k);
    const s = 1 + abolla * Math.sin(x * 5.3 + y * 3.1) * Math.cos(z * 4.7 - y * 2.3);
    p.setXYZ(k, x * s, y * s * 0.88, z * s);
  }
  const n = facetar(g);
  const col = new Float32Array(n.attributes.position.count * 3), pos = n.attributes.position;
  for (let f = 0; f < pos.count; f += 3) {
    const cy = (pos.getY(f) + pos.getY(f + 1) + pos.getY(f + 2)) / 3;
    const v = lerp(0.8, 1.04, clamp((cy + 0.9) / 1.8)) * (0.97 + 0.06 * hash(f, 3, 91));
    for (let k = 0; k < 3; k++) col.set([v, v, v], (f + k) * 3);
  }
  n.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return n;
}

const VIENTO = new THREE.Vector3(0.55, 0, -0.35).normalize(); // hacia la derecha de la pantalla en la cámara por defecto
const TOPE = { alto: 900, medio: 520, celular: 240 };         // bocanadas vivas como mucho

export function crearHumo(ctx) {
  const { CAL, grupos } = ctx;
  const geo = geoBocanada(), geoF = geoBocanada(2, 0.11);
  // Las caras siguen facetadas pero la normal se inclina hacia arriba (`arriba`): el contraste entre facetas baja y la bocanada se lee
  // como nube (con la normal pura parecía un montón de rocas). El humo denso (incendio, polvo) se inclina más y lleva un emisivo
  // tenue: sin él, el #3a3633 con la sombra del sol queda negro y azulado.
  const crearMat = (arriba, clave, emisivo = 0) => {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 1, metalness: 0, emissive: 0xffffff, emissiveIntensity: 0 });
    if (emisivo) { m.emissive.set('#3b3631'); m.emissiveIntensity = emisivo; }
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>',
        `vec3 objectNormal = normalize(mix(vec3(normal), vec3(0.0, 1.0, 0.0), ${arriba.toFixed(2)}));\n#ifdef USE_TANGENT\nvec3 objectTangent = vec3(tangent.xyz);\n#endif`);
    };
    m.customProgramCacheKey = () => clave;
    return m;
  };
  const mat = crearMat(0.5, 'humo-nube'), matF = crearMat(0.68, 'humo-nube-denso', 0.8);
  // Dos mallas: la que proyecta sombra en «medio» (incendio y polvo, pocas bocanadas) y la de las chimeneas (solo en «alto»).
  const pClaro = new Pool(grupos.efectos, geo, mat, 256, { sombra: CAL.nivel === 'alto', nombre: 'humo' });
  const pFuerte = new Pool(grupos.efectos, geoF, matF, 64, { sombra: CAL.nivel !== 'celular', nombre: 'humo-fuerte' });
  const emisores = new Map();
  let nEmisor = 0, cont = 0;
  let vivas = [];                 // bocanadas vivas (objetos planos; se descartan al morir)
  let ultimoNow = 0;
  const tmpC = new THREE.Color();

  // ---- luces puntuales de efectos: un grupo FIJO de CAL.lucesPuntuales (cambiar el número recompila todos los programas)
  const luces = [];
  for (let k = 0; k < (CAL.lucesPuntuales | 0); k++) {
    const L = new THREE.PointLight(0xff8a3d, 0, 2.2, 2);
    L.castShadow = false; grupos.efectos.add(L); luces.push(L);
  }
  let candidatos = [], candidatosPrev = [];

  function nacer(e, b) {
    const sd = hash(e.id, e.cont++, 7), sd2 = hash(e.id, e.cont, 8);
    const env = e.intensidad ? clamp(e.intensidad(b - (e.desde ?? b))) : 1;
    if (env <= 0.02) return;
    vivas.push({
      x0: e.pos.x + (sd - 0.5) * e.escala * 0.012, y0: e.pos.y, z0: e.pos.z + (sd2 - 0.5) * e.escala * 0.012,
      b, vida: e.vida, r0: e.escala * 0.018 * env, r1: e.escala * e.crece * env * (0.82 + 0.36 * sd2), sub: e.subida * (0.86 + 0.28 * sd),
      jx: (hash(e.id, e.cont, 9) - 0.5) * e.dispersion * e.escala * 0.07, jz: (hash(e.id, e.cont, 10) - 0.5) * e.dispersion * e.escala * 0.07, tono: 0.88 + 0.24 * hash(e.id, e.cont, 11),
      vx: VIENTO.x * e.viento, vz: VIENTO.z * e.viento, seed: sd, seed2: sd2, wob: 0.012 * e.escala,
      c0: e.c0, c1: e.c1, fuerte: e.fuerte, ach: e.ach, acel: e.acel,
    });
  }

  const api = {
    // pos: Vector3 del punto de salida. tasa: 1 = 6 bocanadas vivas a la vez (tope 2). escala: radio relativo (1 = chimenea).
    // Extras: desde/hasta (ms del reloj de animación), colorFin, subida (u/s), viento, crece (radio final por escala),
    // fuerte (sombra y malla de humo denso), intensidad(msDesdeElInicio) → 0..1 que modula el tamaño al nacer.
    // intervalo (ms entre bocanadas; sustituye a la tasa: columna de bocanadas SEPARADAS), acel (0..1: la columna sube cada vez más
    // rápido y las bocanadas se separan con la altura) y ach (alto relativo de cada bocanada).
    emisor(pos, { tasa = 1, color = PALETA.efectos.humoChimenea, escala = 1, vida = 4, desde = null, hasta = null, colorFin = null,
      subida = 0.11, viento = 0.055, crece = 0.07, dispersion = 0, fuerte = false, intensidad = null, intervalo = null, acel = 0, ach = 0.9 } = {}) {
      const id = ++nEmisor;
      emisores.set(id, { id, pos: pos.clone(), tasa, escala, vida, desde, hasta, subida, viento, crece, dispersion, fuerte, intensidad, intervalo, acel, ach, cont: 0, prox: null,
        c0: new THREE.Color(color), c1: new THREE.Color(colorFin ?? color) });
      return id;
    },
    mover(h, pos) { emisores.get(h)?.pos.copy(pos); },
    ajustar(h, { tasa, escala, color } = {}) {
      const e = emisores.get(h);
      if (!e) return;
      if (tasa != null) e.tasa = tasa;
      if (escala != null) e.escala = escala;
      if (color != null) { e.c0.set(color); e.c1.set(color); }
    },
    quitar(h) { emisores.delete(h); },
    // Ráfaga: n bocanadas escalonadas en `dur` ms alrededor de pos (polvo al quebrar, estela del camión). desde = ms de inicio.
    // Se abren en anillo (velocidad radial `abre` u/s) y bajas (aplanadas): polvo que sale a ras de suelo, no rocas apiladas.
    rafaga(pos, { n = 6, color = '#cdbd9a', colorFin = '#9d8f78', escala = 1, vida = 1.6, radio = 0.1, desde = 0, dur = 500, subida = 0.05, fuerte = true, abre = 0.012, ach = 0.9 } = {}) {
      const c0 = new THREE.Color(color), c1 = new THREE.Color(colorFin);
      const id = ++cont;
      for (let k = 0; k < n; k++) {
        const a = hash(id, k, 21) * Math.PI * 2, r = radio * (0.3 + 0.7 * hash(id, k, 22));
        vivas.push({
          x0: pos.x + Math.cos(a) * r, y0: pos.y + 0.01 + 0.015 * hash(id, k, 24), z0: pos.z + Math.sin(a) * r,
          b: desde + (n > 1 ? (k / (n - 1)) * dur : 0), vida: vida * (0.8 + 0.4 * hash(id, k, 23)), r0: escala * 0.02, r1: escala * 0.085 * (0.8 + 0.5 * hash(id, k, 25)),
          sub: subida, vx: Math.cos(a) * abre + VIENTO.x * 0.03, vz: Math.sin(a) * abre + VIENTO.z * 0.03, seed: hash(id, k, 26), seed2: hash(id, k, 27), wob: 0.004,
          c0, c1, fuerte, ach,
        });
      }
    },
    // Bocanadas sueltas con posición y nacimiento propios: lista [{ x, y, z, b }] (estela del camión). Mismas opciones que rafaga.
    puntos(lista, { color = '#cdbd9a', colorFin = '#9d8f78', escala = 1, vida = 1.2, subida = 0.04, fuerte = false, ach = 0.9 } = {}) {
      const c0 = new THREE.Color(color), c1 = new THREE.Color(colorFin), id = ++cont;
      lista.forEach((q, k) => vivas.push({
        x0: q.x, y0: q.y, z0: q.z, b: q.b, vida: vida * (0.8 + 0.4 * hash(id, k, 31)), r0: escala * 0.016, r1: escala * 0.06 * (0.8 + 0.5 * hash(id, k, 32)),
        sub: subida, vx: VIENTO.x * 0.03, vz: VIENTO.z * 0.03, seed: hash(id, k, 33), seed2: hash(id, k, 34), wob: 0.004, c0, c1, fuerte, ach,
      }));
    },
    // Una luz puntual para ESTE cuadro; las CAL.lucesPuntuales más cercanas a la cámara se la quedan (con un cuadro de retraso).
    luz(x, y, z, color, intensidad, distancia = 1.8) { candidatos.push({ x, y, z, color, intensidad, distancia }); },
    actualizar(cuadro) {
      const now = cuadro.now;
      // 1. luces: reparto del cuadro anterior
      [candidatos, candidatosPrev] = [candidatosPrev, candidatos]; candidatos.length = 0;
      const cam = cuadro.camara?.position;
      if (cam) for (const c of candidatosPrev) c.d = (c.x - cam.x) ** 2 + (c.y - cam.y) ** 2 + (c.z - cam.z) ** 2;
      candidatosPrev.sort((a, b) => a.d - b.d);
      luces.forEach((L, k) => {
        const c = candidatosPrev[k];
        if (!c) { L.intensity = 0; return; }
        L.position.set(c.x, c.y, c.z); L.color.set(c.color); L.intensity = c.intensidad; L.distance = c.distancia;
      });
      // 2. emisión (rellena hacia atrás lo que salió entre `prox` y ahora)
      const tope = TOPE[CAL.nivel] ?? 500, scale = Math.min(1, CAL.nivel === 'celular' ? 0.6 : 1);
      for (const e of emisores.values()) {
        if (e.tasa <= 0) { e.prox = now; continue; }    // parado: al reanudar no se rellena el atraso
        const interv = e.intervalo != null ? e.intervalo / scale : (e.vida * 1000) / (6 * Math.min(e.tasa, 2) * scale);
        if (e.prox == null) e.prox = e.desde ?? now - e.vida * 1000;
        e.prox = Math.max(e.prox, now - e.vida * 1000);
        let g = 0;
        while (e.prox <= now && (e.hasta == null || e.prox < e.hasta) && g++ < 60) {
          if (vivas.length < tope) nacer(e, e.prox);
          e.prox += interv;
        }
        if (e.hasta != null && e.prox >= e.hasta) e.prox = Math.max(e.prox, now); // terminó: no acumula atraso
      }
      // 3. dibujo
      pClaro.empezar(); pFuerte.empezar();
      const viva = [];
      for (const b of vivas) {
        const a = (now - b.b) / 1000;
        if (a < 0) { viva.push(b); continue; }               // aún no nace (ráfagas escalonadas)
        const u = a / b.vida;
        if (u >= 1) continue;
        viva.push(b);
        const alza = b.sub * a * (b.acel ? 1 + b.acel * u : 1 - 0.25 * u), ond = Math.min(1, a * 1.5);
        const x = b.x0 + b.vx * a + Math.sin(a * 1.7 + b.seed * 6.283) * b.wob * ond + (b.jx ?? 0) * Math.sqrt(u);
        const z = b.z0 + b.vz * a + Math.cos(a * 1.4 + b.seed2 * 6.283) * b.wob * ond + (b.jz ?? 0) * Math.sqrt(u);
        const s = u < 0.72 ? 1 : Math.pow(Math.max(0, (1 - u) / 0.28), 0.9);
        const r = lerp(b.r0, b.r1, Math.sqrt(u)) * Math.min(1, u * 7) * s;
        if (r < 0.002) continue;
        tmpC.copy(b.c0).lerp(b.c1, Math.pow(u, 0.7));      // se aclara pronto con la altura: las de arriba (#8a837c) se separan de las de abajo (#3a3633)
        if (b.tono) tmpC.multiplyScalar(b.tono);
        if (!b.fuerte) tmpC.multiplyScalar(1.16);               // el humo claro se aclara: sin esto se lee como roca gris
        (b.fuerte ? pFuerte : pClaro).poner(matriz(x, b.y0 + alza + r * 0.4, z, b.seed * 6.283 + a * 0.35, r, r * (b.ach ?? 0.9), r, (b.seed2 - 0.5) * 0.5, (b.seed - 0.5) * 0.4), tmpC);
      }
      vivas = viva;
      pClaro.terminar(); pFuerte.terminar();
      ultimoNow = now;
    },
    alCambiarCalidad(C) { pClaro.sombra = C.nivel === 'alto'; pFuerte.sombra = C.nivel !== 'celular'; },
    estado: () => ({ emisores: emisores.size, bocanadas: vivas.length, luces: luces.length, candidatas: candidatosPrev.length, ultimoNow }),
    presupuesto: () => ({ tri: pClaro.triangulos + pFuerte.triangulos, llamadas: pClaro.llamadas + pFuerte.llamadas }),
    dispose() {
      emisores.clear(); vivas = [];
      pClaro.dispose(); pFuerte.dispose();
      for (const L of luces) { grupos.efectos.remove(L); L.dispose?.(); }
      geo.dispose(); geoF.dispose(); mat.dispose(); matF.dispose();
    },
  };
  ctx.servicios.humo = api;
  return api;
}
