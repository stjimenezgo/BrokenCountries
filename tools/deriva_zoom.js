// Deriva del zoom (E0, compuerta 4): mide con el motor actual de src/, sin cambiarlo, la probabilidad
// de default a 40 trimestres del statu quo y el trimestre del primer default.
//   node tools/deriva_zoom.js            → corre todo (≈ 6 min) y escribe datos/deriva_zoom.json
//   node tools/deriva_zoom.js --rapido   → 200 semillas por celda, para ver que corre (no escribe el JSON)
// Dos formas de anclar en 2010, 2014 y 2026:
//   · REAL (la que juzga la compuerta): createWorld({ seed, anclas }), el enganche 1 de src/anclas.js. Cada campo llega a su
//     variable por mundo; P y REGIONS no se tocan. z_anc se despeja para que el spread del primer trimestre sea el EMBIG del año.
//   · EMULADA (de contraste, la de la primera medición del 9-dic): se mutaba el objeto exportado P antes de createWorld
//     (P.initialDebtGDP y P.targetRevenue calibrado) y w.debt/w.macro después. Se conserva idéntica para comparar: todo se
//     restaura en un finally, así ninguna corrida deja rastro en la siguiente.
// INV: src/ no se toca.
// INV: las semillas son consecutivas desde 1000 y las celdas de 200 y 400 son los primeros 200 y 400 de las 1.000,
//      así que son comparables entre sí y con la exploración del 5-dic (semillas 1000-1399). Las del despeje de z_anc son 1…100:
//      no se cruzan con las de la medición.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createWorld, step } from '../src/model.js';
import { P, REGIONS } from '../src/config.js';

const aqui = path.dirname(fileURLToPath(import.meta.url));
export const SEMILLA0 = 1000;
export const TRIMESTRES = 40;
const Z = 1.96;

// ---------------------------------------------------------------- estadística

// Wald: el intervalo del ejemplo de la pregunta 4 de Edwin (p̂ ± 1,96·√(p̂(1−p̂)/N)).
export function wald(k, n) {
  const p = k / n, h = Z * Math.sqrt((p * (1 - p)) / n);
  return { lo: Math.max(0, p - h), hi: Math.min(1, p + h) };
}

// Wilson: de contraste; no se sale de [0, 1] y no se degenera en p̂ = 0 o 1.
export function wilson(k, n) {
  const p = k / n, z2 = Z * Z, d = 1 + z2 / n;
  const c = (p + z2 / (2 * n)) / d, h = (Z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / d;
  return { lo: Math.max(0, c - h), hi: Math.min(1, c + h) };
}

// Clopper-Pearson exacto: se invierte la cola binomial por bisección (sin beta incompleta ni dependencias).
function logFact(n) {
  const t = [0];
  for (let i = 1; i <= n; i++) t[i] = t[i - 1] + Math.log(i);
  return t;
}
function colaBinomial(k, n, p, lf, inferior) {
  // P(X ≤ k) si inferior, P(X ≥ k) si no, con X ~ Bin(n, p)
  if (p <= 0) return inferior ? 1 : (k <= 0 ? 1 : 0);
  if (p >= 1) return inferior ? (k >= n ? 1 : 0) : 1;
  let s = 0;
  const [a, b] = inferior ? [0, k] : [k, n];
  for (let i = a; i <= b; i++) s += Math.exp(lf[n] - lf[i] - lf[n - i] + i * Math.log(p) + (n - i) * Math.log(1 - p));
  return Math.min(1, s);
}
export function clopperPearson(k, n) {
  const lf = logFact(n), a = 0.025;
  const biseccion = (f) => { let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(m)) hi = m; else lo = m; } return (lo + hi) / 2; };
  // límite inferior: el p más chico con P(X ≥ k) ≥ α; superior: el p más grande con P(X ≤ k) ≥ α
  const lo = k === 0 ? 0 : biseccion((p) => colaBinomial(k, n, p, lf, false) >= a);
  const hi = k === n ? 1 : biseccion((p) => colaBinomial(k, n, p, lf, true) <= a);
  return { lo, hi };
}

// Compuerta 4 con el límite superior (decisión de Edwin, pregunta 4, 8-dic): pasa si el límite superior del
// intervalo de 95 % queda por debajo de 20 %. Con el valor medido, un default real de 20 % pasaría casi la mitad de las veces.
export function compuerta4(k, n, metodo = 'wald', umbral = 0.2) {
  const ic = { wald, wilson, cp: clopperPearson }[metodo](k, n);
  return { phat: k / n, lim_sup: ic.hi, pasa: ic.hi < umbral };
}

