// Reglas de «en el terreno» (src/toque/reglas.js). node tools/toque.prueba.js  → sale con código 1 si algo falla.
import { readFileSync } from 'node:fs';
import * as R from '../src/toque/reglas.js';
import { mundoDe } from '../src/partida.js';
import { APELLIDOS, CHICAS, conRed, crearInterior, porQueNo, paseo } from '../src/toque/interior.js';
import { FENOMENOS } from '../src/toque/fenomenos.js';
import { AFILIAR, EN_PUESTO, OFICIOS, condiciones, crearNegocio, puestosDe, rendimiento } from '../src/toque/negocios.js';
import { DILEMAS } from '../src/toque/dilemas.js';
import { step } from '../src/model.js';
import { buildMap } from '../src/game/map.js';
import { CASAS, CLIMA, casaDe, zonaDe } from '../src/game/clima.js';
import { Ocupacion } from '../src/game/ocupacion.js';

// Los fenómenos van apagados salvo en sus pruebas: aquí se mide lo demás. Las fronteras van prendidas, como en el juego.
function partida(seed = 1, policy = {}, region = 'pacifico', fenomenos = false, fronteras = true) {
  const w = R.mundo({ seed, policy, fronteras }), map = buildMap(), oc = new Ocupacion(map);
  let now = 0;
  oc.sync(w, now);
  const Q = R.crearPais({ w, oc: () => oc, map, fenomenos }), T = Q.regiones.get(region);
  oc.fijas = Q.fijas;
  const sync = () => oc.sync(w, (now += 12000));
  return { Q, T, w, oc, sync, pasar(n = 1) { let u; for (let i = 0; i < n; i++) { u = R.trimestre(Q); sync(); } return u; } };
}
const rico = (T) => { T.caja.fondo = 1e5; T.caja.quedan = 99; };
const barrio = (T, n = 0) => [...T.barrios.values()].sort((a, b) => b.informal - a.informal)[n];   // primero los informales: son los que tienen qué arreglar
// Los barrios a los que les falta agua: algunos nacen con ella.
const secos = (T) => [...T.barrios.values()].filter((b) => !R.motivo({ ...T, caja: { quedan: 9, fondo: 1e5 } }, 'agua', { tile: b.tile, b }));
const empresas = (T) => T.w.firms.filter((f) => f.region === T.region.idx && R.baldosaDe(T, f));
// Pone una obra pequeña en el primer lote donde quepa.
const dentro = (T, k, tile) => { const I = R.entrar(T, tile); for (let c = 0; c < 64; c++) if (!porQueNo(I, k, c)) return R.hacerDentro(T, k, tile, c); return { ok: false }; };
let fallas = 0;
const prueba = (nombre, fn) => { let ok = false, por = ''; try { ok = fn(); } catch (e) { por = ` (${e.message})`; } if (!ok) fallas++; console.log(`${ok ? 'ok   ' : 'FALLA'}  ${nombre}${por}`); };

