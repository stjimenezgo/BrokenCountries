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

// La memoria de prestamistas distingue juegos que difieren en CUALQUIER parámetro (Morris mueve c_b, c_d, c_P…, no solo c_0 y c_r).
export function caso_clave_del_juego(impl = real) {
  afirma(impl.claveJuego({ c0: -4.3, cb: 3.5 }) === impl.claveJuego({ cb: 3.5, c0: -4.3 }), 'el orden de las claves no cambia la clave');
  afirma(impl.claveJuego({ c0: -4.3, cb: 3.5 }) !== impl.claveJuego({ c0: -4.3, cb: 1.75 }), 'c_b distinto, clave distinta');
  const par = { ...real.PASO1, c0: -2.4, cr: -8 }, otro = { ...par, cb: 1.75 }, cache = new Map();
  impl.prestamistasDeLaHistoria(11, par, '2010', cache);
  const L = impl.prestamistasDeLaHistoria(11, otro, '2010', cache);
  afirma(cache.size === 2, `dos juegos que difieren en c_b deben ocupar dos lugares de la memoria y ocupan ${cache.size}`);
  afirma(JSON.stringify(L) === JSON.stringify(real.prestamistasDeLaHistoria(11, otro, '2010', null)), 'con memoria da lo mismo que sin ella');
}

// ---------------------------------------------------------------- cribado de Morris

export function caso_trayectorias_de_morris(impl = real) {
  const k = 6, r = 9, { D, T } = impl.trayectoriasMorris(k, r);
  cerca(D, 2 / 3, 1e-12, 'Δ con 4 niveles');
  afirma(T.length === r, `${r} trayectorias`);
  const niveles = new Set([0, 1 / 3, 2 / 3, 1].map((v) => v.toFixed(9)));
  for (const tr of T) {
    afirma(tr.puntos.length === k + 1 && tr.pasos.length === k, 'k + 1 puntos y k pasos');
    afirma(new Set(tr.pasos.map((p) => p.i)).size === k, 'cada parámetro se mueve una sola vez por trayectoria');
    tr.puntos.forEach((x) => x.forEach((v) => afirma(niveles.has(v.toFixed(9)), `nivel fuera de la malla: ${v}`)));
    tr.pasos.forEach(({ i, d }, p) => {
      const a = tr.puntos[p], b = tr.puntos[p + 1];
      afirma(a.every((v, m) => (m === i ? Math.abs(b[m] - v - d) < 1e-9 : b[m] === v)), `el paso ${p} mueve solo el parámetro ${i}, en ${d}`);
      cerca(Math.abs(d), D, 1e-12, 'el salto es ±Δ');
    });
  }
  afirma(JSON.stringify(impl.trayectoriasMorris(k, r)) === JSON.stringify({ D, T }), 'la misma semilla da las mismas trayectorias');
  const par = impl.aParametros(Object.keys(real.RANGOS_MORRIS).map((_, i) => (i % 2 ? 1 : 0)));
  afirma(!('ficticio' in par), 'el ficticio no entra al modelo');
  cerca(par.gM, real.RANGOS_MORRIS.gM[0], 1e-15, 'nivel 0 = bajo'); cerca(par.gLF, real.RANGOS_MORRIS.gLF[1], 1e-15, 'nivel 1 = alto');
}

export function caso_efectos_de_morris(impl = real) {
  // y = a·x es lineal: cada efecto elemental vale a_i, suba o baje el parámetro; μ = a_i, μ* = |a_i| y σ = 0.
  const a = [3, -2, 0, 0.5], nombres = ['p', 'q', 'r', 's'], { T } = real.trayectoriasMorris(4, 8, { semilla: 7 });
  const Y = T.map((tr) => tr.puntos.map((x, n) => ({ y: x.reduce((t, v, i) => t + a[i] * v, 0), z: n === 0 ? null : 1 })));
  const e = impl.efectosMorris(T, Y, nombres, ['y', 'z']);
  nombres.forEach((n, i) => {
    cerca(e[n].y.mu, a[i], 1e-9, `μ de ${n}`); cerca(e[n].y.mu_estrella, Math.abs(a[i]), 1e-9, `μ* de ${n}`); cerca(e[n].y.sigma, 0, 1e-9, `σ de ${n}`);
  });
  afirma(nombres.reduce((t, n) => t + e[n].z.r, 0) === 4 * 8 - 8, 'un efecto con una salida nula no se cuenta');
}

