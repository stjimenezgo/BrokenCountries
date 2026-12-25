// Edificios (A3): una empresa = un complejo (volumen principal + hasta 2 anexos) sobre su lote, con el ciclo de vida
// completo: nacer, crecer, variante informal, quiebra con escombros, incendio con ruina, contenedor de mudanza,
// empresas del vecino y banderas de huelga. Todo sale de `cambios` + slots; la vista nunca escribe en w.
// INV: el lote y el edificio se apoyan en relieve.alturaLote(tile); nadie más calcula alturas. Las piezas de agro
//      (sin lote) leen relieve.alturaEn. Los volúmenes con ventanas miden múltiplos de BAHIA (0,06) y PISO (0,045):
//      el patrón del shader arranca en la esquina y no corta ventanas.
// INV: identidad por FORMA (escala de grises): agro = parcela con surcos + granero + silo; manufactura = nave de dientes
//      de sierra + chimenea; tecnologia = torre esbelta con corona; servicios = bloque bajo con toldos y anexos;
//      mineria = castillete con rueda y escombrera (o balancín y tanques en los Llanos).
// TRAMPA: Grupo.pieza de kit.js ignora los THREE.Color (los deja en blanco); aquí se usa pz(), que sí los copia.
// TRAMPA: los lotes del kit crecen ×2 y reemplazan la malla: se guardan los LOTES (ciudad(ctx).L), nunca lote.malla.
// INV: la clave del registro (r.key) NO es el id de la empresa en el vecino: una empresa que se muda existe a la vez como
//      complejo de origen (id) y como complejo del vecino ('v' + id). Con la misma clave, la mudanza borraba el del vecino.
// INV: el relleno del lote (parqueos, jardines, árboles) va en r.deco, un Grupo aparte que sigue la escala del lote; se crea
//      en tandas desde la cola de ciudad(ctx) para que el sync con reset no pase de ~4 ms.
// INV: el complejo gira en pasos de 90° (r.rot) por hash, siempre con el frente (+z) hacia la cámara de inicio; las posiciones de chimenea y bandera se giran al guardarlas.
import * as THREE from 'three';
import { SECTORS } from '../../config.js';
import { MEDIO, PALETA, PISO, LOTE, clamp, lerp, facil, hash } from './comun.js';
import { ciudad, registrar, olvidar, colorConBanderas, animarCiudad, encolar } from './materiales.js';
import { casaDe, zonaDe } from '../clima.js';
import { tipoDe } from '../tipos.js';
import { CESPED_DE, SUELO, arbolDe, pintor, ponerCasa } from './casas.js';
import { ACABADO, BAHIA, COMERCIO, TOP, azotea, cantera, casaDeCampo, cuadraInformal, datos, laboratorio, marco4, tanque } from './formas.js';

const GRIS = new THREE.Color('#7a7a78');
// El techo de nave de la paleta (#5b4a42) sale casi negro bajo el sol: se aclara un 28 % para que se lea la sierra.
// Igual con el castillete minero: la paleta lo da casi negro y la silueta se pierde contra la sombra.
const CASTILLETE = new THREE.Color(PALETA.sector.castillete).lerp(new THREE.Color('#aeb9c4'), 0.4);
const NAVE = new THREE.Color(PALETA.sector.techoNave).lerp(new THREE.Color('#d8cfc5'), 0.28);
// Carbonizado aclarado un 50 %: en negro puro la ruina pierde sus ventanas y no se distingue de una sombra.
const CARBON = new THREE.Color(PALETA.efectos.carbonizado).lerp(new THREE.Color('#8a8078'), 0.5);
const REVOQUES = ['#efe6d8', '#e9dcc4', '#f1ece0'];
// Tres tonos de franja por sector, todos del mismo acento (SECTORS[k].color): un tono más profundo y uno más claro.
const TONO_FR = [[0, 0], [-0.015, -0.08], [0.015, 0.08]];            // [Δ saturación, Δ luz] por k.fr
const CHIM_FRANJAS = [PALETA.sector.chimeneaRoja, '#2f6fa3', '#d9a22b'];
const CONTENEDORES = [['#b5452e', '#2f6fa3'], ['#2f6fa3', '#e8c547'], ['#4f9a94', '#b5452e']];
const GRANEROS = [PALETA.sector.granero, '#8f3a2c', '#b8573d'];
const FRIO = new THREE.Color('#aab9ca');                              // lote de una quiebra: tinte frío hasta que se reutilice
const EJE_Y = new THREE.Vector3(0, 1, 0);
const TOLDOS = ['#ffb300', '#ffb300', '#f29d00', '#d0553f', '#4f9a94', '#e7c35a', '#3d7fc4'];
const CULTIVO = {
  antioquia: ['#2f6b2a', '#3d7a2c'], andina: ['#4b8a2c', '#7aa83a', '#c2b440'], caribe: ['#6fae2e', '#c9b23c'],
  llanos: ['#a8c64a', '#c8c050'], santanderes: ['#5f8f32', '#9a9a3a'], pacifico: ['#4f9a2a', '#3f8a2a'], vecino: ['#a89a4a'],
};

// ---------------------------------------------------------------- utilidades de piezas
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4();
const _a = new THREE.Matrix4(), _b = new THREE.Matrix4(), _c = new THREE.Matrix4();

// Pieza con color propio (acepta THREE.Color con canales > 1, que son las banderas de estilo).
function pz(g, lote, x, y, z, w, h, d, color, ry = 0, rx = 0, rz = 0) {
  _e.set(rx, ry, rz); _q.setFromEuler(_e);
  const local = new THREE.Matrix4().compose(_v.set(x, y, z), _q, _s.set(w, h, d));
  const c = color?.isColor ? color.clone() : new THREE.Color(color);
  const id = lote.poner(_m.multiplyMatrices(g.base, local), c);
  g.piezas.push({ lote, id, local, color: c });
  return g.piezas[g.piezas.length - 1];
}
// Matriz de grupo: traslación y escalas (xz, y).
const baseDe = (x, y, z, sxz, sy, out = new THREE.Matrix4(), rot = 0) =>
  out.compose(_v.set(x, y, z), rot ? _q.setFromAxisAngle(EJE_Y, rot * Math.PI / 2) : _q.identity(), _s.set(sxz, sy, sxz));

// Alturas de cada sector, en pisos enteros cuando llevan ventanas.
const pisosTorre = (s) => clamp(Math.round((0.45 + 0.55 * s) / PISO), 14, 37);

// ---------------------------------------------------------------- constructores por sector
// Cada uno recibe `k` (k.f = pieza del edificio, k.r = pieza del techo, que cae en la quiebra, k.fg() = grupo del edificio)
// y devuelve { alto, ancho, chim, bandera, rueda, balancin }. Coordenadas locales: origen en el centro del lote.
// k.L = lotes compartidos, k.t = baldosa, k.s = tamaño s, k.region, k.zona (clima; 'vecino' en el país vecino), k.tipo (tipos.js; null en el vecino).
// k.casa(tipo, x, y, z, esc) pone una casa de casas.js. Los negocios formales con forma propia por oficio están en formas.js.
// VARIEDAD: k.v (0..1) elige la silueta, k.fr (0..2) el tono de la franja (k.tono), k.techo (0..3) el equipo de la azotea.
// El giro en pasos de 90° (k.rot) lo aplica la base del Grupo: los constructores no lo ven. Todo sale de hash(baldosa):
// la misma baldosa da siempre el mismo edificio.
// INV: cada silueta conserva la forma-firma del sector y su acento (tonos del mismo acento): un complejo nunca se lee
//      como otra empresa (regla 5).