prueba('sin tocar nada, el país es el mismo del motor solo (32 trimestres, idéntico)', () => [1, 5].every((seed) => {
  const p = partida(seed), w = R.mundo({ seed });
  p.pasar(32); for (let i = 0; i < 32; i++) step(w);
  return JSON.stringify([p.w.hist, p.w.regions, p.w.firms]) === JSON.stringify([w.hist, w.regions, w.firms]);
}));
prueba('las mismas acciones con la misma semilla dan la misma partida', () => {
  const una = () => { const p = partida(2); R.hacer(p.T, 'agua', barrio(p.T).tile); dentro(p.T, 'escuela', barrio(p.T).tile); R.hacer(p.T, 'via', R.lotesLibres(p.T)[0]); p.pasar(12); return JSON.stringify([p.T.hist, p.w.hist.at(-1), p.T.familias.map((f) => f.historia), p.Q.hist]); };
  return una() === una();
});
prueba('cinco acciones por trimestre; la sexta no se puede y al pasar el trimestre vuelven', () => {
  const p = partida(); p.T.caja.fondo = 1e5;
  const r = secos(p.T).slice(0, 6).map((b) => R.hacer(p.T, 'agua', b.tile).ok);
  p.pasar();
  return r.join() === 'true,true,true,true,true,false' && p.T.caja.quedan === 5;
});
prueba('sin plata no se construye, y se dice cuánto falta', () => {
  const p = partida(); p.T.caja.fondo = 10; const x = R.hacer(p.T, 'hospital', R.lotesLibres(p.T)[0]);
  return !x.ok && /590/.test(x.texto) && p.T.caja.fondo === 10 && p.T.obras.length === 0 && p.w.settlement === 0;
});
prueba('lo que se gasta lo paga el presupuesto del país', () => {
  const a = partida(), b = partida(); R.hacer(b.T, 'credito', R.baldosaDe(b.T, empresas(b.T)[2]));
  a.pasar(); b.pasar();
  const d = (b.w.hist.at(-1).spending - a.w.hist.at(-1).spending) * a.w.hist.at(-1).gdp * 250;
  return Math.abs(d - 160) < 8;
});
prueba('importa dónde se pone: el hospital solo mejora los barrios que alcanza', () => {
  const p = partida(); rico(p.T);
  const lote = R.lotesLibres(p.T).sort((a, b) => R.alcance(p.T, 'hospital', b).barrios.length - R.alcance(p.T, 'hospital', a).barrios.length)[0];
  const cerca = new Set(R.alcance(p.T, 'hospital', lote).barrios), antes = new Map([...p.T.barrios.values()].map((b) => [b, R.vida(p.T, b).partes.find((x) => x[0] === 'Médico cerca')[2]]));
  R.hacer(p.T, 'hospital', lote); const enObra = [...cerca].some((b) => R.cerca(p.T, b.tile, 'hospital')); p.pasar(2);
  const con = [...p.T.barrios.values()].filter((b) => R.cerca(p.T, b.tile, 'hospital'));
  return !enObra && cerca.size > 0 && cerca.size < p.T.barrios.size && con.length === cerca.size && con.every((b) => cerca.has(b) && !antes.get(b));
});
prueba('con hospital y policía la región tiene mejor salud y menos crimen que sin ellos', () => {
  const a = partida(4), b = partida(4); rico(b.T);
  const mejor = (k) => R.lotesLibres(b.T).sort((x, y) => R.alcance(b.T, k, y).barrios.length - R.alcance(b.T, k, x).barrios.length)[0];
  R.hacer(b.T, 'hospital', mejor('hospital')); for (const x of [...b.T.barrios.values()].slice(0, 12)) dentro(b.T, 'policia', x.tile);
  a.pasar(12); b.pasar(12);
  return b.T.region.health > a.T.region.health + 0.03 && b.T.region.crime < a.T.region.crime - 0.02;
});
prueba('el crédito le sube la ganancia al negocio y se paga en cuatro trimestres', () => {
  const a = partida(3), b = partida(3), id = empresas(a.T)[1].id, f = (p) => p.w.firms.find((x) => x.id === id);
  R.hacer(b.T, 'credito', R.baldosaDe(b.T, f(b))); const f0 = b.T.caja.fondo;
  a.pasar(); b.pasar(); const m = R.margen(f(b)) > R.margen(f(a)); let perdido = b.Q.resumen.perdido;
  for (let k = 0; k < 4; k++) { b.pasar(); perdido += b.Q.resumen.perdido; }
  return m && b.T.creditos.length === 0 && Math.abs(b.T.caja.fondo + perdido - f0 - 5 * R.APORTE - 176) < 1e-6;
});
prueba('formalizar dura: el motor no lo devuelve a la informalidad', () => {
  const p = partida(), f = empresas(p.T).find(R.esInformal), t = R.baldosaDe(p.T, f);
  R.hacer(p.T, 'formalizar', t); p.pasar(6);
  return !p.w.firms.includes(f) || f.e <= 0.2;
});
prueba('con títulos y agua, el barrio arregla sus casas a los dos trimestres; con uno solo, no', () => {
  const p = partida(); const [x, y] = [barrio(p.T, 0), barrio(p.T, 1)];
  R.hacer(p.T, 'agua', x.tile); R.hacer(p.T, 'titulos', x.tile); R.hacer(p.T, 'titulos', y.tile); p.pasar(1);
  const pronto = x.informal; p.pasar(1);
  return pronto && !x.informal && y.informal && p.oc.houses.find((h) => h.tile === x.tile).informal === false;
});
prueba('ninguna empresa nueva tapa un barrio ni una obra; el barrio reubicado queda en su lote', () => {
  for (const seed of [1, 2, 3, 4]) {
    const p = partida(seed); rico(p.T);
    const L = R.lotesLibres(p.T); dentro(p.T, 'parque', L[0]); R.hacer(p.T, 'via', L[1]); const b = barrio(p.T, 3); R.hacer(p.T, 'reubicar', b.tile, L[2]);
    if (b.tile !== L[2]) return false;
    for (let i = 0; i < 40; i++) { p.pasar(); const v = [...p.oc.slots.values()].map((s) => s.tile.idx); if (new Set(v).size !== v.length || v.some((x) => p.T.barrios.has(x) || p.T.fijas.obras.has(x) || x === L[0].idx)) return false; }
  }
  return true;
});
prueba('el pedido de Rosa se cumple, lo agradece y pide otra cosa', () => {
  const p = partida(), rosa = p.T.familias[0], a0 = rosa.animo; const k = rosa.pedido.k;
  R.hacer(p.T, 'agua', rosa.barrio.tile);
  return k === 'agua' && rosa.pedido.k !== 'agua' && rosa.animo > a0 && rosa.historia.length === 1;
});
prueba('si sube el IVA, Rosa vende menos y pide que baje', () => {
  const p = partida(), rosa = p.T.familias[0], i0 = R.ingreso(p.T, rosa); p.w.policy.vat = 0.27; p.pasar();
  return R.ingreso(p.T, rosa) < 0.9 * i0 && rosa.pedido.k === 'iva';
});
prueba('si cierra el negocio, Wilmer queda sin trabajo y el ingreso cae', () => {
  const p = partida(), a = p.T.familias[1], e = R.empresaDe(p.T, a), i0 = R.ingreso(p.T, a);
  p.w.firms = p.w.firms.filter((f) => f !== e); p.sync();
  return R.empresaDe(p.T, a) === null && R.ingreso(p.T, a) < 0.6 * i0;
});
prueba('jugar bien se nota: a los cuatro años el apoyo sube 15 puntos frente a no hacer nada, sin plata infinita', () => {
  const dif = [1, 2, 3].map((s) => {
    const a = partida(s), b = partida(s); a.pasar(16);
    for (let t = 0; t < 16; t++) {
      for (const f of b.T.familias) if (['agua', 'titulos', 'calles'].includes(f.pedido?.k)) R.hacer(b.T, f.pedido.k, f.barrio.tile);
      for (const f of b.T.familias) for (const k of ['policia', 'escuela', 'salud']) if (!f.barrio.I.obras.some((o) => o.tipo === k)) dentro(b.T, k, f.barrio.tile);
      for (const x of b.T.barrios.values()) for (const k of ['agua', 'titulos', 'calles']) if (b.T.caja.quedan && !R.motivo(b.T, k, { b: x })) R.hacer(b.T, k, x.tile);
      b.pasar();
    }
    return R.apoyo(b.T) - R.apoyo(a.T);
  });
  console.log(`        diferencia de apoyo por semilla: ${dif.map((x) => x.toFixed(0)).join(', ')}`);
  return dif.every((d) => d > 15 && d < 70);
});
const REGIONES = [...partida().Q.regiones.keys()];
prueba('las seis regiones: dos familias con barrio y pedido, nombres sin huecos y alguna acción en cada negocio, barrio y obra', () => REGIONES.length === 6 && [1, 2, 3, 4, 5].every((s) => REGIONES.every((id) => {
  const { T } = partida(s, {}, id);
  const textos = [...T.familias.flatMap((f) => [f.nombre, f.corto, f.quienes, R.oficioDe(T, f), R.textoPedido(f)]), ...empresas(T).map(R.nombreDe)];
  return T.familias.length === 2 && T.familias.every((f) => T.barrios.get(f.barrio.tile.idx) === f.barrio && f.pedido) && textos.every((x) => x && !/undefined|null|NaN/.test(x))
    && T.map.byRegion[id].every((t) => R.accionesDe(T, R.queHay(T, t)).length > 0);
})));
prueba('cada partida trae otras familias: gente, barrio, negocio y pedidos; con la misma suerte, las mismas, y el país de comparación tiene las de la partida', () => {
  const de = (s) => { const { Q } = partida(1, {}, 'pacifico', s); return Q; }, foto = (Q) => [...Q.regiones.values()].map((T) => T.familias.map((f) => [f.nombre, f.quienes, f.oficio, f.barrio.tile.idx, f.trabajo, f.orden.join(), f.pedido.k]));
  const L = Array.from({ length: 12 }, (_, k) => 977 * (k + 1)).map((s) => [s, de(s)]);
  for (const [s, Q] of L) for (const T of Q.regiones.values()) {
    const [a, b] = T.familias, textos = T.familias.flatMap((f) => [f.nombre, f.corto, f.quienes, R.oficioDe(T, f), R.textoPedido(f)]);
    if (T.familias.length !== 2 || a.barrio === b.barrio || !a.corto.trim() || a.corto === a.nombre) throw new Error(`${s} ${T.region.id}: ${textos.join(' / ')}`);
    if (textos.some((x) => !x || /undefined|null|NaN/.test(x)) || !T.barrios.has(a.barrio.tile.idx) || !R.empresaDe(T, b)) throw new Error(`${s} ${T.region.id}: ${textos.join(' / ')}`);
    if (APELLIDOS[T.region.id].some((x) => b.nombre === `Los ${x}`)) throw new Error(`${b.nombre} se llaman como un vecino`);
  }
  const F = L.map(([, Q]) => foto(Q)), distintos = [0, 1, 2, 3, 4, 5, 6].map((c) => F[0].map((_, r) => [0, 1].map((k) => new Set(F.map((x) => x[r][k][c])).size)));
  console.log(`        en 12 partidas, por región: ${distintos[0].map((x) => x.join(' y ')).join(', ')} nombres; ${distintos[3].map((x) => x.join(' y ')).join(', ')} barrios; ${distintos[6].map((x) => x.join(' y ')).join(', ')} primeros pedidos`);
  const Q = de(977); R.sinDecidir(Q);
  return distintos[0].flat().every((x) => x >= 3) && distintos[3].flat().every((x) => x >= 2) && distintos[6].flat().every((x) => x >= 2) && JSON.stringify(foto(de(977))) === JSON.stringify(F[0]) && JSON.stringify(foto(Q.sombra)) === JSON.stringify(F[0]);
});
prueba('una sola caja: lo que se gasta en una región falta en otra', () => {
  const p = partida(), c = p.Q.regiones.get('caribe'); p.T.caja.fondo = 1e5;
  for (const b of secos(p.T).slice(0, 5)) R.hacer(p.T, 'agua', b.tile);
  return !R.hacer(c, 'via', R.lotesLibres(c)[0]).ok && c.caja.fondo === 1e5 - 550;
});
prueba('sin lotes libres se compra un predio: queda apartado, se puede construir y ninguna empresa lo toma', () => ['antioquia', 'andina', 'santanderes'].every((id) => {
  const p = partida(1, {}, id); rico(p.T);
  const f = empresas(p.T).find((x) => x.sector === 'servicios'), t = R.baldosaDe(p.T, f), antes = R.lotesLibres(p.T).length;
  if (!R.hacer(p.T, 'comprar', t).ok || R.queHay(p.T, t).tipo !== 'lote' || R.lotesLibres(p.T).length !== antes + 1) return false;
  p.sync(); p.pasar(6);
  if (R.queHay(p.T, t).tipo !== 'lote' || [...p.oc.slots.values()].some((s) => s.tile === t)) return false;
  p.T.caja.fondo = 1e5;
  return R.hacer(p.T, 'hospital', t).ok && R.queHay(p.T, t).tipo === 'obra';
}));
prueba('un barrio no se muda a otra región', () => {
  const p = partida(); rico(p.T); const x = R.hacer(p.T, 'reubicar', barrio(p.T).tile, R.lotesLibres(p.Q.regiones.get('caribe'))[0]);
  return !x.ok && p.T.caja.quedan === 99;
});
prueba('jugar bien en el país sube la aprobación nacional: entre 3 y 12 puntos a los cuatro años', () => {
  const dif = [1, 2, 3, 4].map((s) => {
    const a = partida(s), b = partida(s); a.pasar(16);
    for (let t = 0; t < 16; t++) {
      const J = [...b.Q.regiones.values()].flatMap((T) => [...T.barrios.values()].flatMap((x) => ['agua', 'titulos', 'calles'].filter((k) => !R.motivo(T, k, { b: x })).map((k) => [T, k, x.tile, T.region.lf / T.barrios.size * { agua: 14, titulos: 16, calles: 6 }[k] / R.ACCION[k].costo])));
      for (const [T, k, t] of J.sort((x, y) => y[3] - x[3]).slice(0, 5)) R.hacer(T, k, t);
      b.pasar();
    }
    const A = (p) => 100 * p.w.hist.at(-1).approval;
    console.log(`        semilla ${s}: ${A(a).toFixed(0)} % sin jugar, ${A(b).toFixed(0)} % jugando; apoyo ${R.apoyoPais(a.Q).toFixed(0)} y ${R.apoyoPais(b.Q).toFixed(0)}; fondo ${b.T.caja.fondo.toFixed(0)}; sin decidir ${(100 * R.sinDecidir(b.Q)).toFixed(0)} %`);
    return A(b) - A(a);
  });
  return dif.every((d) => d > 3 && d < 12);
});
// ---- por dentro
prueba('mirar todos los barrios y lotes por dentro no cambia ninguna cifra', () => {
  const a = partida(3), b = partida(3);
  for (let t = 0; t < 8; t++) { for (const T of b.Q.regiones.values()) for (const x of T.map.byRegion[T.region.id]) if (R.entrar(T, x)) R.salir(T, x); a.pasar(); b.pasar(); }
  const f = (p) => JSON.stringify([p.w.hist, p.w.regions, p.w.firms, p.Q.hist, p.Q.caja]);
  return f(a) === f(b);
});
prueba('el tubo suelto no da agua: solo cuenta conectado a la entrada, y si se corta la casa la pierde', () => {
  const p = partida(), b = barrio(p.T), t = b.tile, I = b.I; p.T.caja.fondo = 1e5;
  const lejos = I.casas.at(-1); I.tubo.add(lejos.c); I.cache = null;
  if (R.tieneAgua(b, lejos)) return false;
  const x = R.hacerDentro(p.T, 'tubo', t, lejos.c);
  if (!x.ok || !R.tieneAgua(b, lejos) || !I.tubo.has(I.entrada)) return false;
  R.hacerDentro(p.T, 'quitar', t, I.entrada);
  return !R.tieneAgua(b, lejos);
});
prueba('por dentro se gasta plata y no acciones; trazar uno mismo cuesta menos que contratarlo', () => {
  const p = partida(), b = barrio(p.T), f0 = p.T.caja.fondo;
  for (const k of ['tubo', 'calle']) for (const h of [...b.I.casas].sort((x, y) => R.plan(p.T, k, b.tile, x.c).costo - R.plan(p.T, k, b.tile, y.c).costo)) R.hacerDentro(p.T, k, b.tile, h.c);
  const g = f0 - p.T.caja.fondo;
  return conRed(b.I, 'tubo').size === b.I.casas.length && conRed(b.I, 'calle').size === b.I.casas.length && g > 60 && g < 180 && p.T.caja.quedan === R.ACCIONES && Math.abs(p.w.settlement * p.w.hist.at(-1).gdp * 250 - g) < 1e-6;
});
prueba('el agua llega casa por casa: la vida del barrio sube según cuántas la tienen (en el Pacífico vale 18: 14 y 4 por el calor)', () => {
  const p = partida(), b = barrio(p.T), v0 = R.vida(p.T, b).valor; R.hacerDentro(p.T, 'tubo', b.tile, b.I.casas[0].c);
  const n = conRed(b.I, 'tubo').size, t = b.I.casas.length;
  return n >= 1 && n < t && Math.abs(R.vida(p.T, b).valor - v0 - 18 * n / t) < 1e-9;
});
prueba('una obra pequeña no cabe encima de una casa, de una calle, de la entrada ni fuera del borde', () => {
  const I = crearInterior(barrio(partida().T).tile, false), calle = [...I.calle].find((c) => c !== I.entrada);
  return [I.casas[0].c, calle, I.entrada].every((c) => porQueNo(I, 'parque', c)) && !!porQueNo(I, 'escuela', 63) && Object.keys(CHICAS).filter((k) => !CHICAS[k].red).every((k) => Array.from({ length: 64 }, (_, c) => c).some((c) => !porQueNo(I, k, c)));
});
prueba('la escuela sirve a los barrios de al lado, y el alumbrado solo a las casas cercanas', () => {
  const p = partida(), b = barrio(p.T, 3); p.T.caja.fondo = 1e5;
  const con = (k) => [...p.T.barrios.values()].filter((x) => x.I.casas.some((h) => R.servicio(p.T, x.tile, h, k) > 0));
  dentro(p.T, 'escuela', b.tile); const antes = con('colegio').length; dentro(p.T, 'poste', b.tile); p.pasar();
  const luz = b.I.casas.filter((h) => R.servicio(p.T, b.tile, h, 'policia') > 0).length;
  return antes === 0 && con('colegio').length > 1 && con('colegio').includes(b) && luz < b.I.casas.length;
});
prueba('las tiendas pagan arriendo por casa atendida, sin contar dos veces la misma casa', () => {
  const p = partida(), b = barrio(p.T); p.T.caja.fondo = 1e5; dentro(p.T, 'mercado', b.tile); p.pasar(); const una = R.aporte(p.T).entra;
  dentro(p.T, 'tienda', b.tile); const dos = R.aporte(p.T).entra;   // sus casas ya las atiende el mercado
  return una >= 0.25 * b.I.casas.length && una === dos;
});
prueba('con el acueducto cerca la tubería cuesta la quinta parte', () => {
  const p = partida(); rico(p.T); const L = R.lotesLibres(p.T).sort((a, b) => R.alcance(p.T, 'acueducto', b).barrios.length - R.alcance(p.T, 'acueducto', a).barrios.length)[0];
  const [b, c] = R.alcance(p.T, 'acueducto', L).barrios.flatMap((x) => x.I.casas.map((y) => [x, y.c])).find(([x, y]) => R.plan(p.T, 'tubo', x.tile, y).costo > 0), a = R.plan(p.T, 'tubo', b.tile, c).costo; R.hacer(p.T, 'acueducto', L); p.pasar(2);
  return Math.abs(R.plan(p.T, 'tubo', b.tile, c).costo - a / 5) < 1e-9;
});
// Mirar el precio no puede cambiar nada: la ficha lo pide cada vez que se pinta.
const foto = (T, b) => JSON.stringify([T.caja, T.chicas.length, b.I.obras.length, [...b.I.tubo], [...b.I.calle], [...b.I.que.keys()], b.I.casas.map((h) => [h.titulo, h.dano, h.informal])]);
prueba('mejorar todo el barrio, en los barrios de las seis regiones: gasta una acción, cobra lo que dice, que es lo mismo que cosa por cosa, y no deja nada pendiente por dentro', () => REGIONES.every((id) => {
  const p = partida(1, {}, id), { T } = p; rico(T);
  const hechos = [...T.barrios.values()].filter((b) => {
    const q = { tipo: 'barrio', b, tile: b.tile }, a = foto(T, b), x = R.paquete(T, b); R.motivo(T, 'mejorar', q);
    if (foto(T, b) !== a) throw new Error('mirar el precio cambió el barrio');
    if (!x.hace.length) return false;
    const suelto = x.hace.reduce((s, y) => s + (y.c == null ? R.costoDe(T, y.k, b.tile) : CHICAS[y.k].costo), 0), { fondo, quedan } = T.caja, r = R.hacer(T, 'mejorar', b.tile);
    if (!r.ok || quedan - T.caja.quedan !== 1 || Math.abs(fondo - T.caja.fondo - x.costo) > 1e-9 || x.costo !== suelto || x.costo !== x.total) throw new Error(`${id}: ${r.texto}`);
    return true;
  });
  p.pasar();
  const L = hechos.map((b) => Object.fromEntries(R.vida(T, b).partes.map(([n, , v]) => [n, v])));
  console.log(`        ${id}: ${hechos.length} de ${T.barrios.size}; tienda ${L.map((x) => Math.round(100 * x['Tienda cerca'])).join(', ')}`);
  return hechos.length > 0 && [...T.barrios.values()].every((b) => /^Ya no falta/.test(R.motivo(T, 'mejorar', { tipo: 'barrio', b, tile: b.tile }) ?? ''))
    && L.every((x) => ['Agua limpia', 'Títulos de propiedad', 'Escuela cerca', 'Seguridad', 'Parque o cancha'].every((k) => x[k] === 1) && x['Médico cerca'] >= 0.5 && x['Tienda cerca'] > 0.7 && x['Calle hasta la casa'] > 0.7);
}));
prueba('mejorar todo el barrio con poca plata hace lo que alcance, nunca queda debiendo, y después completa lo que faltó', () => [0, 40, 60, 130, 300, 500].every((fondo) => {
  const p = partida(), { T } = p, b = secos(T)[0], q = { tipo: 'barrio', b, tile: b.tile }, todo = R.paquete(T, b).total;
  T.caja.fondo = fondo;
  const x = R.paquete(T, b), no = R.motivo(T, 'mejorar', q), r = R.hacer(T, 'mejorar', b.tile);
  if (!x.hace.length) return fondo < 50 && !r.ok && /^Faltan \d+ mil millones/.test(no);
  const bien = r.ok && T.caja.fondo >= 0 && Math.abs(T.caja.fondo - (fondo - x.costo)) < 1e-9 && x.costo < todo && x.total === todo;
  rico(T); const y = R.paquete(T, b); R.hacer(T, 'mejorar', b.tile);
  return bien && x.costo + y.costo === todo && /^Ya no falta/.test(R.motivo(T, 'mejorar', q));
}));
prueba('mejorar todo el barrio repara lo dañado, usa la tubería barata del acueducto y no paga un puesto de salud si ya viene un hospital', () => {
  const p = partida(), { T } = p; rico(T);
  const [L, b] = R.lotesLibres(T).flatMap((t) => R.alcance(T, 'hospital', t).barrios.filter((x) => secos(T).includes(x)).map((x) => [t, x]))[0], de = () => Object.fromEntries(R.paquete(T, b).todo.map((x) => [x.k, x.costo])), antes = de();
  R.hacer(T, 'hospital', L); const conHospital = de();
  T.obras.push({ tipo: 'acueducto', tile: L, desde: 0, listaEn: 0 }); for (const h of b.I.casas.slice(0, 3)) h.dano = 0;
  const x = de(), r = R.hacer(T, 'mejorar', b.tile);
  return antes.salud === 110 && antes.agua === 110 && !antes.reconstruir && !('salud' in conHospital) && conHospital.escuela === antes.escuela
    && x.reconstruir === 36 && x.agua === 22 && r.ok && /casas reparadas/.test(r.texto) && !R.danadas(b.I).length && conRed(b.I, 'tubo').size === b.I.casas.length;
});
const planta = (T, N) => JSON.stringify([T.caja, T.chicas.length, N.obras.length, [...N.que.keys()], N.puestos]);
prueba('mejorar todo el negocio, en los negocios de las seis regiones: gasta una acción, cobra lo mismo que puesto por puesto y no deja nada pendiente por dentro', () => REGIONES.every((id) => {
  const p = partida(1, {}, id), { T } = p; rico(T);
  const L = empresas(T).map((f) => {
    const tile = R.baldosaDe(T, f), N = R.negocioDe(T, f), q = R.queHay(T, tile), a = planta(T, N), x = R.paqueteDe(T, 'modernizar', q); R.motivo(T, 'modernizar', { ...q, tile });
    if (planta(T, N) !== a) throw new Error('mirar el precio cambió el negocio');
    const suelto = x.hace.reduce((s, y) => s + (EN_PUESTO[y.k] ?? CHICAS[y.k]).costo, 0), { fondo, quedan } = T.caja, r = R.hacer(T, 'modernizar', tile);
    if (!r.ok || quedan - T.caja.quedan !== 1 || Math.abs(fondo - T.caja.fondo - x.costo) > 1e-9 || x.costo !== suelto || x.costo !== x.total) throw new Error(`${id}: ${r.texto}`);
    return [f, N, x.costo];
  });
  T.chicas.forEach((o) => { o.listaEn = T.w.t; });
  console.log(`        ${id}: ${L.length} negocios, de $${Math.min(...L.map((x) => x[2]))} a $${Math.max(...L.map((x) => x[2]))}`);
  return L.length > 0 && L.every(([f, N]) => Math.abs(condiciones(N, T.w.t).valor - 100) < 1e-9 && /^Ya no falta/.test(R.motivo(T, 'modernizar', { ...R.queHay(T, R.baldosaDe(T, f)), tile: R.baldosaDe(T, f) })));
}));
prueba('mejorar todo el negocio con poca plata repara primero, no pone equipo en un puesto dañado, nunca queda debiendo y después completa lo que faltó', () => [0, 4, 7, 20, 45, 90].every((fondo) => {
  const p = partida(), { T } = p, f = empresas(T).find((x) => R.negocioDe(T, x).puestos.filter((y) => !y.equipo).length > 2), N = R.negocioDe(T, f), tile = R.baldosaDe(T, f), q = { ...R.queHay(T, tile), tile };
  const D = N.puestos.filter((y) => !y.equipo).slice(0, 2); for (const y of D) y.dano = 0;
  const todo = R.paqueteDe(T, 'modernizar', q).total; T.caja.fondo = fondo;
  const x = R.paqueteDe(T, 'modernizar', q), no = R.motivo(T, 'modernizar', q), r = R.hacer(T, 'modernizar', tile);
  if (!x.hace.length) return fondo < 5 && !r.ok && /^Faltan \d+ mil millones/.test(no);
  const bien = r.ok && T.caja.fondo >= 0 && Math.abs(T.caja.fondo - (fondo - x.costo)) < 1e-9 && x.total === todo && N.puestos.every((y) => !y.mio.equipo || y.dano == null) && (fondo < 16 || !R.danadas(N).length);
  rico(T); const y = R.paqueteDe(T, 'modernizar', q); R.hacer(T, 'modernizar', tile);
  return bien && x.costo + y.costo === todo && /^Ya no falta/.test(R.motivo(T, 'modernizar', q));
}));
prueba('un lote con obras pequeñas ya no recibe una obra grande; vacío, sí', () => {
  const p = partida(); rico(p.T); const [a, b] = R.lotesLibres(p.T); R.entrar(p.T, a); R.salir(p.T, a);
  dentro(p.T, 'parque', b);
  return R.hacer(p.T, 'via', a).ok && !R.hacer(p.T, 'via', b).ok && !R.lotesLibres(p.T).includes(b);
});
// ---- fenómenos naturales
const casas = (p) => [...p.Q.regiones.values()].flatMap((T) => [...T.barrios.values()].flatMap((b) => b.I.casas.map((h) => ({ T, b, h }))));
const sucesos = (p, n) => { const S = []; for (let i = 0; i < n; i++) { p.pasar(); if (p.Q.suceso?.t === p.w.t) S.push(p.Q.suceso); } return S; };
prueba('llega un fenómeno cada tres trimestres, más o menos, y solo de los que son de esa región', () => {
  const S = [1, 2, 3, 4, 5].flatMap((s) => sucesos(partida(s, {}, 'pacifico', true), 16));
  return S.length >= 18 && S.length <= 40 && S.every((s) => FENOMENOS[s.k].regiones.includes(s.region) && s.t >= 2);
});
prueba('lo que se construye no cambia cuándo, dónde ni con qué fuerza llega', () => {
  const a = partida(2, {}, 'pacifico', true), b = partida(2, {}, 'pacifico', true); b.T.caja.fondo = 1e5;
  for (let i = 0; i < 8; i++) { dentro(b.T, 'bomberos', barrio(b.T, i).tile); dentro(b.T, 'muro', barrio(b.T, i).tile); }
  R.hacer(b.T, 'reubicar', barrio(b.T).tile, R.lotesLibres(b.T)[0]);
  const f = (p) => sucesos(p, 16).map((s) => `${s.t}${s.nombre}${s.tile.idx}`).join();
  return f(a) === f(b);
});
prueba('mientras más se invierte antes, menos casas se dañan: nada > muro > muro y bomberos; y ninguna casa sale peor por eso', () => [1, 3, 10].every((seed) => {
  const con = (K) => { const p = partida(seed, {}, 'pacifico', true); p.T.caja.fondo = 1e7; for (const T of p.Q.regiones.values()) for (const b of T.barrios.values()) for (const k of K) dentro(T, k, b.tile); const S = []; const D = new Set();
    for (let i = 0; i < 6; i++) { p.pasar(); if (p.Q.suceso?.t === p.w.t) { S.push(p.Q.suceso); break; } }
    for (const { b, h } of casas(p)) if (h.dano != null) D.add(`${b.tile.idx}/${h.c}`); return { D, s: S[0] }; };
  const a = con([]), m = con(['muro']), t = con(['muro', 'bomberos']);
  console.log(`        semilla ${seed}: ${a.s.nombre}, ${a.D.size} casas sin nada, ${m.D.size} con muro, ${t.D.size} con muro y bomberos`);
  return a.D.size > 0 && t.D.size < a.D.size && m.D.size <= a.D.size && [...t.D].every((x) => m.D.has(x)) && [...m.D].every((x) => a.D.has(x)) && t.D.size + t.s.salvadas === a.D.size && a.s.salvadas === 0;
}));
prueba('las casas de material aguantan mejor un sismo y las arregladas cuentan como salvadas', () => {
  const p = partida(1, {}, 'santanderes', true), b = [...p.T.barrios.values()].find((x) => x.informal), n = () => R.expuestas(p.T, [b]).find((x) => x.k === 'sismo').n; p.T.caja.fondo = 1e5;
  const antes = n(); for (const h of b.I.casas) R.hacerDentro(p.T, 'techo', b.tile, h.c);
  return n() < 0.35 * antes;
});
prueba('recortar el gasto nacional en bomberos agranda el daño', () => {
  const n = (fire) => { const p = partida(1, { fire }); p.pasar(8); return R.expuestas(p.T, [barrio(p.T)])[0].n; };
  return n(0.0005) > 1.05 * n(0.002) && n(0.004) < 0.97 * n(0.002);
});
prueba('una casa dañada baja la vida; repararla la devuelve, y sin ayuda la familia tarda seis trimestres', () => {
  const p = partida(), b = barrio(p.T), v = R.vida(p.T, b).valor; for (const h of b.I.casas) h.dano = 0;
  const mal = R.vida(p.T, b).valor, precio = R.costoDe(p.T, 'reconstruir', b.tile), c = b.I.casas[0].c, f0 = p.T.caja.fondo;
  const uno = R.hacerDentro(p.T, 'reparar', b.tile, c).ok && p.T.caja.fondo === f0 - 8 && !R.hacerDentro(p.T, 'reparar', b.tile, c).ok;
  const todas = R.hacer(p.T, 'reconstruir', b.tile).ok && R.vida(p.T, b).valor === v && !R.accionesDe(p.T, R.queHay(p.T, b.tile)).includes('reconstruir');
  const x = barrio(p.T, 1); x.I.casas[0].dano = 0; p.pasar(5); const cinco = R.danadas(x.I).length; p.pasar();
  return Math.abs(v - mal - 14) < 1e-9 && precio === 12 * b.I.casas.length && uno && todas && cinco === 1 && !R.danadas(x.I).length;
});
prueba('la humedad daña solo casas sin arreglar: más en el Pacífico, ninguna en Antioquia, y tantas como dice la ficha', () => {
  const n = {}, dice = {};
  for (const s of [1, 2, 3, 4, 5]) {
    const p = partida(s, {}, 'pacifico', 131 * s); p.Q.viene = null; p.Q.azar.sin = -1e9;   // sin fenómenos: solo la humedad
    for (let k = 0; k < 16; k++) {
      for (const [r, T] of p.Q.regiones) dice[r] = (dice[r] ?? 0) + R.porHumedad(T);
      p.pasar();
      const nuevas = casas(p).filter(({ h }) => h.dano === p.w.t);
      if (nuevas.some(({ h }) => !h.informal || h.humedad !== h.dano) || nuevas.length !== p.Q.resumen.humedad.reduce((x, [, y]) => x + y, 0)) return false;
      for (const { T } of nuevas) n[T.region.id] = (n[T.region.id] ?? 0) + 1;
    }
  }
  const t = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  console.log(`        casas dañadas por la humedad en cinco partidas: ${JSON.stringify(n)}; la ficha decía ${Math.round(t(dice))} y fueron ${t(n)}`);
  return !n.antioquia && n.pacifico > n.caribe && n.caribe > n.santanderes && Math.abs(t(n) - t(dice)) < 0.15 * t(dice);
});
prueba('arreglar un barrio lo libra de la humedad y no cambia la suerte de las demás casas', () => {
  const con = (arregla) => { const p = partida(3, {}, 'pacifico', 393), b = barrio(p.T); p.T.caja.fondo = 1e5; if (arregla) for (const h of b.I.casas) R.hacerDentro(p.T, 'techo', b.tile, h.c); const D = [new Set(), new Set()];
    for (let k = 0; k < 16; k++) { p.pasar(); for (const x of casas(p)) if (x.h.humedad === p.w.t) D[+(x.b === b)].add(`${p.w.t}/${x.b.tile.idx}/${x.h.c}`); } return D; };
  const [otras0, aqui0] = con(false), [otras1, aqui1] = con(true);
  return aqui0.size > 0 && !aqui1.size && [...otras0].join() === [...otras1].join();
});
prueba('con calor valen más el agua y el parque; con frío, la casa arreglada; en clima templado, lo de siempre', () => {
  const p = partida(), de = (r) => { const T = p.Q.regiones.get(r), v = R.vida(T, barrio(T)).partes; return ['Agua limpia', 'Casas arregladas', 'Parque o cancha', 'Escuela cerca'].map((n) => v.find((x) => x[0] === n)[1]).join(); };
  return de('caribe') === '21,10,13,9' && de('andina') === '14,18,6,9' && de('antioquia') === '14,10,6,9' && de('pacifico') === '18,10,10,9';
});
prueba('la familia con la casa dañada pide ayuda primero y la agradece', () => {
  const p = partida(), f = p.T.familias[0]; f.casa.dano = p.w.t; p.pasar();
  const pide = f.pedido.k === 'casa'; R.hacerDentro(p.T, 'reparar', f.barrio.tile, f.casa.c);
  return pide && f.pedido.k !== 'casa' && /en pie/.test(f.historia[0].texto);
});
// Los negocios por dentro. `en(p, f)`: entra; `todos(p, f, k)`: aplica la herramienta a cada puesto que la admita y devuelve en cuántos.
const en = (p, f) => R.entrar(p.T, R.baldosaDe(p.T, f)), todos = (p, f, k) => en(p, f).puestos.filter((x) => R.hacerDentro(p.T, k, R.baldosaDe(p.T, f), x.c).ok).length;
const igual = (p, f) => p.w.firms.find((x) => x.id === f.id);
prueba('cada negocio tiene de 5 a 8 puestos bajo techo, sin tapar la entrada y con espacio para sus obras', () => {
  const p = partida(3), q = partida(3), E = p.w.firms;
  return E.every((f) => {
    const N = crearNegocio(f, { idx: 1, i: 1, j: 1 }, { tipo: R.tipoDe(f), apellidos: ['Mosquera', 'Angulo'], margen: R.margen(f) }), otra = crearNegocio(igual(q, f), { idx: 1, i: 1, j: 1 }, { tipo: R.tipoDe(f), apellidos: ['Mosquera', 'Angulo'], margen: R.margen(f) });
    const libre = (k) => [...Array(64).keys()].some((c) => !porQueNo(N, k, c)), v = condiciones(N, 0).valor;
    return N.puestos.length === puestosDe(f.id) && N.puestos.length >= 5 && N.puestos.length <= 8 && new Set(N.puestos.map((x) => x.c)).size === N.puestos.length && N.puestos.every((x) => x.c < 32 && x.nombre && x.oficio)
      && ['comedor', 'jardin', 'paneles', 'bodega', 'refuerzo'].every(libre) && v >= 20 && v <= 100 && JSON.stringify(N.puestos) === JSON.stringify(otra.puestos);
  });
});
prueba('mirar los negocios por dentro no cambia el país ni a las familias, tampoco al pasar los trimestres', () => {
  const a = partida(2), b = partida(2), mira = () => { for (const T of b.Q.regiones.values()) for (const f of empresas(T)) R.entrar(T, R.baldosaDe(T, f)); };
  for (let k = 0; k < 6; k++) { mira(); a.pasar(4); b.pasar(4); }
  const ver = (p) => JSON.stringify([p.w.hist, p.w.regions, p.w.firms, p.Q.hist, [...p.Q.regiones.values()].map((T) => [T.hist, T.familias.map((f) => [f.animo, f.historia, f.pedido])])]);
  return ver(a) === ver(b);
});
prueba('equipo y capacitación le dejan más ganancia al negocio; cuestan plata y no acciones', () => {
  const a = partida(3), b = partida(3), f = empresas(a.T)[1], g = igual(b, f); rico(a.T); rico(b.T);
  const antes = R.margenSigue(b.T, g), n = todos(b, g, 'equipo'), m = todos(b, g, 'capaz'), sigue = R.margenSigue(b.T, g);
  const gasto = 1e5 - b.T.caja.fondo === 15 * n + 5 * m && b.T.caja.quedan === 99 && !todos(b, g, 'equipo');
  a.pasar(); b.pasar();
  return n > 0 && m > 0 && gasto && sigue > antes + 0.02 && R.margen(g) > R.margen(f) + 0.02;
});
prueba('afiliar dura: el motor no lo devuelve, al negocio le cuesta más y mejoran las condiciones', () => {
  const p = partida(), f = empresas(p.T).find((x) => x.e > 0.6 && !p.T.familias.some((y) => y.trabajo === x.id)); rico(p.T);
  const N = en(p, f), sin = N.puestos.filter((x) => !x.formal).length, v = condiciones(N, 0).valor, m = R.margenSigue(p.T, f);
  const uno = R.hacerDentro(p.T, 'formal', N.tile, N.puestos.find((x) => !x.formal).c).ok && N.puestos.filter((x) => !x.formal).length === sin - 1;
  const e = f.e, a = 1 + todos(p, f, 'formal'), caro = R.margenSigue(p.T, f) < m && f.e < e;
  let bien = true, tr = 0; for (; tr < 8 && igual(p, f); tr++) { p.pasar(); if (igual(p, f)) bien &&= igual(p, f).e <= N.e0 - AFILIAR * a / N.puestos.length + 1e-9 && N.puestos.every((x) => x.formal); }
  bien &&= tr > 2;
  return uno && caro && bien && condiciones(N, 0).valor > v + 10;
});
prueba('afiliar le cuesta a todos los negocios, también a los que ya estaban casi en regla, y capacitar lo compensa', () => {
  let n = 0, cuesta = 0, compensa = 0;
  for (const r of ['andina', 'antioquia', 'caribe', 'pacifico']) {
    const p = partida(2, {}, r); p.T.caja.fondo = 1e6;
    for (const f of empresas(p.T).filter((x) => x.sales > 0)) {
      const m = R.margenSigue(p.T, f); if (!todos(p, f, 'formal')) continue;
      n++; const con = R.margenSigue(p.T, f); cuesta += con < m; if (todos(p, f, 'capaz') === en(p, f).puestos.length) compensa += R.margenSigue(p.T, f) > con; else compensa++;
    }
  }
  return n > 20 && cuesta === n && compensa === n;
});
prueba('afiliar a una persona nunca le quita la afiliación a otra, y tras una inspección no deja al negocio en regla para siempre', () => {
  let ok = true;
  for (const seed of [1, 2, 3]) {
    const p = partida(seed); rico(p.T);
    for (const f of empresas(p.T).slice(0, 14)) { const N = en(p, f); for (const x of N.puestos) { const antes = N.puestos.filter((y) => y.formal); R.hacerDentro(p.T, 'formal', N.tile, x.c); ok &&= antes.every((y) => y.formal); } ok &&= N.puestos.every((y) => y.formal); }
  }
  const p = ['andina', 'antioquia', 'caribe', 'pacifico'].map((r) => partida(3, {}, r)).find((x) => empresas(x.T).some((f) => f.e > 0.25 && !R.esInformal(f) && R.margen(f) > 0.05));
  const f = empresas(p.T).find((x) => x.e > 0.25 && !R.esInformal(x) && R.margen(x) > 0.05), t = R.baldosaDe(p.T, f), e0 = f.e; rico(p.T);
  en(p, f); R.hacer(p.T, 'inspeccionar', t); const uno = R.hacerDentro(p.T, 'formal', t, en(p, f).puestos.find((x) => !x.formal)?.c ?? -1).ok; p.pasar(10);
  return ok && uno && igual(p, f)?.e > e0 - 0.15;
});
prueba('a la familia le sirve: con salud y pensión y capacitación, quien trabaja ahí gana más, y el pedido se cumple', () => {
  const p = partida(), f = p.T.familias[1], e = R.empresaDe(p.T, f); rico(p.T); e.e = 0.7;
  const N = en(p, e), x = R.puestoDe(p.T, f), i0 = R.ingreso(p.T, f); f.pedido = { k: 'seguro', desde: 0 };
  const formal = R.hacerDentro(p.T, 'formal', N.tile, x.c), i1 = R.ingreso(p.T, f), si = f.historia[0]?.texto; R.hacerDentro(p.T, 'capaz', N.tile, x.c);
  return x.nombre === f.cabeza && formal.ok && Math.abs(i1 / i0 - 11 / 9) < 1e-9 && Math.abs(R.ingreso(p.T, f) / i1 - 1.06) < 1e-9 && /salud y pensión/.test(si) && f.pedido.k !== 'seguro';
});
prueba('si cierran el negocio, la familia no agradece una afiliación que no tuvo: pide empleo', () => {
  const p = partida(), f = p.T.familias[1], e = R.empresaDe(p.T, f); rico(p.T); e.e = 0.7; e.lossStreak = 1; f.pedido = { k: 'seguro', desde: 0 };
  R.hacer(p.T, 'cerrar', R.baldosaDe(p.T, e)); p.pasar();
  return !f.historia.some((x) => /salud y pensión/.test(x.texto)) && ['empleo', 'agua', 'hospital'].includes(f.pedido.k);
});
prueba('dentro de un negocio cabe un comedor y no dos, tres paneles y no cuatro; ni tubería ni obras encima de un puesto', () => {
  const p = partida(), f = empresas(p.T)[0], t = R.baldosaDe(p.T, f), N = en(p, f); rico(p.T);
  const pone = (k) => { for (let c = 0; c < 64; c++) if (!porQueNo(N, k, c)) return R.hacerDentro(p.T, k, t, c).ok; return false; };
  const m0 = R.aporte(p.T).mant, r = ['comedor', 'comedor', 'paneles', 'paneles', 'paneles', 'paneles', 'jardin', 'bodega', 'refuerzo'].map(pone).join();
  return r === 'true,false,true,true,true,false,true,true,true' && R.aporte(p.T).mant === m0 + 2 && !!porQueNo(N, 'refuerzo', N.puestos[0].c) && !!R.plan(p.T, 'tubo', t, 40).no && !!R.plan(p.T, 'quitar', t, N.puestos[0].c).no;
});
prueba('mejorar todos los puestos de un negocio sube el apoyo de la región; si el negocio cierra, se pierde con sus obras', () => {
  const p = partida(), f = empresas(p.T)[0], t = R.baldosaDe(p.T, f), a = R.apoyo(p.T); rico(p.T);
  for (const k of ['equipo', 'capaz', 'formal']) todos(p, f, k); dentro(p.T, 'comedor', t);
  const sube = R.apoyo(p.T) - a, medio = R.mejora(p.T); f.lossStreak = 1; R.hacer(p.T, 'cerrar', t);
  return sube > 0.3 && sube < 3 && Math.abs(medio - sube) < 1e-9 && !p.T.negocios.size && !p.T.chicas.length && R.mejora(p.T) === 0;
});
prueba('el crédito renueva equipos sin contar dos veces: el negocio mejora lo mismo que antes', () => {
  const p = partida(3), f = empresas(p.T)[1], N = en(p, f), A = f.A, viejos = N.puestos.filter((x) => !x.equipo).length; R.hacer(p.T, 'credito', N.tile);
  return viejos > 0 && N.puestos.filter((x) => !x.equipo).length === Math.floor(viejos / 2) && Math.abs(f.A / A - 1.07) < 1e-9 && R.mejora(p.T) === 0;
});
prueba('un fenómeno daña puestos: el negocio produce más caro, se reparan uno a uno o todos, y solos en seis trimestres', () => {
  const p = partida(), E = empresas(p.T), f = E[0], N = en(p, f), t = N.tile, A = f.A, n = N.puestos.length; rico(p.T);
  for (const x of N.puestos) x.dano = 0; R.hacerDentro(p.T, 'arreglar', t, N.puestos[0].c); const mal = f.A < 0.93 * A, f0 = p.T.caja.fondo, peor = R.mejora(p.T) < 0;
  const precio = R.costoDe(p.T, 'levantar', t) === 12 * (n - 1), si = R.hacer(p.T, 'levantar', t).ok && p.T.caja.fondo === f0 - 12 * (n - 1);
  const bien = Math.abs(f.A / A - 1) < 1e-9 && R.mejora(p.T) === 0 && !R.accionesDe(p.T, R.queHay(p.T, t)).includes('levantar');
  const g = E.find((x) => x !== f && R.margen(x) > 0.1), M = en(p, g); M.puestos[0].dano = 0; p.pasar(5); const cinco = R.danadas(M).length; p.pasar();
  return mal && peor && precio && si && bien && (!igual(p, g) || (cinco === 1 && !R.danadas(M).length));
});
prueba('los fenómenos dañan menos puestos si el negocio tiene refuerzo y brigada', () => {
  const n = (refuerzo) => { let s = 0; for (const seed of [1, 2, 3, 4]) { const p = partida(seed, {}, 'pacifico', true); for (const T of p.Q.regiones.values()) for (const f of empresas(T)) { const N = R.entrar(T, R.baldosaDe(T, f)); if (refuerzo) N.obras.push({ tipo: 'refuerzo', listaEn: 0 }); } for (let k = 0; k < 6; k++) { p.pasar(); if (p.Q.suceso?.t === p.w.t) s += p.Q.suceso.puestos; } } return s; };
  const sin = n(false), con = n(true); console.log(`        puestos dañados en 4 partidas de 6 trimestres: ${sin} sin refuerzo, ${con} con refuerzo`);
  return sin > 10 && con < 0.75 * sin && con > 0;
});
// ------------------------------------------------------------ la meta, el gasto de más, los dilemas y los avisos