// Trimestre del primer default con la semilla que no quiebra contada como T+1 (M9.38).
export const tauCensurado = (outcomeDefault, T = TRIMESTRES) => (outcomeDefault == null ? T + 1 : outcomeDefault);

// Percentil por rango más cercano: da trimestres enteros, como la tabla del 8-dic.
export function percentil(ordenado, p) {
  const i = Math.min(ordenado.length - 1, Math.max(0, Math.ceil(p * ordenado.length) - 1));
  return ordenado[i];
}

export function resumenTau(taus) {
  const n = taus.length, s = [...taus].sort((a, b) => a - b);
  const media = taus.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(taus.reduce((a, b) => a + (b - media) ** 2, 0) / (n - 1));
  return { p10: percentil(s, 0.1), p25: percentil(s, 0.25), mediana: percentil(s, 0.5), p75: percentil(s, 0.75), p90: percentil(s, 0.9), min: s[0], max: s[n - 1], media, ee: sd / Math.sqrt(n) };
}

// Diferencia pareada del trimestre del primer default (M9.38): misma semilla con y sin la medida.
export function diferenciaPareada(base, pert) {
  const d = pert.map((t, i) => t - base[i]), n = d.length;
  const media = d.reduce((a, b) => a + b, 0) / n;
  const ee = Math.sqrt(d.reduce((a, b) => a + (b - media) ** 2, 0) / (n * (n - 1)));
  const s = [...d].sort((a, b) => a - b);
  return { N: n, delta: media, ee, mediana: percentil(s, 0.5), a_favor: d.filter((x) => x > 0).length, en_contra: d.filter((x) => x < 0).length, iguales: d.filter((x) => x === 0).length };
}

export function resumenCelda(taus, T = TRIMESTRES) {
  const N = taus.length, k = taus.filter((t) => t <= T).length;
  const g = (m) => compuerta4(k, N, m);
  return {
    N, k, phat: k / N,
    wald: wald(k, N), wilson: wilson(k, N), clopper_pearson: clopperPearson(k, N),
    compuerta4: {
      lim_sup_wald: g('wald').lim_sup, pasa_wald: g('wald').pasa,
      lim_sup_wilson: g('wilson').lim_sup, pasa_wilson: g('wilson').pasa,
      lim_sup_cp: g('cp').lim_sup, pasa_cp: g('cp').pasa,
      pasaria_con_valor_medido: k / N < 0.2,
    },
    primer_default: { ...resumenTau(taus), sin_default: N - k },
  };
}

// ---------------------------------------------------------------- anclaje en memoria

// Cambia P un rato y lo devuelve a como estaba pase lo que pase. REGIONS también se guarda: la emulación hoy no
// lo toca, pero el enganche real sí (desempleo por región) y la prueba exige que nada quede cambiado.
export function conAncla(cambiosP, fn) {
  const guardaP = { ...P };
  const guardaR = REGIONS.map((r) => ({ ...r }));
  try {
    Object.assign(P, cambiosP);
    return fn();
  } finally {
    for (const k of Object.keys(P)) if (!(k in guardaP)) delete P[k];
    Object.assign(P, guardaP);
    REGIONS.forEach((r, i) => Object.assign(r, guardaR[i]));
  }
}

// Anclas fiscales de datos/colombia_historico.json (deuda bruta y balance primario del GNC, % del PIB).
// El spread y la tasa NO están en datos/*.json: salen de docs/motores/M9-zoom-de-steven.md (tabla «Estado»), EMBIG y
// Tesoro a 5 años del H7 (h7-bcrp-embig-colombia-diario-pd04715xd; h7-fred-gs5-gs10-rendimiento-tesoro-mensual).
// La nota tampoco (la calificación histórica, f02-irc-calificacion-credito-historica-1993-2026, no está bajada): la de 2010 y
// 2014 es la de la tabla «Estado» y la de 2026 el punto medio de su «entre Baa3 y BB−» en la escala del motor (A-, BBB, BB+, BB-…).
const MERCADO = {
  2010: { spread_pb: 172, tesoro5: 1.93, nota: 'BB+', fecha: '31-dic-2010' },
  2014: { spread_pb: 196, tesoro5: 1.64, nota: 'BBB', fecha: '31-dic-2014' },
  2026: { spread_pb: 198, tesoro5: 4.77, nota: 'BB+', fecha: 'EMBIG 3-sep-2026, Tesoro nov-2026' },
};
const ANIO_DATO = { 2010: 2010, 2014: 2014, 2026: 2025 }; // el ancla 2026 usa el último dato anual, el de 2025
const leerDatos = (archivo) => JSON.parse(readFileSync(path.join(aqui, '..', 'datos', archivo), 'utf8')).series;

