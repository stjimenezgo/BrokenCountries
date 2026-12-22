// Reglas de «en el terreno» (src/toque/reglas.js). node tools/toque.prueba.js  → sale con código 1 si algo falla.
import * as R from '../src/toque/reglas.js';
import { CHICAS, conRed, crearInterior, porQueNo } from '../src/toque/interior.js';
import { step } from '../src/model.js';
import { buildMap } from '../src/game/map.js';
import { Ocupacion } from '../src/game/ocupacion.js';

function partida(seed = 1, policy = {}, region = 'pacifico') {
  const w = R.mundo({ seed, policy }), map = buildMap(), oc = new Ocupacion(map);
  let now = 0;
  oc.sync(w, now);
  const Q = R.crearPais({ w, oc: () => oc, map }), T = Q.regiones.get(region);
  oc.fijas = Q.fijas;
  const sync = () => oc.sync(w, (now += 12000));
  return { Q, T, w, oc, sync, pasar(n = 1) { let u; for (let i = 0; i < n; i++) { u = R.trimestre(Q); sync(); } return u; } };
}
const rico = (T) => { T.caja.fondo = 1e5; T.caja.quedan = 99; };
const barrio = (T, n = 0) => [...T.barrios.values()][n];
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
  const r = [0, 1, 2, 3, 4, 5].map((i) => R.hacer(p.T, 'agua', barrio(p.T, i).tile).ok);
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
  a.pasar(); b.pasar(); const m = R.margen(f(b)) > R.margen(f(a)); b.pasar(4);
  return m && b.T.creditos.length === 0 && Math.abs(b.T.caja.fondo - f0 - 5 * R.APORTE - 176) < 1e-6;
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
prueba('una sola caja: lo que se gasta en una región falta en otra', () => {
  const p = partida(), c = p.Q.regiones.get('caribe'); p.T.caja.fondo = 1e5;
  for (let i = 0; i < 5; i++) R.hacer(p.T, 'agua', barrio(p.T, i).tile);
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
    console.log(`        semilla ${s}: ${A(a).toFixed(0)} % sin jugar, ${A(b).toFixed(0)} % jugando; apoyo ${R.apoyoPais(a.Q).toFixed(0)} y ${R.apoyoPais(b.Q).toFixed(0)}; fondo ${b.T.caja.fondo.toFixed(0)}; dicho en pantalla ${(100 * b.Q.suma).toFixed(1)}`);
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
prueba('el agua llega casa por casa: la vida del barrio sube según cuántas la tienen', () => {
  const p = partida(), b = barrio(p.T), v0 = R.vida(p.T, b).valor; R.hacerDentro(p.T, 'tubo', b.tile, b.I.casas[0].c);
  const n = conRed(b.I, 'tubo').size, t = b.I.casas.length;
  return n >= 1 && n < t && Math.abs(R.vida(p.T, b).valor - v0 - 14 * n / t) < 1e-9;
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
  const p = partida(); rico(p.T); const L = R.lotesLibres(p.T).sort((a, b) => R.alcance(p.T, 'acueducto', b).barrios.length - R.alcance(p.T, 'acueducto', a).barrios.length)[0], b = R.alcance(p.T, 'acueducto', L).barrios[0];
  const c = b.I.casas[0].c, a = R.plan(p.T, 'tubo', b.tile, c).costo; R.hacer(p.T, 'acueducto', L); p.pasar(2);
  return Math.abs(R.plan(p.T, 'tubo', b.tile, c).costo - a / 5) < 1e-9;
});
prueba('un lote con obras pequeñas ya no recibe una obra grande; vacío, sí', () => {
  const p = partida(); rico(p.T); const [a, b] = R.lotesLibres(p.T); R.entrar(p.T, a); R.salir(p.T, a);
  dentro(p.T, 'parque', b);
  return R.hacer(p.T, 'via', a).ok && !R.hacer(p.T, 'via', b).ok && !R.lotesLibres(p.T).includes(b);
});
console.log(fallas ? `${fallas} fallas` : 'Todo en orden');
process.exitCode = fallas ? 1 : 0;