function servicios(k) {
  const { t, L } = k, e = Math.min(k.s, 1.6), ac = k.tono;
  const Z = ACABADO[k.zona];
  if (k.informal && Z && k.v < 0.42) return cuadraInformal(k, (i) => casaDe(t, 900 + i, true), TOLDOS);
  if (k.informal) {
    // Mercado de toldos: local de la región al fondo y dos filas de puestos con toldos de colores.
    const n = clamp(Math.round(4 + 2.2 * e), 4, 8), palma = Z?.pabellon === 'palma';
    k.f(L.lad, 0, TOP, -0.28, 0.30, 2 * PISO, 0.12, colorConBanderas({ caribe: '#d8c08c', andina: '#a3a099', santanderes: '#c08a55', pacifico: '#4f9a94', llanos: '#c9a46a', amazonia: '#a9825a' }[k.zona] ?? '#b8693d'));
    if (palma) k.r(L.cuatro, 0, TOP + 2 * PISO - 0.004, -0.28, 0.4, 0.09, 0.2, '#b2934f'); else k.r(L.zincC, 0, TOP + 2 * PISO + 0.008, -0.28, 0.34, 0.008, 0.17, PALETA.suelo.zinc, 0, 0, 0.07);
    if (palma) k.f(L.liso, 0, TOP + PISO, -0.215, 0.12, 0.03, 0.006, '#ffb300'); else k.r(L.liso, 0, TOP + 2 * PISO + 0.012, -0.29, 0.1, 0.03, 0.05, '#ffb300');
    for (let i = 0; i < n; i++) {
      const fila = i % 2, col = i >> 1;
      const x = -0.30 + col * 0.2 + (hash(t.i, t.j, 60 + i) - 0.5) * 0.03, z = fila ? 0.17 : -0.02;
      const tol = TOLDOS[Math.floor(hash(t.i, t.j, 70 + i) * TOLDOS.length)];
      k.f(L.liso, x, TOP, z, 0.11, 0.032, 0.07, '#6d5138');
      for (const [ox, oz] of [[-0.062, -0.042], [0.062, -0.042], [-0.062, 0.042], [0.062, 0.042]]) k.f(L.met, x + ox, TOP, z + oz, 0.006, 0.075, 0.006, '#4a4f53');
      k.f(L.liso, x, TOP + 0.074, z, 0.15, 0.006, 0.115, tol, 0, fila ? -0.12 : 0.12);
      k.f(L.liso, x - 0.025, TOP + 0.032, z, 0.03, 0.016, 0.03, ['#c9553f', '#7cb342', '#e8c547', '#3d7fc4'][i % 4]);
      k.f(L.liso, x + 0.028, TOP + 0.032, z, 0.03, 0.022, 0.03, ['#e8c547', '#c9553f', '#4f9a94', '#7cb342'][(i + 1) % 4]);
    }
    return { alto: 2 * PISO + 0.03, ancho: 0.8, bandera: { x: 0.12, y: TOP + 2 * PISO + 0.01, z: -0.28 } };
  }
  if (Z && COMERCIO[k.tipo]) return COMERCIO[k.tipo](k);
  // De aquí para abajo, el Almacén (y todo el comercio del vecino): cuatro siluetas grandes.
  const pisos = clamp(Math.round((0.10 + 0.10 * e) / PISO), 2, 6), muros = Z?.muros ?? REVOQUES;
  const col = muros[Math.floor(hash(t.i, t.j, 3) * muros.length)];
  const bloque = (x, z, w, d, n, c = col) => {
    k.f(L.fach, x, TOP, z, w, PISO, d, colorConBanderas(c, { vitrina: true }));
    if (n > 1) k.f(L.fach, x, TOP + PISO, z, w, (n - 1) * PISO, d, c);
  };
  // Toldos sobre la planta baja, en la cara +z y en la +x de un bloque.
  const toldoZ = (x, z, w, d) => k.f(L.liso, x, TOP + 0.031, z + d / 2 + 0.017, w * 0.92, 0.007, 0.04, ac, 0, 0.5);
  const toldoX = (x, z, w, d) => k.f(L.liso, x + w / 2 + 0.017, TOP + 0.031, z, 0.04, 0.007, d * 0.92, ac, 0, 0, -0.5);
  const cornisa = (x, y, z, w, d) => marco4(k.r, L.liso, x, y - 0.004, z, w + 0.014, d + 0.014, 0.014, 0.026, ac);
  // Kiosco de 2 pisos con vitrina y toldo (el anexo).
  const kiosco = (x, z) => {
    bloque(x, z, 3 * BAHIA, 3 * BAHIA, 2, '#f3efe6');
    k.f(L.liso, x, TOP + 0.031, z + 0.09 + 0.016, 0.17, 0.007, 0.038, ac, 0, 0.5);
    marco4(k.r, L.liso, x, TOP + 2 * PISO - 0.004, z, 0.194, 0.194, 0.012, 0.02, ac);
  };
  const v = k.v;
  if (v < 0.28) {
    // Bloque con anexo: cornisa, equipos de azotea y kiosco.
    const nbW = clamp(Math.round(3.2 + 2 * e), 4, 6), w = nbW * BAHIA, d = (e > 0.9 ? 5 : 4) * BAHIA;
    const sx = -0.07, sz = -0.08, yt = TOP + pisos * PISO;
    bloque(sx, sz, w, d, pisos);
    toldoZ(sx, sz, w, d); toldoX(sx, sz, w, d);
    cornisa(sx, yt, sz, w, d); azotea(k, sx, yt, sz, w, d, k.techo);
    kiosco(0.2, 0.18);
    if (e > 1.15) {
      k.f(L.fach, -0.26, TOP, 0.28, 2 * BAHIA, PISO, 2 * BAHIA, colorConBanderas('#ffffff', { vitrina: true }));
      marco4(k.r, L.liso, -0.26, TOP + PISO - 0.004, 0.28, 0.134, 0.134, 0.012, 0.018, '#f29d00');
    }
    return { alto: yt + 0.02, ancho: w, bandera: { x: sx + w / 2 - 0.03, y: yt + 0.01, z: sz + d / 2 - 0.03 } };
  }
  if (v < 0.52) {
    // Comercio en L: ala larga y ala corta alrededor de una plaza con carpa.
    const wa = (e > 0.9 ? 6 : 5) * BAHIA, da = 3 * BAHIA, ax = -0.07, az = -0.22;
    const wb = 3 * BAHIA, db = 5 * BAHIA, bx = 0.2, bz = 0.02;
    const pa = pisos, pb = Math.max(2, pisos - 1), ya = TOP + pa * PISO, yb = TOP + pb * PISO;
    bloque(ax, az, wa, da, pa); bloque(bx, bz, wb, db, pb);
    toldoZ(ax, az, wa, da); toldoX(bx, bz, wb, db);
    cornisa(ax, ya, az, wa, da); cornisa(bx, yb, bz, wb, db);
    azotea(k, ax, ya, az, wa, da, k.techo); azotea(k, bx, yb, bz, wb, db, (k.techo + 1) % 4);
    const px = -0.12, pzz = 0.1;
    k.f(L.liso, px, TOP, pzz, 0.34, 0.005, 0.26, '#ebe4d4');
    for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.f(L.met, px + ox * 0.07, TOP, pzz + oz * 0.05, 0.006, 0.06, 0.006, '#4a4f53');
    k.r(L.liso, px, TOP + 0.06, pzz, 0.19, 0.007, 0.14, ac, 0, 0.08);
    return { alto: ya + 0.02, ancho: wa, bandera: { x: ax + wa / 2 - 0.03, y: ya + 0.01, z: az + da / 2 - 0.03 } };
  }
  if (v < 0.76) {
    // Bloque con retranqueo: cuerpo bajo con terraza al frente y cuerpo alto más angosto al fondo.
    const w = clamp(Math.round(3.2 + 2 * e), 4, 6) * BAHIA, d = 4 * BAHIA, sx = -0.04, sz = -0.06;
    const p1 = Math.max(2, pisos - 1), p2 = e > 0.9 ? 2 : 1, y1 = TOP + p1 * PISO, y2 = y1 + p2 * PISO;
    const w2 = w - 2 * BAHIA, d2 = 2 * BAHIA, uz = sz - BAHIA;
    bloque(sx, sz, w, d, p1);
    k.f(L.fach, sx, y1, uz, w2, p2 * PISO, d2, col);
    toldoZ(sx, sz, w, d); toldoX(sx, sz, w, d);
    cornisa(sx, y1, sz, w, d); cornisa(sx, y2, uz, w2, d2);
    k.r(L.liso, sx, y1 - 0.003, sz + BAHIA, w - 0.03, 0.006, d - d2 - 0.03, '#d9d3c4');
    for (let i = 0; i < 2; i++) {
      const px = sx - w * 0.2 + i * w * 0.4;
      k.r(L.cilL, px, y1, sz + BAHIA, 0.006, 0.05, 0.006, '#cfcfcf');
      k.r(L.conoM, px, y1 + 0.04, sz + BAHIA, 0.07, 0.022, 0.07, ac);
    }
    azotea(k, sx, y2, uz, w2, d2, k.techo);
    kiosco(0.22, 0.22);
    return { alto: y2 + 0.02, ancho: w, bandera: { x: sx + w2 / 2 - 0.03, y: y2 + 0.01, z: uz } };
  }
  // Centro comercial: nave baja de 2 pisos al fondo y una gran plaza cubierta con carpa, puestos y kiosco.
  const w = 6 * BAHIA, d = 3 * BAHIA, sx = -0.03, sz = -0.26, yt = TOP + 2 * PISO;
  bloque(sx, sz, w, d, 2); toldoZ(sx, sz, w, d); cornisa(sx, yt, sz, w, d); azotea(k, sx, yt, sz, w, d, k.techo);
  const pzz = 0.08;
  k.f(L.liso, sx, TOP, pzz, 0.42, 0.005, 0.27, '#ebe4d4');
  for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.f(L.met, sx + ox * 0.17, TOP, pzz + oz * 0.1, 0.006, 0.07, 0.006, '#4a4f53');
  k.r(L.liso, sx, TOP + 0.07, pzz, 0.4, 0.008, 0.26, ac, 0, 0.04);
  for (let i = 0; i < 3; i++) k.f(L.liso, sx - 0.12 + i * 0.12, TOP, pzz, 0.07, 0.03, 0.05, TOLDOS[(Math.floor(hash(t.i, t.j, 90 + i) * TOLDOS.length))]);
  kiosco(0.3, 0.3);
  return { alto: yt + 0.02, ancho: w, bandera: { x: sx + w / 2 - 0.03, y: yt + 0.01, z: sz + d / 2 - 0.03 } };
}

