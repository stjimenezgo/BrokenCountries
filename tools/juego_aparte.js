// Juego de parámetros aparte del zoom y su deriva corregida (M9, «Calibración», pasos 1, 2, 3 y 5; E0, compuerta 4).
//   node tools/juego_aparte.js            → calibra, mide con 1.000 semillas por ancla y escribe datos/deriva_corregida.json (≈ 15 min)
//   node tools/juego_aparte.js --rapido   → 200 semillas y calibraciones cortas, para ver que corre (no escribe el JSON)
// Qué hace, en el orden de M9:
//   paso 1  fija por dato g_LF, el tope del spread y la media de la tasa (tabla de parámetros de M9, con su fuente);
//   paso 2  calibra c_0 y c_r con el BLOQUE DE DEUDA FORZADO: el mercado de deuda de Steven (src/debt.js) alimentado trimestre a
//           trimestre con los fundamentales observados de 1998-2014, por mínimos cuadrados contra la trayectoria del EMBIG;
//   paso 3  calibra g_M para que el PIB a precios constantes (observador M9.36, aquí fuera de src/) crezca lo que M9 le atribuye a M2;
//   paso 5  mide la compuerta 4 desde 2010, 2014 y 2026 con 1.000 semillas.
// El zoom arranca con los prestamistas que dejó la historia: el mismo bloque, corrido desde 1998 hasta el año del ancla con la misma
// semilla. Es lo coherente con el paso 2 (c_0 se calibró con ese mercado); con el mercado fijo de initDebt se mide de contraste.
// INV: src/ no se toca. Los mundos se crean con createWorld({ seed, anclas, parametros }); lo único que se cambia después de
//      crearlos es w.lenders (y w.nextLenderId), que createWorld no usa para calibrar nada.
// INV: c_V no se calibra (commonZ no tiene el término del VIX: enganche 2) y g_A queda en 1 (medido: no mueve el PIB constante).
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createWorld, step } from '../src/model.js';
import * as Debt from '../src/debt.js';
import { SECTORS } from '../src/config.js';
import { leerAnclasReales, camposAncla, resumenCelda, tauCensurado, TRIMESTRES, SEMILLA0 } from './deriva_zoom.js';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const leerJSON = (archivo) => JSON.parse(readFileSync(path.join(aqui, '..', 'datos', archivo), 'utf8'));

// ---------------------------------------------------------------- paso 1: anclas por dato (M9, tabla de parámetros)

// g_LF: población, 1,20 % al año en 2011-2024 (wdi-colombia-api, SP.POP.TOTL) → 0,003 por trimestre.
// maxSpread: máximo del EMBIG diario de 1998-2014, 1.076 pb el 24-sep-2002 (h7-bcrp-embig-colombia-diario-pd04715xd).
// rf0: media del Tesoro a 5 años de 1990-2026, 3,77 % (h7-fred-gs5-gs10-rendimiento-tesoro-mensual).
export const PASO1 = Object.freeze({ gLF: 0.003, maxSpread: 0.1076, rf0: 0.0377 });

// ---------------------------------------------------------------- fundamentales trimestrales del bloque forzado

export function trimestres(a, b) {
  const out = [];
  let y = Number(a.slice(0, 4)), q = Number(a.slice(5));
  const yb = Number(b.slice(0, 4)), qb = Number(b.slice(5));
  while (y < yb || (y === yb && q <= qb)) { out.push(`${y}T${q}`); q++; if (q > 4) { q = 1; y++; } }
  return out;
}

// Saldo de fin de año llevado al fin del trimestre: T4 es el dato del año; T1 a T3, entre el fin del año anterior y el del año.
export const finDeAnio = (a, y, q) => a[y - 1] + (q / 4) * (a[y] - a[y - 1]);

// Último valor disponible hasta el año y (la aprobación de la Executive Approval Database termina en 2021).
export function hastaElAnio(a, y) {
  for (let k = y; k >= y - 10; k--) if (a[k] != null) return { valor: a[k], anio: k };
  throw new Error(`sin dato hasta ${y}`);
}