export function leerAnclas() {
  const j = leerDatos('colombia_historico.json');
  const s = (id) => j[id].anual.COL;
  const deuda = s('gnc_deuda_bruta_pib_compuesta'), pb = s('gnc_balance_primario_pib_compuesta');
  const out = {};
  for (const [nombre, anio] of Object.entries(ANIO_DATO)) {
    const { nota: _nota, ...mercado } = MERCADO[nombre];
    out[nombre] = { nombre, anio_dato: anio, deuda_pct: deuda[anio], pb_pct: pb[anio], ...mercado };
  }
  return out;
}

// ---------------------------------------------------------------- anclas del enganche real

// Valores de cada ancla para createWorld({ anclas }), en las unidades del enganche (fracciones; el spread en fracción anual).
// De datos/: deuda, balance primario, intereses (→ tasa implícita), desempleo nacional (GEIH), inflación dic-dic y aprobación
// (Executive Approval Database 3.0, media anual; solo hasta 2018, así que 2026 queda en el neutro).
// De M9 (tabla «Estado»): EMBIG, Tesoro a 5 años y nota (ver MERCADO). Sin dato en el repositorio: la composición de la deuda por
// año (moneda extranjera y multilateral; cobertura «deuda neta y su composición» sin bajar) y, en 2026, las tasas del saldo.
export function leerAnclasReales() {
  const j = leerDatos('colombia_historico.json'), pol = leerDatos('politica_gobernabilidad.json');
  const s = (id) => j[id].anual.COL;
  const deuda = s('gnc_deuda_bruta_pib_compuesta'), pb = s('gnc_balance_primario_pib_compuesta'), intereses = s('gnc_intereses_pib_compuesta');
  const desempleo = s('desempleo_nacional_geih_dane'), inflacion = s('inflacion_ipc_dic_dic');
  const ead = pol.ead_aprobacion_presidencial_anual.anual.COL;
  const out = {}, f = (pct) => Math.round(pct * 1e7) / 1e9; // de % a fracción, sin el ruido de coma flotante de dividir entre 100
  for (const [nombre, anio] of Object.entries(ANIO_DATO)) {
    const m = MERCADO[nombre];
    const aprobEad = ead[anio] ?? null;
    out[nombre] = {
      nombre, anio_dato: anio, anio: Number(nombre),
      deuda: f(deuda[anio]), pb: f(pb[anio]),
      spread: m.spread_pb / 1e4, rf: f(m.tesoro5), nota: m.nota,
      inflacion: f(inflacion[anio]), desempleo: f(desempleo[anio]),
      aprobacion: aprobEad === null ? null : Math.round(aprobEad * 10) / 1000, // a 0,1 puntos, como en M9 (63,1 % y 43,5 %)
      // Tasa implícita del GNC: intereses sobre deuda del mismo año. Solo 2010 y 2014: M9 deja 2026 «sin dato» (los intereses de
      // 2025 de la serie, 2,81 % del PIB, son 1,5 puntos menos que los de 2024 y no se tomaron como tasa).
      tasa_implicita: nombre === '2026' ? null : intereses[anio] / deuda[anio],
    };
  }
  return out;
}

