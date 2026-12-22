// Reglas de «en el terreno» (src/toque/reglas.js). node tools/toque.prueba.js  → sale con código 1 si algo falla.
import * as R from '../src/toque/reglas.js';
import { step } from '../src/model.js';
import { buildMap } from '../src/game/map.js';
import { Ocupacion } from '../src/game/ocupacion.js';

function partida(seed = 1, policy = {}) {
  const w = R.mundo({ seed, policy }), map = buildMap(), oc = new Ocupacion(map);
  let now = 0;
  oc.sync(w, now);
  const T = R.crearToque({ w, oc: () => oc, map });
  oc.fijas = T.fijas;
  const sync = () => oc.sync(w, (now += 12000));
  return { T, w, oc, sync, pasar(n = 1) { let u; for (let i = 0; i < n; i++) { u = R.trimestre(T); sync(); } return u; } };
}
const rico = (T) => { T.fondo = 1e5; T.quedan = 99; };
const barrio = (T, n = 0) => [...T.barrios.values()][n];
const empresas = (T) => T.w.firms.filter((f) => f.region === T.region.idx && R.baldosaDe(T, f));
let fallas = 0;
const prueba = (nombre, fn) => { let ok = false, por = ''; try { ok = fn(); } catch (e) { por = ` (${e.message})`; } if (!ok) fallas++; console.log(`${ok ? 'ok   ' : 'FALLA'}  ${nombre}${por}`); };

prueba('sin tocar nada, el país es el mismo del motor solo (32 trimestres, idéntico)', () => [1, 5].every((seed) => {
  const p = partida(seed), w = R.mundo({ seed });
  p.pasar(32); for (let i = 0; i < 32; i++) step(w);
  return JSON.stringify([p.w.hist, p.w.regions, p.w.firms]) === JSON.stringify([w.hist, w.regions, w.firms]);
}));
prueba('las mismas acciones con la misma semilla dan la misma partida', () => {
  const una = () => { const p = partida(2); R.hacer(p.T, 'agua', barrio(p.T).tile); R.hacer(p.T, 'colegio', R.lotesLibres(p.T)[0]); p.pasar(12); return JSON.stringify([p.T.hist, p.w.hist.at(-1), p.T.familias.map((f) => f.historia)]); };
  return una() === una();
});
prueba('cinco acciones por trimestre; la sexta no se puede y al pasar el trimestre vuelven', () => {
  const p = partida(); p.T.fondo = 1e5;
  const r = [0, 1, 2, 3, 4, 5].map((i) => R.hacer(p.T, 'agua', barrio(p.T, i).tile).ok);
  p.pasar();
  return r.join() === 'true,true,true,true,true,false' && p.T.quedan === 5;
});
prueba('sin plata no se construye, y se dice cuánto falta', () => {
  const p = partida(); p.T.fondo = 10; const x = R.hacer(p.T, 'hospital', R.lotesLibres(p.T)[0]);
  return !x.ok && /590/.test(x.texto) && p.T.fondo === 10 && p.T.obras.length === 0 && p.w.settlement === 0;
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
  const cerca = new Set(R.alcance(p.T, 'hospital', lote).barrios), antes = new Map([...p.T.barrios.values()].map((b) => [b, R.vida(p.T, b).partes.find((x) => x[0] === 'Hospital cerca')[2]]));
  R.hacer(p.T, 'hospital', lote); const enObra = [...cerca].some((b) => R.cerca(p.T, b.tile, 'hospital')); p.pasar(2);
  const con = [...p.T.barrios.values()].filter((b) => R.cerca(p.T, b.tile, 'hospital'));
  return !enObra && cerca.size > 0 && cerca.size < p.T.barrios.size && con.length === cerca.size && con.every((b) => cerca.has(b) && !antes.get(b));
});
prueba('con hospital y policía la región tiene mejor salud y menos crimen que sin ellos', () => {
  const a = partida(4), b = partida(4); rico(b.T);
  const mejor = (k) => R.lotesLibres(b.T).sort((x, y) => R.alcance(b.T, k, y).barrios.length - R.alcance(b.T, k, x).barrios.length)[0];
  R.hacer(b.T, 'hospital', mejor('hospital')); R.hacer(b.T, 'policia', mejor('policia'));
  a.pasar(12); b.pasar(12);
  return b.T.region.health > a.T.region.health + 0.03 && b.T.region.crime < a.T.region.crime - 0.02;
});
prueba('el crédito le sube la ganancia al negocio y se paga en cuatro trimestres', () => {
  const a = partida(3), b = partida(3), id = empresas(a.T)[1].id, f = (p) => p.w.firms.find((x) => x.id === id);
  R.hacer(b.T, 'credito', R.baldosaDe(b.T, f(b))); const f0 = b.T.fondo;
  a.pasar(); b.pasar(); const m = R.margen(f(b)) > R.margen(f(a)); b.pasar(4);
  return m && b.T.creditos.length === 0 && Math.abs(b.T.fondo - f0 - 5 * R.APORTE - 176) < 1e-6;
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
    const L = R.lotesLibres(p.T); R.hacer(p.T, 'parque', L[0]); R.hacer(p.T, 'via', L[1]); const b = barrio(p.T, 3); R.hacer(p.T, 'reubicar', b.tile, L[2]);
    if (b.tile !== L[2]) return false;
    for (let i = 0; i < 40; i++) { p.pasar(); const v = [...p.oc.slots.values()].map((s) => s.tile.idx); if (new Set(v).size !== v.length || v.some((x) => p.T.barrios.has(x) || p.T.fijas.obras.has(x))) return false; }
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
      for (const k of ['policia', 'colegio', 'hospital']) if (b.T.obras.filter((o) => o.tipo === k).length < 1) { const L = R.lotesLibres(b.T).sort((x, y) => R.alcance(b.T, k, y).barrios.length - R.alcance(b.T, k, x).barrios.length)[0]; R.hacer(b.T, k, L); }
      for (const x of b.T.barrios.values()) for (const k of ['agua', 'titulos', 'calles']) if (b.T.quedan && !R.motivo(b.T, k, { b: x })) R.hacer(b.T, k, x.tile);
      b.pasar();
    }
    return R.apoyo(b.T) - R.apoyo(a.T);
  });
  console.log(`        diferencia de apoyo por semilla: ${dif.map((x) => x.toFixed(0)).join(', ')}`);
  return dif.every((d) => d > 15 && d < 70);
});
console.log(fallas ? `${fallas} fallas` : 'Todo en orden');
process.exitCode = fallas ? 1 : 0;
