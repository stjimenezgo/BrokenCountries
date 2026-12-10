// Conteo de episodios de alianza de movimientos, sindicatos o iglesias con partidos o con el gobierno, sin
// armados (cruce ideas_movimientos.alianzas de datos/matriz_choques.json, dato de contexto de M8: 11 desde
// 1994, 7 desde 2013). La cifra se contó a mano el 8-dic; este filtro la reproduce y la deja escrita.
//   node tools/alianzas_conteo.js [datos/alianzas_sociales_politicas.json]
// INV: un hecho cuenta si tiene al menos un actor social (movimiento, sindicato o iglesia), al menos un
//      partido o el gobierno, ningún armado ni narcotráfico, y empieza (`desde`) dentro de la ventana.
// TRAMPA: cuenta por el año en que EMPIEZA el hecho: el paro de 2021 tiene desde = 2019 (las
//      movilizaciones de noviembre de 2019) y cuenta en «desde 2013» igual. Un hecho sin `desde` no cuenta.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const SOCIALES = ['movimiento', 'sindicato', 'iglesia'];
export const POLITICOS = ['partido', 'gobierno'];
export const ARMADOS = ['armado_guerrilla', 'armado_paramilitar', 'narcotrafico'];

export function esEpisodioSocialPolitico(hecho) {
  const t = new Set((hecho.actores ?? []).map((a) => a.tipo));
  return SOCIALES.some((k) => t.has(k)) && POLITICOS.some((k) => t.has(k)) && !ARMADOS.some((k) => t.has(k));
}

export function episodiosSocialesPoliticos(hechos, { desde = 1994, hasta = 2026 } = {}) {
  return hechos.filter((h) => Number.isFinite(h.desde) && h.desde >= desde && h.desde <= hasta && esEpisodioSocialPolitico(h));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ruta = process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'datos', 'alianzas_sociales_politicas.json');
  const hechos = JSON.parse(readFileSync(ruta, 'utf8'));
  const todos = episodiosSocialesPoliticos(hechos);
  const recientes = episodiosSocialesPoliticos(hechos, { desde: 2013 });
  console.log(`${todos.length} episodios desde 1994 (${recientes.length} desde 2013)`);
  for (const h of todos) console.log(`  ${h.desde} ${h.id}`);
}
