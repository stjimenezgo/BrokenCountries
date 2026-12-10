// Pruebas de la medición de la deriva del zoom (tools/deriva_zoom.js).
// Cada caso_* lanza Error si falla y recibe la implementación bajo prueba (por defecto, la real); `mutantes`
// trae, por caso, una implementación rota a propósito. `pruebas` (al final) corre cada caso y su mutante en el
// formato de tools/pruebas.js:   node tools/pruebas.js deriva
import { createHash } from 'node:crypto';
import * as real from '../../tools/deriva_zoom.js';
import { P, REGIONS } from '../../src/config.js';
import { createWorld, step } from '../../src/model.js';

const afirma = (c, m) => { if (!c) throw new Error(m); };
const cerca = (a, b, tol, m) => afirma(Math.abs(a - b) <= tol, `${m}: ${a} frente a ${b} (tolerancia ${tol})`);

// ---------------------------------------------------------------- intervalos

// Valores conocidos: 50 de 100 (tablas clásicas) y 28 de 200 (docs/motores/M9-zoom-de-steven.md, 5.º renglón de la tabla de la compuerta).
export function caso_intervalos(impl = real) {
  const w = impl.wald(50, 100), s = impl.wilson(50, 100), c = impl.clopperPearson(50, 100);
  cerca(w.lo, 0.4020, 5e-4, 'Wald inferior 50/100'); cerca(w.hi, 0.5980, 5e-4, 'Wald superior 50/100');
  cerca(s.lo, 0.4038, 5e-4, 'Wilson inferior 50/100'); cerca(s.hi, 0.5962, 5e-4, 'Wilson superior 50/100');
  cerca(c.lo, 0.3983, 5e-4, 'Clopper-Pearson inferior 50/100'); cerca(c.hi, 0.6017, 5e-4, 'Clopper-Pearson superior 50/100');
  const s28 = impl.wilson(28, 200), c28 = impl.clopperPearson(28, 200);
  cerca(s28.lo, 0.099, 1e-3, 'Wilson inferior 28/200'); cerca(s28.hi, 0.195, 1e-3, 'Wilson superior 28/200');
  cerca(c28.lo, 0.095, 1e-3, 'CP inferior 28/200'); cerca(c28.hi, 0.196, 1e-3, 'CP superior 28/200');
  // bordes: ninguno se sale de [0, 1] y el exacto no se degenera en 0 de n
  const c0 = impl.clopperPearson(0, 200);
  cerca(c0.lo, 0, 1e-12, 'CP inferior 0/200'); cerca(c0.hi, 0.0183, 2e-4, 'CP superior 0/200');
  const c1 = impl.clopperPearson(200, 200);
  cerca(c1.hi, 1, 1e-12, 'CP superior 200/200');
  afirma(impl.wald(200, 200).hi <= 1 && impl.wilson(200, 200).hi <= 1, 'un intervalo se salió de 1');
}

// ---------------------------------------------------------------- compuerta con el límite superior

export function caso_compuerta_limite_superior(impl = real) {
  // pregunta 4 de Edwin: con 200 semillas pasa hasta 30 (15 %), con 1.000 hasta 176 (17,6 %)
  afirma(impl.compuerta4(30, 200, 'wald').pasa === true, '30 de 200 debe pasar');
  afirma(impl.compuerta4(31, 200, 'wald').pasa === false, '31 de 200 no debe pasar');
  afirma(impl.compuerta4(176, 1000, 'wald').pasa === true, '176 de 1.000 debe pasar');
  afirma(impl.compuerta4(177, 1000, 'wald').pasa === false, '177 de 1.000 no debe pasar');
  // el valor medido de 19 % pasaría con el valor medido, pero con el límite superior no: ese es el punto de la decisión
  const c = impl.compuerta4(38, 200, 'wald');
  afirma(c.phat < 0.2, 'el valor medido de 19 % queda bajo 20 %');
  afirma(c.pasa === false, 'con 38 de 200 el límite superior pasa de 20 %: no debe pasar');
  cerca(c.lim_sup, 0.19 + 1.96 * Math.sqrt(0.19 * 0.81 / 200), 1e-9, 'límite superior de Wald');
  // un default de 100 % (anclas que quiebran siempre) nunca pasa, con ningún intervalo
  for (const m of ['wald', 'wilson', 'cp']) afirma(impl.compuerta4(200, 200, m).pasa === false, `100 % pasó con ${m}`);
}

