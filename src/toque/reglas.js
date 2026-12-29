// En el terreno: cada edificio del país se toca, se construye en los lotes y en cada región viven dos familias con nombre.
// Reglas sin DOM: las usan la pantalla (toque.js) y la prueba (tools/toque.prueba.js).
// INV: sin acciones y sin fenómenos (crearPais con fenomenos: false), el país es el mismo del motor solo, cifra por cifra: aquí nada consume w.rng (azar propio T.rng) ni cambia nada de w
//      hasta que se toque algo. Lo mira la primera prueba.
// INV: una baldosa entera es solo para obras grandes (OBRAS) y gasta acciones; lo pequeño va por dentro (interior.js, hacerDentro) y solo gasta plata.
// INV: la plata sale de w.settlement (pago único que el motor cobra en el trimestre siguiente); solo se le pasa lo que se gasta.
// INV: los barrios, las obras y las casas de las familias tienen baldosa fija (T.fijas → Ocupacion.fijas): ninguna empresa nueva las tapa.
import { createWorld, firmCost, step } from '../model.js';
import { DEFAULT_POLICY, P, SECTORS, SPEND_KEYS } from '../config.js';
import { makeRng } from '../rng.js';
import { hash } from '../game/map.js';
import { TIPOS, tipoDe } from '../game/tipos.js';
import { CLIMA } from '../game/clima.js';
import { Ocupacion } from '../game/ocupacion.js';
import { sembrar } from '../game/campo.js';
import { HITOS } from '../game/hitos.js';
import { EN_CAMPO, accionesDelCampo, aporteDelCampo, hacerEnCampo, limpio, motivoDelCampo, pasarCampo, puntosDelCampo } from './campo.js';
import { sortearDilema } from './dilemas.js';
import { FENOMENOS, deRegion, sortear } from './fenomenos.js';
import { EN_PUESTO, condiciones, crearNegocio, contratar, cuadrar, logro, puestosDe, rendimiento, renovar, tope } from './negocios.js';
import { APELLIDOS, CHICAS, cambio, camino, completar, conRed, crearInterior, ponerObra, porQueNo, posDe, quitarObra, vacio } from './interior.js';

export const ACCIONES = 5, FONDO0 = 1200, APORTE = 450;   // plata en miles de millones de pesos
// Lo más que guarda el fondo. Sin esto, no hacer nada tres años y gastarlo todo en el cuarto ganaba la mitad de las partidas; a quien gobierna desde el comienzo no le cambia el resultado.
export const TOPE_FONDO = 2000;
export const META = 0.4;   // la aprobación con la que se gana (game.js, checkElection)
// Lo que le quita al fondo, cada trimestre, subir un punto del PIB cualquier gasto del Presupuesto. Sin esto, con una sola barra (policía, subsidios, salud) se ganaba sin tocar el mapa.
export const PRECIO = 900;
// Lo que le quita al fondo, cada trimestre, mover los trámites una décima (ley `regulation`, de 0 a 1), para cualquier lado: ponerlos pide más funcionarios y quitarlos, oficinas y sistemas que hagan lo mismo.
// Sin esto, bajarlos a cero sumaba 13 puntos gratis y se ganaba sin tocar el mapa. Con este precio el fondo entero alcanza para unas dos décimas y media: con 150 todavía se ganaba solo con eso, y con 250 no servía ni un recorte pequeño.
export const TRAMITES = 200;
// Lo que le quita al fondo, cada trimestre, cada punto de IVA que se baja (lo que deja de entrar: 0,42 % del PIB por punto, a PRECIO) y cada punto que se mueve el arancel, para cualquier lado (bajarlo quita
// recaudo; subirlo pide aduanas y control). Sin esto, el IVA en cero y el arancel al máximo en los dos últimos trimestres sumaban 15 puntos gratis. INV: subir el IVA no da plata al fondo, como recortar un gasto.
export const IVA = 400, ARANCEL = 150;
// Lo que suma a la aprobación nacional cada trimestre, por punto de mejora de vida que hizo quien juega. El motor guarda el 75 % de la aprobación
// anterior: sostenida, una mejora de 10 puntos en todo el país termina sumando 3 × 10 × AFECTO.
const AFECTO = 0.0016;
// Lo que suma cada trimestre, por punto de agradecimiento promedio de las doce familias (f.mio: 10 por cada pedido cumplido, 20 como mucho). Con un pedido cumplido en cada familia son
// unos 4 puntos; con dos, unos 9: más que cualquier decisión suelta.
const VOTO = 0.0015;
// Lo que se decide en un dilema trae su huella en puntos de aprobación (`voto`, en dilemas.js). Se borra 10 % cada trimestre; con el 75 % que guarda el motor, HUELLA hace que llegue a `voto` en un año.
const OLVIDO = 0.9, HUELLA = 0.01 / 1.77;
// Lo que quita a la aprobación nacional, cada trimestre, una casa dañada que sigue sin reparar.
const PESAR = 0.0003, SOLOS = 6;   // SOLOS: trimestres que tarda una familia (o un negocio) en reparar sin ayuda
const RURAL = 0.0003, PUEBLO = 0.25;   // por cada punto del campo (toque/campo.js: asistir una finca vale 1): lo que suma a la aprobación nacional cada trimestre y al apoyo de la región
const HITO = 4;   // edificios propios: hasta dónde sirven, en baldosas (con 3, algunos no alcanzaban ningún barrio)
// El clima. Cada grado que la región se aleja de TEMPLADO suma GRADO puntos a lo que más se necesita ahí: con calor, el agua y la sombra de un parque; con frío, una casa arreglada.
// Cada punto de humedad sobre HUMEDO le suma PUDRE a la probabilidad de que una casa sin arreglar se dañe en el trimestre: 2 % en el Pacífico, 0 en Antioquia.
// Medido en 12 partidas (6 mundos), contra lo mismo sin clima: no hacer nada, −4 puntos; jugar solo negocios, o llevar agua sin atender las casas, −2; reparándolas o arreglándolas, de 0 a +1.
const TEMPLADO = 22, GRADO = 1, HUMEDO = 75, PUDRE = 0.0015;
// Barrios por región, como mucho. TRAMPA: con más, cada acción mejora una parte menor de la región y hay más casas que se dañan: con 26, no hacer nada bajaba de 35 a 30 %
// y jugar solo barrios, de 46 a 40 %. Con los 41 que caben en la Andina, además, no quedaba allí un lote libre.
const BARRIOS = 14;
const TRABAJO = 0.5;   // puntos de apoyo por cada punto que mejoran las condiciones de todos los puestos de la región
const suma = (a) => a.reduce((s, x) => s + x, 0);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// radio: en baldosas, entre centros (con 3, un hospital o una estación alcanzaban la mitad de los barrios de su región, y la vía ni eso). mant: lo que cuesta sostenerla cada trimestre. tarda: trimestres en obra.
export const OBRAS = {
  hospital:  { nombre: 'Hospital', lista: 'Queda listo el hospital.', icono: 'salud', costo: 600, mant: 30, tarda: 2, radio: 5, hace: 'Atiende a los barrios cercanos: menos enfermos y mejor vida.' },
  via:       { nombre: 'Vía', lista: 'Queda lista la vía.', icono: 'via', costo: 260, mant: 5, tarda: 1, radio: 5, hace: 'Conecta a los barrios cercanos con la ciudad, y a los negocios les cuesta menos producir y vender.' },
  acueducto: { nombre: 'Acueducto', lista: 'Queda listo el acueducto.', icono: 'globo', costo: 450, mant: 12, tarda: 2, radio: 5, hace: 'Da agua a toda hora en los barrios cercanos y pone pilas donde no hay tubería: media agua para cada casa. Ahí la tubería sale a la quinta parte.' },
  estacion:  { nombre: 'Estación', lista: 'Queda lista la estación: la línea ya para ahí.', icono: 'bus', costo: 300, mant: 14, tarda: 1, radio: 5, hace: 'Suma una parada al transporte público: los barrios cercanos llegan antes al trabajo y al estudio. Con dos en la región sirve el doble.' },
};
// Lo que se puede hacer en un edificio propio de la ciudad, según lo que da (game/hitos.js). Una sola vez cada uno.
const EN_HITO = {
  abrir:    { da: 'parque', nombre: 'Abrirlo a los barrios', icono: 'ok', costo: 140, hace: 'Entrada libre y programas toda la semana: los barrios cercanos lo usan como parque.' },
  ensenar:  { da: 'colegio', nombre: 'Abrirlo a los barrios', icono: 'educacion', costo: 180, hace: 'Cursos y tareas por la tarde: a los barrios cercanos les sirve como una escuela.' },
  ampliar:  { da: 'negocios', nombre: 'Ampliarlo', icono: 'contenedor', costo: 220, hace: 'Los negocios de toda la región venden por fuera y les cuesta menos producir.' },
  resguardo: { da: 'selva', nombre: 'Apoyar al resguardo', icono: 'politica', costo: 90, hace: 'Su guardia cuida la selva: a tres baldosas no entran la coca ni la minería ilegal.' },
};

// Nombres de negocios: tipo del sector + nombre propio de la región (comercio, industria y tecnología usan `calle`; agro y minería, `campo`).
export { TIPOS, tipoDe };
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
  const l = PROPIOS[IDS[f.region]][f.sector === 'agro' || f.sector === 'mineria' ? 'campo' : 'calle'];
  return `${tipoDe(f)} ${l[Math.floor(hash(f.id, 9, 4) * l.length)]}`;
}

// ------------------------------------------------------------ crear