function manufactura(k) {
  const { t, L } = k, s = k.s;
  if (k.informal) {
    // Taller de ladrillo y zinc, sin chimenea: techo inclinado y patio con barriles.
    k.f(L.lad, -0.04, TOP, 0, 5 * BAHIA, 2 * PISO, 4 * BAHIA, colorConBanderas('#b8693d'));
    k.r(L.zincC, -0.04, TOP + 2 * PISO + 0.008, 0, 0.35, 0.008, 0.27, PALETA.suelo.zinc, 0, 0, 0.08);
    k.f(L.lad, 0.27, TOP, -0.2, 2 * BAHIA, PISO, 2 * BAHIA, colorConBanderas('#c27a48'));
    k.r(L.zincC, 0.27, TOP + PISO + 0.004, -0.2, 0.14, 0.007, 0.14, PALETA.suelo.zinc, 0, 0.07);
    for (let i = 0; i < 3; i++) k.f(L.cilM, 0.26 + (i % 2) * 0.05, TOP, 0.14 + (i >> 1) * 0.06, 0.04, 0.05, 0.04, ['#2f6fa3', '#b5452e', '#6b7177'][i]);
    k.f(L.fach, -0.02, TOP, 0.31, 2 * BAHIA, PISO, 2 * BAHIA, colorConBanderas('#8a8f93', { vitrina: true }));
    return { alto: 2 * PISO + 0.03, ancho: 0.3, bandera: { x: -0.18, y: TOP + 2 * PISO + 0.012, z: 0.05 } };
  }
  const wall = colorConBanderas(k.tono, { industrial: true });
  const franja = CHIM_FRANJAS[k.fr], CONT = CONTENEDORES[k.fr], ch = 0.30 + 0.15 * s;
  const chimenea = (x, z) => {
    k.f(L.cilL, x, TOP, z, 0.055, ch, 0.055, PALETA.sector.chimeneaClara);
    k.f(L.cilL, x, TOP + ch - 0.075, z, 0.059, 0.022, 0.059, franja);
    k.f(L.cilL, x, TOP + ch - 0.03, z, 0.059, 0.022, 0.059, franja);
    return [{ x, y: TOP + ch, z }];
  };
  const oficina = (x, z) => {
    k.f(L.fach, x, TOP, z, 3 * BAHIA, PISO, 3 * BAHIA, colorConBanderas('#e9e2d6', { vitrina: true }));
    k.r(L.liso, x, TOP + PISO - 0.004, z, 0.194, 0.012, 0.194, '#8f8a82');
  };
  const v = { Fábrica: 0, Confecciones: 0.5, Alimentos: 1 }[k.tipo] ?? k.v, nave = ACABADO[k.zona]?.nave ?? null;
  if (v < 0.4) {
    // Nave de dientes de sierra con faja de vidrio cenital, chimenea, oficina con muelle, tanques y contenedores.
    const nb = s < 0.9 ? 4 : 5, w = nb * 0.12, d = 3 * 0.12;
    const h = (s > 1.4 ? 2 : 1) * 0.09, cx = -0.06, cz = -0.08, yt = TOP + h;
    k.f(L.fach, cx, TOP, cz, w, h, d, wall);
    for (let i = 0; i < nb; i++) {
      const x = cx - w / 2 + 0.12 * (i + 0.5);
      k.r(L.diente, x, yt, cz, 0.12, 0.05, d - 0.004, nave ?? NAVE);
      k.r(L.vid, x - 0.06 - 0.002, yt + 0.004, cz, 0.006, 0.04, d * 0.9, PALETA.sector.vidrioCenital);
    }
    const chx = cx - w / 2 + 0.06, chz = cz - d / 2 - 0.05;
    const chim = chimenea(chx, chz);
    oficina(cx + w / 2 - 0.06, cz + d / 2 + 0.1);
    k.f(L.liso, cx + w / 2 + 0.07, TOP, cz + d / 2 + 0.1, 0.1, 0.03, 0.13, '#c9c1b3');
    k.f(L.liso, cx + w / 2 + 0.07, TOP + 0.03, cz + d / 2 + 0.1, 0.11, 0.007, 0.14, '#f29d00');
    for (let i = 0; i < 2; i++) {
      const tx = cx + w / 2 + 0.1, tz = cz - d / 2 + 0.07 + i * 0.13;
      k.f(L.cilM, tx, TOP, tz, 0.09, 0.11, 0.09, '#d8dbe0');
      k.f(L.conoM, tx, TOP + 0.11, tz, 0.092, 0.026, 0.092, '#c4c8ce');
    }
    for (let i = 0; i < 2; i++) k.f(L.liso, -0.30 + i * 0.17, TOP, 0.34, 0.14, 0.05, 0.06, CONT[i]);
    return { alto: Math.max(yt + 0.05, TOP + ch), ancho: w, chim, bandera: { x: cx + 0.1, y: yt + 0.05, z: cz + 0.05 } };
  }
  if (v < 0.7) {
    // Hangar: nave de cubierta a dos aguas con lucernario de cumbrera, portón, tres carretes de hilo (silos en el vecino) y chimenea corta.
    const w = 0.48, d = 0.36, h = 2 * PISO, cx = -0.05, cz = -0.14, yt = TOP + h;
    k.f(L.fach, cx, TOP, cz, w, h, d, wall);
    k.r(L.zincA, cx, yt - 0.002, cz, w + 0.03, 0.08, d + 0.03, nave ?? '#9aa0a6');
    k.r(L.liso, cx, yt + 0.078, cz, 0.04, 0.016, d * 0.7, '#6b7177');
    k.f(L.liso, cx + 0.07, TOP, cz + d / 2 + 0.003, 0.15, 0.07, 0.006, '#3a3f44');
    for (let i = 0; i < 3; i++) {
      const sx = cx + w / 2 + 0.12, sz = cz - 0.12 + i * 0.12, hs = 0.2 + 0.03 * i;
      if (k.tipo) {
        for (const y of [0, 0.12]) k.f(L.cilL, sx, TOP + y, sz, 0.108, 0.014, 0.108, '#e8dcc0');
        k.f(L.cilL, sx, TOP + 0.014, sz, 0.084, 0.106, 0.084, ['#d8323f', '#2f9c95', '#7a5cc0'][(i + k.fr) % 3]); k.f(L.cilL, sx, TOP + 0.134, sz, 0.03, 0.016, 0.03, '#c9ab7a');
        continue;
      }
      k.f(L.cilM, sx, TOP, sz, 0.095, hs, 0.095, '#d8dbe0');
      k.f(L.conoM, sx, TOP + hs, sz, 0.097, 0.025, 0.097, '#c4c8ce');
    }
    const chim = chimenea(cx - w / 2 + 0.07, cz - d / 2 - 0.05);
    oficina(cx - w / 2 + 0.03, 0.2);
    for (let i = 0; i < 2; i++) k.f(L.liso, 0.0 + i * 0.17, TOP, 0.32, 0.14, 0.05, 0.06, CONT[i]);
    return { alto: Math.max(yt + 0.09, TOP + ch), ancho: w, chim, bandera: { x: cx + 0.1, y: yt + 0.075, z: cz } };
  }
  // Planta de silos: batería de cuatro silos con pasarela, nave plana con respiraderos, tanques acostados y chimenea.
  const w = 3 * 0.12, d = 2 * 0.12, h = 2 * PISO, cx = -0.1, cz = 0.12, yt = TOP + h, hs = 0.24 + 0.04 * Math.min(s, 1.6);
  k.f(L.fach, cx, TOP, cz, w, h, d, wall);
  marco4(k.r, L.liso, cx, yt - 0.004, cz, w + 0.014, d + 0.014, 0.014, 0.022, NAVE);
  for (let i = 0; i < 3; i++) k.r(L.cilM, cx - 0.1 + i * 0.1, yt, cz, 0.04, 0.03, 0.04, '#c4c8ce');
  for (let i = 0; i < 4; i++) {
    const sx = -0.3 + i * 0.15;
    k.f(L.cilM, sx, TOP, -0.22, 0.12, hs, 0.12, '#e5e5e2');
    k.f(L.conoM, sx, TOP + hs, -0.22, 0.124, 0.03, 0.124, k.tono);
  }
  k.f(L.met, -0.15, TOP + hs + 0.006, -0.22, 0.5, 0.012, 0.016, '#6b7177');
  for (let i = 0; i < 2; i++) k.f(L.cilM, 0.31, TOP + 0.045, 0.1 + i * 0.12, 0.09, 0.22, 0.09, '#d8dbe0', 0, 0, Math.PI / 2);
  const chim = chimenea(0.3, -0.06);
  return { alto: Math.max(TOP + hs + 0.04, TOP + ch), ancho: w, chim, bandera: { x: cx + 0.1, y: yt + 0.03, z: cz } };
}

// Equipo de la corona de una torre: 0 antena y caja, 1 dos antenas y parabólica, 2 helipuerto, 3 aires y tanque.
function coronaEquipo(k, x, y, z, w, sel) {
  const { L } = k;
  if (sel === 0) {
    k.r(L.cilM, x + 0.05, y + 0.02, z - 0.04, 0.008, 0.13, 0.008, '#c9ced2');
    k.r(L.met, x - 0.05, y + 0.02, z + 0.05, 0.07, 0.03, 0.05, '#9aa3a8');
  } else if (sel === 1) {
    k.r(L.cilM, x + 0.05, y + 0.02, z - 0.04, 0.008, 0.16, 0.008, '#c9ced2');
    k.r(L.cilM, x + 0.02, y + 0.02, z - 0.06, 0.006, 0.09, 0.006, '#c9ced2');
    k.r(L.cilM, x - 0.05, y + 0.03, z + 0.04, 0.06, 0.012, 0.06, '#dfe3e6', 0, 0.5);
  } else if (sel === 2) {
    const dd = Math.min(0.17, w * 0.7);
    k.r(L.cilL, x, y + 0.02, z, dd, 0.008, dd, '#cfd3d6');
    k.r(L.liso, x, y + 0.028, z, 0.012, 0.003, dd * 0.5, '#c9553f');
    k.r(L.liso, x, y + 0.028, z, dd * 0.5, 0.003, 0.012, '#c9553f');
  } else {
    for (let i = 0; i < 2; i++) k.r(L.met, x - 0.06 + i * 0.06, y + 0.02, z + 0.04, 0.05, 0.028, 0.04, '#cfd3d6');
    tanque(k, x + 0.05, y + 0.02, z - 0.04, 0.04, 0.05);
  }
}

function tecnologia(k) {
  const { t, L } = k, s = k.s;
  if (k.informal) {
    // Cibercafé en galpón: ladrillo de 3 pisos con una caja de vidrio, antenas y parabólica.
    k.f(L.lad, -0.02, TOP, 0, 4 * BAHIA, 3 * PISO, 4 * BAHIA, colorConBanderas('#b5693d'));
    k.r(L.liso, -0.02, TOP + 3 * PISO - 0.004, 0, 0.26, 0.012, 0.26, '#9a948a');
    k.r(L.vid, 0.03, TOP + 3 * PISO + 0.008, 0.03, 0.12, PISO, 0.12, new THREE.Color(k.tono).lerp(new THREE.Color('#14304a'), 0.45));
    for (let i = 0; i < 3; i++) k.r(L.cilM, -0.12 + i * 0.04, TOP + 3 * PISO + 0.008, -0.08, 0.008, 0.07 + 0.03 * i, 0.008, '#b0b4b8');
    k.f(L.fach, 0.27, TOP, 0.2, 2 * BAHIA, PISO, 2 * BAHIA, colorConBanderas('#dfe3e8', { vitrina: true }));
    return { alto: TOP + 3 * PISO + 0.07, ancho: 0.24 };
  }
  if (k.tipo === 'Datos') return datos(k);
  const pisos = pisosTorre(s), H = pisos * PISO, v = k.v;
  const tint = new THREE.Color(k.tono).lerp(new THREE.Color('#14304a'), [0.4, 0.5, 0.6][Math.floor(hash(t.i, t.j, 3) * 3)]);
  if (k.tipo === 'Laboratorio') return laboratorio(k, tint);
  const prisma = s <= 1.1 && v < 0.3, campus = s <= 1.1 && v >= 0.65;
  const gemelas = s > 1.1 && v >= 0.4 && v < 0.7, escalonada = s > 1.1 && v >= 0.7;
  const yb = TOP + 2 * PISO + 0.01, Ht = H - 2 * PISO;
  const aPiso = (u) => Math.max(PISO, Math.round(u / PISO) * PISO);
  // Lobby de dos pisos con vitrinas y plaza de piedra clara: nada de podios oscuros (más ancho en las gemelas).
  const wl = (gemelas ? 9 : 7) * BAHIA, dl = (gemelas ? 6 : 7) * BAHIA;
  k.f(L.fach, 0, TOP, 0, wl, PISO, dl, colorConBanderas('#e4dfd3', { vitrina: true }));
  k.f(L.fach, 0, TOP + PISO, 0, wl, PISO, dl, '#e4dfd3');
  k.f(L.liso, 0, TOP + 2 * PISO - 0.001, 0, wl + 0.024, 0.011, dl + 0.024, '#d9d6cf');
  // Cuerpo de vidrio con cornisa y banda emisiva (la corona que se enciende de noche).
  const cuerpo = (x, z, w, h, y = yb, banda = true) => {
    k.f(L.vid, x, y, z, w, h, w, tint);
    marco4(k.r, L.liso, x, y + h - 0.004, z, w + 0.014, w + 0.014, 0.014, 0.018, '#cfd6dc');
    if (banda) marco4(k.r, L.emi, x, y + h - 0.03, z, w + 0.008, w + 0.008, 0.006, 0.012, k.tono);
    return y + h;
  };
  let yt, w, ax = 0, az = 0;
  if (prisma) {
    w = 0.34; yt = yb + Ht;
    k.f(L.pri, 0, yb, 0, w, Ht, w, tint);
    k.r(L.cilL, 0, yt, 0, w + 0.016, 0.014, w + 0.016, '#cfd6dc');
    k.r(L.emi, 0, yt + 0.014, 0, 0.1, 0.012, 0.1, k.tono);
    k.r(L.cilL, 0, yt + 0.014, 0, 0.17, 0.012, 0.17, '#6b7177');
  } else if (campus) {
    // Torre esbelta al fondo y ala ancha de vidrio al frente con su propio techo.
    w = 4 * BAHIA; ax = -0.07; az = -0.07;
    yt = cuerpo(ax, az, w, Ht);
    const hw = aPiso(Ht * 0.4);
    k.f(L.vid, 0.05, yb, 0.09, 5 * BAHIA, hw, 3 * BAHIA, tint);
    marco4(k.r, L.liso, 0.05, yb + hw - 0.004, 0.09, 5 * BAHIA + 0.014, 3 * BAHIA + 0.014, 0.014, 0.018, '#cfd6dc');
    marco4(k.r, L.emi, 0.05, yb + hw - 0.03, 0.09, 5 * BAHIA + 0.008, 3 * BAHIA + 0.008, 0.006, 0.012, k.tono);
  } else if (gemelas) {
    // Dos torres de alturas distintas unidas por una pasarela de vidrio.
    w = 4 * BAHIA; ax = -0.14; az = 0;
    yt = cuerpo(-0.14, 0, w, Ht);
    const hb = aPiso(Ht * 0.72);
    cuerpo(0.14, 0, w, hb);
    k.f(L.vid, 0, yb + aPiso(hb * 0.5), 0, 0.08, 2 * PISO, 0.1, tint);
  } else if (escalonada) {
    // Tres cuerpos que se retranquean: ancho, medio y esbelto.
    const h1 = aPiso(Ht * 0.42), h2 = aPiso(Ht * 0.3), h3 = Ht - h1 - h2;
    w = 4 * BAHIA;
    cuerpo(0, 0, 6 * BAHIA, h1, yb, false);
    cuerpo(-0.03, -0.03, 5 * BAHIA, h2, yb + h1, false);
    yt = cuerpo(-0.06, -0.06, w, h3, yb + h1 + h2);
    ax = -0.06; az = -0.06;
  } else if (s > 1.1) {
    // Torre con retranqueo: cuerpo ancho y cuerpo alto más angosto.
    w = 5 * BAHIA; const h1 = Math.round(Ht * 0.62 / PISO) * PISO, h2 = Ht - h1;
    k.f(L.vid, 0, yb, 0, w, h1, w, tint);
    marco4(k.f, L.liso, 0, yb + h1 - 0.004, 0, w + 0.012, w + 0.012, 0.014, 0.016, '#cfd6dc');
    const w2 = 4 * BAHIA;
    k.f(L.vid, -0.03, yb + h1 + 0.01, -0.03, w2, h2 - 0.01, w2, tint);
    yt = yb + h1 + h2; ax = -0.03; az = -0.03;
    marco4(k.r, L.liso, -0.03, yt - 0.004, -0.03, w2 + 0.014, w2 + 0.014, 0.014, 0.018, '#cfd6dc');
    marco4(k.r, L.emi, -0.03, yt - 0.03, -0.03, w2 + 0.008, w2 + 0.008, 0.006, 0.012, k.tono);
  } else {
    w = 5 * BAHIA; yt = cuerpo(0, 0, w, Ht);
  }
  coronaEquipo(k, ax, yt, az, w, k.techo);
  return { alto: yt + 0.15, ancho: w };
}

