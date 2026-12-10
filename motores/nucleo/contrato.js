// Contrato entre motores (ECUACIONES-MOTORES §5): dueño de cada variable, sus lectores, el momento de
// cada lectura y el orden del paso anual. Lee datos/ecuaciones_motores.json y datos/acople_aleatorio.json.
// verificarContrato() devuelve la lista de fallas; las conocidas salen marcadas `pendiente` con su razón.
// INV: nada se esconde. Una falla pendiente cuenta como falla; solo se distingue de una nueva.
// INV: lo pendiente sale de los propios datos (huérfanas, dobles dueños en «pendiente»): si el JSON lo
//      da por resuelto deja de salir, y si alguien reabre algo, sale como falla nueva.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { canonico } from './canon.js';

const aqui = path.dirname(fileURLToPath(import.meta.url));
export const RUTA_ECUACIONES = path.join(aqui, '..', '..', 'datos', 'ecuaciones_motores.json');
export const RUTA_ACOPLE = path.join(aqui, '..', '..', 'datos', 'acople_aleatorio.json');

// Variables que escribe «cada motor» su propia parte (cuñas, registro, bitácora). Es la única excepción
// a «un solo dueño»: ningún motor escribe la parte de otro y su lector es uno solo (M10 o M0).
export const COLECTIVAS = new Set(['todos.cunas', 'todos.registro', 'todos.bitacora']);

// Lectura del mismo año: cuándo es válida. La regla explícita de cada excepción:
//  - cierre (paso 10): M5 aprueba y luego M10 registra; lee todo lo que ya corrió.
//  - zoom (paso 11): M9 corre y luego M10 compara; solo cuando se pide.
const RE_CIERRE = /^mismo año, en el cierre \(paso (\d+)\)$/;
const RE_ZOOM = /^mismo año, en el paso (\d+) \(solo cuando se pide el zoom\)$/;
const RE_MOTOR = /^M\d+$/;

export function clasificarMomento(texto) {
  const t = String(texto ?? '').trim();
  if (t === 'fuera del paso') return { tipo: 'fuera' };
  if (t === 'año anterior') return { tipo: 'anterior' };
  if (t === 'mismo año') return { tipo: 'mismo' };
  let m = t.match(RE_CIERRE);
  if (m) return { tipo: 'cierre', paso: Number(m[1]) };
  m = t.match(RE_ZOOM);
  if (m) return { tipo: 'zoom', paso: Number(m[1]) };
  return { tipo: 'desconocido', texto: t };
}

const motoresDeEtiqueta = (s) => String(s).match(/M\d+/g) ?? [];
const prefijo = (idEcuacion) => String(idEcuacion).split('.')[0];

export class Contrato {
  constructor(ecuaciones, acople) {
    this.raw = ecuaciones;
    this.acople = acople;
    this.variables = ecuaciones.contrato ?? [];
    this.aristas = ecuaciones.aristas ?? [];
    this.pasoAnual = ecuaciones.paso_anual ?? [];
    this.fueraDelPaso = ecuaciones.fuera_del_paso ?? [];
    this.motores = ecuaciones.motores ?? [];
    this.dobleDuenos = ecuaciones.dobles_duenos ?? [];
    this.huerfanas = ecuaciones.huerfanas ?? [];
    // El orden del paso: cada fila trae sus motores en el orden en que corren dentro del paso.
    this.orden = this.pasoAnual.map((p) => {
      const etiqueta = motoresDeEtiqueta(p.motor);
      const deEcuaciones = [...new Set(p.ecuaciones.map(prefijo))];
      return { orden: p.orden, etiqueta: p.motor, motores: etiqueta, motoresConEcuaciones: deEcuaciones, ecuaciones: p.ecuaciones, recibe: p.recibe_del_mismo_ano ?? [], entrega: p.entrega ?? [] };
    });
    this.pasoCierre = this.orden.find((p) => p.motores.includes('M5') && p.motores.includes('M10'))?.orden ?? null;
    this.pasoZoom = this.orden.find((p) => p.motores.length === 1 && p.motores[0] === 'M9')?.orden ?? null;
    // Motores que pueden alojar ecuaciones de cada paso: los de la etiqueta y, en el zoom, M10 (su registro).
    this.huespedes = new Map(this.orden.map((p) => [p.orden, p.orden === this.pasoZoom ? [...p.motores, 'M10'] : [...p.motores]]));
    // Paso principal de cada motor (el primero donde figura en la etiqueta); M10 y M5 tienen otro más.
    this.pasoPrincipal = new Map();
    for (const p of this.orden) for (const m of p.motores) if (!this.pasoPrincipal.has(m)) this.pasoPrincipal.set(m, p.orden);
    this.porId = new Map();
    for (const v of this.variables) if (!this.porId.has(v.id)) this.porId.set(v.id, v);
  }