// El país: una T por región (casi todas las funciones reciben una T) y una sola caja de plata y acciones para todas.
// `fenomenos`: la semilla de los fenómenos naturales y de las familias (la pantalla manda una distinta en cada partida); true = la del mundo, false = sin fenómenos.
// `oc`: función que devuelve la Ocupacion viva (en pantalla es la de la vista, que se rehace al cambiar de calidad).
export function crearPais({ w, oc, map, fenomenos = true }) {
  const caja = { quedan: ACCIONES, fondo: FONDO0 }, fijas = { obras: new Map(), casas: new Map(), lotes: new Set(), dentro: new Map(), campo: new Map(), hitos: new Map(HITOS.map((h) => { const tile = map.at(h.i, h.j); return [tile.idx, { ...h, tile, abierto: false }]; })) };
  const Q = { w, oc, map, caja, fijas, regiones: new Map(), hist: [] }, semilla = fenomenos === true ? w.seed : fenomenos;
  for (const [idx, { tile, uso }] of sembrar(map)) fijas.campo.set(idx, { tile, uso, uso0: uso, asistido: false, vacuna: -1, agua: false, regalias: -1, guarda: false, nueva: 0, vuelve: null, obra: null });
  for (const [k, region] of w.regions.entries()) Q.regiones.set(region.id, crearToque({ w, oc, map, caja, fijas, region, k, semilla }));
  Q.suceso = null;   // el último fenómeno (golpear)
  Q.dilema = Q.resumen = null; Q.politica0 = { ...w.policy };
  Q.llega = {}; Q.huellas = []; Q.cuenta = new Map();   // el gasto que ya le llega a la gente (correr), lo decidido en los dilemas y los puntos de aprobación por causa (anotar)
  // El mundo de este modo siempre es el de la semilla 1: sin esto, la crisis de un vecino caería el mismo trimestre en todas las partidas. sinDecidir pasa la misma semilla.
  if (w.fr && semilla) w.fr.rng = makeRng(semilla * 6151 + 31);
  Q.azar = semilla ? { semilla, rng: makeRng(semilla * 7919 + 13), sitios: [...fijas.casas.values()].map((b) => b.tile), sin: 0 } : null;
  // El fenómeno del trimestre que viene se sortea desde ahora, para poder avisarlo. INV: el sorteo no mira nada de lo que se construye.
  Q.viene = Q.azar && sortear(Q.azar, w.t + 1);
  Q.dilemas = semilla ? { rng: makeRng(semilla * 104729 + 7), sin: 0, vistos: [] } : null;
  Q.hist.push(apoyoPais(Q));
  return Q;
}
export const regionDe = (Q, tile) => Q.regiones.get(tile?.region) ?? null;
const peso = (Q, T) => T.region.lf / suma(Q.w.regions.map((r) => r.lf));   // cada región pesa por su gente
export const apoyoPais = (Q) => suma([...Q.regiones.values()].map((T) => peso(Q, T) * apoyo(T)));
export const aportePais = (Q) => APORTE + suma([...Q.regiones.values()].map((T) => aporte(T).total)) - gastoDeMas(Q);
// Lo que se perdería al pasar el trimestre porque no cabe. INV: solo se pierde lo que entra; si el fondo ya tenía más que el tope, eso no se quita.
export const noCabe = (Q) => sobra(Q.caja.fondo, Q.caja.fondo + aportePais(Q));
const sobra = (habia, queda) => Math.max(0, queda - Math.max(habia, TOPE_FONDO));
// Lo que cuesta cada trimestre haber movido los trámites o los impuestos y haber subido el gasto. INV: se mira gasto por gasto; bajar otro no devuelve plata, o se ganaba recortando educación para dar subsidios.
export const costoTramites = (Q) => 10 * TRAMITES * Math.abs(Q.w.policy.regulation - Q.politica0.regulation);
export const costoImpuestos = (Q) => 100 * (IVA * Math.max(0, Q.politica0.vat - Q.w.policy.vat) + ARANCEL * Math.abs(Q.w.policy.tariff - Q.politica0.tariff));
export const gastoDeMas = (Q) => costoTramites(Q) + costoImpuestos(Q) + 100 * PRECIO * suma(SPEND_KEYS.map((k) => Math.max(0, Q.w.policy[k] - Q.politica0[k])));
// Si el fondo no alcanza para todo, cada cosa que cobra (gastos, trámites, IVA y arancel) vuelve en la misma proporción hacia donde estaba, hasta lo que se pueda pagar.
function ajustarGasto(Q) {
  const mas = gastoDeMas(Q), hay = Math.max(0, Q.caja.fondo + aportePais(Q) + mas);
  if (mas <= hay) return false;
  for (const k of [...SPEND_KEYS, 'regulation', 'tariff', 'vat']) { const v0 = Q.politica0[k], v = Q.w.policy[k]; if (k === 'vat' ? v < v0 : v > v0 || !SPEND_KEYS.includes(k)) Q.w.policy[k] = v0 + (v - v0) * (hay / mas); }
  return true;
}
// El mismo país sin nada de lo que hizo quien juega: la misma semilla, la misma suerte cada trimestre (correr), el Presupuesto del comienzo, los mismos fenómenos y ningún dilema decidido.
// Se guarda y solo avanza lo que falte. INV: sin tocar nada da exactamente la misma aprobación.
export function sinDecidir(Q) {
  if (!Q.sombra) {
    const w = createWorld({ seed: Q.w.seed, policy: { ...Q.politica0 }, fronteras: !!Q.w.fr, comercio: !!Q.w.com, estudios: Q.w.estudios, mismaSuerte: Q.w.mismaSuerte }), oc = new Ocupacion(Q.map); let now = 0;
    oc.sync(w, now);
    const S = Q.sombra = crearPais({ w, oc: () => oc, map: Q.map, fenomenos: Q.azar?.semilla ?? false });
    oc.fijas = S.fijas; S.avanzar = () => { trimestre(S); oc.sync(w, (now += 12000)); };
  }
  while (Q.sombra.w.t < Q.w.t) Q.sombra.avanzar();
  return Q.sombra.w.macro.approval;
}
// De dónde salen los puntos que las decisiones suman o quitan frente a ese mismo país: [{ k, texto, v, dilema }], de mayor a menor. INV: suman exactamente la diferencia.
// `economia` es lo que falta para esa suma: lo que se movió dentro del motor (empleo, precios, crimen) por el Presupuesto o por lo hecho en el terreno.
export function puntosDe(Q) {
  const total = Q.w.macro.approval - sinDecidir(Q), S = Q.sombra, L = [];
  for (const k of new Set([...Q.cuenta.keys(), ...S.cuenta.keys()])) {
    const v = (Q.cuenta.get(k) ?? 0) - (S.cuenta.get(k) ?? 0), h = Q.huellas.find((x) => x.k === k);
    if (h || CAUSAS[k]) L.push({ k, texto: h?.texto ?? CAUSAS[k], v, dilema: !!h });
  }
  L.push({ k: 'economia', texto: 'Empleo, precios, crimen, fronteras y Presupuesto', v: total - suma(L.map((x) => x.v)) });
  return L.sort((a, b) => Math.abs(b.v) - Math.abs(a.v));
}

function crearToque({ w, oc, map, caja, fijas, region, k, semilla }) {
  const T = {
    w, oc, map, region, caja, fijas, rng: makeRng(w.seed * 6007 + 29 + 101 * k), humor: 0,
    barrios: new Map(), obras: [], chicas: [], topes: new Map(), creditos: [], vias: new Map(), familias: [], hist: [], negocios: new Map(), nivel: { coca: 1, minailegal: 1 },
    campo: new Map([...fijas.campo].filter(([, c]) => c.tile.region === region.id)), hitos: [...fijas.hitos.values()].filter((x) => x.tile.region === region.id),
  };
  for (const h of oc().houses.filter((x) => x.region === region.id).slice(0, BARRIOS)) nuevoBarrio(T, h.tile, h.informal);
  T.agua0 = conAgua(T);
  T.familias = crearFamilias(T, semilla, k);
  for (const f of T.familias) { f.animo = f.animo0 = metaAnimo(T, f); f.pedido = elegirPedido(T, f); }
  T.hist.push(foto(T));
  return T;
}
// El mundo de «Una persona» y de «En el terreno»: lo arman aquí newGame (game.js), la partida que se retoma (partida.js), el país sin decisiones y las pruebas.
// CAMINO: el número de w.mismaSuerte (rng.js) de cada modo. TRAMPA: el terreno está afinado sobre un solo camino de la economía, el de la semilla 1: con otro número, no hacer nada pasa de
// 26 % de aprobación a 40 % y se gana sin jugar. Estos dos son los que más se parecen a los que se jugaban antes de darle a cada cosa su sorteo.
export const CAMINO = { una: 420, terreno: 1124 };
export function mundo({ seed = 1, policy = {}, fronteras = true, comercio = true, estudios = true, mismaSuerte = CAMINO.terreno } = {}) { return createWorld({ seed, policy: { ...DEFAULT_POLICY, focus: {}, ...policy }, fronteras, comercio, estudios, mismaSuerte }); }

function nuevoBarrio(T, tile, informal) {
  // `partes0` es de dónde partió el barrio: lo que suba de ahí es obra de quien juega.
  const b = { tile, informal, I: crearInterior(tile, informal) };
  T.barrios.set(tile.idx, b); T.fijas.casas.set(tile.idx, b); T.fijas.dentro.set(tile.idx, b.I);
  b.partes0 = puntos(T, b);
  return b;
}

// ------------------------------------------------------------ el terreno

export const dist = (a, b) => Math.hypot(a.i - b.i, a.j - b.j);
const lista = (T) => T.obras.filter((o) => o.listaEn <= T.w.t);
export const cerca = (T, tile, tipo) => lista(T).some((o) => o.tipo === tipo && dist(o.tile, tile) <= OBRAS[tipo].radio);
const parte = (b, k) => conRed(b.I, k).size / b.I.casas.length;   // de 0 a 1: cuántas casas tienen agua (tubo) o calle
const conAgua = (T) => suma([...T.barrios.values()].map((b) => parte(b, 'tubo'))) / T.barrios.size;
export const tieneAgua = (b, h) => conRed(b.I, 'tubo').has(h);
// Lo que recibe una casa (o el centro de la baldosa si h es null), de 0 a 1. `cuales`: las obras pequeñas que se miran.
const SERVICIO = { colegio: { escuela: 1 }, hospital: { salud: 0.5 }, policia: { policia: 1, poste: 0.5 }, parque: { parque: 1, cancha: 1 }, comercio: { tienda: 1, mercado: 1 }, muro: { muro: 1 }, rescate: { bomberos: 1 } };
export function servicio(T, tile, h, k, cuales = T.chicas) {
  if (k === 'hospital' && cerca(T, tile, 'hospital')) return 1;
  if (k === 'transporte') return cerca(T, tile, 'estacion') ? (lista(T).filter((o) => o.tipo === 'estacion').length > 1 ? 1 : 0.5) : 0;
  const p = posDe(tile, h?.c ?? null);
  let m = 0;
  for (const x of T.hitos) if (x.abierto && x.da === k && dist(x.tile, tile) <= HITO) return 1;
  for (const o of cuales) { const v = SERVICIO[k][o.tipo] ?? 0; if (v > m && o.listaEn <= T.w.t && dist(o.pos, p) <= CHICAS[o.tipo].radio) m = v; }
  return m;
}
export const empresas = (T) => T.w.firms.filter((f) => f.region === T.region.idx);
export const baldosaDe = (T, f) => T.oc().slots.get(f.id)?.tile ?? null;

// Qué hay en una baldosa: { tipo: 'empresa', f } | { tipo: 'barrio', b } | { tipo: 'obra', o } | { tipo: 'campo', c } | { tipo: 'hito', x } | { tipo: 'sierra' } | { tipo: 'rio' } | { tipo: 'lote' }.
export function queHay(T, tile) {
  if (tile?.region !== T.region.id) return null;
  if (tile.sierra || tile.rio) return { tipo: tile.rio ? 'rio' : 'sierra', tile };
  if (tile.hito) return { tipo: 'hito', tile, x: T.fijas.hitos.get(tile.idx) };
  const c = T.campo.get(tile.idx);
  if (c) return { tipo: 'campo', tile, c };
  const o = T.obras.find((x) => x.tile.idx === tile.idx);
  if (o) return { tipo: 'obra', tile, o };
  const b = T.barrios.get(tile.idx);
  if (b) return { tipo: 'barrio', tile, b };
  if (T.fijas.lotes.has(tile.idx)) return { tipo: 'lote', tile, I: T.fijas.dentro.get(tile.idx) };   // recién comprado: el edificio puede estar todavía cayendo
  for (const [id, s] of T.oc().slots) {
    if (s.tile.idx !== tile.idx) continue;
    const f = T.w.firms.find((x) => x.id === id);
    return f ? { tipo: 'empresa', tile, f, N: T.negocios.get(id) } : null;   // cerrando: el edificio todavía se está yendo
  }
  return { tipo: 'lote', tile, I: T.fijas.dentro.get(tile.idx) };
}
export function lotesLibres(T) {
  const hay = new Set([...T.barrios.keys(), ...T.obras.map((o) => o.tile.idx)]);
  for (const s of T.oc().slots.values()) hay.add(s.tile.idx);
  const conObras = (t) => { const I = T.fijas.dentro.get(t.idx); return I && !vacio(I); };
  return T.map.byRegion[T.region.id].filter((t) => (!hay.has(t.idx) || T.fijas.lotes.has(t.idx)) && !conObras(t));
}

// A quién alcanza una obra si se pone en esa baldosa.
export function alcance(T, tipo, tile) {
  const R = OBRAS[tipo]?.radio ?? (tipo === 'ampliar' ? Infinity : HITO);   // un puerto le sirve a toda su región
  return {
    barrios: [...T.barrios.values()].filter((b) => dist(b.tile, tile) <= R),
    negocios: empresas(T).filter((f) => { const t = baldosaDe(T, f); return t && dist(t, tile) <= R; }),
    baldosas: T.map.byRegion[T.region.id].filter((t) => dist(t, tile) <= R),
  };
}

// ------------------------------------------------------------ cómo va cada cosa

// Lo que el clima de la región le suma a algo (puntos de vida) y la probabilidad de que la humedad dañe una casa sin arreglar en un trimestre.
export const porCalor = (T) => GRADO * Math.max(0, CLIMA[T.region.id].temp - TEMPLADO), porFrio = (T) => GRADO * Math.max(0, TEMPLADO - CLIMA[T.region.id].temp);
const pudre = (T) => PUDRE * Math.max(0, CLIMA[T.region.id].hum - HUMEDO);
// Cuántas casas sin arreglar dañaría la humedad el próximo trimestre, en promedio.
export const porHumedad = (T, B = [...T.barrios.values()]) => pudre(T) * suma(B.map((b) => b.I.casas.filter((h) => h.informal && h.dano == null).length));