export const VENTANA_CALIBRACION = ['1998T1', '2014T4'];
export const VENTANA_VALIDACION = ['2015T1', '2025T4'];

// Fundamentales por trimestre (fracciones). El petróleo es el Brent real anual del Pink Sheet (f16, en datos/choques_exogenos.json)
// relativo a su media de 1998-2014, la ventana de calibración: el término −c_P (P − 1) vale 0 en promedio en la calibración,
// como en el zoom, donde el índice gira alrededor de 1.
export function fundamentales(desde = VENTANA_CALIBRACION[0], hasta = VENTANA_CALIBRACION[1]) {
  const h = leerJSON('colombia_historico.json').series, pol = leerJSON('politica_gobernabilidad.json').series;
  const s = (id) => h[id].anual.COL;
  const deuda = s('gnc_deuda_bruta_pib_compuesta'), bal = s('gnc_balance_global_pib_compuesta'), infl = s('inflacion_ipc_dic_dic');
  const aprob = pol.ead_aprobacion_presidencial_anual.anual.COL;
  const brent = leerJSON('choques_exogenos.json').series.PETROLEO_BRENT_REAL2000.anual.COL;
  const merc = leerJSON('mercado_externo.json').trimestral;
  const anios = []; for (let y = 1998; y <= 2014; y++) anios.push(brent[y]);
  const brentMedia = anios.reduce((a, b) => a + b, 0) / anios.length;
  return trimestres(desde, hasta).map((k) => {
    const y = Number(k.slice(0, 4)), q = Number(k.slice(5)), m = merc[k];
    const ap = hastaElAnio(aprob, y);
    return {
      trimestre: k,
      deuda: finDeAnio(deuda, y, q) / 100,
      deficit: -bal[y] / 100,
      inflacion: finDeAnio(infl, y, q) / 100,
      aprobacion: ap.valor / 100, aprobacion_anio: ap.anio,
      rf: m.gs5_pct / 100,
      vix: m.vix,
      petroleo: brent[y] / brentMedia,
      embig: m.embig_pb / 1e4,
    };
  });
}

// ---------------------------------------------------------------- paso 2: bloque de deuda forzado

function fijarDeuda(w, razon) {
  const d = w.debt, k = (razon * Debt.annualGDPnom(w)) / Debt.totalDebt(w);
  d.dom *= k; d.fx *= k; d.multi *= k;
}

// Lo que se fuerza antes de cotizar. No se fuerzan los prestamistas (entran y salen con lenderDynamics y el sorteo de la semilla)
// ni la nota (el motor la saca de su riesgo con ratingFromP). PIB del año base, IPC y tipo de cambio en 1; volatilidad de las reglas,
// reputación y prenda en 0 (Colombia no ha caído en default).
export function forzar(w, f) {
  const m = w.macro, d = w.debt;
  m.cpi = 1; m.fx = 1; m.fxReal = 1;
  fijarDeuda(w, f.deuda);
  m.deficitGDP = f.deficit;
  m.inflA = f.inflacion; m.inflExpA = f.inflacion;
  m.approval = f.aprobacion;
  m.rf = f.rf;
  m.commodity = f.petroleo;
  m.policyVol = 0;
  d.reputation = 0; d.pledged = false; d.status = 'normal';
}

// Una semilla del bloque: calentamiento con el primer trimestre (el mercado arranca con los prestamistas de initDebt), luego la
// trayectoria. La necesidad de financiamiento es el déficit global del trimestre.
// vixEmulado (solo sensibilidad): commonZ no tiene el término del VIX (enganche 2); aquí se emula c_V · (VIX − media de 1998-2014)
// por d.reputation, que entra sumando en commonZ y en el bloque vale 0. Nunca se usa en la calibración principal ni en el zoom.
export function correrBloque(seed, parametros, fund, { calentamiento = 8, vixEmulado = 0, vixMedia = 0 } = {}) {
  const w = createWorld({ seed, parametros });
  const s = [], nota = [], sinCubrir = [];
  [...Array(calentamiento).fill(fund[0]), ...fund].forEach((f, i) => {
    w.t++;
    Debt.lenderDynamics(w);
    forzar(w, f);
    if (vixEmulado) w.debt.reputation = vixEmulado * (f.vix - vixMedia);
    const necesidad = (f.deficit / 4) * Debt.annualGDPnom(w);
    const q = Debt.quote(w, necesidad);
    Debt.issue(w, necesidad, q);
    w.debt.status = 'normal';
    if (i >= calentamiento) { s.push(q.s); nota.push(w.debt.rating); sinCubrir.push(q.shortfall > 0); }
  });
  return { s, nota, sinCubrir, prestamistas: w.lenders };
}

