// Los países vecinos poblados: sus ciudades, pueblos, fincas y vías. Es solo dibujo: allá no se juega.
// INV: ni el motor ni ocupacion.js leen esto, y nada de aquí cambia en la partida. Lo usan v3d/vecinos.js, v3d/vegetacion.js, v3d/terreno.js e iso.js.
// INV: cabe en tierra del país que dice, fuera del agua, de los ríos y de los nombres acostados en el suelo (motores/pruebas/vecinos.prueba.js).
// Coordenadas: baldosas [columna, fila], también por fuera del tablero, donde la tierra del borde sigue (como en v3d/relieve.js).
import { CAUCES, FILA_AMAZONIA, N, hash } from './map.js';
import { NOMBRES } from './limites.js';

// r: hasta dónde llega la ciudad, en baldosas; 0 es un pueblo grande. Van donde caen con la proyección del mapa, corridas lo justo para no pisar agua ni nombres.
export const CIUDADES = {
  maracaibo: { pais: 'venezuela', en: [31, 6], r: 1.5 }, cabimas: { pais: 'venezuela', en: [35, 7], r: 0.5 }, coro: { pais: 'venezuela', en: [37, 4], r: 0.5 },
  barquisimeto: { pais: 'venezuela', en: [38, 8], r: 1.1 }, valencia: { pais: 'venezuela', en: [41, 7], r: 1.1 }, caracas: { pais: 'venezuela', en: [44, 7], r: 1.9 },
  merida: { pais: 'venezuela', en: [34, 11], r: 0.5 }, sancristobal: { pais: 'venezuela', en: [31, 13], r: 1 }, barinas: { pais: 'venezuela', en: [38, 12], r: 0.8 },
  guasdualito: { pais: 'venezuela', en: [36, 17], r: 0 }, sanfernando: { pais: 'venezuela', en: [43, 12], r: 0.8 }, ayacucho: { pais: 'venezuela', en: [41, 21], r: 0.5 },
  barcelona: { pais: 'venezuela', en: [50, 7], r: 1.1 }, maturin: { pais: 'venezuela', en: [55, 9], r: 0.8 }, guayana: { pais: 'venezuela', en: [55, 15], r: 1.1 },
  bolivar: { pais: 'venezuela', en: [48, 16], r: 1 }, atabapo: { pais: 'venezuela', en: [41, 28], r: 0 },
  quito: { pais: 'ecuador', en: [7, 37], r: 1.6 }, guayaquil: { pais: 'ecuador', en: [4, 40], r: 1.5 }, esmeraldas: { pais: 'ecuador', en: [4, 35], r: 0.5 },
  manta: { pais: 'ecuador', en: [3, 38], r: 0.5 }, lagoagrio: { pais: 'ecuador', en: [13, 37], r: 0.5 },
  piura: { pais: 'peru', en: [4, 45], r: 1 }, jaen: { pais: 'peru', en: [12, 43], r: 0 }, tarapoto: { pais: 'peru', en: [16, 45], r: 0.5 }, iquitos: { pais: 'peru', en: [26, 42], r: 1.1 }, chiclayo: { pais: 'peru', en: [4, 50], r: 1 },
  tabatinga: { pais: 'brasil', en: [38, 43], r: 0.5 }, saogabriel: { pais: 'brasil', en: [42, 35], r: 0.5 }, tefe: { pais: 'brasil', en: [45, 37], r: 0.5 }, manaus: { pais: 'brasil', en: [50, 38], r: 1.5 },
  panama: { pais: 'panama', en: [7, 9], r: 1.2 }, colon: { pais: 'panama', en: [5, 8], r: 0.5 }, david: { pais: 'panama', en: [-1, 11], r: 0 }, sanjose: { pais: 'costarica', en: [-8, 10], r: 1.1 },
};
// Las vías entre ellas, por sus esquinas; rodean los macizos nevados de v3d/relieve.js. Van por los bordes de baldosa, como las de Colombia (v3d/vias.js): [a, b] es la esquina de arriba a la izquierda de la baldosa (a, b).
export const VIAS = [
  [[31, 6], [32, 6], [32, 13]], [[35, 7], [37, 7], [37, 4]], [[37, 7], [38, 7], [38, 8]], [[38, 8], [41, 8], [41, 7]], [[41, 7], [50, 7]], [[50, 7], [50, 9], [55, 9], [55, 15]], [[48, 15], [55, 15]], [[34, 11], [34, 13], [31, 13]], [[38, 13], [38, 8]],
  [[34, 13], [38, 13], [38, 17], [36, 17]], [[38, 17], [40, 17], [40, 12], [43, 12]], [[43, 12], [43, 7]], [[43, 12], [48, 12], [48, 16]], [[41, 21], [48, 21], [48, 16]], [[41, 21], [41, 28]],
  [[7, 37], [4, 37], [4, 35]], [[7, 37], [7, 40], [4, 40]], [[7, 37], [13, 37]], [[3, 38], [3, 40], [4, 40]], [[4, 40], [4, 50]], [[4, 41], [12, 41], [12, 43]], [[12, 43], [16, 43], [16, 45]],
  [[42, 35], [45, 35], [45, 37]], [[45, 37], [50, 37], [50, 38]],
  [[7, 9], [5, 9], [5, 8]], [[5, 9], [3, 9], [3, 11], [-1, 11]], [[-1, 11], [-8, 11], [-8, 10]],
];

