// En el terreno: una región (el Pacífico) donde cada edificio se toca, se construye en un lote y viven dos familias con nombre.
// Reglas sin DOM: las usan la pantalla (toque.js) y la prueba (tools/toque.prueba.js).
// INV: sin acciones, el país es el mismo del motor solo, cifra por cifra: aquí nada consume w.rng (azar propio T.rng) ni escribe en w
//      hasta que se toque algo. Lo mira la primera prueba.
// INV: la plata sale de w.settlement (pago único que el motor cobra en el trimestre siguiente); solo se le pasa lo que se gasta.
// INV: los barrios, las obras y las casas de las familias tienen baldosa fija (T.fijas → Ocupacion.fijas): ninguna empresa nueva las tapa.
import { createWorld, step } from '../model.js';
import { DEFAULT_POLICY, P, SECTORS } from '../config.js';
import { makeRng } from '../rng.js';
import { hash } from '../game/map.js';

export const REGION = 'pacifico', ACCIONES = 5, FONDO0 = 900, APORTE = 240;   // plata en miles de millones de pesos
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

const NOMBRES = {
  servicios: ['Tienda La Marea', 'Restaurante El Manglar', 'Ferretería San Pacho', 'Panadería La Espiga', 'Plaza La Minga', 'Hotel Bahía', 'Droguería El Carmen', 'Taller Los Primos', 'Almacén Currulao', 'Pescadería El Estero', 'Peluquería Brisas', 'Modistería Doña Luz', 'Transportes Atrato', 'Cevichería La Ola', 'Lavandería Clarita', 'Miscelánea El Faro'],
  agro: ['Finca La Chirimoya', 'Finca El Chontaduro', 'Finca Los Cocos', 'Finca Borojó'],
  mineria: ['Mina La Quebrada', 'Mina El Tambo', 'Mina Río Arriba'],
  manufactura: ['Fábrica Atunera', 'Aserrío El Roble', 'Fábrica La Palma'],
  tecnologia: ['Talleres Marimba', 'Datos del Mar'],
};
export const nombreDe = (f) => { const l = NOMBRES[f.sector]; return l[Math.floor(hash(f.id, 5, 3) * l.length)]; };

// ------------------------------------------------------------ crear

// `oc`: función que devuelve la Ocupacion viva (en pantalla es la de la vista, que se rehace al cambiar de calidad).
export function crearToque({ w, oc, map }) {
  const region = w.regions.find((r) => r.id === REGION);
  const T = {
    w, oc, map, region, rng: makeRng(w.seed * 6007 + 29), quedan: ACCIONES, fondo: FONDO0, humor: 0,
    barrios: new Map(), obras: [], topes: new Map(), creditos: [], vias: new Map(), familias: [], hist: [], tocado: false,
    fijas: { region: REGION, obras: new Map(), casas: new Map() },
  };
  for (const h of oc().houses) if (h.region === REGION) nuevoBarrio(T, h.tile, h.informal);
  T.familias = crearFamilias(T);
  for (const f of T.familias) { f.animo = f.animo0 = metaAnimo(T, f); f.pedido = elegirPedido(T, f); }
  T.hist.push(foto(T));
  return T;
}
export function mundo({ seed = 1, policy = {} } = {}) { return createWorld({ seed, policy: { ...DEFAULT_POLICY, focus: {}, ...policy } }); }

function nuevoBarrio(T, tile, informal) {
  const b = { tile, informal, agua: false, titulos: null, calles: false };
  T.barrios.set(tile.idx, b);
  T.fijas.casas.set(tile.idx, b);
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
  if (tile?.region !== REGION) return null;
  const o = T.obras.find((x) => x.tile.idx === tile.idx);
  if (o) return { tipo: 'obra', tile, o };
  const b = T.barrios.get(tile.idx);
  if (b) return { tipo: 'barrio', tile, b };
  for (const [id, s] of T.oc().slots) {
    if (s.tile.idx !== tile.idx) continue;
    const f = T.w.firms.find((x) => x.id === id);
    return f ? { tipo: 'empresa', tile, f } : null;   // cerrando: el edificio todavía se está yendo
  }
  return { tipo: 'lote', tile };
}
export const lotesLibres = (T) => T.map.byRegion[REGION].filter((t) => queHay(T, t)?.tipo === 'lote');

