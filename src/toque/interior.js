// Por dentro de una baldosa: 8 × 8 lotes con casas, redes (tubería y calles) y obras pequeñas. Reglas puras de la cuadrícula: ni plata ni motor.
// INV: un lote es c = fila * 8 + columna; la columna va con i (x del mundo) y la fila con j (z del mundo).
// INV: las casas solo ocupan las columnas y filas 1 a 6: el borde queda libre y siempre hay por dónde rodearlas.
import { hash } from '../game/map.js';

export const N = 8, PASO = 0.11;   // PASO: lado del lote en baldosas (LOTE de v3d / 8)

// ancho: lotes por lado. radio: en baldosas, desde el centro de la obra; puede salir a los barrios de al lado. tarda: trimestres.
// `red`: se traza lote por lote desde la entrada y solo sirve si está conectada. `max`: solo va dentro de un negocio (negocios.js), y cuántas caben.
export const CHICAS = {
  tubo:    { nombre: 'Tubería', icono: 'globo', costo: 5, red: true, hace: 'Sale de la entrada del barrio. Una casa tiene agua si el tubo llega a su lado.' },
  calle:   { nombre: 'Calle', icono: 'via', costo: 3, red: true, hace: 'Sale de la entrada del barrio. Sirve a las casas que quedan a su lado.' },
  poste:   { nombre: 'Alumbrado', icono: 'sol', costo: 6, mant: 0, tarda: 0, ancho: 1, radio: 0.3, hace: 'Da la mitad de la seguridad que da la policía, a pocas casas.' },
  salud:   { nombre: 'Puesto de salud', icono: 'salud', costo: 110, mant: 6, tarda: 1, ancho: 1, radio: 1.3, hace: 'Atiende lo sencillo: vale la mitad de un hospital.' },
  escuela: { nombre: 'Escuela', icono: 'educacion', costo: 130, mant: 8, tarda: 1, ancho: 2, radio: 1.6, hace: 'Los niños de este barrio y de los de al lado estudian.' },
  policia: { nombre: 'Puesto de policía', icono: 'seguridad', costo: 90, mant: 6, tarda: 1, ancho: 1, radio: 1.6, hace: 'Baja el crimen y el miedo aquí y en los barrios de al lado.' },
  cancha:  { nombre: 'Cancha', icono: 'aprobacion', costo: 45, mant: 1, tarda: 0, ancho: 2, radio: 0.8, hace: 'Un sitio para jugar. Alcanza a todo el barrio.' },
  muro:    { nombre: 'Muro de contención', icono: 'capas', costo: 40, mant: 1, tarda: 0, ancho: 1, radio: 0.6, hace: 'Frena crecientes y deslizamientos: en este barrio se dañan tres de cada cuatro casas menos.' },
  bomberos: { nombre: 'Bomberos y rescate', icono: 'sirena', costo: 110, mant: 6, tarda: 1, ancho: 1, radio: 2.3, hace: 'Atienden cualquier fenómeno: aquí y en los barrios cercanos el daño baja a la mitad.' },
  parque:  { nombre: 'Parque', icono: 'corazon', costo: 15, mant: 0, tarda: 0, ancho: 1, radio: 0.27, hace: 'Un sitio para sentarse. Sirve a las casas cercanas.' },
  tienda:  { nombre: 'Tienda', icono: 'tienda', costo: 15, mant: 0, tarda: 0, ancho: 1, radio: 0.27, hace: 'Las casas cercanas compran sin ir lejos. Paga arriendo según las casas que atiende.' },
  mercado: { nombre: 'Mercado', icono: 'carrito', costo: 90, mant: 0, tarda: 1, ancho: 2, radio: 1.3, hace: 'Atiende este barrio y los de al lado. Paga arriendo según las casas que atiende.' },
  comedor: { nombre: 'Comedor y baños', icono: 'corazon', costo: 30, mant: 1, tarda: 0, ancho: 1, max: 1, hace: 'Quienes trabajan aquí almuerzan bajo techo y tienen baño.' },
  jardin:  { nombre: 'Jardín infantil', icono: 'educacion', costo: 60, mant: 3, tarda: 1, ancho: 2, max: 1, hace: 'Cuida a los niños mientras sus papás trabajan.' },
  paneles: { nombre: 'Paneles solares', icono: 'sol', costo: 25, mant: 0, tarda: 0, ancho: 1, max: 3, hace: 'La luz sale más barata y el negocio produce con menos costo. Caben tres.' },
  bodega:  { nombre: 'Bodega', icono: 'contenedor', costo: 45, mant: 0, tarda: 1, ancho: 2, max: 1, hace: 'Guarda mercancía y pierde menos: el negocio produce más barato.' },
  refuerzo: { nombre: 'Refuerzo y brigada', icono: 'sirena', costo: 30, mant: 1, tarda: 0, ancho: 1, max: 1, hace: 'Si llega un fenómeno, se dañan la mitad de los puestos.' },
};

