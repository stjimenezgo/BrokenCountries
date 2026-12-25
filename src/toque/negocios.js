// Un negocio por dentro: 8 × 8 lotes con sus puestos de trabajo (una persona y su equipo) y obras pequeñas propias. Reglas puras: ni plata ni motor.
// INV: la planta es de la empresa y no de la baldosa (T.negocios: id → N).
// INV: tiene la misma forma que el interior de un barrio (entrada, casas, obras, tubo, calle, que): seleccionar, dibujar y poner obras es el mismo código.
// INV: los puestos van bajo techo (filas 0 a 4) y las obras en el patio (de N.patio en adelante).
// INV: crearla, y pasar trimestres con ella creada, no cambia ninguna cifra. Solo cuenta lo que hizo quien juega (p.mio y las obras) y lo que dañó un fenómeno.
import { hash } from '../game/map.js';

const NOMBRES = ['Yesenia', 'Jhon', 'Milena', 'Andrés', 'Paola', 'Carlos', 'Diana', 'Luis', 'Katherine', 'Jorge', 'Viviana', 'Hernán', 'Adriana', 'Fabián', 'Ingrid', 'Mauricio'];
// Por tipo de negocio (TIPOS de reglas.js): qué equipo hay en sus puestos y qué hace cada quien, en orden. En el hotel el primer puesto es la recepción.
export const OFICIOS = {
  Tienda: ['Mostrador y nevera', 'Atiende a la clientela', 'Lleva las cuentas', 'Recibe los pedidos', 'Organiza la mercancía', 'Hace los domicilios'],
  Restaurante: ['Estufa y mesas', 'Cocina', 'Atiende las mesas', 'Prepara los jugos', 'Recibe los pagos', 'Hace los domicilios'],
  Ferretería: ['Vitrina de herramientas', 'Atiende a la clientela', 'Corta y mide', 'Mezcla las pinturas', 'Recibe los pedidos', 'Lleva las cuentas'],
  Panadería: ['Horno', 'Hornea', 'Amasa', 'Atiende la vitrina', 'Decora las tortas', 'Reparte el pan'],
  Hotel: ['Camas y recepción', 'Recibe a los huéspedes', 'Arregla las habitaciones', 'Lava la ropa', 'Prepara el desayuno', 'Lleva las maletas'],
  Droguería: ['Vitrina de medicinas', 'Entrega las fórmulas', 'Atiende a la clientela', 'Revisa los vencimientos', 'Recibe los pedidos', 'Hace los domicilios'],
  Taller: ['Elevador de carros', 'Arregla motores', 'Cambia llantas', 'Revisa los frenos', 'Pinta y pule', 'Recibe los carros'],
  Almacén: ['Percheros y vitrina', 'Atiende a la clientela', 'Arregla la vitrina', 'Organiza las tallas', 'Recibe los pagos', 'Recibe los pedidos'],
  Peluquería: ['Silla y espejo', 'Corta el pelo', 'Tintura', 'Arregla las uñas', 'Peina', 'Da las citas'],
  Papelería: ['Fotocopiadora', 'Saca copias', 'Atiende a la clientela', 'Empasta trabajos', 'Organiza los útiles', 'Lleva las cuentas'],
  Finca: ['Riego y herramientas', 'Siembra y cosecha', 'Maneja el riego', 'Abona y fumiga', 'Selecciona la cosecha', 'Carga el camión'],
  Hacienda: ['Bebedero y ordeño', 'Ordeña', 'Cuida el ganado', 'Arregla las cercas', 'Vacuna', 'Lleva la leche'],
  Granja: ['Galpón y comederos', 'Recoge los huevos', 'Alimenta las gallinas', 'Limpia el galpón', 'Empaca los huevos', 'Carga el camión'],
  Mina: ['Vagoneta y luces', 'Pica en el frente', 'Empuja la vagoneta', 'Revisa el aire', 'Asegura el túnel', 'Lleva el registro'],
  Cantera: ['Excavadora', 'Opera la excavadora', 'Maneja la volqueta', 'Tritura la piedra', 'Separa el material', 'Arregla los equipos'],
  Fábrica: ['Máquina', 'Opera la máquina', 'Corta el material', 'Revisa la calidad', 'Empaca', 'Arregla los equipos'],
  Confecciones: ['Máquina de coser', 'Cose', 'Corta la tela', 'Plancha', 'Revisa las costuras', 'Empaca'],
  Alimentos: ['Banda y envasadora', 'Cocina la mezcla', 'Envasa', 'Pone las etiquetas', 'Revisa la calidad', 'Carga el camión'],
  Software: ['Computador', 'Programa', 'Diseña pantallas', 'Prueba los programas', 'Da soporte', 'Habla con los clientes'],
  Datos: ['Servidores', 'Analiza datos', 'Cuida los servidores', 'Programa', 'Hace los informes', 'Da soporte'],
  Laboratorio: ['Microscopio', 'Analiza muestras', 'Recibe las muestras', 'Prepara los reactivos', 'Escribe los resultados', 'Lava el material'],
};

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
export const AFILIAR = 0.1;
// Condiciones de trabajo, de 0 a 100: 20 de base y estas partes. [nombre, puntos, de 0 a 1 en ese puesto]
const PARTES = [
  ['Buen equipo', 14, (N, p) => +(p.equipo && p.dano == null)], ['Capacitación', 12, (N, p) => +p.capaz], ['Salud y pensión', 22, (N, p) => +p.formal],
  ['Comedor y baños', 12, (N, p, t) => hay(N, 'comedor', t)], ['Jardín infantil', 8, (N, p, t) => hay(N, 'jardin', t)], ['Puesto en pie', 12, (N, p) => +(p.dano == null)],
];
const suma = (a) => a.reduce((s, x) => s + x, 0);
const hay = (N, tipo, t) => +N.obras.some((o) => o.tipo === tipo && o.listaEn <= t);
const cuantos = (N, k) => N.puestos.filter((p) => p.mio[k]).length;

