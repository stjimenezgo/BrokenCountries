// Sello de los patrones (M0.20, D9): la huella SHA-256 canónica de los patrones sellables, que guarda
// Edwin o Steven (alguien que no construye el modelo).
//
// Qué entra: de cada patrón de calibración o reservado, solo los criterios en estado «verificado» cuyo uso
// pruebe algo (calibración, validación o reservado). Lo «por verificar» y el «contexto» quedan fuera.
// INV: el sello depende del contenido de prueba (id, que, valor, unidad, periodo, uso, tolerancia) y no de las
//      notas ni de las bases de verificación: se pueden mejorar sin romperlo.
// INV: mover un criterio de «por verificar» a «verificado» cambia la huella (entra al sello); el camino inverso también.
// TRAMPA: el estado del patrón (verificado, parcial, por_verificar) es derivado y no entra: lo que cuenta es cada criterio.
import { huella, canonico } from '../nucleo/canon.js';

export const USOS_QUE_PRUEBAN = new Set(['calibracion', 'validacion', 'reservado']);
export const USOS_DE_PATRON_SELLABLES = new Set(['calibracion', 'reservado']);
export const ESQUEMA_DEL_SELLO = 'patrones/1';

const usoDe = (p, c) => c.uso ?? p.uso;

export function esSellable(p, c) {
  return USOS_DE_PATRON_SELLABLES.has(p.uso) && c.estado === 'verificado' && USOS_QUE_PRUEBAN.has(usoDe(p, c));
}

function motivoDeExclusion(p, c) {
  if (!USOS_DE_PATRON_SELLABLES.has(p.uso)) return `el patrón es «${p.uso}», no de calibración ni reservado`;
  if (c.estado !== 'verificado') return 'por verificar';
  return `uso «${usoDe(p, c)}»: no prueba nada`;
}

// La proyección es lo que se hashea: determinista, sin comentarios.
export function proyeccionSellable(doc) {
  const patrones = [];
  const fuera = { patrones: [], criterios: [] };
  for (const p of doc.patrones) {
    const dentro = p.criterios.filter((c) => esSellable(p, c));
    for (const c of p.criterios) if (!esSellable(p, c)) fuera.criterios.push({ id: c.id, patron: p.n, motivo: motivoDeExclusion(p, c) });
    if (dentro.length === 0) {
      fuera.patrones.push({ n: p.n, motivo: !USOS_DE_PATRON_SELLABLES.has(p.uso) ? `el patrón es «${p.uso}»` : 'ninguno de sus criterios está verificado' });
      continue;
    }
    patrones.push({
      n: p.n,
      nombre: p.nombre,
      uso: p.uso,
      motores: p.motores,
      fuente: p.fuente,
      ids_fuente: p.ids_fuente,
      serie: p.serie,
      periodo: p.periodo,
      tolerancia: p.tolerancia,
      nulo: p.nulo,
      rechazo: p.rechazo,
      criterios: dentro.map((c) => ({ id: c.id, que: c.que, valor: c.valor, unidad: c.unidad, periodo: c.periodo, uso: usoDe(p, c), tolerancia: c.tolerancia ?? p.tolerancia })),
    });
  }
  return { proyeccion: { esquema: ESQUEMA_DEL_SELLO, patrones }, fuera };
}

export function calcularSello(doc) {
  const { proyeccion, fuera } = proyeccionSellable(doc);
  return {
    huella: huella(proyeccion),
    patrones_sellados: proyeccion.patrones.map((p) => p.n),
    n_criterios_sellados: proyeccion.patrones.reduce((s, p) => s + p.criterios.length, 0),
    fuera_del_sello: fuera,
    bytes_canonicos: canonico(proyeccion).length,
  };
}

// Compara los patrones de hoy con un sello guardado. Devuelve los motivos por los que no coincide.
export function verificarSello(doc, sello) {
  const motivos = [];
  const hoy = calcularSello(doc);
  if (!sello || typeof sello.huella !== 'string') return { ok: false, motivos: ['el sello no trae huella'], hoy };
  if (!/^[0-9a-f]{64}$/.test(sello.huella)) motivos.push('la huella del sello no es un SHA-256 en hexadecimal');
  if (hoy.huella !== sello.huella) motivos.push(`la huella cambió: el sello dice ${sello.huella.slice(0, 16)}… y los patrones dan ${hoy.huella.slice(0, 16)}…`);
  const a = JSON.stringify(sello.patrones_sellados ?? []);
  const b = JSON.stringify(hoy.patrones_sellados);
  if (a !== b) motivos.push('la lista de patrones sellados no coincide');
  if (sello.n_criterios_sellados !== hoy.n_criterios_sellados) motivos.push(`criterios sellados: el sello dice ${sello.n_criterios_sellados} y hoy hay ${hoy.n_criterios_sellados}`);
  return { ok: motivos.length === 0, motivos, hoy };
}