  dueno(id) { return this.porId.get(id)?.dueno ?? null; }
  lectores(id) { return [...new Set(this.porId.get(id)?.lectores ?? [])]; }
  // Todas las lecturas de una variable, con su momento ya clasificado.
  lecturas(id) {
    const v = this.porId.get(id);
    return (v?.lectores_detalle ?? []).map((l) => ({ motor: l.motor, cuando: l.cuando, ...clasificarMomento(l.cuando) }));
  }
  // Momentos con que un motor lee una variable (un motor puede leerla en dos momentos).
  momentos(id, motor) { return this.lecturas(id).filter((l) => l.motor === motor); }
  // Posición dentro del año: (paso, lugar dentro del paso). Menor = corre antes.
  posicion(motor, paso) {
    const fila = this.orden.find((p) => p.orden === paso);
    const huespedes = fila ? this.huespedes.get(paso) : [];
    const i = huespedes.indexOf(motor);
    return paso + (i < 0 ? 0 : i) / 100;
  }
  pasoDeEcuacion(id) {
    for (const p of this.orden) if (p.ecuaciones.includes(id)) return p.orden;
    for (const f of this.fueraDelPaso) if (f.ecuaciones.includes(id)) return 0;
    return null;
  }
}

export function cargarContrato({ ecuaciones, acople } = {}) {
  const e = ecuaciones ?? JSON.parse(readFileSync(RUTA_ECUACIONES, 'utf8'));
  const a = acople ?? JSON.parse(readFileSync(RUTA_ACOPLE, 'utf8'));
  return new Contrato(e, a);
}

// INV: datos/ecuaciones_motores.json trae en `motores` una copia de cada datos/motores/Mk.json. Si se edita una
//      sin la otra, el contrato y la procedencia leen una especificación vieja (pasó con M8 el 9-dic).
export const RUTA_MOTORES = path.join(aqui, '..', '..', 'datos', 'motores');
export function cargarMotoresDeArchivo(carpeta = RUTA_MOTORES) {
  return Object.fromEntries(readdirSync(carpeta).filter((n) => /^M\d+\.json$/.test(n))
    .map((n) => [n.slice(0, -5), JSON.parse(readFileSync(path.join(carpeta, n), 'utf8'))]));
}
// Devuelve [{motor, detalle}] por cada copia que no es igual a su archivo, o que sobra o falta.
export function copiasDistintas(ecuaciones, archivos = cargarMotoresDeArchivo()) {
  const fallas = [], copias = new Map((ecuaciones.motores ?? []).map((m) => [m.id, m]));
  for (const [id, m] of Object.entries(archivos)) {
    if (!copias.has(id)) fallas.push({ motor: id, detalle: 'está en datos/motores y no en ecuaciones_motores.json' });
    else if (canonico(copias.get(id)) !== canonico(m)) fallas.push({ motor: id, detalle: `la copia difiere de datos/motores/${id}.json` });
  }
  for (const id of copias.keys()) if (!(id in archivos)) fallas.push({ motor: id, detalle: 'está en ecuaciones_motores.json y no en datos/motores' });
  return fallas;
}

// ---------------------------------------------------------------------------------------------------
// Las cuatro revisiones. Cada una devuelve fallas {regla, id, detalle, pendiente?, razon?}.

