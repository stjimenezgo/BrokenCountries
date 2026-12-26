// Los países vecinos poblados (src/game/vecinos.js): que lo dibujado caiga en la tierra de su país y que ninguno se vea vacío.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { buildMap, N } from '../../src/game/map.js';
import { CIUDADES, VIAS, bajoNombre, cercaDeRio, claveDe, esquinasDe, paisEn, poblar } from '../../src/game/vecinos.js';
import { USOS } from '../../src/game/campo.js';
import { CLIMA } from '../../src/game/clima.js';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), map = buildMap(), todas = [...poblar(map).values()];
// Lo que está mal puesto: mar, río, Colombia, otro país, o encima de un nombre.
const mal = (l) => l.filter((b) => paisEn(map, b.i, b.j) !== b.pais || map.at(b.i, b.j)?.water || map.at(b.i, b.j)?.rio || cercaDeRio(b.i + 0.5, b.j + 0.5, 0.9) || bajoNombre(b.i + 0.5, b.j + 0.5));
const seSale = (V) => V.flatMap((P) => esquinasDe(P).slice(1).flatMap(([a, b], k) => {
  const [c, d] = esquinasDe(P)[k], i = Math.min(a, c), j = Math.min(b, d), lados = b === d ? [[i, j - 1], [i, j]] : [[i - 1, j], [i, j]];
  const colombia = lados.some(([p, q]) => { const t = map.at(p, q); return t?.region && t.region !== 'vecino'; });
  return colombia || !lados.some(([p, q]) => paisEn(map, p, q)) ? [[a, b]] : [];
}));

export const pruebas = [
  ['cada ciudad, pueblo y finca cae en tierra de su país, fuera del agua, de los ríos y de los nombres', () => {
    assert.ok(todas.length > 400);
    assert.deepEqual(mal(todas), []);
  }],
  ['las vías van por tierra de los vecinos, nunca por Colombia ni por mar abierto', () => { assert.deepEqual(seSale(VIAS), []); }],
  ['MUTANTE una finca en Colombia, una en el lago y una vía que cruza la frontera se notan', () => {
    assert.equal(mal([{ i: 24, j: 24, pais: 'venezuela' }, { i: 33, j: 7, pais: 'venezuela' }]).length, 2);
    assert.ok(seSale([[[31, 13], [27, 13]]]).length > 0);
  }],
  ['ningún vecino se ve vacío: todos tienen ciudad, y la mitad de la tierra de Venezuela y de Ecuador en el tablero está ocupada', () => {
    for (const p of ['venezuela', 'ecuador', 'peru', 'brasil', 'panama', 'costarica']) assert.ok(todas.some((b) => b.pais === p && b.tipo === 'ciudad'), `${p} sin ciudad`);
    for (const p of ['venezuela', 'ecuador']) {
      const tierra = map.tiles.filter((t) => t.pais === p && !t.rio && !bajoNombre(t.i + 0.5, t.j + 0.5)), claves = new Set(todas.map((b) => claveDe(b.i, b.j)));
      const parte = tierra.filter((t) => claves.has(claveDe(t.i, t.j))).length / tierra.length;
      assert.ok(parte > 0.5, `${p}: ${parte.toFixed(2)}`);
    }
    for (const [n, c] of Object.entries(CIUDADES)) assert.equal(paisEn(map, ...c.en), c.pais, n);
  }],
  ['los usos y los climas existen', () => {
    for (const b of todas) { assert.ok(CLIMA[b.zona], b.zona); if (b.tipo === 'finca') assert.ok(USOS[b.uso], b.uso); }
  }],
  ['es solo dibujo: ni el modelo ni lo que reparte el suelo ni las reglas de tocar leen a los vecinos', () => {
    const leen = readdirSync(path.join(raiz, 'src'), { recursive: true }).filter((f) => f.endsWith('.js') && /from ['"][./]*(game\/)?vecinos\.js['"]/.test(readFileSync(path.join(raiz, 'src', f), 'utf8'))).map((f) => f.replaceAll('\\', '/')).sort();
    assert.deepEqual(leen, ['game/iso.js', 'game/v3d/terreno.js', 'game/v3d/vecinos.js', 'game/v3d/vegetacion.js', 'game/v3d/vista3d.js']);
  }],
];
