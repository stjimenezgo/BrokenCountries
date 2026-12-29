// Motor de simulación de Broken Countries.
// Un trimestre = un paso. Las ecuaciones están documentadas en docs/MODELO.md.
import { REGIONS, SECTORS, SECTOR_KEYS, TAX_KEYS, SPEND_KEYS, DEFAULT_POLICY, NEIGHBOR, P } from './config.js';
import { COSA, azarDe, makeRng } from './rng.js';
import { solveCournot } from './cournot.js';
import * as Debt from './debt.js';
import { parametrosDelMundo, anclasDelMundo, regionAnclada, subsistenciaPara } from './anclas.js';
import { iniciarFronteras, pasoFronteras, ingresoFronteras, efectoContrabando, aprobacionFronteras, filaFronteras } from './fronteras.js';
import { iniciarComercio, pasoComercio, arancelMudada, costosDeAntes, filaComercio } from './comercio.js';

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const sigmoid = (x) => 1 / (1 + Math.exp(-x));
const sum = (a) => a.reduce((x, y) => x + y, 0);

export const regionFactor = (r, sens = 1) => (r.infra ** -P.phiInfra * r.hc ** -P.phiHc * r.sec ** -P.phiSec * r.health ** -P.phiHealth) ** sens;
export const marketWage = (r) => Math.sqrt(r.hc);
const growthFactor = (w) => (1 + w.par.gM) ** w.t * w.rinde;

// Cuánto más puede producir la región por lo que cambiaron su gente, sus vías y su salud desde el año base (1 = igual que entonces).
// TRAMPA: sin esto la productividad solo baja precios: las ventas quedan iguales, y una fuerza laboral más preparada gana más por puesto y deja desempleo.
const E = P.estudios, rindeRegion = (w, r) => (w.estudios ? (r.hc / r.hc0) ** E.hc * (r.infra / r.infra0) ** E.infra * (r.health / r.health0) ** E.health : 1);

// Sobrecosto del salario mínimo en la nómina formal. Con estudios, un cambio frente al año base solo lo siente la parte de la nómina que se mueve con el mínimo.
function sobrecostoMinimo(w, r) {
  const m = Math.max(1, w.policy.minWage / marketWage(r));
  if (!w.estudios) return m;
  const m0 = Math.max(1, DEFAULT_POLICY.minWage / Math.sqrt(r.hc0));
  return m0 + E.minimo * (m - m0);
}

// Dónde nacen las empresas de cada sector (peso por región).
const LOCATION = {
  agro: (r) => r.pop + 0.08,
  manufactura: (r) => r.pop * r.infra ** 2,
  tecnologia: (r) => r.pop * r.hc ** 4,
  mineria: (r) => r.res,
};

// ---------------------------------------------------------------- empresas

function newFirm(w, sector, region, A) {
  return { id: w.nextId++, sector, region, A, e: 0.3, c: 1, base: 1, mw: 1, q: 0, price: 0, sales: 0, profit: 0, piHat: 0, lossStreak: 0, age: 0, cap: 0 };
}

// Costo marginal: capital (sensible al costo de financiarse), trabajo (salario mínimo,
// prestaciones, parafiscales), costo esperado de ser informal, trámites y robos/extorsión.
// Las epidemias y las huelgas encarecen temporalmente todo lo que se produce en la región.
export function firmCost(w, f) {
  const S = SECTORS[f.sector], r = w.regions[f.region], pol = w.policy;
  const base = (regionFactor(r, S.regionSens) / f.A) * (S.unitCost ?? 1) * (1 + r.sick + w.macro.strike);
  const mw = sobrecostoMinimo(w, r);
  const lc = (1 - f.e) * mw * (1 + P.nonWageCost + pol.payrollTax) + f.e;
  const enf = enforcementCost(w);
  const unit = (1 - S.lambda) * (1 + S.kappa * (userCost(r.rcap, pol.corpTax * (1 - f.e)) - P.rRef))
    + (S.lambda * lc) / P.lcRef
    + enf * f.e + 0.5 * P.inf.theta * f.e * f.e
    + P.regCost * pol.regulation
    + P.crime.theft * r.crime;
  f.base = base;
  f.mw = mw;
  return base * unit * (w.com ? w.com.insumos[f.sector] : 1);
}

// Costo de uso del capital (Hall–Jorgenson): el impuesto de renta encarece invertir,
// atenuado por las deducciones por depreciación.
function userCost(r, tax) {
  return (r * (1 - tax * P.depAllow)) / (1 - tax);
}

// Traslado de utilidades al vecino (precios de transferencia): crece con la brecha de tasas.
function profitShifting(pol, S) {
  const reach = { tradable: 1, local: 0.4, commodity: 0.3 }[S.kind];
  return clamp(P.shift * reach * (pol.corpTax - NEIGHBOR.corpTax), 0, 0.6);
}

// Costo esperado (por unidad de informalidad) de que la DIAN lo detecte; rendimientos decrecientes.
function enforcementCost(w) {
  return P.inf.s0 + P.inf.kEnf * P.inf.enfRef * Math.sqrt(w.exec.enforcement / P.inf.enfRef);
}

// Informalidad óptima: ahorro marginal de no cumplir vs. costo esperado de que lo pillen.
function chooseInformality(w, f, margin) {
  const S = SECTORS[f.sector], r = w.regions[f.region], pol = w.policy;
  const mw = sobrecostoMinimo(w, r);
  const aporte0 = DEFAULT_POLICY.payrollTax, aporte = w.estudios ? aporte0 + E.nomina * (pol.payrollTax - aporte0) : pol.payrollTax;
  const laborSaving = (S.lambda * (mw * (1 + P.nonWageCost + aporte) - 1)) / P.lcRef;
  // TRAMPA: con toda la respuesta, quitar la renta sale gratis: la informalidad cae tanto que los demás impuestos devuelven lo que se dejó de cobrar.
  const renta0 = DEFAULT_POLICY.corpTax, renta = w.estudios ? renta0 + E.renta * (pol.corpTax - renta0) : pol.corpTax;
  const taxSaving = renta * Math.max(0, margin) + (S.kind === 'commodity' ? 0 : pol.vat * P.consShare * 0.5);
  const target = (laborSaving + taxSaving - enforcementCost(w)) / P.inf.theta;
  return clamp(target, 0, S.emax);
}

function neighborCost(w, f) {
  const S = SECTORS[f.sector];
  const unit = (1 - S.lambda) * (1 + S.kappa * (userCost(w.macro.rf + NEIGHBOR.riskPremium, NEIGHBOR.corpTax) - P.rRef))
    + (S.lambda * NEIGHBOR.laborCost) / P.lcRef;
  return (NEIGHBOR.regionFactor / f.A) * unit;
}

// Probabilidad trimestral de que una empresa transable se mude al país vecino.
function relocationProb(w, f) {
  const S = SECTORS[f.sector], r = w.regions[f.region], pol = w.policy, m = w.macro;
  const g = growthFactor(w);
  const Vd = (f.piHat * (1 - pol.corpTax * (1 - f.e))) / (r.rcap / 4 + 0.02);
  const cn = neighborCost(w, f) * m.fxReal;
  const Pn = (f.price * (1 - NEIGHBOR.transport)) / (1 + (w.com ? arancelMudada(w, f.sector) : pol.tariff));
  const pin = (Pn - cn) * f.q - w.sectors[f.sector].fixed * g;
  const Vn = (pin * (1 - NEIGHBOR.corpTax)) / ((m.rf + NEIGHBOR.riskPremium) / 4 + 0.02);
  const VnNet = Vn * (1 - S.mobility);
  if (VnNet <= 0) return 0;
  if (Vd <= 0) return 0.25;
  const x = VnNet / Vd - 1;
  return P.reloc.hmax * sigmoid((x - P.reloc.threshold) / P.reloc.width);
}