// Parcelas de agro en el país: las dibuja campos(); aquí solo se calcula el granero. Cambia de cuadrante por hash
// (k.gx, k.gz = ±1) y campos() deja libre ese cuadrante.
function agro(k) {
  const { L, relieve } = k, s = k.s, inf = k.informal;
  const qx = k.gx, qz = k.gz;
  const bx = 0.16 * qx, bz = 0.14 * qz;
  // El granero se apoya en la cota más alta de su huella con un cimiento que baja hasta la más baja.
  const hx = k.x + bx, hz = k.z + bz;
  let mx = -9, mn = 9;
  for (const [a, b] of [[-0.1, -0.08], [0.1, -0.08], [-0.1, 0.08], [0.1, 0.08], [0, 0]]) { const y = relieve.alturaEn(hx + a, hz + b); mx = Math.max(mx, y); mn = Math.min(mn, y); }
  const yB = mx - k.y0 + 0.004;     // k.y0 = cota del origen del grupo (mismo valor que alturaEn en el centro)
  if (yB - (mn - k.y0) > 0.01) k.f(L.tal, bx, mn - k.y0 - 0.03, bz, 0.26, yB - (mn - k.y0) + 0.03, 0.2, '#8c867a');
  return granero(k, bx, yB, bz, qx, qz, s, inf);
}

// Granero (o casa de finca informal) con silos: lo comparten el agro del país y el del vecino.
function granero(k, bx, yB, bz, qx, qz, s, inf) {
  const { L } = k;
  if (inf) { k.casa(casaDe(k.t, 900, true), bx, yB, bz, 1.6); return { alto: yB + PISO + 0.03, ancho: 0.2 }; }
  if (k.tipo && k.tipo !== 'Granja') return casaDeCampo(k, bx, yB, bz, qx);
  const sc = 0.85 + 0.25 * Math.min(s, 1.6);
  k.f(L.liso, bx, yB, bz, 0.16 * sc, 0.11 * sc, 0.12 * sc, GRANEROS[k.fr]);
  k.r(L.zincA, bx, yB + 0.11 * sc - 0.002, bz, 0.18 * sc, 0.06 * sc, 0.135 * sc, '#5b5d62');
  k.f(L.liso, bx, yB + 0.012, bz + qz * 0.061 * sc, 0.045 * sc, 0.06 * sc, 0.004, '#f0e6d2');
  const nsilo = s > 1.3 ? 2 : 1;
  for (let i = 0; i < nsilo; i++) {
    const sxl = bx + qx * 0.115 * sc, szl = bz + qz * (0.07 - i * 0.075);
    k.f(L.cilM, sxl, yB, szl, 0.07, 0.15 + 0.04 * Math.min(s, 1.6), 0.07, '#c9ccd1');
    k.r(L.conoM, sxl, yB + 0.15 + 0.04 * Math.min(s, 1.6), szl, 0.072, 0.03, 0.072, '#a9aeb5');
  }
  return { alto: yB + 0.19, ancho: 0.3 };
}

// Agro del vecino: sin terreno de cultivo propio (el suelo del vecino ya está ocupado por un lote), así que los surcos
// van como tiras sobre el lote de tierra y el granero al fondo. Siempre formal y cuidado.
function agroVecino(k) {
  const { t, L } = k, s = k.s;
  const cols = CULTIVO.vecino.concat(['#7aa83a', '#c2b440']);
  for (let p = 0; p < 2; p++) {
    const cx = -0.2, cz = -0.2 + p * 0.4;
    const col = cols[Math.floor(hash(t.i, t.j, 30 + p) * cols.length)];
    for (let i = 0; i < 7; i++) k.f(L.liso, cx - 0.15 + i * 0.05, TOP, cz, 0.03, 0.014, 0.34, i % 2 ? col : new THREE.Color(col).lerp(new THREE.Color('#2f5a1e'), 0.3));
  }
  return granero(k, 0.26, TOP, 0.0, 1, 1, s, false);
}

function mineria(k) {
  const { t, L } = k, s = k.s, e = Math.min(s, 1.6);
  const petroleo = k.region === 'llanos' || k.region === 'vecino';
  if (k.tipo === 'Cantera' && !k.informal) return cantera(k);
  const v = k.v;
  if (k.informal) {
    // Mina artesanal: montón de escombro, armazón de madera, toldo de zinc y barriles.
    k.f(L.tal, -0.08, TOP, 0.04, 0.32, 0.05, 0.28, '#8a7e6e');
    k.f(L.tal, -0.08, TOP + 0.04, 0.04, 0.2, 0.05, 0.18, '#9b8b74');
    for (const [ox, oz] of [[-0.04, -0.03], [0.04, -0.03], [-0.04, 0.03], [0.04, 0.03]]) k.f(L.liso, 0.18 + ox * 1.4, TOP, -0.16 + oz * 1.4, 0.01, 0.1, 0.01, '#6b4f35');
    k.r(L.zincC, 0.18, TOP + 0.1, -0.16, 0.14, 0.007, 0.11, PALETA.suelo.zinc, 0, 0.1, 0.1);
    k.f(L.cilM, 0.24, TOP, 0.2, 0.04, 0.05, 0.04, '#2f6fa3');
    k.f(L.cilM, 0.3, TOP, 0.17, 0.04, 0.05, 0.04, '#b5452e');
    return { alto: TOP + 0.12, ancho: 0.4 };
  }
  if (petroleo) {
    // Hidrocarburos: base y armazón del balancín (la viga se anima), tanques blancos y tubería.
    const nt = v < 0.5 ? 2 : 3;
    k.f(L.met, -0.04, TOP, 0, 0.26, 0.02, 0.09, '#555b61');
    for (const oz of [-0.02, 0.02]) k.f(L.met, -0.04, TOP + 0.02, oz, 0.012, 0.13, 0.012, CASTILLETE, 0, 0, -0.14);
    k.f(L.met, 0.06, TOP + 0.02, 0, 0.04, 0.04, 0.05, '#3a3f44');
    k.f(L.fach, -0.22, TOP, 0.28, 3 * BAHIA, PISO, 2 * BAHIA, colorConBanderas('#c9ced2', { industrial: true }));
    k.r(L.zincC, -0.22, TOP + PISO - 0.003, 0.28, 0.2, 0.007, 0.15, '#5f6b70');
    for (let i = 0; i < nt; i++) {
      const tx = 0.25, tz = nt === 2 ? -0.15 + i * 0.2 : -0.22 + i * 0.18;
      k.f(L.cilM, tx, TOP, tz, 0.11, 0.12 + 0.03 * e, 0.11, '#e5e5e2');
      k.f(L.cilM, tx, TOP + 0.12 + 0.03 * e, tz, 0.112, 0.012, 0.112, CASTILLETE);
    }
    k.f(L.met, 0.1, TOP + 0.012, 0.22, 0.34, 0.012, 0.012, '#6b7177');
    if (v >= 0.5) {
      // Torre de perforación baja junto al balancín: cuatro patas y corona.
      for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.f(L.met, -0.2 + ox * 0.03, TOP, -0.22 + oz * 0.03, 0.01, 0.2, 0.01, CASTILLETE, 0, -oz * 0.1, ox * 0.1);
      k.f(L.met, -0.2, TOP + 0.2, -0.22, 0.06, 0.012, 0.06, '#d9a22b');
    }
    return { alto: TOP + 0.16, ancho: 0.4, balancin: { x: -0.04, y: TOP + 0.15, z: 0, esc: 0.85 + 0.25 * e } };
  }
  // Castillete de acero con ruedas, casa de máquinas, banda y escombrera en terrazas (3 tronco de pirámide).
  const hh = 0.25 + 0.12 * e, hx = v < 0.5 ? -0.14 : 0.14, hz = -0.12, sg = v < 0.5 ? 1 : -1;
  for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const inc = Math.atan(0.03 / hh);
    k.f(L.met, hx + ox * 0.055, TOP, hz + oz * 0.055, 0.016, hh + 0.01, 0.016, CASTILLETE, 0, -oz * inc, ox * inc);
  }
  for (let i = 1; i < 4; i++) k.f(L.met, hx, TOP + (hh * i) / 4, hz, 0.12 - i * 0.012, 0.008, 0.12 - i * 0.012, '#7d8a92');
  k.f(L.met, hx, TOP + hh, hz, 0.14, 0.014, 0.08, '#d9a22b');   // viga de coronación amarilla: remata la silueta del castillete
  const rueda = pz(k.fg(), L.toro, hx, TOP + hh + 0.025, hz, 0.12, 0.12, 0.12, '#66757e');
  k.f(L.fach, -0.2 * sg, TOP, -0.14, 3 * BAHIA, PISO, 2 * BAHIA, colorConBanderas('#9fb0b8', { industrial: true }));
  k.r(L.zincC, -0.2 * sg, TOP + PISO - 0.003, -0.14, 0.2, 0.007, 0.15, '#5f6b70', 0, 0, 0.06);
  const cols = [PALETA.sector.escombrera, '#9b8b74', '#7d7064'];
  for (let i = 0; i < 3; i++) k.f(L.tal, -0.02 * sg, TOP + i * 0.04, 0.2, (0.34 - i * 0.1) * (0.9 + 0.1 * e), 0.05, (0.3 - i * 0.09) * (0.9 + 0.1 * e), cols[i]);
  k.f(L.met, -0.09 * sg, TOP + 0.08, 0.02, 0.012, 0.012, 0.3, '#505a60', -0.15 * sg, -0.28);
  return { alto: TOP + hh + 0.07, ancho: 0.4, rueda: { p: rueda, x: hx, y: TOP + hh + 0.025, z: hz, esc: 0.12, vel: 0.9 + 1.4 * e } };
}

