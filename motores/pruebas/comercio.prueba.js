// Pruebas de src/comercio.js (docs/MODELO.md, sección 20). La identidad del motor con la opción apagada la cuida tools/regresion.js.
// «Quieto» = el módulo solo, con la economía congelada en el año base y sin recargos nuevos: ahí se ve cada ecuación sin el ruido del resto.
import assert from 'node:assert/strict';
import { createWorld, step } from '../../src/model.js';
import { pasoComercio, arancelAqui, arancelAlla, arancelMudada, exporta, conSocio, producto, alternarAcuerdo } from '../../src/comercio.js';
import { P, SOCIOS, ACUERDOS, PRODUCTOS, REGIONS } from '../../src/config.js';

const K = P.comercio, sum = (a) => a.reduce((x, y) => x + y, 0), cerca = (a, b, que, tol = 1e-9) => assert.ok(Math.abs(a - b) < tol, `${que}: ${a} y debía dar ${b}`);
const socio = (id) => SOCIOS.find((s) => s.id === id), acuerdo = (id) => ACUERDOS.find((a) => a.id === id);
function quieto(policy = {}, opc = {}) {
  const w = createWorld({ seed: 3, comercio: true, ...opc });
  w.com.rng = { next: () => 1 };   // 1: ningún socio sube ni levanta recargos
  Object.assign(w.policy, policy);
  return w;
}
const pasos = (w, n) => { for (let i = 0; i < n; i++) pasoComercio(w); return w; };
const conParametro = (o, k, v, fn) => { const a = o[k]; o[k] = v; try { return fn(); } finally { o[k] = a; } };
const debeFallar = (fn, que) => assert.throws(fn, assert.AssertionError, `el mutante no se detectó: ${que}`);

// Los datos: partes que suman 1, socios y regiones que existen, y acuerdos que apuntan a un socio.
function datos() {
  for (const p of PRODUCTOS) {
    cerca(sum(Object.values(p.destinos).map((d) => d.parte)), 1, `${p.id}: destinos`, 0.006);
    cerca(sum(Object.values(p.regiones)), 1, `${p.id}: regiones`, 0.006);
    for (const id of Object.keys(p.destinos)) assert.ok(socio(id), `${p.id}: ${id} no es un socio`);
    for (const id of Object.keys(p.regiones)) assert.ok(REGIONS.some((r) => r.id === id), `${p.id}: ${id} no es una región`);
  }
  for (const [k, q] of Object.entries(K.importa)) { cerca(sum(q.origen), 1, `importaciones de ${k}`, 0.006); for (const c of ['origen', 'paga', 'sin']) assert.equal(q[c].length, SOCIOS.length, `${k}.${c}: una cifra por socio`); }
  for (const a of ACUERDOS) for (const id of a.socios) assert.ok(socio(id), `${a.id}: ${id} no es un socio`);
}

// Con el arancel general por debajo de lo pactado, quien tiene acuerdo paga el general: nunca más que quien no lo tiene.
function generalBajo() {
  const w = quieto({ tariff: 0 });
  for (const k of Object.keys(K.importa)) for (const s of SOCIOS) cerca(arancelAqui(w, k, s), 0, `${k} de ${s.id} con arancel general en cero`);
}

function anioBase() {
  const w = pasos(quieto(), 30);
  for (const p of PRODUCTOS) cerca(exporta(w.com, p), 1, p.id);
  for (const k of Object.keys(K.importa)) { cerca(w.com.precio[k], 1 + 0.08, `precio de ${k}`); for (const h of w.com.empresa[k]) cerca(h, 1, `ventas de ${k}`); }
  cerca(w.com.caro, 1, 'lo importado');
  for (const x of Object.values(w.com.insumos)) cerca(x, 1, 'insumos');
  cerca(arancelMudada(w, 'manufactura'), 0.08, 'arancel de lo que vuelve de una empresa mudada');
}

// Con la economía entera y sin decidir nada: el primer trimestre es el mismo y, con los años, el promedio no se corre (partida a partida sí: el recaudo de aduana deja de seguir a las importaciones).
function sinDecidirIgual() {
  const dif = { gdp: 0, approval: 0 }, N = 12;
  for (let seed = 1; seed <= N; seed++) {
    const a = createWorld({ seed }), b = createWorld({ seed, comercio: true });
    b.com.rng = { next: () => 1 };
    step(a); step(b);
    for (const k of ['gdp', 'u', 'approval', 'debtGDP', 'inflation']) cerca(b.hist.at(-1)[k] / a.hist.at(-1)[k], 1, `semilla ${seed}, primer trimestre, ${k}`, 1e-3);
    for (let t = 1; t < 24; t++) { step(a); step(b); }
    dif.gdp += Math.log(b.hist.at(-1).gdp / a.hist.at(-1).gdp) / N; dif.approval += (b.hist.at(-1).approval - a.hist.at(-1).approval) / N;
  }
  assert.ok(Math.abs(dif.gdp) < 0.02 && Math.abs(dif.approval) < 0.04, `el promedio se corrió: ${JSON.stringify(dif)}`);
}