// Qué se cría y se siembra, de la primera línea que cumpla. zona: el clima (clima.js) de las casas y los árboles; campo: qué parte de la tierra se trabaja; usos: los de campo.js, repetido el que más.
const TIERRAS = [
  ['venezuela', (i, j) => j < 10, 'caribe', 0.75, ['cana', 'maiz', 'cacao', 'ganado', 'maiz', 'ganado']],
  ['venezuela', (i, j) => j < 24, 'llanos', 0.7, ['ganado', 'arroz', 'ganado', 'maiz', 'ganado', 'palma']],
  ['venezuela', () => true, 'llanos', 0.42, ['ganado', 'ganado', 'maiz']],
  ['ecuador', (i) => i < 6, 'pacifico', 0.85, ['banano', 'arroz', 'cacao', 'banano', 'cana']],
  ['ecuador', (i) => i < 11, 'andina', 0.8, ['papa', 'leche', 'flores', 'maiz', 'leche']],
  ['ecuador', () => true, 'amazonia', 0.5, ['palma', 'petroleo', 'ganado', 'cacao']],
  ['peru', (i) => i < 7, 'caribe', 0.7, ['arroz', 'cana', 'arroz', 'maiz']],
  ['peru', (i) => i < 18, 'antioquia', 0.5, ['cafe', 'papa', 'cacao', 'maiz']],
  ['peru', () => true, 'amazonia', 0.2, ['ganado', 'maiz', 'pina', 'cacao']],
  ['brasil', () => true, 'amazonia', 0.2, ['ganado', 'maiz', 'ganado', 'cacao']],
  ['panama', () => true, 'caribe', 0.6, ['ganado', 'arroz', 'banano', 'ganado', 'pina']],
  ['costarica', () => true, 'antioquia', 0.6, ['cafe', 'banano', 'pina', 'leche']],
];

const sujeta = (v) => Math.min(N - 1, Math.max(0, v));
// De qué país es una baldosa donde no se juega, o null (mar o Colombia).
export function paisEn(map, i, j) {
  if (j < 0) return null;
  const t = map.at(sujeta(i), sujeta(j));
  return !t.foreign && t.region !== 'vecino' ? null : i < -3 ? 'costarica' : t.pais;
}
// La selva de fuera: la de la Amazonía y la de Centroamérica. INV: la leen el color del suelo y las plantas; tiene que ser la misma.
export const selvaDeFuera = (i, j) => j > FILA_AMAZONIA || i < 12;

// Los ríos que siguen por fuera del tablero, y los nombres: ahí no se dibuja nada encima.
const TRAMOS = CAUCES.flatMap((r) => { const [a, b] = r.camino.at(-1), P = [[a + 0.5, b + 0.5], ...r.sigue]; return r.sigue.map(([c, d], k) => [...P[k], c, d]); });
export function cercaDeRio(u, v, lim) {
  for (const [a, b, c, d] of TRAMOS) {
    if (u < Math.min(a, c) - lim || u > Math.max(a, c) + lim || v < Math.min(b, d) - lim || v > Math.max(b, d) + lim) continue;
    const x = c - a, y = d - b, t = Math.min(1, Math.max(0, ((u - a) * x + (v - b) * y) / (x * x + y * y)));
    if (Math.hypot(u - a - x * t, v - b - y * t) < lim) return true;
  }
  return false;
}
const EN_TIERRA = NOMBRES.filter((n) => !n.mar);
export const bajoNombre = (u, v) => EN_TIERRA.some((n) => Math.abs(u - n.en[0]) < n.texto.length * n.alto * 0.27 + 0.5 && Math.abs(v - n.en[1]) < n.alto / 2 + 0.3);

