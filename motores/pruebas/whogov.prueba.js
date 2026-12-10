// Pruebas del recuento de entradas y salidas de partidos del gabinete (tools/whogov_eventos.js) y de
// datos/whogov_eventos.json, la validación de la coalición de gobierno de M8 (2015-2025).
// El csv original (82 MB) no está en el repositorio: estas pruebas rehacen los eventos desde los partidos
// por año guardados y comprueban que M8 cite la misma cifra.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { leerCsv, partidosPorAnio, eventos } from '../../tools/whogov_eventos.js';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const datos = JSON.parse(readFileSync(path.join(raiz, 'datos', 'whogov_eventos.json'), 'utf8'));
const guardados = () => new Map(Object.entries(datos.partidos_por_anio).map(([t, l]) => [Number(t), new Set(l)]));
const fila = (year, party, minister = '1') => ({ year, party, minister });

export const pruebas = [
  ['leerCsv: comillas, comas y comillas dobles dentro de un campo, NA sin comillas y fin de línea CRLF', () => {
    assert.deepEqual(leerCsv('"a","b,c",NA\r\n"d ""e""",1,\n'), [['a', 'b,c', 'NA'], ['d "e"', '1', '']]);
  }],

  ['partidosPorAnio: solo filas con minister = 1 y con partido (independent, unknown y NA no cuentan)', () => {
    const p = partidosPorAnio([fila(2020, 'plc'), fila(2020, 'independent'), fila(2020, 'unknown'), fila(2020, 'NA'), fila(2020, 'pcc', '0'), fila(2021, 'cd')]);
    assert.deepEqual([...p.get(2020)], ['plc']);
    assert.deepEqual([...p.get(2021)], ['cd']);
  }],

  ['eventos: entradas y salidas entre fotos seguidas; el primer año lee la foto anterior; año sin foto se reporta', () => {
    const p = new Map([[2014, new Set(['a', 'b'])], [2015, new Set(['b', 'c'])], [2017, new Set(['c'])]]);
    const r = eventos(p, 2015, 2017);
    assert.deepEqual(r.anios, [{ anio: 2015, entradas: ['c'], salidas: ['a'] }]);
    assert.deepEqual(r.sin_foto, [2016, 2017]);
    assert.equal(r.total, 2);
  }],

  ['MUTANTE: contar a los independientes como partido cambia el recuento y se detecta', () => {
    const filas = [fila(2014, 'plc'), fila(2015, 'plc'), fila(2015, 'independent')];
    assert.equal(eventos(partidosPorAnio(filas), 2015, 2015).total, 0);
    const mal = filas.map((f) => (f.party === 'independent' ? { ...f, party: 'indep' } : f));
    assert.equal(eventos(partidosPorAnio(mal), 2015, 2015).total, 1);
  }],

  ['whogov_eventos.json: los eventos guardados salen de los partidos por año guardados', () => {
    const p = guardados();
    assert.deepEqual(eventos(p, 2015, 2025), datos.validacion_m8);
    const c = eventos(p, 2013, 2025);
    assert.deepEqual({ total: c.total, entradas: c.entradas, salidas: c.salidas }, datos.con_2013_y_2014);
  }],

  ['2015-2025: 33 eventos (19 entradas y 14 salidas); 2013 y 2014 no tienen ninguno, así que el corte no quita nada', () => {
    const v = datos.validacion_m8;
    assert.deepEqual([v.total, v.entradas, v.salidas, v.sin_foto.length], [33, 19, 14, 0]);
    assert.equal(eventos(guardados(), 2013, 2014).total, 0);
    assert.equal(datos.filas_colombia, 1163);
    assert.deepEqual(datos.renombres_con_el_mismo_id, []);
  }],

  ['M8 cita la misma cifra que el recuento (su copia la iguala la prueba del contrato)', () => {
    const v = datos.validacion_m8;
    const m8 = JSON.parse(readFileSync(path.join(raiz, 'datos', 'motores', 'M8.json'), 'utf8'));
    const val = m8.validacion.find((x) => /whogov/.test(x.serie) && /^2015-2025/.test(x.periodo));
    assert.ok(val, 'M8 valida la coalición con WhoGov desde 2015');
    assert.match(val.serie, new RegExp(`${v.total} eventos de partidos en 2015-2025, ${v.entradas} entradas y ${v.salidas} salidas`));
  }],
];
