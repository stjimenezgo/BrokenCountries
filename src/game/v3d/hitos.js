// Los edificios propios de cada ciudad (game/hitos.js), en todas las partidas. Cuando quien juega los abre a la gente (fijas.hitos) les pone banderas y toldos.
// INV: usa los lotes de ciudad(ctx) y registra sus piezas: el clic sobre uno da su baldosa sin código aparte.
import * as THREE from 'three';
import { MEDIO, LOTE, PALETA, PISO, clamp, facil, hash } from './comun.js';
import { ciudad, registrar, olvidar } from './materiales.js';
import { arbolDe } from './casas.js';
import { zonaDe } from '../clima.js';

const T0 = 0.014, MS = 900, Q = Math.PI / 2;
const BLANCO = '#f4f1e8', PIEDRA = '#cdb58a', TEJA = '#b5523b', PASTO = '#5f9e3f', GRIS = '#8c9096', OSCURO = '#2b3036', AGUA = '#3aa7d8', LADRILLO = '#b5623f', BRONCE = '#6b5a3a', MADERA = '#7a5236', PLAZA = '#d8d0bf', ARENA = '#d9b27c';
const DE_TIERRA = new Set(['maloca', 'coleo']);   // los demás van sobre piso de ciudad
const ring = (n, f) => { for (let k = 0; k < n; k++) f((k / n) * Math.PI * 2, k); };
// Torre con techo en punta y cruz.
const torre = (p, L, x, z, a, h, muro, techo) => { p(L.fach, x, T0, z, a, h, a, muro); p(L.conoM, x, T0 + h, z, a * 1.25, a * 1.5, a * 1.25, techo); p(L.met, x, T0 + h + a * 1.45, z, 0.006, 0.05, 0.006, OSCURO); p(L.met, x, T0 + h + a * 1.45 + 0.03, z, 0.026, 0.006, 0.006, OSCURO); };
const nave = (p, L, x, z, w, h, d, muro, techo) => { p(L.fach, x, T0, z, w, h, d, muro); p(L.teja, x, T0 + h, z, w * 1.08, w * 0.42, d * 1.04, techo); };
const gente = (p, L, k, n, r = 0.34) => { for (let i = 0; i < n; i++) p(L.liso, (k.h(i) - 0.5) * 2 * r, T0, (k.h(i + 40) - 0.5) * 2 * r, 0.011, 0.026, 0.011, ['#e7b63c', '#2f9c95', '#dd6f4a', '#3f78b8', '#cf5f76'][i % 5]); };

