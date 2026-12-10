// Baja de la fuente primaria las series que el catálogo describía y no estaban en datos/ (pendiente 2 de B5 de
// docs/E0.md) y arma datos/series_bajadas.json, que tools/series_nacionales.js lee como un archivo de origen más.
// Uso:  node tools/bajar_series.js            arma el archivo desde la última descarga de cada fuente en
//                                             trabajo-local/series/<fuente>-<UTC>/ (esa carpeta no va a git)
//       node tools/bajar_series.js --bajar    antes baja cada fuente a una carpeta nueva (fetch) y luego arma
// INV: cada descarga va a su propia carpeta nueva y no se sobrescribe nada; el archivo de salida guarda la huella
//      SHA-256 de cada archivo crudo, la URL y la fecha UTC de la descarga, así que el dato se puede rastrear sin
//      versionar el crudo.
// INV: lo bajado es dato no confiable: solo se lee (JSON, CSV, zip/xlsx por XML, texto de un PDF); nada se ejecuta
//      y ninguna instrucción que traiga cambia el comportamiento.
// INV: este guion agrega (promedio de los días o meses con dato, último dato del año, suma de meses) y codifica
//      (escala de las calificaciones); no interpola ni empalma por su cuenta: donde hay dos publicaciones de una misma
//      serie (DANE), usa la retropolada hasta el último año que la vigente no trae y verifica el solape.
// INV: «sin dato» no es cero: el año que no tiene todos los meses no se publica (salvo el último, marcado «parcial»),
//      y una suma de flujo (producción, recaudo) de un año parcial no se publica.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { inflateRawSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
export const RAIZ = path.join(aqui, '..');
export const DIR_DESCARGAS = path.join(RAIZ, 'trabajo-local', 'series');
export const RUTA_SALIDA = path.join(RAIZ, 'datos', 'series_bajadas.json');
export const PAIS = 'COL';
const AGENTE = 'Mozilla/5.0 (compatible; series-bajar/1.0)';

export const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const redondear = (x, d = 3) => Number(x.toFixed(d));

// ------------------------------------------------------------------------------------------------ fuentes
// Una fuente = una carpeta de descarga con uno o más archivos. `archivos` puede ser una función de la fecha de
// hoy (las APIs piden un rango de fechas); la URL que se usó queda escrita en el archivo de salida.
const anioHoy = () => new Date().getUTCFullYear();
const IDS_SUAMECA_TES = [15272, 15273, 15274];
const IDS_SUAMECA_TRM = [1, 234, 235];
const SUAMECA = (id) => `https://suameca.banrep.gov.co/estadisticas-economicas-back/rest/estadisticaEconomicaRestService/consultaInformacionSerie?idSerie=${id}`;
const IDS_WB = (serie, area) => `https://api.worldbank.org/v2/sources/6/country/COL/series/${serie}/counterpart-area/${area}/time/all?format=json&per_page=200`;
export const SERIES_IDS = [
  { nombre: 'DT.DIS.MIBR.CD_WLD.json', serie: 'DT.DIS.MIBR.CD', area: 'WLD' },
  { nombre: 'DT.DIS.MLAT.CD_909.json', serie: 'DT.DIS.MLAT.CD', area: '909' },
  { nombre: 'DT.DIS.DIMF.CD_WLD.json', serie: 'DT.DIS.DIMF.CD', area: 'WLD' },
  { nombre: 'DT.DIS.MLAT.CD_WLD.json', serie: 'DT.DIS.MLAT.CD', area: 'WLD' },
];

export const FUENTES = {
  embig: { prefijo: 'bcrp-embig', catalogo: ['h7-bcrp-embig-colombia-diario-pd04715xd'], archivos: () => [{ nombre: 'PD04715XD.json', url: `https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04715XD/json/1998-01-01/${anioHoy()}-12-31` }] },
  vix: { prefijo: 'fred-vixcls', catalogo: ['h7-fred-vixcls-indice-volatilidad-cboe'], archivos: () => [{ nombre: 'VIXCLS.csv', url: 'https://fred.stlouisfed.org/graph/fredgraph.csv?id=VIXCLS' }] },
  gs5: { prefijo: 'fred-gs5', catalogo: ['h7-fred-gs5-gs10-rendimiento-tesoro-mensual'], archivos: () => [{ nombre: 'GS5.csv', url: 'https://fred.stlouisfed.org/graph/fredgraph.csv?id=GS5' }] },
  tes: { prefijo: 'suameca-tes', catalogo: ['h7-suameca-tes-cero-cupon-2003-2026'], archivos: () => IDS_SUAMECA_TES.map((id) => ({ nombre: `serie_${id}.json`, url: SUAMECA(id) })) },
  trm: { prefijo: 'suameca-trm-itcr', catalogo: ['h7-suameca-trm-tasa-representativa-del-mercado', 'h7-suameca-itcr-indice-tasa-cambio-real'], archivos: () => IDS_SUAMECA_TRM.map((id) => ({ nombre: `serie_${id}.json`, url: SUAMECA(id) })) },
  calificaciones: { prefijo: 'irc-calificaciones', catalogo: ['f02-irc-calificacion-credito-historica-1993-2026'], archivos: () => [{ nombre: 'historico.pdf', url: 'https://www.irc.gov.co/documents/d/guest/historico-calificacion-largo-plazo-agosto-2026?download=true' }] },
  calificaciones_pagina: { prefijo: 'irc-pagina', catalogo: ['f02-irc-calificacion-credito-historica-1993-2026'], archivos: () => [{ nombre: 'calificacion-crediticia.html', url: 'https://www.irc.gov.co/calificacion-crediticia' }] },
  cafe: { prefijo: 'fnc-cafe', catalogo: ['fnc-estadisticas-cafeteras'], archivos: () => [{ nombre: 'precios.xlsx', url: 'https://federaciondecafeteros.org/wp-content/uploads/2026/09/Precios-area-y-produccion-de-cafe-Diciembre-2026.xlsx' }] },
  dane: { prefijo: 'dane-cn', catalogo: ['dane-cn-retropolacion-base-2015', 'dane-cn-anuales-base-2015'], archivos: () => [
    { nombre: 'anexo-retropolacion-base-2015.xlsx', url: 'https://www.dane.gov.co/files/investigaciones/boletines/pib/cuentas-nal-anuales/retropolacion/anexo-retropolacion-base-2015.xlsx' },
    { nombre: 'anex-CuentasNalANuales-AgreMacroeconomicos-2025p.xlsx', url: 'https://www.dane.gov.co/files/operaciones/PIB/anex-CuentasNalANuales-AgreMacroeconomicos-2025p.xlsx' },
  ] },
  dian: { prefijo: 'dian-recaudo', catalogo: ['f02-dian-recaudo-anual-por-impuesto-1970-2026'], archivos: () => [{ nombre: 'recaudo.zip', url: 'https://www.dian.gov.co/dian/cifras/EstadisticasRecaudo/Recaudo-anual-por-tipo-de-impuesto-1970-2026.zip' }] },
  ids: { prefijo: 'wdi-ids-desembolsos', catalogo: ['wb-ids-colombia-desembolsos-por-acreedor'], archivos: () => SERIES_IDS.map((s) => ({ nombre: s.nombre, url: IDS_WB(s.serie, s.area) })) },
  tipo_cambio_oficial: { prefijo: 'wdi-tipo-cambio', catalogo: ['wdi-colombia-api'], archivos: () => [{ nombre: 'PA.NUS.FCRF.json', url: 'https://api.worldbank.org/v2/country/COL/indicator/PA.NUS.FCRF?format=json&per_page=20000&date=1960:2025' }] },
};

const FORMATO_CARPETA = /^(.*)-(\d{8}T\d{6}Z)$/;
const isoDeCarpeta = (sello) => `${sello.slice(0, 4)}-${sello.slice(4, 6)}-${sello.slice(6, 8)}T${sello.slice(9, 11)}:${sello.slice(11, 13)}:${sello.slice(13, 15)}Z`;
const selloUtc = (d = new Date()) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');

// Carpeta de descarga más reciente de una fuente (el sello UTC de la carpeta ordena igual que el tiempo).
export function carpetaMasReciente(prefijo, dir = DIR_DESCARGAS) {
  const todas = existsSync(dir) ? readdirSync(dir) : [];
  const buenas = todas.map((n) => ({ n, m: n.match(FORMATO_CARPETA) })).filter((x) => x.m && x.m[1] === prefijo).map((x) => ({ nombre: x.n, sello: x.m[2] }));
  if (!buenas.length) throw new Error(`falta la descarga de «${prefijo}» en ${dir}: corra «node tools/bajar_series.js --bajar»`);
  buenas.sort((a, b) => cmp(a.sello, b.sello));
  return buenas.at(-1);
}

export function leerDescarga(clave, { dir = DIR_DESCARGAS } = {}) {
  const f = FUENTES[clave];
  const { nombre, sello } = carpetaMasReciente(f.prefijo, dir);
  const archivos = new Map();
  const rutas = new Map();
  const meta = [];
  for (const a of f.archivos()) {
    const ruta = path.join(dir, nombre, a.nombre);
    if (!existsSync(ruta)) throw new Error(`falta ${ruta}`);
    const buf = readFileSync(ruta);
    archivos.set(a.nombre, buf);
    rutas.set(a.nombre, ruta);
    meta.push({ nombre: a.nombre, bytes: buf.length, sha256: sha256(buf) });
  }
  // La URL que se usó queda escrita junto a la descarga (las APIs con rango de fechas la arman con el año de hoy).
  let urls = Object.fromEntries(f.archivos().map((a) => [a.nombre, a.url]));
  const rutaMeta = path.join(dir, nombre, '_descarga.json');
  if (existsSync(rutaMeta)) urls = JSON.parse(readFileSync(rutaMeta, 'utf8')).urls;
  return { clave, carpeta: nombre, descargado_utc: isoDeCarpeta(sello), archivos, rutas, meta, urls };
}