prueba('«sin tus decisiones» es el mismo país: si no se toca nada da la misma aprobación, y con obras se separa', () => [1, 4].every((seed) => {
  const p = partida(seed, {}, 'pacifico', 77 * seed), g = partida(seed, {}, 'pacifico', 77 * seed); let ok = true;
  for (let k = 0; k < 8; k++) { p.pasar(); ok &&= R.sinDecidir(p.Q) === p.w.macro.approval; }
  rico(g.T); for (const b of g.T.barrios.values()) { R.hacer(g.T, 'agua', b.tile); R.hacer(g.T, 'calles', b.tile); }
  g.pasar(8);
  return ok && R.sinDecidir(g.Q) === p.w.macro.approval && g.w.macro.approval > p.w.macro.approval;
}));
prueba('«sin tus decisiones» no depende del ritmo: pasando un trimestre cada medio segundo, antes de que termine de caer el negocio que cerró, da la misma aprobación', () => [5862, 19540].every((fenomenos) => {
  const p = partida(1, {}, 'pacifico', fenomenos); let ok = true;
  for (let k = 1; k <= 8; k++) { R.trimestre(p.Q); p.oc.sync(p.w, k * 500); ok &&= R.sinDecidir(p.Q) === p.w.macro.approval; }
  return ok;
}));
prueba('cambiar la calidad gráfica a mitad de partida deja cada negocio en su baldosa y no mueve la comparación con «sin tus decisiones»', () => [9121, 13030, 19545].every((fenomenos) => {
  const w = R.mundo({ seed: 1, fronteras: true }), map = buildMap(), sitios = (o) => JSON.stringify([...o.slots, ...o.vecinoSlots].filter(([, s]) => !s.dying).map(([id, s]) => [id, s.tile.idx]).sort((a, b) => a[0] - b[0]));
  let oc = new Ocupacion(map), now = 0, ok = true; oc.sync(w, now);
  const Q = R.crearPais({ w, oc: () => oc, map, fenomenos }); oc.fijas = Q.fijas;
  for (let k = 1; k <= 6; k++) {
    R.trimestre(Q); oc.sync(w, (now += 12000));
    if (k === 3) { const vieja = oc; oc = new Ocupacion(buildMap()); oc.continuar(vieja); oc.sync(w, (now += 10)); ok &&= oc.fijas === Q.fijas && sitios(oc) === sitios(vieja); }
    ok &&= R.sinDecidir(Q) === w.macro.approval;
  }
  return ok;
}) && ['game.js', 'v3d/vista3d.js'].every((f) => readFileSync(new URL(`../src/game/${f}`, import.meta.url), 'utf8').includes('oc.continuar(')));
prueba('al cambiar la calidad gráfica la vista nueva sigue con el mismo mapa: las reglas y la pantalla comparan baldosas por objeto', () => {
  const lee = (f) => readFileSync(new URL(`../src/game/${f}`, import.meta.url), 'utf8');
  return lee('game.js').includes('map: vieja.map') && lee('v3d/vista3d.js').includes('opciones.map ?? buildMap()');
});
prueba('mirar un lote vacío por dentro mientras pasa el trimestre no cambia la partida', () => [9121, 28666].every((fenomenos) => {
  const p = partida(1, {}, 'pacifico', fenomenos); let ok = true;
  for (let k = 0; k < 9; k++) { const l = R.lotesLibres(p.T)[0]; R.entrar(p.T, l); p.sync(); p.pasar(); R.salir(p.T, l); p.sync(); ok &&= R.sinDecidir(p.Q) === p.w.macro.approval; }
  return ok;
}));
prueba('un negocio rinde según lo que hizo quien juega, lo dañado y las obras listas, no según lo que ya traía', () => empresas(partida().T).slice(0, 12).every((f) => {
  const crea = (margen) => crearNegocio(f, null, { tipo: 'Tienda', apellidos: ['Mosquera'], margen }), n = crea(0).puestos.length, rinde = (hace) => { const N = crea(0); hace(N); return rendimiento(N, 5) - 1; }, es = (x, y) => Math.abs(x - y) < 1e-12;
  const uno = (k) => rinde((N) => { N.puestos[0].mio[k] = true; }), obra = (tipo, listaEn) => rinde((N) => N.obras.push({ tipo, listaEn }));
  return rendimiento(crea(0), 5) === 1 && rendimiento(crea(0.3), 5) === 1 && es(uno('equipo'), 0.08 / n) && es(uno('capaz'), 0.05 / n) && es(uno('formal'), -0.03 / n) && es(rinde((N) => { N.puestos[0].dano = 4; }), -0.14 / n)
    && es(obra('paneles', 5), 0.01) && es(obra('bodega', 5), 0.02) && obra('bodega', 6) === 0;
}));
prueba('entrar a mirar los negocios por dentro no cambia la partida, aunque un fenómeno los dañe', () => [290, 495].every((fenomenos) => {
  const p = partida(1, {}, 'pacifico', fenomenos); let ok = true;
  for (let k = 0; k < 7; k++) { for (const T of p.Q.regiones.values()) for (const f of empresas(T)) R.entrar(T, R.baldosaDe(T, f)); p.pasar(); ok &&= R.sinDecidir(p.Q) === p.w.macro.approval; }
  return ok;
}));
prueba('el fondo guarda hasta el tope: lo que no cabe se pierde, se avisa antes por el valor exacto y el resumen lo dice', () => [1, 2, 3].every((s) => {
  const p = partida(s); let total = R.FONDO0, perdido = 0, avisado = true;
  for (let k = 0; k < 16; k++) { const va = R.noCabe(p.Q); p.pasar(); const r = p.Q.resumen; avisado &&= Math.abs(r.perdido - va) < 1; total += R.APORTE + r.entra - r.mant - r.gasto; perdido += r.perdido; if (p.Q.caja.fondo > R.TOPE_FONDO) return false; }
  return avisado && perdido > 4000 && p.Q.caja.fondo === R.TOPE_FONDO && Math.abs(total - perdido - p.Q.caja.fondo) < 1e-6;
}));
prueba('el tope no quita lo que ya había en el fondo ni cobra cuando sale más de lo que entra', () => {
  const pasa = (fondo, d = 0) => { const p = partida(); p.Q.caja.fondo = fondo; p.w.policy.transfers += d; p.pasar(); return [p.Q.caja.fondo, p.Q.resumen]; };
  const [lleno, a] = pasa(R.TOPE_FONDO + 300), [sale, b] = pasa(R.TOPE_FONDO, 0.02), [bajo, c] = pasa(100);
  return lleno === R.TOPE_FONDO + 300 && Math.abs(a.perdido - R.APORTE - a.entra + a.mant) < 1e-6 && b.gasto > R.APORTE && b.perdido === 0 && sale < R.TOPE_FONDO && c.perdido === 0 && Math.abs(bajo - 100 - R.APORTE - c.entra + c.mant) < 1e-6;
});
prueba('todo lo que se compra cuesta menos que el tope del fondo, también mejorar completo el barrio o el negocio más caro', () => {
  let caro = Math.max(...Object.values(R.OBRAS).map((o) => o.costo));
  for (const id of REGIONES) { const { T } = partida(1, {}, id), tiles = [...T.barrios.values()].map((b) => b.tile).concat(empresas(T).map((f) => R.baldosaDe(T, f))); for (const t of tiles) { const q = R.queHay(T, t); for (const k of R.accionesDe(T, q)) caro = Math.max(caro, R.paqueteDe(T, k, q)?.total ?? R.costoDe(T, k, t)); } }
  console.log(`        lo más caro: $${caro} de $${R.TOPE_FONDO}`);
  return caro > 500 && caro < R.TOPE_FONDO;
});
prueba('lo que se sube un gasto en el Presupuesto sale del fondo cada trimestre; bajarlo no da plata', () => {
  const f = (d) => { const p = partida(); p.w.policy.transfers += d; p.pasar(); return [p.T.caja.fondo, p.Q.resumen.gasto]; };
  const [n] = f(0), [s, x] = f(0.001), [b, y] = f(-0.01);
  return Math.abs(n - s - R.PRECIO / 10) < 1e-6 && Math.abs(x - R.PRECIO / 10) < 1e-6 && b === n && y === 0;
});
prueba('si el fondo no alcanza para el gasto que se subió, baja a lo que se pueda pagar, se dice, y el fondo nunca queda debiendo', () => {
  const p = partida(), v0 = p.w.policy.security; p.T.caja.fondo = 0; p.w.policy.security = v0 + 0.03; let ok = true;
  for (let k = 0; k < 4; k++) { p.w.policy.security = v0 + 0.03; p.pasar(); ok &&= p.Q.resumen.ajuste && p.T.caja.fondo >= -1e-6 && p.w.policy.security > v0 && p.w.policy.security < v0 + 0.03; }
  return ok;
});
// Deja un dilema de ese tipo listo para decidir. INV: con el mismo `k` arma siempre el mismo país, así cada salida se compara contra lo mismo.
function conDilema(k) {
  for (let seed = 1; seed < 9; seed++) {
    const p = partida(seed), azar = () => 0.4; rico(p.T);
    for (const T of p.Q.regiones.values()) if (k === 'contratista') R.hacer(T, 'hospital', R.lotesLibres(T)[0]);
    if (k !== 'contratista') p.pasar(2);
    if (k === 'llegan') p.Q.suceso = { t: p.w.t, casas: 30, region: 'caribe', nombre: 'Creciente' };
    for (const T of p.Q.regiones.values()) { const d = DILEMAS[k](T, azar, p.Q); if (d) { p.Q.dilema = { k, t: p.w.t, region: T.region.id, ...d }; rico(T); return p; } }
  }
  return null;
}
const pais = (p) => JSON.stringify([p.w.firms, Math.round(p.Q.caja.fondo), [...p.Q.regiones.values()].map((T) => [T.humor, T.familias.map((f) => [f.bono, f.historia.length]), T.obras.map((o) => o.listaEn), T.chicas.length, [...T.barrios.values()].map((b) => [b.I.tubo.size, b.I.calle.size, b.I.casas.filter((h) => h.titulo != null).length])])]);
prueba('armar un dilema no cambia el país; cada salida lo cambia distinto, cobra o paga lo que dice, y no se decide dos veces', () => Object.keys(DILEMAS).every((k) => {
  const p0 = conDilema(k), antes = pais(p0), n = p0.Q.dilema.opciones.length, fin = new Set();
  const q = conDilema(k); q.Q.dilema = null; if (pais(q) !== antes) throw new Error(`${k}: armarlo cambió algo`);
  for (let i = 0; i < n; i++) {
    const p = conDilema(k), o = p.Q.dilema.opciones[i], f0 = p.Q.caja.fondo, r = R.decidir(p.Q, i);
    if (!r.ok || !r.texto || Math.abs(p.Q.caja.fondo - f0 + (o.costo ?? 0) - (o.gana ?? 0)) > 1e-6) throw new Error(`${k} ${i}: ${r.texto}`);
    if (pais(p) === antes || R.decidir(p.Q, i).ok) throw new Error(`${k} ${i}: no cambió nada o se pudo repetir`);
    fin.add(pais(p));
  }
  if (fin.size !== n || n < 2) throw new Error(`${k}: dos salidas dan lo mismo`);
  return true;
}));
prueba('un dilema sin plata no se paga; si se pasa el trimestre sin decidir ocurre lo que se avisó, y el resumen lo cuenta', () => Object.keys(DILEMAS).every((k) => {
  const p = conDilema(k), d = p.Q.dilema, i = d.opciones.findIndex((o) => o.costo); p.Q.caja.fondo = 0;
  const antes = pais(p), sin = i < 0 || (!R.decidir(p.Q, i).ok && pais(p) === antes && p.Q.dilema === d), dice = d.nada.hace;
  p.pasar();
  if (!sin || !/\.$/.test(dice) || !p.Q.resumen.callado || p.Q.dilema === d) throw new Error(k);
  return true;
}));
prueba('los dilemas llegan solos, unos tres a ocho por gobierno, sin repetir seguido ni caer en las elecciones, y con la misma semilla son los mismos', () => {
  const una = (s) => { const p = partida(s, {}, 'pacifico', 131 * s), l = []; for (let k = 0; k < 16; k++) { p.pasar(); if (p.Q.dilema) l.push([p.w.t, p.Q.dilema.k, p.Q.dilema.region]); } return l; };
  return [2, 3, 5].every((s) => { const l = una(s); return JSON.stringify(l) === JSON.stringify(una(s)) && l.length >= 3 && l.length <= 9 && l.every(([t, k], i) => t % 16 && t > 1 && k !== l[i - 1]?.[1]); });
});
prueba('el aviso acierta: dice el fenómeno, el sitio y el trimestre que llegan; un sismo no avisa; leerlo no cambia nada', () => {
  let n = 0, sismos = 0;
  for (const s of [1, 2, 3]) {
    const p = partida(s, {}, 'pacifico', 131 * s), g = partida(s, {}, 'pacifico', 131 * s);
    for (let k = 0; k < 16; k++) {
      const v = p.Q.viene, a = R.avisoDe(p.Q); p.pasar(); g.pasar();
      const llego = p.Q.suceso?.t === p.w.t ? p.Q.suceso : null;
      if (!!v !== !!llego || (!!v && !a) !== !!llego?.nombre.startsWith('Sismo')) throw new Error(`semilla ${s}, trimestre ${k + 1}`);
      if (a) { n++; if (a.nombre !== llego.nombre || a.T.region.id !== llego.region) throw new Error(`avisó ${a.nombre} y llegó ${llego.nombre}`); } else if (llego) sismos++;
    }
    if (pais(p) !== pais(g)) return false;
  }
  return n > 3 && sismos > 0;
});
prueba('construir después del aviso sirve: con muros en los barrios avisados se dañan menos casas', () => {
  let con = 0, sin = 0, esperaba = 0;
  for (const s of [1, 2, 3, 4]) for (const muro of [false, true]) {
    const p = partida(s, {}, 'pacifico', 131 * s); rico(p.T);
    for (let k = 0; k < 16; k++) {
      const a = R.avisoDe(p.Q), sirve = a?.muro; if (sirve) { if (muro) for (const b of a.barrios) dentro(a.T, 'muro', b.tile); else esperaba += a.casas; }
      p.pasar(); if (sirve) { if (muro) con += p.Q.suceso.casas; else sin += p.Q.suceso.casas; }
    }
  }
  console.log(`        casas dañadas en crecientes y deslizamientos avisados: ${sin} sin muros (el aviso decía ${esperaba}), ${con} con muros`);
  return sin > 10 && con < 0.6 * sin && Math.abs(esperaba - sin) < 0.35 * sin;
});
prueba('el resumen dice lo que cambió: aprobación, votos, plata y negocios cuadran con el país', () => {
  const p = partida(2, {}, 'pacifico', 262); let ok = true;
  for (let k = 0; k < 10; k++) {
    const a = p.w.macro.approval, F = [...p.Q.regiones.values()].flatMap((T) => T.familias), v = F.map((f) => R.votaria(f)), ids = new Set(p.w.firms.map((f) => f.id)), f0 = p.Q.caja.fondo;
    p.pasar(); const r = p.Q.resumen, hoy = new Set(p.w.firms.map((f) => f.id));
    ok &&= r.t === p.w.t && r.aprobacion[0] === a && r.aprobacion[1] === p.w.macro.approval && r.ganas.length === F.filter((f, i) => !v[i] && R.votaria(f)).length && r.pierdes.length === F.filter((f, i) => v[i] && !R.votaria(f)).length;
    ok &&= r.abren === [...hoy].filter((x) => !ids.has(x)).length && r.cierran === [...ids].filter((x) => !hoy.has(x)).length && Math.abs(p.Q.caja.fondo - f0 - (R.APORTE + r.entra - r.mant - r.gasto - r.perdido)) < 1;
  }
  return ok;
});
prueba('cada tipo de negocio tiene sus oficios y su dibujo, y cada causa de la aprobación, su frase', () => {
  const lee = (f) => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8'), dibujo = lee('game/v3d/interior.js'), frases = lee('toque/toque.js').split('const PORQUE = {')[1].split('};')[0], p = partida(); p.pasar();
  return Object.values(R.TIPOS).flat().every((t) => OFICIOS[t]?.length === 6 && new RegExp(`^  ${t}\\(p, L, b`, 'm').test(dibujo)) && [...Object.keys(p.w.macro.porque), 'terreno', 'casas'].every((k) => new RegExp(`\\b${k}: \\[`).test(frases));
});
prueba('cada región dice su clima y tiene sus propias casas, y cada casa y cada comercio tiene su dibujo', () => {
  const lee = (f) => readFileSync(new URL(`../src/game/v3d/${f}`, import.meta.url), 'utf8'), casas = lee('casas.js'), formas = lee('formas.js'), p = partida(), zonas = Object.keys(CLIMA), tiles = buildMap().tiles.filter((t) => p.Q.regiones.has(t.region));
  const usados = new Set(tiles.flatMap((t) => [true, false].flatMap((inf) => Array.from({ length: 8 }, (_, c) => casaDe(t, c * 7, inf)))));
  return [...p.Q.regiones.keys()].every((r) => CLIMA[r].temp > 0 && CLIMA[r].hum > 0 && CLIMA[r].texto) && new Set(tiles.map(zonaDe)).size === zonas.length
    && Object.keys(CASAS).every((c) => usados.has(c) && new RegExp(`^  ${c}\\(p, m, L, h, cerca\\) \\{`, 'm').test(casas)) && usados.size === Object.keys(CASAS).length
    && zonas.every((z) => zonas.every((o) => o === z || CLIMA[z].buenas.join() !== CLIMA[o].buenas.join()) && new RegExp(`^  ${z}: \\{ muros`, 'm').test(formas))
    && R.TIPOS.servicios.every((t) => t === 'Almacén' || new RegExp(`^  ${t}\\(k\\) \\{`, 'm').test(formas));
});
prueba('la gente camina sin pasar por encima de casas ni obras, y prefiere la calle', () => {
  const p = partida(); rico(p.T); let n = 0;
  for (const b of p.T.barrios.values()) {
    dentro(p.T, 'escuela', b.tile); const o = b.I.obras[0];
    for (const h of b.I.casas) for (const a of [b.I.entrada, o?.c]) { const r = a != null && paseo(b.I, h.c, a); if (!r) continue; n++; if (r[0] !== h.c || r.at(-1) !== a || r.slice(1, -1).some((c) => b.I.que.has(c))) return false; }
  }
  const I = barrio(p.T).I, h = I.casas[0]; R.hacer(p.T, 'calles', barrio(p.T).tile);
  return n > 50 && paseo(I, h.c, I.entrada).slice(1).every((c) => I.calle.has(c));
});
// ---- lo que pesa en la elección
const APR = (p) => 100 * p.w.macro.approval, DIF = (p) => APR(p) - 100 * R.sinDecidir(p.Q);
prueba('subir los subsidios al máximo en el último trimestre no compra la elección; sostenidos llegan completos al año, y un recorte se siente de una vez', () => [1, 2, 3].every((seed) => {
  const f = (sube) => { const p = partida(seed, {}, 'pacifico', 977); rico(p.T); for (let k = 0; k < 16; k++) { sube(p.w.policy, k); p.pasar(); } return p; };
  const fin = f((g, k) => { if (k === 15) g.transfers = 0.15; }), v0 = fin.Q.politica0.transfers, d = DIF(fin);
  const q = partida(seed), llega = []; rico(q.T); q.w.policy.transfers = v0 + 0.04; for (let k = 0; k < 5; k++) { q.pasar(); llega.push(q.Q.llega.transfers); }
  q.w.policy.transfers = v0 - 0.01; q.pasar();
  const pide = q.w.policy.transfers === v0 - 0.01, poco = llega.every((x, k) => Math.abs(x - (v0 + 0.01 * Math.min(k + 1, 4))) < 1e-9);
  console.log(`        semilla ${seed}: subsidios al máximo en el último trimestre, ${d.toFixed(1)} puntos`);
  return d > 0 && d < 4.5 && poco && pide && q.Q.llega.transfers === v0 - 0.01;
}));
prueba('mover los trámites cuesta cada trimestre, para cualquier lado; en cero no se sostienen, el fondo nunca queda debiendo y el resumen lo dice', () => {
  const f = (v) => { const p = partida(); if (v != null) p.w.policy.regulation = v; p.pasar(); return p; }, base = f().T.caja.fondo;
  const cuesta = [0.4, 0.6].every((v) => { const p = f(v); return Math.abs(base - p.T.caja.fondo - R.TRAMITES) < 1 && Math.abs(p.Q.resumen.tramites - R.TRAMITES) < 1e-6 && p.Q.resumen.gasto === p.Q.resumen.tramites; });
  const p = partida(1, {}, 'pacifico', 977); let ok = true, ajuste = false;
  for (let k = 0; k < 16; k++) { p.w.policy.regulation = 0; p.pasar(); ajuste ||= p.Q.resumen.ajuste; ok &&= p.T.caja.fondo >= -1e-6; }
  console.log(`        trámites en cero todo el gobierno: quedan en ${p.w.policy.regulation.toFixed(2)}, ${DIF(p).toFixed(1)} puntos`);
  return cuesta && ok && ajuste && p.w.policy.regulation > 0.2 && p.w.policy.regulation < 0.5;
});
prueba('bajar el IVA y mover el arancel salen del fondo; llegan de a poco y a última hora no compran la elección; subir el IVA no cuesta ni da plata', () => {
  const f = (g = {}) => { const p = partida(1, {}); Object.assign(p.w.policy, g); p.pasar(); return p; }, base = f().T.caja.fondo;
  const cuesta = [[{ vat: 0.18 }, R.IVA], [{ tariff: 0.09 }, R.ARANCEL], [{ tariff: 0.07 }, R.ARANCEL], [{ vat: 0.22 }, 0]].every(([g, c]) => { const p = f(g); return Math.abs(base - p.T.caja.fondo - c) < 1 && Math.abs(p.Q.resumen.impuestos - c) < 1e-6 && Math.abs(p.Q.resumen.gasto - c) < 1e-6; });
  const q = partida(1); rico(q.T); Object.assign(q.w.policy, { vat: 0.15, tariff: 0.12 }); let poco = true;
  for (let k = 1; k <= 5; k++) { q.pasar(); const n = Math.min(k, 4) / 100; poco &&= Math.abs(q.Q.llega.vat - (0.19 - n)) < 1e-9 && Math.abs(q.Q.llega.tariff - (0.08 + n)) < 1e-9 && q.w.policy.vat === 0.15 && q.w.policy.tariff === 0.12; }
  Object.assign(q.w.policy, { vat: 0.21, tariff: 0.05 }); q.pasar(); const deUna = q.Q.llega.vat === 0.21 && q.Q.llega.tariff === 0.05;
  return cuesta && poco && deUna && [1, 2, 3].every((seed) => [14, 15].every((desde) => {
    const p = partida(seed, {}, 'pacifico', 977); let ajuste = false;
    for (let k = 0; k < 16; k++) { if (k >= desde) Object.assign(p.w.policy, { vat: 0, tariff: 0.6 }); p.pasar(); ajuste ||= p.Q.resumen.ajuste; }
    console.log(`        semilla ${seed}: IVA en cero y arancel al máximo en ${desde === 14 ? 'los dos últimos trimestres' : 'el último trimestre'}, ${DIF(p).toFixed(1)} puntos`);
    return ajuste && p.T.caja.fondo >= -1e-6 && DIF(p) < 4.5;
  }));
});
prueba('la misma suerte en los dos países: aunque aquí cierren otros negocios, el petróleo y las tasas del mundo son los mismos', () => [1, 2, 7].every((seed) => {
  const p = partida(seed, {}, 'pacifico', 977); for (const f of p.w.firms.slice(0, 20)) R.bajarCosto(f, -0.2); p.pasar(16); R.sinDecidir(p.Q);
  const m = p.w.macro, s = p.Q.sombra.w.macro; return p.w.firms.length !== p.Q.sombra.w.firms.length && m.commodityLog === s.commodityLog && m.rf === s.rf;
}));
prueba('los puntos de cada cosa suman exactamente la diferencia con no haber decidido; sin tocar nada son cero', () => {
  const n = partida(2, {}, 'pacifico', 977), p = partida(2, {}, 'pacifico', 977); let ok = true, dilemas = 0; rico(p.T);
  for (let k = 0; k < 16; k++) {
    const d = R.dilemaDe(p.Q); if (d && R.decidir(p.Q, 0).ok) dilemas++;
    if (k === 1) for (const b of p.T.barrios.values()) for (const c of ['agua', 'titulos', 'calles']) { p.T.caja.quedan = 9; R.hacer(p.T, c, b.tile); }
    n.pasar(); p.pasar();
    const L = R.puntosDe(p.Q); ok &&= Math.abs(100 * L.reduce((s, x) => s + x.v, 0) - DIF(p)) < 1e-9 && R.puntosDe(n.Q).every((x) => x.v === 0) && L.every((x) => x.texto && !/undefined/.test(x.texto));
  }
  const L = R.puntosDe(p.Q), de = (k) => L.find((x) => x.k === k).v;
  return ok && dilemas > 1 && L.filter((x) => x.dilema).length >= dilemas && de('familias') > 0 && de('barrios') > 0;
});
prueba('cada salida de una decisión, y no decidir, dice cuánto pesa; la que más gusta deja más aprobación al año que la que menos', () => Object.keys(DILEMAS).every((k) => {
  const p0 = conDilema(k), S = [...p0.Q.dilema.opciones, p0.Q.dilema.nada]; if (!S.every((o) => Number.isFinite(o.voto))) throw new Error(`${k}: falta voto`);
  const V = p0.Q.dilema.opciones.map((o) => o.voto), a = V.indexOf(Math.max(...V)), b = V.indexOf(Math.min(...V));
  const huella = (i) => { const p = conDilema(k), t = p.w.t; R.decidir(p.Q, i); p.pasar(4); return 100 * p.Q.cuenta.get(`d${p.Q.huellas[0].k.slice(1)}`); };
  const x = huella(a), y = huella(b);
  if (Math.abs(x - V[a]) > 0.1 || Math.abs(y - V[b]) > 0.1 || (V[a] === V[b] && k !== 'cooperacion')) throw new Error(`${k}: ${x.toFixed(2)} y ${y.toFixed(2)}, debía ser ${V[a]} y ${V[b]}`);
  return true;
}));
prueba('cumplir lo que piden las familias sube la aprobación del país; lo que se arregla solo no suma', () => {
  const p = partida(3), n = partida(3), F = (q) => [...q.Q.regiones.values()].flatMap((T) => T.familias.map((f) => [T, f])); rico(p.T);
  for (let t = 0; t < 8; t++) {
    for (const [T, f] of F(p)) { for (const c of ['tubo', 'calle', 'titulo']) R.hacerDentro(T, c, f.barrio.tile, f.casa.c); for (const o of ['escuela', 'salud', 'policia', 'parque']) if (!f.barrio.I.obras.some((x) => x.tipo === o)) dentro(T, o, f.barrio.tile); }
    p.pasar(); n.pasar();
  }
  const hechos = F(p).filter(([, f]) => f.mio > 0).length, x = 100 * p.Q.cuenta.get('familias');
  console.log(`        ${hechos} de 12 familias atendidas: ${x.toFixed(1)} puntos`);
  return hechos >= 10 && x > 4 && x < 9.1 && F(n).every(([, f]) => f.mio === 0) && n.Q.cuenta.get('familias') === 0;
});

