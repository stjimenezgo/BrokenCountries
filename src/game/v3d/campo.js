// El campo (game/campo.js): lo que se siembra, se cría o se saca en cada baldosa que no es ciudad, con lo que le puso quien juega.
// INV: el contenido sale de cambios.oc.campo (idx → { tile, uso, … }); solo se vuelve a dibujar la baldosa cuyo estado cambió (firma).
// INV: el suelo son parcelas que siguen la malla del relieve (una sola malla, material mats.campo) y cada mata se apoya en su propia cota; las casas y las máquinas, en la más alta de su huella.
// INV: las piezas van en los lotes de ciudad(ctx) y se registran: el clic sobre una mata da su baldosa sin código aparte.
import * as THREE from 'three';
import { MEDIO, clamp, facil, hash } from './comun.js';
import { ciudad, registrar, olvidar } from './materiales.js';
import { arbolDe, pintor, ponerCasa } from './casas.js';
import { zonaDe } from '../clima.js';

const Q = Math.PI / 2, MS = 900, ANCHO = 0.94;
const BLANCO = '#f2f4f5', MADERA = '#7a5236', AMARILLO = '#f2b01e', GRIS = '#8c9096', ROJO = '#c8402f', AZUL = '#2f6fd0', OSCURO = '#2b3036';
const CASA = { caribe: 'corredor', antioquia: 'cafetera', andina: 'tapia', santanderes: 'tapia', pacifico: 'pilotes', llanos: 'hato', amazonia: 'tambo' };

// Suelo de cada uso: [colores de las parcelas, modo]. Modo (aSurco en mats.campo): 'surcos', 'liso' o 'agua' (surcos sobre agua).
const SUELO = {
  cafe: [['#3a6b2a', '#447530'], 'surcos'], banano: [['#5a8a34', '#629238'], 'surcos'], cana: [['#8fb84a', '#9cc256'], 'surcos'], papa: [['#4f8a36', '#5f9a3e', '#8a7a4a'], 'surcos'], flores: [['#7f9a4a'], 'liso'],
  arroz: [['#8fc23e', '#a6cf4c', '#c9cf58'], 'agua'], palma: [['#6f8f3a'], 'liso'], cacao: [['#5a5a2c'], 'liso'], pina: [['#a8a04a', '#97a04e'], 'surcos'], maiz: [['#a8b04a', '#5f8f3a'], 'surcos'],
  ganado: [['#9aae4a', '#a6b656'], 'liso'], leche: [['#5f9e3f', '#6aa848'], 'liso'], cabras: [['#c2a86a'], 'liso'],
  petroleo: [['#c2a678'], 'liso'], carbon: [['#4a4642'], 'liso'], oro: [['#b98a56'], 'liso'], esmeraldas: [['#8f9a5a'], 'liso'], sal: [['#e9e2d6'], 'liso'],
  minailegal: [['#a8783f', '#98693a'], 'liso'], coca: [['#7fae34', '#8cba3c'], 'surcos'],
};
const MODO = { surcos: 0, liso: 4, agua: 5 };

// Cada dibujo recibe k: { L, h(n), n(x) cuántas matas (menos en el celular), en(…) pieza apoyada en su cota, sitio(x, z, radio, giro) → p de un conjunto, arbol(x, z, alto, n), casa(x, z, escala, tipo), zona, c }.
const malla = (k, n, paso, f, salvo) => { for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const x = (a - (n - 1) / 2) * paso, z = (b - (n - 1) / 2) * paso; if (!salvo?.(x, z)) f(x, z, a * n + b); } };
const esquina = (x, z) => x < -0.08 && z < -0.08;   // la casa va atrás: no tapa el cultivo desde la cámara de siempre
const vaca = (k, x, z, n, color, a = 1) => { const r = k.h(n) * 6, p = k.sitio(x, z, 0, r / Q); p(k.L.liso, 0, 0.016 * a, 0, 0.046 * a, 0.022 * a, 0.02 * a, color); p(k.L.liso, 0.029 * a, 0.027 * a, 0, 0.016 * a, 0.014 * a, 0.013 * a, color); if (!k.pocas) p(k.L.liso, 0, 0, 0, 0.036 * a, 0.017 * a, 0.014 * a, '#4a4038'); };
function corral(k, x, z, w, d) {
  const p = k.sitio(x, z, w / 2);
  for (const s of [-1, 1]) { for (const q of [-1, 0, 1]) p(k.L.met, s * w / 2, 0, q * d / 2, 0.008, 0.04, 0.008, MADERA); for (const y of [0.016, 0.032]) { p(k.L.met, s * w / 2, y, 0, 0.005, 0.005, d, '#a98a62'); p(k.L.met, 0, y, s * d / 2, w, 0.005, 0.005, '#a98a62'); } }
}
function excavadora(k, x, z, giro, color = AMARILLO) {
  const p = k.sitio(x, z, 0.05, giro), { L } = k;
  p(L.met, 0, 0, 0, 0.1, 0.02, 0.07, '#2f3336'); p(L.liso, 0, 0.02, 0, 0.076, 0.034, 0.062, color); p(L.liso, 0.02, 0.054, 0.012, 0.034, 0.028, 0.034, OSCURO);
  p(L.met, -0.075, 0.075, 0, 0.1, 0.014, 0.014, color, 0, 0, -0.6); p(L.met, -0.145, 0.04, 0, 0.09, 0.012, 0.012, color, 0, 0, 0.9); p(L.met, -0.165, 0.004, 0, 0.03, 0.03, 0.036, '#3a3f44');
}
function volqueta(k, x, z, giro) { const p = k.sitio(x, z, 0.05, giro), { L } = k; p(L.met, 0, 0, 0, 0.13, 0.014, 0.05, '#23262a'); p(L.liso, -0.018, 0.014, 0, 0.088, 0.036, 0.054, AMARILLO); p(L.liso, 0.05, 0.014, 0, 0.032, 0.042, 0.05, BLANCO); }
const mineral = (k) => {   // caseta y tanque de una mina con permiso
  const p = k.sitio(-0.3, -0.3, 0.08), { L } = k; p(L.fach, 0, 0, 0, 0.18, 0.045, 0.12, '#dfe3e2'); p(L.zincC, 0, 0.044, 0, 0.2, 0.007, 0.14, '#5f7f70');
};