function denunciar() {
  const w = quieto({ acuerdos: { eeuu: false } }), a = acuerdo('eeuu'), flores = PRODUCTOS.find((p) => p.id === 'flores'), antes = arancelAlla(w, flores, socio('eeuu')), aqui = arancelAqui(w, 'agro', socio('eeuu'));
  pasos(w, a.aviso - 1);
  assert.equal(w.com.acuerdos.eeuu.fase, 'denunciado');
  cerca(arancelAlla(w, flores, socio('eeuu')), antes, 'mientras corre el aviso el arancel no cambia');
  pasos(w, 1);
  assert.equal(w.com.acuerdos.eeuu.fase, 'sin');
  assert.ok(arancelAlla(w, flores, socio('eeuu')) > antes + 0.03, 'sin el TLC las flores deben pagar más en Estados Unidos');
  assert.ok(arancelAqui(w, 'agro', socio('eeuu')) > aqui, 'y lo de allá debe pagar más aquí');
  pasos(w, 30);
  assert.ok(conSocio(w, 'eeuu').vende < 0.95, 'se vende menos en Estados Unidos');
  for (const p of PRODUCTOS) if (!p.destinos.eeuu) cerca(exporta(w.com, p), 1, `${p.id} no va a Estados Unidos y no debe moverse`);
  const i = REGIONS.findIndex((r) => r.id === 'andina');
  assert.ok(w.com.empresa.agro[i] < 1 && w.com.caro > 1, 'pierden las ventas de la Andina y lo importado se encarece');
}

function retirar() {
  const w = quieto({ acuerdos: { can: false } });
  pasos(w, 1); assert.equal(w.com.acuerdos.can.fase, 'denunciado');
  w.policy.acuerdos = alternarAcuerdo(w, 'can');
  pasos(w, 1); assert.equal(w.com.acuerdos.can.fase, 'vigente'); assert.equal(w.com.acuerdos.can.f, 1);
}

function firmar() {
  const nuevo = acuerdo('china'), w = quieto({ acuerdos: { [nuevo.id]: true } }), v = w.com.acuerdos[nuevo.id], s = socio(nuevo.socios[0]), t = arancelAqui(w, 'manufactura', s);
  pasos(w, nuevo.tarda - 1);
  assert.equal(v.fase, 'negociando'); cerca(arancelAqui(w, 'manufactura', s), t, 'negociando no cambia el arancel');
  pasos(w, 1);
  assert.equal(v.fase, 'desgravando'); cerca(v.f, K.deUna, 'lo que baja de entrada');
  const f = [v.f];
  for (let i = 0; i < K.plazo; i++) { pasos(w, 1); f.push(v.f); }
  assert.ok(f.every((x, i) => !i || x >= f[i - 1]), 'la desgravación no retrocede');
  cerca(v.f, 1, 'al final del plazo queda completa'); assert.equal(v.fase, 'vigente');
  assert.ok(arancelAqui(w, 'manufactura', s) < 0.2 * t);
}

// Subir el arancel general toca a quien no tiene acuerdo: las compras se van hacia los socios.
function desvio() {
  const w = quieto({ tariff: 0.20 });
  const con = arancelAqui(w, 'manufactura', socio('eeuu')) - w.com.aqui0.manufactura.eeuu, sin = arancelAqui(w, 'manufactura', socio('china')) - w.com.aqui0.manufactura.china;
  cerca(con, 0, 'lo pactado con Estados Unidos no se mueve con el arancel general'); assert.ok(sin > 0.05, `a China le sube (${sin})`);
  pasos(w, 1);
  const C = K.compite.manufactura, sube = (w.com.precio.manufactura / 1.08 - 1) / C, pleno = sum(SOCIOS.map((s, i) => K.importa.manufactura.origen[i] * ((1 + arancelAqui(w, 'manufactura', s)) / (1 + w.com.aqui0.manufactura[s.id]) - 1)));
  assert.ok(sube > 0 && sube < 0.97 * pleno, `cambiar de proveedor debe amortiguar el alza (${sube} contra ${pleno})`);
  assert.ok(w.com.insumos.manufactura > 1 && w.com.insumos.manufactura > w.com.insumos.servicios, 'el arancel encarece los insumos, más a la industria');
}

function cierre() {
  const w = quieto({}, { fronteras: true });
  w.fr.paises.find((v) => v.id === 'ecuador').cerrada = 3;
  pasos(w, 6);
  assert.ok(conSocio(w, 'ecuador').vende < 0.9, 'con la frontera cerrada se le vende menos a Ecuador');
  cerca(conSocio(w, 'eeuu').vende, 1, 'a Estados Unidos se le vende igual');
  assert.ok(w.com.caro > 1);
}