// Lo que hace buena la vida en una casa: [nombre, puntos, de 0 a 1 en esa casa, lo que le suma el clima].
// Lo de las obras grandes (hospital 9 + 14, estación 18, media agua del acueducto) es alto a propósito. Medido con un gobierno que solo hace obras, en doce suertes: con 9, 6 y nada no ganaba ninguna; así, 5.
// La vía (12) va con ellas: sola con lo que abarata a los negocios no movía la aprobación (−1 ± 2 puntos en diez mundos); así suma unos 6, por peso gastado como el hospital.
// El acueducto (10, además de la media agua): solo con la media agua subía 2 puntos, porque a los barrios que ya tienen tubería no les daba nada; así sube 8, y la tubería barata va aparte.
// INV: nada de eso existe al empezar; por eso no mueve al país sin decisiones.
const PARTES = [
  ['Agua limpia', 14, (T, b, h) => (tieneAgua(b, h) ? 1 : cerca(T, b.tile, 'acueducto') ? 0.5 : 0), porCalor], ['Casas arregladas', 10, (T, b, h) => +!h.informal, porFrio], ['Títulos de propiedad', 6, (T, b, h) => +(h.titulo != null)], ['Calle hasta la casa', 6, (T, b, h) => +conRed(b.I, 'calle').has(h)],
  ['Escuela cerca', 9, (T, b, h, O) => servicio(T, b.tile, h, 'colegio', O)], ['Médico cerca', 9, (T, b, h, O) => servicio(T, b.tile, h, 'hospital', O)], ['Seguridad', 7, (T, b, h, O) => servicio(T, b.tile, h, 'policia', O)],
  ['Parque o cancha', 6, (T, b, h, O) => servicio(T, b.tile, h, 'parque', O), porCalor], ['Tienda cerca', 4, (T, b, h, O) => servicio(T, b.tile, h, 'comercio', O)],
  ['Casas en pie', 14, (T, b, h) => +(h.dano == null)], ['Transporte público cerca', 18, (T, b) => servicio(T, b.tile, null, 'transporte')], ['Hospital cerca', 14, (T, b) => +cerca(T, b.tile, 'hospital')], ['Vía cerca', 12, (T, b) => +cerca(T, b.tile, 'via')], ['Acueducto cerca', 10, (T, b) => +cerca(T, b.tile, 'acueducto')],
];
// Sin `h`, el promedio de las casas del barrio.
function partesDe(T, b, h = null) {
  const O = T.chicas.filter((o) => dist(o.tile, b.tile) < 3), C = h ? [h] : b.I.casas;
  return PARTES.map(([n, x, f, clima]) => [n, x + (clima?.(T) ?? 0), suma(C.map((c) => f(T, b, c, O))) / C.length]);
}
const puntos = (T, b) => suma(partesDe(T, b).map(([, n, p]) => n * p));
// Vida de un barrio (o de una casa), de 0 a 100, y de dónde sale (la ficha muestra las partes).
export function vida(T, b, h = null) {
  const r = T.region, crimen = Math.max(-0.5, r.crime / r.crimeBase - 1), partes = partesDe(T, b, h), pol = partes[6][2];
  const v = 20 + suma(partes.map(([, n, p]) => n * p)) - 90 * (r.u - r.u0) - (14 - 8 * pol) * crimen - 60 * r.sick;
  return { valor: clamp(v, 0, 100), partes };
}
// Lo que suma haber mejorado el trabajo en los negocios. Si el negocio cierra, se pierde.
const trabajo = (T) => (T.negocios.size ? TRABAJO * suma([...T.negocios.values()].map((N) => N.puestos.length * logro(N, T.w.t))) / suma(empresas(T).map((f) => puestosDe(f.id))) : 0);
// Cuánto mejoró la región por lo que hizo quien juega. INV: exactamente 0 si no se ha tocado nada (de eso depende que el motor no cambie).
export const mejora = (T) => suma([...T.barrios.values()].map((b) => puntos(T, b) - b.partes0)) / T.barrios.size + T.humor + trabajo(T);
export const apoyo = (T) => clamp(suma([...T.barrios.values()].map((b) => vida(T, b).valor)) / T.barrios.size + 0.25 * (suma(T.familias.map((f) => f.animo - f.animo0)) / T.familias.length) + T.humor + trabajo(T) + PUEBLO * puntosDelCampo(T), 0, 100);

// En apuros: el motor cierra una empresa tras tres trimestres seguidos con pérdidas (f.lossStreak).
export const margen = (f) => (f.sales > 0 ? f.profit / f.sales : 0);
export const enApuros = (f) => f.lossStreak > 0 || margen(f) < 0.02;
export const esInformal = (f) => f.e > 0.5;
// De cada peso que vende, cuánto le quedaría el próximo trimestre con lo hecho hasta hoy, si vende lo mismo. TRAMPA: firmCost anota en la empresa; se le pasa una copia.
export const margenSigue = (T, f) => (f.sales > 0 ? (f.profit + (f.c - firmCost(T.w, { ...f })) * f.q) / f.sales : 0);

export function aporte(T) {
  const B = [...T.barrios.values()], predial = 8 * suma(B.map((b) => b.I.casas.filter((h) => h.mia).length / b.I.casas.length)), formales = empresas(T).filter((f) => T.topes.has(f.id) && !esInformal(f)).length;
  // Arriendo de tiendas y mercados: cada casa atendida cuenta una vez, aunque tenga varios cerca.
  const atendidas = T.chicas.some((o) => SERVICIO.comercio[o.tipo]) ? suma(B.map((b) => b.I.casas.filter((h) => servicio(T, b.tile, h, 'comercio')).length)) : 0;
  const cuotas = suma(T.creditos.map((c) => c.cuota)), mant = suma(lista(T).map((o) => OBRAS[o.tipo].mant)) + suma(T.chicas.filter((o) => o.listaEn <= T.w.t).map((o) => CHICAS[o.tipo].mant));
  const entra = predial + 10 * formales + 0.25 * atendidas + aporteDelCampo(T);
  return { entra, cuotas, mant, total: entra + cuotas - mant };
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
  mejorar: { nombre: 'Mejorar todo el barrio', icono: 'corazon', hace: 'Agua, títulos, calles y las obras pequeñas que falten, de una sola vez.' },
  modernizar: { nombre: 'Mejorar todo el negocio', icono: 'corazon', hace: 'Equipo, capacitación, salud y pensión para todos, comedor y jardín infantil, de una sola vez.' },
  agua: { nombre: 'Agua para todas las casas', icono: 'globo', costo: 110, hace: 'Un contratista traza la tubería que falta.' },
  titulos: { nombre: 'Títulos para todo el barrio', icono: 'politica', costo: 50, hace: 'Con título y agua, en dos trimestres la gente arregla su casa.' },
  calles: { nombre: 'Calle hasta todas las casas', icono: 'via', costo: 70, hace: 'Un contratista traza las calles que faltan.' },
  reubicar: { nombre: 'Reubicar el barrio', icono: 'flecha', costo: 180, lugar: true, hace: 'Tú escoges el lote. Aquí queda un lote libre, pero a la gente no le gusta que la muevan.' },
  reconstruir: { nombre: 'Reparar todas las casas', icono: 'mazo', costo: 12, hace: 'Un contratista repara las que quedaron dañadas.' },
  levantar: { nombre: 'Reparar todos los puestos', icono: 'mazo', costo: 12, hace: 'Un contratista repara los que quedaron dañados.' },
  demoler: { nombre: 'Quitar la obra', icono: 'cerrar', costo: 20, hace: 'Deja de costar cada trimestre y el lote queda libre.' },
  ...EN_CAMPO, ...EN_HITO,
};
export function accionesDe(T, q) {
  if (!q) return [];
  if (q.tipo === 'empresa') return ['modernizar', ...(q.N && danadas(q.N).length ? ['levantar'] : []), ...(esInformal(q.f) ? ['formalizar', 'multar', 'tolerar'] : ['tramites', 'inspeccionar']), 'credito', ...(enApuros(q.f) ? ['cerrar'] : []), ...(q.f.sector === 'servicios' || q.f.sector === 'agro' ? ['comprar'] : [])];
  if (q.tipo === 'barrio') return ['mejorar', ...(q.b && danadas(q.b.I).length ? ['reconstruir'] : []), 'agua', 'titulos', 'calles', 'reubicar'];
  if (q.tipo === 'obra') return ['demoler'];
  if (q.tipo === 'campo') return accionesDelCampo(q.c);
  if (q.tipo === 'hito') return Object.keys(EN_HITO).filter((k) => EN_HITO[k].da === q.x.da);
  if (q.tipo !== 'lote') return [];
  return q.I && !vacio(q.I) ? [] : Object.keys(OBRAS);
}
// Con el acueducto cerca, la tubería cuesta la quinta parte.
export const costoDe = (T, k, tile) => (PAQUETE[k] ? PAQUETE[k](T, queHay(T, tile)).costo : (k === 'reconstruir' || k === 'levantar' ? danadas(interiorDe(T, tile)).length : 1) * ((OBRAS[k] ?? ACCION[k] ?? CHICAS[k]).costo ?? 0) * ((k === 'agua' || k === 'tubo') && cerca(T, tile, 'acueducto') ? 0.2 : 1));

export const danadas = (I) => (I.puestos ?? I.casas).filter((x) => x.dano != null);

// Los contratos para un barrio entero: los usan las acciones sueltas y «Mejorar todo el barrio».
const CONTRATO = {
  reconstruir: { texto: 'Las casas dañadas del barrio vuelven a estar en pie.', hace: (T, I) => { for (const h of danadas(I)) h.dano = null; } },
  titulos: { texto: 'Las familias del barrio reciben los títulos de sus casas.', hace: (T, I) => { for (const h of I.casas) h.titulo ??= T.w.t; } },
  agua: { texto: 'El agua llega a todas las casas del barrio.', hace: (T, I) => completar(I, 'tubo') },
  calles: { texto: 'Las calles del barrio quedan pavimentadas.', hace: (T, I) => completar(I, 'calle') },
};
// Las obras pequeñas de «Mejorar todo el barrio» y el servicio que da cada una. TRAMPA: las de cuatro lotes van antes que las de uno, o no caben. Parques y tiendas, solo donde no cupo la cancha o el mercado, que alcanzan a todo el barrio.
const PEQUENAS = { escuela: 'colegio', cancha: 'parque', parque: 'parque', policia: 'policia', salud: 'hospital', mercado: 'comercio', tienda: 'comercio' };
// Un paquete es lo que falta y lo que se haría hoy con la plata que hay: { todo: [{ k, c, costo }], total, hace, costo }. c: el lote, en las obras pequeñas y los puestos.
// `hace` va en el orden de `todo` y se salta lo que no alcance. Cobra lo mismo que hacerlo cosa por cosa.
function loQueAlcance(T, todo) {
  let costo = 0;
  const hace = todo.filter((x) => { const si = costo + x.costo <= T.caja.fondo; if (si) costo += x.costo; return si; });
  return { todo, total: suma(todo.map((x) => x.costo)), hace, costo };
}
// Lo que le falta a un barrio por dentro.
// INV: no cambia nada (la ficha lo pide cada vez que se pinta): las redes y las obras se ponen en una copia. Las casas de la copia son las mismas del barrio: aquí no se tocan.
// INV: el lote de cada obra sale del plan completo aunque no alcance la plata: así lo que se hace hoy no le quita el sitio a lo que falta.
// Lo que está en obra cuenta como hecho, también un hospital: si no, se pagaría dos veces.
export function paquete(T, b) {
  const I = { ...b.I, obras: [...b.I.obras], que: new Map(b.I.que), tubo: new Set(b.I.tubo), calle: new Set(b.I.calle), cache: null }, libre = { ...T, caja: { quedan: 1, fondo: Infinity } }, todo = [];
  for (const k of Object.keys(CONTRATO)) {
    if (k === 'reconstruir' ? !danadas(I).length : motivo(libre, k, { b, tile: b.tile })) continue;
    todo.push({ k, costo: costoDe(T, k, b.tile) });
    if (k === 'agua' || k === 'calles') CONTRATO[k].hace(T, I);
  }
  const listas = T.chicas.map((o) => ({ ...o, listaEn: 0 }));
  for (const [k, da] of Object.entries(PEQUENAS)) {
    if (k === 'salud' && T.obras.some((o) => o.tipo === 'hospital' && dist(o.tile, b.tile) <= OBRAS.hospital.radio)) continue;
    for (;;) {
      const faltan = I.casas.filter((h) => servicio(T, b.tile, h, da, listas) < SERVICIO[da][k]);
      let m = null;
      for (let c = 0; c < 64; c++) if (!porQueNo(I, k, c)) { const n = faltan.filter((h) => alcanzaCasa({ tipo: k, tile: b.tile, c }, h)).length; if (n > (m?.n ?? 0)) m = { n, c }; }
      if (!m) break;
      todo.push({ k, c: m.c, costo: CHICAS[k].costo }); listas.push(ponerObra(I, k, m.c, 0));
    }
  }
  return loQueAlcance(T, todo);
}
// Lo que le falta a un negocio: todo lo que cuenta en sus condiciones de trabajo. Capacitar va antes de afiliar porque compensa lo que cuesta.
// INV: reparar va de primero. Así, si no alcanza para reparar un puesto, tampoco para su equipo, que cuesta más: no se pone equipo en un puesto dañado.
function paqueteNegocio(T, N) {
  const de = (k, si) => N.puestos.filter(si).map((p) => ({ k, c: p.c, costo: EN_PUESTO[k].costo })), I = { ...N, obras: [...N.obras], que: new Map(N.que) };
  const todo = [...de('arreglar', (p) => p.dano != null), ...de('capaz', (p) => !p.capaz), ...de('formal', (p) => !p.formal), ...de('equipo', (p) => !p.equipo)];
  for (const k of ['jardin', 'comedor']) for (let c = N.patio; c < 64; c++) if (!porQueNo(I, k, c)) { todo.push({ k, c, costo: CHICAS[k].costo }); ponerObra(I, k, c, 0); break; }
  return loQueAlcance(T, todo);
}
const PAQUETE = { mejorar: (T, q) => paquete(T, q.b), modernizar: (T, q) => paqueteNegocio(T, negocioDe(T, q.f)) };
export const paqueteDe = (T, k, q) => PAQUETE[k]?.(T, q) ?? null;

