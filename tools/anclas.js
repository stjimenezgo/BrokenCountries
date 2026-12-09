// Pruebas del enganche 1: createWorld({ seed, policy, anclas, parametros }). Sale con código 1 si algo falla.
//   node tools/anclas.js
// Complementa a tools/regresion.js (que compara el neutro con la huella del modelo original): correr las dos.
// INV: las pruebas de mutantes (d) y de convivencia (f) son las que ponen roja la prueba si el código ignora z_anc, cambia el
//      decaimiento, lee un coeficiente de P en vez de w.par o deja rastro en P o REGIONS.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createWorld, step } from '../src/model.js';
import { P, REGIONS } from '../src/config.js';
import { commonZ, quote, totalDebt, annualGDPnom } from '../src/debt.js';

let fallas = 0, total = 0;
function chequeo(nombre, ok, detalle = '') {
  total++;
  if (!ok) fallas++;
  console.log(`${ok ? '  OK    ' : '  FALLA '} ${nombre}${detalle && !ok ? ` → ${detalle}` : ''}`);
}
const cerca = (x, y, tol) => Math.abs(x - y) <= tol;
const media = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const seccion = (t) => console.log(`\n${t}`);

// Huella de una partida: todas las filas del historial, la bitácora y el estado final (no w.par ni w.ancla: eso es lo que cambia).
const huella = (w) => createHash('sha256').update(JSON.stringify([w.hist, w.events, w.macro, w.debt, w.regions, w.firms.length])).digest('hex').slice(0, 16);
const correr = (opciones, n = 40) => { const w = createWorld(opciones); for (let i = 0; i < n; i++) step(w); return w; };
const estadoGlobal = () => JSON.stringify([P, REGIONS]);

// Gasto primario del año base sobre el PIB (en el año base el PIB es su tendencia): lo que el motor suma a 0 para fijar el recaudo.
const gastoPrimario = (w) => { const e = w.exec; return e.transfers + e.infra + e.education + e.security + e.health + e.fire + e.enforcement + e.competition + P.inflexibleSpending; };

// ---------------------------------------------------------------- las tres anclas
// Fuentes: docs/E0-deriva-zoom.md y docs/motores/M9-zoom-de-steven.md de la rama contrafactuales-pnd. Deuda bruta y balance
// primario del GNC (datos/colombia_historico.json; el de 2026 es el dato de 2025), EMBIG y Tesoro a 5 años (H7), IPC dic-dic,
// desempleo nacional de la GEIH y aprobación de la EAD 3.0 (2010 y 2014). Todo en fracción. La nota de 2026 es el punto medio
// del «entre Baa3 y BB−» de M9 en la escala del motor. Sin dato: composición de la deuda y, en 2026, tasas del saldo y aprobación.
const DATOS = {
  2010: { deuda: 0.386, pb: -0.0113, spread: 0.0172, rf: 0.0193, infl: 0.0318, aprob: 0.631, nota: 'BB+', u: 0.1198, tasaImplicita: 0.0707 },
  2014: { deuda: 0.402, pb: -0.0018, spread: 0.0196, rf: 0.0164, infl: 0.0366, aprob: 0.435, nota: 'BBB', u: 0.094, tasaImplicita: 0.0555 },
  2026: { deuda: 0.6445, pb: -0.0354, spread: 0.0198, rf: 0.0477, infl: 0.051, aprob: undefined, nota: 'BB+', u: 0.0889, tasaImplicita: undefined },
};
// La informalidad por región de las anclas es ilustrativa salvo la nacional de 2026 (DANE, 2025: 55,73 %): la de 2010 y 2014 de
// la OIT (68 % y 63 %) es otra definición que la del motor, así que aquí se usan 60 % y 58 % solo para probar el mecanismo.
const INFORMALIDAD = { 2010: 0.60, 2014: 0.58, 2026: 0.5573 };

const base = createWorld({ seed: 1 });
const ponderar = (f) => REGIONS.reduce((s, r) => s + r.pop * f(r), 0);

