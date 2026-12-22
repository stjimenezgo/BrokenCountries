// En el terreno: cada edificio del país se toca, se construye en los lotes y en cada región viven dos familias con nombre.
// Reglas sin DOM: las usan la pantalla (toque.js) y la prueba (tools/toque.prueba.js).
// INV: sin acciones, el país es el mismo del motor solo, cifra por cifra: aquí nada consume w.rng (azar propio T.rng) ni cambia nada de w
//      hasta que se toque algo. Lo mira la primera prueba.
// INV: la plata sale de w.settlement (pago único que el motor cobra en el trimestre siguiente); solo se le pasa lo que se gasta.
// INV: los barrios, las obras y las casas de las familias tienen baldosa fija (T.fijas → Ocupacion.fijas): ninguna empresa nueva las tapa.
import { createWorld, step } from '../model.js';
import { DEFAULT_POLICY, P, SECTORS } from '../config.js';
import { makeRng } from '../rng.js';
import { hash } from '../game/map.js';

export const ACCIONES = 5, FONDO0 = 1200, APORTE = 450;   // plata en miles de millones de pesos
// Lo que suma a la aprobación nacional cada trimestre, por punto de mejora de vida que hizo quien juega. El motor guarda el 75 % de la aprobación
// anterior: sostenida, una mejora de 10 puntos en todo el país termina sumando 3 × 10 × AFECTO.
const AFECTO = 0.0016;
const suma = (a) => a.reduce((s, x) => s + x, 0);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// radio: en baldosas, entre centros. mant: lo que cuesta sostenerla cada trimestre. tarda: trimestres en obra.
export const OBRAS = {
  hospital:  { nombre: 'Hospital', lista: 'Queda listo el hospital.', icono: 'salud', costo: 600, mant: 30, tarda: 2, radio: 3.2, hace: 'Atiende a los barrios cercanos: menos enfermos y mejor vida.' },
  colegio:   { nombre: 'Colegio', lista: 'Queda listo el colegio.', icono: 'educacion', costo: 300, mant: 18, tarda: 1, radio: 2.3, hace: 'Los niños de los barrios cercanos estudian. En la región se nota con los años.' },
  policia:   { nombre: 'Estación de policía', lista: 'Queda lista la estación de policía.', icono: 'seguridad', costo: 200, mant: 15, tarda: 1, radio: 3.2, hace: 'Baja el crimen de la región y el miedo en los barrios cercanos.' },
  via:       { nombre: 'Vía', lista: 'Queda lista la vía.', icono: 'via', costo: 260, mant: 5, tarda: 1, radio: 2.3, hace: 'A los negocios cercanos les cuesta menos producir y vender.' },
  parque:    { nombre: 'Parque', lista: 'Queda listo el parque.', icono: 'sol', costo: 80, mant: 3, tarda: 1, radio: 1.5, hace: 'Mejora la vida de los barrios de al lado.' },
  acueducto: { nombre: 'Acueducto', lista: 'Queda listo el acueducto.', icono: 'globo', costo: 450, mant: 12, tarda: 2, radio: 2.9, hace: 'Lleva agua limpia a todos los barrios cercanos de una vez.' },
};

// Nombres de negocios: tipo del sector + nombre propio de la región (comercio, industria y tecnología usan `calle`; agro y minería, `campo`).
const TIPOS = {
  servicios: ['Tienda', 'Restaurante', 'Ferretería', 'Panadería', 'Hotel', 'Droguería', 'Taller', 'Almacén', 'Peluquería', 'Papelería'],
  agro: ['Finca', 'Hacienda', 'Granja'], mineria: ['Mina', 'Cantera'], manufactura: ['Fábrica', 'Confecciones', 'Alimentos'], tecnologia: ['Software', 'Datos', 'Laboratorio'],
};
const PROPIOS = {
  caribe: { calle: ['La Brisa', 'El Malecón', 'La Cumbia', 'Los Almendros', 'El Totumo', 'La Ciénaga', 'Mar de Leva', 'La Muralla', 'El Porro', 'Palma Real'], campo: ['La Trinitaria', 'El Trupillo', 'Los Mangos', 'La Sabana', 'El Dividivi'] },
  antioquia: { calle: ['La Montaña', 'El Silletero', 'Los Paisas', 'La Candelaria', 'El Cafetal', 'La Ladera', 'Los Guayacanes', 'El Tranvía', 'La Quinta', 'El Zurriago'], campo: ['La Esmeralda', 'El Guadual', 'La Arabia', 'Buenavista', 'El Ocaso'] },
  andina: { calle: ['La Candela', 'El Altiplano', 'Los Cerros', 'La Séptima', 'El Dorado', 'La Sabana', 'Los Andes', 'El Páramo', 'La Capital', 'El Frailejón'], campo: ['La Laguna', 'El Trigal', 'Los Sauces', 'La Papera', 'El Rocío'] },
  santanderes: { calle: ['El Cañón', 'La Guanábana', 'Los Comuneros', 'La Bucarica', 'El Socorro', 'La Hormiga', 'El Tiple', 'La Cabuya', 'Los Parques', 'El Oriente'], campo: ['El Tabacal', 'La Mesa', 'Las Cabras', 'El Fique', 'Piedra Azul'] },
  pacifico: { calle: ['La Marea', 'El Manglar', 'San Pacho', 'La Minga', 'Bahía', 'Los Primos', 'Currulao', 'El Estero', 'Atrato', 'El Faro'], campo: ['La Chirimoya', 'El Chontaduro', 'Los Cocos', 'Borojó', 'Río Arriba'] },
  llanos: { calle: ['El Joropo', 'La Garza', 'El Morichal', 'Los Centauros', 'La Maloca', 'El Delfín', 'Río Meta', 'La Corocora', 'El Arpa', 'Puerto Alegre'], campo: ['El Morro', 'La Cimarrona', 'Los Moriches', 'Caño Limón', 'El Hato'] },
};
const IDS = Object.keys(PROPIOS);   // INV: el mismo orden de w.regions (f.region es el índice)
export function nombreDe(f) {
  const t = TIPOS[f.sector], l = PROPIOS[IDS[f.region]][f.sector === 'agro' || f.sector === 'mineria' ? 'campo' : 'calle'];
  return `${t[Math.floor(hash(f.id, 5, 3) * t.length)]} ${l[Math.floor(hash(f.id, 9, 4) * l.length)]}`;
}