export function caso_ruido_de_morris(impl = real) {
  // Dos bloques que difieren en 0,4 en todos los pasos: la diferencia al cuadrado es 0,16, así que ε̂ = 0,4/√2; sin pares no hay ε̂.
  const filas = [0.1, -0.3, 0.2].map((o) => ({ y: { original: o, otras_semillas: o + 0.4 }, z: { original: null, otras_semillas: 1 } }));
  const e = impl.ruidoDeEfectos(filas, ['y', 'z']);
  cerca(e.y, 0.4 / Math.SQRT2, 1e-12, 'ε̂ con una diferencia constante');
  afirma(e.z === null, 'sin pares completos no hay ε̂');
  afirma(impl.veredictoMorris(2.1, 1) === 'claro' && impl.veredictoMorris(1.5, 1) === 'dudoso' && impl.veredictoMorris(1, 1) === 'no se distingue', 'veredictos');
  const ef = { a: { y: { mu_estrella: 0 }, z: { mu_estrella: 0 } }, b: { y: { mu_estrella: 0 }, z: { mu_estrella: 0.1 } }, ficticio: { y: { mu_estrella: 0.5 }, z: { mu_estrella: 0 } } };
  afirma(JSON.stringify(impl.inertesMorris(ef, ['y', 'z'])) === '["a","ficticio"]', 'inerte = efecto 0 exacto en todas las salidas, más el ficticio');
  // los pasos: ninguno de un inerte, pares antes que impares, en la posición 1 + (j mod 12), a lo sumo n
  const nombres = Object.keys(real.RANGOS_MORRIS), { T } = real.trayectoriasMorris(nombres.length, 8, { semilla: 3 });
  const pasos = impl.pasosDeRuido(T, nombres, 6, ['ficticio', 'cv']);
  afirma(pasos.length === 6, 'seis pasos');
  afirma(pasos.every(({ i }) => !['ficticio', 'cv'].includes(nombres[i])), 'ningún paso de un inerte');
  pasos.forEach(({ j, p, i, d }, q) => {
    afirma(p === 1 + (j % 12) && T[j].pasos[p].i === i && T[j].pasos[p].d === d, `el paso ${q} es el de la trayectoria ${j}`);
    if (q) afirma((pasos[q - 1].j % 2) < (j % 2) || ((pasos[q - 1].j % 2) === (j % 2) && pasos[q - 1].j < j), 'pares primero, en orden');
  });
}

// ---------------------------------------------------------------- el resultado escrito

// ---------------------------------------------------------------- Morris contra los criterios de calibración (regla 4.5)

