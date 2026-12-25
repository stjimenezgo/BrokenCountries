// Mapa de baldosas de una Colombia estilizada. Cada letra es una región del modelo y la misma letra en MAYÚSCULA es su cordillera;
// '~' es mar, '.' es tierra extranjera sin jugar y 'v' es el país vecino estable.
// De oeste a este: costa del Pacífico, cordillera Occidental, valle del Cauca, Central, valle del Magdalena, Oriental y Llanos.
import { HITOS } from './hitos.js';
const MASK = [
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~ccc~~~~~~',
  '~~~~~~~~~~~~~~~~~~~~~~~~cccccc~~~~~~',
  '~~~~~~~~~~~~~~~~~~~~~cccccccc.~~~~~~',
  '~~~~~~~~~~~~~~cccccccccccccc..~~~~~~',
  '~~~~~~~~~~~~cccccccccCCcccc....~~~~~',
  '~~~~~~~~~~~cccccccccCCCccC..........',
  '~~~~~~~~~~cccccccccccCcccC..........',
  '~~~~~~~~aaaaaacccccccssssSss........',
  '~~~~~pp~aaaaaaaccccssssssSss........',
  '~~~~ppp~aaaaaaaaccssssssSSss........',
  '~~~~ppaAaaaaaaaassssssssSSss........',
  '~~~pppaAaaaaaaaassssssssSSlll.......',
  '~~~pppaAaaaaaaaassssssssSSllllll....',
  '~~~pppaAaaaaaaaabbbbbbbbbbBlllllll..',
  '~~~pppaAaaaaaaaabbbbbbbbbbBllllllll.',
  '~~~pppaAaaaaAbbbbBbbbbbbbbBlllllllll',
  '~~pppppPaaaAABbbbBbbbbbbbbBlllllllll',
  '~~pppppPaaaaAbbbbBbbbbbbbbblllllllll',
  '~~ppppppppppPbbbbbbbbbbbbbBlllllllll',
  '~~pppppPppppPbbbBbbbbbbbbBlllllllll.',
  '~~pppppPppppPbbbBbbbbbbBBlllllllll..',
  '~~pppppPppppPbbbbBbbbBBllllllllll...',
  '~~pppppPpppPPbbbbBBlllllllllllll....',
  '~~pppppPppPPbbbBBllllllllllllll.....',
  '~~~ppppPppPBBbBllllllllllllllll.....',
  '~~~ppppppPPllllllllllllllllll.......',
  '~~~vvvvvppPllllllllllllllllll.......',
  '~~vvvvvvvvlllllllllllllllllll.......',
  '~~vvvvvvvvvlllllllllllllllll........',
  '~~vvvvvvvvv...llllllllllllll........',
  '~~~vvvvvvv........llllllllll........',
  '~~~~.................lllllll........',
  '~~~~....................llll........',
  '~~~~.....................lll........',
  '~~~~.....................ll.........',
  '~~~~................................',
];
// Lado del tablero (cuadrado) en baldosas y sus mitades. INV: única fuente del tamaño: la vista 3D (comun.js) y toque.js lo toman de aquí.
export const N = MASK.length, MITAD = N / 2, MEDIO = MITAD - 0.5;

export const CODE_TO_REGION = { c: 'caribe', a: 'antioquia', b: 'andina', s: 'santanderes', p: 'pacifico', l: 'llanos', v: 'vecino' };

// Capitales [fila, columna] (donde se agrupan los servicios y aparecen las protestas).
const CAPITALS = { caribe: [4, 18], antioquia: [12, 12], andina: [16, 21], santanderes: [9, 20], pacifico: [20, 10], llanos: [15, 29], vecino: [28, 6] };

// Ríos: `camino` son baldosas [columna, fila] de la fuente a la boca, en tramos rectos; `sigue` son puntos sueltos fuera del tablero. Los usa v3d/relieve.js.
// INV: por donde pasa un río no se construye (t.rio) y el cauce no se sale de su baldosa: no moja el lote de al lado.
export const CAUCES = [
  { id: 'magdalena', ancho: 0.24, camino: [[14, 23], [14, 18], [16, 18], [16, 6], [17, 6], [17, 3]], sigue: [[17.6, 2.4], [17.8, 0], [17.8, -6]] },
  { id: 'cauca', ancho: 0.18, camino: [[8, 22], [8, 13], [9, 13], [9, 10], [11, 10], [11, 8], [13, 8], [13, 7], [16, 7]], sigue: [] },
  { id: 'atrato', ancho: 0.17, camino: [[5, 17], [5, 11], [6, 11], [6, 9]], sigue: [[7.4, 9.4], [7.6, 8.4]] },
  { id: 'meta', ancho: 0.2, camino: [[27, 17], [30, 17], [30, 16], [33, 16], [33, 15], [35, 15]], sigue: [[38, 15.2], [43, 15.6], [49, 15.4]] },
  { id: 'guaviare', ancho: 0.2, camino: [[24, 21], [27, 21], [27, 20], [30, 20], [30, 19], [34, 19]], sigue: [[36.5, 19.2], [42, 18.6], [49, 18.9]] },
  { id: 'caqueta', ancho: 0.22, camino: [[15, 25], [18, 25], [18, 26], [21, 26], [21, 27], [24, 27], [24, 28], [27, 28]], sigue: [[29.5, 28.8], [34, 30.2], [41, 30.8], [49, 32]] },
];
// La Amazonía es el sur de los Llanos (y la selva de fuera a esa altura). La usan el clima, las plantas, el color del suelo y la vista 2D.
export const FILA_AMAZONIA = 21;
export const enAmazonia = (t) => t.region === 'llanos' && t.j > FILA_AMAZONIA;

