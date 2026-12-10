// Pruebas de las series nacionales (tools/series_nacionales.js, motores/m1/series.js) y del informe de
// cobertura (tools/cobertura.js). Formato de tools/pruebas.js: los «MUTANTE» arman una entrada rota a propósito
// y pasan solo si la comprobación de producción la detecta.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Series, compactarAnios, RUTA_SERIES } from '../m1/series.js';
import { armarSeries, verificarContraOrigen, ARCHIVOS } from '../../tools/series_nacionales.js';
import { armarCobertura, VARIABLES, VENTANA } from '../../tools/cobertura.js';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const leer = (...p) => JSON.parse(readFileSync(path.join(RAIZ, ...p), 'utf8'));
const crudo = () => JSON.parse(readFileSync(RUTA_SERIES, 'utf8'));
const S = Series.cargar();
const clonar = (o) => JSON.parse(JSON.stringify(o));

// Un archivo pequeño para probar el lector sin depender de los datos reales.
const mini = () => ({
  meta: { columnas: ['variable', 'anio', 'valor', 'unidad', 'fuente', 'nota'], n_filas: 5 },
  variables: {
    a: { n: 3, anio_min: 1970, anio_max: 1974, huecos: [1972, 1973], unidad: 'u' },
    b: { n: 2, anio_min: 2000, anio_max: 2001, huecos: [], unidad: 'v' },
  },
  filas: [['a', 1970, 1.5, 'u', null, ''], ['a', 1971, 0, 'u', null, ''], ['a', 1974, 3, 'u', 'x', 'p'], ['b', 2000, -1, 'v', null, ''], ['b', 2001, 2, 'v', null, '']],
});

