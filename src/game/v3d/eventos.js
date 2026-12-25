// Eventos (A5): grúa en las empresas nuevas, polvo al quebrar, incendio (llamas, chispas, brasas, columna de humo y luz)
// y camión de mudanza con su ruta punteada. Todo es geometría OPACA y facetada que aparece y desaparece por escala.
// INV: cada cosa nace de cambios (aplicar) con el reloj de animación (c.now) y se dibuja con cuadro.now: con ?congelar
//      las escenas quedan idénticas entre corridas. Nada usa performance.now ni dt.
// INV: la vista nunca escribe en w; las posiciones salen de relieve.alturaLote / alturaEn.
// TRAMPA: las piezas se reescriben cada cuadro en Pools propios (humo.js): no hay lotes del kit con ids que mantener.
// eventoPrincipal() lo lee la cámara para enfocar: prioridad incendio, mudanza, quiebra, nacimiento.
import * as THREE from 'three';
import { SECTORS } from '../../config.js';
import { hash } from '../map.js';
import { MEDIO, PALETA, aMundo, clamp, lerp, suave, facil, colorDe } from './comun.js';
import { Pool, matriz, crearPiezas, escalaMin } from './humo.js';

const DUR_LLAMA = 8000, DUR_HUMO = 12000, RUTA_EXTRA = 1500;   // llamas 0-8 s, humo hasta 12 s, ruta hasta llegada + 1,5 s
const C = {
  amar: colorDe(PALETA.efectos.grua), amarOsc: colorDe('#b98a04'), gris: colorDe('#8c8f93'), grisOsc: colorDe('#44474c'),
  crema: colorDe('#f2efe8'), cristal: colorDe('#2d4a63'), chasis: colorDe('#2b2e33'), rueda: colorDe('#16181b'), faro: colorDe('#ffeab0'),
  ruta: colorDe(PALETA.efectos.rutaMudanza), luzGrua: colorDe('#ff3a2a'), concreto: colorDe('#a8a49c'), ladrillo: colorDe('#b8693d'),
  chispa: colorDe('#ffd34d'),
};