// ---------------------------------------------------------------- creación y calibración

// `anclas` arranca el motor en un año real y `parametros` le da un juego de parámetros aparte (src/anclas.js).
// INV: sin ninguno de los dos, w.par trae los valores de config.js, w.ancla es null y el mundo es el de siempre.
// INV: ni las anclas ni los parámetros consumen sorteos de w.rng.
// `fronteras: true` prende las fronteras, los grupos armados, la migración y la escolaridad (src/fronteras.js). Sin ella w.fr es null y nada cambia.
// `comercio: true` prende los socios, los acuerdos y los recargos (src/comercio.js). Sin ella w.com es null y nada cambia.
// `estudios: true` hace que educación, obras, salud, salario mínimo, IVA, renta de empresas y parafiscales pesen lo que miden los estudios (P.estudios). Sin ella w.rinde es 1 y nada cambia.
export function createWorld({ seed = 1, policy = {}, anclas, parametros, fronteras = false, comercio = false, estudios = false, mismaSuerte = 0 } = {}) {
  const rng = makeRng(seed);
  const par = parametrosDelMundo(parametros), a = anclasDelMundo(anclas);
  const infA = a?.inflacion ?? P.inflTargetA, piT = infA / 4;
  const petroleo0 = a?.indice_petroleo ?? 1;
  const w = {
    seed, rng, mismaSuerte, estudios, rinde: 1, t: 0, nextId: 1, nextLenderId: 1, par, ancla: a,
    // El año base siempre se calibra con la política de referencia; la del jugador se aplica después.
    policy: { ...DEFAULT_POLICY },
    regions: REGIONS.map((r) => regionAnclada(r, a)).map((r, idx) => ({ ...r, idx, infra0: r.infra, hc0: r.hc, sec0: r.sec, health0: r.health, fire: 1, crimeBase: 1.3 - r.sec, crime: 1.3 - r.sec, sick: 0, d: 1, u: P.targetUnemployment, informality: 0, lf: r.pop, lfShare: r.pop, income: 1, income0: 1, rcap: 0.06, Mserv: 0, firms: 0 })),
    firms: [], relocated: [], sectors: {}, markets: {},
    macro: {
      cpi: 1, fx: 1, fxReal: 1, worldCpi: 1, commodityLog: Math.log(petroleo0), commodity: petroleo0, prevCommodity: petroleo0, rf: a?.tasa_mundial ?? par.rf0,
      inflQ: piT, inflA: infA, inflExpA: infA, inflHist: [piT, piT, piT, piT],
      realWage: 1, approval: a?.aprobacion ?? 0.45, gdpReal: 1, gdpTrendReal: 1, gdpHist: [], deficitGDP: a?.deficit_suavizado ?? 0.05,
      policyVol: 0, taxShock: 0, creditCrunch: 0, fxShockNext: 0, lastDep: 0, prevSpread: a?.spread_previo ?? 0.022, monetQ: 0,
      lowStreak: 0, uNat: P.targetUnemployment, growthYoY: 0,
      strike: 0, strikeKind: null, grievance: 0,
    },
    exec: {}, austerity: 0, settlement: 0, fireEvents: [],
    calib: { laborScale: [], logA0: {}, otherRev: 0, formal0: 0.5, K0: {}, display: 1 },
    flow: { entries: 0, exits: 0, relocations: 0, fires: 0 }, totals: { entries: 0, exits: 0, relocations: 0, fires: 0 },
    hist: [], events: [], outcome: { default: null, lostElection: null, estallido: null },
    policyHist: [], lenders: [], debt: null, fr: null, com: null,
  };
  w.log = (kind, text) => {
    w.events.push({ t: w.t, kind, text });
    if (w.events.length > 400) w.events.shift();
  };

  const norm = sum(w.regions.map((r) => r.pop * r.hc));
  for (const r of w.regions) r.Mserv = (SECTORS.servicios.share * P.marketScale * r.pop * r.hc) / norm;
  for (const k of SECTOR_KEYS) {
    const S = SECTORS[k];
    w.sectors[k] = { barrier: 0.15, M: S.share * P.marketScale, sTypical: 1, fixed: 0, capTypical: 0, lerner: 0, hhi: 0, importShare: 0, importQ: 0, importBill: 0, price: 1, n: 0, entries: 0, exits: 0, relocs: 0, entryBarrier: 0 };
  }

  // Empresas iniciales
  for (const k of ['agro', 'manufactura', 'tecnologia', 'mineria']) {
    const S = SECTORS[k];
    for (let i = 0; i < S.n0; i++) {
      const ri = rng.pick(w.regions.map(LOCATION[k]));
      const f = newFirm(w, k, ri, Math.exp(0.08 * rng.normal()));
      if (k === 'mineria') f.cap = (w.sectors[k].M / S.n0) * Math.exp(0.3 * rng.normal());
      w.firms.push(f);
    }
  }
  for (const r of w.regions) {
    const n = Math.round(10 + 90 * r.pop);
    for (let i = 0; i < n; i++) w.firms.push(newFirm(w, 'servicios', r.idx, Math.exp(0.08 * rng.normal())));
  }

  // Calibración: precios, PIB, empleo y recaudo del año base
  w.exec = execSpending(w);
  for (const r of w.regions) r.rcap = w.macro.rf + P.cap.spreadPass * w.macro.prevSpread + P.cap.security * (1 - r.sec);
  for (const f of w.firms) { f.e = chooseInformality(w, f, 0.08); f.c = firmCost(w, f); }
  for (const k of SECTOR_KEYS) w.calib.K0[k] = 10; // sin importaciones mientras se depura
  // Se descartan las empresas que no serían viables en el año base y se deja que la
  // informalidad se acomode, hasta llegar a un equilibrio donde todas producen con ganancia.
  for (let it = 0; it < 12; it++) {
    clearMarkets(w);
    for (const k of SECTOR_KEYS) {
      const list = w.firms.filter((f) => f.sector === k && f.q > 0);
      const sec = w.sectors[k];
      sec.sTypical = sum(list.map((f) => f.sales)) / Math.max(1, list.length);
      sec.fixed = SECTORS[k].fixed * sec.sTypical;
      if (k === 'mineria') sec.capTypical = sum(list.map((f) => f.cap)) / Math.max(1, list.length);
    }
    w.firms = w.firms.filter((f) => f.q > 0 && f.profit > 0);
    for (const f of w.firms) { f.e = chooseInformality(w, f, f.profit / f.sales); f.c = firmCost(w, f); }
    calibrateImports(w);
  }
  clearMarkets(w);
  // Frontera tecnológica de los entrantes: productividad media de las empresas del año base.
  for (const k of SECTOR_KEYS) {
    const inc = w.firms.filter((f) => f.sector === k);
    w.calib.logA0[k] = inc.length ? sum(inc.map((f) => Math.log(f.A))) / inc.length : 0;
  }
  let fl = accounting(w);
  w.macro.gdpTrendReal = fl.privVA / (1 - govShare(w.exec));
  fl = accounting(w);
  w.macro.gdpReal = fl.gdpReal;
  w.macro.gdpHist = [fl.gdpReal, fl.gdpReal, fl.gdpReal, fl.gdpReal];
  // Con informalidad de ancla, cada región despeja su fracción de subsistencia antes de calibrar el empleo.
  if (a?.informalidad_por_region) {
    w.regions.forEach((r, i) => {
      const meta = a.informalidad_por_region[r.id];
      if (meta !== undefined) r.subsistence = subsistenciaPara(r.u0, fl.jobs[i], fl.infJobs[i], fl.pubJobs[i], meta);
    });
  }
  w.calib.laborScale = w.regions.map((r, i) => ((1 - r.u0 / (1 - (r.subsistence ?? P.subsistence))) * r.lf) / (fl.jobs[i] + fl.pubJobs[i]));
  w.calib.formal0 = 1 - fl.informality;  // informalidad dentro de las empresas
  // Recaudo de otras fuentes: el que lleva el recaudo a P.targetRevenue. Con balance primario de ancla, el recaudo meta es
  // ese balance más el gasto primario del año base (en el año base el PIB es su tendencia), por dato y sin tocar P.
  const ex = w.exec;
  const gastoPrimario = ex.transfers + ex.infra + ex.education + ex.security + ex.health + ex.fire + ex.enforcement + ex.competition + P.inflexibleSpending;
  const recaudoMeta = a?.balance_primario_pib !== undefined ? a.balance_primario_pib + gastoPrimario : P.targetRevenue;
  w.calib.otherRev = recaudoMeta - fl.taxReal / fl.gdpReal;
  w.calib.pb0 = recaudoMeta - gastoPrimario;  // balance primario del año base (fracción del PIB): lo lee el primer registro
  w.calib.display = P.displayGDP / (4 * fl.gdpReal);
  fl = accounting(w);
  updateRegions(w, fl, true);
  // El desempleo nacional del primer registro es el ponderado de las regiones ancladas (sin ancla sigue siendo la meta de P).
  if (a?.desempleo_por_region) w.macro.uNat = sum(w.regions.map((r) => r.u * r.lf)) / sum(w.regions.map((r) => r.lf));
  if (a?.informalidad_por_region) {
    const meta = a.informalidad_por_region;  // regiones cuya meta no se alcanzó (ver subsistenciaPara)
    w.calib.informalidadFuera = w.regions.filter((r) => meta[r.id] !== undefined && Math.abs(r.informality - meta[r.id]) > 1e-6).map((r) => r.id);
  }
  w.calib.informality0 = sum(w.regions.map((r) => r.informality * r.lf)) / sum(w.regions.map((r) => r.lf));
  w.macro.informality = w.calib.informality0;
  w.macro.poverty = P.poverty0;
  for (const f of w.firms) f.piHat = f.profit;
  Debt.initDebt(w);
  if (fronteras) iniciarFronteras(w);
  if (comercio) { iniciarComercio(w); fl = accounting(w); }
  record(w, fl, true);
  Object.assign(w.policy, policy);
  w.policyHist.push(snapshot(w.policy));
  return w;
}

