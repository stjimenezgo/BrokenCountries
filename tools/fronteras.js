// Mide las fronteras y la escolaridad (src/fronteras.js) con muchas semillas: node tools/fronteras.js [semillas] [trimestres]
// Primera tabla: el resto del modelo sin y con la opción. Segunda: qué mueve cada palanca, con la opción prendida. De aquí salen las tablas de docs/MODELO.md, sección 19.
import { createWorld, step } from '../src/model.js';

const N = Number(process.argv[2] || 60), T = Number(process.argv[3] || 40);
const media = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const correr = (opc) => Array.from({ length: N }, (_, i) => {
  const w = createWorld({ seed: i + 1, ...opc });
  for (let t = 0; t < T; t++) step(w);
  return w;
});
const fila = (nombre, ws, cols) => console.log(nombre.padEnd(26) + cols.map(([, f, d = 1]) => media(ws.map(f)).toFixed(d).padStart(9)).join(''));
const cabeza = (cols) => console.log(''.padEnd(26) + cols.map(([n]) => n.padStart(9)).join(''));
const h = (f) => (w) => f(w.hist.at(-1));

const general = [['PIB', h((r) => r.gdp), 0], ['desemp', h((r) => 100 * r.u)], ['pobreza', h((r) => 100 * r.poverty)], ['aprob', (w) => 100 * media(w.hist.map((r) => r.approval))], ['deuda', h((r) => 100 * r.debtGDP)], ['crimen', h((r) => 100 * r.crime)],
  ['impago%', (w) => (w.outcome.default != null ? 100 : 0)], ['pierde%', (w) => (w.outcome.lostElection != null ? 100 : 0)], ['estall%', (w) => (w.outcome.estallido != null ? 100 : 0)]];
console.log(`Sin tocar palancas, ${N} semillas, trimestre ${T}`);
cabeza(general);
fila('sin fronteras', correr({}), general);
const base = correr({ fronteras: true });
fila('con fronteras', base, general);

const f = (g) => h((r) => g(r.fr));
const cols = [['T.Venez', f((x) => 100 * x.tension.venezuela)], ['T.Ecuad', f((x) => 100 * x.tension.ecuador)], ['armados', f((x) => 100 * x.armados)], ['refugio', f((x) => 100 * x.refugio)], ['cocaina', f((x) => 100 * x.cocaina)], ['contrab', f((x) => 100 * x.contrabando)],
  ['despl.k', f((x) => x.desplazados / 1e3), 0], ['entran.k', f((x) => x.entran / 1e3), 0], ['sal.sup', f((x) => x.salenSuperior / 1e3), 0], ['sal.res', f((x) => x.salenResto / 1e3), 0], ['escolar', f((x) => x.escolaridad), 2], ['superior', f((x) => 100 * x.superior)], ['poblac', f((x) => 100 * x.poblacion)], ['PIB', h((r) => r.gdp), 0], ['aprob', (w) => 100 * media(w.hist.map((r) => r.approval))]];
console.log(`\nCon fronteras, moviendo una palanca, trimestre ${T}`);
cabeza(cols);
fila('sin tocar', base, cols);
for (const [n, p] of [['seguridad 2 → 3 %', { security: 0.03 }], ['seguridad 2 → 1 %', { security: 0.01 }], ['seguridad +50 % Pacífico', { focus: { pacifico: 1.5 } }], ['educación 4,5 → 6,5 %', { education: 0.065 }], ['educación 4,5 → 2,5 %', { education: 0.025 }], ['subsidios 7 → 10 %', { transfers: 0.10 }],
  ['arancel 8 → 25 %', { tariff: 0.25 }], ['fiscalización 0,3 → 0,6 %', { enforcement: 0.006 }]]) fila(n, correr({ fronteras: true, policy: p }), cols);