function unSoloDueno(c) {
  const f = [];
  const vistos = new Map();
  for (const v of c.variables) {
    if (vistos.has(v.id)) {
      const otro = vistos.get(v.id);
      f.push({ regla: 'un_dueno', id: v.id, detalle: `el id figura dos veces con dueños ${otro.dueno} y ${v.dueno}` });
      continue;
    }
    vistos.set(v.id, v);
  }
  const porNombre = new Map();
  for (const v of c.variables) {
    if (v.estado === 'huérfana') {
      const h = c.huerfanas.find((x) => x.id === v.id);
      f.push({ regla: 'un_dueno', id: v.id, detalle: 'alguien la lee y nadie la produce (sin dueño)', pendiente: true, razon: h?.propuesta ?? v.nota ?? 'huérfana declarada' });
      continue;
    }
    if (COLECTIVAS.has(v.id)) {
      if (v.lectores.length !== 1) f.push({ regla: 'un_dueno', id: v.id, detalle: `variable colectiva con ${v.lectores.length} lectores (debe tener uno)` });
      continue;
    }
    if (typeof v.dueno !== 'string' || !RE_MOTOR.test(v.dueno)) {
      f.push({ regla: 'un_dueno', id: v.id, detalle: `el dueño debe ser un solo motor (Mn); dice ${JSON.stringify(v.dueno)}` });
      continue;
    }
    if (v.lectores.includes(v.dueno)) f.push({ regla: 'un_dueno', id: v.id, detalle: `${v.dueno} es dueño y lector de su propia variable` });
    // Quien escribe la variable solo puede usar ecuaciones de su motor: otra ecuación sería un segundo escritor.
    for (const e of v.ecuaciones_del_dueno ?? []) {
      if (prefijo(e) !== v.dueno) f.push({ regla: 'un_dueno', id: v.id, detalle: `la ecuación ${e} no es del dueño ${v.dueno}` });
    }
    // El mismo texto de variable bajo dos ids con dueños distintos es un doble dueño disfrazado.
    const previo = porNombre.get(v.variable);
    if (previo && previo.dueno !== v.dueno) f.push({ regla: 'un_dueno', id: v.id, detalle: `«${v.variable.slice(0, 60)}» ya la escribe ${previo.dueno} (${previo.id})` });
    else if (!previo) porNombre.set(v.variable, v);
  }
  for (const d of c.dobleDuenos) {
    if (d.estado === 'pendiente') f.push({ regla: 'un_dueno', id: d.variable, detalle: `doble dueño sin cerrar: ${d.duenos}`, pendiente: true, razon: d.resolucion });
  }
  return f;
}

function ordenDelPaso(c) {
  const f = [];
  // El paso que declara el dueño debe ser el de sus ecuaciones.
  for (const v of c.variables) {
    if (v.estado === 'huérfana' || COLECTIVAS.has(v.id) || !v.dueno) continue;
    const pasos = [...new Set((v.ecuaciones_del_dueno ?? []).map((e) => c.pasoDeEcuacion(e)))];
    if (pasos.includes(null)) f.push({ regla: 'orden_del_paso', id: v.id, detalle: 'una ecuación del dueño no tiene lugar en el paso' });
    else if (pasos.length && v.paso_del_dueno != null && !pasos.includes(v.paso_del_dueno)) f.push({ regla: 'orden_del_paso', id: v.id, detalle: `paso_del_dueno=${v.paso_del_dueno} pero sus ecuaciones corren en ${pasos.join(', ')}` });
  }
  for (const v of c.variables) {
    if (v.estado === 'huérfana' || !v.dueno || (COLECTIVAS.has(v.id) && typeof v.paso_del_dueno !== 'number')) {
      // Sin dueño no hay orden que comprobar: ya salió como falla de dueño.
      continue;
    }
    const pasoDueno = v.paso_del_dueno;
    for (const l of c.lecturas(v.id)) {
      const donde = `${v.id} lee ${l.motor} (${l.cuando})`;
      if (l.tipo === 'desconocido') { f.push({ regla: 'orden_del_paso', id: v.id, detalle: `momento no reconocido en ${donde}` }); continue; }
      if (l.tipo === 'anterior' || l.tipo === 'fuera') continue;
      if (typeof pasoDueno !== 'number') { f.push({ regla: 'orden_del_paso', id: v.id, detalle: `lectura del mismo año sin paso del dueño: ${donde}` }); continue; }
      // Posición del lector: el paso donde ocurre la lectura. En lo plano es su paso principal;
      // en el cierre y el zoom la regla explícita la fija, y el lector debe estar alojado en ese paso.
      let pasoLector;
      if (l.tipo === 'mismo') pasoLector = c.pasoPrincipal.get(l.motor);
      else {
        pasoLector = l.tipo === 'cierre' ? c.pasoCierre : c.pasoZoom;
        if (l.paso !== pasoLector) f.push({ regla: 'orden_del_paso', id: v.id, detalle: `${donde}: dice paso ${l.paso} y el ${l.tipo} es el ${pasoLector}` });
        if (!(c.huespedes.get(pasoLector) ?? []).includes(l.motor)) f.push({ regla: 'orden_del_paso', id: v.id, detalle: `${donde}: ${l.motor} no corre en el ${l.tipo}` });
      }
      if (pasoLector == null) { f.push({ regla: 'orden_del_paso', id: v.id, detalle: `${donde}: el lector no figura en el paso anual` }); continue; }
      if (pasoDueno === 0) continue; // fuera del paso: se fija antes de correr
      const posDueno = c.posicion(v.dueno, pasoDueno);
      const posLector = c.posicion(l.motor, pasoLector);
      if (!(posDueno < posLector)) f.push({ regla: 'orden_del_paso', id: v.id, detalle: `${donde}: ${v.dueno} corre en el paso ${pasoDueno}, no antes del paso ${pasoLector} de ${l.motor}` });
    }
  }
  // Segunda fuente: lo que cada paso dice recibir del mismo año debe venir de un paso anterior.
  const porNombre = new Map();
  for (const v of c.variables) if (!porNombre.has(v.variable)) porNombre.set(v.variable, v);
  for (const p of c.orden) {
    for (const r of p.recibe) {
      const m = r.match(/^(.*) \(de (M\d+)\)\s*$/s);
      if (!m) continue; // «de cada motor»: es la bitácora, ya revisada como colectiva
      const v = porNombre.get(m[1]);
      if (!v) { f.push({ regla: 'orden_del_paso', id: `paso ${p.orden}`, detalle: `recibe «${m[1].slice(0, 60)}» y el contrato no la tiene` }); continue; }
      if (v.dueno !== m[2]) f.push({ regla: 'orden_del_paso', id: v.id, detalle: `el paso ${p.orden} la recibe de ${m[2]} y el contrato dice ${v.dueno}` });
      else if (typeof v.paso_del_dueno === 'number' && v.paso_del_dueno !== 0 && !(c.posicion(v.dueno, v.paso_del_dueno) < c.posicion(p.motores[p.motores.length - 1], p.orden))) {
        f.push({ regla: 'orden_del_paso', id: v.id, detalle: `el paso ${p.orden} la recibe del mismo año y su dueño corre en el ${v.paso_del_dueno}` });
      }
    }
  }
  return f;
}