// ------------------------------------------------------------ crear

// El país: una T por región (casi todas las funciones reciben una T) y una sola caja de plata y acciones para todas.
// `oc`: función que devuelve la Ocupacion viva (en pantalla es la de la vista, que se rehace al cambiar de calidad).
export function crearPais({ w, oc, map }) {
  const caja = { quedan: ACCIONES, fondo: FONDO0 }, fijas = { obras: new Map(), casas: new Map(), lotes: new Set() };
  const Q = { w, oc, map, caja, fijas, regiones: new Map(), hist: [], suma: 0 };
  for (const [k, region] of w.regions.entries()) Q.regiones.set(region.id, crearToque({ w, oc, map, caja, fijas, region, k }));
  Q.hist.push(apoyoPais(Q));
  return Q;
}
export const regionDe = (Q, tile) => Q.regiones.get(tile?.region) ?? null;
const peso = (Q, T) => T.region.lf / suma(Q.w.regions.map((r) => r.lf));   // cada región pesa por su gente
export const apoyoPais = (Q) => suma([...Q.regiones.values()].map((T) => peso(Q, T) * apoyo(T)));
export const aportePais = (Q) => APORTE + suma([...Q.regiones.values()].map((T) => aporte(T).total));

function crearToque({ w, oc, map, caja, fijas, region, k }) {
  const T = {
    w, oc, map, region, caja, fijas, rng: makeRng(w.seed * 6007 + 29 + 101 * k), humor: 0,
    barrios: new Map(), obras: [], topes: new Map(), creditos: [], vias: new Map(), familias: [], hist: [],
  };
  for (const h of oc().houses) if (h.region === region.id) nuevoBarrio(T, h.tile, h.informal);
  T.agua0 = [...T.barrios.values()].filter((b) => b.agua).length;
  T.familias = crearFamilias(T);
  for (const f of T.familias) { f.animo = f.animo0 = metaAnimo(T, f); f.pedido = elegirPedido(T, f); }
  T.hist.push(foto(T));
  return T;
}
export function mundo({ seed = 1, policy = {} } = {}) { return createWorld({ seed, policy: { ...DEFAULT_POLICY, focus: {}, ...policy } }); }

function nuevoBarrio(T, tile, informal) {
  // Las casas de material ya tienen agua, títulos y calle; `partes0` es de dónde partió el barrio: lo que suba de ahí es obra de quien juega.
  const b = { tile, informal, agua: !informal, titulos: informal ? null : -1, calles: !informal, arreglado: false };
  T.barrios.set(tile.idx, b);
  T.fijas.casas.set(tile.idx, b);
  b.partes0 = puntos(T, b);
  return b;
}

// ------------------------------------------------------------ el terreno

const dist = (a, b) => Math.hypot(a.i - b.i, a.j - b.j);
const lista = (T) => T.obras.filter((o) => o.listaEn <= T.w.t);
export const cerca = (T, tile, tipo) => lista(T).some((o) => o.tipo === tipo && dist(o.tile, tile) <= OBRAS[tipo].radio);
export const tieneAgua = (T, b) => b.agua || cerca(T, b.tile, 'acueducto');
const empresas = (T) => T.w.firms.filter((f) => f.region === T.region.idx);
export const baldosaDe = (T, f) => T.oc().slots.get(f.id)?.tile ?? null;