// Los campos de `anclas` de cada peldaño de la escalera. Cada uno suma al anterior, de lo que el guion emulado podía poner a lo que
// pone el enganche real (a partir de «spread» se despeja z_anc, que no es un dato sino la corrección del arranque del riesgo):
//   fiscal    deuda y balance primario por dato (lo que la emulación lograba moviendo P.initialDebtGDP y P.targetRevenue)
//   spread    + spread previo (EMBIG)
//   mercado   + tasa mundial (el Tesoro a 5 años del ancla; también centra el término de la tasa en commonZ)
//   saldo     + tasas del saldo (la regla de M9, solo 2010 y 2014) y nota
//   completa  + inflación, aprobación (solo 2010 y 2014) y desempleo por región
export const NIVELES = ['fiscal', 'spread', 'mercado', 'saldo', 'completa'];
export function camposAncla(a, nivel = 'completa') {
  const k = NIVELES.indexOf(nivel);
  if (k < 0) throw new Error(`nivel desconocido «${nivel}» (válidos: ${NIVELES.join(', ')})`);
  const c = { anio: a.anio, deuda_bruta_pib: a.deuda, balance_primario_pib: a.pb };
  if (k >= 1) c.spread_previo = a.spread;
  if (k >= 2) c.tasa_mundial = a.rf;
  if (k >= 3) {
    c.nota = a.nota;
    if (a.tasa_implicita !== null) {
      // Regla de M9: i_fx = r* + s, i_mul = i_fx − 1 punto e i_dom despejada para que el promedio ponderado (con la composición
      // neutra de config.js) sea la tasa implícita del GNC.
      const fx = a.rf + a.spread, mul = fx - 0.01, wMul = P.multiShare, wFx = (1 - wMul) * P.fxShare, wDom = (1 - wMul) * (1 - P.fxShare);
      c.tasas_del_saldo = { iDom: (a.tasa_implicita - wFx * fx - wMul * mul) / wDom, iFx: fx, iMulti: mul };
    }
  }
  if (k >= 4) {
    c.inflacion = a.inflacion;
    if (a.aprobacion !== null) c.aprobacion = a.aprobacion;
    // Desempleo por región: no hay serie regional en datos/ (la GEIH departamental no está bajada), así que se conserva el perfil
    // del año base de Steven (9 % a 13 %) y se mueve en proporción hasta el desempleo nacional del ancla.
    const nacional = REGIONS.reduce((x, r) => x + r.pop * r.u0, 0) / REGIONS.reduce((x, r) => x + r.pop, 0);
    c.desempleo_por_region = Object.fromEntries(REGIONS.map((r) => [r.id, (r.u0 * a.desempleo) / nacional]));
  }
  return c;
}

// z_anc por bisección: el valor que deja el spread medio del primer trimestre en el EMBIG del ancla (el spread crece con z).
// Mismo método que tools/anclas.js, pero con 100 semillas (1…100) en vez de 12: el spread del primer trimestre varía unos 30 pb
// entre semillas, y con 12 el promedio queda a ±9 pb del objetivo. No se cruzan con las de la medición (desde 1000).
export function despejarZanc(campos, spreadObjetivo, { semillas = 100, iteraciones = 22 } = {}) {
  const spread1 = (z) => {
    let s = 0;
    for (let i = 0; i < semillas; i++) { const w = createWorld({ seed: 1 + i, anclas: { ...campos, z_anc: z } }); step(w); s += w.hist[1].spread; }
    return s / semillas;
  };
  let lo = -8, hi = 8;
  for (let i = 0; i < iteraciones; i++) { const m = (lo + hi) / 2; if (spread1(m) < spreadObjetivo) lo = m; else hi = m; }
  const z = (lo + hi) / 2;
  return { z_anc: z, spread_logrado: spread1(z), semillas, iteraciones };
}

// Balance primario del primer trimestre (ingresos − gasto sin intereses, % del PIB), promedio de varias semillas
// para que la calibración no dependa de una semilla afortunada.
function pbPrimerTrimestre(cambiosP, semillas) {
  let s = 0;
  for (let i = 0; i < semillas; i++) {
    s += conAncla(cambiosP, () => { const w = createWorld({ seed: SEMILLA0 + i }); step(w); const h = w.hist[1]; return h.revenue - h.spending; });
  }
  return s / semillas;
}

// Secante sobre P.targetRevenue: el balance primario es casi lineal en él (pendiente ≈ 1).
export function calibrarRecaudo(deuda, pbObjetivo, { semillas = 20, tol = 1e-5, maxIter = 6 } = {}) {
  const f = (tr) => pbPrimerTrimestre({ initialDebtGDP: deuda, targetRevenue: tr }, semillas) - pbObjetivo;
  let x0 = P.targetRevenue, f0 = f(x0), x1 = x0 - f0, f1 = f(x1), it = 1;
  while (Math.abs(f1) > tol && it < maxIter) {
    const x2 = x1 - (f1 * (x1 - x0)) / (f1 - f0 || 1e-12);
    x0 = x1; f0 = f1; x1 = x2; f1 = f(x1); it++;
  }
  return { targetRevenue: x1, pb_logrado: f1 + pbObjetivo, error: f1, iteraciones: it + 1 };
}

