// Las baldosas por dentro, en «en el terreno»: 8 × 8 lotes con casas, calles y obras pequeñas (src/toque/interior.js).
// INV: el contenido sale de cambios.oc.fijas.dentro (idx → interior) y viviendas.js deja de dibujar esas baldosas; sin fijas (las demás
//      partidas) no dibuja nada.
// INV: un negocio (src/toque/negocios.js) solo se dibuja por dentro mientras se mira (mirar con su planta); edificios.js esconde su edificio en ese rato.
// INV: la tubería va enterrada: solo se ve en la baldosa que se mira por dentro y con esa herramienta en la mano (mirar), y en gris el tramo que no llega a la entrada.
// INV: una baldosa se rehace entera cuando cambia su firma; comparte lotes y selección con edificios.js a través de ciudad(ctx).
import * as THREE from 'three';
import { MEDIO, LOTE, PALETA, PISO, clamp, facil, hash } from './comun.js';
import { SECTORS } from '../../config.js';
import { ciudad, registrar, olvidar, colorConBanderas } from './materiales.js';
import { casaDe, zonaDe } from '../clima.js';
import { CESPED_DE, SUELO, arbolDe, pintor, ponerCasa } from './casas.js';
import { CHICAS, N, PASO, conectados, paseo, posDe, vecinos } from '../../toque/interior.js';

const T0 = 0.013, MS = 700;
const BLANCO = '#f2f4f5', ROJO = '#d8323f', AZUL = '#2f6fd0', AGUA = '#2aa9ea', GRIS = '#8c9096', ASFALTO = '#77746f', AMARILLO = '#ffc23d', MADERA = '#8a5a34', LADRILLO = '#c96f43';
const MUROS_RANCHO = ['#a9825a', '#9a7450', '#b08d68', '#7fa3b0', '#a88f6a'], PASTEL = PALETA.suelo.paredesPastel;

