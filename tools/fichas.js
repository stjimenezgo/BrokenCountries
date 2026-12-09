// Lector de las fichas: convierte datos/contrafactuales_pnd.json (y la sección 12 de cada ficha de
// investigacion/pnd/) en datos/contrafactuales.json: cada contrafactual con su etiqueta «efecto» o «techo»,
// su palanca, los motores que la corren y su estado («se puede correr en E1» o «necesita E2 o después»).
// Uso: node tools/fichas.js
// INV: no se inventa magnitud ni etiqueta: todo viene del JSON de las fichas. Lo único propio es el estado,
//      que sale de las dos tablas de abajo (motor → etapa y palanca → motor y etapa). Si aparece una palanca
//      sin fila en la tabla, el guion se detiene: una palanca nueva obliga a decidir su etapa.
// INV: las dos variantes del contrafactual de 1999 (respuesta 12 de Edwin, 9-dic) no están en las fichas;
//      se agregan aquí con su origen marcado, y su etiqueta es propuesta hasta que se selle efectos.json.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
export const RAIZ = path.join(aqui, '..');
export const RUTA_SALIDA = path.join(RAIZ, 'datos', 'contrafactuales.json');

export const ESTADO_E1 = 'se puede correr en E1';
export const ESTADO_DESPUES = 'necesita E2 o después';
const ORDEN_ETAPA = ['E0', 'E1', 'E2', 'E3', 'E4', 'E5'];

// Qué etapa trae cada motor, según docs/ARQUITECTURA-MOTOR.md sección 7 y la nota del 8-dic sobre M11.
// M9 no bloquea una corrida: el zoom solo se conecta en neutro en E1 y su lectura (la diferencia pareada del
// riesgo de crisis, solo desde 2010) espera a E4, cuando pasa la compuerta 4; va aparte como `lectura_del_zoom`.
export const ETAPA_DE_MOTOR = {
  M0: ['E0', 'banco de evidencia'],
  M1: ['E1', 'forzado, con los choques en tres clases (E1)'],
  M2: ['E1', 'forzado, con bóveda frente al pronóstico condicional (E1)'],
  M11: ['E1', 'forzado junto a M2 (8-dic, D8: «M11 forzado» en E1)'],
  M3: ['E1', 'solo como embudo contable: ejecución y rigidez observadas, fuga como cota (E1)'],
  M4: ['E1', 'mínimo por departamento, con 2 o 3 estados (E1); el municipal es E3'],
  M6: ['E2', 'M6 básico (E2)'],
  M5: ['E4', 'M5 estimado (E4)'],
  M7: ['E5', 'M7 (E5)'],
  M8: ['E5', 'M8 (E5)'],
  M9: ['E1', 'conectado en neutro en E1; la lectura para Q6 y Q7 espera a la compuerta 4 (E4)'],
  M10: ['E1', 'coordinador'],
};