export function evaluarBloque(parametros, fund, { semillas = 40, semilla0 = 1, vixEmulado = 0, vixMedia = 0 } = {}) {
  const T = fund.length, media = new Array(T).fill(0), notas = fund.map(() => ({}));
  let sinCubrir = 0;
  for (let i = 0; i < semillas; i++) {
    const r = correrBloque(semilla0 + i, parametros, fund, { vixEmulado, vixMedia });
    for (let t = 0; t < T; t++) {
      media[t] += r.s[t] / semillas;
      notas[t][r.nota[t]] = (notas[t][r.nota[t]] ?? 0) + 1 / semillas;
      if (r.sinCubrir[t]) sinCubrir++;
    }
  }
  let ssr = 0;
  for (let t = 0; t < T; t++) ssr += ((media[t] - fund[t].embig) * 1e4) ** 2;
  return { media, notas, rmse_pb: Math.sqrt(ssr / T), sin_cubrir: sinCubrir / (semillas * T) };
}

// Error cuadrático medio de un tramo (pb).
export function rmseTramo(fund, media, a, b) {
  let s = 0, n = 0;
  fund.forEach((f, i) => { if (f.trimestre >= a && f.trimestre <= b) { s += ((media[i] - f.embig) * 1e4) ** 2; n++; } });
  return Math.sqrt(s / n);
}

// Media de un tramo de trimestres, del modelo y del EMBIG.
export function tramo(fund, media, a, b) {
  const idx = fund.map((f, i) => [f.trimestre, i]).filter(([k]) => k >= a && k <= b).map(([, i]) => i);
  const m = (v) => idx.reduce((s, i) => s + v(i), 0) / idx.length;
  return { desde: a, hasta: b, trimestres: idx.length, modelo_pb: m((i) => media[i]) * 1e4, embig_pb: m((i) => fund[i].embig) * 1e4 };
}

// Nelder-Mead en dos dimensiones, sin dependencias.
export function nelderMead(g, x0, paso, iteraciones = 60) {
  let s = [x0, [x0[0] + paso[0], x0[1]], [x0[0], x0[1] + paso[1]]].map((x) => ({ x, v: g(...x) }));
  for (let k = 0; k < iteraciones; k++) {
    s.sort((a, b) => a.v - b.v);
    const c = [(s[0].x[0] + s[1].x[0]) / 2, (s[0].x[1] + s[1].x[1]) / 2];
    const pt = (t) => [c[0] + t * (s[2].x[0] - c[0]), c[1] + t * (s[2].x[1] - c[1])];
    const r = pt(-1), vr = g(...r);
    if (vr < s[0].v) { const e = pt(-2), ve = g(...e); s[2] = ve < vr ? { x: e, v: ve } : { x: r, v: vr }; }
    else if (vr < s[1].v) s[2] = { x: r, v: vr };
    else {
      const cc = pt(0.5), vc = g(...cc);
      if (vc < s[2].v) s[2] = { x: cc, v: vc };
      else s = [s[0], ...s.slice(1).map((p) => { const x = [(p.x[0] + s[0].x[0]) / 2, (p.x[1] + s[0].x[1]) / 2]; return { x, v: g(...x) }; })];
    }
  }
  s.sort((a, b) => a.v - b.v);
  return s[0];
}