// Mundo anclado. Dentro de conAncla: P mutada solo para createWorld; el mercado se pone después.
function crearMundo(seed, cambiosP, mercado) {
  const w = createWorld({ seed });
  if (mercado) {
    w.debt.spread = mercado.spread; w.macro.prevSpread = mercado.spread;
    w.macro.rf = mercado.rf;
    w.debt.reputation = mercado.zanc; // z^anc·0,95^t de M9.26: la reputación decae 0,95 por trimestre
  }
  return w;
}

// z^anc por bisección: la reputación que hace que el spread del primer trimestre sea el EMBIG del ancla.
export function calibrarZanc(cambiosP, mercado, { semillas = 10 } = {}) {
  const spread1 = (x) => {
    let s = 0;
    for (let i = 0; i < semillas; i++) {
      s += conAncla(cambiosP, () => { const w = crearMundo(SEMILLA0 + i, cambiosP, { ...mercado, zanc: x }); step(w); return w.hist[1].spread ?? 0.4; });
    }
    return s / semillas;
  };
  let lo = -8, hi = 8;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (spread1(m) < mercado.spread) lo = m; else hi = m; }
  const z = (lo + hi) / 2;
  return { zanc: z, spread_logrado: spread1(z) };
}

// Una corrida. cfg elige cómo se ancla: sin cfg, el arranque por defecto; {anclas, parametros}, el enganche real (nada toca P ni
// REGIONS); {cambiosP, mercado}, la emulación. Devuelve el trimestre del primer default (null si no hay) y, del primer trimestre
// simulado, el spread y el balance primario (fracción del PIB): con ellos se ve qué tan cerca queda el arranque del dato.
export function trayectoria(seed, cfg = null, T = TRIMESTRES) {
  const correr = () => {
    const w = !cfg ? createWorld({ seed })
      : cfg.anclas ? createWorld({ seed, anclas: cfg.anclas, parametros: cfg.parametros })
        : crearMundo(seed, cfg.cambiosP, cfg.mercado ?? null);
    for (let i = 0; i < T; i++) step(w);
    const h = w.hist[1];
    return { tau: w.outcome.default, spread1: h?.spread ?? null, pb1: h?.primaryBalance ?? null };
  };
  return cfg?.anclas ? correr() : conAncla(cfg?.cambiosP ?? {}, correr);
}

// Una corrida: devuelve el trimestre del primer default o null.
export const primerDefault = (seed, cfg = null, T = TRIMESTRES) => trayectoria(seed, cfg, T).tau;

const mediaDe = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const sdDe = (xs) => { const m = mediaDe(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); };

export function correrLote(N, cfg, T = TRIMESTRES, desde = SEMILLA0) {
  const t0 = performance.now(), taus = [], spread1 = [], pb1 = [];
  for (let i = 0; i < N; i++) {
    const r = trayectoria(desde + i, cfg, T);
    taus.push(tauCensurado(r.tau, T)); spread1.push(r.spread1); pb1.push(r.pb1);
  }
  const resumen = (xs, k) => ({ media: mediaDe(xs) * k, sd: sdDe(xs) * k });
  return { taus, ms: performance.now() - t0, primer_trimestre: { spread_pb: resumen(spread1, 1e4), balance_primario_pct: resumen(pb1, 100) } };
}

// ---------------------------------------------------------------- medición completa

