// Mide el comercio exterior (src/comercio.js) con muchas semillas: node tools/comercio.js [semillas] [primera]
// Cada fila compara la misma semilla con y sin una decisión: diferencia media y su error estándar, en el promedio de dos años que termina en ese trimestre. De aquí sale la tabla de docs/MODELO.md, sección 20.
import { createWorld, run } from '../src/model.js';
import { ACUERDOS } from '../src/config.js';

const N = Number(process.argv[2] || 60), I0 = Number(process.argv[3] || 1), T = [16, 24];
const todos = (si) => ({ acuerdos: Object.fromEntries(ACUERDOS.map((a) => [a.id, si])) });
const casos = [...ACUERDOS.map((a) => [`${a.vigente ? 'salir' : 'firmar'}: ${a.corto}`, { acuerdos: { [a.id]: !a.vigente } }]), ['salir de todos', todos(false)], ['firmar todos', todos(true)], ['arancel 8 → 16 %', { tariff: 0.16 }], ['arancel 8 → 0 %', { tariff: 0 }]];
function una(seed, policy, opc = { comercio: true }) {
  const w = createWorld({ seed, fronteras: true, ...opc, policy }), o = [];
  for (const q of T) {
    run(w, q - w.t);
    const h = w.hist.slice(-8), m = (g) => h.reduce((a, x) => a + g(x), 0) / 8;
    o.push(100 * Math.log(m((x) => x.gdp)), 100 * m((x) => x.u), 100 * m((x) => x.approval), 100 * m((x) => x.com?.exporta ?? 1));
  }
  return o;
}
const base = Array.from({ length: N }, (_, i) => una(I0 + i, {}));
console.log(`${N} semillas, ${T.join(' y ')} trimestres. Diferencia contra no decidir nada: PIB (%), desempleo, aprobación y exportaciones (puntos)`);
const fila = (nombre, xs) => console.log(nombre.padEnd(48) + xs[0].map((_, c) => { const d = xs.map((x, i) => x[c] - base[i][c]), m = d.reduce((a, b) => a + b, 0) / N; return `${m.toFixed(2)}±${Math.sqrt(d.reduce((a, x) => a + (x - m) ** 2, 0) / N / N).toFixed(2)}`.padStart(13); }).join(''));
for (const [n, p] of casos) fila(n, base.map((_, i) => una(I0 + i, p)));
fila('sin el módulo', base.map((_, i) => una(I0 + i, {}, {})));