export function caso_resumen_celda(impl = real) {
  // 30 semillas quiebran justo en el trimestre 40 (cuenta: «a 40 trimestres» incluye el 40) y 170 no quiebran (41)
  const taus = [...Array(30).fill(40), ...Array(170).fill(41)];
  const r = impl.resumenCelda(taus);
  afirma(r.k === 30 && r.N === 200, `k debe ser 30 y salió ${r.k}`);
  afirma(r.compuerta4.pasa_wald === true && r.compuerta4.pasaria_con_valor_medido === true, 'la celda de 30 de 200 debe pasar');
  const r2 = impl.resumenCelda([...Array(31).fill(40), ...Array(169).fill(41)]);
  afirma(r2.compuerta4.pasa_wald === false, '31 de 200 no debe pasar');
  afirma(r2.compuerta4.pasaria_con_valor_medido === true, 'con el valor medido (15,5 %) sí pasaría: la diferencia es la decisión');
}

// ---------------------------------------------------------------- trimestre del primer default

export function caso_primer_default_censura(impl = real) {
  afirma(impl.tauCensurado(null, 40) === 41, 'sin default cuenta como T+1 = 41');
  afirma(impl.tauCensurado(7, 40) === 7, 'con default cuenta el trimestre');
  afirma(impl.tauCensurado(null, 1) === 2, 'con T = 1 la semilla sin default cuenta 2');
  const r = impl.resumenTau([2, 41, 41, 7]);
  cerca(r.media, 22.75, 1e-12, 'media del trimestre'); afirma(r.mediana === 7 && r.min === 2 && r.max === 41 && r.p90 === 41, `resumen incorrecto: ${JSON.stringify(r)}`);
  // en un mundo real: sin trimestres no hay default; en 2026 anclado el default aparece y T = tau−1 no lo alcanza
  afirma(impl.primerDefault(1000, null, 1) === null, 'una corrida de 1 trimestre no debe tener default');
  const cal = impl.calibrarRecaudo(0.6445, -0.0354, { semillas: 2 });
  const cfg = { cambiosP: { initialDebtGDP: 0.6445, targetRevenue: cal.targetRevenue } };
  const tau = impl.primerDefault(1000, cfg, 40);
  afirma(tau !== null && tau >= 2 && tau <= 40, `desde 2026 debe haber default dentro de 40 trimestres (salió ${tau})`);
  afirma(impl.primerDefault(1000, cfg, tau - 1) === null, 'con un trimestre menos no debe haber default aún');
  afirma(impl.primerDefault(1000, cfg, tau) === tau, 'con tau trimestres debe estar el default');
}

export function caso_diferencia_pareada(impl = real) {
  const r = impl.diferenciaPareada([5, 5, 5, 5], [6, 6, 5, 4]);
  cerca(r.delta, 0.25, 1e-12, 'Δτ'); afirma(r.a_favor === 2 && r.en_contra === 1 && r.iguales === 1, `conteos: ${JSON.stringify(r)}`);
  afirma(impl.diferenciaPareada([3, 9], [3, 9]).ee === 0, 'la misma corrida da error 0');
}

// ---------------------------------------------------------------- anclaje en memoria

const huella = () => {
  const w = createWorld({ seed: 7 });
  for (let i = 0; i < 6; i++) step(w);
  return createHash('sha256').update(JSON.stringify(w.hist)).digest('hex').slice(0, 16);
};

export function caso_ancla_restaura(impl = real) {
  const P0 = { ...P }, R0 = REGIONS.map((r) => ({ ...r })), h0 = huella();
  try {
    // una corrida anclada completa y una que falla a mitad: en las dos P y REGIONS deben volver a como estaban
    impl.primerDefault(7, { cambiosP: { initialDebtGDP: 0.3, targetRevenue: 0.2 } }, 6);
    try { impl.conAncla({ initialDebtGDP: 0.1 }, () => { throw new Error('falla a propósito'); }); } catch { /* esperado */ }
    for (const k of Object.keys(P0)) afirma(P[k] === P0[k], `P.${k} quedó cambiado: ${P[k]} en vez de ${P0[k]}`);
    afirma(Object.keys(P).length === Object.keys(P0).length, 'P quedó con claves de más');
    REGIONS.forEach((r, i) => afirma(JSON.stringify(r) === JSON.stringify(R0[i]), `REGIONS[${i}] quedó cambiado`));
    afirma(huella() === h0, 'la huella de createWorld por defecto cambió después de una corrida anclada');
  } finally {
    // limpieza propia: un mutante que no restaura no debe contaminar las pruebas siguientes
    Object.assign(P, P0); REGIONS.forEach((r, i) => Object.assign(r, R0[i]));
  }
}

