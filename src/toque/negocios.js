// Un negocio por dentro: 8 × 8 lotes con sus puestos de trabajo (una persona y su equipo) y obras pequeñas propias. Reglas puras: ni plata ni motor.
// INV: la planta es de la empresa y no de la baldosa (T.negocios: id → N): al cambiar de calidad la vista reparte otra vez las baldosas.
// INV: tiene la misma forma que el interior de un barrio (entrada, casas, obras, tubo, calle, que): seleccionar, dibujar y poner obras es el mismo código.
// INV: los puestos van bajo techo (filas 0 a 4) y las obras en el patio (de N.patio en adelante).
// INV: crearla, y pasar trimestres con ella creada, no cambia ninguna cifra. Solo cuenta lo que hizo quien juega (p.mio y las obras) y lo que dañó un fenómeno.
import { hash } from '../game/map.js';

const NOMBRES = ['Yesenia', 'Jhon', 'Milena', 'Andrés', 'Paola', 'Carlos', 'Diana', 'Luis', 'Katherine', 'Jorge', 'Viviana', 'Hernán', 'Adriana', 'Fabián', 'Ingrid', 'Mauricio'];
const OFICIOS = {
  servicios: ['Atiende a la clientela', 'Lleva las cuentas', 'Recibe los pedidos', 'Organiza la mercancía', 'Hace los domicilios', 'Limpia el local'],
  agro: ['Siembra y cosecha', 'Maneja el riego', 'Abona y fumiga', 'Selecciona la cosecha', 'Cuida los animales', 'Carga el camión'],
  mineria: ['Opera la excavadora', 'Revisa el terreno', 'Maneja la volqueta', 'Separa el material', 'Arregla los equipos', 'Lleva el registro'],
  manufactura: ['Opera la máquina', 'Corta el material', 'Revisa la calidad', 'Empaca', 'Arregla los equipos', 'Carga el camión'],
  tecnologia: ['Programa', 'Analiza datos', 'Da soporte', 'Diseña pantallas', 'Prueba los programas', 'Habla con los clientes'],
};
export const EQUIPO = { servicios: 'Mostrador y nevera', agro: 'Riego y herramientas', mineria: 'Excavadora', manufactura: 'Máquina', tecnologia: 'Computador' };

export const EN_PUESTO = {
  equipo: { nombre: 'Cambiar el equipo', icono: 'ajustes', costo: 15, hace: 'Equipo nuevo en ese puesto: el negocio produce más barato.' },
  capaz: { nombre: 'Capacitar', icono: 'educacion', costo: 5, hace: 'La persona aprende el oficio: el negocio produce un poco más barato.' },
  formal: { nombre: 'Afiliar a salud y pensión', icono: 'salud', costo: 10, hace: 'Dura mientras el negocio siga abierto. Al negocio le cuesta más cada trimestre.' },
  arreglar: { nombre: 'Reparar el puesto', icono: 'mazo', costo: 8, hace: 'Lo deja como estaba antes del fenómeno.' },
};
// Lo que baja el costo de producir: cada puesto pesa según cuántos hay; cada obra, entera.
// formal: lo que le cuesta afiliar a su gente. TRAMPA: no basta con bajar f.e; la empresa ya está cerca de su punto más barato y un cambio chico casi no le pesa.
const RINDE = { equipo: 0.08, capaz: 0.05, formal: -0.03, dano: -0.14, paneles: 0.01, bodega: 0.02 };
// Cuánto baja la informalidad de la empresa (f.e) al afiliar a todos: solo una parte, porque los impuestos que no paga siguen igual.
export const AFILIAR = 0.2;
// Condiciones de trabajo, de 0 a 100: 20 de base y estas partes. [nombre, puntos, de 0 a 1 en ese puesto]
const PARTES = [
  ['Buen equipo', 14, (N, p) => +(p.equipo && p.dano == null)], ['Capacitación', 12, (N, p) => +p.capaz], ['Salud y pensión', 22, (N, p) => +p.formal],
  ['Comedor y baños', 12, (N, p, t) => hay(N, 'comedor', t)], ['Jardín infantil', 8, (N, p, t) => hay(N, 'jardin', t)], ['Puesto en pie', 12, (N, p) => +(p.dano == null)],
];
const suma = (a) => a.reduce((s, x) => s + x, 0);
const hay = (N, tipo, t) => +N.obras.some((o) => o.tipo === tipo && o.listaEn <= t);
const cuantos = (N, k) => N.puestos.filter((p) => p[k]).length;

export const puestosDe = (id) => 5 + Math.floor(hash(id, 7, 21) * 4);   // 5 a 8, fijo por empresa

