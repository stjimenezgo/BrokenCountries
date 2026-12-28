// Lo que index.html sabe de los módulos del juego: el importmap (la versión de cada uno) y la lista que se pide por adelantado. Sin esa lista el navegador
// descubre los imports de a un nivel por viaje, y el juego espera seis viajes.
//   node herramientas/arranque/precarga.mjs     reescribe index.html. Correrlo al agregar, quitar o mover un módulo.
// VERSION: subirla al publicar un cambio que toque varios archivos que dependen entre sí. GitHub Pages deja cada archivo diez minutos en el navegador y no vencen
//      a la vez: con el mismo número, quien entre recién publicado mezcla archivos viejos y nuevos; con otro, los pide todos.
// INV: lo de la vista 3D va en una plantilla, que no se pide sola: index.html la suelta después del primer cuadro. Pedido todo junto, le quitaba la red a la
//      foto y a los estilos. motores/pruebas/arranque.prueba.js exige que index.html esté al día.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const VERSION = 10;
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const leer = (r) => readFileSync(path.join(raiz, r), 'utf8');
const FIJOS = { three: './vendor/three/build/three.module.js', 'three/addons/': './vendor/three/examples/jsm/' };   // three va vendorizado (sin CDN ni descargas)

function resolver(desde, que) {
  if (que.startsWith('.')) return path.posix.join(path.posix.dirname(desde), que);
  const k = Object.keys(FIJOS).sort((a, b) => b.length - a.length).find((x) => que === x || (x.endsWith('/') && que.startsWith(x)));
  return path.posix.normalize(FIJOS[k] + que.slice(k.length));
}
// Imports estáticos, por niveles. Los `import()` no cuentan: la vista 3D entra como segunda raíz y la clásica no se adelanta.
function grafo(raices, ya = new Set()) {
  const cola = raices.filter((r) => !ya.has(r)), v = new Set(cola);
  for (const r of v) for (const m of leer(r).matchAll(/(?:^|[;}\n])\s*(?:import|export)\s*(?:[\w$*{},\s]+?\s*from\s*)?["']([^"']+)["']/g)) { const x = resolver(r, m[1]); if (!ya.has(x)) v.add(x); }
  return [...v];
}

// index.html con el importmap, la lista y la versión de los estilos al día.
export function alDia(html = leer('index.html')) {
  const partida = grafo(['src/game/game.js']), vista = grafo(['src/game/v3d/vista3d.js'], new Set(partida)), clasica = grafo(['src/game/iso.js'], new Set([...partida, ...vista]));
  const conVersion = (r) => (r.startsWith('src/') ? `${r}?v=${VERSION}` : r), enlace = (r) => `  <link rel="modulepreload" href="${conVersion(r)}">`;
  const mapa = { ...FIJOS };
  for (const r of [...partida, ...vista, ...clasica]) if (r.startsWith('src/')) mapa[`./${r}`] = `./${conVersion(r)}`;
  const bloque = [`  <script type="importmap">${JSON.stringify({ imports: mapa })}</script>`, ...partida.map(enlace), '  <template id="precarga-3d">', ...vista.map((r) => `  ${enlace(r)}`), '  </template>'].join('\n');
  return html.replace(/(<!-- precarga:inicio[^\n]*-->\n)[\s\S]*?([ ]*<!-- precarga:fin -->)/, (_, a, b) => `${a}${bloque}\n${b}`)
    .replace(/(href="css\/\w+\.css)(?:\?v=\d+)?"/g, `$1?v=${VERSION}"`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const html = alDia();
  writeFileSync(path.join(raiz, 'index.html'), html);
  console.log(`${html.match(/rel="modulepreload"/g).length} módulos en index.html, versión ${VERSION}`);
}
