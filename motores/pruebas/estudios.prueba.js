// Pruebas de lo que rinden la educación, las obras, la salud, el salario mínimo, el IVA, la renta de empresas y los parafiscales (P.estudios; fuentes en docs/MODELO.md, sección 21).
// Cada una compara dos mundos con la misma suerte: el que mueve una sola cosa y el que no. Las bandas son las de los estudios, no las del modelo.
import assert from 'node:assert/strict';
import { createWorld, step } from '../../src/model.js';
import { P } from '../../src/config.js';

const SEMILLAS = [1, 2, 3, 4, 5, 6], media = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const nuevo = (seed, estudios = true) => createWorld({ seed, fronteras: true, comercio: true, estudios, mismaSuerte: 1 });
const entre = (x, lo, hi, que) => assert.ok(x >= lo && x <= hi, `${que}: ${x.toFixed(2)} y debía quedar entre ${lo} y ${hi}`);
const FILA = {
  pib: (h) => 100 * Math.log(h.gdp), desempleo: (h) => 100 * h.u, informalidad: (h) => 100 * h.informality, formal: (h) => 100 * Math.log((1 - h.u) * (1 - h.informality)), recaudo: (h) => 100 * h.revenue,
};
const resta = (pares, t) => Object.fromEntries(Object.entries(FILA).map(([k, f]) => [k, media(pares.map(([a, b]) => f(a.hist[t]) - f(b.hist[t])))]));

// Un acervo 10 % más alto que en el otro mundo, trimestre a trimestre: lo que rinde el acervo, sin el gasto que lo compra.
function acervo(k, n = 16) {
  return resta(SEMILLAS.map((seed) => {
    const a = nuevo(seed), b = nuevo(seed), pone = () => a.regions.forEach((r, i) => { r[k] = 1.1 * b.regions[i][k]; });
    pone();
    for (let i = 0; i < n; i++) { step(a); step(b); pone(); }
    return [a, b];
  }), n);
}
// TRAMPA: la medida se cambia con el mundo ya creado, como quien juega. Dada en createWorld no cuenta como cambio de reglas y el costo de moverla no se ve.
const decision = (policy, n, estudios) => resta(SEMILLAS.map((seed) => [policy, {}].map((p) => { const w = nuevo(seed, estudios); for (let i = 0; i < n; i++) { if (typeof p === 'function') Object.assign(w.policy, p(i)); else if (!i) Object.assign(w.policy, p); step(w); } return w; })), n);
const conParametro = (k, v, fn) => { const a = P.estudios[k]; P.estudios[k] = v; try { return fn(); } finally { P.estudios[k] = a; } };
const debeFallar = (fn, que) => assert.throws(fn, assert.AssertionError, `el mutante no se detectó: ${que}`);

const gente = () => { const d = acervo('hc'); entre(d.pib, 4, 9.5, 'PIB con la gente 10 % mejor preparada'); entre(d.desempleo, -3, 0.2, 'desempleo con la gente 10 % mejor preparada'); };
const vias = () => { const d = acervo('infra'); entre(d.pib, 1, 3.4, 'PIB con 10 % más de vías'); };
const salud = () => { const d = acervo('health'); entre(d.pib, 0.5, 2.5, 'PIB con 10 % más de salud'); };
const minimo = () => {
  const d = decision({ minWage: 1.045 }, 8);
  entre(d.formal, -11, -4, 'empleo formal, dos años después de subir 10 % el mínimo');
  entre(d.informalidad, 1, 7, 'informalidad, dos años después de subir 10 % el mínimo');
  entre(d.pib, -2, 0.3, 'PIB, dos años después de subir 10 % el mínimo');
};
// Lo que cambia el PIB, en puntos, por cada punto del PIB que recauda.
const iva = (puntos, estudios) => () => {
  const d = decision({ vat: 0.19 + puntos / 100 }, 8, estudios);
  entre(d.pib / d.recaudo, -2.8, -1, `PIB por cada peso de IVA, dos años después de moverlo ${puntos} puntos`);
  entre(d.desempleo / puntos, 0.05, 0.4, `desempleo, en puntos, por cada punto de IVA (${puntos})`);
  entre(d.recaudo / puntos, 0.15, 0.35, `recaudo, en puntos del PIB, por cada punto de IVA (${puntos})`);
};
const renta = (puntos, estudios) => () => {
  const d = decision({ corpTax: 0.35 + puntos / 100 }, 8, estudios), que = `por cada punto de renta de empresas, dos años después de moverla ${puntos}`;
  entre(d.pib / puntos, -0.2, 0, `PIB, en %, ${que}`);
  entre(d.recaudo / puntos, 0.02, 0.12, `recaudo, en puntos del PIB, ${que}`);
};
// La reforma de 2012 bajó la informalidad 0,16 puntos por punto de aportes en total y 0,36 entre los afectados.
const nomina = (puntos, estudios) => () => {
  const d = decision({ payrollTax: 0.09 + puntos / 100 }, 8, estudios), que = `por cada punto de parafiscales, dos años después de moverlos ${puntos}`;
  entre(d.pib / puntos, -0.4, 0, `PIB, en %, ${que}`);
  entre(d.informalidad / puntos, 0.16, 0.45, `informalidad, en puntos, ${que}`);
  entre(d.recaudo / puntos, 0.2, 0.37, `recaudo, en puntos del PIB, ${que}`);
};

