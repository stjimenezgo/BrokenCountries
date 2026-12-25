// Mapa de baldosas de Colombia. Cada letra es una región del modelo y la misma letra en MAYÚSCULA es su cordillera; '~' es mar, 1 a 4 son los vecinos donde no se juega (PAISES)
// y 'v' es Ecuador: allá se dibujan las empresas que se mudan (la región 'vecino').
// La forma sale del contorno real (Natural Earth) con una proyección propia: la zona andina, donde está casi toda la gente, va más ancha de lo que es, y los Llanos y la selva, más angostos.
// De oeste a este: costa del Pacífico, cordillera Occidental, valle del Cauca, Central, valle del Magdalena, Oriental y Llanos.
import { HITOS } from './hitos.js';
const MASK = [
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
  '~~~c~~~~~~~~~~~~~~~~~~~~~~~~~~~~ccc~~~~~~~~~',
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~cccc1~~~~~~~~~',
  '~~c~~~~~~~~~~~~~~~~~~~~~cc~~ccccc1~~111~~~~~',
  '~~~~~~~~~~~~~~~~~~~~cc~cccCCcccc1~~111111~~~',
  '~~~~~~~~~~~~~~~~~~cccccccCCCccC11~11111111~~',
  '~~~~~~~~~~~~~~~~~cccccccccCcccC11~~111111111',
  '~~~~~~~~~~~~~~~~~ccccccccccccC111~~111111111',
  '~~~44444~~~~~~~ccccccccccccccC111~~111111111',
  '44444~444~~~~~cccccccccccccssS11111111111111',
  '444~~~~444~~aacccccccccccccssSS1111111111111',
  '444~~~~444p~aaccccccccccccccssS1111111111111',
  '~44~~~4444p~aaaccccaaaccccccssS1111111111111',
  '~44~~~~444ppaaccaaaaaacccccsssS1111111111111',
  '~~~~~~~~ppppaaaaaaaaaaaccssssssS111111111111',
  '~~~~~~~~pppppaAaaaaaaaaccsssssSS111111111111',
  '~~~~~~~~~pppaaAaaaaaaaaasssssssSllll11111111',
  '~~~~~~~~~pppaaAaaaaaaaassssssssSllll11111111',
  '~~~~~~~~~ppppaAaaaaaaaassssssssSlllll1111111',
  '~~~~~~~~~ppppPpaaaaaaabsssssbbbBllllllll1111',
  '~~~~~~~~~pppppPaaaAabbbbbbbbbbBBllllllll1111',
  '~~~~~~~~~pppppPaaaAabbbbbbbbbbBlllllllll1111',
  '~~~~~~~~~pppppPaaaAbbbbbbbbbbBBlllllllll1111',
  '~~~~~~~~~~pppPpaaaAbbbbbbbbbBBllllllllll1111',
  '~~~~~~~~~~pppPppaAbbbbbbbbbbBlllllllllll1111',
  '~~~~~~~~~~pppPppaBbbbbbbbbbBBlllllllllll1111',
  '~~~~~~~~~~ppPppppBbbbbbbbbbBllllllllllll1111',
  '~~~~~~~~~~ppPppppBbbbbbbbBBlllllllllllll1111',
  '~~~~~~~~~~ppPpppBbbbbbbbbBllllllllllllll1111',
  '~~~~~~~~~pppPpppBbbbbbbBBlllllllllllllll1111',
  '~~~~~~~~~ppPppppBbbbbbBBllllllllllllllll1111',
  '~~~~~~~ppppPpppPbbbbBlllllllllllllllllll1111',
  '~~~~~~ppppPppPbbbbBBllllllllllllllllllll1111',
  '~~~~~ppppPppPbbbBBlllllllllllllllllll3333111',
  '~~~~~pppPPpPllllllllllllllllllllllll33333111',
  '~~~vvvvvvppllllllllllllllllllllllllll3333333',
  '~~~vvvvvvvvvvvvvllllllllllllllllllll33333333',
  '~~vvvvvvvvvvvvvvvv22222llllllllllllll3333333',
  '~~vvvvvvvvvvvvvv222222222llllllllllll3333333',
  '~~vvvvvvvvvvvv22222222222222lllllllll3333333',
  '~~~vvvvv22222222222222222222222llllll3333333',
  '~~2vvv222222222222222222222222222llll3333333',
  '~22vv22222222222222222222222222222lll3333333',
  '~~222222222222222222222222222233333333333333',
];
// Lado del tablero (cuadrado) en baldosas y sus mitades. INV: única fuente del tamaño: la vista 3D (comun.js) y toque.js lo toman de aquí.
export const N = MASK.length, MITAD = N / 2, MEDIO = MITAD - 0.5;

export const CODE_TO_REGION = { c: 'caribe', a: 'antioquia', b: 'andina', s: 'santanderes', p: 'pacifico', l: 'llanos', v: 'vecino' };

// Los vecinos por tierra. INV: las claves son los id de BORDERS (config.js): de ahí salen la tensión y los flujos de cada frontera.
export const PAISES = { 1: 'venezuela', 2: 'peru', 3: 'brasil', 4: 'panama', v: 'ecuador' };