function anclaReal(anio, z = 0) {
  const d = DATOS[anio];
  // Desempleo y informalidad por región: el perfil del año base movido hasta el nacional del ancla.
  const k = d.u / ponderar((r) => r.u0);
  const desde = base.hist[0].informality;
  const a = {
    anio, deuda_bruta_pib: d.deuda, balance_primario_pib: d.pb, spread_previo: d.spread, z_anc: z, nota: d.nota,
    tasa_mundial: d.rf, inflacion: d.infl, indice_petroleo: 1,
    desempleo_por_region: Object.fromEntries(REGIONS.map((r) => [r.id, r.u0 * k])),
    informalidad_por_region: Object.fromEntries(base.regions.map((r) => [r.id, r.informality + INFORMALIDAD[anio] - desde])),
  };
  if (d.aprob !== undefined) a.aprobacion = d.aprob;
  if (d.tasaImplicita !== undefined) {
    // Regla de M9: i_fx = r* + s, i_mul = i_fx − 1 punto, e i_dom despejada para que el promedio sea la tasa implícita del GNC.
    const fx = d.rf + d.spread, mul = fx - 0.01, wMul = P.multiShare, wFx = (1 - wMul) * P.fxShare, wDom = (1 - wMul) * (1 - P.fxShare);
    a.tasas_del_saldo = { iDom: (d.tasaImplicita - wFx * fx - wMul * mul) / wDom, iFx: fx, iMulti: mul };
  }
  return a;
}

// z_anc que deja el spread medio del primer trimestre en el EMBIG del ancla (bisección: el spread crece con z).
const SEMILLAS_Z = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
function spreadMedio1(anio, z, semillas) {
  return media(semillas.map((seed) => { const w = createWorld({ seed, anclas: anclaReal(anio, z) }); step(w); return w.hist[1].spread; }));
}
function despejarZanc(anio) {
  let lo = -6, hi = 6;
  for (let i = 0; i < 40; i++) { const m = 0.5 * (lo + hi); if (spreadMedio1(anio, m, SEMILLAS_Z) < DATOS[anio].spread) lo = m; else hi = m; }
  return 0.5 * (lo + hi);
}

// Recorre un objeto y devuelve la ruta del primer número que no es finito (null y funciones no cuentan).
function noFinito(x, ruta = 'w') {
  if (typeof x === 'number') return Number.isFinite(x) ? null : ruta;
  if (x === null || typeof x !== 'object') return null;
  for (const [k, v] of Object.entries(x)) {
    if (k === 'rng') continue;
    const r = noFinito(v, `${ruta}.${k}`);
    if (r) return r;
  }
  return null;
}