export const APELLIDOS = {
  caribe: ['Pérez', 'Barrios', 'Cantillo', 'De la Hoz', 'Meza', 'Pushaina', 'Ariza', 'Charris', 'Polo', 'Orozco'],
  antioquia: ['Restrepo', 'Londoño', 'Ospina', 'Arango', 'Vélez', 'Cardona', 'Henao', 'Zuluaga', 'Mejía', 'Montoya'],
  andina: ['Rodríguez', 'Cifuentes', 'Forero', 'Chaparro', 'Bernal', 'Pinzón', 'Moreno', 'Quintero', 'Torres', 'Acosta'],
  santanderes: ['Ardila', 'Rueda', 'Serrano', 'Pabón', 'Galvis', 'Contreras', 'Mantilla', 'Peñaranda', 'Ortiz', 'Gómez'],
  pacifico: ['Caicedo', 'Hinestroza', 'Valencia', 'Riascos', 'Palacios', 'Murillo', 'Cuero', 'Asprilla', 'Rentería', 'Córdoba'],
  llanos: ['Parales', 'Gaitán', 'Unda', 'Colmenares', 'Rey', 'Barragán', 'Curvelo', 'Ladino', 'Yepes', 'Rincón'],
};

const col = (c) => c % N, fila = (c) => Math.floor(c / N);
// INV: el orden (arriba, derecha, abajo, izquierda) decide los empates de los caminos. TRAMPA: las listas son compartidas: quien pida una no la cambia.
const VECINOS = Array.from({ length: N * N }, (_, c) => [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([a, b]) => [col(c) + a, fila(c) + b]).filter(([x, y]) => x >= 0 && y >= 0 && x < N && y < N).map(([x, y]) => y * N + x));
export const vecinos = (c) => VECINOS[c];
// Centro de un lote (o de una obra de `ancho` lotes que empieza en él), en baldosas del mapa. c = null: el centro de la baldosa.
export const posDe = (tile, c, ancho = 1) => (c == null ? { i: tile.i, j: tile.j } : { i: tile.i + (col(c) + ancho / 2 - N / 2) * PASO, j: tile.j + (fila(c) + ancho / 2 - N / 2) * PASO });
export const celdas = (c, ancho = 1) => (col(c) + ancho > N || fila(c) + ancho > N ? null : Array.from({ length: ancho * ancho }, (_, k) => c + (k % ancho) + N * Math.floor(k / ancho)));

