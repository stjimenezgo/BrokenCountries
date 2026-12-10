// Mutación del código (no de los datos): copia las piezas de suelo común a una carpeta temporal, rompe una línea
// a la vez y comprueba que `node tools/pruebas.js` se pone en rojo. Un mutante que sigue en verde es una prueba que no muerde.
//   node tools/mutar.js
// No toca el repositorio: trabaja en una copia en la carpeta temporal del sistema.
// INV: el mutante «A1 neutro consume sorteos» sobrevive a propósito: es equivalente (las guardas internas de pesosA1
//      ya impiden los sorteos aunque se quite el `return` temprano). Todo otro mutante vivo es una prueba que falta.
import { cpSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const repo =path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = path.join(tmpdir(), 'brokencountries-mutar');
if (existsSync(tmp)) rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp, { recursive: true });
cpSync(path.join(repo, 'motores', 'nucleo'), path.join(tmp, 'motores', 'nucleo'), { recursive: true });
cpSync(path.join(repo, 'motores', 'm0'), path.join(tmp, 'motores', 'm0'), { recursive: true });
mkdirSync(path.join(tmp, 'motores', 'pruebas'), { recursive: true });
for (const f of ['contrato', 'azar', 'procedencia', 'sello']) cpSync(path.join(repo, 'motores', 'pruebas', `${f}.prueba.js`), path.join(tmp, 'motores', 'pruebas', `${f}.prueba.js`));
mkdirSync(path.join(tmp, 'tools'), { recursive: true });
cpSync(path.join(repo, 'tools', 'pruebas.js'), path.join(tmp, 'tools', 'pruebas.js'));
mkdirSync(path.join(tmp, 'datos'), { recursive: true });
for (const f of ['ecuaciones_motores', 'acople_aleatorio', 'procedencia', 'patrones', 'sello', 'matriz_choques', 'catalogo_fuentes']) cpSync(path.join(repo, 'datos', `${f}.json`), path.join(tmp, 'datos', `${f}.json`));
cpSync(path.join(repo, 'datos', 'motores'), path.join(tmp, 'datos', 'motores'), { recursive: true });
writeFileSync(path.join(tmp, 'package.json'), '{"type":"module"}\n');

const correr = () => spawnSync('node', ['tools/pruebas.js'], { cwd: tmp, encoding: 'utf8' });
const base = correr();
console.log('línea base:', base.status === 0 ? 'verde' : 'ROJA (no se puede mutar)');
if (base.status !== 0) { console.log(base.stdout.slice(-1500)); process.exit(1); }

