// Decisiones que llegan solas en «en el terreno»: qué se pregunta, qué cuesta cada salida y qué pasa si no se decide. Sin DOM: las pinta toque.js.
// INV: armar un dilema no cambia nada del país; solo lo cambia la salida que se escoge, o `nada` si se pasa el trimestre sin decidir.
// INV: cada trimestre se gastan siempre los mismos tres números del azar, así lo que se construye no corre los dilemas de fecha.
// TRAMPA: importa de reglas.js, que lo importa a él. Funciona porque aquí todo se usa dentro de funciones; nada de reglas.js al cargar el módulo.
import * as R from './reglas.js';
import { CHICAS, camino, completar, conRed, cambio, ponerObra, porQueNo } from './interior.js';
import { makeRng } from '../rng.js';

const OBRA_DE = { colegio: 'escuela', hospital: 'salud', policia: 'policia', parque: 'parque' };
const PIDE = { agua: 'agua para el barrio', colegio: 'una escuela', hospital: 'un puesto de salud', policia: 'un puesto de policía', titulos: 'los títulos de las casas', calles: 'la calle pavimentada', parque: 'un parque' };
const uno = (azar, l) => (l.length ? l[Math.floor(azar() * l.length)] : null);
const animo = (f, x) => { f.bono = Math.max(-30, Math.min(30, f.bono + x)); };

// Dónde cabe la obra que pide una familia, a su alcance. null si no cabe; 0 si no necesita lote.
function sitio(f) {
  const tipo = OBRA_DE[f.pedido.k], I = f.barrio.I;
  if (!tipo) return f.pedido.k === 'calles' && !camino(I, 'calle', f.casa.c)?.length ? null : 0;
  for (let c = 0; c < 64; c++) if (!porQueNo(I, tipo, c) && R.alcanzaCasa({ tipo, tile: I.tile, c }, f.casa)) return c;
  return null;
}
function cumplir(T, f) {
  const { k } = f.pedido, I = f.barrio.I, tipo = OBRA_DE[k];
  if (tipo) T.chicas.push(ponerObra(I, tipo, sitio(f), T.w.t + CHICAS[tipo].tarda));
  else if (k === 'titulos') { for (const h of I.casas) h.titulo ??= T.w.t; }
  else completar(I, k === 'agua' ? 'tubo' : 'calle');
}