// ---------------------------------------------------------------- (a) neutro idéntico
seccion('(a) Neutro: sin anclas ni parámetros, o con los valores de config.js, la huella de 40 trimestres es la misma');
{
  const aConfig = { gM: P.gM, gLF: P.gLF, gA: P.gA, maxSpread: P.maxSpread, rf0: P.rf0, primaPesos: P.domPremium, ...P.risk };
  // Anclas con los valores de siempre (sin balance primario ni desempleo, que fijan un nivel distinto por construcción).
  const steven = { anio: 2000, deuda_bruta_pib: P.initialDebtGDP, composicion_deuda: { fxShare: P.fxShare, multiShare: P.multiShare },
    tasas_del_saldo: { iDom: 0.075, iFx: 0.055, iMulti: 0.045 }, spread_previo: 0.022, z_anc: 0, nota: 'BB+', tasa_mundial: P.rf0,
    inflacion: P.inflTargetA, deficit_suavizado: 0.05, aprobacion: 0.45, indice_petroleo: 1,
    seguridad_por_region: Object.fromEntries(REGIONS.map((r) => [r.id, r.sec])) };
  // Contra el modelo original: la huella de tools/regresion.golden.json (mismas claves y misma función de hash que regresion.js).
  const dorada = JSON.parse(readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'regresion.golden.json'), 'utf8'));
  const hashDorado = (w) => createHash('sha256').update(JSON.stringify(w.hist.map((r) => Object.fromEntries(dorada.claves.map((k) => [k, r[k]]))))).digest('hex').slice(0, 16);
  for (const [seed, p] of Object.entries(dorada.partidas)) {
    chequeo(`semilla ${seed}: sin opciones, el historial es el de la huella del modelo original`, hashDorado(correr({ seed: Number(seed) })) === p.hist);
  }
  for (const seed of [1, 2, 3, 7, 42]) {
    const h0 = huella(correr({ seed }));
    chequeo(`semilla ${seed}: parametros iguales a config.js`, huella(correr({ seed, parametros: aConfig })) === h0);
    chequeo(`semilla ${seed}: parametros y anclas vacíos`, huella(correr({ seed, parametros: {}, anclas: {} })) === h0);
    chequeo(`semilla ${seed}: z_anc = 0`, huella(correr({ seed, anclas: { z_anc: 0 } })) === h0);
    chequeo(`semilla ${seed}: anclas con los valores del año base de Steven`, huella(correr({ seed, anclas: steven })) === h0);
  }
  // Sin sorteos nuevos: tras crear el mundo, el siguiente número de w.rng es el mismo con y sin ancla.
  const sig = (o) => createWorld({ seed: 9, ...o }).rng.next();
  chequeo('las anclas y los parámetros no consumen sorteos de w.rng', sig({}) === sig({ anclas: anclaReal(2014, 0.3), parametros: { gM: 0.01, c0: -3 } }));
}

// ---------------------------------------------------------------- (b) los valores anclados
seccion('(b) Con cada ancla, el primer registro trae los valores anclados');
const ZANC = {};
for (const anio of [2010, 2014, 2026]) {
  const d = DATOS[anio];
  ZANC[anio] = despejarZanc(anio);
  const w = createWorld({ seed: 1, anclas: anclaReal(anio, ZANC[anio]) });
  const r0 = w.hist[0];
  console.log(`  ancla ${anio} (z_anc despejado = ${ZANC[anio].toFixed(3)})`);
  chequeo(`${anio}: deuda/PIB ${(d.deuda * 100).toFixed(2)} %`, cerca(r0.debtGDP, d.deuda, 1e-9), `salió ${r0.debtGDP}`);
  chequeo(`${anio}: spread previo ${Math.round(d.spread * 1e4)} pb`, r0.spread === d.spread && w.macro.prevSpread === d.spread);
  chequeo(`${anio}: nota ${d.nota}`, r0.rating === d.nota);
  chequeo(`${anio}: desempleo nacional ponderado ${(d.u * 100).toFixed(2)} %`, cerca(r0.u, d.u, 1e-9), `salió ${r0.u}`);
  chequeo(`${anio}: informalidad nacional ${(INFORMALIDAD[anio] * 100).toFixed(2)} %, con cada región en su meta`, cerca(r0.informality, INFORMALIDAD[anio], 1e-6) && w.calib.informalidadFuera.length === 0, `salió ${r0.informality}; fuera: ${w.calib.informalidadFuera}`);
  chequeo(`${anio}: inflación y tasa mundial`, r0.inflation === d.infl && w.macro.rf === d.rf);
  if (d.aprob !== undefined) chequeo(`${anio}: aprobación`, r0.approval === d.aprob);
  // Balance primario: por dato en el año base (primer registro) y recalculado aparte con recaudo − gasto primario. El primer
  // trimestre simulado se desvía de él: el propio modelo neutro sube ≈ 0,1 puntos en ese trimestre (el mercado crece y el gasto
  // sigue a la tendencia) y cada semilla trae sus choques (σ ≈ 0,4 puntos). No se compensan a propósito: se mide en promedio.
  chequeo(`${anio}: balance primario del primer registro ${(d.pb * 100).toFixed(2)} % (a ±0,1 puntos)`, cerca(r0.primaryBalance, d.pb, 0.001), `salió ${r0.primaryBalance}`);
  chequeo(`${anio}: ese balance es recaudo menos gasto primario del año base (±0,001 puntos)`, cerca(r0.revenue - gastoPrimario(w), d.pb, 1e-5), `salió ${((r0.revenue - gastoPrimario(w)) * 100).toFixed(4)}`);
  const ws = SEMILLAS_Z.map((seed) => { const x = createWorld({ seed, anclas: anclaReal(anio, ZANC[anio]) }); step(x); return x.hist[1]; });
  const pb1 = media(Array.from({ length: 100 }, (_, i) => { const x = createWorld({ seed: 200 + i, anclas: anclaReal(anio, ZANC[anio]) }); step(x); return x.hist[1].primaryBalance; })) * 100;
  chequeo(`${anio}: balance primario del primer trimestre, media de 100 semillas, a ±0,25 puntos de ${(d.pb * 100).toFixed(2)}`, cerca(pb1, d.pb * 100, 0.25), `salió ${pb1.toFixed(3)}`);
  chequeo(`${anio}: spread del primer trimestre, media de ${ws.length} semillas, a ±1 pb de ${Math.round(d.spread * 1e4)}`, cerca(media(ws.map((h) => h.spread)) * 1e4, d.spread * 1e4, 1), `salió ${(media(ws.map((h) => h.spread)) * 1e4).toFixed(2)}`);
  // Fuera de las semillas con que se despejó z_anc, el promedio sigue cerca del EMBIG.
  const otras = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112];
  chequeo(`${anio}: spread del primer trimestre con otras semillas, a ±20 pb`, cerca(spreadMedio1(anio, ZANC[anio], otras) * 1e4, d.spread * 1e4, 20));
}