export function caso_ancla_cambia_el_arranque(impl = real) {
  const base = createWorld({ seed: 1 }).hist[0].debtGDP;
  const anclado = impl.conAncla({ initialDebtGDP: 0.3 }, () => createWorld({ seed: 1 }).hist[0].debtGDP);
  cerca(base, 0.55, 1e-9, 'deuda por defecto'); cerca(anclado, 0.3, 1e-9, 'deuda anclada');
}

export function caso_calibracion_recaudo(impl = real) {
  const objetivo = -0.0113;
  const cal = impl.calibrarRecaudo(0.386, objetivo, { semillas: 3 });
  afirma(cal.targetRevenue < 0.225, `para un balance primario de −1,13 % el recaudo objetivo debe bajar (salió ${cal.targetRevenue})`);
  // recomputo independiente con las mismas 3 semillas
  const pb = impl.conAncla({ initialDebtGDP: 0.386, targetRevenue: cal.targetRevenue }, () => {
    let s = 0;
    for (let i = 0; i < 3; i++) { const w = createWorld({ seed: 1000 + i }); step(w); const h = w.hist[1]; s += h.revenue - h.spending; }
    return s / 3;
  });
  cerca(pb, objetivo, 1e-4, 'balance primario logrado');
}

// ---------------------------------------------------------------- anclas del enganche real (createWorld({ anclas }))

// Los valores de las tres anclas, en las unidades del enganche (fracciones; spread en fracción anual), contra las cifras de
// docs/motores/M9-zoom-de-steven.md (tabla «Estado») y de datos/colombia_historico.json.
export function caso_anclas_reales_valores(impl = real) {
  const a = impl.leerAnclasReales();
  const esperado = {
    2010: { deuda: 0.386, pb: -0.0113, spread: 0.0172, rf: 0.0193, nota: 'BB+', inflacion: 0.0318, desempleo: 0.1198, aprobacion: 0.631, tasa_implicita: 0.0707 },
    2014: { deuda: 0.402, pb: -0.0018, spread: 0.0196, rf: 0.0164, nota: 'BBB', inflacion: 0.0366, desempleo: 0.094, aprobacion: 0.435, tasa_implicita: 0.0555 },
    2026: { deuda: 0.6445, pb: -0.0354, spread: 0.0198, rf: 0.0477, nota: 'BB+', inflacion: 0.051, desempleo: 0.0889 },
  };
  for (const [n, e] of Object.entries(esperado)) {
    for (const [k, v] of Object.entries(e)) {
      if (typeof v === 'string') afirma(a[n][k] === v, `${n}.${k}: ${a[n][k]} en vez de ${v}`);
      else cerca(a[n][k], v, k === 'tasa_implicita' ? 5e-5 : 1e-9, `${n}.${k}`);
    }
  }
  afirma(a['2026'].anio_dato === 2025 && a['2026'].anio === 2026, 'el ancla 2026 usa el último dato anual, el de 2025');
  afirma(a['2026'].aprobacion === null && a['2026'].tasa_implicita === null, '2026 no tiene aprobación (la serie EAD termina en 2018) ni tasa implícita (M9: sin dato)');
}