export function calibrarRiesgo(fund, { semillas = 40, fijos = {}, vixEmulado = 0, vixMedia = 0 } = {}) {
  const f = (c0, cr) => evaluarBloque({ ...PASO1, ...fijos, c0, cr }, fund, { semillas, vixEmulado, vixMedia }).rmse_pb;
  const malla = [];
  let mejor = { c0: null, cr: null, rmse_pb: Infinity };
  for (let c0 = -5.5; c0 <= -1.5 + 1e-9; c0 += 0.25) {
    for (const cr of [-30, -20, -10, -5, 0, 5, 10, 20]) {
      const v = f(c0, cr); malla.push({ c0, cr, rmse_pb: v });
      if (v < mejor.rmse_pb) mejor = { c0, cr, rmse_pb: v };
    }
  }
  const nm = nelderMead(f, [mejor.c0, mejor.cr], [0.2, 4]);
  // Perfil de c_r: el mejor c_0 de la malla para cada c_r (dice qué tan identificado queda c_r).
  const perfil = {};
  for (const p of malla) if (!(p.cr in perfil) || p.rmse_pb < perfil[p.cr].rmse_pb) perfil[p.cr] = { c0: p.c0, rmse_pb: p.rmse_pb };
  return { c0: nm.x[0], cr: nm.x[1], rmse_pb: nm.v, mejor_de_la_malla: mejor, perfil_cr: perfil, semillas };
}

// ---------------------------------------------------------------- observador del PIB a precios constantes (M9.36)

// Y^c = Σ v_k · P_{k,t0} · q_i + G^VA: las cantidades de cada empresa valoradas a los precios del arranque de su mercado
// (transables: nacional; servicios: por región; minería: el internacional). G^VA = PIB real del modelo − Σ v_k · ventas_i.
const claveMercado = (f) => (SECTORS[f.sector].kind === 'local' ? `${f.sector}:${f.region}` : f.sector);

export function preciosBase(w) {
  const base = {}, porSector = {};
  for (const f of w.firms) {
    if (!(claveMercado(f) in base)) base[claveMercado(f)] = f.price;
    (porSector[f.sector] ||= []).push(f.price);
  }
  for (const [k, v] of Object.entries(porSector)) base[`_media:${k}`] = v.reduce((a, b) => a + b, 0) / v.length;
  return base;
}

export function pibConstante(w, base) {
  const h = w.hist[w.hist.length - 1], gdpR = h.gdp / (4 * w.calib.display);
  let corr = 0, cons = 0;
  for (const f of w.firms) {
    const S = SECTORS[f.sector];
    corr += S.va * f.sales;
    cons += S.va * (base[claveMercado(f)] ?? base[`_media:${f.sector}`]) * f.q;
  }
  return { corriente: gdpR, constante: cons + (gdpR - corr) };
}

// Crecimiento anual del PIB constante ANTES del primer default: del año 1 al último año completo antes del default (o al año 10).
// Así g_M se calibra con la economía y no con la recesión que trae el default (que es lo que mide la compuerta). null si el
// default llega antes del trimestre 9: no hay dos años que comparar.
export function crecimientoAntesDelDefault(serie, tau, T = TRIMESTRES) {
  const fin = Math.min(T, tau - 1);
  if (fin < 8) return null;
  const prom = (a) => (serie[a - 1] + serie[a - 2] + serie[a - 3] + serie[a - 4]) / 4; // trimestres a−3 … a (base 1)
  return (prom(fin) / prom(4)) ** (4 / (fin - 4)) - 1;
}

// ---------------------------------------------------------------- el zoom con el mercado de la historia

const ANCLAS = leerAnclasReales();
const TRIMESTRE_DEL_ANCLA = { 2010: '2010T4', 2014: '2014T4', 2026: '2025T4' }; // el ancla 2026 usa el dato de 2025

// Prestamistas del bloque de la misma semilla, corrido desde 1998 hasta el ancla con el juego de parámetros.
export function prestamistasDeLaHistoria(seed, parametros, ancla, cache) {
  const clave = `${seed}|${ancla}|${parametros.c0}|${parametros.cr}|${parametros.maxSpread}|${parametros.rf0}`;
  if (cache?.has(clave)) return cache.get(clave);
  const fund = fundamentales('1998T1', TRIMESTRE_DEL_ANCLA[ancla]);
  const L = correrBloque(seed, parametros, fund).prestamistas.map((x) => ({ ...x, since: 0, idle: 0 }));
  cache?.set(clave, L);
  return L;
}