// A quién alcanza una obra si se pone en esa baldosa.
export function alcance(T, tipo, tile) {
  const R = OBRAS[tipo].radio;
  return {
    barrios: [...T.barrios.values()].filter((b) => dist(b.tile, tile) <= R),
    negocios: empresas(T).filter((f) => { const t = baldosaDe(T, f); return t && dist(t, tile) <= R; }),
    baldosas: T.map.byRegion[REGION].filter((t) => dist(t, tile) <= R),
  };
}

// ------------------------------------------------------------ cómo va cada cosa

// Vida de un barrio, de 0 a 100, y de dónde sale (la ficha muestra las partes).
export function vida(T, b) {
  const r = T.region, crimen = Math.max(-0.5, r.crime / r.crimeBase - 1), pol = cerca(T, b.tile, 'policia');
  const partes = [
    ['Agua limpia', 14, tieneAgua(T, b)], ['Casas arregladas', 10, !b.informal], ['Títulos de propiedad', 6, b.titulos != null], ['Calles pavimentadas', 6, b.calles],
    ['Colegio cerca', 9, cerca(T, b.tile, 'colegio')], ['Hospital cerca', 9, cerca(T, b.tile, 'hospital')], ['Policía cerca', 7, pol], ['Parque al lado', 6, cerca(T, b.tile, 'parque')],
  ];
  const v = 34 + suma(partes.map(([, n, si]) => (si ? n : 0))) - 90 * (r.u - r.u0) - (pol ? 6 : 14) * crimen - 60 * r.sick;
  return { valor: clamp(v, 0, 100), partes };
}
export const apoyo = (T) => clamp(suma([...T.barrios.values()].map((b) => vida(T, b).valor)) / T.barrios.size + 0.25 * (suma(T.familias.map((f) => f.animo - f.animo0)) / T.familias.length) + T.humor, 0, 100);

// En apuros: el motor cierra una empresa tras tres trimestres seguidos con pérdidas (f.lossStreak).
export const margen = (f) => (f.sales > 0 ? f.profit / f.sales : 0);
export const enApuros = (f) => f.lossStreak > 0 || margen(f) < 0.02;
export const esInformal = (f) => f.e > 0.5;

export function aporte(T) {
  const barriosAlDia = [...T.barrios.values()].filter((b) => !b.informal && b.titulos != null).length, formales = empresas(T).filter((f) => T.topes.has(f.id) && !esInformal(f)).length;
  const cuotas = suma(T.creditos.map((c) => c.cuota)), mant = suma(lista(T).map((o) => OBRAS[o.tipo].mant));
  return { base: APORTE, predial: 8 * barriosAlDia, negocios: 10 * formales, cuotas, mant, total: APORTE + 8 * barriosAlDia + 10 * formales + cuotas - mant };
}
const foto = (T) => ({ t: T.w.t, apoyo: apoyo(T), fondo: T.fondo });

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
  agua: { nombre: 'Llevar agua', icono: 'globo', costo: 110, hace: 'Tubería para este barrio.' },
  titulos: { nombre: 'Dar títulos de propiedad', icono: 'politica', costo: 50, hace: 'La casa es de quien vive en ella. Con títulos y agua, en dos trimestres la gente la arregla.' },
  calles: { nombre: 'Pavimentar las calles', icono: 'via', costo: 70, hace: 'Se camina sin barro. Mejora la vida del barrio.' },
  reubicar: { nombre: 'Reubicar el barrio', icono: 'flecha', costo: 180, lugar: true, hace: 'Tú escoges el lote. Aquí queda un lote libre, pero a la gente no le gusta que la muevan.' },
  demoler: { nombre: 'Quitar la obra', icono: 'cerrar', costo: 20, hace: 'Deja de costar cada trimestre y el lote queda libre.' },
};
export function accionesDe(T, q) {
  if (!q) return [];
  if (q.tipo === 'empresa') return [...(esInformal(q.f) ? ['formalizar', 'multar', 'tolerar'] : ['tramites', 'inspeccionar']), 'credito', ...(enApuros(q.f) ? ['cerrar'] : [])];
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
  if (T.quedan < 1) return 'Ya usaste las cinco acciones de este trimestre.';
  if (costoDe(k) > T.fondo) return `Faltan ${Math.ceil(costoDe(k) - T.fondo)} mil millones en el fondo.`;
  return null;
}

// Pasa plata del fondo al presupuesto del país: el motor la cobra como fracción del PIB del trimestre.
function pagar(T, x) {
  T.fondo -= x;
  T.w.settlement += x / ((T.w.hist.at(-1).gdp * 1000) / 4);
}
const bajarCosto = (f, k) => { f.A *= 1 + k; };

