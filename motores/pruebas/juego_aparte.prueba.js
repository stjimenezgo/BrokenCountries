// Pruebas del juego de parámetros aparte y la deriva corregida (tools/juego_aparte.js).
// Cada caso_* lanza Error si falla y recibe la implementación bajo prueba (por defecto, la real); `mutantes` trae, por caso,
// una implementación rota a propósito. Formato de tools/pruebas.js:   node tools/pruebas.js juego
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as real from '../../tools/juego_aparte.js';
import { P, SECTORS } from '../../src/config.js';
import { createWorld, step } from '../../src/model.js';
import * as Debt from '../../src/debt.js';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const leer = (...p) => JSON.parse(readFileSync(path.join(raiz, ...p), 'utf8'));
const afirma = (c, m) => { if (!c) throw new Error(m); };
const cerca = (a, b, tol, m) => afirma(Math.abs(a - b) <= tol, `${m}: ${a} frente a ${b} (tolerancia ${tol})`);

// ---------------------------------------------------------------- calendario e interpolación

export function caso_trimestres_e_interpolacion(impl = real) {
  const t = impl.trimestres('1998T3', '1999T2');
  afirma(JSON.stringify(t) === JSON.stringify(['1998T3', '1998T4', '1999T1', '1999T2']), `trimestres: ${t}`);
  afirma(impl.trimestres('1998T1', '2014T4').length === 68, 'de 1998T1 a 2014T4 son 68 trimestres');
  const a = { 2009: 10, 2010: 20 };
  cerca(impl.finDeAnio(a, 2010, 4), 20, 1e-12, 'T4 es el dato del año');
  cerca(impl.finDeAnio(a, 2010, 2), 15, 1e-12, 'T2 queda a mitad de camino');
  const b = impl.hastaElAnio({ 2020: 39.34, 2021: 30.53, 2022: null }, 2024);
  afirma(b.valor === 30.53 && b.anio === 2021, `sin dato desde 2022 se arrastra el de 2021 y salió ${JSON.stringify(b)}`);
}

// ---------------------------------------------------------------- fundamentales y datos de mercado

export function caso_fundamentales(impl = real) {
  const f = impl.fundamentales('1998T1', '2014T4');
  const k = (t) => f.find((x) => x.trimestre === t);
  // datos/colombia_historico.json: deuda 38,6 % y balance global −3,86 % en 2010; inflación dic-dic 3,18 %
  cerca(k('2010T4').deuda, 0.386, 1e-9, 'deuda de 2010T4');
  cerca(k('2010T4').deficit, 0.0386, 1e-9, 'déficit de 2010 (positivo: −balance)');
  cerca(k('2010T4').inflacion, 0.0318, 1e-9, 'inflación de 2010T4');
  const d = leer('datos', 'colombia_historico.json').series.gnc_deuda_bruta_pib_compuesta.anual.COL;
  cerca(k('2010T2').deuda, (d[2009] + d[2010]) / 200, 1e-9, 'deuda de 2010T2 a mitad de camino entre los fines de 2009 y 2010');
  // datos/mercado_externo.json: EMBIG medio y Tesoro a 5 años de 2010T4
  cerca(k('2010T4').embig, 0.015690, 1e-6, 'EMBIG medio de 2010T4');
  cerca(k('2010T4').rf, 0.014867, 1e-6, 'Tesoro a 5 años de 2010T4');
  // el índice del petróleo vale 1 en promedio de los años de la ventana de calibración
  const anios = {}; for (const x of f) anios[x.trimestre.slice(0, 4)] = x.petroleo;
  cerca(Object.values(anios).reduce((s, v) => s + v, 0) / 17, 1, 1e-9, 'media del índice del petróleo en 1998-2014');
  afirma(f.length === 68, 'la ventana de calibración tiene 68 trimestres');
}