export const puestosDe = (id) => 5 + Math.floor(hash(id, 7, 21) * 4);   // 5 a 8, fijo por empresa

// `cabeza`: quien trabaja aquí de una de las familias (o null). `margen`: a mejor negocio, mejor equipo de partida.
export function crearNegocio(f, tile, { tipo, apellidos, margen, cabeza = null }) {
  const h = (a, b) => hash(f.id, a, b), n = puestosDe(f.id), entrada = 58 + Math.floor(h(3, 22) * 4);
  const N = { id: f.id, sector: f.sector, tipo, tile, entrada, patio: 40, casas: [], obras: [], tubo: new Set(), calle: new Set(), que: new Map(), puestos: [], e0: f.e, rinde: 1 };
  const bueno = 0.4 + (margen > 0.12 ? 0.2 : margen < 0.02 ? -0.2 : 0);
  const sitios = [9, 11, 12, 14, 25, 27, 28, 30].sort((a, b) => h(a, 23) - h(b, 23)).slice(0, n).sort((a, b) => a - b);
  const z = Math.floor(h(1, 24) * NOMBRES.length), y = Math.floor(h(2, 24) * apellidos.length), [, ...o] = OFICIOS[tipo];
  sitios.forEach((c, k) => {
    const p = { c, nombre: `${NOMBRES[(z + 3 * k) % NOMBRES.length]} ${apellidos[(y + k) % apellidos.length]}`, oficio: o[k % o.length], equipo: h(c, 25) < bueno, capaz: h(c, 26) < 0.3, formal: true, dano: null, mio: {}, cabeza: false };
    if (cabeza && k === 0) Object.assign(p, { nombre: cabeza, cabeza: true, capaz: false });
    N.puestos.push(p); N.que.set(c, { puesto: p });
  });
  cuadrar(N, f);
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

// Cuánto rinde la planta frente a como venía (1 = igual). Las reglas lo llevan a f.A.
// INV: no cuenta el equipo ni la capacitación que ya traía. Eso cambia con el día en que se crea la planta, y en el país de sinDecidir se crea otro día: contándolo, el mismo daño pesaba distinto y mirar movía la comparación.
export function rendimiento(N, t) {
  const d = N.puestos.filter((p) => p.dano != null).length;
  return 1 + (RINDE.equipo * cuantos(N, 'equipo') + RINDE.capaz * cuantos(N, 'capaz') + RINDE.formal * cuantos(N, 'formal') + RINDE.dano * d) / N.puestos.length + suma(N.obras.map((o) => (o.listaEn <= t ? RINDE[o.tipo] ?? 0 : 0)));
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

// Lo que compra un crédito: renueva la mitad de los equipos viejos. INV: el efecto en los costos ya lo da el crédito, por eso no se anotan en p.mio.
export function renovar(N) {
  const viejos = N.puestos.filter((p) => !p.equipo);
  for (const p of viejos.slice(0, Math.ceil(viejos.length / 2))) p.equipo = true;
}
