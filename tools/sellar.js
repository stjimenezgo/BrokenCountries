// Sello de los patrones (D9: lo guarda Edwin o Steven, siempre alguien que no construye el modelo).
//   node tools/sellar.js              → calcula la huella de los patrones sellables y escribe datos/sello.json
//   node tools/sellar.js --verificar  → solo compara datos/patrones.json con datos/sello.json (sale con 1 si difieren)
//   node tools/sellar.js --fecha=2026-12-09   → fija la fecha del sello (por defecto, la de hoy)
// Imprime además un mensaje corto para quien guarde el sello. Este guion NO envía nada.
// INV: la huella no depende de la fecha ni de las notas; sellar dos veces seguidas da la misma huella.
// TRAMPA: si la huella cambia, la anterior pasa al historial: quien guarda el sello debe recibir la nueva y
//         comparar con la que guardó, no con la de este archivo (que lo escribe quien construye).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { calcularSello, verificarSello } from '../motores/m0/sello.js';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rutaPatrones = path.join(raiz, 'datos', 'patrones.json');
const rutaSello = path.join(raiz, 'datos', 'sello.json');
const arg = (nombre) => process.argv.find((a) => a.startsWith(`--${nombre}=`))?.slice(nombre.length + 3);
const hoy = arg('fecha') ?? new Date().toISOString().slice(0, 10);

const patrones = JSON.parse(readFileSync(rutaPatrones, 'utf8'));
const previo = existsSync(rutaSello) ? JSON.parse(readFileSync(rutaSello, 'utf8')) : null;

if (process.argv.includes('--verificar')) {
  const r = verificarSello(patrones, previo);
  if (r.ok) {
    console.log(`Sello vigente: ${previo.huella} (${previo.n_criterios_sellados} criterios de ${previo.patrones_sellados.length} patrones, sellado el ${previo.fecha}).`);
    process.exit(0);
  }
  console.log('SELLO ROTO: los patrones ya no coinciden con datos/sello.json');
  for (const m of r.motivos) console.log('  - ' + m);
  process.exit(1);
}

const s = calcularSello(patrones);
const historial = previo?.historial ?? [];
if (previo && previo.huella !== s.huella) historial.push({ fecha: previo.fecha, huella: previo.huella, n_criterios_sellados: previo.n_criterios_sellados });

const sello = {
  version: 1,
  fecha: previo && previo.huella === s.huella ? previo.fecha : hoy,
  algoritmo: 'SHA-256 de la forma canónica (claves ordenadas, sin espacios, UTF-8 sin BOM) de la proyección sellable de datos/patrones.json: motores/m0/sello.js',
  huella: s.huella,
  patrones_sellados: s.patrones_sellados,
  n_criterios_sellados: s.n_criterios_sellados,
  fuera_del_sello: s.fuera_del_sello,
  guarda: previo?.guarda ?? { estado: 'pendiente', quien: null, nota: 'D9: la guarda Edwin o Steven, alguien que no construye el modelo. Falta decidir cuál de los dos.' },
  reglas: 'Entran solo los criterios en estado «verificado» de los patrones de calibración y reservados. Para que un criterio «por verificar» entre al sello hay que cotejarlo con la fuente primaria, cambiar su estado en datos/patrones.json y sellar de nuevo: la huella cambia y quien la guarda recibe la nueva.',
  historial,
};
writeFileSync(rutaSello, JSON.stringify(sello, null, 1) + '\n');

const nPor = s.fuera_del_sello.criterios.filter((c) => c.motivo === 'por verificar').length;
const cambio = previo && previo.huella !== s.huella ? ` (cambió: la anterior era ${previo.huella.slice(0, 16)}…)` : previo ? ' (sin cambios)' : '';
console.log(`datos/sello.json escrito${cambio}`);
console.log(`  huella: ${s.huella}`);
console.log(`  sellados: ${s.n_criterios_sellados} criterios de ${s.patrones_sellados.length} patrones; fuera del sello: ${nPor} por verificar y ${s.fuera_del_sello.criterios.length - nPor} que no prueban nada o son de patrones que no cuentan`);
console.log('');
console.log('--- Mensaje para quien guarde el sello (cópielo; esta herramienta no lo envía) ---');
console.log(`Asunto: Huella de los patrones de BrokenCountries (${sello.fecha})`);
console.log('');
console.log('Hola. Te pido que guardes esta huella de los patrones con los que se calibrará y se probará el modelo de');
console.log('contrafactuales de los planes de desarrollo. Quien construye el modelo no la guarda: la guardas tú.');
console.log('');
console.log(`SHA-256: ${s.huella}`);
console.log(`Cubre ${s.n_criterios_sellados} criterios verificados de ${s.patrones_sellados.length} patrones de datos/patrones.json (rama contrafactuales-pnd).`);
console.log(`Lo «por verificar» (${nPor} criterios) queda fuera hasta que se coteje con la fuente primaria; entonces habrá una huella nueva y te la enviaré.`);
console.log('');
console.log('Para comprobarla en cualquier momento: node tools/sellar.js --verificar');
console.log('Antes de abrir la bóveda de cualquier módulo, comprueba que la huella que guardaste sigue siendo la del repositorio.');
