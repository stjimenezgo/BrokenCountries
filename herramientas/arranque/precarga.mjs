// Lista de módulos que index.html pide por adelantado. Sin ella el navegador descubre los imports de a un nivel por viaje, y el juego espera seis viajes.
//   node herramientas/arranque/precarga.mjs     reescribe el bloque «precarga» de index.html. Correrlo al agregar, quitar o mover un módulo.
// INV: lo de la vista 3D va en una plantilla, que no se pide sola: index.html la suelta después del primer cuadro. Pedido todo junto, le quitaba la red a la
//      foto y a los estilos. motores/pruebas/arranque.prueba.js exige que la lista esté al día.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const leer = (r) => readFileSync(path.join(raiz, r.split('?')[0]), 'utf8');   // la dirección puede llevar ?v=
const MAPA = JSON.parse(leer('index.html').match(/<script type="importmap">(.*?)<\/script>/)[1]).imports;

function resolver(desde, que) {
  if (que.startsWith('.')) return path.posix.join(path.posix.dirname(desde), que);
  const k = Object.keys(MAPA).sort((a, b) => b.length - a.length).find((x) => que === x || (x.endsWith('/') && que.startsWith(x)));
  return path.posix.normalize(MAPA[k] + que.slice(k.length));
}
// Imports estáticos, por niveles. Los `import()` no cuentan: la vista 3D entra como segunda raíz y la clásica no se adelanta.
function grafo(raices, ya = new Set()) {
  const cola = raices.filter((r) => !ya.has(r)), v = new Set(cola);
  for (const r of v) for (const m of leer(r).matchAll(/(?:^|[;}\n])\s*(?:import|export)\s*(?:[\w$*{},\s]+?\s*from\s*)?["']([^"']+)["']/g)) { const x = resolver(r, m[1]); if (!ya.has(x)) v.add(x); }
  return [...v];
}
export function bloque() {
  const partida = grafo([leer('index.html').match(/<script type="module" src="([^"]+)"/)[1]]);
  const vista = grafo([resolver('src/game/vista.js', leer('src/game/vista.js').match(/import\('(\.\/v3d\/[^']+)'\)/)[1])], new Set(partida));
  const enlace = (r) => `  <link rel="modulepreload" href="${r}">`;
  return [...partida.map(enlace), '  <template id="precarga-3d">', ...vista.map((r) => `  ${enlace(r)}`), '  </template>'].join('\n');
}
const RE = /(<!-- precarga:inicio[^\n]*-->\r?\n)[\s\S]*?([ ]*<!-- precarga:fin -->)/;
export const escrito = (html = leer('index.html')) => html.match(RE)[0].split(/\r?\n/).slice(1, -1).join('\n');

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  writeFileSync(path.join(raiz, 'index.html'), leer('index.html').replace(RE, (_, a, b) => `${a}${bloque()}\n${b}`));
  console.log(`${bloque().match(/<link/g).length} módulos en index.html`);
}