// Cada uno en su lote (|x|, |z| ≤ 0,42), con el frente hacia +x o +z: la cámara de siempre mira desde ahí. k: { h(n), arbol(x, z, alto, n), region }.
const DIBUJO = {
  murallas(p, L, k) {
    for (const s of [-1, 1]) { p(L.lad, s * 0.38, T0, 0, 0.07, 0.085, 0.82, PIEDRA); p(L.lad, 0, T0, s * 0.38, 0.82, 0.085, 0.07, PIEDRA); }
    for (const s of [-1, 1]) for (const q of [-1, 1]) { p(L.lad, s * 0.38, T0, q * 0.38, 0.13, 0.1, 0.13, PIEDRA); p(L.cilL, s * 0.4, T0 + 0.1, q * 0.4, 0.05, 0.05, 0.05, PIEDRA); p(L.conoM, s * 0.4, T0 + 0.15, q * 0.4, 0.06, 0.04, 0.06, PIEDRA); }
    p(L.liso, 0, T0, 0.417, 0.1, 0.055, 0.004, OSCURO); nave(p, L, 0.02, -0.12, 0.15, 0.13, 0.3, '#f0c24a', TEJA); torre(p, L, 0.02, 0.08, 0.09, 0.26, '#f0c24a', '#c8452f');
    [['#e8734a', -0.24, -0.2], ['#3f9c95', -0.24, 0], ['#f2ead2', -0.24, 0.2], ['#d85f7a', 0.25, -0.2], ['#4f86c4', 0.25, 0.02], ['#f0c24a', 0.25, 0.22]].forEach(([c, x, z]) => { p(L.fach, x, T0, z, 0.13, 2 * PISO, 0.15, c); p(L.cuatro, x, T0 + 2 * PISO, z, 0.145, 0.04, 0.165, TEJA); p(L.liso, x + (x < 0 ? 0.075 : -0.075), T0 + PISO, z, 0.02, 0.006, 0.13, MADERA); });
    k.arbol(-0.08, 0.26, 0.17, 1); k.arbol(0.12, 0.27, 0.17, 2);
  },
  puerto(p, L, k) {
    p(L.liso, 0, T0, 0, LOTE, 0.006, LOTE, '#a9a69e');
    const C = ['#c8402f', '#2f6fd0', '#e0a030', '#3f9c5a', '#d8d4c8', '#7a4fa0']; for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) for (let y = 0; y < 1 + Math.floor(k.h(a * 3 + b) * 3); y++) p(L.liso, -0.32 + a * 0.115, T0 + 0.006 + y * 0.042, 0.06 + b * 0.13, 0.1, 0.04, 0.046, C[Math.floor(k.h(a * 9 + b * 3 + y) * 6)]);
    for (const x of [-0.18, 0.14]) { for (const s of [-0.07, 0.07]) for (const z of [-0.34, -0.2]) p(L.met, x + s, T0, z, 0.014, 0.26, 0.014, '#d8452f'); p(L.met, x, T0 + 0.25, -0.27, 0.17, 0.02, 0.17, '#d8452f'); p(L.met, x, T0 + 0.27, -0.27, 0.018, 0.018, 0.5, '#d8452f'); p(L.liso, x, T0 + 0.235, -0.3, 0.034, 0.03, 0.034, '#f2b705'); p(L.met, x, T0 + 0.27, -0.24, 0.012, 0.09, 0.012, '#d8452f'); }
    p(L.fach, 0.33, T0, 0.2, 0.15, 3 * PISO, 0.3, BLANCO); p(L.zincC, 0.33, T0 + 3 * PISO, 0.2, 0.17, 0.008, 0.32, '#5f7f8f');
  },
  estadio(p, L, k) {
    const c = { caribe: '#e0a030', antioquia: '#3f9c5a', andina: '#2f6fd0' }[k.region] ?? '#c8402f';
    p(L.liso, 0, T0, 0, 0.42, 0.006, 0.26, '#4fa03c'); for (const x of [-0.14, 0, 0.14]) p(L.liso, x, T0 + 0.006, 0, 0.07, 0.0015, 0.26, '#5fb04a'); p(L.liso, 0, T0 + 0.007, 0, 0.005, 0.0015, 0.26, '#ffffff'); for (const s of [-1, 1]) p(L.met, s * 0.2, T0 + 0.006, 0, 0.005, 0.03, 0.06, '#ffffff');
    ring(20, (a, n) => { const x = Math.cos(a), z = Math.sin(a); p(L.liso, x * 0.29, T0, z * 0.215, 0.05, 0.05, 0.1, n % 2 ? c : '#e9e4d6', -a); p(L.liso, x * 0.345, T0, z * 0.27, 0.05, 0.09, 0.115, n % 2 ? '#e9e4d6' : c, -a); p(L.fach, x * 0.39, T0, z * 0.32, 0.03, 0.125, 0.13, '#dcd8cf', -a); });
    for (const x of [-0.36, 0.36]) for (const z of [-0.33, 0.33]) { p(L.met, x, T0, z, 0.014, 0.3, 0.014, GRIS); p(L.emi, x, T0 + 0.3, z, 0.07, 0.035, 0.012, '#fff3c4', Math.atan2(-x, -z)); }
  },
  esculturas(p, L, k) {
    p(L.liso, 0, T0, 0, LOTE, 0.005, LOTE, PLAZA); for (let a = 0; a < 5; a++) p(L.liso, -0.35 + a * 0.175, T0 + 0.005, 0.14, 0.012, 0.0015, 0.5, '#bdb39c');
    p(L.lad, -0.02, T0, -0.26, 0.56, 0.17, 0.24, '#8f8a80'); for (let a = 0; a < 7; a++) p(L.liso, -0.26 + a * 0.08, T0 + 0.02, -0.137, 0.03, 0.12, 0.006, '#e9e4d6'); p(L.copa, -0.02, T0 + 0.13, -0.26, 0.2, 0.18, 0.2, '#6f7f86'); p(L.lad, 0.2, T0 + 0.17, -0.26, 0.09, 0.09, 0.09, '#8f8a80'); p(L.lad, -0.24, T0 + 0.17, -0.26, 0.09, 0.09, 0.09, '#8f8a80');
    [[-0.28, 0.08], [0.02, 0.02], [0.28, 0.1], [-0.14, 0.28], [0.18, 0.3]].forEach(([x, z], n) => { p(L.liso, x, T0, z, 0.08, 0.03, 0.08, '#e9e4d6'); p(L.copa, x, T0 + 0.024, z, 0.075, 0.085, 0.065, BRONCE); p(L.copa, x, T0 + 0.095, z, 0.036, 0.036, 0.036, BRONCE); if (n % 2) p(L.copa, x + 0.045, T0 + 0.05, z, 0.05, 0.026, 0.026, BRONCE); });
    k.arbol(0.38, -0.08, 0.2, 1); k.arbol(-0.38, 0.32, 0.2, 2); gente(p, L, k, 10);
  },
  biblioteca(p, L, k) {
    p(L.tal, 0, T0, -0.06, 0.8, 0.07, 0.62, '#6f8a4a');
    [[-0.22, -0.12, 0.2, 0.2, 0.15], [0.03, -0.04, 0.21, 0.26, -0.12], [0.25, -0.14, 0.17, 0.18, 0.3]].forEach(([x, z, a, h, g]) => { p(L.liso, x, T0 + 0.05, z, a, h, a, '#33373b', g); for (const y of [0.3, 0.62]) p(L.emi, x + 0.012, T0 + 0.05 + h * y, z + 0.012, a * 0.98, 0.014, a * 0.98, '#e8c46a', g); });
    for (let n = 0; n < 6; n++) p(L.liso, 0.02, T0 + 0.055 - n * 0.009, 0.16 + n * 0.035, 0.3, 0.01, 0.036, '#d8d2c4'); k.arbol(-0.34, 0.24, 0.2, 1); k.arbol(0.34, 0.22, 0.2, 2); k.arbol(-0.38, -0.34, 0.22, 3); gente(p, L, k, 5, 0.2);
  },
  capitolio(p, L, k) {
    p(L.liso, 0, T0, 0, LOTE, 0.005, LOTE, '#c9b79a'); for (let a = -2; a <= 2; a++) p(L.liso, 0.04 + a * 0.1, T0 + 0.005, 0.1, 0.006, 0.0015, 0.42, '#a8987a');
    p(L.fach, 0.06, T0, -0.33, 0.6, 0.13, 0.12, '#e6d9b8'); for (let a = 0; a < 9; a++) p(L.cilL, -0.18 + a * 0.06, T0, -0.255, 0.018, 0.12, 0.018, '#f4ecd6'); p(L.liso, 0.06, T0 + 0.12, -0.255, 0.54, 0.016, 0.04, '#f4ecd6'); p(L.cuatro, 0.06, T0 + 0.13, -0.33, 0.62, 0.04, 0.14, '#9a8a6a');
    nave(p, L, -0.33, 0.02, 0.16, 0.17, 0.3, '#dcc48e', '#a05a3c'); torre(p, L, -0.29, -0.13, 0.075, 0.27, '#dcc48e', '#8f8a80'); torre(p, L, -0.29, 0.17, 0.075, 0.27, '#dcc48e', '#8f8a80'); p(L.copa, -0.35, T0 + 0.19, 0.02, 0.13, 0.13, 0.13, '#7f8a86');
    p(L.liso, 0.1, T0, 0.12, 0.05, 0.05, 0.05, '#e9e4d6'); p(L.met, 0.1, T0 + 0.05, 0.12, 0.018, 0.06, 0.018, BRONCE); for (const z of [0, 0.24]) p(L.ban, 0.39, T0 + 0.16, z, 0.1, 0.06, 1, z ? '#f2c230' : '#c8322f'); for (const z of [0, 0.24]) p(L.met, 0.39, T0, z, 0.007, 0.23, 0.007, GRIS);
    gente(p, L, k, 14, 0.28);
  },
  universidad(p, L, k) {
    p(L.liso, 0, T0, 0, LOTE, 0.005, LOTE, PASTO); for (const g of [0, 1]) p(L.liso, 0, T0 + 0.005, 0, g ? 0.045 : 0.8, 0.0015, g ? 0.8 : 0.045, PLAZA);
    [[-0.25, -0.26, 0.3, 4, 0.18], [0.24, -0.26, 0.28, 3, 0.18], [-0.27, 0.22, 0.2, 3, 0.26]].forEach(([x, z, w, n, d]) => { p(L.fach, x, T0, z, w, n * PISO, d, '#f7f7f2'); p(L.liso, x, T0 + n * PISO, z, w * 1.04, 0.008, d * 1.06, '#c9cdd0'); });
    p(L.cilL, 0.22, T0, 0.2, 0.26, 0.07, 0.26, '#f7f7f2'); p(L.copa, 0.22, T0 + 0.02, 0.2, 0.25, 0.12, 0.25, '#7fa8bd'); p(L.lad, 0, T0, -0.02, 0.06, 0.26, 0.06, LADRILLO); p(L.emi, 0, T0 + 0.2, 0.012, 0.035, 0.035, 0.004, '#fff3c4');
    [[-0.08, 0.34], [0.08, 0.36], [-0.4, -0.06], [0.4, -0.04], [0.04, -0.38]].forEach(([x, z], n) => k.arbol(x, z, 0.2, n)); gente(p, L, k, 9);
  },
  aeropuerto(p, L, k) {
    p(L.liso, 0, T0, 0, LOTE, 0.005, LOTE, '#7f9a5a'); p(L.liso, 0, T0 + 0.005, 0.24, LOTE, 0.002, 0.17, '#4b4e53'); for (let a = 0; a < 7; a++) p(L.liso, -0.36 + a * 0.12, T0 + 0.007, 0.24, 0.06, 0.0012, 0.01, '#ffffff'); p(L.liso, 0.05, T0 + 0.005, 0.03, 0.66, 0.0018, 0.24, '#8f9298');
    p(L.vid, 0.06, T0, -0.26, 0.5, 0.075, 0.15, '#8fc0d8'); p(L.zincA, 0.06, T0 + 0.075, -0.26, 0.18, 0.045, 0.54, '#dfe5e8', Q); p(L.cilL, -0.33, T0, -0.28, 0.05, 0.26, 0.05, BLANCO); p(L.cilL, -0.33, T0 + 0.26, -0.28, 0.1, 0.045, 0.1, '#5f8fa8'); p(L.cilL, -0.33, T0 + 0.305, -0.28, 0.11, 0.01, 0.11, '#c8402f');
    const avion = (x, z, g, c) => { const u = Math.cos(g), v = Math.sin(g), a = (dx, dz) => [x + dx * u + dz * v, z - dx * v + dz * u], P = (lote, dx, dz, y, w, h, d, col) => { const [ax, az] = a(dx, dz); p(lote, ax, T0 + y, az, w, h, d, col, g); }; P(L.liso, 0, 0, 0.016, 0.19, 0.026, 0.026, '#ffffff'); P(L.liso, 0.105, 0, 0.018, 0.03, 0.02, 0.022, '#dfe5e8'); P(L.liso, 0.005, 0, 0.02, 0.04, 0.005, 0.2, '#dfe5e8'); P(L.liso, -0.085, 0, 0.026, 0.026, 0.005, 0.075, '#dfe5e8'); P(L.liso, -0.085, 0, 0.036, 0.03, 0.045, 0.006, c); };
    avion(-0.12, 0.03, Q, '#c8402f'); avion(0.14, 0.03, Q, '#2f6fd0'); if (k.region === 'andina') avion(0.2, 0.24, 0, '#e0a030');
  },
  teleferico(p, L, k) {
    p(L.liso, 0, T0, 0, LOTE, 0.005, LOTE, ARENA); p(L.lad, -0.04, T0, -0.04, 0.34, 0.1, 0.3, LADRILLO); p(L.zincA, -0.04, T0 + 0.18, -0.04, 0.4, 0.07, 0.4, '#e9e4d6', Q); for (const x of [-0.18, 0.1]) for (const z of [-0.18, 0.1]) p(L.met, x, T0 + 0.1, z, 0.016, 0.09, 0.016, GRIS);
    p(L.toro, -0.04, T0 + 0.11, -0.04, 0.14, 0.14, 0.14, '#d8452f'); p(L.cilL, 0.26, T0, 0.24, 0.2, 0.012, 0.2, AGUA); k.arbol(-0.34, 0.3, 0.2, 1); k.arbol(0.36, -0.3, 0.22, 2); for (const [x, z, c] of [[-0.16, 0.28, '#dd6f4a'], [-0.02, 0.32, '#3f78b8'], [0.08, 0.26, '#e7b63c']]) { p(L.met, x, T0, z, 0.006, 0.05, 0.006, GRIS); p(L.conoM, x, T0 + 0.045, z, 0.09, 0.03, 0.09, c); } gente(p, L, k, 8);
  },
  iglesia(p, L, k) {
    const gotica = k.region === 'pacifico', m = gotica ? '#eef2f4' : BLANCO, t = gotica ? '#3f78b8' : TEJA;
    p(L.liso, 0, T0, 0, LOTE, 0.005, LOTE, gotica ? PLAZA : '#b9ad97'); nave(p, L, -0.04, -0.12, 0.2, 0.15, 0.36, m, t);
    if (gotica) { torre(p, L, -0.04, 0.1, 0.11, 0.34, m, t); for (const x of [-0.14, 0.06]) torre(p, L, x, 0.1, 0.05, 0.2, m, t); } else for (const x of [-0.13, 0.05]) torre(p, L, x, 0.1, 0.085, 0.24, m, '#a9533a');
    p(L.liso, -0.04, T0, 0.158, 0.045, 0.075, 0.005, MADERA); p(L.emi, -0.04, T0 + (gotica ? 0.2 : 0.12), 0.157, 0.04, 0.04, 0.004, '#ffd98a');
    if (!gotica) [[0.31, -0.28], [0.31, -0.08], [0.31, 0.12], [-0.32, -0.26], [-0.32, -0.06]].forEach(([x, z]) => { p(L.fach, x, T0, z, 0.15, 0.055, 0.17, BLANCO); p(L.cuatro, x, T0 + 0.055, z, 0.17, 0.045, 0.19, TEJA); p(L.liso, x + (x < 0 ? 0.077 : -0.077), T0, z, 0.004, 0.036, 0.024, '#3f7a4a'); });
    else { k.arbol(0.3, -0.2, 0.24, 3); k.arbol(-0.34, -0.2, 0.24, 4); }
    k.arbol(-0.32, 0.3, 0.2, 1); k.arbol(0.3, 0.32, 0.2, 2); gente(p, L, k, 9);
  },
  teatro(p, L, k) {
    p(L.liso, 0, T0, 0, LOTE, 0.005, LOTE, '#5a4a6a'); p(L.fach, 0, T0, -0.2, 0.58, 0.17, 0.32, '#c83a5a'); p(L.cilL, 0, T0, -0.02, 0.4, 0.13, 0.4, '#e0557a'); p(L.cilL, 0, T0 + 0.13, -0.02, 0.42, 0.012, 0.42, '#f2c230'); p(L.copa, 0, T0 + 0.12, -0.2, 0.36, 0.14, 0.28, '#7a2f8a');
    p(L.emi, 0, T0 + 0.09, 0.185, 0.24, 0.045, 0.012, '#ffd23c'); for (const [x, c] of [[-0.3, '#f2c230'], [-0.2, '#3fc0b0'], [0.2, '#3fc0b0'], [0.3, '#f2c230']]) { p(L.met, x, T0, 0.24, 0.008, 0.16, 0.008, GRIS); p(L.emi, x, T0 + 0.15, 0.24, 0.05, 0.04, 0.012, c); }
    ring(8, (a, n) => { p(L.liso, Math.cos(a) * 0.2, T0 + 0.005, 0.32 + Math.sin(a) * 0.07, 0.016, 0.042, 0.016, n % 2 ? '#f2f4f5' : '#e0304a'); }); k.arbol(-0.38, 0.34, 0.2, 1); k.arbol(0.38, 0.34, 0.2, 2);
  },
  coleo(p, L, k) {
    p(L.liso, 0, T0, 0.04, 0.84, 0.006, 0.26, ARENA); for (const z of [-0.09, 0.17]) { p(L.met, 0, T0 + 0.02, z, 0.84, 0.007, 0.007, BLANCO); p(L.met, 0, T0 + 0.042, z, 0.84, 0.007, 0.007, BLANCO); for (let a = 0; a < 8; a++) p(L.met, -0.42 + a * 0.12, T0, z, 0.009, 0.052, 0.009, BLANCO); }
    for (let n = 0; n < 3; n++) p(L.liso, 0, T0, -0.17 - n * 0.055, 0.7, 0.035 + n * 0.035, 0.055, ['#c8402f', '#e0a030', '#3f78b8'][n]); p(L.zincC, 0, T0 + 0.2, -0.25, 0.76, 0.008, 0.22, '#b5452e'); for (const x of [-0.35, 0, 0.35]) p(L.met, x, T0, -0.34, 0.014, 0.2, 0.014, GRIS);
    const res = (x, z, c, a, j) => { p(L.liso, x, T0 + 0.022, z, 0.062 * a, 0.028 * a, 0.024 * a, c); p(L.liso, x + 0.038 * a, T0 + 0.034, z, 0.022 * a, 0.02 * a, 0.017 * a, c); for (const s of [-0.02, 0.02]) p(L.liso, x + s * a, T0 + 0.004, z, 0.009, 0.02, 0.016, c); if (j) { p(L.liso, x, T0 + 0.05, z, 0.016, 0.03, 0.016, j); p(L.cilL, x, T0 + 0.082, z, 0.034, 0.005, 0.034, '#efe4c4'); } };
    res(0.12, 0.03, '#2f2620', 1.15); res(0, 0.07, '#8a5a34', 1.05, '#f4f1e8'); res(-0.13, 0, '#c9a27a', 1.05, '#c8402f'); k.arbol(-0.36, 0.33, 0.24, 1); k.arbol(0.34, 0.33, 0.24, 2); gente(p, L, { h: (n) => (n < 40 ? k.h(n) : 0.05 + 0.18 * k.h(n)) }, 12);
  },
  malecon(p, L, k) {
    p(L.liso, 0, T0, 0, LOTE, 0.005, LOTE, PASTO); p(L.liso, 0, T0 + 0.005, 0.27, LOTE, 0.004, 0.2, PLAZA); p(L.liso, 0.27, T0 + 0.005, 0, 0.2, 0.004, LOTE, PLAZA);
    for (let a = 0; a < 7; a++) { p(L.met, -0.4 + a * 0.12, T0, 0.405, 0.008, 0.045, 0.008, BLANCO); p(L.met, 0.405, T0, -0.4 + a * 0.12, 0.008, 0.045, 0.008, BLANCO); } p(L.met, 0, T0 + 0.042, 0.405, 0.81, 0.007, 0.007, BLANCO); p(L.met, 0.405, T0 + 0.042, 0, 0.007, 0.007, 0.81, BLANCO);
    for (const [x, z] of [[-0.24, -0.22], [0.02, -0.26], [-0.26, 0.04]]) { for (const s of [-0.07, 0.07]) for (const q of [-0.05, 0.05]) p(L.met, x + s, T0, z + q, 0.01, 0.06, 0.01, MADERA); p(L.cuatro, x, T0 + 0.055, z, 0.21, 0.07, 0.17, '#a78849'); p(L.liso, x, T0, z, 0.07, 0.026, 0.04, MADERA); } p(L.emi, 0.02, T0, -0.1, 0.03, 0.02, 0.03, '#ff8a3c');
    p(L.met, 0.27, T0, 0.27, 0.05, 0.1, 0.05, '#e9e4d6'); p(L.met, 0.27, T0 + 0.1, 0.27, 0.02, 0.13, 0.09, '#d9a22b', 0.5); p(L.conoM, 0.27, T0 + 0.2, 0.3, 0.03, 0.09, 0.03, '#d9a22b'); k.arbol(0.12, 0.04, 0.24, 1); k.arbol(-0.38, 0.12, 0.24, 2); k.arbol(0.2, -0.38, 0.24, 3); gente(p, L, k, 11);
  },
  maloca(p, L, k) {
    p(L.cilL, 0, T0, 0, 0.7, 0.006, 0.7, '#b08a56'); p(L.cilL, 0, T0, -0.04, 0.4, 0.05, 0.4, '#8a6a44'); p(L.conoM, 0, T0 + 0.045, -0.04, 0.54, 0.3, 0.54, '#a78849'); p(L.conoM, 0, T0 + 0.27, -0.04, 0.16, 0.12, 0.16, '#8f743e'); p(L.liso, 0, T0, 0.165, 0.06, 0.055, 0.012, OSCURO);
    for (const [x, z] of [[-0.3, 0.24], [0.3, 0.22]]) { p(L.cilL, x, T0, z, 0.13, 0.034, 0.13, '#8a6a44'); p(L.conoM, x, T0 + 0.03, z, 0.18, 0.1, 0.18, '#b89a58'); } p(L.emi, 0.02, T0 + 0.006, 0.29, 0.028, 0.02, 0.028, '#ff8a3c'); for (let n = 0; n < 6; n++) p(L.liso, 0.02 + Math.cos(n) * 0.08, T0 + 0.006, 0.29 + Math.sin(n) * 0.06, 0.012, 0.028, 0.012, n % 2 ? '#c8402f' : '#e9c23a');
    k.arbol(-0.36, -0.32, 0.36, 1); k.arbol(0.36, -0.3, 0.36, 2); k.arbol(-0.4, 0.4, 0.26, 3);
  },
};
// Abierto a la gente: guirnalda de banderines de colores, dos banderas y más gente.
function abierto(p, L, k) {
  for (const x of [-0.41, 0.41]) { p(L.met, x, T0, 0.41, 0.01, 0.24, 0.01, GRIS); p(L.ban, x, T0 + 0.17, 0.41, 0.13, 0.08, 1, '#3ddc8c'); }
  for (let n = 0; n < 9; n++) p(L.emi, -0.36 + n * 0.09, T0 + 0.13 + 0.05 * ((n - 4) / 4) ** 2, 0.41, 0.03, 0.03, 0.005, ['#ffc23d', '#e0507a', '#3fc0b0'][n % 3]);
  gente(p, L, { h: (n) => k.h(n + 80) }, 12, 0.4);
}