export function medirTodo({ N = 1000, Nsub = [200, 400, 1000], Ncontrol = 400, log = () => {} } = {}) {
  const anclas = leerAnclas();
  const t0 = performance.now();
  let corridas = 0, msCorridas = 0;
  const loteCompleto = (n, cfg) => { const r = correrLote(n, cfg); corridas += n; msCorridas += r.ms; return r; };
  const lote = (n, cfg) => loteCompleto(n, cfg).taus;
  const emuladaPrimerTrimestre = {};
  const celdas = (taus) => Object.fromEntries(Nsub.filter((n) => n <= taus.length).map((n) => [n, resumenCelda(taus.slice(0, n))]));

  log('arranque por defecto…');
  const rBase = loteCompleto(N, null), tausBase = rBase.taus;
  const base = celdas(tausBase);
  emuladaPrimerTrimestre.arranque_por_defecto = rBase.primer_trimestre;

  const principal = {}, extendida = {}, calibracion = {}, tausAncla = {};
  const armar = (a, pbObjetivo) => {
    const cal = calibrarRecaudo(a.deuda_pct / 100, pbObjetivo / 100);
    const cambiosP = { initialDebtGDP: a.deuda_pct / 100, targetRevenue: cal.targetRevenue };
    const z = calibrarZanc(cambiosP, { spread: a.spread_pb / 1e4, rf: a.tesoro5 / 100, zanc: 0 });
    return { cal, z, cfgP: { cambiosP }, cfgE: { cambiosP, mercado: { spread: a.spread_pb / 1e4, rf: a.tesoro5 / 100, zanc: z.zanc } } };
  };
  const armadas = {};
  for (const [nombre, a] of Object.entries(anclas)) {
    log(`ancla ${nombre}: calibración…`);
    const m = (armadas[nombre] = armar(a, a.pb_pct));
    calibracion[nombre] = { ...a, targetRevenue: m.cal.targetRevenue, pb_logrado_pct: m.cal.pb_logrado * 100, iteraciones: m.cal.iteraciones, zanc: m.z.zanc, spread_logrado_pb: m.z.spread_logrado * 1e4 };
    log(`ancla ${nombre}: principal…`);
    const rp = loteCompleto(N, m.cfgP), tp = rp.taus; principal[nombre] = celdas(tp);
    log(`ancla ${nombre}: fiscal + mercado…`);
    const re = loteCompleto(N, m.cfgE), te = re.taus; extendida[nombre] = celdas(te);
    tausAncla[nombre] = { principal: tp, extendida: te };
    emuladaPrimerTrimestre[nombre] = { principal: rp.primer_trimestre, fiscal_mas_mercado: re.primer_trimestre };
  }

  // Control de resolución en 2026: +1 punto de recaudo (balance primario 1 punto mejor), semillas pareadas.
  log('control de resolución (+1 punto de recaudo en 2026)…');
  const a26 = anclas['2026'], m26 = armadas['2026'];
  const mejor = armar(a26, a26.pb_pct + 1);
  const control = {
    semillas: Ncontrol,
    principal: diferenciaPareada(tausAncla['2026'].principal.slice(0, Ncontrol), lote(Ncontrol, mejor.cfgP)),
    extendida: diferenciaPareada(tausAncla['2026'].extendida.slice(0, Ncontrol), lote(Ncontrol, mejor.cfgE)),
    calibracion: { targetRevenue_base: m26.cal.targetRevenue, targetRevenue_mejor: mejor.cal.targetRevenue, pb_objetivo_pct: a26.pb_pct + 1 },
    referencia_8dic: { delta: 1.63, ee: 0.13, a_favor: 275, en_contra: 35, iguales: 90, nota: 'exploración del 8-dic en una copia del motor con enganches; docs/motores/M9-zoom-de-steven.md' },
  };

  // ---- Enganche real: createWorld({ seed, anclas }). Una escalera de cinco peldaños por ancla (NIVELES); el último es el ancla completa.
  const reales = leerAnclasReales();
  const real = { anclas: {}, completa: {}, escalera: {} };
  const tausReal = {};
  for (const [nombre, a] of Object.entries(reales)) {
    real.escalera[nombre] = {};
    let previo = null;
    for (const nivel of NIVELES) {
      const campos = camposAncla(a, nivel);
      let corrida;
      if (previo && JSON.stringify(campos) === JSON.stringify(previo.campos)) {
        corrida = { ...previo, igual_al_peldano_anterior: true }; // mismo mundo que el peldaño anterior (en 2026 la nota es la neutra): no se repite
      } else {
        log(`ancla ${nombre}, enganche real, peldaño «${nivel}»…`);
        const z = nivel === 'fiscal' ? null : despejarZanc(campos, a.spread);
        const cfg = { anclas: z ? { ...campos, z_anc: z.z_anc } : campos };
        const r = loteCompleto(N, cfg);
        corrida = { campos, z, cfg, r, igual_al_peldano_anterior: false };
      }
      real.escalera[nombre][nivel] = {
        ...resumenCelda(corrida.r.taus), z_anc: corrida.z?.z_anc ?? 0, spread_del_despeje_pb: corrida.z ? corrida.z.spread_logrado * 1e4 : null,
        primer_trimestre: corrida.r.primer_trimestre, igual_al_peldano_anterior: corrida.igual_al_peldano_anterior,
      };
      previo = corrida;
      if (nivel === 'completa') {
        real.anclas[nombre] = { ...a, campos_createWorld: corrida.cfg.anclas };
        real.completa[nombre] = celdas(corrida.r.taus);
        tausReal[nombre] = { taus: corrida.r.taus, cfg: corrida.cfg };
      }
    }
  }

  // Control de resolución en 2026 con el enganche real: +1 punto de balance primario por dato, el mismo z_anc (el EMBIG del
  // ancla no cambia: se mueve la política, no el dato), semillas pareadas. La emulada recalibraba z_anc con el recaudo nuevo.
  log('control de resolución con el enganche real (+1 punto de balance primario en 2026)…');
  const cfg26 = tausReal['2026'].cfg.anclas;
  const mejorReal = { anclas: { ...cfg26, balance_primario_pib: cfg26.balance_primario_pib + 0.01 } };
  real.control_resolucion = {
    semillas: Ncontrol, ...diferenciaPareada(tausReal['2026'].taus.slice(0, Ncontrol), lote(Ncontrol, mejorReal)),
    balance_primario_objetivo_pct: (cfg26.balance_primario_pib + 0.01) * 100, z_anc: cfg26.z_anc,
    referencia_emulada: { principal: control.principal, extendida: control.extendida }, referencia_8dic: control.referencia_8dic,
  };

  // Emulada frente a real, a 1.000 semillas (o las que haya): las mismas semillas, los mismos 40 trimestres.
  const ult = (c) => c[Math.max(...Object.keys(c).map(Number))];
  const fila = (c) => ({
    N: c.N, k: c.k, phat: c.phat, wald: c.wald, wilson: c.wilson, clopper_pearson: c.clopper_pearson,
    lim_sup_wald: c.compuerta4.lim_sup_wald, lim_sup_wilson: c.compuerta4.lim_sup_wilson, lim_sup_cp: c.compuerta4.lim_sup_cp,
    pasa_wald: c.compuerta4.pasa_wald, pasa_wilson: c.compuerta4.pasa_wilson, pasa_cp: c.compuerta4.pasa_cp, primer_default: c.primer_default,
  });
  const emuladaFrenteAReal = { arranque_por_defecto: fila(ult(base)) };
  for (const n of Object.keys(anclas)) {
    emuladaFrenteAReal[n] = { emulada_principal: fila(ult(principal[n])), emulada_fiscal_mas_mercado: fila(ult(extendida[n])), real_completa: fila(ult(real.completa[n])) };
  }

  // Validación contra la tabla «Desde anclas fiscales» del 5-dic (AR(1) de Steven, 400 semillas, 1000-1399).
  const doc = { 2010: 0.315, 2014: 0.073, 2026: 1.0 };
  const validacion = Object.entries(doc).map(([n, p]) => {
    const c = principal[n][Math.max(...Nsub.filter((x) => x <= 400))]; // el doc usó 400 semillas (1000-1399)
    const ee = Math.sqrt((c.phat * (1 - c.phat)) / c.N + (p * (1 - p)) / 400);
    return { ancla: n, doc_5dic: p, semillas: c.N, medido: c.phat, diferencia_pts: (c.phat - p) * 100, ee_combinado_pts: ee * 100, dentro_de_2ee: ee === 0 ? c.phat === p : Math.abs(c.phat - p) <= 2 * ee };
  });

  return {
    meta: {
      fecha: '2026-12-09', node: process.version, semilla_desde: SEMILLA0, trimestres: TRIMESTRES, politica: 'statu quo ({}): DEFAULT_POLICY sin cambios',
      semillas: N, celdas_de_semillas: Nsub,
      corridas: corridas, ms_por_corrida: msCorridas / corridas, tiempo_total_s: (performance.now() - t0) / 1000,
      nota: 'ms_por_corrida depende de la máquina; es el tiempo de 40 trimestres sin la calibración. El resto es determinista.',
      referencias: { arquitectura_4_4: 0.36, m9_5dic_400_semillas: { phat: 0.403, ee_pts: 4.8 } },
      origen_anclas: { deuda_y_pb: 'datos/colombia_historico.json (gnc_deuda_bruta_pib_compuesta y gnc_balance_primario_pib_compuesta; el ancla 2026 usa el último dato, 2025)', spread_y_tesoro: 'docs/motores/M9-zoom-de-steven.md, tabla «Estado» (EMBIG y Tesoro a 5 años de H7); no están en datos/*.json' },
      estructura: 'calibracion, base, principal, extendida, control_resolucion, validacion_doc_5dic y emulada_primer_trimestre son la medición EMULADA (la del primer informe, sin cambios); real y emulada_frente_a_real son el enganche real (createWorld({ anclas }))',
      primer_trimestre: 'media y desviación, entre las semillas, del spread (pb) y del balance primario (% del PIB) del primer trimestre simulado: dicen qué tan cerca arranca cada variante del dato',
      origen_anclas_reales: {
        de_datos: 'datos/colombia_historico.json: deuda bruta y balance primario del GNC (2010, 2014 y 2025), intereses del GNC (tasa implícita = intereses / deuda del mismo año, solo 2010 y 2014), desempleo nacional GEIH e inflación dic-dic; datos/politica_gobernabilidad.json: aprobación EAD 3.0 (media anual, a 0,1 puntos; solo 2010 y 2014)',
        de_m9: 'docs/motores/M9-zoom-de-steven.md, tabla «Estado»: EMBIG, Tesoro a 5 años y nota (no están en datos/*.json); la nota de 2026 es el punto medio de «entre Baa3 y BB−» en la escala del motor',
        desempleo_por_region: 'el perfil del año base de Steven (REGIONS[].u0, 9 % a 13 %) movido en proporción hasta el desempleo nacional del ancla; no hay serie regional en datos/',
        z_anc: 'despejado por bisección (22 iteraciones) para que el spread medio del primer trimestre de las semillas 1 a 100 sea el EMBIG del ancla; las semillas de la medición son 1000 en adelante',
        en_el_neutro: ['composicion_deuda (35 % del mercado en dólares, 12 % multilateral: no hay serie por año en datos/)', 'tasas_del_saldo en 2026 (sin dato)', 'aprobacion en 2026 (la serie EAD termina en 2018)', 'deficit_suavizado (0,05)', 'informalidad_por_region', 'seguridad_por_region', 'indice_petroleo (1 es el valor del ancla)', 'parametros (el juego aparte: los de config.js)'],
      },
    },
    calibracion, base, principal, extendida, control_resolucion: control, validacion_doc_5dic: validacion,
    real, emulada_frente_a_real: emuladaFrenteAReal, emulada_primer_trimestre: emuladaPrimerTrimestre,
  };
}