// `ranchos`: true = casas de madera y zinc sin nada; false = barrio hecho, con todo trazado; null = lote sin casas.
export function crearInterior(tile, ranchos) {
  const { i, j } = tile, lado = Math.floor(hash(i, j, 41) * 4), p = 2 + Math.floor(hash(i, j, 42) * 4);
  const I = { tile, entrada: [p, p * N + 7, 56 + p, p * N][lado], casas: [], obras: [], tubo: new Set(), calle: new Set(), que: new Map() };
  if (ranchos == null) return I;
  // INV: los mismos números con que viviendas.js reparte las casas en la baldosa, llevados al lote más cercano: el barrio no se ve distinto.
  const cols = ranchos ? [1, 3, 4, 6] : [1, 3 + (i + j) % 2, 6], total = cols.length * 3;
  const n = Math.round(ranchos ? 9 + 3 * hash(i, j, 5) : 6 + 2 * hash(i, j, 5));
  const orden = Array.from({ length: total }, (_, k) => k).sort((a, b) => hash(i, j, 100 + a) - hash(i, j, 100 + b)).slice(0, n).sort((a, b) => a - b);
  const A = APELLIDOS[tile.region], z = Math.floor(hash(i, j, 43) * A.length);
  orden.forEach((k, m) => {
    const c = cols[k % cols.length] + N * [1, 3 + Math.floor(hash(i, j, 300 + k) * 2), 6][Math.floor(k / cols.length)];
    const casa = { c, nombre: `Los ${A[(z + m) % A.length]}${m >= A.length ? ' de abajo' : ''}`, informal: ranchos, titulo: ranchos ? null : -1, mia: false };
    I.casas.push(casa); I.que.set(c, { casa });
  });
  if (!ranchos) { completar(I, 'tubo'); completar(I, 'calle'); }
  return I;
}
export const vacio = (I) => !I.casas.length && !I.obras.length;

// ------------------------------------------------------------ redes

const cabe = (I, k, c) => k === 'tubo' || !I.que.has(c);   // el tubo va por debajo de todo; la calle necesita el lote libre
// Lotes de la red que sí llegan a la entrada.
export function conectados(I, k) {
  const red = I[k], si = new Set(), cola = red.has(I.entrada) ? [I.entrada] : [];
  for (const c of cola) { if (si.has(c)) continue; si.add(c); for (const v of vecinos(c)) if (red.has(v)) cola.push(v); }
  return si;
}
const llega = (si, c) => si.has(c) || vecinos(c).some((v) => si.has(v));
// Casas que la red atiende. TRAMPA: se guarda hasta que cambie la red; quien toque I.tubo o I.calle llama a cambio(I).
export function conRed(I, k) {
  I.cache ??= {};
  if (!I.cache[k]) { const si = conectados(I, k); I.cache[k] = new Set(I.casas.filter((h) => llega(si, h.c))); }
  return I.cache[k];
}
export const cambio = (I) => { I.cache = null; };