// Lo que se le pasa a createWorld en cada peldaño de la escalera.
export function caso_campos_del_enganche(impl = real) {
  const a = impl.leerAnclasReales();
  const campos = (n, nivel) => impl.camposAncla(a[n], nivel);
  // cada peldaño suma campos al anterior y no quita ninguno
  for (const n of Object.keys(a)) {
    let antes = new Set();
    for (const nivel of impl.NIVELES) {
      const ahora = new Set(Object.keys(campos(n, nivel)));
      for (const k of antes) afirma(ahora.has(k), `${n}: el peldaño «${nivel}» perdió el campo ${k}`);
      antes = ahora;
    }
  }
  const c10 = campos('2010', 'completa'), c26 = campos('2026', 'completa');
  afirma(!('tasas_del_saldo' in c26) && !('aprobacion' in c26), '2026 deja en el neutro las tasas del saldo y la aprobación');
  afirma(!('composicion_deuda' in c10) && !('deficit_suavizado' in c10) && !('informalidad_por_region' in c10), 'la composición, el déficit suavizado y la informalidad quedan en el neutro');
  afirma(!('spread_previo' in campos('2010', 'fiscal')) && 'spread_previo' in campos('2010', 'spread') && !('tasa_mundial' in campos('2010', 'spread')), 'el spread entra en el peldaño «spread», no antes, y la tasa mundial después');
  afirma('tasa_mundial' in campos('2010', 'mercado') && !('nota' in campos('2010', 'mercado')) && 'nota' in campos('2010', 'saldo') && !('inflacion' in campos('2010', 'saldo')), 'cada peldaño trae sus campos');
  // el desempleo por región, ponderado por población, es el nacional del ancla, y conserva el perfil del año base
  const pond = (c) => REGIONS.reduce((x, r) => x + r.pop * c.desempleo_por_region[r.id], 0) / REGIONS.reduce((x, r) => x + r.pop, 0);
  cerca(pond(c10), 0.1198, 1e-12, 'desempleo nacional de 2010'); cerca(pond(c26), 0.0889, 1e-12, 'desempleo nacional de 2026');
  cerca(c10.desempleo_por_region.pacifico / c10.desempleo_por_region.antioquia, 0.13 / 0.09, 1e-12, 'razón Pacífico/Antioquia del año base');
  // tasas del saldo (regla de M9): i_fx = r* + s, i_mul = i_fx − 1 punto, y el promedio ponderado es la tasa implícita
  const t = c10.tasas_del_saldo, wMul = P.multiShare, wFx = (1 - wMul) * P.fxShare, wDom = (1 - wMul) * (1 - P.fxShare);
  cerca(t.iFx, 0.0193 + 0.0172, 1e-12, 'i_fx'); cerca(t.iMulti, t.iFx - 0.01, 1e-12, 'i_mul');
  cerca(wDom * t.iDom + wFx * t.iFx + wMul * t.iMulti, a['2010'].tasa_implicita, 1e-12, 'promedio ponderado de las tasas del saldo');
  // y createWorld los acepta todos (un nombre mal escrito lanza) y arranca en el dato
  const h = createWorld({ seed: 1, anclas: c10 }).hist[0];
  cerca(h.debtGDP, 0.386, 1e-9, 'deuda/PIB del primer registro'); cerca(h.u, 0.1198, 1e-9, 'desempleo del primer registro');
  afirma(h.rating === 'BB+' && h.spread === 0.0172, `nota y spread del primer registro: ${h.rating}, ${h.spread}`);
}

// Con el enganche real el mundo arranca en el balance primario del dato (el neutro, en +0,65 %) y P y REGIONS no se tocan.
export function caso_enganche_real_arranca_en_el_dato(impl = real) {
  const P0 = JSON.stringify([P, REGIONS]);
  const c26 = impl.camposAncla(impl.leerAnclasReales()['2026'], 'completa');
  const r = impl.trayectoria(1000, { anclas: { ...c26, z_anc: -0.5 } }, 40);
  cerca(r.pb1, -0.0354, 0.02, 'balance primario del primer trimestre (una semilla; el neutro da +0,7 %)');
  afirma(r.tau !== null && r.tau >= 2 && r.tau <= 40, `desde 2026 debe haber default dentro de 40 trimestres (salió ${r.tau})`);
  afirma(JSON.stringify([P, REGIONS]) === P0, 'el enganche real dejó rastro en P o REGIONS');
  afirma(impl.trayectoria(1000, null, 1).pb1 > 0, 'el arranque por defecto tiene balance primario positivo');
}

// z_anc deja el spread medio del primer trimestre en el EMBIG del ancla (se recomputa aparte con las mismas semillas).
export function caso_despeje_zanc(impl = real) {
  const campos = impl.camposAncla(impl.leerAnclasReales()['2014'], 'mercado');
  const z = impl.despejarZanc(campos, 0.0196, { semillas: 5, iteraciones: 18 });
  afirma(Math.abs(z.z_anc) < 8, `z_anc fuera de la bisección: ${z.z_anc}`);
  let s = 0;
  for (let i = 1; i <= 5; i++) { const w = createWorld({ seed: i, anclas: { ...campos, z_anc: z.z_anc } }); step(w); s += w.hist[1].spread / 5; }
  cerca(s, 0.0196, 5e-5, 'spread medio del primer trimestre con el z_anc despejado');
  cerca(z.spread_logrado, s, 1e-12, 'spread que reporta el despeje');
  afirma(Math.abs(z.z_anc) > 0.2, 'en 2014 el z_anc despejado no puede ser 0: sin él el spread arranca en ≈ 70-90 pb');
}

