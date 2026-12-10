// Arma datos/series_nacionales.json desde los JSON de datos/ (D1 a D5), sin inventar valores:
// cada fila es un valor de Colombia que ya está en esos archivos; lo único que se agrega es el id del
// catálogo de la fuente y una nota corta cuando la propia serie lo dice. Uso: node tools/series_nacionales.js
// INV: «sin dato» no es cero. Los nulos de origen NO pasan a las filas; sus años salen en `huecos`.
// INV: una variable es una serie con `anual.COL`; los agregados por gobierno y los eventos no son series anuales.
// INV: la fuente de una fila solo se llena si hay una entrada del catálogo que corresponda; si no, va null
//      y la variable queda en `sin_id_de_catalogo` (así se ve qué fuentes faltan en el catálogo).
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
export const RAIZ = path.join(aqui, '..');
// series_bajadas lo arma tools/bajar_series.js desde la descarga de la fuente primaria (no se edita a mano).
export const ARCHIVOS = ['colombia_historico', 'wdi_wgi', 'pwt_maddison', 'choques_exogenos', 'politica_gobernabilidad', 'series_bajadas'];
export const RUTA_SALIDA = path.join(RAIZ, 'datos', 'series_nacionales.json');
export const PAIS = 'COL';

// --- Reglas de fuente -----------------------------------------------------------------------------------
// Primero se buscan coincidencias exactas (el id aparece en el texto de la serie o su URL cuelga de la del
// catálogo). Si no hay, se aplica la primera regla por patrón de URL o de texto. `aprox` marca que el
// catálogo trae el mismo productor pero otro indicador: el id sirve para ubicar la fuente, no para citarla.
export const REGLAS_FUENTE = [
  { re: /indicator\/GOV_WGI_/i, ids: ['wb-wgi-colombia'], por: 'WGI del Banco Mundial (fuente 3 de la API)' },
  { re: /api\.worldbank\.org\/v2\/country\/[^/]*COL[^/]*\/indicator/i, ids: ['wdi-colombia-api'], por: 'API del WDI' },
  { re: /imf\.org\/external\/datamapper/i, ids: ['f02-fmi-weo-colombia-balance-y-deuda-gobierno-general'], aprox: true, por: 'WEO DataMapper; el catálogo trae solo los indicadores fiscales' },
  { re: /rplumber\.ilo\.org/i, ids: ['ilostat-colombia-api'], por: 'API de ILOSTAT' },
  { re: /files\/operaciones\/GEIH\/anex-GEIH-/i, ids: ['dane-geih-anexos-mercado-laboral'], por: 'anexo mensual de mercado laboral de la GEIH' },
  { re: /anex-GEIHEISS|ech\/ech\/anexo_oct_dic14/i, ids: ['dane-geih-anexos-mercado-laboral'], aprox: true, por: 'anexo de informalidad de la misma operación; el catálogo trae el de mercado laboral' },
  { re: /pobreza\/2020\/anexo-MESEP/i, ids: ['dane-pobreza-monetaria-2020'], por: 'MESEP 2002-2020 (carpeta de la pobreza de 2020)' },
  { re: /files\/operaciones\/PM\/anex-PM-/i, ids: ['f15-dane-pobreza-monetaria-ipm-microdatos'], por: 'anexos de pobreza monetaria y desigualdad' },
  { re: /api-cepalstat\.cepal\.org/i, ids: ['cepalstat-colombia'], aprox: true, por: 'CEPALSTAT; el catálogo solo trae cuentas nacionales, estos son indicadores fiscales o sociales' },
  { re: /borra318/i, ids: ['f02-junguito-rincon-2004-series-fiscales-1899-2003'], por: 'Borrador de Economía 318' },
  { re: /CMO-Historical-Data/i, ids: ['f16-bm-pink-sheet-commodities-1960-2026'], por: 'Pink Sheet del Banco Mundial' },
  { re: /Penn World Table 11\.0/i, ids: ['pwt-11-0'], por: 'PWT 11.0', texto: true },
  { re: /latinobarometro\.org/i, ids: ['latinobarometro-microdatos'], por: 'microdatos del Latinobarómetro' },
  { re: /osf\.io\/84mjx/i, ids: ['ead-aprobacion-presidencial-colombia-1994-2018'], por: 'Executive Approval Database 3.0' },
  { re: /carf\.gov\.co/i, ids: ['f02-carf-informes-y-herramientas-regla-fiscal'], aprox: true, por: 'informes del CARF; el catálogo trae el portal y los informes de la regla fiscal, no la tabla de rigidez' },
  { re: /comtradeapi\.un\.org\/public\/v1\/preview/i, ids: ['un-comtrade-api-publica-exportaciones-colombia'], por: 'API pública de vista previa de UN Comtrade (una llamada por producto y año)' },
  { re: /ctas_nles_ctas_gobierno_total_1994-05/i, ids: ['dane-cn-base-1994'], por: 'cuentas de los sectores institucionales 1994-2005p de la base 1994 (el catálogo trae el zip de anuales, que las incluye)' },
];