export function conPrestamistas(w, L) {
  w.lenders = L.map((x, i) => ({ ...x, id: i + 1 }));
  w.nextLenderId = L.length + 1;
  return w;
}

// Un mundo del zoom desde un ancla. mercado: 'historia' (el del bloque) o 'inicial' (el de initDebt, el de Steven).
function mundo(seed, ancla, parametros, zAnc, mercado, cache) {
  const anclas = { ...camposAncla(ANCLAS[ancla], 'completa'), z_anc: zAnc };
  const w = createWorld({ seed, anclas, parametros });
  return mercado === 'historia' ? conPrestamistas(w, prestamistasDeLaHistoria(seed, parametros, ancla, cache)) : w;
}

// z_anc por bisección (como tools/deriva_zoom.js): el spread medio del primer trimestre en el EMBIG del ancla, semillas 1 a 100.
export function despejarZancCon(ancla, parametros, mercado, cache, { semillas = 100, iteraciones = 22 } = {}) {
  const s1 = (z) => { let s = 0; for (let i = 0; i < semillas; i++) { const w = mundo(1 + i, ancla, parametros, z, mercado, cache); step(w); s += w.hist[1].spread; } return s / semillas; };
  let lo = -8, hi = 8;
  for (let i = 0; i < iteraciones; i++) { const m = (lo + hi) / 2; if (s1(m) < ANCLAS[ancla].spread) lo = m; else hi = m; }
  const z = (lo + hi) / 2;
  return { z_anc: z, spread_logrado_pb: s1(z) * 1e4 };
}

const mediana = (v) => { const s = v.filter((x) => x != null).sort((a, b) => a - b); return s.length ? s[Math.floor((s.length - 1) / 2)] : null; };

export function medirAncla(ancla, parametros, zAnc, { N = 200, mercado = 'historia', cache } = {}) {
  const taus = [], crec = [], du = [];
  for (let i = 0; i < N; i++) {
    const w = mundo(SEMILLA0 + i, ancla, parametros, zAnc, mercado, cache);
    const base = preciosBase(w), yc = [];
    for (let t = 0; t < TRIMESTRES; t++) { step(w); yc.push(pibConstante(w, base).constante); }
    const tau = tauCensurado(w.outcome.default);
    taus.push(tau);
    crec.push(crecimientoAntesDelDefault(yc, tau));
    const fin = Math.min(TRIMESTRES, tau - 1), h = w.hist;
    if (fin >= 8) du.push((h[fin].u + h[fin - 1].u + h[fin - 2].u + h[fin - 3].u) / 4 - (h[1].u + h[2].u + h[3].u + h[4].u) / 4);
  }
  return { ...resumenCelda(taus), crecimiento_pib_constante: mediana(crec), semillas_con_crecimiento: crec.filter((x) => x != null).length, cambio_desempleo: mediana(du) };
}

// ---------------------------------------------------------------- paso 3: g_M contra la senda de M2

// M9: «Para que el PIB constante crezca como en M2 (2,7 a 3 % al año)». M2 todavía no existe: se usa el centro de esa banda.
export const META_PIB = 0.0285;
export const ANCLAS_GATE = ['2010', '2014', '2026'];
// g_M se calibra con 2010 y 2014. Desde 2026 todas las semillas quiebran temprano (mediana del primer default cerca del trimestre
// 10 a 15): su «crecimiento antes del default» es el de la crisis, no el de la tendencia, y empujaría g_M al tope de la búsqueda.
export const ANCLAS_CRECIMIENTO = ['2010', '2014'];

export function calibrarCrecimiento(parRiesgo, zancs, { N = 200, iteraciones = 8, cache } = {}) {
  const pasos = [];
  const f = (gM) => {
    const g = ANCLAS_CRECIMIENTO.map((a) => medirAncla(a, { ...parRiesgo, gM }, zancs[a], { N, cache }).crecimiento_pib_constante);
    const media = g.reduce((s, x) => s + x, 0) / g.length;
    pasos.push({ gM, por_ancla: Object.fromEntries(ANCLAS_CRECIMIENTO.map((a, i) => [a, g[i]])), media });
    return media;
  };
  let lo = 0.005, hi = 0.0095;
  for (let i = 0; i < iteraciones; i++) { const m = (lo + hi) / 2; if (f(m) < META_PIB) lo = m; else hi = m; }
  return { gM: (lo + hi) / 2, meta: META_PIB, pasos, semillas: N };
}