function aristasVsAcople(c) {
  const f = [];
  const a = c.acople?.aristas ?? [];
  if (a.length !== c.aristas.length) f.push({ regla: 'aristas', id: 'aristas', detalle: `el contrato tiene ${c.aristas.length} aristas y acople_aleatorio.json ${a.length}` });
  const n = Math.min(a.length, c.aristas.length);
  const cubiertas = new Set();
  for (let i = 0; i < n; i++) {
    const e = c.aristas[i];
    const g = a[i];
    const id = `arista ${i} (${e.de} → ${e.a})`;
    if (g.n !== i) f.push({ regla: 'aristas', id, detalle: `acople_aleatorio.json la numera ${g.n}` });
    if (e.de !== g.de || e.a !== g.a) f.push({ regla: 'aristas', id, detalle: `acople_aleatorio.json dice ${g.de} → ${g.a}` });
    if (e.cuando !== g.cuando) f.push({ regla: 'aristas', id, detalle: `momento distinto: «${e.cuando}» frente a «${g.cuando}»` });
    const nombres = (g.variables ?? []).map((v) => v.variable);
    if (JSON.stringify(e.variables) !== JSON.stringify(nombres)) f.push({ regla: 'aristas', id, detalle: 'las variables de la arista no coinciden con las de acople_aleatorio.json' });
    const conA1 = new Set(g.variables_con_a1 ?? []);
    const sigma0 = new Set(g.variables_sigma_cero ?? []);
    for (const v of g.variables ?? []) {
      const reg = c.porId.get(v.id);
      if (!reg) { f.push({ regla: 'aristas', id, detalle: `${v.id} no está en el contrato` }); continue; }
      if (reg.dueno !== g.de && !COLECTIVAS.has(v.id)) f.push({ regla: 'aristas', id, detalle: `${v.id} es de ${reg.dueno} y la arista sale de ${g.de}` });
      if (!reg.lectores.includes(g.a)) f.push({ regla: 'aristas', id, detalle: `${g.a} no figura como lector de ${v.id}` });
      if (!c.momentos(v.id, g.a).some((l) => l.cuando === g.cuando)) f.push({ regla: 'aristas', id, detalle: `${g.a} no lee ${v.id} «${g.cuando}»` });
      if (v.tipo === 'conducta' ? !conA1.has(v.id) : !sigma0.has(v.id)) f.push({ regla: 'aristas', id, detalle: `${v.id} está en la lista equivocada de A1` });
      cubiertas.add(`${v.id}>${g.a}`);
    }
    // Contable = σ siempre 0. Un rango mayor que cero en una arista contable rompería el cuadre.
    if (g.tipo === 'contable' && (g.sigma?.rango?.[1] ?? 0) !== 0) f.push({ regla: 'aristas', id, detalle: 'arista contable con σ máximo distinto de 0' });
    if ((g.tipo === 'conducta') !== (g.variables ?? []).some((v) => v.tipo === 'conducta')) f.push({ regla: 'aristas', id, detalle: `tipo «${g.tipo}» no concuerda con el de sus variables` });
  }
  // Toda lectura del contrato debe viajar en alguna arista.
  for (const v of c.variables) {
    if (v.estado === 'huérfana' || COLECTIVAS.has(v.id)) continue;
    for (const l of c.lectores(v.id)) if (!cubiertas.has(`${v.id}>${l}`)) f.push({ regla: 'aristas', id: v.id, detalle: `la lectura de ${l} no viaja en ninguna arista` });
  }
  // Conteos publicados.
  const cn = c.acople?.conteo;
  if (cn) {
    const conducta = a.filter((x) => x.tipo === 'conducta').length;
    const pares = a.reduce((s, x) => s + (x.variables?.length ?? 0), 0);
    const paresConducta = a.reduce((s, x) => s + (x.variables ?? []).filter((v) => v.tipo === 'conducta').length, 0);
    const esperado = { aristas: a.length, de_conducta: conducta, contables: a.length - conducta, pares_variable_arista: pares, pares_de_conducta: paresConducta };
    for (const [k, v] of Object.entries(esperado)) if (cn[k] !== v) f.push({ regla: 'aristas', id: `conteo.${k}`, detalle: `acople_aleatorio.json dice ${cn[k]} y los datos dan ${v}` });
  }
  return f;
}