const enEEUU = (w, id) => producto(w, PRODUCTOS.find((p) => p.id === id)).destinos.find((d) => d.s.id === 'eeuu');
function recargo() {
  const w = quieto(), R = socio('eeuu').recargo, cafe = enEEUU(w, 'cafe').paga, flores = enEEUU(w, 'flores');
  assert.ok(flores.saldo < 0, 'hoy las flores pagan más con TLC y recargo que sin ninguno de los dos');
  assert.ok(enEEUU(w, 'confecciones').saldo < 0.001 && producto(w, PRODUCTOS.find((p) => p.id === 'confecciones')).destinos.find((d) => d.s.id === 'ecuador').saldo > 0.1, 'las confecciones entran a Ecuador con ventaja');
  w.com.rng = { next: () => 0 };
  pasos(w, 1);
  assert.equal(w.com.recargo.eeuu, R.alto);
  cerca(enEEUU(w, 'cafe').paga, cafe, 'el café está exento');
  cerca(enEEUU(w, 'flores').paga - flores.paga, R.alto - R.base, 'las flores pagan el alza completa');
}
function reciproco() {
  const w = quieto({ acuerdos: { reciproco: true } }), acero = enEEUU(w, 'otras_manuf').paga, aqui = arancelAqui(w, 'agro', socio('eeuu'));
  pasos(w, acuerdo('reciproco').tarda);
  cerca(enEEUU(w, 'flores').paga, 0, 'sin recargo las flores entran en cero por el TLC');
  assert.ok(enEEUU(w, 'otras_manuf').paga > 0.2 && enEEUU(w, 'otras_manuf').paga < acero, 'el recargo del acero sigue');
  cerca(arancelAqui(w, 'agro', socio('eeuu')), aqui, 'lo que se cobra aquí no cambia');
  assert.equal(conSocio(w, 'eeuu').recargo, 0);
  pasos(w, 20);
  assert.ok(exporta(w.com, PRODUCTOS.find((p) => p.id === 'flores')) > 1.1);
}

// Con la misma semilla, dos gobiernos viven los mismos sorteos de recargos.
function mismoAzar() {
  const a = createWorld({ seed: 9, comercio: true }), b = createWorld({ seed: 9, comercio: true, policy: { acuerdos: { eeuu: false }, tariff: 0.2 } });
  for (let t = 0; t < 40; t++) { step(a); step(b); }
  assert.deepEqual(a.hist.map((h) => h.com.recargo), b.hist.map((h) => h.com.recargo));
  assert.ok(a.hist.at(-1).com.acuerdos.eeuu === 1 && b.hist.at(-1).com.acuerdos.eeuu === 0);
}

export const pruebas = [
  ['comercio, datos: las partes suman uno y todo apunta a un socio o una región que existe', datos],
  ['comercio, año base: sin decidir nada, nada se mueve', anioBase],
  ['comercio: con el arancel general en cero nadie paga, tampoco quien tiene acuerdo', generalBajo],
  ['comercio: sin decidir nada ni recargos nuevos, la economía es la misma que sin el módulo', sinDecidirIgual],
  ['comercio: denunciar el TLC con Estados Unidos', denunciar],
  ['comercio: una denuncia se puede retirar mientras corre el aviso', retirar],
  ['comercio: un acuerdo nuevo se negocia y después baja los aranceles por partes', firmar],
  ['comercio: el arancel general desvía las compras hacia los socios con acuerdo', desvio],
  ['comercio: una frontera cerrada baja las ventas a ese vecino y a ningún otro', cierre],
  ['comercio: el recargo toca a unos productos y a otros no', recargo],
  ['comercio: el acuerdo recíproco quita el recargo general y nada más', reciproco],
  ['comercio: dos políticas con la misma semilla viven los mismos recargos', mismoAzar],
  ['comercio, 240 trimestres con tres semillas: sin valores perdidos ni fuera de rango', () => {
    for (const seed of [1, 2, 3]) {
      const w = createWorld({ seed, fronteras: true, comercio: true, policy: { acuerdos: { eeuu: false, china: true } } });
      for (let i = 0; i < 240; i++) {
        step(w);
        const c = w.hist.at(-1).com;
        assert.ok(Number.isFinite(w.macro.gdpReal) && w.macro.gdpReal > 0 && c.arancel >= 0 && c.arancel < 0.5 && c.exporta > 0 && c.exporta < 5, `semilla ${seed}, trimestre ${i}: ${JSON.stringify(c)}`);
      }
    }
  }],
  ['MUTANTE: si cambiar de proveedor no amortigua el alza, se detecta', () => debeFallar(() => conParametro(K, 'sigmaTrae', 1e-6, desvio), 'desvío')],
  ['MUTANTE: si las ventas no responden al arancel de afuera, se detecta', () => debeFallar(() => conParametro(K, 'sigmaVende', 0, denunciar), 'ventas')],
  ['MUTANTE: si todo lo importado compitiera con lo de aquí, salir de los acuerdos protegería sin costo y se detecta', () => debeFallar(() => conParametro(K, 'insumos', { agro: 0, manufactura: 0, tecnologia: 0, servicios: 0, mineria: 0 }, desvio), 'insumos')],
  ['MUTANTE: una frontera cerrada que no frena las ventas se detecta', () => debeFallar(() => conParametro(K, 'cierre', { vende: 0, trae: 0.25 }, cierre), 'cierre')],
];