// ------------------------------------------------------------ el campo
const C = await import('../src/toque/campo.js'), { USOS, sembrar } = await import('../src/game/campo.js');
const map = buildMap(), enCampo = (T, uso, n = 0) => [...T.campo.values()].filter((c) => c.uso === uso)[n];
const hacerC = (p, T, k, c) => { T.caja.quedan = 9; T.caja.fondo = 1e6; return R.hacer(T, k, c.tile); };
prueba('el mapa: la siembra cae solo donde se construye, ninguna letra sobra, la sierra y los ríos no son lotes, y cada uso tiene dibujo en las dos vistas', () => {
  const S = sembrar(map), ciudad = new Set(Object.values(map.byRegion).flat().map((t) => t.idx)), leer = (f) => readFileSync(new URL(`../src/game/${f}`, import.meta.url), 'utf8'), v3d = leer('v3d/campo.js'), iso = leer('iso.js');
  const mal = map.tiles.filter((t) => t.siembra !== ' ' && (!t.region || t.sierra || t.rio || !S.get(t.idx)?.uso)), duro = map.tiles.filter((t) => (t.sierra || t.rio) && (ciudad.has(t.idx) || S.has(t.idx)));
  const sin = Object.keys(USOS).filter((u) => u !== 'monte' && !(new RegExp(`\\n  ${u}\\(k\\) \\{`).test(v3d) && (v3d.match(new RegExp(`\\b${u}: \\[\\[`)) ?? []).length === 1 && new RegExp(`\\b${u}: \\['#`).test(iso)));
  if (mal.length || duro.length || sin.length) throw new Error(`${mal.map((t) => [t.i, t.j])} | ${duro.length} | ${sin}`);
  return S.size > 200 && [...S.keys()].every((i) => !ciudad.has(i));
});
prueba('el campo se toca: la mina, el cultivo y el monte tienen acciones; la sierra y el río se ven y no ofrecen nada; ninguna obra grande va en el campo', () => {
  const { T } = partida(1, {}, 'pacifico'), c = enCampo(T, 'minailegal'), dura = map.tiles.filter((t) => t.region === 'pacifico' && (t.sierra || t.rio));
  return R.queHay(T, c.tile).tipo === 'campo' && R.accionesDe(T, R.queHay(T, c.tile)).length === 2 && dura.length > 3 && dura.every((t) => ['sierra', 'rio'].includes(R.queHay(T, t).tipo) && R.accionesDe(T, R.queHay(T, t)).length === 0)
    && !R.hacer(T, 'hospital', c.tile).ok && !R.lotesLibres(T).some((t) => T.campo.has(t.idx));
});
prueba('sin tocar nada el campo vale cero y no cambia sin fenómenos; con fenómenos lo ilegal crece hasta su tope y es igual en los dos países', () => {
  const n = partida(2), p = partida(2, {}, 'pacifico', 977), usos = (Q) => [...Q.fijas.campo.values()].map((c) => c.uso).join(), ini = usos(n.Q), ilegal = (Q) => [...Q.fijas.campo.values()].filter(C.esIlegal).length, i0 = ilegal(n.Q);
  n.pasar(16); p.pasar(16); R.sinDecidir(p.Q);
  // INV: el tope es por región y por uso. En 16 trimestres casi ninguna llega: se mira en 60. Sin fronteras: con ellas el tope se mueve con la región (prueba siguiente).
  const l = partida(2, {}, 'pacifico', 977, false), cuantas = (T) => { const N = {}; for (const c of T.campo.values()) if (C.esIlegal(c)) N[c.uso] = (N[c.uso] ?? 0) + 1; return N; }, antes = new Map([...l.Q.regiones].map(([k, T]) => [k, cuantas(T)])); l.pasar(60);
  const pasadas = [...l.Q.regiones].flatMap(([k, T]) => Object.entries(cuantas(T)).filter(([u, x]) => x > Math.ceil((antes.get(k)[u] ?? 0) * 1.15)).map(([u, x]) => `${k} ${u} ${x}`));
  if (pasadas.length) throw new Error(`pasó el tope: ${pasadas}`);
  console.log(`        baldosas de coca y minería ilegal: ${i0} al empezar, ${ilegal(p.Q)} al final sin hacer nada`);
  return usos(n.Q) === ini && [...n.Q.regiones.values()].every((T) => C.puntosDelCampo(T) === 0 && C.aporteDelCampo(T) === 0) && ilegal(p.Q) > i0 && ilegal(p.Q) <= i0 * 1.3 && usos(p.Q) === usos(p.Q.sombra) && R.puntosDe(p.Q).every((x) => x.v === 0);
});
prueba('la coca y la minería ilegal del mapa siguen a la región: con la mitad de coca queda cerca de la mitad de baldosas, y un nivel quieto no las sigue moviendo', () => {
  const corre = (coca, armados, veces) => { let n = 0, n0 = 0; for (let s = 1; s <= 30; s++) { const p = partida(1, {}, 'llanos'), T = p.T; n0 += [...T.campo.values()].filter(C.esIlegal).length; Object.assign(T.region, { coca, armados });
    for (let k = 0; k < veces; k++) { p.w.t++; C.pasarCampo(T, s); } n += [...T.campo.values()].filter(C.esIlegal).length; } return n / n0; };
  const [una, ocho, sube, quieta] = [corre(0.5, 0.5, 1), corre(0.5, 0.5, 8), corre(1.3, 1.3, 1), corre(1, 1, 1)];
  console.log(`        baldosas ilegales frente al comienzo: ${una.toFixed(2)} con la mitad, ${ocho.toFixed(2)} ocho trimestres después, ${sube.toFixed(2)} con 1,3 y ${quieta.toFixed(2)} sin cambio`);
  return una > 0.42 && una < 0.58 && ocho > 0.42 && ocho < 0.65 && sube > 1.25 && sube < 1.42 && quieta > 0.98 && quieta < 1.04;
});
prueba('cada uso ilegal sigue a su índice: la coca a la coca, la minería a los grupos armados; si el índice sube y se devuelve, las baldosas también', () => {
  const cuantas = (T, u) => [...T.campo.values()].filter((c) => c.uso === u).length;
  const corre = (uso, ...niveles) => { let n = 0, n0 = 0; for (let s = 1; s <= 30; s++) { const p = partida(1, {}, 'llanos'), T = p.T; n0 += cuantas(T, uso); for (const [coca, armados] of niveles) { Object.assign(T.region, { coca, armados }); p.w.t++; C.pasarCampo(T, s); } n += cuantas(T, uso); } return n / n0; };
  const [cc, ca, mc, ma, vuelve] = [corre('coca', [0.5, 1]), corre('coca', [1, 0.5]), corre('minailegal', [0.5, 1]), corre('minailegal', [1, 0.5]), corre('coca', [1.3, 1.3], [1, 1])];
  return cc < 0.65 && ca > 0.9 && mc > 0.9 && ma < 0.65 && vuelve < 1.15;
});
prueba('los avisos de coca y minería ilegal dicen lo que pasó con las baldosas, también cuando volvió lo que se sacó a la fuerza', () => {
  const cuantas = (T, u) => [...T.campo.values()].filter((c) => c.uso === u).length, DICE = [[/^La coca avanzó/, 'coca', 1], [/^La coca retrocedió/, 'coca', -1], [/^Se abrió otra mina/, 'minailegal', 1], [/^La minería ilegal retrocedió/, 'minailegal', -1]], n = [0, 0, 0, 0];
  let mal = 0, dobles = 0;
  for (let s = 1; s <= 150; s++) {
    const p = partida(1, {}, 'llanos'), T = p.T;
    for (const c of [...T.campo.values()].filter(C.esIlegal)) if (c.tile.idx % 2) { c.vuelve = { uso: c.uso, hasta: 99 }; c.uso = 'monte'; }
    Object.assign(T.region, { coca: 0.7 + 0.1 * (s % 7), armados: 0.7 + 0.1 * (s % 5) }); p.w.t++;
    const antes = DICE.map(([, u]) => cuantas(T, u)), { flota, avisos } = C.pasarCampo(T, s);
    DICE.forEach(([re, u, signo], k) => { if (avisos.some((a) => re.test(a))) { n[k]++; if (Math.sign(cuantas(T, u) - antes[k]) !== signo) mal++; } });
    if (new Set(flota.map((f) => f.tile)).size !== flota.length) dobles++;
  }
  console.log(`        avisos ${n.join(', ')}; ${mal} falsos y ${dobles} trimestres con dos textos en la misma baldosa`);
  return mal === 0 && dobles === 0 && n.every((x) => x > 5);
});
prueba('si lo ilegal avanza sobre una baldosa de donde se sacó hace poco, la ficha ya no dice que puede volver', () => {
  let avanzan = 0, mal = 0;
  for (let s = 1; s <= 30; s++) {
    const p = partida(1, {}, 'llanos'), T = p.T, L = [...T.campo.values()], monte = L.filter((c) => c.uso === 'monte');
    for (const c of monte) c.vuelve = { uso: 'minailegal', hasta: 99 };
    T.region.coca = 1.5; p.w.t++; C.pasarCampo(T, s);
    for (const c of monte) if (c.uso === 'coca') { avanzan++; if (c.vuelve) mal++; }
  }
  return avanzan > 20 && mal === 0;
});
prueba('la ficha dice que lo ilegal puede volver solo donde de verdad puede: no con una finca en marcha, ni con guardabosques ahí o al lado, ni al vencer el plazo', () => {
  const p = partida(1, {}, 'llanos'), T = p.T, alLado = (c) => [...T.campo.values()].filter((x) => x !== c && Math.max(Math.abs(x.tile.i - c.tile.i), Math.abs(x.tile.j - c.tile.j)) === 1);
  const saca = () => { const c = [...T.campo.values()].find((x) => x.uso === 'coca' && alLado(x).length && [x, ...alLado(x)].every((y) => !y.guarda)); hacerC(p, T, 'erradicar', c); return c; };
  const S = p.Q.regiones.get('santanderes'), a = [...S.campo.values()].find((x) => x.uso === 'coca'); hacerC(p, S, 'erradicar', a);   // en la selva de Llanos no se abren fincas
  const a1 = C.puedeVolver(S, a); hacerC(p, S, 'finca', a); const a2 = !a.obra || C.puedeVolver(S, a);
  const b = saca(), b1 = C.puedeVolver(T, b); hacerC(p, T, 'guardar', b); const b2 = C.puedeVolver(T, b);
  const c = saca(), c1 = C.puedeVolver(T, c); alLado(c)[0].guarda = true; const c2 = C.puedeVolver(T, c);
  const d = saca(), t = p.w.t; p.w.t = t + 3; const d1 = C.puedeVolver(T, d); p.w.t = t + 4; const d2 = C.puedeVolver(T, d);
  return a1 && b1 && c1 && d1 && !a2 && !b2 && !c2 && !d2 && readFileSync(new URL('../src/toque/toque.js', import.meta.url), 'utf8').includes('${puedeVolver(T, c) ?');
});
prueba('con las fronteras prendidas, los colegios del mapa mejoran la educación tanto como sin ellas', () => {
  const sube = (fronteras) => { const f = (pone) => { const p = partida(3, {}, 'pacifico', false, fronteras); rico(p.T); if (pone) for (const b of p.T.barrios.values()) dentro(p.T, 'escuela', b.tile); p.pasar(16); return p.T.region.hc; }; return f(true) - f(false); };
  const sin = sube(false), con = sube(true);
  console.log(`        capital humano que suman a 16 trimestres: ${sin.toFixed(4)} sin fronteras, ${con.toFixed(4)} con ellas`);
  return sin > 0.005 && Math.abs(con / sin - 1) < 0.25;
});
prueba('el país de estas pruebas es el que arma el juego: con las fronteras prendidas', () => {
  const texto = readFileSync(new URL('../src/game/game.js', import.meta.url), 'utf8'), p = partida(1, {}, 'pacifico', 977); p.pasar(); R.sinDecidir(p.Q);
  return /w: mundo \?\? mundoDe\(\{ modo, seed, preset \}\)/.test(texto) && /newGame\(\{ seed, modo: 'terreno', vuelta \}\);/.test(texto) && !!mundoDe({ modo: 'terreno', seed: 1 }).fr && !!R.mundo().fr && !!p.Q.sombra.w.fr;
});
prueba('la suerte de las fronteras cambia en cada partida, y el país «sin tus decisiones» vive la misma', () => {
  const huella = (w) => w.fr.paises.map((v) => [v.s, v.dip, v.g].join()).join('|'), F = [977, 1954].map((s) => { const p = partida(1, {}, 'pacifico', s); p.pasar(6); R.sinDecidir(p.Q); return [huella(p.w), huella(p.Q.sombra.w)]; });
  return F[0][0] !== F[1][0] && F.every(([a, b]) => a === b);
});
prueba('«Qué cambió» trae el cierre de una frontera, antes que lo de las regiones', () => {
  const p = partida(1, {}, 'llanos', 977); p.pasar(); const v = p.w.fr.paises[0]; v.cerrada = false; v.T = 0.9; p.w.fr.rng = { next: () => 0.01, normal: () => 0 }; p.pasar();
  return v.cerrada && p.Q.resumen.avisos.slice(0, 2).some((x) => x.startsWith('Se cierra la frontera con Venezuela'));
});
prueba('cada acción del campo cobra lo que dice, hace lo que dice y no se repite', () => Object.entries(C.EN_CAMPO).every(([k, A]) => {
  const p = partida(3), dueña = [...p.Q.regiones.values()].map((T) => [T, [...T.campo.values()].find((c) => C.accionesDelCampo(c).includes(k))]).find(([, c]) => c);
  if (!dueña) throw new Error(`${k}: ninguna baldosa la ofrece`);
  const [T, c] = dueña, f0 = T.caja.fondo, q0 = T.caja.quedan, x = R.hacer(T, k, c.tile), otra = R.hacer(T, k, c.tile);
  if (!x.ok || T.caja.quedan !== q0 - 1 || Math.abs(T.caja.fondo - f0 + (A.costo ?? 0) - (A.gana ?? 0)) > 1e-9) throw new Error(`${k}: cobró ${f0 - T.caja.fondo}`);
  if (otra.ok || /undefined/.test(x.texto + otra.texto)) throw new Error(`${k}: se repitió, o ${x.texto}`);
  if (A.tarda) { const a = c.obra.a; p.pasar(A.tarda - 1); if (A.tarda > 1 && c.uso === a) throw new Error(`${k}: antes de tiempo`); p.pasar(); return c.uso === a && !c.obra && c.nueva > 0; }
  return c.uso === 'monte' || c.asistido || c.vacuna === 4 || c.agua || c.regalias === 8 || c.guarda;
}));
prueba('sustituir la coca dura; arrancarla a la fuerza molesta más y buena parte vuelve en un año, salvo donde hay guardabosques', () => {
  const corre = (k, guarda) => { let vuelve = 0, n = 0, humor = 0; for (const s of [1, 2, 3, 4]) { const p = partida(s, {}, 'llanos', 700 + s), T = p.T, L = [...T.campo.values()].filter((c) => c.uso === 'coca'); humor = T.humor;
    for (const c of L) { hacerC(p, T, k, c); if (guarda) hacerC(p, T, 'guardar', c); } humor -= T.humor; p.pasar(6); n += L.length; vuelve += L.filter((c) => c.uso === 'coca').length; } return [vuelve / n, humor]; };
  const [s, hs] = corre('sustituir'), [e, he] = corre('erradicar'), [g] = corre('erradicar', true);
  console.log(`        vuelve la coca: ${(100 * s).toFixed(0)} % donde se sustituyó, ${(100 * e).toFixed(0)} % donde se arrancó, ${(100 * g).toFixed(0)} % con guardabosques`);
  return s < 0.05 && e > 0.35 && e < 0.8 && g === 0 && he > 0 && hs < 0;
});
prueba('sacar lo ilegal baja el crimen y sube el apoyo y la aprobación; jugar solo el campo no gana más que lo demás', () => {
  const p = partida(1), n = partida(1), sec = (q) => q.T.region.sec, L = [...p.T.campo.values()].filter(C.esIlegal);
  for (const c of L) hacerC(p, p.T, c.uso === 'coca' ? 'sustituir' : 'legalizar', c);
  p.pasar(8); n.pasar(8); const d = 100 * R.puntosDe(p.Q).find((x) => x.k === 'campo').v;
  console.log(`        ${L.length} baldosas en el Pacífico, ocho trimestres: ${d.toFixed(1)} puntos de aprobación y ${(100 * (sec(p) - sec(n))).toFixed(1)} de seguridad en la región`);
  return L.length > 3 && sec(p) > sec(n) && R.apoyo(p.T) > R.apoyo(n.T) && d > 0.5 && d < 6;
});