// ---------------------------------------------------------------- cada campo llega a su variable
seccion('(b2) Cada campo de anclas llega a su variable (ancla con todos los campos, valores ilustrativos)');
{
  const todo = {
    anio: 2014, deuda_bruta_pib: 0.47, balance_primario_pib: 0.01,
    composicion_deuda: { fxShare: 0.25, multiShare: 0.2 }, tasas_del_saldo: { iDom: 0.09, iFx: 0.04, iMulti: 0.03 },
    spread_previo: 0.031, z_anc: 0.4, nota: 'BB-', tasa_mundial: 0.025, inflacion: 0.07, deficit_suavizado: 0.02, aprobacion: 0.55, indice_petroleo: 1.2,
    desempleo_por_region: { caribe: 0.13, pacifico: 0.15 }, informalidad_por_region: { andina: 0.5, llanos: 0.6 }, seguridad_por_region: { caribe: 0.5, andina: 0.9 },
  };
  const antes = estadoGlobal();
  const w = createWorld({ seed: 3, anclas: todo });
  const d = w.debt, m = w.macro, reg = (id) => w.regions.find((r) => r.id === id);
  const ann = annualGDPnom(w), tot = totalDebt(w);
  chequeo('deuda bruta/PIB', cerca(tot / ann, 0.47, 1e-9));
  chequeo('composición: multilateral 20 % del saldo', cerca(d.multi / tot, 0.2, 1e-9));
  chequeo('composición: 25 % del mercado en dólares', cerca(d.fx / (d.dom + d.fx), 0.25, 1e-9));
  chequeo('tasas del saldo', d.iDom === 0.09 && d.iFx === 0.04 && d.iMulti === 0.03);
  chequeo('spread previo (w.debt.spread y w.macro.prevSpread), nota y tasa mundial', d.spread === 0.031 && m.prevSpread === 0.031 && d.rating === 'BB-' && m.rf === 0.025);
  chequeo('inflación (anual, esperada y trimestral), déficit suavizado y aprobación', m.inflA === 0.07 && m.inflExpA === 0.07 && m.inflQ === 0.07 / 4 && m.deficitGDP === 0.02 && m.approval === 0.55);
  chequeo('índice de petróleo (nivel y su logaritmo)', m.commodity === 1.2 && m.prevCommodity === 1.2 && m.commodityLog === Math.log(1.2));
  chequeo('desempleo por región (u0), el resto queda en el de Steven', reg('caribe').u0 === 0.13 && reg('pacifico').u0 === 0.15 && reg('andina').u0 === 0.095 && cerca(reg('caribe').u, 0.13, 1e-12));
  chequeo('informalidad por región', cerca(reg('andina').informality, 0.5, 1e-9) && cerca(reg('llanos').informality, 0.6, 1e-9) && reg('caribe').subsistence === undefined);
  chequeo('seguridad por región (S_r0): sec, sec0 y el crimen 1,3 − S_r0', reg('caribe').sec === 0.5 && reg('caribe').sec0 === 0.5 && cerca(reg('caribe').crime, 0.8, 1e-12) && reg('santanderes').sec === 0.65);
  chequeo('REGIONS y P no se tocan', estadoGlobal() === antes);
  // La composición del ancla rige también la deuda que se emite después: con 90 % en dólares al arranque, sigue cerca de 90 %.
  const wc = correr({ seed: 3, anclas: { composicion_deuda: { fxShare: 0.9 } } }, 12);
  chequeo('la composición del ancla rige la emisión nueva (12 trimestres después, ≈ 90 % del mercado en dólares)', wc.debt.fx * wc.macro.fx / (wc.debt.dom + wc.debt.fx * wc.macro.fx) > 0.8);
  chequeo('el mundo corre 40 trimestres sin NaN ni infinitos', noFinito(correr({ seed: 3, anclas: todo })) === null);
  chequeo('informalidad alcanzable: w.calib.informalidadFuera queda vacío', w.calib.informalidadFuera.length === 0);
  // Meta que las empresas de la región no dejan alcanzar: se usa el borde y se anota la región (no se lanza error).
  const fuera = createWorld({ seed: 3, anclas: { informalidad_por_region: { caribe: 0.05, andina: 0.5 } } });
  chequeo('informalidad inalcanzable: la región queda anotada y en el borde del rango', fuera.calib.informalidadFuera.join() === 'caribe' && fuera.regions[0].informality > 0.3 && fuera.regions[0].subsistence === 0);
}

