// Deriva del zoom (E0, compuerta 4): mide con el motor actual de src/, sin cambiarlo, la probabilidad
// de default a 40 trimestres del statu quo y el trimestre del primer default.
//   node tools/deriva_zoom.js            → corre todo (≈ 2 min) y escribe datos/deriva_zoom.json
//   node tools/deriva_zoom.js --rapido   → 200 semillas por celda, para ver que corre (no escribe el JSON)
// INV: src/ no se toca. Las anclas se EMULAN en memoria (mutando el objeto exportado P antes de createWorld y
//      w.debt/w.macro después) y todo se restaura en un finally: ninguna corrida deja rastro en la siguiente.
// INV: las semillas son consecutivas desde 1000 y las celdas de 200 y 400 son los primeros 200 y 400 de las 1.000,
//      así que son comparables entre sí y con la exploración del 5-dic (semillas 1000-1399).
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
export function leerAnclas() {
  const j = JSON.parse(readFileSync(path.join(aqui, '..', 'datos', 'colombia_historico.json'), 'utf8'));
  const s = (id) => j.series[id].anual.COL;
  const deuda = s('gnc_deuda_bruta_pib_compuesta'), pb = s('gnc_balance_primario_pib_compuesta');
  const mercado = { 2010: { spread_pb: 172, tesoro5: 1.93, fecha: '31-dic-2010' }, 2014: { spread_pb: 196, tesoro5: 1.64, fecha: '31-dic-2014' }, 2026: { spread_pb: 198, tesoro5: 4.77, fecha: 'EMBIG 3-sep-2026, Tesoro nov-2026' } };
  const out = {};
  for (const [nombre, anio] of [['2010', 2010], ['2014', 2014], ['2026', 2025]]) {
    out[nombre] = { nombre, anio_dato: anio, deuda_pct: deuda[anio], pb_pct: pb[anio], ...mercado[nombre] };
  }
  return out;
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

// Una corrida: devuelve el trimestre del primer default o null. cfg = {cambiosP, mercado}; sin cfg es el arranque por defecto.
export function primerDefault(seed, cfg = null, T = TRIMESTRES) {
  return conAncla(cfg?.cambiosP ?? {}, () => {
    const w = cfg ? crearMundo(seed, cfg.cambiosP, cfg.mercado ?? null) : createWorld({ seed });
    for (let i = 0; i < T; i++) step(w);
    return w.outcome.default;
  });
}

export function correrLote(N, cfg, T = TRIMESTRES, desde = SEMILLA0) {
  const t0 = performance.now(), taus = [];
  for (let i = 0; i < N; i++) taus.push(tauCensurado(primerDefault(desde + i, cfg, T), T));
  return { taus, ms: performance.now() - t0 };
}

// ---------------------------------------------------------------- medición completa

export function medirTodo({ N = 1000, Nsub = [200, 400, 1000], Ncontrol = 400, log = () => {} } = {}) {
  const anclas = leerAnclas();
  const t0 = performance.now();
  let corridas = 0, msCorridas = 0;
  const lote = (n, cfg) => { const r = correrLote(n, cfg); corridas += n; msCorridas += r.ms; return r.taus; };
  const celdas = (taus) => Object.fromEntries(Nsub.filter((n) => n <= taus.length).map((n) => [n, resumenCelda(taus.slice(0, n))]));

  log('arranque por defecto…');
  const tausBase = lote(N, null);
  const base = celdas(tausBase);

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
    const tp = lote(N, m.cfgP); principal[nombre] = celdas(tp);
    log(`ancla ${nombre}: fiscal + mercado…`);
    const te = lote(N, m.cfgE); extendida[nombre] = celdas(te);
    tausAncla[nombre] = { principal: tp, extendida: te };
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
    },
    calibracion, base, principal, extendida, control_resolucion: control, validacion_doc_5dic: validacion,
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
  console.log(`${r.meta.corridas} corridas, ${r.meta.ms_por_corrida.toFixed(1)} ms por corrida, ${r.meta.tiempo_total_s.toFixed(0)} s`);
  if (!rapido) {
    writeFileSync(path.join(aqui, '..', 'datos', 'deriva_zoom.json'), JSON.stringify(r, null, 2) + '\n');
    console.log('Escrito datos/deriva_zoom.json');
  }
}