// ---------------------------------------------------------------- CLI

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const rapido = process.argv.includes('--rapido');
  const r = medirTodo(rapido ? { N: 200, Nsub: [200], Ncontrol: 200, log: (m) => console.error(m) } : { log: (m) => console.error(m) });
  const pc = (x) => (100 * x).toFixed(1).padStart(5) + ' %';
  console.log(`Arranque por defecto, 200 semillas: ${pc(r.base[200].phat)}; límite superior (Wald) ${pc(r.base[200].compuerta4.lim_sup_wald)}`);
  for (const v of ['principal', 'extendida']) {
    for (const [n, c] of Object.entries(r[v])) {
      const x = c[Object.keys(c).at(-1)];
      console.log(`${v.padEnd(9)} ${n}: default ${pc(x.phat)} (N=${x.N}); primer default: mediana ${x.primer_default.mediana}, media ${x.primer_default.media.toFixed(2)} ± ${x.primer_default.ee.toFixed(2)}`);
    }
  }
  console.log('--- enganche real, ancla completa');
  for (const [n, c] of Object.entries(r.real.completa)) {
    const x = c[Object.keys(c).at(-1)], e = r.emulada_frente_a_real[n];
    console.log(`real      ${n}: default ${pc(x.phat)} (N=${x.N}; Wald ${pc(x.wald.lo)} a ${pc(x.wald.hi)}; CP ${pc(x.clopper_pearson.lo)} a ${pc(x.clopper_pearson.hi)}); pasa ${x.compuerta4.pasa_wald && x.compuerta4.pasa_cp ? 'SÍ' : 'no'}; primer default: p10 ${x.primer_default.p10}, mediana ${x.primer_default.mediana}, p90 ${x.primer_default.p90}  [emulada principal ${pc(e.emulada_principal.phat)}, fiscal + mercado ${pc(e.emulada_fiscal_mas_mercado.phat)}]`);
  }
  for (const [n, e] of Object.entries(r.real.escalera)) console.log(`escalera  ${n}: ` + Object.entries(e).map(([k, c]) => `${k} ${pc(c.phat).trim()}`).join(' → '));
  console.log(`${r.meta.corridas} corridas, ${r.meta.ms_por_corrida.toFixed(1)} ms por corrida, ${r.meta.tiempo_total_s.toFixed(0)} s`);
  if (!rapido) {
    writeFileSync(path.join(aqui, '..', 'datos', 'deriva_zoom.json'), JSON.stringify(r, null, 2) + '\n');
    console.log('Escrito datos/deriva_zoom.json');
  }
}