// ---------------------------------------------------------------- (c) sin NaN ni infinitos
seccion('(c) 40 trimestres sin NaN ni infinitos');
for (const anio of [2010, 2014, 2026]) {
  for (const seed of [1, 2]) {
    const w = correr({ seed, anclas: anclaReal(anio, ZANC[anio]) });
    chequeo(`ancla ${anio}, semilla ${seed}`, noFinito(w) === null, `primer valor no finito en ${noFinito(w)}`);
  }
}
chequeo('parámetros de la rejilla de deriva (gM, gLF, gA, maxSpread, c0, c_r)', noFinito(correr({ seed: 4, parametros: { gM: 0.0075, gLF: 0.003, gA: 2, maxSpread: 0.12, c0: -3.5, cr: -10 } })) === null);

// ---------------------------------------------------------------- (d) mutantes
seccion('(d) Mutantes: cambiar un coeficiente o z_anc cambia lo que debe');
{
  // Cada coeficiente de commonZ: con el estado en el que su término no vale 0, mover el coeficiente mueve z exactamente en
  // delta × el factor del término. Un coeficiente que siga escrito a mano en debt.js (o leído de P) da diferencia 0.
  const estado = (w) => { Object.assign(w.macro, { policyVol: 0.1, approval: 0.2, commodity: 1.3, inflA: 0.1, rf: 0.06, deficitGDP: 0.07 }); return w; };
  const w0 = estado(createWorld({ seed: 5 }));
  const factor = {
    c0: 1, cb: totalDebt(w0) / annualGDPnom(w0) - 0.6, cd: 0.07 - 0.04, cv: 0.1, ca: 0.4 - 0.2,
    cP: -(1.3 - 1), cPi: 0.1 - 0.06, cr: 0.06 - P.rf0,
  };
  const z0 = commonZ(w0);
  for (const [k, f] of Object.entries(factor)) {
    const w1 = estado(createWorld({ seed: 5, parametros: { [k]: P.risk[k] + 0.7 } }));
    chequeo(`commonZ: «${k}» +0,7 mueve z en 0,7 × ${f.toFixed(4)}`, cerca(commonZ(w1) - z0, 0.7 * f, 1e-12), `movió ${commonZ(w1) - z0}`);
  }
  // De punta a punta: el spread del primer trimestre sube con c0.
  const s1 = (o) => { const w = createWorld({ seed: 5, ...o }); step(w); return w.hist[1]; };
  chequeo('c0 +0,5 sube el spread y la probabilidad de default del primer trimestre', s1({ parametros: { c0: -3.8 } }).spread > s1({}).spread && s1({ parametros: { c0: -3.8 } }).pDefault > s1({}).pDefault);
  // Los demás parámetros del juego aparte cambian la trayectoria (y lo hacen en la dirección que dice su definición).
  const t20 = (o) => correr({ seed: 5, ...o }, 20);
  const n20 = t20({});
  // Con una necesidad que el mercado no cubre, el spread cotizado es el tope del mundo (el de config.js es 0,40).
  const tope = (o) => { const w = createWorld({ seed: 5, ...o }); return quote(w, 10 * annualGDPnom(w)).s; };
  chequeo('maxSpread = 0,05 es el tope del spread cotizado (0,40 sin él)', tope({ parametros: { maxSpread: 0.05 } }) === 0.05 && tope({}) === P.maxSpread);
  chequeo('gM más alto sube el PIB', t20({ parametros: { gM: 0.0105 } }).hist.at(-1).gdp > n20.hist.at(-1).gdp);
  chequeo('gLF más alto sube la fuerza laboral', t20({ parametros: { gLF: 0.0105 } }).regions[0].lf > n20.regions[0].lf);
  chequeo('gA = 3 cambia la productividad de las empresas', media(t20({ parametros: { gA: 3 } }).firms.map((f) => Math.log(f.A))) > media(n20.firms.map((f) => Math.log(f.A))));
  chequeo('gA = 0 apaga la deriva de productividad', media(t20({ parametros: { gA: 0 } }).firms.map((f) => Math.log(f.A))) < media(n20.firms.map((f) => Math.log(f.A))));
  // Con la tasa de arranque fija en 0,04 por el ancla, solo la media (rf0) puede llevarla a otro lado.
  const rf20 = (rf0) => t20({ anclas: { tasa_mundial: 0.04 }, parametros: { rf0 } }).macro.rf;
  chequeo('rf0 = 0,07 jala la tasa mundial hacia 0,07 (la de arranque es 0,04)', rf20(0.07) > rf20(P.rf0) + 0.01);
  const iDom1 = (o) => { const w = createWorld({ seed: 5, ...o }); step(w); return w.debt.iDom; };
  chequeo('primaPesos +2 puntos sube la tasa media del saldo en pesos', iDom1({ parametros: { primaPesos: 0.03 } }) > iDom1({}));

  // z_anc: cambia el spread del primer trimestre y su efecto sobre z decae 0,95 por trimestre.
  chequeo('z_anc = 0,8 sube el spread del primer trimestre', s1({ anclas: { z_anc: 0.8 } }).spread > s1({}).spread);
  chequeo('z_anc = −0,8 lo baja', s1({ anclas: { z_anc: -0.8 } }).spread < s1({}).spread);
  const A = createWorld({ seed: 5, anclas: { z_anc: 0.8 } }), N = createWorld({ seed: 5 });
  const efecto = (t) => { A.t = N.t = t; return commonZ(A) - commonZ(N); };
  chequeo('z_anc entra entero en el primer trimestre (t = 1)', cerca(efecto(1), 0.8, 1e-12), `entró ${efecto(1)}`);
  let decae = true;
  for (let t = 1; t < 30; t++) decae &&= cerca(efecto(t + 1) / efecto(t), 0.95, 1e-12);
  chequeo('su efecto decae 0,95 por trimestre (t = 1 a 30)', decae);
  chequeo('a los 30 trimestres queda 0,95^29 del efecto inicial', cerca(efecto(30), 0.8 * 0.95 ** 29, 1e-12));
  // El término de la tasa se centra en la del ancla: con rf = tasa del ancla, c_r no mueve z.
  const T = (cr) => { const w = createWorld({ seed: 5, anclas: { tasa_mundial: 0.02 }, parametros: { cr } }); return commonZ(w); };
  chequeo('con ancla, el término de la tasa se centra en la tasa del ancla (c_r no mueve z en el arranque)', cerca(T(10), T(-10), 1e-12));
}