// Costo de los importados (antes de arancel) que reproduce la penetración de importaciones del año base.
function calibrateImports(w) {
  const pol = w.policy;
  for (const k of SECTOR_KEYS) {
    const S = SECTORS[k];
    if (S.kind !== 'tradable') continue;
    const dom = w.firms.filter((f) => f.sector === k).map((f) => f.c);
    const M = w.sectors[k].M;
    const A = P.demandA / (1 + pol.vat), B = (P.demandA - 1) / M / (1 + pol.vat);
    let lo = 0.3, hi = 3;
    for (let it = 0; it < 40; it++) {
      const k0 = 0.5 * (lo + hi);
      const res = solveCournot(A, B, dom.concat(new Array(S.nForeign).fill(k0 * (1 + pol.tariff))));
      const imp = res.Q > 0 ? sum(res.q.slice(dom.length)) / res.Q : 0;
      if (imp > S.import0) lo = k0; else hi = k0;
    }
    w.calib.K0[k] = 0.5 * (lo + hi);
  }
}

// Parte del gasto que es valor agregado del Estado (salarios de maestros, policías, médicos...).
function govShare(ex) {
  return ex.infra + ex.education + ex.security + ex.enforcement + ex.competition + 0.5 * (ex.health + ex.fire + P.inflexibleSpending);
}

// Prioridad de inversión por región: reparte el gasto regional sin cambiar el total.
function focusWeights(w) {
  const f = w.regions.map((r) => w.policy.focus?.[r.id] ?? 1);
  const norm = sum(w.regions.map((r, i) => r.pop * f[i]));
  return f.map((x) => x / norm);
}

function execSpending(w) {
  const e = {};
  for (const k of SPEND_KEYS) e[k] = w.policy[k] * (k === 'enforcement' || k === 'competition' ? 1 : 1 - w.austerity);
  return e;
}

function snapshot(pol) {
  const s = {};
  for (const k of [...TAX_KEYS, 'minWage']) s[k] = pol[k];
  return s;
}

// ---------------------------------------------------------------- paso trimestral

export function step(w) {
  w.t += 1;
  exogenous(w);
  prepare(w);
  if (w.com) pasoComercio(w);
  clearMarkets(w);
  const fl = accounting(w);
  government(w, fl);
  updateMacro(w, fl);
  updateStrikes(w);
  updateRegions(w, fl);
  if (w.fr) pasoFronteras(w);
  firmDynamics(w);
  updateBarriers(w);
  Debt.defaultDynamics(w);
  Debt.lenderDynamics(w);
  updateApproval(w, fl);
  record(w, fl);
  w.policyHist.push(snapshot(w.policy));
  return w;
}

export function run(w, n) {
  for (let i = 0; i < n; i++) step(w);
  return w;
}

function exogenous(w) {
  const m = w.macro, rng = azarDe(w, COSA.mundo);
  m.prevCommodity = m.commodity;
  m.commodityLog = 0.93 * m.commodityLog + 0.06 * rng.normal();
  m.commodity = Math.exp(m.commodityLog);
  if (m.commodity / m.prevCommodity > 1.15) w.log('externo', `Bonanza: el precio del petróleo y los minerales sube ${Math.round((m.commodity / m.prevCommodity - 1) * 100)}%.`);
  if (m.commodity / m.prevCommodity < 0.87) w.log('externo', `Choque externo: el precio del petróleo y los minerales cae ${Math.round((1 - m.commodity / m.prevCommodity) * 100)}%.`);
  const rfPrev = m.rf;
  m.rf = clamp(w.par.rf0 + 0.92 * (m.rf - w.par.rf0) + 0.0025 * rng.normal(), 0.005, 0.10);
  if (m.rf - rfPrev > 0.005) w.log('externo', 'La Reserva Federal sube tasas: el capital global se encarece.');
}

// Con estudios, el mínimo (se decreta cada año) y el IVA (lo paga el consumo, no la inversión) no cuentan como cambio de reglas, y de la renta y los parafiscales solo cuenta
// lo que va y vuelve: subirlos una vez, o por tramos, deja reglas nuevas y no inestables; lo que cuestan ya está en userCost y en lc (firmCost).
function policyVolatility(w) {
  const h = w.policyHist, i0 = Math.max(1, h.length - 12);
  let ss = 0;
  const vaiven = { corpTax: 0, payrollTax: 0 };
  for (let i = i0; i < h.length; i++) {
    for (const k of TAX_KEYS) {
      const d2 = (h[i][k] - h[i - 1][k]) ** 2;
      if (!w.estudios) ss += d2; else if (k in vaiven) vaiven[k] += d2; else if (k !== 'vat') ss += d2;
    }
    if (!w.estudios) ss += 0.25 * (h[i].minWage - h[i - 1].minWage) ** 2;
  }
  if (w.estudios && h.length > 1) for (const k in vaiven) ss += Math.max(0, vaiven[k] - (h.at(-1)[k] - h[i0 - 1][k]) ** 2);
  return Math.sqrt(ss);
}