// Qué hay en una baldosa: { tipo: 'empresa', f } | { tipo: 'barrio', b } | { tipo: 'obra', o } | { tipo: 'lote' }.
export function queHay(T, tile) {
  if (tile?.region !== T.region.id) return null;
  const o = T.obras.find((x) => x.tile.idx === tile.idx);
  if (o) return { tipo: 'obra', tile, o };
  const b = T.barrios.get(tile.idx);
  if (b) return { tipo: 'barrio', tile, b };
  if (T.fijas.lotes.has(tile.idx)) return { tipo: 'lote', tile };   // recién comprado: el edificio puede estar todavía cayendo
  for (const [id, s] of T.oc().slots) {
    if (s.tile.idx !== tile.idx) continue;
    const f = T.w.firms.find((x) => x.id === id);
    return f ? { tipo: 'empresa', tile, f } : null;   // cerrando: el edificio todavía se está yendo
  }
  return { tipo: 'lote', tile };
}
export function lotesLibres(T) {
  const hay = new Set([...T.barrios.keys(), ...T.obras.map((o) => o.tile.idx)]);
  for (const s of T.oc().slots.values()) hay.add(s.tile.idx);
  return T.map.byRegion[T.region.id].filter((t) => !hay.has(t.idx) || T.fijas.lotes.has(t.idx));
}

// A quién alcanza una obra si se pone en esa baldosa.
export function alcance(T, tipo, tile) {
  const R = OBRAS[tipo].radio;
  return {
    barrios: [...T.barrios.values()].filter((b) => dist(b.tile, tile) <= R),
    negocios: empresas(T).filter((f) => { const t = baldosaDe(T, f); return t && dist(t, tile) <= R; }),
    baldosas: T.map.byRegion[T.region.id].filter((t) => dist(t, tile) <= R),
  };
}

// ------------------------------------------------------------ cómo va cada cosa

function partesDe(T, b) {
  return [
    ['Agua limpia', 14, tieneAgua(T, b)], ['Casas arregladas', 10, !b.informal], ['Títulos de propiedad', 6, b.titulos != null], ['Calles pavimentadas', 6, b.calles],
    ['Colegio cerca', 9, cerca(T, b.tile, 'colegio')], ['Hospital cerca', 9, cerca(T, b.tile, 'hospital')], ['Policía cerca', 7, cerca(T, b.tile, 'policia')], ['Parque al lado', 6, cerca(T, b.tile, 'parque')],
  ];
}
const puntos = (T, b) => suma(partesDe(T, b).map(([, n, si]) => (si ? n : 0)));
// Vida de un barrio, de 0 a 100, y de dónde sale (la ficha muestra las partes).
export function vida(T, b) {
  const r = T.region, crimen = Math.max(-0.5, r.crime / r.crimeBase - 1), pol = cerca(T, b.tile, 'policia'), partes = partesDe(T, b);
  const v = 34 + suma(partes.map(([, n, si]) => (si ? n : 0))) - 90 * (r.u - r.u0) - (pol ? 6 : 14) * crimen - 60 * r.sick;
  return { valor: clamp(v, 0, 100), partes };
}
// Cuánto mejoró la región por lo que hizo quien juega. INV: exactamente 0 si no se ha tocado nada (de eso depende que el motor no cambie).
export const mejora = (T) => suma([...T.barrios.values()].map((b) => puntos(T, b) - b.partes0)) / T.barrios.size + T.humor;
export const apoyo = (T) => clamp(suma([...T.barrios.values()].map((b) => vida(T, b).valor)) / T.barrios.size + 0.25 * (suma(T.familias.map((f) => f.animo - f.animo0)) / T.familias.length) + T.humor, 0, 100);

// En apuros: el motor cierra una empresa tras tres trimestres seguidos con pérdidas (f.lossStreak).
export const margen = (f) => (f.sales > 0 ? f.profit / f.sales : 0);
export const enApuros = (f) => f.lossStreak > 0 || margen(f) < 0.02;
export const esInformal = (f) => f.e > 0.5;

export function aporte(T) {
  const barriosAlDia = [...T.barrios.values()].filter((b) => b.arreglado).length, formales = empresas(T).filter((f) => T.topes.has(f.id) && !esInformal(f)).length;
  const cuotas = suma(T.creditos.map((c) => c.cuota)), mant = suma(lista(T).map((o) => OBRAS[o.tipo].mant));
  return { predial: 8 * barriosAlDia, negocios: 10 * formales, cuotas, mant, total: 8 * barriosAlDia + 10 * formales + cuotas - mant };
}
const foto = (T) => ({ t: T.w.t, apoyo: apoyo(T) });

// ------------------------------------------------------------ acciones

