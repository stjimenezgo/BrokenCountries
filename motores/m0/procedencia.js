// M0.12 · Prueba de procedencia (F). Un estudio, un rol; el evento que fija un parámetro no lo valida;
// un periodo de una base no calibra y valida el mismo canal; todo id tiene fuente.
//
// F = (estudios con dos roles excluyentes) + (pares evento: fija y valida) + (periodos que calibran y validan
//     el mismo canal) + (ids sin fuente). Solo pasa con F = 0.
// Faltan dos de las seis fallas de M0.12 (contrafactual «efecto» con magnitud de un patrón y evento sin clase
// válida): piden el etiquetado M0.21 y la ficha de cada contrafactual, que no son de E0.
//
// Entradas: datos/procedencia.json (el registro, armado por tools/armar_procedencia.js), datos/matriz_choques.json
// (de dónde sale qué evento fija o valida) y datos/catalogo_fuentes.json (de dónde sale cada id).
// INV: las fallas conocidas salen como falla igual (F cuenta todo) pero marcadas `pendiente` con su razón; una
//      falla que no está en `pendientes` es nueva, y un pendiente que ya no falla es obsoleto (también es falla de prueba).
// TRAMPA: R^exc es solo de estudios. Las bases de datos (series, paneles, microdatos) se juzgan por periodo.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const datos = (n) => path.join(aqui, '..', '..', 'datos', n);
export const RUTA_PROCEDENCIA = datos('procedencia.json');

export function cargarEntradas({ procedencia, matriz, catalogo } = {}) {
  const leer = (n) => JSON.parse(readFileSync(datos(n), 'utf8'));
  return {
    procedencia: procedencia ?? leer('procedencia.json'),
    matriz: matriz ?? Object.values(leer('matriz_choques.json')),
    catalogo: catalogo ?? leer('catalogo_fuentes.json'),
  };
}

export const CLASES_EXCLUSIVAS = ['ancla', 'calibracion', 'reservado'];
const TIPOS_DE_ESTUDIO = new Set(['estudio', 'replicacion', 'documento', 'patrón']);

// --- periodos: 'YYYY' o 'YYYYTq'; [desde, hasta] inclusivos; null = sin periodo declarado (se solapa con todo)
function parteDePeriodo(texto, fin) {
  if (texto == null) return fin ? Infinity : -Infinity;
  const m = String(texto).match(/^(\d{4})(?:T([1-4]))?$/);
  if (!m) throw new Error(`periodo no reconocido: ${texto}`);
  const anio = Number(m[1]);
  if (m[2] === undefined) return fin ? anio + 1 : anio;
  const q = Number(m[2]);
  return fin ? anio + q / 4 : anio + (q - 1) / 4;
}
export function intervalo(periodo) {
  if (periodo == null) return [-Infinity, Infinity];
  return [parteDePeriodo(periodo[0], false), parteDePeriodo(periodo[1], true)];
}
export function seSolapan(p, q) {
  const [a, b] = intervalo(p);
  const [c, d] = intervalo(q);
  return a < d && c < b;
}

// --- ids
export function indexarCatalogo(catalogo) {
  const ids = new Map();
  const alias = new Map();
  for (const f of catalogo) {
    ids.set(f.id, f);
    for (const a of f.ids_unidos ?? []) alias.set(a, f.id);
  }
  return { ids, alias };
}

// M0.11: dos fichas del catálogo son un mismo estudio si comparten DOI (en url, url_datos o cita) o año y título de la
// cita. Las que lo son se juntan en una ficha con `ids_unidos`; esto lista las que siguen separadas.
// TRAMPA: el DOI puede llevar paréntesis (10.1016/S0305-750X(00)00071-1): cortar en «(» junta revistas enteras.
const RE_DOI = /10\.\d{4,9}\/[^\s,;\]]+/gi;
const RE_CITA = /\((\d{4})[a-z]?\)\.?\s+(.+?)[.?!](?:\s|$)/;
const palabras = (s) => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, '').split(/\s+/).filter(Boolean);
export function estudiosRepetidos(catalogo) {
  const grupos = new Map();
  const sumar = (llave, id) => { if (!grupos.has(llave)) grupos.set(llave, new Set()); grupos.get(llave).add(id); };
  for (const f of catalogo) {
    for (const campo of [f.url, f.url_datos, f.cita]) {
      for (const d of (campo ?? '').match(RE_DOI) ?? []) sumar(`doi:${d.replace(/[.)]+$/, '').toLowerCase()}`, f.id);
    }
    const m = (f.cita ?? '').match(RE_CITA);
    const titulo = m ? palabras(m[2]) : [];
    if (titulo.length >= 4) sumar(`titulo:${m[1]}:${titulo.slice(0, 8).join(' ')}`, f.id);
  }
  return [...grupos].filter(([, ids]) => ids.size > 1).map(([llave, ids]) => ({ llave, ids: [...ids].sort() }));
}

