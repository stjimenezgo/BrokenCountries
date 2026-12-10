// Pruebas de tools/bajar_series.js (las series que se bajan de la fuente primaria y llegan a datos/series_bajadas.json) y de
// cómo las toma tools/series_nacionales.js. Formato de tools/pruebas.js: los «MUTANTE» arman una entrada rota a propósito y
// pasan solo si la comprobación de producción la detecta. Las pruebas no necesitan la descarga (trabajo-local/ no va a git):
// leen con entradas armadas a mano en el formato real de cada fuente y con el archivo de datos/ del repositorio; la última sí
// compara con la descarga cuando está completa.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { deflateRawSync } from 'node:zlib';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Series } from '../m1/series.js';
import {
  fechaAbreviada, fechaDeSuameca, leerBcrp, leerFred, leerSuameca, leerZip, leerXlsx, numero, anualDe, escalaDe, leerCeldaCalificacion,
  leerTablaCalificaciones, leerPaginaCalificaciones, unirCalificaciones, calificacionFinDeAnio, empalmarDane, leerRecaudoDian, COLUMNAS_DIAN,
  leerMensualFnc, leerIds, leerWdi, verificarBajadas, cruzarConMercadoExterno, armarArchivo, serializar, carpetaMasReciente, FUENTES,
  DIR_DESCARGAS, RUTA_SALIDA, sha256, fechaDeSerial,
} from '../../tools/bajar_series.js';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const leer = (...p) => JSON.parse(readFileSync(path.join(RAIZ, ...p), 'utf8'));
const clonar = (o) => JSON.parse(JSON.stringify(o));
const obj = () => leer('datos', 'series_bajadas.json');
const idsCatalogo = () => new Set(leer('datos', 'catalogo_fuentes.json').map((c) => c.id));
const S = Series.cargar();
const dos = (n) => String(n).padStart(2, '0');