// gana: plata que entra. Cada una gasta una acción. `puede` devuelve el motivo si no se puede, o null.
export const ACCION = {
  credito: { nombre: 'Darle un crédito', icono: 'banco', costo: 160, hace: 'Compra equipos y produce más barato. Paga en 4 trimestres; si cierra antes, esa plata se pierde.' },
  tramites: { nombre: 'Quitarle trámites', icono: 'tijera', costo: 30, hace: 'Produce un poco más barato. Se hace una sola vez por negocio.' },
  inspeccionar: { nombre: 'Inspeccionar', icono: 'lupa', gana: 40, hace: 'Paga la multa y queda en regla un año. Sus costos suben: si gana poco, puede cerrar.' },
  cerrar: { nombre: 'Cerrarlo y capacitar a su gente', icono: 'cerrar', costo: 60, hace: 'Deja de perder plata. El lote queda libre y quienes trabajaban ahí consiguen empleo más fácil.' },
  formalizar: { nombre: 'Formalizarlo con apoyo', icono: 'ok', costo: 90, hace: 'Queda en regla tres años y con ayuda para que no le salga más caro. Aporta al fondo.' },
  multar: { nombre: 'Multarlo', icono: 'recibo', gana: 50, hace: 'Entra plata ya. El negocio queda golpeado y al barrio no le gusta.' },
  tolerar: { nombre: 'Dejarlo trabajar tranquilo', icono: 'aprobacion', costo: 0, hace: 'A la gente le gusta. Los negocios de al lado ven que no pasa nada y se vuelven más informales.' },
  comprar: { nombre: 'Comprar el predio', icono: 'recibo', costo: 140, hace: 'El negocio cierra y el lote queda apartado para una obra. Quienes trabajaban ahí pierden el empleo.' },
  agua: { nombre: 'Llevar agua', icono: 'globo', costo: 110, hace: 'Tubería para este barrio.' },
  titulos: { nombre: 'Dar títulos de propiedad', icono: 'politica', costo: 50, hace: 'La casa es de quien vive en ella. Con títulos y agua, en dos trimestres la gente la arregla.' },
  calles: { nombre: 'Pavimentar las calles', icono: 'via', costo: 70, hace: 'Se camina sin barro. Mejora la vida del barrio.' },
  reubicar: { nombre: 'Reubicar el barrio', icono: 'flecha', costo: 180, lugar: true, hace: 'Tú escoges el lote. Aquí queda un lote libre, pero a la gente no le gusta que la muevan.' },
  demoler: { nombre: 'Quitar la obra', icono: 'cerrar', costo: 20, hace: 'Deja de costar cada trimestre y el lote queda libre.' },
};
export function accionesDe(T, q) {
  if (!q) return [];
  if (q.tipo === 'empresa') return [...(esInformal(q.f) ? ['formalizar', 'multar', 'tolerar'] : ['tramites', 'inspeccionar']), 'credito', ...(enApuros(q.f) ? ['cerrar'] : []), ...(q.f.sector === 'servicios' || q.f.sector === 'agro' ? ['comprar'] : [])];
  if (q.tipo === 'barrio') return ['agua', 'titulos', 'calles', 'reubicar'];
  if (q.tipo === 'obra') return ['demoler'];
  return Object.keys(OBRAS);
}
const costoDe = (k) => (OBRAS[k] ?? ACCION[k]).costo ?? 0;

export function motivo(T, k, q) {
  const { b, f } = q ?? {};
  if (k === 'agua' && tieneAgua(T, b)) return 'Este barrio ya tiene agua.';
  if (k === 'titulos' && b.titulos != null) return 'Ya tienen títulos.';
  if (k === 'calles' && b.calles) return 'Las calles ya están pavimentadas.';
  if (k === 'tramites' && f.sinTramites) return 'A este negocio ya se le quitaron.';
  if (k === 'credito' && T.creditos.some((c) => c.id === f.id)) return 'Todavía está pagando el anterior.';
  if (k === 'inspeccionar' && T.topes.has(f.id)) return 'Está en regla.';
  if (k === 'tolerar' && f.tolerado) return 'Ya se le dejó tranquilo.';
  if (k === 'reubicar' && !lotesLibres(T).length) return 'No hay lotes libres en esta región. Se puede comprar un predio.';
  if (T.caja.quedan < 1) return 'Ya usaste las cinco acciones de este trimestre.';
  if (costoDe(k) > T.caja.fondo) return `Faltan ${Math.ceil(costoDe(k) - T.caja.fondo)} mil millones en el fondo.`;
  return null;
}

// Pasa plata del fondo al presupuesto del país: el motor la cobra como fracción del PIB del trimestre.
function pagar(T, x) {
  T.caja.fondo -= x;
  T.w.settlement += x / ((T.w.hist.at(-1).gdp * 1000) / 4);
}
const bajarCosto = (f, k) => { f.A *= 1 + k; };

