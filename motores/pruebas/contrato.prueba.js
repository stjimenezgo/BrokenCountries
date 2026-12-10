// Pruebas del contrato entre motores. Las de «MUTANTE» arman un contrato roto a propósito y pasan
// solo si verificarContrato() lo detecta como falla NUEVA (no como pendiente conocida).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cargarContrato, verificarContrato, fallasNuevas, fallasPendientes, clasificarMomento, RUTA_ECUACIONES, RUTA_ACOPLE, COLECTIVAS, copiasDistintas, cargarMotoresDeArchivo } from '../nucleo/contrato.js';

const crudos = { e: JSON.parse(readFileSync(RUTA_ECUACIONES, 'utf8')), a: JSON.parse(readFileSync(RUTA_ACOPLE, 'utf8')) };
const copia = () => ({ ecuaciones: structuredClone(crudos.e), acople: structuredClone(crudos.a) });
const verificar = (entradas) => verificarContrato(cargarContrato(entradas));
const nuevasDe = (entradas, regla) => fallasNuevas(verificar(entradas)).filter((f) => f.regla === regla);

export const pruebas = [
  ['el contrato real no trae ninguna falla nueva', () => {
    const f = verificarContrato(cargarContrato());
    assert.deepEqual(fallasNuevas(f).map((x) => `${x.regla}: ${x.id}: ${x.detalle}`), []);
  }],

  ['cada motor de ecuaciones_motores.json es igual a su datos/motores/Mk.json (los doce)', () => {
    const archivos = cargarMotoresDeArchivo();
    assert.equal(Object.keys(archivos).length, 12);
    assert.deepEqual(copiasDistintas(crudos.e, archivos), []);
  }],

  ['MUTANTE: una copia de motor editada sin su archivo (o que falta) se detecta', () => {
    const archivos = cargarMotoresDeArchivo();
    const e = structuredClone(crudos.e);
    e.motores.find((m) => m.id === 'M8').calidad_esperada += ' (editada solo aquí)';
    assert.deepEqual(copiasDistintas(e, archivos).map((f) => f.motor), ['M8']);
    e.motores = e.motores.filter((m) => m.id !== 'M3');
    assert.deepEqual(copiasDistintas(e, archivos).map((f) => f.motor).sort(), ['M3', 'M8']);
  }],

  ['lo pendiente sale de los datos y trae su razón: 20 huérfanas y 2 dobles dueños abiertos (los de la red de AGJR)', () => {
    const p = fallasPendientes(verificarContrato(cargarContrato()));
    assert.equal(p.length, 22);
    assert.ok(p.every((x) => typeof x.razon === 'string' && x.razon.length > 10), 'toda pendiente trae razón');
    assert.equal(p.filter((x) => x.detalle.startsWith('alguien la lee')).length, 20);
    assert.equal(p.filter((x) => x.detalle.startsWith('doble dueño')).length, 2);
  }],

  ['el contrato trae 184 registros: 164 variables con dueño (3 colectivas) y 20 huérfanas', () => {
    const c = cargarContrato();
    assert.equal(c.variables.length, 184);
    assert.equal(new Set(c.variables.map((v) => v.id)).size, 184);
    assert.equal(c.variables.filter((v) => v.estado === 'huérfana').length, 20);
    assert.equal(COLECTIVAS.size, 3);
  }],

  ['dueño, lectores y momento de lectura de una variable concreta', () => {
    const c = cargarContrato();
    assert.equal(c.dueno('m4.homicidios'), 'M4');
    assert.deepEqual(c.lectores('m4.homicidios').sort(), ['M10', 'M2', 'M5']);
    assert.deepEqual(c.momentos('m4.homicidios', 'M2').map((l) => l.tipo), ['mismo']);
    assert.deepEqual(c.momentos('m4.homicidios', 'M5').map((l) => [l.tipo, l.paso]), [['cierre', 10]]);
    // M5 lee la aprobación... y M5 lee el desempleo de M2 en dos momentos (cierre y año anterior).
    assert.deepEqual(c.momentos('m2.desempleo', 'M5').map((l) => l.tipo).sort(), ['anterior', 'cierre']);
  }],

  ['el orden del paso: once pasos, M11 entre M4 y M2, cierre en el 10 y zoom en el 11', () => {
    const c = cargarContrato();
    assert.deepEqual(c.orden.map((p) => p.orden), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    assert.deepEqual(c.orden.map((p) => p.motores[0]), ['M1', 'M7', 'M5', 'M8', 'M3', 'M6', 'M4', 'M11', 'M2', 'M5', 'M9']);
    assert.equal(c.pasoCierre, 10);
    assert.equal(c.pasoZoom, 11);
    assert.ok(c.posicion('M4', 7) < c.posicion('M11', 8) && c.posicion('M11', 8) < c.posicion('M2', 9));
    // dentro del cierre, M5 aprueba antes de que M10 registre
    assert.ok(c.posicion('M5', 10) < c.posicion('M10', 10));
  }],

  ['clasificarMomento reconoce los cinco momentos y rechaza lo demás', () => {
    assert.deepEqual(clasificarMomento('mismo año'), { tipo: 'mismo' });
    assert.deepEqual(clasificarMomento('año anterior'), { tipo: 'anterior' });
    assert.deepEqual(clasificarMomento('fuera del paso'), { tipo: 'fuera' });
    assert.deepEqual(clasificarMomento('mismo año, en el cierre (paso 10)'), { tipo: 'cierre', paso: 10 });
    assert.deepEqual(clasificarMomento('mismo año, en el paso 11 (solo cuando se pide el zoom)'), { tipo: 'zoom', paso: 11 });
    assert.equal(clasificarMomento('el año siguiente').tipo, 'desconocido');
    assert.equal(clasificarMomento(undefined).tipo, 'desconocido');
  }],

  // ---- mutantes: cada uno rompe UNA cosa y la prueba exige que se detecte

  ['MUTANTE: un contrato con dos dueños para la misma variable se detecta', () => {
    const e = copia();
    const original = e.ecuaciones.contrato.find((v) => v.id === 'm2.pib');
    e.ecuaciones.contrato.push({ ...structuredClone(original), dueno: 'M11' });
    const f = nuevasDe(e, 'un_dueno');
    assert.ok(f.some((x) => x.id === 'm2.pib' && /dos veces/.test(x.detalle)), JSON.stringify(f));
  }],

  ['MUTANTE: un dueño compuesto («M2 y M11») se detecta', () => {
    const e = copia();
    e.ecuaciones.contrato.find((v) => v.id === 'm2.pib').dueno = 'M2 y M11';
    assert.ok(nuevasDe(e, 'un_dueno').some((x) => x.id === 'm2.pib'));
  }],

  ['MUTANTE: la misma variable con otro id y otro dueño se detecta por su nombre', () => {
    const e = copia();
    const o = e.ecuaciones.contrato.find((v) => v.id === 'm2.pib');
    e.ecuaciones.contrato.push({ ...structuredClone(o), id: 'm11.pib_copia', dueno: 'M11', ecuaciones_del_dueno: ['M11.1'], paso_del_dueno: 8 });
    assert.ok(nuevasDe(e, 'un_dueno').some((x) => x.id === 'm11.pib_copia' && /ya la escribe M2/.test(x.detalle)));
  }],

  ['MUTANTE: una ecuación de otro motor como escritora de la variable se detecta', () => {
    const e = copia();
    e.ecuaciones.contrato.find((v) => v.id === 'm2.pib').ecuaciones_del_dueno.push('M11.1');
    assert.ok(nuevasDe(e, 'un_dueno').some((x) => x.id === 'm2.pib' && /no es del dueño/.test(x.detalle)));
  }],

  ['MUTANTE: una variable sin dueño que no figura como huérfana es falla nueva', () => {
    const e = copia();
    const v = e.ecuaciones.contrato.find((x) => x.id === 'm2.pib');
    v.dueno = null;
    assert.ok(nuevasDe(e, 'un_dueno').some((x) => x.id === 'm2.pib'));
  }],

  ['MUTANTE: M1 que lee el PIB del mismo año (lo calcula M2 después) se detecta', () => {
    const e = copia();
    const l = e.ecuaciones.contrato.find((v) => v.id === 'm2.pib').lectores_detalle.find((x) => x.motor === 'M1');
    l.cuando = 'mismo año';
    const f = nuevasDe(e, 'orden_del_paso');
    assert.ok(f.some((x) => x.id === 'm2.pib' && /no antes del paso 1/.test(x.detalle)), JSON.stringify(f));
  }],

  ['MUTANTE: el zoom que lee una variable de M10 antes de que exista se detecta', () => {
    const e = copia();
    // M9 (paso 11) lee del cierre: m5.aprobacion es del paso 10, así que está bien; si la dueña pasa al 11, no.
    const v = e.ecuaciones.contrato.find((x) => x.id === 'm5.aprobacion');
    v.paso_del_dueno = 11;
    assert.ok(nuevasDe(e, 'orden_del_paso').length > 0);
  }],

  ['MUTANTE: un cierre que dice paso 9 (la numeración vieja) se detecta', () => {
    const e = copia();
    const l = e.ecuaciones.contrato.find((v) => v.id === 'm4.homicidios').lectores_detalle.find((x) => x.motor === 'M10');
    l.cuando = 'mismo año, en el cierre (paso 9)';
    assert.ok(nuevasDe(e, 'orden_del_paso').some((x) => /el cierre es el 10/.test(x.detalle)));
  }],

  ['MUTANTE: un motor que lee «en el cierre» sin correr en el cierre se detecta', () => {
    const e = copia();
    const l = e.ecuaciones.contrato.find((v) => v.id === 'm4.homicidios').lectores_detalle.find((x) => x.motor === 'M2');
    l.cuando = 'mismo año, en el cierre (paso 10)';
    assert.ok(nuevasDe(e, 'orden_del_paso').some((x) => /no corre en el cierre/.test(x.detalle)));
  }],

  ['MUTANTE: un momento que nadie reconoce se detecta', () => {
    const e = copia();
    e.ecuaciones.contrato.find((v) => v.id === 'm2.pib').lectores_detalle[0].cuando = 'cuando se pueda';
    assert.ok(nuevasDe(e, 'orden_del_paso').some((x) => /no reconocido/.test(x.detalle)));
  }],

  ['MUTANTE: el paso del dueño que no es el de sus ecuaciones se detecta', () => {
    const e = copia();
    e.ecuaciones.contrato.find((v) => v.id === 'm4.homicidios').paso_del_dueno = 9;
    assert.ok(nuevasDe(e, 'orden_del_paso').some((x) => /paso_del_dueno=9/.test(x.detalle)));
  }],

  ['MUTANTE: una arista cuyo receptor no coincide con acople_aleatorio.json se detecta', () => {
    const e = copia();
    e.acople.aristas[3].a = 'M7';
    assert.ok(nuevasDe(e, 'aristas').some((x) => x.id.startsWith('arista 3')));
  }],

  ['MUTANTE: una arista del contrato con otro emisor o receptor que la de acople_aleatorio.json se detecta', () => {
    const a = copia();
    a.ecuaciones.aristas[3].a = 'M7';
    assert.ok(nuevasDe(a, 'aristas').some((x) => x.id.startsWith('arista 3') && /acople_aleatorio\.json dice/.test(x.detalle)));
    const b = copia();
    b.ecuaciones.aristas[3].de = 'M7';
    assert.ok(nuevasDe(b, 'aristas').some((x) => x.id.startsWith('arista 3') && /acople_aleatorio\.json dice/.test(x.detalle)));
  }],

  ['MUTANTE: una arista menos en acople_aleatorio.json se detecta', () => {
    const e = copia();
    e.acople.aristas.pop();
    assert.ok(nuevasDe(e, 'aristas').some((x) => x.id === 'aristas'));
  }],

  ['MUTANTE: una lectura del contrato que no viaja en ninguna arista se detecta', () => {
    const e = copia();
    e.ecuaciones.contrato.find((v) => v.id === 'm2.pib').lectores_detalle.push({ motor: 'M4', cuando: 'año anterior' });
    e.ecuaciones.contrato.find((v) => v.id === 'm2.pib').lectores.push('M4');
    assert.ok(nuevasDe(e, 'aristas').some((x) => x.id === 'm2.pib' && /M4/.test(x.detalle)));
  }],

  ['MUTANTE: una arista contable con σ máximo mayor que cero se detecta', () => {
    const e = copia();
    const i = e.acople.aristas.findIndex((a) => a.tipo === 'contable');
    e.acople.aristas[i].sigma.rango = [0, 0.5];
    assert.ok(nuevasDe(e, 'aristas').some((x) => /σ máximo/.test(x.detalle)));
  }],

  ['MUTANTE: una ecuación sin lugar en el paso se detecta', () => {
    const e = copia();
    const fila = e.ecuaciones.paso_anual.find((p) => p.orden === 9);
    fila.ecuaciones = fila.ecuaciones.filter((x) => x !== 'M2.5');
    assert.ok(nuevasDe(e, 'ecuaciones_en_el_paso').some((x) => x.id === 'M2.5' && /no tiene lugar/.test(x.detalle)));
  }],

  ['MUTANTE: una ecuación en dos lugares del paso se detecta', () => {
    const e = copia();
    e.ecuaciones.paso_anual.find((p) => p.orden === 9).ecuaciones.push('M2.5');
    assert.ok(nuevasDe(e, 'ecuaciones_en_el_paso').some((x) => x.id === 'M2.5' && /2 lugares/.test(x.detalle)));
  }],

  ['MUTANTE: una ecuación de M11 puesta en el paso de M2 se detecta', () => {
    const e = copia();
    const fila = e.ecuaciones.paso_anual.find((p) => p.orden === 9);
    fila.ecuaciones = fila.ecuaciones.filter((x) => x !== 'M2.5');
    e.ecuaciones.paso_anual.find((p) => p.orden === 8).ecuaciones.push('M2.5');
    assert.ok(nuevasDe(e, 'ecuaciones_en_el_paso').some((x) => x.id === 'M2.5' && /no es de ninguno de sus motores/.test(x.detalle)));
  }],

  ['control: reabrir un doble dueño resuelto lo vuelve a poner como pendiente, no como falla nueva', () => {
    const e = copia();
    e.ecuaciones.dobles_duenos.find((d) => d.estado === 'corregido').estado = 'pendiente';
    const f = verificar(e);
    assert.equal(fallasPendientes(f).length, 23);
    assert.equal(fallasNuevas(f).length, 0);
  }],
];
