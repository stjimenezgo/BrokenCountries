// Reglas de la mesa: varias personas en una sola Colombia, una por región, y una de ellas en la presidencia.
// Sin DOM ni reloj: lo usan la interfaz (mesa.js) y las pruebas (tools/mesa.prueba.js).
// INV: no toca el motor. Entra por tres puertas que ya existían: w.policy, w.settlement (pago único como fracción del PIB del
// trimestre; negativo = plata que entra) y los índices de cada región, que se recalculan después de cada step (repartir).
import { createWorld, step, Debt } from '../model.js';
import { DEFAULT_POLICY, P } from '../config.js';
import { makeRng } from '../rng.js';

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const suma = (a) => a.reduce((s, x) => s + x, 0);

// ------------------------------------------------------------ supuestos

// Renglones que reparte cada gobernación. `base` = fracción del PIB que hoy se gasta (suma = REGIONES0). Los que tienen `stock` son
// índices del motor; agua, cultura y alimentos son índices nuevos de la mesa. `ref` es el gasto con el que el índice no se mueve.
export const RENGLONES = [
  { k: 'salud', nombre: 'Salud', icono: 'salud', base: 0.030, stock: 'health', vel: P.healthSpeed, que: 'Hospitales y prevención de epidemias' },
  { k: 'educacion', nombre: 'Educación', icono: 'educacion', base: 0.045, stock: 'hc', vel: P.hcSpeed, que: 'Más cupos, menos crimen; rinde en años' },
  { k: 'infra', nombre: 'Vías y obras', icono: 'via', base: 0.025, stock: 'infra', vel: P.infraSpeed, que: 'Dan trabajo ya y atraen empresas' },
  { k: 'policia', nombre: 'Policía', icono: 'sirena', base: 0.012, stock: 'sec', vel: P.secSpeed, que: 'Baja el crimen' },
  { k: 'agua', nombre: 'Agua y ambiente', icono: 'globo', base: 0.005, que: 'Agua potable y aire limpio' },
  { k: 'cultura', nombre: 'Cultura y deporte', icono: 'sol', base: 0.004, que: 'Parques, deporte, arte y tiempo libre' },
  { k: 'alimentos', nombre: 'Alimentación', icono: 'agro', base: 0.007, que: 'Comida nutritiva para quien no alcanza' },
  { k: 'empleo', nombre: 'Empleo', icono: 'trabajo', base: 0.006, que: 'Trabajo directo en la región' },
];
const BASE = Object.fromEntries(RENGLONES.map((r) => [r.k, r.base]));
export const REGIONES0 = suma(RENGLONES.map((r) => r.base));
// Lo que cada ficha hace con el renglón. Dos fichas = como hoy. La plata de la región no cambia: lo que sube uno lo ceden los demás.
export const FICHAS = 16;
export const FICHAS_MAX = 5;
const PESO_FICHA = [0.5, 0.75, 1, 1.3, 1.65, 2.05];
// Los renglones baratos rinden menos por cada peso de más: sin esto convenía abandonar salud y educación para llenar agua y cultura.
const RINDE = 0.3;

// Fuerza pública y justicia: las decide la presidencia. El ejército es la parte nacional de «security» del motor.
export const EJERCITO0 = P.spendRef.security - BASE.policia;
export const INTELIGENCIA0 = 0.0005;
export const JUSTICIA0 = 0.003;
// Renglones que el motor no conoce: lo que se gasta en ellos al arrancar ya está en el gasto fijo; a w.settlement solo va la diferencia.
const NUEVOS = ['agua', 'cultura', 'alimentos', 'empleo'];

// Arranque de cada región en lo que el motor no trae (estilizado, como REGIONS en config.js: son supuestos, no estadísticas).
export const REGION0 = {
  caribe: { agua: 0.62, cultura: 0.75, alimentos: 0.75, pobreza: 0.43, control: 62, bien: 'el puerto del Caribe' },
  antioquia: { agua: 0.90, cultura: 0.90, alimentos: 0.95, pobreza: 0.26, control: 66, bien: 'las hidroeléctricas de Antioquia' },
  andina: { agua: 0.85, cultura: 1.00, alimentos: 1.00, pobreza: 0.25, control: 82, bien: 'el aeropuerto de la Andina' },
  santanderes: { agua: 0.80, cultura: 0.80, alimentos: 0.90, pobreza: 0.32, control: 62, bien: 'la refinería de los Santanderes' },
  pacifico: { agua: 0.58, cultura: 0.70, alimentos: 0.68, pobreza: 0.42, control: 44, bien: 'el puerto del Pacífico' },
  llanos: { agua: 0.60, cultura: 0.62, alimentos: 0.68, pobreza: 0.42, control: 44, bien: 'los campos petroleros de la Orinoquía' },
};