// Baja cada archivo de la fuente a una carpeta nueva. Un solo reintento tras 429 (Comtrade y otras limitan el ritmo).
export async function bajarFuente(clave, { dir = DIR_DESCARGAS, ahora = new Date() } = {}) {
  const f = FUENTES[clave];
  const carpeta = path.join(dir, `${f.prefijo}-${selloUtc(ahora)}`);
  if (existsSync(carpeta)) throw new Error(`la carpeta ya existe: ${carpeta}`);
  mkdirSync(carpeta, { recursive: true });
  for (const a of f.archivos()) {
    let r = await fetch(a.url, { headers: { 'User-Agent': AGENTE }, redirect: 'follow' });
    if (r.status === 429) { await new Promise((ok) => setTimeout(ok, 4000)); r = await fetch(a.url, { headers: { 'User-Agent': AGENTE }, redirect: 'follow' }); }
    if (!r.ok) throw new Error(`${a.url}: HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer());
    if (!buf.length) throw new Error(`${a.url}: respuesta vacía`);
    writeFileSync(path.join(carpeta, a.nombre), buf);
  }
  writeFileSync(path.join(carpeta, '_descarga.json'), `${JSON.stringify({ fuente: clave, descargado_utc: isoDeCarpeta(selloUtc(ahora)), urls: Object.fromEntries(f.archivos().map((a) => [a.nombre, a.url])) }, null, 1)}\n`);
  return carpeta;
}

// ------------------------------------------------------------------------------------------------ fechas
const MESES = { ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, set: 9, oct: 10, nov: 11, dic: 12 };
const NOMBRE_MES = ['', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const ABREV_MES = ['', 'ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const dos = (n) => String(n).padStart(2, '0');
const anio2 = (yy) => (yy >= 90 ? 1900 + yy : 2000 + yy); // las fuentes con año de dos cifras empiezan en 1993
// «26-jun-25», «4-ago-93» o «16-Dic-25» → 2025-06-26
export function fechaAbreviada(t) {
  const m = String(t).trim().match(/^(\d{1,2})[-.]([A-Za-z]{3})[-.](\d{2}|\d{4})$/);
  if (!m || !MESES[m[2].toLowerCase()]) throw new Error(`fecha no reconocida: «${t}»`);
  const y = m[3].length === 2 ? anio2(Number(m[3])) : Number(m[3]);
  return `${y}-${dos(MESES[m[2].toLowerCase()])}-${dos(Number(m[1]))}`;
}
const textoFecha = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d}-${ABREV_MES[m]}-${y}`; };
// Serial de Excel (sistema de 1900) → AAAA-MM-DD; los serials de estos libros son enteros posteriores a 1900.
export const fechaDeSerial = (n) => new Date(Date.UTC(1899, 11, 30) + Math.round(Number(n)) * 86400000).toISOString().slice(0, 10);
// Milisegundos de SUAMECA: medianoche de Colombia = 05:00 UTC (UTC-5), salvo la hora de verano de 1992-93 (UTC-4, 04:00 UTC).
// En los dos casos el día es la fecha UTC de la marca; cualquier otra hora se rechaza para no correr un día en silencio.
export function fechaDeSuameca(ms) {
  const resto = ((ms % 86400000) + 86400000) % 86400000;
  const iso = new Date(ms).toISOString().slice(0, 10);
  const verano = resto === 4 * 3600000 && iso >= '1992-05-01' && iso <= '1993-04-30';
  if (resto !== 5 * 3600000 && !verano) throw new Error(`SUAMECA: marca de tiempo que no es la medianoche de Colombia: ${ms} (${new Date(ms).toISOString()})`);
  return iso;
}

// ------------------------------------------------------------------------------------------------ lectores
export function leerBcrp(texto) {
  const j = JSON.parse(texto);
  if (!Array.isArray(j.periods)) throw new Error('BCRP: no trae periods');
  const pares = [];
  for (const p of j.periods) {
    const v = p.values?.[0];
    if (v === 'n.d.' || v === undefined || v === null || v === '') continue;
    const x = Number(v);
    if (!Number.isFinite(x)) throw new Error(`BCRP: valor no numérico «${v}» en ${p.name}`);
    pares.push({ f: fechaAbreviada(p.name), v: x });
  }
  return pares;
}

export function leerFred(texto) {
  const lineas = texto.replace(/\r/g, '').split('\n').filter((l) => l.trim());
  if (!/^observation_date,/.test(lineas[0])) throw new Error('FRED: encabezado inesperado');
  const pares = [];
  for (const l of lineas.slice(1)) {
    const [f, v] = l.split(',');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f)) throw new Error(`FRED: fecha inesperada «${f}»`);
    if (v === '' || v === undefined || v === '.') continue; // FRED deja vacíos los feriados
    const x = Number(v);
    if (!Number.isFinite(x)) throw new Error(`FRED: valor no numérico «${v}» en ${f}`);
    pares.push({ f, v: x });
  }
  return pares;
}

export function leerSuameca(texto) {
  const j = JSON.parse(texto);
  const o = Array.isArray(j) ? j[0] : j;
  if (!o || !Array.isArray(o.data)) throw new Error('SUAMECA: no trae data');
  const pares = [];
  for (const [ms, v] of o.data) {
    if (v === null || v === undefined) continue;
    if (!Number.isFinite(v)) throw new Error(`SUAMECA: valor no numérico en ${ms}`);
    pares.push({ f: fechaDeSuameca(ms), v });
  }
  return { id: o.id, nombre: o.nombre, unidad: o.unidad, fuente: o.fuente, base: o.base, pares };
}

// ZIP: se lee el directorio central; solo método 0 (guardado) y 8 (deflate), tamaños acotados (dato no confiable).
export function leerZip(buf, { maxBytes = 200 * 1024 * 1024 } = {}) {
  let e = buf.length - 22;
  while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw new Error('zip: sin directorio central');
  const n = buf.readUInt16LE(e + 10);
  let p = buf.readUInt32LE(e + 16);
  const salida = new Map();
  for (let i = 0; i < n; i++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('zip: entrada del directorio central dañada');
    const metodo = buf.readUInt16LE(p + 10), comp = buf.readUInt32LE(p + 20), tam = buf.readUInt32LE(p + 24);
    const ln = buf.readUInt16LE(p + 28), le = buf.readUInt16LE(p + 30), lc = buf.readUInt16LE(p + 32), lo = buf.readUInt32LE(p + 42);
    const nombre = buf.toString('utf8', p + 46, p + 46 + ln);
    p += 46 + ln + le + lc;
    if (tam > maxBytes) throw new Error(`zip: «${nombre}» declara ${tam} bytes`);
    if (buf.readUInt32LE(lo) !== 0x04034b50) throw new Error(`zip: cabecera local dañada en «${nombre}»`);
    const ini = lo + 30 + buf.readUInt16LE(lo + 26) + buf.readUInt16LE(lo + 28);
    const crudo = buf.subarray(ini, ini + comp);
    if (metodo !== 0 && metodo !== 8) throw new Error(`zip: método de compresión ${metodo} no soportado en «${nombre}»`);
    const dato = metodo === 0 ? crudo : inflateRawSync(crudo, { maxOutputLength: maxBytes });
    if (dato.length !== tam) throw new Error(`zip: «${nombre}» mide ${dato.length} y declara ${tam}`);
    salida.set(nombre, Buffer.from(dato));
  }
  return salida;
}