// --- armadores de entradas en el formato real de cada fuente ---------------------------------------------------
function zip(entradas, { metodo = 0, tamano = null } = {}) {
  const partes = [], central = [];
  let off = 0;
  for (const [nombre, dato] of entradas) {
    const nom = Buffer.from(nombre);
    const guardado = metodo === 8 ? deflateRawSync(dato) : dato;
    const loc = Buffer.alloc(30);
    loc.writeUInt32LE(0x04034b50, 0); loc.writeUInt16LE(20, 4); loc.writeUInt16LE(metodo, 8);
    loc.writeUInt32LE(guardado.length, 18); loc.writeUInt32LE(dato.length, 22); loc.writeUInt16LE(nom.length, 26);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(metodo, 10);
    cen.writeUInt32LE(guardado.length, 20); cen.writeUInt32LE(tamano ?? dato.length, 24); cen.writeUInt16LE(nom.length, 28); cen.writeUInt32LE(off, 42);
    partes.push(loc, nom, guardado);
    central.push(cen, nom);
    off += 30 + nom.length + guardado.length;
  }
  const cd = Buffer.concat(central);
  const fin = Buffer.alloc(22);
  fin.writeUInt32LE(0x06054b50, 0); fin.writeUInt16LE(entradas.length, 8); fin.writeUInt16LE(entradas.length, 10);
  fin.writeUInt32LE(cd.length, 12); fin.writeUInt32LE(off, 16);
  return Buffer.concat([...partes, cd, fin]);
}
const letra = (n) => { let s = ''; for (; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s; return s; };
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// hojas: { nombre: { fila: { columna: texto | número } } }. Los textos van como cadenas compartidas, salvo los que empiezan por «@», que van en línea.
function xlsx(hojas) {
  const nombres = Object.keys(hojas);
  const compartidas = [];
  const idx = (t) => { let i = compartidas.indexOf(t); if (i < 0) { compartidas.push(t); i = compartidas.length - 1; } return i; };
  const xmlHoja = (filas) => `<worksheet><sheetData>${Object.entries(filas).map(([r, cols]) => `<row r="${r}">${Object.entries(cols).map(([c, v]) => {
    const ref = `${letra(Number(c))}${r}`;
    if (typeof v === 'number') return `<c r="${ref}"><v>${v}</v></c>`;
    if (String(v).startsWith('@')) return `<c r="${ref}" t="inlineStr"><is><t>${esc(String(v).slice(1))}</t></is></c>`;
    return `<c r="${ref}" t="s"><v>${idx(String(v))}</v></c>`;
  }).join('')}</row>`).join('')}</sheetData></worksheet>`;
  const hojasXml = nombres.map((n) => xmlHoja(hojas[n]));
  return zip([
    ['xl/workbook.xml', Buffer.from(`<workbook><sheets>${nombres.map((n, i) => `<sheet name="${esc(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`)],
    ['xl/_rels/workbook.xml.rels', Buffer.from(`<Relationships>${nombres.map((n, i) => `<Relationship Id="rId${i + 1}" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}</Relationships>`)],
    ...hojasXml.map((x, i) => [`xl/worksheets/sheet${i + 1}.xml`, Buffer.from(x)]),
    ['xl/sharedStrings.xml', Buffer.from(`<sst>${compartidas.map((t) => `<si><t>${esc(t)}</t></si>`).join('')}</sst>`)],
  ], { metodo: 8 });
}
const mensual = (y, v0, mesesHasta = 12, desde = 1) => Array.from({ length: mesesHasta - desde + 1 }, (_, i) => ({ f: `${y}-${dos(desde + i)}-01`, v: v0 + desde - 1 + i }));
// serie con dos datos por mes (días 1 y 28) y un cierre en la fecha pedida: para series diarias
const diaria = (y, hasta = `${y}-12-30`) => {
  const p = [];
  for (let m = 1; m <= 12; m++) for (const d of [1, 28]) { const f = `${y}-${dos(m)}-${dos(d)}`; if (f <= hasta) p.push({ f, v: m }); }
  if (!p.some((x) => x.f === hasta)) p.push({ f: hasta, v: Number(hasta.slice(5, 7)) });
  return p;
};

// --- tabla de calificaciones tal como la deja `pdftotext -table` --------------------------------------------------
const FINES = [34, 62, 88, 108, 136]; // borde derecho de cada columna: Moody's, S&P, Fitch, DBRS, R&I
function lineaTabla(celdas) { // [[columna, texto, fecha]]
  let pos = 0, out = '';
  for (const [c, txt, fecha] of celdas) { const s = `${txt} ${fecha}`; out += ' '.repeat(FINES[c] - s.length - pos) + s; pos = FINES[c]; }
  return out;
}
const TABLA = [
  'Moody\'s     S&P     Fitch     DBRS     R&I',
  lineaTabla([[0, 'Ba1 (Estable)', '4-ago-93'], [1, 'BBB- (Estable)', '21-jun-93'], [2, 'BBB (Estable)', '14-dic-93'], [3, 'BB High', '11-dic-06'], [4, 'BBB- (Estable)', '18-dic-12']]),
  lineaTabla([[0, 'Baa3 (Negativa)', '28-jul-14'], [1, 'BB+ (Estable)', '19-may-21']]),
  lineaTabla([[3, 'BB (Postiva)', '28-ago-26']]),
  '(*) nota al pie 1-ene-20',
].join('\n');

const PAGINA = (filas) => `<html><body><script>var x = 1;</script><table><tr><th>Agencia</th><th>Moneda extranjera</th><th>Moneda local</th><th>Perspectiva</th><th>Última actualización</th></tr>${filas.map((f) => `<tr>${f.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></body></html>`;
const FILAS_PAGINA = [
  ["Moody's", 'Baa3', 'Baa3', 'Estable', '26-jun-25'], ['S&P', 'BB-', 'BB', 'Estable', '8-abr-26'], ['Fitch', 'BB', 'BB', 'Estable', '16-dic-25'],
  ['DBRS', 'BB (High)', 'BB (High)', 'Estable', '28-ago-26'], ['R&I', 'BBB', 'BBB', 'Estable', '21-oct-24'],
];

// --- libro de la DIAN armado a mano con las etiquetas que el lector exige ---------------------------------------------
const ETIQUETA_DIAN = {
  actividad_interna: 'Actividad interna (I = A + B + ... + Q)', renta_y_complementarios: 'Renta y complementarios (A = 1 + 2)', renta_cuotas: 'Renta cuotas (1)',
  retencion_renta: 'Retención en la fuente a título de renta (2)', iva_interno: 'IVA (B = 3 + 4)', iva_declaraciones: 'Declaraciones IVA (3)',
  iva_retencion: 'Retención en la fuente a título de IVA (4)', timbre_nacional: 'Timbre nacional (C)', gmf: 'G.M.F. (D)', patrimonio: 'Patrimonio (E)',
  riqueza: 'Riqueza (F)', consumo: 'Impuesto al consumo (G)', gasolina_acpm: 'Impuesto gasolina y ACPM (H)', carbono: 'Impuesto al carbono (I)', cree: 'CREE',
  cree_declaraciones: 'Declaraciones CREE (5)', cree_retencion: 'Retención CREE (6)', simple: 'Impuesto unificado RST (K)',
  normalizacion_tributaria: 'Impuesto de normalización tributaria (L)', consumo_bienes_inmuebles: 'Consumo bienes inmuebles (M)',
  plasticos_un_solo_uso: 'Productos plásticos de un solo uso (N)', saludables_bebidas: 'Impuestos saludables - bebidas azucaradas (O)',
  saludables_ultraprocesados: 'Impuestos saludables - comestibles ultraprocesados (P)', catatumbo: 'Impuesto especial para el Catatumbo (Q)',
  actividad_externa: 'Actividad externa (II = 7 + 8)', iva_externo: 'IVA', arancel: 'Arancel (8)', por_clasificar: 'Por clasificar (III)', total_dian: 'Total DIAN (IV = I + II + III)',
};
const VALORES_DIAN = (k = 1) => {
  const v = { renta_cuotas: 3, retencion_renta: 4, iva_declaraciones: 5, iva_retencion: 6, cree_declaraciones: 1, cree_retencion: 2, iva_externo: 2, arancel: 3, por_clasificar: 1 };
  for (const c of ['timbre_nacional', 'gmf', 'patrimonio', 'riqueza', 'consumo', 'gasolina_acpm', 'carbono', 'simple', 'normalizacion_tributaria', 'consumo_bienes_inmuebles', 'plasticos_un_solo_uso', 'saludables_bebidas', 'saludables_ultraprocesados', 'catatumbo']) v[c] = 1;
  v.renta_y_complementarios = 7; v.iva_interno = 11; v.cree = 3; v.actividad_interna = 7 + 11 + 14 + 3; v.actividad_externa = 5; v.total_dian = 35 + 5 + 1;
  return Object.fromEntries(Object.entries(v).map(([a, b]) => [a, b * k]));
};
function libroDian({ cambiar = {}, unidad = 'Cifras en millones de pesos corrientes', total = null } = {}) {
  const hoja = { 7: { 1: `@${unidad}` }, 8: { 1: '@Corte: octubre de 2026' }, 9: {}, 10: {} };
  for (const c of COLUMNAS_DIAN) hoja[c.fila][c.col] = `@${cambiar[c.clave] ?? ETIQUETA_DIAN[c.clave]}`;
  [[2019, '2019', 1], [2025, '2025', 2], [2026, '2026(p)', 3]].forEach(([, texto, k], i) => {
    const v = VALORES_DIAN(k);
    if (total !== null && i === 1) v.total_dian = total;
    hoja[11 + i] = { 1: `@${texto}`, ...Object.fromEntries(COLUMNAS_DIAN.map((c) => [c.col, v[c.clave]])) };
  });
  return leerXlsx(xlsx({ 'Recaudo anual': hoja }));
}

// Cruces con series ya publicadas en series_nacionales.json: devuelven la lista de años que no cuadran.
const cruceVaPib = (e) => { const mal = []; for (let y = 1975; y <= 2025; y++) { const pib = S.valor('pib_corriente_dane_base2015', y); const suma = e.va_total_corriente_dane_empalmado.anual.COL[y] + e.impuestos_netos_productos_corriente_dane_empalmado.anual.COL[y]; if (!(Math.abs(suma - pib) < 0.1)) mal.push(`${y}: ${suma} frente a ${pib}`); } return mal; };
const cruceDianGnc = (e) => { const mal = []; for (let y = 1975; y <= 2025; y++) { const gnc = S.valor('gnc_ingresos_tributarios_pib_compuesta', y); if (gnc === null) continue; const dian = e.recaudo_dian_total_dian.anual.COL[y] / 1000 / S.valor('pib_corriente_dane_base2015', y) * 100; if (!(Math.abs(dian - gnc) < 2)) mal.push(`${y}: DIAN ${dian.toFixed(2)} % del PIB y GNC ${gnc} %`); } return mal; };

export const pruebas = [
  // ------------------------------------------------------------------------------------------------ fechas y lectores simples
  ['fechas: «26-jun-25», «02.Ene.98», «03.Set.26» y «4-ago-1993» se leen bien (el BCRP escribe septiembre como «Set»; los años de dos cifras empiezan en 1990)', () => {
    assert.equal(fechaAbreviada('26-jun-25'), '2025-06-26');
    assert.equal(fechaAbreviada('02.Ene.98'), '1998-01-02');
    assert.equal(fechaAbreviada('03.Set.26'), '2026-09-03');
    assert.equal(fechaAbreviada('4-ago-93'), '1993-08-04');
    assert.equal(fechaAbreviada('4-ago-1993'), '1993-08-04');
    assert.equal(fechaDeSerial(45292), '2024-01-01');
  }],

  ['SUAMECA: la marca de tiempo es la medianoche de Colombia (05:00 UTC; 04:00 UTC en la hora de verano de 1992-93)', () => {
    assert.equal(fechaDeSuameca(691218000000), '1991-11-27'); // primer dato de la TRM
    assert.equal(fechaDeSuameca(1796878800000), '2026-12-10');
    assert.equal(fechaDeSuameca(704952000000), '1992-05-04'); // 04:00 UTC: hora de verano
  }],

  ['BCRP y FRED: «n.d.», los vacíos y «.» no entran (sin dato no es cero)', () => {
    const b = leerBcrp(JSON.stringify({ periods: [{ name: '01.Ene.98', values: ['n.d.'] }, { name: '02.Ene.98', values: ['296'] }, { name: '05.Ene.98', values: ['0'] }] }));
    assert.deepEqual(b, [{ f: '1998-01-02', v: 296 }, { f: '1998-01-05', v: 0 }], 'un cero real sigue siendo cero');
    const f = leerFred('observation_date,VIXCLS\n1990-01-02,17.24\n1990-01-03,\n1990-01-04,.\n1990-01-05,18.5\n');
    assert.deepEqual(f, [{ f: '1990-01-02', v: 17.24 }, { f: '1990-01-05', v: 18.5 }]);
    const s = leerSuameca(JSON.stringify([{ id: 1, nombre: 'TRM', unidad: 'COP/USD', data: [[691218000000, 693.32], [691304400000, null]] }]));
    assert.deepEqual(s.pares, [{ f: '1991-11-27', v: 693.32 }]);
  }],

  ['MUTANTE: una fecha de mes desconocido, una hora de SUAMECA que no es medianoche o un valor de texto se rechazan (no se corre un día en silencio)', () => {
    assert.throws(() => fechaAbreviada('03.Foo.26'), /fecha no reconocida/);
    assert.throws(() => fechaAbreviada('2026-09-03'), /fecha no reconocida/);
    assert.throws(() => fechaDeSuameca(691218000000 + 3600000), /no es la medianoche de Colombia/);
    assert.throws(() => fechaDeSuameca(1796878800000 - 3600000), /no es la medianoche de Colombia/, 'las 04:00 UTC solo valen en la hora de verano de 1992-93');
    assert.throws(() => leerBcrp(JSON.stringify({ periods: [{ name: '02.Ene.98', values: ['abc'] }] })), /no numérico/);
    assert.throws(() => leerBcrp(JSON.stringify({ sin: 'periods' })), /no trae periods/);
    assert.throws(() => leerFred('fecha,valor\n1990-01-02,1\n'), /encabezado inesperado/);
    assert.throws(() => leerFred('observation_date,X\n02/01/1990,1\n'), /fecha inesperada/);
  }],

  // ------------------------------------------------------------------------------------------------ agregación anual
  ['anualDe: promedio de los meses con dato, último dato del año, último año parcial con su marca y primer año incompleto omitido', () => {
    const a = anualDe([...mensual(1999, 0, 12, 7), ...mensual(2000, 0), ...mensual(2001, 100), ...mensual(2002, 200, 10)], { diario: false });
    assert.deepEqual(a.omitidos, [1999], 'la serie empieza en julio: 1999 no es un año');
    assert.equal(a.medias[2000], 5.5);
    assert.equal(a.finales[2000], 11);
    assert.equal(a.medias[2001], 105.5);
    assert.equal(a.medias[2002], 204.5);
    assert.equal(a.marcas[2002], 'promedio parcial de enero a octubre (10 meses)');
    assert.equal(a.marcas[2001], undefined);
    assert.equal(a.medias[1999], undefined);
    // el orden de entrada no importa
    assert.deepEqual(anualDe([...mensual(2001, 100), ...mensual(2000, 0)].reverse(), { diario: false }).medias, { 2000: 5.5, 2001: 105.5 });
  }],

  ['anualDe: un año con los 12 meses pero que termina el 8 de diciembre es parcial, no completo (serie diaria)', () => {
    const a = anualDe([...diaria(2001), ...diaria(2002, '2002-12-08')]);
    assert.equal(a.marcas[2002], 'promedio parcial de enero al 8-dic-2002');
    assert.equal(a.marcas[2001], undefined, 'un año que cierra el 30 de diciembre es completo');
    assert.equal(a.ultimaFecha, '2002-12-08');
    assert.equal(a.finales[2002], 12);
  }],

  ['MUTANTE: un hueco de meses en medio de la serie lanza; un acumulado parcial de flujo no se publica como año', () => {
    const conHueco = [...mensual(2000, 0).filter((p) => p.f.slice(5, 7) !== '06'), ...mensual(2001, 100)];
    assert.throws(() => anualDe(conHueco, { diario: false }), /meses o días faltantes en medio de la serie/);
    const flujo = anualDe([...mensual(2000, 0), ...mensual(2001, 100, 10)], { diario: false, flujo: true });
    assert.deepEqual(flujo.omitidos, [2001]);
    assert.equal(flujo.medias[2001], undefined);
    assert.equal(flujo.sumas[2000], 66);
    // una serie diaria que arranca a mitad de enero no es un año completo
    assert.deepEqual(anualDe([...diaria(2000).filter((p) => p.f >= '2000-02-01'), ...diaria(2001)]).omitidos, [2000]);
  }],

  // ------------------------------------------------------------------------------------------------ calificaciones
  ['escala de las calificaciones: BBB−/Baa3 = 12 (el último grado de inversión), BB+/Ba1 = 11, AAA/Aaa = 21, D = 0, y High/Low de DBRS = +/−', () => {
    assert.equal(escalaDe('sp', 'BBB-'), 12);
    assert.equal(escalaDe('moodys', 'Baa3'), 12);
    assert.equal(escalaDe('sp', 'BB+'), 11);
    assert.equal(escalaDe('moodys', 'Ba1'), 11);
    assert.equal(escalaDe('moodys', 'Aaa'), 21);
    assert.equal(escalaDe('fitch', 'AAA'), 21);
    assert.equal(escalaDe('sp', 'D'), 0);
    assert.equal(escalaDe('dbrs', 'BB High'), 11, 'BB High = BB+');
    assert.equal(escalaDe('dbrs', 'BBB Low'), 12, 'BBB Low = BBB−');
    assert.equal(escalaDe('dbrs', 'BB'), 10);
  }],

  ['MUTANTE: un símbolo de otra agencia o un High/Low fuera de DBRS se rechazan', () => {
    assert.throws(() => escalaDe('moodys', 'BBB-'), /Moody's: calificación desconocida/);
    assert.throws(() => escalaDe('sp', 'Baa3'), /no reconocida|desconocida/);
    assert.throws(() => escalaDe('sp', 'BB High'), /High\/Low, que es de DBRS/);
    assert.throws(() => escalaDe('fitch', 'ZZ'), /desconocida/);
  }],

  ['celdas de calificación: «Ba1 (Estable)», «BBB-(Positiva)», «BB High» y la errata «Postiva» del PDF', () => {
    assert.deepEqual(leerCeldaCalificacion('Ba1 (Estable)'), { calificacion: 'Ba1', perspectiva: 'Estable' });
    assert.deepEqual(leerCeldaCalificacion('BBB-(Positiva)'), { calificacion: 'BBB-', perspectiva: 'Positiva' });
    assert.deepEqual(leerCeldaCalificacion('BB High'), { calificacion: 'BB High', perspectiva: null });
    assert.deepEqual(leerCeldaCalificacion('BB (Postiva)'), { calificacion: 'BB', perspectiva: 'Positiva' });
    assert.deepEqual(leerCeldaCalificacion('BB+ (Negativa)*'), { calificacion: 'BB+', perspectiva: 'Negativa' });
    assert.throws(() => leerCeldaCalificacion('BB (Rara)'), /perspectiva desconocida/);
  }],

  ['la tabla del PDF (texto de pdftotext -table) asigna cada fecha a su agencia por la columna, aunque haya filas con solo una o dos', () => {
    const e = leerTablaCalificaciones(TABLA);
    assert.deepEqual(e.moodys.map((x) => [x.fecha, x.calificacion, x.perspectiva]), [['1993-08-04', 'Ba1', 'Estable'], ['2014-07-28', 'Baa3', 'Negativa']]);
    assert.deepEqual(e.sp.map((x) => x.fecha), ['1993-06-21', '2021-05-19']);
    assert.deepEqual(e.fitch.map((x) => x.calificacion), ['BBB']);
    assert.deepEqual(e.dbrs.map((x) => [x.fecha, x.calificacion]), [['2006-12-11', 'BB High'], ['2026-08-28', 'BB']]);
    assert.deepEqual(e.ri.map((x) => x.fecha), ['2012-12-18']);
  }],

  ['MUTANTE: una fecha que no cae en ninguna columna, o una tabla sin ninguna fila de cinco agencias, se rechazan', () => {
    const fuera = 'BB (Estable) 3-ene-22'; // termina 44 caracteres después de la última columna
    const corrida = [TABLA, ' '.repeat(FINES[4] + 44 - fuera.length) + fuera].join('\n');
    assert.throws(() => leerTablaCalificaciones(corrida), /no cae en ninguna columna/);
    assert.doesNotThrow(() => leerTablaCalificaciones(TABLA));
    assert.throws(() => leerTablaCalificaciones(['Moody\'s S&P', lineaTabla([[0, 'Ba1', '4-ago-93'], [1, 'BBB-', '21-jun-93']])].join('\n')), /ninguna fila trae las cinco agencias/);
    assert.throws(() => leerTablaCalificaciones(TABLA.replace('Ba1 (Estable)', 'Zz9 (Estable)')), /desconocida/);
    const repetido = [TABLA, lineaTabla([[0, 'Ba2 (Estable)', '4-ago-93']])].join('\n');
    assert.throws(() => leerTablaCalificaciones(repetido), /dos eventos el mismo día/);
  }],

  ['la página del IRC trae el último estado de cada agencia (con «S&amp;P» y «BB (High)» → «BB High»)', () => {
    const p = leerPaginaCalificaciones(PAGINA(FILAS_PAGINA));
    assert.deepEqual(p.sp, { calificacion: 'BB-', calificacion_moneda_local: 'BB', perspectiva: 'Estable', fecha: '2026-04-08' });
    assert.equal(p.dbrs.calificacion, 'BB High');
    assert.equal(p.moodys.fecha, '2025-06-26');
    assert.throws(() => leerPaginaCalificaciones('<html>sin cuadro</html>'), /no está el encabezado/);
    assert.throws(() => leerPaginaCalificaciones(PAGINA(FILAS_PAGINA.map((f) => (f[0] === 'Fitch' ? ['Fitch', 'BB', 'BB', 'Rara', '16-dic-25'] : f)))), /perspectiva desconocida/);
    assert.throws(() => leerPaginaCalificaciones(PAGINA(FILAS_PAGINA.map((f) => (f[0] === 'Fitch' ? ['Zeta', 'BB', 'BB', 'Estable', '16-dic-25'] : f)))), /agencia inesperada/);
  }],

  ['unirCalificaciones: el PDF manda hasta su último renglón y la página agrega lo posterior; si la página dice lo mismo no se agrega nada', () => {
    const pdf = leerTablaCalificaciones(TABLA);
    const pag = { moodys: { calificacion: 'Baa3', perspectiva: 'Negativa', fecha: '2025-05-01' }, sp: { calificacion: 'BB-', perspectiva: 'Estable', fecha: '2026-04-08' }, fitch: { calificacion: 'BBB', perspectiva: 'Estable', fecha: '2025-01-01' }, dbrs: { calificacion: 'BB', perspectiva: 'Positiva', fecha: '2026-08-28' }, ri: { calificacion: 'BBB-', perspectiva: 'Estable', fecha: '2024-10-21' } };
    const u = unirCalificaciones(pdf, pag);
    assert.equal(u.sp.length, pdf.sp.length + 1);
    assert.deepEqual(u.sp.at(-1), { fecha: '2026-04-08', calificacion: 'BB-', perspectiva: 'Estable', origen: 'pagina' });
    assert.equal(u.moodys.length, pdf.moodys.length, 'la misma calificación y perspectiva del último renglón no es un cambio');
    assert.equal(u.fitch.length, pdf.fitch.length);
  }],

  ['MUTANTE: una página que contradice al PDF con una fecha anterior a su último renglón detiene el armado', () => {
    const pdf = leerTablaCalificaciones(TABLA);
    const pag = { moodys: { calificacion: 'Baa3', perspectiva: 'Negativa', fecha: '2014-07-28' }, sp: { calificacion: 'BB', perspectiva: 'Estable', fecha: '2010-01-01' }, fitch: { calificacion: 'BBB', perspectiva: 'Estable', fecha: '1993-12-14' }, dbrs: { calificacion: 'BB', perspectiva: 'Positiva', fecha: '2026-08-28' }, ri: { calificacion: 'BBB-', perspectiva: 'Estable', fecha: '2012-12-18' } };
    assert.throws(() => unirCalificaciones(pdf, pag), /S&P: la página dice BB \(Estable\) el 2010-01-01, pero el PDF ya trae/);
  }],

  ['calificación al 31 de diciembre: cuenta el cambio de ese mismo día y no el del 1 de enero siguiente', () => {
    const ev = [{ fecha: '1993-08-04', calificacion: 'Ba1', perspectiva: 'Estable' }, { fecha: '1995-12-31', calificacion: 'Baa3', perspectiva: 'Negativa' }, { fecha: '1997-01-01', calificacion: 'Ba1', perspectiva: null }];
    const r = calificacionFinDeAnio(ev, 'moodys', 1997);
    assert.deepEqual(r.valores, { 1993: 11, 1994: 11, 1995: 12, 1996: 12, 1997: 11 });
    assert.match(r.notas[1995], /Baa3 \(Negativa\) desde el 31-dic-1995/);
    assert.equal(r.valores[1996], 12, 'el cambio del 1 de enero de 1997 no entra en 1996');
  }],

  // ------------------------------------------------------------------------------------------------ DANE
  ['empalme del DANE: la retropolación hasta el año anterior a la vigente, la vigente después, y las marcas p/pr', () => {
    const retro = new Map([[2000, { v: 10 }], [2003, { v: 13 }], [2004, { v: 14 }], [2005, { v: 15.0004 }], [2006, { v: 16 }], [2007, { v: 17 }]]);
    const vig = new Map([[2005, { v: 15 }], [2006, { v: 16 }], [2007, { v: 17 }], [2008, { v: 18 }], [2009, { v: 19, marca: 'provisional (2009p)' }]]);
    const e = empalmarDane(retro, vig);
    assert.deepEqual(e.valores, { 2000: 10, 2003: 13, 2004: 14, 2005: 15, 2006: 16, 2007: 17, 2008: 18, 2009: 19 });
    assert.equal(e.hastaRetro, 2004);
    assert.equal(e.nSolape, 3);
    assert.deepEqual(e.marcas, { 2009: 'provisional (2009p)' });
    assert.ok(e.difMax <= 0.0004 + 1e-9);
    assert.ok(e.difRelMax < 1e-4, 'la vigente publica enteros y reencadena: el solape se mide en términos relativos');
  }],

  ['MUTANTE: dos publicaciones del DANE que se contradicen en el solape, o que no se cruzan, detienen el empalme', () => {
    const retro = new Map([[2004, { v: 14 }], [2005, { v: 15 }], [2006, { v: 16 }]]);
    assert.throws(() => empalmarDane(retro, new Map([[2005, { v: 15 }], [2006, { v: 18 }]])), /difieren hasta 2/);
    assert.throws(() => empalmarDane(retro, new Map([[2010, { v: 20 }]])), /ningún año en común/);
  }],

  // ------------------------------------------------------------------------------------------------ zip y xlsx
  ['zip y xlsx: se leen un libro armado a mano (cadenas compartidas, texto en línea, columnas «AD», números aparte del texto)', () => {
    const z = leerZip(zip([['a.txt', Buffer.from('hola')], ['b/c.txt', Buffer.from('mundo')]], { metodo: 8 }));
    assert.equal(z.get('a.txt').toString(), 'hola');
    assert.equal(z.get('b/c.txt').toString(), 'mundo');
    const x = leerXlsx(xlsx({ 'Hoja A': { 1: { 1: 'Concepto', 2: 7, 30: '@en línea &amp; <b>' }, 2: { 1: 'Concepto', 30: 12.5 } }, 'Hoja B': { 5: { 3: 'otra' } } }));
    assert.deepEqual(x.nombres(), ['Hoja A', 'Hoja B']);
    const h = x.hoja('Hoja A');
    assert.equal(h.get(1).get(1), 'Concepto');
    assert.equal(h.get(1).get(2), '7');
    assert.equal(h.get(1).get(30), 'en línea &amp; <b>', 'AD es la columna 30');
    assert.equal(numero(h.get(2).get(30)), 12.5);
    assert.ok(Number.isNaN(numero('--')) && Number.isNaN(numero('')) && Number.isNaN(numero(undefined)), 'un texto vacío o «--» no es cero');
    assert.equal(numero('0'), 0);
    assert.equal(x.hoja('Hoja B').get(5).get(3), 'otra');
  }],

  ['MUTANTE: un zip con método desconocido, con tamaño declarado distinto del real, sin directorio central o con una hoja inexistente se rechazan', () => {
    assert.throws(() => leerZip(zip([['a', Buffer.from('x')]], { metodo: 9 })), /método de compresión 9/);
    assert.throws(() => leerZip(zip([['a', Buffer.from('hola')]], { metodo: 8, tamano: 99 })), /mide 4 y declara 99/);
    assert.throws(() => leerZip(Buffer.from('no es un zip, ni cerca')), /sin directorio central/);
    assert.throws(() => leerZip(zip([['a', Buffer.from('hola')]], { tamano: 400 * 1024 * 1024 }), { maxBytes: 1024 }), /declara/);
    assert.throws(() => leerXlsx(xlsx({ 'Hoja A': { 1: { 1: 'x' } } })).hoja('Otra'), /no hay la hoja «Otra» \(hay: Hoja A\)/);
  }],

  // ------------------------------------------------------------------------------------------------ DIAN, FNC, IDS, WDI
  ['DIAN: el lector toma las 29 columnas por su etiqueta y deja aparte el año parcial «2026(p)»', () => {
    const r = leerRecaudoDian(libroDian());
    assert.equal(COLUMNAS_DIAN.length, 29);
    assert.equal(r.parcial, 2026);
    assert.deepEqual(Object.keys(r.valores.total_dian), ['2019', '2025', '2026']);
    assert.equal(r.valores.total_dian[2025], 82);
    assert.equal(r.valores.renta_cuotas[2019], 3);
    assert.match(r.corte, /octubre de 2026/);
    // las identidades que comprueba el archivo armado también valen para este libro
    const o = { series: Object.fromEntries(COLUMNAS_DIAN.map((c) => [`recaudo_dian_${c.clave}`, { nombre: 'n', unidad: 'u', fuente: 'f', url: 'http://x', notas: 'n', catalogo: ['c'], anual: { COL: Object.fromEntries(Object.entries(r.valores[c.clave]).filter(([y]) => Number(y) !== r.parcial)) } }])), fuentes_bajadas: {}, pendientes: [] };
    assert.deepEqual(verificarBajadas(o), []);
  }],

  ['MUTANTE: una columna de la DIAN que cambia de sitio, una unidad que cambia o un total que no suma detienen el lector', () => {
    assert.throws(() => leerRecaudoDian(libroDian({ cambiar: { retencion_renta: 'Renta cuotas (1)' } })), /la columna 5 dice «Renta cuotas \(1\)»/);
    assert.throws(() => leerRecaudoDian(libroDian({ unidad: 'Cifras en miles de pesos' })), /la unidad ya no es/);
    assert.throws(() => leerRecaudoDian(libroDian({ total: 999 })), /el total no es interna \+ externa \+ por clasificar/);
    assert.throws(() => leerRecaudoDian(leerXlsx(xlsx({ 'Otra hoja': { 1: { 1: 'x' } } }))), /no hay la hoja de recaudo anual/);
  }],

  ['FNC: las hojas mensuales traen la fecha como serial de Excel del primer día del mes; el número y la fecha salen de sus columnas', () => {
    const libro = leerXlsx(xlsx({
      'Precio Interno Mensual': { 6: { 4: 'Fecha', 5: 'Precio' }, 7: { 4: 45292, 5: 2000000 }, 8: { 4: 45323, 5: 2100000 } },
      'Producción mensual': { 7: { 4: 45292, 5: 1100 } },
    }));
    const p = leerMensualFnc(libro, /precio interno mensual/i);
    assert.deepEqual(p.pares, [{ f: '2024-01-01', v: 2000000 }, { f: '2024-02-01', v: 2100000 }]);
    assert.deepEqual(leerMensualFnc(libro, /produccion mensual/i).pares, [{ f: '2024-01-01', v: 1100 }], 'la hoja se busca sin tildes');
    const mala = leerXlsx(xlsx({ 'Precio Interno Mensual': { 7: { 4: 45300, 5: 1 } } }));
    assert.throws(() => leerMensualFnc(mala, /precio interno mensual/i), /no es el primer día del mes/);
    assert.throws(() => leerMensualFnc(libro, /area/i), /no hay la hoja/);
  }],

  ['IDS y WDI: los valores salen de source.data y los años de «YR1970»; los nulos no entran', () => {
    const dato = (y, v) => ({ variable: [{ concept: 'Country', id: 'COL', value: 'Colombia' }, { concept: 'Time', id: `YR${y}`, value: String(y) }, { concept: 'Series', id: 'DT.DIS.MLAT.CD', value: 'PPG, multilateral (DIS, current US$)' }, { concept: 'Counterpart-Area', id: 'WLD', value: 'World ' }], value: v });
    const i = leerIds(JSON.stringify({ pages: 1, lastupdated: '2026-11-05', source: { data: [dato(1970, 100), dato(1971, null), dato(1972, 0)] } }));
    assert.deepEqual(i.valores, { 1970: 100, 1972: 0 });
    assert.equal(i.area, 'World');
    assert.equal(i.actualizado, '2026-11-05');
    assert.throws(() => leerIds(JSON.stringify({ pages: 2, source: { data: [] } })), /trae 2 páginas/);
    assert.throws(() => leerIds(JSON.stringify({ pages: 1 })), /no trae source.data/);
    const w = leerWdi(JSON.stringify([{ page: 1 }, [{ date: '1960', value: 6.6, countryiso3code: 'COL', indicator: { value: 'x' } }, { date: '1961', value: null, countryiso3code: 'COL' }]]));
    assert.deepEqual(w.valores, { 1960: 6.6 });
  }],

  // ------------------------------------------------------------------------------------------------ el archivo armado
  ['datos/series_bajadas.json: forma, ids del catálogo, identidades de la DIAN y del DANE y escala de las calificaciones', () => {
    assert.deepEqual(verificarBajadas(obj(), { catalogoIds: idsCatalogo() }), []);
    const ids = Object.keys(obj().series);
    assert.equal(ids.length, 85);
    for (const f of ['embig_colombia_prom_anual_pb', 'EEUU_VIX_PROM', 'EEUU_GS5_PROM', 'tes_pesos_10a_prom_anual', 'trm_prom_anual', 'itcr_ipc_total_prom_anual', 'calificacion_moodys_fin_de_anio_escala', 'cafe_precio_interno_fnc_prom_anual', 'cafe_produccion_fnc_miles_sacos', 'pib_volumen2015_dane_empalmado', 'recaudo_dian_total_dian', 'ids_desembolsos_birf_usd', 'PA.NUS.FCRF']) assert.ok(ids.includes(f), f);
  }],

  ['las series de datos/series_bajadas.json llegan a series_nacionales.json con su id de catálogo, sus tramos y sus marcas por año', () => {
    assert.equal(S.fuente('pib_volumen2015_dane_empalmado', 1990), 'dane-cn-retropolacion-base-2015');
    assert.equal(S.fuente('pib_volumen2015_dane_empalmado', 2004), 'dane-cn-retropolacion-base-2015');
    assert.equal(S.fuente('pib_volumen2015_dane_empalmado', 2005), 'dane-cn-anuales-base-2015');
    assert.match(S.nota('pib_volumen2015_dane_empalmado', 2025), /preliminar/);
    assert.match(S.nota('EEUU_VIX_PROM', 2026), /parcial de enero al 8-dic-2026/);
    assert.equal(S.nota('EEUU_VIX_PROM', 2025), '');
    assert.equal(S.fuente('embig_colombia_prom_anual_pb', 2010), 'h7-bcrp-embig-colombia-diario-pd04715xd');
    assert.equal(S.fuente('trm_prom_anual', 2010), 'h7-suameca-trm-tasa-representativa-del-mercado');
    assert.equal(S.fuente('calificacion_sp_fin_de_anio_escala', 2020), 'f02-irc-calificacion-credito-historica-1993-2026');
    assert.match(S.nota('calificacion_sp_fin_de_anio_escala', 2026), /BB- \(Estable\) desde el 8-abr-2026, del cuadro de la página del IRC/);
    assert.equal(S.valor('trm_prom_anual', 1991), null, '1991 solo trae 35 días: no es un promedio anual');
    assert.equal(S.valor('cafe_produccion_fnc_miles_sacos', 2026), null, 'la suma de los meses de 2026 no es una producción anual');
    assert.equal(S.valor('recaudo_dian_total_dian', 2026), null, 'la cifra de la DIAN de 2026 es de enero a octubre');
    assert.equal(S.valor('ids_desembolsos_bid_usd', 2026), null, 'los desembolsos proyectados no son observados');
  }],

  ['cotejo con datos/mercado_externo.json (el mismo EMBIG, GS5 y VIX por trimestre): el promedio anual y el cierre cuadran', () => {
    assert.deepEqual(cruzarConMercadoExterno(obj(), leer('datos', 'mercado_externo.json')), []);
  }],

  ['MUTANTE: un EMBIG, un GS5 o un VIX anual alterado no cuadra con el trimestral', () => {
    const m = leer('datos', 'mercado_externo.json');
    const a = obj(); a.series.embig_colombia_prom_anual_pb.anual.COL[2010] += 5;
    assert.match(cruzarConMercadoExterno(a, m).join('\n'), /EMBIG 2010: promedio/);
    const b = obj(); b.series.embig_colombia_fin_de_anio_pb.anual.COL[2014] += 1;
    assert.match(cruzarConMercadoExterno(b, m).join('\n'), /EMBIG 2014: último día/);
    const c = obj(); c.series.EEUU_GS5_PROM.anual.COL[2000] += 0.1;
    assert.match(cruzarConMercadoExterno(c, m).join('\n'), /EEUU_GS5_PROM 2000/);
    const d = obj(); d.series.EEUU_VIX_PROM.anual.COL[2008] += 3;
    assert.match(cruzarConMercadoExterno(d, m).join('\n'), /EEUU_VIX_PROM 2008/);
  }],

  ['anclas del catálogo: el EMBIG de 2010, 2014 y 2026 (189, 167 y 232 de promedio; 172, 196 y 198 de cierre), la TRM de 2010 y el ITCR de la base', () => {
    const e = obj().series;
    assert.deepEqual([2010, 2014, 2026].map((y) => Math.round(e.embig_colombia_prom_anual_pb.anual.COL[y])), [189, 167, 232]);
    assert.deepEqual([2010, 2014, 2026].map((y) => e.embig_colombia_fin_de_anio_pb.anual.COL[y]), [172, 196, 198]);
    assert.equal(e.trm_prom_anual.anual.COL[2010], 1898.684);
    assert.ok(Math.abs(e.itcr_ipc_total_prom_anual.anual.COL[2010] - 100) < 0.1, 'el ITCR está en base 2010 = 100');
    assert.ok(Math.abs(e.itcr_ipp_total_prom_anual.anual.COL[2010] - 100) < 0.1);
    // pérdida del grado de inversión: Moody's el 11-ago-1999 (de Baa3 a Ba2: dos escalones), S&P el 19-may-2021 (de BBB− a BB+)
    const c = (k) => e[`calificacion_${k}_fin_de_anio_escala`].anual.COL;
    assert.deepEqual([c('moodys')[1998], c('moodys')[1999]], [12, 10]);
    assert.deepEqual([c('sp')[2020], c('sp')[2021]], [12, 11]);
    assert.equal(c('moodys')[2026], 12, 'Moody\'s es la única con grado de inversión');
  }],

  ['cruces con otras series: valor agregado + impuestos = PIB corriente ya publicado, y el recaudo de la DIAN sobre el PIB queda a menos de 2 puntos de los ingresos tributarios del GNC', () => {
    assert.deepEqual(cruceVaPib(obj().series), []);
    assert.deepEqual(cruceDianGnc(obj().series), []);
  }],

  ['MUTANTE: una cifra alterada en el archivo armado (un componente de la DIAN, una rama del DANE, una calificación, un id, una marca, una huella) la detecta verificarBajadas', () => {
    const ids = idsCatalogo();
    const pone = (f) => { const o = clonar(obj()); f(o); return verificarBajadas(o, { catalogoIds: ids }).join('\n'); };
    assert.match(pone((o) => { o.series.recaudo_dian_total_dian.anual.COL[2019] += 1; }), /DIAN 2019: total = interna \+ externa/);
    assert.match(pone((o) => { o.series.recaudo_dian_iva_declaraciones.anual.COL[2020] += 5; }), /DIAN 2020: IVA interno = declaraciones \+ retención/);
    assert.match(pone((o) => { o.series.va_c_manufactura_corriente_dane_empalmado.anual.COL[2010] += 100; }), /DANE 2010: las 12 ramas suman/);
    assert.match(pone((o) => { o.series.calificacion_sp_fin_de_anio_escala.anual.COL[2000] = 22; }), /fuera de la escala 0-21/);
    assert.match(pone((o) => { o.series.trm_prom_anual.catalogo = ['id-que-no-existe']; }), /id fuera del catálogo: id-que-no-existe/);
    assert.match(pone((o) => { o.series.va_total_volumen2015_dane_empalmado.tramos_catalogo[0].id = 'otro-id-que-no-existe'; }), /id fuera del catálogo: otro-id-que-no-existe/);
    assert.match(pone((o) => { o.series.EEUU_VIX_PROM.marcas[1900] = 'x'; }), /marca para 1900, año sin valor/);
    assert.match(pone((o) => { o.series.EEUU_VIX_PROM.anual.COL[2000] = null; }), /valor no numérico/);
    assert.match(pone((o) => { delete o.series.EEUU_VIX_PROM.unidad; }), /EEUU_VIX_PROM: falta unidad/);
    assert.match(pone((o) => { o.fuentes_bajadas.vix.archivos[0].sha256 = 'abc'; }), /huella que no es SHA-256/);
    assert.match(pone((o) => { o.pendientes.push({ serie: 'x' }); }), /pendientes: cada uno necesita serie y razón/);
    assert.deepEqual(verificarBajadas(clonar(obj()), { catalogoIds: ids }), [], 'el control: sin alterar nada no se queja');
  }],

  ['MUTANTE: una DIAN con las unidades corridas (miles de veces), un PIB corriente o una rama alterados no pasan los cruces con las series ya publicadas', () => {
    const a = clonar(obj().series);
    for (const y of Object.keys(a.recaudo_dian_total_dian.anual.COL)) a.recaudo_dian_total_dian.anual.COL[y] *= 1000;
    assert.ok(cruceDianGnc(a).length > 40, 'con la DIAN en otra unidad el cruce falla casi todos los años');
    const b = clonar(obj().series); b.va_total_corriente_dane_empalmado.anual.COL[2000] += 1;
    assert.match(cruceVaPib(b).join('\n'), /^2000: /);
    const c = clonar(obj().series); c.impuestos_netos_productos_corriente_dane_empalmado.anual.COL[1990] -= 5;
    assert.equal(cruceVaPib(c).length, 1);
  }],

  ['se toma el id de catálogo escrito en el archivo de origen, sus tramos y sus marcas; si el id no está en el catálogo, armarSeries se niega', async () => {
    const { armarSeries } = await import('../../tools/series_nacionales.js');
    const catalogo = leer('datos', 'catalogo_fuentes.json');
    const origen = (extra = {}) => ({ series: { X: { nombre: 'x', unidad: 'u', fuente: 'f', url: 'http://sin.catalogo/', notas: '', catalogo: ['wdi-colombia-api'], marcas: { 2001: 'parcial de prueba' }, tramos_catalogo: [{ hasta: 2000, id: 'pwt-11-0' }, { hasta: null, id: 'wdi-colombia-api' }], anual: { COL: { 2000: 1, 2001: 2 } } , ...extra } } });
    const a = armarSeries({ archivos: ['mini'], catalogo, leerOrigen: () => origen() });
    assert.deepEqual(a.filas, [['X', 2000, 1, 'u', 'pwt-11-0', ''], ['X', 2001, 2, 'u', 'wdi-colombia-api', 'parcial de prueba']]);
    assert.deepEqual(a.variables.X.tramos, [{ hasta: 2000, fuente: 'pwt-11-0' }, { hasta: null, fuente: 'wdi-colombia-api' }]);
    assert.equal(a.variables.X.criterio_fuente, 'tramos por año, escritos en el archivo de origen');
    assert.deepEqual(a.meta.sin_id_de_catalogo, []);
    // sin ids escritos, una URL que no está en el catálogo deja la variable sin id (no se adivina)
    const sin = armarSeries({ archivos: ['mini'], catalogo, leerOrigen: () => origen({ catalogo: undefined, tramos_catalogo: undefined }) });
    assert.deepEqual(sin.meta.sin_id_de_catalogo, ['X']);
    // MUTANTE: ids que no están en el catálogo
    assert.throws(() => armarSeries({ archivos: ['mini'], catalogo, leerOrigen: () => origen({ catalogo: ['no-existe'] }) }), /id fuera del catálogo: no-existe/);
    assert.throws(() => armarSeries({ archivos: ['mini'], catalogo, leerOrigen: () => origen({ tramos_catalogo: [{ hasta: null, id: 'tampoco' }] }) }), /tramo con id fuera del catálogo: tampoco/);
  }],

  ['las 28 variables que se usaban sin id de catálogo ya lo tienen en todas sus filas; el precio del Pink Sheet sigue con su id y no pasa al de FRED', async () => {
    const { armarSeries } = await import('../../tools/series_nacionales.js');
    const sinId = ['AYUDA_EEUU_AOD_BRUTA_USD', 'AYUDA_EEUU_AOD_DONACIONES_USD', 'AYUDA_EEUU_AOD_NETA_USD', 'AYUDA_EEUU_AOD_NETA_USD2024', 'AYUDA_EEUU_AOD_PCT_INB', 'AYUDA_EEUU_CRS_ESTADO_USAID_AF', 'AYUDA_EEUU_CRS_TOTAL_AF', 'AYUDA_EEUU_PARTICIPACION_AOD', 'EEUU_CPI_INDICE_2000', 'EEUU_INFLACION_DIC', 'EEUU_INFLACION_PROM', 'VENEZOLANOS_EN_COLOMBIA_ACNUR', 'VENEZOLANOS_EN_COLOMBIA_MIGCOL', 'cafe_participacion_exportaciones_pct_comtrade', 'carbon_participacion_exportaciones_pct_comtrade', 'cpi_ti_antiguo_0_10', 'cpi_ti_empalme_indicativo_0_100', 'desplazamiento_forzado_eventos_ruv', 'desplazamiento_forzado_personas_ruv', 'exportaciones_totales_comtrade_musd', 'gini_wiid_valor_de_trabajo', 'inversion_fbkf_gobierno_central_pib_dane_b2015', 'inversion_fbkf_gobierno_general_pib_dane_b1994', 'inversion_fbkf_gobierno_general_pib_dane_b2015', 'petroleo_participacion_exportaciones_pct_comtrade', 'secuestros_casos_cnmh', 'secuestros_policia_mindefensa_n', 'secuestros_victimas_cnmh'];
    assert.equal(sinId.length, 28);
    assert.deepEqual(S.meta.sin_id_de_catalogo, []);
    for (const v of sinId) {
      const anios = S.anios(v);
      assert.ok(anios.length > 0, v);
      for (const y of anios) assert.ok(S.fuente(v, y), `${v} ${y} sin id de catálogo`);
    }
    assert.equal(S.fuente('AYUDA_EEUU_CRS_TOTAL_AF', 1995), 'crs-rl30541-plan-colombia-2001');
    assert.equal(S.fuente('AYUDA_EEUU_CRS_TOTAL_AF', 2005), 'crs-rl32250-plan-colombia-2012');
    assert.equal(S.fuente('VENEZOLANOS_EN_COLOMBIA_MIGCOL', 2018), 'wikipedia-es-inmigracion-venezolana-en-colombia-tabla');
    assert.equal(S.fuente('VENEZOLANOS_EN_COLOMBIA_MIGCOL', 2026), 'migracion-colombia-informe-caracterizacion-venezolana-2026');
    assert.equal(S.fuente('cpi_ti_empalme_indicativo_0_100', 2005), 'ti-ipc-metodologia-anterior-1995-2011-icgg');
    assert.equal(S.fuente('cpi_ti_empalme_indicativo_0_100', 2020), 'f02-transparencia-internacional-ipc-historico');
    assert.equal(S.fuente('cafe_participacion_exportaciones_pct_comtrade', 2000), 'un-comtrade-api-publica-exportaciones-colombia');
    assert.equal(S.fuente('inversion_fbkf_gobierno_general_pib_dane_b1994', 2000), 'dane-cn-base-1994');
    assert.equal(S.fuente('CAFE_ARABICA_REAL2000', 2000), 'f16-bm-pink-sheet-commodities-1960-2026', 'FRED es el deflactor, no la fuente del precio');
    // MUTANTE: sin la entrada del catálogo de la OCDE, la ayuda vuelve a quedar sin id y el control lo ve
    const sinOcde = armarSeries({ catalogo: leer('datos', 'catalogo_fuentes.json').filter((c) => c.id !== 'ocde-cad-dac2a-aod-eeuu-colombia') });
    assert.ok(sinOcde.meta.sin_id_de_catalogo.includes('AYUDA_EEUU_AOD_NETA_USD'));
    assert.ok(!S.meta.sin_id_de_catalogo.includes('AYUDA_EEUU_AOD_NETA_USD'));
  }],

  ['la entrada del catálogo de cada serie bajada existe, trae su URL y dice cómo se verificó', () => {
    const cat = leer('datos', 'catalogo_fuentes.json');
    const porId = new Map(cat.map((c) => [c.id, c]));
    for (const [clave, f] of Object.entries(FUENTES)) {
      for (const id of f.catalogo) {
        const e = porId.get(id);
        assert.ok(e, `${clave}: falta ${id} en el catálogo`);
        assert.match(e.url, /^https?:\/\//, id);
        assert.ok(e.verificado?.estado && e.verificado?.como && e.verificado?.fecha, `${id}: sin verificación`);
      }
    }
  }],

  ['con la descarga a mano (solo si trabajo-local/series trae todas las fuentes y hay pdftotext), el archivo se rearma byte a byte', async () => {
    const hay = (() => { try { for (const k of Object.keys(FUENTES)) carpetaMasReciente(FUENTES[k].prefijo, DIR_DESCARGAS); return existsSync(DIR_DESCARGAS); } catch { return false; } })();
    const pdftotext = spawnSync('pdftotext', ['-v'], { encoding: 'utf8' });
    if (!hay || pdftotext.error) return; // sin la descarga no hay con qué comparar; el resto de las pruebas no la necesita
    const otra = await armarArchivo();
    assert.equal(serializar(otra), readFileSync(RUTA_SALIDA, 'utf8'), 'datos/series_bajadas.json no es lo que sale de la última descarga: correr «node tools/bajar_series.js»');
    for (const f of Object.values(otra.fuentes_bajadas)) for (const a of f.archivos) assert.equal(a.sha256.length, 64);
    assert.equal(sha256(Buffer.from('abc')).slice(0, 8), 'ba7816bf');
  }],
];
