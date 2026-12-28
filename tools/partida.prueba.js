// La partida guardada (src/partida.js). node tools/partida.prueba.js [parte]  → sale con código 1 si algo falla. parte: una | varias | terreno (sin ella, todo).
// Un jugador al azar juega como lo hace la pantalla, guarda, retoma y sigue: los dos países tienen que quedar iguales por dentro, no solo en las cifras que se ven.
import * as G from '../src/partida.js';
import * as Mesa from '../src/mesa/reglas.js';
import * as R from '../src/toque/reglas.js';
import { CHICAS } from '../src/toque/interior.js';
import { EN_PUESTO } from '../src/toque/negocios.js';
import { makeRng } from '../src/rng.js';
import { buildMap } from '../src/game/map.js';
import { Ocupacion } from '../src/game/ocupacion.js';
import { REGIONS } from '../src/config.js';
import { comparar, enFrase } from '../src/game/comparar.js';

const almacen = new Map();
globalThis.localStorage = { getItem: (k) => almacen.get(k) ?? null, setItem: (k, v) => { almacen.set(k, String(v)); }, removeItem: (k) => almacen.delete(k) };
const IDS = REGIONS.map((r) => r.id), parte = process.argv[2];
let fallas = 0;
const prueba = (de, nombre, fn) => { if (parte && parte !== de) return; let ok = false, por = ''; const t0 = Date.now(); try { ok = fn(); } catch (e) { por = ` (${e.message})`; } if (!ok) fallas++; console.log(`${ok ? 'ok   ' : 'FALLA'}  ${nombre}${por} · ${Date.now() - t0} ms`); };

// Compara dos partidas nodo por nodo. Las funciones y los generadores de azar no se pueden mirar: se comparan jugando después lo mismo en las dos.
function distinto(a, b, ruta = '', vistos = new Map()) {
  if (typeof a === 'function' || typeof b === 'function' || /\.(oc|map|sombra)$/.test(ruta)) return null;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return Object.is(a, b) || (a == null && b == null) ? null : `${ruta}: ${a} ≠ ${b}`;
  if (vistos.get(a) === b) return null;
  vistos.set(a, b);
  if ('idx' in a && 'water' in a) return a.idx === b.idx ? null : `${ruta}: baldosa ${a.idx} ≠ ${b.idx}`;
  const L = (x) => (x instanceof Map ? [...x] : x instanceof Set ? [...x].map((v, i) => [i, v]) : Object.entries(x).filter(([k]) => k !== 'sombra')), x = L(a), y = L(b);   // la sombra solo se crea cuando alguien la mira
  if (x.length !== y.length) return `${ruta}: ${x.length} cosas ≠ ${y.length}`;
  const otro = a instanceof Map ? b : new Map(y);
  for (const [k, v] of x) { const d = distinto(v, otro.get(k), `${ruta}.${k?.idx ?? k}`, vistos); if (d) return d; }
  return null;
}
const iguales = (A, B) => { const d = distinto(A.w, B.w, 'w') ?? distinto(A.Q, B.Q, 'Q') ?? distinto(A.M, B.M, 'M') ?? (A.oc && distinto(new Map([...A.oc.slots].filter(([, s]) => !s.dying).map(([i, s]) => [i, s.tile.idx])), new Map([...B.oc.slots].filter(([, s]) => !s.dying).map(([i, s]) => [i, s.tile.idx])), 'sitios')); if (d) throw new Error(d); return true; };

function empezar(inicio) {
  const map = buildMap(), P = { modo: inicio.modo, map, oc: new Ocupacion(map), now: 0 };
  if (inicio.modo === 'varias') P.w = (P.M = Mesa.crearMesa(inicio)).w; else P.w = G.mundoDe(inicio);
  P.oc.sync(P.w, 0);
  if (inicio.modo === 'terreno') { P.Q = R.crearPais({ w: P.w, oc: () => P.oc, map, fenomenos: inicio.fenomenos }); P.oc.fijas = P.Q.fijas; }
  P.L = G.abrirLibreta(P, inicio);
  return P;
}
const retomar = (modo) => { const g = G.guardada(modo), P = G.retomar(g, buildMap()); if (!P) throw new Error('no se pudo retomar'); P.L = G.abrirLibreta(P, g.inicio, g.pasos); P.now = 1e9; return P; };