function ecuacionesEnElPaso(c) {
  const f = [];
  const lugares = new Map(); // ecuación -> [{paso, motor}]
  const anota = (e, paso, motorFila) => { if (!lugares.has(e)) lugares.set(e, []); lugares.get(e).push({ paso, motorFila }); };
  for (const p of c.orden) {
    const permitidos = new Set(c.huespedes.get(p.orden));
    for (const e of p.ecuaciones) {
      anota(e, p.orden, p.etiqueta);
      if (!permitidos.has(prefijo(e))) f.push({ regla: 'ecuaciones_en_el_paso', id: e, detalle: `está en el paso ${p.orden} (${p.etiqueta}) y no es de ninguno de sus motores` });
    }
  }
  for (const o of c.fueraDelPaso) {
    for (const e of o.ecuaciones) {
      anota(e, 0, o.motor);
      if (prefijo(e) !== o.motor) f.push({ regla: 'ecuaciones_en_el_paso', id: e, detalle: `figura fuera del paso bajo ${o.motor}` });
    }
  }
  for (const m of c.motores) {
    for (const e of m.ecuaciones ?? []) {
      const sitios = lugares.get(e.id) ?? [];
      if (prefijo(e.id) !== m.id) f.push({ regla: 'ecuaciones_en_el_paso', id: e.id, detalle: `figura en la especificación de ${m.id}` });
      if (sitios.length === 0) f.push({ regla: 'ecuaciones_en_el_paso', id: e.id, detalle: `${m.id}: la ecuación no tiene lugar en el paso ni fuera de él` });
      else if (sitios.length > 1) f.push({ regla: 'ecuaciones_en_el_paso', id: e.id, detalle: `tiene ${sitios.length} lugares (${sitios.map((s) => s.paso).join(', ')})` });
    }
  }
  const declaradas = new Set(c.motores.flatMap((m) => (m.ecuaciones ?? []).map((e) => e.id)));
  for (const e of lugares.keys()) if (!declaradas.has(e)) f.push({ regla: 'ecuaciones_en_el_paso', id: e, detalle: 'el paso la lista y ningún motor la define' });
  return f;
}

export function verificarContrato(contrato = cargarContrato()) {
  const c = contrato instanceof Contrato ? contrato : cargarContrato(contrato);
  return [...unSoloDueno(c), ...ordenDelPaso(c), ...aristasVsAcople(c), ...ecuacionesEnElPaso(c)];
}

export const fallasNuevas = (fallas) => fallas.filter((x) => !x.pendiente);
export const fallasPendientes = (fallas) => fallas.filter((x) => x.pendiente);

// Atajos sobre el contrato vigente (se carga una vez). Para probar un contrato distinto, usar cargarContrato({ecuaciones, acople}).
let vigente = null;
const contratoVigente = () => (vigente ??= cargarContrato());
export const duenoDe = (id) => contratoVigente().dueno(id);
export const lectoresDe = (id) => contratoVigente().lectores(id);
export const momentosDeLectura = (id, motor) => contratoVigente().momentos(id, motor);
export const ordenDelPasoAnual = () => contratoVigente().orden.map((p) => ({ orden: p.orden, motores: p.motores, ecuaciones: p.ecuaciones }));