// Hace la acción. `destino`: baldosa para reubicar. Devuelve { ok, texto, flota: [{ tile, texto, bueno }] } o { ok: false, texto }.
export function hacer(T, k, tile, destino = null) {
  const q = queHay(T, tile), no = !q || !accionesDe(T, q).includes(k) ? 'Aquí no se puede hacer eso.' : motivo(T, k, q);
  if (no) return { ok: false, texto: no };
  if (ACCION[k]?.lugar && queHay(T, destino)?.tipo !== 'lote') return { ok: false, texto: 'Ese lote está ocupado.' };
  const { b, f } = q, antes = b ? vida(T, b).valor : 0, flota = [];
  let texto;
  T.quedan--; T.tocado = true;
  if (costoDe(k)) pagar(T, costoDe(k));
  if (ACCION[k]?.gana) pagar(T, -ACCION[k].gana);
  const di = (t, bueno = true, en = tile) => flota.push({ tile: en, texto: t, bueno });
  if (OBRAS[k]) {
    const o = { tipo: k, tile, desde: T.w.t, listaEn: T.w.t + OBRAS[k].tarda };
    T.obras.push(o); T.fijas.obras.set(tile.idx, o);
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
  } else if (k === 'agua') { b.agua = true; texto = 'El barrio ya tiene agua limpia.'; }
  else if (k === 'titulos') { b.titulos = T.w.t; texto = 'Las familias del barrio reciben los títulos de sus casas.'; }
  else if (k === 'calles') { b.calles = true; texto = 'Las calles del barrio quedan pavimentadas.'; }
  else if (k === 'reubicar') {
    T.barrios.delete(tile.idx); T.fijas.casas.delete(tile.idx);
    Object.assign(b, { tile: destino, agua: false, calles: false });
    T.barrios.set(destino.idx, b); T.fijas.casas.set(destino.idx, b);
    T.humor -= 4;
    for (const x of T.familias) if (x.barrio === b) { x.bono -= 12; contar(T, x, 'Los movieron de barrio. Dejaron atrás a los vecinos de siempre.', false); }
    texto = 'El barrio se muda al lote nuevo.'; di('Barrio nuevo', true, destino);
  } else if (k === 'demoler') {
    T.obras = T.obras.filter((o) => o !== q.o); T.fijas.obras.delete(tile.idx); texto = `Se quita la obra: ${OBRAS[q.o.tipo].nombre.toLowerCase()}.`; di('Lote libre');
  }
  if (b && k !== 'reubicar') di(`+${Math.round(vida(T, b).valor - antes)} vida`);
  T.w.log('social', `Pacífico: ${texto}`);
  revisarPedidos(T);
  return { ok: true, texto, flota };
}

// ------------------------------------------------------------ el trimestre

export function trimestre(T) {
  const w = T.w, r = T.region, antes = new Map([...T.barrios].map(([i, b]) => [i, vida(T, b).valor])), flota = [], avisos = [];
  step(w);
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
  T.fondo += plata.total;
  // El aporte fijo se le cobra al país cuando se gasta (pagar); aquí va solo lo que sale por mantener obras y lo que entra de aquí.
  const neto = plata.mant - plata.predial - plata.negocios - plata.cuotas;
  if (neto) w.settlement += neto / ((w.hist.at(-1).gdp * 1000) / 4);
  for (const c of T.creditos) c.quedan--;
  for (const o of T.obras) if (o.listaEn === w.t) { avisos.push(OBRAS[o.tipo].lista); flota.push({ tile: o.tile, texto: 'Obra lista', bueno: true }); }
  efectosDeObras(T, r);
  for (const b of T.barrios.values()) if (b.informal && b.titulos != null && tieneAgua(T, b) && w.t - b.titulos >= 2) { b.informal = false; avisos.push('Un barrio con títulos y agua arregló sus casas.'); }
  T.humor *= 0.8;
  T.quedan = ACCIONES;
  for (const f of T.familias) vivir(T, f, vivas);
  revisarPedidos(T);
  for (const [i, b] of T.barrios) { const d = vida(T, b).valor - (antes.get(i) ?? 0); if (antes.has(i) && Math.abs(d) >= 4) flota.push({ tile: b.tile, texto: `${d > 0 ? '+' : '−'}${Math.round(Math.abs(d))} vida`, bueno: d > 0 }); }
  T.hist.push(foto(T));
  for (const a of avisos) w.log('social', `Pacífico: ${a}`);
  return { flota, avisos };
}