const DIBUJO = {
  cafe(k) {
    malla(k, k.n(6), 0.9 / k.n(6), (x, z, n) => { k.en(k.L.copa, x, -0.006, z, 0.085, 0.07 + 0.02 * k.h(n), 0.085, n % 3 ? '#2f6b2c' : '#3b7a33'); if (n % 5 === 0) k.en(k.L.copa, x + 0.02, 0.03, z + 0.02, 0.022, 0.02, 0.022, '#c8322f'); }, esquina);
    k.casa(-0.27, -0.27, 1.9); k.arbol(0.12, -0.32, 0.26, 41); k.arbol(0.34, 0.2, 0.24, 42); k.arbol(-0.3, 0.26, 0.24, 43);
  },
  banano(k) {
    malla(k, k.n(5), 0.9 / k.n(5), (x, z, n) => { const y = 0.075 + 0.02 * k.h(n); k.en(k.L.met, x, 0, z, 0.013, y, 0.013, '#7f8f4a'); for (const g of [0, 1]) k.en(k.L.copa, x, y - 0.012, z, 0.15, 0.022, 0.036, g ? '#7cc24a' : '#69b03e', k.h(n + 9) * 6 + g * Q); if (n % 3 === 0) k.en(k.L.liso, x + 0.014, y - 0.03, z + 0.014, 0.014, 0.024, 0.014, '#d9cf3a'); }, esquina);
    const p = k.sitio(-0.27, -0.27, 0.1); p(k.L.liso, 0, 0, 0, 0.2, 0.05, 0.16, '#e9e4d2'); p(k.L.zincA, 0, 0.05, 0, 0.18, 0.04, 0.22, '#5f8f7a', Q); for (const x of [-0.05, 0.03]) p(k.L.liso, x, 0, 0.11, 0.05, 0.03, 0.036, '#c9a35f');
  },
  cana(k) {
    const n = k.n(8); for (let a = 0; a < n; a++) for (let b = 0; b < 4; b++) { const x = (a - (n - 1) / 2) * (0.9 / n), z = (b - 1.5) * 0.23; if (esquina(x, z)) continue; k.en(k.L.liso, x, 0, z, 0.058, 0.085 + 0.03 * k.h(a * 4 + b), 0.215, (a + b) % 3 ? '#9ccb52' : '#b3d667'); }
    const p = k.sitio(-0.27, -0.27, 0.12); p(k.L.lad, 0, 0, 0, 0.2, 0.06, 0.14, '#b5714a'); p(k.L.zincA, 0, 0.06, 0, 0.16, 0.045, 0.22, '#8f9aa1', Q); p(k.L.lad, 0.07, 0, -0.07, 0.032, 0.21, 0.032, '#a9533a');
  },
  papa(k) {
    malla(k, k.n(6), 0.9 / k.n(6), (x, z, n) => { if (k.h(n) < 0.75) k.en(k.L.copa, x, -0.008, z, 0.09, 0.04, 0.07, n % 4 ? '#4f8f3a' : '#6aa84c'); if (n % 6 === 0) k.en(k.L.copa, x, 0.024, z, 0.018, 0.012, 0.018, '#e9dff2'); }, esquina);
    k.casa(-0.26, -0.28, 1.9); const p = k.sitio(-0.08, -0.32, 0.05); for (let i = 0; i < 5; i++) p(k.L.liso, (i % 3) * 0.035 - 0.03, i > 2 ? 0.026 : 0, 0, 0.03, 0.028, 0.045, '#c9a673'); k.arbol(0.36, -0.34, 0.24, 41);
  },
  flores(k) {
    const T = ['#e0507a', '#f2c23a', '#d8322f', '#e889b8', '#f4f1ea'];
    for (let i = 0; i < 3; i++) { const p = k.sitio(0.02, -0.31 + i * 0.3, 0.3); p(k.L.liso, 0, 0, 0, 0.74, 0.055, 0.17, '#e6efe9'); p(k.L.zincA, 0, 0.055, 0, 0.19, 0.045, 0.76, '#f6faf6', Q); for (let j = 0; j < 6; j++) p(k.L.liso, -0.31 + j * 0.124, 0, 0.13, 0.1, 0.022, 0.05, T[(i + j) % 5]); }
  },
  arroz(k) {
    for (const s of [-0.155, 0.155]) { for (let j = 0; j < 5; j++) { k.en(k.L.liso, s, 0, (j - 2) * 0.18, 0.018, 0.014, 0.182, '#8a6a42'); k.en(k.L.liso, (j - 2) * 0.18, 0, s, 0.182, 0.014, 0.018, '#8a6a42'); } }
    malla(k, 4, 0.22, (x, z, n) => { if (k.h(n) < 0.4) { k.en(k.L.liso, x, 0.012, z, 0.012, 0.018, 0.008, BLANCO); k.en(k.L.met, x, 0, z, 0.003, 0.014, 0.003, '#4a4038'); } });
    const p = k.sitio(0.3, 0.02, 0.05); p(k.L.liso, 0, 0.018, 0, 0.09, 0.05, 0.07, ROJO); p(k.L.liso, 0.01, 0.068, 0, 0.04, 0.024, 0.05, OSCURO); p(k.L.liso, -0.062, 0.006, 0, 0.026, 0.028, 0.13, '#e9c23a');
  },
  palma(k) {
    malla(k, k.n(5), 0.9 / k.n(5), (x, z, n) => { const y = 0.09 + 0.02 * k.h(n); k.en(k.L.met, x, 0, z, 0.022, y, 0.022, '#6f5638'); for (let g = 0; g < 3; g++) k.en(k.L.copa, x, y - 0.012, z, 0.17, 0.034, 0.04, '#3f7f35', k.h(n + 9) * 6 + g * 1.05); if (n % 2) k.en(k.L.copa, x, y - 0.024, z, 0.036, 0.024, 0.036, '#d9622b'); });
  },
  cacao(k) {
    malla(k, k.n(5), 0.9 / k.n(5), (x, z, n) => { k.en(k.L.met, x, 0, z, 0.012, 0.05, 0.012, '#5a4330'); k.en(k.L.copa, x, 0.03, z, 0.13, 0.075, 0.13, n % 3 ? '#4f7a34' : '#6b7a34'); if (n % 2) k.en(k.L.liso, x + 0.03, 0.026, z + 0.03, 0.014, 0.024, 0.014, n % 4 === 1 ? '#d9822b' : '#b0452e'); }, esquina);
    k.casa(-0.27, -0.27, 1.9); k.arbol(0.1, -0.3, 0.32, 41); k.arbol(0.32, 0.16, 0.34, 42);
    const p = k.sitio(-0.3, 0.02, 0.05); p(k.L.liso, 0, 0.012, 0, 0.12, 0.006, 0.09, '#8a4a2c'); p(k.L.liso, 0, 0, 0, 0.13, 0.012, 0.1, '#c9a673');   // el secadero
  },
  pina(k) {
    malla(k, k.n(7), 0.9 / k.n(7), (x, z, n) => { k.en(k.L.copa, x, -0.006, z, 0.07, 0.034, 0.07, '#8aa86a'); if (n % 3 === 0) { k.en(k.L.liso, x, 0.02, z, 0.02, 0.028, 0.02, '#e0a030'); k.en(k.L.copa, x, 0.046, z, 0.022, 0.018, 0.022, '#5f8f4a'); } }, esquina);
    k.casa(-0.27, -0.27, 1.9);
  },
  maiz(k) {
    const n = k.n(7); for (let a = 0; a < n; a++) for (let b = 0; b < 4; b++) { const x = (a - (n - 1) / 2) * (0.9 / n), z = (b - 1.5) * 0.23; if (esquina(x, z)) continue; const y = 0.06 + 0.02 * k.h(a * 4 + b); k.en(k.L.liso, x, 0, z, 0.03, y, 0.2, '#7fa83a'); k.en(k.L.liso, x, y, z, 0.022, 0.014, 0.18, '#e6c65a'); }
    k.casa(-0.27, -0.27, 1.9, 'palma'); k.arbol(0.36, -0.36, 0.26, 41);
  },
  ganado(k) {
    const C = ['#f1ece0', '#e4dccb', '#c9a27a', '#8a5a3c', '#f1ece0', '#d9cdb8']; for (let i = 0; i < 8; i++) vaca(k, (k.h(i) - 0.5) * 0.74, (k.h(i + 20) - 0.5) * 0.74, i + 40, C[i % 6], 1.5);
    cercas(k); k.arbol(-0.32, -0.3, 0.3, 41); k.arbol(0.3, 0.32, 0.24, 42); if (k.h(3) < 0.5) k.casa(-0.12, -0.32, 1.9);
    k.en(k.L.cilL, 0.24, 0, -0.26, 0.1, 0.016, 0.1, '#cfd6d9'); k.en(k.L.cilL, 0.24, 0.015, -0.26, 0.085, 0.003, 0.085, '#4aa3cf');
  },
  leche(k) {
    for (let i = 0; i < 7; i++) vaca(k, (k.h(i) - 0.5) * 0.66 + 0.06, (k.h(i + 20) - 0.5) * 0.66 + 0.06, i + 40, i % 3 ? BLANCO : '#2f2f33', 1.5);
    cercas(k); k.casa(-0.28, -0.3, 1.9); const p = k.sitio(-0.06, -0.32, 0.08); p(k.L.liso, 0, 0, 0, 0.16, 0.045, 0.09, '#b5452e'); p(k.L.zincA, 0, 0.045, 0, 0.11, 0.035, 0.18, '#8f9aa1', Q); for (const x of [-0.04, 0, 0.04]) p(k.L.cilM, x, 0, 0.07, 0.022, 0.03, 0.022, '#dfe5e8'); k.arbol(0.34, -0.34, 0.24, 41);
  },
  cabras(k) {
    for (let i = 0; i < 10; i++) vaca(k, (k.h(i) - 0.5) * 0.72, (k.h(i + 20) - 0.5) * 0.72, i + 40, ['#e9dcc0', '#8a6a4a', '#f4efe4', '#5a4636'][i % 4], 0.95);
    corral(k, -0.24, -0.24, 0.26, 0.22); for (let i = 0; i < 4; i++) k.arbol((k.h(i + 60) - 0.5) * 0.8, (k.h(i + 70) - 0.5) * 0.8, 0.15, 41 + i); k.casa(0.3, -0.32, 1.7, 'adobe');
  },
  petroleo(k) {
    const { L } = k;
    for (const [x, z] of [[-0.2, 0.2], [0.14, 0.26]]) { const p = k.sitio(x, z, 0.1); p(L.met, 0, 0, 0, 0.24, 0.014, 0.08, '#555b61'); for (const s of [-0.018, 0.018]) p(L.met, 0, 0.014, s, 0.012, 0.12, 0.012, '#d9a22b', 0, 0, -0.12); p(L.met, 0.08, 0.014, 0, 0.04, 0.04, 0.05, '#3a3f44'); k.balancin(x, z, 0.135); }
    const t = k.sitio(0.24, -0.24, 0.14); for (const [x, z] of [[-0.08, 0], [0.08, 0], [0, -0.13]]) { t(L.cilM, x, 0, z, 0.13, 0.12, 0.13, '#e8e8e4'); t(L.cilM, x, 0.12, z, 0.132, 0.01, 0.132, '#b5452e'); }
    mineral(k); const a = k.sitio(-0.02, -0.34, 0.03); a(L.met, 0, 0, 0, 0.01, 0.24, 0.01, GRIS); a(L.emi, 0, 0.24, 0, 0.026, 0.05, 0.026, '#ff9a3c');
    for (let i = 0; i < 4; i++) k.en(L.met, 0.08, 0.012, -0.12 + i * 0.1, 0.012, 0.012, 0.104, '#6b7177');
  },
  carbon(k) {
    const { L } = k, N = ['#2b2b2d', '#353537', '#232325'];
    for (const [x, z, w, d] of [[-0.14, 0.1, 0.44, 0.34], [-0.16, 0.08, 0.3, 0.22]]) { const p = k.sitio(x, z, 0); p(L.tal, 0, w > 0.4 ? -0.02 : 0.03, 0, w, 0.06, d, N[w > 0.4 ? 1 : 0]); }
    for (const [x, z, a] of [[0.24, 0.24, 0.24], [0.06, 0.34, 0.16], [0.36, 0.06, 0.15]]) k.en(L.conoM, x, -0.01, z, a, a * 0.55, a, N[2]);
    excavadora(k, 0.02, -0.12, 0.6); volqueta(k, 0.26, -0.1, 1); mineral(k);
    for (let i = 0; i < 6; i++) { k.en(L.met, -0.36 + i * 0.145, 0.002, -0.42, 0.146, 0.01, 0.05, '#5a4a3c'); if (i < 5) { k.en(L.liso, -0.33 + i * 0.145, 0.014, -0.42, 0.125, 0.04, 0.05, i ? '#7a3a2c' : '#e2b23a'); if (i) k.en(L.liso, -0.33 + i * 0.145, 0.05, -0.42, 0.108, 0.012, 0.036, N[2]); } }
  },
  oro(k) {
    const { L } = k; mineral(k);
    for (const [x, z, w, y] of [[0.16, -0.18, 0.44, -0.01], [0.2, -0.22, 0.3, 0.04]]) k.sitio(x, z, 0)(L.tal, 0, y, 0, w, 0.06, w * 0.8, y > 0 ? '#c99a5c' : '#a8783f');
    const b = k.sitio(0.08, 0, 0.02); b(L.liso, 0, 0, 0, 0.08, 0.07, 0.05, '#4a3a2c'); b(L.liso, 0, 0, 0.026, 0.05, 0.05, 0.004, '#15110d');
    const p = k.sitio(-0.2, 0.22, 0.14); p(L.cilL, 0, 0, 0, 0.3, 0.03, 0.3, '#cfd6d9'); p(L.cilL, 0, 0.029, 0, 0.27, 0.004, 0.27, '#4aa3b8'); volqueta(k, 0.24, 0.26, 0); k.en(L.conoM, 0.06, 0, 0.3, 0.12, 0.06, 0.12, '#e0b04a');
  },
  esmeraldas(k) {
    const { L } = k; mineral(k);
    for (const [x, z, w, y, c] of [[0.1, -0.12, 0.56, -0.02, '#6f7f4a'], [0.12, -0.16, 0.42, 0.04, '#7f8a54'], [0.12, -0.18, 0.26, 0.1, '#8f9564']]) k.sitio(x, z, 0)(L.tal, 0, y, 0, w, 0.07, w * 0.8, c);
    const b = k.sitio(0.1, 0.12, 0.03); b(L.liso, 0, 0, 0, 0.12, 0.09, 0.05, MADERA); b(L.liso, 0, 0, 0.026, 0.08, 0.07, 0.004, '#15110d'); for (let i = 0; i < 5; i++) b(L.met, 0, 0, 0.05 + i * 0.045, 0.06, 0.005, 0.01, '#5a4a3c'); b(L.liso, 0, 0.01, 0.17, 0.05, 0.03, 0.06, GRIS);
    for (let i = 0; i < 7; i++) k.en(L.pri, 0.26 + (k.h(i) - 0.5) * 0.2, 0, 0.26 + (k.h(i + 9) - 0.5) * 0.18, 0.022, 0.04 + 0.03 * k.h(i + 5), 0.022, '#1fb56a', k.h(i) * 3);
  },
  sal(k) {
    const { L } = k, C = ['#e8a6b4', '#f0c4c8', '#bfe0e6', '#d98fa6'];
    malla(k, 3, 0.29, (x, z, n) => { const p = k.sitio(x, z, 0.14); p(L.liso, 0, 0, 0, 0.27, 0.014, 0.27, '#f4efe6'); p(L.liso, 0, 0.0125, 0, 0.24, 0.004, 0.24, C[n % 4]); }, (x, z) => x > 0.1 && z < -0.1);
    for (const [x, z, a] of [[0.24, -0.3, 0.16], [0.36, -0.2, 0.12], [0.18, -0.18, 0.1]]) k.en(L.conoM, x, 0, z, a, a * 0.6, a, '#ffffff');
  },
  minailegal(k) {
    const { L } = k, A = ['#8a7a4a', '#5f8a7a', '#9a7a42'];
    [[-0.18, 0.18, 0.34], [0.22, 0.24, 0.26], [0.2, -0.16, 0.3], [-0.26, -0.18, 0.2]].forEach(([x, z, a], i) => { const p = k.sitio(x, z, a / 2); p(L.cilL, 0, 0, 0, a * 1.12, 0.014, a * 1.12, '#7f5a30'); p(L.cilL, 0, 0.0125, 0, a, 0.004, a, A[i % 3]); });
    const d = k.sitio(-0.18, 0.18, 0.17, 0.3); for (const s of [-0.03, 0.03]) d(L.cilM, 0, 0.014, s, 0.02, 0.18, 0.02, '#3a6fa8', 0, 0, Q); d(L.liso, 0, 0.03, 0, 0.17, 0.006, 0.09, '#8f7046'); d(L.met, 0.03, 0.036, 0, 0.05, 0.03, 0.05, '#b5452e'); d(L.zincC, 0, 0.09, 0, 0.17, 0.005, 0.1, GRIS); for (const x of [-0.075, 0.075]) for (const s of [-0.04, 0.04]) d(L.met, x, 0.034, s, 0.005, 0.058, 0.005, MADERA); d(L.met, -0.13, 0.03, 0, 0.14, 0.012, 0.012, '#2b3036', 0, 0, 0.35);
    excavadora(k, 0.06, -0.02, 2.4); for (const [x, z, c] of [[-0.06, -0.34, '#2f6fd0'], [0.1, -0.38, '#1f1f22']]) { const p = k.sitio(x, z, 0.05); p(L.zincA, 0, 0.034, 0, 0.12, 0.04, 0.12, c); for (const a of [-0.05, 0.05]) for (const b of [-0.05, 0.05]) p(L.met, a, 0, b, 0.005, 0.04, 0.005, MADERA); }
    for (let i = 0; i < 5; i++) k.en(L.conoM, (k.h(i) - 0.5) * 0.8, -0.005, (k.h(i + 9) - 0.5) * 0.8, 0.1, 0.05, 0.1, i % 2 ? '#b98a50' : '#9a6b36'); for (const x of [0.32, 0.37]) k.en(L.cilM, x, 0, 0.02, 0.034, 0.045, 0.034, '#2f6fa3');
  },
  coca(k) {
    malla(k, k.n(7), 0.88 / k.n(7), (x, z, n) => { if (k.h(n + 100) < 0.86) k.en(k.L.copa, x + (k.h(n) - 0.5) * 0.03, -0.004, z, 0.07, 0.062 + 0.02 * k.h(n + 3), 0.07, n % 3 ? '#8ccf2f' : '#a3dc46'); }, (x, z) => x > 0.08 && z < -0.08);
    const { L } = k, p = k.sitio(0.26, -0.26, 0.09);   // la cocina: plástico negro sobre palos, canecas y una fogata
    for (const x of [-0.08, 0.08]) for (const z of [-0.06, 0.06]) p(L.met, x, 0, z, 0.007, 0.06, 0.007, MADERA); p(L.zincA, 0, 0.056, 0, 0.16, 0.035, 0.2, '#26282b', Q); for (const [x, z, c] of [[-0.04, 0.02, '#2f6fd0'], [0, 0.03, '#2f6fd0'], [0.045, 0.01, ROJO]]) p(L.cilM, x, 0, z, 0.032, 0.042, 0.032, c); p(L.emi, 0.02, 0, 0.09, 0.022, 0.014, 0.022, '#ff8a3c');
    k.arbol(-0.4, -0.4, 0.24, 41); k.arbol(0.4, 0.38, 0.24, 42); k.arbol(0.42, -0.04, 0.22, 43);
  },
};
function cercas(k) { for (const s of [-1, 1]) for (let i = -2; i <= 2; i++) { k.en(k.L.met, s * 0.46, 0, i * 0.23, 0.009, 0.045, 0.009, MADERA); k.en(k.L.met, i * 0.23, 0, s * 0.46, 0.009, 0.045, 0.009, MADERA); if (i < 2) { k.en(k.L.met, s * 0.46, 0.03, i * 0.23 + 0.115, 0.004, 0.004, 0.23, '#b89a70'); k.en(k.L.met, i * 0.23 + 0.115, 0.03, s * 0.46, 0.23, 0.004, 0.004, '#b89a70'); } } }

