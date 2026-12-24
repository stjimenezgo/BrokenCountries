// Las casas de cada clima (game/clima.js dice cuál va dónde) y el árbol de cada región. Las comparten viviendas.js, interior.js y edificios.js.
// INV: cada dibujo va en coordenadas de la casa: cabe en un lote de adentro (|x|, |z| ≤ 0,056), se apoya en y = 0 y su frente mira a +z.
// INV: quien llama pone la casa en su sitio con pintor(): giro en cuartos de vuelta y escala. La cámara mira desde el sureste: con giro 0 o 1 el frente se ve.
// INV: los muros van por m() y no por p(): quien llama los apaga de noche cuando la familia está sin empleo.
// INV: `cerca` agrega lo que de lejos mide menos de un píxel (barandas, puertas, hamacas). La silueta y el color no dependen de él.
import * as THREE from 'three';
import { PISO } from './comun.js';
import { TANQUE, TAPA } from './materiales.js';

const P = PISO, Q = Math.PI / 2;
const BLANCO = '#f7f4ea', TEJA = '#b5523b', MADERA = '#7a5236', OSCURO = '#3a322b', ZINC = '#8f9aa1', OXIDO = '#8a5a3c', CONCRETO = '#c4c2ba', PASTO = '#5f9e3f';
const PALMA = ['#b89a58', '#a78849', '#c4a768'], VIVOS = ['#e7b63c', '#2f9c95', '#dd6f4a', '#3f78b8', '#cf5f76', '#8dbb5a'];
const de = (l, h) => l[Math.floor(h * l.length)];

const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4();
// Un p(lote, x, y, z, w, h, d, color, ry, rx, rz) que pone piezas en el Grupo `g` desde el punto (x, y, z), con giro y escala propios. Devuelve la pieza.
export function pintor(g, x, y, z, giro = 0, exz = 1, ey = 1) {
  const M = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, giro * Q, 0)), new THREE.Vector3(exz, ey, exz));
  return (lote, px, py, pz, w, h, d, color, ry = 0, rx = 0, rz = 0) => {
    const local = new THREE.Matrix4().compose(_v.set(px, py, pz), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(w, h, d)).premultiply(M);
    const c = color?.isColor ? color.clone() : new THREE.Color(color), pieza = { lote, id: lote.poner(_m.multiplyMatrices(g.base, local), c), local, color: c };
    g.piezas.push(pieza);
    return pieza;
  };
}

// Techo a dos aguas con la cumbrera a lo ancho (x). La forma del kit la trae a lo largo de z: por eso el cuarto de vuelta.
const aguas = (p, lote, y, w, h, d, color, z = 0) => p(lote, 0, y, z, d, h, w, color, Q);
const puerta = (p, L, x, y, z, color) => p(L.liso, x, y, z, 0.015, 0.028, 0.003, color);
const postes = (p, L, xs, zs, y, h, a, color) => { for (const x of xs) for (const z of zs) p(L.met, x, y, z, a, h, a, color); };
const baranda = (p, L, y, z, w, color) => { p(L.met, 0, y + 0.011, z, w, 0.003, 0.003, color); for (let k = 0; k <= 6; k++) p(L.met, (k / 6 - 0.5) * w, y, z, 0.002, 0.012, 0.002, color); };
const hamaca = (p, L, y, z, color) => { p(L.liso, 0.012, y + 0.014, z, 0.03, 0.003, 0.01, color); p(L.liso, -0.01, y + 0.019, z, 0.018, 0.003, 0.009, color, 0, 0, -0.5); p(L.liso, 0.034, y + 0.019, z, 0.018, 0.003, 0.009, color, 0, 0, 0.5); };
const tanque = (p, L, x, y, z, a = 0.024) => { p(L.cilL, x, y, z, a, a * 1.1, a, TANQUE); p(L.cilL, x, y + a * 1.1, z, a * 1.08, 0.003, a * 1.08, TAPA); };
// Pilotes: de lejos, una sombra debajo del piso; de cerca, los postes y la escalera.
const enAlto = (p, L, y, w, d, piso, poste, cerca) => {
  if (cerca) { postes(p, L, [-w * 0.42, 0, w * 0.42], [-d * 0.4, d * 0.4], 0, y, 0.007, poste); p(L.liso, w * 0.26, y * 0.42, d * 0.5 + 0.008, 0.018, 0.003, y * 1.5, piso, 0, 0.85); }
  else p(L.liso, 0, 0, 0, w * 0.8, y, d * 0.76, OSCURO);
  p(L.liso, 0, y, 0, w, 0.004, d, piso);
};