// ---------------------------------------------------------------- (e) claves desconocidas
seccion('(e) Una clave desconocida lanza error con el nombre de la clave');
{
  const malos = [
    ['parametros', { gMM: 0.01 }, 'gMM'], ['parametros', { toString: 1 }, 'toString'], ['parametros', { c0: 'x' }, 'c0'], ['parametros', { gA: NaN }, 'gA'],
    ['anclas', { deuda_pib: 0.5 }, 'deuda_pib'], ['anclas', { spread: 0.02 }, 'spread'],
    ['anclas', { composicion_deuda: { fx: 0.3 } }, 'fx'], ['anclas', { tasas_del_saldo: { iDomestica: 0.07 } }, 'iDomestica'],
    ['anclas', { desempleo_por_region: { marte: 0.1 } }, 'marte'], ['anclas', { informalidad_por_region: { atlantida: 0.5 } }, 'atlantida'],
    ['anclas', { seguridad_por_region: { narnia: 0.5 } }, 'narnia'], ['anclas', { nota: 'AAA' }, 'AAA'], ['anclas', { aprobacion: 1.5 }, 'aprobacion'],
    ['anclas', { anio: 2010.5 }, 'anio'], ['anclas', { z_anc: Infinity }, 'z_anc'],
  ];
  for (const [campo, valor, clave] of malos) {
    let msg = null;
    try { createWorld({ [campo]: valor }); } catch (e) { msg = e.message; }
    chequeo(`${campo}: ${JSON.stringify(valor)} lanza error con «${clave}»`, msg !== null && msg.includes(clave), msg === null ? 'no lanzó nada' : msg);
  }
}