const SECTOR = { servicios, manufactura, tecnologia, agro, mineria };

// ---------------------------------------------------------------- escombros y ruinas (piezas sueltas)
// Quiebra legible desde la vista general: bloques altos gris azulado con aristas claras y varillas, sobre un lote
// tintado frío (FRIO). Si los escombros fueran bajos y cálidos se confundirían con un lote vacío.
function escombros(k, hash0) {
  const { L } = k;
  const col = ['#5d6772', '#6b7885', '#4a535c', '#7a8794'];
  for (let i = 0; i < 9; i++) {
    const a = hash(hash0, i, 1) * 6.28, r = 0.04 + 0.24 * hash(hash0, i, 2);
    const w = 0.07 + 0.12 * hash(hash0, i, 3), h = 0.06 + 0.11 * hash(hash0, i, 4), d = 0.06 + 0.11 * hash(hash0, i, 5);
    const x = Math.cos(a) * r, z = Math.sin(a) * r, ry = hash(hash0, i, 6) * 3;
    k.f(L.liso, x, TOP, z, w, h, d, col[i % 4], ry, (hash(hash0, i, 7) - 0.5) * 0.4, (hash(hash0, i, 8) - 0.5) * 0.4);
    k.f(L.liso, x, TOP + h * 0.92, z, w * 0.92, 0.014, d * 0.92, '#d3dae1', ry);     // arista clara: separa el bloque del lote
  }
  k.f(L.liso, 0.12, TOP, -0.12, 0.2, 0.15, 0.02, '#8794a1', 0.6, 0.18);               // muro caído
  k.f(L.liso, -0.16, TOP, 0.1, 0.02, 0.16, 0.2, '#8794a1', 0.3, 0, -0.22);
  k.f(L.met, 0.08, TOP + 0.03, -0.06, 0.012, 0.012, 0.28, '#3f4448', 0.6, 0.2);       // varillas
  k.f(L.met, -0.1, TOP + 0.02, 0.08, 0.26, 0.012, 0.012, '#3f4448', 0.3, 0, 0.3);
}

// ---------------------------------------------------------------- relleno del lote (parqueos, jardines, plazas, árboles)
// Un lote de 0,88 u con un solo complejo se leía como losa vacía. La cuadrícula de 8 × 8 celdas de 0,11 u marca lo que
// ocupa el complejo (ocupar(), automático en k.f y k.r) y decorar() llena el resto con bloques de 2 × 2 celdas
// (parqueo con carros y rayas, jardinera con árboles, plaza con fuente, patio de carga), árboles sueltos y seto al borde.
// INV: todo sale de hash(baldosa): el mismo lote da siempre el mismo relleno. Nada cruza el bordillo (|x|, |z| ≤ 0,41).
const CEL = 0.11, NC = 8;
const ASFALTO = '#4b4e53', RAYA = '#e9e5d8';
const COPAS = ['#3f7a3f', '#4c8a45', '#356b3a', '#5a9a4c'];
const CARROS = ['#c9d1d9', '#2b3a55', '#b3412f', '#e8e4d9', '#46565f', '#d9a83a', '#3d6b4f', '#1f2326'];
// Mezcla de rellenos por sector (probabilidades acumuladas en este orden). El vecino y tecnología son más verdes.
const MEZCLA = {
  servicios: [['parqueo', 0.44], ['jardin', 0.24], ['plaza', 0.14], ['arbol', 0.18]],
  tecnologia: [['parqueo', 0.2], ['jardin', 0.3], ['plaza', 0.22], ['arbol', 0.28]],
  manufactura: [['carga', 0.36], ['parqueo', 0.22], ['jardin', 0.14], ['arbol', 0.28]],
  vecino: [['parqueo', 0.16], ['jardin', 0.32], ['plaza', 0.26], ['arbol', 0.26]],
  mineria: [['carga', 0.55], ['parqueo', 0.1]],
};
const celdaDe = (u) => Math.floor((u + LOTE / 2) / CEL);
const centroDe = (i) => (i + 0.5) * CEL - LOTE / 2;

// Marca como ocupadas las celdas que toca un rectángulo (x, z, w, d) ya girado al marco del lote.
function ocupar(occ, x, z, w, d, m = 0.006) {
  const i0 = clamp(celdaDe(x - w / 2 - m), 0, NC - 1), i1 = clamp(celdaDe(x + w / 2 + m), 0, NC - 1);
  const j0 = clamp(celdaDe(z - d / 2 - m), 0, NC - 1), j1 = clamp(celdaDe(z + d / 2 + m), 0, NC - 1);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) occ[j * NC + i] = 1;
}

function decorar(r, R, dens) {
  const { L } = R, t = r.tile, g = r.deco, occ = r.occ, CESPED = CESPED_DE[r.zona];
  const d = (lote, x, y, z, w, h, dd, c, ry = 0, rx = 0, rz = 0) => pz(g, lote, x, y, z, w, h, dd, c, ry, rx, rz);
  const H = (n) => hash(t.i, t.j, 2000 + n);
  const libre = (i, j) => i >= 0 && j >= 0 && i < NC && j < NC && !occ[j * NC + i];
  const elige = (h, tabla) => { let a = 0; for (const [n, p] of tabla) { a += p; if (h < a) return n; } return null; };
  const arbol = (x, z, s, h) => {
    if (!r.vecino) return arbolDe(r.zona, d, L, x, TOP, z, 0.115 * s, (h * 7.3) % 1);
    d(L.liso, x, TOP, z, 0.012 * s, 0.05 * s, 0.012 * s, '#6b4f35');
    d(L.copa, x, TOP + 0.034 * s, z, 0.1 * s, 0.085 * s, 0.1 * s, COPAS[Math.floor(h * 4) % 4], h * 6);
    if (s > 1) d(L.copa, x + 0.012, TOP + 0.07 * s, z - 0.008, 0.066 * s, 0.056 * s, 0.066 * s, COPAS[(Math.floor(h * 4) + 1) % 4], h * 3);
  };
  const arbusto = (x, z, h) => d(L.copa, x, TOP + 0.004, z, 0.045, 0.034, 0.045, COPAS[Math.floor(h * 4) % 4], h * 5);
  const carro = (x, z, ry, h) => {
    d(L.liso, x, TOP + 0.003, z, 0.03, 0.011, 0.06, CARROS[Math.floor(h * 8) % 8], ry);
    const dx = Math.sin(ry) * 0.004, dz = Math.cos(ry) * 0.004;
    d(L.liso, x - dx, TOP + 0.014, z - dz, 0.026, 0.009, 0.032, '#2b3440', ry);
  };
  if (r.informal) {
    // Lote informal: pilas de cajas y algún árbol de patio; sin asfalto ni setos (no es un lote urbanizado).
    for (let j = 0; j < NC; j++) for (let i = 0; i < NC; i++) {
      if (occ[j * NC + i]) continue;
      const h = H(600 + j * NC + i);
      if (h < 0.07 * dens) arbol(centroDe(i), centroDe(j), 0.8 + h * 4, h * 9);
      else if (h > 0.95) { d(L.liso, centroDe(i), TOP, centroDe(j), 0.04, 0.03, 0.03, '#a9774a', h * 20); d(L.liso, centroDe(i) + 0.01, TOP + 0.03, centroDe(j), 0.03, 0.025, 0.03, '#c2a06a', h * 30); }
    }
    return;
  }
  const bloques = r.vecino ? MEZCLA.vecino : MEZCLA[r.sector];
  let n = 0;
  for (let bj = 0; bj < 4; bj++) for (let bi = 0; bi < 4; bi++) {
    const i = 2 * bi, j = 2 * bj;
    if (!(libre(i, j) && libre(i + 1, j) && libre(i, j + 1) && libre(i + 1, j + 1))) continue;
    n++;
    if (H(n) > 0.92 * dens + 0.08) continue;                              // algunos bloques quedan despejados (patio libre)
    const cx = (centroDe(i) + centroDe(i + 1)) / 2, cz = (centroDe(j) + centroDe(j + 1)) / 2;
    const o = H(n + 40) < 0.5, tipo = elige(H(n + 80), bloques);
    const P = (dx, dz) => (o ? [cx + dz, cz - dx] : [cx + dx, cz + dz]);    // gira el bloque 90° alrededor de su centro
    const S = (w, dd) => (o ? [dd, w] : [w, dd]);
    const ry = o ? Math.PI / 2 : 0;
    if (tipo === 'parqueo' || tipo === 'carga') {
      d(L.liso, cx, TOP, cz, 0.206, 0.003, 0.206, ASFALTO);
      if (tipo === 'parqueo') {
        for (const bx of [-0.034, 0.034]) { const [px, pz2] = P(bx, 0); const [w, dd] = S(0.004, 0.17); d(L.liso, px, TOP + 0.003, pz2, w, 0.0016, dd, RAYA); }
        for (const fila of [-1, 1]) for (let b = -1; b <= 1; b++) {
          if (H(n * 7 + fila * 3 + b + 120) > 0.62) continue;
          const [px, pz2] = P(b * 0.068, fila * 0.052);
          carro(px, pz2, ry, H(n * 5 + fila * 2 + b + 200));
        }
      } else {
        // Patio de carga: dos contenedores (uno apilado a veces) y un camión con caja.
        const [a1, a2] = r.sector === 'manufactura' ? CONTENEDORES[r.fr ?? 0] : CONTENEDORES[0];
        let [px, pz2] = P(-0.04, -0.05); let [w, dd] = S(0.1, 0.04); d(L.liso, px, TOP + 0.003, pz2, w, 0.036, dd, a1, 0);
        if (H(n + 300) < 0.5) d(L.liso, px, TOP + 0.039, pz2, w, 0.036, dd, a2, 0);
        [px, pz2] = P(-0.03, 0.05); [w, dd] = S(0.1, 0.04); d(L.liso, px, TOP + 0.003, pz2, w, 0.036, dd, a2, 0);
        [px, pz2] = P(0.06, 0.0); [w, dd] = S(0.03, 0.08); d(L.liso, px, TOP + 0.003, pz2, w, 0.032, dd, '#e9e5d8', 0);
        [px, pz2] = P(0.06, 0.056); [w, dd] = S(0.026, 0.026); d(L.liso, px, TOP + 0.003, pz2, w, 0.024, dd, '#c9553f', 0);
      }
    } else if (tipo === 'jardin') {
      d(L.liso, cx, TOP, cz, 0.2, 0.011, 0.2, '#cfc9bb');
      d(L.liso, cx, TOP + 0.004, cz, 0.18, 0.013, 0.18, CESPED[Math.floor(H(n + 160) * 3)]);
      arbol(cx - 0.04, cz - 0.03, 1.05, H(n + 170)); arbol(cx + 0.045, cz + 0.04, 0.85, H(n + 171));
      arbusto(cx + 0.05, cz - 0.05, H(n + 172));
    } else if (tipo === 'plaza') {
      d(L.liso, cx, TOP, cz, 0.206, 0.004, 0.206, '#ece5d4');
      d(L.cilL, cx, TOP, cz, 0.1, 0.016, 0.1, '#cfd6dc');
      d(L.cilL, cx, TOP + 0.002, cz, 0.082, 0.0156, 0.082, '#5fb3cf');
      for (const sg of [-1, 1]) { const [px, pz2] = P(0, sg * 0.082); const [w, dd] = S(0.06, 0.014); d(L.liso, px, TOP + 0.004, pz2, w, 0.012, dd, '#7a5a3a'); }
      arbusto(...P(-0.08, 0.0), H(n + 180)); arbusto(...P(0.08, 0.0), H(n + 181));
    } else {
      d(L.liso, cx, TOP, cz, 0.2, 0.008, 0.2, CESPED[Math.floor(H(n + 190) * 3)]);
      arbol(cx + (H(n + 191) - 0.5) * 0.05, cz + (H(n + 192) - 0.5) * 0.05, 1.35, H(n + 193));
      arbusto(cx - 0.07, cz + 0.07, H(n + 194)); arbusto(cx + 0.07, cz - 0.07, H(n + 195));
    }
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) occ[(j + a) * NC + i + b] = 1;
  }
  // Árboles sueltos en celdas libres y seto verde al borde del lote (con huecos: entradas).
  for (let j = 0; j < NC; j++) for (let i = 0; i < NC; i++) {
    if (occ[j * NC + i]) continue;
    const borde = i === 0 || j === 0 || i === NC - 1 || j === NC - 1, h = H(500 + j * NC + i);
    if (r.sector === 'mineria') {
      // Grava minera: rocas sueltas, nada de setos ni árboles.
      if (h < 0.1) d(L.liso, centroDe(i), TOP, centroDe(j), 0.03 + 0.04 * h, 0.02 + 0.04 * h, 0.03 + 0.03 * h, ['#8a7e6e', '#6f665e', '#a1978b'][Math.floor(h * 30) % 3], h * 40);
    } else if (borde) {
      if (h < 0.55 * dens) {
        const horiz = j === 0 || j === NC - 1;
        const x = horiz ? centroDe(i) : (i === 0 ? -0.392 : 0.392), z = horiz ? (j === 0 ? -0.392 : 0.392) : centroDe(j);
        d(L.liso, x, TOP, z, horiz ? 0.1 : 0.022, 0.03, horiz ? 0.022 : 0.1, COPAS[Math.floor(h * 20) % 4]);
      } else if (h > 0.9) arbol(centroDe(i), centroDe(j), 0.9, h);
    } else if (h < 0.26 * dens) arbol(centroDe(i), centroDe(j), 0.9 + h, h * 3.3);
  }
}