// Un trimestre de juego al azar. El reloj de la pantalla corre poco a veces: un negocio que cerró sigue ocupando su lote un rato.
function jugar(P, azar, { calla = false } = {}) {
  const uno = (l) => l[Math.floor(azar.next() * l.length)], w = P.w, sync = () => P.oc.sync(w, (P.now += P.Q && azar.next() < 0.3 ? 200 : 5000));   // fuera del terreno entre un trimestre y otro pasan 5 s o más
  const mover = () => { const [k, d, a, b] = uno([['vat', 0.01, 0, 0.3], ['transfers', 0.005, 0, 0.14], ['education', 0.005, 0.01, 0.1], ['regulation', 0.05, 0, 1], ['tariff', 0.02, 0, 0.3], ['minWage', 0.01, 0.7, 1.2]]); w.policy[k] = +Math.min(b, Math.max(a, w.policy[k] + (azar.next() < 0.5 ? -d : d))).toFixed(5); };
  if (P.modo !== 'varias') { if (azar.next() < 0.5) mover(); if (azar.next() < 0.2) w.policy.focus = { ...w.policy.focus, [uno(IDS)]: 1.5 }; }
  if (w.macro.strike > 0 && azar.next() < 0.5) P.L.jugar('negociar');
  if (P.modo === 'una') {
    if (azar.next() < 0.03) P.L.jugar('impago');
    if (w.debt.status === 'default') P.L.jugar('reestructurar', uno([0.1, 0.4, 0.8]));
    if (w.debt.status === 'holdouts' && azar.next() < 0.3) P.L.jugar('pagarPleitos');
  }
  if (P.Q) for (let n = 0; n < 8; n++) {
    const Q = P.Q, T = uno([...Q.regiones.values()]), d = R.dilemaDe(Q), x = azar.next();
    if (!calla) { R.puntosDe(Q); R.avisoDe(Q); R.aportePais(Q); }   // lo que lee la pantalla no puede cambiar nada
    if (d && x < 0.3) P.L.jugar('decidir', Math.floor(azar.next() * d.opciones.length));
    else if (x < 0.65) {
      const b = uno([...T.barrios.values()]), e = uno(R.empresas(T).filter((f) => R.baldosaDe(T, f))), t = azar.next() < 0.6 || !e ? b.tile : R.baldosaDe(T, e);
      if (!P.L.jugar('entrar', t.idx)) continue;
      sync();
      for (let v = 0; v < 3; v++) { P.L.jugar('dentro', uno([...Object.keys(CHICAS), ...Object.keys(R.EN_CASA), ...Object.keys(EN_PUESTO), 'quitar']), t.idx, Math.floor(azar.next() * 64)); sync(); }
      P.L.jugar('salir', t.idx); sync();
    } else {
      const t = uno(P.map.byRegion[T.region.id].concat([...T.campo.values()].map((c) => c.tile), T.hitos.map((h) => h.tile))), q = R.queHay(T, t), k = q && uno(R.accionesDe(T, q));
      if (!k || R.motivo(T, k, q)) continue;
      P.L.jugar('hacer', k, t.idx, R.ACCION[k]?.lugar ? uno(R.lotesLibres(T))?.idx : null); sync();
    }
  }
  if (P.M) {
    const M = P.M;
    if (w.t % 4 === 0) {
      if (azar.next() < 0.4) { P.L.jugar('ofertas'); const id = IDS.find((r) => Mesa.puedeEntregar(M, r)); if (id && M.soberania > 55) P.L.jugar('firmar', 'consorcio', uno(['ley', 'decreto']), id, Object.fromEntries(IDS.map((r) => [r, true]))); }
      let p = M.plan; for (let i = 0; i < 4; i++) p = Mesa.moverPlan(M, p, uno(Mesa.PLAN).k, azar.next() < 0.5 ? 1 : -1).plan;
      if (azar.next() < 0.2) P.L.jugar('rechazar'); else P.L.jugar('plan', p, uno(['ley', 'decreto']), Object.fromEntries(IDS.map((r, i) => [r, i < 4])));
      for (const j of M.jugadores) { let f = M.fichas[j.region]; for (let i = 0; i < 6; i++) f = Mesa.moverFicha(f, uno(Mesa.RENGLONES).k, azar.next() < 0.5 ? 1 : -1); P.L.jugar('fichas', j.region, f); }
    }
  }
  P.L.jugar('trimestre'); sync();
  if (P.M && (w.t % 4 === 0 || P.M.fin)) { const toca = Mesa.tocaElegir(P.M); P.L.jugar('cerrar'); if (toca && !P.M.fin) P.L.jugar('elegir'); }
}