// Cada uno: (p, m, L, h, cerca). h(n): número de 0 a 1 propio de la casa.
export const DIBUJO = {
  // ------------------------------------------------ sin arreglar
  palma(p, m, L, h, cerca) {
    m(L.fach, 0, 0, 0, 0.074, P * 0.86, 0.062, de(['#e6d3a8', '#d0a874', '#f1e6cc', '#c99a6b'], h(1)));
    p(L.cuatro, 0, P * 0.8, 0, 0.108, 0.056, 0.1, de(PALMA, h(2)));
    if (cerca) { puerta(p, L, 0, 0, 0.032, MADERA); postes(p, L, [-0.046, 0.046], [0.042], 0, P * 0.85, 0.004, MADERA); hamaca(p, L, 0, 0.043, de(VIVOS, h(3))); }
  },
  tabla(p, m, L, h, cerca) {
    const n = h(1) < 0.3 ? 2 : 1;
    m(L.lad, 0, 0, 0, 0.082, n * P, 0.076, de(['#a9825a', '#9a7450', '#b08d68', '#7fa3b0', '#a88f6a'], h(2)));
    p(L.zincC, 0, n * P + 0.006, 0, 0.102, 0.005, 0.098, h(3) < 0.7 ? ZINC : OXIDO, 0, (h(4) - 0.5) * 0.2, 0.08);
    if (h(5) < 0.4) tanque(p, L, 0.02, n * P + 0.008, -0.015);
    if (cerca) puerta(p, L, 0.018, 0, 0.039, MADERA);
  },
  palafito(p, m, L, h, cerca) {
    const y = 0.03, w = 0.076;
    enAlto(p, L, y, 0.096, 0.098, '#8a6844', '#5a4330', cerca);
    m(L.lad, 0, y + 0.004, -0.01, w, P, 0.062, de(['#4f9a94', '#c9724a', '#d9b24a', '#6f93b8', '#a9825a', '#8fae6a'], h(1)));
    aguas(p, L.zincA, y + P + 0.002, 0.1, 0.05, 0.09, h(2) < 0.6 ? ZINC : OXIDO, -0.002);
    if (cerca) { puerta(p, L, -0.02, y + 0.004, 0.022, OSCURO); baranda(p, L, y + 0.004, 0.046, 0.062, '#5a4330'); }
  },
  palafitoPalma(p, m, L, h, cerca) {
    const y = 0.03;
    enAlto(p, L, y, 0.096, 0.098, '#8a6844', '#5a4330', cerca);
    m(L.lad, 0, y + 0.004, -0.01, 0.07, P * 0.9, 0.058, de(['#a9825a', '#8f6c48', '#b99466'], h(1)));
    p(L.cuatro, 0, y + P * 0.86, -0.002, 0.106, 0.06, 0.1, de(PALMA, h(2)));
    if (cerca) { puerta(p, L, -0.02, y + 0.004, 0.02, OSCURO); hamaca(p, L, y + 0.004, 0.036, de(VIVOS, h(3))); }
  },
  ladera(p, m, L, h, cerca) {
    const n = h(1) < 0.45 ? 2 : 1, y = n * P, c = de(['#c0653a', '#b85f38', '#cc7548'], h(2));
    m(L.lad, 0, 0, 0, 0.084, y, 0.08, c); p(L.liso, 0, y, 0, 0.092, 0.005, 0.088, '#a9a398');
    m(L.lad, -0.02, y + 0.005, 0, 0.042, P * 0.8, 0.074, c); p(L.zincC, -0.02, y + P * 0.85 + 0.003, 0, 0.05, 0.004, 0.084, ZINC, 0, 0, 0.1);
    if (cerca) { postes(p, L, [0.014, 0.036], [-0.034, 0.034], y + 0.005, 0.03, 0.0035, OXIDO); puerta(p, L, 0.02, 0, 0.041, '#5f7f8f'); p(L.met, 0.025, y + 0.024, 0, 0.002, 0.002, 0.066, '#d8d8d8'); for (const [z, k] of [[-0.018, 0], [0, 2], [0.016, 4]]) p(L.liso, 0.025, y + 0.01, z, 0.002, 0.015, 0.012, VIVOS[k]); }
  },
  guadua(p, m, L, h, cerca) {
    p(L.liso, 0, 0, 0, 0.09, 0.008, 0.08, '#8a8577');
    m(L.fach, 0, 0.008, 0, 0.08, P, 0.066, de(['#d9c48a', '#e6d7a8', '#cbb274'], h(1)));
    aguas(p, L.zincA, 0.008 + P, 0.106, 0.026, 0.092, h(2) < 0.5 ? ZINC : OXIDO);
    if (cerca) { postes(p, L, [-0.041, -0.014, 0.014, 0.041], [0.035], 0.008, P, 0.005, '#8f9a4a'); puerta(p, L, 0, 0.008, 0.0345, '#8f4a32'); }
  },
  bloque(p, m, L, h, cerca) {
    const n = h(1) < 0.4 ? 2 : 1, y = n * P;
    m(L.lad, 0, 0, 0, 0.088, y, 0.084, de(['#a3a099', '#98958c', '#b0aaa0', '#b5693f'], h(2)));
    p(L.zincC, 0, y + 0.004, 0, 0.096, 0.005, 0.092, ZINC, 0, 0.05);
    if (h(3) < 0.6) tanque(p, L, 0.024, y + 0.008, -0.02);
    if (cerca) { for (const [x, z] of [[-0.03, 0.02], [0.004, -0.024], [-0.022, -0.012], [0.02, 0.026]]) p(L.liso, x, y + 0.008, z, 0.009, 0.007, 0.009, '#5b564e'); puerta(p, L, -0.02, 0, 0.043, '#6d7f4f'); }
  },
  adobe(p, m, L, h, cerca) {
    m(L.lad, 0, 0, -0.004, 0.094, P * 0.92, 0.062, de(['#c08a55', '#b57c4a', '#cc9a63'], h(1)));
    aguas(p, L.teja, P * 0.9, 0.108, 0.024, 0.084, h(2) < 0.7 ? '#94503a' : '#7d4a38', -0.004);
    if (cerca) { puerta(p, L, 0.016, 0, 0.028, '#5d6f4a'); p(L.copa, -0.036, 0, 0.042, 0.022, 0.018, 0.022, '#a8764a'); p(L.liso, -0.036, 0.001, 0.053, 0.008, 0.007, 0.003, OSCURO); }
  },

  // ------------------------------------------------ Caribe
  corredor(p, m, L, h, cerca) {
    p(L.liso, 0, 0, 0, 0.106, 0.005, 0.104, '#e3d8bf');
    m(L.fach, 0, 0.005, -0.012, 0.086, P, 0.062, de(['#f2c65c', '#86cbd8', '#f0a58c', BLANCO, '#9ed3ab'], h(1)));
    p(L.cuatro, 0, P + 0.004, 0, 0.112, 0.038, 0.11, h(2) < 0.6 ? '#c26a45' : '#d28a5a');
    if (cerca) { postes(p, L, [-0.046, -0.016, 0.016, 0.046], [0.046], 0.005, P, 0.005, '#ffffff'); puerta(p, L, -0.018, 0.005, 0.02, '#2f7f8f'); hamaca(p, L, 0.005, 0.038, de(VIVOS, h(3))); }
  },
  colonial(p, m, L, h, cerca) {
    m(L.fach, 0, 0, -0.006, 0.088, 2 * P, 0.074, de(['#e8b23a', '#d9603f', '#3f7fb0', '#2f9c86', '#e58fa0'], h(1)));
    p(L.liso, 0, P - 0.003, -0.006, 0.091, 0.005, 0.077, BLANCO);
    p(L.liso, 0, P, 0.041, 0.074, 0.004, 0.022, MADERA); p(L.liso, 0, P + 0.004, 0.051, 0.074, 0.013, 0.002, MADERA);
    aguas(p, L.teja, 2 * P, 0.1, 0.028, 0.094, TEJA);
    if (cerca) { puerta(p, L, 0, 0, 0.032, MADERA); p(L.copa, -0.036, P + 0.012, 0.05, 0.026, 0.02, 0.014, '#d0458e'); p(L.copa, 0.034, P + 0.01, 0.05, 0.016, 0.012, 0.01, '#d0458e'); }
  },
  terraza(p, m, L, h, cerca) {
    m(L.fach, 0, 0, -0.008, 0.09, P, 0.078, '#faf6ee'); p(L.liso, 0, P, -0.008, 0.095, 0.006, 0.083, de(['#e7dcc6', '#8fcfd8', '#f0c9a0'], h(1)));
    m(L.fach, -0.02, P + 0.006, -0.016, 0.044, P * 0.9, 0.05, '#faf6ee'); p(L.liso, -0.02, P * 1.9 + 0.006, -0.016, 0.05, 0.004, 0.056, '#e7dcc6');
    p(L.liso, 0.012, P * 0.72, 0.043, 0.058, 0.003, 0.026, de(['#2f9cc0', '#e8743a', '#3f9e5a'], h(2)), 0, 0.3);
    p(L.conoM, 0.024, P + 0.03, 0.006, 0.034, 0.012, 0.034, de(['#e8743a', '#ffc23d', '#d8323f'], h(3)));
    if (cerca) { p(L.met, 0.024, P + 0.006, 0.006, 0.003, 0.026, 0.003, '#dfe5e8'); puerta(p, L, 0.012, 0, 0.032, '#2f7f8f'); p(L.cilL, -0.02, P * 1.9 + 0.01, -0.016, 0.02, 0.022, 0.02, '#e6eaec'); }
  },

  // ------------------------------------------------ Antioquia y Eje Cafetero
  cafetera(p, m, L, h, cerca) {
    const c = de(['#c8382e', '#2f7d4f', '#2f66a8', '#e08a2c'], h(1));
    p(L.liso, 0, 0, 0, 0.106, 0.006, 0.102, '#b9694a'); p(L.liso, 0, 0.006, -0.01, 0.09, 0.012, 0.066, c);
    m(L.fach, 0, 0.006, -0.01, 0.087, P, 0.063, BLANCO); p(L.liso, 0, 0.016, 0.047, 0.1, 0.005, 0.003, c);
    p(L.cuatro, 0, P + 0.005, 0, 0.114, 0.036, 0.112, TEJA);
    if (cerca) { postes(p, L, [-0.048, -0.016, 0.016, 0.048], [0.047], 0.006, P, 0.004, c); puerta(p, L, 0, 0.006, 0.0225, c); baranda(p, L, 0.006, 0.047, 0.1, c); for (const [x, k] of [[-0.032, '#d8323f'], [0.032, '#ffc23d']]) p(L.copa, x, P - 0.012, 0.047, 0.012, 0.012, 0.012, k); }
  },
  pueblo(p, m, L, h, cerca) {
    const c = de(['#2f66a8', '#c8382e', '#2f7d4f', '#e08a2c', '#7a4f9c'], h(1));
    p(L.liso, 0, 0, -0.006, 0.094, 0.012, 0.074, c); m(L.fach, 0, 0, -0.006, 0.091, 2 * P, 0.071, BLANCO);
    p(L.liso, 0, P, 0.041, 0.091, 0.004, 0.024, c); p(L.liso, 0, P + 0.005, 0.052, 0.091, 0.012, 0.002, c);
    aguas(p, L.teja, 2 * P, 0.108, 0.03, 0.106, TEJA, 0.002);
    if (cerca) { for (const x of [-0.024, 0.024]) puerta(p, L, x, 0, 0.031, c); postes(p, L, [-0.043, 0.043], [0.051], P + 0.004, P, 0.004, c); p(L.copa, 0, P + 0.012, 0.053, 0.014, 0.011, 0.008, '#d8323f'); }
  },
  ladrillo(p, m, L, h, cerca) {
    const c = de(['#c06a45', '#b5603f', '#cb7a52'], h(1)), y = 3 * P;
    m(L.fach, 0, 0, -0.006, 0.08, y, 0.076, c); p(L.liso, 0, y, -0.006, 0.086, 0.005, 0.082, '#d9d3c4');
    for (const k of [1, 2]) p(L.liso, 0.014, k * P, 0.038, 0.04, 0.012, 0.014, BLANCO);
    m(L.fach, -0.018, y + 0.005, -0.012, 0.036, P * 0.7, 0.05, c); p(L.zincC, -0.008, y + P * 0.75, -0.008, 0.062, 0.004, 0.068, '#b5523b', 0, 0, -0.1);
    if (cerca) { puerta(p, L, -0.022, 0, 0.033, '#4a5a66'); p(L.copa, 0.014, 2 * P + 0.012, 0.043, 0.02, 0.008, 0.008, PASTO); postes(p, L, [0.022], [-0.036, 0.022], y + 0.005, P * 0.6, 0.003, '#8c9096'); }
  },

  // ------------------------------------------------ Andina
  chimenea(p, m, L, h, cerca) {
    const n = h(1) < 0.6 ? 2 : 1, y = n * P, c = de(['#a9533a', '#b5603f', '#94482f'], h(2));
    m(L.fach, 0, 0, 0, 0.09, y, 0.07, c); aguas(p, L.teja, y, 0.1, 0.046, 0.084, de(['#6f3a30', '#7d4334', '#5a4640'], h(3)));
    p(L.liso, 0.028, y + 0.01, -0.016, 0.016, 0.056, 0.014, '#8a4531'); p(L.liso, 0.028, y + 0.066, -0.016, 0.02, 0.005, 0.018, '#5a4640');
    if (cerca) { puerta(p, L, -0.016, 0, 0.036, BLANCO); aguas(p, L.teja, 0.032, 0.026, 0.01, 0.016, '#6f3a30', 0.042); for (const x of [-0.042, 0.026]) p(L.copa, x, 0, 0.045, 0.024, 0.016, 0.014, '#3f7a3f'); }
  },
  inglesa(p, m, L, h, cerca) {
    const n = h(1) < 0.5 ? 2 : 1, y = n * P;
    m(L.fach, 0, 0, 0, 0.074, y, 0.086, de(['#efe6d4', '#e4d4bc', '#b5603f'], h(2)));
    p(L.teja, 0, y - 0.006, 0, 0.096, 0.08, 0.096, de(['#5e4038', '#6f3a30', '#4f4a48'], h(3)));
    p(L.liso, -0.03, y, -0.02, 0.014, 0.076, 0.014, '#8a4531');
    if (cerca) { puerta(p, L, 0.012, 0, 0.0445, '#5a3a28'); p(L.liso, 0, y + 0.012, 0.0485, 0.05, 0.003, 0.002, '#efe6d4'); p(L.liso, 0, y + 0.016, 0.0485, 0.014, 0.018, 0.002, '#27343c'); for (const x of [-0.036, 0.04]) p(L.copa, x, 0, 0.05, 0.018, 0.022, 0.012, '#3f7a3f'); }
  },
  edificio(p, m, L, h, cerca) {
    const n = 4 + Math.floor(h(1) * 3), y = n * P, c = de(['#b5603f', '#a4553a', '#c67a55', '#ddd3c2'], h(2));
    m(L.fach, 0, 0, 0, 0.092, y, 0.08, c); p(L.liso, 0, y, 0, 0.098, 0.007, 0.086, '#dcd6ca'); p(L.liso, 0, P - 0.002, 0.002, 0.096, 0.005, 0.084, '#dcd6ca');
    p(L.liso, -0.02, y + 0.007, -0.01, 0.034, 0.024, 0.034, c); p(L.met, 0.026, y + 0.007, -0.02, 0.003, 0.04, 0.003, '#c9ced2');
    if (cerca) { puerta(p, L, 0, 0, 0.041, '#27343c'); p(L.liso, 0, 0.032, 0.048, 0.034, 0.003, 0.016, '#dcd6ca'); for (const x of [-0.036, 0.036]) p(L.copa, x, 0, 0.047, 0.018, 0.014, 0.012, '#3f7a3f'); }
  },

  // ------------------------------------------------ Santanderes
  tapia(p, m, L, h, cerca) {
    const c = de(['#3f7f56', '#2f6f9c', '#7a5236'], h(1));
    p(L.lad, 0, 0, -0.006, 0.106, 0.012, 0.066, '#b98a55'); m(L.fach, 0, 0, -0.006, 0.103, P * 1.04, 0.063, '#fbf7ee');
    aguas(p, L.teja, P * 1.03, 0.112, 0.024, 0.088, '#b0603f', -0.004);
    if (cerca) { puerta(p, L, 0, 0, 0.0265, c); for (const x of [-0.034, 0.034]) p(L.liso, x, 0.013, 0.0265, 0.014, 0.018, 0.004, c); p(L.lad, 0, 0, 0.044, 0.104, 0.002, 0.024, '#c9a877'); p(L.copa, 0.044, 0.002, 0.044, 0.014, 0.018, 0.014, '#d0458e'); }
  },
  piedra(p, m, L, h, cerca) {
    const n = h(1) < 0.4 ? 2 : 1, y = n * P;
    m(L.lad, 0, 0, 0, 0.09, y, 0.074, de(['#d8b478', '#caa269', '#e0c08c'], h(2)));
    p(L.cuatro, 0, y - 0.001, 0, 0.106, 0.03, 0.09, '#b0603f');
    if (cerca) { puerta(p, L, -0.014, 0, 0.038, '#3f7f56'); p(L.liso, -0.014, 0.028, 0.0385, 0.022, 0.004, 0.005, '#8a6a44'); p(L.lad, 0.026, 0, 0.046, 0.05, 0.012, 0.006, '#b98a55'); }
  },
  balcones(p, m, L, h, cerca) {
    const n = 3 + Math.floor(h(1) * 3), y = n * P, c = de(['#e8743a', '#3f9e8a', '#e7b63c'], h(2));
    m(L.fach, 0, 0, -0.008, 0.088, y, 0.072, '#f8f1e2'); p(L.liso, 0, y, -0.006, 0.1, 0.005, 0.088, '#e3cfa6');
    for (let k = 1; k < n; k++) { p(L.liso, k % 2 ? -0.018 : 0.018, k * P, 0.038, 0.046, 0.013, 0.02, c); }
    p(L.liso, 0.02, y + 0.03, -0.006, 0.05, 0.003, 0.06, c);
    if (cerca) { postes(p, L, [-0.002, 0.042], [-0.032, 0.02], y + 0.005, 0.025, 0.003, '#8a6a44'); puerta(p, L, 0, 0, 0.0295, '#4a5a66'); for (const x of [-0.036, 0.036]) p(L.copa, x, 0, 0.044, 0.016, 0.02, 0.016, '#8a9a4a'); }
  },

  // ------------------------------------------------ Pacífico
  pilotes(p, m, L, h, cerca) {
    const y = 0.028;
    enAlto(p, L, y, 0.104, 0.102, CONCRETO, '#a8a69e', cerca);
    m(L.fach, 0, y + 0.004, -0.012, 0.086, P, 0.064, de(['#3fa39c', '#ee8a4e', '#4f86c0', '#ecca58', '#d86f80'], h(1)));
    aguas(p, L.zincA, y + P + 0.003, 0.11, 0.054, 0.104, de(['#c23b32', '#2f7a5a', '#3d6fa8', '#d8dee2'], h(2)), 0.002);
    if (cerca) { puerta(p, L, -0.02, y + 0.004, 0.021, BLANCO); baranda(p, L, y + 0.004, 0.048, 0.072, '#ffffff'); postes(p, L, [-0.048, 0.048], [0.047], y + 0.004, P, 0.004, '#ffffff'); }
  },
  galeria(p, m, L, h, cerca) {
    const y = 0.016;
    enAlto(p, L, y, 0.1, 0.104, CONCRETO, '#a8a69e', cerca);
    m(L.fach, 0, y + 0.004, -0.012, 0.084, 2 * P, 0.064, de(['#5fb3ac', '#f0a070', '#7fa8d0', '#f0d680', '#e6eadf'], h(1)));
    p(L.liso, 0, y + P + 0.004, 0.036, 0.096, 0.004, 0.034, BLANCO); p(L.liso, 0, y + P + 0.012, 0.051, 0.096, 0.003, 0.003, BLANCO);
    aguas(p, L.zincA, y + 2 * P + 0.003, 0.11, 0.054, 0.108, de(['#2f7a5a', '#c23b32', '#3d6fa8', '#8f9aa1'], h(2)), 0.002);
    if (cerca) { postes(p, L, [-0.046, 0, 0.046], [0.05], y + 0.004, 2 * P, 0.004, BLANCO); puerta(p, L, 0.02, y + 0.004, 0.0215, '#7a5236'); baranda(p, L, y + P + 0.006, 0.051, 0.094, BLANCO); }
  },

  // ------------------------------------------------ Orinoquía y Amazonía
  hato(p, m, L, h, cerca) {
    p(L.liso, 0, 0, 0, 0.11, 0.004, 0.108, '#c9a46a'); p(L.liso, 0, 0.004, 0, 0.075, 0.013, 0.057, de(['#2f66a8', '#a8402f', '#2f7d4f'], h(1)));
    m(L.fach, 0, 0.004, 0, 0.072, P, 0.054, '#f6eed8'); p(L.cuatro, 0, P * 0.86, 0, 0.116, 0.046, 0.112, h(2) < 0.65 ? de(PALMA, h(3)) : TEJA);
    if (cerca) { postes(p, L, [-0.05, 0, 0.05], [-0.048, 0.048], 0.004, P * 0.9, 0.005, MADERA); puerta(p, L, 0.018, 0.004, 0.028, '#5a3a28'); hamaca(p, L, 0.004, 0.044, de(VIVOS, h(4))); }
  },
  llanera(p, m, L, h, cerca) {
    m(L.fach, 0, 0, -0.012, 0.09, P, 0.062, de(['#f4e3b8', '#d8e6c4', '#f0cfae', '#cfe2e6'], h(1)));
    aguas(p, L.zincA, P, 0.108, 0.024, 0.11, de(['#3d7f5c', '#b23a2e', '#3d6fa8'], h(2)), 0.002);
    if (cerca) { postes(p, L, [-0.046, 0, 0.046], [0.05], 0, P, 0.004, BLANCO); puerta(p, L, -0.018, 0, 0.02, '#7a5236'); p(L.liso, 0, 0, 0.036, 0.1, 0.003, 0.034, '#c9a46a'); }
  },
  maloca(p, m, L, h, cerca) {
    m(L.lad, 0, 0, 0, 0.086, P * 0.5, 0.08, '#8a6a44'); p(L.cuatro, 0, P * 0.36, 0, 0.114, 0.082, 0.112, de(['#9c8148', '#8f743e'], h(1)));
    p(L.cuatro, 0, P * 0.36 + 0.066, 0, 0.066, 0.026, 0.03, '#7d6535');
    if (cerca) { p(L.liso, 0, 0, 0.0525, 0.02, 0.03, 0.006, OSCURO); for (const x of [-0.013, 0.013]) p(L.met, x, 0, 0.0555, 0.004, 0.034, 0.004, MADERA); }
  },
  tambo(p, m, L, h, cerca) {
    const y = 0.026;
    enAlto(p, L, y, 0.106, 0.104, '#b08a56', '#6b4a2e', cerca);
    m(L.lad, 0, y + 0.004, -0.012, 0.082, P, 0.062, de(['#c9975a', '#b98a52', '#d6ab6c'], h(1))); p(L.cuatro, 0, y + P * 0.92, 0, 0.114, 0.05, 0.112, de(PALMA, h(2)));
    if (cerca) { puerta(p, L, 0.018, y + 0.004, 0.02, '#4a6f5a'); baranda(p, L, y + 0.004, 0.049, 0.07, '#6b4a2e'); postes(p, L, [-0.048, 0.048], [0.048], y + 0.004, P, 0.004, '#6b4a2e'); }
  },
};