const SIN_ACCIONES = 'Ya usaste las cinco acciones de este trimestre.';
export function motivo(T, k, q) {
  const { b, f } = q ?? {}, no = EN_CAMPO[k] && motivoDelCampo(T, k, q.c);
  if (no) return no;
  if (EN_HITO[k] && q.x.abierto) return 'Ya se hizo.';
  if (PAQUETE[k]) {
    const { todo } = PAQUETE[k](T, q);
    if (!todo.length) return 'Ya no falta nada que se pueda hacer aquí por dentro.';
    return T.caja.quedan < 1 ? SIN_ACCIONES : sinPlata(T, Math.min(...todo.map((x) => x.costo)))?.replace(/\.$/, ' para lo que sigue.') ?? null;
  }
  if (k === 'agua' && parte(b, 'tubo') === 1) return 'Todas las casas ya tienen agua.';
  if (k === 'titulos' && b.I.casas.every((h) => h.titulo != null)) return 'Ya tienen títulos.';
  if (k === 'calles' && parte(b, 'calle') === 1) return 'La calle ya llega a todas las casas.';
  if (k === 'calles' && !b.I.casas.some((h) => camino(b.I, 'calle', h.c)?.length)) return 'No hay por dónde trazar otra calle.';
  if (k === 'tramites' && f.sinTramites) return 'A este negocio ya se le quitaron.';
  if (k === 'credito' && T.creditos.some((c) => c.id === f.id)) return 'Todavía está pagando el anterior.';
  if (k === 'inspeccionar' && T.topes.has(f.id)) return 'Está en regla.';
  if (k === 'tolerar' && f.tolerado) return 'Ya se le dejó tranquilo.';
  if (k === 'reubicar' && !lotesLibres(T).length) return 'No hay lotes libres en esta región. Se puede comprar un predio.';
  if (T.caja.quedan < 1) return SIN_ACCIONES;
  return sinPlata(T, costoDe(T, k, q.tile));
}
const sinPlata = (T, costo) => (costo > T.caja.fondo ? `Faltan ${Math.ceil(costo - T.caja.fondo)} mil millones en el fondo.` : null);

// Pasa plata del fondo al presupuesto del país: el motor la cobra como fracción del PIB del trimestre.
function pagar(T, x) {
  T.caja.fondo -= x;
  T.w.settlement += x / ((T.w.hist.at(-1).gdp * 1000) / 4);
}
export const bajarCosto = (f, k) => { f.A *= 1 + k; };

// Lo que trae el paquete, dicho en una frase: «títulos, agua, calles, escuela y 2 parques».
const DICHO = { reconstruir: ['casas reparadas'], titulos: ['títulos'], agua: ['agua'], calles: ['calles'], escuela: ['escuela'], cancha: ['cancha'], parque: ['parque', 'parques'], policia: ['policía'], salud: ['puesto de salud'], mercado: ['mercado'], tienda: ['tienda', 'tiendas'],
  arreglar: ['un puesto reparado', 'puestos reparados'], capaz: ['una capacitación', 'capacitaciones'], formal: ['una afiliación a salud y pensión', 'afiliaciones a salud y pensión'], equipo: ['un equipo nuevo', 'equipos nuevos'], jardin: ['jardín infantil'], comedor: ['comedor'] };
export function enLista(hace) {
  const L = [...new Set(hace.map((x) => x.k))].map((k) => { const n = hace.filter((x) => x.k === k).length; return n > 1 ? `${n} ${DICHO[k][1]}` : DICHO[k][0]; });
  return L.length > 1 ? `${L.slice(0, -1).join(', ')} y ${L.at(-1)}` : L[0];
}

// Hace la acción. `destino`: baldosa para reubicar. Devuelve { ok, texto, flota: [{ tile, texto, bueno }] } o { ok: false, texto }.
export function hacer(T, k, tile, destino = null) {
  const q = queHay(T, tile), no = !q || !accionesDe(T, q).includes(k) ? 'Aquí no se puede hacer eso.' : motivo(T, k, q);
  if (no) return { ok: false, texto: no };
  if (ACCION[k]?.lugar && queHay(T, destino)?.tipo !== 'lote') return { ok: false, texto: 'Tiene que ser un lote libre de la misma región.' };
  const { b, f } = q, antes = b ? vida(T, b).valor : 0, flota = [], P = paqueteDe(T, k, q);   // antes de pagar: depende de lo que haya en el fondo
  let texto;
  T.caja.quedan--;
  if (costoDe(T, k, tile)) pagar(T, costoDe(T, k, tile));
  if (ACCION[k]?.gana) pagar(T, -ACCION[k].gana);
  const di = (t, bueno = true, en = tile) => flota.push({ tile: en, texto: t, bueno });
  if (OBRAS[k]) {
    const o = { tipo: k, tile, desde: T.w.t, listaEn: T.w.t + OBRAS[k].tarda };
    T.obras.push(o); T.fijas.obras.set(tile.idx, o); T.fijas.lotes.delete(tile.idx); T.fijas.dentro.delete(tile.idx);
    texto = `Empieza la obra: ${OBRAS[k].nombre.toLowerCase()}. Queda lista en ${OBRAS[k].tarda === 1 ? 'un trimestre' : `${OBRAS[k].tarda} trimestres`}.`;
    di('En obra');
  } else if (EN_CAMPO[k]) {
    const x = hacerEnCampo(T, k, q.c); T.humor += x.humor; texto = x.texto; di(x.flota, x.bueno);
  } else if (EN_HITO[k]) {
    const x = q.x, A = alcance(T, k, tile);
    x.abierto = true;
    if (x.da === 'negocios') { for (const n of A.negocios) bajarCosto(n, 0.02); texto = `${x.nombre}: ${A.negocios.length} negocios de la región venden por fuera.`; di('Más ventas'); }
    else if (x.da === 'selva') { T.humor += 1; texto = `${x.nombre}: la guardia del resguardo cuida la selva de alrededor.`; di('Selva cuidada'); }
    else { texto = `${x.nombre} abre todos los días: les sirve a ${A.barrios.length === 1 ? 'un barrio' : `${A.barrios.length} barrios`}.`; di('Abierto'); }
  } else if (k === 'credito') {
    bajarCosto(f, 0.07); f.lossStreak = 0; f.piHat = Math.max(f.piHat, 0.03 * f.sales);
    T.creditos.push({ id: f.id, nombre: nombreDe(f), cuota: 44, quedan: 4 });
    renovar(negocioDe(T, f));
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
    for (const x of al) { x.e = clamp(x.e + 0.08, 0, 0.85); di('Más informal', false, baldosaDe(T, x)); alDia(T, x); }
    texto = `${nombreDe(f)} sigue como está y la gente lo agradece.`; di('Tranquilo');
  } else if (k === 'cerrar') {
    T.w.firms = T.w.firms.filter((x) => x !== f); T.capacitados = T.w.t + 4; texto = `${nombreDe(f)} cierra. Su gente entra a capacitarse.`; di('Cerrado', false);
  } else if (k === 'comprar') {
    T.w.firms = T.w.firms.filter((x) => x !== f); T.fijas.lotes.add(tile.idx); T.humor -= 1; texto = `${nombreDe(f)} vende el predio. El lote queda libre.`; di('Lote libre');
  } else if (k === 'levantar') { for (const p of danadas(q.N)) p.dano = null; texto = `${nombreDe(f)}: todos los puestos vuelven a funcionar.`;
  } else if (CONTRATO[k]) { CONTRATO[k].hace(T, b.I); texto = CONTRATO[k].texto;
  } else if (P) {
    const I = b ? b.I : negocioDe(T, f), va = b ? 0 : condiciones(I, T.w.t).valor;
    for (const x of P.hace) {
      if (CONTRATO[x.k]) CONTRATO[x.k].hace(T, I);
      else if (EN_PUESTO[x.k]) enPuesto(T, I, x.k, I.que.get(x.c).puesto);
      else T.chicas.push(ponerObra(I, x.k, x.c, T.w.t + CHICAS[x.k].tarda));
    }
    if (f) di(`+${Math.round(condiciones(I, T.w.t).valor - va)} en condiciones`);
    texto = `${b ? 'El barrio' : nombreDe(f)} recibe ${enLista(P.hace)}.${P.hace.some((x) => CHICAS[x.k]?.tarda) ? ' Lo que queda en obra se entrega en un trimestre.' : ''}`;
  }
  else if (k === 'reubicar') {
    // Llegan con sus casas y sus títulos; redes y obras pequeñas se quedan atrás.
    for (const m of [T.barrios, T.fijas.casas, T.fijas.dentro]) m.delete(tile.idx);
    T.chicas = T.chicas.filter((o) => o.tile !== tile); for (const o of b.I.obras) quitarObra(b.I, o);
    b.tile = b.I.tile = destino; b.I.tubo.clear(); b.I.calle.clear(); cambio(b.I);
    T.barrios.set(destino.idx, b); T.fijas.casas.set(destino.idx, b); T.fijas.dentro.set(destino.idx, b.I); T.fijas.lotes.delete(destino.idx);
    T.humor -= 4;
    for (const x of T.familias) if (x.barrio === b) { x.bono -= 12; x.mio -= 12; contar(T, x, 'Los movieron de barrio. Dejaron atrás a los vecinos de siempre.', false); }
    texto = 'El barrio se muda al lote nuevo.'; di('Barrio nuevo', true, destino);
  } else if (k === 'demoler') {
    T.obras = T.obras.filter((o) => o !== q.o); T.fijas.obras.delete(tile.idx); texto = `Se quita la obra: ${OBRAS[q.o.tipo].nombre.toLowerCase()}.`; di('Lote libre');
  }
  if (f) { if (T.w.firms.includes(f)) alDia(T, f); else quitarNegocio(T, f.id); }
  if (b && k !== 'reubicar') di(`+${Math.round(vida(T, b).valor - antes)} vida`);
  T.w.log('social', `${T.region.name}: ${texto}`);
  revisarPedidos(T);
  return { ok: true, texto, flota };
}