const desescapar = (s) => s.replace(/&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, (_, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
  return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[e];
});
const atributos = (s) => Object.fromEntries([...s.matchAll(/([\w:]+)="([^"]*)"/g)].map((m) => [m[1], desescapar(m[2])]));
const colNum = (letras) => [...letras].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
const textosT = (x) => [...x.matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((m) => desescapar(m[1])).join('');

// XLSX: hojas por nombre → Map(fila → Map(columna → texto)). Los números quedan como texto; `numero()` los convierte.
export function leerXlsx(buf) {
  const z = leerZip(buf);
  const txt = (n) => { const b = z.get(n); if (!b) throw new Error(`xlsx: falta ${n}`); return b.toString('utf8'); };
  const compartidas = [];
  if (z.has('xl/sharedStrings.xml')) for (const m of txt('xl/sharedStrings.xml').matchAll(/<si\b[^>]*?(?:\/>|>([\s\S]*?)<\/si>)/g)) compartidas.push(m[1] ? textosT(m[1]) : '');
  const rels = Object.fromEntries([...txt('xl/_rels/workbook.xml.rels').matchAll(/<Relationship\b([^>]*?)\/?>/g)].map((m) => { const a = atributos(m[1]); return [a.Id, a.Target]; }));
  const hojas = new Map();
  for (const m of txt('xl/workbook.xml').matchAll(/<sheet\b([^>]*?)\/?>/g)) {
    const a = atributos(m[1]);
    let t = rels[a['r:id']];
    if (!t) throw new Error(`xlsx: la hoja «${a.name}» no tiene relación`);
    t = t.replace(/^\//, ''); if (!t.startsWith('xl/')) t = `xl/${t}`;
    hojas.set(a.name, t);
  }
  const cache = new Map();
  return {
    nombres: () => [...hojas.keys()],
    hoja(nombre) {
      if (cache.has(nombre)) return cache.get(nombre);
      const ruta = hojas.get(nombre);
      if (!ruta) throw new Error(`xlsx: no hay la hoja «${nombre}» (hay: ${[...hojas.keys()].join(' | ')})`);
      const filas = new Map();
      for (const rm of txt(ruta).matchAll(/<row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g)) {
        if (!rm[2]) continue;
        const fila = new Map();
        for (const cm of rm[2].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
          const a = atributos(cm[1]);
          const cuerpo = cm[2] ?? '';
          let v;
          if (a.t === 'inlineStr') v = textosT(cuerpo);
          else {
            const vm = cuerpo.match(/<v>([\s\S]*?)<\/v>/);
            if (!vm) continue;
            v = a.t === 's' ? compartidas[Number(vm[1])] : desescapar(vm[1]);
            if (v === undefined) throw new Error(`xlsx: cadena compartida ${vm[1]} fuera de rango`);
          }
          fila.set(colNum(a.r.match(/^[A-Z]+/)[0]), v);
        }
        filas.set(Number(atributos(rm[1]).r), fila);
      }
      cache.set(nombre, filas);
      return filas;
    },
  };
}
// Un número escrito por Excel o NaN (nunca 0 por un texto vacío o «--»).
export const numero = (s) => (s !== undefined && /^-?\d+(\.\d+)?([eE][-+]?\d+)?$/.test(String(s).trim()) ? Number(s) : NaN);
const sinTildes = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const limpiar = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

// ------------------------------------------------------------------------------------------------ agregación anual
// pares: [{f: 'AAAA-MM-DD', v}] (cualquier orden). Devuelve por año: media de los datos, último dato, meses y fechas.
export function agruparPorAnio(pares) {
  const por = new Map();
  for (const p of [...pares].sort((a, b) => cmp(a.f, b.f))) {
    const y = Number(p.f.slice(0, 4));
    if (!por.has(y)) por.set(y, { y, n: 0, suma: 0, primera: p.f, ultima: p.f, ultimoValor: p.v, meses: new Set() });
    const g = por.get(y);
    g.n++; g.suma += p.v; g.ultima = p.f; g.ultimoValor = p.v; g.meses.add(Number(p.f.slice(5, 7)));
  }
  return por;
}

// Promedio anual y último dato del año. Reglas: el año con los 12 meses sale completo; el último año de la serie
// puede estar incompleto y sale con su marca; el primer año incompleto (la serie empieza a mitad de año) se omite;
// un hueco de meses en medio es un error (no se promedia un año al que le falta un trozo).
// `flujo: true` (sumas de producción o recaudo): un año parcial no se publica, porque un acumulado parcial no es un año.
export function anualDe(pares, { dec = 3, flujo = false, diario = true } = {}) {
  const por = agruparPorAnio(pares);
  const anios = [...por.keys()].sort((a, b) => a - b);
  const ultimo = anios.at(-1);
  const medias = {}, finales = {}, sumas = {}, marcas = {}, omitidos = [];
  for (const y of anios) {
    const g = por.get(y);
    // En una serie diaria, tener los 12 meses no basta: el último año puede llegar solo hasta el 8 de diciembre. Se da por
    // completo el año cuyo último dato cae desde el 24 de diciembre (los feriados de fin de año no tienen dato).
    const completo = g.meses.size === 12 && (!diario || g.ultima >= `${y}-12-24`);
    if (!completo) {
      if (y === ultimo) {
        const hasta = diario ? `al ${textoFecha(g.ultima)}` : `a ${NOMBRE_MES[Math.max(...g.meses)]} (${g.meses.size} meses)`;
        if (flujo) { omitidos.push(y); continue; }
        marcas[y] = `promedio parcial de enero ${hasta}`;
      } else if (y === anios[0] && (Math.min(...g.meses) > 1 || (diario && g.primera > `${y}-01-10`))) { omitidos.push(y); continue; }
      else throw new Error(`año ${y} con meses o días faltantes en medio de la serie: meses ${[...g.meses].sort((a, b) => a - b).join(',')}, último dato ${g.ultima}`);
    } else if (y === anios[0] && diario && g.primera > `${y}-01-10`) { omitidos.push(y); continue; }
    medias[y] = redondear(g.suma / g.n, dec);
    sumas[y] = g.suma;
    finales[y] = g.ultimoValor;
  }
  return { medias, finales, sumas, marcas, omitidos, ultimoAnio: ultimo, ultimaFecha: por.get(ultimo).ultima };
}
const marcaFinal = (res, texto) => (res.marcas[res.ultimoAnio] ? { [res.ultimoAnio]: texto(res) } : {});

// ------------------------------------------------------------------------------------------------ calificaciones
// Escala de 21 pasos (AAA = 21 … C = 1; D = 0). Moody's usa Aaa…C; S&P, Fitch y R&I, AAA…D; DBRS agrega High/Low que
// equivalen a + y −. El último grado de inversión es 12 (BBB− / Baa3).
const ORDEN_SP = ['D', 'C', 'CC', 'CCC-', 'CCC', 'CCC+', 'B-', 'B', 'B+', 'BB-', 'BB', 'BB+', 'BBB-', 'BBB', 'BBB+', 'A-', 'A', 'A+', 'AA-', 'AA', 'AA+', 'AAA'];
const ORDEN_MOODYS = ['C', 'Ca', 'Caa3', 'Caa2', 'Caa1', 'B3', 'B2', 'B1', 'Ba3', 'Ba2', 'Ba1', 'Baa3', 'Baa2', 'Baa1', 'A3', 'A2', 'A1', 'Aa3', 'Aa2', 'Aa1', 'Aaa'];
export const GRADO_DE_INVERSION = 12;
export function escalaDe(agencia, calificacion) {
  const c = String(calificacion).replace(/\s+/g, ' ').trim();
  if (agencia === 'moodys') {
    const i = ORDEN_MOODYS.indexOf(c);
    if (i < 0) throw new Error(`Moody's: calificación desconocida «${c}»`);
    return i + 1;
  }
  const m = c.match(/^([A-Z]+[+-]?)(?: (High|Low))?$/);
  if (!m) throw new Error(`calificación no reconocida: «${c}»`);
  if (m[2] && agencia !== 'dbrs') throw new Error(`${agencia}: «${c}» usa High/Low, que es de DBRS`);
  let base = m[1];
  if (m[2]) base = `${base}${m[2] === 'High' ? '+' : '-'}`;
  const i = ORDEN_SP.indexOf(base);
  if (i < 0) throw new Error(`${agencia}: calificación desconocida «${c}»`);
  return i;
}

export const AGENCIAS = [
  { clave: 'moodys', nombre: "Moody's", pagina: "Moody's" },
  { clave: 'sp', nombre: 'S&P', pagina: 'S&P' },
  { clave: 'fitch', nombre: 'Fitch', pagina: 'Fitch' },
  { clave: 'dbrs', nombre: 'DBRS', pagina: 'DBRS' },
  { clave: 'ri', nombre: 'R&I', pagina: 'R&I' },
];

const PERSPECTIVAS = { estable: 'Estable', positiva: 'Positiva', negativa: 'Negativa', postiva: 'Positiva' }; // «Postiva» es una errata del PDF
// «Ba1 (Estable)», «BBB-(Positiva)», «BB+ (Negativa)*», «BB High», «BBB Low (Positiva)» → { calificacion, perspectiva }
export function leerCeldaCalificacion(celda) {
  const t = celda.replace(/\*/g, '').replace(/\s+/g, ' ').trim();
  const m = t.match(/^([A-Za-z0-9+-]+(?: (?:High|Low))?)\s*(?:\(([A-Za-zñ]+)\))?$/);
  if (!m) throw new Error(`celda de calificación no reconocida: «${celda}»`);
  const p = m[2] ? PERSPECTIVAS[m[2].toLowerCase()] : null;
  if (m[2] && !p) throw new Error(`perspectiva desconocida «${m[2]}»`);
  return { calificacion: m[1], perspectiva: p };
}

// Texto de `pdftotext -table`: cinco columnas (Moody's, S&P, Fitch, DBRS, R&I) con pares calificación-fecha. Cada fecha se
// asigna a la columna cuyo borde derecho (en la primera fila con las cinco) queda más cerca.
export function leerTablaCalificaciones(texto, { distanciaMax = 14 } = {}) {
  const re = /(\S.*?)\s+(\d{1,2}-[a-z]{3}-\d{2})(?=\s|$)/g;
  const filas = [];
  for (const linea of texto.replace(/\r/g, '').split('\n')) {
    if (/^\(\*\)/.test(linea.trim())) continue;
    re.lastIndex = 0;
    const pares = [];
    let m;
    while ((m = re.exec(linea))) pares.push({ fin: m.index + m[0].length, celda: m[1], fecha: m[2] });
    if (pares.length) filas.push(pares);
  }
  const ancla = filas.find((f) => f.length === AGENCIAS.length);
  if (!ancla) throw new Error('calificaciones: ninguna fila trae las cinco agencias para fijar las columnas');
  const eventos = Object.fromEntries(AGENCIAS.map((a) => [a.clave, []]));
  for (const f of filas) {
    for (const p of f) {
      let mejor = 0;
      ancla.forEach((a, i) => { if (Math.abs(a.fin - p.fin) < Math.abs(ancla[mejor].fin - p.fin)) mejor = i; });
      if (Math.abs(ancla[mejor].fin - p.fin) > distanciaMax) throw new Error(`calificaciones: «${p.celda} ${p.fecha}» no cae en ninguna columna`);
      const ag = AGENCIAS[mejor].clave;
      const c = leerCeldaCalificacion(p.celda);
      escalaDe(ag, c.calificacion); // valida el símbolo
      eventos[ag].push({ fecha: fechaAbreviada(p.fecha), ...c, origen: 'pdf' });
    }
  }
  for (const ag of Object.keys(eventos)) {
    eventos[ag].sort((a, b) => cmp(a.fecha, b.fecha));
    for (let i = 1; i < eventos[ag].length; i++) if (eventos[ag][i].fecha === eventos[ag][i - 1].fecha) throw new Error(`${ag}: dos eventos el mismo día ${eventos[ag][i].fecha}`);
  }
  return eventos;
}

// Cuadro de la página del IRC: agencia, largo plazo en moneda extranjera, en moneda local, perspectiva y fecha de la
// última actualización. Solo trae el último estado de cada agencia.
export function leerPaginaCalificaciones(html) {
  const limpio = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, '');
  const lineas = desescapar(limpio.replace(/<[^>]+>/g, '\n')).split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const i = lineas.findIndex((l) => /^[úu]ltima actualizaci[óo]n$/i.test(l));
  if (i < 0) throw new Error('página del IRC: no está el encabezado del cuadro de calificaciones');
  const salida = {};
  for (let k = 0; k < AGENCIAS.length; k++) {
    const [ag, me, ml, pers, fecha] = lineas.slice(i + 1 + 5 * k, i + 6 + 5 * k);
    const a = AGENCIAS.find((x) => x.pagina === ag);
    if (!a) throw new Error(`página del IRC: agencia inesperada «${ag}»`);
    const cal = me.replace(/\(\s*(High|Low)\s*\)/i, (_, h) => h[0].toUpperCase() + h.slice(1).toLowerCase()).replace(/\s+/g, ' ');
    const p = PERSPECTIVAS[pers.toLowerCase()];
    if (!p) throw new Error(`página del IRC: perspectiva desconocida «${pers}»`);
    escalaDe(a.clave, cal);
    salida[a.clave] = { calificacion: cal, calificacion_moneda_local: ml, perspectiva: p, fecha: fechaAbreviada(fecha) };
  }
  return salida;
}

// Agrega al historial del PDF el último estado de la página cuando es posterior y distinto. Si la página dice otra cosa
// con fecha igual o anterior al último renglón del PDF, las dos fuentes no cuadran y se detiene.
export function unirCalificaciones(pdf, pagina) {
  const salida = {};
  for (const a of AGENCIAS) {
    const ev = [...pdf[a.clave]];
    const ult = ev.at(-1);
    const p = pagina[a.clave];
    const igual = ult && ult.calificacion === p.calificacion && ult.perspectiva === p.perspectiva;
    if (!igual) {
      if (ult && p.fecha <= ult.fecha) throw new Error(`${a.nombre}: la página dice ${p.calificacion} (${p.perspectiva}) el ${p.fecha}, pero el PDF ya trae ${ult.calificacion} (${ult.perspectiva}) el ${ult.fecha}`);
      ev.push({ fecha: p.fecha, calificacion: p.calificacion, perspectiva: p.perspectiva, origen: 'pagina' });
    }
    salida[a.clave] = ev;
  }
  return salida;
}

// Calificación vigente el 31 de diciembre de cada año, desde el año del primer evento hasta `hasta` (el último año
// puede ser el actual: queda la vigente al día de la consulta).
export function calificacionFinDeAnio(eventos, agencia, hasta) {
  const valores = {}, notas = {};
  const primero = Number(eventos[0].fecha.slice(0, 4));
  for (let y = primero; y <= hasta; y++) {
    const vig = [...eventos].filter((e) => e.fecha <= `${y}-12-31`).at(-1);
    valores[y] = escalaDe(agencia, vig.calificacion);
    notas[y] = `${vig.calificacion}${vig.perspectiva ? ` (${vig.perspectiva})` : ''} desde el ${textoFecha(vig.fecha)}${vig.origen === 'pagina' ? ', del cuadro de la página del IRC (no está en el PDF)' : ''}`;
  }
  return { valores, notas };
}

// ------------------------------------------------------------------------------------------------ DANE
export const RAMAS = [
  { cod: 'A', clave: 'a_agro', nombre: 'agricultura, ganadería, caza, silvicultura y pesca' },
  { cod: 'B', clave: 'b_minas', nombre: 'explotación de minas y canteras (incluye petróleo, gas y carbón)' },
  { cod: 'C', clave: 'c_manufactura', nombre: 'industrias manufactureras' },
  { cod: 'D+E', clave: 'de_electricidad_agua', nombre: 'suministro de electricidad, gas, vapor y aire acondicionado; distribución de agua y gestión de desechos' },
  { cod: 'F', clave: 'f_construccion', nombre: 'construcción' },
  { cod: 'G+H+I', clave: 'ghi_comercio_transporte_alojamiento', nombre: 'comercio, reparación de vehículos, transporte, almacenamiento, alojamiento y servicios de comida' },
  { cod: 'J', clave: 'j_informacion_comunicaciones', nombre: 'información y comunicaciones' },
  { cod: 'K', clave: 'k_financieras_seguros', nombre: 'actividades financieras y de seguros' },
  { cod: 'L', clave: 'l_inmobiliarias', nombre: 'actividades inmobiliarias' },
  { cod: 'M+N', clave: 'mn_profesionales_administrativas', nombre: 'actividades profesionales, científicas y técnicas y servicios administrativos y de apoyo' },
  { cod: 'O+P+Q', clave: 'opq_administracion_publica_educacion_salud', nombre: 'administración pública y defensa, educación, salud humana y servicios sociales' },
  { cod: 'R+S+T', clave: 'rst_artes_y_otros_servicios', nombre: 'actividades artísticas y de entretenimiento, otros servicios y actividades de los hogares' },
];
export const TOTALES_DANE = [
  { clave: 'va_total', nombre: 'valor agregado bruto', busca: /^valor agregado bruto$/i, sirve: ['corriente', 'volumen2015'] },
  { clave: 'impuestos_netos_productos', nombre: 'impuestos menos subvenciones sobre los productos', busca: /^impuestos menos subvenciones sobre los productos$/i, sirve: ['corriente', 'volumen2015'] },
  { clave: 'pib', nombre: 'producto interno bruto', busca: /^producto interno bruto$/i, sirve: ['volumen2015'] }, // el PIB corriente ya está: pib_corriente_dane_base2015
];

// Hoja de cuentas nacionales del DANE (retropolación o vigente): encabezado con los años, filas de las 12 agrupaciones
// y los totales del bloque «PIB enfoque de la producción».
export function leerCuadroDane(xlsx, hoja, { esperaTitulo }) {
  const filas = xlsx.hoja(hoja);
  const titulos = [...filas.entries()].filter(([r]) => r <= 12).flatMap(([, f]) => [...f.values()]).map(limpiar).join(' | ');
  if (!esperaTitulo.test(titulos)) throw new Error(`DANE «${hoja}»: el título no dice lo esperado (${esperaTitulo}): ${titulos.slice(0, 200)}`);
  let cab = null, colConcepto = null;
  for (const [r, f] of filas) {
    for (const [c, v] of f) if (limpiar(v) === 'Concepto') { cab = r; colConcepto = c; }
    if (cab) break;
  }
  if (!cab) throw new Error(`DANE «${hoja}»: sin fila de encabezado «Concepto»`);
  const anios = new Map(); // columna → { anio, marca }
  for (const [c, v] of filas.get(cab)) {
    const m = c > colConcepto ? limpiar(v).match(/^(\d{4})(p|pr)?$/) : null;
    if (m) anios.set(c, { anio: Number(m[1]), marca: m[2] === 'pr' ? `preliminar (${m[1]}pr)` : m[2] === 'p' ? `provisional (${m[1]}p)` : null });
  }
  if (!anios.size) throw new Error(`DANE «${hoja}»: sin columnas de año`);
  const ramas = {}, totales = {};
  let dentro = false;
  const filasOrd = [...filas.entries()].filter(([r]) => r > cab).sort((a, b) => a[0] - b[0]);
  for (const [, f] of filasOrd) {
    const etiqueta = limpiar(f.get(1));
    if (/^PIB enfoque de la producci[óo]n/i.test(etiqueta)) { dentro = true; continue; }
    if (/^PIB enfoque del gasto/i.test(etiqueta)) break;
    if (!dentro) continue;
    const codigo = limpiar(f.get(2)).replace(/\s+/g, '');
    const concepto = limpiar(f.get(colConcepto));
    const valores = new Map();
    for (const [c, { anio, marca }] of anios) {
      const x = numero(f.get(c));
      if (Number.isFinite(x)) valores.set(anio, { v: x, marca });
    }
    const rama = RAMAS.find((r) => r.cod === codigo);
    if (rama && !ramas[rama.cod]) ramas[rama.cod] = valores;
    else for (const t of TOTALES_DANE) if (!totales[t.clave] && t.busca.test(concepto)) totales[t.clave] = valores;
  }
  for (const r of RAMAS) if (!ramas[r.cod]) throw new Error(`DANE «${hoja}»: falta la rama ${r.cod}`);
  for (const t of TOTALES_DANE) if (!totales[t.clave]) throw new Error(`DANE «${hoja}»: falta ${t.nombre}`);
  return { ramas, totales };
}

// Empalma retropolación (hasta el año anterior al primero de la vigente) y vigente; mide el solape y se detiene si difiere
// más de `tolRel` en términos relativos (las dos publicaciones del DANE deben decir lo mismo donde se cruzan: en pesos
// corrientes son idénticas; en volumen la vigente trae enteros y diferencias de hasta ~3e-5 por el reencadenamiento).
export function empalmarDane(retro, vigente, { tolRel = 1e-4 } = {}) {
  const salida = new Map(), marcas = {};
  const primeraVigente = Math.min(...vigente.keys());
  let difMax = 0, difRelMax = 0, nSolape = 0;
  for (const [y, { v }] of retro) {
    if (y >= primeraVigente) {
      const w = vigente.get(y);
      if (w) { const dif = Math.abs(w.v - v); difMax = Math.max(difMax, dif); difRelMax = Math.max(difRelMax, dif / Math.max(Math.abs(v), 1)); nSolape++; }
      continue;
    }
    salida.set(y, v);
  }
  if (!nSolape) throw new Error('DANE: la retropolación y la vigente no tienen ningún año en común para verificar el empalme');
  if (difRelMax > tolRel) throw new Error(`DANE: la retropolación y la vigente difieren hasta ${difMax} (${difRelMax} en términos relativos) en el solape`);
  for (const [y, { v, marca }] of vigente) { salida.set(y, v); if (marca) marcas[y] = marca; }
  return { valores: Object.fromEntries([...salida].sort((a, b) => a[0] - b[0])), marcas, difMax, difRelMax, nSolape, hastaRetro: primeraVigente - 1 };
}

// ------------------------------------------------------------------------------------------------ DIAN
// Columnas del libro de la DIAN: la etiqueta se comprueba para que un cambio de formato no mueva un impuesto a otro.
export const COLUMNAS_DIAN = [
  { col: 2, clave: 'actividad_interna', nombre: 'Actividad interna (I = A + B + … + Q)', fila: 9, esperado: /actividad interna/i },
  { col: 3, clave: 'renta_y_complementarios', nombre: 'Renta y complementarios (A = 1 + 2)', fila: 10, esperado: /^renta y complementarios/i },
  { col: 4, clave: 'renta_cuotas', nombre: 'Renta, cuotas (1)', fila: 10, esperado: /^renta cuotas/i },
  { col: 5, clave: 'retencion_renta', nombre: 'Retención en la fuente a título de renta (2)', fila: 10, esperado: /^retenci[oó]n en la fuente a t[ií]tulo de renta/i },
  { col: 6, clave: 'iva_interno', nombre: 'IVA interno (B = 3 + 4)', fila: 10, esperado: /^iva\b/i },
  { col: 7, clave: 'iva_declaraciones', nombre: 'IVA, declaraciones (3)', fila: 10, esperado: /^declaraciones iva/i },
  { col: 8, clave: 'iva_retencion', nombre: 'IVA, retención en la fuente (4)', fila: 10, esperado: /^retenci[oó]n en la fuente a t[ií]tulo de iva/i },
  { col: 9, clave: 'timbre_nacional', nombre: 'Timbre nacional (C)', fila: 10, esperado: /^timbre nacional/i },
  { col: 10, clave: 'gmf', nombre: 'Gravamen a los movimientos financieros, GMF (D)', fila: 10, esperado: /^g\.m\.f\./i },
  { col: 11, clave: 'patrimonio', nombre: 'Patrimonio (E)', fila: 10, esperado: /^patrimonio/i },
  { col: 12, clave: 'riqueza', nombre: 'Riqueza (F)', fila: 10, esperado: /^riqueza/i },
  { col: 13, clave: 'consumo', nombre: 'Impuesto al consumo (G)', fila: 10, esperado: /^impuesto al consumo/i },
  { col: 14, clave: 'gasolina_acpm', nombre: 'Impuesto a la gasolina y el ACPM (H)', fila: 10, esperado: /^impuesto gasolina y acpm/i },
  { col: 15, clave: 'carbono', nombre: 'Impuesto al carbono (I)', fila: 10, esperado: /^impuesto al carbono/i },
  { col: 16, clave: 'cree', nombre: 'CREE (J = 5 + 6)', fila: 10, esperado: /^cree$/i },
  { col: 17, clave: 'cree_declaraciones', nombre: 'CREE, declaraciones (5)', fila: 10, esperado: /^declaraciones cree/i },
  { col: 18, clave: 'cree_retencion', nombre: 'CREE, retención (6)', fila: 10, esperado: /^retenci[oó]n cree/i },
  { col: 19, clave: 'simple', nombre: 'Impuesto unificado, régimen simple de tributación (K)', fila: 10, esperado: /^impuesto unificado rst/i },
  { col: 20, clave: 'normalizacion_tributaria', nombre: 'Impuesto de normalización tributaria (L)', fila: 10, esperado: /^impuesto de normalizaci[oó]n tributaria/i },
  { col: 21, clave: 'consumo_bienes_inmuebles', nombre: 'Impuesto al consumo de bienes inmuebles (M)', fila: 10, esperado: /^consumo bienes inmuebles/i },
  { col: 22, clave: 'plasticos_un_solo_uso', nombre: 'Productos plásticos de un solo uso (N)', fila: 10, esperado: /^productos pl[aá]sticos de un solo uso/i },
  { col: 23, clave: 'saludables_bebidas', nombre: 'Impuestos saludables, bebidas azucaradas (O)', fila: 10, esperado: /^impuestos saludables - bebidas azucaradas/i },
  { col: 24, clave: 'saludables_ultraprocesados', nombre: 'Impuestos saludables, comestibles ultraprocesados (P)', fila: 10, esperado: /^impuestos saludables - comestibles ultraprocesados/i },
  { col: 25, clave: 'catatumbo', nombre: 'Impuesto especial para el Catatumbo (Q)', fila: 10, esperado: /^impuesto especial para el catatumbo/i },
  { col: 26, clave: 'actividad_externa', nombre: 'Actividad externa (II = 7 + 8)', fila: 9, esperado: /actividad externa/i },
  { col: 27, clave: 'iva_externo', nombre: 'IVA externo (7)', fila: 10, esperado: /^iva$/i },
  { col: 28, clave: 'arancel', nombre: 'Arancel (8)', fila: 10, esperado: /^arancel/i },
  { col: 29, clave: 'por_clasificar', nombre: 'Por clasificar (III)', fila: 9, esperado: /por clasificar/i },
  { col: 30, clave: 'total_dian', nombre: 'Total DIAN (IV = I + II + III)', fila: 9, esperado: /total dian/i },
];

export function leerRecaudoDian(xlsx) {
  const nombre = xlsx.nombres().find((n) => /recaudo anual/i.test(n));
  if (!nombre) throw new Error('DIAN: no hay la hoja de recaudo anual');
  const filas = xlsx.hoja(nombre);
  if (!/millones de pesos corrientes/i.test([...(filas.get(7) ?? new Map()).values()].join(' '))) throw new Error('DIAN: la unidad ya no es «millones de pesos corrientes»');
  const valores = Object.fromEntries(COLUMNAS_DIAN.map((c) => [c.clave, {}]));
  let parcial = null;
  for (const c of COLUMNAS_DIAN) {
    const t = limpiar(filas.get(c.fila)?.get(c.col));
    if (!c.esperado.test(t)) throw new Error(`DIAN: la columna ${c.col} dice «${t}» y se esperaba ${c.esperado}`);
  }
  for (const [, f] of filas) {
    const m = limpiar(f.get(1)).match(/^(\d{4})(\(p\))?$/);
    if (!m) continue;
    const y = Number(m[1]);
    if (m[2]) parcial = y;
    for (const c of COLUMNAS_DIAN) {
      const x = numero(f.get(c.col));
      if (!Number.isFinite(x)) throw new Error(`DIAN: ${c.clave} ${y} sin número («${f.get(c.col)}»)`);
      valores[c.clave][y] = x;
    }
  }
  const total = valores.total_dian;
  for (const y of Object.keys(total)) {
    const d = Math.abs(total[y] - (valores.actividad_interna[y] + valores.actividad_externa[y] + valores.por_clasificar[y]));
    if (d > 2) throw new Error(`DIAN ${y}: el total no es interna + externa + por clasificar (diferencia ${d})`);
  }
  const corte = limpiar([...(filas.get(8) ?? new Map()).values()].join(' '));
  return { valores, parcial, corte };
}

// ------------------------------------------------------------------------------------------------ café
// Hoja mensual del libro de la FNC: columna 4 = fecha (serial de Excel, primer día del mes), columna 5 = valor.
export function leerMensualFnc(xlsx, buscaHoja, { filaEncabezado = 6 } = {}) {
  const nombre = xlsx.nombres().find((n) => buscaHoja.test(sinTildes(n)));
  if (!nombre) throw new Error(`FNC: no hay la hoja ${buscaHoja}`);
  const filas = xlsx.hoja(nombre);
  const pares = [];
  for (const [r, f] of [...filas.entries()].sort((a, b) => a[0] - b[0])) {
    if (r <= filaEncabezado) continue;
    const s = numero(f.get(4)), v = numero(f.get(5));
    if (!Number.isFinite(s) || !Number.isFinite(v)) continue;
    const fecha = fechaDeSerial(s);
    if (fecha.slice(8) !== '01') throw new Error(`FNC «${nombre}»: la fecha ${fecha} no es el primer día del mes`);
    pares.push({ f: fecha, v });
  }
  if (!pares.length) throw new Error(`FNC «${nombre}»: sin filas`);
  return { nombre, pares };
}

// ------------------------------------------------------------------------------------------------ IDS del Banco Mundial
export function leerIds(texto) {
  const j = JSON.parse(texto);
  const datos = j?.source?.data;
  if (!Array.isArray(datos)) throw new Error('IDS: la respuesta no trae source.data');
  if (j.pages !== 1) throw new Error(`IDS: la respuesta trae ${j.pages} páginas y solo se lee la primera`);
  const valores = {};
  let nombreSerie = null, area = null;
  for (const d of datos) {
    const v = Object.fromEntries(d.variable.map((x) => [x.concept, x]));
    nombreSerie = v.Series.value; area = v['Counterpart-Area'].value.replace(/\u00a0/g, ' ').trim();
    const y = Number(String(v.Time.id).replace(/^YR/, ''));
    if (d.value !== null && d.value !== undefined) valores[y] = d.value;
  }
  return { valores, nombreSerie, area, actualizado: j.lastupdated };
}

export function leerWdi(texto) {
  const j = JSON.parse(texto);
  if (!Array.isArray(j) || !Array.isArray(j[1])) throw new Error('WDI: respuesta inesperada');
  const valores = {};
  for (const d of j[1]) if (d.value !== null && d.countryiso3code === 'COL') valores[Number(d.date)] = d.value;
  return { valores, nombre: j[1][0]?.indicator?.value };
}

// ------------------------------------------------------------------------------------------------ armado
const ordenarAnual = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => Number(a[0]) - Number(b[0])));
const fechaColombia = (utc) => new Date(Date.parse(utc) - 5 * 3600000).toISOString().slice(0, 10); // el día en Colombia (UTC-5)
const fechaCorta = (iso) => `${Number(iso.slice(8, 10))}-${ABREV_MES[Number(iso.slice(5, 7))]}-${iso.slice(0, 4)}`;