// ---------------------------------------------------------------- (f) convivencia
seccion('(f) Dos mundos con parámetros distintos, creados e intercalados en el mismo proceso, no se contaminan');
{
  const antes = estadoGlobal();
  const opA = () => ({ seed: 5, parametros: { gM: 0.002, c0: -3.9, gA: 1.8, maxSpread: 0.15 }, anclas: anclaReal(2010, ZANC[2010]) });
  const opB = () => ({ seed: 5, parametros: { gM: 0.011, gLF: 0.003, cb: 6, rf0: 0.06 }, anclas: anclaReal(2026, ZANC[2026]) });
  const solos = [huella(correr(opA())), huella(correr(opB())), huella(correr({ seed: 5 }))];
  chequeo('los tres mundos son distintos entre sí', new Set(solos).size === 3);
  const A = createWorld(opA()), B = createWorld(opB()), N = createWorld({ seed: 5 });
  for (let i = 0; i < 40; i++) { step(A); step(B); step(N); }
  chequeo('A (parámetros y ancla 2010), intercalado, da lo mismo que solo', huella(A) === solos[0]);
  chequeo('B (parámetros y ancla 2026), intercalado, da lo mismo que solo', huella(B) === solos[1]);
  chequeo('N (neutro), creado entre los otros dos, da lo mismo que solo', huella(N) === solos[2]);
  chequeo('un mundo neutro creado después de los otros sigue siendo el de siempre', huella(correr({ seed: 5 })) === solos[2]);
  chequeo('P y REGIONS quedan exactamente como estaban', estadoGlobal() === antes);
  chequeo('cada mundo guarda sus propios parámetros', A.par.gM === 0.002 && B.par.gM === 0.011 && N.par.gM === P.gM && A.par !== B.par);
}

console.log(`\n${total - fallas} de ${total} comprobaciones pasan${fallas ? `; ${fallas} FALLAN` : ''}.`);
process.exit(fallas ? 1 : 0);