// Las obras corren hacia arriba lo que la región sostiene. INV: suma a la misma velocidad del motor (P.*Speed), así el tope es base + bono y
// no crece sin fin. TRAMPA: no se toca r.health0 ni r.sec0: el motor divide por ellos y el bono se anularía solo.
function efectosDeObras(T, r) {
  const L = lista(T), B = [...T.barrios.values()], E = empresas(T);
  if (!L.length && !B.some((b) => b.agua)) return;
  const deBarrios = (k) => B.filter((b) => cerca(T, b.tile, k)).length / B.length;
  const conVia = E.filter((f) => { const t = baldosaDe(T, f); return t && cerca(T, t, 'via'); });
  const agua = B.filter((b) => tieneAgua(T, b)).length / B.length;
  r.health += P.healthSpeed * (0.35 * deBarrios('hospital') + 0.15 * agua);
  r.hc += P.hcSpeed * 0.2 * deBarrios('colegio');
  r.sec += P.secSpeed * 0.2 * deBarrios('policia');
  if (E.length) r.infra += P.infraSpeed * 0.2 * (conVia.length / E.length);
  for (const f of conVia) if (!T.vias.has(f.id)) { T.vias.set(f.id, true); bajarCosto(f, 0.04); }
}

// ------------------------------------------------------------ las familias

function crearFamilias(T) {
  const B = [...T.barrios.values()].sort((a, b) => a.tile.dist - b.tile.dist);
  const emp = empresas(T).filter((f) => baldosaDe(T, f)).sort((a, b) => margen(a) - margen(b));   // Wilmer trabaja en el negocio que menos gana: hay algo que cuidar
  return [
    { id: 'rosa', nombre: 'Rosa Mosquera', corto: 'Rosa', quienes: 'Vive con su hijo Kevin, de 9 años.', oficio: 'Vende comida en la calle', barrio: B[Math.floor(B.length * 0.35)], base: 1100, orden: ['agua', 'colegio', 'policia', 'titulos', 'parque'] },
    { id: 'angulo', nombre: 'Los Angulo', corto: 'Los Angulo', quienes: 'Wilmer y su mamá Carmen, de 71 años.', trabajo: emp[0]?.id ?? null, barrio: B[Math.floor(B.length * 0.8)], base: 1500, orden: ['hospital', 'agua', 'calles', 'titulos', 'policia'] },
  ].map((f) => ({ ...f, animo: 50, animo0: 50, bono: 0, golpe: 0, espera: 0, pedido: null, cumplidos: 0, historia: [] }));
}
export const empresaDe = (T, f) => (f.trabajo == null ? null : T.w.firms.find((x) => x.id === f.trabajo) ?? null);
export const oficioDe = (T, f) => { if (f.id === 'rosa') return f.oficio; const e = empresaDe(T, f); return e ? `Wilmer trabaja en ${nombreDe(e)}` : 'Wilmer está sin empleo y se rebusca'; };

// Ingreso del hogar al mes, en miles de pesos. Rosa vive de lo que la gente compra (IVA, demanda, crimen); Wilmer, de su salario.
export function ingreso(T, f) {
  const r = T.region, m = T.w.macro;
  if (f.id === 'rosa') return f.base * r.d ** 1.5 * (1.19 / (1 + T.w.policy.vat)) ** 3 * (1 - 0.2 * Math.max(-0.5, r.crime / r.crimeBase - 1)) * (cerca(T, f.barrio.tile, 'via') ? 1.08 : 1) * (1 - f.golpe);
  const e = empresaDe(T, f);
  return e ? f.base * m.realWage * (esInformal(e) ? 0.9 : 1.1) * (1 - f.golpe) : 600 * r.d * (1 - f.golpe);
}
const metaAnimo = (T, f) => clamp(48 + 0.7 * (vida(T, f.barrio).valor - 34) + 55 * clamp(ingreso(T, f) / f.base - 1, -0.6, 0.6) + f.bono, 0, 100);