// Ruido determinista para que el mapa sea igual en cada partida.
export function hash(a, b = 0, c = 0) {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// El campo: qué hay en cada baldosa construible que no es ciudad (letras de USOS, en campo.js; '.' es monte). En blanco: ciudad, cordillera, río, mar o tierra de fuera.
// INV: a cada región le quedan de ciudad las baldosas que piden las empresas y los barrios de la partida más llena (tools/toque.prueba.js lo mide): si faltan, ocupacion.js deja empresas sin sitio.
const SIEMBRA = [
  '                           SSy      ',
  '                         bby.y      ',
  '                         bqCC       ',
  '                         qqC        ',
  '                         g          ',
  '           gm                       ',
  '          gg                        ',
  '        bbg             u xx        ',
  '     ..                   x.        ',
  '    .X                    PP        ',
  '    .X                    g.        ',
  '   ..                  i  .g        ',
  '   x. X               yu  gP   r    ',
  '   .X O                  E       g  ',
  '   .. .                  t       g. ',
  '   x. X      k           f          ',
  '  .x. .       k                   gg',
  '  .       kk kr                 rgg.',
  '  x      zzz k             q    r.g.',
  '             r            qrgP      ',
  '  .X         g k         Pq    rg.  ',
  '  x.         r kg      P    qg.g.   ',
  '  .x         h kP  gg.x..g.x...g    ',
  '  x.        th   Pg.x.....x....     ',
  '   .x        t gPx.X....x......     ',
  '   x.q     .xgX    X.x.g.....       ',
  '        ux ..x..gX    X......       ',
  '          ..x.....x.X    X...       ',
  '           ....x....x..X            ',
  '              ....x.. ..X...        ',
  '                  ...x......        ',
  '                     .......        ',
  '                        ....        ',
  '                         ...        ',
  '                         ..         ',
  '                                    ',
];

export function buildMap() {
  const rows = MASK.length, cols = MASK[0].length;
  const tiles = [];
  const at = (i, j) => (i >= 0 && j >= 0 && i < cols && j < rows ? tiles[j * cols + i] : null);
  // INV: byRegion (ciudad) y campo se reparten las baldosas donde se construye. La cordillera, el río y los edificios propios (hitos.js) son de su región (t.region: color, borde y selección) y no están en ninguna.
  const byRegion = {}, campo = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const ch = MASK[j][i];
      const region = CODE_TO_REGION[ch.toLowerCase()] ?? null;
      const t = { i, j, ch, region, water: ch === '~', foreign: ch === '.', h: 0, idx: tiles.length, sierra: !!region && ch !== ch.toLowerCase(), rio: null, hito: null, siembra: SIEMBRA[j][i] };
      // Alturas de la vista 2D: la cordillera arriba, los Andes a media altura.
      if (t.sierra) t.h = 2;
      else if (region === 'andina' || region === 'santanderes' || region === 'antioquia') t.h = 1;
      tiles.push(t);
    }
  }
  for (const r of CAUCES) for (const [i, j] of baldosasDe(r)) { const t = at(i, j); t.rio = r.id; t.h = 0; }
  for (const h of HITOS) at(h.i, h.j).hito = h;
  for (const t of tiles) if (t.region && !t.sierra && !t.rio && !t.hito) (SIEMBRA[t.j][t.i] === ' ' ? (byRegion[t.region] ||= []) : campo).push(t);
  // Orden de ocupación: primero las baldosas cercanas a la capital (las ciudades crecen desde el centro).
  for (const [reg, list] of Object.entries(byRegion)) {
    const [cj, ci] = CAPITALS[reg];
    for (const t of list) t.dist = Math.hypot(t.i - ci, t.j - cj) + 1.5 * hash(t.i, t.j, 7);
    list.sort((a, b) => a.dist - b.dist);
  }
  const capitals = {};
  for (const [reg, [cj, ci]] of Object.entries(CAPITALS)) capitals[reg] = at(ci, cj);
  return { rows, cols, tiles, byRegion, campo, capitals, at };
}

// Las baldosas por donde pasa un río, en orden.
export function baldosasDe({ camino }) {
  const out = [camino[0]];
  for (let k = 1; k < camino.length; k++) {
    let [i, j] = camino[k - 1];
    const [a, b] = camino[k];
    while (i !== a || j !== b) { i += Math.sign(a - i); j += Math.sign(b - j); out.push([i, j]); }
  }
  return out;
}