export function caso_mercado_externo(impl = real) {
  const m = leer('datos', 'mercado_externo.json');
  const t = m.trimestral;
  // los puntos de la tabla «Estado» de M9 (EMBIG del último día)
  afirma(t['2010T4'].embig_fin_pb === 172 && t['2014T4'].embig_fin_pb === 196 && t['2026T3'].embig_fin_pb === 198, 'EMBIG de 2010, 2014 y 2026');
  // el pico de 2002 (máximo diario de 1.076 pb el 24-sep-2002) cae en el trimestre de mayor promedio de 1998-2014
  const v = impl.trimestres('1998T1', '2014T4').map((k) => [k, t[k].embig_pb]).sort((a, b) => b[1] - a[1]);
  afirma(v[0][0] === '2002T3', `el trimestre más alto debe ser 2002T3 y es ${v[0][0]}`);
  // cada fuente tiene ficha en el catálogo
  const ids = new Set(leer('datos', 'catalogo_fuentes.json').map((c) => c.id));
  for (const [n, f] of Object.entries(m.fuentes)) afirma(ids.has(f.catalogo), `la fuente ${n} (${f.catalogo}) no está en el catálogo`);
  afirma(Object.keys(t).length === 115, 'de 1998T1 a 2026T3 son 115 trimestres');
}

// ---------------------------------------------------------------- bloque forzado

export function caso_forzar(impl = real) {
  const w = createWorld({ seed: 3, parametros: real.PASO1 });
  const f = { deuda: 0.45, deficit: 0.03, inflacion: 0.08, aprobacion: 0.35, rf: 0.05, petroleo: 1.2 };
  impl.forzar(w, f);
  cerca(Debt.totalDebt(w) / Debt.annualGDPnom(w), 0.45, 1e-9, 'deuda/PIB forzada');
  // commonZ con los fundamentales forzados, término por término (sin ancla, la tasa se centra en rf0)
  const c = w.par;
  const z = c.c0 + c.cb * (0.45 - 0.6) + c.cd * (0.03 - 0.04) + c.ca * (0.4 - 0.35) - c.cP * (1.2 - 1) + c.cPi * (0.08 - 0.06) + c.cr * (0.05 - c.rf0);
  cerca(Debt.commonZ(w), z, 1e-9, 'commonZ con lo forzado');
}

export function caso_bloque_no_toca_p(impl = real) {
  const antes = JSON.stringify(P);
  const fund = real.fundamentales('2008T1', '2009T4');
  const r = impl.correrBloque(5, { ...real.PASO1, c0: -2.4, cr: -8 }, fund, { calentamiento: 2 });
  afirma(JSON.stringify(P) === antes, 'el bloque cambió P');
  afirma(r.s.length === 8 && r.nota.length === 8, 'una cotización por trimestre');
  afirma(r.s.every((x) => x > 0 && x <= 0.1076 + 1e-12), 'spreads dentro de (0, tope]');
  // más riesgo de partida, más spread en todos los trimestres (misma semilla, mismos prestamistas que llegan)
  const r2 = impl.correrBloque(5, { ...real.PASO1, c0: -1.9, cr: -8 }, fund, { calentamiento: 2 });
  const media = (v) => v.reduce((a, b) => a + b, 0) / v.length;
  afirma(media(r2.s) > media(r.s), 'con c0 más alto el spread medio debe subir');
}

export function caso_tramo_y_nelder_mead(impl = real) {
  const fund = [{ trimestre: '2000T1', embig: 0.02 }, { trimestre: '2000T2', embig: 0.04 }, { trimestre: '2000T3', embig: 0.06 }];
  const t = impl.tramo(fund, [0.01, 0.03, 0.05], '2000T2', '2000T3');
  cerca(t.modelo_pb, 400, 1e-9, 'media del modelo'); cerca(t.embig_pb, 500, 1e-9, 'media del EMBIG'); afirma(t.trimestres === 2, 'dos trimestres');
  const nm = impl.nelderMead((x, y) => (x + 2.4) ** 2 + 0.01 * (y - 7) ** 2, [0, 0], [0.5, 2], 200);
  cerca(nm.x[0], -2.4, 1e-3, 'mínimo en x'); cerca(nm.x[1], 7, 0.05, 'mínimo en y');
}

// ---------------------------------------------------------------- observador del PIB constante