export const pruebas = [
  ['estudios: con la gente 10 % mejor preparada el país produce entre 4 y 9,5 % más y el desempleo no sube', gente],
  ['estudios: 10 % más de vías sube el PIB entre 1 y 3,4 %', vias],
  ['estudios: 10 % más de salud sube el PIB entre 0,5 y 2,5 %', salud],
  ['estudios: subir 10 % el salario mínimo quita entre 4 y 11 % del empleo formal en dos años y casi no toca el PIB', minimo],
  ['estudios: bajar el salario mínimo no baja el PIB', () => entre(decision({ minWage: 0.855 }, 8).pib, -0.3, 2, 'PIB, dos años después de bajar 10 % el mínimo')],
  ['estudios: subir 3 puntos el IVA le quita al PIB entre 1 y 2,8 pesos por peso recaudado en dos años', iva(3)],
  ['estudios: bajar 3 puntos el IVA le devuelve al PIB entre 1 y 2,8 pesos por peso que deja de entrar', iva(-3)],
  ['estudios: subir 3 puntos la renta de empresas recauda y quita menos de 0,6 % del PIB en dos años', renta(3)],
  ['estudios: bajar 3 puntos la renta de empresas no baja el PIB y sí cuesta recaudo', renta(-3)],
  ['estudios: quitar la renta de empresas no se paga sola: se pierden más de 2 puntos del PIB de recaudo', () => entre(decision({ corpTax: 0 }, 8).recaudo, -3.8, -2, 'recaudo sin renta de empresas')],
  ['estudios: subir y bajar la renta cada año sí cuesta, más de 1 % del PIB en dos años', () => entre(decision((i) => ({ corpTax: (i >> 2) % 2 ? 0.35 : 0.38 }), 8).pib, -6, -1, 'PIB con la renta que va y vuelve')],
  ['estudios: subir 3 puntos los parafiscales sube la informalidad entre 0,5 y 1,4 puntos y sí recauda', nomina(3)],
  ['estudios: quitar los parafiscales baja la informalidad, no baja el PIB y sí cuesta recaudo', nomina(-9)],
  ['estudios: subir y bajar los parafiscales cada año sí cuesta, más de 1 % del PIB en dos años', () => entre(decision((i) => ({ payrollTax: (i >> 2) % 2 ? 0.09 : 0.12 }), 8).pib, -6, -1, 'PIB con los parafiscales que van y vuelven')],
  ['estudios: un punto más del PIB en educación, a deuda, rinde más a los ocho años que al primero', () => {
    const p = { education: 0.055 }, uno = decision(p, 4).pib, ocho = decision(p, 32).pib;
    assert.ok(ocho > uno + 0.5, `PIB +${uno.toFixed(2)} % al año y +${ocho.toFixed(2)} % a los ocho`);
  }],
  ['estudios: sin mover nada, el año base es el mismo con la opción y sin ella', () => {
    const [a, b] = [true, false].map((estudios) => createWorld({ seed: 3, fronteras: true, comercio: true, estudios, mismaSuerte: 1 }));
    assert.deepEqual(a.hist[0], b.hist[0]);
    assert.equal(b.rinde, 1);
  }],
  ['MUTANTE: si la preparación de la gente no agranda la economía, sube el desempleo y se detecta', () => debeFallar(() => conParametro('hc', 0, gente), 'gente')],
  ['MUTANTE: si toda la nómina formal gana el mínimo, se detecta', () => debeFallar(() => conParametro('minimo', 1, minimo), 'mínimo')],
  ['MUTANTE: si el IVA baja el precio de todas las ventas y encarece el crédito, como sin la opción, se detecta', () => debeFallar(iva(3, false), 'IVA')],
  ['MUTANTE: si una sola subida de la renta cuenta como inestabilidad de las reglas, como sin la opción, se detecta', () => debeFallar(renta(3, false), 'renta')],
  ['MUTANTE: si la informalidad responde a la renta con toda la fuerza, el recaudo se pierde y se detecta', () => debeFallar(() => conParametro('renta', 1, renta(3)), 'informalidad')],
  ['MUTANTE: si la informalidad responde a los parafiscales con toda la fuerza, se detecta', () => debeFallar(() => conParametro('nomina', 1, nomina(-9)), 'informalidad con la nómina')],
  ['MUTANTE: si quitar los parafiscales cuenta como inestabilidad de las reglas, como sin la opción, baja el PIB y se detecta', () => debeFallar(nomina(-9, false), 'nómina')],
];