function taxShock(w) {
  const h = w.policyHist;
  let s = 0;
  for (let i = Math.max(1, h.length - 4); i < h.length; i++) {
    for (const k of ['corpTax', 'vat', 'payrollTax']) s += Math.max(0, h[i][k] - h[i - 1][k]);
  }
  return s;
}

function prepare(w) {
  const m = w.macro, d = w.debt, pol = w.policy;
  m.policyVol = policyVolatility(w);
  m.taxShock = taxShock(w);
  w.exec = execSpending(w);
  // Pignorar recursos: una vez comprometidos, quedan amarrados 5 años.
  if (pol.pledge && !d.pledged) { d.pledged = true; d.pledgeUntil = w.t + 20; w.log('deuda', 'Se pignoran las regalías como garantía de la deuda.'); }
  if (!pol.pledge && d.pledged && w.t >= d.pledgeUntil && d.status === 'normal') d.pledged = false;
  if (w.estudios) w.rinde = sum(w.regions.map((r) => r.pop * rindeRegion(w, r)));
  const spread = d.status === 'normal' ? d.spread : 0.15;
  for (const r of w.regions) {
    r.rcap = m.rf + P.cap.spreadPass * spread + P.cap.policyVol * m.policyVol + P.cap.security * (1 - r.sec) + m.creditCrunch;
  }
  for (const f of w.firms) f.c = firmCost(w, f);
}

function nationalDemand(w) {
  return sum(w.regions.map((r) => r.d * r.income0)) / sum(w.regions.map((r) => r.income0));
}

function setOutput(w, f, price, q, g) {
  f.price = price;
  f.q = q;
  f.sales = price * q;
  f.profit = (price - f.c) * q - w.sectors[f.sector].fixed * g;
}

// Mercados: Cournot nacional con importaciones (transables), Cournot regional (servicios),
// tomadores de precio (minería).
function clearMarkets(w) {
  const pol = w.policy, m = w.macro, g = growthFactor(w), vatF = 1 + pol.vat, iva0 = DEFAULT_POLICY.vat;
  // Lo que el IVA le quita al precio del productor. TRAMPA: con 1 + vat en todas las ventas, el productor paga el doble de lo que se recauda, porque el IVA solo se cobra en el consumo final (consShare).
  const cuna = w.estudios ? 1 + iva0 + P.consShare * (pol.vat - iva0) : vatF;
  const bySector = Object.fromEntries(SECTOR_KEYS.map((k) => [k, []]));
  for (const f of w.firms) bySector[f.sector].push(f);
  const dNat = nationalDemand(w);
  // Con fronteras, el tamaño del mercado sigue a la población y el importado compite con contrabando. Sin ellas los tres factores son 1.
  const F = P.fronteras, pobNat = w.fr ? w.fr.pob ** F.mercado : 1, contra = w.fr ? efectoContrabando(w).costo : 1;
  const pobReg = (r) => (w.fr ? r.N ** F.mercado * (1 - F.cierre.servicios * r.cierre) : 1);
  // Lo que pagan de más los hogares porque un arancel subió: la diferencia entre este precio y el que saldría con los aranceles del año base.
  const pagaDeMas = (k, A, B, costs, res, n, nF) => { if (w.com) w.com.sobrecosto += P.consShare * vatF * res.Q * (res.P - solveCournot(A, B, costosDeAntes(w, k, costs, n, nF)).P); };
  if (w.com) w.com.sobrecosto = 0;
  w.markets = {};
  for (const k of SECTOR_KEYS) {
    const S = SECTORS[k], sec = w.sectors[k], list = bySector[k];
    sec.n = list.length;
    if (S.kind === 'tradable') {
      const rel = w.relocated.filter((f) => f.sector === k);
      // Con comercio, el importado paga según de dónde viene y lo nacional vende afuera más o menos que en el año base (h = 1).
      const cF = w.calib.K0[k] * m.fxReal * (w.com ? w.com.precio[k] : 1 + pol.tariff) * contra, h = w.com?.empresa[k];
      const relC = rel.map((f) => (neighborCost(w, f) * m.fxReal * (1 + (w.com ? arancelMudada(w, k) : pol.tariff))) / (1 - NEIGHBOR.transport));
      const costs = list.map((f) => f.c).concat(new Array(S.nForeign).fill(cF), relC);
      const M = sec.M * g * dNat * pobNat;
      const A = P.demandA / cuna, B = (P.demandA - 1) / M / cuna;
      const res = solveCournot(A, B, costs);
      pagaDeMas(k, A, B, costs, res, list.length, S.nForeign);
      list.forEach((f, i) => setOutput(w, f, res.P, h ? res.q[i] * h[f.region] : res.q[i], g));
      rel.forEach((f, i) => { f.q = res.q[list.length + S.nForeign + i]; f.price = res.P; });
      let impQ = 0, impBill = 0;
      for (let j = list.length; j < costs.length; j++) { impQ += res.q[j]; impBill += res.q[j] * (j < list.length + S.nForeign ? costs[j] / contra : costs[j]); }  // el arancel se cobra sobre el precio legal, sin la rebaja del contrabando
      sec.importQ = impQ;
      sec.importBill = impBill;
      sec.price = res.P;
      sec.importShare = res.Q > 0 ? impQ / res.Q : 0;
      sec.hhi = res.Q > 0 ? sum(res.q.map((q) => (q / res.Q) ** 2)) * 10000 : 10000;
      w.markets[k] = { A, B, costs, h };
    } else if (S.kind === 'local') {
      let hhiW = 0, Qtot = 0, pq = 0;
      for (const r of w.regions) {
        const loc = list.filter((f) => f.region === r.idx);
        const M = r.Mserv * g * r.d * pobReg(r) * (rindeRegion(w, r) / w.rinde);
        const A = P.demandA / cuna, B = (P.demandA - 1) / M / cuna;
        const costs = loc.map((f) => f.c);
        const res = solveCournot(A, B, costs);
        pagaDeMas(k, A, B, costs, res, loc.length, 0);
        loc.forEach((f, i) => setOutput(w, f, res.P, res.q[i], g));
        if (res.Q > 0) {
          hhiW += sum(res.q.map((q) => (q / res.Q) ** 2)) * 10000 * res.Q;
          Qtot += res.Q;
          pq += res.P * res.Q;
        }
        w.markets[`${k}:${r.idx}`] = { A, B, costs };
      }
      sec.hhi = Qtot > 0 ? hhiW / Qtot : 10000;
      sec.price = Qtot > 0 ? pq / Qtot : 0;
      sec.importShare = 0; sec.importQ = 0; sec.importBill = 0;
    } else {
      const Ps = m.commodity * m.fxReal;
      for (const f of list) setOutput(w, f, Ps, f.c < Ps ? f.cap : 0, g);
      const Q = sum(list.map((f) => f.q));
      sec.price = Ps;
      sec.hhi = Q > 0 ? sum(list.map((f) => (f.q / Q) ** 2)) * 10000 : 10000;
      sec.importShare = 0; sec.importQ = 0; sec.importBill = 0;
    }
    let rent = 0, rev = 0;
    for (const f of list) { rent += (f.price - f.c) * f.q; rev += f.price * f.q; }
    sec.lerner = rev > 0 ? rent / rev : 0;
  }
}