// Series cuyo precio sale de una fuente y su deflactor de otra: el id de las filas es el del precio y el otro queda también
// en `fuentes_catalogo`. Sin esto, el IPC de EE. UU. (FRED, ya en el catálogo) pasaba a ser el id de todas las filas.
const PRECIOS_PINK_SHEET = ['CAFE_ARABICA_REAL2000', 'CAFE_ROBUSTA_REAL2000', 'CARBON_AUSTRALIA_REAL2000', 'CARBON_SUDAFRICA_REAL2000', 'ORO_REAL2000', 'PETROLEO_BRENT_REAL2000', 'PETROLEO_PROM_BM_REAL2000', 'PETROLEO_WTI_REAL2000'];
export const FUENTE_PRINCIPAL = Object.fromEntries(PRECIOS_PINK_SHEET.map((k) => [k, 'f16-bm-pink-sheet-commodities-1960-2026']));

// Series con fuente distinta según el año; los tramos salen de las propias notas de la serie.
// `hasta` incluye el año; null = sin entrada en el catálogo para ese tramo.
const TRAMOS_GNC = [
  { hasta: 1989, id: 'f02-junguito-rincon-2004-series-fiscales-1899-2003' },
  { hasta: 9999, id: 'cepalstat-colombia', aprox: true },
];
export const TRAMOS = {
  pib_crec_dane_empalmado: [
    { hasta: 1970, id: null }, // GRECO (Borrador 121): no hay entrada exacta en el catálogo
    { hasta: 1975, id: 'f16-dane-cuentas-nacionales-base-1975-1965-1995' },
    { hasta: 2005, id: 'dane-cn-retropolacion-base-2015' },
    { hasta: 9999, id: 'dane-cn-anuales-base-2015' },
  ],
  pib_crec_dane_bases_publicadas: [
    { hasta: 1970, id: null }, // GRECO
    { hasta: 1990, id: 'f16-dane-cuentas-nacionales-base-1975-1965-1995' }, // base 1975
    { hasta: 2000, id: 'dane-cn-base-1994' },
    { hasta: 2005, id: null }, // base 2005: no hay entrada en el catálogo
    { hasta: 9999, id: 'dane-cn-anuales-base-2015' },
  ],
  pib_corriente_dane_base2015: [
    { hasta: 2004, id: 'dane-cn-retropolacion-base-2015' },
    { hasta: 9999, id: 'dane-cn-anuales-base-2015' },
  ],
  gnc_ingresos_tributarios_pib_compuesta: TRAMOS_GNC,
  gnc_balance_global_pib_compuesta: TRAMOS_GNC,
  gnc_balance_primario_pib_compuesta: TRAMOS_GNC,
  gnc_deuda_bruta_pib_compuesta: TRAMOS_GNC,
  gnc_intereses_pib_compuesta: TRAMOS_GNC,
  gnc_gasto_total_pib_compuesta: TRAMOS_GNC,
  AYUDA_EEUU_CRS_TOTAL_AF: [
    { hasta: 1999, id: 'crs-rl30541-plan-colombia-2001' }, // AF1989-AF1998 (cuadro 6) y AF1999 (cuadro 1)
    { hasta: 9999, id: 'crs-rl32250-plan-colombia-2012' }, // AF2000-AF2013
  ],
  VENEZOLANOS_EN_COLOMBIA_MIGCOL: [
    { hasta: 2021, id: 'wikipedia-es-inmigracion-venezolana-en-colombia-tabla' }, // 2015-2021, fuente secundaria
    { hasta: 9999, id: 'migracion-colombia-informe-caracterizacion-venezolana-2026' }, // corte de enero de 2026
  ],
  cpi_ti_empalme_indicativo_0_100: [
    { hasta: 2011, id: 'ti-ipc-metodologia-anterior-1995-2011-icgg' }, // escala 0-10 por 10
    { hasta: 9999, id: 'f02-transparencia-internacional-ipc-historico' }, // escala 0-100 desde 2012
  ],
  homicidios_tasa_100mil_compuesta: [
    { hasta: 1989, id: 'f16-oms-mortalidad-colombia-1968-1996' },
    { hasta: 2023, id: 'wdi-colombia-api' },
    { hasta: 9999, id: null }, // 2024-2025: Policía/MinDefensa, sin entrada en el catálogo
  ],
  coca_hectareas_historica: [
    { hasta: 2000, id: 'unodc-colombia-coca-survey-2002' },
    { hasta: 9999, id: 'simci-coca-municipal-2001-2024' },
  ],
};

