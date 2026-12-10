// Pruebas del conteo de episodios de alianza social y política sin armados (tools/alianzas_conteo.js), la
// cifra de contexto del cruce ideas_movimientos.alianzas en datos/matriz_choques.json.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { episodiosSocialesPoliticos, esEpisodioSocialPolitico } from '../../tools/alianzas_conteo.js';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const leer = (n) => JSON.parse(readFileSync(path.join(raiz, 'datos', n), 'utf8'));
const sociales = leer('alianzas_sociales_politicas.json');
const hecho = (desde, ...tipos) => ({ id: tipos.join('-'), desde, actores: tipos.map((tipo) => ({ tipo })) });

export const pruebas = [
  ['la regla: un actor social, un partido o el gobierno, y ningún armado ni narcotráfico', () => {
    assert.ok(esEpisodioSocialPolitico(hecho(2000, 'sindicato', 'partido')));
    assert.ok(esEpisodioSocialPolitico(hecho(2000, 'iglesia', 'gobierno', 'externo')));
    assert.ok(!esEpisodioSocialPolitico(hecho(2000, 'movimiento', 'gremio')), 'sin partido ni gobierno');
    assert.ok(!esEpisodioSocialPolitico(hecho(2000, 'partido', 'gobierno')), 'sin actor social');
  }],

  ['MUTANTE: un armado o el narcotráfico entre los actores saca al hecho del conteo', () => {
    for (const a of ['armado_guerrilla', 'armado_paramilitar', 'narcotrafico']) assert.ok(!esEpisodioSocialPolitico(hecho(2000, 'movimiento', 'partido', a)), a);
  }],

  ['la ventana es por el año en que empieza el hecho, con los dos extremos incluidos; sin desde no cuenta', () => {
    const h = [hecho(1993, 'sindicato', 'gobierno'), hecho(1994, 'sindicato', 'gobierno'), hecho(2026, 'sindicato', 'gobierno'), hecho(null, 'sindicato', 'gobierno')];
    assert.deepEqual(episodiosSocialesPoliticos(h).map((x) => x.desde), [1994, 2026]);
  }],

  ['la base da 11 episodios desde 1994 y 7 desde 2013, y la base documentada (la unión) da los mismos', () => {
    const ids = episodiosSocialesPoliticos(sociales).map((h) => h.id);
    assert.equal(ids.length, 11);
    assert.equal(episodiosSocialesPoliticos(sociales, { desde: 2013 }).length, 7);
    assert.deepEqual(episodiosSocialesPoliticos(leer('alianzas_documentadas.json')).map((h) => h.id), ids);
    assert.equal(episodiosSocialesPoliticos(leer('alianzas_armadas_politicas.json')).length, 0);
  }],

  ['el cruce de la matriz de choques cita la misma cifra que el filtro', () => {
    const cruce = leer('matriz_choques.json').find((c) => c.id === 'ideas_movimientos.alianzas');
    const p = cruce.parametros.find((x) => x.id_fuente === 'archivo:datos/alianzas_sociales_politicas.json');
    assert.equal(p.central, episodiosSocialesPoliticos(sociales).length);
    assert.match(p.unidad, new RegExp(`\\(${episodiosSocialesPoliticos(sociales, { desde: 2013 }).length} desde 2013\\)`));
  }],
];