// Cuentas del trimestre: salarios, empleo, impuestos y valor agregado (en términos reales).
function accounting(w) {
  const pol = w.policy, m = w.macro, R = w.regions.length, ex = w.exec;
  const z = () => new Array(R).fill(0);
  const fl = { corp: 0, vat: 0, payroll: 0, royalty: 0, tariff: 0, other: 0, privVA: 0, jobs: z(), infJobs: z(), wages: z(), profitsHH: z(), pubJobs: z(), pubWages: z(), transfers: z(), sectorVA: {} };
  for (const f of w.firms) {
    const S = SECTORS[f.sector], r = w.regions[f.region];
    const wageMkt = S.lambda * f.base * f.q;
    const formal = (1 - f.e) * f.mw * wageMkt;
    fl.payroll += pol.payrollTax * formal;
    fl.wages[f.region] += formal * (1 + P.nonWageCost) + f.e * wageMkt;
    const jobs = wageMkt / marketWage(r);
    fl.jobs[f.region] += jobs;
    fl.infJobs[f.region] += f.e * jobs;
    const corp = pol.corpTax * (1 - f.e) * (1 - profitShifting(pol, S)) * Math.max(0, f.profit);
    const roy = S.kind === 'commodity' ? pol.royalty * f.sales : 0;
    fl.corp += corp;
    fl.royalty += roy;
    if (S.kind !== 'commodity') fl.vat += pol.vat * f.sales * (1 - f.e) * P.consShare;
    fl.profitsHH[f.region] += 0.5 * Math.max(0, f.profit - corp - roy);
    const va = f.sales * S.va;
    fl.privVA += va;
    fl.sectorVA[f.sector] = (fl.sectorVA[f.sector] || 0) + va;
  }
  const aduana = w.fr ? efectoContrabando(w).aduana : 1;  // lo que el contrabando deja recaudar en la frontera
  for (const k of SECTOR_KEYS) {
    const sec = w.sectors[k];
    if (SECTORS[k].kind !== 'tradable') continue;
    fl.tariff += (w.com ? w.com.recauda[k] : pol.tariff / (1 + pol.tariff)) * sec.importBill * aduana;
    fl.vat += pol.vat * sec.price * sec.importQ * P.consShare * aduana;
  }
  fl.govVA = govShare(ex) * m.gdpTrendReal;
  fl.gdpReal = fl.privVA + fl.govVA;
  w.regions.forEach((r, i) => {
    fl.pubWages[i] = fl.govVA * 0.6 * r.pop;
    fl.pubJobs[i] = fl.pubWages[i] / marketWage(r);
    fl.transfers[i] = ex.transfers * m.gdpTrendReal * r.pop;
  });
  const jobs = sum(fl.jobs);
  fl.informality = jobs > 0 ? sum(fl.infJobs) / jobs : 0;
  fl.other = w.calib.otherRev * fl.gdpReal * ((1 - fl.informality) / w.calib.formal0);
  fl.taxReal = fl.corp + fl.vat + fl.payroll + fl.royalty + fl.tariff + fl.other;
  return fl;
}

// Presupuesto del gobierno y financiamiento.
function government(w, fl) {
  const m = w.macro, d = w.debt, pol = w.policy, ex = w.exec, cpi = m.cpi;
  const gdpN = fl.gdpReal * cpi, trendN = m.gdpTrendReal * cpi;
  const seized = d.pledged && d.status !== 'normal' ? fl.royalty : 0;
  const revenue = (fl.taxReal - seized) * cpi;
  const settle = w.settlement * trendN;
  w.settlement = 0;
  const disc = (ex.transfers + ex.infra + ex.education + ex.security + ex.health + ex.fire) * trendN + settle;
  const fixedSp = (ex.enforcement + ex.competition + P.inflexibleSpending + (w.fr ? w.fr.costo : 0)) * trendN;
  const monet = pol.monetization * trendN;
  let interest = Debt.interestDue(w);
  let netNeed = disc + fixedSp + interest - revenue - monet;
  const q = Debt.quote(w, netNeed);
  let bridged = 0;
  if (q.shortfall > 0 && d.status === 'normal' && q.shortfall > 0.4 * disc) {
    // Antes del default, el multilateral presta de emergencia unos trimestres (como la línea flexible del FMI).
    // Lo que no alcance a cubrir se recorta (hasta 40% del gasto discrecional); si ni así alcanza, default.
    const room = Math.max(0, P.bridge.max * 4 * trendN - d.bridge);
    if (d.bridgeQ < P.bridge.quarters && q.shortfall - room <= 0.4 * disc) {
      bridged = Math.min(q.shortfall, room);
      d.multi += bridged / m.fx;
      d.bridge += bridged;
      d.bridgeQ += 1;
      q.shortfall -= bridged;
      const left = Math.floor(P.bridge.quarters - d.bridgeQ);
      w.log('crisis', `Los mercados se cierran: el multilateral presta de emergencia ${(100 * bridged / (4 * trendN)).toFixed(1)}% del PIB. ${left > 0 ? `Queda ${left} trimestre de puente` : 'Era el último trimestre de puente'} para cerrar el déficit.`);
    } else {
      Debt.declareDefault(w, d.bridgeQ > 0 ? 'se acabó el puente del multilateral y nadie refinancia la deuda.' : 'nadie quiere refinanciar la deuda (crisis de rollover).');
      interest = Debt.interestDue(w);
      netNeed = disc + fixedSp + interest - revenue - monet;
    }
  } else if (d.status === 'normal' && q.shortfall === 0) {
    d.bridgeQ = Math.max(0, d.bridgeQ - P.bridge.regen);
  }
  let cut = 0, forced = 0;
  if (d.status === 'normal') {
    cut = Math.min(q.shortfall, 0.4 * disc);
    Debt.issue(w, netNeed - cut - bridged, q);
  } else {
    const need = Math.max(0, netNeed);
    cut = Math.min(need, 0.4 * disc);
    forced = need - cut;
    if (d.status === 'holdouts') Debt.issue(w, netNeed, q);
  }
  const aust = disc > 0 ? cut / disc : 0;
  if (aust > 0.02) w.log('fiscal', `Recorte de emergencia del ${Math.round(aust * 100)}% del gasto discrecional: no alcanza el financiamiento.`);
  if (forced > 0.002 * gdpN) w.log('fiscal', 'El banco central imprime dinero para pagar lo que el mercado no financia.');
  w.austerity = Math.max(w.austerity * 0.5, aust);
  if (aust > 0) for (const k of ['transfers', 'infra', 'education', 'security', 'health', 'fire']) ex[k] *= 1 - aust;
  fl.cpi = cpi;
  fl.gdpN = gdpN;
  fl.revenue = revenue;
  fl.spending = disc - cut + fixedSp;
  fl.interest = interest;
  fl.monet = monet + forced;
  fl.seized = seized * cpi;
  fl.deficit = fl.spending + interest - revenue;
  m.monetQ = fl.monet / gdpN;
  m.deficitGDP = 0.75 * m.deficitGDP + 0.25 * (fl.deficit / gdpN);
}