// ------------------------------------------------------------ por dentro de la baldosa: obras pequeñas, redes y casas

// Lo que hay por dentro de una baldosa (barrio, lote o negocio al que ya se entró), o null.
export const interiorDe = (T, tile) => T.fijas.dentro.get(tile.idx) ?? queHay(T, tile)?.N ?? null;
// Un lote por dentro se aparta cuando se construye algo; mientras solo se mira, un negocio nuevo puede tomarlo (toque.js alPasar lo dice y sale).
export function entrar(T, tile) {
  const q = queHay(T, tile);
  if (q?.tipo === 'empresa') return negocioDe(T, q.f);
  if (q?.tipo !== 'barrio' && q?.tipo !== 'lote') return null;
  if (!T.fijas.dentro.has(tile.idx)) T.fijas.dentro.set(tile.idx, crearInterior(tile, null));
  return T.fijas.dentro.get(tile.idx);
}
// ¿La obra (puesta o por poner: { tipo, tile, c }) alcanza a esa casa de su misma baldosa?
export const alcanzaCasa = (o, h) => dist(posDe(o.tile, o.c, CHICAS[o.tipo].ancho), posDe(o.tile, h.c)) <= CHICAS[o.tipo].radio;
export function salir(T, tile) { const I = T.fijas.dentro.get(tile.idx); if (I && vacio(I)) T.fijas.dentro.delete(tile.idx); }

export const EN_CASA = {
  techo: { nombre: 'Arreglar la casa', icono: 'mazo', costo: 6, hace: 'Muros firmes y techo bueno para el clima, ya. La humedad deja de dañarla.' },
  reparar: { nombre: 'Reparar la casa', icono: 'mazo', costo: 8, hace: 'La deja como estaba antes del daño.' },
  titulo: { nombre: 'Dar el título', icono: 'politica', costo: 4, hace: 'Con título y agua, la familia la arregla sola en dos trimestres.' },
};
// Qué pasaría: { no } con el motivo, o { costo, lotes }. La pantalla lo usa para mostrar el trazo y el precio antes del clic.
export function plan(T, k, tile, c) {
  const I = interiorDe(T, tile), q = I.que.get(c), h = q?.casa, p = q?.puesto;
  let lotes = [c], costo = 0;
  if (CHICAS[k]?.red) {
    if (!I.casas.length) return { no: 'Aquí no vive nadie: no hace falta.' };
    lotes = camino(I, k, c);
    if (!lotes) return { no: q ? 'Ahí ya hay algo.' : 'No hay por dónde llegar.' };
    if (!lotes.length) return { no: h ? 'Ya llega a esa casa.' : 'Ya llega hasta ahí.' };
    costo = lotes.length * costoDe(T, k, tile);
  } else if (CHICAS[k]) {
    const no = porQueNo(I, k, c);
    if (no) return { no };
    costo = CHICAS[k].costo;
  } else if (k === 'quitar') {
    if (h) return { no: 'Ahí vive gente.' };
    if (p) return { no: 'Ahí trabaja alguien.' };
    if (!q && !I.calle.has(c) && !I.tubo.has(c)) return { no: 'Ahí no hay nada que quitar.' };
  } else if (EN_PUESTO[k]) {
    if (!p) return { no: 'Ahí no hay un puesto de trabajo.' };
    if (k === 'arreglar' && p.dano == null) return { no: 'Este puesto no está dañado.' };
    if (k === 'equipo' && p.dano != null) return { no: 'Está dañado: primero hay que repararlo.' };
    if (k === 'equipo' && p.equipo) return { no: 'Este puesto ya tiene buen equipo.' };
    if (k === 'capaz' && p.capaz) return { no: 'Ya se capacitó.' };
    if (k === 'formal' && p.mio.formal) return { no: 'Ya tiene salud y pensión.' };
    if (k === 'formal' && p.formal) return { no: 'El negocio ya le paga salud y pensión.' };
    costo = EN_PUESTO[k].costo;
  } else {
    if (!h) return { no: 'Ahí no hay una casa.' };
    if (k === 'reparar' && h.dano == null) return { no: 'Esta casa no está dañada.' };
    if (k === 'techo' && h.dano != null) return { no: 'Está dañada: primero hay que repararla, con «Reparar».' };
    if (k === 'techo' && !h.informal) return { no: 'Esta casa ya está arreglada.' };
    if (k === 'titulo' && h.titulo != null) return { no: 'Ya tiene título.' };
    costo = EN_CASA[k].costo;
  }
  const no = sinPlata(T, costo);
  return no ? { no, costo, lotes } : { costo, lotes };
}

// INV: por dentro no se gastan acciones: el límite es la plata.
export function hacerDentro(T, k, tile, c) {
  const x = plan(T, k, tile, c);
  if (x.no) return { ok: false, texto: x.no };
  const I = interiorDe(T, tile), b = T.barrios.get(tile.idx), q = I.que.get(c), antes = b ? vida(T, b).valor : 0, flota = [];
  let texto;
  if (x.costo) pagar(T, x.costo);
  if (CHICAS[k]?.red) {
    const n = conRed(I, k).size; for (const y of x.lotes) I[k].add(y); cambio(I);
    const mas = conRed(I, k).size - n, casas = mas === 1 ? 'una casa más' : `${mas} casas más`;
    texto = k === 'tubo' ? (mas ? `El agua llega a ${casas}.` : 'El tubo avanza. Todavía no llega a otra casa.') : (mas ? `La calle llega a ${casas}.` : 'La calle avanza. Todavía no llega a otra casa.');
  } else if (CHICAS[k]) {
    const C = CHICAS[k];
    T.chicas.push(ponerObra(I, k, c, T.w.t + C.tarda));
    if (!b && !I.puestos) T.fijas.lotes.add(tile.idx);
    texto = C.tarda ? `Empieza la obra: ${C.nombre.toLowerCase()}. Queda lista en un trimestre.` : `Queda listo: ${C.nombre.toLowerCase()}.`;
    if (C.tarda) { flota.push({ tile, c, texto: 'En obra', bueno: true }); T.w.log('social', `${T.region.name}: ${texto}`); }
  } else if (k === 'quitar') {
    if (q) { quitarObra(I, q.obra); T.chicas = T.chicas.filter((o) => o !== q.obra); texto = `Se quita: ${CHICAS[q.obra.tipo].nombre.toLowerCase()}.`; }
    else { const red = I.calle.has(c) ? 'calle' : 'tubo'; I[red].delete(c); cambio(I); texto = red === 'calle' ? 'Se quita un tramo de calle.' : 'Se quita un tramo de tubería.'; }
  } else if (EN_PUESTO[k]) { texto = enPuesto(T, I, k, q.puesto); flota.push({ tile, c, texto: { equipo: 'Equipo nuevo', capaz: 'Capacitación', formal: 'Con salud y pensión', arreglar: 'En pie' }[k], bueno: true });
  } else if (k === 'techo') { q.casa.informal = false; q.casa.mia = true; b.informal = I.casas.some((h) => h.informal); texto = `${q.casa.nombre}: la casa queda con muros firmes y un techo bueno para el clima.`; }
  else if (k === 'reparar') { q.casa.dano = null; texto = `${q.casa.nombre}: la casa vuelve a estar en pie.`; }
  else { q.casa.titulo = T.w.t; texto = `${q.casa.nombre}: la casa ya es de ellos, con papeles.`; }
  if (b) { const d = Math.round(10 * (vida(T, b).valor - antes)) / 10; if (d) flota.push({ tile, c, texto: `${d > 0 ? '+' : '−'}${String(Math.abs(d)).replace('.', ',')} vida`, bueno: d > 0 }); }
  if (I.puestos) alDia(T, T.w.firms.find((f) => f.id === I.id));
  revisarPedidos(T);
  return { ok: true, texto, flota };
}

// ------------------------------------------------------------ los negocios por dentro (la planta está en negocios.js)

// La planta de una empresa; se crea la primera vez que se necesita. INV: crearla no cambia ninguna cifra.
export function negocioDe(T, f) {
  let N = T.negocios.get(f.id);
  if (!N) {
    N = crearNegocio(f, baldosaDe(T, f), { tipo: tipoDe(f), apellidos: APELLIDOS[T.region.id], margen: margen(f), cabeza: T.familias.find((x) => x.trabajo === f.id)?.cabeza });
    T.negocios.set(f.id, N);
  }
  return N;
}
function enPuesto(T, N, k, p) {
  if (k === 'arreglar') { p.dano = null; return `${p.nombre}: el puesto vuelve a funcionar.`; }
  p[k] = p.mio[k] = true;
  if (k === 'equipo') return `${p.nombre} estrena equipo.`;
  return k === 'capaz' ? `${p.nombre} aprendió el oficio.` : `${p.nombre} ya tiene salud y pensión.`;
}
// Lleva la planta al motor (lo que rinde, a f.A; las afiliaciones, a f.e) y las cifras del motor a la planta.
function alDia(T, f) {
  const N = T.negocios.get(f.id);
  if (!N) return;
  const r = rendimiento(N, T.w.t);
  if (r !== N.rinde) { bajarCosto(f, r / N.rinde - 1); N.rinde = r; }
  f.e = Math.min(f.e, tope(N));
  cuadrar(N, f);
  const t = baldosaDe(T, f);
  if (t && t !== N.tile) { N.tile = t; for (const o of N.obras) o.tile = t; }
}
export function quitarNegocio(T, id) {
  const N = T.negocios.get(id);
  if (N) { T.chicas = T.chicas.filter((o) => !N.obras.includes(o)); T.negocios.delete(id); }
}
// Por qué ya no está un negocio, para decirlo si se estaba mirando por dentro.
export const porQueSeFue = (T, id, nombre) => (T.w.fireEvents.some((e) => e.id === id) ? `Un incendio destruyó ${nombre}.` : T.w.relocated.some((f) => f.id === id) ? `${nombre} se fue al país vecino.` : `${nombre} cerró.`);

// ------------------------------------------------------------ el trimestre

const CAUSAS = { familias: 'Lo que pidieron las familias', barrios: 'La vida en los barrios', negocios: 'El trabajo en los negocios', campo: 'El campo y lo ilegal', casas: 'Las casas que reparaste o protegiste' };
// Lo que el terreno y lo decidido le suman este trimestre a la aprobación: [[causa, x]]. INV: todo en 0 si no se ha tocado nada y no hay fenómenos ni dilemas.
function aportes(Q) {
  const R = [...Q.regiones.values()], F = R.flatMap((T) => T.familias), trabajan = suma(R.map((T) => peso(Q, T) * trabajo(T)));
  return [
    ['familias', VOTO * suma(F.map((f) => f.mio)) / F.length], ['barrios', AFECTO * (suma(R.map((T) => peso(Q, T) * mejora(T))) - trabajan)], ['negocios', AFECTO * trabajan],
    ['campo', RURAL * suma(R.map(puntosDelCampo))],
    ['casas', -PESAR * suma(R.map((T) => suma([...T.barrios.values()].map((b) => danadas(b.I).length))))],
    ...Q.huellas.map((h) => [h.k, HUELLA * h.voto * OLVIDO ** (Q.w.t - h.t)]),
  ];
}
// Los puntos que hoy pone cada causa. El motor guarda el 75 % de la aprobación anterior y a esa se le suma lo del terreno: cada aporte se desvanece al mismo paso.
function anotar(Q, A) { for (const [k, x] of A) Q.cuenta.set(k, 0.75 * ((Q.cuenta.get(k) ?? 0) + x)); }
// Lo que gusta y cobra en el Presupuesto: subir un gasto (1), subir el arancel (1), bajar el IVA (-1). Le llega a la gente de a poco, una cuarta parte más cada trimestre y completo al año; el fondo lo paga
// completo desde el primero. Sin esto se ganaba sin jugar: quince trimestres quieto y en el último todo el fondo en subsidios (+10 puntos) o en IVA y arancel (+9).
// INV: lo contrario (recortar, subir el IVA, bajar el arancel) se siente de una vez. TRAMPA: para el IVA y el arancel esto solo sirve junto con su costo (IVA, ARANCEL). Lo que gusta de ellos es el cambio de los
// precios, no el nivel: gratis, repartirlo en un año lo vuelve mejor (IVA en cero un año antes: de −6 a +9 puntos).
const DE_A_POCO = { ...Object.fromEntries(SPEND_KEYS.map((k) => [k, 1])), tariff: 1, vat: -1 };
// Corre el motor con lo que ya llegó y le devuelve a w.policy lo que pidió quien juega.
function correr(Q) {
  const w = Q.w, pide = Object.keys(DE_A_POCO).map((k) => [k, w.policy[k]]);
  for (const [k, v] of pide) {
    const d = DE_A_POCO[k], v0 = Q.politica0[k], falta = d * (v - v0);
    w.policy[k] = Q.llega[k] = falta > 0 ? d * Math.min(d * v, Math.max(d * (Q.llega[k] ?? v0), d * v0) + falta / 4) : v;
  }
  step(w);   // con w.mismaSuerte (mundo), los dos países sortean lo mismo: ver azarDe en rng.js
  for (const [k, v] of pide) w.policy[k] = v;
}