export const claveDe = (i, j) => (j + 40) * 128 + i + 40;
// Map claveDe(i, j) → { i, j, pais, zona, tipo: 'ciudad' | 'pueblo' | 'finca', nivel (de la ciudad: 3 el centro … 1 las afueras), uso (de la finca) }. `borde`: cuántas baldosas por fuera del tablero; 28 es lo que se alcanza a ver con el celular acostado o en una pantalla muy ancha.
export function poblar(map, borde = 28) {
  const lo = -borde, hi = N + borde, W = hi - lo, baldosas = new Map();
  const libre = (i, j) => i >= lo && j >= lo && i < hi && j < hi && !!paisEn(map, i, j) && !map.at(i, j)?.rio && !cercaDeRio(i + 0.5, j + 0.5, 0.95) && !bajoNombre(i + 0.5, j + 0.5);
  const poner = (i, j, tipo, mas) => { const pais = paisEn(map, i, j); baldosas.set(claveDe(i, j), { i, j, pais, zona: TIERRAS.find(([p, si]) => p === pais && si(i, j))[2], tipo, ...mas }); };

  for (const c of Object.values(CIUDADES)) for (let j = c.en[1] - 2; j <= c.en[1] + 2; j++) for (let i = c.en[0] - 2; i <= c.en[0] + 2; i++) {
    const d = Math.hypot(i - c.en[0], j - c.en[1]) + (i === c.en[0] && j === c.en[1] ? 0 : 0.5 * (hash(i, j, 501) - 0.5));
    if (d > c.r + 0.01 || !libre(i, j) || paisEn(map, i, j) !== c.pais) continue;
    const nivel = c.r < 0.4 ? 0 : c.r < 1 ? 1 : d < c.r * 0.45 ? 3 : d < c.r * 0.8 ? 2 : 1;
    if (nivel) poner(i, j, 'ciudad', { nivel }); else poner(i, j, 'pueblo');
  }

  // Un pueblo cada cuatro o cinco esquinas de la vía, y el resto de la tierra según se trabaje en cada parte: más cerca de una vía, más.
  const junto = new Uint8Array(W * W).fill(9);
  for (const P of VIAS) esquinasDe(P).forEach(([a, b], k, E) => {
    for (let j = Math.max(lo, b - 3); j < Math.min(hi, b + 3); j++) for (let i = Math.max(lo, a - 3); i < Math.min(hi, a + 3); i++) { const q = (j - lo) * W + i - lo; junto[q] = Math.min(junto[q], Math.max(Math.abs(i + 0.5 - a), Math.abs(j + 0.5 - b)) + 0.5); }
    const [i, j] = [a - (hash(a, b, 511) < 0.5 ? 1 : 0), b - (hash(a, b, 512) < 0.5 ? 1 : 0)];
    if (k % 4 === 2 && k < E.length - 2 && libre(i, j) && !baldosas.has(claveDe(i, j))) poner(i, j, 'pueblo');
  });
  for (let j = lo; j < hi; j++) for (let i = lo; i < hi; i++) {
    if (baldosas.has(claveDe(i, j)) || !libre(i, j)) continue;
    const pais = paisEn(map, i, j), [, , , campo, usos] = TIERRAS.find(([p, si]) => p === pais && si(i, j)), d = junto[(j - lo) * W + i - lo];
    const lejos = Math.max(0, -i, -j, i - N + 1, j - N + 1), p = (d < 2 ? 0.4 + 0.6 * campo : d < 4 ? 0.15 + 0.75 * campo : campo * 0.85) * Math.min(1, (borde + 1 - lejos) / 16);
    // Las fincas van en manchas de unas tres por dos baldosas, casi siempre de lo mismo: una por una se veían como un damero.
    const mi = Math.floor((i + (j & 2)) / 3), mj = Math.floor(j / 2), mancha = hash(mi, mj, 522);
    if (0.4 * hash(i, j, 521) + 0.6 * hash(mi, mj, 526) >= p) continue;
    const otro = hash(i, j, 523) < 0.25 ? hash(i, j, 524) : mancha;
    if (hash(i, j, 525) < 0.04) poner(i, j, 'pueblo'); else poner(i, j, 'finca', { uso: usos[Math.floor(otro * usos.length)] });
  }
  return baldosas;
}
// Todas las esquinas por donde pasa una vía, en orden.
export function esquinasDe(P) {
  const E = [P[0]];
  for (const [a, b] of P.slice(1)) for (let [x, y] = E.at(-1); x !== a || y !== b;) { x += Math.sign(a - x); y += Math.sign(b - y); E.push([x, y]); }
  return E;
}