export const pruebas = [
  ['el archivo carga y no tiene fallas de consistencia (n, rango, huecos, filas)', () => {
    assert.deepEqual(S.verificar(), []);
    assert.equal(S.variables().length, S.meta.n_variables);
  }],

  ['sin inventar: cada fila es el valor del JSON de origen y cada valor de origen tiene su fila (barrido completo)', () => {
    assert.deepEqual(verificarContraOrigen(crudo()), []);
  }],

  ['se puede armar de nuevo y da el mismo archivo (el guion es determinista)', () => {
    // pasa por JSON: el origen trae algún -0 y JSON.stringify lo escribe como 0
    const otra = JSON.parse(JSON.stringify(armarSeries()));
    assert.deepEqual(otra.filas, crudo().filas);
    assert.deepEqual(otra.variables, crudo().variables);
  }],

  ['las anclas de la deriva (M9) salen de aquí: deuda de 38,6, 40,2 y 64,45 y balance primario de −1,13, −0,18 y −3,54', () => {
    const d = [2010, 2014, 2025].map((a) => S.valor('gnc_deuda_bruta_pib_compuesta', a));
    assert.deepEqual(d, [38.6, 40.2, 64.45]);
    const b = [2010, 2014, 2025].map((a) => S.valor('gnc_balance_primario_pib_compuesta', a));
    assert.deepEqual(b, [-1.13, -0.18, -3.54]);
  }],

  ['«sin dato» no es cero: un año sin valor da null y una variable que no existe lanza', () => {
    const m = new Series(mini());
    assert.equal(m.valor('a', 1971), 0, 'un cero real sigue siendo cero');
    assert.equal(m.valor('a', 1972), null);
    assert.equal(m.valor('a', 1999), null);
    assert.throws(() => m.valor('no_existe', 1970), /variable desconocida/);
    assert.deepEqual(S.cobertura('pib_crec_dane_empalmado', 1970, 2026).faltan, [2026]);
  }],

  ['cobertura() y compactarAnios() cuentan bien los años presentes y los que faltan', () => {
    const m = new Series(mini());
    const c = m.cobertura('a', 1970, 1975);
    assert.deepEqual(c.presentes, [1970, 1971, 1974]);
    assert.deepEqual(c.faltan, [1972, 1973, 1975]);
    assert.equal(c.completa, false);
    assert.equal(m.cobertura('b', 2000, 2001).completa, true);
    assert.equal(compactarAnios([1970, 1971, 1972, 1975, 1977, 1978]), '1970-1972, 1975, 1977-1978');
    assert.equal(compactarAnios([]), '');
    assert.deepEqual(m.serie('a', 1971, 1974), [[1971, 0], [1974, 3]]);
  }],

  ['la fuente de cada fila es null o un id del catálogo', () => {
    const ids = new Set(leer('datos', 'catalogo_fuentes.json').map((c) => c.id));
    assert.deepEqual(S.verificarFuentes(ids), []);
    assert.equal(S.fuente('pib_crec_dane_empalmado', 1990), 'dane-cn-retropolacion-base-2015');
    assert.equal(S.fuente('pib_crec_dane_empalmado', 2010), 'dane-cn-anuales-base-2015');
    assert.equal(S.fuente('gnc_deuda_bruta_pib_compuesta', 1985), 'f02-junguito-rincon-2004-series-fiscales-1899-2003');
  }],

  ['las series con marca (provisional, preliminar, parcial) la llevan en la nota de su año', () => {
    assert.match(S.nota('pib_crec_dane_empalmado', 2025), /preliminar/);
    assert.match(S.nota('CAFE_ARABICA_NOM', 2026), /parcial/);
    assert.equal(S.nota('pib_crec_dane_empalmado', 2000), '');
  }],

  ['la cobertura trae las 41 variables de M1 y las 21 de M2 del contrato, y cuenta 2026 aparte', () => {
    const c = armarCobertura();
    assert.equal(c.meta.variables_m1, 41);
    assert.equal(c.meta.variables_m2, 21);
    assert.equal(c.variables.length, 62);
    const pib = c.variables.find((v) => v.id === 'm2.pib').componentes[0];
    assert.equal(pib.estado, 'completa_salvo_2026');
    assert.equal(pib.faltan, '2026');
    const enso = c.variables.find((v) => v.id === 'm1.enso');
    assert.equal(enso.estado, 'completa');
    const dengue = c.variables.find((v) => v.id === 'm1.dengue');
    assert.equal(dengue.estado, 'sin_serie');
    assert.deepEqual(VENTANA, [1970, 2026]);
  }],

  ['la cobertura toma como cubierto solo lo de la serie principal: un suplente de otra definición no tapa el hueco', () => {
    const c = armarCobertura();
    const precios = c.variables.find((v) => v.id === 'm1.precios').componentes[0];
    assert.equal(precios.principal, 'CAFE_ARABICA_REALMUV2000');
    assert.equal(precios.faltan, '2026');
    assert.equal(precios.solo_con_otra_definicion, '2026');
    assert.equal(precios.estado, 'completa_salvo_2026');
    const des = c.variables.find((v) => v.id === 'm2.desempleo').componentes[0];
    assert.equal(des.estado, 'parcial');
    assert.match(des.faltan, /^1970-2000/);
  }],

  ['la cobertura toma las series bajadas (datos/series_bajadas.json): cada una con su ventana, sus huecos y su nota de unidad', () => {
    const c = armarCobertura();
    const v = (id) => c.variables.find((x) => x.id === id);
    const deuda = v('m1.mercado_deuda_obs');
    assert.equal(deuda.estado, 'completa');
    assert.deepEqual(deuda.componentes.map((x) => x.ventana), [[1998, 2026], [1993, 2026], [1990, 2026], [2003, 2026]]);
    assert.match(deuda.componentes[1].nota, /juicio/, 'la escala de las calificaciones es un juicio y está anotada');
    assert.equal(v('m1.tasas_ext').estado, 'completa_salvo_2026');
    assert.deepEqual(v('m1.desembolsos').componentes.map((x) => [x.estado, x.faltan]), [['completa_salvo_2026', '2026'], ['completa_salvo_2026', '2026'], ['completa_salvo_2026', '2026']]);
    const trm = v('m2.tipo_cambio').componentes[0];
    assert.deepEqual([trm.estado, trm.faltan, trm.solo_con_otra_definicion], ['parcial', '1970-1991', '1970-1991'], 'antes de la TRM solo está la tasa oficial del WDI, otra definición');
    assert.equal(v('m2.tipo_cambio').componentes[1].faltan, '1970-1986');
    assert.equal(v('m2.pib').componentes[2].faltan, '1970-1974, 2026');
    assert.equal(v('m2.deuda').componentes[2].estado, 'completa');
    assert.deepEqual(v('m1.produccion').componentes.slice(2).map((x) => x.estado), ['completa_salvo_2026', 'sin_serie']);
    const dian = v('m2.recaudo').componentes;
    assert.deepEqual(dian.slice(1, 4).map((x) => x.estado), ['completa_salvo_2026', 'completa_salvo_2026', 'completa_salvo_2026']);
    assert.match(dian[1].nota, /% del PIB/, 'la unidad del contrato no es la de la serie y está anotada');
    assert.equal(dian[4].estado, 'sin_serie', 'los grupos de impuestos son un juicio de M2: sin serie');
    for (const id of ['m1.cafe_interno', 'm1.desembolsos']) assert.ok(v(id).componentes.every((x) => /constantes|millones de USD/.test(x.nota)), `${id}: anotar que la unidad no coincide`);
  }],

  // ---- mutantes: una entrada rota a propósito, y la comprobación de producción debe verla
  ['MUTANTE: filas desordenadas o repetidas hacen que el lector se niegue a cargar', () => {
    const desordenado = mini(); desordenado.filas.reverse();
    assert.throws(() => new Series(desordenado), /fuera de orden/);
    const repetido = mini(); repetido.filas.splice(1, 0, repetido.filas[0]);
    assert.throws(() => new Series(repetido), /fuera de orden o repetidas/);
  }],

  ['MUTANTE: un valor nulo, de texto o no finito en las filas se rechaza (sin dato no se guarda como fila)', () => {
    for (const malo of [null, '3', NaN, Infinity]) {
      const m = mini(); m.filas[0][2] = malo;
      assert.throws(() => new Series(m), /valor no numérico/, `debería rechazar ${String(malo)}`);
    }
  }],

  ['MUTANTE: cambiar un valor del archivo (la deuda de 2014, 40,2 → 40,3) lo detecta la comparación con el origen', () => {
    const o = crudo();
    const f = o.filas.find((r) => r[0] === 'gnc_deuda_bruta_pib_compuesta' && r[1] === 2014);
    f[2] = 40.3;
    const dif = verificarContraOrigen(o);
    assert.equal(dif.length, 1);
    assert.match(dif[0], /gnc_deuda_bruta_pib_compuesta\|2014: origen 40.2 y archivo 40.3/);
  }],

  ['MUTANTE: una fila inventada, o un valor del origen que se pierde, se detectan', () => {
    const inventada = crudo();
    inventada.filas.push(['pib_crec_dane_empalmado', 2026, 3.1, '% anual (volumen)', null, '']);
    assert.match(verificarContraOrigen(inventada).join('\n'), /2026: el origen no tiene dato|fila sin origen/);
    const perdida = crudo();
    const i = perdida.filas.findIndex((r) => r[0] === 'ONI_MEDIA_ANUAL' && r[1] === 1990);
    perdida.filas.splice(i, 1);
    assert.match(verificarContraOrigen(perdida).join('\n'), /ONI_MEDIA_ANUAL\|1990: falta la fila/);
  }],

  ['MUTANTE: un id de fuente que no está en el catálogo lo detecta verificarFuentes, y armarSeries se niega', () => {
    const malo = crudo();
    malo.filas.find((r) => r[4])[4] = 'fuente-que-no-existe';
    const ids = new Set(leer('datos', 'catalogo_fuentes.json').map((c) => c.id));
    assert.match(new Series(malo).verificarFuentes(ids).join('\n'), /fuente-que-no-existe/);
    const sinWdi = leer('datos', 'catalogo_fuentes.json').filter((c) => c.id !== 'wdi-colombia-api');
    assert.throws(() => armarSeries({ archivos: ARCHIVOS, catalogo: sinWdi }), /fuera del catálogo/);
  }],

  ['MUTANTE: un n o un rango declarados que no son los de las filas se detectan', () => {
    const a = mini(); a.variables.a.n = 4;
    assert.match(new Series(a).verificar().join('\n'), /a: n=4 pero hay 3 filas/);
    const b = mini(); b.variables.a.anio_max = 1999;
    assert.match(new Series(b).verificar().join('\n'), /rango declarado/);
    const c = mini(); c.variables.a.huecos = [1970];
    assert.match(new Series(c).verificar().join('\n'), /figura como hueco y tiene valor/);
  }],

  ['MUTANTE: si el contrato gana o pierde una variable de M1 o M2, la cobertura se niega a correr', () => {
    const ec = leer('datos', 'ecuaciones_motores.json');
    const mas = clonar(ec);
    mas.contrato.push({ id: 'm1.variable_nueva', variable: 'x', dueno: 'M1', lectores: [] });
    assert.throws(() => armarCobertura({ ecuaciones: mas }), /el contrato pide m1\.variable_nueva/);
    const menos = clonar(ec);
    menos.contrato = menos.contrato.filter((v) => v.id !== 'm2.pib');
    assert.throws(() => armarCobertura({ ecuaciones: menos }), /ya no pide a M1 ni a M2/);
  }],

  ['MUTANTE: una serie bajada que desaparece de series_nacionales.json hace que la cobertura se niegue (no queda como «completa» sin serie)', () => {
    const sinBajadas = JSON.parse(JSON.stringify(crudo()));
    sinBajadas.filas = sinBajadas.filas.filter((r) => r[0] !== 'trm_prom_anual');
    delete sinBajadas.variables.trm_prom_anual;
    sinBajadas.meta.n_filas = sinBajadas.filas.length;
    assert.throws(() => armarCobertura({ S: new Series(sinBajadas) }), /serie inexistente en series_nacionales.json: trm_prom_anual/);
  }],

  ['MUTANTE: una tabla de cobertura que cita una serie que no existe se detecta', () => {
    const original = VARIABLES['m1.ti'][0].series;
    try {
      VARIABLES['m1.ti'][0].series = ['TOT_QUE_NO_EXISTE'];
      assert.throws(() => armarCobertura(), /serie inexistente/);
    } finally { VARIABLES['m1.ti'][0].series = original; }
    assert.doesNotThrow(() => armarCobertura());
  }],
];