// ---------------------------------------------------------------- módulo
export function crearEdificios(ctx) {
  const { kit, relieve, mats } = ctx;
  const R = ciudad(ctx);
  const { L } = R;
  const regs = new Map();            // firm id → registro (ciudad y vecino; también ruinas)
  const humoSvc = () => ctx.servicios.humo;
  const prueba = !!ctx.opciones?.prueba;
  const campos = crearCampos(ctx);

  // ---- pose: escalas del lote y del edificio según el estado y el reloj de animación
  const P = { kl: 1, ky: 1, kxz: 1, caida: 0, giro: 0 };
  function pose(r, now) {
    P.kl = 1; P.ky = 1; P.kxz = 1; P.caida = 0; P.giro = 0;
    switch (r.estado) {
      case 'naciendo': {
        const e = now - r.nace;
        P.kl = e <= 0 ? 0.001 : Math.max(0.001, facil.salida(e / 250));
        P.ky = e <= 150 ? 0.001 : Math.max(0.001, facil.rebote((e - 150) / 900));
        break;
      }
      case 'muriendo': { const q = clamp((now - r.t1) / 1400); P.ky = 1 - 0.3 * q; P.caida = facil.salida(q); P.giro = 0.5 * P.caida; break; }
      case 'ardiendo': { const q = clamp((now - r.t1) / 1500); P.ky = 1 - 0.18 * q; P.caida = facil.salida(q); P.giro = 0.6 * P.caida; break; }
      case 'ruina': P.ky = r.tipoRuina === 'incendio' ? 0.82 : 1; break;
      case 'mudando': {
        const q = clamp((now - r.t1) / 600), l = clamp((now - r.t1 - 600) / 250);
        P.kxz = 1 - 0.8 * facil.entradaSalida(q); P.ky = Math.max(0.001, 1 - 0.86 * facil.entradaSalida(q)); P.kl = Math.max(0.001, 1 - facil.salida(l));
        break;
      }
      case 'hundiendose': P.ky = Math.max(0.001, 1 - clamp((now - r.t1) / 1400)); P.kl = P.ky; break;
      case 'varBaja': P.ky = Math.max(0.001, 1 - facil.entradaSalida((now - r.t1) / 300)); break;
      case 'varSube': P.ky = Math.max(0.001, facil.salida((now - r.t1) / 500)); break;
      default: break;
    }
    if (r.crece) {
      const e = facil.entradaSalida((now - r.crece.t0) / 800);
      P.ky *= lerp(r.crece.ky0, 1, e); P.kxz *= lerp(r.crece.kxz0, 1, e);
    }
    return P;
  }
  const techoBase = (r, p, out = new THREE.Matrix4()) => {
    // Rota y baja el techo sobre su propio centro (a la altura r.alto del edificio).
    const hr = r.alto * p.ky;
    _a.compose(_v.set(r.x, r.y0 + hr - p.caida * Math.min(0.12, r.alto * 0.5), r.z), _q.setFromEuler(_e.set(p.giro * 0.35, 0, p.giro)), _s.set(1, 1, 1));
    _b.makeTranslation(0, -hr, 0);
    _c.compose(_v.set(0, 0, 0), r.rot ? _q.setFromAxisAngle(EJE_Y, r.rot * Math.PI / 2) : _q.identity(), _s.set(p.kxz, p.ky, p.kxz));
    return out.copy(_a).multiply(_b).multiply(_c);
  };
  // `oculta`: baldosa cuyo negocio se mira por dentro (interior.js dibuja su planta): el edificio se encoge hasta no verse y vuelve al salir.
  let lastT = 0, lastNow = 0, oculta = null;
  const tapado = (r) => r.idx === oculta && !r.vecino;
  const poner = (r, p) => {
    if (tapado(r)) { p.kl = p.ky = p.kxz = 1e-4; }
    const ancho = tapado(r) ? 1e-4 : 1;
    r.lote?.ponerBase(baseDe(r.x, r.y0, r.z, ancho, p.kl, _m));
    r.deco?.ponerBase(baseDe(r.x, r.y0, r.z, ancho, p.kl, _m));
    r.ed.ponerBase(baseDe(r.x, r.y0, r.z, p.kxz, p.ky, _m, r.rot));
    if (r.techo) r.techo.ponerBase(techoBase(r, p, _m));
    if (r.bal) moverBalancin(r, lastT);
    if (r.rueda) moverRueda(r, lastT);
  };

  // ---- construcción de un complejo
  function caidaLote(x, z, y0) {
    let mn = y0; const m = LOTE / 2 + 0.02;
    for (const [a, b] of [[-m, -m], [m, -m], [-m, m], [m, m], [0, -m], [0, m], [-m, 0], [m, 0]]) mn = Math.min(mn, relieve.alturaEn(x + a, z + b));
    return y0 - mn;
  }
  // Agro del país = parcelas sobre el terreno (campos()); el agro del vecino va sobre un lote como los demás.
  const esCampo = (r) => r.sector === 'agro' && !r.vecino;
  const dens = ctx.CAL?.nivel === 'celular' ? 0.45 : ctx.CAL?.nivel === 'medio' ? 0.8 : 1;
  function levantar(r, now) {
    const t = r.tile, agroSolo = esCampo(r);
    r.y0 = agroSolo ? relieve.alturaEn(r.x, r.z) : relieve.alturaLote(t);
    r.rot = r.sector === 'agro' ? 0 : Math.floor(hash(t.i, t.j, 904) * (r.vecino ? 4 : 2));   // 0 o 1: el frente queda hacia la cámara de siempre (sureste)
    r.fr = Math.floor(hash(t.i, t.j, 902) * 3); r.zona = r.vecino ? 'vecino' : zonaDe(t);
    r.gx = hash(t.i, t.j, 905) < 0.5 ? -1 : 1; r.gz = hash(t.i, t.j, 906) < 0.5 ? -1 : 1;
    const p = pose(r, now);
    r.lote = agroSolo ? null : kit.grupo(baseDe(r.x, r.y0, r.z, 1, p.kl));
    r.ed = kit.grupo(baseDe(r.x, r.y0, r.z, p.kxz, p.ky, new THREE.Matrix4(), r.rot));
    r.techo = null; r.bal = null; r.rueda = null; r.deco = null;
    r.occ = new Uint8Array(NC * NC);
    const acento = SECTORS[r.sector].color, [dS, dL] = TONO_FR[r.fr];
    // Rastro del complejo en la cuadrícula del lote, girado como el edificio (giro de 90°: w y d se cruzan).
    const rastro = (x, y, z, w, h, d) => {
      if (!(h > 0.018 || y > TOP + 0.02 || w * d >= 0.03)) return;
      _v.set(x, 0, z).applyAxisAngle(EJE_Y, r.rot * Math.PI / 2);
      ocupar(r.occ, _v.x, _v.z, r.rot & 1 ? d : w, r.rot & 1 ? w : d);
    };
    const k = {
      t, L, s: r.size, informal: r.informal, region: r.region, acento, tono: new THREE.Color(acento).offsetHSL(0, dS, dL),
      v: hash(t.i, t.j, 901), fr: r.fr, techo: Math.floor(hash(t.i, t.j, 903) * 4), gx: r.gx, gz: r.gz,
      x: r.x, z: r.z, y0: r.y0, relieve, zona: r.zona, tipo: r.vecino ? null : tipoDe({ id: r.id, sector: r.sector }),
      casa: (tipo, x, y, z, esc) => {
        rastro(x, TOP + 1, z, 0.11 * esc, 1, 0.11 * esc);
        ponerCasa(pintor(r.ed, x, y, z, 0, esc, 1 + (esc - 1) * 0.45), L, tipo, (n) => hash(t.i, t.j, 3300 + 100 * n + Math.round(x * 50)), true);
      },
      f: (lote, x, y, z, w, h, d, ...a) => { rastro(x, y, z, w, h, d); return pz(r.ed, lote, x, y, z, w, h, d, ...a); },
      fg: () => r.ed,
      r: (lote, x, y, z, w, h, d, ...a) => {
        rastro(x, y, z, w, h, d);
        if (!r.techo) r.techo = kit.grupo(baseDe(r.x, r.y0, r.z, p.kxz, p.ky, new THREE.Matrix4(), r.rot));
        return pz(r.techo, lote, x, y, z, w, h, d, ...a);
      },
    };
    const sobreTierra = r.vecino && r.sector === 'agro';       // lote de tierra con surcos, no urbanizado
    if (r.lote) {
      const tipo = r.sector === 'mineria' ? 'loteG' : (r.informal || sobreTierra) ? 'loteI' : 'loteF';
      pz(r.lote, L[tipo], 0, 0, 0, LOTE, TOP, LOTE, r.sector === 'mineria' ? PALETA.suelo.grava : sobreTierra ? '#8d6c48'  : (SUELO[r.zona] ?? [PALETA.suelo.loteInformal, PALETA.suelo.loteFormal])[r.informal ? 0 : 1]);
      const caida = caidaLote(r.x, r.z, r.y0);
      if (caida > 0.012) pz(r.lote, L.tal, 0, -(caida + 0.04), 0, LOTE * 1.1, caida + 0.04 + 0.004, LOTE * 1.1, r.informal ? '#8a6f50' : '#8c867a');
    }
    const info = (sobreTierra ? agroVecino : SECTOR[r.sector])(k);
    r.alto = info.alto; r.ancho = info.ancho;
    // Chimenea y bandera están en el marco local del complejo: se giran al marco del lote para el humo y las banderas.
    const girar = (o) => { if (!o) return null; _v.set(o.x, 0, o.z).applyAxisAngle(EJE_Y, r.rot * Math.PI / 2); return { ...o, x: _v.x, z: _v.z }; };
    r.chim = info.chim ? info.chim.map(girar) : null; r.bandera = girar(info.bandera);
    if (info.rueda) r.rueda = info.rueda;
    if (info.balancin) {
      const b = info.balancin;
      r.bal = kit.grupo(new THREE.Matrix4());
      r.balInfo = b;
      pz(r.bal, L.met, 0, -0.007, 0, 0.26 * b.esc, 0.014, 0.018, '#e0b100');          // viga: el pivote es el origen
      pz(r.bal, L.met, -0.128 * b.esc, -0.05, 0, 0.026, 0.05, 0.022, '#e0b100');        // cabeza del caballo
      pz(r.bal, L.met, 0.1 * b.esc, -0.03, 0, 0.032, 0.03, 0.022, '#2f3336');           // contrapeso
      registrar(R, r.bal, r.idx);
    }
    registrar(R, r.ed, r.idx); if (r.lote) registrar(R, r.lote, r.idx); if (r.techo) registrar(R, r.techo, r.idx);
    poner(r, p);
    // El relleno del lote se crea en tandas (cola de ciudad(ctx)): el sync con reset no se alarga.
    if (r.lote && !sobreTierra) encolar(R, r, () => {
      if (!r.lote) return;
      r.deco = kit.grupo(r.lote.base);
      decorar(r, R, dens);
      registrar(R, r.deco, r.idx);
    });
    return r;
  }
  function moverRueda(r, t) {
    const w = r.rueda;
    _a.compose(_v.set(w.x, w.y, w.z), _q.setFromEuler(_e.set(0, 0, -t * w.vel)), _s.set(w.esc, w.esc, w.esc));
    w.p.lote.mover(w.p.id, _b.multiplyMatrices(r.ed.base, _a));
  }
  function moverBalancin(r, t) {
    const b = r.balInfo, ang = Math.sin(t * (1.2 + 0.8 * Math.min(1.5, r.size)) + r.tile.i) * 0.24;
    _a.compose(_v.set(b.x, b.y, b.z), _q.setFromEuler(_e.set(0, 0, ang)), _s.set(1, 1, 1));
    r.bal.ponerBase(_b.multiplyMatrices(r.ed.base, _a));
  }

  function soltarGrupos(r) {
    r.gen = (r.gen ?? 0) + 1;                          // invalida el relleno que siga en la cola
    for (const g of [r.ed, r.techo, r.lote, r.bal, r.deco]) if (g) { olvidar(R, g); g.quitar(); }
    r.ed = r.techo = r.lote = r.bal = r.deco = null; r.rueda = null;
    quitarBandera(r); quitarHumo(r);
  }
  function quitarReg(r) {
    soltarGrupos(r);
    regs.delete(r.key);
    if (esCampo(r)) campos.quitar(r.key);
  }
  function quitarDeco(r) { r.gen = (r.gen ?? 0) + 1; if (r.deco) { olvidar(R, r.deco); r.deco.quitar(); r.deco = null; } }
  function quitarBandera(r) { if (r.flag) { olvidar(R, r.flag.g); r.flag.g.quitar(); r.flag = null; } }
  function quitarHumo(r) { if (r.hh != null) { humoSvc()?.quitar?.(r.hh); r.hh = null; } }

  // Ola de «revelado» desde la capital de la región (1,8 s) en partidas nuevas fuera de pruebas.
  const retrasoReveal = (tile, region) => {
    const cap = ctx.map.capitals?.[region] ?? ctx.map.capitals?.andina;
    if (!cap) return 0;
    return clamp(Math.hypot(tile.i - cap.i, tile.j - cap.j) / 12) * 1000;
  };

  function agregar(slot, vecino, c, reveal) {
    const id = slot.firm?.id;
    if (id == null) return;
    const key = vecino ? 'v' + id : id;
    const viejo = regs.get(key);
    if (viejo) quitarReg(viejo);
    const t = slot.tile;
    for (const o of [...regs.values()]) if (o.tile.idx === t.idx && o.estado === 'ruina') quitarReg(o);
    const r = {
      id, key, slot, tile: t, idx: t.idx, x: t.i - MEDIO, z: t.j - MEDIO, sector: slot.sector, informal: !!slot.informal, size: slot.size ?? 1,
      region: slot.region, vecino, estado: 'naciendo', nace: reveal ? c.now + retrasoReveal(t, slot.region) : slot.born,
    };
    if (c.now - r.nace >= 1100) r.estado = 'estable';
    regs.set(key, r);
    levantar(r, c.now);
    if (esCampo(r)) campos.poner(r);
    return r;
  }

  // ---- reacciones a los cambios del modelo
  function variante(r, s, now) {
    r.estado = 'varBaja'; r.t1 = now; r.nuevo = s;
  }
  function crecer(r, s, c) {
    const alto0 = r.alto, ancho0 = r.ancho, estado = r.estado, nace = r.nace, t1 = r.t1;
    soltarGrupos(r);
    if (esCampo(r)) campos.quitar(r.key);
    r.size = s.size; r.estado = estado === 'naciendo' ? 'naciendo' : 'estable'; r.nace = nace; r.t1 = t1;
    levantar(r, c.now);
    if (esCampo(r)) campos.poner(r);
    if (r.estado === 'estable') r.crece = { t0: c.now, ky0: clamp(alto0 / r.alto, 0.3, 3), kxz0: clamp(ancho0 / r.ancho, 0.5, 2) };
    poner(r, pose(r, c.now));
  }
  function aRuina(r, tipo, c) {
    // Deja el lote y un montón de escombros (quiebra); el incendio conserva el edificio carbonizado sin techo.
    // Otro negocio ya abrió en esta baldosa: los escombros quedarían encima del suyo hasta el trimestre siguiente.
    for (const o of regs.values()) if (o !== r && o.idx === r.idx && o.estado !== 'ruina') { quitarReg(r); return; }
    r.tipoRuina = tipo; r.tRuina = c.w?.t ?? 0;
    if (tipo === 'quiebra') {
      r.gen = (r.gen ?? 0) + 1;                        // cancela el relleno que siga en la cola
      for (const g of [r.ed, r.techo, r.bal, r.deco]) if (g) { olvidar(R, g); g.quitar(); }
      r.techo = null; r.bal = null; r.rueda = null; r.deco = null;
      quitarBandera(r); quitarHumo(r);
      r.ed = kit.grupo(baseDe(r.x, r.y0, r.z, 1, 1));
      escombros({ L, f: (lote, ...a) => pz(r.ed, lote, ...a) }, r.id);
      registrar(R, r.ed, r.idx);
      r.lote?.colorTodo(FRIO);
    } else if (r.techo) { olvidar(R, r.techo); r.techo.quitar(); r.techo = null; }
    r.estado = 'ruina';
    if (esCampo(r)) campos.quitar(r.key);
    poner(r, pose(r, c.now));
  }

  // Partida nueva: levantar() de ~100 complejos en un solo sync costaba 6-9 ms; se reparten en la cola de materiales (3 ms por cuadro).
  // INV: solo se difiere el complejo que ningún otro cambio del mismo sync toca (mueren, borrados, arden, mudanzas); lo pendiente se vacía al empezar el siguiente aplicar().
  const pend = new Set(), dueno = { gen: 0 };
  function diferir(fn) { const t = () => { if (pend.delete(t)) fn(); }; pend.add(t); encolar(R, dueno, t); }

  const api = {
    aplicar(c) {
      const nacen = c.nacen ?? [], vNacen = c.vecinoNacen ?? [];
      if (c.reset) { pend.clear(); for (const r of [...regs.values()]) quitarReg(r); campos.limpiar(); }
      else for (const t of [...pend]) t();
      const reveal = !!c.reset && !prueba;
      const tocados = new Set();
      if (c.reset) {
        for (const s of c.mueren ?? []) tocados.add(s.firm?.id);
        for (const id of c.borrados ?? []) tocados.add(id);
        for (const a of c.arden ?? []) tocados.add(a.id);
        for (const m of c.mudanzas ?? []) tocados.add(m.id);
      }
      for (const s of nacen) { if (c.reset && !tocados.has(s.firm?.id)) diferir(() => agregar(s, false, c, reveal)); else agregar(s, false, c, reveal); }
      for (const s of vNacen) agregar(s, true, c, false);
      for (const s of c.mueren ?? []) {
        const r = regs.get(s.firm?.id);
        if (r && r.estado !== 'muriendo') {
          r.estado = 'muriendo'; r.t1 = s.dying ?? c.now; r.ed.colorTodo(GRIS); r.crece = null; quitarBandera(r); quitarHumo(r);
          if (esCampo(r)) campos.quitar(r.key);
          // Quiebra legible en la vista general: lote frío y sin parqueo ni árboles (el relleno verde la disimulaba).
          r.lote?.colorTodo(FRIO); quitarDeco(r);
        }
      }
      for (const id of c.borrados ?? []) {
        const r = regs.get(id);
        if (!r) continue;
        if (esCampo(r)) quitarReg(r); else aRuina(r, 'quiebra', c);
      }
      for (const a of c.arden ?? []) {
        const r = regs.get(a.id);
        if (!r) continue;
        r.evT = a.ev?.t ?? c.w?.t ?? 0; r.estado = 'ardiendo'; r.t1 = c.now; r.crece = null;
        r.ed.colorTodo(CARBON); quitarBandera(r); quitarHumo(r);
        if (esCampo(r)) campos.quitar(r.key);
      }
      for (const m of c.mudanzas ?? []) {
        const r = regs.get(m.id);
        if (!r) continue;
        r.estado = 'mudando'; r.t1 = c.now; r.crece = null;
        const col = new THREE.Color(SECTORS[r.sector].color);
        r.ed.colorTodo(col); r.techo?.colorTodo(col); quitarBandera(r); quitarHumo(r);
        if (esCampo(r)) campos.quitar(r.key);
      }
      for (const v of c.vecinoSeVan ?? []) {
        const r = regs.get('v' + v.id);
        if (r) { r.estado = 'hundiendose'; r.t1 = c.now; quitarBandera(r); quitarHumo(r); }
      }
      // Ruinas: se van cuando la baldosa se reusa o pasan los trimestres del diseño (quiebra 1, incendio 2).
      const tAhora = c.w?.t ?? 0;
      for (const r of [...regs.values()]) {
        if (r.estado !== 'ruina') continue;
        const pasa = r.tipoRuina === 'incendio' ? tAhora - r.evT >= 2 : tAhora - r.tRuina >= 1;
        if (pasa || c.ocupadas?.has(r.idx)) quitarReg(r);
      }
      // Tamaño y variante cambian sin evento: > 5 % de tamaño o cambio de f.e.
      if (c.oc?.slots) {
        for (const [id, s] of c.oc.slots) {
          const r = regs.get(id);
          if (!r || s.dying || (r.estado !== 'estable' && r.estado !== 'naciendo')) continue;
          if (s.informal !== r.informal) variante(r, s, c.now);
          else if (Math.abs(s.size / r.size - 1) > 0.05) crecer(r, s, c);
        }
      }
      campos.reconstruir();
    },

    actualizar(cuadro) {
      const now = lastNow = cuadro.now;
      lastT = cuadro.t;
      animarCiudad(ctx, cuadro);
      const strike = (cuadro.w?.macro?.strike ?? 0) > 0;
      for (const [id, r] of regs) {
        // 1) máquina de estados con animación
        switch (r.estado) {
          case 'naciendo': {
            poner(r, pose(r, now));
            if (now - r.nace >= 1100) { r.estado = 'estable'; poner(r, pose(r, now)); }
            break;
          }
          case 'muriendo': case 'ardiendo': {
            poner(r, pose(r, now));
            if (r.estado === 'ardiendo' && now - r.t1 >= 1500) aRuina(r, 'incendio', { w: cuadro.w, now });
            break;
          }
          case 'mudando': {
            poner(r, pose(r, now));
            if (now - r.t1 >= 850) quitarReg(r);
            break;
          }
          case 'hundiendose': {
            poner(r, pose(r, now));
            if (now - r.t1 >= 1400) quitarReg(r);
            break;
          }
          case 'varBaja': {
            poner(r, pose(r, now));
            if (now - r.t1 >= 300) {
              const s = r.nuevo; r.nuevo = null; soltarGrupos(r);
              r.informal = !!s.informal; r.size = s.size; r.estado = 'varSube'; r.t1 = now;
              levantar(r, now);
              if (esCampo(r)) campos.poner(r);
            }
            break;
          }
          case 'varSube': {
            poner(r, pose(r, now));
            if (now - r.t1 >= 500) { r.estado = 'estable'; poner(r, pose(r, now)); }
            break;
          }
          case 'estable': {
            if (r.crece) {
              poner(r, pose(r, now));
              if (now - r.crece.t0 >= 800) { r.crece = null; poner(r, pose(r, now)); }
            } else {
              if (r.rueda) moverRueda(r, cuadro.t);
              if (r.bal) moverBalancin(r, cuadro.t);
            }
            break;
          }
          default: break;
        }
        // 2) humo de las chimeneas: ∝ s, apagado en huelga y mientras la empresa no esté estable
        if (r.chim && r.estado === 'estable' && !tapado(r)) {
          const tasa = strike ? 0 : 0.6 + 0.5 * Math.min(r.size, 1.8);
          const sv = humoSvc();
          if (sv) {
            if (r.hh == null) { const c0 = r.chim[0]; r.hh = sv.emisor(new THREE.Vector3(r.x + c0.x, r.y0 + c0.y, r.z + c0.z), { tasa, color: PALETA.efectos.humoChimenea, escala: 0.6 + 0.25 * Math.min(r.size, 1.8), vida: 4 }); r.hTasa = tasa; }
            else if (r.hTasa !== tasa) { sv.ajustar(r.hh, { tasa }); r.hTasa = tasa; }
          }
        } else if (r.hh != null) quitarHumo(r);
        // 3) banderas de huelga sobre los techos (naves y 1/4 del comercio, como iso.js); escala 2: con 1 casi no se veían en la vista general
        if (r.bandera && r.estado === 'estable' && !tapado(r) && (r.sector === 'manufactura' || (r.sector === 'servicios' && hash(r.tile.i, r.tile.j, 40) < 0.25))) {
          if (strike && !r.flag) {
            const g = kit.grupo(baseDe(r.x + r.bandera.x, r.y0 + r.bandera.y, r.z + r.bandera.z, 2, 0.002));
            pz(g, L.met, 0, 0, 0, 0.006, 0.075, 0.006, '#4a4f53');
            pz(g, L.ban, 0.003, 0.04, 0, 0.055, 0.034, 0.055, PALETA.frontera.roja);
            r.flag = { g, k: 0 };
          }
          if (r.flag) {
            const meta = strike ? 1 : 0, k0 = r.flag.k;
            r.flag.k = clamp(k0 + (meta ? 1 : -1) * (cuadro.dt > 0 ? cuadro.dt / 0.4 : 1));
            if (r.flag.k !== k0 || cuadro.dt === 0) r.flag.g.ponerBase(baseDe(r.x + r.bandera.x, r.y0 + r.bandera.y, r.z + r.bandera.z, 2, 2 * Math.max(0.001, r.flag.k), _m));
            if (r.flag.k <= 0 && !strike) quitarBandera(r);
          }
        } else if (r.flag) quitarBandera(r);
      }
      campos.reconstruir();
    },

    // idx de la baldosa que se mira por dentro, o null.
    ocultar(idx) {
      if (idx === oculta) return;
      const antes = oculta; oculta = idx; campos.ocultar(idx);
      for (const r of regs.values()) if (r.ed && (r.idx === antes || r.idx === idx)) poner(r, pose(r, lastNow));
    },
    anclaDe(firmId) {
      const r = regs.get(firmId);
      if (!r || !r.ed) return null;
      return { x: r.x, y: r.y0 + (r.sector === 'agro' ? 0 : TOP), z: r.z, alto: r.alto };
    },
    get pickables() { return Object.values(L).map((l) => l.malla); },
    baldosaDeInstancia(malla, instanceId) {
      const l = malla.userData.lote;
      if (!l) return null;
      return R.meta.get(l)?.get(l.idDe(instanceId)) ?? null;
    },
    // Solo pruebas y catálogo: cuántos complejos hay por estado.
    estados() { const o = {}; for (const r of regs.values()) o[r.estado] = (o[r.estado] ?? 0) + 1; return o; },
    // Solo pruebas: baldosas de los complejos en un estado dado (p. ej. 'ruina', 'muriendo').
    porEstado(estado) { return [...regs.values()].filter((r) => r.estado === estado).map((r) => [r.tile.i, r.tile.j, r.sector]); },
    // Solo pruebas: complejos del vecino con su estado.
    vecinos() { return [...regs.values()].filter((r) => r.vecino).map((r) => ({ id: r.id, sector: r.sector, estado: r.estado, tile: [r.tile.i, r.tile.j] })); },
    dispose() {
      pend.clear();
      for (const r of [...regs.values()]) soltarGrupos(r);
      regs.clear();
      campos.dispose();
    },
  };
  ctx.servicios.edificios = api;
  return api;
}

