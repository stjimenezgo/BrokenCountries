// La partida guardada: cómo empezó y la lista de lo que se decidió, en orden. Al retomarla se repite todo sin pantalla y se llega al mismo país.
// No se guarda el país: los sorteos y los dilemas del terreno son funciones y no se pueden escribir en un archivo.
// INV: lo que se juega y lo que se repite pasa por la misma tabla (PASOS). Si algo cambia el país sin pasar por ella ni por w.policy, la partida retomada sale distinta y `marca` lo nota.
import { actions, step } from './model.js';
import { STRATEGIES } from './experiments.js';
import * as Mesa from './mesa/reglas.js';
import * as Terreno from './toque/reglas.js';
import { Ocupacion } from './game/ocupacion.js';

export const MODOS = ['una', 'terreno', 'varias'];
const clave = (modo) => `bc-partida-${modo}`, copia = (x) => JSON.parse(JSON.stringify(x));

// ------------------------------------------------------------ jugar

export const paquete = (id) => STRATEGIES.find((s) => s.id === id) ?? STRATEGIES[0];
export const mundoDe = ({ modo, seed, preset }) => Terreno.mundo({ seed, policy: paquete(preset).policy, mismaSuerte: Terreno.CAMINO[modo] });

// P = { modo, w, Q, M, map }: Q es el país del terreno y M la mesa. Devuelve lo que devuelva la regla; un paso que no se pudo dar devuelve false, null o { ok: false }.
const baldosa = (P, i) => (i == null ? null : P.map.tiles[i]), en = (P, i) => Terreno.regionDe(P.Q, baldosa(P, i));
const PASOS = {
  trimestre: (P) => (P.Q ? Terreno.trimestre(P.Q) : P.M ? Mesa.trimestre(P.M) : step(P.w)) ?? true,
  // TRAMPA: una rebaja que los acreedores rechazan devuelve { ok: false } pero cuenta como intento: estos cuatro se anotan siempre.
  negociar: (P) => { actions.negotiateStrike(P.w); return true; },
  impago: (P) => { actions.defaultNow(P.w); return true; },
  reestructurar: (P, rebaja) => { actions.restructure(P.w, rebaja); return true; },
  pagarPleitos: (P) => { actions.settleHoldouts(P.w); return true; },
  // En el terreno: las baldosas van por su número.
  hacer: (P, k, i, destino) => Terreno.hacer(en(P, i), k, baldosa(P, i), baldosa(P, destino)),
  dentro: (P, k, i, c) => Terreno.hacerDentro(en(P, i), k, baldosa(P, i), c),
  entrar: (P, i) => Terreno.entrar(en(P, i), baldosa(P, i)),
  salir: (P, i) => Terreno.salir(en(P, i), baldosa(P, i)) ?? true,
  decidir: (P, n) => Terreno.decidir(P.Q, n),
  // En la mesa.
  fichas: (P, id, f) => { P.M.fichas[id] = f; return true; },
  plan: (P, plan, via, votos) => Mesa.aprobarPlan(P.M, plan, via, votos) ?? true,
  rechazar: (P) => Mesa.rechazarPlan(P.M) ?? true,
  ofertas: (P) => Mesa.ofertas(P.M),   // la primera vez sortea quién está detrás del consorcio
  firmar: (P, id, via, region, votos) => Mesa.firmar(P.M, id, via, region, votos) ?? true,
  cerrar: (P) => Mesa.cerrarAnio(P.M) ?? true,
  elegir: (P) => Mesa.elegir(P.M),
};
const salio = (r) => !!r && r.ok !== false;
export const dar = (P, [que, ...a]) => PASOS[que](P, ...a);

// El mismo país con la misma suerte y sin nada de lo que se decidió: para el balance del final. En «Una persona» es Colombia como al comienzo: el paquete que se escoge al empezar también es una decisión.
export function sinDecisiones(P) {
  if (P.M) return P.M.sombra.w;
  if (P.Q) { Terreno.sinDecidir(P.Q); return P.Q.sombra.w; }
  P.sombra ??= mundoDe({ modo: P.modo, seed: P.w.seed });
  while (P.sombra.t < P.w.t) step(P.sombra);
  return P.sombra;
}

// ------------------------------------------------------------ anotar y guardar

