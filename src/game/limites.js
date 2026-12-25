// Los países vecinos en el mapa: el nombre de cada uno sobre su tierra o su mar y las líneas que los separan. Lo dibujan v3d/limites.js e iso.js.
// Coordenadas de tablero [columna, fila], con decimales: el centro de la baldosa (i, j) es [i + 0,5, j + 0,5].
// INV: los id de tierra son los de BORDERS (config.js) y los de PAISES (map.js).
// Ecuador no va aquí: su nombre ya lo pone la ficha de la región 'vecino'.
export const NOMBRES = [
  { id: 'venezuela', texto: 'VENEZUELA', en: [37.6, 15], alto: 1.5 },
  { id: 'brasil', texto: 'BRASIL', en: [40.4, 36.4], alto: 1.4 },
  { id: 'peru', texto: 'PERÚ', en: [20.5, 41.6], alto: 1.5 },
  { id: 'panama', texto: 'PANAMÁ', en: [2.6, 9.9], alto: 0.9 },
  { texto: 'MAR CARIBE', en: [14.5, 2.6], alto: 1.25, mar: true },
  { texto: 'OCÉANO PACÍFICO', en: [2.4, 28.6], alto: 1.0, mar: true },
  { texto: 'COSTA RICA', en: [-4.4, 9.9], alto: 0.75 },
  { texto: 'NICARAGUA', en: [-3.2, 2.6], alto: 0.75, mar: true },
  { texto: 'HONDURAS', en: [1.6, -3.4], alto: 0.75, mar: true },
  { texto: 'JAMAICA', en: [14, -3.9], alto: 0.8, mar: true },
  { texto: 'HAITÍ', en: [25, -4.6], alto: 0.75, mar: true },
  { texto: 'REP. DOMINICANA', en: [33.2, -5.2], alto: 0.75, mar: true },
];

// Las aristas entre dos países vecinos, unidas en líneas y con las esquinas recortadas. La de Colombia no va aquí: esa la pinta el suelo (v3d/terreno.js).
// `fuera`: cuántas baldosas sigue recta la línea que llega al borde del tablero.
export function lineasDeTierra(map, fuera = 0) {
  const paso = new Map(), une = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) { const k = p.join(); (paso.get(k) ?? paso.set(k, []).get(k)).push(q); } };
  for (const t of map.tiles) if (t.pais) for (const [di, dj, a, b] of [[1, 0, [t.i + 1, t.j], [t.i + 1, t.j + 1]], [0, 1, [t.i, t.j + 1], [t.i + 1, t.j + 1]]]) {
    const q = map.at(t.i + di, t.j + dj)?.pais;
    if (q && q !== t.pais) une(a, b);
  }
  const lineas = [], quita = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) { const L = paso.get(p.join()); L.splice(L.findIndex((x) => x[0] === q[0] && x[1] === q[1]), 1); } };
  const sale = ([i, j]) => [i === 0 ? -1 : i === map.cols ? 1 : 0, j === 0 ? -1 : j === map.rows ? 1 : 0];
  for (;;) {
    const libres = [...paso].filter(([, L]) => L.length), k = (libres.find(([, L]) => L.length === 1) ?? libres[0])?.[0];   // primero las puntas: si no, la línea se parte
    if (!k) break;
    let p = k.split(',').map(Number); const L = [p];
    for (let q; (q = paso.get(p.join())?.[0]);) { quita(p, q); L.push(q); p = q; }
    let R = L;
    for (let v = 0; v < 2; v++) { const S = [R[0]]; for (let m = 0; m < R.length - 1; m++) { const [a, b] = R[m], [c, d] = R[m + 1]; S.push([a * 0.75 + c * 0.25, b * 0.75 + d * 0.25], [a * 0.25 + c * 0.75, b * 0.25 + d * 0.75]); } R = [...S, R.at(-1)]; }
    if (fuera) { const [a, b] = sale(R[0]), [c, d] = sale(R.at(-1)); if (a || b) R.unshift([R[0][0] + a * fuera, R[0][1] + b * fuera]); if (c || d) R.push([R.at(-1)[0] + c * fuera, R.at(-1)[1] + d * fuera]); }
    lineas.push(R);
  }
  return lineas;
}

// Los límites en el mar, de los puntos de cada tratado pasados al tablero y arrimados a la costa dibujada. Alrededor de San Andrés van corridos: el archipiélago está
// más cerca del continente que en la realidad y la línea tiene que dejarlo de este lado. firme: false = sin acuerdo vigente (Venezuela no tiene tratado; Costa Rica no ratificó el del Caribe).
export const MARITIMOS = [
  { id: 'ecuador', firme: true, linea: [[5, 35], [4.2, 34.3], [-1.2, 34.1]] },                                                    // Liévano-Lucio, 1975: el paralelo de la frontera
  { id: 'panama', firme: true, linea: [[8, 14], [6.4, 16], [5.2, 17.8], [3.2, 23.4], [-1.7, 23.4]] },                            // Liévano-Boyd, 1976, en el Pacífico
  { id: 'costarica', firme: true, linea: [[-1.7, 23.4], [-1.7, 28.8], [-2.2, 30.3]] },                                          // Lloreda-Gutiérrez, 1984
  { id: 'panama', firme: true, linea: [[10, 11], [10.2, 9.4], [10.2, 5.5], [8.6, 2.9], [6.9, 2.9], [5.2, 4.6], [3.6, 6.3]] },    // Liévano-Boyd, en el Caribe
  { id: 'costarica', firme: false, linea: [[3.6, 6.3], [3.1, 6.9], [0.6, 6.9]] },                                               // Fernández-Facio, 1977
  { id: 'nicaragua', firme: true, linea: [[7.4, 0.2], [1.9, 0.2], [1.5, 2], [1.2, 3.2], [1.4, 4.6], [2.6, 5], [3.7, 4.4], [5, 3.9]] },   // fallo de la Corte Internacional de Justicia, 2012
  { id: 'honduras', firme: true, linea: [[1.6, -2], [5, -2], [5, -3.1], [4.8, -3.6]] },                                         // Ramírez-López, 1986
  { id: 'jamaica', firme: true, linea: [[6.4, -1.9], [7.3, -1.6], [9, -1.5], [22.5, -2.9]] },                                   // Sanín-Robertson, 1993
  { id: 'haiti', firme: true, linea: [[22.5, -2.9], [27.7, -3.5]] },                                                            // Liévano-Brutus, 1978
  { id: 'dominicana', firme: true, linea: [[27.7, -3.5], [33.1, -3.4], [36.8, -3.9]] },                                         // Liévano-Jiménez, 1978
  { id: 'venezuela', firme: false, linea: [[35, 2], [35.3, 1.2], [35.2, 0.3], [35, -1.5], [34.9, -3.4]] },                      // línea media: no hay tratado
];

export const dentro = (map, [x, y]) => x >= 0 && y >= 0 && x <= map.cols && y <= map.rows;

// Por dónde limita cada vecino. Kilómetros de la Cancillería; los tratados, en docs/MODELO.md, sección 20.
export const VECINOS = {
  venezuela: '2.219 km por tierra. En el Caribe el límite no está acordado.',
  brasil: '1.645 km por la selva.',
  peru: '1.626 km, casi todos por el río Putumayo.',
  ecuador: '586 km por tierra. En el Pacífico, el paralelo acordado en 1975.',
  panama: '266 km de selva, sin carretera. En el Caribe y el Pacífico, la línea acordada en 1976.',
};
