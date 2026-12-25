// La forma por fuera de cada tipo de negocio (game/tipos.js) con los muros y el techo del clima de su región. La usa edificios.js.
// INV: cada función recibe el `k` de edificios.js (k.f = pieza del edificio, k.r = pieza del techo, que cae en la quiebra; k.casa = una casa de casas.js; k.zona)
//      y devuelve { alto, ancho, bandera }. Origen en el centro del lote; nada pasa de |x|, |z| = 0,41.
// INV: el comercio se reconoce de lejos por el borde ámbar del techo (k.tono) y los toldos: todo techo de aquí lleva ese borde, sea plano, de teja, de palma o de zinc.
import * as THREE from 'three';
import { PISO, clamp, hash } from './comun.js';
import { TANQUE, TAPA, colorConBanderas } from './materiales.js';
import { arbolDe } from './casas.js';

export const TOP = 0.012;                       // grosor del lote: los edificios se apoyan en y = TOP
export const BAHIA = 0.06;
const B = BAHIA, Q = Math.PI / 2;
const BLANCO = '#f7f4ea', TEJA = '#b5523b', PALMA = '#b2934f', OSCURO = '#2b3036', MADERA = '#7a5236', CONCRETO = '#c9c4b8';
const de = (l, h) => l[Math.floor(h * l.length)];

// Muros, techo de los edificios bajos, techo de lo que va abierto (pabellón), alto de los pilotes, casa de finca, cubierta de las fábricas y tierra de las canteras.
export const ACABADO = {
  caribe: { muros: ['#ffffff', '#f8dc9c', '#a9dde4', '#f5bfa6'], techo: 'plano', pabellon: 'palma', alza: 0, finca: 'corredor', nave: '#e6e2d6', tierra: '#d8c08c', piscina: true },
  antioquia: { muros: ['#ffffff', '#f6efe0', '#c9754f'], techo: 'teja', pabellon: 'teja', alza: 0, finca: 'cafetera', nave: null, tierra: '#a5764a', piscina: true },
  andina: { muros: ['#b5603f', '#a9533a', '#c67a55', '#d9cfc0'], techo: 'plano', pabellon: 'empinado', alza: 0, finca: 'chimenea', nave: null, tierra: '#b09a78', piscina: false },
  santanderes: { muros: ['#f6e2bd', '#e6bd84', '#fbf7ee', '#dba87a'], techo: 'teja', pabellon: 'teja', alza: 0, finca: 'tapia', nave: '#a5634a', tierra: '#c0805a', piscina: true },
  pacifico: { muros: ['#6fbab2', '#f0a070', '#86aeda', '#f0d680'], techo: 'zinc', pabellon: 'zinc', alza: 0.03, finca: 'pilotes', nave: '#3f7f74', tierra: '#8c8262', piscina: false, zinc: ['#c23b32', '#2f7a5a', '#3d6fa8'] },
  llanos: { muros: ['#f4e3b8', '#f0cfae', '#d8e6c4'], techo: 'zinc', pabellon: 'palma', alza: 0, finca: 'hato', nave: '#dcd8c8', tierra: '#cfa766', piscina: true, zinc: ['#3d7f5c', '#b23a2e', '#8f9aa1'] },
  amazonia: { muros: ['#c9975a', '#d6ab6c', '#b98a52'], techo: 'palma', pabellon: 'palma', alza: 0.028, finca: 'tambo', nave: '#3f7f5a', tierra: '#96794a', piscina: false },
};

// Marco de 4 cajas finas (pretil, cornisa, banda): `add` es k.f o k.r. Deja el centro libre: la azotea se ve.
export function marco4(add, lote, x, y, z, w, d, t, h, color) {
  add(lote, x, y, z + d / 2 - t / 2, w, h, t, color); add(lote, x, y, z - d / 2 + t / 2, w, h, t, color);
  add(lote, x + w / 2 - t / 2, y, z, t, h, d - 2 * t, color); add(lote, x - w / 2 + t / 2, y, z, t, h, d - 2 * t, color);
}

// Tanque de azotea: gris acero con tapa clara (el negro puro se leía como un hueco o un ojo sobre el techo).
export function tanque(k, x, y, z, a = 0.034, h = 0.044) {
  k.r(k.L.cilL, x, y, z, a, h, a, TANQUE);
  k.r(k.L.cilL, x, y + h, z, a * 1.06, 0.005, a * 1.06, TAPA);
}