const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4();

export function crearHitos(ctx) {
  const { kit, relieve, map } = ctx, R = ciudad(ctx), { L } = R, hechos = new Map();   // idx → { abierto, g, x, y, z, nace }
  const base = (o, e) => _m.compose(_v.set(o.x, o.y, o.z), _q.identity(), _s.set(1, Math.max(0.001, e), 1));
  const soltar = (o) => { olvidar(R, o.g); o.g.quitar(); };
  function levantar(tile, ab, now) {
    const o = { abierto: ab, x: tile.i - MEDIO, y: relieve.alturaLote(tile), z: tile.j - MEDIO, nace: now }, h = (n) => hash(tile.i, tile.j, 8100 + n), zona = zonaDe(tile);
    o.g = kit.grupo(base(o, 1));
    const p = (lote, x, y, z, w, h2, d, color, ry = 0, rx = 0, rz = 0) => o.g.pieza(lote, x, y, z, w, h2, d, color, ry, rx, rz);
    const k = { h, region: tile.region, arbol: (x, z, a, n) => arbolDe(zona, p, L, x, T0, z, a, h(200 + n)) };
    p(L.tal, 0, -0.3, 0, LOTE * 1.1, 0.304, LOTE * 1.1, '#8c867a'); p(DE_TIERRA.has(tile.hito.id) ? L.loteI : L.loteF, 0, 0, 0, LOTE, 0.012, LOTE, DE_TIERRA.has(tile.hito.id) ? PALETA.suelo.loteInformal : PALETA.suelo.loteFormal);
    DIBUJO[tile.hito.id](p, L, k);
    if (ab) abierto(p, L, k);
    registrar(R, o.g, tile.idx);
    if (now != null) o.g.ponerBase(base(o, 0));
    hechos.set(tile.idx, o);
  }
  return {
    aplicar(c) {
      for (const tile of map.tiles) if (tile.hito) {
        const o = hechos.get(tile.idx), ab = !!c.oc.fijas?.hitos.get(tile.idx).abierto;
        if (o?.abierto === ab) continue;
        if (o) soltar(o);
        levantar(tile, ab, o && !c.reset ? c.now : null);
      }
    },
    actualizar(cuadro) { for (const o of hechos.values()) if (o.nace != null) { const e = clamp((cuadro.now - o.nace) / MS); o.g.ponerBase(base(o, facil.salida(e))); if (e >= 1) o.nace = null; } },
    dispose() { for (const o of hechos.values()) soltar(o); hechos.clear(); },
  };
}
