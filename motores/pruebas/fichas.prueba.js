// Pruebas del lector de fichas (tools/fichas.js → datos/contrafactuales.json).
// Formato de tools/pruebas.js: los «MUTANTE» arman una entrada rota a propósito y pasan solo si el lector la ve.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { armarContrafactuales, evaluarEstado, filasDeLaFicha, ESTADO_E1, ESTADO_DESPUES, PALANCAS, ETAPA_DE_MOTOR } from '../../tools/fichas.js';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const origen = () => JSON.parse(readFileSync(path.join(RAIZ, 'datos', 'contrafactuales_pnd.json'), 'utf8'));
const archivo = () => JSON.parse(readFileSync(path.join(RAIZ, 'datos', 'contrafactuales.json'), 'utf8'));
const R = armarContrafactuales();
const por = (id) => R.contrafactuales.find((c) => c.id === id);

export const pruebas = [
  ['el archivo de datos/ es el que arma el guion hoy (no quedó viejo)', () => {
    assert.deepEqual(JSON.parse(JSON.stringify(R)), archivo());
  }],

  ['los conteos recalculados coinciden con los del archivo de origen (69 + 10, 3 + 5 «efecto», 3 no ejecutables) y no hay avisos', () => {
    assert.deepEqual(R.meta.avisos, []);
    const c = R.meta.conteos;
    assert.equal(c.nucleo_plan_y_transversales, 79);
    assert.deepEqual(c.etiqueta_nucleo, { efecto: 8, techo: 71 });
    assert.equal(c.recalculados.no_ejecutables_hoy, 3);
  }],

  ['cada contrafactual trae etiqueta «efecto» o «techo», palanca, motores y uno de los dos estados', () => {
    for (const c of R.contrafactuales) {
      assert.ok(['efecto', 'techo'].includes(c.etiqueta), `${c.id}: etiqueta ${c.etiqueta}`);
      assert.ok(c.motores.length > 0, `${c.id}: sin motores`);
      assert.ok([ESTADO_E1, ESTADO_DESPUES].includes(c.estado), `${c.id}: estado ${c.estado}`);
      if (c.origen !== 'propuesto_5dic') assert.ok(c.palanca.length > 0, `${c.id}: sin palanca`);
    }
    assert.equal(R.contrafactuales.length, 86);
  }],

  ['las dos variantes del de 1999 (respuesta 12 de Edwin) están, con M11 y M1, y se pueden correr en E1', () => {
    const a = por('CF-1998-UPAC-a');
    const b = por('CF-1998-UPAC-b');
    for (const c of [a, b]) {
      assert.equal(c.origen, 'variante_edwin');
      assert.equal(c.estado, ESTADO_E1);
      assert.ok(c.motores.includes('M11') && c.motores.includes('M1'));
    }
    assert.deepEqual(a.palanca.map((p) => p.clave), ['indexacionUPAC']);
    assert.deepEqual(b.palanca.map((p) => p.clave), ['indexacionUPAC', 'eventoCorte1999']);
  }],

  ['los tres «no ejecutables hoy» ganan M11 (D8) y pasan a E1', () => {
    for (const id of ['CF-1970-4', 'CF-1978-4', 'CF-1998-2']) {
      const c = por(id);
      assert.equal(c.ejecutable_segun_la_ficha, false);
      assert.ok(c.motores_agregados.includes('M11'), id);
      assert.equal(c.estado, ESTADO_E1, id);
    }
  }],

  ['la etapa mínima es la del motor o la palanca más tardía: M6 → E2, M4 municipal → E3, M5 → E4', () => {
    assert.equal(evaluarEstado({ modulos: ['M1', 'M2'], claves: ['ahorroBonanza'] }).etapa_minima, 'E1');
    assert.equal(evaluarEstado({ modulos: ['M2', 'M6'], claves: ['vat'] }).etapa_minima, 'E2');
    assert.equal(evaluarEstado({ modulos: ['M2'], claves: ['ilegal'] }).etapa_minima, 'E3');
    assert.equal(evaluarEstado({ modulos: ['M2', 'M5'], claves: ['vat'] }).etapa_minima, 'E4');
    assert.equal(evaluarEstado({ modulos: ['M3'], claves: ['capacidadTerritorial'] }).estado, ESTADO_DESPUES);
    assert.equal(evaluarEstado({ modulos: ['M3', 'M2'], claves: ['ejecucion', 'fuga'] }).estado, ESTADO_E1);
  }],

  ['M9 no bloquea una corrida de E1: deja la lectura del zoom para E4', () => {
    const e = evaluarEstado({ modulos: ['M1', 'M2', 'M9'], claves: ['ahorroBonanza'] });
    assert.equal(e.estado, ESTADO_E1);
    assert.equal(e.lectura_del_zoom, 'E4');
    assert.equal(por('CF-2010-1').lectura_del_zoom, 'E4');
    assert.equal(por('CF-1970-2').lectura_del_zoom, undefined);
  }],

  ['la fila de la ficha existe y trae la palanca que escribió la ficha', () => {
    const c = por('CF-1970-1');
    assert.equal(c.ficha.fila, 1);
    assert.equal(c.ficha.existe, true);
    assert.match(c.ficha.palanca_en_la_ficha, /targetRevenue/);
    assert.equal(filasDeLaFicha('investigacion/pnd/1970-las-cuatro-estrategias.md').length, 5); // la ficha propone 5; el JSON tomó 4
  }],

  ['toda palanca usada por una ficha tiene su fila en la tabla de etapas, y todo motor su etapa', () => {
    const usadas = new Set(R.contrafactuales.filter((c) => c.origen !== 'propuesto_5dic').flatMap((c) => c.palanca.map((p) => p.clave)));
    for (const k of usadas) assert.ok(PALANCAS[k], `palanca sin fila: ${k}`);
    for (const c of R.contrafactuales.filter((x) => x.origen !== 'propuesto_5dic')) for (const m of c.motores) assert.ok(ETAPA_DE_MOTOR[m], `motor sin etapa: ${m}`);
  }],

  ['los cinco propuestos del 5-dic van aparte: dependen de M7, esperan decisión y no cuentan', () => {
    const p = R.contrafactuales.filter((c) => c.origen === 'propuesto_5dic');
    assert.equal(p.length, 5);
    for (const c of p) { assert.equal(c.estado, ESTADO_DESPUES); assert.equal(c.etapa_minima, 'E5'); }
    assert.equal(R.meta.conteos.nucleo_plan_y_transversales, 79);
  }],

  // ---- mutantes
  ['MUTANTE: una palanca nueva sin fila en la tabla de etapas detiene el lector', () => {
    assert.throws(() => evaluarEstado({ modulos: ['M2'], claves: ['palancaInventada'] }), /palanca sin fila/);
    assert.throws(() => evaluarEstado({ modulos: ['M42'], claves: [] }), /motor sin etapa/);
  }],

  ['MUTANTE: una etiqueta que no es «efecto» ni «techo» detiene el lector', () => {
    const o = origen();
    o.planes[0].contrafactuales[0].etiqueta = 'efecto parcial';
    assert.throws(() => armarContrafactuales(o), /etiqueta fuera de «efecto» y «techo»/);
  }],

  ['MUTANTE: perder un contrafactual, o cambiar una etiqueta, descuadra los conteos y sale como aviso', () => {
    const menos = origen();
    menos.planes[0].contrafactuales.pop();
    assert.match(armarContrafactuales(menos).meta.avisos.join('\n'), /contrafactuales_por_plan: el archivo declara 69 y la lectura da 68/);
    const cambiada = origen();
    cambiada.planes[0].contrafactuales[0].etiqueta = 'efecto';
    assert.match(armarContrafactuales(cambiada).meta.avisos.join('\n'), /efecto_plan: el archivo declara 3 y la lectura da 4/);
  }],

  ['MUTANTE: una fila de la ficha que no existe se avisa', () => {
    const o = origen();
    o.planes[0].contrafactuales[0].origen = 'ficha 1970 §12, fila 99 (verificada)';
    assert.match(armarContrafactuales(o).meta.avisos.join('\n'), /CF-1970-1: la ficha .* no tiene la fila 99/);
  }],

  ['MUTANTE: agregar un motor de E5 a un contrafactual de E1 lo saca de E1 (el estado no es una etiqueta pegada)', () => {
    const o = origen();
    const cf = o.planes[0].contrafactuales.find((c) => c.id === 'CF-1970-2');
    assert.equal(armarContrafactuales(o).contrafactuales.find((c) => c.id === 'CF-1970-2').estado, ESTADO_E1);
    cf.modulos = [...cf.modulos, 'M8'];
    const e = armarContrafactuales(o).contrafactuales.find((c) => c.id === 'CF-1970-2');
    assert.equal(e.estado, ESTADO_DESPUES);
    assert.equal(e.etapa_minima, 'E5');
  }],
];