export function caso_criterios_del_bloque(impl = real) {
  const x1 = [1, 2, 3, 4, 5, 6], x2 = [2, 1, 4, 3, 6, 7], y = x1.map((v, i) => 3 + 2 * v - 5 * x2[i]);
  impl.ols2(y, x1, x2).forEach((b, i) => cerca(b, [3, 2, -5][i], 1e-9, `ols2, coeficiente ${i}`));
  let colineal = false; try { impl.ols2(y, x1, x1.map((v) => 2 * v)); } catch { colineal = true; }
  afirma(colineal, 'ols2 se niega con regresores colineales');
  // Fundamentales sintéticos de 1998T1 a 2014T4: spread lineal en el VIX y la tasa, con un salto del VIX en cada año de pico.
  const picos = { 1998: '1998T3', 2002: '2002T3', 2008: '2008T4' };
  const fund = impl.trimestres('1998T1', '2014T4').map((q, i) => ({ trimestre: q, vix: 20 + (i % 7) + (Object.values(picos).includes(q) ? 30 : 0), rf: 0.03 + 0.001 * (i % 5) }));
  const spread = fund.map((f) => (100 + 2 * f.vix + 50 * f.rf * 100) / 1e4);
  const c = impl.criteriosDelBloque(fund, spread);
  afirma(JSON.stringify(Object.keys(c)) === JSON.stringify(impl.CRITERIOS_BLOQUE), 'los ocho criterios, en su orden');
  cerca(c.pendiente_vix, 2, 1e-9, 'pendiente frente al VIX (pb por punto)');
  cerca(c.pendiente_tasa, 50, 1e-9, 'pendiente frente a la tasa (pb por punto porcentual)');
  for (const [y, q] of Object.entries(picos)) {
    const k = fund.findIndex((f) => f.trimestre === q);
    afirma(impl.picoVix(fund, Number(y)) === k, `el pico del VIX de ${y} es ${q}`);
    cerca(c[`pico_vix_${y}`], (spread[k] - spread[k - 1]) * 1e4, 1e-9, `respuesta al pico de ${y}`);
  }
  for (const [n, [a, b]] of Object.entries(impl.TRAMOS_EMBIG)) {
    const v = fund.map((f, i) => [f.trimestre, spread[i]]).filter(([q]) => q >= a && q <= b).map(([, s]) => s * 1e4);
    cerca(c[n], v.reduce((s, x) => s + x, 0) / v.length, 1e-9, `nivel ${n}`);
  }
}