// Palanca o mecanismo → motores que la aplican y etapa en que existe (el motor de la etapa, no el de la ficha).
// Las palancas de config.js (impuestos, gasto) las aplica M2; las nuevas del diseño, el motor que las lleva.
const E1 = 'E1', E2 = 'E2', E3 = 'E3', E4 = 'E4';
export const PALANCAS = {
  // impuestos, gasto y parámetros de config.js: los aplica M2 (M2.15, M2.18)
  'P.targetRevenue': [['M2'], E1, 'carga tributaria: M2.15'],
  corpTax: [['M2'], E1, 'renta de sociedades: M2.15'],
  vat: [['M2'], E1, 'IVA: M2.15'],
  payrollTax: [['M2'], E1, 'aportes: M2.15 (su efecto sobre la formalidad es de M6)'],
  royalty: [['M2'], E1, 'regalías: M2.15'],
  tariff: [['M2'], E1, 'arancel: M2.14 y M2.15'],
  transfers: [['M2'], E1, 'transferencias: gasto de M2'],
  infra: [['M2'], E1, 'inversión pública: M2.4 y M2.7'],
  health: [['M2'], E1, 'gasto en salud: M2'],
  security: [['M2'], E1, 'gasto en seguridad: M2; su efecto en la violencia es de M4 por departamento'],
  regulation: [['M2'], E1, 'trámites: canal de productividad de M2.4'],
  monetization: [['M2'], E1, 'monetización del déficit: M2'],
  'P.depAllow': [['M2'], E1, 'depreciación acelerada: M2.15'],
  enforcement: [['M6'], E2, 'fiscalización: sube el costo de evadir, que calcula M6 (M2.15: «la evasión la calcula M6»)'],
  'P.nonWageCost': [['M6'], E2, 'costo no salarial: la elasticidad es el ancla de M6 (Kugler y Kugler 2009)'],
  // mecanismos nuevos del diseño
  ahorroBonanza: [['M1', 'M2'], E1, 'ahorro de bonanzas: M1 (choque) y M2 (fisco)'],
  estabilidadReglas: [['M1', 'M2'], E1, 'índice de estabilidad de reglas: M1 (m1.ier) leído por M2'],
  precioPetroleo: [['M1'], E1, 'precio del petróleo: M1.2'],
  precioCommodities: [['M1'], E1, 'precios de materias primas: M1.2'],
  ENSO: [['M1'], E1, 'El Niño y La Niña: M1.7 y M1.8'],
  comercioVenezuela: [['M1', 'M2'], E1, 'socio que se cierra: M1.18 y M2.6'],
  tipoCambioReal: [['M2'], E1, 'tipo de cambio real: M2.14'],
  inversionExploracion: [['M1', 'M2'], E1, 'régimen de exploración: M1 (regla) y M2 (renta petrolera)'],
  rentaPresuntiva: [['M2'], E1, 'base del impuesto de renta: M2.15'],
  recaudoRetenido: [['M2'], E1, 'recaudo retenido por la Nación: M2'],
  ejecucion: [['M3'], E1, 'embudo contable de M3 con razones observadas (E1)'],
  fuga: [['M3'], E1, 'fuga como cota (M3.15), no como cifra calibrada'],
  rigidez: [['M3', 'M2'], E1, 'rigidez observada del gasto (E1)'],
  topeAdiciones: [['M3'], E1, 'tope a las adiciones del presupuesto: M3 con M2'],
  conflicto: [['M4'], E1, 'M4 por departamento: control y violencia'],
  capacidadTerritorial: [['M3', 'M4'], E2, 'capacidad del ejecutor dentro del embudo (M3.6, por dentro) y en red de municipios (E3): E1 solo tiene razones observadas'],
  gerenciaPublica: [['M3'], E2, 'M3 por dentro (PPI, E2)'],
  provisionalidad: [['M3'], E2, 'M3 por dentro (PPI, E2)'],
  rotacion: [['M3'], E2, 'M3 por dentro (PPI, E2)'],
  cuotas: [['M5', 'M3'], E4, 'reparto por cuotas: M3.21 con la coalición de M5 (E4)'],
  cumplimiento: [['M6'], E2, 'evasión y cumplimiento: M6 (E2)'],
  confianza: [['M6'], E2, 'confianza: M6 (E2)'],
  justicia: [['M6', 'M4'], E2, 'detección y sanción: M6 (E2)'],
  gobernabilidad: [['M5'], E4, 'aprobación de reformas: M5 estimado (E4)'],
  ilegal: [['M4'], E3, 'rentas ilegales y coca: submódulo de M4 con datos municipales (E3)'],
  tierra: [['M4', 'M6'], E3, 'tierra abandonada y títulos: M4 con datos municipales (E3)'],
  ahorroVivienda: [['M11'], E1, 'sistema de valor constante: ι^UPAC y ψ^sub de M11 (D8)'],
  exclusionPrivada: [['M11'], E1, 'encaje marginal y crédito privado: M11.3, M11.7 y M11.17 (D8)'],
  tasaRealInterna: [['M11'], E1, 'regla del Banco de la República y tasa real interna: M11.1 (D8)'],
  indexacionUPAC: [['M11', 'M1'], E1, 'corrección monetaria del UPAC: ω^U de M11.5, regla de M1'],
  eventoCorte1999: [['M1'], E1, 'evento de las sentencias de 1999: se apaga en M1; lo semiendógeno sigue M1.28'],
};