// Palancas del plan del año. `paso` y `tope` (cambio máximo por año) están en las unidades de la palanca.
export const PLAN = [
  { k: 'vat', grupo: 'Impuestos', nombre: 'IVA', min: 0, max: 0.30, paso: 0.01, tope: 0.04, unidad: 'pct', que: 'Lo paga todo el que compra' },
  { k: 'corpTax', grupo: 'Impuestos', nombre: 'Renta de empresas', min: 0, max: 0.60, paso: 0.01, tope: 0.06, unidad: 'pct', que: 'Alto: entra plata y se van empresas' },
  { k: 'payrollTax', grupo: 'Impuestos', nombre: 'Aportes de nómina', min: 0, max: 0.30, paso: 0.01, tope: 0.04, unidad: 'pct', que: 'Encarece contratar' },
  { k: 'royalty', grupo: 'Impuestos', nombre: 'Regalías', min: 0, max: 0.30, paso: 0.01, tope: 0.06, unidad: 'pct', que: 'Lo pagan minas y petróleo' },
  { k: 'tariff', grupo: 'Impuestos', nombre: 'Arancel', min: 0, max: 0.40, paso: 0.01, tope: 0.06, unidad: 'pct', que: 'A lo que viene de afuera' },
  { k: 'regiones', grupo: 'Gasto', nombre: 'Para las regiones', min: 0.08, max: 0.20, paso: 0.005, tope: 0.03, unidad: 'pib', que: 'Lo que reparten las gobernaciones' },
  { k: 'transfers', grupo: 'Gasto', nombre: 'Subsidios a hogares', min: 0, max: 0.14, paso: 0.005, tope: 0.02, unidad: 'pib', que: 'Baja la pobreza' },
  { k: 'minWage', grupo: 'Gasto', nombre: 'Salario mínimo', min: 0.70, max: 1.20, paso: 0.01, tope: 0.05, unidad: 'x', que: 'Frente al salario de mercado' },
  { k: 'ejercito', grupo: 'Fuerza pública', nombre: 'Ejército', min: 0, max: 0.024, paso: 0.001, tope: 0.004, unidad: 'pib', que: 'Control del territorio' },
  { k: 'inteligencia', grupo: 'Fuerza pública', nombre: 'Inteligencia', min: 0, max: 0.002, paso: 0.00025, tope: 0.0005, unidad: 'pib2', que: 'Muestra quién está detrás de una oferta' },
  { k: 'justicia', grupo: 'Fuerza pública', nombre: 'Justicia y control civil', min: 0, max: 0.012, paso: 0.001, tope: 0.002, unidad: 'pib', que: 'Frena abusos y corrupción' },
];
export const IMPUESTOS = ['vat', 'corpTax', 'payrollTax', 'royalty', 'tariff'];
const GASTOS = ['regiones', 'transfers', 'ejercito', 'inteligencia', 'justicia'];
export const PARTE = { min: 0.5, max: 2, paso: 0.1 };   // parte por habitante de cada región (1 = igual para todas)

export const VOTOS_LEY = 4;              // de las seis regiones
export const SOBERANIA_MIN = 30;         // por debajo, la partida termina y nadie gana
const CORTE_P = 0.35;                    // probabilidad de que la Corte tumbe un decreto
const CAPTURA = 60;
const INTEL_VE = 1.5;                    // veces el gasto inicial en inteligencia para ver quién está detrás

export const COMPONENTES = [
  { k: 'salud', nombre: 'Salud', icono: 'salud' },
  { k: 'alimentos', nombre: 'Alimentos nutritivos', icono: 'agro' },
  { k: 'educacion', nombre: 'Educación', icono: 'educacion' },
  { k: 'agua', nombre: 'Aire y agua', icono: 'globo' },
  { k: 'cultura', nombre: 'Cultura, deporte y ocio', icono: 'sol' },
  { k: 'trabajo', nombre: 'Trabajo', icono: 'trabajo' },
  { k: 'salario', nombre: 'Salario que alcanza', icono: 'nomina' },
  { k: 'ahorro', nombre: 'Gasto y ahorro', icono: 'recibo' },
];
export const MEDIDAS = [
  { k: 'aprobacion', nombre: 'Aprobación', icono: 'aprobacion' },
  { k: 'bienestar', nombre: 'Bienestar', icono: 'corazon' },
  { k: 'gobernabilidad', nombre: 'Gobernabilidad', icono: 'politica' },
];
export const INFLUENCIAS = [
  { k: 'acreedores', nombre: 'Acreedores', captura: 'No dejan subir el gasto total' },
  { k: 'estado', nombre: 'Otro Estado', captura: 'Fija el arancel: no se puede cambiar' },
  { k: 'grupos', nombre: 'Grupos económicos', captura: 'No dejan subir la renta de empresas ni las regalías' },
  { k: 'armados', nombre: 'Grupos armados ilegales', captura: 'Se quedan con parte del presupuesto donde el Estado no manda' },
];

// ------------------------------------------------------------ crear la partida