// Lo que le puso quien juega, encima del dibujo de su uso.
function encima(k) {
  const { c, L } = k;
  if (c.obra) { const p = k.sitio(0.3, 0.32, 0.07); p(L.liso, 0, 0, 0, 0.14, 0.04, 0.1, BLANCO); p(L.zincA, 0, 0.04, 0, 0.12, 0.05, 0.16, '#ffffff', Q); p(L.met, 0.1, 0, 0, 0.008, 0.2, 0.008, GRIS); p(L.emi, 0.075, 0.15, 0, 0.05, 0.036, 0.004, '#ffc23d'); }
  if (c.asistido) { const p = k.sitio(0.32, 0.3, 0.06); p(L.liso, 0, 0.014, 0, 0.1, 0.034, 0.05, '#2f8f4a'); p(L.liso, -0.018, 0.048, 0, 0.044, 0.03, 0.046, '#2b3440'); p(L.liso, 0.074, 0.004, 0, 0.026, 0.03, 0.13, '#e9c23a'); for (const s of [-0.03, 0.03]) p(L.cilL, -0.03, 0.024, s, 0.048, 0.012, 0.048, OSCURO, 0, Q); }   // tractor
  if (c.vacuna >= k.t) { corral(k, 0.28, 0.28, 0.24, 0.2); const p = k.sitio(0.06, 0.38, 0.05); p(L.liso, 0, 0.008, 0, 0.1, 0.034, 0.05, BLANCO); p(L.liso, 0.012, 0.042, 0, 0.05, 0.022, 0.046, '#2b3440'); p(L.emi, 0, 0.064, 0, 0.03, 0.004, 0.012, '#2fbf6b'); p(L.emi, 0, 0.064, 0, 0.012, 0.0045, 0.03, '#2fbf6b'); }
  if (c.agua) { const p = k.sitio(0.36, 0.38, 0.06); p(L.cilL, 0, 0, 0, 0.14, 0.05, 0.14, '#e8eef0'); p(L.cilL, 0, 0.049, 0, 0.12, 0.004, 0.12, '#3aa7d8'); }
  if (c.guarda) { const p = k.sitio(0, 0, 0.08); k.casa(0, 0, 2, 'guadua'); p(L.met, 0.13, 0, 0.02, 0.008, 0.24, 0.008, GRIS); p(L.ban, 0.134, 0.17, 0.02, 0.12, 0.07, 1, '#2f8f4a'); }
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
const EJE_Z = new THREE.Vector3(0, 0, 1);

// Lo que recibe un dibujo para poner sus piezas en el Grupo `g`, puesto en el centro de la baldosa (i, j). También dibuja con él las fincas de los vecinos (vecinos.js).
export function pincel(L, relieve, g, i, j, zona, pocas) {
  const x = i - MEDIO, z = j - MEDIO, y = relieve.alturaEn(x, z), cota = (a, b) => relieve.alturaEn(x + a, z + b) - y, h = (n) => hash(i, j, 7000 + n);
  return {
    L, h, zona, pocas, cota, n: (n) => (pocas ? Math.max(3, n - 3) : n),
    en: (lote, a, dy, b, ...r) => g.pieza(lote, a, cota(a, b) + dy, b, ...r),
    // Un conjunto que no se dobla con el terreno: se apoya en lo más alto de su huella.
    sitio: (a, b, r = 0, giro = 0) => { let m = cota(a, b); if (r) for (const [p, q] of [[r, r], [-r, r], [r, -r], [-r, -r]]) m = Math.max(m, cota(a + p, b + q)); return pintor(g, a, m, b, giro); },
    arbol: (a, b, alto, n) => arbolDe(zona, (...q) => g.pieza(...q), L, a, cota(a, b), b, alto, h(n)),
    casa: (a, b, e, tipo = CASA[zona]) => ponerCasa(pintor(g, a, cota(a, b), b, 0, e, e), L, tipo, (n) => h(300 + n), false),
  };
}
export const dibujarUso = (uso, k) => DIBUJO[uso](k);
export function parcelasDe(uso, x, z, h) {
  const [colores, modo] = SUELO[uso], partes = colores.length > 1 ? 2 : 1, w = ANCHO / partes, dir = h(50) < 0.5 ? 0 : 1, P = [];
  for (let a = 0; a < partes; a++) for (let b = 0; b < partes; b++) {
    P.push({ cx: x + (a - (partes - 1) / 2) * w, cz: z + (b - (partes - 1) / 2) * w, w: w * (partes > 1 ? 0.985 : 1), modo: MODO[modo] + (modo === 'liso' ? 0 : dir), color: new THREE.Color(colores[Math.floor(h(60 + a * 2 + b) * colores.length)]) });
  }
  return P;
}
// Una malla con todas las parcelas P, cada una de NP × NP cuadros, acostada sobre el relieve. Una vía es una parcela angosta: `d` es su otro lado, `alza` la pone encima de las demás y `piso` la pasa en puente sobre un río.
export function mallaDeParcelas(P, NP, relieve, material) {
  const V = (NP + 1) ** 2, pos = new Float32Array(P.length * V * 3), col = new Float32Array(P.length * V * 3), sur = new Float32Array(P.length * V), idx = new Uint32Array(P.length * NP * NP * 6);
  P.forEach((p, n) => {
    for (let j = 0; j <= NP; j++) for (let i = 0; i <= NP; i++) {
      const o = n * V + j * (NP + 1) + i, x = p.cx + (i / NP - 0.5) * p.w, z = p.cz + (j / NP - 0.5) * (p.d ?? p.w);
      pos[o * 3] = x; pos[o * 3 + 1] = Math.max(relieve.alturaEn(x, z), p.piso ?? -9) + 0.006 + (p.alza ?? 0); pos[o * 3 + 2] = z; col[o * 3] = p.color.r; col[o * 3 + 1] = p.color.g; col[o * 3 + 2] = p.color.b; sur[o] = p.modo;
      if (i < NP && j < NP) { const q = (n * NP * NP + j * NP + i) * 6; idx[q] = o; idx[q + 1] = idx[q + 4] = o + NP + 1; idx[q + 2] = idx[q + 3] = o + 1; idx[q + 5] = o + NP + 2; }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aSurco', new THREE.BufferAttribute(sur, 1)); g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, material); mesh.receiveShadow = true; mesh.frustumCulled = false;
  return mesh;
}

export function crearCampo(ctx) {
  const { kit, relieve, mats } = ctx, R = ciudad(ctx), { L } = R;
  const pocas = ctx.CAL.nivel === 'celular', NP = pocas ? 3 : 6;   // en el celular, menos matas: cada pieza cuenta dos veces, por la sombra
  const hechos = new Map();   // idx → { firma, g, x, y, z, nace, parcelas, vigas }
  let mesh = null, sucio = false;
  const base = (o, e) => _m.compose(_v.set(o.x, o.y, o.z), _q.identity(), _s.set(1, Math.max(0.001, e), 1));
  const soltar = (o) => { olvidar(R, o.g); o.g.quitar(); for (const v of o.vigas) { olvidar(R, v.g); v.g.quitar(); } };
  const firmaDe = (c, t) => `${c.uso}${c.obra ? 1 : 0}${c.asistido ? 1 : 0}${c.vacuna >= t ? 1 : 0}${c.agua ? 1 : 0}${c.guarda ? 1 : 0}`;

  function levantar(idx, c, firma, t, now) {
    const { i, j } = c.tile, x = i - MEDIO, z = j - MEDIO, y = relieve.alturaEn(x, z), o = { firma, x, y, z, nace: now, parcelas: [], vigas: [] };
    o.g = kit.grupo(base(o, 1).clone());
    const k = {
      c, t, ...pincel(L, relieve, o.g, i, j, zonaDe(c.tile), pocas),
      balancin: (a, b, alto) => { const v = { g: kit.grupo(new THREE.Matrix4()), x: x + a, y: y + k.cota(a, b) + alto, z: z + b, f: k.h(90 + a * 10) * 6 }; v.g.pieza(L.met, 0, 0, 0, 0.22, 0.018, 0.022, '#d9a22b'); v.g.pieza(L.met, -0.11, -0.03, 0, 0.022, 0.05, 0.028, '#3a3f44'); v.g.pieza(L.met, 0.09, -0.014, 0, 0.05, 0.03, 0.03, '#3a3f44'); registrar(R, v.g, idx); o.vigas.push(v); },
    };
    if (c.uso !== 'monte') { o.parcelas = parcelasDe(c.uso, x, z, k.h); dibujarUso(c.uso, k); sucio = true; }
    encima(k);
    registrar(R, o.g, idx);
    if (now != null) o.g.ponerBase(base(o, 0));
    hechos.set(idx, o);
  }

  function suelo() {
    sucio = false;
    if (mesh) { ctx.grupos.ciudad.remove(mesh); mesh.geometry.dispose(); mesh = null; }
    const P = [...hechos.values()].flatMap((o) => o.parcelas);
    if (!P.length) return;
    mesh = mallaDeParcelas(P, NP, relieve, mats.campo); mesh.name = 'c-sembrado';
    ctx.grupos.ciudad.add(mesh);
  }

  const api = {
    aplicar(cb) {
      const t = cb.w.t;
      for (const [idx, c] of cb.oc.campo) {
        const o = hechos.get(idx), firma = firmaDe(c, t);
        if (o?.firma === firma) continue;
        if (o) { soltar(o); if (o.parcelas.length) sucio = true; hechos.delete(idx); }
        levantar(idx, c, firma, t, o && !cb.reset ? cb.now : null);   // al empezar ya está todo sembrado; después, lo que cambia crece
      }
      if (sucio) suelo();
    },
    actualizar(cuadro) {
      for (const o of hechos.values()) {
        if (o.nace != null) { const e = clamp((cuadro.now - o.nace) / MS); o.g.ponerBase(base(o, facil.salida(e))); if (e >= 1) o.nace = null; }
        for (const v of o.vigas) v.g.ponerBase(_m.compose(_v.set(v.x, v.y, v.z), _q.setFromAxisAngle(EJE_Z, 0.26 * Math.sin(cuadro.now / 700 + v.f)), _s.set(1, 1, 1)));
      }
    },
    dispose() { for (const o of hechos.values()) soltar(o); hechos.clear(); if (mesh) { ctx.grupos.ciudad.remove(mesh); mesh.geometry.dispose(); mesh = null; } },
  };
  return api;
}
