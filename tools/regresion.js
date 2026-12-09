// Huella del modelo: comprueba que los mecanismos nuevos, en neutro, no cambian ni un decimal del modelo original.
// node tools/regresion.js            → compara con tools/regresion.golden.json (sale con código 1 si difiere)
// node tools/regresion.js --guardar  → reescribe la huella. Solo si el cambio de resultados es intencional y explicado.
// INV: se hashean solo las claves de fila que existían al guardar la huella; agregar campos nuevos a record() no la rompe.
// INV: un mecanismo nuevo que use azar debe usar su propio generador; tocar w.rng cambia todas las partidas.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createWorld, step } from '../src/model.js';
import { monteCarlo, lafferScan } from '../src/experiments.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const goldenPath = path.join(here, 'regresion.golden.json');
const guardar = process.argv.includes('--guardar');
const golden = existsSync(goldenPath) ? JSON.parse(readFileSync(goldenPath, 'utf8')) : null;

const hash = (x) => createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);
const pick = (row, keys) => Object.fromEntries(keys.map((k) => [k, row[k]]));

const w0 = createWorld({ seed: 1 });
const keys = golden && !guardar ? golden.claves : Object.keys(w0.hist[0]);

const out = { claves: keys, partidas: {}, mc: null, laffer: null };
for (const seed of [1, 2, 3, 7, 42]) {
  const w = createWorld({ seed });
  for (let i = 0; i < 40; i++) step(w);
  const last = w.hist.at(-1);
  out.partidas[seed] = {
    hist: hash(w.hist.map((r) => pick(r, keys))),
    eventos: hash(w.events.map((e) => [e.t, e.kind, e.text])),
    final: { gdp: last.gdp, deuda: last.debtGDP, rating: last.rating, firmas: last.firms },
  };
}
const mc = await monteCarlo({ runs: 60, quarters: 32 });
out.mc = mc.map((r) => ({ id: r.id, default: r.defaultRate, pierde: r.lostElectionRate, estallido: r.estallidoRate, deuda: r.debtGDP, pobreza: r.poverty }));
const lf = await lafferScan({ key: 'vat', seeds: 2 });
out.laffer = hash(lf.pts);

if (guardar || !golden) {
  writeFileSync(goldenPath, JSON.stringify(out, null, 2) + '\n');
  console.log(`Huella guardada en ${path.relative(process.cwd(), goldenPath)}`);
  process.exit(0);
}

const diffs = [];
for (const [seed, p] of Object.entries(golden.partidas)) {
  const q = out.partidas[seed];
  if (p.hist !== q.hist) diffs.push(`semilla ${seed}: la historia cambió (${JSON.stringify(p.final)} → ${JSON.stringify(q.final)})`);
  if (p.eventos !== q.eventos) diffs.push(`semilla ${seed}: la bitácora cambió`);
}
golden.mc.forEach((g, i) => {
  if (JSON.stringify(g) !== JSON.stringify(out.mc[i])) diffs.push(`Monte Carlo «${g.id}»: ${JSON.stringify(g)} → ${JSON.stringify(out.mc[i])}`);
});
if (golden.laffer !== out.laffer) diffs.push('Curva de Laffer del IVA: cambió');

if (diffs.length) {
  console.log(`REGRESIÓN: el modelo original ya no da lo mismo (${diffs.length} diferencias)`);
  for (const d of diffs) console.log('  - ' + d);
  process.exit(1);
}
console.log('Sin regresión: 5 partidas, Monte Carlo de 8 paquetes y Laffer idénticos a la huella.');
