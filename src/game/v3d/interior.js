// Las baldosas por dentro, en «en el terreno»: 8 × 8 lotes con casas, calles y obras pequeñas (src/toque/interior.js).
// INV: el contenido sale de cambios.oc.fijas.dentro (idx → interior) y viviendas.js deja de dibujar esas baldosas; sin fijas (las demás
//      partidas) no dibuja nada.
// INV: un negocio (src/toque/negocios.js) solo se dibuja por dentro mientras se mira (mirar con su planta); edificios.js esconde su edificio en ese rato.
// INV: la tubería va enterrada: solo se ve en la baldosa que se mira por dentro y con esa herramienta en la mano (mirar), y en gris el tramo que no llega a la entrada.
// INV: una baldosa se rehace entera cuando cambia su firma; comparte lotes y selección con edificios.js a través de ciudad(ctx).
import * as THREE from 'three';
import { LOTE, PALETA, PISO, clamp, facil, hash } from './comun.js';
import { SECTORS } from '../../config.js';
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
Object.assign(DIBUJO, {   // las del patio de un negocio
  comedor(p, L) {
    p(L.liso, 0, T0, 0, 0.1, 0.004, 0.1, '#d9cdb4'); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p(L.met, a * 0.042, T0, b * 0.036, 0.005, 0.05, 0.005, MADERA);
    p(L.zincA, 0, T0 + 0.05, -0.012, 0.102, 0.02, 0.06, ROJO); p(L.liso, 0.012, T0 + 0.016, 0.016, 0.052, 0.004, 0.02, BLANCO); for (const z of [-0.002, 0.034]) p(L.liso, 0.012, T0, z, 0.052, 0.01, 0.008, MADERA);
    p(L.fach, -0.034, T0, -0.028, 0.026, PISO, 0.03, AZUL);
  },
  jardin(p, L) {
    p(L.liso, 0, T0, 0, 0.21, 0.004, 0.21, PASTO); p(L.fach, 0, T0, -0.06, 0.18, 1.2 * PISO, 0.076, '#f7b7c5'); p(L.teja, 0, T0 + 1.2 * PISO, -0.06, 0.086, 0.032, 0.19, '#7a5cc0', Math.PI / 2);
    p(L.liso, -0.05, T0, 0.03, 0.02, 0.036, 0.02, AMARILLO); p(L.liso, -0.05, T0 + 0.006, 0.062, 0.018, 0.004, 0.056, ROJO, 0, 0.6);
    p(L.toro, 0.05, T0 + 0.006, 0.055, 0.07, 0.03, 0.07, AZUL); for (const [x, c] of [[0.075, ROJO], [0.088, AMARILLO]]) p(L.liso, x, T0 + 0.004, 0.012, 0.011, 0.011, 0.011, c);
  },
  paneles(p, L) {
    for (const z of [-0.026, 0.026]) { p(L.liso, 0, T0 + 0.018, z, 0.096, 0.004, 0.046, '#17407c', 0, 0.5); for (const x of [-0.024, 0, 0.024]) p(L.liso, x, T0 + 0.0195, z, 0.002, 0.004, 0.046, '#9fc3ea', 0, 0.5); for (const x of [-0.04, 0.04]) p(L.met, x, T0, z - 0.012, 0.004, 0.026, 0.004, GRIS); }
  },
  bodega(p, L) {
    p(L.lad, 0, T0, -0.015, 0.2, 1.6 * PISO, 0.15, '#c4ccd1'); p(L.zincA, 0, T0 + 1.6 * PISO, -0.015, 0.16, 0.03, 0.21, '#e0803a', Math.PI / 2);
    for (const x of [-0.045, 0.045]) p(L.liso, x, T0, 0.0605, 0.066, 0.05, 0.003, '#5f6b73');
    for (const [x, z, h] of [[-0.075, 0.085, 0.022], [-0.05, 0.088, 0.016], [0.07, 0.086, 0.026]]) p(L.liso, x, T0, z, 0.022, h, 0.022, '#c79a5b');
  },
  refuerzo(p, L) {
    p(L.liso, 0, T0, 0, 0.1, 0.004, 0.1, '#e6d9a8'); p(L.liso, -0.018, T0 + 0.004, -0.02, 0.05, 0.05, 0.024, ROJO); p(L.emi, -0.018, T0 + 0.054, -0.02, 0.014, 0.01, 0.014, AMARILLO); p(L.liso, -0.018, T0 + 0.022, -0.0075, 0.03, 0.008, 0.002, BLANCO); p(L.liso, -0.018, T0 + 0.011, -0.0075, 0.008, 0.03, 0.002, BLANCO);
    for (const x of [0.022, 0.038]) p(L.cilM, x, T0 + 0.004, -0.014, 0.012, 0.032, 0.012, ROJO); for (const [x, z] of [[-0.03, 0.032], [0.002, 0.036], [0.034, 0.03]]) p(L.conoM, x, T0 + 0.004, z, 0.018, 0.026, 0.018, '#ff9a4d');
  },
});
// El equipo de un puesto, detrás de la persona. `b`: bueno o viejo.
const EQUIPO = {
  servicios(p, L, b, acento) {
    p(L.liso, 0, T0, 0.002, 0.078, 0.022, 0.018, b ? BLANCO : MADERA); p(L.liso, 0, T0 + 0.022, 0.002, 0.082, 0.004, 0.022, b ? acento : '#6b4a2e');
    if (b) { p(L.liso, -0.028, T0, -0.034, 0.03, 0.06, 0.024, '#dfe8ee'); p(L.emi, -0.028, T0 + 0.012, -0.0215, 0.022, 0.04, 0.002, '#9fe0ff'); p(L.liso, 0.018, T0, -0.036, 0.046, 0.05, 0.016, MADERA); for (const [x, c] of [[0.004, ROJO], [0.018, AMARILLO], [0.032, '#3f9e5a']]) p(L.liso, x, T0 + 0.03, -0.0275, 0.01, 0.014, 0.004, c); } else { p(L.liso, -0.02, T0, -0.034, 0.03, 0.02, 0.024, '#a9825a'); p(L.liso, 0.016, T0, -0.03, 0.026, 0.014, 0.022, '#8f7046'); }
  },
  agro(p, L, b) {
    for (let k = 0; k < 3; k++) { const z = -0.04 + k * 0.018; p(L.liso, 0, T0, z, 0.094, 0.006, 0.011, '#6b4a2e'); for (let n = 0; n < (b ? 6 : 3); n++) p(L.copa, -0.038 + n * (b ? 0.0152 : 0.034), T0 + 0.004, z, b ? 0.014 : 0.009, b ? 0.02 : 0.01, b ? 0.014 : 0.009, b ? '#4fa83d' : '#a8a04a'); }
    if (b) { p(L.emi, 0, T0 + 0.006, -0.031, 0.094, 0.003, 0.003, AGUA); p(L.met, 0.044, T0, -0.031, 0.005, 0.045, 0.005, AZUL); p(L.emi, 0.044, T0 + 0.045, -0.031, 0.014, 0.004, 0.014, AGUA); } else p(L.met, 0.04, T0, 0.006, 0.003, 0.042, 0.003, MADERA, 0, 0, 0.3);
  },
  mineria(p, L, b) {
    if (b) { for (const x of [-0.016, 0.016]) p(L.liso, x - 0.008, T0, -0.022, 0.011, 0.012, 0.05, '#33373a'); p(L.liso, -0.008, T0 + 0.012, -0.024, 0.04, 0.02, 0.036, AMARILLO); p(L.vid, -0.014, T0 + 0.032, -0.018, 0.022, 0.018, 0.02, '#5b7d92'); p(L.met, 0.026, T0 + 0.03, -0.022, 0.05, 0.007, 0.008, AMARILLO, 0, 0, 0.5); p(L.met, 0.045, T0 + 0.018, -0.022, 0.007, 0.026, 0.008, AMARILLO); p(L.liso, 0.045, T0 + 0.008, -0.022, 0.016, 0.012, 0.018, '#4a4f53'); }
    else { p(L.copa, -0.018, T0, -0.028, 0.05, 0.03, 0.042, '#8f887b'); p(L.copa, 0.014, T0, -0.034, 0.034, 0.02, 0.03, '#a39b8c'); p(L.liso, 0.03, T0 + 0.008, -0.006, 0.026, 0.012, 0.018, '#7c5a38'); p(L.met, 0.02, T0, 0.0, 0.003, 0.044, 0.003, MADERA, 0, 0, 0.4); }
  },
  manufactura(p, L, b) {
    if (b) { p(L.liso, -0.006, T0, -0.026, 0.07, 0.04, 0.038, AZUL); p(L.emi, -0.024, T0 + 0.022, -0.0065, 0.02, 0.012, 0.002, '#9fffc0'); p(L.cilM, 0.018, T0 + 0.04, -0.026, 0.016, 0.022, 0.016, '#dfe5e8'); p(L.liso, 0.04, T0 + 0.014, -0.026, 0.034, 0.005, 0.024, '#3c4348'); p(L.liso, 0.042, T0 + 0.019, -0.026, 0.012, 0.012, 0.012, '#c79a5b'); p(L.emi, -0.034, T0 + 0.04, -0.036, 0.006, 0.014, 0.006, '#5dff9a'); }
    else { p(L.liso, 0, T0 + 0.016, -0.024, 0.078, 0.005, 0.034, MADERA); for (const x of [-0.034, 0.034]) p(L.met, x, T0, -0.024, 0.005, 0.016, 0.03, '#6b4a2e'); p(L.met, -0.016, T0 + 0.021, -0.026, 0.024, 0.016, 0.018, '#8a5a3c'); p(L.met, 0.018, T0 + 0.021, -0.022, 0.012, 0.006, 0.02, GRIS, 0.6); }
  },
  tecnologia(p, L, b) {
    p(L.liso, 0, T0 + 0.018, -0.022, 0.08, 0.004, 0.034, b ? BLANCO : '#b08d68'); for (const x of [-0.036, 0.036]) p(L.met, x, T0, -0.022, 0.004, 0.018, 0.028, GRIS);
    if (b) { for (const x of [-0.019, 0.019]) { p(L.liso, x, T0 + 0.027, -0.031, 0.035, 0.024, 0.003, '#22282c'); p(L.emi, x, T0 + 0.029, -0.029, 0.031, 0.02, 0.002, '#4db4ff'); } } else { p(L.liso, 0, T0 + 0.022, -0.028, 0.026, 0.021, 0.022, '#b9b2a3'); p(L.liso, 0, T0 + 0.026, -0.0165, 0.02, 0.014, 0.002, '#46574f'); }
  },
};
const PIEL = ['#8d5a3b', '#a9714b', '#6f4530', '#c08a62'], PELO = ['#2a211c', '#3b2a20', '#1d1a18'], SIN = '#a59d8f';
// Lo fijo de un negocio: piso, muros bajos con la puerta frente a la entrada (o cerca, en el campo y la mina) y el equipo de cada puesto.
function planta(p, L, I, en) {
  const campo = I.sector === 'agro' || I.sector === 'mineria', acento = SECTORS[I.sector].color, B = 4 * PASO, F = PASO;   // F: el borde entre lo cubierto y el patio
  if (I.sector === 'mineria') p(L.loteG, 0, 0.012, (F - B) / 2, LOTE, 0.002, B + F, PALETA.suelo.grava); else p(L.liso, 0, 0.012, (F - B) / 2, LOTE, 0.002, B + F, I.sector === 'agro' ? '#9c7a50' : I.sector === 'manufactura' ? '#b4b8ba' : '#e3dccd');
  const puerta = en(I.entrada)[0], tramos = [[-B, puerta - PASO / 2], [puerta + PASO / 2, B]];
  p(L.liso, puerta, 0.0125, (F + B) / 2, 0.05, 0.002, B - F, '#cbbfa6');   // el camino de la entrada a la puerta
  if (campo) {
    const poste = (x, z) => p(L.met, x, 0.012, z, 0.007, 0.036, 0.007, MADERA), a = B - 0.004;
    for (let k = 0; k <= 8; k++) poste(-a + k * (a / 4), -a); for (let k = 1; k <= 5; k++) for (const x of [-a, a]) poste(x, -B + k * PASO);
    for (const y of [0.022, 0.036]) { p(L.met, 0, y, -a, 2 * a, 0.004, 0.004, MADERA); for (const x of [-a, a]) p(L.met, x, y, (F - B) / 2, 0.004, 0.004, B + F, MADERA); for (const [x0, x1] of tramos) p(L.met, (x0 + x1) / 2, y, F, x1 - x0, 0.004, 0.004, MADERA); }
  } else {
    const h = 0.05, g = 0.012, c = I.sector === 'manufactura' ? '#c98f6a' : I.sector === 'tecnologia' ? '#cfdbe4' : '#f2d9a8';
    const muro = (x, z, w, d, alto) => { p(L.lad, x, 0.012, z, w, alto, d, c); p(L.liso, x, 0.012 + alto, z, w + 0.004, 0.004, d + 0.004, acento); };
    muro(0, -B + g / 2, LOTE, g, h); for (const x of [-B + g / 2, B - g / 2]) muro(x, (F - B) / 2, g, B + F, h * 0.6); for (const [x0, x1] of tramos) muro((x0 + x1) / 2, F - g / 2, x1 - x0, g, h * 0.45);
  }
  for (const u of I.puestos) {
    const [x, z] = en(u.c), q = (lote, px, py, pz, w, hh, d, color, ry, rx, rz) => p(lote, x + px, py, z + pz, w, hh, d, color, ry, rx, rz);
    if (u.dano == null) { EQUIPO[I.sector](q, L, u.equipo, acento); continue; }
    q(L.liso, 0, T0, -0.016, 0.092, 0.003, 0.06, '#5d544b'); q(L.liso, -0.01, T0 + 0.012, -0.022, 0.07, 0.006, 0.036, '#7d7367', 0.4, 0.4, 0.25); q(L.lad, 0.026, T0, -0.034, 0.02, 0.026, 0.02, LADRILLO, 0.7);
    for (let k = 0; k < 4; k++) q(L.liso, (hash(u.c, k, 71) - 0.5) * 0.08, T0, (hash(u.c, k, 72) - 0.7) * 0.05, 0.016, 0.012, 0.014, k % 2 ? LADRILLO : '#9a9086', hash(u.c, k, 73) * 3);
    q(L.conoM, 0.04, T0, 0.014, 0.018, 0.026, 0.018, '#ff9a4d');
  }
}
// Quien trabaja en el puesto. Camisa azul: tiene salud y pensión; gris: no. Gorra amarilla: se capacitó. Los mismos colores van en la leyenda de toque.js.
function persona(g, L, u) {
  const h = (n) => hash(u.c, n, u.nombre.length), camisa = u.formal ? AZUL : SIN, piel = PIEL[Math.floor(h(81) * PIEL.length)];
  for (const x of [-0.0045, 0.0045]) g.pieza(L.cilL, x, 0, 0, 0.0075, 0.016, 0.0075, '#37424c');
  g.pieza(L.cilL, 0, 0.015, 0, 0.02, 0.019, 0.015, camisa); for (const x of [-0.0115, 0.0115]) g.pieza(L.cilL, x, 0.016, 0.001, 0.0055, 0.016, 0.0055, piel);
  g.pieza(L.copa, 0, 0.033, 0, 0.0145, 0.016, 0.0145, piel);
  if (u.capaz) { g.pieza(L.cilL, 0, 0.044, 0, 0.0155, 0.0055, 0.0155, AMARILLO); g.pieza(L.liso, 0, 0.044, 0.009, 0.013, 0.002, 0.009, AMARILLO); } else g.pieza(L.copa, 0, 0.0405, -0.0015, 0.015, 0.0095, 0.0145, PELO[Math.floor(h(82) * PELO.length)]);
}
function enObra(p, L, a) {
  p(L.liso, 0, T0, 0, 0.09 * a, 0.01, 0.08 * a, '#a9a294'); p(L.lad, 0, T0 + 0.01, -0.03 * a, 0.08 * a, 0.03, 0.01, LADRILLO); p(L.lad, -0.035 * a, T0 + 0.01, 0, 0.01, 0.022, 0.06 * a, LADRILLO);
  p(L.met, 0.036 * a, T0, -0.03 * a, 0.008, 0.17, 0.008, AMARILLO); p(L.met, 0, T0 + 0.16, -0.03 * a, 0.1 * a, 0.007, 0.007, AMARILLO);
}