export function crearMesa({ seed = 1, jugadores, anios = 8, conReferencia = true }) {
  const w = createWorld({ seed, policy: { ...DEFAULT_POLICY, focus: {}, autopilot: !jugadores.length }, estudios: true, mismaSuerte: 1 });
  const ids = w.regions.map((r) => r.id);
  const M = {
    w, seed, anios, rng: makeRng(seed * 7919 + 17), jugadores, fase: 'plan', anio: 1, trim: 0,
    plan: { ...Object.fromEntries(PLAN.map((p) => [p.k, DEFAULT_POLICY[p.k]])), regiones: REGIONES0, ejercito: EJERCITO0, inteligencia: INTELIGENCIA0, justicia: JUSTICIA0,
      partes: Object.fromEntries(ids.map((id) => [id, 1])) },
    fichas: Object.fromEntries(ids.map((id) => [id, fichasParejas()])),
    reg: {}, hist: [], soberania: 70, congreso: 60, influencias: { acreedores: 25, estado: 10, grupos: 25, armados: 40 },
    puntos: [], pendientes: [], garantias: {}, concesiones: {}, ingresos: [], fin: null, presidentes: [],
  };
  for (const r of w.regions) {
    const z = REGION0[r.id];
    M.reg[r.id] = {
      agua: z.agua, agua0: z.agua, cupos: 1, cultura: z.cultura, cultura0: z.cultura, alimentos: z.alimentos, alimentos0: z.alimentos, control: z.control,
      desvio: 0, golpe: 0, pobreza0: z.pobreza, u0: r.u, inf0: r.informality, porPersona0: r.income0 / r.lf, crimen0: r.crime,
    };
  }
  M.presidencia = jugadores.length ? jugadores[Math.floor(M.rng.next() * jugadores.length)].region : null;   // la primera sale por sorteo
  M.presidentes.push(M.presidencia);
  M.inicio = medir(M);
  M.hist.push({ t: 0, ...M.inicio });
  M.sombra = conReferencia ? crearMesa({ seed, jugadores: [], anios, conReferencia: false }) : null;
  return M;
}

export const fichasParejas = () => Object.fromEntries(RENGLONES.map((r) => [r.k, 2]));
export const jugador = (M, id) => M.jugadores.find((j) => j.region === id) ?? null;
export const regionesJugadas = (M) => M.jugadores.map((j) => j.region);

// M.sombra: el mismo país, con la misma semilla y la misma suerte, si nadie lo gobernara. La tabla compara contra él, no contra el arranque: sin esa resta, Orinoquía pierde aunque la
// gobiernen bien (su desempleo sube solo) y la Andina gana sin hacer nada. INV: sin decidir nada, la mejora de cada región es cero exacto.
// TRAMPA: comparar con el promedio de otras suertes premiaba la suerte: con las seis personas quietas, quien quedaba de primero le sacaba 94 puntos a la última.

// ------------------------------------------------------------ el reparto

// Plata por habitante de cada región (fracción del PIB): lo nacional por su parte, normalizado con la población.
export function porHabitante(M, plan = M.plan) {
  const norm = suma(M.w.regions.map((r) => r.pop * plan.partes[r.id]));
  return Object.fromEntries(M.w.regions.map((r) => [r.id, (plan.regiones * plan.partes[r.id]) / norm]));
}

export function porRenglon(M, id, fichas = M.fichas[id], plan = M.plan) {
  const g = porHabitante(M, plan)[id] * (1 - fuga(M, id));
  const peso = Object.fromEntries(RENGLONES.map((r) => [r.k, r.base * PESO_FICHA[clamp(fichas[r.k], 0, FICHAS_MAX)]]));
  const tot = suma(Object.values(peso));
  return Object.fromEntries(RENGLONES.map((r) => [r.k, (g * peso[r.k]) / tot]));
}

// Plata que se pierde donde mandan los armados, solo si ya capturaron (≥ 60) y la región tiene poco control.
const fuga = (M, id) => (M.influencias.armados >= CAPTURA && M.reg[id].control < 45 ? 0.1 : 0);

export function moverFicha(fichas, k, d) {
  const n = { ...fichas, [k]: fichas[k] + d };
  return n[k] >= 0 && n[k] <= FICHAS_MAX && suma(Object.values(n)) <= FICHAS ? n : fichas;
}

// ------------------------------------------------------------ el trimestre