// `voto`: los puntos que esa salida le suma o le quita a la aprobación nacional al cabo de un año (reglas.js, HUELLA). INV: lo lleva cada salida y también `nada`.
// arma(T, azar, Q) → null si en esa región no cabe, o { tile, titulo, texto, opciones: [{ nombre, hace, voto, costo?, gana?, si() → texto }], nada: { hace, voto, si() → texto }, vale() }.
export const DILEMAS = {
  cooperacion(T) {
    const F = T.familias.filter((f) => PIDE[f.pedido?.k] && sitio(f) != null), [a, b] = F;
    if (F.length < 2 || a.pedido.k === b.pedido.k) return null;
    const pa = a.pedido, pb = b.pedido;
    const para = (f, otra, p) => ({
      nombre: `${PIDE[p.k][0].toUpperCase()}${PIDE[p.k].slice(1)}`, voto: 0.75, hace: `Es lo que ${f.hijo ? 'pide' : 'piden'} ${f.nombre}. ${otra.nombre} ${otra.hijo ? 'se queda' : 'se quedan'} esperando.`,
      si() { cumplir(T, f); animo(otra, -8); R.contar(T, otra, 'La única obra de la cooperación fue para otra familia.', false); return `${f.nombre}: ${PIDE[p.k]}, pagada por la cooperación.`; },
    });
    return {
      tile: a.barrio.tile, titulo: 'Plata para una sola obra', texto: `Una agencia de cooperación paga una obra en ${T.region.name}, y solo una. ${a.nombre} ${a.hijo ? 'pide' : 'piden'} ${PIDE[pa.k]}. ${b.nombre} ${b.hijo ? 'pide' : 'piden'} ${PIDE[pb.k]}.`,
      opciones: [para(a, b, pa), para(b, a, pb)], nada: { voto: -0.75, hace: 'la plata se devuelve.', si: () => 'Nadie escogió la obra y la cooperación se llevó la plata.' },
      vale: () => a.pedido === pa && b.pedido === pb && sitio(a) != null && sitio(b) != null,
    };
  },
  seVa(T, azar) {
    const E = R.empresas(T).filter((f) => R.baldosaDe(T, f)), F = T.familias.find((x) => x.cabeza && R.empresaDe(T, x)), suya = F && azar() < 0.5 ? R.empresaDe(T, F) : null, f = suya ?? uno(azar, E.filter((x) => x.sector !== 'mineria'));
    if (!f || !R.baldosaDe(T, f)) return null;
    const nombre = R.nombreDe(f), tile = R.baldosaDe(T, f), quien = T.familias.find((x) => x.trabajo === f.id);
    const irse = () => { T.w.firms = T.w.firms.filter((x) => x !== f); T.w.relocated.push(f); T.w.totals.relocations++; R.quitarNegocio(T, f.id); return `${nombre} se fue al país vecino.`; };
    return {
      tile, titulo: 'Un negocio que se quiere ir', texto: `${nombre} dice que en el país vecino le cuesta menos producir. ${quien ? `Ahí trabaja ${quien.cabeza}.` : `Ahí trabajan ${R.puestosDe(f.id)} personas.`}`,
      opciones: [{ nombre: 'Ayudarle a quedarse', voto: 1, costo: 120, hace: 'Moderniza el local, produce más barato y se queda.', si() { R.bajarCosto(f, 0.05); return `${nombre} se queda y moderniza el local.`; } }, { nombre: 'Dejarlo ir', voto: -1, hace: 'Se pierden los empleos y el lote queda libre.', si: irse }],
      nada: { voto: -1, hace: 'el negocio se va.', si: irse }, vale: () => T.w.firms.includes(f),
    };
  },
  bloqueo(T, azar) {
    const E = R.empresas(T).filter((f) => R.baldosaDe(T, f)), f = uno(azar, E);
    if (!f) return null;
    const esperar = () => { for (const x of R.empresas(T)) R.bajarCosto(x, -0.02); return 'El bloqueo duró semanas y los negocios de la región perdieron mercancía.'; };
    return {
      tile: R.baldosaDe(T, f), titulo: 'Bloquearon la vía', texto: `Los camioneros cerraron la salida de ${T.region.name}. No entra mercancía ni sale lo que se produce.`,
      opciones: [{ nombre: 'Negociar', voto: 0.75, costo: 110, hace: 'Se paga lo que se les debe y abren la vía.', si: () => 'Se firmó un acuerdo y la vía quedó abierta.' }, { nombre: 'Mandar a la policía', voto: -1, hace: 'La vía se abre ya. En los barrios de la región no gusta.', si() { T.humor -= 4; return 'La policía abrió la vía. Hubo heridos y en la región quedó malestar.'; } }, { nombre: 'Esperar a que se cansen', voto: -0.75, hace: 'A todos los negocios de la región les cuesta más producir.', si: esperar }],
      nada: { voto: -0.75, hace: 'el bloqueo sigue y los negocios de la región pierden.', si: esperar }, vale: () => true,
    };
  },
  ambulantes(T) {
    const f = T.familias.find((x) => x.hijo);
    const dejar = () => { for (const x of R.empresas(T)) if (x.sector === 'servicios') R.bajarCosto(x, -0.01); animo(f, 3); return `${f.corto} sigue en su esquina. Los comerciantes quedaron molestos.`; };
    return {
      tile: f.barrio.tile, titulo: 'Los que venden en la calle', texto: `Los comerciantes de ${T.region.name} piden sacar a quienes venden sin pagar local. Entre ellos está ${f.nombre}.`,
      opciones: [
        { nombre: 'Darles un puesto fijo', voto: 1, costo: 100, hace: 'Quedan bajo techo y los comerciantes tranquilos.', si() { animo(f, 10); R.contar(T, f, 'Tiene un puesto fijo para vender.'); return `${f.corto} ya tiene un puesto fijo.`; } },
        { nombre: 'Sacarlos de la calle', voto: -1, hace: `A las tiendas les va mejor. ${f.corto} pierde su sitio.`, si() { for (const x of R.empresas(T)) if (x.sector === 'servicios') R.bajarCosto(x, 0.02); animo(f, -14); f.oficio = 'Vendía en la calle y ahora se rebusca'; T.humor -= 1; R.contar(T, f, 'La sacaron de la calle donde vendía.', false); return `Sacaron a ${f.corto} de su esquina. Las tiendas venden más.`; } },
        { nombre: 'Dejarlos donde están', voto: 0, hace: 'A las tiendas les va un poco peor.', si: dejar },
      ],
      nada: { voto: 0, hace: 'se quedan donde están.', si: dejar }, vale: () => true,
    };
  },
  contratista(T) {
    const o = T.obras.find((x) => x.listaEn > T.w.t);
    if (!o) return null;
    const O = R.OBRAS[o.tipo], la = o.tipo === 'via' || o.tipo === 'estacion' ? 'la' : 'el', nombre = O.nombre.toLowerCase(), costo = Math.round(O.costo / 20) * 5;
    const demora = () => { o.listaEn++; return `Otro contratista toma ${la} ${nombre}. Se demora un trimestre más.`; };
    return {
      tile: o.tile, titulo: 'El contratista pide más plata', texto: `Quien construye ${la} ${nombre} en ${T.region.name} dice que subieron el cemento y el hierro.`,
      opciones: [{ nombre: 'Pagarle', voto: 0.5, costo, hace: 'La obra queda lista a tiempo.', si: () => `La obra sigue: ${nombre} a tiempo.` }, { nombre: 'Buscar otro', voto: -0.5, hace: 'La obra se demora un trimestre más.', si: demora }],
      nada: { voto: -0.5, hace: 'la obra se demora un trimestre más.', si: demora }, vale: () => T.obras.includes(o) && o.listaEn > T.w.t,
    };
  },
  mina(T, azar) {
    const f = uno(azar, R.empresas(T).filter((x) => x.sector === 'mineria' && R.baldosaDe(T, x))), tile = f && R.baldosaDe(T, f);
    const b = tile && [...T.barrios.values()].filter((x) => conRed(x.I, 'tubo').size).sort((x, y) => R.dist(x.tile, tile) - R.dist(y.tile, tile))[0];
    if (!b) return null;
    const nombre = R.nombreDe(f), F = T.familias.filter((x) => x.barrio === b), cual = F.length ? `barrio de ${F.map((x) => x.corto).join(' y ')}` : 'barrio más cercano';
    return {
      tile: b.tile, titulo: 'La mina quiere crecer', texto: `${nombre} ofrece plata por crecer hasta la quebrada que surte al ${cual}.`,
      opciones: [{ nombre: 'Dejarla crecer', voto: -1, gana: 220, hace: 'Ese barrio se queda sin agua y hay que volver a llevarla.', si() { b.I.tubo.clear(); cambio(b.I); T.humor -= 2; for (const x of F) R.contar(T, x, 'La mina dañó la quebrada y se quedaron sin agua.', false); return `${nombre} crece y paga. El ${cual} se quedó sin agua.`; } }, { nombre: 'Decirle que no', voto: 0.75, hace: 'No entra plata. En los barrios lo agradecen.', si() { T.humor += 1; return `${nombre} no crece. El agua del barrio sigue limpia.`; } }],
      nada: { voto: 0, hace: 'la mina no crece.', si: () => `${nombre} retiró la propuesta.` }, vale: () => T.barrios.get(b.tile.idx) === b && T.w.firms.includes(f) && conRed(b.I, 'tubo').size > 0,
    };
  },
  llegan(T, azar, Q) {
    const s = Q.suceso;
    if (!s || s.casas < 5 || T.w.t - s.t > 2 || s.region === T.region.id) return null;
    const b = uno(azar, [...T.barrios.values()]), negar = () => { T.humor -= 3; return `Las familias siguieron de largo. En ${T.region.name} mucha gente lo lamentó.`; };
    return {
      tile: b.tile, titulo: 'Familias sin casa', texto: `Familias que perdieron la casa en ${Q.regiones.get(s.region).region.name} llegaron a ${T.region.name} y piden dónde quedarse.`,
      opciones: [{ nombre: 'Recibirlas', voto: 1, costo: 90, hace: 'Se les da techo y comida. En la región gusta.', si() { T.humor += 3; return `${T.region.name} recibió a las familias.`; } }, { nombre: 'Pedirles que sigan', voto: -1, hace: 'No cuesta plata. En la región cae mal.', si: negar }],
      nada: { voto: -1, hace: 'las familias se van y en la región cae mal.', si: negar }, vale: () => true,
    };
  },
};