// Un árbol del clima de la zona, de alto `a`. `h`: 0 a 1, escoge especie y tono. p: cualquier p(lote, x, y, z, w, h, d, color, ry).
const palmera = (p, L, x, y, z, a, h, hoja) => { p(L.met, x, y, z, a * 0.07, a * 0.8, a * 0.07, '#8f7350'); for (let k = 0; k < 3; k++) p(L.copa, x, y + a * 0.76, z, a * 0.85, a * 0.13, a * 0.2, hoja, h * 6 + k * 1.05); };
const frondoso = (p, L, x, y, z, a, h, hoja, ancho = 0.85) => { p(L.met, x, y, z, a * 0.1, a * 0.5, a * 0.1, '#6b4a2e'); p(L.copa, x, y + a * 0.35, z, a * ancho, a * 0.65, a * ancho, hoja, h * 6); };
const ARBOL = {
  caribe: (p, L, x, y, z, a, h) => (h < 0.7 ? palmera(p, L, x, y, z, a * 1.2, h, '#5fa83a') : frondoso(p, L, x, y, z, a, h, '#6fa03c', 1.1)),
  antioquia: (p, L, x, y, z, a, h) => frondoso(p, L, x, y, z, a, h, h < 0.3 ? '#edc52e' : h < 0.65 ? '#4d8f3a' : '#3f8436'),
  andina: (p, L, x, y, z, a, h) => { p(L.met, x, y, z, a * 0.09, a * 0.3, a * 0.09, '#5a4330'); p(L.copa, x, y + a * 0.1, z, a * 0.5, a * 1.15, a * 0.5, h < 0.5 ? '#2f6b45' : '#3f7a4a', h * 6); },
  santanderes: (p, L, x, y, z, a, h) => { if (h < 0.45) { p(L.cilL, x, y, z, a * 0.17, a * 0.85, a * 0.17, '#5f8f4a'); p(L.cilL, x + a * 0.17, y + a * 0.32, z, a * 0.12, a * 0.34, a * 0.12, '#6b9a52'); } else frondoso(p, L, x, y, z, a, h, '#8f9f45', 1.1); },
  pacifico: (p, L, x, y, z, a, h) => (h < 0.55 ? palmera(p, L, x, y, z, a * 1.25, h, '#3f8f3f') : frondoso(p, L, x, y, z, a * 1.15, h, '#2f7a45', 0.95)),
  llanos: (p, L, x, y, z, a, h) => { if (h < 0.5) palmera(p, L, x, y, z, a * 1.3, h, '#7fa83f'); else { p(L.met, x, y, z, a * 0.09, a * 0.7, a * 0.09, '#6b4a2e'); p(L.copa, x, y + a * 0.6, z, a * 1.4, a * 0.32, a * 1.4, '#7f9a3a', h * 6); } },
  amazonia: (p, L, x, y, z, a, h) => frondoso(p, L, x, y, z, a * 1.35, h, h < 0.5 ? '#2f7040' : '#3a8048', 0.9),
};
export const arbolDe = (zona, p, L, x, y, z, a, h) => (ARBOL[zona] ?? ARBOL.antioquia)(p, L, x, y, z, a, h);