export function trimestre(M, { soloMedir = false } = {}) {
  const w = M.w, pl = M.plan, gasto = {};
  for (const r of w.regions) gasto[r.id] = porRenglon(M, r.id);
  const total = (k) => suma(w.regions.map((r) => r.pop * gasto[r.id][k]));
  Object.assign(w.policy, {
    vat: pl.vat, corpTax: pl.corpTax, payrollTax: pl.payrollTax, royalty: pl.royalty, tariff: pl.tariff, minWage: pl.minWage, transfers: pl.transfers,
    health: total('salud'), education: total('educacion'), infra: total('infra'), security: total('policia') + pl.ejercito,
  });
  const extra = suma(NUEVOS.map((k) => total(k) - BASE[k])) + pl.inteligencia - INTELIGENCIA0 + pl.justicia - JUSTICIA0 + entradas(M);
  w.settlement += extra;
  const antes = w.regions.map((r) => ({ infra: r.infra, hc: r.hc, sec: r.sec, health: r.health, crime: r.crime }));
  const pobrezaPrevia = w.macro.poverty;   // la que vio el motor al calcular el crimen
  const estadoAntes = w.debt.status, n0 = w.events.length;
  step(w);
  repartir(M, antes, gasto, pobrezaPrevia);
  M.trim = w.t % 4 || 4;
  moverPais(M);
  const m = medir(M);
  M.hist.push({ t: w.t, ...m });
  if (soloMedir) return;
  if (M.sombra) { M.sombra.presidencia = M.presidencia; trimestre(M.sombra, { soloMedir: true }); }   // preside la misma región: responder por el país también es suerte si el país cae solo
  // El motor anuncia elecciones de un solo gobierno cada 16 trimestres; aquí la presidencia se decide de otra forma.
  for (let i = w.events.length - 1; i >= n0; i--) if (/^Elecciones: tu coalición/.test(w.events[i].text)) w.events.splice(i, 1);
  const cayo = w.debt.status === 'default' && estadoAntes !== 'default';
  if (cayo) ejecutarGarantias(M);
  if (M.acuerdoEn && w.t >= M.acuerdoEn && enImpago(M)) acordar(M);
  resolverCorte(M);
}

// Reemplaza el paso parejo del motor por el de cada región. INV: con fichas y partes parejas da lo mismo que el motor (lo mira la prueba).
function repartir(M, antes, gasto, pobrezaPrevia) {
  const w = M.w, C = P.crime;
  const aus = w.policy.health > 0 ? w.exec.health / w.policy.health : 1;   // lo que quedó del gasto tras el recorte de emergencia
  w.regions.forEach((r, i) => {
    const g = gasto[r.id], z = M.reg[r.id], a = antes[i], raiz = (x, ref) => Math.sqrt(Math.max(0, x * aus) / ref);
    r.infra = a.infra + P.infraSpeed * (r.infra0 * raiz(g.infra, P.spendRef.infra) - a.infra);
    r.hc = a.hc + P.hcSpeed * (r.hc0 * raiz(g.educacion, P.spendRef.education) - a.hc);
    r.sec = clamp(a.sec + P.secSpeed * (r.sec0 * raiz(g.policia + M.plan.ejercito, P.spendRef.security) - a.sec), 0.05, 1.2);
    r.health = clamp(a.health + P.healthSpeed * (r.health0 * raiz(g.salud, P.spendRef.health) - a.health), 0.05, 1.3);
    // Empleo directo: un puesto cuesta cerca de 0,35 veces el producto por trabajador; en las obras, un quinto de la plata va a jornales.
    r.u = clamp(r.u - (0.8 * (g.empleo * aus - BASE.empleo) + 0.2 * (g.infra * aus - BASE.infra)) / 0.35, 0.02, 0.5);
    const meta = r.crimeBase * (r.u / r.u0) ** C.eU * (pobrezaPrevia / P.poverty0) ** C.ePov * (r.sec0 / r.sec) ** C.eSec / Math.max(0.5, z.cupos) ** 0.6;   // jóvenes estudiando: menos crimen
    r.crime = clamp(a.crime + C.speed * (meta - a.crime), 0.05, 3);
    z.cupos += 0.15 * (raiz(g.educacion, P.spendRef.education) - z.cupos);
    const rinde = (x, ref) => (Math.max(0, x * aus) / ref) ** RINDE;
    const minas = M.concesiones[r.id] ? 0.85 : 1;
    z.agua += 0.06 * (z.agua0 * minas * rinde(g.agua, BASE.agua) - z.agua);
    z.cultura += 0.08 * (z.cultura0 * rinde(g.cultura, BASE.cultura) - z.cultura);
    z.alimentos += 0.12 * (z.alimentos0 * rinde(g.alimentos, BASE.alimentos) - z.alimentos);
    // Control del territorio: ejército, seguridad de la región y obras (donde llegan las vías llega el Estado).
    const base = REGION0[r.id].control;
    const metaC = clamp(base * (0.4 * Math.sqrt((M.plan.ejercito * aus) / EJERCITO0) + 0.3 * (r.sec / r.sec0) + 0.3 * raiz(g.infra, P.spendRef.infra)), 5, 97);
    z.control += 0.1 * (metaC - z.control);
  });
}

// Cuánta plata extra entra (−) o sale (+) este trimestre, en fracción del PIB trimestral.
function entradas(M) {
  const d = M.w.debt, m = M.w.macro, gdpQ = m.gdpTrendReal * m.cpi;
  let x = 0.0012 * Object.keys(M.concesiones).length;   // regalías y utilidades que ya no llegan
  for (const i of M.ingresos) {
    if (i.espera > 0) { i.espera -= 1; continue; }
    x -= i.porTrim; i.quedan -= 1;
    if (i.deuda) d.multi += (i.porTrim * gdpQ) / m.fx;
  }
  M.ingresos = M.ingresos.filter((i) => i.quedan > 0);
  return x;
}