// Equipo de azotea: 0 equipos y tanques, 1 antena y aires, 2 paneles solares, 3 tanque elevado. `y` = cota del techo.
export function azotea(k, x, y, z, w, d, sel) {
  const { L } = k;
  if (sel === 0) {
    k.r(L.met, x - w * 0.2, y + 0.008, z - d * 0.15, 0.06, 0.034, 0.045, '#bdb7ad');
    k.r(L.met, x + w * 0.25, y + 0.008, z - d * 0.28, 0.035, 0.02, 0.03, '#d5d8dc');
    for (let i = 0; i < 2; i++) tanque(k, x + w * 0.18 + i * 0.045, y + 0.008, z + d * 0.2);
  } else if (sel === 1) {
    k.r(L.cilM, x + w * 0.25, y + 0.008, z - d * 0.2, 0.008, 0.11, 0.008, '#c9ced2');
    k.r(L.met, x + w * 0.25, y + 0.07, z - d * 0.2, 0.05, 0.006, 0.006, '#c9ced2');
    for (let i = 0; i < 2; i++) k.r(L.met, x - w * 0.2 + i * 0.06, y + 0.008, z + d * 0.1, 0.05, 0.026, 0.04, '#cfd3d6');
  } else if (sel === 2) {
    for (let i = 0; i < 3; i++) k.r(L.liso, x - w * 0.22 + i * 0.05, y + 0.012, z, 0.042, 0.005, 0.07, '#27496b', 0, -0.45);
  } else {
    for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.r(L.met, x + ox * 0.016, y + 0.008, z + oz * 0.016, 0.005, 0.034, 0.005, '#6b7177');
    k.r(L.cilL, x, y + 0.042, z, 0.05, 0.04, 0.05, '#9fb0bd');
    k.r(L.cilL, x, y + 0.082, z, 0.054, 0.006, 0.054, TAPA);
  }
}

// ---------------------------------------------------------------- piezas que comparten los negocios
function obra(k) {
  const { t, L } = k, Z = ACABADO[k.zona], ac = k.tono, h = (n) => hash(t.i, t.j, 3000 + n), y0 = TOP + Z.alza, muro = de(Z.muros, h(1));
  const e = Math.min(k.s, 1.6), pisos = clamp(Math.round((0.10 + 0.10 * e) / PISO), 2, 6);
  // Bloque con vitrinas abajo; donde llueve casi todos los días va en alto sobre pilotes. Devuelve la cota de su techo.
  const bloque = (x, z, w, d, n, c = muro) => {
    if (Z.alza) { k.f(L.liso, x, TOP, z, w * 0.86, Z.alza, d * 0.86, '#4a4038'); k.f(L.liso, x, y0 - 0.006, z, w + 0.05, 0.007, d + 0.05, '#b08a56'); }
    k.f(L.fach, x, y0, z, w, PISO, d, colorConBanderas(c, { vitrina: true }));
    if (n > 1) k.f(L.fach, x, y0 + PISO, z, w, (n - 1) * PISO, d, c);
    return y0 + n * PISO;
  };
  const techo = (x, y, z, w, d, estilo = Z.techo, sel = k.techo) => {
    if (estilo === 'plano') { marco4(k.r, L.liso, x, y - 0.004, z, w + 0.014, d + 0.014, 0.014, 0.026, ac); if (sel != null) azotea(k, x, y, z, w, d, sel); return; }
    const m = Math.min(w, d), alto = m * (estilo === 'teja' ? 0.26 : estilo === 'empinado' ? 0.6 : estilo === 'palma' ? 0.46 : 0.34);
    marco4(k.r, L.liso, x, y - 0.008, z, w + 0.056, d + 0.056, 0.016, 0.011, ac);
    if (estilo === 'palma' || estilo === 'teja') { const g = w < d; k.r(L.cuatro, x, y + 0.002, z, (g ? d : w) + 0.05, alto, (g ? w : d) + 0.05, estilo === 'palma' ? PALMA : TEJA, g ? Q : 0); }
    else { const g = w > d; k.r(estilo === 'zinc' ? L.zincA : L.teja, x, y + 0.002, z, (g ? d : w) + 0.05, alto, (g ? w : d) + 0.05, estilo === 'zinc' ? de(Z.zinc ?? ['#8f9aa1'], h(2)) : '#6f3a30', g ? Q : 0); }
  };
  // Toldos sobre la planta baja, en la cara +z y en la +x de un bloque. Con `rayas`, a franjas blancas.
  const toldoZ = (x, z, w, d, rayas) => { const n = rayas ? Math.round(w / 0.04) : 1, a = (w * 0.94) / n; for (let i = 0; i < n; i++) k.f(L.liso, x + (i - (n - 1) / 2) * a, y0 + 0.031, z + d / 2 + 0.017, a, 0.007, 0.042, i % 2 ? BLANCO : ac, 0, 0.5); };
  const toldoX = (x, z, w, d, rayas) => { const n = rayas ? Math.round(d / 0.04) : 1, a = (d * 0.94) / n; for (let i = 0; i < n; i++) k.f(L.liso, x + w / 2 + 0.017, y0 + 0.031, z + (i - (n - 1) / 2) * a, 0.042, 0.007, a, i % 2 ? BLANCO : ac, 0, 0, -0.5); };
  const parasol = (x, z, color) => { k.f(L.cilL, x, TOP, z, 0.034, 0.018, 0.034, '#d9c7a6'); k.f(L.met, x, TOP, z, 0.005, 0.05, 0.005, '#cfd3d6'); k.f(L.conoM, x, TOP + 0.042, z, 0.084, 0.024, 0.084, color); };
  const carro = (x, z, color, y = TOP) => { k.f(L.liso, x, y + 0.004, z, 0.034, 0.013, 0.066, color); k.f(L.liso, x, y + 0.017, z - 0.004, 0.029, 0.01, 0.034, '#2b3440'); };
  const arbol = (x, z, a, n) => arbolDe(k.zona, k.f, L, x, TOP, z, a, h(n));
  const fin = (y, w, x, z) => ({ alto: y + 0.02, ancho: w, bandera: { x, y: y + 0.01, z } });
  return { L, Z, ac, h, y0, muro, e, pisos, bloque, techo, toldoZ, toldoX, parasol, carro, arbol, fin, otro: (n) => de(Z.muros, h(n)) };
}