const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4(), EJE_Y = new THREE.Vector3(0, 1, 0);

export function crearInterior3D(ctx) {
  const { kit, relieve } = ctx, R = ciudad(ctx), { L } = R;
  const tiles = new Map();   // idx → { firma, g, x, y, z, nace }
  let mirada = null, tubos = false, negocio = null, ultimo = null;

  const mat = new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false });
  const pts = [];
  for (let k = 0; k <= N; k++) { const a = (k - N / 2) * PASO, b = (N / 2) * PASO; pts.push(a, 0, -b, a, 0, b, -b, 0, a, b, 0, a); }
  const rejilla = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)), mat);
  rejilla.visible = false; rejilla.name = 'interior-rejilla'; rejilla.renderOrder = 4;
  ctx.grupos.efectos.add(rejilla);

  const base = (o, k) => _m.compose(_v.set(o.x, o.y, o.z), _q.identity(), _s.set(1, Math.max(0.001, k), 1));
  const soltar = (o) => { for (const { g } of [o, ...o.gente]) { olvidar(R, g); g.quitar(); } };
  const firmaDe = (I, t, paro) => [I.tile.idx, I.tile.idx === mirada, I.tile.idx === mirada && tubos && [...I.tubo].join(), paro, I.casas.map((h) => `${+h.informal}${+(h.dano != null)}`).join(''), [...I.calle].join(), I.obras.map((o) => `${o.tipo}${o.c}${o.listaEn <= t}`).join(), I.puestos?.map((u) => `${+u.equipo}${+u.capaz}${+u.formal}${+(u.dano != null)}${u.nombre}`).join()].join('|');

  function levantar(I, t, paro, firma, nace) {
    const T = I.tile, o = { firma, x: T.i - 12.5, z: T.j - 12.5, y: relieve.alturaLote(T), nace, gente: [] };
    const g = o.g = kit.grupo(base(o, 1)), h = (n, k) => hash(T.i, T.j, n + k);
    const p = (lote, x, y, z, w, hh, d, color, ry = 0, rx = 0, rz = 0) => g.pieza(lote, x, y, z, w, hh, d, color, ry, rx, rz);
    const en = (c, ancho = 1) => { const q = posDe(T, c, ancho); return [q.i - T.i, q.j - T.j]; };
    const ranchos = I.casas.filter((k) => k.informal).length > I.casas.length / 2;
    p(L.tal, 0, -0.3, 0, LOTE * 1.1, 0.304, LOTE * 1.1, ranchos ? '#8a6f50' : '#8c867a');
    if (!I.casas.length) p(L.liso, 0, 0, 0, LOTE, 0.012, LOTE, '#7fa056');
    else p(ranchos ? L.loteI : L.loteF, 0, 0, 0, LOTE, 0.012, LOTE, ranchos ? PALETA.suelo.loteInformal : PALETA.suelo.loteFormal);
    if (I.puestos) {
      planta(p, L, I, en);
      for (const u of I.puestos) { const [x, z] = en(u.c), g = kit.grupo(base(o, 1)); persona(g, L, u); registrar(R, g, T.idx); o.gente.push({ g, x: o.x + x, z: o.z + z + 0.032, f: hash(u.c, 91, I.id) * 6.3 }); }
    }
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
      const D = new Map(c.oc.fijas?.dentro), paro = new Set(c.viviendas.filter((x) => x.unemployed).map((x) => x.tile.idx));
      if (negocio) D.set(negocio.tile.idx, negocio);
      for (const [idx, o] of tiles) if (!D.has(idx) || c.reset) { soltar(o); tiles.delete(idx); }
      for (const [idx, I] of D) {
        const firma = firmaDe(I, c.w.t, paro.has(idx)), o = tiles.get(idx);
        if (o?.firma === firma) continue;
        if (o) soltar(o);
        tiles.set(idx, levantar(I, c.w.t, paro.has(idx), firma, o ? null : c.now));   // solo la baldosa nueva sube; la que cambia se rehace en su sitio
      }
    },
    // La baldosa que se mira por dentro (o null): se le ve la rejilla y, con conTubos, la tubería. `I`: su planta si es un negocio.
    mirar(tile, conTubos = false, I = null) {
      if ((tile?.idx ?? null) === mirada && conTubos === tubos && I === negocio) return;
      mirada = tile?.idx ?? null; tubos = conTubos; negocio = I;
      ctx.servicios.edificios?.ocultar(I ? tile.idx : null);
      ctx.servicios.vegetacion?.despejar(tile);   // un árbol de la baldosa de al lado tapaba el patio
      rejilla.visible = !!tile;
      if (tile) rejilla.position.set(tile.i - 12.5, relieve.alturaLote(tile) + 0.0185, tile.j - 12.5);
      if (ultimo) api.aplicar({ ...ultimo, reset: false });
    },
    get mirando() { return mirada != null; },
    actualizar(cuadro) {
      for (const o of tiles.values()) {
        // Cada persona va y viene frente a su puesto; de vez en cuando se voltea a trabajar en él.
        for (const u of o.gente) {
          const a = cuadro.t * 0.7 + u.f, x = Math.sin(a), giro = Math.sin(a * 0.37 + u.f) > 0 ? Math.PI : Math.cos(a) * 1.2;
          u.g.ponerBase(_m.compose(_v.set(u.x + x * 0.02, o.y + T0 + Math.abs(Math.sin(a * 7)) * 0.0015 * Math.abs(Math.cos(a)), u.z), _q.setFromAxisAngle(EJE_Y, giro), _s.setScalar(1.3)));
        }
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