// Las dos variantes del contrafactual de 1999 (respuesta 12 de Edwin, 9-dic; docs/motores/M11-financiero.md).
export const VARIANTES_1999 = [
  {
    id: 'CF-1998-UPAC-a',
    plan: 'pnd-1998',
    familia: 'financiero',
    pregunta: '¿Y si el UPAC hubiera estado atado al IPC desde 1994, y no al 74 % de la DTF? (solo la regla)',
    cambios: { indexacionUPAC: { de: '74 % de la DTF promedio de las últimas cuatro semanas (1994-1999)', a: 'corrección monetaria igual al IPC', anios: '1994-1999', unidad: 'regla de indexación (ω^U de M11.5)', nota: 'una regla distinta; el fallo de la Corte es un dato y no se toca' } },
    modulos: ['M11', 'M1', 'M2'],
    lectura: 'Solo cambia la regla de indexación; M11 entrega la mora, el capital y el costo neto de los rescates, y M2 el producto con el puente de M11.17-M11.18.',
  },
  {
    id: 'CF-1998-UPAC-b',
    plan: 'pnd-1998',
    familia: 'financiero',
    pregunta: '¿Y si, además de atar el UPAC al IPC desde 1994, la Corte no hubiera decidido sobre el sistema en 1999? (la regla más la Corte)',
    cambios: {
      indexacionUPAC: { de: '74 % de la DTF promedio de las últimas cuatro semanas (1994-1999)', a: 'corrección monetaria igual al IPC', anios: '1994-1999', unidad: 'regla de indexación (ω^U de M11.5)', nota: 'igual que la variante a' },
      eventoCorte1999: { de: 'sentencias de 1999 sobre el sistema (C-383 del 27-may; C-700 del 16-sep; C-747) y Ley 546', a: 'sin la decisión de la Corte', anios: '1999', unidad: 'evento con fecha en M1', nota: 'el evento se apaga en M1 y lo semiendógeno sigue M1.28; la sentencia exacta se fecha al verificar (las fuentes no coinciden en qué declaró la C-700)' },
    },
    modulos: ['M11', 'M1', 'M2'],
    lectura: 'La regla y la conducta de la Corte; la Corte es un evento de M1, no un actor con conducta modelada.',
  },
].map((v) => ({
  ...v,
  etiqueta: 'techo', // propuesta: no hay un estudio con efecto identificado; M11 da contabilidad y orden de magnitud
  etiqueta_nota: 'propuesta de esta lectura, a confirmar al sellar efectos.json: la indexación es una identidad (peldaño 1), pero el efecto en la mora y en el costo de los rescates no tiene un estudio que lo identifique',
  peldano: null,
  origen: 'variante pedida por Edwin (respuesta 12, 9-dic); no está en las fichas',
}));

const leer = (...p) => JSON.parse(readFileSync(path.join(RAIZ, ...p), 'utf8'));
const mayor = (a, b) => (ORDEN_ETAPA.indexOf(a) >= ORDEN_ETAPA.indexOf(b) ? a : b);
const numMotor = (m) => Number(m.slice(1));

// --- Sección 12 de las fichas: filas de la tabla de contrafactuales ---------------------------------------
export function filasDeLaFicha(ruta) {
  const t = readFileSync(path.join(RAIZ, ruta), 'utf8').split(/\r?\n/);
  const i = t.findIndex((l) => /^## 12\. Contrafactuales/.test(l));
  if (i < 0) return null;
  const filas = [];
  for (let k = i + 1; k < t.length && !/^## /.test(t[k]); k++) {
    if (!t[k].startsWith('|') || /^\|\s*-/.test(t[k])) continue;
    const celdas = t[k].split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim());
    filas.push(celdas);
  }
  return filas.slice(1); // la primera es el encabezado
}

// Estado de un contrafactual a partir de sus motores y sus palancas. Devuelve también por qué.
export function evaluarEstado({ modulos, claves }) {
  const razones = [];
  let etapa = 'E1';
  const motores = new Set(modulos);
  for (const m of modulos) {
    const e = ETAPA_DE_MOTOR[m];
    if (!e) throw new Error(`motor sin etapa: ${m}`);
    if (m !== 'M9') etapa = mayor(etapa, e[0]);
    if (e[0] !== 'E1' && m !== 'M9') razones.push(`${m} llega en ${e[0]}: ${e[1]}`);
  }
  for (const k of claves) {
    const p = PALANCAS[k];
    if (!p) throw new Error(`palanca sin fila en la tabla de etapas: ${k}`);
    for (const m of p[0]) motores.add(m);
    etapa = mayor(etapa, p[1]);
    if (p[1] !== 'E1') razones.push(`${k} → ${p[0].join(' y ')} en ${p[1]}: ${p[2]}`);
  }
  const motoresOrdenados = [...motores].sort((a, b) => numMotor(a) - numMotor(b));
  return {
    estado: etapa === 'E1' ? ESTADO_E1 : ESTADO_DESPUES,
    etapa_minima: etapa,
    motores: motoresOrdenados,
    motores_agregados: motoresOrdenados.filter((m) => !modulos.includes(m)),
    lectura_del_zoom: modulos.includes('M9') ? 'E4' : null,
    razones: [...new Set(razones)],
  };
}