// ---------------------------------------------------------------- mutantes: cada uno rompe su prueba

const waldZ164 = (k, n) => { const p = k / n, h = 1.64 * Math.sqrt((p * (1 - p)) / n); return { lo: p - h, hi: p + h }; };
const sinRestaurar = (cambios, fn) => { Object.assign(P, cambios); return fn(); };

export const mutantes = {
  // z de 90 % en vez de 95 %
  caso_intervalos: { ...real, wald: waldZ164 },
  // juzga con el valor medido, como la primera versión del criterio
  caso_compuerta_limite_superior: { ...real, compuerta4: (k, n) => ({ phat: k / n, lim_sup: k / n, pasa: k / n < 0.2 }) },
  // cuenta «a 40 trimestres» con < en vez de ≤
  caso_resumen_celda: { ...real, resumenCelda: (taus, T = 40) => real.resumenCelda(taus.map((t) => (t >= T ? T + 1 : t)), T) },
  // la semilla que no quiebra cuenta T en vez de T+1: sesga el trimestre medio hacia abajo
  caso_primer_default_censura: { ...real, tauCensurado: (d, T = 40) => (d == null ? T : d) },
  // resta al revés: el signo de Δτ se invierte
  caso_diferencia_pareada: { ...real, diferenciaPareada: (b, p) => real.diferenciaPareada(p, b) },
  // no devuelve P a su sitio
  caso_ancla_restaura: { ...real, conAncla: sinRestaurar, primerDefault: (seed, cfg, T) => { sinRestaurar(cfg?.cambiosP ?? {}, () => 0); return real.primerDefault(seed, cfg, T); } },
  // restaura pero no aplica el ancla
  caso_ancla_cambia_el_arranque: { ...real, conAncla: (cambios, fn) => real.conAncla({}, fn) },
  // devuelve el recaudo sin calibrar
  caso_calibracion_recaudo: { ...real, calibrarRecaudo: () => ({ targetRevenue: P.targetRevenue, pb_logrado: 0, error: 0, iteraciones: 0 }) },
  // la deuda en puntos porcentuales (38,6) en vez de fracción (0,386)
  caso_anclas_reales_valores: { ...real, leerAnclasReales: () => Object.fromEntries(Object.entries(real.leerAnclasReales()).map(([n, a]) => [n, { ...a, deuda: a.deuda * 100 }])) },
  // el desempleo por región queda en el perfil del año base, sin mover al nacional del ancla
  caso_campos_del_enganche: { ...real, camposAncla: (a, nivel) => { const c = real.camposAncla(a, nivel); if (c.desempleo_por_region) c.desempleo_por_region = Object.fromEntries(REGIONS.map((r) => [r.id, r.u0])); return c; } },
  // ignora las anclas: arranca por defecto
  caso_enganche_real_arranca_en_el_dato: { ...real, trayectoria: (seed, cfg, T) => real.trayectoria(seed, null, T) },
  // no despeja: deja z_anc en 0
  caso_despeje_zanc: { ...real, despejarZanc: () => ({ z_anc: 0, spread_logrado: 0, semillas: 0, iteraciones: 0 }) },
};

// ---------------------------------------------------------------- formato de tools/pruebas.js
// Cada caso se corre con la implementación real y otra vez con su mutante: el mutante debe romper el caso con
// la afirmación del propio caso, no con un error de programa (TypeError, ReferenceError), que no probaría nada.
const casos = {
  caso_intervalos, caso_compuerta_limite_superior, caso_resumen_celda, caso_primer_default_censura, caso_diferencia_pareada, caso_ancla_restaura, caso_ancla_cambia_el_arranque, caso_calibracion_recaudo,
  caso_anclas_reales_valores, caso_campos_del_enganche, caso_enganche_real_arranca_en_el_dato, caso_despeje_zanc,
};
const detecta = (n) => () => {
  try { casos[n](mutantes[n]); } catch (e) {
    if (e instanceof TypeError || e instanceof ReferenceError) throw new Error(`el mutante de ${n} revienta con un error de programa, no con la prueba: ${e.message}`);
    return;
  }
  throw new Error(`el mutante de ${n} NO rompió la prueba`);
};
const titulo = (n) => n.replace(/^caso_/, '').replaceAll('_', ' ');
export const pruebas = [
  ...Object.keys(casos).map((n) => [titulo(n), () => casos[n]()]),
  ...Object.keys(casos).map((n) => [`MUTANTE: ${titulo(n)} (el mutante se detecta)`, detecta(n)]),
];