// Hace la acción. `destino`: baldosa para reubicar. Devuelve { ok, texto, flota: [{ tile, texto, bueno }] } o { ok: false, texto }.
export function hacer(T, k, tile, destino = null) {
  const q = queHay(T, tile), no = !q || !accionesDe(T, q).includes(k) ? 'Aquí no se puede hacer eso.' : motivo(T, k, q);
  if (no) return { ok: false, texto: no };
  if (ACCION[k]?.lugar && queHay(T, destino)?.tipo !== 'lote') return { ok: false, texto: 'Tiene que ser un lote libre de la misma región.' };
  const { b, f } = q, antes = b ? vida(T, b).valor : 0, flota = [];
  let texto;
  T.caja.quedan--;
  if (costoDe(k)) pagar(T, costoDe(k));
  if (ACCION[k]?.gana) pagar(T, -ACCION[k].gana);
  const di = (t, bueno = true, en = tile) => flota.push({ tile: en, texto: t, bueno });
  if (OBRAS[k]) {
    const o = { tipo: k, tile, desde: T.w.t, listaEn: T.w.t + OBRAS[k].tarda };
    T.obras.push(o); T.fijas.obras.set(tile.idx, o); T.fijas.lotes.delete(tile.idx);
    texto = `Empieza la obra: ${OBRAS[k].nombre.toLowerCase()}. Queda lista en ${OBRAS[k].tarda === 1 ? 'un trimestre' : `${OBRAS[k].tarda} trimestres`}.`;
    di('En obra');
  } else if (k === 'credito') {
    bajarCosto(f, 0.07); f.lossStreak = 0; f.piHat = Math.max(f.piHat, 0.03 * f.sales);
    T.creditos.push({ id: f.id, nombre: nombreDe(f), cuota: 44, quedan: 4 });
    texto = `${nombreDe(f)} recibe el crédito y compra equipos.`; di('Produce más barato');
  } else if (k === 'tramites') {
    bajarCosto(f, 0.03); f.sinTramites = true; texto = `${nombreDe(f)} gasta menos en papeles.`; di('Menos papeles');
  } else if (k === 'inspeccionar') {
    T.topes.set(f.id, { max: 0.15, hasta: T.w.t + 4 }); f.e = Math.min(f.e, 0.15); T.humor -= 1; texto = `${nombreDe(f)} paga la multa y queda en regla.`; di('En regla');
  } else if (k === 'formalizar') {
    T.topes.set(f.id, { max: 0.2, hasta: T.w.t + 12 }); f.e = Math.min(f.e, 0.2); bajarCosto(f, 0.05); texto = `${nombreDe(f)} ya paga seguridad social y aporta al fondo.`; di('Formal');
  } else if (k === 'multar') {
    f.A *= 0.97; T.humor -= 3; texto = `${nombreDe(f)} paga la multa. En el barrio no gustó.`; di('Multado', false);
  } else if (k === 'tolerar') {
    f.tolerado = true; T.humor += 2;
    const al = empresas(T).filter((x) => x !== f && baldosaDe(T, x) && dist(baldosaDe(T, x), tile) <= 1.5 && !T.topes.has(x.id));
    for (const x of al) { x.e = clamp(x.e + 0.08, 0, 0.85); di('Más informal', false, baldosaDe(T, x)); }
    texto = `${nombreDe(f)} sigue como está y la gente lo agradece.`; di('Tranquilo');
  } else if (k === 'cerrar') {
    T.w.firms = T.w.firms.filter((x) => x !== f); T.capacitados = T.w.t + 4; texto = `${nombreDe(f)} cierra. Su gente entra a capacitarse.`; di('Cerrado', false);
  } else if (k === 'comprar') {
    T.w.firms = T.w.firms.filter((x) => x !== f); T.fijas.lotes.add(tile.idx); T.humor -= 1; texto = `${nombreDe(f)} vende el predio. El lote queda libre.`; di('Lote libre');
  } else if (k === 'agua') { b.agua = true; texto = 'El barrio ya tiene agua limpia.'; }
  else if (k === 'titulos') { b.titulos = T.w.t; texto = 'Las familias del barrio reciben los títulos de sus casas.'; }
  else if (k === 'calles') { b.calles = true; texto = 'Las calles del barrio quedan pavimentadas.'; }
  else if (k === 'reubicar') {
    T.barrios.delete(tile.idx); T.fijas.casas.delete(tile.idx);
    Object.assign(b, { tile: destino, agua: false, calles: false });
    T.barrios.set(destino.idx, b); T.fijas.casas.set(destino.idx, b); T.fijas.lotes.delete(destino.idx);
    T.humor -= 4;
    for (const x of T.familias) if (x.barrio === b) { x.bono -= 12; contar(T, x, 'Los movieron de barrio. Dejaron atrás a los vecinos de siempre.', false); }
    texto = 'El barrio se muda al lote nuevo.'; di('Barrio nuevo', true, destino);
  } else if (k === 'demoler') {
    T.obras = T.obras.filter((o) => o !== q.o); T.fijas.obras.delete(tile.idx); texto = `Se quita la obra: ${OBRAS[q.o.tipo].nombre.toLowerCase()}.`; di('Lote libre');
  }
  if (b && k !== 'reubicar') di(`+${Math.round(vida(T, b).valor - antes)} vida`);
  T.w.log('social', `${T.region.name}: ${texto}`);
  revisarPedidos(T);
  return { ok: true, texto, flota };
}

// ------------------------------------------------------------ el trimestre