// ---------------------------------------------------------------- todo

async function principal() {
  const rapido = process.argv.includes('--rapido');
  const N = rapido ? 200 : 1000, semBloque = rapido ? 20 : 40, Ncal = rapido ? 100 : 200;
  const t0 = Date.now();
  const cache = new Map();
  const log = (m) => console.log(`[${((Date.now() - t0) / 1000).toFixed(0)} s] ${m}`);

  // Paso 2
  const fund = fundamentales();
  const riesgo = calibrarRiesgo(fund, { semillas: semBloque });
  log(`paso 2: c0 ${riesgo.c0.toFixed(3)}, cr ${riesgo.cr.toFixed(2)}, ${riesgo.rmse_pb.toFixed(1)} pb`);
  const parRiesgo = { ...PASO1, c0: riesgo.c0, cr: riesgo.cr };
  // La validación sigue la historia: un solo bloque de 1998 a 2025, y se miran sus tramos de 2015-2025 (el EMBIG de esos años no
  // entra a la calibración). Arrancar otro bloque en 2015 lo haría con el mercado chico de initDebt.
  const fundTodo = fundamentales(VENTANA_CALIBRACION[0], VENTANA_VALIDACION[1]);
  const diag = (par, opciones = {}) => {
    const eTodo = evaluarBloque(par, fundTodo, { semillas: 200, ...opciones });
    const nC = fund.length, e = { ...eTodo, media: eTodo.media.slice(0, nC), notas: eTodo.notas.slice(0, nC) };
    const fundV = fundTodo.slice(nC), eV = { media: eTodo.media.slice(nC), notas: eTodo.notas.slice(nC) };
    e.rmse_pb = rmseTramo(fund, e.media, ...VENTANA_CALIBRACION);
    const notas = (ev, fu, a, b) => { const acc = {}; let n = 0; fu.forEach((f, i) => { if (f.trimestre >= a && f.trimestre <= b) { n++; for (const [k, v] of Object.entries(ev.notas[i])) acc[k] = (acc[k] ?? 0) + v; } }); return Object.fromEntries(Object.entries(acc).map(([k, v]) => [k, v / n])); };
    return {
      rmse_pb: e.rmse_pb, rmse_validacion_pb: rmseTramo(fundV, eV.media, ...VENTANA_VALIDACION), sin_cubrir: eTodo.sin_cubrir,
      calibracion: [tramo(fund, e.media, '1998T1', '1999T2'), tramo(fund, e.media, '2000T2', '2011T1'), tramo(fund, e.media, '2011T3', '2014T4')],
      validacion: [tramo(fundV, eV.media, '2015T1', '2021T1'), tramo(fundV, eV.media, '2021T3', '2025T4')],
      notas_del_modelo: { '2000T2-2011T1 (real: BB+)': notas(e, fund, '2000T2', '2011T1'), '2011T3-2014T4 (real: BBB)': notas(e, fund, '2011T3', '2014T4'), '2015T1-2021T1 (real: BBB)': notas(eV, fundV, '2015T1', '2021T1'), '2021T3-2025T4 (real: BB+ y BB)': notas(eV, fundV, '2021T3', '2025T4') },
      serie: fund.map((f, i) => ({ t: f.trimestre, modelo_pb: +(e.media[i] * 1e4).toFixed(1), embig_pb: +(f.embig * 1e4).toFixed(1) })),
      serie_validacion: fundV.map((f, i) => ({ t: f.trimestre, modelo_pb: +(eV.media[i] * 1e4).toFixed(1), embig_pb: +(f.embig * 1e4).toFixed(1) })),
    };
  };
  const bloque = { calibrado: diag(parRiesgo), steven: diag({ ...PASO1, c0: -4.3, cr: 10 }) };
  log(`bloque: calibrado ${bloque.calibrado.rmse_pb.toFixed(1)} pb (validación ${bloque.calibrado.rmse_validacion_pb.toFixed(1)}); Steven ${bloque.steven.rmse_pb.toFixed(1)} pb (validación ${bloque.steven.rmse_validacion_pb.toFixed(1)})`);

  // Sensibilidad del paso 2 (no cambia el juego): c_b y c_d en las esquinas del ±50 % que declara M9, y el VIX emulado.
  const vixMedia = fund.reduce((s, f) => s + f.vix, 0) / fund.length;
  const sensibilidad = [];
  const variantes = [
    ...[[1.75, 12], [3.5, 6], [1.75, 6]].map(([cb, cd]) => ({ nombre: `c_b ${cb}, c_d ${cd}`, fijos: { cb, cd }, vix: 0 })),
    ...[0.02, 0.04, 0.06, 0.08, 0.105].map((v) => ({ nombre: `VIX emulado, c_V ${v}`, fijos: {}, vix: v })),
  ];
  for (const v of variantes) {
    const cal = calibrarRiesgo(fund, { semillas: semBloque, fijos: v.fijos, vixEmulado: v.vix, vixMedia });
    const d = diag({ ...PASO1, ...v.fijos, c0: cal.c0, cr: cal.cr }, { vixEmulado: v.vix, vixMedia });
    sensibilidad.push({ nombre: v.nombre, ...v.fijos, cV: v.vix, c0: cal.c0, cr: cal.cr, rmse_pb: d.rmse_pb, rmse_validacion_pb: d.rmse_validacion_pb, calibracion: d.calibracion, validacion: d.validacion });
    log(`sensibilidad ${v.nombre}: c0 ${cal.c0.toFixed(2)} cr ${cal.cr.toFixed(1)} · ${d.rmse_pb.toFixed(0)} pb · validación ${d.rmse_validacion_pb.toFixed(0)} pb`);
  }

  // Paso 3 (z_anc con el g_M de Steven durante la búsqueda; se vuelve a despejar con el g_M final)
  const z0 = Object.fromEntries(ANCLAS_CRECIMIENTO.map((a) => [a, despejarZancCon(a, parRiesgo, 'historia', cache).z_anc]));
  const crecimiento = calibrarCrecimiento(parRiesgo, z0, { N: Ncal, iteraciones: rapido ? 5 : 8, cache });
  log(`paso 3: gM ${crecimiento.gM.toFixed(5)}`);
  const juego = { ...parRiesgo, gM: crecimiento.gM };

  // Paso 5: la compuerta, con el mercado de la historia (principal) y con el de initDebt (contraste); y el arranque por defecto.
  const medicion = {};
  for (const mercado of ['historia', 'inicial']) {
    medicion[mercado] = {};
    for (const a of ANCLAS_GATE) {
      const z = despejarZancCon(a, juego, mercado, cache);
      medicion[mercado][a] = { ...z, ...medirAncla(a, juego, z.z_anc, { N, mercado, cache }) };
      const r = medicion[mercado][a];
      log(`${mercado} ${a}: ${(100 * r.phat).toFixed(1)} % (sup ${(100 * r.compuerta4.lim_sup_wald).toFixed(1)}) τ ${r.primer_default.mediana} · PIB ${(100 * r.crecimiento_pib_constante).toFixed(2)} % · Δu ${(100 * r.cambio_desempleo).toFixed(1)} pp`);
    }
  }
  const taus = [];
  for (let i = 0; i < N; i++) { const w = createWorld({ seed: SEMILLA0 + i, parametros: juego }); for (let t = 0; t < TRIMESTRES; t++) step(w); taus.push(tauCensurado(w.outcome.default)); }
  const defecto = resumenCelda(taus);
  log(`arranque por defecto: ${(100 * defecto.phat).toFixed(1)} %`);

  const out = {
    generado: 'node tools/juego_aparte.js', fecha: '2026-12-09', semillas: N, trimestres: TRIMESTRES, semilla0: SEMILLA0,
    juego_aparte: {
      valores: juego,
      papel: {
        gLF: 'paso 1, ancla por dato (población, 1,20 % al año en 2011-2024)', maxSpread: 'paso 1, máximo del EMBIG diario de 1998-2014',
        rf0: 'paso 1, media del Tesoro a 5 años de 1990-2026', c0: 'paso 2, libre, bloque forzado contra el EMBIG de 1998-2014',
        cr: 'paso 2, libre, ídem', gM: `paso 3, libre, PIB constante de ${100 * META_PIB} % al año antes del default (centro de la banda de M2 que cita M9), con 2010 y 2014`,
        gA: 'no se libera: 1 (medido: a 2,5 veces mueve el PIB constante unas décimas)', cV: 'sin término en commonZ (enganche 2)',
      },
    },
    paso2: { ...riesgo, bloque, sensibilidad, vix_media_1998_2014: vixMedia },
    paso3: crecimiento,
    compuerta: medicion, arranque_por_defecto: defecto,
    segundos: (Date.now() - t0) / 1000,
  };
  if (!rapido) writeFileSync(path.join(aqui, '..', 'datos', 'deriva_corregida.json'), JSON.stringify(out, null, 1) + '\n');
  log(rapido ? 'rápido: no se escribe el JSON' : 'escrito datos/deriva_corregida.json');
}