export const COMERCIO = {
  // Dos casas de esquina pegadas, toldo a rayas y cajones de fruta afuera.
  Tienda(k) {
    const O = obra(k), { L, bloque, techo } = O, n = Math.min(O.pisos, 3), w = 4 * B, d = 3 * B, x = -0.09, z = -0.12;
    const y = bloque(x, z, w, d, n), x2 = x + w / 2 + 1.5 * B + 0.004, y2 = bloque(x2, z, 3 * B, d, n - 1, O.otro(5));
    techo(x, y, z, w, d); techo(x2, y2, z, 3 * B, d, O.Z.techo, null);
    O.toldoZ(x, z, w, d, true); O.toldoZ(x2, z, 3 * B, d, true); O.toldoX(x2, z, 3 * B, d, true);
    for (let i = 0; i < 6; i++) { k.f(L.liso, x - 0.09 + i * 0.066, TOP, 0.05, 0.05, 0.024, 0.038, '#9a7450'); k.f(L.copa, x - 0.09 + i * 0.066, TOP + 0.016, 0.05, 0.044, 0.02, 0.034, ['#e8743a', '#7cb342', '#d8323f', '#ffc23d'][i % 4]); }
    if (O.e > 1.1) { const y3 = bloque(-0.2, 0.24, 3 * B, 3 * B, 2, O.otro(6)); techo(-0.2, y3, 0.24, 3 * B, 3 * B, O.Z.techo, null); O.toldoX(-0.2, 0.24, 3 * B, 3 * B, true); }
    return O.fin(y, w, x + w / 2 - 0.03, z + d / 2 - 0.03);
  },
  // Pabellón bajo con el techo grande de la región y mesas con sombrilla; donde hace frío, chimenea.
  Restaurante(k) {
    const O = obra(k), { L } = O, w = (O.e > 0.9 ? 6 : 5) * B, d = 4 * B, x = -0.04, z = -0.17, n = O.e > 1.25 ? 2 : 1, y = O.bloque(x, z, w, d, n);
    O.techo(x, y, z, w, d, O.Z.pabellon, null); O.toldoZ(x, z, w, d);
    if (k.zona === 'andina') { k.r(L.lad, x + w * 0.3, y, z - 0.04, 0.04, 0.17, 0.034, '#8a4531'); k.r(L.liso, x + w * 0.3, y + 0.17, z - 0.04, 0.05, 0.008, 0.044, '#5a4640'); }
    k.f(L.liso, x, TOP, 0.16, 0.5, 0.006, 0.3, '#dcc49c');
    const C = ['#e8743a', BLANCO, '#d8323f', O.ac, '#2f9c95', '#ffc23d'];
    for (let i = 0; i < 6; i++) O.parasol(x - 0.16 + (i % 3) * 0.16, 0.09 + (i > 2 ? 0.14 : 0), C[(i + Math.floor(O.h(4) * 6)) % 6]);
    O.arbol(0.3, 0.05, 0.13, 8);
    return O.fin(y + 0.06, w, x + w / 2 - 0.03, z + d / 2 - 0.02);
  },
  // Bloque de dos pisos y patio cubierto con madera, tubos y bultos de cemento.
  Ferretería(k) {
    const O = obra(k), { L } = O, w = 5 * B, d = 3 * B, x = -0.12, z = -0.2, y = O.bloque(x, z, w, d, Math.min(O.pisos, 3));
    O.techo(x, y, z, w, d); O.toldoZ(x, z, w, d);
    k.f(L.liso, 0.06, TOP, 0.16, 0.56, 0.004, 0.36, '#a9a59b');
    for (const px of [0.08, 0.32]) for (const pz of [0.02, 0.3]) k.f(L.met, px, TOP, pz, 0.01, 0.1, 0.01, '#6b7177');
    k.r(L.zincA, 0.2, TOP + 0.1, 0.16, 0.3, 0.05, 0.34, '#8f9aa1'); marco4(k.r, L.liso, 0.2, TOP + 0.092, 0.16, 0.31, 0.35, 0.014, 0.012, O.ac);
    for (let i = 0; i < 5; i++) k.f(L.lad, -0.12, TOP + 0.004 + i * 0.014, 0.08, 0.2, 0.012, 0.06 - i * 0.006, i % 2 ? '#c79a5b' : '#b0834a');
    for (let i = 0; i < 6; i++) k.f(L.cilM, -0.02, TOP + 0.016 + (i > 2 ? 0.022 : 0), 0.19 + (i % 3) * 0.026 + (i > 2 ? 0.012 : 0), 0.024, 0.2, 0.024, i % 2 ? '#d9dde0' : '#2f6fa3', 0, 0, Q);
    for (let i = 0; i < 6; i++) k.f(L.liso, 0.15 + (i % 3) * 0.05, TOP + (i > 2 ? 0.024 : 0), 0.14, 0.046, 0.022, 0.07, i % 2 ? '#d5cfbf' : '#c5beac');
    return O.fin(y, w, x - w / 2 + 0.04, z + d / 2 - 0.03);
  },
  // Horno de ladrillo con su chimenea a un lado y una rosca de pan en un poste.
  Panadería(k) {
    const O = obra(k), { L } = O, w = 4 * B, d = 4 * B, x = 0, z = -0.12, n = Math.min(O.pisos, 3), y = O.bloque(x, z, w, d, n);
    O.techo(x, y, z, w, d); O.toldoZ(x, z, w, d, true); O.toldoX(x, z, w, d, true);
    k.f(L.lad, x - w / 2 - 0.075, TOP, z, 0.15, 0.09, 0.17, '#a9533a'); k.f(L.lad, x - w / 2 - 0.075, TOP + 0.09, z, 0.11, 0.03, 0.13, '#a9533a'); k.f(L.lad, x - w / 2 - 0.08, TOP + 0.12, z - 0.02, 0.05, y - TOP - 0.02, 0.05, '#94482f'); k.f(L.liso, x - w / 2 - 0.08, y + 0.1, z - 0.02, 0.062, 0.01, 0.062, '#4a4038');
    k.f(L.emi, x - w / 2 - 0.075, TOP + 0.02, z + 0.086, 0.05, 0.034, 0.004, '#ff8a2b');
    k.f(L.met, 0.2, TOP, 0.17, 0.012, 0.15, 0.012, '#6b4a2e'); for (const [a, c] of [[0.13, '#c98238'], [0.112, '#e2a858']]) k.f(L.toro, 0.2, TOP + 0.145 + (0.13 - a) / 2, 0.17 + (0.13 - a) * 0.6, a, a, a, c);
    for (const px of [-0.12, 0.03]) O.parasol(px, 0.2, px < 0 ? O.ac : BLANCO);
    return O.fin(y, w, x + w / 2 - 0.03, z + d / 2 - 0.03);
  },
  // Alto, con balcones y la H encendida arriba. Con calor, piscina; en el frío, jardín; en la selva y el Pacífico, bajo y con cabañas.
  Hotel(k) {
    const O = obra(k), { L, Z } = O, selva = Z.alza > 0, w = (O.e > 0.9 ? 6 : 5) * B, d = 3 * B, x = -0.03, z = -0.22, n = selva ? 3 : clamp(O.pisos + 3, 5, 9), y = O.bloque(x, z, w, d, n);
    O.techo(x, y, z, w, d, Z.techo, null); O.toldoZ(x, z, w, d);
    for (let i = 1; i < n; i++) k.f(L.liso, x, O.y0 + i * PISO, z + d / 2 + 0.013, w * 0.95, 0.012, 0.026, i % 2 ? BLANCO : O.ac);
    const yh = y + (Z.techo === 'plano' ? 0.02 : 0.06); for (const px of [-0.034, 0.034]) k.r(L.emi, x + px, yh, z + 0.05, 0.016, 0.09, 0.014, '#ffd36b'); k.r(L.emi, x, yh + 0.037, z + 0.05, 0.06, 0.016, 0.012, '#ffd36b');
    if (selva) for (const [cx, cz] of [[-0.27, 0.2], [-0.02, 0.26], [0.24, 0.2]]) k.casa(Z.finca, cx, TOP, cz, 1.55);
    else if (Z.piscina) {
      k.f(L.liso, x, TOP, 0.14, 0.44, 0.006, 0.26, '#efe3c8'); k.f(L.liso, x, TOP + 0.004, 0.14, 0.28, 0.008, 0.13, BLANCO); k.f(L.liso, x, TOP + 0.006, 0.14, 0.26, 0.0075, 0.11, '#2fb4d8');
      for (let i = 0; i < 4; i++) k.f(L.liso, x - 0.12 + i * 0.08, TOP + 0.006, 0.235, 0.02, 0.008, 0.044, i % 2 ? BLANCO : O.ac); O.parasol(x - 0.19, 0.2, O.ac); O.parasol(x + 0.19, 0.1, BLANCO);
    } else { k.f(L.liso, x, TOP, 0.15, 0.44, 0.01, 0.26, '#4b7f46'); k.f(L.liso, x, TOP + 0.003, 0.13, 0.06, 0.009, 0.3, '#d5cfc2'); for (const px of [-0.15, 0.13]) O.arbol(x + px, 0.1, 0.12, px < 0 ? 8 : 9); }
    O.arbol(0.31, 0.16, 0.16, 10); O.arbol(-0.33, 0.02, 0.15, 11);
    return O.fin(y, w, x + w / 2 - 0.03, z);
  },
  // Blanca, con la cruz verde encendida sobre el techo y en la fachada.
  Droguería(k) {
    const O = obra(k), { L } = O, V = '#2fbf6b', w = 4 * B, d = 4 * B, x = -0.1, z = -0.1, n = Math.min(O.pisos, 4), y = O.bloque(x, z, w, d, n, '#ffffff');
    O.techo(x, y, z, w, d, 'plano', null); O.toldoZ(x, z, w, d); O.toldoX(x, z, w, d);
    k.r(L.liso, x, y + 0.002, z, w - 0.03, 0.004, d - 0.03, '#eef3f0'); k.r(L.emi, x, y + 0.006, z, 0.16, 0.016, 0.052, V); k.r(L.emi, x, y + 0.006, z, 0.052, 0.017, 0.16, V);
    k.f(L.emi, x, y - PISO * 0.95, z + d / 2 + 0.006, 0.05, 0.016, 0.01, V); k.f(L.emi, x, y - PISO * 0.95 - 0.017, z + d / 2 + 0.006, 0.016, 0.05, 0.011, V);
    const y2 = O.bloque(0.17, -0.13, 3 * B, 3 * B, Math.max(1, n - 2)); O.techo(0.17, y2, -0.13, 3 * B, 3 * B, O.Z.techo, null); O.toldoZ(0.17, -0.13, 3 * B, 3 * B);
    O.carro(-0.16, 0.16, BLANCO); k.f(L.emi, -0.16, TOP + 0.027, 0.156, 0.02, 0.004, 0.008, V);
    return O.fin(y, w, x + w / 2 - 0.03, z + d / 2 - 0.03);
  },
  // Galpón de zinc con tres portones, carros por arreglar y llantas.
  Taller(k) {
    const O = obra(k), { L } = O, w = 6 * B, d = 4 * B, x = -0.03, z = -0.16, y = TOP + 2 * PISO, cinc = de(['#8f9aa1', '#6f8fa8', '#a3a099'], O.h(3));
    k.f(L.zincC, x, TOP, z, w, 2 * PISO, d, cinc); k.r(L.zincA, x, y - 0.001, z, d + 0.04, 0.07, w + 0.04, O.Z.nave ?? '#7d8890', Q); marco4(k.r, L.liso, x, y - 0.008, z, w + 0.046, d + 0.046, 0.016, 0.012, O.ac);
    for (let i = -1; i <= 1; i++) { k.f(L.liso, x + i * 0.115, TOP, z + d / 2 + 0.002, 0.09, 0.066, 0.006, OSCURO); k.f(L.liso, x + i * 0.115, TOP + 0.066, z + d / 2 + 0.004, 0.096, 0.012, 0.01, O.ac); }
    k.f(L.liso, x, TOP, 0.13, 0.5, 0.004, 0.32, '#8f8b84');
    const C = ['#b3412f', '#2f6fa3', '#d9a83a', '#e8e4d9', '#3d6b4f']; for (let i = 0; i < 3; i++) O.carro(x - 0.15 + i * 0.13, 0.08 + (i % 2) * 0.07, C[(i + Math.floor(O.h(4) * 5)) % 5]);
    for (const px of [-0.024, 0.024]) k.f(L.met, x + 0.21 + px, TOP, 0.12, 0.008, 0.07, 0.012, '#d9a22b'); O.carro(x + 0.21, 0.12, C[Math.floor(O.h(5) * 5)], TOP + 0.034);
    for (let i = 0; i < 9; i++) k.f(L.cilL, -0.3 + Math.floor(i / 3) * 0.05, TOP + (i % 3) * 0.014, 0.27, 0.046, 0.013, 0.046, i % 2 ? '#23262a' : '#33373c');
    k.f(L.fach, 0.28, TOP, -0.2, 2 * B, PISO, 2 * B, colorConBanderas(O.muro, { vitrina: true })); k.r(L.liso, 0.28, TOP + PISO, -0.2, 0.134, 0.01, 0.134, O.ac);
    return O.fin(y, w, x + w / 2 - 0.04, z);
  },
  // Cuadra de tres locales angostos y el poste de barbero en la esquina.
  Peluquería(k) {
    const O = obra(k), { L } = O, d = 3 * B, z = -0.13; let alto = 0;
    [-0.19, 0, 0.19].forEach((x, i) => { const n = Math.max(1, Math.min(O.pisos, 4) - (i === 1 ? 0 : 1)), y = O.bloque(x, z, 3 * B, d, n, de(['#f2a7b8', ...O.Z.muros], i === 1 ? 0 : O.h(5 + i))); O.techo(x, y, z, 3 * B, d, O.Z.techo, null); O.toldoZ(x, z, 3 * B, d, i !== 1); alto = Math.max(alto, y); });
    k.f(L.cilL, 0.13, TOP, 0.14, 0.06, 0.016, 0.06, '#8c9096'); k.f(L.cilL, 0.13, TOP + 0.016, 0.14, 0.044, 0.15, 0.044, BLANCO); for (let i = 0; i < 5; i++) k.f(L.cilL, 0.13, TOP + 0.03 + i * 0.027, 0.14, 0.047, 0.012, 0.047, i % 2 ? '#2f66a8' : '#d8323f'); k.f(L.cilL, 0.13, TOP + 0.166, 0.14, 0.06, 0.014, 0.06, '#8c9096');
    for (const px of [-0.16, -0.06]) { k.f(L.liso, px, TOP, 0.1, 0.05, 0.012, 0.018, MADERA); O.arbol(px - 0.05, 0.2, 0.1, px < -0.1 ? 8 : 9); }
    return O.fin(alto, 0.3, 0.05, z + d / 2 - 0.03);
  },
  // Azotea con un lápiz gigante y una pila de libros en la entrada.
  Papelería(k) {
    const O = obra(k), { L } = O, w = 5 * B, d = 3 * B, x = -0.06, z = -0.14, n = Math.min(O.pisos, 4), y = O.bloque(x, z, w, d, n), yl = y + 0.044, a = 0.056;
    O.techo(x, y, z, w, d, 'plano', null); O.toldoZ(x, z, w, d, true); O.toldoX(x, z, w, d, true);
    k.r(L.cilM, x + 0.1, yl, z, a, 0.2, a, '#ffc23d', 0, 0, Q); k.r(L.conoM, x - 0.1, yl, z, a, 0.06, a, '#f3d9ab', 0, 0, Q); k.r(L.conoM, x - 0.135, yl, z, a * 0.42, 0.026, a * 0.42, OSCURO, 0, 0, Q);
    k.r(L.cilM, x + 0.114, yl, z, a * 1.06, 0.014, a * 1.06, '#c9ced2', 0, 0, Q); k.r(L.cilM, x + 0.14, yl, z, a, 0.026, a, '#ef8fa0', 0, 0, Q);
    ['#d8323f', '#2f6fa3', '#3f9e5a', '#ffc23d', '#7a5cc0'].forEach((c, i) => k.f(L.liso, 0.18, TOP + i * 0.021, 0.12, 0.15 - i * 0.012, 0.019, 0.11, c, (O.h(20 + i) - 0.5) * 0.7));
    const y2 = O.bloque(-0.2, 0.15, 3 * B, 3 * B, Math.max(1, n - 2), O.otro(6)); O.techo(-0.2, y2, 0.15, 3 * B, 3 * B, O.Z.techo, null); O.toldoX(-0.2, 0.15, 3 * B, 3 * B);
    return O.fin(y, w, x + w / 2 - 0.03, z + d / 2 - 0.03);
  },
};