export function trimestre(Q) {
  const w = Q.w, R = [...Q.regiones.values()], antes = R.map((T) => new Map([...T.barrios].map(([i, b]) => [i, vida(T, b).valor])));
  // Va ANTES de step: el motor decide las elecciones adentro, con la aprobación que calcula a partir de esta.
  const x = AFECTO * suma(R.map((T) => peso(Q, T) * mejora(T)));
  w.macro.approval += x; Q.suma = 0.75 * (Q.suma + x);
  step(w);
  Q.caja.fondo += APORTE;
  const flota = [], avisos = [];
  R.forEach((T, k) => { const s = pasarRegion(T, antes[k]); flota.push(...s.flota); avisos.push(...s.avisos); });
  Q.caja.quedan = ACCIONES;
  Q.hist.push(apoyoPais(Q));
  return { flota, avisos };
}
function pasarRegion(T, antes) {
  const w = T.w, r = T.region, flota = [], avisos = [];
  const vivas = new Map(w.firms.map((f) => [f.id, f]));
  // Empresas en regla: el motor las devuelve hacia su informalidad de siempre; el tope las sostiene mientras dura.
  for (const [id, z] of T.topes) {
    const f = vivas.get(id);
    if (!f || w.t > z.hasta) { T.topes.delete(id); continue; }
    f.e = Math.min(f.e, z.max);
  }
  T.creditos = T.creditos.filter((c) => {
    if (!vivas.has(c.id)) { avisos.push(`${c.nombre} cerró sin terminar de pagar el crédito.`); return false; }
    return c.quedan > 0;
  });
  const plata = aporte(T);
  T.caja.fondo += plata.total;
  // El aporte fijo se le cobra al país cuando se gasta (pagar); aquí va solo lo que sale por mantener obras y lo que entra de aquí.
  const neto = plata.mant - plata.predial - plata.negocios - plata.cuotas;
  if (neto) w.settlement += neto / ((w.hist.at(-1).gdp * 1000) / 4);
  for (const c of T.creditos) c.quedan--;
  for (const o of T.obras) if (o.listaEn === w.t) { avisos.push(OBRAS[o.tipo].lista); flota.push({ tile: o.tile, texto: 'Obra lista', bueno: true }); }
  efectosDeObras(T, r);
  for (const b of T.barrios.values()) if (b.informal && b.titulos != null && tieneAgua(T, b) && w.t - b.titulos >= 2) { b.informal = false; b.arreglado = true; avisos.push('Un barrio con títulos y agua arregló sus casas.'); }
  T.humor *= 0.8;
  for (const f of T.familias) vivir(T, f, vivas);
  revisarPedidos(T);
  for (const [i, b] of T.barrios) { const d = vida(T, b).valor - (antes.get(i) ?? 0); if (antes.has(i) && Math.abs(d) >= 4) flota.push({ tile: b.tile, texto: `${d > 0 ? '+' : '−'}${Math.round(Math.abs(d))} vida`, bueno: d > 0 }); }
  T.hist.push(foto(T));
  for (const a of avisos) w.log('social', `${T.region.name}: ${a}`);
  return { flota, avisos };
}

// Las obras corren hacia arriba lo que la región sostiene. INV: suma a la misma velocidad del motor (P.*Speed), así el tope es base + bono y
// no crece sin fin. TRAMPA: no se toca r.health0 ni r.sec0: el motor divide por ellos y el bono se anularía solo.
function efectosDeObras(T, r) {
  const L = lista(T), B = [...T.barrios.values()], E = empresas(T);
  const agua = Math.max(0, B.filter((b) => tieneAgua(T, b)).length - T.agua0) / B.length;   // solo el agua que llevó quien juega
  if (!L.length && !agua) return;
  const deBarrios = (k) => B.filter((b) => cerca(T, b.tile, k)).length / B.length;
  const conVia = E.filter((f) => { const t = baldosaDe(T, f); return t && cerca(T, t, 'via'); });
  r.health += P.healthSpeed * (0.35 * deBarrios('hospital') + 0.15 * agua);
  r.hc += P.hcSpeed * 0.2 * deBarrios('colegio');
  r.sec += P.secSpeed * 0.2 * deBarrios('policia');
  if (E.length) r.infra += P.infraSpeed * 0.2 * (conVia.length / E.length);
  for (const f of conVia) if (!T.vias.has(f.id)) { T.vias.set(f.id, true); bajarCosto(f, 0.04); }
}

// ------------------------------------------------------------ las familias