function updateMacro(w, fl) {
  const m = w.macro, rng = azarDe(w, COSA.precios), d = w.debt;
  const piT = P.inflTargetA / 4;
  const dNat = nationalDemand(w);
  m.inflQ = clamp(piT + 0.4 * (m.inflQ - piT) + 1.0 * m.monetQ + 0.25 * m.lastDep + 0.08 * (dNat - 1) + 0.002 * rng.normal()
    + (w.com ? P.comercio.traspaso * Math.log(w.com.caro / w.com.caroPrev) : 0), -0.005, 0.6);
  m.cpi *= 1 + m.inflQ;
  m.inflHist.push(m.inflQ);
  if (m.inflHist.length > 4) m.inflHist.shift();
  m.inflA = m.inflHist.reduce((a, x) => a * (1 + x), 1) - 1;
  const s = d.status === 'normal' ? d.spread : 0.25;
  const dep = (m.inflQ - P.worldInflQ) + 0.6 * (s - m.prevSpread)
    - 0.25 * (Math.log(m.commodity) - Math.log(m.prevCommodity))
    + 0.4 * m.monetQ + m.fxShockNext - 0.05 * Math.log(m.fxReal) + 0.012 * rng.normal()
    - (w.fr ? P.fronteras.cambio * (w.fr.dolares - w.fr.dolaresPrev) : 0)
    - (w.com ? P.comercio.cambio * (w.com.dolares - w.com.dolaresPrev) : 0);
  m.fxShockNext = 0;
  m.prevSpread = s;
  m.fx *= Math.exp(dep);
  m.worldCpi *= 1 + P.worldInflQ;
  m.fxReal = (m.fx * m.worldCpi) / m.cpi;
  m.lastDep = dep;
  m.realWage = clamp(m.realWage + 0.15 * (1 - m.realWage) - 0.5 * (m.inflQ - piT), 0.5, 1.1);
  m.inflExpA = 0.7 * m.inflExpA + 0.3 * m.inflA;
  m.creditCrunch *= 0.85;
  m.gdpReal = fl.gdpReal;
  m.gdpTrendReal = 0.7 * m.gdpTrendReal * (1 + w.par.gM) + 0.3 * fl.gdpReal;
  m.gdpHist.push(fl.gdpReal);
  if (m.gdpHist.length > 8) m.gdpHist.shift();
}

function updateRegions(w, fl, calibrating = false) {
  const m = w.macro, ex = w.exec, g = growthFactor(w), a = focusWeights(w);
  const income = (r, i) => (fl.wages[i] + fl.pubWages[i]) * m.realWage + fl.transfers[i] + fl.profitsHH[i] + (w.fr ? ingresoFronteras(w, r) * m.gdpTrendReal : 0) - (w.com ? w.com.sobrecosto * r.pop : 0);
  const natRatio = sum(w.regions.map(income)) / sum(w.regions.map((r) => r.yTrend));
  w.regions.forEach((r, i) => {
    // Quien no consigue empleo en una empresa o en el Estado: una parte se rebusca
    // (informalidad de subsistencia) y el resto queda desempleado.
    const jobs = (fl.jobs[i] + fl.pubJobs[i]) * w.calib.laborScale[i];
    r.lf = r.lfShare * sum(w.regions.map((x) => x.pop)) * (1 + w.par.gLF) ** w.t * (w.fr ? r.N : 1);
    const out = clamp(1 - jobs / r.lf, 0, 0.9);
    const sub = r.subsistence ?? P.subsistence; // propia de la región solo con informalidad de ancla
    r.u = clamp((1 - sub) * out, 0.02, 0.5);
    const firmJobs = fl.jobs[i] * w.calib.laborScale[i];
    r.informality = (fl.infJobs[i] * w.calib.laborScale[i] + sub * out * r.lf) / Math.max(1e-9, firmJobs + sub * out * r.lf);
    r.income = income(r, i);
    if (calibrating) { r.income0 = r.income; r.yTrend = r.income; return; }
    // Demanda keynesiana transitoria: responde al ingreso frente a su tendencia, no al nivel.
    r.yTrend = (1 - P.trendSpeed) * r.yTrend * (1 + w.par.gM) + P.trendSpeed * r.income;
    const ratio = 0.5 * (r.income / r.yTrend) + 0.5 * natRatio;
    r.d = clamp(0.8 * r.d + 0.2 * (1 + P.incomeElasticity * (ratio - 1)), 0.6, 1.4);
    // Los bienes públicos se acercan lentamente a lo que el gasto (y su reparto regional) puede sostener.
    const reach = (k) => Math.sqrt((ex[k] * a[i]) / P.spendRef[k]);
    r.infra += P.infraSpeed * (r.infra0 * reach('infra') - r.infra);
    if (w.fr) r.gEdu = (ex.education * a[i]) / P.spendRef.education;  // el capital humano lo lleva la escolaridad (src/fronteras.js)
    else r.hc += P.hcSpeed * (r.hc0 * reach('education') - r.hc);
    r.sec = clamp(r.sec + P.secSpeed * (r.sec0 * reach('security') - r.sec), 0.05, 1.2);
    r.health = clamp(r.health + P.healthSpeed * (r.health0 * reach('health') - r.health), 0.05, 1.3);
    r.fire = clamp(r.fire + P.fireSpeed * (reach('fire') - r.fire), 0.02, 1.6);
    // Crimen: sube con desempleo y pobreza, baja con policía y justicia.
    const C = P.crime;
    const crimeT = r.crimeBase * (r.u / r.u0) ** C.eU * (m.poverty / P.poverty0) ** C.ePov * (r.sec0 / r.sec) ** C.eSec * (w.fr ? r.armados ** P.fronteras.violencia.crimen : 1);
    const before = r.crime;
    r.crime = clamp(r.crime + C.speed * (crimeT - r.crime), 0.05, 3);
    if (r.crime > 1.25 * r.crimeBase && before <= 1.25 * r.crimeBase) w.log('social', `Ola de robos y extorsión en ${r.name}: producir allí sale más caro.`);
    // Epidemias: más probables donde el sistema de salud está débil.
    r.sick *= P.epidemic.decay;
    if (azarDe(w, COSA.salud, i).next() < P.epidemic.p0 * (r.health0 / r.health) ** 3) {
      r.sick += P.epidemic.hit;
      w.log('social', `Brote epidémico en ${r.name}: hospitales saturados y trabajadores enfermos.`);
    }
  });
  if (!calibrating) {
    // Migración interna lenta hacia regiones con menos desempleo.
    const uNat = sum(w.regions.map((r) => r.u * r.lf)) / sum(w.regions.map((r) => r.lf));
    for (const r of w.regions) r.lfShare *= 1 + P.migration * (uNat - r.u);
    const tot = sum(w.regions.map((r) => r.lfShare));
    for (const r of w.regions) r.lfShare /= tot;
  }
  w.regions.forEach((r) => { r.firms = 0; });
  for (const f of w.firms) w.regions[f.region].firms++;
}

