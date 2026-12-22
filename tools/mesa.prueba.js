// Reglas de la mesa (src/mesa/reglas.js). node tools/mesa.prueba.js  → sale con código 1 si algo falla.
import * as R from '../src/mesa/reglas.js';
import { createWorld, step } from '../src/model.js';
import { DEFAULT_POLICY, REGIONS } from '../src/config.js';

const IDS = REGIONS.map((r) => r.id), CUATRO = ['caribe', 'antioquia', 'andina', 'pacifico'].map((region, i) => ({ nombre: `P${i}`, region }));
const mesa = (o = {}) => R.crearMesa({ seed: 3, jugadores: CUATRO, conReferencia: false, ...o });
const cerca = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
let fallas = 0;
const prueba = (nombre, fn) => { let ok = false, por = ''; try { ok = fn(); } catch (e) { por = ` (${e.message})`; } if (!ok) fallas++; console.log(`${ok ? 'ok   ' : 'FALLA'}  ${nombre}${por}`); };

prueba('sin decisiones, la mesa da lo mismo que el motor solo (24 trimestres, región por región)', () => {
  const M = mesa({ seed: 5, jugadores: [] }), w = createWorld({ seed: 5, policy: { ...DEFAULT_POLICY, focus: {} } });
  for (let i = 0; i < 24; i++) { R.trimestre(M); step(w); }
  const a = M.w.hist.at(-1), b = w.hist.at(-1);
  return ['gdp', 'u', 'inflation', 'approval', 'crime', 'debtGDP'].every((k) => cerca(a[k], b[k])) && w.regions.every((r, i) => ['u', 'hc', 'sec', 'health', 'infra', 'crime'].every((k) => cerca(M.w.regions[i][k], r[k])));
});
prueba('la misma semilla con las mismas decisiones da la misma partida', () => {
  const una = () => { const M = mesa(); for (let i = 0; i < 12; i++) R.trimestre(M); return JSON.stringify([M.hist.at(-1), M.presidencia]); };
  return una() === una();
});
prueba('el reparto entre regiones no crea ni pierde plata', () => {
  const M = mesa(), p = R.moverParte(R.moverParte(M.plan, 'caribe', 1), 'llanos', -1), g = R.porHabitante(M, p);
  return cerca(M.w.regions.reduce((s, r) => s + r.pop * g[r.id], 0), p.regiones) && g.caribe > R.porHabitante(M).caribe && g.andina < R.porHabitante(M).andina;
});
prueba('mover fichas no cambia el total de la región, ni pasa de 16 fichas ni de 5 por renglón', () => {
  const M = mesa(), f = { ...R.fichasParejas(), salud: 5, educacion: 0, cultura: 1 }, g = Object.values(R.porRenglon(M, 'andina', f)).reduce((s, x) => s + x, 0);
  return cerca(g, R.porHabitante(M).andina) && R.moverFicha(R.fichasParejas(), 'salud', 1).salud === 2 && R.moverFicha(f, 'salud', 1).salud === 5 && R.moverFicha(f, 'educacion', -1).educacion === 0;
});
prueba('poner fichas en policía baja el crimen de esa región y no el de las demás', () => {
  const A = mesa(), B = mesa();
  B.fichas.caribe = { ...R.fichasParejas(), policia: 5, cultura: 1, agua: 1, alimentos: 1 };
  for (let i = 0; i < 12; i++) { R.trimestre(A); R.trimestre(B); }
  const d = (id) => B.hist.at(-1).reg[id].crimen - A.hist.at(-1).reg[id].crimen;
  return d('caribe') < -0.05 && d('andina') > -0.05;
});
prueba('con cuatro votos es ley; con tres no', () => {
  const v = (n) => R.contar(Object.fromEntries(IDS.map((id, i) => [id, i < n])));
  return v(4).pasa && !v(3).pasa && v(3).no === 3;
});
prueba('la región sin persona vota no si le quitan plata', () => {
  const M = mesa(); let p = M.plan; for (let i = 0; i < 3; i++) p = R.moverParte(p, 'caribe', 1);
  return !R.votoPlan(M, 'llanos', p).si && R.votoPlan(M, 'llanos', M.plan).si;
});
prueba('el decreto cuesta aprobación; unas veces la Corte lo tumba y otras lo deja', () => {
  let tumbados = 0, cuesta = true;
  for (let s = 1; s <= 40; s++) {
    const M = mesa({ seed: s }), a = M.w.macro.approval, p = R.moverPlan(M, M.plan, 'vat', 1).plan;
    R.aprobarPlan(M, p, 'decreto'); cuesta &&= M.w.macro.approval < a;
    for (let i = 0; i < 3; i++) R.trimestre(M);
    if (M.plan.vat !== p.vat) tumbados++;
  }
  return cuesta && tumbados >= 6 && tumbados <= 24;
});
prueba('una palanca no se mueve más de su tope en un año', () => {
  const M = mesa(); let p = M.plan, r; for (let i = 0; i < 12; i++) { r = R.moverPlan(M, p, 'vat', 1); p = r.plan; }
  return cerca(p.vat, M.plan.vat + 0.04) && !!r.motivo;
});
prueba('al impago se responde: cada oferta cuesta soberanía, y por debajo de 30 nadie gana', () => {
  const M = mesa(), s0 = M.soberania; M.fachada = false;
  R.firmar(M, 'consorcio', 'ley', 'caribe', Object.fromEntries(IDS.map((id) => [id, true])));
  if (!(cerca(M.soberania, s0 - 10) && !R.puedeEntregar(M, 'caribe') && M.reg.caribe.golpe < 0)) return false;
  for (const id of ['andina', 'llanos', 'pacifico']) if (!M.fin) { M.fachada = false; R.firmar(M, 'estado', 'ley', id); }
  return M.fin?.motivo === 'soberania';
});
prueba('la inteligencia fuerte dice quién está detrás del consorcio; la débil no', () => {
  const aviso = (x) => { const M = mesa(); M.plan = { ...M.plan, inteligencia: M.plan.inteligencia * x }; M.fachada = true; return R.ofertas(M).find((o) => o.id === 'consorcio').aviso; };
  return /no se sabe/i.test(aviso(1)) && /otro Estado/.test(aviso(2));
});
prueba('ganar es relativo: los puntos de cada año suman lo mismo y la tabla ordena por ellos', () => {
  const M = R.crearMesa({ seed: 3, jugadores: CUATRO });
  while (!M.fin) { for (let i = 0; i < 4; i++) R.trimestre(M); R.cerrarAnio(M); }
  const T = R.tabla(M);
  return M.fin.motivo === 'plazo' && M.puntos.length === 8 && M.puntos.every((p) => Object.values(p).reduce((s, x) => s + x, 0) === 30) && T.every((f, i) => !i || T[i - 1].puntos >= f.puntos);
});
prueba('la presidencia pasa a quien tenga la aprobación más alta', () => {
  const M = mesa(); for (let i = 0; i < 16; i++) R.trimestre(M);
  const e = R.elegir(M); return e.orden.every((j) => j.ap <= e.orden[0].ap) && M.presidencia === e.orden[0].region;
});
console.log(fallas ? `\n${fallas} fallas` : '\nTodo en orden');
process.exit(fallas ? 1 : 0);