// Cuadra de casas de la región con toldo: el otro comercio informal, además del mercado.
export function cuadraInformal(k, casa, toldos) {
  const { t, L } = k;
  [-0.25, 0, 0.25].forEach((x, i) => {
    k.casa(casa(i), x, TOP, -0.2, 1.9);
    k.f(L.liso, x, TOP + 0.066, -0.05, 0.17, 0.006, 0.1, de(toldos, hash(t.i, t.j, 80 + i)), 0, 0.22); for (const px of [-0.07, 0.07]) k.f(L.met, x + px, TOP, -0.006, 0.006, 0.06, 0.006, '#6b4a2e');
    k.f(L.liso, x, TOP, -0.03, 0.12, 0.026, 0.04, '#8f7046'); for (const px of [-0.036, 0, 0.036]) k.f(L.copa, x + px, TOP + 0.018, -0.03, 0.034, 0.022, 0.03, de(['#d8323f', '#7cb342', '#ffc23d', '#e8743a'], hash(t.i, i, Math.round(px * 99) + 85)));
  });
  for (let i = 0; i < 3; i++) { const x = -0.2 + i * 0.2, c = de(toldos, hash(t.i, t.j, 90 + i)); k.f(L.liso, x, TOP, 0.2, 0.1, 0.03, 0.06, '#6d5138'); k.f(L.met, x, TOP, 0.2, 0.006, 0.085, 0.006, '#4a4f53'); k.f(L.conoM, x, TOP + 0.07, 0.2, 0.17, 0.034, 0.17, c); }
  return { alto: 0.13, ancho: 0.7, bandera: { x: 0, y: TOP + 0.13, z: -0.2 } };
}