// ------------------------------------------------------------ edificios propios y transporte público
const { HITOS } = await import('../src/game/hitos.js'), { LINEAS } = await import('../src/game/transporte.js');
const hitoDe = (T, da) => T.hitos.find((x) => x.da === da), cercaDe = (T, t, r) => [...T.barrios.values()].filter((b) => Math.hypot(b.tile.i - t.i, b.tile.j - t.j) <= r);
prueba('los edificios propios están en lotes de ciudad, cada uno tiene su dibujo y ninguna empresa, casa ni obra toma su lugar', () => {
  const dibujo = readFileSync(new URL('../src/game/v3d/hitos.js', import.meta.url), 'utf8'), ciudad = new Set([...Object.values(map.byRegion).flat(), ...map.campo].map((t) => t.idx));
  for (const h of HITOS) { const t = map.at(h.i, h.j); if (!t.region || t.sierra || t.rio || t.siembra !== ' ' || ciudad.has(t.idx) || !dibujo.includes(`\n  ${h.id}(p, L, k) {`)) throw new Error(h.nombre); }
  if (new Set(HITOS.map((h) => map.at(h.i, h.j).region)).size !== 6) throw new Error('una región no tiene ninguno');
  return [1, 4].every((seed) => { const p = partida(seed); p.pasar(12); const suyas = new Set(HITOS.map((h) => map.at(h.i, h.j).idx)); return ![...p.oc.houses.map((x) => x.tile), ...p.w.firms.map((f) => R.baldosaDe(p.T, f))].some((t) => t && suyas.has(t.idx)) && [...p.Q.regiones.values()].every((T) => R.lotesLibres(T).length > 1 && !R.lotesLibres(T).some((t) => suyas.has(t.idx))); });
});
prueba('cada edificio propio ofrece una sola acción, cobra lo que dice, se hace una vez y sirve a lo que tiene cerca', () => {
  for (const { nombre } of HITOS) {
    const p = partida(3), T = [...p.Q.regiones.values()].find((r) => r.hitos.some((x) => x.nombre === nombre)), x = T.hitos.find((y) => y.nombre === nombre), [k, ...mas] = R.accionesDe(T, R.queHay(T, x.tile)); rico(T);
    const B = cercaDe(T, x.tile, 4), parte = { parque: 'Parque o cancha', colegio: 'Escuela cerca' }[x.da], mide = () => B.map((b) => R.vida(T, b).partes.find((y) => y[0] === parte)?.[2] ?? 0), v0 = mide(), f0 = T.caja.fondo, q0 = T.caja.quedan;
    const cerca = empresas(T), m0 = cerca.map((f) => R.margenSigue(T, f)), r = R.hacer(T, k, x.tile);
    if (mas.length || !r.ok || T.caja.quedan !== q0 - 1 || f0 - T.caja.fondo !== R.ACCION[k].costo || R.hacer(T, k, x.tile).ok || /undefined|NaN/.test(r.texto)) throw new Error(`${nombre}: ${r.texto}`);
    if (parte && (!B.length || !mide().every((v, i) => v === 1))) throw new Error(`${nombre}: ${B.length} barrios, ${mide()}`);
    if (x.da === 'negocios' && (!cerca.length || !cerca.every((f, i) => R.margenSigue(T, f) > m0[i]))) throw new Error(`${nombre}: ${cerca.length} negocios`);
  }
  return true;
});
prueba('la guardia de la maloca no deja entrar la coca ni la mina a tres baldosas', () => {
  const corre = (apoya) => { let n = 0; for (const s of [1, 2, 3]) { const p = partida(s, {}, 'llanos', 700 + s), x = hitoDe(p.T, 'selva'), L = [...p.T.campo.values()].filter((c) => C.esIlegal(c) && Math.hypot(c.tile.i - x.tile.i, c.tile.j - x.tile.j) <= 3); rico(p.T);
    if (apoya) R.hacer(p.T, 'resguardo', x.tile); for (const c of L) hacerC(p, p.T, c.uso === 'coca' ? 'erradicar' : 'operativo', c); p.pasar(8); n += [...p.T.campo.values()].filter((c) => C.esIlegal(c) && Math.hypot(c.tile.i - x.tile.i, c.tile.j - x.tile.j) <= 3).length; } return n; };
  const sin = corre(false), con = corre(true);
  console.log(`        alrededor de la maloca, dos años después de sacar lo ilegal: ${sin} baldosas sin apoyo, ${con} con apoyo`);
  return sin > 0 && con === 0;
});
prueba('la estación sirve cuando está lista: media con una y completa con dos en la región; cada región tiene su línea con paradas dentro del país', () => {
  const p = partida(2), T = p.T; rico(T);
  const V = (b) => R.vida(T, b).partes.find((x) => x[0] === 'Transporte público cerca')[2], L = R.lotesLibres(T), t = L.find((q) => cercaDe(T, q, R.OBRAS.estacion.radio).length > 1), b = cercaDe(T, t, R.OBRAS.estacion.radio)[0], lejos = [...T.barrios.values()].find((x) => !cercaDe(T, t, R.OBRAS.estacion.radio).includes(x));
  if (V(b) !== 0 || !R.hacer(T, 'estacion', t).ok || V(b) !== 0) return false;
  p.pasar(R.OBRAS.estacion.tarda); if (V(b) !== 0.5 || (lejos && V(lejos) !== 0)) return false;
  rico(T); R.hacer(T, 'estacion', R.lotesLibres(T).find((q) => q !== t)); p.pasar(R.OBRAS.estacion.tarda);
  return V(b) === 1 && [...p.Q.regiones.keys()].every((k) => LINEAS[k].paradas.length > 1 && LINEAS[k].paradas.every(([i, j]) => [map.at(i, j), map.at(i - 1, j - 1)].some((q) => q?.region === k && !q.sierra && !q.rio)));
});
// Suma de lo que hace buena la vida en un barrio, sin el empleo ni el crimen de la región.
const servicios = (T, b) => R.vida(T, b).partes.reduce((s, [, n, p]) => s + n * p, 0);
prueba('cada obra grande mejora por sí sola la vida de los barrios que alcanza', () => [['hospital', 20], ['acueducto', 17], ['estacion', 9], ['via', 8]].every(([k, minimo]) => {
  const a = partida(1, {}, 'caribe'), b = partida(1, {}, 'caribe'); rico(b.T);
  const t = R.lotesLibres(b.T).sort((x, y) => R.alcance(b.T, k, y).barrios.length - R.alcance(b.T, k, x).barrios.length)[0], B = R.alcance(b.T, k, t).barrios.filter((x) => !conRed(x.I, 'tubo').size);
  R.hacer(b.T, k, t); a.pasar(R.OBRAS[k].tarda); b.pasar(R.OBRAS[k].tarda);
  const d = B.map((x) => servicios(b.T, x) - servicios(a.T, a.T.barrios.get(x.tile.idx)));
  console.log(`        ${k}: ${d.map((x) => x.toFixed(1)).join(', ')}`);
  return d.length > 0 && d.every((x) => x >= minimo - 1e-9);
}));
prueba('el acueducto también les sirve a los barrios que ya tienen tubería', () => {
  const p = partida(1, {}, 'santanderes'), con = [...p.T.barrios.values()].filter((b) => conRed(b.I, 'tubo').size === b.I.casas.length); rico(p.T);
  if (!R.lotesLibres(p.T).length) R.hacer(p.T, 'comprar', R.baldosaDe(p.T, empresas(p.T).find((f) => f.sector === 'servicios')));
  const L = R.lotesLibres(p.T)[0], B = R.alcance(p.T, 'acueducto', L).barrios.filter((b) => con.includes(b)), antes = B.map((b) => servicios(p.T, b));
  R.hacer(p.T, 'acueducto', L); p.pasar(2);
  return B.length > 0 && B.every((b, k) => servicios(p.T, b) - antes[k] >= 10 - 1e-9);
});
// Cada trimestre, la obra que más barrios nuevos alcanza por lo que cuesta. Se mira lo que pone la vida en los barrios y no la aprobación final: con las mismas obras, la economía la mueve unos 5 puntos por azar.
prueba('gobernar solo con obras se nota: más de 8 puntos de aprobación por la vida en los barrios', () => [977, 1954].every((suerte) => {
  const { Q, pasar } = partida(1, {}, 'pacifico', suerte), VALE = { hospital: 23, estacion: 14, acueducto: 17, parque: 6, colegio: 9 };
  for (let t = 0; t < 16; t++) {
    for (let v = 0; v < R.ACCIONES; v++) {
      const J = [...Q.regiones.values()].flatMap((T) => {
        const nuevos = (k, tile) => R.alcance(T, k, tile).barrios.filter((b) => !T.obras.some((o) => o.tipo === k && Math.hypot(o.tile.i - b.tile.i, o.tile.j - b.tile.j) <= R.OBRAS[k].radio)).length;
        const x = (k, tile, vale, n) => [T, k, tile, (vale * n * T.region.lf) / T.barrios.size / R.costoDe(T, k, tile)];
        return [...T.hitos.filter((h) => !h.abierto && VALE[h.da]).map((h) => { const k = R.accionesDe(T, { tipo: 'hito', x: h })[0]; return x(k, h.tile, VALE[h.da], R.alcance(T, k, h.tile).barrios.length); }),
          ...['hospital', 'estacion', 'acueducto'].flatMap((k) => R.lotesLibres(T).map((q) => x(k, q, VALE[k], nuevos(k, q))))];
      }).filter(([T, k, q, n]) => n > 0 && !R.motivo(T, k, R.queHay(T, q)));
      if (!J.length) break;
      const [T, k, q] = J.sort((a, b) => b[3] - a[3])[0]; R.hacer(T, k, q);
    }
    pasar();
  }
  const d = 100 * R.puntosDe(Q).find((x) => x.k === 'barrios').v;
  console.log(`        suerte ${suerte}: ${d.toFixed(1)} puntos`);
  return d > 8;
}));

console.log(fallas ? `${fallas} fallas` : 'Todo en orden');
process.exitCode = fallas ? 1 : 0;
