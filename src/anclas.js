// Enganche 1: arranque en un año real (anclas) y juego de parámetros aparte, ambos por mundo.
//   createWorld({ seed, policy, anclas, parametros })  → ver docs/MODELO.md, «Arranque en un año real (anclas)».
// Aquí solo se validan y se resuelven las opciones; el motor las lee de w.par y w.ancla.
// INV: sin anclas ni parametros, w.ancla = null y w.par trae los valores de config.js: el modelo da lo mismo de siempre.
// INV: nada de esto toca P ni REGIONS, así que dos mundos con opciones distintas conviven en el mismo proceso.
import { P, REGIONS, RATINGS } from './config.js';

// Valores por defecto del juego de parámetros, leídos de config.js al crear el mundo (no al importar).
const parametrosDefecto = () => ({
  gM: P.gM, gLF: P.gLF, gA: P.gA, maxSpread: P.maxSpread, rf0: P.rf0, primaPesos: P.domPremium,
  ...P.risk,
});

// Un error de dedo en una clave no puede pasar en silencio: se lanza con el nombre de la clave.
function numero(clave, v, lo = -Infinity, hi = Infinity) {
  if (typeof v !== 'number' || !Number.isFinite(v)) throw new Error(`${clave}: se esperaba un número finito y llegó ${String(v)}`);
  if (v < lo || v > hi) throw new Error(`${clave}: ${v} fuera del rango [${lo}, ${hi}]`);
  return v;
}

function objeto(clave, v) {
  if (v === null || typeof v !== 'object' || Array.isArray(v)) throw new Error(`${clave}: se esperaba un objeto`);
  return v;
}

export function parametrosDelMundo(parametros) {
  const par = parametrosDefecto();
  if (parametros == null) return par;
  for (const [k, v] of Object.entries(objeto('parametros', parametros))) {
    if (!Object.hasOwn(par, k)) throw new Error(`parametros: clave desconocida «${k}» (válidas: ${Object.keys(par).join(', ')})`);
    par[k] = numero(`parametros.${k}`, v);
  }
  return par;
}

// Campos de `anclas` (fracciones, no puntos porcentuales; el spread en fracción anual, no en pb).
const CAMPOS = ['anio', 'deuda_bruta_pib', 'balance_primario_pib', 'composicion_deuda', 'tasas_del_saldo', 'spread_previo', 'z_anc',
  'nota', 'tasa_mundial', 'inflacion', 'deficit_suavizado', 'aprobacion', 'indice_petroleo',
  'desempleo_por_region', 'informalidad_por_region', 'seguridad_por_region'];
const SUBCAMPOS = { composicion_deuda: ['fxShare', 'multiShare'], tasas_del_saldo: ['iDom', 'iFx', 'iMulti'] };
// Por región (clave = id de REGIONS): rango de cada una. La seguridad S_r0 viene de M4 (campo opcional). El desempleo se
// topa en 0,4 para que los que quedan fuera de las empresas (u0/(1 − s)) no pasen del 0,9 que acota updateRegions.
const POR_REGION = { desempleo_por_region: [0.02, 0.4], informalidad_por_region: [0, 1], seguridad_por_region: [0.05, 1.2] };

export function anclasDelMundo(anclas) {
  if (anclas == null) return null;
  const a = {};
  const num = (k, lo, hi) => { if (anclas[k] !== undefined) a[k] = numero(`anclas.${k}`, anclas[k], lo, hi); };
  for (const k of Object.keys(objeto('anclas', anclas))) {
    if (!CAMPOS.includes(k)) throw new Error(`anclas: clave desconocida «${k}» (válidas: ${CAMPOS.join(', ')})`);
  }
  if (anclas.anio !== undefined) {
    if (!Number.isInteger(anclas.anio)) throw new Error(`anclas.anio: se esperaba un año entero y llegó ${String(anclas.anio)}`);
    a.anio = anclas.anio;
  }
  num('deuda_bruta_pib', 0, 5);
  num('balance_primario_pib', -0.5, 0.5);
  num('spread_previo', 0, 1);
  num('z_anc');
  num('tasa_mundial', 0, 0.5);
  num('inflacion', -0.1, 2);
  num('deficit_suavizado', -0.5, 0.5);
  num('aprobacion', 0.02, 0.98);
  num('indice_petroleo', 1e-6, 100);
  if (anclas.nota !== undefined) {
    const notas = RATINGS.map(([, r]) => r);
    if (!notas.includes(anclas.nota)) throw new Error(`anclas.nota: «${String(anclas.nota)}» no está en la escala (${notas.join(', ')})`);
    a.nota = anclas.nota;
  }
  for (const [k, claves] of Object.entries(SUBCAMPOS)) {
    if (anclas[k] === undefined) continue;
    a[k] = {};
    for (const [s, v] of Object.entries(objeto(`anclas.${k}`, anclas[k]))) {
      if (!claves.includes(s)) throw new Error(`anclas.${k}: clave desconocida «${s}» (válidas: ${claves.join(', ')})`);
      a[k][s] = numero(`anclas.${k}.${s}`, v, 0, 1);
    }
  }
  for (const [k, [lo, hi]] of Object.entries(POR_REGION)) {
    if (anclas[k] === undefined) continue;
    a[k] = {};
    for (const [id, v] of Object.entries(objeto(`anclas.${k}`, anclas[k]))) {
      if (!REGIONS.some((r) => r.id === id)) throw new Error(`anclas.${k}: región desconocida «${id}» (válidas: ${REGIONS.map((r) => r.id).join(', ')})`);
      a[k][id] = numero(`anclas.${k}.${id}`, v, lo, hi);
    }
  }
  return a;
}

// La región del año base con su desempleo (u0) y su seguridad (S_r0) de ancla. Copia: REGIONS no se toca.
export function regionAnclada(r, a) {
  if (!a) return r;
  return { ...r, u0: a.desempleo_por_region?.[r.id] ?? r.u0, sec: a.seguridad_por_region?.[r.id] ?? r.sec };
}

// Fracción s de quienes no consiguen empleo que se rebusca (P.subsistence, M9.15) de una región para que su informalidad
// del año base sea `meta`. Es la identidad de updateRegions en la calibración, donde el desempleo es u0 y los que quedan
// fuera de las empresas son o = u0/(1 − s): informalidad(s) = ((1−o)·e + s·o) / ((1−o)·F + s·o), con e y F las
// informales y el total de empleos de empresa sobre el empleo total. Crece con s; se resuelve por bisección.
// La informalidad de una región sale de las empresas que le tocaron (en las pequeñas cambia mucho con la semilla): si la
// meta queda fuera del rango alcanzable, se usa el borde más cercano y createWorld lo anota en w.calib.informalidadFuera.
export function subsistenciaPara(u0, jobs, infJobs, pubJobs, meta) {
  const J = jobs + pubJobs;
  const inf = (s) => { const o = u0 / (1 - s); return ((1 - o) * (infJobs / J) + s * o) / ((1 - o) * (jobs / J) + s * o); };
  const sMax = 1 - u0 / 0.9; // updateRegions acota a los que están fuera de las empresas en 0,9
  if (meta <= inf(0)) return 0;
  if (meta >= inf(sMax)) return sMax;
  let a = 0, b = sMax;
  for (let i = 0; i < 60; i++) { const m = 0.5 * (a + b); if (inf(m) < meta) a = m; else b = m; }
  return 0.5 * (a + b);
}