// Color del suelo de un barrio: [por arreglar, arreglado].
export const SUELO = {
  caribe: ['#c2a16a', '#e8dcbf'], antioquia: ['#86643f', '#ced0ba'], andina: ['#7d7466', '#cbc7c1'], santanderes: ['#b06f4c', '#e0c9a4'],
  pacifico: ['#5f6447', '#b9c3b0'], llanos: ['#b3955a', '#dfcfa4'], amazonia: ['#615a38', '#bcc29e'],
};
// Tonos del pasto de los jardines.
export const CESPED_DE = {
  caribe: ['#8fa844', '#9ab04e', '#83993c'], antioquia: ['#4f9a3c', '#5aa646', '#468c36'], andina: ['#4b7f46', '#568a4e', '#43733f'], santanderes: ['#93993f', '#a0a34a', '#878c38'],
  pacifico: ['#2f7f3f', '#3a8a48', '#287338'], llanos: ['#9fae4a', '#aab556', '#929f42'], amazonia: ['#2f7a3c', '#3b8746', '#286d35'], vecino: ['#5b9440', '#68a04a', '#4f8a3c'],
};
// La casa de tipo `tipo` en su sitio. `azar`: n → 0 a 1, propio de la casa. `muro(pieza)`: se llama con cada muro puesto.
export function ponerCasa(p, L, tipo, azar, cerca, muro) {
  DIBUJO[tipo](p, (...a) => { const q = p(...a); muro?.(q); return q; }, L, azar, cerca);
}