export function caso_observador_pib_constante(impl = real) {
  // en el arranque, precios constantes = precios del modelo
  const w = createWorld({ seed: 7 });
  const base = impl.preciosBase(w);
  let corr = 0, cons = 0;
  for (const f of w.firms) { corr += SECTORS[f.sector].va * f.sales; cons += SECTORS[f.sector].va * f.price * f.q; }
  cerca(corr, cons, 1e-9, 'identidad en el arranque');
  // empresas 10 % más productivas: el PIB a precios constantes sube más que el de precios del modelo (M9.36; los precios caen)
  let dk = 0, dc = 0;
  for (let s = 1000; s < 1010; s++) {
    const a = createWorld({ seed: s }), b = createWorld({ seed: s });
    const ba = impl.preciosBase(a);
    for (const f of b.firms) f.A *= 1.1;
    step(a); step(b);
    const ya = impl.pibConstante(a, ba), yb = impl.pibConstante(b, ba);
    dk += yb.constante / ya.constante - 1; dc += yb.corriente / ya.corriente - 1;
  }
  afirma(dk > 2 * dc && dk > 0.04, `a precios constantes debe subir bastante más: ${dk / 10} frente a ${dc / 10}`);
}

export function caso_crecimiento_antes_del_default(impl = real) {
  const serie = Array.from({ length: 40 }, (_, i) => 100 * 1.01 ** i); // 1 % por trimestre
  cerca(impl.crecimientoAntesDelDefault(serie, 41), 1.01 ** 4 - 1, 1e-9, 'sin default: 4,06 % al año');
  // si la serie se desploma después del default, no cuenta
  const conCaida = serie.map((v, i) => (i >= 20 ? v * 0.5 : v));
  cerca(impl.crecimientoAntesDelDefault(conCaida, 21), 1.01 ** 4 - 1, 1e-9, 'default en 21: usa hasta el trimestre 20');
  afirma(impl.crecimientoAntesDelDefault(serie, 8) === null, 'default antes del trimestre 9: sin dato');
}

// ---------------------------------------------------------------- el mercado de la historia

export function caso_prestamistas_de_la_historia(impl = real) {
  const par = { ...real.PASO1, c0: -2.4, cr: -8 };
  const L = impl.prestamistasDeLaHistoria(11, par, '2010', null);
  const w0 = createWorld({ seed: 11, parametros: par });
  // la crisis de 1998-2003 atrae hedge funds y buitres: el mercado de la historia es más grande que el de initDebt
  afirma(L.length > w0.lenders.length, `el mercado de la historia (${L.length}) debe tener más prestamistas que el inicial (${w0.lenders.length})`);
  const w = impl.conPrestamistas(createWorld({ seed: 11, parametros: par }), L);
  afirma(w.lenders.length === L.length && w.lenders.every((x, i) => x.id === i + 1) && w.nextLenderId === L.length + 1, 'ids renumerados');
  afirma(w.lenders !== L && w.lenders[0] !== L[0], 'copia, no el mismo arreglo');
  // con más prestamistas, el mismo riesgo se financia más barato en el primer trimestre
  const a = createWorld({ seed: 11, parametros: par }); step(a);
  const b = impl.conPrestamistas(createWorld({ seed: 11, parametros: par }), L); step(b);
  afirma(b.hist[1].spread < a.hist[1].spread, `spread con el mercado de la historia ${b.hist[1].spread} y con el inicial ${a.hist[1].spread}`);
}

// ---------------------------------------------------------------- el resultado escrito

export function caso_resultado(impl = real) {
  const archivo = path.join(raiz, 'datos', 'deriva_corregida.json');
  if (!existsSync(archivo)) return; // antes de la primera corrida completa no hay nada que comprobar
  const r = JSON.parse(readFileSync(archivo, 'utf8'));
  for (const [k, v] of Object.entries(impl.PASO1)) cerca(r.juego_aparte.valores[k], v, 1e-12, `paso 1, ${k}`);
  afirma(r.semillas === 1000, 'la compuerta se mide con 1.000 semillas por ancla');
  for (const mercado of ['historia', 'inicial']) {
    for (const a of impl.ANCLAS_GATE) {
      const c = r.compuerta[mercado][a];
      const lim = c.phat + 1.96 * Math.sqrt((c.phat * (1 - c.phat)) / c.N);
      cerca(c.compuerta4.lim_sup_wald, Math.min(1, lim), 1e-9, `límite superior ${mercado} ${a}`);
      afirma(c.compuerta4.pasa_wald === (c.compuerta4.lim_sup_wald < 0.2), `veredicto ${mercado} ${a}`);
      cerca(c.spread_logrado_pb, { 2010: 172, 2014: 196, 2026: 198 }[a], 10, `arranque en el EMBIG ${mercado} ${a}`);
    }
  }
}

