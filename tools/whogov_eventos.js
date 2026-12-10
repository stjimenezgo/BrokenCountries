// Entradas y salidas de partidos del gabinete de Colombia entre fotos de julio de WhoGov 4.0 (Nyrup y
// Bramwell; catálogo h2-whogov-4-0-gabinetes-1966-2025). Es la validación de la coalición de gobierno de M8
// (2015-2025: 2013 y 2014 los usa M5 para calibrar las cuotas, partición P08).
//   node tools/whogov_eventos.js <whogov_within_v4.0.csv>     reescribe datos/whogov_eventos.json
// El csv (82 MB) no va en el repositorio: se baja de url_datos del catálogo a trabajo-local/whogov/.
// INV: un partido «está» en el año t si tiene al menos una fila con minister = 1 en la foto de julio de t.
//      Los «independent», «unknown» y NA no son partidos: no entran ni salen.
// INV: el evento del año t compara la foto de t con la de t − 1; por eso el primer año de una ventana
//      también lee la foto del año anterior (2015 lee la de 2014), pero el evento es de 2015.
// TRAMPA: la identidad es el campo `party` tal como lo escribe WhoGov; si un partido cambia de nombre
//      entre años, sale como una salida y una entrada. Se reporta cuántos casos hay con whogov_partyid.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const aqui = path.dirname(fileURLToPath(import.meta.url));
export const RUTA_SALIDA = path.join(aqui, '..', 'datos', 'whogov_eventos.json');
export const NO_PARTIDOS = new Set(['independent', 'unknown', 'NA', '']);

// csv con comillas dobles (RFC 4180): "" dentro de comillas es una comilla; NA sin comillas queda 'NA'.
export function leerCsv(texto) {
  const filas = [];
  let fila = [], campo = '', comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (comillas) {
      if (c === '"') { if (texto[i + 1] === '"') { campo += '"'; i++; } else comillas = false; }
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === ',') { fila.push(campo); campo = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texto[i + 1] === '\n') i++;
      fila.push(campo); filas.push(fila); fila = []; campo = '';
    } else campo += c;
  }
  if (campo !== '' || fila.length) { fila.push(campo); filas.push(fila); }
  return filas;
}

// filas: objetos con year, minister, party (y opcionalmente whogov_partyid). Devuelve año → partidos.
export function partidosPorAnio(filas) {
  const porAnio = new Map();
  for (const f of filas) {
    const t = Number(f.year);
    if (!porAnio.has(t)) porAnio.set(t, new Set());
    if (String(f.minister) !== '1' || NO_PARTIDOS.has(String(f.party ?? '').trim())) continue;
    porAnio.get(t).add(String(f.party).trim());
  }
  return porAnio;
}

// Eventos del año t (desde ≤ t ≤ hasta): entradas = P_t − P_{t−1}, salidas = P_{t−1} − P_t.
// Un año sin foto propia o sin la del año anterior no da eventos y se reporta en `sin_foto`.
export function eventos(porAnio, desde, hasta) {
  const anios = [], sinFoto = [];
  for (let t = desde; t <= hasta; t++) {
    const a = porAnio.get(t - 1), b = porAnio.get(t);
    if (!a || !b) { sinFoto.push(t); continue; }
    anios.push({ anio: t, entradas: [...b].filter((p) => !a.has(p)).sort(), salidas: [...a].filter((p) => !b.has(p)).sort() });
  }
  const entradas = anios.reduce((s, x) => s + x.entradas.length, 0);
  const salidas = anios.reduce((s, x) => s + x.salidas.length, 0);
  return { desde, hasta, total: entradas + salidas, entradas, salidas, anios, sin_foto: sinFoto };
}

function principal(ruta) {
  const buf = readFileSync(ruta);
  const [cab, ...resto] = leerCsv(buf.toString('utf8'));
  const col = Object.fromEntries(cab.map((n, i) => [n, i]));
  const filas = resto.filter((r) => r[col.country_isocode] === 'COL')
    .map((r) => ({ year: r[col.year], minister: r[col.minister], party: r[col.party], whogov_partyid: r[col.whogov_partyid] }));
  const porAnio = partidosPorAnio(filas);
  // Nombres distintos con un mismo whogov_partyid: si los hay, la identidad por nombre parte un partido.
  const ids = new Map();
  for (const f of filas) if (String(f.minister) === '1' && !NO_PARTIDOS.has(f.party)) (ids.get(f.whogov_partyid) ?? ids.set(f.whogov_partyid, new Set()).get(f.whogov_partyid)).add(f.party);
  const renombres = [...ids].filter(([, s]) => s.size > 1).map(([id, s]) => ({ whogov_partyid: id, nombres: [...s].sort() }));
  const salida = {
    fuente: 'h2-whogov-4-0-gabinetes-1966-2025',
    archivo: { nombre: path.basename(ruta), bytes: buf.length, sha256: createHash('sha256').update(buf).digest('hex') },
    regla: 'Partido presente en el año t: al menos una fila de Colombia con minister = 1 y party distinto de independent, unknown y NA en la foto de julio de t. Evento del año t: entradas = presentes en t y no en t − 1; salidas = al revés.',
    filas_colombia: filas.length,
    renombres_con_el_mismo_id: renombres,
    partidos_por_anio: Object.fromEntries([...porAnio].sort((a, b) => a[0] - b[0]).map(([t, s]) => [t, [...s].sort()])),
    validacion_m8: eventos(porAnio, 2015, 2025),
    con_2013_y_2014: (({ total, entradas, salidas }) => ({ total, entradas, salidas }))(eventos(porAnio, 2013, 2025)),
  };
  writeFileSync(RUTA_SALIDA, JSON.stringify(salida, null, 1) + '\n');
  const v = salida.validacion_m8;
  console.log(`2015-2025: ${v.total} eventos (${v.entradas} entradas y ${v.salidas} salidas); con 2013-2014: ${salida.con_2013_y_2014.total}`);
  for (const a of v.anios) if (a.entradas.length || a.salidas.length) console.log(`  ${a.anio}: +${a.entradas.join(', +') || '—'} | −${a.salidas.join(', −') || '—'}`);
  if (renombres.length) console.log(`renombres con el mismo id: ${JSON.stringify(renombres)}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ruta = process.argv[2];
  if (!ruta) { console.error('uso: node tools/whogov_eventos.js <whogov_within_v4.0.csv>'); process.exit(2); }
  principal(ruta);
}
