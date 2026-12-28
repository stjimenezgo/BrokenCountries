// Simula partidas enteras de la mesa con estilos de gobierno fijos: ¿hay regiones o estilos que ganen siempre? node tools/mesa.sim.mjs [partidas]
import * as R from '../src/mesa/reglas.js';
import { REGIONS } from '../src/config.js';
import { createWorld, step } from '../src/model.js';
import { DEFAULT_POLICY } from '../src/config.js';

const N = +(process.argv[2] ?? 120), IDS = REGIONS.map((r) => r.id);
const f = (o) => ({ ...R.fichasParejas(), ...o });
export const ESTILOS = {
  parejo: f({}),
  social: f({ salud: 3, alimentos: 4, agua: 3, cultura: 3, infra: 0, policia: 1, educacion: 1, empleo: 1 }),
  seguridad: f({ policia: 5, salud: 2, infra: 2, educacion: 2, empleo: 2, cultura: 1, agua: 1, alimentos: 1 }),
  obras: f({ infra: 4, empleo: 4, educacion: 2, salud: 2, policia: 2, cultura: 0, agua: 1, alimentos: 1 }),
  educacion: f({ educacion: 5, salud: 3, infra: 1, policia: 2, cultura: 1, agua: 1, alimentos: 2, empleo: 1 }),
  baratos: f({ agua: 4, cultura: 4, alimentos: 4, empleo: 4, salud: 0, educacion: 0, infra: 0, policia: 0 }),
};
// Presidencias: cuánto sube el gasto y si se favorece a sí misma.
const PRES = {
  quieta: () => [],
  gastadora: () => [['regiones', 1], ['regiones', 1], ['regiones', 1], ['transfers', 1], ['transfers', 1]],
  financiada: () => [['regiones', 1], ['regiones', 1], ['vat', 1], ['corpTax', 1]],
  vendedora: () => [['regiones', 1], ['regiones', 1], ['transfers', 1]],
  ahorradora: () => [['regiones', -1], ['transfers', -1]],
};
const rnd = (() => { let s = 7; return () => ((s = (s * 48271) % 2147483647) / 2147483647); })();
const uno = (a) => a[Math.floor(rnd() * a.length)];

function partida(seed, personas, asignar, presid, { oferta = 'organismo', favor = 0 } = {}) {
  const M = R.crearMesa({ seed, jugadores: personas.map((region, i) => ({ nombre: `P${i}`, region })) });
  const est = Object.fromEntries(personas.map((id) => [id, asignar(id)]));
  let impagos = 0;
  while (!M.fin) {
    let plan = M.plan;
    if (presid !== 'quieta') for (const [k, d] of PRES[presid]()) plan = R.moverPlan(M, plan, k, d).plan;
    if (favor && M.presidencia) { const partes = Object.fromEntries(IDS.map((id) => [id, id === M.presidencia ? 1 + favor : 1])); plan = { ...plan, partes }; }
    const votos = Object.fromEntries(IDS.map((id) => [id, id === M.presidencia || R.votoPlan(M, id, plan).si]));
    if (R.contar(votos).pasa) R.aprobarPlan(M, plan, 'ley', votos); else R.rechazarPlan(M);
    if (presid === 'vendedora') { const reg = IDS.find((id) => R.puedeEntregar(M, id)); if (reg) R.firmar(M, 'consorcio', 'ley', reg); }
    for (const id of personas) M.fichas[id] = ESTILOS[est[id]];
    for (let q = 0; q < 4 && !M.fin; q++) {
      const antes = R.enImpago(M);
      R.trimestre(M);
      if (R.enImpago(M) && !antes) { impagos++; const o = R.OFERTAS.find((x) => x.id === oferta); const reg = o.bien ? IDS.find((id) => R.puedeEntregar(M, id)) : null; if (!o.bien || reg) R.firmar(M, oferta, 'ley', reg); }
    }
    if (!M.fin && R.tocaElegir(M)) R.elegir(M);
    R.cerrarAnio(M);
  }
  return { M, est, impagos, t: R.tabla(M) };
}
// Un empate reparte la victoria entre quienes empatan: con todos parejos nadie mejora y empatan las seis regiones.
const ganan = (M, f) => { const W = R.ganadores(M); for (const x of W) f(x.region, 1 / W.length); };
const p100 = (x) => `${Math.round(100 * x)}%`.padStart(4);