// Centro de datos: bloque largo casi sin ventanas, franjas de luz y ventiladores en el techo.
export function datos(k) {
  const { L } = k, w = 7 * B, d = 5 * B, x = -0.03, z = -0.07, h = clamp(Math.round(3 + 2 * k.s), 3, 7) * PISO, y = TOP + h;
  k.f(L.liso, x, TOP, z, w, h, d, '#aebbc6'); k.f(L.liso, x, TOP, z, w + 0.014, 0.02, d + 0.014, '#5f6b76');
  for (let i = 0; i < 7; i++) k.f(L.emi, x - w / 2 + 0.03 + i * 0.06, TOP + 0.035, z + d / 2 + 0.002, 0.01, h - 0.055, 0.006, k.tono);
  for (let i = 0; i < 5; i++) k.f(L.emi, x + w / 2 + 0.002, TOP + 0.035, z - d / 2 + 0.03 + i * 0.06, 0.006, h - 0.055, 0.01, k.tono);
  marco4(k.r, L.liso, x, y - 0.004, z, w + 0.014, d + 0.014, 0.014, 0.022, k.tono); k.r(L.liso, x, y - 0.002, z, w - 0.01, 0.005, d - 0.01, '#8996a1');
  for (let i = 0; i < 8; i++) { const px = x - 0.15 + (i % 4) * 0.1, pz = z + (i > 3 ? 0.07 : -0.07); k.r(L.liso, px, y, pz, 0.08, 0.03, 0.1, '#d5dbe0'); k.r(L.cilL, px, y + 0.03, pz, 0.064, 0.006, 0.064, '#3a444d'); }
  k.f(L.fach, x - 0.12, TOP, 0.2, 3 * B, PISO, 2 * B, colorConBanderas('#e4dfd3', { vitrina: true })); k.r(L.liso, x - 0.12, TOP + PISO, 0.2, 0.194, 0.01, 0.134, k.tono);
  for (let i = 0; i < 3; i++) k.f(L.met, 0.1 + i * 0.09, TOP, 0.2, 0.07, 0.05, 0.1, i % 2 ? '#7d8a92' : '#8f9ba3');
  k.f(L.cilM, 0.33, TOP, -0.28, 0.012, 0.2, 0.012, '#c9ced2'); k.f(L.cilM, 0.33, TOP + 0.2, -0.28, 0.1, 0.014, 0.1, '#eef2f4', 0, 0.9);
  return { alto: y + 0.05, ancho: w };
}