// Dos familias por región. La primera vive de vender en la calle y tiene hijos; en la segunda, uno trabaja en un negocio del mapa y cuida a su mamá.
const GENTE = {
  caribe: [{ nombre: 'Yadira Pertuz', hijo: 'Breiner', quienes: 'Vive con su hijo Breiner, de 8 años.', oficio: 'Vende fritos en la playa', orden: ['agua', 'titulos', 'colegio', 'policia', 'parque'] }, { nombre: 'Los Epiayú', cabeza: 'Jairo', mayor: 'Remedios', edad: 69, viaje: 'en moto', orden: ['agua', 'hospital', 'calles', 'titulos', 'policia'] }],
  antioquia: [{ nombre: 'Marta Zapata', hijo: 'Salomé', quienes: 'Vive con su hija Salomé, de 10 años.', oficio: 'Vende arepas en la esquina', orden: ['policia', 'agua', 'colegio', 'titulos', 'parque'] }, { nombre: 'Los Giraldo', cabeza: 'Óscar', mayor: 'Amparo', edad: 74, viaje: 'en chiva', orden: ['calles', 'hospital', 'agua', 'titulos', 'policia'] }],
  andina: [{ nombre: 'Sandra Cárdenas', hijo: 'Nicolás', quienes: 'Vive con su hijo Nicolás, de 7 años.', oficio: 'Vende tintos y empanadas', orden: ['colegio', 'agua', 'policia', 'parque', 'titulos'] }, { nombre: 'Los Rojas', cabeza: 'Diego', mayor: 'Blanca', edad: 78, viaje: 'en dos buses', orden: ['policia', 'agua', 'hospital', 'calles', 'titulos'] }],
  santanderes: [{ nombre: 'Luz Dary Carreño', hijo: 'Valentina', quienes: 'Vive con su hija Valentina, de 11 años.', oficio: 'Vende obleas en el parque', orden: ['titulos', 'agua', 'parque', 'colegio', 'policia'] }, { nombre: 'Los Suárez', cabeza: 'Édgar', mayor: 'Ofelia', edad: 73, viaje: 'en bus por la montaña', orden: ['hospital', 'calles', 'agua', 'titulos', 'policia'] }],
  pacifico: [{ nombre: 'Rosa Mosquera', hijo: 'Kevin', quienes: 'Vive con su hijo Kevin, de 9 años.', oficio: 'Vende comida en la calle', orden: ['agua', 'colegio', 'policia', 'titulos', 'parque'] }, { nombre: 'Los Angulo', cabeza: 'Wilmer', mayor: 'Carmen', edad: 71, viaje: 'en lancha', orden: ['hospital', 'agua', 'calles', 'titulos', 'policia'] }],
  llanos: [{ nombre: 'Nubia Cuéllar', hijo: 'Esteban', quienes: 'Vive con su hijo Esteban, de 9 años.', oficio: 'Vende pescado en el puerto', orden: ['colegio', 'agua', 'titulos', 'parque', 'policia'] }, { nombre: 'Los Tovar', cabeza: 'Freddy', mayor: 'Elisa', edad: 70, viaje: 'en lancha por el río', orden: ['agua', 'hospital', 'titulos', 'calles', 'policia'] }],
};
function crearFamilias(T) {
  const todos = [...T.barrios.values()].sort((a, b) => a.tile.dist - b.tile.dist), ranchos = todos.filter((b) => b.informal), B = ranchos.length > 1 ? ranchos : todos;
  const emp = empresas(T).filter((f) => baldosaDe(T, f)).sort((a, b) => margen(a) - margen(b));   // trabaja en el negocio que menos gana: hay algo que cuidar
  return GENTE[T.region.id].map((g, k) => ({
    ...g, id: `${T.region.id}${k}`, corto: k ? g.nombre : g.nombre.replace(/ \S+$/, ''), base: k ? 1500 : 1100, trabajo: k ? emp[0]?.id ?? null : null,
    quienes: g.quienes ?? `${g.cabeza} y su mamá ${g.mayor}, de ${g.edad} años.`, barrio: B[Math.floor(B.length * (k ? 0.8 : 0.35))],
    animo: 50, animo0: 50, bono: 0, golpe: 0, espera: 0, pedido: null, cumplidos: 0, historia: [],
  }));
}
export const empresaDe = (T, f) => (f.trabajo == null ? null : T.w.firms.find((x) => x.id === f.trabajo) ?? null);
export const oficioDe = (T, f) => { if (f.hijo) return f.oficio; const e = empresaDe(T, f); return e ? `${f.cabeza} trabaja en ${nombreDe(e)}` : `${f.cabeza} está sin empleo y se rebusca`; };

// Ingreso del hogar al mes, en miles de pesos. Quien vende en la calle vive de lo que la gente compra (IVA, demanda, crimen); la otra familia, de un salario.
export function ingreso(T, f) {
  const r = T.region, m = T.w.macro;
  if (f.hijo) return f.base * r.d ** 1.5 * (1.19 / (1 + T.w.policy.vat)) ** 3 * (1 - 0.2 * Math.max(-0.5, r.crime / r.crimeBase - 1)) * (cerca(T, f.barrio.tile, 'via') ? 1.08 : 1) * (1 - f.golpe);
  const e = empresaDe(T, f);
  return e ? f.base * m.realWage * (esInformal(e) ? 0.9 : 1.1) * (1 - f.golpe) : 600 * r.d * (1 - f.golpe);
}
const metaAnimo = (T, f) => clamp(48 + 0.7 * (vida(T, f.barrio).valor - 34) + 55 * clamp(ingreso(T, f) / f.base - 1, -0.6, 0.6) + f.bono, 0, 100);