// `cabeza`: quien trabaja aquí de una de las familias (o null). `margen`: a mejor negocio, mejor equipo de partida.
export function crearNegocio(f, tile, { apellidos, margen, cabeza = null }) {
  const h = (a, b) => hash(f.id, a, b), n = puestosDe(f.id), entrada = 58 + Math.floor(h(3, 22) * 4);
  const N = { id: f.id, sector: f.sector, tile, entrada, patio: 40, casas: [], obras: [], tubo: new Set(), calle: new Set(), que: new Map(), puestos: [], e0: f.e, rinde: 1 };
  const bueno = 0.4 + (margen > 0.12 ? 0.2 : margen < 0.02 ? -0.2 : 0);
  const sitios = [9, 11, 12, 14, 25, 27, 28, 30].sort((a, b) => h(a, 23) - h(b, 23)).slice(0, n).sort((a, b) => a - b);
  const z = Math.floor(h(1, 24) * NOMBRES.length), y = Math.floor(h(2, 24) * apellidos.length), o = OFICIOS[f.sector];
  sitios.forEach((c, k) => {
    const p = { c, nombre: `${NOMBRES[(z + 3 * k) % NOMBRES.length]} ${apellidos[(y + k) % apellidos.length]}`, oficio: o[k % o.length], equipo: h(c, 25) < bueno, capaz: h(c, 26) < 0.3, formal: true, dano: null, mio: {}, cabeza: false };
    if (cabeza && k === 0) Object.assign(p, { nombre: cabeza, cabeza: true, capaz: false });
    N.puestos.push(p); N.que.set(c, { puesto: p });
  });
  cuadrar(N, f);
  N.base = rendimiento(N, 0);
  return N;
}

// Alguien de una de las familias entra a trabajar aquí después de creada la planta: toma un puesto donde quien juega no haya capacitado ni afiliado a nadie.
export function contratar(N, f, cabeza) {
  const p = N.puestos.find((x) => !x.mio.capaz && !x.mio.formal) ?? N.puestos[0];
  p.nombre = cabeza; p.cabeza = true;
  cuadrar(N, f);
}

// Lo más informal que puede ser la empresa con quienes ya están afiliados. N.e0: su informalidad sin ellos, la más alta que se le ha visto.
// INV: se mide contra e0 y no contra f.e: tras una inspección f.e está baja por un año, y afiliar a una sola persona la dejaba así para siempre.
export function tope(N) {
  const a = N.puestos.filter((p) => p.mio.formal).length;
  return a ? Math.max(0, N.e0 - (AFILIAR * a) / N.puestos.length) : 1;
}
// El motor mueve la informalidad de la empresa (f.e); aquí se reparte entre las personas. Quien fue afiliado por quien juega no se mueve.
// INV: el de la familia va con la regla de siempre (la empresa es informal si f.e > 0,5): así entrar a mirar no le cambia el ingreso.
//      Su cupo se aparta siempre: si pasa a estar en regla no le quita la afiliación a otra persona.
export function cuadrar(N, f) {
  const suyo = N.puestos.find((p) => p.cabeza && !p.mio.formal), a = N.puestos.filter((p) => p.mio.formal).length, L = N.puestos.filter((p) => p !== suyo && !p.mio.formal);
  if (suyo) suyo.formal = f.e <= 0.5;
  const meta = Math.max(0, Math.round((a && f.e >= tope(N) ? N.e0 : f.e) * N.puestos.length) - a - (suyo ? 1 : 0)), van = () => L.filter((p) => !p.formal).length;
  for (const p of L) if (!p.formal && van() > meta) p.formal = true;
  for (const p of [...L].reverse()) if (p.formal && van() < meta) p.formal = false;
}

// Cuánto rinde la planta (1 = todo viejo y sin nada). Las reglas llevan a f.A la proporción contra N.base.
export function rendimiento(N, t) {
  const n = N.puestos.length, d = N.puestos.filter((p) => p.dano != null).length, a = N.puestos.filter((p) => p.mio.formal).length;
  return 1 + (RINDE.equipo * cuantos(N, 'equipo') + RINDE.capaz * cuantos(N, 'capaz') + RINDE.formal * a + RINDE.dano * d) / n + suma(N.obras.map((o) => (o.listaEn <= t ? RINDE[o.tipo] ?? 0 : 0)));
}

// Condiciones de un puesto, o el promedio de todos, y de dónde salen. La misma forma que vida() en los barrios.
export function condiciones(N, t, puesto = null) {
  const P = puesto ? [puesto] : N.puestos, partes = PARTES.map(([n, x, v]) => [n, x, suma(P.map((p) => v(N, p, t))) / P.length]);
  return { valor: 20 + suma(partes.map(([, x, v]) => x * v)), partes };
}
// Puntos de condiciones que se deben a quien juega (o a un fenómeno). INV: 0 si solo se miró.
export function logro(N, t) {
  const de = (k) => N.puestos.filter((p) => p.mio[k]).length, d = N.puestos.filter((p) => p.dano != null).length;
  return (14 * de('equipo') + 12 * de('capaz') + 22 * de('formal') - 12 * d) / N.puestos.length + 12 * hay(N, 'comedor', t) + 8 * hay(N, 'jardin', t);
}

// Lo que compra un crédito: renueva la mitad de los equipos viejos. INV: el efecto en los costos ya lo da el crédito, por eso N.base se corre.
export function renovar(N, t) {
  const viejos = N.puestos.filter((p) => !p.equipo), antes = rendimiento(N, t);
  for (const p of viejos.slice(0, Math.ceil(viejos.length / 2))) p.equipo = true;
  N.base *= rendimiento(N, t) / antes;
}
