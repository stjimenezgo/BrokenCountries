// Juego de parámetros aparte del zoom y su deriva corregida (M9, «Calibración», pasos 1, 2, 3 y 5; E0, compuerta 4).
//   node tools/juego_aparte.js            → calibra, mide con 1.000 semillas por ancla y escribe datos/deriva_corregida.json (≈ 15 min)
//   node tools/juego_aparte.js --rapido   → 200 semillas y calibraciones cortas, para ver que corre (no escribe el JSON)
//   node tools/juego_aparte.js --escalera → peldaños A a E con 400 semillas (clave `escalera` del JSON)
//   node tools/juego_aparte.js --base     → el juego base de la prueba de estrés con 1.000 semillas (clave `juego_base`)
//   node tools/juego_aparte.js --morris [--hilos 6] [--semillas 100] → cribado de Morris del juego (clave `morris`)
//   node tools/juego_aparte.js --ruido [--hilos 6] → ruido de un efecto elemental: pasos de Morris con otras semillas (`morris.ruido`)
//   node tools/juego_aparte.js --morris-calibracion [--hilos 6] → Morris contra los 14 criterios de calibración de M9 y conteo de
//           la regla 4.5 (clave `morris_calibracion`; ≈ 30 min: el bloque forzado es barato, el zoom no)
//   node tools/juego_aparte.js --morris-2014 [--hilos 6] [--semillas 1000] → los mismos 300 puntos solo en el ancla de 2014, con
//           1.000 semillas por punto y su ruido (clave `morris_2014`; el default de 2014 es raro y 100 semillas no lo criban)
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
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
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

// Clave de la memoria: el juego ENTERO. El bloque depende de todos los pesos de commonZ (c_b, c_d, c_P…), no solo de c_0 y c_r;
// con una clave parcial, Morris reusaría prestamistas de otro juego sin aviso.
export const claveJuego = (p) => Object.keys(p).sort().map((k) => `${k}=${p[k]}`).join(',');