// ---------------------------------------------------------------- campos de cultivo (parcelas que siguen el terreno)
// Una sola malla fusionada con todas las parcelas de agro: se rehace cuando cambia el conjunto (poco frecuente).
function crearCampos(ctx) {
  const { relieve, mats } = ctx;
  const filas = new Map();       // firm id → [{cx, cz, w, dir, tipo, color}]
  let mesh = null, sucio = false, oculta = null;
  const N = 6;
  return {
    poner(r) {
      const t = r.tile, inf = r.informal, region = r.region;
      const cols = CULTIVO[region] || CULTIVO.andina;
      const cx = r.x, cz = r.z;
      const cuad = [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]];
      const granero = (r.gx > 0 ? 1 : 0) + (r.gz > 0 ? 2 : 0);   // cuadrante del granero (ver agro()): 0 -x-z, 1 +x-z, 2 -x+z, 3 +x+z
      const n = inf ? 2 : (r.size < 0.7 ? 2 : 3);
      const lista = [];
      let puestos = 0;
      cuad.forEach(([dx, dz], q) => {
        if (q === granero || puestos >= n) return;
        puestos++;
        const w = inf ? 0.3 : 0.38;
        const inv = region === 'andina' && hash(t.i, t.j, 12 + q) < 0.45;
        lista.push({ cx: cx + dx, cz: cz + dz, w, dir: hash(t.i, t.j, 20 + q) < 0.5 ? 0 : 1, inv, color: new THREE.Color(cols[Math.floor(hash(t.i, t.j, 30 + q) * cols.length)]) });
      });
      filas.set(r.key, Object.assign(lista, { idx: r.idx }));
      sucio = true;
    },
    quitar(id) { if (filas.delete(id)) sucio = true; },
    limpiar() { filas.clear(); sucio = true; },
    ocultar(idx) { for (const l of filas.values()) if (l.idx === oculta || l.idx === idx) sucio = true; oculta = idx; },
    reconstruir() {
      if (!sucio) return;
      sucio = false;
      if (mesh) { ctx.grupos.ciudad.remove(mesh); mesh.geometry.dispose(); mesh = null; }
      const parcelas = [...filas.values()].filter((l) => l.idx !== oculta).flat();
      if (!parcelas.length) return;
      const V = (N + 1) * (N + 1), pos = new Float32Array(parcelas.length * V * 3), col = new Float32Array(parcelas.length * V * 3), sur = new Float32Array(parcelas.length * V);
      const idx = new Uint32Array(parcelas.length * N * N * 6);
      parcelas.forEach((p, k) => {
        for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
          const o = k * V + j * (N + 1) + i, x = p.cx + (i / N - 0.5) * p.w, z = p.cz + (j / N - 0.5) * p.w;
          pos.set([x, relieve.alturaEn(x, z) + 0.008, z], o * 3);
          col.set([p.color.r, p.color.g, p.color.b], o * 3);
          sur[o] = p.dir + (p.inv ? 2 : 0);
        }
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
          const a = k * V + j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1, o = (k * N * N + j * N + i) * 6;
          idx.set([a, c, b, b, c, d], o);
        }
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.setAttribute('aSurco', new THREE.BufferAttribute(sur, 1));
      g.setIndex(new THREE.BufferAttribute(idx, 1));
      g.computeVertexNormals();
      mesh = new THREE.Mesh(g, mats.campo);
      mesh.name = 'c-campos'; mesh.receiveShadow = true; mesh.castShadow = false; mesh.frustumCulled = false;
      ctx.grupos.ciudad.add(mesh);
    },
    dispose() { if (mesh) { ctx.grupos.ciudad.remove(mesh); mesh.geometry.dispose(); mesh = null; } filas.clear(); },
  };
}