const NOTA_ETIQUETA = (e) => (e === 'efecto' || e === 'techo' ? null : e);

function palancaDe(cambios) {
  return Object.entries(cambios).map(([clave, c]) => ({ clave, de: c.de ?? null, a: c.a ?? null, anios: c.anios ?? null, unidad: c.unidad ?? null }));
}

export function armarContrafactuales(j = leer('datos', 'contrafactuales_pnd.json')) {
  const salida = [];
  const avisos = [];
  const fichas = new Map();
  const fichaDe = (ruta) => { if (!fichas.has(ruta)) fichas.set(ruta, filasDeLaFicha(ruta)); return fichas.get(ruta); };

  const agregar = (cf, ctx) => {
    if (!['efecto', 'techo'].includes(cf.etiqueta)) throw new Error(`${cf.id}: etiqueta fuera de «efecto» y «techo»: ${cf.etiqueta}`);
    const claves = Object.keys(cf.cambios);
    const ev = evaluarEstado({ modulos: cf.modulos, claves });
    let ficha = null;
    if (ctx.plan) {
      const m = String(cf.origen ?? '').match(/ficha \d{4} §12, fila (\d+)/);
      const filas = fichaDe(ctx.plan.ficha);
      if (m && filas) {
        const n = Number(m[1]);
        ficha = { ruta: ctx.plan.ficha, fila: n, existe: n <= filas.length, palanca_en_la_ficha: filas[n - 1]?.[1] ?? null };
        if (n > filas.length) avisos.push(`${cf.id}: la ficha ${ctx.plan.ficha} no tiene la fila ${n} de la sección 12 (tiene ${filas.length})`);
      } else if (m) avisos.push(`${cf.id}: la ficha ${ctx.plan.ficha} no tiene sección 12`);
    }
    salida.push({
      id: cf.id,
      origen: ctx.origen,
      plan: ctx.plan?.id ?? cf.plan ?? null,
      aplica_a: cf.aplica_a ?? undefined,
      familia: cf.familia,
      pregunta: cf.pregunta,
      etiqueta: cf.etiqueta,
      ...(cf.etiqueta_nota ? { etiqueta_nota: cf.etiqueta_nota } : {}),
      peldano: cf.peldano ?? null,
      palanca: palancaDe(cf.cambios),
      ...(ficha ? { ficha } : {}),
      motores_de_la_ficha: cf.modulos,
      motores: ev.motores,
      motores_agregados: ev.motores_agregados,
      estado: ev.estado,
      etapa_minima: ev.etapa_minima,
      ...(ev.lectura_del_zoom ? { lectura_del_zoom: ev.lectura_del_zoom } : {}),
      razones: ev.razones,
      ejecutable_segun_la_ficha: cf.ejecutable ?? null,
      ...(cf.requiere ? { requiere_segun_la_ficha: cf.requiere } : {}),
      origen_en_la_ficha: cf.origen_ficha ?? cf.origen ?? null,
    });
  };

  for (const p of j.planes) for (const cf of p.contrafactuales) agregar(cf, { origen: 'plan', plan: p });
  for (const cf of j.transversales) agregar(cf, { origen: 'transversal' });
  for (const v of VARIANTES_1999) agregar({ ...v, origen_ficha: v.origen }, { origen: 'variante_edwin' });

  // Los cinco propuestos del 5-dic (para M7) van aparte: no entran en los conteos ni en Shapley y esperan decisión.
  const propuestos = j.propuestos_choques_5dic.map((m) => ({
    id: m.id,
    origen: 'propuesto_5dic',
    plan: null,
    familia: 'choque',
    pregunta: m.pregunta,
    etiqueta: m.etiqueta === 'efecto' ? 'efecto' : 'techo',
    ...(NOTA_ETIQUETA(m.etiqueta) ? { etiqueta_original: m.etiqueta } : {}),
    peldano: m.peldano ?? null,
    palanca_texto: m.palanca,
    magnitud: m.magnitud,
    motores_de_la_ficha: m.modulos,
    motores: ['M7', 'M5'].filter((x) => x === 'M7' || /M5/.test(String(m.palanca))),
    estado: ESTADO_DESPUES,
    etapa_minima: 'E5',
    razones: ['propuesto para M7 (E5) y pendiente de decisión de Edwin (brecha 05 §3.4); no entra en los conteos'],
    estado_en_la_ficha: m.estado,
  }));

  // Conteos recalculados y contraste con los que declara el archivo de origen.
  const nucleo = salida.filter((c) => c.origen === 'plan' || c.origen === 'transversal');
  const contar = (xs, f) => xs.reduce((a, c) => ((a[f(c)] = (a[f(c)] ?? 0) + 1), a), {});
  const declarado = j.meta.conteos;
  const calc = {
    contrafactuales_por_plan: salida.filter((c) => c.origen === 'plan').length,
    efecto_plan: salida.filter((c) => c.origen === 'plan' && c.etiqueta === 'efecto').length,
    techo_plan: salida.filter((c) => c.origen === 'plan' && c.etiqueta === 'techo').length,
    transversales: salida.filter((c) => c.origen === 'transversal').length,
    transversales_efecto: salida.filter((c) => c.origen === 'transversal' && c.etiqueta === 'efecto').length,
    transversales_techo: salida.filter((c) => c.origen === 'transversal' && c.etiqueta === 'techo').length,
    no_ejecutables_hoy: salida.filter((c) => c.origen === 'plan' && c.ejecutable_segun_la_ficha === false).length,
  };
  const esperado = {
    contrafactuales_por_plan: declarado.contrafactuales_por_plan, efecto_plan: declarado.efecto, techo_plan: declarado.techo,
    transversales: declarado.transversales, transversales_efecto: declarado.transversales_efecto, transversales_techo: declarado.transversales_techo,
    no_ejecutables_hoy: declarado.no_ejecutables_hoy,
  };
  for (const k of Object.keys(calc)) if (calc[k] !== esperado[k]) avisos.push(`conteo ${k}: el archivo declara ${esperado[k]} y la lectura da ${calc[k]}`);

  const todos = [...salida, ...propuestos];
  const e1 = (xs) => xs.filter((c) => c.estado === ESTADO_E1);
  const meta = {
    titulo: 'Contrafactuales de los planes con su etiqueta, su palanca, sus motores y su estado',
    fecha: '2026-12-09',
    generado_por: 'tools/fichas.js',
    fuentes: ['datos/contrafactuales_pnd.json', 'investigacion/pnd/*.md (sección 12: la fila de cada contrafactual y su palanca)', 'docs/DECISIONES-EDWIN.md (respuesta 12: las dos variantes de 1999)'],
    estados: [ESTADO_E1, ESTADO_DESPUES],
    regla_del_estado: 'Se puede correr en E1 si todos sus motores y todas sus palancas existen en E1 (tablas ETAPA_DE_MOTOR y PALANCAS de tools/fichas.js, con su razón). Si alguno llega en E2 o después, la etapa mínima es la más tardía. M9 no bloquea: su lectura (riesgo de crisis desde 2010) va en `lectura_del_zoom` y espera a E4.',
    etapa_por_motor: Object.fromEntries(Object.entries(ETAPA_DE_MOTOR).map(([m, [e, por]]) => [m, { etapa: e, por }])),
    conteos: {
      declarados_en_el_origen: declarado,
      recalculados: calc,
      nucleo_plan_y_transversales: nucleo.length,
      variantes_de_1999: salida.filter((c) => c.origen === 'variante_edwin').length,
      propuestos_5dic: propuestos.length,
      etiqueta_nucleo: contar(nucleo, (c) => c.etiqueta),
      estado_nucleo: contar(nucleo, (c) => c.estado),
      estado_nucleo_mas_variantes: contar([...nucleo, ...salida.filter((c) => c.origen === 'variante_edwin')], (c) => c.estado),
      etapa_minima_nucleo: contar(nucleo, (c) => c.etapa_minima),
      en_e1_con_lectura_del_zoom_pendiente: e1(nucleo).filter((c) => c.lectura_del_zoom).length,
    },
    avisos,
  };
  return { meta, contrafactuales: todos };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = armarContrafactuales();
  writeFileSync(RUTA_SALIDA, `${JSON.stringify(r, null, 1)}\n`, 'utf8');
  const m = r.meta.conteos;
  console.log(`${r.contrafactuales.length} entradas; núcleo ${m.nucleo_plan_y_transversales}: ${JSON.stringify(m.estado_nucleo)}; con las variantes de 1999: ${JSON.stringify(m.estado_nucleo_mas_variantes)}; avisos: ${r.meta.avisos.length}`);
  for (const a of r.meta.avisos) console.log(`  aviso: ${a}`);
}