const RE_FICHA = /^ficha-plan-(\d{4}):\d+$/;
const RE_NOTA = /^nota:(.+)$/;
const RE_ALIANZA = /^alianzas:(.+)$/;
// Un archivo de datos/ del repositorio, para cifras que salen de contar sobre él (no de una fuente del catálogo).
const RE_ARCHIVO = /^archivo:(datos\/[\w.-]+\.json)$/;

// Devuelve { ok, via } o { ok: false, razon }.
export function resolverId(id, { catalogo: { ids, alias }, internas }) {
  if (typeof id !== 'string' || id === '') return { ok: false, razon: 'id vacío' };
  if (ids.has(id)) return { ok: true, via: 'catalogo', id };
  if (alias.has(id)) return { ok: true, via: 'ids_unidos', id: alias.get(id) };
  let m = id.match(RE_FICHA);
  if (m) return internas.fichas?.includes(`pnd-${m[1]}`) ? { ok: true, via: 'ficha' } : { ok: false, razon: `no hay ficha del plan ${m[1]}` };
  m = id.match(RE_NOTA);
  if (m) return internas.notas?.includes(m[1]) ? { ok: true, via: 'nota' } : { ok: false, razon: `no hay nota «${m[1]}»` };
  m = id.match(RE_ALIANZA);
  if (m) return internas.alianzas?.includes(m[1]) ? { ok: true, via: 'alianza' } : { ok: false, razon: `no hay alianza «${m[1]}» en datos/alianzas_*.json` };
  // Antes que «base:sub»: «archivo:» no es un id del catálogo con una cita dentro.
  m = id.match(RE_ARCHIVO);
  if (m) return internas.archivos?.includes(m[1]) ? { ok: true, via: 'archivo' } : { ok: false, razon: `no hay archivo «${m[1]}» en el registro de fuentes internas` };
  if (id.startsWith('archivo:')) return { ok: false, razon: 'una cita «archivo:» solo puede nombrar un JSON de datos/ (datos/nombre.json)' };
  // «base:sub»: una cita dentro de una fuente del catálogo (por ejemplo, un estudio dentro de un informe)
  const i = id.indexOf(':');
  if (i > 0) {
    const base = resolverId(id.slice(0, i), { catalogo: { ids, alias }, internas });
    if (base.ok) return { ok: true, via: 'sub-cita', id: base.id ?? id.slice(0, i) };
  }
  return { ok: false, razon: 'no está en el catálogo, ni en ids_unidos, ni en el registro de fuentes internas' };
}

// ---------------------------------------------------------------------------------------------------
function clasesDe(estudio) {
  return [...new Set((estudio.usos ?? []).map((u) => u.clase).filter((c) => CLASES_EXCLUSIVAS.includes(c)))];
}

function fallasDeRoles(proc) {
  const f = [];
  const particiones = proc.particiones ?? [];
  for (const e of proc.estudios ?? []) {
    if (!TIPOS_DE_ESTUDIO.has(e.tipo)) continue;
    const clases = clasesDe(e);
    const clave = e.id ?? e.clave;
    if (clases.length <= 1) {
      // «Un estudio, un rol»: el rol declarado es el que muestran sus usos.
      const esperado = clases[0] ?? null;
      if ((e.rol ?? null) !== esperado) f.push({ tipo: 'dos_roles', clave, detalle: `declara rol ${e.rol ?? 'ninguno'} y sus usos dan ${esperado ?? 'ninguno'}`, dato: 'rol_declarado' });
      continue;
    }
    const cubren = particiones.filter((p) => (p.fuentes ?? []).includes(e.id));
    const dichas = clases.map((c) => `${c} (${[...new Set(e.usos.filter((u) => u.clase === c).map((u) => u.motor))].join(', ')})`).join(' y ');
    if (cubren.length === 0) {
      f.push({ tipo: 'dos_roles', clave, detalle: `${dichas}, sin partición registrada` });
      continue;
    }
    const explicadas = new Set(cubren.flatMap((p) => (p.partes ?? []).map((x) => x.clase)));
    const sinExplicar = clases.filter((c) => !explicadas.has(c));
    if (sinExplicar.length) f.push({ tipo: 'dos_roles', clave, detalle: `${dichas}; la partición ${cubren.map((p) => p.id).join(', ')} no registra el rol ${sinExplicar.join(', ')}` });
  }
  return f;
}