function moverPais(M) {
  const w = M.w, d = w.debt, I = M.influencias, jus = M.plan.justicia / JUSTICIA0;
  const deuda = w.hist.at(-1).debtGDP, mal = d.status !== 'normal';
  I.acreedores = clamp(I.acreedores + 0.1 * (clamp(70 * (deuda - 0.3), 5, 70) + (mal ? 20 : 0) - I.acreedores), 0, 100);
  I.estado = clamp(I.estado - (Object.keys(M.garantias).length ? 0.2 : 0.8), 0, 100);
  I.grupos = clamp(I.grupos + 0.05 * (clamp(45 - 20 * (jus - 1), 10, 80) + 8 * Object.keys(M.concesiones).length - I.grupos), 0, 100);
  const flojas = Object.values(M.reg).map((z) => z.control).sort((a, b) => a - b).slice(0, 3);
  I.armados = clamp(I.armados + 0.15 * (clamp(90 - suma(flojas) / 3, 0, 100) - I.armados), 0, 100);
  const capturas = Object.values(I).filter((v) => v >= CAPTURA).length;
  M.soberania = clamp(M.soberania + (mal ? -0.4 : 0.25) - 0.4 * capturas, 0, 100);
  M.congreso = clamp(M.congreso + 0.03 * (55 - M.congreso), 0, 100);
  for (const z of Object.values(M.reg)) z.golpe *= 0.88;
  if (M.soberania < SOBERANIA_MIN && !M.fin) M.fin = { motivo: 'soberania' };
}

// ------------------------------------------------------------ las medidas (0 a 100)

export function medir(M) {
  const w = M.w, m = w.macro, regs = w.regions, reg = {};
  const uNat = suma(regs.map((r) => r.u * r.lf)) / suma(regs.map((r) => r.lf));
  const infNat = suma(regs.map((r) => r.informality * r.lf)) / suma(regs.map((r) => r.lf));
  const uNat0 = suma(regs.map((r) => M.reg[r.id].u0 * r.pop)), infNat0 = suma(regs.map((r) => M.reg[r.id].inf0 * r.pop));
  const pobrezaNat = w.t === 0 ? P.poverty0 : m.poverty;
  // Mucha fuerza con poca justicia: abusos que quitan aprobación y gobernabilidad en todas partes.
  const abuso = Math.max(0, M.plan.ejercito / EJERCITO0 - 1.35 * (M.plan.justicia / JUSTICIA0));
  for (const r of regs) {
    const z = M.reg[r.id];
    const comida = z.alimentos / z.alimentos0;
    const pobreza = clamp(z.pobreza0 + (pobrezaNat - P.poverty0) + 0.9 * (r.u - z.u0 - (uNat - uNat0)) + 0.4 * (r.informality - z.inf0 - (infNat - infNat0)) - 0.08 * (comida - 1), 0.03, 0.9);
    const ingreso = (r.income / r.lf) / z.porPersona0;
    const c = {
      salud: 72 * r.health - 150 * r.sick,
      alimentos: 92 - 100 * pobreza + 34 * (z.alimentos - 1) - 120 * Math.max(0, m.inflA - 0.04),
      educacion: 72 * r.hc * (0.25 + 0.75 * z.cupos),
      agua: 74 * z.agua,
      cultura: 66 * z.cultura - 12 * (r.crime - r.crimeBase),
      trabajo: 100 - 260 * r.u - 34 * r.informality,
      salario: 62 * m.realWage ** 1.5 * (0.7 + 0.3 * r.hc) * (0.8 + 0.2 * z.cupos) - 10 * (r.informality - 0.5),
      ahorro: 60 * ingreso ** 1.3 * (0.75 + 0.25 * r.hc) - 110 * Math.max(0, m.inflA - 0.05),
    };
    for (const k in c) c[k] = clamp(c[k], 0, 100);
    const bienestar = suma(Object.values(c)) / COMPONENTES.length;
    reg[r.id] = { componentes: c, bienestar, pobreza, u: r.u, crimen: r.crime / r.crimeBase, control: z.control };
  }
  const ini = M.inicio?.reg, bNat = (R) => suma(regs.map((r) => r.pop * R[r.id].bienestar));
  const dNat = ini ? bNat(reg) - bNat(ini) : 0;
  for (const r of regs) {
    const z = M.reg[r.id], v = reg[r.id];
    if (ini) {
      // La gente juzga frente a lo que tenía. El motor ya trae la aprobación nacional; aquí va lo que separa a una región de las demás.
      const meta = 0.33 * Math.tanh(0.055 * (v.bienestar - ini[r.id].bienestar) - 0.04 * dNat - 0.9 * (v.crimen - (m.crimeIdx ?? 1)) - 5 * (v.u - z.u0 - (uNat - uNat0)) - 0.25 * abuso);
      z.desvio += 0.25 * (meta - z.desvio);
    }
    const responde = r.id === M.presidencia ? 0.35 * (m.approval - 0.45) : 0;   // quien preside responde por el país también en su región
    v.aprobacion = 100 * clamp(m.approval + z.desvio + z.golpe + responde, 0.02, 0.98);
    const orden = clamp(72 - 50 * (v.crimen - 1) - 350 * m.strike - 18 * Math.max(0, m.grievance - 0.4) - 12 * abuso, 0, 100);
    v.gobernabilidad = clamp(0.45 * v.control + 0.35 * orden + 0.2 * v.aprobacion, 0, 100);
  }
  const prom = (k) => suma(regs.map((r) => r.pop * reg[r.id][k]));
  return {
    reg, soberania: M.soberania,
    pais: { aprobacion: prom('aprobacion'), bienestar: prom('bienestar'), gobernabilidad: 0.65 * prom('gobernabilidad') + 0.35 * M.congreso, soberania: M.soberania },
  };
}