export function caso_conteo_regla_45(impl = real) {
  const v = {
    c0: { nivel_1998_1999: 'claro', nivel_2000_2011: 'claro', nivel_2011_2014: 'claro', pendiente_tasa: 'dudoso' },
    cr: { pendiente_tasa: 'claro', nivel_2000_2011: 'claro' },
    gM: { pib_2010: 'claro', du_2010: 'dudoso' },
    cb: { pico_vix_2008: 'claro' },
  };
  const c = impl.conteoRegla45(v, ['c0', 'cr', 'gM']);
  afirma(JSON.stringify(c.criterios_movidos) === JSON.stringify(['nivel_1998_1999', 'nivel_2000_2011', 'nivel_2011_2014', 'pendiente_tasa', 'pib_2010']), `criterios movidos: ${c.criterios_movidos}`);
  afirma(c.n_criterios === 5 && c.tope === 1 && c.cumple === false, `cinco criterios dan tope 1 para tres libres: ${JSON.stringify(c)}`);
  afirma(JSON.stringify(c.por_libre.cr) === JSON.stringify(['nivel_2000_2011', 'pendiente_tasa']), 'lo que mueve cada libre');
  afirma(impl.conteoRegla45(v, ['c0']).cumple === true, 'un libre con tres criterios cumple');
}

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
  if (r.juego_base) {
    afirma(JSON.stringify(r.juego_base.parametros) === JSON.stringify({ ...impl.JUEGO_BASE }), 'el juego base escrito es el del código');
    afirma(r.juego_base.semillas === 1000, 'el juego base se mide con 1.000 semillas');
    for (const mercado of ['historia', 'inicial']) for (const a of impl.ANCLAS_GATE) {
      const c = r.juego_base.compuerta[mercado][a];
      afirma(c.N === 1000 && c.compuerta4.pasa_wald === (c.compuerta4.lim_sup_wald < 0.2), `juego base: veredicto ${mercado} ${a}`);
    }
  }
  if (r.morris) {
    const m = r.morris, nombres = Object.keys(m.rangos);
    afirma(JSON.stringify(m.rangos) === JSON.stringify(impl.RANGOS_MORRIS), 'Morris corrió con los rangos del código');
    afirma(m.puntos === m.trayectorias * (nombres.length + 1), 'r × (k + 1) puntos');
    const T = m.trayectorias_y_salidas.map((t) => ({ puntos: t.puntos, pasos: t.pasos })), Y = m.trayectorias_y_salidas.map((t) => t.salidas);
    afirma(JSON.stringify(impl.trayectoriasMorris(nombres.length, m.trayectorias).T) === JSON.stringify(T), 'las trayectorias escritas son las de la semilla fija');
    const e = impl.efectosMorris(T, Y, nombres, m.salidas);
    for (const n of nombres) for (const s of m.salidas) {
      const [x, y] = [e[n][s].mu_estrella, m.efectos[n][s].mu_estrella];
      afirma((x == null && y == null) || Math.abs(x - y) < 1e-12, `μ* de ${n} en ${s} recalculado de las salidas: ${x} frente a ${y}`);
    }
    if (m.ruido) {
      const inertes = impl.inertesMorris(m.efectos, m.salidas), R = m.ruido;
      afirma(JSON.stringify(R.inertes) === JSON.stringify(inertes), 'los inertes escritos son los de los efectos');
      afirma(R.pasos.length === 10, 'se repiten 10 pasos');
      const pasos = impl.pasosDeRuido(m.trayectorias_y_salidas, nombres, 10, inertes);
      pasos.forEach((st, q) => {
        const f = R.pasos[q];
        afirma(f.trayectoria === st.j && f.paso === st.p && f.parametro === nombres[st.i], `el paso repetido ${q} es el de la regla`);
        for (const k of m.salidas) {
          const a = Y[st.j][st.p][k], b = Y[st.j][st.p + 1][k], ee = a == null || b == null ? null : (b - a) / st.d;
          afirma((ee == null && f[k].original == null) || Math.abs(ee - f[k].original) < 1e-12, `el efecto original del paso ${q} en ${k}`);
        }
      });
      const eps = impl.ruidoDeEfectos(R.pasos, m.salidas);
      for (const s of m.salidas) {
        cerca(R.epsilon[s], eps[s], 1e-15, `ε̂ de ${s} recalculado`);
        for (const n of nombres) afirma(R.veredicto[n][s] === impl.veredictoMorris(m.efectos[n][s].mu_estrella, eps[s]), `veredicto de ${n} en ${s}`);
      }
    }
  }
  if (r.morris_calibracion) {
    const m = r.morris_calibracion, nombres = Object.keys(m.rangos);
    afirma(JSON.stringify(m.rangos) === JSON.stringify(impl.RANGOS_MORRIS), 'Morris de calibración corrió con los rangos del código');
    const { T } = impl.trayectoriasMorris(nombres.length, m.trayectorias);
    const fund = impl.fundamentales(...impl.VENTANA_CALIBRACION), obs = impl.criteriosDelBloque(fund, fund.map((f) => f.embig));
    for (const s of impl.CRITERIOS_BLOQUE) cerca(m.bloque.observado[s], obs[s], 1e-9, `criterio observado ${s}`);
    const veredicto = {};
    for (const parte of [m.bloque, m.zoom]) {
      const e = impl.efectosMorris(T, parte.salidas, nombres, parte.criterios);
      const inertes = impl.inertesMorris(e, parte.criterios);
      afirma(JSON.stringify(parte.inertes) === JSON.stringify(inertes), `inertes de ${parte.criterios[0]}…`);
      const pasos = impl.pasosDeRuido(T, nombres, 10, inertes);
      afirma(parte.ruido.pasos.length === 10, 'se repiten 10 pasos');
      pasos.forEach((st, q) => afirma(parte.ruido.pasos[q].trayectoria === st.j && parte.ruido.pasos[q].paso === st.p, `paso de ruido ${q}`));
      const eps = impl.ruidoDeEfectos(parte.ruido.pasos, parte.criterios);
      for (const s of parte.criterios) {
        cerca(parte.ruido.epsilon[s], eps[s], 1e-12, `ε̂ de ${s}`);
        for (const n of nombres) {
          const [x, y] = [e[n][s].mu_estrella, parte.efectos[n][s].mu_estrella];
          afirma((x == null && y == null) || Math.abs(x - y) < 1e-9, `μ* de ${n} en ${s}`);
          afirma(parte.veredicto[n][s] === impl.veredictoMorris(x, eps[s]), `veredicto de ${n} en ${s}`);
          (veredicto[n] ??= {})[s] = parte.veredicto[n][s];
        }
      }
    }
    afirma(JSON.stringify(m.conteo) === JSON.stringify(impl.conteoRegla45(veredicto)), 'el conteo de la regla 4.5 sale de los veredictos');
    // Determinismo: con las mismas semillas, las salidas de la compuerta de cada punto son las del cribado de la compuerta.
    if (r.morris) r.morris.trayectorias_y_salidas.forEach((tr, j) => tr.salidas.forEach((y, p) => {
      for (const s of impl.SALIDAS_MORRIS) afirma(y[s] === m.zoom.gate[j][p][s], `la compuerta del punto ${j}.${p} (${s}) es la misma en las dos corridas`);
    }));
  }
  if (r.morris_2014) {
    // El default de 2014 con 1.000 semillas por punto: se recalcula todo desde los valores escritos.
    const m = r.morris_2014, nombres = Object.keys(m.rangos), Y = m.valores;
    afirma(JSON.stringify(m.rangos) === JSON.stringify(impl.RANGOS_MORRIS), 'Morris de 2014 corrió con los rangos del código');
    afirma(m.ancla === '2014' && m.semillas_por_punto === 1000 && JSON.stringify(m.salidas) === JSON.stringify(impl.SALIDAS_2014), 'Morris de 2014: ancla, semillas y salidas');
    afirma(m.semilla0 + m.semillas_por_punto <= m.ruido.semilla0, 'el bloque principal de semillas no llega al de ruido');
    afirma(m.puntos === m.trayectorias * (nombres.length + 1) && Y.flat().length === m.puntos, 'r × (k + 1) puntos en 2014');
    const { T } = impl.trayectoriasMorris(nombres.length, m.trayectorias);
    const e = impl.efectosMorris(T, Y, nombres, m.salidas), inertes = impl.inertesMorris(e, m.salidas);
    afirma(JSON.stringify(m.inertes) === JSON.stringify(inertes), 'inertes de 2014');
    const pasos = impl.pasosDeRuido(T, nombres, 10, inertes);
    afirma(m.ruido.pasos.length === 10, 'se repiten 10 pasos en 2014');
    pasos.forEach((st, q) => {
      const f = m.ruido.pasos[q];
      afirma(f.trayectoria === st.j && f.paso === st.p && f.parametro === nombres[st.i], `paso de ruido ${q} de 2014`);
      for (const k of m.salidas) {
        const a = Y[st.j][st.p][k], b = Y[st.j][st.p + 1][k], ee = a == null || b == null ? null : (b - a) / st.d;
        afirma((ee == null && f[k].original == null) || Math.abs(ee - f[k].original) < 1e-12, `efecto original del paso ${q} en ${k} (2014)`);
      }
    });
    const eps = impl.ruidoDeEfectos(m.ruido.pasos, m.salidas);
    for (const s of m.salidas) {
      cerca(m.ruido.epsilon[s], eps[s], 1e-12, `ε̂ de ${s} (2014)`);
      for (const n of nombres) {
        const [x, y] = [e[n][s].mu_estrella, m.efectos[n][s].mu_estrella];
        afirma((x == null && y == null) || Math.abs(x - y) < 1e-12, `μ* de ${n} en ${s} (2014)`);
        afirma(m.veredicto[n][s] === impl.veredictoMorris(x, eps[s]), `veredicto de ${n} en ${s} (2014)`);
      }
    }
    const p = Y.flat().map((y) => y.p_2014);
    cerca(m.p_2014.media, p.reduce((s, x) => s + x, 0) / p.length, 1e-12, 'media del default de 2014');
    afirma(m.p_2014.minimo === Math.min(...p) && m.p_2014.maximo === Math.max(...p), 'mínimo y máximo del default de 2014');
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
  // la clave de antes: solo c_0, c_r, el tope y la tasa (un juego con otro c_b reusa los prestamistas del primero)
  caso_clave_del_juego: { ...real, prestamistasDeLaHistoria: (seed, par, ancla, cache) => {
    const k = `${seed}|${ancla}|${par.c0}|${par.cr}|${par.maxSpread}|${par.rf0}`;
    if (cache?.has(k)) return cache.get(k);
    const L = real.prestamistasDeLaHistoria(seed, par, ancla, null); cache?.set(k, L); return L;
  } },
  // siempre +Δ: se sale de [0, 1]
  caso_trayectorias_de_morris: { ...real, trayectoriasMorris: (k, r, o) => {
    const t = real.trayectoriasMorris(k, r, o);
    return { D: t.D, T: t.T.map((tr) => {
      let x = tr.puntos[0]; const puntos = [x];
      for (const { i } of tr.pasos) { x = x.slice(); x[i] += t.D; puntos.push(x); }
      return { puntos, pasos: tr.pasos.map((p) => ({ ...p, d: t.D })) };
    }) };
  } },
  // divide por |Δ|: los efectos de los pasos hacia abajo cambian de signo
  caso_efectos_de_morris: { ...real, efectosMorris: (T, Y, n, s) => real.efectosMorris(T.map((tr) => ({ ...tr, pasos: tr.pasos.map((p) => ({ ...p, d: Math.abs(p.d) })) })), Y, n, s) },
  // olvida dividir entre 2: toma el ruido de la diferencia por el de un efecto (ε̂ sale √2 veces mayor)
  caso_ruido_de_morris: { ...real, ruidoDeEfectos: (f, s) => Object.fromEntries(Object.entries(real.ruidoDeEfectos(f, s)).map(([k, v]) => [k, v == null ? v : v * Math.SQRT2])) },
  // un paso 1 distinto del que se escribió
  // las pendientes salen con los regresores cambiados de lugar
  caso_criterios_del_bloque: { ...real, ols2: (y, a, b) => { const [c, p, q] = real.ols2(y, a, b); return [c, q, p]; },
    criteriosDelBloque: (fund, s) => { const c = real.criteriosDelBloque(fund, s); return { ...c, pendiente_vix: c.pendiente_tasa, pendiente_tasa: c.pendiente_vix }; } },
  // «dudoso» se cuenta como si moviera el criterio
  caso_conteo_regla_45: { ...real, conteoRegla45: (v, l, c) => real.conteoRegla45(Object.fromEntries(Object.entries(v).map(([n, o]) => [n, Object.fromEntries(Object.entries(o).map(([s, x]) => [s, x === 'dudoso' ? 'claro' : x]))])), l, c) },
  caso_resultado: { ...real, PASO1: { ...real.PASO1, maxSpread: 0.4 } },
};

// ---------------------------------------------------------------- formato de tools/pruebas.js
const casos = {
  caso_trimestres_e_interpolacion, caso_fundamentales, caso_mercado_externo, caso_forzar, caso_bloque_no_toca_p, caso_tramo_y_nelder_mead,
  caso_observador_pib_constante, caso_crecimiento_antes_del_default, caso_prestamistas_de_la_historia, caso_clave_del_juego,
  caso_trayectorias_de_morris, caso_efectos_de_morris, caso_ruido_de_morris, caso_criterios_del_bloque, caso_conteo_regla_45, caso_resultado,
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