function serie(id, def) {
  const { valores, marcas = {}, ...resto } = def;
  const anual = ordenarAnual(valores);
  const o = { nombre: resto.nombre, unidad: resto.unidad, fuente: resto.fuente, url: resto.url, notas: resto.notas, catalogo: resto.catalogo };
  if (resto.tramos_catalogo) o.tramos_catalogo = resto.tramos_catalogo;
  if (Object.keys(marcas).length) o.marcas = ordenarAnual(marcas);
  o.anual = { [PAIS]: anual };
  return [id, o];
}

export function armarBajadas(d) {
  const series = {};
  const agregar = (id, def) => { if (series[id]) throw new Error(`serie repetida: ${id}`); const [k, v] = serie(id, def); series[k] = v; };
  const controles = {};
  const pendientes = [];
  const urlDe = (descarga, nombre) => d[descarga].urls?.[nombre];

  // --- EMBIG (BCRP) -----------------------------------------------------------------------------------
  {
    const pares = leerBcrp(d.embig.archivos.get('PD04715XD.json').toString('utf8'));
    const a = anualDe(pares, { dec: 3 });
    const comun = { unidad: 'puntos básicos (pb) sobre los bonos del Tesoro de EE. UU.', catalogo: FUENTES.embig.catalogo, url: urlDe('embig', 'PD04715XD.json'),
      fuente: 'Banco Central de Reserva del Perú, BCRPData, serie diaria PD04715XD «EMBIG Colombia» (datos de Reuters y JPMorgan, índice EMBI Global); agregado anual calculado por tools/bajar_series.js. Es un dato de un proveedor privado reproducido por un banco central.' };
    const nota = `Agrega los días con dato del año; el BCRP repite el valor del día anterior en los feriados y esos días cuentan (mismo criterio que datos/mercado_externo.json, que trae el mismo dato por trimestre; la prueba de series lo coteja). Antes de 1998 el BCRP no trae datos. Solo se publica el agregado anual, no la serie diaria, por la licencia del proveedor (ver el catálogo).`;
    agregar('embig_colombia_prom_anual_pb', { ...comun, nombre: 'Diferencial EMBIG de Colombia, promedio anual de los días con dato', notas: nota, valores: a.medias, marcas: marcaFinal(a, (r) => `promedio parcial de enero al ${fechaCorta(r.ultimaFecha)}`) });
    agregar('embig_colombia_fin_de_anio_pb', { ...comun, nombre: 'Diferencial EMBIG de Colombia, último día con dato del año', notas: nota, valores: a.finales, marcas: marcaFinal(a, (r) => `último dato disponible: ${fechaCorta(r.ultimaFecha)}`) });
  }

  // --- VIX y Tesoro a 5 años (FRED) ------------------------------------------------------------------------
  {
    const a = anualDe(leerFred(d.vix.archivos.get('VIXCLS.csv').toString('utf8')), { dec: 3 });
    const comun = { unidad: 'puntos del índice', catalogo: FUENTES.vix.catalogo, url: urlDe('vix', 'VIXCLS.csv'),
      fuente: 'Chicago Board Options Exchange (CBOE) vía FRED, serie VIXCLS (cierre diario); agregado anual calculado por tools/bajar_series.js. Dato de un proveedor privado distribuido por FRED con la marca «citation required».',
      notas: 'FRED deja vacíos los feriados: el promedio es de los días con dato (mismo criterio que datos/mercado_externo.json). Solo se publica el agregado anual.' };
    agregar('EEUU_VIX_PROM', { ...comun, nombre: 'Índice de volatilidad CBOE (VIX), promedio anual de los cierres diarios', valores: a.medias, marcas: marcaFinal(a, (r) => `promedio parcial de enero al ${fechaCorta(r.ultimaFecha)}`) });
    agregar('EEUU_VIX_CIERRE', { ...comun, nombre: 'Índice de volatilidad CBOE (VIX), cierre del último día con dato del año', valores: a.finales, marcas: marcaFinal(a, (r) => `último dato disponible: ${fechaCorta(r.ultimaFecha)}`) });
    const g = anualDe(leerFred(d.gs5.archivos.get('GS5.csv').toString('utf8')), { dec: 3, diario: false });
    agregar('EEUU_GS5_PROM', { nombre: 'Rendimiento del bono del Tesoro de EE.UU. a 5 años (vencimiento constante), promedio anual', unidad: '% anual', catalogo: FUENTES.gs5.catalogo, url: urlDe('gs5', 'GS5.csv'),
      fuente: 'Reserva Federal (H.15) vía FRED, serie mensual GS5; promedio anual de la serie mensual (media simple de 12 meses), igual que EEUU_GS10_PROM. Dato oficial.',
      notas: 'Misma convención que EEUU_GS10_PROM: 2026 es el promedio de los meses disponibles. Serie del mundo, guardada bajo la clave «COL» por ser el valor que enfrenta Colombia. El primer año (1953) no se publica porque la serie empieza en abril.',
      valores: g.medias, marcas: marcaFinal(g, (r) => r.marcas[r.ultimoAnio]) });
  }

  // --- TES cero cupón (SUAMECA) --------------------------------------------------------------------------------
  for (const id of IDS_SUAMECA_TES) {
    const s = leerSuameca(d.tes.archivos.get(`serie_${id}.json`).toString('utf8'));
    const plazo = Number(s.nombre.match(/(\d+) años?/)[1]);
    if (!/pesos/i.test(s.nombre)) throw new Error(`SUAMECA ${id}: no es la curva en pesos (${s.nombre})`);
    const a = anualDe(s.pares, { dec: 3 });
    const comun = { unidad: '% efectivo anual', catalogo: FUENTES.tes.catalogo, url: urlDe('tes', `serie_${id}.json`),
      fuente: `Banco de la República, SUAMECA, serie ${id} «${s.nombre}» (fuente SEN y MEC, cálculo del Banco con la metodología de Nelson y Siegel); agregado anual calculado por tools/bajar_series.js. Dato oficial.`,
      notas: 'Curva cero cupón de los TES en pesos, diaria desde el 2-ene-2003; el Banco la publica como informativa, no para valorar portafolios. No hay curva antes de 2003 en SUAMECA. La curva en UVR (series 15275 a 15277) no se bajó.' };
    agregar(`tes_pesos_${plazo}a_prom_anual`, { ...comun, nombre: `Tasa cero cupón de los TES en pesos a ${plazo} año${plazo > 1 ? 's' : ''}, promedio anual de los días con dato`, valores: a.medias, marcas: marcaFinal(a, (r) => `promedio parcial de enero al ${fechaCorta(r.ultimaFecha)}`) });
    agregar(`tes_pesos_${plazo}a_fin_de_anio`, { ...comun, nombre: `Tasa cero cupón de los TES en pesos a ${plazo} año${plazo > 1 ? 's' : ''}, último día con dato del año`, valores: a.finales, marcas: marcaFinal(a, (r) => `último dato disponible: ${fechaCorta(r.ultimaFecha)}`) });
  }

  // --- TRM e ITCR (SUAMECA) -------------------------------------------------------------------------------------
  {
    const trm = leerSuameca(d.trm.archivos.get('serie_1.json').toString('utf8'));
    if (!/TRM/.test(trm.nombre)) throw new Error(`SUAMECA 1 no es la TRM: ${trm.nombre}`);
    const a = anualDe(trm.pares, { dec: 3 });
    const comun = { unidad: 'pesos colombianos por dólar', catalogo: ['h7-suameca-trm-tasa-representativa-del-mercado'], url: urlDe('trm', 'serie_1.json'),
      fuente: 'Banco de la República, SUAMECA, serie 1 «Tasa Representativa del Mercado (TRM)», certificada por la Superintendencia Financiera de Colombia; agregado anual calculado por tools/bajar_series.js. Dato oficial.',
      notas: 'La TRM se publica todos los días del calendario (fines de semana y festivos repiten la última). Empieza el 27-nov-1991: 1991 no se publica como promedio anual porque tiene 35 días. Antes de 1991 no hay TRM: para 1970-1990 ver PA.NUS.FCRF (tasa oficial del WDI, otra definición).' };
    agregar('trm_prom_anual', { ...comun, nombre: 'Tasa representativa del mercado (TRM), promedio anual de los días del año', valores: a.medias, marcas: marcaFinal(a, (r) => `promedio parcial de enero al ${fechaCorta(r.ultimaFecha)}`) });
    agregar('trm_fin_de_anio', { ...comun, nombre: 'Tasa representativa del mercado (TRM), último día del año', valores: a.finales, marcas: marcaFinal(a, (r) => `último dato disponible: ${fechaCorta(r.ultimaFecha)}`) });
    for (const [id, clave, texto] of [[235, 'ipc', 'IPC'], [234, 'ipp', 'IPP']]) {
      const s = leerSuameca(d.trm.archivos.get(`serie_${id}.json`).toString('utf8'));
      if (!/ITCR/.test(s.nombre) || !/Indice, base 2010=100/i.test(s.unidad ?? '')) throw new Error(`SUAMECA ${id} no es el ITCR base 2010: ${s.nombre} / ${s.unidad}`);
      const m = anualDe(s.pares, { dec: 3, diario: false });
      agregar(`itcr_${clave}_total_prom_anual`, { nombre: `Índice de la tasa de cambio real (ITCR) según ${texto}, ponderaciones totales, promedio anual de los 12 meses`, unidad: 'índice, base 2010 = 100', catalogo: ['h7-suameca-itcr-indice-tasa-cambio-real'], url: urlDe('trm', `serie_${id}.json`),
        fuente: `Banco de la República, SUAMECA, serie ${id} «${s.nombre}»; promedio anual de la serie mensual calculado por tools/bajar_series.js. Dato oficial.`,
        notas: 'Mensual desde diciembre de 1986; 1986 no se publica (solo tiene diciembre). El índice sube cuando el peso se deprecia en términos reales (acompaña a la TRM: de 2014 a 2015 la TRM sube 37 % y el ITCR según IPC, 22 %); la ficha metodológica del Banco lo describe como «mejoría o deterioro de la capacidad adquisitiva del peso», redacción que no coincide con ese sentido. El promedio de 2010 es 100, la base.',
        valores: m.medias, marcas: marcaFinal(m, (r) => r.marcas[r.ultimoAnio]) });
    }
  }

  // --- Calificaciones soberanas (IRC) ------------------------------------------------------------------------
  {
    // pdftotext (xpdf) lee el PDF desde su carpeta de descarga; se invoca sin shell y solo se usa su texto de salida
    const r = spawnSync('pdftotext', ['-table', '-enc', 'UTF-8', d.calificaciones.rutas.get('historico.pdf'), '-'], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
    if (r.error || r.status !== 0) throw new Error(`pdftotext no está disponible o falló (${r.error?.message ?? r.stderr}); se necesita para leer el PDF del IRC`);
    const texto = r.stdout;
    const pdf = leerTablaCalificaciones(texto);
    const pagina = leerPaginaCalificaciones(d.calificaciones_pagina.archivos.get('calificacion-crediticia.html').toString('utf8'));
    const ev = unirCalificaciones(pdf, pagina);
    const hasta = Number(fechaColombia(d.calificaciones_pagina.descargado_utc).slice(0, 4));
    for (const a of AGENCIAS) {
      const { valores, notas } = calificacionFinDeAnio(ev[a.clave], a.clave, hasta);
      const ultimo = ev[a.clave].at(-1);
      agregar(`calificacion_${a.clave}_fin_de_anio_escala`, {
        nombre: `Calificación soberana de Colombia de largo plazo en moneda extranjera (${a.nombre}), vigente el 31 de diciembre`,
        unidad: 'escala numérica: AAA/Aaa = 21, …, BBB−/Baa3 = 12 (último grado de inversión), BB+/Ba1 = 11, …, C = 1, D = 0',
        catalogo: FUENTES.calificaciones.catalogo, url: `${urlDe('calificaciones', 'historico.pdf')} ; ${urlDe('calificaciones_pagina', 'calificacion-crediticia.html')}`,
        fuente: 'Ministerio de Hacienda y Crédito Público, Portal del Inversionista (IRC): «Histórico de calificación de largo plazo» (PDF de agosto de 2026) y cuadro de la página de calificación crediticia; codificación a la escala numérica hecha por tools/bajar_series.js. Dato oficial del emisor.',
        notas: `Cada año trae la calificación vigente el 31 de diciembre (la del último evento con fecha hasta ese día) y la letra, la perspectiva y la fecha en la nota del año. Equivalencias: High/Low de DBRS = +/−. La perspectiva no entra en la escala. Antes del primer evento de ${a.nombre} no hay valor. El último año es la calificación vigente al ${fechaCorta(fechaColombia(d.calificaciones_pagina.descargado_utc))}. El PDF de agosto de 2026 no trae los cambios más recientes de algunas agencias: se completaron con el último estado del cuadro de la página (marcado en la nota) y no se conocen cambios intermedios que ninguno de los dos muestre.${ultimo.origen === 'pagina' ? ` El último evento de ${a.nombre} sale solo de la página.` : ''}`,
        valores, marcas: notas,
      });
    }
    controles.calificaciones = Object.fromEntries(AGENCIAS.map((a) => [a.clave, { eventos_pdf: pdf[a.clave].length, eventos_agregados_de_la_pagina: ev[a.clave].length - pdf[a.clave].length }]));
  }

  // --- Café (FNC) ---------------------------------------------------------------------------------------------
  {
    const x = leerXlsx(d.cafe.archivos.get('precios.xlsx'));
    const p = leerMensualFnc(x, /precio interno mensual/i);
    const a = anualDe(p.pares, { dec: 3, diario: false });
    agregar('cafe_precio_interno_fnc_prom_anual', { nombre: 'Precio interno del café por carga de 125 kg de pergamino seco, promedio anual de los 12 promedios mensuales', unidad: 'pesos corrientes por carga de 125 kg', catalogo: FUENTES.cafe.catalogo, url: urlDe('cafe', 'precios.xlsx'),
      fuente: 'Federación Nacional de Cafeteros, Dirección de Investigaciones Económicas: «Precios, área y producción de café», hoja «Precio Interno Mensual» (precio base de compra del FoNC, grabación de precios de Almacafé); promedio anual calculado por tools/bajar_series.js. Dato del gremio, no oficial del Estado.',
      notas: 'Es nominal: el contrato (m1.cafe_interno) lo pide en pesos constantes y en logaritmo, así que hay que deflactar con el IPC. Desde enero de 1944. 2026 es el promedio de los meses disponibles.',
      valores: a.medias, marcas: marcaFinal(a, (r) => r.marcas[r.ultimoAnio]) });
    const q = leerMensualFnc(x, /produccion mensual/i);
    const s = anualDe(q.pares, { dec: 3, diario: false, flujo: true });
    agregar('cafe_produccion_fnc_miles_sacos', { nombre: 'Producción registrada de café, suma de los 12 meses del año', unidad: 'miles de sacos de 60 kg de café verde equivalente', catalogo: FUENTES.cafe.catalogo, url: urlDe('cafe', 'precios.xlsx'),
      fuente: 'Federación Nacional de Cafeteros, Dirección de Investigaciones Económicas: «Precios, área y producción de café», hoja «Producción mensual»; suma anual calculada por tools/bajar_series.js. Dato del gremio.',
      notas: 'Año calendario (no año cafetero). Desde enero de 1956. 2026 no se publica porque la suma de los meses disponibles es un acumulado parcial, no una producción anual.',
      valores: Object.fromEntries(Object.entries(s.sumas).filter(([y]) => !s.omitidos.includes(Number(y))).map(([y, v]) => [y, redondear(v, 3)])) });
  }

  // --- DANE: PIB y valor agregado por rama, volumen 2015 y corrientes ------------------------------------------------
  {
    const retro = leerXlsx(d.dane.archivos.get('anexo-retropolacion-base-2015.xlsx'));
    const vig = leerXlsx(d.dane.archivos.get('anex-CuentasNalANuales-AgreMacroeconomicos-2025p.xlsx'));
    const medidas = [
      { m: 'corriente', hoja: 'Cuadro 1', titulo: /precios corrientes/i, unidad: 'miles de millones de pesos corrientes', texto: 'a precios corrientes' },
      { m: 'volumen2015', hoja: 'Cuadro 2', titulo: /encadenadas de volumen con a[ñn]o de referencia 2015/i, unidad: 'miles de millones de pesos de 2015 (series encadenadas de volumen)', texto: 'en series encadenadas de volumen con año de referencia 2015' },
    ];
    const urlR = urlDe('dane', 'anexo-retropolacion-base-2015.xlsx'), urlV = urlDe('dane', 'anex-CuentasNalANuales-AgreMacroeconomicos-2025p.xlsx');
    const tramos = [{ hasta: null, id: 'dane-cn-anuales-base-2015' }];
    controles.dane = {};
    for (const med of medidas) {
      const R = leerCuadroDane(retro, med.hoja, { esperaTitulo: med.titulo });
      const V = leerCuadroDane(vig, med.hoja, { esperaTitulo: med.titulo });
      const comun = { unidad: med.unidad, catalogo: FUENTES.dane.catalogo, url: `${urlR} ; ${urlV}`,
        tramos_catalogo: [{ hasta: null, id: 'dane-cn-anuales-base-2015' }],
        fuente: `DANE, Cuentas Nacionales: retropolación base 2015 (actualizada el 15-feb-2021; años anteriores a 2005) y cuentas anuales base 2015 vigentes (actualizadas el 26-jun-2026; desde 2005, con 2024p provisional y 2025pr preliminar), ${med.texto}. Empalme hecho solo por año (retropolada hasta 2004, vigente desde 2005); no se recalcula ningún valor. Dato oficial.` };
      const notaVol = med.m === 'volumen2015' ? ' Series encadenadas: las ramas no suman el total (el encadenamiento deja una discrepancia estadística), así que no se suman entre sí.' : '';
      const pegar = (rama, totalClave, id, nombre) => {
        const r = rama ? R.ramas[rama.cod] : R.totales[totalClave];
        const v = rama ? V.ramas[rama.cod] : V.totales[totalClave];
        const e = empalmarDane(r, v);
        controles.dane[id] = { solape_dif_max: Number(e.difMax.toFixed(3)), solape_dif_relativa_max: Number(e.difRelMax.toExponential(2)), anios_en_solape: e.nSolape };
        agregar(id, { ...comun, tramos_catalogo: [{ hasta: e.hastaRetro, id: 'dane-cn-retropolacion-base-2015' }, { hasta: null, id: 'dane-cn-anuales-base-2015' }],
          nombre, notas: `Retropolación del DANE hasta ${e.hastaRetro} y cuentas vigentes desde ${e.hastaRetro + 1}; en el solape (${e.nSolape} años, ${e.hastaRetro + 1}-${e.hastaRetro + e.nSolape}) las dos publicaciones difieren como máximo ${Number(e.difMax.toFixed(3))} (${Number((e.difRelMax * 100).toPrecision(2))} % del valor)${med.m === 'volumen2015' ? ': la vigente publica enteros y reencadena' : ''}.${notaVol}`,
          valores: e.valores, marcas: e.marcas });
      };
      for (const r of RAMAS) pegar(r, null, `va_${r.clave}_${med.m}_dane_empalmado`, `Valor agregado de la rama ${r.cod} (${r.nombre}), ${med.texto}, empalmado`);
      for (const t of TOTALES_DANE) if (t.sirve.includes(med.m)) pegar(null, t.clave, t.clave === 'pib' ? `pib_${med.m}_dane_empalmado` : `${t.clave}_${med.m}_dane_empalmado`, `${t.nombre[0].toUpperCase()}${t.nombre.slice(1)}, ${med.texto}, empalmado`);
    }
  }

  // --- DIAN: recaudo por impuesto ----------------------------------------------------------------------------------
  {
    const z = leerZip(d.dian.archivos.get('recaudo.zip'));
    const libro = [...z.keys()].find((n) => /\.xlsx$/i.test(n));
    if (!libro) throw new Error('DIAN: el zip no trae un .xlsx');
    const r = leerRecaudoDian(leerXlsx(z.get(libro)));
    controles.dian = { libro, corte: r.corte, anio_parcial_no_publicado: r.parcial };
    for (const c of COLUMNAS_DIAN) {
      const v = Object.fromEntries(Object.entries(r.valores[c.clave]).filter(([y]) => Number(y) !== r.parcial));
      agregar(`recaudo_dian_${c.clave}`, { nombre: `Recaudo anual de los tributos administrados por la DIAN: ${c.nombre}`, unidad: 'millones de pesos corrientes', catalogo: FUENTES.dian.catalogo, url: urlDe('dian', 'recaudo.zip'),
        fuente: `DIAN, Subdirección de Estudios Económicos: «Cifras de recaudo anual de los tributos administrados por la DIAN 1970-2026p» (${r.corte}), recaudo bruto en efectivo y papeles, sin compensaciones. Dato oficial.`,
        notas: `Los ceros anteriores a la creación de un tributo (o posteriores a su derogatoria) son del archivo: recaudo nulo, no falta de dato. Hasta mediados de los años ochenta es el gobierno central. No incluye aportes parafiscales ni contribuciones de seguridad social. ${r.parcial ? `${r.parcial}p (enero a octubre) no se publica: es un acumulado parcial, no un año.` : ''} Las notas /1 a /18 del libro (qué incluye cada columna) están en el catálogo.`,
        valores: v });
    }
  }

  // --- Banco Mundial: desembolsos (IDS) y tasa de cambio oficial (WDI) ---------------------------------------------------
  {
    const ids = {};
    for (const s of SERIES_IDS) ids[s.nombre] = leerIds(d.ids.archivos.get(s.nombre).toString('utf8'));
    const ref = ids['DT.DIS.MIBR.CD_WLD.json'];
    const ultimo = Math.max(...Object.keys(ref.valores).map(Number));
    if (String(ultimo) !== String(Number(ref.actualizado.slice(0, 4)) - 1)) throw new Error(`IDS: el último año observado del BIRF (${ultimo}) no es el anterior a la actualización (${ref.actualizado})`);
    const def = [
      ['ids_desembolsos_birf_usd', 'DT.DIS.MIBR.CD_WLD.json', 'Desembolsos de deuda externa pública y con garantía pública (PPG) del Banco Mundial (BIRF)'],
      ['ids_desembolsos_bid_usd', 'DT.DIS.MLAT.CD_909.json', 'Desembolsos de deuda externa pública y con garantía pública (PPG) del Banco Interamericano de Desarrollo (BID)'],
      ['ids_desembolsos_fmi_compras_usd', 'DT.DIS.DIMF.CD_WLD.json', 'Compras al Fondo Monetario Internacional (desembolsos de crédito del FMI)'],
      ['ids_desembolsos_multilaterales_usd', 'DT.DIS.MLAT.CD_WLD.json', 'Desembolsos de deuda externa pública y con garantía pública (PPG) de todos los acreedores multilaterales'],
    ];
    for (const [id, archivo, nombre] of def) {
      const x = ids[archivo];
      const v = Object.fromEntries(Object.entries(x.valores).filter(([y]) => Number(y) <= ultimo));
      agregar(id, { nombre, unidad: 'US$ corrientes', catalogo: FUENTES.ids.catalogo, url: urlDe('ids', archivo),
        fuente: `Banco Mundial, International Debt Statistics (IDS, fuente 6 de la API), serie ${x.nombreSerie}, acreedor «${x.area}», deudor Colombia; actualizada el ${x.actualizado}. Dato oficial de un organismo multilateral (reportado por el deudor al sistema de deuda del Banco).`,
        notas: `Solo años observados hasta ${ultimo}: la API también devuelve ${ultimo + 1}-2033, que son desembolsos proyectados sobre los compromisos vigentes, no observados, y no se publican. Es deuda externa pública y con garantía pública (PPG), año calendario, dólares corrientes; el contrato (m1.desembolsos) los pide en millones de USD. Los ceros son del IDS.`,
        valores: v });
    }
    controles.ids = { ultimo_anio_observado: ultimo, actualizado: ref.actualizado };
    const fx = leerWdi(d.tipo_cambio_oficial.archivos.get('PA.NUS.FCRF.json').toString('utf8'));
    agregar('PA.NUS.FCRF', { nombre: 'Tasa de cambio oficial (pesos por dólar, promedio del período)', unidad: 'pesos colombianos por dólar', catalogo: FUENTES.tipo_cambio_oficial.catalogo, url: urlDe('tipo_cambio_oficial', 'PA.NUS.FCRF.json'),
      fuente: 'Banco Mundial, WDI, indicador PA.NUS.FCRF (tasa oficial, promedio del período; viene de las Estadísticas Financieras Internacionales del FMI). Dato oficial recopilado por un organismo multilateral.',
      notas: 'Otra definición que la TRM (trm_prom_anual): es el promedio anual de la tasa oficial y llega a 1960; sirve para 1970-1990, años sin TRM. En los años con TRM las dos se parecen pero no son iguales.',
      valores: fx.valores });
  }

  pendientes.push(
    { serie: 'embig_colombia (antes de 1998)', razon: 'el BCRP no trae datos antes del 2-ene-1998 (la API devuelve «n.d.»); no hay otra fuente primaria en el catálogo.' },
    { serie: 'TES en UVR (SUAMECA 15275 a 15277)', razon: 'no se bajaron: el contrato pide la tasa de los TES en pesos (m2.deuda); la curva en UVR queda disponible en la misma API.' },
    { serie: 'TRM antes de 1991', razon: 'la TRM empieza el 27-nov-1991; para 1970-1990 solo está la tasa oficial del WDI (PA.NUS.FCRF), que es otra definición. El portal de series históricas del Banco de la República (Radware) no se puede bajar con curl.' },
    { serie: 'producción de petróleo (barriles)', razon: 'no estaba en el encargo; la fuente sería el Ministerio de Minas y Energía o la ANH y no está en el catálogo con un archivo bajable.' },
    { serie: 'exportaciones a Venezuela (m1.venezuela)', razon: 'no estaba en el encargo; la API de vista previa de UN Comtrade responde sin llave pero limita el ritmo (HTTP 429), igual que para las demás series de Comtrade del repositorio.' },
    { serie: 'calificaciones: cambios entre el último renglón del PDF y la página del IRC', razon: 'el PDF es de agosto de 2026 y la página solo da el último estado de cada agencia: si hubo un cambio intermedio (S&P entre jun-2025 y abr-2026, Fitch entre mar y dic de 2025), ninguno de los dos lo muestra.' },
    { serie: 'deuda neta y composición de la deuda del GNC (m2.deuda)', razon: 'no estaba en el encargo; el archivo mensual del IRC (f02-irc-deuda-gnc-historico-mensual) está en el catálogo.' },
    { serie: 'servicios como suma de ramas (m2.valor_agregado, m2.participaciones)', razon: 'están las 12 ramas del DANE; qué ramas cuentan como «servicios» es un juicio de M2 y no se agruparon.' },
  );
  return { series, controles, pendientes };
}


// ------------------------------------------------------------------------------------------------ verificaciones
// Comprobaciones sobre el archivo armado, sin la descarga (se corren en las pruebas con el archivo del repositorio): forma,
// ids del catálogo, identidades contables de la DIAN y del DANE y rango de las calificaciones. Devuelve la lista de problemas.
const COMPONENTES_INTERNA = ['renta_y_complementarios', 'iva_interno', 'timbre_nacional', 'gmf', 'patrimonio', 'riqueza', 'consumo', 'gasolina_acpm', 'carbono', 'cree', 'simple', 'normalizacion_tributaria', 'consumo_bienes_inmuebles', 'plasticos_un_solo_uso', 'saludables_bebidas', 'saludables_ultraprocesados', 'catatumbo'];
export function verificarBajadas(obj, { catalogoIds = null, tolDian = 0.01, tolRamas = 6 } = {}) {
  const p = [];
  const S = obj.series;
  const col = (id) => S[id]?.anual?.[PAIS];
  for (const [id, s] of Object.entries(S)) {
    for (const k of ['nombre', 'unidad', 'fuente', 'url', 'notas']) if (typeof s[k] !== 'string' || !s[k].trim()) p.push(`${id}: falta ${k}`);
    if (!Array.isArray(s.catalogo) || !s.catalogo.length) p.push(`${id}: sin ids de catálogo`);
    else if (catalogoIds) for (const c of [...s.catalogo, ...(s.tramos_catalogo ?? []).map((t) => t.id)]) if (!catalogoIds.has(c)) p.push(`${id}: id fuera del catálogo: ${c}`);
    const a = col(id);
    if (!a || !Object.keys(a).length) { p.push(`${id}: sin serie anual`); continue; }
    for (const [y, v] of Object.entries(a)) {
      if (!/^\d{4}$/.test(y)) p.push(`${id}: año no válido «${y}»`);
      if (typeof v !== 'number' || !Number.isFinite(v)) p.push(`${id}|${y}: valor no numérico (${v})`);
    }
    for (const y of Object.keys(s.marcas ?? {})) if (!(y in a)) p.push(`${id}: marca para ${y}, año sin valor`);
  }
  for (const [k, f] of Object.entries(obj.fuentes_bajadas ?? {})) {
    for (const a of f.archivos) {
      if (!/^[0-9a-f]{64}$/.test(a.sha256)) p.push(`fuentes_bajadas.${k}.${a.nombre}: huella que no es SHA-256`);
      if (!/^https?:\/\//.test(a.url)) p.push(`fuentes_bajadas.${k}.${a.nombre}: URL que no es http(s)`);
    }
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(f.descargado_utc)) p.push(`fuentes_bajadas.${k}: fecha de descarga mal escrita`);
  }
  if (!Array.isArray(obj.pendientes) || obj.pendientes.some((x) => !x.serie || !x.razon)) p.push('pendientes: cada uno necesita serie y razón');
  // DIAN: las identidades de las propias columnas del libro (el lector ya las comprobó al armar; aquí se comprueban en el archivo)
  const dian = (k) => col(`recaudo_dian_${k}`);
  if (dian('total_dian')) {
    for (const y of Object.keys(dian('total_dian'))) {
      const g = (k) => dian(k)?.[y];
      const ident = [
        ['total = interna + externa + por clasificar', g('total_dian'), g('actividad_interna') + g('actividad_externa') + g('por_clasificar')],
        ['interna = suma de sus 17 impuestos', g('actividad_interna'), COMPONENTES_INTERNA.reduce((t, k) => t + g(k), 0)],
        ['renta = cuotas + retención', g('renta_y_complementarios'), g('renta_cuotas') + g('retencion_renta')],
        ['IVA interno = declaraciones + retención', g('iva_interno'), g('iva_declaraciones') + g('iva_retencion')],
        ['CREE = declaraciones + retención', g('cree'), g('cree_declaraciones') + g('cree_retencion')],
        ['externa = IVA externo + arancel', g('actividad_externa'), g('iva_externo') + g('arancel')],
      ];
      for (const [nombre, a, b] of ident) if (!(Math.abs(a - b) <= tolDian)) p.push(`DIAN ${y}: ${nombre} no cuadra (${a} y ${b})`);
    }
  }
  // DANE en pesos corrientes: las 12 agrupaciones suman el valor agregado (el redondeo a enteros de la vigente deja hasta ±0,5 por rama)
  const vt = col('va_total_corriente_dane_empalmado');
  if (vt) for (const y of Object.keys(vt)) {
    const suma = RAMAS.reduce((t, r) => t + (col(`va_${r.clave}_corriente_dane_empalmado`)?.[y] ?? NaN), 0);
    if (!(Math.abs(suma - vt[y]) <= tolRamas)) p.push(`DANE ${y}: las 12 ramas suman ${suma} y el valor agregado es ${vt[y]}`);
  }
  for (const id of Object.keys(S)) if (/^calificacion_.*_escala$/.test(id)) for (const [y, v] of Object.entries(col(id))) if (!Number.isInteger(v) || v < 0 || v > 21) p.push(`${id}|${y}: ${v} fuera de la escala 0-21`);
  return p;
}

// Cotejo con datos/mercado_externo.json, que trae los mismos EMBIG, GS5 y VIX por trimestre (el crudo es el mismo: la huella coincide).
// El EMBIG trimestral va redondeado a 0,1 y pesado por días; el GS5 es el promedio de tres meses; del VIX no están los días, así que
// la media simple de los cuatro trimestres solo cuadra de forma aproximada. Los años sin los cuatro trimestres no se cotejan (salvo el EMBIG).
export function cruzarConMercadoExterno(obj, mercado, { tolEmbig = 0.06, tolGs5 = 0.001, tolVix = 0.25 } = {}) {
  const dif = [];
  const T = mercado.trimestral;
  const col = (id) => obj.series[id].anual[PAIS];
  const trimestres = (y) => [1, 2, 3, 4].map((q) => T[`${y}T${q}`]).filter(Boolean);
  for (const [y, v] of Object.entries(col('embig_colombia_prom_anual_pb'))) {
    const t = trimestres(y);
    const n = t.reduce((a, x) => a + x.n_dias_embig, 0);
    const m = t.reduce((a, x) => a + x.embig_pb * x.n_dias_embig, 0) / n;
    if (!(Math.abs(m - v) <= tolEmbig)) dif.push(`EMBIG ${y}: promedio ${v} y trimestral ponderado ${m.toFixed(3)}`);
    const fin = t.at(-1).embig_fin_pb;
    if (fin !== col('embig_colombia_fin_de_anio_pb')[y]) dif.push(`EMBIG ${y}: último día ${col('embig_colombia_fin_de_anio_pb')[y]} y trimestral ${fin}`);
  }
  for (const [id, campo, tol] of [['EEUU_GS5_PROM', 'gs5_pct', tolGs5], ['EEUU_VIX_PROM', 'vix', tolVix]]) {
    for (const [y, v] of Object.entries(col(id))) {
      const t = trimestres(y);
      if (t.length !== 4) continue;
      const m = t.reduce((a, x) => a + x[campo], 0) / 4;
      if (!(Math.abs(m - v) <= tol)) dif.push(`${id} ${y}: ${v} y media de los cuatro trimestres ${m.toFixed(4)}`);
    }
  }
  return dif;
}

export function serializar(obj) {
  return `${JSON.stringify(obj, null, 1)}\n`;
}

export async function armarArchivo({ dir = DIR_DESCARGAS, bajar = false } = {}) {
  if (bajar) for (const k of Object.keys(FUENTES)) await bajarFuente(k, { dir });
  const d = {};
  for (const k of Object.keys(FUENTES)) {
    d[k] = leerDescarga(k, { dir });
  }
  const { series, controles, pendientes } = armarBajadas(d);
  // la URL guardada es la de la descarga (las APIs con rango de fechas la traen con el año de hoy): se lee del archivo, no se recalcula
  const mas = Math.max(...Object.values(d).map((x) => Date.parse(x.descargado_utc)));
  const generado = fechaColombia(new Date(mas).toISOString());
  return {
    descripcion: 'Series de Colombia que el catálogo describía y no estaban en datos/ (pendiente 2 de B5 de docs/E0.md): EMBIG, calificaciones soberanas, VIX, tasas de los TES, Tesoro a 5 años, TRM e ITCR, precio interno y producción de café, PIB en volumen y valor agregado por rama del DANE, recaudo de la DIAN por impuesto y desembolsos de los multilaterales. Cada serie sigue la forma de los otros archivos de origen (series.<id>.anual.COL) y la lee tools/series_nacionales.js. Lo arma tools/bajar_series.js desde la descarga de la fuente primaria; los crudos no van a git (trabajo-local/), pero aquí quedan su URL, su fecha y su huella SHA-256.',
    generado,
    fuentes_bajadas: Object.fromEntries(Object.keys(FUENTES).map((k) => [k, { catalogo: FUENTES[k].catalogo, carpeta: d[k].carpeta, descargado_utc: d[k].descargado_utc, archivos: d[k].meta.map((m) => ({ ...m, url: d[k].urls[m.nombre] })) }])),
    controles,
    pendientes,
    series,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const obj = await armarArchivo({ bajar: process.argv.includes('--bajar') });
  writeFileSync(RUTA_SALIDA, serializar(obj), { encoding: 'utf8' });
  console.log(`${path.relative(RAIZ, RUTA_SALIDA)}: ${Object.keys(obj.series).length} series, ${Object.values(obj.series).reduce((n, s) => n + Object.keys(s.anual[PAIS]).length, 0)} valores`);
}