// Cuánto ha mejorado una región frente a lo que le habría pasado sola, en cada medida.
export function mejora(M, id) {
  const h = M.hist.at(-1).reg[id], sola = M.sombra.hist.at(-1).reg[id];
  return Object.fromEntries(MEDIDAS.map((m) => [m.k, h[m.k] - sola[m.k]]));
}

// Puntos del año: en cada medida, quien más mejoró se lleva tantos puntos como personas jueguen y quien menos, uno. Se suman año a año:
// si solo contara el último, convendría endeudar al país para un buen final.
// INV: se compara la cifra entera que muestra la tabla: con el mismo número, los mismos puntos. Sin eso, un empate en cero lo ganaba quien estuviera de último en la lista.
function puntosDelAnio(M) {
  const v = M.jugadores.map((j) => ({ id: j.region, m: mejora(M, j.region) })), entera = (f, k) => Math.round(f.m[k]);
  return Object.fromEntries(v.map((f) => [f.id, suma(MEDIDAS.map(({ k }) => v.length - v.filter((o) => entera(o, k) > entera(f, k)).length))]));
}

export function tabla(M) {
  const h = M.hist.at(-1), ult = M.puntos.at(-1);
  const filas = M.jugadores.map((j) => ({ ...j, mejora: mejora(M, j.region), valor: h.reg[j.region], puntos: suma(M.puntos.map((p) => p[j.region])), delAnio: ult?.[j.region] ?? 0 }));
  return filas.sort((a, b) => b.puntos - a.puntos || total(b) - total(a));   // empate: mejora total
}
const total = (f) => suma(Object.values(f.mejora));
// Casi siempre una sola persona. Varias si empatan en puntos y en mejora total: por ejemplo, si nadie decidió nada.
export function ganadores(M) { const T = tabla(M); return T.filter((f) => f.puntos === T[0].puntos && total(f) === total(T[0])); }

// ------------------------------------------------------------ el plan del año y los votos

// Lo que una influencia capturada impide. Devuelve el motivo o null.
export function bloqueo(M, k, v, plan = null) {
  const I = M.influencias, p = M.plan;
  if (k === 'tariff' && I.estado >= CAPTURA && v !== p.tariff) return 'Otro Estado ya decide el arancel';
  if ((k === 'corpTax' || k === 'royalty') && I.grupos >= CAPTURA && v > p[k]) return 'Los grupos económicos no dejan subirlo';
  if (GASTOS.includes(k) && plan && (I.acreedores >= CAPTURA || M.tope > M.w.t)) {
    const tot = (q) => suma(GASTOS.map((g) => q[g]));
    if (tot({ ...plan, [k]: v }) > tot(p) + 1e-9) return M.tope > M.w.t ? 'El préstamo del organismo no deja subir el gasto' : 'Los acreedores no dejan subir el gasto';
  }
  return null;
}

// Aplica un paso a una palanca del plan propuesto. Devuelve { plan, motivo }: si hay motivo, el plan no cambió.
export function moverPlan(M, plan, k, dir) {
  const L = PLAN.find((x) => x.k === k), act = M.plan[k], v = +(plan[k] + dir * L.paso).toFixed(6);
  if (v < L.min - 1e-9 || v > L.max + 1e-9) return { plan, motivo: 'Ese es el límite' };
  if (Math.abs(v - act) > L.tope + 1e-9) return { plan, motivo: 'No se puede mover más en un año' };
  const b = bloqueo(M, k, v, plan);
  return b ? { plan, motivo: b } : { plan: { ...plan, [k]: v }, motivo: null };
}
export function moverParte(plan, id, dir) {
  const v = +(plan.partes[id] + dir * PARTE.paso).toFixed(2);
  return v < PARTE.min - 1e-9 || v > PARTE.max + 1e-9 ? plan : { ...plan, partes: { ...plan.partes, [id]: v } };
}

// Cuánto faltaría por financiar (fracción del PIB): el último déficit más lo que cambia el plan, con el recaudo de hoy.
export function faltante(M, plan = M.plan) {
  const h = M.w.hist.at(-1), p = M.plan;
  const base = h.deficit ?? -M.w.calib.pb0 + 0.032;
  const recaudo = { vat: h.vat, corpTax: h.corp, payrollTax: h.payroll, royalty: h.royalty, tariff: h.tariff };
  return base + suma(GASTOS.map((k) => plan[k] - p[k])) - suma(IMPUESTOS.map((k) => (p[k] > 0 ? (recaudo[k] * (plan[k] - p[k])) / p[k] : 0)));
}