const INICIO = {
  una: (s) => ({ modo: 'una', seed: s, preset: s % 2 ? 'statu_quo' : 'populismo', ideology: 'centro' }),
  terreno: (s) => ({ modo: 'terreno', seed: 1, fenomenos: 31 * s + 7 }),
  varias: (s) => ({ modo: 'varias', seed: s, anios: 8, jugadores: IDS.slice(0, 2 + (s % 5)).map((region) => ({ nombre: region, region })) }),
};
for (const [modo, S, T] of [['una', 8, 14], ['varias', 8, 21], ['terreno', 4, 11]]) {
  prueba(modo, `${modo}: la partida retomada es la misma por dentro, y sigue igual ocho trimestres después (${S} partidas al azar)`, () => {
    let pasos = 0;
    for (let s = 1; s <= S; s++) {
      const A = empezar(INICIO[modo](s)), azar = makeRng(900 + s);
      for (let t = 0; t < T && !A.M?.fin; t++) jugar(A, azar);
      if (!A.L.guardar()) throw new Error('no guardó');
      A.oc.sync(A.w, (A.now += 5000));
      const B = retomar(modo); iguales(A, B); pasos += A.L.pasos.length;
      const uno = makeRng(70 + s), otro = makeRng(70 + s);
      for (let t = 0; t < 8 && !A.M?.fin; t++) { jugar(A, uno); jugar(B, otro, { calla: true }); iguales(A, B); }
      if (A.Q && R.sinDecidir(A.Q) !== R.sinDecidir(B.Q)) throw new Error('cambió el país sin decisiones');
    }
    console.log(`        ${pasos} pasos anotados; la última ocupa ${(almacen.get(`bc-partida-${modo}`).length / 1024).toFixed(0)} KB`);
    return true;
  });
}
const TEXTO = { num: (x) => x.toFixed(0), pct: (x, d = 1) => `${(100 * x).toFixed(d)} %`, ic: () => '', notas: ['A-', 'BBB', 'BB+', 'BB-', 'B', 'CCC', 'CC', 'D'], sin: 'Sin tus decisiones' };
for (const modo of ['una', 'terreno', 'varias']) prueba(modo, `${modo}: el balance de quien no decidió nada dice que todo habría quedado igual (16 trimestres)`, () => {
  for (const s of [1, 2, 4]) {
    const P = empezar({ ...INICIO[modo](s), preset: 'statu_quo' });
    for (let t = 1; t <= 16; t++) { P.L.jugar('trimestre'); P.oc.sync(P.w, (P.now += 5000)); if (P.M && t % 4 === 0) P.L.jugar('cerrar'); }
    const B = comparar(P.w, G.sinDecisiones(P), TEXTO);
    if (B.mejor.length || B.peor.length || B.igual.length !== 6 || /Sin tus decisiones:/.test(B.html)) throw new Error(`${s}: ${enFrase(B, 'Tus decisiones')}`);
  }
  return true;
});
prueba('una', 'el balance compara con el país sin decisiones y no con el comienzo, y con las cifras como se leen', () => {
  const h = (x) => ({ gdp: 1600, u: 0.1, informality: 0.5, poverty: 0.33, debtGDP: 0.55, rating: 'BB+', strike: 0, ...x }), w = (...hist) => ({ hist, totals: { relocations: 0, fires: 0 } });
  const B = comparar(w(h(), h({ poverty: 0.36, gdp: 1650, debtGDP: 0.602, rating: 'B' })), w(h(), h({ poverty: 0.37, gdp: 1700, debtGDP: 0.604, rating: 'CCC' })), TEXTO);
  return B.mejor.join() === 'la pobreza,la calificación' && B.peor.join() === 'el PIB' && B.igual.includes('la deuda') && enFrase(B, 'Tus decisiones') === 'Tus decisiones mejoraron la pobreza y la calificación; empeoraron el PIB. Lo demás habría quedado igual.';
});
prueba('una', 'una partida recién empezada no reemplaza a la guardada; al primer trimestre, sí', () => {
  almacen.clear();
  const A = empezar(INICIO.una(1)); A.L.jugar('trimestre'); A.L.jugar('trimestre'); A.L.guardar();
  const B = empezar(INICIO.una(3)); B.L.guardar(); const antes = G.guardada('una').ficha.t; B.L.jugar('trimestre'); B.L.guardar();
  return antes === 2 && G.guardada('una').ficha.t === 1 && G.guardada('una').inicio.seed === 3 && !G.guardada('terreno') && !G.guardada('varias');
});
prueba('una', 'MUTANTE: si el juego cambió desde que se guardó, no se retoma una partida distinta', () => {
  almacen.clear();
  const A = empezar(INICIO.una(1)); for (let i = 0; i < 6; i++) A.L.jugar('trimestre'); A.w.policy.vat = 0.25; A.L.jugar('trimestre'); A.L.guardar();
  const g = G.guardada('una'), sano = !!G.retomar(g, buildMap()), aviso = console.warn; console.warn = () => {};
  const otra = { ...g, inicio: { ...g.inicio, seed: 2 } }, sinPolitica = { ...g, pasos: g.pasos.filter((p) => p[0] !== 'politica') }, raro = { ...g, pasos: [...g.pasos, ['noexiste']] };
  const r = sano && [otra, sinPolitica, raro].every((x) => G.retomar(x, buildMap()) === null);
  console.warn = aviso; return r;
});
prueba('una', 'si el navegador no deja guardar, se dice; lo dañado no se ofrece', () => {
  almacen.clear();
  const A = empezar(INICIO.una(1)), set = localStorage.setItem; A.L.jugar('trimestre');
  localStorage.setItem = () => { throw new Error('QuotaExceededError'); }; const no = A.L.guardar(); localStorage.setItem = set;
  almacen.set('bc-partida-una', '{roto'); return no === false && G.guardada('una') === null;
});
console.log(fallas ? `\n${fallas} fallas` : '\nTodo en orden');
process.exit(fallas ? 1 : 0);