// `texto(f)`: cómo lo pide cada familia (f.hijo: vende en la calle; f.cabeza y f.mayor: la otra).
const PEDIDO = {
  agua: { texto: (f) => (f.hijo ? 'Que llegue agua limpia al barrio. Hoy la compra en carrotanque.' : `Agua limpia para la casa: ${f.mayor} no puede cargar baldes.`), listo: (T, f) => tieneAgua(T, f.barrio), gracias: () => 'Ya abren la llave y sale agua.' },
  colegio: { texto: (f) => `Un colegio cerca. ${f.hijo} camina más de una hora para llegar.`, listo: (T, f) => cerca(T, f.barrio.tile, 'colegio'), gracias: (f) => `${f.hijo} estudia a pocas cuadras de la casa.` },
  hospital: { texto: (f) => `Un hospital cerca. A ${f.mayor} la llevan ${f.viaje} cuando se enferma.`, listo: (T, f) => cerca(T, f.barrio.tile, 'hospital'), gracias: (f) => `A ${f.mayor} la atienden cerca de la casa.` },
  policia: { texto: (f) => (f.hijo ? 'Policía cerca: la han robado dos veces este año.' : `Policía cerca: ${f.cabeza} llega de noche y le da miedo.`), listo: (T, f) => cerca(T, f.barrio.tile, 'policia'), gracias: () => 'Vuelven a salir de noche.' },
  titulos: { texto: (f) => (f.hijo ? 'El título de la casa donde ha vivido siempre.' : `El título de la casa: la construyó el papá de ${f.cabeza}.`), listo: (T, f) => f.barrio.titulos != null, gracias: () => 'La casa ya es de ellos, con papeles.' },
  calles: { texto: (f) => `Pavimentar la calle: con lluvia ${f.mayor} no puede salir.`, listo: (T, f) => f.barrio.calles, gracias: (f) => `${f.mayor} vuelve a salir a caminar.` },
  parque: { texto: (f) => `Un parque al lado, para que ${f.hijo} juegue.`, listo: (T, f) => cerca(T, f.barrio.tile, 'parque'), gracias: (f) => `${f.hijo} pasa las tardes en el parque.` },
  iva: { texto: () => 'Que baje el IVA: la gente compra menos en la calle.', listo: (T) => T.w.policy.vat <= 0.19, gracias: () => 'Con el IVA más bajo volvió la clientela.' },
  empresa: { texto: (f) => `Que no cierre el negocio donde trabaja ${f.cabeza}.`, listo: (T, f) => { const e = empresaDe(T, f); return !!e && !enApuros(e); }, gracias: (f) => `El negocio de ${f.cabeza} salió del apuro.` },
  empleo: { texto: (f) => `Trabajo para ${f.cabeza}. Consigue más fácil si hay menos desempleo o si se capacita.`, listo: (T, f) => !!empresaDe(T, f), gracias: (f) => `${f.cabeza} volvió a tener salario.` },
};
export const textoPedido = (f) => (f.pedido ? PEDIDO[f.pedido.k].texto(f) : null);
function elegirPedido(T, f) {
  const urge = f.hijo ? (T.w.policy.vat > 0.205 ? ['iva'] : []) : !empresaDe(T, f) ? ['empleo'] : empresaDe(T, f).lossStreak > 0 ? ['empresa'] : [];
  const k = [...urge, ...f.orden].find((x) => !PEDIDO[x].listo(T, f));
  return k ? { k, desde: T.w.t } : null;
}
const contar = (T, f, texto, bueno = true) => f.historia.unshift({ t: T.w.t, texto, bueno });

// Se llama al hacer algo y al pasar el trimestre: un pedido cumplido se agradece y sale el siguiente.
function revisarPedidos(T) {
  for (const f of T.familias) {
    const p = f.pedido;
    if (p && PEDIDO[p.k].listo(T, f)) {
      contar(T, f, PEDIDO[p.k].gracias(f)); f.bono = clamp(f.bono + 10, -30, 30); f.cumplidos++;
      f.animo = clamp(f.animo + 6, 0, 100);
      f.pedido = elegirPedido(T, f);
    } else if (!p) f.pedido = elegirPedido(T, f);
    else if (p.k === 'empresa' && !empresaDe(T, f)) f.pedido = elegirPedido(T, f);
  }
}

function vivir(T, f, vivas) {
  const r = T.region, rng = T.rng;
  f.golpe = 0;
  // INV: siempre los mismos tres números por familia y trimestre, se usen o no: así una acción no cambia la suerte de lo demás.
  const a = rng.next(), b = rng.next(), c = rng.next();
  if (f.trabajo != null && !vivas.has(f.trabajo)) { f.trabajo = null; contar(T, f, `Cerró el negocio donde trabajaba ${f.cabeza}.`, false); }
  else if (f.cabeza && f.trabajo == null && a < clamp(0.45 - 1.6 * r.u + (T.capacitados >= T.w.t ? 0.35 : 0), 0.05, 0.9)) {
    const E = empresas(T).filter((x) => baldosaDe(T, x) && !enApuros(x));
    if (E.length) { const e = E[Math.floor(b * E.length)]; f.trabajo = e.id; contar(T, f, `${f.cabeza} consiguió trabajo en ${nombreDe(e)}.`); }
  }
  const riesgo = (tieneAgua(T, f.barrio) ? 0.03 : 0.14) + 2 * r.sick, atiende = cerca(T, f.barrio.tile, 'hospital');
  if (c < riesgo) {
    f.golpe = atiende ? 0.04 : 0.2;
    contar(T, f, `${f.hijo ?? f.mayor} se enfermó${tieneAgua(T, f.barrio) ? '' : ' por el agua'}. ${atiende ? 'El hospital queda cerca y no perdieron días de trabajo.' : 'Perdieron días de trabajo buscando médico.'}`, atiende);
  }
  const p = f.pedido;
  if (p && T.w.t - p.desde === 6) { f.bono = clamp(f.bono - 8, -30, 30); contar(T, f, 'Siguen esperando lo que pidieron.', false); }
  f.bono *= 0.97;
  // Lo urgente (el IVA, el negocio en pérdidas, el desempleo) pasa adelante de lo demás.
  const n = elegirPedido(T, f);
  if (p && n && ['iva', 'empresa', 'empleo'].includes(n.k) && n.k !== p.k) f.pedido = n;
  f.animo += 0.4 * (metaAnimo(T, f) - f.animo);
}
export const votaria = (f) => f.animo >= 50;
export const sectorDe = (f) => SECTORS[f.sector].name;