// ---------------------------------------------------------------- mutantes: cada uno rompe su prueba

export const mutantes = {
  // el saldo de fin de año se toma del año siguiente (corrimiento de un año)
  caso_trimestres_e_interpolacion: { ...real, finDeAnio: (a, y, q) => a[y] + (q / 4) * ((a[y + 1] ?? a[y]) - a[y]) },
  // el balance global entra con su signo (déficit negativo)
  caso_fundamentales: { ...real, fundamentales: (...x) => real.fundamentales(...x).map((f) => ({ ...f, deficit: -f.deficit })) },
  // el pico se busca en el promedio de 1998-1999, que no es el de 2002
  caso_mercado_externo: { ...real, trimestres: (a, b) => real.trimestres(a, b).filter((k) => k !== '2002T3') },
  // no fija la deuda: deja la de createWorld
  caso_forzar: { ...real, forzar: (w, f) => { const d = w.debt; const g = { dom: d.dom, fx: d.fx, multi: d.multi }; real.forzar(w, f); Object.assign(d, g); } },
  // muta P al correr (por ejemplo, para cambiar el tope): exactamente lo que el bloque no debe hacer
  caso_bloque_no_toca_p: { ...real, correrBloque: (s, par, fund, o) => { P.maxSpread = par.maxSpread; return real.correrBloque(s, par, fund, o); } },
  // promedia sin dividir por el número de trimestres
  caso_tramo_y_nelder_mead: { ...real, tramo: (fund, media, a, b) => ({ ...real.tramo(fund, media, a, b), modelo_pb: real.tramo(fund, media, a, b).modelo_pb * 2 }) },
  // valora a precios del trimestre: el observador se vuelve el PIB de Steven
  caso_observador_pib_constante: { ...real, pibConstante: (w, base) => { const r = real.pibConstante(w, base); return { ...r, constante: r.corriente }; } },
  // cuenta los 40 trimestres aunque haya default (mezcla la recesión del default con la tendencia)
  caso_crecimiento_antes_del_default: { ...real, crecimientoAntesDelDefault: (s, tau) => (tau < 9 ? null : real.crecimientoAntesDelDefault(s, 41)) },
  // devuelve el mercado de initDebt
  caso_prestamistas_de_la_historia: { ...real, prestamistasDeLaHistoria: (seed, par) => createWorld({ seed, parametros: par }).lenders },
  // un paso 1 distinto del que se escribió
  caso_resultado: { ...real, PASO1: { ...real.PASO1, maxSpread: 0.4 } },
};

// ---------------------------------------------------------------- formato de tools/pruebas.js
const casos = {
  caso_trimestres_e_interpolacion, caso_fundamentales, caso_mercado_externo, caso_forzar, caso_bloque_no_toca_p, caso_tramo_y_nelder_mead,
  caso_observador_pib_constante, caso_crecimiento_antes_del_default, caso_prestamistas_de_la_historia, caso_resultado,
};
const detecta = (n) => () => {
  const guarda = { ...P };
  try { casos[n](mutantes[n]); } catch (e) {
    if (e instanceof TypeError || e instanceof ReferenceError) throw new Error(`el mutante de ${n} revienta con un error de programa, no con la prueba: ${e.message}`);
    return;
  } finally { Object.assign(P, guarda); }
  throw new Error(`el mutante de ${n} NO rompió la prueba`);
};
const titulo = (n) => n.replace(/^caso_/, '').replaceAll('_', ' ');
export const pruebas = [
  ...Object.keys(casos).map((n) => [titulo(n), () => casos[n]()]),
  ...Object.keys(casos).map((n) => [`MUTANTE: ${titulo(n)} (el mutante se detecta)`, detecta(n)]),
];