// Techo de la escuela y del jardín infantil, y si las obras chicas van sobre una plataforma: según el clima de la zona. `L` → [lote, color].
const CUBIERTA = { caribe: ['teja', '#cf7a4e'], antioquia: ['teja', PALETA.suelo.teja], andina: ['teja', '#6f3a30'], santanderes: ['teja', '#b0603f'], pacifico: ['zincA', '#2f7a5a'], llanos: ['zincA', '#b23a2e'], amazonia: ['teja', '#a78849'] };
const EN_ALTO = new Set(['salud', 'escuela', 'policia', 'tienda', 'jardin', 'comedor']);
// Coordenadas desde el centro de la obra. Las de 2 × 2 lotes miden 0,22 de lado; las de uno, 0,11. `z`: zona del clima (game/clima.js).
const DIBUJO = {
  poste(p, L) { p(L.met, 0, T0, 0, 0.007, 0.13, 0.007, GRIS); p(L.met, 0.014, T0 + 0.13, 0, 0.034, 0.005, 0.007, GRIS); p(L.emi, 0.026, T0 + 0.123, 0, 0.018, 0.007, 0.013, '#ffe7a8'); },
  salud(p, L) {
    p(L.fach, 0, T0, -0.008, 0.092, 1.5 * PISO, 0.07, BLANCO); p(L.liso, 0, T0 + 1.5 * PISO, -0.008, 0.098, 0.006, 0.076, '#dfe5e8');
    p(L.emi, 0, T0 + 1.5 * PISO + 0.006, -0.008, 0.044, 0.005, 0.014, ROJO); p(L.emi, 0, T0 + 1.5 * PISO + 0.006, -0.008, 0.014, 0.006, 0.044, ROJO);
    p(L.liso, 0, T0 + 0.035, 0.034, 0.05, 0.005, 0.02, ROJO);
  },
  escuela(p, L, z) {
    const [lote, color] = CUBIERTA[z];
    p(L.fach, 0, T0, -0.065, 0.2, 2 * PISO, 0.065, '#f4c95d'); p(L[lote], 0, T0 + 2 * PISO, -0.065, 0.075, 0.03, 0.21, color, Math.PI / 2);
    p(L.fach, -0.072, T0, 0.025, 0.056, PISO, 0.11, '#f4c95d'); p(L[lote], -0.072, T0 + PISO, 0.025, 0.066, 0.022, 0.12, color);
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
  parque(p, L, z) {
    const arbol = (x, y, a) => arbolDe(z, p, L, x, T0, y, a, Math.abs(x * 13 + y * 7) % 1);
    p(L.liso, 0, T0, 0, 0.102, 0.004, 0.102, CESPED_DE[z][0]); p(L.liso, 0, T0 + 0.004, 0, 0.102, 0.001, 0.018, '#d9c39a');
    arbol(-0.03, -0.03, 0.085); arbol(0.032, -0.028, 0.07); arbol(0.03, 0.034, 0.078); p(L.met, -0.025, T0 + 0.004, 0.026, 0.034, 0.01, 0.011, MADERA);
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
  jardin(p, L, z) {
    p(L.liso, 0, T0, 0, 0.21, 0.004, 0.21, CESPED_DE[z][0]); p(L.fach, 0, T0, -0.06, 0.18, 1.2 * PISO, 0.076, '#f7b7c5'); p(L.teja, 0, T0 + 1.2 * PISO, -0.06, 0.086, 0.032, 0.19, '#7a5cc0', Math.PI / 2);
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
// Piezas que se repiten: una mesa con patas, un estante de pared con cajas y un mostrador.
const mesa = (p, L, x, z, w, d, y, tabla, pata = '#6b4a2e') => { p(L.liso, x, T0 + y, z, w, 0.004, d, tabla); for (const s of [-1, 1]) p(L.met, x + s * (w / 2 - 0.004), T0, z, 0.004, y, d - 0.006, pata); };
const estante = (p, L, x, z, w, colores, marco = MADERA) => { p(L.liso, x, T0, z, w, 0.056, 0.012, marco); colores.forEach((c, k) => p(L.liso, x + ((k % 3) - 1) * w * 0.29, T0 + 0.01 + 0.022 * Math.floor(k / 3), z + 0.0075, w * 0.22, 0.015, 0.006, c)); };
const mostrador = (p, L, x, w, frente, tapa) => { p(L.liso, x, T0, 0.002, w, 0.022, 0.018, frente); p(L.liso, x, T0 + 0.022, 0.002, w + 0.004, 0.004, 0.022, tapa); };
// El equipo de un puesto, detrás de la persona, por tipo de negocio. `b`: bueno o viejo. `k`: qué puesto es (0 = el primero).
// INV: una entrada por cada tipo de TIPOS (reglas.js); cabe en un lote (|x| ≤ 0,05) y deja libre z > 0,015, por donde camina la persona.
const EQUIPO = {
  Tienda(p, L, b, acento) {
    p(L.liso, 0, T0, 0.002, 0.078, 0.022, 0.018, b ? BLANCO : MADERA); p(L.liso, 0, T0 + 0.022, 0.002, 0.082, 0.004, 0.022, b ? acento : '#6b4a2e');
    if (b) { p(L.liso, -0.028, T0, -0.034, 0.03, 0.06, 0.024, '#dfe8ee'); p(L.emi, -0.028, T0 + 0.012, -0.0215, 0.022, 0.04, 0.002, '#9fe0ff'); p(L.liso, 0.018, T0, -0.036, 0.046, 0.05, 0.016, MADERA); for (const [x, c] of [[0.004, ROJO], [0.018, AMARILLO], [0.032, '#3f9e5a']]) p(L.liso, x, T0 + 0.03, -0.0275, 0.01, 0.014, 0.004, c); } else { p(L.liso, -0.02, T0, -0.034, 0.03, 0.02, 0.024, '#a9825a'); p(L.liso, 0.016, T0, -0.03, 0.026, 0.014, 0.022, '#8f7046'); }
  },
  Restaurante(p, L, b, acento, k) {
    if (k % 2) { mesa(p, L, 0, -0.018, 0.05, 0.034, 0.02, b ? BLANCO : '#a9825a'); for (const x of [-0.034, 0.034]) { p(L.liso, x, T0, -0.018, 0.014, 0.012, 0.016, b ? acento : '#7c5a38'); p(L.liso, x * 1.16, T0 + 0.012, -0.018, 0.003, 0.018, 0.016, b ? acento : '#7c5a38'); } if (b) for (const x of [-0.012, 0.012]) { p(L.cilL, x, T0 + 0.024, -0.018, 0.014, 0.002, 0.014, '#dfe8ee'); p(L.copa, x, T0 + 0.025, -0.018, 0.008, 0.006, 0.008, x < 0 ? '#c9743a' : '#6fae45'); } return; }
    if (b) { p(L.liso, 0, T0, -0.026, 0.074, 0.028, 0.03, '#cfd6da'); for (const x of [-0.02, 0.018]) { p(L.emi, x, T0 + 0.028, -0.026, 0.016, 0.002, 0.016, '#ff8a3c'); p(L.cilM, x, T0 + 0.03, -0.026, 0.018, 0.014, 0.018, x < 0 ? '#e8eef0' : ROJO); } p(L.met, 0, T0 + 0.066, -0.034, 0.07, 0.008, 0.024, '#aab4ba'); p(L.met, 0, T0 + 0.074, -0.04, 0.012, 0.02, 0.01, '#aab4ba'); }
    else { p(L.lad, 0, T0, -0.026, 0.05, 0.018, 0.028, LADRILLO); p(L.emi, 0, T0 + 0.006, -0.0115, 0.018, 0.008, 0.002, '#ff7a2c'); p(L.cilM, 0, T0 + 0.018, -0.026, 0.024, 0.016, 0.024, '#3c3a38'); }
  },
  Ferretería(p, L, b) {
    if (b) { p(L.liso, 0, T0, -0.04, 0.086, 0.066, 0.006, '#d9a45a'); [[-0.032, GRIS], [-0.02, ROJO], [-0.008, GRIS], [0.004, AZUL], [0.016, GRIS], [0.028, AMARILLO]].forEach(([x, c], n) => { p(L.met, x, T0 + 0.03, -0.0355, 0.003, 0.024, 0.003, MADERA); p(L.liso, x, T0 + 0.05, -0.0355, n % 2 ? 0.006 : 0.01, 0.007, 0.004, c); }); mostrador(p, L, 0, 0.074, '#5f6b73', AMARILLO); for (const [x, c] of [[-0.024, AZUL], [-0.01, '#3f9e5a'], [0.004, ROJO]]) p(L.cilM, x, T0 + 0.026, 0.002, 0.011, 0.011, 0.011, c); }
    else { p(L.liso, -0.018, T0, -0.03, 0.03, 0.016, 0.022, '#8f7046'); p(L.met, 0.02, T0, -0.03, 0.003, 0.046, 0.003, MADERA, 0, 0, 0.25); p(L.met, 0.032, T0, -0.026, 0.003, 0.04, 0.003, MADERA, 0, 0, 0.4); mostrador(p, L, 0, 0.066, MADERA, '#6b4a2e'); }
  },
  Panadería(p, L, b, acento, k) {
    p(L.lad, -0.012, T0, -0.03, 0.05, b ? 0.05 : 0.032, 0.034, b ? LADRILLO : '#9a7450'); p(L.emi, -0.012, T0 + 0.012, -0.012, 0.026, 0.014, 0.002, '#ff9a3c'); if (b) p(L.met, -0.012, T0 + 0.05, -0.036, 0.01, 0.026, 0.01, GRIS);
    mesa(p, L, 0.034, -0.026, 0.026, 0.036, 0.022, b ? BLANCO : '#a9825a'); for (let n = 0; n < (b ? 6 : 2); n++) p(L.copa, 0.027 + (n % 2) * 0.013, T0 + 0.026, -0.038 + Math.floor(n / 2) * 0.012, 0.011, 0.008, 0.009, n % 3 ? '#e0a04a' : '#c97f34');
    if (b && k % 2) { p(L.cilL, -0.03, T0, 0.002, 0.018, 0.02, 0.018, BLANCO); p(L.cilL, -0.03, T0 + 0.02, 0.002, 0.016, 0.01, 0.016, '#f7b7c5'); }
  },
  Hotel(p, L, b, acento, k) {
    if (!k) { mostrador(p, L, 0, 0.078, b ? '#7a4a2c' : MADERA, b ? '#d9b25a' : '#6b4a2e'); p(L.liso, 0, T0, -0.04, 0.05, 0.05, 0.005, b ? '#5b2f3f' : '#8f7046'); if (b) { p(L.copa, 0.024, T0 + 0.026, 0.002, 0.008, 0.006, 0.008, AMARILLO); for (const x of [-0.014, 0, 0.014]) p(L.liso, x, T0 + 0.022, -0.037, 0.005, 0.01, 0.002, '#d9b25a'); } return; }
    p(L.liso, -0.008, T0, -0.02, 0.056, 0.01, 0.062, MADERA); p(L.liso, -0.008, T0 + 0.01, -0.02, 0.052, b ? 0.01 : 0.004, 0.058, b ? BLANCO : '#c8bda4'); p(L.liso, -0.008, T0, -0.05, 0.058, b ? 0.04 : 0.024, 0.004, b ? '#7a4a2c' : '#8f7046');
    if (b) { p(L.liso, -0.008, T0 + 0.0135, -0.008, 0.054, 0.0075, 0.034, '#4f7fb8'); for (const x of [-0.02, 0.004]) p(L.liso, x, T0 + 0.02, -0.04, 0.018, 0.006, 0.012, '#eef3f6'); p(L.liso, 0.034, T0, -0.042, 0.016, 0.02, 0.014, '#7a4a2c'); p(L.emi, 0.034, T0 + 0.022, -0.042, 0.009, 0.01, 0.009, '#ffe7a8'); }
  },
  Droguería(p, L, b) {
    if (b) { estante(p, L, -0.012, -0.038, 0.06, [AZUL, ROJO, '#3f9e5a', AMARILLO, AZUL, BLANCO], '#dfe8ee'); p(L.emi, 0.034, T0 + 0.03, -0.038, 0.022, 0.007, 0.004, '#3ddc7a'); p(L.emi, 0.034, T0 + 0.0225, -0.038, 0.007, 0.022, 0.004, '#3ddc7a'); mostrador(p, L, 0, 0.078, BLANCO, '#3f9e5a'); }
    else { p(L.liso, 0, T0, -0.036, 0.05, 0.034, 0.012, '#a9825a'); for (const [x, c] of [[-0.014, BLANCO], [0.004, AZUL]]) p(L.liso, x, T0 + 0.034, -0.036, 0.012, 0.009, 0.008, c); mostrador(p, L, 0, 0.066, MADERA, '#6b4a2e'); }
  },
  Taller(p, L, b, acento, k) {
    const c = [ROJO, AZUL, BLANCO, '#3f9e5a'][k % 4], y = b ? 0.026 : 0.008;
    if (b) for (const x of [-0.038, 0.038]) p(L.met, x, T0, -0.024, 0.006, 0.06, 0.008, AMARILLO); else for (const x of [-0.02, 0.02]) p(L.lad, x, T0, -0.024, 0.01, 0.008, 0.02, LADRILLO);
    p(L.liso, 0, T0 + y, -0.024, 0.066, 0.013, 0.032, c); p(L.vid, -0.003, T0 + y + 0.013, -0.024, 0.036, 0.012, 0.028, '#5b7d92'); for (const x of [-0.02, 0.02]) for (const z of [-0.039, -0.009]) if (b || x < 0) p(L.liso, x, T0 + y - 0.006, z, 0.013, 0.012, 0.005, '#22262a');
    if (b) { p(L.liso, 0.036, T0, 0.004, 0.018, 0.022, 0.012, ROJO); p(L.liso, 0.036, T0 + 0.01, 0.0105, 0.014, 0.002, 0.001, BLANCO); } else p(L.cilL, 0.034, T0, 0.002, 0.018, 0.007, 0.018, '#22262a');
  },
  Almacén(p, L, b, acento, k) {
    if (b) { for (const x of [-0.04, 0.04]) p(L.met, x, T0, -0.034, 0.004, 0.056, 0.004, GRIS); p(L.met, 0, T0 + 0.054, -0.034, 0.084, 0.004, 0.004, GRIS); [ROJO, AMARILLO, AZUL, BLANCO, '#3f9e5a', '#e8743a', '#7a5cc0'].forEach((c, n) => p(L.liso, -0.032 + n * 0.0106, T0 + 0.022, -0.034, 0.006, 0.03, 0.02, c)); if (k % 2) { p(L.cilL, 0, T0, -0.006, 0.02, 0.004, 0.02, '#dfe5e8'); p(L.liso, 0, T0 + 0.004, -0.006, 0.014, 0.038, 0.009, '#e86a92'); p(L.copa, 0, T0 + 0.042, -0.006, 0.009, 0.011, 0.009, '#e6d3bf'); } else mostrador(p, L, 0, 0.06, BLANCO, acento); }
    else { mesa(p, L, 0, -0.024, 0.07, 0.034, 0.016, '#a9825a'); for (const [x, c] of [[-0.02, '#8a7f9c'], [0, '#a6907a'], [0.02, '#7f8f86']]) p(L.liso, x, T0 + 0.02, -0.024, 0.016, 0.007, 0.022, c, 0.2); }
  },
  Peluquería(p, L, b) {
    p(L.liso, 0, T0, -0.044, b ? 0.05 : 0.026, 0.062, 0.004, b ? '#e86a92' : MADERA); p(L.emi, 0, T0 + 0.024, -0.0415, b ? 0.04 : 0.018, b ? 0.032 : 0.022, 0.001, '#cfe9f7'); if (b) { p(L.liso, 0, T0 + 0.016, -0.037, 0.05, 0.003, 0.012, BLANCO); for (const [x, c] of [[-0.016, AZUL], [-0.007, AMARILLO], [0.014, ROJO]]) p(L.cilL, x, T0 + 0.019, -0.037, 0.005, 0.009, 0.005, c); }
    if (b) { p(L.cilM, 0, T0, -0.012, 0.016, 0.012, 0.016, GRIS); p(L.liso, 0, T0 + 0.012, -0.012, 0.026, 0.007, 0.024, '#22282c'); p(L.liso, 0, T0 + 0.019, -0.001, 0.026, 0.024, 0.005, '#22282c'); for (const x of [-0.014, 0.014]) p(L.liso, x, T0 + 0.019, -0.012, 0.003, 0.008, 0.02, GRIS); } else { p(L.liso, 0, T0 + 0.01, -0.012, 0.02, 0.003, 0.02, BLANCO); p(L.liso, 0, T0 + 0.013, -0.003, 0.02, 0.018, 0.003, BLANCO); for (const x of [-0.008, 0.008]) p(L.met, x, T0, -0.012, 0.003, 0.01, 0.018, BLANCO); }
  },
  Papelería(p, L, b) {
    if (b) { p(L.liso, -0.02, T0, -0.03, 0.038, 0.034, 0.028, '#dfe5e8'); p(L.liso, -0.02, T0 + 0.034, -0.03, 0.04, 0.007, 0.03, '#3c4348'); p(L.emi, -0.02, T0 + 0.041, -0.03, 0.026, 0.001, 0.004, '#9fffc0'); p(L.liso, -0.044, T0 + 0.02, -0.03, 0.012, 0.002, 0.022, BLANCO); estante(p, L, 0.026, -0.038, 0.036, [ROJO, AZUL, AMARILLO, '#3f9e5a', ROJO, AZUL], '#cfa877'); mostrador(p, L, 0.012, 0.056, BLANCO, AZUL); }
    else { mesa(p, L, 0, -0.024, 0.07, 0.032, 0.02, '#a9825a'); for (const [x, y] of [[-0.022, 0.012], [-0.004, 0.006], [0.02, 0.009]]) p(L.liso, x, T0 + 0.024, -0.024, 0.014, y, 0.02, '#ece5d2', x * 6); }
  },
  Finca(p, L, b) {
    for (let k = 0; k < 3; k++) { const z = -0.04 + k * 0.018; p(L.liso, 0, T0, z, 0.094, 0.006, 0.011, '#6b4a2e'); for (let n = 0; n < (b ? 6 : 3); n++) p(L.copa, -0.038 + n * (b ? 0.0152 : 0.034), T0 + 0.004, z, b ? 0.014 : 0.009, b ? 0.02 : 0.01, b ? 0.014 : 0.009, b ? '#4fa83d' : '#a8a04a'); }
    if (b) { p(L.emi, 0, T0 + 0.006, -0.031, 0.094, 0.003, 0.003, AGUA); p(L.met, 0.044, T0, -0.031, 0.005, 0.045, 0.005, AZUL); p(L.emi, 0.044, T0 + 0.045, -0.031, 0.014, 0.004, 0.014, AGUA); } else p(L.met, 0.04, T0, 0.006, 0.003, 0.042, 0.003, MADERA, 0, 0, 0.3);
  },
  Hacienda(p, L, b, acento, k) {
    const c = [BLANCO, '#8a5a3c', '#d8b48a', '#3b302a'][k % 4], g = b ? 1 : 0.74, x0 = -0.006, z = -0.03;   // el ganado flaco es más angosto
    for (const [x, s] of [[-0.017, -1], [0.013, -1], [-0.017, 1], [0.013, 1]]) p(L.met, x0 + x, T0, z + s * 0.007 * g, 0.004, 0.016, 0.004, c === BLANCO ? '#cfc8bd' : c);
    p(L.copa, x0 - 0.002, T0 + 0.012, z, 0.05, 0.026 * g + 0.004, 0.026 * g, c); if (c === BLANCO) for (const [x, y] of [[-0.012, 0.03], [0.008, 0.032]]) p(L.copa, x0 + x, T0 + y * (0.7 + 0.3 * g), z + 0.002, 0.014, 0.008, 0.018 * g, '#2f2924');
    p(L.liso, x0 + 0.027, T0 + 0.026, z, 0.015, 0.012, 0.012, c); p(L.met, x0 + 0.027, T0 + 0.038, z, 0.003, 0.005, 0.016, '#efe6d2');
    if (b) { p(L.liso, 0.004, T0, -0.004, 0.062, 0.01, 0.014, GRIS); p(L.liso, 0.004, T0 + 0.008, -0.004, 0.056, 0.0025, 0.009, AGUA); p(L.cilM, -0.04, T0, -0.004, 0.012, 0.018, 0.012, '#dfe5e8'); } else { p(L.liso, 0.01, T0, -0.004, 0.03, 0.006, 0.01, MADERA); p(L.copa, -0.03, T0, -0.006, 0.018, 0.008, 0.012, '#c0a55a'); }
  },
  Granja(p, L, b, acento, k) {
    const gallina = (x, z, c) => { p(L.copa, x, T0 + 0.003, z, 0.014, 0.012, 0.011, c); p(L.copa, x + 0.006, T0 + 0.012, z, 0.007, 0.008, 0.007, c); p(L.liso, x + 0.006, T0 + 0.0195, z, 0.004, 0.003, 0.002, ROJO); p(L.liso, x + 0.0105, T0 + 0.0145, z, 0.004, 0.002, 0.002, AMARILLO); };
    if (b) { p(L.lad, 0, T0, -0.038, 0.084, 0.028, 0.022, '#f2e6c8'); p(L.zincA, 0, T0 + 0.028, -0.038, 0.03, 0.014, 0.09, ROJO, Math.PI / 2); for (const x of [-0.024, 0.024]) p(L.liso, x, T0 + 0.006, -0.0265, 0.014, 0.014, 0.002, '#3b302a'); p(L.liso, 0, T0, -0.004, 0.07, 0.006, 0.008, '#d9a45a'); } else { p(L.liso, -0.02, T0, -0.036, 0.034, 0.02, 0.02, '#8f7046'); p(L.zincC, -0.02, T0 + 0.021, -0.036, 0.04, 0.003, 0.026, '#8a5a3c', 0, 0.2); }
    for (let n = 0; n < (b ? 5 : 2); n++) gallina(-0.036 + n * (b ? 0.0165 : 0.04), -0.016 + ((n + k) % 2) * 0.007, n % 3 === 1 ? '#a8602f' : BLANCO);
  },
  Mina(p, L, b, acento, k) {
    for (const x of [-0.034, 0.034]) p(L.met, x, T0, -0.042, 0.007, 0.056, 0.007, MADERA); p(L.met, 0, T0 + 0.054, -0.042, 0.082, 0.007, 0.009, MADERA); p(L.copa, 0, T0, -0.05, 0.092, 0.07, 0.016, '#6d665b'); p(L.liso, 0, T0, -0.0415, 0.056, 0.05, 0.002, '#17130f');
    if (b) { for (const x of [-0.011, 0.011]) p(L.met, x, T0, -0.012, 0.003, 0.003, 0.056, GRIS); p(L.liso, 0, T0 + 0.008, -0.012, 0.034, 0.018, 0.024, '#4f7fb8'); p(L.copa, 0, T0 + 0.02, -0.012, 0.03, 0.014, 0.02, k % 2 ? '#d9b25a' : '#3a3733'); for (const x of [-0.034, 0.034]) p(L.emi, x, T0 + 0.044, -0.036, 0.006, 0.008, 0.004, '#ffe7a8'); }
    else { p(L.copa, -0.02, T0, -0.014, 0.036, 0.018, 0.026, '#8f887b'); p(L.met, 0.016, T0, -0.014, 0.003, 0.044, 0.003, MADERA, 0, 0, 0.4); p(L.met, 0.007, T0 + 0.038, -0.014, 0.024, 0.004, 0.004, GRIS, 0, 0, 0.4); }
  },
  Cantera(p, L, b) {
    if (b) { for (const x of [-0.016, 0.016]) p(L.liso, x - 0.008, T0, -0.022, 0.011, 0.012, 0.05, '#33373a'); p(L.liso, -0.008, T0 + 0.012, -0.024, 0.04, 0.02, 0.036, AMARILLO); p(L.vid, -0.014, T0 + 0.032, -0.018, 0.022, 0.018, 0.02, '#5b7d92'); p(L.met, 0.026, T0 + 0.03, -0.022, 0.05, 0.007, 0.008, AMARILLO, 0, 0, 0.5); p(L.met, 0.045, T0 + 0.018, -0.022, 0.007, 0.026, 0.008, AMARILLO); p(L.liso, 0.045, T0 + 0.008, -0.022, 0.016, 0.012, 0.018, '#4a4f53'); }
    else { p(L.copa, -0.018, T0, -0.028, 0.05, 0.03, 0.042, '#8f887b'); p(L.copa, 0.014, T0, -0.034, 0.034, 0.02, 0.03, '#a39b8c'); p(L.liso, 0.03, T0 + 0.008, -0.006, 0.026, 0.012, 0.018, '#7c5a38'); p(L.met, 0.02, T0, 0.0, 0.003, 0.044, 0.003, MADERA, 0, 0, 0.4); }
  },
  Fábrica(p, L, b) {
    if (b) { p(L.liso, -0.006, T0, -0.026, 0.07, 0.04, 0.038, AZUL); p(L.emi, -0.024, T0 + 0.022, -0.0065, 0.02, 0.012, 0.002, '#9fffc0'); p(L.cilM, 0.018, T0 + 0.04, -0.026, 0.016, 0.022, 0.016, '#dfe5e8'); p(L.liso, 0.04, T0 + 0.014, -0.026, 0.034, 0.005, 0.024, '#3c4348'); p(L.liso, 0.042, T0 + 0.019, -0.026, 0.012, 0.012, 0.012, '#c79a5b'); p(L.emi, -0.034, T0 + 0.04, -0.036, 0.006, 0.014, 0.006, '#5dff9a'); }
    else { p(L.liso, 0, T0 + 0.016, -0.024, 0.078, 0.005, 0.034, MADERA); for (const x of [-0.034, 0.034]) p(L.met, x, T0, -0.024, 0.005, 0.016, 0.03, '#6b4a2e'); p(L.met, -0.016, T0 + 0.021, -0.026, 0.024, 0.016, 0.018, '#8a5a3c'); p(L.met, 0.018, T0 + 0.021, -0.022, 0.012, 0.006, 0.02, GRIS, 0.6); }
  },
  Confecciones(p, L, b, acento, k) {
    const tela = [ROJO, AZUL, '#7a5cc0', '#3f9e5a'][k % 4];
    mesa(p, L, 0, -0.02, 0.078, 0.034, 0.022, b ? BLANCO : '#a9825a'); p(L.liso, -0.012, T0 + 0.026, -0.022, 0.034, 0.004, 0.012, b ? '#dfe5e8' : '#2b2826'); p(L.liso, 0.002, T0 + 0.03, -0.022, 0.007, 0.014, 0.01, b ? '#dfe5e8' : '#2b2826'); p(L.liso, -0.01, T0 + 0.04, -0.022, 0.03, 0.006, 0.009, b ? '#dfe5e8' : '#2b2826');
    p(L.liso, -0.024, T0 + 0.026, -0.01, 0.026, 0.002, 0.016, b ? tela : '#a6907a'); if (b) { p(L.emi, 0.0035, T0 + 0.037, -0.0165, 0.004, 0.003, 0.001, '#9fffc0'); [ROJO, AMARILLO, AZUL].forEach((c, n) => p(L.cilL, 0.022 + n * 0.009, T0 + 0.026, -0.03, 0.0075, 0.022, 0.0075, c)); }
  },
  Alimentos(p, L, b, acento, k) {
    if (b) { p(L.liso, 0, T0 + 0.016, -0.014, 0.092, 0.005, 0.02, '#3c4348'); for (const x of [-0.04, 0, 0.04]) p(L.met, x, T0, -0.014, 0.004, 0.016, 0.018, GRIS); for (let n = 0; n < 5; n++) { p(L.cilM, -0.034 + n * 0.017, T0 + 0.021, -0.014, 0.009, 0.012, 0.009, k % 2 ? '#e8743a' : '#f4c95d'); p(L.cilM, -0.034 + n * 0.017, T0 + 0.033, -0.014, 0.0075, 0.003, 0.0075, BLANCO); } p(L.cilM, -0.02, T0, -0.04, 0.032, 0.05, 0.022, '#dfe5e8'); p(L.liso, 0.024, T0, -0.04, 0.03, 0.044, 0.018, BLANCO); p(L.emi, 0.024, T0 + 0.028, -0.0305, 0.018, 0.008, 0.001, '#5dff9a'); }
    else { p(L.lad, -0.016, T0, -0.026, 0.034, 0.014, 0.03, LADRILLO); p(L.cilM, -0.016, T0 + 0.014, -0.026, 0.032, 0.02, 0.03, '#8c8276'); p(L.met, -0.01, T0 + 0.03, -0.026, 0.003, 0.028, 0.003, MADERA, 0, 0, 0.4); for (const x of [0.02, 0.034]) p(L.cilL, x, T0, -0.02, 0.012, 0.014, 0.012, '#c8bda4'); }
  },
  Software(p, L, b) {
    p(L.liso, 0, T0 + 0.018, -0.022, 0.08, 0.004, 0.034, b ? BLANCO : '#b08d68'); for (const x of [-0.036, 0.036]) p(L.met, x, T0, -0.022, 0.004, 0.018, 0.028, GRIS);
    if (b) { for (const x of [-0.019, 0.019]) { p(L.liso, x, T0 + 0.027, -0.031, 0.035, 0.024, 0.003, '#22282c'); p(L.emi, x, T0 + 0.029, -0.029, 0.031, 0.02, 0.002, '#4db4ff'); } } else { p(L.liso, 0, T0 + 0.022, -0.028, 0.026, 0.021, 0.022, '#b9b2a3'); p(L.liso, 0, T0 + 0.026, -0.0165, 0.02, 0.014, 0.002, '#46574f'); }
  },
  Datos(p, L, b, acento, k) {
    if (b) { for (const x of [-0.026, 0.002]) { p(L.liso, x, T0, -0.036, 0.025, 0.068, 0.024, '#22282c'); for (let n = 0; n < 5; n++) { p(L.emi, x - 0.005, T0 + 0.01 + n * 0.011, -0.0235, 0.011, 0.002, 0.001, (n + k) % 3 ? '#3ddc7a' : '#4db4ff'); p(L.emi, x + 0.007, T0 + 0.01 + n * 0.011, -0.0235, 0.003, 0.002, 0.001, AMARILLO); } } mesa(p, L, 0.034, -0.014, 0.024, 0.03, 0.018, BLANCO, GRIS); p(L.liso, 0.034, T0 + 0.024, -0.02, 0.022, 0.018, 0.003, '#22282c'); p(L.emi, 0.034, T0 + 0.026, -0.018, 0.019, 0.014, 0.001, '#4db4ff'); }
    else { p(L.liso, -0.026, T0, -0.034, 0.024, 0.044, 0.024, '#8c9096'); for (const y of [0.012, 0.026]) p(L.liso, -0.026, T0 + y, -0.0215, 0.02, 0.002, 0.001, '#5f6b73'); mesa(p, L, 0.016, -0.024, 0.05, 0.03, 0.018, '#b08d68', GRIS); p(L.liso, 0.016, T0 + 0.022, -0.028, 0.026, 0.021, 0.022, '#b9b2a3'); p(L.liso, 0.016, T0 + 0.026, -0.0165, 0.02, 0.014, 0.002, '#46574f'); }
  },
  Laboratorio(p, L, b, acento, k) {
    mesa(p, L, 0, -0.022, 0.084, 0.034, 0.02, b ? BLANCO : '#b08d68', GRIS);
    [[-0.032, AZUL], [-0.02, ROJO], [-0.008, AMARILLO]].slice(0, b ? 3 : 1).forEach(([x, c], n) => { p(L.conoM, x, T0 + 0.024, -0.026, 0.012, 0.016, 0.012, c); p(L.cilL, x, T0 + 0.036, -0.026, 0.004, 0.008, 0.004, '#dfeef5'); if (b && n === k % 3) p(L.emi, x, T0 + 0.0445, -0.026, 0.004, 0.003, 0.004, '#9fffc0'); });
    if (b) { p(L.liso, 0.016, T0 + 0.024, -0.022, 0.018, 0.003, 0.016, '#22282c'); p(L.cilM, 0.016, T0 + 0.03, -0.024, 0.007, 0.022, 0.007, '#22282c', 0, 0.4); p(L.emi, 0.016, T0 + 0.027, -0.018, 0.007, 0.002, 0.007, '#ffe7a8'); p(L.liso, 0.034, T0 + 0.024, -0.03, 0.014, 0.02, 0.012, '#4f7fb8'); p(L.emi, 0.034, T0 + 0.034, -0.0235, 0.01, 0.006, 0.001, '#4db4ff'); } else for (const x of [0.012, 0.026]) p(L.cilL, x, T0 + 0.024, -0.024, 0.008, 0.012, 0.008, '#c8bda4');
  },
};
// Piso y muros propios de algunos negocios; los demás llevan los de su sector.
const LOCAL = {
  Restaurante: ['#d8b48a', '#e39a6a'], Ferretería: ['#c9ccca', '#c9a24a'], Panadería: ['#ecd9b4', '#e8b56a'], Hotel: ['#b98a7a', '#e8d2b0'], Droguería: ['#e9eff1', '#cfe8d6'], Taller: ['#8f9496', '#8aa0ae'],
  Almacén: ['#e6dccb', '#d9c6e0'], Peluquería: ['#f0e2e6', '#f2b6c6'], Papelería: ['#dfe3e6', '#a9c8e6'], Confecciones: ['#c8c2cc', '#b9a3c9'], Alimentos: ['#dfe5e6', '#e0b58a'], Datos: ['#aab4bc', '#8fa6b8'], Laboratorio: ['#eef3f4', '#bfe0e6'],
};
const PIEL = ['#8d5a3b', '#a9714b', '#6f4530', '#c08a62'], PELO = ['#2a211c', '#3b2a20', '#1d1a18'], SIN = '#a59d8f';
// Lo fijo de un negocio: piso, muros bajos con la puerta frente a la entrada (o cerca, en el campo y la mina) y el equipo de cada puesto.
function planta(p, L, I, en) {
  const campo = I.sector === 'agro' || I.sector === 'mineria', acento = SECTORS[I.sector].color, [piso, pared] = LOCAL[I.tipo] ?? [], B = 4 * PASO, F = PASO;   // F: el borde entre lo cubierto y el patio
  if (I.sector === 'mineria') p(L.loteG, 0, 0.012, (F - B) / 2, LOTE, 0.002, B + F, PALETA.suelo.grava); else p(L.liso, 0, 0.012, (F - B) / 2, LOTE, 0.002, B + F, piso ?? (I.sector === 'agro' ? '#9c7a50' : I.sector === 'manufactura' ? '#b4b8ba' : '#e3dccd'));
  const puerta = en(I.entrada)[0], tramos = [[-B, puerta - PASO / 2], [puerta + PASO / 2, B]];
  p(L.liso, puerta, 0.0125, (F + B) / 2, 0.05, 0.002, B - F, '#cbbfa6');   // el camino de la entrada a la puerta
  if (campo) {
    const poste = (x, z) => p(L.met, x, 0.012, z, 0.007, 0.036, 0.007, MADERA), a = B - 0.004;
    for (let k = 0; k <= 8; k++) poste(-a + k * (a / 4), -a); for (let k = 1; k <= 5; k++) for (const x of [-a, a]) poste(x, -B + k * PASO);
    for (const y of [0.022, 0.036]) { p(L.met, 0, y, -a, 2 * a, 0.004, 0.004, MADERA); for (const x of [-a, a]) p(L.met, x, y, (F - B) / 2, 0.004, 0.004, B + F, MADERA); for (const [x0, x1] of tramos) p(L.met, (x0 + x1) / 2, y, F, x1 - x0, 0.004, 0.004, MADERA); }
  } else {
    const h = 0.05, g = 0.012, c = pared ?? (I.sector === 'manufactura' ? '#c98f6a' : I.sector === 'tecnologia' ? '#cfdbe4' : '#f2d9a8');
    const muro = (x, z, w, d, alto) => { p(L.lad, x, 0.012, z, w, alto, d, c); p(L.liso, x, 0.012 + alto, z, w + 0.004, 0.004, d + 0.004, acento); };
    muro(0, -B + g / 2, LOTE, g, h); for (const x of [-B + g / 2, B - g / 2]) muro(x, (F - B) / 2, g, B + F, h * 0.6); for (const [x0, x1] of tramos) muro((x0 + x1) / 2, F - g / 2, x1 - x0, g, h * 0.45);
  }
  for (const [k, u] of I.puestos.entries()) {
    const [x, z] = en(u.c), q = (lote, px, py, pz, w, hh, d, color, ry, rx, rz) => p(lote, x + px, py, z + pz, w, hh, d, color, ry, rx, rz);
    if (u.dano == null) { EQUIPO[I.tipo](q, L, u.equipo, acento, k); continue; }
    q(L.liso, 0, T0, -0.016, 0.092, 0.003, 0.06, '#5d544b'); q(L.liso, -0.01, T0 + 0.012, -0.022, 0.07, 0.006, 0.036, '#7d7367', 0.4, 0.4, 0.25); q(L.lad, 0.026, T0, -0.034, 0.02, 0.026, 0.02, LADRILLO, 0.7);
    for (let k = 0; k < 4; k++) q(L.liso, (hash(u.c, k, 71) - 0.5) * 0.08, T0, (hash(u.c, k, 72) - 0.7) * 0.05, 0.016, 0.012, 0.014, k % 2 ? LADRILLO : '#9a9086', hash(u.c, k, 73) * 3);
    q(L.conoM, 0.04, T0, 0.014, 0.018, 0.026, 0.018, '#ff9a4d');
  }
}
const ROPA = [ROJO, AMARILLO, '#3f9e5a', '#7a5cc0', '#e8743a', BLANCO, '#2f9c95', '#d65f8a'];
// Quien trabaja en el puesto. Camisa azul: tiene salud y pensión; gris: no. Gorra amarilla: se capacitó. Los mismos colores van en la leyenda de toque.js.
// Quien camina por el barrio trae su `camisa`: ahí el color no quiere decir nada.
function persona(g, L, u) {
  const h = (n) => hash(u.c, n, u.nombre.length), camisa = u.camisa ?? (u.formal ? AZUL : SIN), piel = PIEL[Math.floor(h(81) * PIEL.length)];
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

// Quién camina por un barrio: vecinos que salen de su casa hacia una obra que sirva a la gente, o a la calle de afuera, y vuelven. [{ u, via: [[x, z]…], talla }]
// INV: es dibujo: sale de hash (la misma gente cada vez) y no toca las reglas. Los niños van a la escuela, a la cancha o al parque.
const NINOS = ['escuela', 'cancha', 'parque', 'jardin'], METAS = [...NINOS, 'salud', 'tienda', 'mercado'];
function vecinosQueCaminan(I, t, en, n) {
  const T = I.tile, casas = I.casas.filter((c) => c.dano == null).sort((a, b) => hash(T.i, T.j, 900 + a.c) - hash(T.i, T.j, 900 + b.c)).slice(0, n), metas = I.obras.filter((o) => o.listaEn <= t && METAS.includes(o.tipo));
  return casas.flatMap((casa, k) => {
    const o = metas.length && k % 3 !== 2 ? metas[k % metas.length] : null, r = paseo(I, casa.c, o ? o.c : I.entrada);
    if (!r || r.length < 2) return [];
    const via = r.map((c) => en(c));
    via[0] = [(via[0][0] + via[1][0]) / 2, (via[0][1] + via[1][1]) / 2];   // sale de la puerta, no de adentro de la casa
    if (o) { const f = via.length - 1; via[f] = [(via[f][0] + via[f - 1][0]) / 2, (via[f][1] + via[f - 1][1]) / 2]; }
    else { const [x, z] = via.at(-1), B = 0.47, haciaX = Math.abs(x) > Math.abs(z), s = hash(T.i, T.j, 950 + k) < 0.5 ? -1 : 1, X = haciaX ? Math.sign(x) * B : x, Z = haciaX ? z : Math.sign(z) * B; via.push([X, Z], haciaX ? [X, s * B] : [s * B, Z]); }   // sigue por el andén hasta la esquina
    return [{ u: { c: casa.c, nombre: casa.nombre, camisa: ROPA[Math.floor(hash(T.i, T.j, 960 + casa.c) * ROPA.length)] }, via, talla: o && NINOS.includes(o.tipo) && k % 2 === 0 ? 0.85 : 1.2 }];
  });
}
const PAUSA = 2.5, ANDAR = 0.055;   // segundos en cada punta; baldosas por segundo
// Dónde va: [x, z, hacia dónde mira, si está andando]. Va y vuelve por la misma vía.
function alAndar(v, seg) {
  const tramo = v.largo / ANDAR, ciclo = 2 * (tramo + PAUSA), a = (seg + v.f * ciclo) % ciclo, vuelta = a > tramo + PAUSA, s = Math.min(tramo, vuelta ? a - tramo - PAUSA : a), anda = s < tramo;
  let d = (vuelta ? tramo - s : s) * ANDAR, k = 0;
  while (k < v.pasos.length - 1 && d > v.pasos[k]) d -= v.pasos[k++];
  const [x0, z0] = v.via[k], [x1, z1] = v.via[k + 1], q = Math.min(1, d / v.pasos[k]);
  return [x0 + (x1 - x0) * q, z0 + (z1 - z0) * q, Math.atan2(x1 - x0, z1 - z0) + (vuelta ? Math.PI : 0), anda];
}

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
  const soltar = (o) => { for (const { g } of [o, ...o.gente, ...o.andan]) { olvidar(R, g); g.quitar(); } };
  const seMira = (T) => T.idx === mirada?.idx;
  const aLaVista = (T) => mirada && Math.max(Math.abs(T.i - mirada.i), Math.abs(T.j - mirada.j)) <= 1;   // la que se mira y las ocho de al lado: ahí camina la gente
  const firmaDe = (I, t, paro) => [I.tile.idx, seMira(I.tile), aLaVista(I.tile), seMira(I.tile) && tubos && [...I.tubo].join(), paro, I.casas.map((h) => `${+h.informal}${+(h.dano != null)}`).join(''), [...I.calle].join(), I.obras.map((o) => `${o.tipo}${o.c}${o.listaEn <= t}`).join(), I.puestos?.map((u) => `${+u.equipo}${+u.capaz}${+u.formal}${+(u.dano != null)}${u.nombre}`).join()].join('|');

  function levantar(I, t, paro, firma, nace) {
    const T = I.tile, o = { firma, x: T.i - MEDIO, z: T.j - MEDIO, y: relieve.alturaLote(T), nace, gente: [], andan: [] };
    const g = o.g = kit.grupo(base(o, 1)), h = (n, k) => hash(T.i, T.j, n + k);
    const p = (lote, x, y, z, w, hh, d, color, ry = 0, rx = 0, rz = 0) => g.pieza(lote, x, y, z, w, hh, d, color, ry, rx, rz);
    const en = (c, ancho = 1) => { const q = posDe(T, c, ancho); return [q.i - T.i, q.j - T.j]; };
    const ranchos = I.casas.filter((k) => k.informal).length > I.casas.length / 2;
    p(L.tal, 0, -0.3, 0, LOTE * 1.1, 0.304, LOTE * 1.1, ranchos ? '#8a6f50' : '#8c867a');
    if (!I.casas.length) p(L.liso, 0, 0, 0, LOTE, 0.012, LOTE, '#7fa056');
    else p(ranchos ? L.loteI : L.loteF, 0, 0, 0, LOTE, 0.012, LOTE, SUELO[zonaDe(T)][ranchos ? 0 : 1]);
    if (I.puestos) {
      planta(p, L, I, en);
      for (const u of I.puestos) { const [x, z] = en(u.c), g = kit.grupo(base(o, 1)); persona(g, L, u); registrar(R, g, T.idx); o.gente.push({ g, x: o.x + x, z: o.z + z + 0.032, f: hash(u.c, 91, I.id) * 6.3 }); }
    }
    if (aLaVista(T) && I.casas.length) for (const v of vecinosQueCaminan(I, t, en, seMira(T) ? 7 : 3)) {
      const g = kit.grupo(base(o, 1)), pasos = v.via.slice(1).map(([x, z], k) => Math.max(1e-4, Math.hypot(x - v.via[k][0], z - v.via[k][1])));
      persona(g, L, v.u); registrar(R, g, T.idx); o.andan.push({ ...v, g, pasos, largo: pasos.reduce((a, b) => a + b, 0), f: hash(T.i, T.j, 970 + v.u.c) });
    }
    for (const c of I.calle) {
      const [x, z] = en(c);
      p(L.liso, x, 0.012, z, PASO, 0.004, PASO, ASFALTO);
      if (seMira(T)) for (const v of vecinos(c)) if (v > c && I.calle.has(v)) { const [a, b] = en(v), lado = a !== x; p(L.liso, (x + a) / 2, 0.016, (z + b) / 2, lado ? 0.045 : 0.006, 0.001, lado ? 0.006 : 0.045, AMARILLO); }
    }
    for (const casa of I.casas) {
      const [x, z] = en(casa.c), c = casa.c;
      if (casa.dano != null) {   // sin techo, un muro en pie y el resto en el suelo
        const muroC = casa.informal ? MUROS_RANCHO[Math.floor(h(600, c) * MUROS_RANCHO.length)] : PASTEL[Math.floor(h(600, c) * PASTEL.length)], techo = casa.informal ? PALETA.suelo.zinc : PALETA.suelo.teja;
        p(L.liso, x, T0, z, 0.094, 0.005, 0.094, '#6f6459'); p(L.lad, x, T0, z - 0.036, 0.084, PISO * 0.8, 0.01, muroC); p(L.lad, x - 0.036, T0, z, 0.01, PISO * 0.45, 0.07, muroC);
        p(L.liso, x + 0.012, T0 + 0.012, z + 0.012, 0.08, 0.005, 0.06, techo, 0.5, 0.35, 0.2);
        for (let n = 0; n < 4; n++) p(L.liso, x + (h(510 + n, c) - 0.5) * 0.08, T0, z + (h(520 + n, c) - 0.3) * 0.06, 0.018, 0.012, 0.014, n % 2 ? muroC : '#9a9086', h(530 + n, c) * 3);
      } else ponerCasa(pintor(g, x, T0, z, h(400, c) < 0.5 ? 1 : 0), L, casaDe(T, c, casa.informal), (n) => h(1300 + 100 * n, c), aLaVista(T), paro ? (q) => q.lote.color(q.id, q.color.copy(colorConBanderas(q.color, { oscura: true }))) : null);
    }
    for (const b of I.obras) {
      const a = CHICAS[b.tipo].ancho, [x, z] = en(b.c, a), q = (lote, px, py, pz, w, hh, d, color, ry, rx) => p(lote, x + px, py, z + pz, w, hh, d, color, ry, rx);
      if (b.listaEn > t) { enObra(q, L, a); continue; }
      const zona = zonaDe(T), alza = EN_ALTO.has(b.tipo) && (zona === 'pacifico' || zona === 'amazonia') ? 0.014 : 0;   // donde llueve casi todos los días, sobre una plataforma
      if (alza) { q(L.liso, 0, T0, 0, a * PASO * 0.86, alza, a * PASO * 0.86, '#4a4038'); q(L.liso, 0, T0 + alza - 0.003, 0, a * PASO * 0.98, 0.003, a * PASO * 0.98, '#b08a56'); }
      DIBUJO[b.tipo]((lote, px, py, ...r) => q(lote, px, py + alza, ...r), L, zona);
    }
    if (seMira(T) && tubos) {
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
      if (tile?.idx === mirada?.idx && conTubos === tubos && I === negocio) return;
      mirada = tile ?? null; tubos = conTubos; negocio = I;
      ctx.servicios.edificios?.ocultar(I ? tile.idx : null);
      ctx.servicios.vegetacion?.despejar(tile);   // un árbol de la baldosa de al lado tapaba el patio
      rejilla.visible = !!tile;
      if (tile) rejilla.position.set(tile.i - MEDIO, relieve.alturaLote(tile) + 0.0185, tile.j - MEDIO);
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
        for (const v of o.andan) {
          const [x, z, giro, anda] = alAndar(v, cuadro.t);
          v.g.ponerBase(_m.compose(_v.set(o.x + x, o.y + T0 + 0.004 + (anda ? Math.abs(Math.sin(cuadro.t * 9 + v.f * 6)) * 0.002 : 0), o.z + z), _q.setFromAxisAngle(EJE_Y, giro), _s.setScalar(v.talla)));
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