// Laboratorio: edificio blanco, torre redonda de vidrio con domo y tanques de acero.
export function laboratorio(k, tint) {
  const { L } = k, w = 7 * B, d = 5 * B, x = -0.02, z = -0.05, n = 2, y = TOP + n * PISO, ht = clamp(Math.round(6 + 6 * k.s), 8, 18) * PISO, tx = -0.07, a = 0.25;
  k.f(L.fach, x, TOP, z, w, PISO, d, colorConBanderas('#f4f6f5', { vitrina: true })); k.f(L.fach, x, TOP + PISO, z, w, PISO, d, '#f4f6f5'); marco4(k.r, L.liso, x, y - 0.004, z, w + 0.014, d + 0.014, 0.014, 0.022, k.tono);
  k.f(L.pri, tx, y, z, a, ht, a, tint); const yt = y + ht;
  [[1.08, 0.016], [0.98, 0.034], [0.8, 0.03], [0.54, 0.022], [0.24, 0.014]].reduce((yy, [r, h], i) => { k.r(L.cilL, tx, yy, z, a * r, h, a * r, i ? '#eef2f4' : k.tono); return yy + h; }, yt);
  k.r(L.met, tx, yt + 0.11, z, 0.006, 0.07, 0.006, '#c9ced2'); k.r(L.emi, tx + a * 0.3, yt + 0.02, z + a * 0.36, 0.03, 0.05, 0.016, '#9fe8ff', 0.7);
  for (let i = 0; i < 3; i++) { k.f(L.cilM, 0.1 + i * 0.1, TOP, 0.2, 0.076, 0.12, 0.076, '#dfe5e8'); k.f(L.conoM, 0.1 + i * 0.1, TOP + 0.12, 0.2, 0.078, 0.026, 0.078, k.tono); }
  k.r(L.vid, 0.12, y, z, 0.11, 0.034, 0.17, '#9fd8c0'); k.r(L.met, 0.07, TOP + 0.13, 0.17, 0.28, 0.008, 0.008, '#8c9096');
  return { alto: yt + 0.12, ancho: a };
}

