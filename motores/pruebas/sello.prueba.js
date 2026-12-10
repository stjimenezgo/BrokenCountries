// Pruebas de datos/patrones.json y de su sello (datos/sello.json). Si alguien cambia un patrón sellado sin
// volver a sellar, la prueba «el sello vigente» falla: es justamente para lo que sirve el sello.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { canonico, huella, sha256 } from '../nucleo/canon.js';
import { calcularSello, verificarSello, proyeccionSellable, esSellable } from '../m0/sello.js';
import { cargarEntradas } from '../m0/procedencia.js';

const datos = (n) => JSON.parse(readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'datos', n), 'utf8'));
const doc = datos('patrones.json');
const sello = datos('sello.json');
const copia = () => structuredClone(doc);
const criterio = (d, id) => d.patrones.flatMap((p) => p.criterios).find((c) => c.id === id);

export const pruebas = [
  ['canonico: las claves se ordenan, no hay espacios, y undefined o NaN son un error', () => {
    assert.equal(canonico({ b: 1, a: [2, { d: 1, c: null }] }), '{"a":[2,{"c":null,"d":1}],"b":1}');
    assert.equal(huella({ a: 1, b: 2 }), huella({ b: 2, a: 1 }));
    assert.notEqual(huella({ a: 1 }), huella({ a: 2 }));
    assert.throws(() => canonico({ a: undefined }), /tipo no permitido/);
    assert.throws(() => canonico({ a: NaN }), /no finito/);
    assert.equal(sha256('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  }],

  ['patrones.json trae los 39 patrones, con su serie, periodo, tolerancia y estado de verificación', () => {
    assert.deepEqual(doc.patrones.map((p) => p.n), Array.from({ length: 39 }, (_, i) => i + 1));
    for (const p of doc.patrones) {
      for (const campo of ['nombre', 'uso', 'motores', 'fuente', 'serie', 'periodo', 'tolerancia', 'nulo', 'rechazo', 'estado']) assert.ok(p[campo] !== undefined && p[campo] !== '', `${p.n}: falta ${campo}`);
      assert.ok(p.criterios.length > 0, `${p.n}: sin criterios`);
      for (const c of p.criterios) {
        assert.ok(['verificado', 'por_verificar'].includes(c.estado), `${c.id}: estado ${c.estado}`);
        assert.ok(typeof c.base === 'string' && c.base.length > 10, `${c.id}: falta la base de su estado`);
      }
      const e = p.criterios.map((c) => c.estado);
      assert.equal(p.estado, e.every((s) => s === 'verificado') ? 'verificado' : e.every((s) => s === 'por_verificar') ? 'por_verificar' : 'parcial', `${p.n}: estado derivado`);
    }
  }],

  ['los usos cuadran con ECUACIONES §6: 19 de calibración, 18 reservados, el 12 ya no calibra y el 21 no cuenta', () => {
    const por = (u) => doc.patrones.filter((p) => p.uso === u).map((p) => p.n);
    assert.deepEqual(por('calibracion'), [1, 2, 3, 4, 5, 7, 8, 9, 10, 15, 16, 18, 19, 20, 25, 27, 29, 31, 32]);
    assert.deepEqual(por('reservado'), [6, 11, 13, 14, 17, 22, 23, 24, 26, 28, 30, 33, 34, 35, 36, 37, 38, 39]);
    assert.deepEqual(por('ya_no_calibra'), [12]);
    assert.deepEqual(por('no_cuenta'), [21]);
  }],

  ['los ids de fuente de los patrones existen en el catálogo (o en ids_unidos)', () => {
    const { catalogo } = cargarEntradas();
    const todos = new Set(catalogo.flatMap((f) => [f.id, ...(f.ids_unidos ?? [])]));
    for (const p of doc.patrones) for (const id of p.ids_fuente) assert.ok(todos.has(id), `patrón ${p.n}: ${id}`);
  }],

  ['el sello vigente: la huella de datos/sello.json es la de los patrones de hoy', () => {
    const r = verificarSello(doc, sello);
    assert.deepEqual(r.motivos, []);
    assert.equal(sello.huella, calcularSello(doc).huella);
    assert.match(sello.huella, /^[0-9a-f]{64}$/);
  }],

  ['solo entran al sello criterios verificados de patrones de calibración o reservados, con un uso que pruebe algo', () => {
    const { proyeccion } = proyeccionSellable(doc);
    const verificados = new Set(doc.patrones.flatMap((p) => p.criterios.filter((c) => c.estado === 'verificado').map((c) => c.id)));
    const porVerificar = new Set(doc.patrones.flatMap((p) => p.criterios.filter((c) => c.estado !== 'verificado').map((c) => c.id)));
    for (const p of proyeccion.patrones) {
      const original = doc.patrones.find((x) => x.n === p.n);
      assert.ok(['calibracion', 'reservado'].includes(original.uso));
      for (const c of p.criterios) {
        assert.ok(verificados.has(c.id) && !porVerificar.has(c.id), `${c.id} entró sin estar verificado`);
        assert.ok(['calibracion', 'validacion', 'reservado'].includes(c.uso), `${c.id}: uso ${c.uso}`);
        assert.ok(c.tolerancia, `${c.id}: sin tolerancia`);
      }
    }
    assert.ok(!proyeccion.patrones.some((p) => [12, 21].includes(p.n)), 'los patrones que no cuentan no se sellan');
    assert.equal(sello.n_criterios_sellados, proyeccion.patrones.reduce((s, p) => s + p.criterios.length, 0));
    // todo lo que quedó fuera lo dice, con motivo
    const fuera = sello.fuera_del_sello.criterios;
    assert.equal(fuera.length + sello.n_criterios_sellados, doc.patrones.reduce((s, p) => s + p.criterios.length, 0));
    assert.ok(fuera.every((x) => x.motivo));
  }],

  ['M11 (31 a 39) entra al sello tras el cotejo del 9-dic: todo lo que prueba algo (35 criterios), con 34.b corregido a 5,0', () => {
    const { proyeccion } = proyeccionSellable(doc);
    const m11 = proyeccion.patrones.filter((p) => p.n >= 31);
    const esperados = doc.patrones.filter((p) => p.n >= 31)
      .map((p) => [p.n, p.criterios.filter((c) => (c.uso ?? p.uso) !== 'contexto').map((c) => c.id)]);
    assert.deepEqual(m11.map((p) => [p.n, p.criterios.map((c) => c.id)]), esperados);
    assert.equal(m11.reduce((s, p) => s + p.criterios.length, 0), 35);
    // TRAMPA: el 13,2 % de Laeven y Valencia 2018 era la fila de Brasil 1994; las tres medidas de 1982 dan 5,0
    assert.deepEqual([criterio(doc, '34.a').valor, criterio(doc, '34.b').valor], [5, 5]);
  }],

  ['los seis patrones reservados que solo propone una especificación van aparte y no entran al sello', () => {
    assert.equal(doc.propuestos.length, 6);
    assert.ok(doc.propuestos.every((x) => x.estado === 'propuesto' && x.criterio && x.periodo));
    assert.deepEqual(doc.propuestos.map((x) => x.motor), ['M2', 'M2', 'M5', 'M10', 'M3', 'M4']);
    const d = copia();
    d.propuestos[0].criterio = 'otro criterio';
    d.propuestos.pop();
    assert.equal(calcularSello(d).huella, sello.huella);
  }],

  ['el sello no depende de la fecha ni de las notas: se pueden mejorar sin romperlo', () => {
    const d = copia();
    d.fecha = '2030-01-01';
    d.patrones[0].nota = 'otra nota';
    d.patrones[0].criterios[0].nota = 'otra nota del criterio';
    d.patrones[0].criterios[0].base = 'otra base de verificación, más larga';
    d.patrones[0].estado = 'parcial'; // el estado del patrón es derivado: no entra
    assert.equal(calcularSello(d).huella, sello.huella);
  }],

  // ---- mutantes

  ['MUTANTE: un sello alterado (una letra de la huella) se detecta', () => {
    const roto = { ...sello, huella: (sello.huella[0] === 'a' ? 'b' : 'a') + sello.huella.slice(1) };
    const r = verificarSello(doc, roto);
    assert.equal(r.ok, false);
    assert.ok(r.motivos.some((m) => /la huella cambió/.test(m)));
  }],

  ['MUTANTE: una huella que no es SHA-256 o un sello sin huella se detecta', () => {
    assert.equal(verificarSello(doc, { ...sello, huella: 'xyz' }).ok, false);
    assert.equal(verificarSello(doc, {}).ok, false);
    assert.equal(verificarSello(doc, null).ok, false);
  }],

  ['MUTANTE: cambiar un valor sellado (el PIB de los setenta, 3,2 → 3,3) rompe el sello', () => {
    const d = copia();
    assert.equal(criterio(d, '1.a').valor, 3.2);
    criterio(d, '1.a').valor = 3.3;
    const r = verificarSello(d, sello);
    assert.equal(r.ok, false);
    assert.ok(r.motivos.some((m) => /la huella cambió/.test(m)));
  }],

  ['MUTANTE: cambiar la tolerancia de un patrón sellado rompe el sello', () => {
    const d = copia();
    d.patrones.find((p) => p.n === 2).tolerancia = 'Año exacto; magnitud ±80 %';
    assert.equal(verificarSello(d, sello).ok, false);
  }],

  ['MUTANTE: cambiar el periodo o el uso de un criterio sellado rompe el sello', () => {
    const a = copia(); criterio(a, '2.c').periodo = '2000';
    const b = copia(); criterio(b, '2.c').uso = 'validacion';
    assert.equal(verificarSello(a, sello).ok, false);
    assert.equal(verificarSello(b, sello).ok, false);
  }],

  ['MUTANTE: pasar un criterio «por verificar» a «verificado» sin volver a sellar rompe el sello', () => {
    // Desde el 10-dic no queda ninguno por verificar que entre al sello: se arma uno en una copia y se sella esa copia.
    const d = copia();
    const c = criterio(d, '27.c');
    c.estado = 'por_verificar';
    const antes = calcularSello(d);
    c.estado = 'verificado';
    const r = verificarSello(d, antes);
    assert.equal(r.ok, false);
    assert.ok(r.motivos.some((m) => /criterios sellados/.test(m)));
  }],

  ['MUTANTE: quitar un criterio verificado (pasarlo a «por verificar») rompe el sello', () => {
    const d = copia();
    criterio(d, '10.a').estado = 'por_verificar';
    assert.equal(verificarSello(d, sello).ok, false);
  }],

  ['control: cambiar una cifra «por verificar» NO mueve el sello (está fuera de él)', () => {
    const d = copia();
    const c = criterio(d, '27.c');
    c.estado = 'por_verificar';
    const antes = calcularSello(d);
    c.valor = 999;
    assert.equal(verificarSello(d, antes).ok, true);
    // tampoco la de un criterio de contexto, aunque esté verificado (contra el sello real)
    const e = copia();
    assert.deepEqual([criterio(e, '16.a').uso, criterio(e, '16.a').estado], ['contexto', 'verificado']);
    criterio(e, '16.a').valor = -99;
    assert.equal(verificarSello(e, sello).ok, true);
  }],

  ['control: esSellable rechaza lo por verificar, lo de contexto y los patrones que no calibran ni reservan', () => {
    const p = { uso: 'calibracion' };
    assert.equal(esSellable(p, { estado: 'verificado', uso: 'calibracion' }), true);
    assert.equal(esSellable(p, { estado: 'por_verificar', uso: 'calibracion' }), false);
    assert.equal(esSellable(p, { estado: 'verificado', uso: 'contexto' }), false);
    assert.equal(esSellable({ uso: 'ya_no_calibra' }, { estado: 'verificado', uso: 'calibracion' }), false);
    assert.equal(esSellable({ uso: 'reservado' }, { estado: 'verificado' }), true, 'el uso del criterio hereda el del patrón');
  }],
];