// Marcas de fila que dicen las propias series (provisional, preliminar, parcial). Cada una sale de la
// frase de la nota de la serie; si la serie no tiene valor ese año, la marca no se usa.
const PRELIM = 'preliminar';
export const MARCAS = {
  pib_crec_dane_empalmado: { 2024: 'provisional (2024p)', 2025: 'preliminar (2025pr)' },
  pib_crec_dane_b1994: { 2005: PRELIM },
  pib_corriente_dane_base2015: { 2025: 'preliminar (2025pr)' },
  pobreza_monetaria_dane_vigente: { 2025: PRELIM },
  gini_dane_vigente: { 2025: PRELIM },
  gnc_ingresos_tributarios_pib_junguito_rincon: Object.fromEntries([2000, 2001, 2002, 2003].map((a) => [a, 'puede usar PIB provisional'])),
  gnc_ingresos_tributarios_pib_cepal: { 2025: PRELIM },
  gnc_balance_global_pib_cepal: { 2025: PRELIM },
  gnc_deuda_pib_cepal: { 2025: PRELIM },
  inversion_fbkf_gobierno_general_pib_dane_b1994: { 2005: 'provisional (2005p)' },
  inversion_fbkf_gobierno_general_pib_dane_b2015: { 2024: 'provisional (2024p)' },
  inversion_fbkf_gobierno_central_pib_dane_b2015: { 2024: 'provisional (2024p)' },
  homicidios_tasa_100mil_compuesta: { 2024: 'preliminar: Policía/MinDefensa sobre población del WDI', 2025: 'preliminar: Policía/MinDefensa sobre población del WDI' },
  'NY.GDP.PCAP.KD': { 2023: PRELIM, 2024: PRELIM },
  'NY.GDP.MKTP.KD.ZG': { 2023: PRELIM, 2024: PRELIM },
  // la verificación dejó estos dos años solo señalados (8,135 repetido; el de 1980 se anuló)
  'SL.UEM.TOTL.NE.ZS': { 1978: 'valor repetido en 1978 y 1981: posible error de transcripción; solo señalado', 1981: 'valor repetido en 1978 y 1981: posible error de transcripción; solo señalado' },
};
// Las series de precios del Banco Mundial traen 2026 como promedio de enero a noviembre.
const FRASE_PARCIAL_2026 = /2026 = promedio parcial/;

// «1998-2024», «1970, 1973» o «1978» → lista de años
const aniosDe = (txt) => String(txt).split(/[,;]/).flatMap((t) => {
  const m = t.trim().match(/^(\d{4})(?:\s*-\s*(\d{4}))?$/);
  if (!m) return [];
  const d = Number(m[1]), h = Number(m[2] ?? m[1]);
  return Array.from({ length: h - d + 1 }, (_, i) => d + i);
});