// Cantera: terrazas en la tierra de la región, banda con su montón de piedra, excavadora y volqueta.
export function cantera(k) {
  const { L } = k, c = new THREE.Color(ACABADO[k.zona]?.tierra ?? '#b09a78'), tono = (u) => c.clone().offsetHSL(0, 0, u), A = '#f2b01e';
  [[-0.1, -0.14, 0.56, 0.46], [-0.16, -0.2, 0.42, 0.32], [-0.21, -0.25, 0.28, 0.2]].forEach(([x, z, w, d], i) => k.f(L.tal, x, TOP + i * 0.055, z, w, 0.062, d, tono(0.05 - i * 0.06)));
  k.f(L.liso, 0.2, TOP, -0.24, 0.12, 0.13, 0.1, '#7d8a92'); k.f(L.met, 0.2, TOP + 0.13, -0.24, 0.13, 0.014, 0.11, A); k.f(L.met, 0.2, TOP + 0.1, -0.2, 0.02, 0.012, 0.3, '#505a60', 0, 0.18);
  for (const [x, z, a, u] of [[0.21, 0.14, 0.2, 0.1], [0.06, 0.25, 0.15, 0.02], [0.32, 0.29, 0.12, -0.05]]) k.f(L.conoM, x, TOP, z, a, a * 0.5, a, tono(u));
  k.f(L.met, -0.14, TOP, 0.17, 0.1, 0.018, 0.07, '#2f3336'); k.f(L.liso, -0.14, TOP + 0.018, 0.17, 0.076, 0.034, 0.062, A); k.f(L.liso, -0.12, TOP + 0.052, 0.18, 0.034, 0.026, 0.034, '#2b3440');
  k.f(L.met, -0.17, TOP + 0.045, 0.15, 0.014, 0.12, 0.014, A, 0, -0.75); k.f(L.met, -0.17, TOP + 0.13, 0.065, 0.012, 0.09, 0.012, A, 0, 3.5); k.f(L.met, -0.17, TOP + 0.034, 0.03, 0.036, 0.03, 0.03, '#3a3f44');
  k.f(L.liso, -0.3, TOP + 0.012, 0.29, 0.1, 0.034, 0.056, A); k.f(L.liso, -0.23, TOP + 0.012, 0.29, 0.032, 0.04, 0.05, '#e8e4d9'); k.f(L.met, -0.28, TOP, 0.29, 0.14, 0.012, 0.05, '#23262a');
  return { alto: TOP + 0.2, ancho: 0.45 };
}