// Entrada, salida, informalidad, productividad y relocalización de empresas.
function firmDynamics(w) {
  const flow = (w.flow = { entries: 0, exits: 0, relocations: 0, fires: 0 });
  const relocBySector = {};
  for (const k of SECTOR_KEYS) Object.assign(w.sectors[k], { entries: 0, exits: 0, relocs: 0 });
  const keep = [];
  for (const f of w.firms) {
    const S = SECTORS[f.sector], r = w.regions[f.region], sec = w.sectors[f.sector], rng = azarDe(w, COSA.empresa, f.id);
    f.age++;
    f.piHat = 0.6 * f.piHat + 0.4 * f.profit;
    f.lossStreak = f.piHat < 0 ? f.lossStreak + 1 : 0;
    const margin = f.sales > 0 ? f.profit / f.sales : 0;
    f.e += 0.5 * (chooseInformality(w, f, margin) - f.e);
    if (S.kind === 'commodity') f.cap *= 1 - P.depletion;
    f.A *= Math.exp(w.par.gA * P.growthHc * (r.hc - 0.85) + w.par.gA * P.growthInfra * (r.infra - 0.8) + 0.006 * rng.normal());
    if (f.lossStreak >= P.exitStreak || rng.next() < P.firmDeath) { sec.exits++; flow.exits++; continue; }
    // Incendios: sin bomberos suficientes, una empresa puede perderlo todo.
    if (rng.next() < Math.min(P.fireRisk.max, P.fireRisk.p0 / r.fire ** 2)) {
      sec.exits++; flow.exits++; flow.fires++;
      w.fireEvents.push({ t: w.t, id: f.id, region: f.region, sector: f.sector });
      w.log('social', `Incendio en ${r.name}: una empresa de ${SECTORS[f.sector].name.toLowerCase()} queda destruida.`);
      continue;
    }
    if (S.kind === 'tradable' && rng.next() < relocationProb(w, f)) {
      sec.relocs++;
      flow.relocations++;
      relocBySector[f.sector] = (relocBySector[f.sector] || 0) + 1;
      w.relocated.push(f);
      continue;
    }
    keep.push(f);
  }
  w.firms = keep;
  w.relocated = w.relocated.filter((f) => azarDe(w, COSA.afuera, f.id).next() > 0.02);
  for (const [k, n] of Object.entries(relocBySector)) {
    w.log('empresas', `${n} empresa${n > 1 ? 's' : ''} de ${SECTORS[k].name.toLowerCase()} se ${n > 1 ? 'fueron' : 'fue'} al ${'país vecino'}.`);
  }
  entry(w);
  w.totals.entries += flow.entries;
  w.totals.exits += flow.exits;
  w.totals.relocations += flow.relocations;
  w.totals.fires += flow.fires;
  w.fireEvents = w.fireEvents.filter((e) => w.t - e.t < 8);
}

// Entrantes potenciales: entran si el valor esperado después de entrar supera la barrera.
function entry(w) {
  const m = w.macro, pol = w.policy, g = growthFactor(w);
  for (const [nk, k] of SECTOR_KEYS.entries()) {
    const S = SECTORS[k], sec = w.sectors[k];
    const logA = w.calib.logA0[k] + w.par.gA * P.frontierGrowth * w.t;
    const mult = 1 + 2 * pol.regulation + sec.barrier;
    const F = S.entryCost * sec.sTypical * g * mult;
    sec.entryBarrier = S.entryCost * mult;
    const tries = [], rng = azarDe(w, COSA.entrada, nk);
    if (S.kind === 'local') {
      for (const r of w.regions) {
        const n = rng.poisson(S.entryRate * (0.4 + 3 * r.pop));
        for (let i = 0; i < n; i++) tries.push(r.idx);
      }
    } else {
      const n = rng.poisson(S.kind === 'commodity' ? S.entryRate * m.commodity : S.entryRate);
      for (let i = 0; i < n; i++) tries.push(rng.pick(w.regions.map(LOCATION[k])));
    }
    for (const [n, ri] of tries.entries()) {
      const suya = azarDe(w, COSA.nueva, nk * 1000 + n), f = newFirm(w, k, ri, Math.exp(logA - 0.02 + P.entrantSigma * suya.normal()));
      if (S.kind === 'commodity') f.cap = sec.capTypical * Math.sqrt(g) * Math.exp(0.3 * suya.normal());
      f.e = chooseInformality(w, f, 0.06);
      f.c = firmCost(w, f);
      let pi, mk = null;
      if (S.kind === 'commodity') {
        pi = Math.max(0, m.commodity * m.fxReal - f.c) * f.cap - sec.fixed * g;
      } else {
        mk = w.markets[S.kind === 'local' ? `${k}:${ri}` : k];
        if (!mk) continue;
        const res = solveCournot(mk.A, mk.B, mk.costs.concat([f.c]));
        pi = (res.P - f.c) * res.q[res.q.length - 1] * (mk.h ? mk.h[ri] : 1) - sec.fixed * g;
      }
      const V = (pi * (1 - pol.corpTax * (1 - f.e))) / (w.regions[ri].rcap / 4 + 0.02);
      if (V > F) {
        f.piHat = pi;
        w.firms.push(f);
        sec.entries++;
        w.flow.entries++;
        if (mk) mk.costs.push(f.c);
      }
    }
  }
}

// Captura regulatoria: los sectores con márgenes altos presionan por más barreras.
function updateBarriers(w) {
  const comp = w.exec.competition;
  const eff = comp / (comp + 0.0005);
  for (const k of SECTOR_KEYS) {
    if (k === 'mineria') continue;
    const sec = w.sectors[k];
    sec.barrier = clamp(sec.barrier * (1 - P.lobby.decay) + P.lobby.gain * Math.max(0, sec.lerner - P.lobby.threshold) * (1 - eff), 0, 3);
  }
}

// Huelgas: el malestar acumulado (salario real que cae, inflación, recortes, impuestos nuevos)
// puede convertirse en un paro que encarece toda la producción hasta que se negocia o se agota.
function updateStrikes(w) {
  const m = w.macro, S = P.strike;
  const g = 8 * Math.max(0, 1 - m.realWage) + 5 * Math.max(0, m.inflA - 0.05) + 4 * w.austerity
    + 3 * Math.max(0, 0.4 - m.approval) + 3 * m.taxShock;
  m.grievance = 0.6 * m.grievance + 0.4 * g;
  if (m.strike > 0.005) {
    m.strike *= S.decay;
    if (m.strike <= 0.005) { m.strike = 0; w.log('social', `Se levanta el ${m.strikeKind}.`); }
    return;
  }
  m.strike = 0;
  if (azarDe(w, COSA.huelga).next() < S.pmax * sigmoid((m.grievance - S.mid) / S.width)) {
    m.strike = 0.04 + 0.04 * Math.min(1, m.grievance);
    m.strikeKind = w.austerity > 0.1 ? 'paro de maestros y trabajadores de la salud'
      : m.taxShock > 0.03 ? 'paro camionero contra los impuestos nuevos'
      : m.grievance > 1 ? 'paro nacional' : 'paro sindical';
    w.log('social', `Empieza un ${m.strikeKind}: la producción se encarece ${Math.round(m.strike * 100)}%.`);
  }
}