// Capitales [fila, columna] (donde se agrupan los servicios y aparecen las protestas).
const CAPITALS = { caribe: [5, 22], antioquia: [18, 19], andina: [24, 24], santanderes: [14, 27], pacifico: [28, 14], llanos: [26, 31], vecino: [37, 7] };

// Ríos: `camino` son baldosas [columna, fila] de la fuente a la boca, en tramos rectos; `sigue` son puntos sueltos fuera del tablero. Los usa v3d/relieve.js.
// INV: por donde pasa un río no se construye (t.rio) y el cauce no se sale de su baldosa: no moja el lote de al lado.
export const CAUCES = [
  { id: 'magdalena', ancho: 0.24, camino: [[15, 33], [15, 32], [17, 32], [17, 31], [18, 31], [18, 29], [19, 29], [19, 27], [20, 27], [20, 24], [21, 24], [21, 20], [23, 20], [23, 17], [24, 17], [24, 14], [25, 14], [25, 11], [24, 11], [24, 9], [22, 9], [22, 7], [21, 7], [21, 4]], sigue: [[21.5, 3.4], [21.8, 1], [21.8, -6]] },
  { id: 'cauca', ancho: 0.18, camino: [[12, 31], [12, 30], [13, 30], [13, 26], [14, 26], [14, 24], [15, 24], [15, 23], [16, 23], [16, 20], [17, 20], [17, 15], [19, 15], [19, 13], [20, 13], [20, 11], [23, 11], [23, 10], [24, 10]], sigue: [] },
  { id: 'atrato', ancho: 0.17, camino: [[13, 21], [12, 21], [12, 17], [11, 17], [11, 13]], sigue: [[11.5, 12.4], [11.6, 11.4]] },
  { id: 'meta', ancho: 0.2, camino: [[28, 26], [29, 26], [29, 24], [31, 24], [31, 22], [34, 22], [34, 21], [37, 21], [37, 20], [39, 20]], sigue: [] },
  { id: 'guaviare', ancho: 0.2, camino: [[24, 30], [25, 30], [25, 31], [31, 31], [31, 30], [34, 30], [34, 28], [38, 28], [38, 27], [39, 27]], sigue: [] },
  { id: 'orinoco', ancho: 0.26, camino: [[39, 30], [39, 19]], sigue: [[40.4, 17.6], [42.5, 15.2], [48, 13.8], [57, 13.2]] },
  { id: 'caqueta', ancho: 0.22, camino: [[15, 34], [19, 34], [19, 35], [24, 35], [24, 36], [29, 36], [29, 37], [33, 37], [33, 38], [36, 38]], sigue: [[38.5, 38.6], [43, 39.8], [49, 40.4], [57, 42]] },
  { id: 'putumayo', ancho: 0.2, camino: [[13, 35], [16, 35], [16, 36], [23, 36], [23, 37], [26, 37], [26, 38], [29, 38], [29, 39], [32, 39], [32, 40], [36, 40]], sigue: [[38.5, 40.6], [42.5, 42.4], [47, 46], [51, 57]] },
];
// La Amazonía es el sur de los Llanos (y la selva de fuera a esa altura). La usan el clima, las plantas, el color del suelo y la vista 2D.
export const FILA_AMAZONIA = 30;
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
  '                                            ',
  '   .                            y.y         ',
  '                              y.y.          ',
  '                            .SS.y           ',
  '                            bbC.            ',
  '                             C              ',
  '                            C.              ',
  '                            q               ',
  '               gg           C               ',
  '              ggm.         xx               ',
  '            bbgg.mg       q.x               ',
  '          . bbg.ggm.      qq                ',
  '          . gg..gg.X Xrg. q.                ',
  '          . g..gO     .q. q                 ',
  '        ..x ..         .                    ',
  '        ..X ..         .                    ',
  '         .. ..                  P.g.        ',
  '         ..  .                y rP.g        ',
  '         x.. .          Pu      grP.g       ',
  '         .xX            Puig    .P.gP.g     ',
  '         .X  .            h E   r.g.g       ',
  '          .              f htt rgr    .     ',
  '         ..    k            t      g.g.     ',
  '                                  g.g.g     ',
  '                k                  g..g     ',
  '                k                  .g..     ',
  '                z k                g..g     ',
  '                z k        qq      g..      ',
  '                 k        Pqq               ',
  '                 k       Pqgg.   x .X..     ',
  '                 r r      g.x.x    ..x.     ',
  '       .X     z    g gx..       ..X...X.    ',
  '      qxu           g..x..x...x.....X...    ',
  '     xx.x x   P   ggx...x...x....X...       ',
  '     xx.  . xg.     .x..... ..X.....        ',
  '         ..x.    x.      ...X....X...       ',
  '                              ......        ',
  '                           ..     .X.       ',
  '                         .    ...           ',
  '                            .    ....       ',
  '                               .            ',
  '                                 ....       ',
  '                                  ...       ',
  '                                            ',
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
      const t = { i, j, ch, region, pais: PAISES[ch] ?? null, water: ch === '~', foreign: !region && ch !== '~', h: 0, idx: tiles.length, sierra: !!region && ch !== ch.toLowerCase(), rio: null, hito: null, siembra: SIEMBRA[j][i] };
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