// Lo que va en el cuadrante de la casa de un cultivo formal, sobre su cimiento de 0,26 × 0,2: la casa de la región, y en la hacienda un corral con ganado.
export function casaDeCampo(k, x, y, z, qx) {
  const { L } = k, Z = ACABADO[k.zona];
  if (k.tipo === 'Finca') {
    k.casa(Z.finca, x - 0.03 * qx, y, z, 1.75); k.f(L.cilL, x + 0.1 * qx, y, z - 0.05, 0.04, 0.06, 0.04, TANQUE); k.f(L.cilL, x + 0.1 * qx, y + 0.06, z - 0.05, 0.043, 0.006, 0.043, TAPA);
    arbolDe(k.zona, k.f, L, x + 0.1 * qx, y, z + 0.05, 0.12, k.v);
    return { alto: y + 0.13, ancho: 0.24 };
  }
  k.casa(Z.finca, x - 0.065 * qx, y, z, 1.35);
  const cx = x + 0.075 * qx, w = 0.13, d = 0.19;
  k.f(L.liso, cx, y - 0.03, z, w, 0.033, d, '#9aa84e');
  for (const s of [-1, 1]) { for (const q of [-1, 0, 1]) k.f(L.met, cx + s * w / 2, y, z + q * d / 2, 0.006, 0.026, 0.006, MADERA); k.f(L.met, cx + s * w / 2, y + 0.018, z, 0.004, 0.004, d, MADERA); k.f(L.met, cx, y + 0.018, z + s * d / 2, w, 0.004, 0.004, MADERA); }
  for (let i = 0; i < 5; i++) { const a = cx + ((i % 2) - 0.5) * 0.06, b = z - 0.065 + i * 0.033, c = ['#f1ece0', '#8a5a3c', '#f1ece0', '#3a322b', '#c9a27a'][i], ry = hash(k.t.i, i, 77) * 6; k.f(L.liso, a, y + 0.01, b, 0.03, 0.014, 0.013, c, ry); k.f(L.liso, a + Math.cos(ry) * 0.018, y + 0.016, b - Math.sin(ry) * 0.018, 0.01, 0.01, 0.009, c, ry); }
  return { alto: y + 0.12, ancho: 0.26 };
}