function updateApproval(w, fl) {
  const m = w.macro, ex = w.exec, d = w.debt;
  const lf = sum(w.regions.map((r) => r.lf));
  m.uNat = sum(w.regions.map((r) => r.u * r.lf)) / lf;
  const h = m.gdpHist;
  m.growthYoY = h.length >= 5 ? fl.gdpReal / h[h.length - 5] - 1 : 0;
  m.informality = sum(w.regions.map((r) => r.informality * r.lf)) / lf;
  // Pobreza monetaria: sube con desempleo, informalidad e inflación; baja con transferencias.
  m.poverty = clamp(P.poverty0 + 0.9 * (m.uNat - P.targetUnemployment) + 0.4 * (m.informality - w.calib.informality0)
    + 0.3 * Math.max(0, m.inflA - 0.04) - 2.5 * (ex.transfers - 0.07) - 0.5 * (m.realWage - 1)
    - 1.0 * (ex.health - 0.03) + 0.5 * sum(w.regions.map((r) => r.sick * r.pop)) + (w.fr ? P.fronteras.desplazados.pobreza * w.fr.transicion : 0), 0.05, 0.8);
  m.crimeIdx = sum(w.regions.map((r) => r.crime * r.pop)) / sum(w.regions.map((r) => r.crimeBase * r.pop));
  // Cada parte con su nombre, para que la pantalla pueda decir de dónde sale la aprobación. INV: se suman en este orden; otro orden cambia el último decimal y con él toda la partida.
  m.porque = {
    empleo: -10 * (m.uNat - P.targetUnemployment), pobreza: -6 * (m.poverty - P.poverty0), precios: -5 * (m.inflA - 0.04), crecimiento: 4 * (m.growthYoY - 0.025),
    subsidios: 4 * (ex.transfers - 0.07), gasto: 3 * (ex.infra + ex.education + ex.security - 0.09), salud: 4 * (ex.health - 0.03),
    crimen: -1.0 * (m.crimeIdx - 1), paro: -4 * m.strike, impuestos: -5 * m.taxShock, recorte: -4 * w.austerity, deuda: d.status === 'default' ? -0.6 : 0,
  };
  if (w.fr) m.porque.fronteras = aprobacionFronteras(w);
  const x = sum(Object.values(m.porque));
  const target = 0.45 + 0.33 * Math.tanh(x);
  m.approval = clamp(0.75 * m.approval + 0.25 * target, 0.02, 0.98);
  m.lowStreak = m.approval < 0.25 || m.poverty > P.poverty0 + 0.1 ? m.lowStreak + 1 : 0;
  if (m.lowStreak >= 2 && w.outcome.estallido == null) {
    w.outcome.estallido = w.t;
    w.log('politica', m.approval < 0.25
      ? 'ESTALLIDO SOCIAL: la aprobación lleva meses por debajo de 25%.'
      : `ESTALLIDO SOCIAL: la pobreza llega a ${Math.round(m.poverty * 100)}%.`);
  }
  if (w.t % P.electionEvery === 0) {
    if (m.approval < 0.4) {
      if (w.outcome.lostElection == null) w.outcome.lostElection = w.t;
      w.log('politica', `Elecciones: tu coalición pierde con ${Math.round(m.approval * 100)}% de aprobación.`);
    } else {
      w.log('politica', `Elecciones: tu coalición gana con ${Math.round(m.approval * 100)}% de aprobación.`);
    }
  }
}

function record(w, fl, initial = false) {
  const m = w.macro, d = w.debt;
  const gdpN = fl.gdpN ?? fl.gdpReal * m.cpi;
  const gdpR = fl.gdpReal;
  const prev = w.hist[w.hist.length - 1];
  const row = {
    t: w.t,
    gdp: 4 * gdpR * w.calib.display,
    growth: m.growthYoY,
    u: m.uNat,
    informality: initial ? w.calib.informality0 : m.informality,
    poverty: initial ? P.poverty0 : m.poverty,
    inflation: m.inflA,
    fx: m.fx,
    debtGDP: Debt.totalDebt(w) / (4 * gdpN),
    spread: d.status === 'normal' ? d.spread : null,
    pDefault: d.pConsensus,
    cushion: d.cushion,
    cushionDown: d.cushionDown,
    bridgeQ: d.bridgeQ,
    grievance: m.grievance,
    rating: d.rating,
    status: d.status,
    revenue: initial ? fl.taxReal / gdpR : fl.revenue / gdpN,
    corp: fl.corp / gdpR, vat: fl.vat / gdpR, payroll: fl.payroll / gdpR, royalty: fl.royalty / gdpR, tariff: fl.tariff / gdpR, other: fl.other / gdpR,
    spending: initial ? null : fl.spending / gdpN,
    interest: initial ? null : fl.interest / gdpN,
    deficit: initial ? null : fl.deficit / gdpN,
    primaryBalance: initial ? w.calib.pb0 : (fl.revenue - fl.spending) / gdpN,
    monet: initial ? 0 : fl.monet / gdpN,
    approval: m.approval,
    firms: w.firms.length,
    bySector: Object.fromEntries(SECTOR_KEYS.map((k) => [k, w.sectors[k].n])),
    entries: w.flow.entries, exits: w.flow.exits, relocations: w.flow.relocations,
    relocatedTotal: w.totals.relocations,
    lerner: Object.fromEntries(SECTOR_KEYS.map((k) => [k, w.sectors[k].lerner])),
    hhi: Object.fromEntries(SECTOR_KEYS.map((k) => [k, w.sectors[k].hhi])),
    barrier: Object.fromEntries(SECTOR_KEYS.map((k) => [k, w.sectors[k].entryBarrier])),
    importShare: Object.fromEntries(SECTOR_KEYS.map((k) => [k, w.sectors[k].importShare])),
    lenders: lenderSummary(w),
    commodity: m.commodity,
    rcap: sum(w.regions.map((r) => r.rcap * r.pop)),
    policyVol: m.policyVol,
    austerity: w.austerity,
    crime: m.crimeIdx ?? 1,
    strike: m.strike,
    fires: w.flow.fires ?? 0,
    sick: sum(w.regions.map((r) => r.sick * r.pop)),
  };
  if (w.fr) row.fr = filaFronteras(w);
  if (w.com) row.com = filaComercio(w);
  if (prev && prev.rating !== row.rating && row.rating !== 'D') {
    const order = ['A-', 'BBB', 'BB+', 'BB-', 'B', 'CCC', 'CC', 'D'];
    const down = order.indexOf(row.rating) > order.indexOf(prev.rating);
    w.log('deuda', `Calificadoras ${down ? 'rebajan' : 'suben'} la nota soberana: ${prev.rating} → ${row.rating}.`);
  }
  w.hist.push(row);
}

function lenderSummary(w) {
  const out = {};
  for (const L of w.lenders) {
    const o = (out[L.type] ||= { share: 0, n: 0 });
    o.share += L.h;
    o.n += 1;
  }
  return out;
}

// ---------------------------------------------------------------- acciones del jugador

export function setPolicy(w, patch) {
  Object.assign(w.policy, patch);
}

export const actions = {
  defaultNow: (w) => Debt.declareDefault(w, 'el gobierno decide dejar de pagar.'),
  restructure: (w, haircut) => Debt.restructure(w, haircut),
  settleHoldouts: (w) => Debt.settleHoldouts(w),
  // Negociar con los sindicatos: se levanta el paro a cambio de un pago único y un alza del mínimo.
  negotiateStrike: (w) => {
    if (w.macro.strike <= 0) return false;
    w.settlement += P.strike.settle;
    w.policy.minWage = Math.min(1.3, w.policy.minWage + 0.02);
    w.macro.realWage = Math.min(1.1, w.macro.realWage + 0.02);
    w.macro.strike = 0;
    w.macro.grievance *= 0.3;
    w.log('social', `Acuerdo con los sindicatos: se levanta el ${w.macro.strikeKind} (pago único y +2% al salario mínimo).`);
    return true;
  },
};

export { Debt };