// Lengua de llama: prisma de 5 lados que se afina hacia la punta, con curva en S, giro en espiral y la punta inclinada.
// Colores PLANOS por cara (bandas nítidas, sin degradado): de la base caliente a la punta amarillo → ámbar → naranja → rojo.
// `paleta` = colores de las 5 bandas de abajo arriba (la llama interior usa una paleta más clara).
function geoLlama(paleta) {
  const ys = [0, 0.13, 0.3, 0.48, 0.65, 0.8, 0.92, 1], L = 5;
  const anillos = ys.map((y) => {
    const r = y >= 1 ? 0 : 0.5 * Math.pow(1 - y, 0.72) * (1 + 0.2 * Math.sin(y * 7 + 0.5));
    const cx = 0.3 * y * y * Math.sin(y * 2.6 + 0.6) + 0.2 * y * y, cz = 0.12 * y * y * Math.cos(y * 3.1);
    return Array.from({ length: L }, (_, k) => {
      const a = (k / L) * Math.PI * 2 + y * 1.7;                       // giro en espiral con la altura
      return [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r * 0.8];
    });
  });
  const banda = (y) => paleta[Math.min(paleta.length - 1, Math.floor(y * paleta.length))];
  const pos = [], col = [], cc = new THREE.Color();
  for (let j = 0; j < ys.length - 1; j++) {
    for (let k = 0; k < L; k++) {
      const a0 = anillos[j][k], a1 = anillos[j][(k + 1) % L], b0 = anillos[j + 1][k], b1 = anillos[j + 1][(k + 1) % L];
      for (const [tri, f] of [[[a0, b0, a1], 0], [[a1, b0, b1], 1]]) {
        cc.set(banda((ys[j] + ys[j + 1]) / 2)).multiplyScalar(0.86 + 0.14 * ((k + f + j) % 3));   // facetas: tres brillos que se alternan
        for (const p of tri) { pos.push(...p); col.push(cc.r, cc.g, cc.b); }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3));
  g.computeVertexNormals();
  return g;
}
const PAL_LLAMA = ['#ffe07a', '#ffb42e', '#ff8a1e', '#ec5018', '#c9301a'], PAL_INTERIOR = ['#fff6c2', '#ffe27a', '#ffc23a', '#ff9a22', '#ff7418'];

export function crearEventos(ctx) {
  const { CAL, grupos, kit, relieve, U } = ctx;
  const gCaja = kit.geometria('caja'), gCil = kit.geometria('cil12'), gIco = kit.geometria('ico0');
  const gLlama = geoLlama(PAL_LLAMA), gInterior = geoLlama(PAL_INTERIOR);
  const matFx = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78, metalness: 0.12 });
  const matRuta = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, emissive: 0x7a1d12, emissiveIntensity: 0.7 });
  const matBrasa = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const matLlama = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: THREE.DoubleSide });
  // Giro (torsión que crece con la altura) y balanceo de la punta en el vértice; la fase sale de la posición de la instancia.
  // INV: solo depende de uTiempo (reloj de animación), así ?congelar deja la llama quieta.
  matLlama.onBeforeCompile = (sh) => {
    sh.uniforms.uTiempo = U.uTiempo;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTiempo;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float hh = clamp(position.y, 0.0, 1.0);
        float ph = instanceMatrix[3].x * 13.0 + instanceMatrix[3].z * 7.0;
        float tw = (0.8 * sin(uTiempo * 2.3 + ph) + 0.5) * hh * hh;
        float cs = cos(tw), sn = sin(tw);
        transformed.xz = mat2(cs, -sn, sn, cs) * transformed.xz;
        transformed.x += sin(uTiempo * 9.0 + ph + hh * 4.0) * 0.22 * hh * hh;
        transformed.z += cos(uTiempo * 7.0 + ph * 1.3 + hh * 3.0) * 0.18 * hh * hh;`);
  };
  matLlama.customProgramCacheKey = () => 'a5-llama';

  const sombras = CAL.nivel === 'alto';
  const pCaja = new Pool(grupos.efectos, gCaja, matFx, 512, { sombra: sombras, nombre: 'fx-cajas' });
  const pCil = new Pool(grupos.efectos, gCil, matFx, 64, { sombra: sombras, nombre: 'fx-ruedas' });
  const pRuta = new Pool(grupos.efectos, gCaja, matRuta, 256, { sombra: false, nombre: 'fx-ruta' });
  const pLlama = new Pool(grupos.efectos, gLlama, matLlama, 64, { sombra: false, recibe: false, nombre: 'fx-llamas' });
  const pInterior = new Pool(grupos.efectos, gInterior, matLlama, 32, { sombra: false, recibe: false, nombre: 'fx-llamas-int' });
  const pSuelo = new Pool(grupos.efectos, gCil, matBrasa, 32, { sombra: false, recibe: false, nombre: 'fx-suelo' });
  const pBrasa = new Pool(grupos.efectos, gIco, matBrasa, 128, { sombra: false, recibe: false, nombre: 'fx-brasas' });
  const pools = [pCaja, pCil, pRuta, pLlama, pInterior, pSuelo, pBrasa];

  const incendios = new Map(), gruas = new Map(), camiones = new Map();
  let evento = null;
  const tmpC = new THREE.Color(), tmpV = new THREE.Vector3();
  const humo = () => ctx.servicios.humo;

  const { marco, pz } = crearPiezas();

  // ------------------------------------------------------------ grúa de las empresas nuevas
  const altoPorSector = (sector, s) => sector === 'tecnologia' ? 0.45 + 0.55 * s : sector === 'servicios' ? 0.1 + 0.1 * Math.min(s, 1.6)
    : sector === 'manufactura' ? 0.1 + 0.04 * s : sector === 'mineria' ? 0.25 + 0.12 * s : 0.12;

  function nuevaGrua(slot, now) {
    const t = slot.tile, { x, z } = aMundo(t.i, t.j), id = slot.firm.id;
    const alto = ctx.servicios.edificios?.anclaDe?.(id)?.alto ?? altoPorSector(slot.sector, slot.size);
    const H = clamp(alto * 1.25 + 0.3, 0.62, 2.7), sd = hash(id, t.idx, 61);
    gruas.set(id, { id, x: x - 0.37, z: z - 0.37, y: relieve.alturaLote(t), H, t0: now, az0: sd * Math.PI * 2, sd, pesa: sd < 0.5 ? C.ladrillo : C.concreto });
  }

  function dibujarGrua(g, now) {
    const t = now / 1000, k = facil.salida((now - g.t0) / 700);
    if (k <= 0.001) return;
    const H = g.H * k, a = 0.021, JIB = 0.5 + 0.07 * Math.min(1, H / 1.2), JB = 0.2;
    marco(g.x, g.y, g.z);
    pz(pCaja, 0, 0, 0, 0.1, 0.012, 0.1, C.gris);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) pz(pCaja, sx * a, 0.012, sz * a, 0.006, H - 0.012, 0.006, C.amar);
    const paso = Math.max(0.09, H / 12);
    for (let y = 0.06; y < H - 0.03; y += paso) {
      pz(pCaja, 0, y, -a, 0.048, 0.004, 0.004, C.amarOsc); pz(pCaja, 0, y, a, 0.048, 0.004, 0.004, C.amarOsc);
      pz(pCaja, -a, y, 0, 0.004, 0.004, 0.048, C.amarOsc); pz(pCaja, a, y, 0, 0.004, 0.004, 0.048, C.amarOsc);
    }
    // Conjunto superior: gira 6°/s (0,105 rad/s).
    marco(g.x, g.y + H, g.z, g.az0 + t * 0.1047);
    pz(pCaja, 0, 0, 0, 0.06, 0.012, 0.06, C.grisOsc);
    pz(pCaja, 0.0, 0.012, 0.04, 0.05, 0.04, 0.036, C.crema); pz(pCaja, 0.026, 0.024, 0.04, 0.003, 0.016, 0.028, C.cristal);
    for (const z of [-0.016, 0.016]) pz(pCaja, JIB / 2, 0.012, z, JIB, 0.006, 0.006, C.amar);          // cordones inferiores
    pz(pCaja, JIB / 2, 0.066, 0, JIB, 0.006, 0.006, C.amar);                                            // cordón superior
    for (let x = 0.04; x < JIB; x += 0.06) pz(pCaja, x, 0.012, 0, 0.004, 0.058, 0.004, C.amarOsc);       // montantes
    pz(pCaja, -JB / 2, 0.006, 0, JB, 0.008, 0.032, C.amar);                                             // brazo de contrapeso
    pz(pCaja, -JB + 0.03, 0.014, 0, 0.05, 0.045, 0.04, C.gris);                                         // contrapeso
    pz(pCaja, 0, 0.012, 0, 0.012, 0.2, 0.012, C.amar);                                                  // torre de tirantes
    // Tirantes del apoyo a la punta y al contrapeso.
    const ay = 0.215;
    pz(pCaja, JIB / 2, (ay + 0.068) / 2, 0, Math.hypot(JIB, ay - 0.068), 0.0026, 0.0026, C.grisOsc, Math.atan2(0.068 - ay, JIB));
    pz(pCaja, -JB / 2, (ay + 0.02) / 2, 0, Math.hypot(JB, ay - 0.02), 0.0026, 0.0026, C.grisOsc, Math.atan2(ay - 0.02, JB));
    // Carro, cable, gancho y carga (se mecen despacio).
    const cx = JIB * (0.6 + 0.22 * Math.sin(t * 0.35 + g.sd * 6)), caida = Math.min(0.9, 0.3 + 0.35 * H);
    pz(pCaja, cx, 0.004, 0, 0.02, 0.01, 0.03, C.grisOsc);
    pz(pCaja, cx, 0.004 - caida, 0, 0.0026, caida, 0.0026, C.gris);
    pz(pCaja, cx, -caida - 0.012, 0, 0.014, 0.012, 0.014, C.amarOsc);
    pz(pCaja, cx, -caida - 0.04, 0, 0.07, 0.028, 0.03, g.pesa, 0, t * 0.5 + g.sd * 5);
    // Luz de obstáculo que parpadea en la punta de la torre.
    if (Math.floor(t * 1.4 + g.sd * 3) % 2 === 0) pBrasa.poner(matriz(g.x, g.y + H + 0.226, g.z, 0, 0.013), C.luzGrua);
  }

  // ------------------------------------------------------------ incendio
  // Tres tamaños de lengua (grande, mediana, chica); cada grande y mediana lleva otra lengua interior más clara.
  const TAM_LLAMA = [{ h: 0.64, w: 0.18 }, { h: 0.44, w: 0.14 }, { h: 0.28, w: 0.1 }];
  function nuevoFuego(id, slot, now) {
    const t = slot.tile, { x, z } = aMundo(t.i, t.j), y = relieve.alturaLote(t) + 0.03;
    const s = clamp(slot.size ?? 1, 0.35, 2.2), esc = 0.85 + 0.25 * s;
    const llamas = [], plan = [[0, 2, 0.06], [1, 3, 0.17], [2, 4, 0.27]];      // [tamaño, cuántas, radio de la corona]
    let n = 0;
    for (const [tam, cuantas, R] of plan) {
      for (let k = 0; k < cuantas; k++, n++) {
        const a = ((k + 0.5 * hash(id, n, 70)) / cuantas) * Math.PI * 2 + tam, r = R * (0.7 + 0.5 * hash(id, n, 71));
        const T = TAM_LLAMA[tam], ox = Math.cos(a), oz = Math.sin(a);
        llamas.push({
          dx: ox * r, dz: oz * r * 0.85, h: T.h * esc * (0.85 + 0.3 * hash(id, n, 72)), w: T.w * esc * (0.9 + 0.2 * hash(id, n, 73)), ph: hash(id, n, 74) * 10,
          lx: ox * 0.2 * (tam + 0.4) + 0.11, lz: oz * 0.2 * (tam + 0.4) - 0.07,            // la punta se abre hacia afuera y se inclina con el viento
          interior: tam < 2,
        });
      }
    }
    const brasas = Array.from({ length: 6 }, (_, k) => ({ dx: (hash(id, k, 80) - 0.5) * 0.4, dz: (hash(id, k, 81) - 0.5) * 0.34, r: 0.016 + 0.014 * hash(id, k, 82), ph: hash(id, k, 83) * 6 }));
    const escHumo = 2.1 * (0.8 + 0.2 * esc);
    const f = { id, x, z, y, t0: now, esc, escHumo, llamas, brasas, sd: hash(id, 5, 9), humoH: null };
    const h = humo();
    // Columna de bocanadas SEPARADAS (≈ 13 vivas): salen cada 280 ms, suben cada vez más rápido (acel) y se aclaran con la altura (#3a3633 → #8a837c).
    if (h) f.humoH = h.emisor(new THREE.Vector3(x - 0.02, y + 0.2, z), {
      intervalo: 280, escala: escHumo, vida: 3.7, desde: now, hasta: now + DUR_LLAMA, subida: 0.42, acel: 0.7, viento: 0.12, crece: 0.062, dispersion: 1.2, fuerte: true, ach: 0.95,
      color: PALETA.efectos.humoIncendio[0], colorFin: '#8a837c',
      intensidad: (ms) => facil.salida(ms / 900) * (1 - 0.5 * suave(5000, 8000, ms)),
    });
    incendios.set(id, f);
  }

  const envLlama = (edad) => facil.salida(edad / 900) * (1 - suave(5500, DUR_LLAMA, edad));
  // Suelo del incendio en TRES BANDAS DURAS (chamuscado, brasa, núcleo): opacas, planas y sin borde blando; la luz puntual solo
  // alumbra los edificios de al lado (alcance 0,9 u). TRAMPA: va a +0,006 sobre el lote para no pelear con su tapa (z-fighting).
  const BANDAS = [{ r: 0.4, c: colorDe('#8c2a14'), y: 0.006 }, { r: 0.3, c: colorDe('#e0541c'), y: 0.0085 }, { r: 0.17, c: colorDe('#ffb02e'), y: 0.011 }];
  function dibujarFuego(f, now, cuadro) {
    const edad = now - f.t0;
    if (edad < 0) return 0;
    const E = envLlama(edad), t = now / 1000;
    // Tamaño mínimo en pantalla: desde la vista general la llama más alta mide al menos ~70 px.
    const kf = escalaMin(cuadro, f.x, f.y, f.z, TAM_LLAMA[0].h * f.esc, 70, 2.6);
    if (edad < DUR_LLAMA) humo()?.ajustar(f.humoH, { escala: f.escHumo * Math.min(kf, 2) });
    const Eb = facil.salida(edad / 600) * (1 - suave(7000, 10500, edad));
    const paso = Math.floor(t * 7), kb = Math.min(kf, 1.6);
    for (let i = 0; i < BANDAS.length; i++) {
      const B = BANDAS[i], e = i === 0 ? Math.max(E, Eb) : E;
      if (e < 0.02) continue;
      const r = B.r * kb * (0.96 + 0.08 * hash(f.id, paso % 5, 95 + i)) * (0.55 + 0.45 * e) * 2;     // el pulso va por pasos, no suave
      pSuelo.poner(matriz(f.x, f.y - 0.03 + B.y, f.z, 0, r * 1.06, 0.0022, r * 0.94), B.c);
    }
    if (E > 0.02) {
      for (const l of f.llamas) {
        const fl = 0.82 + 0.22 * Math.sin(t * 13 + l.ph) * Math.sin(t * 7.3 + l.ph * 2.1) + 0.1 * Math.sin(t * 23 + l.ph);
        const alto = l.h * fl * E * kf, ancho = l.w * (0.85 + 0.2 * (2 - fl)) * (0.4 + 0.6 * E) * Math.min(kf, 1.8);
        // La inclinación es del mundo (hacia afuera y con el viento); el giro propio de la lengua (ry) la rota, así que se pasa a ejes locales.
        const wx = l.lx + 0.07 * Math.sin(t * 3 + l.ph), wz = l.lz + 0.05 * Math.cos(t * 2.3 + l.ph), cr = Math.cos(l.ph), sr = Math.sin(l.ph);
        const rz = -(wx * cr - wz * sr), rx = wx * sr + wz * cr;
        const px = f.x + l.dx * kf, pz0 = f.z + l.dz * kf;
        pLlama.poner(matriz(px, f.y, pz0, l.ph, ancho, alto, ancho, rx, rz), null);
        if (l.interior) pInterior.poner(matriz(px, f.y + 0.01, pz0, l.ph + 1, ancho * 0.58, alto * 0.64, ancho * 0.58, rx, rz), null);
      }
      // Chispas: opacas y pequeñas; ascienden en espiral corta, derivan con el viento y se encogen. Fase por reloj de animación.
      for (let k = 0; k < 14; k++) {
        const p = (t * (0.7 + 0.35 * hash(f.id, k, 90)) + hash(f.id, k, 91)) % 1;
        const r = 0.017 * (1 - p) * E * Math.min(kf, 1.8);
        if (r < 0.002) continue;
        const ang = hash(f.id, k, 92) * 6.283 + p * 5;
        tmpC.copy(C.chispa).lerp(C.ruta, p * 0.7);
        pBrasa.poner(matriz(f.x + (Math.cos(ang) * 0.1 * (0.4 + p) + 0.16 * p) * kf, f.y + (0.14 + 0.95 * p) * kf, f.z + (Math.sin(ang) * 0.08 * (0.4 + p) - 0.1 * p) * kf, ang, r, r * 1.4, r), tmpC);
      }
    }
    // Brasas en el suelo: siguen un rato cuando las llamas ya bajaron.
    if (Eb > 0.02) {
      for (const b of f.brasas) {
        const lat = 0.5 + 0.5 * Math.sin(t * 4 + b.ph);
        tmpC.setRGB(1, 0.22 + 0.45 * lat, 0.05 + 0.1 * lat).multiplyScalar(0.6 + 0.6 * lat);
        const r = b.r * Eb;
        pBrasa.poner(matriz(f.x + b.dx, f.y - 0.005 + r * 0.3, f.z + b.dz, b.ph, r * 1.3, r * 0.7, r), tmpC);
      }
    }
    // Luz de la llama: solo si queda cupo en CAL.lucesPuntuales (el reparto lo hace humo.js).
    if (E > 0.03) humo()?.luz(f.x - 0.03, f.y + 0.3, f.z, '#ff7a2a', 0.6 * E * (0.85 + 0.25 * Math.sin(t * 17) * Math.sin(t * 5.3)), 0.9);   // alcance ≤ 0,9 u de suelo
    return E;
  }

  // ------------------------------------------------------------ camión de mudanza
  function rutaDe(desde, hacia) {
    const via = ctx.servicios.vias?.ruta?.(desde, hacia);
    if (via?.curva && via.largo > 0.1) return via;
    const a = aMundo(desde.i, desde.j), b = aMundo(hacia.i, hacia.j), pts = [];
    for (let k = 0; k <= 12; k++) {
      const u = k / 12, x = lerp(a.x, b.x, u), z = lerp(a.z, b.z, u);
      pts.push(new THREE.Vector3(x, Math.max(0, relieve.alturaEn(x, z)) + 0.03, z));
    }
    const curva = new THREE.CatmullRomCurve3(pts);
    return { curva, largo: curva.getLength() };
  }

  function nuevoCamion(m) {
    if (!m.hacia) return;
    const { curva, largo } = rutaDe(m.desde, m.hacia);
    const inset = clamp(0.42 / largo, 0, 0.3);
    const sitio = (t) => { const { x, z } = aMundo(t.i, t.j); return { x, z, y: Math.max(0, relieve.alturaLote(t)) }; };
    const pto = (u) => { const p = curva.getPointAt(clamp(u, 0, 1)); return { x: p.x, z: p.z, y: Math.max(Number.isFinite(p.y) ? p.y : 0, relieve.alturaEn(p.x, p.z)) }; };
    // Trazos de la ruta con su pose precalculada (la ruta no cambia). Van a paso FINO (0,0675 u): al dibujar se toma uno de cada `j`,
    // así la ruta engorda con la distancia de la cámara sin recalcular poses.
    const trazos = [], paso = 0.0675, n = Math.max(2, Math.floor(largo / paso));
    for (let i = 0; i < n; i++) {
      const u = (i * paso + 0.05) / largo, p = pto(u), q = pto(u + 0.04 / largo), r = pto(u - 0.04 / largo);
      const dx = q.x - r.x, dz = q.z - r.z, dy = q.y - r.y;
      trazos.push({ x: p.x, y: p.y + 0.012, z: p.z, ry: Math.atan2(-dz, dx), rz: Math.atan2(dy, Math.hypot(dx, dz)) });
    }
    // Estela de polvo a lo largo del recorrido: bocanadas nacidas en el sitio donde estaba el camión en ese momento.
    const polvo = [], dt = 190, nd = Math.floor(m.dur / dt);
    for (let i = 1; i <= nd; i++) {
      const k = i / nd, u = inset + (1 - 2 * inset) * progreso(k), p = pto(u);
      polvo.push({ x: p.x, y: p.y + 0.01, z: p.z, b: m.t0 + k * m.dur });
    }
    humo()?.puntos(polvo, { escala: 0.5, vida: 0.95, subida: 0.03, ach: 0.6, color: '#ddd0b2', colorFin: '#bfb294' });
    camiones.set(m.id, {
      id: m.id, t0: m.t0, dur: m.dur, curva, largo, inset, pto, trazos, color: new THREE.Color(SECTORS[m.sector].color), desde: [m.desde.i, m.desde.j], hacia: [m.hacia.i, m.hacia.j],
      sd: hash(m.id, 3, 99), mid: pto(0.5), origen: sitio(m.desde), destino: sitio(m.hacia),
    });
  }
  // Avance con arranque y frenada suaves: s(0)=0, s(1)=1, siempre creciente (velocidad ≥ 40 % de la media).
  const progreso = (k) => clamp(k - Math.sin(k * Math.PI * 2) * 0.6 / (Math.PI * 2));

  const _col = new THREE.Color();
  // Anillo de n trazos de la ruta alrededor de P (la marca de origen, la de destino y la onda de llegada).
  function anillo(P, r, n, largo, ancho, e) {
    if (e <= 0.01) return;
    for (let q = 0; q < n; q++) {
      const a = (q / n) * Math.PI * 2;
      pRuta.poner(matriz(P.x + Math.cos(a) * r, P.y + 0.014, P.z + Math.sin(a) * r, Math.atan2(-Math.cos(a), -Math.sin(a)), largo * e, 0.008, ancho * e), C.ruta);
    }
  }
  // INV: la ruta, el camión y las marcas nunca miden menos de ~5, ~30 y ~36 px: desde la vista general la mudanza se lee como un hecho.
  function dibujarCamion(c, now, cuadro) {
    const k = (now - c.t0) / c.dur;
    if (k < 0) return;
    const llegada = c.t0 + c.dur, fin = llegada + RUTA_EXTRA, t = now / 1000;
    // Ruta punteada: aparece de origen a destino en 450 ms y se recoge igual desde el origen al terminar.
    const n = c.trazos.length, kr = escalaMin(cuadro, c.mid.x, c.mid.y, c.mid.z, 0.034, 5, 4.5), j = Math.max(2, Math.round(2 * kr));
    for (let i = 0; i < n; i += j) {
      const ini = c.t0 + (i / n) * 450, apaga = fin + (i / n) * 500;
      const e = clamp((now - ini) / 140) * (1 - clamp((now - apaga) / 140));
      if (e <= 0.01) continue;
      const z = c.trazos[i];
      pRuta.poner(matriz(z.x, z.y + 0.004 * kr, z.z, z.ry, 0.075 * kr * e, 0.008, 0.034 * kr * e, 0, z.rz), C.ruta);
    }
    // Marcas de origen y destino (anillo de trazos; el destino lleva además un alfiler) y onda al llegar.
    const marca = clamp((now - c.t0 - 450) / 300) * (1 - clamp((now - fin) / 300));
    if (marca > 0.01) {
      const ko = escalaMin(cuadro, c.origen.x, c.origen.y, c.origen.z, 0.42, 36, 3), kd = escalaMin(cuadro, c.destino.x, c.destino.y, c.destino.z, 0.42, 36, 3);
      anillo(c.origen, 0.3 * Math.min(ko, 2) * (1 + 0.08 * Math.sin(t * 4)), 10, 0.075 * ko * 0.8, 0.034 * ko * 0.8, marca);
      anillo(c.destino, 0.4 * Math.min(kd, 2) * (1 + 0.08 * Math.sin(t * 4 + 2)), 12, 0.075 * kd * 0.9, 0.034 * kd * 0.9, marca);
      marco(c.destino.x, c.destino.y, c.destino.z, 0, 0, kd * marca);
      pz(pCaja, 0, 0, 0, 0.014, 0.4, 0.014, C.chasis);
      pBrasa.poner(matriz(c.destino.x, c.destino.y + 0.4 * kd * marca, c.destino.z, 0, 0.11 * kd * marca, 0.11 * kd * marca, 0.11 * kd * marca), C.ruta);
      const onda = (now - llegada) / 700;
      if (onda > 0 && onda < 1) anillo(c.destino, (0.25 + 0.9 * onda) * Math.min(kd, 2), 16, 0.075 * kd, 0.034 * kd, 1 - onda);
    }
    // Camión: sale del lote con el contenedor ya cargado (el edificio se encoge en su sitio) y se retira al llegar.
    const vida = clamp(k >= 1 ? 1 - (now - llegada - 1200) / 300 : k * c.dur / 250);
    if (vida <= 0.01) return;
    const ks = progreso(clamp(k)), u = c.inset + (1 - 2 * c.inset) * ks;
    const p = c.pto(u), q = c.pto(u + 0.02 / c.largo), r = c.pto(u - 0.02 / c.largo);
    const ry = Math.atan2(-(q.z - r.z), q.x - r.x), pitch = Math.atan2(q.y - r.y, Math.hypot(q.x - r.x, q.z - r.z));
    const movil = k < 1 ? 1 : 0, kt = escalaMin(cuadro, p.x, p.y, p.z, 0.2, 30, 4);
    const bote = 0.0025 * Math.abs(Math.sin(t * 17 + c.sd * 6)) * movil;
    marco(p.x, p.y + 0.006 * kt + bote, p.z, ry, pitch + 0.012 * Math.sin(t * 9) * movil, vida * kt);
    const carga = k >= 1 ? clamp(1 - (now - llegada) / 400) : clamp(k * c.dur / 450);      // contenedor: sube al salir, baja al llegar
    pz(pCaja, 0, 0.012, 0, 0.2, 0.016, 0.07, C.chasis);
    // Cabina.
    pz(pCaja, 0.072, 0.024, 0, 0.048, 0.05, 0.068, C.crema);
    pz(pCaja, 0.074, 0.074, 0, 0.052, 0.004, 0.07, C.gris);
    pz(pCaja, 0.0975, 0.05, 0, 0.004, 0.022, 0.056, C.cristal);
    for (const z of [-0.024, 0.024]) pz(pBrasa, 0.1, 0.03, z, 0.009, 0.009, 0.009, C.faro);
    // Contenedor del color del sector, con nervaduras.
    if (carga > 0.01) {
      _col.copy(c.color);
      pz(pCaja, -0.04, 0.028, 0, 0.125 * carga, 0.058 * carga, 0.072 * carga, _col);
      _col.multiplyScalar(0.78);
      pz(pCaja, -0.04, 0.028 + 0.058 * carga, 0, 0.128 * carga, 0.005, 0.075 * carga, _col);
      for (let i = 0; i < 4; i++) pz(pCaja, -0.088 + i * 0.034, 0.03, 0, 0.005 * carga, 0.052 * carga, 0.0765 * carga, _col);
    }
    // Ruedas (tres ejes): el cilindro nace con su eje en y; se gira para dejarlo a lo largo de z.
    for (const x of [0.07, -0.025, -0.075]) for (const z of [-1, 1]) pz(pCil, x, 0.014, z * 0.0385 - 0.006, 0.028, 0.012, 0.028, C.rueda, 0, 0, Math.PI / 2);
  }

  // ------------------------------------------------------------ ciclo
  function limpiar() { for (const f of incendios.values()) humo()?.quitar(f.humoH); incendios.clear(); gruas.clear(); camiones.clear(); }
  const enTile = (tile, tipo, regionId) => ({ tipo, x: tile.i - MEDIO, z: tile.j - MEDIO, regionId });

  const api = {
    aplicar(c) {
      if (c.reset) { limpiar(); evento = null; }
      // Las grúas duran el trimestre: las de antes se van y entran las de las empresas de edad 0.
      gruas.clear();
      for (const s of c.nacen) if (!c.reset && s.firm?.age === 0) nuevaGrua(s, c.now);
      for (const a of c.arden) nuevoFuego(a.id, a.slot, c.now);
      for (const m of c.mudanzas) nuevoCamion(m);
      for (const s of c.mueren) {
        const { x, z } = aMundo(s.tile.i, s.tile.j);
        humo()?.rafaga(tmpV.set(x, relieve.alturaLote(s.tile), z), { n: 10, desde: c.now, dur: 700, radio: 0.22, escala: 1.05, vida: 1.5, abre: 0.07, ach: 0.55, subida: 0.03, color: '#e2d3ae', colorFin: '#c6b690' });
      }
      // Incendios y camiones vencidos se descartan.
      for (const [id, f] of incendios) if (c.now - f.t0 > DUR_HUMO + 2000) incendios.delete(id);
      for (const [id, k] of camiones) if (c.now - k.t0 > k.dur + RUTA_EXTRA + 1500) camiones.delete(id);
      // Evento principal para la cámara.
      evento = null;
      if (c.arden.length) evento = enTile(c.arden[0].slot.tile, 'incendio', c.arden[0].slot.region);
      else if (c.mudanzas.length) evento = enTile(c.mudanzas[0].desde, 'mudanza', c.mudanzas[0].region);
      else if (c.mueren.length) evento = enTile(c.mueren[0].tile, 'quiebra', c.mueren[0].region);
      else {
        const s = c.reset ? null : c.nacen.find((x) => x.firm?.age === 0);
        if (s) evento = enTile(s.tile, 'nacimiento', s.region);
      }
    },
    actualizar(cuadro) {
      const now = cuadro.now;
      for (const p of pools) p.empezar();
      for (const g of gruas.values()) dibujarGrua(g, now);
      for (const [id, f] of incendios) { dibujarFuego(f, now, cuadro); if (now - f.t0 > DUR_HUMO + 1000) incendios.delete(id); }
      for (const [id, c] of camiones) { dibujarCamion(c, now, cuadro); if (now - c.t0 > c.dur + RUTA_EXTRA + 1500) camiones.delete(id); }
      for (const p of pools) p.terminar();
    },
    alCambiarCalidad(C2) { const s = C2.nivel === 'alto'; pCaja.sombra = s; pCil.sombra = s; },
    eventoPrincipal: () => evento,
    estado(now = null) {
      return {
        incendios: [...incendios.values()].map((f) => ({ id: f.id, edadMs: now == null ? null : Math.round(now - f.t0), llamas: f.llamas.length, brasas: f.brasas.length })),
        gruas: [...gruas.values()].map((g) => ({ id: g.id, alto: +g.H.toFixed(2) })),
        camiones: [...camiones.values()].map((c) => ({ id: c.id, durMs: c.dur, largo: +c.largo.toFixed(2), llegadaMs: c.t0 + c.dur, desde: c.desde, hacia: c.hacia, kAhora: now == null ? null : +((now - c.t0) / c.dur).toFixed(3) })),
      };
    },
    presupuesto: () => ({ tri: pools.reduce((a, p) => a + p.triangulos, 0), llamadas: pools.reduce((a, p) => a + p.llamadas, 0) }),
    dispose() {
      limpiar();
      for (const p of pools) p.dispose();
      gLlama.dispose(); gInterior.dispose(); matFx.dispose(); matRuta.dispose(); matBrasa.dispose(); matLlama.dispose();
    },
  };
  ctx.servicios.eventos = api;
  return api;
}
