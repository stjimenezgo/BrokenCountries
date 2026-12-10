// Ejecutor mínimo de pruebas, sin dependencias.
//   node tools/pruebas.js [filtro] [--lista]     (npm run pruebas)
// Corre cada motores/pruebas/*.prueba.js. Un archivo exporta `pruebas`, una lista de [nombre, función]
// (o {nombre, fn}); la función puede ser async y falla si lanza. También acepta `export default` con esa lista
// o con una función que la devuelva, y exportaciones sueltas cuyo nombre empiece con «prueba».
// Convención: el nombre que empieza con «MUTANTE» es una prueba de mutación: arma una entrada rota a propósito
// (dos dueños, dos roles, un sello alterado) y pasa solo si la comprobación la DETECTA.
// Sale con código 1 si algo falla o si un archivo no carga.
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const carpeta = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'motores', 'pruebas');
const args = process.argv.slice(2);
const filtro = args.find((a) => !a.startsWith('--'));
const soloLista = args.includes('--lista');

const normalizar = (lista, archivo) => lista.map((p) => (Array.isArray(p) ? { nombre: p[0], fn: p[1] } : { nombre: p.nombre, fn: p.fn })).map((p) => ({ ...p, archivo }));

async function leer(archivo) {
  const mod = await import(pathToFileURL(path.join(carpeta, archivo)).href);
  let lista = [];
  if (Array.isArray(mod.pruebas)) lista = normalizar(mod.pruebas, archivo);
  else if (Array.isArray(mod.default)) lista = normalizar(mod.default, archivo);
  else if (typeof mod.default === 'function') lista = normalizar(await mod.default(), archivo);
  const sueltas = Object.entries(mod).filter(([k, f]) => k.startsWith('prueba') && typeof f === 'function').map(([k, f]) => ({ nombre: k, fn: f, archivo }));
  return [...lista, ...sueltas];
}

const archivos = readdirSync(carpeta).filter((n) => n.endsWith('.prueba.js')).sort();
let total = 0;
let mutantes = 0;
let fallas = 0;
const cargaFallida = [];
const inicio = Date.now();

for (const archivo of archivos) {
  let lista;
  try { lista = await leer(archivo); } catch (e) {
    cargaFallida.push(archivo);
    console.log(`${archivo}: NO CARGA: ${e.message}`);
    continue;
  }
  lista = lista.filter((p) => !filtro || archivo.includes(filtro) || p.nombre.toLowerCase().includes(filtro.toLowerCase()));
  if (lista.length === 0) continue;
  console.log(`\n${archivo}`);
  for (const p of lista) {
    if (soloLista) { console.log(`  ${p.nombre}`); continue; }
    const t0 = Date.now();
    total++;
    if (/^MUTANTE/.test(p.nombre)) mutantes++;
    try {
      await p.fn();
      console.log(`  ok     ${p.nombre} (${Date.now() - t0} ms)`);
    } catch (e) {
      fallas++;
      console.log(`  FALLA  ${p.nombre}`);
      console.log('         ' + String(e.message ?? e).split('\n').join('\n         '));
    }
  }
}

if (soloLista) process.exit(0);
const seg = ((Date.now() - inicio) / 1000).toFixed(1);
console.log(`\n${total} pruebas (${mutantes} de mutación), ${fallas} fallas${cargaFallida.length ? `, ${cargaFallida.length} archivos que no cargan` : ''} en ${seg} s`);
process.exit(fallas || cargaFallida.length ? 1 : 0);