if (process.argv[1].endsWith('mesa.sim.mjs')) {
  const M0 = R.crearMesa({ seed: 1, jugadores: [] });
  console.log('ARRANQUE   ', IDS.map((id) => `${id} bien ${M0.inicio.reg[id].bienestar.toFixed(0)} gob ${M0.inicio.reg[id].gobernabilidad.toFixed(0)}`).join(' · '));
  console.log('           ', 'país', JSON.stringify(Object.fromEntries(Object.entries(M0.inicio.pais).map(([k, v]) => [k, +v.toFixed(1)]))));
  for (const id of ['andina', 'llanos']) console.log('  ', id, Object.entries(M0.inicio.reg[id].componentes).map(([k, v]) => `${k} ${v.toFixed(0)}`).join(' '));
  // La mesa sin decisiones debe dar lo mismo que el motor solo.
  const A = R.crearMesa({ seed: 5, jugadores: [], conReferencia: false }), B = createWorld({ seed: 5, policy: { ...DEFAULT_POLICY, focus: {} }, mismaSuerte: 1 });
  for (let i = 0; i < 16; i++) { R.trimestre(A); step(B); }
  const a = A.w.hist.at(-1), b = B.hist.at(-1);
  console.log('mesa quieta vs motor solo, 16 trim.:', ['gdp', 'u', 'approval', 'crime', 'debtGDP'].map((k) => `${k} ${(a[k]).toFixed(5)}/${b[k].toFixed(5)}`).join('  '));

  console.log('\n6 personas, estilos al azar, presidencia quieta: % que gana cada REGIÓN y cada ESTILO (parejo = 17%)');
  const gR = {}, gE = {}, nE = {}; let pres = 0;
  for (let s = 1; s <= N; s++) { const x = partida(s, IDS, () => uno(Object.keys(ESTILOS)), 'quieta'); ganan(x.M, (g, n) => { gR[g] = (gR[g] ?? 0) + n; gE[x.est[g]] = (gE[x.est[g]] ?? 0) + n; if (x.M.presidentes.includes(g)) pres += n; }); for (const e of Object.values(x.est)) nE[e] = (nE[e] ?? 0) + 1; }
  console.log(' ', IDS.map((id) => `${id}${p100((gR[id] ?? 0) / N)}`).join('  '));
  console.log(' ', Object.keys(ESTILOS).map((e) => `${e}${p100((gE[e] ?? 0) / nE[e])}`).join('  '), '  (por cada vez que se usó)');
  console.log('  quien ganó pasó por la presidencia:', p100(pres / N));
  console.log('\nTodos parejos: % que gana cada región');
  const gP = {}; for (let s = 1; s <= N; s++) ganan(partida(s, IDS, () => 'parejo', 'quieta').M, (g, n) => { gP[g] = (gP[g] ?? 0) + n; });
  console.log(' ', IDS.map((id) => `${id}${p100((gP[id] ?? 0) / N)}`).join('  '));
  console.log('\nMejora final por estilo en una región (las demás parejas), mediana');
  const med = (v) => v.sort((x, y) => x - y)[v.length >> 1];
  for (const id of ['andina', 'caribe', 'llanos']) for (const e of Object.keys(ESTILOS)) {
    const v = { aprobacion: [], bienestar: [], gobernabilidad: [] };
    for (let s = 1; s <= 24; s++) { const m = partida(s, IDS, (x) => (x === id ? e : 'parejo'), 'quieta').t.find((q) => q.region === id).mejora; for (const k in v) v[k].push(m[k]); }
    console.log('  ', id.padEnd(8), e.padEnd(10), Object.entries(v).map(([k, a]) => `${k} ${med(a).toFixed(1)}`).join('  '));
  }
  console.log('\nPresidencias: impagos por partida, soberanía final, partidas perdidas por soberanía, aprobación y bienestar del país');
  for (const pr of Object.keys(PRES)) for (const of of pr === 'gastadora' ? ['organismo', 'estado', 'consorcio', 'acreedores', 'nada'] : ['organismo']) {
    let imp = 0, sob = 0, per = 0, ap = 0, bi = 0, n = 40;
    for (let s = 1; s <= n; s++) { const x = partida(s, IDS, () => 'parejo', pr, { oferta: of }); imp += x.impagos; sob += x.M.soberania; per += x.M.fin.motivo === 'soberania'; const h = x.M.hist.at(-1).pais; ap += h.aprobacion; bi += h.bienestar; }
    console.log('  ', pr.padEnd(11), of.padEnd(11), `impagos ${(imp / n).toFixed(2)}  soberanía ${(sob / n).toFixed(0)}  perdidas ${p100(per / n)}  aprob ${(ap / n).toFixed(0)}  bien ${(bi / n).toFixed(0)}`);
  }
  console.log('\nPresidencia que se da 50 % más: % que gana quien empieza presidiendo (parejo = 17%)');
  let w0 = 0; for (let s = 1; s <= N; s++) { const x = partida(s, IDS, () => 'parejo', 'quieta', { favor: 0.5 }); ganan(x.M, (g, n) => { if (g === x.M.presidentes[0]) w0 += n; }); }
  console.log('  ', p100(w0 / N));
}
export { partida };