// Lo que no puede cambiar entre la partida que se dejó y la que se retoma.
function marca({ w, Q, M }) {
  const n = (x) => +x.toPrecision(9);
  return [w.t, w.firms.length, n(w.macro.approval), n(w.macro.gdpReal), n(w.debt.multi), Q ? n(Q.caja.fondo) : 0, Q ? Q.caja.quedan : 0, M ? n(M.soberania) : 0, M ? M.puntos.length : 0];
}

// La libreta de una partida que empieza. `inicio`: { modo, seed, preset, ideology, fenomenos, jugadores, anios }, lo que haga falta para volver a empezarla igual.
export function abrirLibreta(P, inicio, pasos = []) {
  let vista = JSON.stringify(P.w.policy);
  // El Presupuesto, las leyes y los acuerdos escriben directo en w.policy: se anota lo que cambió antes de dar el paso siguiente.
  const politica = () => {
    if (JSON.stringify(P.w.policy) === vista) return;
    const antes = JSON.parse(vista);
    pasos.push(['politica', copia(Object.fromEntries(Object.entries(P.w.policy).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(antes[k]))))]);
    vista = JSON.stringify(P.w.policy);
  };
  return {
    pasos,
    jugar(...paso) {
      politica();
      const r = dar(P, paso);
      if (salio(r)) pasos.push(copia(paso.map((x) => x ?? null)));
      vista = JSON.stringify(P.w.policy);   // el paso también puede moverla: un acuerdo con los sindicatos sube el mínimo
      return r;
    },
    // `pantalla`: en qué iba la mesa. false = el navegador no dejó guardar.
    guardar(pantalla = null) {
      politica();
      if (!pasos.length) return true;   // recién empezada: no reemplaza a la que ya estaba guardada
      const M = P.M, R = { inicio, pasos, marca: marca(P), pantalla, cuando: Date.now(), ficha: { t: P.w.t, aprobacion: P.w.macro.approval, quienes: M?.jugadores.map((j) => j.nombre) ?? null, fin: !!M?.fin } };
      try { localStorage.setItem(clave(inicio.modo), JSON.stringify(R)); return true; } catch { return false; }
    },
  };
}

export function guardada(modo) {
  try { const R = JSON.parse(localStorage.getItem(clave(modo))); return R?.inicio?.modo === modo ? R : null; } catch { return null; }
}

// ------------------------------------------------------------ retomar

// Repite la partida guardada. Devuelve { modo, w, Q, M, map, oc, base (la política del comienzo), flujos (empresas que entran menos las que salen, por trimestre) } o null si no se llega a lo que se dejó: el juego cambió desde entonces.
// `ocDespues`: la Ocupacion que manda en el terreno cuando esto termina (la de la vista); mientras se repite, manda una propia.
export function retomar(R, map, ocDespues = null) {
  const { modo, seed, fenomenos, jugadores, anios } = R.inicio;
  let oc = new Ocupacion(map), now = 0;
  const propia = oc, P = { modo, map, flujos: [] };
  try {
    if (modo === 'varias') P.w = (P.M = Mesa.crearMesa({ seed, jugadores: copia(jugadores), anios })).w; else P.w = mundoDe(R.inicio);
    P.base = { ...P.w.policy };
    propia.sync(P.w, now);
    if (modo === 'terreno') { P.Q = Terreno.crearPais({ w: P.w, oc: () => oc ?? ocDespues(), map, fenomenos }); propia.fijas = P.Q.fijas; }
    for (const paso of R.pasos) {
      if (paso[0] === 'politica') { Object.assign(P.w.policy, copia(paso[1])); continue; }
      // Antes y después de cada paso, con el reloj adelantado: un negocio que cerró ya dejó libre su lote, como cuando se jugó.
      propia.sync(P.w, now += 12000);
      if (!salio(dar(P, copia(paso)))) return null;
      if (P.Q) Terreno.dilemaDe(P.Q);   // la pantalla lo mira después de cada paso, y ahí se olvida el que perdió sentido
      propia.sync(P.w, now += 12000);
      if (paso[0] === 'trimestre') P.flujos.push(Object.fromEntries(Object.entries(P.w.sectors).map(([k, s]) => [k, s.entries - s.exits - s.relocs])));
    }
  } catch (e) { console.warn('La partida guardada no se pudo repetir:', e); return null; }
  if (JSON.stringify(marca(P)) !== JSON.stringify(R.marca)) return null;
  P.oc = propia;
  if (ocDespues) oc = null;
  return P;
}