// Escalera: qué mueve cada paso, con 400 semillas por ancla (las primeras 400 de las 1.000) y z_anc despejado en cada peldaño.
// Lee el juego calibrado de datos/deriva_corregida.json y le suma la clave «escalera».
//   node tools/juego_aparte.js --escalera
export const PELDANOS = (j) => [
  { nombre: 'A. Steven (sin juego aparte)', parametros: {}, mercado: 'inicial' },
  { nombre: 'B. + paso 1 (g_LF, tope del spread, media de la tasa)', parametros: { ...PASO1 }, mercado: 'inicial' },
  { nombre: 'C. + paso 2 (c_0 y c_r), mercado de initDebt', parametros: { ...PASO1, c0: j.c0, cr: j.cr }, mercado: 'inicial' },
  { nombre: 'D. + paso 2, mercado de la historia', parametros: { ...PASO1, c0: j.c0, cr: j.cr }, mercado: 'historia' },
  { nombre: 'E. + paso 3 (g_M): el juego completo', parametros: { ...j }, mercado: 'historia' },
];

async function escalera() {
  const archivo = path.join(aqui, '..', 'datos', 'deriva_corregida.json');
  const r = JSON.parse(readFileSync(archivo, 'utf8'));
  const cache = new Map(), N = 400, t0 = Date.now(), filas = [];
  for (const p of PELDANOS(r.juego_aparte.valores)) {
    const fila = { nombre: p.nombre, parametros: p.parametros, mercado: p.mercado, semillas: N, anclas: {} };
    for (const a of ANCLAS_GATE) {
      const z = despejarZancCon(a, p.parametros, p.mercado, cache);
      const m = medirAncla(a, p.parametros, z.z_anc, { N, mercado: p.mercado, cache });
      fila.anclas[a] = { z_anc: z.z_anc, phat: m.phat, lim_sup_wald: m.compuerta4.lim_sup_wald, pasa: m.compuerta4.pasa_wald, tau_mediana: m.primer_default.mediana,
        tau_p10: m.primer_default.p10, tau_p90: m.primer_default.p90, crecimiento_pib_constante: m.crecimiento_pib_constante, cambio_desempleo: m.cambio_desempleo };
      console.log(`[${((Date.now() - t0) / 1000).toFixed(0)} s] ${p.nombre} · ${a}: ${(100 * m.phat).toFixed(1)} % (sup ${(100 * m.compuerta4.lim_sup_wald).toFixed(1)}) τ ${m.primer_default.mediana} · PIB ${(100 * m.crecimiento_pib_constante).toFixed(2)} % · Δu ${(100 * m.cambio_desempleo).toFixed(1)} pp`);
    }
    filas.push(fila);
  }
  r.escalera = filas;
  writeFileSync(archivo, JSON.stringify(r, null, 1) + '\n');
  console.log('escrita la escalera en datos/deriva_corregida.json');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--escalera')) await escalera(); else await principal();
}