export function trimestre(Q) {
  const w = Q.w, R = [...Q.regiones.values()], antes = R.map((T) => new Map([...T.barrios].map(([i, b]) => [i, vida(T, b).valor])));
  // Va ANTES de step: el motor decide las elecciones adentro, con la aprobación que calcula a partir de esta.
  const a0 = w.macro.approval, habia = new Set(w.firms.map((f) => f.id)), familias = R.flatMap((T) => T.familias), votaban = new Set(familias.filter(votaria)), pendiente = dilemaDe(Q), callado = pendiente ? cerrarDilema(Q, pendiente.nada) : null, ajuste = ajustarGasto(Q);
  const A = aportes(Q), casas = A.find(([k]) => k === 'casas')[1], x = suma(A.map(([, v]) => v)), terreno = x - casas;
  const gasto = gastoDeMas(Q), tramites = costoTramites(Q), impuestos = costoImpuestos(Q);
  w.macro.approval += x;
  correr(Q); anotar(Q, A);
  const tenia = Q.caja.fondo;
  Q.caja.fondo += APORTE - gasto;
  const flota = [], avisos = [], platas = [], s = Q.viene;
  Q.viene = Q.azar && sortear(Q.azar, w.t + 1);
  const humedad = Q.azar ? humedecer(Q) : [];   // antes que golpear: después, una casa que el muro salvó (s.salvadas) podría salir dañada ese mismo trimestre
  if (s) golpear(Q, s);
  R.forEach((T, k) => { const s = pasarRegion(T, antes[k], Q.azar?.semilla ?? null); flota.push(...s.flota); avisos.push(...s.avisos.map((a) => `${T.region.name}: ${a}`)); platas.push(s.plata); });
  const perdido = sobra(tenia, Q.caja.fondo);   // con todas las regiones ya sumadas: lo que cuesta mantener las obras sale antes de que algo se pierda
  Q.caja.fondo -= perdido;
  // En la zona golpeada el mapa ya dice cuántas casas se dañaron: un texto más por barrio se monta encima.
  if (s) { const z = new Set(Q.suceso.baldosas); for (let k = flota.length - 1; k >= 0; k--) if (z.has(flota[k].tile) && !flota[k].bueno) flota.splice(k, 1); }
  Q.caja.quedan = ACCIONES;
  Q.hist.push(apoyoPais(Q));
  // Sostenido, lo del terreno termina pesando 3 veces (el motor guarda el 75 %); 0,33 es lo que vale en aprobación una unidad de m.porque.
  const partes = { ...w.macro.porque, terreno: 3 * terreno / 0.33, casas: 3 * casas / 0.33 }, orden = Object.entries(partes).filter(([, v]) => Math.abs(v) > 0.02).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
  Q.resumen = {
    t: w.t, aprobacion: [a0, w.macro.approval], suma: orden.filter(([, v]) => v > 0).slice(0, 3).map(([k]) => k), resta: orden.filter(([, v]) => v < 0).slice(0, 3).map(([k]) => k),
    entra: suma(platas.map((p) => p.entra + p.cuotas)), mant: suma(platas.map((p) => p.mant)), gasto, tramites, impuestos, perdido, ajuste, callado, humedad,
    // Lo que llega de afuera (una frontera que se cierra, la crisis de un vecino) va primero: como aviso suelto casi nunca sale, porque `social` tiene prioridad y solo caben dos.
    avisos: [...(w.fr ? w.events.filter((e) => e.t === w.t && e.kind === 'externo').map((e) => e.text) : []), ...avisos],
    ganas: familias.filter((f) => votaria(f) && !votaban.has(f)), pierdes: familias.filter((f) => !votaria(f) && votaban.has(f)),
    abren: w.firms.filter((f) => !habia.has(f.id)).length, cierran: [...habia].filter((id) => !w.firms.some((f) => f.id === id)).length,
  };
  Q.dilema = Q.dilemas && sortearDilema(Q.dilemas, Q, !s);
  return { flota, avisos };
}

// ------------------------------------------------------------ dilemas (qué se pregunta está en dilemas.js)

// El que está sin decidir, o null. Si lo que se hizo entre tanto lo dejó sin sentido (se cerró el negocio, se quitó la obra), se olvida.
export function dilemaDe(Q) {
  if (Q.dilema && !Q.dilema.vale()) Q.dilema = null;
  return Q.dilema;
}
function cerrarDilema(Q, salida) {
  const d = Q.dilema, T = Q.regiones.get(d.region), texto = salida.si();
  Q.dilema = null;
  // La clave es la fecha: los dos países reciben el dilema el mismo trimestre y así la cuenta compara lo decidido con no haber decidido.
  Q.huellas.push({ k: `d${d.t}`, t: Q.w.t, voto: salida.voto, texto: `«${d.titulo}»: ${salida.nombre ? salida.nombre[0].toLowerCase() + salida.nombre.slice(1) : 'sin decidir'}` });
  for (const f of empresas(T)) alDia(T, f);
  Q.w.log('social', `${T.region.name}: ${texto}`);
  revisarPedidos(T);
  return texto;
}
// INV: decidir no gasta acciones: el límite es la plata.
export function decidir(Q, n) {
  const d = dilemaDe(Q), o = d?.opciones[n], T = d && Q.regiones.get(d.region);
  if (!o) return { ok: false, texto: 'Eso ya no está por decidir.' };
  const no = sinPlata(T, o.costo ?? 0);
  if (no) return { ok: false, texto: no };
  if (o.costo) pagar(T, o.costo);
  if (o.gana) pagar(T, -o.gana);
  return { ok: true, texto: cerrarDilema(Q, o), flota: [{ tile: d.tile, texto: o.nombre, bueno: true }] };
}

// ------------------------------------------------------------ fenómenos naturales

// Probabilidad de que una casa quede dañada. `lejos`: 0 en el centro, 1 en el borde. `sin`: como si quien juega no hubiera construido nada.
function riesgo(T, b, h, k, fuerza, lejos, sin = false) {
  const F = FENOMENOS[k], madera = h.informal || (sin && h.mia);
  // r.fire: lo que sostiene el gasto nacional en bomberos y gestión del riesgo (1 = el de siempre).
  let p = fuerza * (1 - 0.5 * lejos) * F.fragil[madera ? 0 : 1] * clamp(1.5 - 0.5 * T.region.fire, 0.7, 1.5);
  if (!sin) p *= (F.muro ? 1 - 0.75 * servicio(T, b.tile, h, 'muro') : 1) * (1 - 0.5 * servicio(T, b.tile, h, 'rescate'));
  return Math.min(p, 0.98);
}
// Cuántas casas se dañarían en estos barrios si les cae encima uno fuerte: [{ k, nombre, frena, n }].
export const expuestas = (T, B) => deRegion(T.region.id).map((k) => ({ k, nombre: FENOMENOS[k].nombre, frena: FENOMENOS[k].frena, n: suma(B.map((b) => suma(b.I.casas.map((h) => riesgo(T, b, h, k, 0.7, 0))))) }));

// El fenómeno que viene el próximo trimestre, si se puede saber: { nombre, avisa, frena, T, tile, baldosas, barrios, casas }. casas: las que se dañarían con lo que hay construido hoy.
export function avisoDe(Q) {
  const v = Q.viene, F = v && FENOMENOS[v.k];
  if (!F?.avisa) return null;
  const T = Q.regiones.get(v.tile.region), { fuerza, radio, nombre } = v.nivel, barrios = [...T.barrios.values()].filter((b) => dist(b.tile, v.tile) <= radio);
  // Lo que se construya hoy y tarde un trimestre alcanza a estar listo: se cuenta desde ya, que es lo que se está decidiendo.
  const w0 = T.w; T.w = { ...w0, t: w0.t + 1 };
  const casas = Math.round(suma(barrios.map((b) => suma(b.I.casas.filter((h) => h.dano == null).map((h) => riesgo(T, b, h, v.k, fuerza, dist(b.tile, v.tile) / radio))))));
  T.w = w0;
  return { nombre: `${F.nombre} ${nombre}`, avisa: F.avisa, frena: F.frena, muro: !!F.muro, T, tile: v.tile, baldosas: T.map.byRegion[T.region.id].filter((x) => dist(x, v.tile) <= radio), barrios, casas };
}

const riesgoPuesto = (T, N, tile, fuerza, lejos) => fuerza * (1 - 0.5 * lejos) * 0.6 * clamp(1.5 - 0.5 * T.region.fire, 0.7, 1.5) * (1 - 0.5 * servicio(T, tile, null, 'rescate')) * (N.obras.some((o) => o.tipo === 'refuerzo') ? 0.5 : 1);
// Cuántos puestos de un negocio se dañarían si le cae encima un fenómeno fuerte.
export const puestosExpuestos = (T, N) => N.puestos.length * riesgoPuesto(T, N, N.tile, 0.7, 0);