// Pares de partes de una partición que miden el mismo canal con papeles distintos y periodos que se tocan.
function fallasDeParticiones(proc) {
  const f = [];
  for (const p of proc.particiones ?? []) {
    const partes = p.partes ?? [];
    for (let i = 0; i < partes.length; i++) {
      for (let j = i + 1; j < partes.length; j++) {
        const a = partes[i];
        const b = partes[j];
        if (a.canal !== b.canal || a.clase === b.clase) continue;
        if (!seSolapan(a.periodo, b.periodo)) continue;
        const calVal = [a.clase, b.clase].every((c) => c === 'calibracion' || c === 'reservado');
        const texto = (p) => p.map((x) => x ?? '…').join(' a ');
        const tocan = a.periodo == null || b.periodo == null ? 'sin periodo declarado' : `se tocan ${texto(a.periodo)} y ${texto(b.periodo)}`;
        f.push({
          tipo: calVal ? 'periodo_calibra_y_valida' : 'dos_roles',
          clave: `${p.id}|${a.canal}`,
          detalle: `${(p.fuentes ?? []).join(', ') || p.id}, canal «${a.canal}»: ${a.motor} ${a.clase} y ${b.motor} ${b.clase}; ${tocan}`,
        });
      }
    }
  }
  return f;
}

// E^fija (calibración o anclaje) frente a E^val: el mismo cruce, o dos cruces con un motor receptor en común,
// salvo que el registro diga que miden variables distintas (d = 1).
export function fallasDeEventos(matriz, variablesDistintas = []) {
  const fija = new Map();
  const valida = new Map();
  const anota = (m, e, c) => { if (!m.has(e)) m.set(e, new Set()); m.get(e).add(c); };
  for (const c of matriz) {
    for (const e of [...(c.eventos_calibracion ?? []), ...(c.eventos_anclaje ?? [])]) anota(fija, e, c.id);
    for (const e of c.eventos_validacion ?? []) anota(valida, e, c.id);
  }
  const porId = new Map(matriz.map((c) => [c.id, c]));
  const distintas = new Set(variablesDistintas.flatMap((d) => [`${d.evento}|${d.cruces[0]}|${d.cruces[1]}`, `${d.evento}|${d.cruces[1]}|${d.cruces[0]}`]));
  const fallas = [];
  const avisos = [];
  for (const [e, cf] of fija) {
    if (!valida.has(e)) continue;
    const pares = [];
    const soloFamilia = [];
    for (const a of cf) {
      for (const b of valida.get(e)) {
        if (distintas.has(`${e}|${a}|${b}`)) continue;
        const A = porId.get(a);
        const B = porId.get(b);
        const comun = a === b ? ['(el mismo cruce)'] : (A.modulos ?? []).filter((m) => (B.modulos ?? []).includes(m));
        if (comun.length) pares.push({ fija: a, valida: b, comun });
        else if (A.choque === B.choque) soloFamilia.push({ fija: a, valida: b });
      }
    }
    if (pares.length) fallas.push({ tipo: 'evento_fija_y_valida', clave: e, pares, detalle: `fija en ${[...new Set(pares.map((p) => p.fija))].join(', ')} y valida en ${[...new Set(pares.map((p) => p.valida))].join(', ')} (motor común: ${[...new Set(pares.flatMap((p) => p.comun))].join(', ')})` });
    // Aviso W: fija en un cruce y valida en otro de la misma familia sin motor común. No bloquea.
    if (soloFamilia.length) avisos.push({ tipo: 'evento_misma_familia', clave: e, pares: soloFamilia.length, tambien_falla: pares.length > 0, detalle: 'fija y valida dentro de una familia sin motor común: la validación se publica como informativa' });
  }
  return { fallas, avisos };
}