// Los lotes por donde la red puede crecer desde lo que ya está conectado (o desde la entrada), del más barato al más caro. costo: tramos por poner hasta ese lote; de: por dónde se llegó (-1: ahí empezaba).
// INV: entrar a un lote cuesta lo mismo venga de donde venga (0 si ya es de la red, 1 si no). Por eso el primero que llega es el más barato y basta con dos filas, la de este costo y la del siguiente:
// sale el mismo orden, con los mismos empates, que ordenar todo el frente en cada paso. Con costos que dependan de por dónde se entra dejaría de valer.
function crecer(I, k, si = conectados(I, k)) {
  const red = I[k], orden = [], costo = new Int8Array(N * N).fill(-1), de = new Int8Array(N * N).fill(-1);
  let ya = si.size ? [...si] : cabe(I, k, I.entrada) ? [I.entrada] : [], n = si.size ? 0 : 1;
  for (const x of ya) costo[x] = n;
  for (; ya.length; n++) {
    const luego = [];
    for (const x of ya) {
      orden.push(x);
      for (const v of VECINOS[x]) if (costo[v] < 0 && cabe(I, k, v)) { const sale = red.has(v); costo[v] = sale ? n : n + 1; de[v] = x; (sale ? ya : luego).push(v); }
    }
    ya = luego;
  }
  return { orden, costo, de };
}
// Desde dónde le llega la red a una casa: el primer lote, en ese orden, que es el suyo o queda a su lado.
const junto = (L, c) => L.orden.find((x) => x === c || VECINOS[c].includes(x));
// Lo que falta poner para llegar a x, desde lo más cercano a la red.
function tramos(I, k, L, x) { const r = []; for (let y = x; y >= 0; y = L.de[y]) if (!I[k].has(y)) r.push(y); return r.reverse(); }
// Lotes que faltan para llevar la red hasta c por el camino más corto (los tramos sueltos que ya estén no cuentan). [] si ya llega; null si no hay paso.
export function camino(I, k, c) {
  const si = conectados(I, k), casa = I.que.get(c)?.casa;
  if (casa ? llega(si, c) : si.has(c)) return [];
  if (!casa && !cabe(I, k, c)) return null;
  const L = crecer(I, k, si), x = casa ? junto(L, c) : L.costo[c] >= 0 ? c : null;
  return x == null ? null : tramos(I, k, L, x);
}
// Lleva la red a todas las casas que se pueda, siempre a la que quede más cerca (si empatan, a la primera de I.casas). Devuelve cuántos lotes trazó.
export function completar(I, k) {
  let n = 0;
  for (;;) {
    const L = crecer(I, k); let x = null;
    for (const h of I.casas) if (!conRed(I, k).has(h)) { const y = junto(L, h.c); if (y != null && (x == null || L.costo[y] < L.costo[x])) x = y; }
    if (x == null) return n;
    const r = tramos(I, k, L, x);
    for (const c of r) I[k].add(c);
    n += r.length; cambio(I);
  }
}

// Por dónde va una persona de un lote a otro sin pasar por encima de casas ni obras, por la calle si la hay: [lotes], con los dos extremos. null si no hay paso.
export function paseo(I, de, a) {
  const costo = new Map([[de, 0]]), antes = new Map(), frente = [de];
  while (frente.length) {
    frente.sort((x, y) => costo.get(x) - costo.get(y));
    const x = frente.shift();
    if (x === a) { const r = []; for (let y = x; y != null; y = antes.get(y)) r.push(y); return r.reverse(); }
    for (const v of vecinos(x)) {
      if (v !== a && I.que.has(v)) continue;
      const n = costo.get(x) + (I.calle.has(v) ? 1 : 2);
      if (n < (costo.get(v) ?? Infinity)) { costo.set(v, n); antes.set(v, x); if (!frente.includes(v)) frente.push(v); }
    }
  }
  return null;
}

// ------------------------------------------------------------ obras pequeñas

export function porQueNo(I, tipo, c) {
  const { max } = CHICAS[tipo];
  if (I.puestos && c < I.patio) return 'Las obras van en el patio.';
  if (max && I.obras.filter((o) => o.tipo === tipo).length >= max) return max > 1 ? `Ya tiene ${max}: no caben más.` : 'Ya tiene.';
  const L = celdas(c, CHICAS[tipo].ancho);
  if (!L) return 'No cabe: se sale del borde.';
  if (L.includes(I.entrada)) return 'Es la entrada: por ahí llegan la calle y el agua.';
  if (L.some((x) => I.que.has(x) || I.calle.has(x))) return CHICAS[tipo].ancho > 1 ? 'No cabe: necesita cuatro lotes libres.' : 'Ese lote está ocupado.';
  return null;
}
export function ponerObra(I, tipo, c, listaEn) {
  const o = { tipo, c, listaEn, tile: I.tile, pos: posDe(I.tile, c, CHICAS[tipo].ancho) };
  I.obras.push(o);
  for (const x of celdas(c, CHICAS[tipo].ancho)) I.que.set(x, { obra: o });
  return o;
}
export function quitarObra(I, o) {
  I.obras = I.obras.filter((x) => x !== o);
  for (const [c, q] of I.que) if (q.obra === o) I.que.delete(c);
}