function golpear(Q, { k, tile, nivel }) {
  const T = Q.regiones.get(tile.region), w = Q.w, F = FENOMENOS[k], B = [...T.barrios.values()], total = suma(B.map((b) => b.I.casas.length));
  const s = Q.suceso = { t: w.t, k, nombre: `${F.nombre} ${nivel.nombre}`, frena: F.frena, region: T.region.id, tile, baldosas: T.map.byRegion[T.region.id].filter((x) => dist(x, tile) <= nivel.radio), casas: 0, salvadas: 0, heridos: 0, puestos: 0, peor: null };
  let mas = 0;
  for (const b of B) {
    const lejos = dist(b.tile, tile) / nivel.radio;
    if (lejos > 1) continue;
    let n = 0;
    for (const h of b.I.casas) {
      if (h.dano != null) continue;
      // INV: la suerte de cada casa sale de hash y no de un sorteo en cadena: proteger una nunca empeora otra.
      const u = hash(Q.azar.semilla * 977 + w.t, b.tile.idx, h.c);
      if (u < riesgo(T, b, h, k, nivel.fuerza, lejos)) {
        h.dano = w.t; n++;
        if (hash(b.tile.idx * 64 + h.c, w.t, Q.azar.semilla + 500) < 0.4 * (1 - 0.8 * servicio(T, b.tile, h, 'hospital'))) s.heridos++;
      } else if (u < riesgo(T, b, h, k, nivel.fuerza, lejos, true)) s.salvadas++;
    }
    s.casas += n;
    if (n > mas) { mas = n; s.peor = b.tile; }
  }
  for (const f of empresas(T)) {
    const t = baldosaDe(T, f), d = t && dist(t, tile) / nivel.radio;
    if (!t || d > 1) continue;
    const N = negocioDe(T, f), p = riesgoPuesto(T, N, t, nivel.fuerza, d);
    for (const x of N.puestos) if (x.dano == null && hash(Q.azar.semilla * 977 + w.t, f.id, 100 + x.c) < p) { x.dano = w.t; s.puestos++; }
    alDia(T, f);
  }
  T.humor -= 12 * (s.casas + s.heridos) / total;
  for (const f of T.familias) if (f.casa.dano === w.t && f.casa.humedad !== w.t) { f.bono = clamp(f.bono - 8, -30, 30); contar(T, f, F.familia, false); }
  w.log('social', `${T.region.name}: ${s.nombre}. ${textoSuceso(s)}`);
}
// Lo que la humedad dañó este trimestre: [[región, casas]]. INV: como en golpear, la suerte de cada casa sale de hash: arreglar una no cambia la de las demás y los dos países (sinDecidir) reciben lo mismo.
// h.humedad guarda cuándo: la ficha dice la causa mientras coincida con h.dano.
function humedecer(Q) {
  const w = Q.w, L = [];
  for (const T of Q.regiones.values()) {
    const p = pudre(T); let n = 0;
    for (const b of T.barrios.values()) for (const h of b.I.casas) if (h.informal && h.dano == null && hash(Q.azar.semilla * 613 + w.t, b.tile.idx, 200 + h.c) < p) { h.dano = h.humedad = w.t; n++; }
    for (const f of T.familias) if (f.casa.humedad === w.t) contar(T, f, 'La humedad les dañó la casa.', false);
    if (n) L.push([T.region.name, n]);
  }
  return L;
}
// El barrio con más casas dañadas hoy en la zona golpeada, o null si ya se repararon todas (s.peor es el del momento del golpe).
export function masDanado(Q) {
  const B = [...Q.regiones.get(Q.suceso.region).barrios.values()].filter((b) => danadas(b.I).length);
  return B.sort((a, b) => danadas(b.I).length - danadas(a.I).length)[0]?.tile ?? null;
}
export function textoSuceso(s) {
  const c = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const L = [s.casas && c(s.casas, 'casa dañada', 'casas dañadas'), s.heridos && c(s.heridos, 'familia con heridos', 'familias con heridos'), s.puestos && c(s.puestos, 'puesto de trabajo dañado', 'puestos de trabajo dañados')].filter(Boolean);
  return `${L.length ? `Dejó ${L.length > 1 ? `${L.slice(0, -1).join(', ')} y ${L.at(-1)}` : L[0]}.` : 'No dejó daños.'}${s.salvadas ? ` Lo que construiste antes salvó ${c(s.salvadas, 'casa', 'casas')}.` : ''}`;
}

function pasarRegion(T, antes, semilla) {
  const w = T.w, r = T.region, { flota, avisos } = pasarCampo(T, semilla);
  const vivas = new Map(w.firms.map((f) => [f.id, f]));
  // Empresas en regla: el motor las devuelve hacia su informalidad de siempre; el tope las sostiene mientras dura.
  for (const [id, z] of T.topes) {
    const f = vivas.get(id);
    if (!f || w.t > z.hasta) { T.topes.delete(id); continue; }
    f.e = Math.min(f.e, z.max);
  }
  for (const [id, N] of T.negocios) {
    if (!vivas.has(id)) { quitarNegocio(T, id); continue; }
    for (const p of N.puestos) if (p.dano != null && w.t - p.dano >= SOLOS) p.dano = null;
    N.e0 = Math.max(N.e0, vivas.get(id).e);
    alDia(T, vivas.get(id));
  }
  T.creditos = T.creditos.filter((c) => {
    if (!vivas.has(c.id)) { avisos.push(`${c.nombre} cerró sin terminar de pagar el crédito.`); return false; }
    return c.quedan > 0;
  });
  const plata = aporte(T);
  T.caja.fondo += plata.total;
  // El aporte fijo se le cobra al país cuando se gasta (pagar); aquí va solo lo que sale por mantener obras y lo que entra de aquí.
  const neto = plata.mant - plata.entra - plata.cuotas;
  if (neto) w.settlement += neto / ((w.hist.at(-1).gdp * 1000) / 4);
  for (const c of T.creditos) c.quedan--;
  for (const o of T.obras) if (o.listaEn === w.t) { avisos.push(OBRAS[o.tipo].lista); flota.push({ tile: o.tile, texto: 'Obra lista', bueno: true }); }
  for (const o of T.chicas) if (CHICAS[o.tipo].tarda && o.listaEn === w.t) { avisos.push(`Queda listo: ${CHICAS[o.tipo].nombre.toLowerCase()}.`); flota.push({ tile: o.tile, c: o.c, texto: 'Obra lista', bueno: true }); }
  efectosDeObras(T, r);
  let arregladas = 0;
  for (const b of T.barrios.values()) {
    for (const h of b.I.casas) if (h.dano != null && w.t - h.dano >= SOLOS) h.dano = null;
    for (const h of b.I.casas) if (h.dano == null && h.informal && h.titulo != null && w.t - h.titulo >= 2 && tieneAgua(b, h)) { h.informal = false; h.mia = true; arregladas++; }
    b.informal = b.I.casas.some((h) => h.informal);
  }
  if (arregladas) avisos.push(arregladas === 1 ? 'Una familia con título y agua arregló su casa.' : `${arregladas} familias con título y agua arreglaron su casa.`);
  T.humor *= 0.8;
  for (const f of T.familias) vivir(T, f, vivas);
  revisarPedidos(T);
  for (const [i, b] of T.barrios) { const d = vida(T, b).valor - (antes.get(i) ?? 0); if (antes.has(i) && Math.abs(d) >= 4) flota.push({ tile: b.tile, texto: `${d > 0 ? '+' : '−'}${Math.round(Math.abs(d))} vida`, bueno: d > 0 }); }
  T.hist.push(foto(T));
  for (const a of avisos) w.log('social', `${T.region.name}: ${a}`);
  return { flota, avisos, plata };
}

// Las obras corren hacia arriba lo que la región sostiene. INV: suma a la misma velocidad del motor (P.*Speed), así el tope es base + bono y
// no crece sin fin. TRAMPA: no se toca r.health0 ni r.sec0: el motor divide por ellos y el bono se anularía solo.
function efectosDeObras(T, r) {
  const L = lista(T), B = [...T.barrios.values()], E = empresas(T);
  const agua = Math.max(0, conAgua(T) - T.agua0);   // solo el agua que llevó quien juega
  // Con menos coca y menos minería ilegal hay menos grupos armados y menos extorsión.
  r.sec += P.secSpeed * 0.12 * limpio(T);
  if (!L.length && !T.chicas.length && !agua) return;
  const deBarrios = (k) => suma(B.map((b) => suma(b.I.casas.map((h) => servicio(T, b.tile, h, k))) / b.I.casas.length)) / B.length;
  const conVia = E.filter((f) => { const t = baldosaDe(T, f); return t && cerca(T, t, 'via'); });
  r.health += P.healthSpeed * (0.35 * deBarrios('hospital') + 0.15 * agua);
  // TRAMPA: con fronteras, escuela() (src/fronteras.js) vuelve a calcular r.hc cada trimestre y borraría lo sumado; lo que se acumula ahí es r.calidad, a la misma velocidad.
  if (T.w.fr) r.calidad += (P.hcSpeed * 0.2 * deBarrios('colegio')) / r.hc0;
  else r.hc += P.hcSpeed * 0.2 * deBarrios('colegio');
  r.sec += P.secSpeed * 0.2 * deBarrios('policia');
  if (E.length) r.infra += P.infraSpeed * 0.2 * (conVia.length / E.length);
  for (const f of conVia) if (!T.vias.has(f.id)) { T.vias.set(f.id, true); bajarCosto(f, 0.04); }
}

// ------------------------------------------------------------ las familias