// Prestamistas del bloque de la misma semilla, corrido desde 1998 hasta el ancla con el juego de parámetros.
export function prestamistasDeLaHistoria(seed, parametros, ancla, cache) {
  const clave = `${seed}|${ancla}|${claveJuego(parametros)}`;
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

export function medirAncla(ancla, parametros, zAnc, { N = 200, mercado = 'historia', cache, semilla0 = SEMILLA0 } = {}) {
  const taus = [], crec = [], du = [];
  for (let i = 0; i < N; i++) {
    const w = mundo(semilla0 + i, ancla, parametros, zAnc, mercado, cache);
    const base = preciosBase(w), yc = [];
    for (let t = 0; t < TRIMESTRES; t++) { step(w); yc.push(pibConstante(w, base).constante); }
    const tau = tauCensurado(w.outcome.default);
    taus.push(tau);
    crec.push(crecimientoAntesDelDefault(yc, tau));
    const fin = Math.min(TRIMESTRES, tau - 1), h = w.hist;
    if (fin >= 8) du.push((h[fin].u + h[fin - 1].u + h[fin - 2].u + h[fin - 3].u) / 4 - (h[1].u + h[2].u + h[3].u + h[4].u) / 4);
  }
  return { ...resumenCelda(taus), tau_media: taus.reduce((s, x) => s + x, 0) / N, crecimiento_pib_constante: mediana(crec), semillas_con_crecimiento: crec.filter((x) => x != null).length, cambio_desempleo: mediana(du) };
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

// ---------------------------------------------------------------- juego base de la prueba de estrés (9-dic)

// El peldaño B de la escalera: los datos del paso 1 y el riesgo de Steven (c_0 −4,3, c_r 10 y su g_M). El riesgo calibrado del
// paso 2 no valida en 2015-2025 y queda como sensibilidad. Lectura principal con el mercado de la historia, como en el resto de
// la compuerta (el zoom arranca con los prestamistas que deja la historia bajo las mismas reglas); el de initDebt, de contraste.
export const JUEGO_BASE = PASO1;

async function base() {
  const archivo = path.join(aqui, '..', 'datos', 'deriva_corregida.json');
  const r = JSON.parse(readFileSync(archivo, 'utf8'));
  const N = 1000, cache = new Map(), t0 = Date.now();
  const out = { parametros: { ...JUEGO_BASE }, semillas: N, compuerta: {} };
  for (const mercado of ['historia', 'inicial']) {
    out.compuerta[mercado] = {};
    for (const a of ANCLAS_GATE) {
      const z = despejarZancCon(a, JUEGO_BASE, mercado, cache);
      const m = (out.compuerta[mercado][a] = { ...z, ...medirAncla(a, JUEGO_BASE, z.z_anc, { N, mercado, cache }) });
      console.log(`[${((Date.now() - t0) / 1000).toFixed(0)} s] ${mercado} ${a}: ${(100 * m.phat).toFixed(1)} % (sup ${(100 * m.compuerta4.lim_sup_wald).toFixed(1)}) τ ${m.primer_default.mediana} · PIB ${(100 * m.crecimiento_pib_constante).toFixed(2)} % · Δu ${(100 * m.cambio_desempleo).toFixed(1)} pp`);
    }
  }
  const taus = [];
  for (let i = 0; i < N; i++) { const w = createWorld({ seed: SEMILLA0 + i, parametros: JUEGO_BASE }); for (let t = 0; t < TRIMESTRES; t++) step(w); taus.push(tauCensurado(w.outcome.default)); }
  out.arranque_por_defecto = resumenCelda(taus);
  out.segundos = (Date.now() - t0) / 1000;
  r.juego_base = out;
  writeFileSync(archivo, JSON.stringify(r, null, 1) + '\n');
  console.log(`arranque por defecto: ${(100 * out.arranque_por_defecto.phat).toFixed(1)} % · escrito juego_base en datos/deriva_corregida.json`);
}

// ---------------------------------------------------------------- cribado de Morris (regla de 4.5; M9, «Cribado y sensibilidad»)

// Rangos: bajo y alto de la tabla de parámetros de M9, alrededor del central. μ_r (rf0) no tiene alto en la tabla: va de 2,81 %
// (media de 2000-2026) a 3,77 % (1990-2026). Fuera: la prima en pesos (sin cifra hasta descontar la inflación esperada de M2) y
// c_V (commonZ no tiene el término: enganche 2). `ficticio` no entra al modelo y, con las mismas semillas en todos los puntos, su
// efecto sale exactamente 0: prueba que cada punto es determinista y que el pareo funciona, NO mide el ruido. El ruido de un efecto
// elemental se mide repitiendo pasos con otro bloque de semillas (docs/E0-deriva-corregida.md, «Cribado de Morris»).
export const RANGOS_MORRIS = Object.freeze({
  gM: [0.005, 0.0075], gLF: [0.0022, 0.0046], gA: [1, 2.5], maxSpread: [0.0928, 0.12], rf0: [0.0281, 0.0377],
  c0: [-5, -3.5], cr: [-10, 10], cb: [1.75, 5.25], cd: [6, 18], cv: [3, 9], ca: [1.5, 4.5], cP: [0.4, 1.2], cPi: [4, 12],
  ficticio: [0, 1],
});
export const SALIDAS_MORRIS = ['p_2010', 'p_2014', 'tau_media_2026', 'pib_2010', 'du_2010'];

// Generador fijo (mulberry32): las trayectorias se repiten idénticas; Math.random no.
function mulberry32(a) {
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// Morris (1991) con p niveles en [0, 1] y salto Δ = p / (2(p − 1)): cada trayectoria parte de un nivel al azar y mueve cada
// coordinada UNA vez, en orden al azar, +Δ si cabe y −Δ si no (con p = 4: 0 ↔ 2/3 y 1/3 ↔ 1).
export function trayectoriasMorris(k, r, { niveles = 4, semilla = 20261209 } = {}) {
  const azar = mulberry32(semilla), D = niveles / (2 * (niveles - 1)), T = [];
  for (let j = 0; j < r; j++) {
    let x = Array.from({ length: k }, () => Math.floor(azar() * niveles) / (niveles - 1));
    const orden = Array.from({ length: k }, (_, i) => i);
    for (let i = k - 1; i > 0; i--) { const m = Math.floor(azar() * (i + 1)); [orden[i], orden[m]] = [orden[m], orden[i]]; }
    const puntos = [x], pasos = [];
    for (const i of orden) {
      const d = x[i] + D <= 1 + 1e-9 ? D : -D;
      x = x.slice(); x[i] = Math.round((x[i] + d) * (niveles - 1)) / (niveles - 1);
      puntos.push(x); pasos.push({ i, d });
    }
    T.push({ puntos, pasos });
  }
  return { D, T };
}

export function aParametros(x, rangos = RANGOS_MORRIS) {
  const par = {};
  Object.entries(rangos).forEach(([n, [lo, hi]], i) => { if (n !== 'ficticio') par[n] = lo + x[i] * (hi - lo); });
  return par;
}

// Un punto: z_anc despejado otra vez en cada ancla (el arranque sigue en el EMBIG) y N semillas, las mismas en todos los puntos.
// La bisección va con 14 iteraciones y no 22: 16 / 2^14 ≈ 0,001 logit, de sobra para cribar, y el punto cuesta un tercio menos.
export function evaluarPunto(par, { N = 100, mercado = 'historia', semilla0 = SEMILLA0, anclas = ANCLAS_GATE } = {}) {
  const cache = new Map(), y = {};
  for (const a of anclas) {
    const z = despejarZancCon(a, par, mercado, cache, { iteraciones: 14 });
    const m = medirAncla(a, par, z.z_anc, { N, mercado, cache, semilla0 });
    if (a === '2026') y.tau_media_2026 = m.tau_media;
    else y[`p_${a}`] = m.phat;
    y[`pib_${a}`] = m.crecimiento_pib_constante; y[`du_${a}`] = m.cambio_desempleo;
  }
  return y;
}

// μ (media de los efectos), μ* (media del valor absoluto) y σ, por parámetro y salida. EE = Δy / Δx en la escala [0, 1].
export function efectosMorris(T, Y, nombres, salidas = SALIDAS_MORRIS) {
  const ee = Object.fromEntries(nombres.map((n) => [n, Object.fromEntries(salidas.map((s) => [s, []]))]));
  T.forEach((tr, j) => tr.pasos.forEach(({ i, d }, p) => {
    for (const s of salidas) { const a = Y[j][p][s], b = Y[j][p + 1][s]; if (a != null && b != null) ee[nombres[i]][s].push((b - a) / d); }
  }));
  const res = {};
  for (const n of nombres) {
    res[n] = {};
    for (const s of salidas) {
      const v = ee[n][s], m = v.length;
      const mu = m ? v.reduce((t, x) => t + x, 0) / m : null;
      res[n][s] = { r: m, mu, mu_estrella: m ? v.reduce((t, x) => t + Math.abs(x), 0) / m : null,
        sigma: m > 1 ? Math.sqrt(v.reduce((t, x) => t + (x - mu) ** 2, 0) / (m - 1)) : null };
    }
  }
  return res;
}

// Ruido de un efecto elemental. Con las mismas semillas en todos los puntos el ficticio sale 0 y no lo mide: se repiten pasos con
// otro bloque de semillas. Trayectorias pares y luego impares, en el paso 1 + (j mod 12) para que la posición rote. Fuera los inertes
// (el ficticio y los que dieron efecto exactamente 0 en todas las salidas): su diferencia es 0 sin ruido y bajaría ε̂.
export const SEMILLA_RUIDO = 5000;
export function pasosDeRuido(T, nombres, n = 10, inertes = ['ficticio']) {
  const pasos = [], orden = [...T.keys()].sort((a, b) => (a % 2) - (b % 2) || a - b);
  for (const j of orden) {
    if (pasos.length >= n) break;
    const p = 1 + (j % 12), { i, d } = T[j].pasos[p];
    if (!inertes.includes(nombres[i])) pasos.push({ j, p, i, d });
  }
  return pasos;
}
export const inertesMorris = (efectos, salidas = SALIDAS_MORRIS) =>
  Object.keys(efectos).filter((n) => n === 'ficticio' || salidas.every((s) => efectos[n][s].mu_estrella === 0));

// ε̂ por salida: dos bloques independientes dan EE con ruido ε cada uno, así que su diferencia tiene varianza 2ε² y ε̂ = √(media(dif²)/2).
// Veredicto con ese ε̂: un parámetro sin efecto daría μ* ≈ 0,8 ε (media de |N(0, ε²)|); «claro» pide μ* > 2ε̂ y «no se distingue», μ* ≤ ε̂.
export function ruidoDeEfectos(filas, salidas = SALIDAS_MORRIS) {
  const eps = {};
  for (const s of salidas) {
    const d = filas.map((f) => f[s]).filter((v) => v.original != null && v.otras_semillas != null).map((v) => v.otras_semillas - v.original);
    eps[s] = d.length ? Math.sqrt(d.reduce((t, x) => t + x * x, 0) / d.length / 2) : null;
  }
  return eps;
}
export const veredictoMorris = (muEstrella, eps) => (muEstrella == null || eps == null ? null
  : muEstrella > 2 * eps ? 'claro' : muEstrella > eps ? 'dudoso' : 'no se distingue');

// Reparte evaluarPunto entre hilos con reparto dinámico; devuelve las salidas en el orden de las tareas ({ par, semilla0 }).
async function evaluarEnHilos(tareas, { hilos, N, mercado, anclas = ANCLAS_GATE }) {
  const salidas = tareas.map(() => null), t0 = Date.now(), trabajadores = [];
  if (!tareas.length) return salidas;
  let siguiente = 0, hechas = 0;
  await new Promise((listo, falla) => {
    const archivo = fileURLToPath(import.meta.url);
    for (let h = 0; h < Math.min(hilos, tareas.length); h++) {
      const w = new Worker(archivo, { workerData: { rol: 'morris', N, mercado, anclas } });
      trabajadores.push(w);
      const dar = () => {
        if (siguiente >= tareas.length) return;
        const k = siguiente++;
        w.postMessage({ k, par: tareas[k].par, semilla0: tareas[k].semilla0 ?? SEMILLA0 });
      };
      w.on('message', ({ k, y }) => {
        salidas[k] = y; hechas++;
        if (hechas % 15 === 0 || hechas === tareas.length) console.log(`[${((Date.now() - t0) / 1000).toFixed(0)} s] ${hechas}/${tareas.length} puntos`);
        if (hechas === tareas.length) listo(); else dar();
      });
      w.on('error', falla);
      dar();
    }
  });
  await Promise.all(trabajadores.map((w) => w.terminate()));
  return salidas;
}

const argNum = (k, def) => { const i = process.argv.indexOf(k); return i > 0 ? Number(process.argv[i + 1]) : def; };

async function morris() {
  const hilos = argNum('--hilos', 6), N = argNum('--semillas', 100), r = argNum('--trayectorias', 20), mercado = 'historia';
  const nombres = Object.keys(RANGOS_MORRIS), { D, T } = trayectoriasMorris(nombres.length, r);
  const tareas = T.flatMap((tr, j) => tr.puntos.map((x, p) => ({ j, p, par: aParametros(x) })));
  const t0 = Date.now(), salidas = await evaluarEnHilos(tareas, { hilos, N, mercado });
  const Y = T.map((tr) => tr.puntos.map(() => null));
  tareas.forEach(({ j, p }, k) => { Y[j][p] = salidas[k]; });
  const efectos = efectosMorris(T, Y, nombres);
  const archivo = path.join(aqui, '..', 'datos', 'deriva_corregida.json');
  const res = JSON.parse(readFileSync(archivo, 'utf8'));
  res.morris = { mercado, semillas_por_punto: N, trayectorias: r, niveles: 4, delta: D, rangos: RANGOS_MORRIS, salidas: SALIDAS_MORRIS,
    puntos: tareas.length, efectos, trayectorias_y_salidas: T.map((tr, j) => ({ puntos: tr.puntos, pasos: tr.pasos, salidas: Y[j] })),
    segundos: (Date.now() - t0) / 1000 };
  writeFileSync(archivo, JSON.stringify(res, null, 1) + '\n');
  for (const s of SALIDAS_MORRIS) {
    const fila = nombres.map((n) => [n, efectos[n][s].mu_estrella]).sort((a, b) => b[1] - a[1]);
    console.log(`${s}: ${fila.map(([n, v]) => `${n} ${v?.toFixed(3)}`).join(' · ')}`);
  }
  console.log('escrito morris en datos/deriva_corregida.json');
}

// Lee `morris` del JSON (no lo recalcula) y repite sus pasos de ruido con el bloque SEMILLA_RUIDO.
async function ruido() {
  const archivo = path.join(aqui, '..', 'datos', 'deriva_corregida.json');
  const res = JSON.parse(readFileSync(archivo, 'utf8')), m = res.morris;
  if (!m) throw new Error('falta `morris` en datos/deriva_corregida.json: corre antes --morris');
  const nombres = Object.keys(m.rangos), T = m.trayectorias_y_salidas, inertes = inertesMorris(m.efectos, m.salidas);
  const pasos = pasosDeRuido(T, nombres, 10, inertes);
  const tareas = pasos.flatMap((s) => [s.p, s.p + 1].map((p) => ({ par: aParametros(T[s.j].puntos[p], m.rangos), semilla0: SEMILLA_RUIDO })));
  const t0 = Date.now(), y = await evaluarEnHilos(tareas, { hilos: argNum('--hilos', 6), N: m.semillas_por_punto, mercado: m.mercado });
  const ee = (a, b, d) => (a == null || b == null ? null : (b - a) / d);
  const filas = pasos.map((s, q) => {
    const o = T[s.j].salidas, f = { parametro: nombres[s.i], trayectoria: s.j, paso: s.p };
    for (const k of m.salidas) f[k] = { original: ee(o[s.p][k], o[s.p + 1][k], s.d), otras_semillas: ee(y[2 * q][k], y[2 * q + 1][k], s.d) };
    return f;
  });
  const epsilon = ruidoDeEfectos(filas, m.salidas);
  const veredicto = Object.fromEntries(nombres.map((n) => [n, Object.fromEntries(m.salidas.map((s) => [s, veredictoMorris(m.efectos[n][s].mu_estrella, epsilon[s])]))]));
  m.ruido = { semilla0: SEMILLA_RUIDO, semillas: m.semillas_por_punto, inertes, pasos: filas, epsilon, veredicto, segundos: (Date.now() - t0) / 1000 };
  writeFileSync(archivo, JSON.stringify(res, null, 1) + '\n');
  for (const s of m.salidas) console.log(`${s}: ε̂ = ${epsilon[s]?.toPrecision(3)} · claros: ${nombres.filter((n) => veredicto[n][s] === 'claro').join(', ')}`);
  console.log('escrito morris.ruido en datos/deriva_corregida.json');
}

// ---------------------------------------------------------------- Morris contra los criterios de calibración (regla 4.5)

// Los criterios de M9 («Cribado y sensibilidad»): el EMBIG por régimen en 1998-2014 (tres niveles), sus pendientes frente al VIX
// y a la tasa (dos), la respuesta a los picos del VIX de 1998, 2002 y 2008 (tres) y la senda del PIB y del desempleo en cada
// ancla (seis). Los ocho primeros salen del bloque forzado; los seis últimos, del zoom.
// INV: «los mueve» = veredicto «claro» (μ* > 2ε̂) con el ruido medido como en `ruido()`; un criterio que solo mueven
//      parámetros que no son libres no cuenta para los libres.
export const TRAMOS_EMBIG = Object.freeze({ nivel_1998_1999: ['1998T1', '1999T2'], nivel_2000_2011: ['2000T2', '2011T1'], nivel_2011_2014: ['2011T3', '2014T4'] });
export const ANIOS_PICO_VIX = [1998, 2002, 2008];
export const CRITERIOS_BLOQUE = [...Object.keys(TRAMOS_EMBIG), 'pendiente_vix', 'pendiente_tasa', ...ANIOS_PICO_VIX.map((y) => `pico_vix_${y}`)];
export const CRITERIOS_ZOOM = ANCLAS_GATE.flatMap((a) => [`pib_${a}`, `du_${a}`]);
// Los libres que declara M9 para el juego aparte: g_M, g_A, c_0, c_V y c_r. g_A no se liberó (sección 4) y c_V no existe sin el
// enganche 2: se reportan aparte de los que de verdad se ajustan.
export const LIBRES_DEL_JUEGO = ['c0', 'cr', 'gM'];
export const LIBRES_NO_LIBERADOS = ['gA'];

// Mínimos cuadrados con intercepto y dos regresores (ecuaciones normales, eliminación de Gauss con pivote).
export function ols2(y, x1, x2) {
  const n = y.length, X = y.map((_, i) => [1, x1[i], x2[i]]);
  const A = [0, 1, 2].map((r) => [0, 1, 2].map((c) => X.reduce((s, f) => s + f[r] * f[c], 0)));
  const b = [0, 1, 2].map((r) => X.reduce((s, f, i) => s + f[r] * y[i], 0));
  for (let c = 0; c < 3; c++) {
    let piv = c; for (let r = c + 1; r < 3; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
    [A[c], A[piv]] = [A[piv], A[c]]; [b[c], b[piv]] = [b[piv], b[c]];
    if (Math.abs(A[c][c]) < 1e-12) throw new Error('ols2: regresores colineales');
    for (let r = c + 1; r < 3; r++) { const k = A[r][c] / A[c][c]; for (let q = c; q < 3; q++) A[r][q] -= k * A[c][q]; b[r] -= k * b[c]; }
  }
  const x = [0, 0, 0];
  for (let r = 2; r >= 0; r--) x[r] = (b[r] - A[r].slice(r + 1).reduce((s, v, q) => s + v * x[r + 1 + q], 0)) / A[r][r];
  return x;
}

// Trimestre del pico del VIX en el año y (el de VIX más alto) y el anterior; el pico no puede ser el primero de la serie.
export function picoVix(fund, y) {
  let k = -1;
  fund.forEach((f, i) => { if (f.trimestre.startsWith(`${y}T`) && (k < 0 || f.vix > fund[k].vix)) k = i; });
  if (k < 1) throw new Error(`sin pico del VIX con trimestre previo en ${y}`);
  return k;
}

// Los ocho criterios del bloque para una senda de spreads (fracción, alineada con fund): niveles en pb, pendientes en pb por
// punto de VIX y por punto porcentual de la tasa, y la respuesta al pico como el salto del spread del trimestre previo al pico (pb).
export function criteriosDelBloque(fund, spread) {
  const c = {};
  for (const [k, [a, b]] of Object.entries(TRAMOS_EMBIG)) {
    const idx = fund.map((f, i) => [f.trimestre, i]).filter(([q]) => q >= a && q <= b).map(([, i]) => i);
    c[k] = (idx.reduce((s, i) => s + spread[i], 0) / idx.length) * 1e4;
  }
  const [, bv, br] = ols2(spread.map((s) => s * 1e4), fund.map((f) => f.vix), fund.map((f) => f.rf * 100));
  c.pendiente_vix = bv; c.pendiente_tasa = br;
  for (const y of ANIOS_PICO_VIX) { const k = picoVix(fund, y); c[`pico_vix_${y}`] = (spread[k] - spread[k - 1]) * 1e4; }
  return c;
}

// Conteo de la regla 4.5 (tope: un libre por cada tres criterios independientes que lo mueven).
export function conteoRegla45(veredicto, libres = LIBRES_DEL_JUEGO, criterios = [...CRITERIOS_BLOQUE, ...CRITERIOS_ZOOM]) {
  const porLibre = Object.fromEntries(libres.map((n) => [n, criterios.filter((s) => veredicto[n]?.[s] === 'claro')]));
  const movidos = criterios.filter((s) => libres.some((n) => veredicto[n]?.[s] === 'claro'));
  const tope = Math.floor(movidos.length / 3);
  return { libres, por_libre: porLibre, criterios_movidos: movidos, n_criterios: movidos.length, tope, cumple: libres.length <= tope };
}

function efectosYRuido(T, nombres, Y, yRuido, pasos, salidas) {
  const efectos = efectosMorris(T, Y, nombres, salidas);
  const ee = (a, b, d) => (a == null || b == null ? null : (b - a) / d);
  const filas = pasos.map((s, q) => {
    const f = { parametro: nombres[s.i], trayectoria: s.j, paso: s.p };
    for (const k of salidas) f[k] = { original: ee(Y[s.j][s.p][k], Y[s.j][s.p + 1][k], s.d), otras_semillas: ee(yRuido[2 * q][k], yRuido[2 * q + 1][k], s.d) };
    return f;
  });
  const epsilon = ruidoDeEfectos(filas, salidas);
  const veredicto = Object.fromEntries(nombres.map((n) => [n, Object.fromEntries(salidas.map((s) => [s, veredictoMorris(efectos[n][s].mu_estrella, epsilon[s])]))]));
  return { efectos, ruido: { semilla0: SEMILLA_RUIDO, pasos: filas, epsilon }, veredicto };
}

async function morrisCalibracion() {
  const hilos = argNum('--hilos', 6), N = argNum('--semillas', 100), r = argNum('--trayectorias', 20), mercado = 'historia';
  const nombres = Object.keys(RANGOS_MORRIS), { D, T } = trayectoriasMorris(nombres.length, r);
  const fund = fundamentales(...VENTANA_CALIBRACION), t0 = Date.now();
  // Bloque forzado: barato, en este hilo.
  const bloque = (x, semilla0) => criteriosDelBloque(fund, evaluarBloque(aParametros(x), fund, { semillas: N, semilla0 }).media);
  const Yb = T.map((tr) => tr.puntos.map((x) => bloque(x, SEMILLA0)));
  const inertesB = inertesMorris(efectosMorris(T, Yb, nombres, CRITERIOS_BLOQUE), CRITERIOS_BLOQUE);
  const pasosB = pasosDeRuido(T, nombres, 10, inertesB);
  const yRb = pasosB.flatMap((s) => [s.p, s.p + 1].map((p) => bloque(T[s.j].puntos[p], SEMILLA_RUIDO)));
  const B = efectosYRuido(T, nombres, Yb, yRb, pasosB, CRITERIOS_BLOQUE);
  console.log(`[${((Date.now() - t0) / 1000).toFixed(0)} s] bloque listo`);
  // Zoom: los 300 puntos en hilos (las mismas semillas que --morris) y después sus pasos de ruido.
  const tareas = T.flatMap((tr, j) => tr.puntos.map((x, p) => ({ j, p, par: aParametros(x) })));
  const sal = await evaluarEnHilos(tareas, { hilos, N, mercado });
  const Yz = T.map((tr) => tr.puntos.map(() => null));
  tareas.forEach(({ j, p }, k) => { Yz[j][p] = sal[k]; });
  const inertesZ = inertesMorris(efectosMorris(T, Yz, nombres, CRITERIOS_ZOOM), CRITERIOS_ZOOM);
  const pasosZ = pasosDeRuido(T, nombres, 10, inertesZ);
  const yRz = await evaluarEnHilos(pasosZ.flatMap((s) => [s.p, s.p + 1].map((p) => ({ par: aParametros(T[s.j].puntos[p]), semilla0: SEMILLA_RUIDO }))), { hilos, N, mercado });
  const Z = efectosYRuido(T, nombres, Yz, yRz, pasosZ, CRITERIOS_ZOOM);
  const veredicto = Object.fromEntries(nombres.map((n) => [n, { ...B.veredicto[n], ...Z.veredicto[n] }]));
  const archivo = path.join(aqui, '..', 'datos', 'deriva_corregida.json');
  const res = JSON.parse(readFileSync(archivo, 'utf8'));
  res.morris_calibracion = {
    mercado, semillas_por_punto: N, trayectorias: r, niveles: 4, delta: D, rangos: RANGOS_MORRIS, puntos: tareas.length,
    bloque: { ventana: VENTANA_CALIBRACION, criterios: CRITERIOS_BLOQUE, tramos: TRAMOS_EMBIG, observado: criteriosDelBloque(fund, fund.map((f) => f.embig)),
      inertes: inertesB, ...B, salidas: Yb },
    zoom: { criterios: CRITERIOS_ZOOM, inertes: inertesZ, ...Z, salidas: Yz.map((fila) => fila.map((y) => Object.fromEntries(CRITERIOS_ZOOM.map((s) => [s, y[s]])))),
      gate: Yz.map((fila) => fila.map((y) => Object.fromEntries(SALIDAS_MORRIS.map((s) => [s, y[s]])))) },
    conteo: conteoRegla45(veredicto),
    conteo_con_no_liberados: conteoRegla45(veredicto, [...LIBRES_DEL_JUEGO, ...LIBRES_NO_LIBERADOS]),
    segundos: (Date.now() - t0) / 1000,
  };
  writeFileSync(archivo, JSON.stringify(res, null, 1) + '\n');
  for (const s of [...CRITERIOS_BLOQUE, ...CRITERIOS_ZOOM]) {
    const eps = (B.ruido.epsilon[s] ?? Z.ruido.epsilon[s]);
    console.log(`${s}: ε̂ = ${eps?.toPrecision(3)} · claros: ${nombres.filter((n) => veredicto[n][s] === 'claro').join(', ')}`);
  }
  const c = res.morris_calibracion.conteo;
  console.log(`regla 4.5: ${c.libres.length} libres, ${c.n_criterios} criterios que mueven, tope ${c.tope}: ${c.cumple ? 'cumple' : 'NO cumple'}`);
}

// ---------------------------------------------------------------- Morris del default de 2014 con 1.000 semillas

// El default de 2014 es raro (2 % en promedio) y con 100 semillas por punto solo c_0 salía claro: el ruido tapaba lo demás.
// Este pase repite los 300 puntos de --morris (las mismas trayectorias) solo en el ancla de 2014, con N semillas desde SEMILLA0,
// y mide el ruido con los pasos de --ruido en el bloque SEMILLA_RUIDO. TRAMPA: con N > 4.000 los dos bloques se cruzarían
// (1.000 + N > 5.000) y el ruido saldría bajo; por eso se niega.
export const SALIDAS_2014 = ['p_2014', 'pib_2014', 'du_2014'];
async function morris2014() {
  const hilos = argNum('--hilos', 6), N = argNum('--semillas', 1000), r = argNum('--trayectorias', 20), mercado = 'historia';
  if (SEMILLA0 + N > SEMILLA_RUIDO) throw new Error(`con ${N} semillas el bloque principal llega al de ruido (${SEMILLA_RUIDO})`);
  const nombres = Object.keys(RANGOS_MORRIS), { D, T } = trayectoriasMorris(nombres.length, r), t0 = Date.now(), anclas = ['2014'];
  const tareas = T.flatMap((tr, j) => tr.puntos.map((x, p) => ({ j, p, par: aParametros(x) })));
  const sal = await evaluarEnHilos(tareas, { hilos, N, mercado, anclas });
  const Y = T.map((tr) => tr.puntos.map(() => null));
  tareas.forEach(({ j, p }, k) => { Y[j][p] = sal[k]; });
  const inertes = inertesMorris(efectosMorris(T, Y, nombres, SALIDAS_2014), SALIDAS_2014);
  const pasos = pasosDeRuido(T, nombres, 10, inertes);
  const yR = await evaluarEnHilos(pasos.flatMap((s) => [s.p, s.p + 1].map((p) => ({ par: aParametros(T[s.j].puntos[p]), semilla0: SEMILLA_RUIDO }))), { hilos, N, mercado, anclas });
  const R = efectosYRuido(T, nombres, Y, yR, pasos, SALIDAS_2014);
  const p = Y.flat().map((y) => y.p_2014);
  const archivo = path.join(aqui, '..', 'datos', 'deriva_corregida.json');
  const res = JSON.parse(readFileSync(archivo, 'utf8'));
  res.morris_2014 = {
    ancla: '2014', mercado, semillas_por_punto: N, semilla0: SEMILLA0, trayectorias: r, niveles: 4, delta: D, rangos: RANGOS_MORRIS,
    puntos: tareas.length, salidas: SALIDAS_2014, inertes, ...R,
    p_2014: { media: p.reduce((s, x) => s + x, 0) / p.length, minimo: Math.min(...p), maximo: Math.max(...p) },
    valores: Y.map((fila) => fila.map((y) => Object.fromEntries(SALIDAS_2014.map((s) => [s, y[s]])))),
    segundos: (Date.now() - t0) / 1000,
  };
  writeFileSync(archivo, JSON.stringify(res, null, 1) + '\n');
  for (const s of SALIDAS_2014) console.log(`${s}: ε̂ = ${R.ruido.epsilon[s]?.toPrecision(3)} · claros: ${nombres.filter((n) => R.veredicto[n][s] === 'claro').join(', ')}`);
  console.log('escrito morris_2014 en datos/deriva_corregida.json');
}

if (!isMainThread && workerData?.rol === 'morris') {
  parentPort.on('message', (t) => {
    parentPort.postMessage({ k: t.k, y: evaluarPunto(t.par, { N: workerData.N, mercado: workerData.mercado, semilla0: t.semilla0, anclas: workerData.anclas }) });
  });
}

if (isMainThread && process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--escalera')) await escalera();
  else if (process.argv.includes('--base')) await base();
  else if (process.argv.includes('--morris')) await morris();
  else if (process.argv.includes('--ruido')) await ruido();
  else if (process.argv.includes('--morris-calibracion')) await morrisCalibracion();
  else if (process.argv.includes('--morris-2014')) await morris2014();
  else await principal();
}