function fallasDeIds(entradas, internas, idx) {
  const { procedencia: proc, matriz, catalogo } = entradas;
  const usos = new Map(); // id -> dónde se usa
  const anota = (id, donde) => { if (!usos.has(id)) usos.set(id, new Set()); usos.get(id).add(donde); };
  for (const e of proc.estudios ?? []) if (e.id) anota(e.id, 'procedencia.json');
  for (const p of proc.particiones ?? []) for (const id of p.fuentes ?? []) anota(id, `partición ${p.id}`);
  for (const c of matriz) for (const p of c.parametros ?? []) if (p.id_fuente) anota(p.id_fuente, `${c.id} (${p.rol})`);
  const f = [];
  for (const [id, dondes] of usos) {
    const r = resolverId(id, { catalogo: idx, internas });
    if (!r.ok) f.push({ tipo: 'id_sin_fuente', clave: id, detalle: `${r.razon}; se usa en ${[...dondes].slice(0, 3).join(', ')}` });
  }
  // Una fuente que el propio catálogo marca como «no encontrada» no puede dar un rol.
  const marcadas = new Map(catalogo.filter((x) => x.marca).map((x) => [x.id, x.marca]));
  for (const e of proc.estudios ?? []) {
    if (e.id && marcadas.has(e.id) && clasesDe(e).length) f.push({ tipo: 'id_sin_fuente', clave: e.id, detalle: `el catálogo la marca: ${marcadas.get(e.id)}` });
  }
  return f;
}

// Avisos que no cuentan en F: bases de datos que calibran y validan en un mismo motor sin partición estructurada.
function avisosDeBases(proc) {
  const av = [];
  const cubiertas = new Set((proc.particiones ?? []).flatMap((p) => p.fuentes ?? []));
  for (const e of proc.estudios ?? []) {
    if (TIPOS_DE_ESTUDIO.has(e.tipo) || cubiertas.has(e.id)) continue;
    const porMotor = new Map();
    for (const u of e.usos ?? []) {
      if (u.clase !== 'calibracion' && u.clase !== 'reservado') continue;
      if (!porMotor.has(u.motor)) porMotor.set(u.motor, new Set());
      porMotor.get(u.motor).add(u.clase);
    }
    const motores = [...porMotor].filter(([, s]) => s.size > 1).map(([m]) => m);
    if (motores.length) av.push({ tipo: 'particion_sin_registrar', clave: e.id, detalle: `calibra y valida en ${motores.join(', ')} con periodos en texto libre: falta la partición estructurada` });
  }
  return av;
}

export function probarProcedencia(entradas = cargarEntradas()) {
  const { procedencia: proc, matriz, catalogo } = entradas;
  const idx = indexarCatalogo(catalogo);
  const internas = proc.fuentes_internas ?? {};
  const ev = fallasDeEventos(matriz, proc.variables_distintas ?? []);
  const todas = [...fallasDeRoles(proc), ...ev.fallas, ...fallasDeParticiones(proc), ...fallasDeIds(entradas, internas, idx)];
  const pendientes = proc.pendientes ?? [];
  const llave = (x) => `${x.tipo}|${x.clave}`;
  const mapa = new Map(pendientes.map((p) => [llave(p), p]));
  for (const x of todas) {
    const p = mapa.get(llave(x));
    if (p) { x.pendiente = true; x.razon = p.razon; }
  }
  const vivas = new Set(todas.map(llave));
  const obsoletos = pendientes.filter((p) => !vivas.has(llave(p)));
  // F: cada par evento-cruce cuenta uno; las demás fallas, una.
  const F = todas.reduce((s, x) => s + (x.pares ? x.pares.length : 1), 0);
  const porTipo = {};
  for (const x of todas) porTipo[x.tipo] = (porTipo[x.tipo] ?? 0) + (x.pares ? x.pares.length : 1);
  return { F, pasa: F === 0, fallas: todas, nuevas: todas.filter((x) => !x.pendiente), pendientes: todas.filter((x) => x.pendiente), obsoletos, avisos: [...ev.avisos, ...avisosDeBases(proc)], W: ev.avisos.reduce((s, x) => s + x.pares, 0), porTipo };
}