// [archivo, texto exacto a romper, reemplazo, qué se rompe]
const M = [
  ['motores/nucleo/contrato.js', 'if (!(posDueno < posLector))', 'if (!(posDueno > posLector))', 'el orden del paso se invierte'],
  ['motores/nucleo/contrato.js', 'else if (canonico(copias.get(id)) !== canonico(m))', 'else if (false)', 'una copia de motor distinta de su archivo pasa'],
  ['motores/nucleo/contrato.js', "if (!copias.has(id)) fallas.push", "if (false) fallas.push", 'un motor sin copia en ecuaciones_motores.json pasa'],
  ['motores/nucleo/contrato.js', "if (l.tipo === 'anterior' || l.tipo === 'fuera') continue;", "if (l.tipo === 'fuera') continue;", 'el año anterior se trata como mismo año'],
  ['motores/nucleo/contrato.js', 'if (vistos.has(v.id)) {', 'if (false) {', 'no se detecta el id repetido (dos dueños)'],
  ['motores/nucleo/contrato.js', 'if (prefijo(e) !== v.dueno) f.push', 'if (false) f.push', 'no se mira la ecuación de otro motor'],
  ['motores/nucleo/contrato.js', 'if (a.length !== c.aristas.length)', 'if (false)', 'no se compara el número de aristas'],
  ['motores/nucleo/contrato.js', 'if (e.de !== g.de || e.a !== g.a)', 'if (false)', 'no se compara de ni a'],
  ['motores/nucleo/contrato.js', 'else if (sitios.length > 1)', 'else if (sitios.length > 2)', 'una ecuación en dos lugares pasa'],
  ['motores/nucleo/contrato.js', "if (sitios.length === 0) f.push", "if (false) f.push", 'una ecuación sin lugar pasa'],
  ['motores/nucleo/contrato.js', "if (l.paso !== pasoLector)", "if (false)", 'el número de paso del cierre no se comprueba'],
  ['motores/nucleo/azar.js', 'Math.exp(sigma * z - 0.5 * sigma * sigma)', 'Math.exp(sigma * z)', 'A1 sin la corrección −σ²/2'],
  ['motores/nucleo/azar.js', 'const kappa = 1 / (1 - pi);', 'const kappa = 1;', 'A1 con κ = 1'],
  ['motores/nucleo/azar.js', 'if (sigma === 0 && pi === 0) return w;', 'if (false) return w;', 'A1 neutro consume sorteos'],
  ['motores/nucleo/azar.js', 'Math.imul(rotl(Math.imul(this.s1, 5), 7), 9)', 'Math.imul(rotl(Math.imul(this.s1, 5), 8), 9)', 'xoshiro128** con otra rotación'],
  ['motores/nucleo/azar.js', 'const partes = [fnv1a64(motor), BigInt.asUintN(64, BigInt(anio)), fnv1a64(flujo), BigInt.asUintN(64, BigInt(unidad))];', 'const partes = [fnv1a64(motor), 0n, fnv1a64(flujo), BigInt.asUintN(64, BigInt(unidad))];', 'la mezcla ignora el año'],
  ['motores/nucleo/azar.js', "const ok = typeof s === 'bigint' ? s >= 1n && s <= M64 : Number.isSafeInteger(s) && s >= 1;", "const ok = typeof s === 'bigint' ? s >= 0n && s <= M64 : Number.isSafeInteger(s) && s >= 0;", 'la semilla 0 se acepta'],
  ['motores/nucleo/azar.js', "fabrica.flujo(emisor, 'A1eta', t).normal()", "fabrica.flujo(enlace, 'A1eta', t).normal()", 'el factor común sale del enlace y no del emisor'],
  ['motores/nucleo/azar.js', "const pasa = fabrica.flujo(enlace, 'A1B', t).uniforme() < 1 - pi;", "const pasa = fabrica.flujo(enlace, 'A1', t).uniforme() < 1 - pi;", 'el corte comparte flujo con ε'],
  ['motores/nucleo/azar.js', 'const paso = Math.sqrt(1 - phi * phi);', 'const paso = 1;', 'z pierde su normalización (no es estacionario)'],
  ['motores/m0/procedencia.js', "const comun = a === b ? ['(el mismo cruce)']", "const comun = a === b ? []", 'el mismo cruce ya no cuenta'],
  ['motores/m0/procedencia.js', 'return a < d && c < b;', 'return a <= d && c <= b;', 'periodos que solo se tocan en el borde'],
  ['motores/m0/procedencia.js', 'if (alias.has(id)) return', 'if (false) return', 'ids_unidos no resuelve'],
  ['motores/m0/procedencia.js', "for (const d of (campo ?? '').match(RE_DOI) ?? []) sumar", "for (const d of []) sumar", 'M0.11 no mira el DOI'],
  ['motores/m0/procedencia.js', 'if (titulo.length >= 4) sumar', 'if (false) sumar', 'M0.11 no mira año y título'],
  ['motores/m0/procedencia.js', 'if (clases.length <= 1) {', 'if (clases.length <= 2) {', 'dos roles pasan'],
  ['motores/m0/procedencia.js', 'if (a.canal !== b.canal || a.clase === b.clase) continue;', 'if (a.clase === b.clase) continue;', 'canales distintos se mezclan'],
  ['motores/m0/procedencia.js', 'if (e.id && marcadas.has(e.id) && clasesDe(e).length)', 'if (false)', 'las fuentes marcadas como no encontradas pasan'],
  ['motores/m0/procedencia.js', 'const obsoletos = pendientes.filter((p) => !vivas.has(llave(p)));', 'const obsoletos = [];', 'los pendientes obsoletos no se avisan'],
  ['motores/m0/sello.js', "c.estado === 'verificado' && USOS_QUE_PRUEBAN", 'USOS_QUE_PRUEBAN'.replace('USOS_QUE_PRUEBAN', 'true && USOS_QUE_PRUEBAN'), 'lo por verificar entra al sello'],
  ['motores/m0/sello.js', 'valor: c.valor, unidad', 'unidad', 'el valor no entra al sello'],
  ['motores/m0/sello.js', 'if (hoy.huella !== sello.huella)', 'if (false)', 'verificarSello ignora la huella'],
  ['motores/m0/sello.js', 'if (sello.n_criterios_sellados !== hoy.n_criterios_sellados)', 'if (false)', 'verificarSello ignora el conteo'],
  ['motores/nucleo/canon.js', 'const claves = Object.keys(valor).sort();', 'const claves = Object.keys(valor);', 'el canónico no ordena las claves'],
  ['motores/nucleo/canon.js', "if (!Number.isFinite(valor)) throw", "if (false) throw", 'NaN pasa al canónico'],
];

let vivos = 0;
for (const [archivo, de, a, que] of M) {
  const ruta = path.join(tmp, archivo);
  const original = readFileSync(ruta, 'utf8');
  if (!original.includes(de)) { console.log(`NO ENCUENTRA  ${archivo}: ${que}`); vivos++; continue; }
  writeFileSync(ruta, original.replace(de, a));
  const r = correr();
  writeFileSync(ruta, original);
  const fallas = (r.stdout.match(/FALLA /g) ?? []).length + (r.stdout.match(/NO CARGA/g) ?? []).length;
  const muerto = r.status !== 0;
  if (!muerto) vivos++;
  console.log(`${muerto ? 'muerto ' : 'VIVO   '} ${archivo.padEnd(28)} ${que}${muerto ? ` (${fallas} pruebas en rojo)` : ''}`);
}
console.log(`\n${M.length} mutantes, ${M.length - vivos} detectados, ${vivos} vivos`);