// Dos familias por región. La primera vive de vender en la calle y tiene hijos; en la segunda, uno trabaja en un negocio del mapa y cuida a su mamá.
// De estas listas sale la gente de cada partida. INV: el nombre de quien vende termina en un solo apellido (`corto` se lo quita), y ningún apellido de `casas` está en APELLIDOS: serían tocayos de un vecino.
const GENTE = {
  caribe: {
    vende: ['Yadira Pertuz', 'Denis Julio', 'Candelaria Mercado', 'Nellys Padilla', 'Zenith Castro'], hijos: ['hijo Breiner', 'hija Yulieth', 'hijo Jesús David', 'hija Keila', 'hijo Moisés'],
    oficios: ['Vende fritos en la playa', 'Vende frutas en el malecón', 'Vende bollos y queso en la esquina', 'Vende raspao en la plaza'],
    casas: ['Epiayú', 'Blanco', 'Torregrosa', 'Narváez', 'Simanca'], trabaja: ['Jairo', 'Álvaro', 'Ledys', 'Manuel', 'Osiris'], mayores: ['Remedios', 'Josefa', 'Digna', 'Petrona', 'Ana Dolores'], viajes: ['en moto', 'en bus hasta la capital', 'en canoa por la ciénaga', 'en el carro de un vecino'],
  },
  antioquia: {
    vende: ['Marta Zapata', 'Gloria Builes', 'Dora Echeverri', 'Beatriz Tobón', 'Luz Elena Agudelo'], hijos: ['hija Salomé', 'hijo Emmanuel', 'hija Mariana', 'hijo Samuel', 'hija Isabela'],
    oficios: ['Vende arepas en la esquina', 'Vende empanadas en la terminal', 'Vende flores en el semáforo', 'Vende mazamorra por las casas'],
    casas: ['Giraldo', 'Úsuga', 'Bedoya', 'Marín', 'Gallego'], trabaja: ['Óscar', 'Rubén', 'Liliana', 'Darío', 'Nelson'], mayores: ['Amparo', 'Ligia', 'Rosalba', 'Fabiola', 'Inés'], viajes: ['en chiva', 'en taxi', 'en moto por la trocha', 'en el bus del pueblo'],
  },
  andina: {
    vende: ['Sandra Cárdenas', 'Yolanda Sarmiento', 'Nancy Rubiano', 'Esperanza Páez', 'Flor Alba Nieto'], hijos: ['hijo Nicolás', 'hija Laura', 'hijo Santiago', 'hija Danna', 'hijo Julián'],
    oficios: ['Vende tintos y empanadas', 'Vende almojábanas en el paradero', 'Vende dulces en los buses', 'Vende gorros y paraguas en la calle'],
    casas: ['Rojas', 'Castiblanco', 'Garzón', 'Sánchez', 'Beltrán'], trabaja: ['Diego', 'Wilson', 'Marcela', 'Gonzalo', 'Johana'], mayores: ['Blanca', 'Rosa Elvira', 'Hortensia', 'Mercedes', 'Graciela'], viajes: ['en dos buses', 'en taxi', 'en bus y a pie', 'en el carro de un vecino'],
  },
  santanderes: {
    vende: ['Luz Dary Carreño', 'Nelly Villamizar', 'Socorro Duarte', 'Aura Jaimes', 'Belkis Rondón'], hijos: ['hija Valentina', 'hijo Brayan', 'hija Karen', 'hijo Sergio', 'hija Dayana'],
    oficios: ['Vende obleas en el parque', 'Vende pasteles de yuca en la terminal', 'Vende limonada en el puente', 'Vende bocadillos en la carretera'],
    casas: ['Suárez', 'Sepúlveda', 'Vera', 'Camacho', 'Rangel'], trabaja: ['Édgar', 'Ramiro', 'Yaneth', 'Libardo', 'Claudia'], mayores: ['Ofelia', 'Teresa', 'Eulalia', 'Hilda', 'Margarita'], viajes: ['en bus por la montaña', 'en moto por la trocha', 'en la camioneta de un vecino', 'en taxi'],
  },
  pacifico: {
    vende: ['Rosa Mosquera', 'Marleny Cuesta', 'Luz Marina Ibargüen', 'Nidia Arboleda', 'Deyanira Mina'], hijos: ['hijo Kevin', 'hija Dayra', 'hijo Yeison', 'hija Luz Ángela', 'hijo Stiven'],
    oficios: ['Vende comida en la calle', 'Vende pescado en la galería', 'Vende cocadas en el muelle', 'Vende chontaduro en la esquina'],
    casas: ['Angulo', 'Banguera', 'Grueso', 'Sinisterra', 'Montaño'], trabaja: ['Wilmer', 'Édinson', 'Nilsa', 'Harold', 'Marlin'], mayores: ['Carmen', 'Tomasa', 'Juana', 'Modesta', 'Ana Julia'], viajes: ['en lancha', 'en canoa', 'en moto por el destapado', 'en el bote de un vecino'],
  },
  llanos: {
    vende: ['Nubia Cuéllar', 'Amanda Peralta', 'Miryam Riveros', 'Leonor Ávila', 'Dora Inés Pulido'], hijos: ['hijo Esteban', 'hija Luisa', 'hijo Camilo', 'hija Paula', 'hijo Duván'],
    oficios: ['Vende pescado en el puerto', 'Vende casabe en la plaza', 'Vende jugos de copoazú', 'Vende hayacas en la terminal'],
    casas: ['Tovar', 'Yucuna', 'Macías', 'Cisneros', 'Bejarano'], trabaja: ['Freddy', 'Elkin', 'Rocío', 'Albeiro', 'Sonia'], mayores: ['Elisa', 'Bárbara', 'Celmira', 'Rosario', 'Ernestina'], viajes: ['en lancha por el río', 'en canoa', 'en moto por la sabana', 'en camión por la trocha'],
  },
};
// Lo que piden, además de lo urgente (elegirPedido).
const PIDEN = [['agua', 'colegio', 'policia', 'titulos', 'parque'], ['hospital', 'agua', 'calles', 'titulos', 'policia']];
// `semilla`: la suerte de la partida. INV: sinDecidir pasa la misma, así los dos países tienen las mismas familias. Sin ella, siempre las primeras de cada lista.
function crearFamilias(T, semilla, k) {
  const azar = semilla ? makeRng(semilla * 4093 + 37 * k + 3) : null, uno = (L) => L[azar ? Math.floor(azar.next() * L.length) : 0];
  const mezclar = (L) => (azar ? L.map((x) => [azar.next(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x) : L);
  const todos = [...T.barrios.values()].sort((a, b) => a.tile.dist - b.tile.dist), ranchos = todos.filter((b) => b.informal), B = ranchos.length > 1 ? ranchos : todos;
  const emp = empresas(T).filter((f) => baldosaDe(T, f)).sort((a, b) => margen(a) - margen(b));   // trabaja en uno de los tres negocios que menos ganan: hay algo que cuidar
  const G = GENTE[T.region.id], viven = azar ? mezclar(B) : [B[Math.floor(B.length * 0.35)], B[Math.floor(B.length * 0.8)]];
  const nombre = uno(G.vende), hijo = uno(G.hijos), cabeza = uno(G.trabaja), mayor = uno(G.mayores);
  return [
    { nombre, corto: nombre.replace(/ \S+$/, ''), hijo: hijo.slice(5), quienes: `Vive con su ${hijo}, de ${uno([9, 6, 7, 8, 10, 11])} años.`, oficio: uno(G.oficios), base: 1100, trabajo: null },
    { nombre: `Los ${uno(G.casas)}`, cabeza, mayor, viaje: uno(G.viajes), quienes: `${cabeza} y su mamá ${mayor}, de ${uno([71, 67, 69, 74, 78, 81])} años.`, base: 1500, trabajo: uno(emp.slice(0, 3))?.id ?? null },
  ].map((g, n) => {
    const barrio = viven[n], casa = barrio.I.casas[n];
    casa.nombre = g.nombre;
    return { corto: g.nombre, ...g, id: `${T.region.id}${n}`, orden: mezclar(PIDEN[n]), barrio, casa, animo: 50, animo0: 50, bono: 0, mio: 0, golpe: 0, espera: 0, pedido: null, cumplidos: 0, historia: [] };
  });
}
export const empresaDe = (T, f) => (f.trabajo == null ? null : T.w.firms.find((x) => x.id === f.trabajo) ?? null);
// Su puesto en el negocio, o null si todavía no se ha entrado a mirarlo.
export const puestoDe = (T, f) => T.negocios.get(f.trabajo)?.puestos.find((p) => p.nombre === f.cabeza) ?? null;
export const oficioDe = (T, f) => { if (f.hijo) return f.oficio; const e = empresaDe(T, f); return e ? `${f.cabeza} trabaja en ${nombreDe(e)}` : `${f.cabeza} está sin empleo y se rebusca`; };

// Ingreso del hogar al mes, en miles de pesos. Quien vende en la calle vive de lo que la gente compra (IVA, demanda, crimen); la otra familia, de un salario.
export function ingreso(T, f) {
  const r = T.region, m = T.w.macro;
  if (f.hijo) return f.base * r.d ** 1.5 * (1.19 / (1 + T.w.policy.vat)) ** 3 * (1 - 0.2 * Math.max(-0.5, r.crime / r.crimeBase - 1)) * (cerca(T, f.barrio.tile, 'via') ? 1.08 : 1) * (1 - f.golpe);
  const e = empresaDe(T, f), mio = e && puestoDe(T, f)?.mio;
  return e ? f.base * m.realWage * (esInformal(e) && !mio?.formal ? 0.9 : 1.1) * (mio?.capaz ? 1.06 : 1) * (1 - f.golpe) : 600 * r.d * (1 - f.golpe);
}
const metaAnimo = (T, f) => clamp(48 + 0.7 * (vida(T, f.barrio, f.casa).valor - 34) + 55 * clamp(ingreso(T, f) / f.base - 1, -0.6, 0.6) + f.bono, 0, 100);

// `texto(f)`: cómo lo pide cada familia (f.hijo: vende en la calle; f.cabeza y f.mayor: la otra).
const PEDIDO = {
  casa: { texto: () => 'Que les ayuden a reparar la casa.', listo: (T, f) => f.casa.dano == null, gracias: () => 'La casa volvió a estar en pie.' },
  agua: { texto: (f) => (f.hijo ? 'Que llegue agua limpia al barrio. Hoy la compra en carrotanque.' : `Agua limpia para la casa: ${f.mayor} no puede cargar baldes.`), listo: (T, f) => tieneAgua(f.barrio, f.casa), gracias: () => 'Ya abren la llave y sale agua.' },
  colegio: { texto: (f) => `Una escuela cerca. ${f.hijo} camina más de una hora para llegar.`, listo: (T, f) => servicio(T, f.barrio.tile, f.casa, 'colegio') > 0, gracias: (f) => `${f.hijo} estudia a pocas cuadras de la casa.` },
  hospital: { texto: (f) => `Un médico cerca. A ${f.mayor} la llevan ${f.viaje} cuando se enferma.`, listo: (T, f) => servicio(T, f.barrio.tile, f.casa, 'hospital') > 0, gracias: (f) => `A ${f.mayor} la atienden cerca de la casa.` },
  policia: { texto: (f) => (f.hijo ? 'Policía cerca: la han robado dos veces este año.' : `Policía cerca: ${f.cabeza} llega de noche y le da miedo.`), listo: (T, f) => servicio(T, f.barrio.tile, f.casa, 'policia') === 1, gracias: () => 'Vuelven a salir de noche.' },
  titulos: { texto: (f) => (f.hijo ? 'El título de la casa donde ha vivido siempre.' : `El título de la casa: la construyó el papá de ${f.cabeza}.`), listo: (T, f) => f.casa.titulo != null, gracias: () => 'La casa ya es de ellos, con papeles.' },
  calles: { texto: (f) => `Pavimentar la calle: con lluvia ${f.mayor} no puede salir.`, listo: (T, f) => conRed(f.barrio.I, 'calle').has(f.casa), gracias: (f) => `${f.mayor} vuelve a salir a caminar.` },
  parque: { texto: (f) => `Un parque al lado, para que ${f.hijo} juegue.`, listo: (T, f) => servicio(T, f.barrio.tile, f.casa, 'parque') > 0, gracias: (f) => `${f.hijo} pasa las tardes en el parque.` },
  iva: { texto: () => 'Que baje el IVA: la gente compra menos en la calle.', listo: (T) => T.w.policy.vat <= 0.19, gracias: () => 'Con el IVA más bajo volvió la clientela.' },
  empresa: { texto: (f) => `Que no cierre el negocio donde trabaja ${f.cabeza}.`, listo: (T, f) => { const e = empresaDe(T, f); return !!e && !enApuros(e); }, gracias: (f) => `El negocio de ${f.cabeza} salió del apuro.` },
  seguro: { texto: (f) => `Salud y pensión para ${f.cabeza}: el negocio donde trabaja no se las paga.`, listo: (T, f) => { const e = empresaDe(T, f); return !!e && (!esInformal(e) || !!puestoDe(T, f)?.mio.formal); }, gracias: (f) => `${f.cabeza} ya tiene salud y pensión.` },
  empleo: { texto: (f) => `Trabajo para ${f.cabeza}. Consigue más fácil si hay menos desempleo o si se capacita.`, listo: (T, f) => !!empresaDe(T, f), gracias: (f) => `${f.cabeza} volvió a tener salario.` },
};
// Los que solo se cumplen si alguien los atiende: los demás a veces se arreglan solos, y eso no suma a la aprobación.
const DE_QUIEN_JUEGA = ['agua', 'colegio', 'hospital', 'policia', 'titulos', 'calles', 'parque'];
export const textoPedido = (f) => (f.pedido ? PEDIDO[f.pedido.k].texto(f) : null);
function elegirPedido(T, f) {
  const urge = f.hijo ? (T.w.policy.vat > 0.205 ? ['iva'] : []) : !empresaDe(T, f) ? ['empleo'] : empresaDe(T, f).lossStreak > 0 ? ['empresa'] : [];
  const k = ['casa', ...urge, ...f.orden, ...(f.hijo ? [] : ['seguro'])].find((x) => !PEDIDO[x].listo(T, f));
  return k ? { k, desde: T.w.t } : null;
}
export const contar = (T, f, texto, bueno = true) => f.historia.unshift({ t: T.w.t, texto, bueno });

// Se llama al hacer algo y al pasar el trimestre: un pedido cumplido se agradece y sale el siguiente.
function revisarPedidos(T) {
  for (const f of T.familias) {
    const p = f.pedido;
    if (p && PEDIDO[p.k].listo(T, f)) {
      contar(T, f, PEDIDO[p.k].gracias(f)); f.bono = clamp(f.bono + 10, -30, 30); f.cumplidos++;
      if (DE_QUIEN_JUEGA.includes(p.k)) f.mio = Math.min(f.mio + 10, 20);
      f.animo = clamp(f.animo + 6, 0, 100);
      f.pedido = elegirPedido(T, f);
    } else if (!p) f.pedido = elegirPedido(T, f);
    else if ((p.k === 'empresa' || p.k === 'seguro') && !empresaDe(T, f)) f.pedido = elegirPedido(T, f);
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
    if (E.length) { const e = E[Math.floor(b * E.length)]; f.trabajo = e.id; if (T.negocios.has(e.id)) contratar(T.negocios.get(e.id), e, f.cabeza); contar(T, f, `${f.cabeza} consiguió trabajo en ${nombreDe(e)}.`); }
  }
  const riesgo = (tieneAgua(f.barrio, f.casa) ? 0.03 : 0.14) + 2 * r.sick, atiende = servicio(T, f.barrio.tile, f.casa, 'hospital') > 0;
  if (c < riesgo) {
    f.golpe = atiende ? 0.04 : 0.2;
    contar(T, f, `${f.hijo ?? f.mayor} se enfermó${tieneAgua(f.barrio, f.casa) ? '' : ' por el agua'}. ${atiende ? 'El médico queda cerca y no perdieron días de trabajo.' : 'Perdieron días de trabajo buscando médico.'}`, atiende);
  }
  const p = f.pedido;
  if (p && T.w.t - p.desde === 6) { f.bono = clamp(f.bono - 8, -30, 30); contar(T, f, 'Siguen esperando lo que pidieron.', false); }
  f.bono *= 0.97; f.mio *= 0.97;
  // Lo urgente (el IVA, el negocio en pérdidas, el desempleo) pasa adelante de lo demás.
  const n = elegirPedido(T, f);
  if (p && n && ['casa', 'iva', 'empresa', 'empleo'].includes(n.k) && n.k !== p.k) f.pedido = n;
  f.animo += 0.4 * (metaAnimo(T, f) - f.animo);
}
export const votaria = (f) => f.animo >= 50;
export { puestosDe };
export const sectorDe = (f) => SECTORS[f.sector].name;