// S = { rng, sin, vistos }. Devuelve { k, t, region, ...lo de arma } o null. `calma`: false si este trimestre ya golpeó un fenómeno.
export function sortearDilema(S, Q, calma) {
  const [a, b, c] = [0, 0, 0].map(() => S.rng.next()), t = Q.w.t;
  // En el trimestre de elecciones no: se está mirando el balance.
  if (t < 2 || t % 16 === 0 || !calma || a >= 0.45 * ++S.sin) return null;
  const azar = makeRng(1 + Math.floor(c * 1e6)), sig = () => azar.next(), K = Object.keys(DILEMAS).filter((k) => !S.vistos.slice(-4).includes(k)), n = Math.floor(b * K.length), RR = [...Q.regiones.values()], r = Math.floor(sig() * RR.length);
  // Primero los que nacen de algo que está pasando (una obra en marcha, un desastre reciente): son los que más se sienten propios.
  const orden = [...['contratista', 'llegan'].filter((k) => K.includes(k)), ...K.slice(n), ...K.slice(0, n)];
  for (const k of orden) for (let i = 0; i < RR.length; i++) {
    const T = RR[(r + i) % RR.length], d = DILEMAS[k](T, sig, Q);
    if (d) { S.sin = 0; S.vistos.push(k); return { k, t, region: T.region.id, ...d }; }
  }
  return null;
}