const leer = (...p) => JSON.parse(readFileSync(path.join(RAIZ, ...p), 'utf8'));
const normUrl = (u) => String(u ?? '').replace(/^https?:\/\//, '').replace(/\/$/, '').toLowerCase();
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

// Ids del catálogo que corresponden a una serie, por qué tan fuerte es la evidencia:
//  1. la URL de la serie cuelga de la del catálogo o es el mismo conjunto de datos.gov.co;
//  2. el id aparece en el campo `fuente` de la serie;
//  3. el id solo aparece en las notas (puede ser una referencia cruzada, no la fuente).
function coincidencias(serie, catalogo, urlsCatalogo) {
  const t1 = new Set(), t2 = new Set(), t3 = new Set();
  // Un conjunto de datos.gov.co se identifica por su código de cuatro más cuatro caracteres, sea /d/ o /resource/.
  const codigo = (u) => String(u).match(/datos\.gov\.co\/(?:resource|d)\/([a-z0-9]{4}-[a-z0-9]{4})/i)?.[1]?.toLowerCase();
  for (const u of String(serie.url ?? '').split(/\s+;\s+/)) {
    const k = codigo(u);
    if (k) for (const c of catalogo) if (codigo(c.url) === k || codigo(c.url_datos) === k) t1.add(c.id);
  }
  for (const u of String(serie.url ?? '').split(/\s+;\s+/).map(normUrl).filter(Boolean)) {
    for (const [cu, id] of urlsCatalogo) {
      const corto = u.length < cu.length ? u : cu;
      // un prefijo corto (solo el dominio) casaría con todo: se exige una ruta con algo de largo
      if (corto.length < 30 || !corto.includes('/')) continue;
      if (u === cu || u.startsWith(cu) || cu.startsWith(u)) t1.add(id);
    }
  }
  const enFuente = `${serie.fuente ?? ''} ${serie.url ?? ''}`;
  for (const c of catalogo) {
    if (enFuente.includes(c.id)) t2.add(c.id);
    else if (String(serie.notas ?? '').includes(c.id)) t3.add(c.id);
  }
  return { t1: [...t1], t2: [...t2].filter((i) => !t1.has(i)), t3: [...t3].filter((i) => !t1.has(i) && !t2.has(i)) };
}

export function fuentesDe(serie, catalogo, urlsCatalogo) {
  // Un archivo de origen armado por código (tools/bajar_series.js) escribe los ids del catálogo de su fuente: no se adivinan por URL.
  if (Array.isArray(serie.catalogo) && serie.catalogo.length) return { ids: [...serie.catalogo], criterio: 'explícito: ids del catálogo escritos en el archivo de origen', aprox: false, citadas_en_notas: [] };
  const { t1, t2, t3 } = coincidencias(serie, catalogo, urlsCatalogo);
  if (t1.length || t2.length) return { ids: [...t1, ...t2], criterio: t1.length ? 'exacto: URL o conjunto de datos' : 'exacto: id en el campo fuente', aprox: false, citadas_en_notas: t3 };
  const url = String(serie.url ?? '');
  const texto = `${serie.fuente ?? ''}`;
  for (const r of REGLAS_FUENTE) {
    if (r.texto ? r.re.test(texto) : r.re.test(url)) return { ids: r.ids, criterio: `regla: ${r.por}`, aprox: !!r.aprox, citadas_en_notas: t3 };
  }
  return { ids: [], criterio: 'ninguno', aprox: false, citadas_en_notas: t3 };
}

// Tramos de fuente por año: los de TRAMOS (de las notas de una serie ya armada) o, si el archivo de origen los trae,
// los suyos (`tramos_catalogo`: [{ hasta, id }], hasta null = hasta el último año).
export function tramosDe(id, s) {
  if (TRAMOS[id]) return TRAMOS[id];
  if (!Array.isArray(s.tramos_catalogo)) return undefined;
  return s.tramos_catalogo.map((t) => ({ hasta: t.hasta ?? 9999, id: t.id, ...(t.aprox ? { aprox: true } : {}) }));
}

function idDeTramo(tramos, anio, ids) {
  if (!tramos) return { id: ids[0] ?? null, aprox: false };
  const tr = tramos.find((x) => anio <= x.hasta);
  return { id: tr.id, aprox: !!tr.aprox };
}

export function armarSeries({ archivos = ARCHIVOS, catalogo = leer('datos', 'catalogo_fuentes.json'), leerOrigen = (a) => leer('datos', `${a}.json`) } = {}) {
  const idsCatalogo = new Set(catalogo.map((c) => c.id));
  const urlsCatalogo = [];
  for (const c of catalogo) for (const k of ['url', 'url_datos']) if (c[k]) urlsCatalogo.push([normUrl(c[k]), c.id]);

  const variables = {};
  const filas = [];
  const vistos = new Map();
  for (const archivo of archivos) {
    const j = leerOrigen(archivo);
    for (const [id, s] of Object.entries(j.series)) {
      const col = s.anual?.[PAIS];
      if (!col) continue;
      if (vistos.has(id)) throw new Error(`variable repetida: ${id} (${vistos.get(id)} y ${archivo})`);
      vistos.set(id, archivo);
      let f = fuentesDe(s, catalogo, urlsCatalogo);
      if (FUENTE_PRINCIPAL[id]) f = { ...f, ids: [FUENTE_PRINCIPAL[id], ...f.ids.filter((i) => i !== FUENTE_PRINCIPAL[id])], criterio: `${f.criterio}; id de las filas fijado en el del precio` };
      for (const i of f.ids) if (!idsCatalogo.has(i)) throw new Error(`${id}: id fuera del catálogo: ${i}`);
      const tramos = tramosDe(id, s);
      for (const t of tramos ?? []) if (t.id && !idsCatalogo.has(t.id)) throw new Error(`${id}: tramo con id fuera del catálogo: ${t.id}`);
      const anios = Object.keys(col).filter((y) => col[y] !== null && col[y] !== undefined).map(Number).sort((a, b) => a - b);
      const todos = Object.keys(col).map(Number).sort((a, b) => a - b);
      const huecos = [];
      for (let y = (anios[0] ?? 0); y <= (anios.at(-1) ?? -1); y++) if (!anios.includes(y)) huecos.push(y);
      const ajustes = (s.ajustes_verificacion ?? []).filter((a) => a.pais === PAIS);
      const parcial2026 = FRASE_PARCIAL_2026.test(s.notas ?? '');
      let aproxAlguna = f.aprox;
      for (const y of anios) {
        const { id: fuente, aprox } = idDeTramo(tramos, y, f.ids);
        if (aprox) aproxAlguna = true;
        const marcas = [];
        if (MARCAS[id]?.[y]) marcas.push(MARCAS[id][y]);
        if (s.marcas?.[y]) marcas.push(s.marcas[y]); // marca que el archivo de origen escribe para ese año (parcial, provisional, calificación vigente)
        if (parcial2026 && y === 2026) marcas.push('promedio parcial de enero a noviembre');
        for (const a of ajustes) {
          if (a.accion === 'null') continue; // los años anulados ya no tienen valor
          if (aniosDe(a.anios).includes(y)) marcas.push(`señalada en la verificación: ${String(a.motivo).split(/(?<=\.)\s/)[0].slice(0, 160)}`);
        }
        filas.push([id, y, col[y], s.unidad ?? null, fuente, marcas.join('; ')]);
      }
      variables[id] = {
        archivo,
        nombre: s.nombre,
        unidad: s.unidad ?? null,
        anio_min: anios[0] ?? null,
        anio_max: anios.at(-1) ?? null,
        n: anios.length,
        huecos,
        sin_dato_en_origen: todos.length - anios.length,
        fuentes_catalogo: f.ids,
        citadas_en_notas: f.citadas_en_notas.length ? f.citadas_en_notas : undefined,
        tramos: tramos ? tramos.map((t) => ({ hasta: t.hasta === 9999 ? null : t.hasta, fuente: t.id })) : undefined,
        criterio_fuente: tramos ? (TRAMOS[id] ? 'tramos por año, de las notas de la serie' : 'tramos por año, escritos en el archivo de origen') : f.criterio,
        fuente_aprox: aproxAlguna || undefined,
      };
    }
  }
  filas.sort((a, b) => cmp(a[0], b[0]) || a[1] - b[1]);
  for (const k of Object.keys(variables)) if (variables[k].n === 0) delete variables[k];
  const ordenadas = Object.fromEntries(Object.keys(variables).sort(cmp).map((k) => [k, variables[k]]));
  const sinId = Object.keys(ordenadas).filter((k) => !filas.some((r) => r[0] === k && r[4])).sort(cmp);
  const meta = {
    titulo: 'Series nacionales de Colombia para M1 y M2 en modo forzado',
    fecha: '2026-12-09',
    generado_por: 'tools/series_nacionales.js',
    lector: 'motores/m1/series.js',
    columnas: ['variable', 'anio', 'valor', 'unidad', 'fuente', 'nota'],
    orden: 'variable (orden de código) y luego año',
    pais: PAIS,
    archivos_origen: archivos.map((a) => `datos/${a}.json`),
    n_variables: Object.keys(ordenadas).length,
    n_filas: filas.length,
    reglas: [
      'Todo valor viene de un archivo de datos/: este guion no calcula, empalma ni interpola.',
      '«Sin dato» no es cero: los nulos de origen no son filas; sus años salen en `huecos` de cada variable.',
      '`fuente` es el id de datos/catalogo_fuentes.json; null donde el catálogo no tiene la entrada (lista en `sin_id_de_catalogo`).',
      'Con `fuente_aprox` el catálogo trae el mismo productor pero otro indicador: el id ubica la fuente, no la cita exacta.',
      'Quedan fuera los agregados por gobierno, los eventos y los 13 países pares (no son series anuales de Colombia).',
    ],
    sin_id_de_catalogo: sinId,
  };
  return { meta, variables: ordenadas, filas };
}

// Compara el archivo armado con los JSON de origen, valor por valor y en las dos direcciones: ninguna fila
// sin origen y ningún valor del origen sin fila. Devuelve la lista de diferencias (vacía = sin invento).
export function verificarContraOrigen(obj, { archivos = ARCHIVOS, leerOrigen = (a) => leer('datos', `${a}.json`) } = {}) {
  const dif = [];
  const filas = new Map(obj.filas.map((f) => [`${f[0]}|${f[1]}`, f]));
  const vistos = new Set();
  for (const a of archivos) {
    for (const [id, s] of Object.entries(leerOrigen(a).series)) {
      const col = s.anual?.[PAIS];
      if (!col) continue;
      for (const [y, v] of Object.entries(col)) {
        const k = `${id}|${y}`;
        const f = filas.get(k);
        if (v === null || v === undefined) { if (f) dif.push(`${k}: el origen no tiene dato y el archivo trae ${f[2]}`); continue; }
        vistos.add(k);
        if (!f) dif.push(`${k}: falta la fila (origen ${v})`);
        else if (f[2] !== v) dif.push(`${k}: origen ${v} y archivo ${f[2]}`);
      }
    }
  }
  for (const k of filas.keys()) if (!vistos.has(k)) dif.push(`${k}: fila sin origen`);
  return dif;
}

// Una fila por línea: el archivo se revisa y se compara con diff.
export function serializar(obj) {
  const cabeza = JSON.stringify({ meta: obj.meta, variables: obj.variables }, null, 1);
  const sinCierre = cabeza.slice(0, cabeza.lastIndexOf('\n}'));
  return `${sinCierre},\n "filas": [\n${obj.filas.map((r) => `  ${JSON.stringify(r)}`).join(',\n')}\n ]\n}\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const obj = armarSeries();
  writeFileSync(RUTA_SALIDA, serializar(obj), { encoding: 'utf8' });
  console.log(`${path.relative(RAIZ, RUTA_SALIDA)}: ${obj.meta.n_variables} variables, ${obj.meta.n_filas} filas, ${obj.meta.sin_id_de_catalogo.length} sin id de catálogo`);
}