// Regla de voto de las regiones que nadie gobierna, a la vista de todos.
export function votoPlan(M, id, plan) {
  const antes = porHabitante(M)[id], luego = porHabitante(M, plan)[id];
  const suben = suma(['vat', 'payrollTax', 'corpTax'].map((k) => Math.max(0, plan[k] - M.plan[k])));
  if (luego < 0.98 * antes) return { si: false, por: 'Le quitan plata' };
  if (suben > 0.035 && luego < 1.1 * antes) return { si: false, por: 'Suben mucho los impuestos' };
  return { si: true, por: luego > 1.02 * antes ? 'Le llega más plata' : 'No pierde plata' };
}
export const votoOferta = (M, id, of, region) => (of.bien && region === id ? { si: false, por: 'Es su bien' } : of.id === 'nada' ? { si: false, por: 'Hace falta la plata' } : { si: true, por: 'Entra plata' });

export function contar(votos) { const si = Object.values(votos).filter(Boolean).length; return { si, no: Object.keys(votos).length - si, pasa: si >= VOTOS_LEY }; }

const costoDecreto = (M) => {
  M.w.macro.approval = Math.max(0.02, M.w.macro.approval - 0.04);
  if (M.presidencia) M.reg[M.presidencia].golpe -= 0.06;
  M.congreso = clamp(M.congreso - 14, 0, 100);
};

export function aprobarPlan(M, plan, via, votos = null) {
  if (via === 'decreto') {
    costoDecreto(M);
    M.pendientes.push({ que: 'plan', antes: M.plan, en: M.w.t + 2 });
  } else M.congreso = clamp(M.congreso + 3 * (contar(votos).si - 3), 0, 100);
  M.plan = plan;
}
export function rechazarPlan(M) { M.congreso = clamp(M.congreso - 6, 0, 100); }   // sigue el plan del año pasado

function resolverCorte(M) {
  for (const p of M.pendientes.filter((x) => M.w.t >= x.en)) {
    M.pendientes.splice(M.pendientes.indexOf(p), 1);
    if (M.rng.next() >= CORTE_P) { M.w.log('politica', `La Corte deja en firme el decreto ${p.que === 'plan' ? 'del plan del año' : `con ${p.con}`}.`); continue; }
    if (p.que === 'plan') { M.plan = p.antes; M.w.log('politica', 'La Corte tumba el decreto: vuelve a regir el plan anterior.'); }
    else {
      // Se cae el acuerdo: no entra lo que faltaba, se recupera el bien, pero la influencia ganada no se devuelve.
      M.ingresos = M.ingresos.filter((i) => i.de !== p.id);
      if (p.region) { delete M.garantias[p.region]; delete M.concesiones[p.region]; }
      M.soberania = clamp(M.soberania + p.soberania * 0.6, 0, 100);
      M.acuerdoEn = null;
      M.w.log('crisis', `La Corte tumba el decreto con ${p.con}: deja de entrar plata${p.region ? ' y el bien vuelve al país' : ''}.`);
    }
  }
}

// ------------------------------------------------------------ conseguir plata: lo que cada quien pide a cambio

// Cada oferta: plata (fracción del PIB anual, en cuatro trimestres), lo que cuesta en soberanía y quién gana influencia.
export const OFERTAS = [
  { id: 'acreedores', nombre: 'Acreedores privados', que: 'Renegociar la deuda', plata: 0, acuerdo: 0, tope: 4, soberania: 7, influye: { acreedores: 25 }, soloImpago: true, cede: 'Rebajan la deuda y vuelven a prestar, caro. No entra plata nueva, y durante un año no se puede subir el gasto total.' },
  { id: 'organismo', nombre: 'Organismo multilateral', que: 'Préstamo con condiciones', plata: 0.04, deuda: true, acuerdo: 2, tope: 8, soberania: 9, influye: { acreedores: 10 }, cede: 'Durante dos años no se puede subir el gasto total. En seis meses respalda un acuerdo con los acreedores.' },
  { id: 'estado', nombre: 'Otro Estado', que: 'Préstamo con garantía', plata: 0.06, deuda: true, soberania: 12, influye: { estado: 28 }, bien: 'garantia', acuerdo: 4, cede: 'Un bien de una región queda en garantía. Si el país vuelve a dejar de pagar, se pierde.' },
  { id: 'consorcio', nombre: 'Consorcio privado', que: 'Concesión por 25 años', plata: 0.06, soberania: 10, influye: { grupos: 22 }, bien: 'concesion', acuerdo: 4, cede: 'Opera un bien de una región y se queda con lo que produce. Sufren el agua y el ambiente.' },
  { id: 'nada', nombre: 'No firmar nada', que: 'Aguantar con lo propio', plata: 0, soberania: -2, influye: {}, soloImpago: true, cede: 'El impago sigue: se recorta el gasto y se imprime dinero hasta que se firme algo.' },
];
export const enImpago = (M) => M.w.debt.status === 'default';
export const puedeEntregar = (M, id) => !M.garantias[id] && !M.concesiones[id];