const PEDIDO = {
  agua: { texto: { rosa: 'Que llegue agua limpia al barrio. Hoy la compra en carrotanque.', angulo: 'Agua limpia para la casa: Carmen no puede cargar baldes.' }, listo: (T, f) => tieneAgua(T, f.barrio), gracias: 'Ya abre la llave y sale agua.' },
  colegio: { texto: { rosa: 'Un colegio cerca. Kevin camina más de una hora para llegar.' }, listo: (T, f) => cerca(T, f.barrio.tile, 'colegio'), gracias: 'Kevin estudia a pocas cuadras de la casa.' },
  hospital: { texto: { angulo: 'Un hospital cerca. A Carmen la llevan en lancha cuando se enferma.' }, listo: (T, f) => cerca(T, f.barrio.tile, 'hospital'), gracias: 'A Carmen la atienden cerca de la casa.' },
  policia: { texto: { rosa: 'Policía cerca: la han robado dos veces este año.', angulo: 'Policía cerca: Wilmer llega de noche y le da miedo.' }, listo: (T, f) => cerca(T, f.barrio.tile, 'policia'), gracias: 'Vuelven a salir de noche.' },
  titulos: { texto: { rosa: 'El título de la casa donde ha vivido siempre.', angulo: 'El título de la casa: la construyó el papá de Wilmer.' }, listo: (T, f) => f.barrio.titulos != null, gracias: 'La casa ya es de ellos, con papeles.' },
  calles: { texto: { angulo: 'Pavimentar la calle: con lluvia Carmen no puede salir.' }, listo: (T, f) => f.barrio.calles, gracias: 'Carmen vuelve a salir a caminar.' },
  parque: { texto: { rosa: 'Un parque al lado, para que Kevin juegue.' }, listo: (T, f) => cerca(T, f.barrio.tile, 'parque'), gracias: 'Kevin pasa las tardes en el parque.' },
  iva: { texto: { rosa: 'Que baje el IVA: la gente compra menos comida en la calle.' }, listo: (T) => T.w.policy.vat <= 0.19, gracias: 'Con el IVA más bajo volvió la clientela.' },
  empresa: { texto: { angulo: 'Que no cierre el negocio donde trabaja Wilmer.' }, listo: (T, f) => { const e = empresaDe(T, f); return !!e && !enApuros(e); }, gracias: 'El negocio de Wilmer salió del apuro.' },
  empleo: { texto: { angulo: 'Trabajo para Wilmer. Consigue más fácil si hay menos desempleo o si se capacita.' }, listo: (T, f) => !!empresaDe(T, f), gracias: 'Wilmer volvió a tener salario.' },
};
export const textoPedido = (f) => (f.pedido ? PEDIDO[f.pedido.k].texto[f.id] : null);
function elegirPedido(T, f) {
  const urge = f.id === 'rosa' ? (T.w.policy.vat > 0.205 ? ['iva'] : []) : !empresaDe(T, f) ? ['empleo'] : empresaDe(T, f).lossStreak > 0 ? ['empresa'] : [];
  const k = [...urge, ...f.orden].find((x) => !PEDIDO[x].listo(T, f));
  return k ? { k, desde: T.w.t } : null;
}
const contar = (T, f, texto, bueno = true) => f.historia.unshift({ t: T.w.t, texto, bueno });

// Se llama al hacer algo y al pasar el trimestre: un pedido cumplido se agradece y sale el siguiente.
function revisarPedidos(T) {
  for (const f of T.familias) {
    const p = f.pedido;
    if (p && PEDIDO[p.k].listo(T, f)) {
      contar(T, f, PEDIDO[p.k].gracias); f.bono = clamp(f.bono + 10, -30, 30); f.cumplidos++;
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
  if (f.trabajo != null && !vivas.has(f.trabajo)) { f.trabajo = null; contar(T, f, 'Cerró el negocio donde trabajaba Wilmer.', false); }
  else if (f.id === 'angulo' && f.trabajo == null && a < clamp(0.45 - 1.6 * r.u + (T.capacitados >= T.w.t ? 0.35 : 0), 0.05, 0.9)) {
    const E = empresas(T).filter((x) => baldosaDe(T, x) && !enApuros(x));
    if (E.length) { const e = E[Math.floor(b * E.length)]; f.trabajo = e.id; contar(T, f, `Wilmer consiguió trabajo en ${nombreDe(e)}.`); }
  }
  const riesgo = (tieneAgua(T, f.barrio) ? 0.03 : 0.14) + 2 * r.sick, atiende = cerca(T, f.barrio.tile, 'hospital');
  if (c < riesgo) {
    f.golpe = atiende ? 0.04 : 0.2;
    contar(T, f, `${f.id === 'rosa' ? 'Kevin' : 'Carmen'} se enfermó${tieneAgua(T, f.barrio) ? '' : ' por el agua'}. ${atiende ? 'El hospital queda cerca y no perdieron días de trabajo.' : 'Perdieron días de trabajo buscando médico.'}`, atiende);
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