export function ofertas(M) {
  M.fachada ??= M.rng.next() < 0.5;   // ¿detrás del consorcio hay otro Estado? Solo inteligencia fuerte lo ve antes de firmar
  const ve = M.plan.inteligencia / INTELIGENCIA0 >= INTEL_VE;
  return OFERTAS.filter((o) => enImpago(M) || !o.soloImpago).map((o) => ({
    ...o,
    aviso: o.id !== 'consorcio' ? null : !ve ? 'No se sabe quién está detrás: la inteligencia es débil.' : M.fachada ? 'Inteligencia avisa: lo controla otro Estado. Costaría 8 puntos más de soberanía.' : 'Inteligencia confirma que es privado.',
  }));
}

export function firmar(M, id, via, region = null, votos = null) {
  const o = OFERTAS.find((x) => x.id === id), w = M.w;
  let sob = o.soberania;
  if (id === 'consorcio' && M.fachada) sob += 8;
  if (via === 'decreto') costoDecreto(M); else if (votos) M.congreso = clamp(M.congreso + 3 * (contar(votos).si - 3), 0, 100);
  M.soberania = clamp(M.soberania - sob, 0, 100);
  for (const [k, v] of Object.entries(o.influye)) M.influencias[k] = clamp(M.influencias[k] + v, 0, 100);
  if (id === 'consorcio' && M.fachada) M.influencias.estado = clamp(M.influencias.estado + 18, 0, 100);
  if (o.plata) M.ingresos.push({ de: id + w.t, porTrim: o.plata, quedan: 4, espera: via === 'ley' ? 1 : 0, deuda: !!o.deuda });   // por ley llega un trimestre después
  if (o.tope) M.tope = w.t + o.tope;
  const deuda = enImpago(M) && o.acuerdo != null;
  if (deuda && o.acuerdo > 0) M.acuerdoEn = w.t + o.acuerdo;
  if (o.bien) {
    (o.bien === 'garantia' ? M.garantias : M.concesiones)[region] = { desde: w.t };
    M.reg[region].golpe -= o.bien === 'garantia' ? 0.05 : 0.08;
  }
  if (deuda && o.acuerdo === 0) acordar(M);
  if (via === 'decreto' && id !== 'nada' && id !== 'acreedores') M.pendientes.push({ que: 'oferta', id: id + w.t, con: o.nombre.toLowerCase(), region: o.bien ? region : null, soberania: sob, en: w.t + 2 });
  if (id === 'consorcio') { if (M.fachada) M.w.log('crisis', 'Se supo que detrás del consorcio hay otro Estado.'); M.fachada = null; }
  if (M.soberania < SOBERANIA_MIN) M.fin = { motivo: 'soberania' };
}

// Acuerdo con los acreedores: baja la rebaja pedida hasta que la acepten (tres de cada cuatro obligan al resto). El piloto automático del
// motor va apagado: pedía 45 % y dejaba litigios que cerraban el crédito dos años, hiciera la mesa lo que hiciera.
function acordar(M) {
  M.acuerdoEn = null;
  const ev = M.w.events, n0 = ev.length;
  for (let q = 0.3; q >= 0; q -= 0.05) {
    const r = Debt.restructure(M.w, q);
    if (!r?.ok) continue;
    ev.length = n0;   // el motor anuncia cada rebaja rechazada; a la mesa le basta el resultado
    M.w.log('deuda', `Acuerdo con los acreedores: rebajan ${Math.round(q * 100)} de cada 100 pesos de deuda.${r.holdoutShare > 0.005 ? ` Con ${Math.round(r.holdoutShare * 100)} de cada 100 sigue el pleito.` : ''}`);
    return;
  }
}

function ejecutarGarantias(M) {
  for (const id of Object.keys(M.garantias)) {
    delete M.garantias[id];
    M.concesiones[id] = { desde: M.w.t, perdido: true };
    M.reg[id].golpe -= 0.1;
    M.soberania = clamp(M.soberania - 6, 0, 100);
    M.w.log('crisis', `El país dejó de pagar y otro Estado se queda con ${REGION0[id].bien}.`);
  }
}

// ------------------------------------------------------------ fin de año, presidencia y fin de la partida

// Cada cuatro años la presidencia pasa a quien tenga la aprobación más alta en su región. Quien preside carga además con la del país.
export function elegir(M) {
  const h = M.hist.at(-1);
  const orden = M.jugadores.map((j) => ({ ...j, ap: h.reg[j.region].aprobacion })).sort((a, b) => b.ap - a.ap);
  const antes = M.presidencia;
  M.presidencia = orden[0].region;
  M.presidentes.push(M.presidencia);
  M.congreso = clamp(0.5 * M.congreso + 32, 0, 100);
  return { orden, antes, ahora: M.presidencia };
}
export const tocaElegir = (M) => M.anio % 4 === 0 && M.anio < M.anios;

export function cerrarAnio(M) {
  if (M.fin) return M.fin;
  M.puntos.push(puntosDelAnio(M));
  if (M.anio >= M.anios) return (M.fin = { motivo: 'plazo' });
  M.anio += 1;
  return null;
}
