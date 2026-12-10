// Pruebas del azar por módulo (M10.16) y de los pesos de A1 (M10.A1).
// Las estadísticas se miden con semillas fijas: el resultado es determinista, pero las tolerancias son las de
// un error estándar de Monte Carlo (no «a ojo»), y los MUTANTE comprueban que la vara rechaza una fórmula rota.
import assert from 'node:assert/strict';
import { splitmix64, Xoshiro128, Flujo, Fabrica, mezcla64, validarSemilla, semillaDelZoom, pesosA1, momentosA1, pesoAltoA1, validarParametrosA1 } from '../nucleo/azar.js';

const media = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const varianza = (a) => { const m = media(a); return a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1); };
const correl = (x, y) => { const mx = media(x); const my = media(y); let sxy = 0; let sxx = 0; let syy = 0; for (let i = 0; i < x.length; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; } return sxy / Math.sqrt(sxx * syy); };
const bitsDistintos = (a, b) => { let x = a ^ b; let n = 0; while (x) { n += Number(x & 1n); x >>= 1n; } return n; };

// Un peso de A1 en un año, para N semillas: la muestra sobre la que se miden los momentos.
// La vara de los mutantes recibe el generador de ω como función para poder cambiarlo.
function muestraDeOmega(n, params, { desde = 2000, hasta = 2002, ancla = 1990, enlace = 'e1', emisor = 'M2' } = {}) {
  const w = [];
  for (let s = 1; s <= n; s++) w.push(pesosA1({ fabrica: new Fabrica(s), enlace, emisor, desde, hasta, ancla, ...params }));
  return w;
}

// La vara de «media 1»: |media − 1| menor que 4 errores estándar de la media de la muestra.
const mediaEsUno = (muestra) => { const m = media(muestra); const ee = Math.sqrt(varianza(muestra) / muestra.length); return { ok: Math.abs(m - 1) < 4 * ee, m, ee }; };

export const pruebas = [
  ['splitmix64 con estado 0 da los vectores de referencia', () => {
    const sm = splitmix64(0n);
    assert.deepEqual([sm(), sm(), sm(), sm()].map((x) => x.toString(16)), ['e220a8397b1dcdaf', '6e789e6aa1b965f4', '6c45d188009454f', 'f88bb8a8724c81ec']);
  }],

  ['xoshiro128** con estado {1,2,3,4} da los vectores de referencia', () => {
    const g = new Xoshiro128(1, 2, 3, 4);
    assert.deepEqual([g.siguiente(), g.siguiente(), g.siguiente(), g.siguiente(), g.siguiente(), g.siguiente()], [11520, 0, 5927040, 70819200, 2031721883, 1637235492]);
    assert.throws(() => new Xoshiro128(0, 0, 0, 0), /todo ceros/);
  }],

  ['la semilla 0, las negativas y las que no son enteros se rechazan; BigInt de 64 bits vale', () => {
    for (const mala of [0, -1, 1.5, NaN, 0n, 2n ** 64n, '7', null]) assert.throws(() => validarSemilla(mala), RangeError, `debería rechazar ${String(mala)}`);
    assert.equal(validarSemilla(1), 1n);
    assert.equal(validarSemilla(2n ** 64n - 1n), 2n ** 64n - 1n);
    assert.throws(() => new Fabrica(0), /semilla 0 se rechaza/);
    assert.equal(semillaDelZoom(42), 42); // el zoom conserva su semilla: la huella de regresion.js no cambia
    assert.throws(() => semillaDelZoom(0));
  }],

  ['un flujo es determinista en (semilla, motor, nombre, año, unidad) y cambia con cada coordenada', () => {
    const base = ['M2', 'A1', 1990, 0];
    const primera = (s, [m, n, a, u]) => new Fabrica(s).flujo(m, n, a, u).u32();
    const ref = primera(7, base);
    assert.equal(primera(7, base), ref, 'misma entrada, mismo flujo');
    assert.notEqual(primera(8, base), ref, 'otra semilla');
    assert.notEqual(primera(7, ['M3', 'A1', 1990, 0]), ref, 'otro motor');
    assert.notEqual(primera(7, ['M2', 'A1B', 1990, 0]), ref, 'otro nombre de flujo');
    assert.notEqual(primera(7, ['M2', 'A1', 1991, 0]), ref, 'otro año');
    assert.notEqual(primera(7, ['M2', 'A1', 1990, 1]), ref, 'otra unidad');
  }],

  ['la mezcla de 64 bits no repite en 60.000 combinaciones y difunde un bit de entrada en ~32 bits de salida', () => {
    const vistos = new Set();
    for (let m = 0; m < 12; m++) for (let a = 1970; a <= 2040; a++) for (let u = 0; u < 70; u++) vistos.add(mezcla64(11, `M${m}`, a, 'A1', u));
    assert.equal(vistos.size, 12 * 71 * 70);
    let total = 0;
    const N = 400;
    for (let s = 1; s <= N; s++) total += bitsDistintos(mezcla64(BigInt(s), 'M2', 1990, 'A1'), mezcla64(BigInt(s) ^ (1n << 20n), 'M2', 1990, 'A1'));
    const prom = total / N;
    assert.ok(prom > 30 && prom < 34, `bits distintos promedio ${prom}`);
  }],

  ['el uniforme tiene media 1/2, varianza 1/12 y llena 20 casillas por igual (χ²)', () => {
    const f = new Flujo(mezcla64(3, 'prueba', 0, 'u'));
    const N = 200000;
    const bins = new Array(20).fill(0);
    let s = 0; let s2 = 0;
    for (let i = 0; i < N; i++) { const u = f.uniforme(); assert.ok(u >= 0 && u < 1); bins[Math.floor(u * 20)]++; s += u; s2 += u * u; }
    assert.ok(Math.abs(s / N - 0.5) < 4 * Math.sqrt(1 / 12 / N), `media ${s / N}`);
    assert.ok(Math.abs(s2 / N - (s / N) ** 2 - 1 / 12) < 0.002);
    const esperado = N / 20;
    const chi2 = bins.reduce((t, b) => t + (b - esperado) ** 2 / esperado, 0);
    assert.ok(chi2 < 43.8, `χ² = ${chi2} (19 gl, p = 0,001 en 43,8)`);
  }],

  ['la normal tiene media 0, varianza 1, asimetría 0 y curtosis 3', () => {
    const f = new Flujo(mezcla64(5, 'prueba', 0, 'z'));
    const N = 200000;
    const z = Array.from({ length: N }, () => f.normal());
    const m = media(z); const v = varianza(z);
    const asim = z.reduce((s, x) => s + ((x - m) / Math.sqrt(v)) ** 3, 0) / N;
    const curt = z.reduce((s, x) => s + ((x - m) / Math.sqrt(v)) ** 4, 0) / N;
    assert.ok(Math.abs(m) < 4 / Math.sqrt(N), `media ${m}`);
    assert.ok(Math.abs(v - 1) < 4 * Math.sqrt(2 / N), `varianza ${v}`);
    assert.ok(Math.abs(asim) < 4 * Math.sqrt(6 / N), `asimetría ${asim}`);
    assert.ok(Math.abs(curt - 3) < 4 * Math.sqrt(24 / N), `curtosis ${curt}`);
  }],

  ['entero(n) no tiene sesgo de módulo y rechaza n fuera de rango', () => {
    const f = new Flujo(mezcla64(9, 'prueba', 0, 'k'));
    const n = 7; const N = 140000;
    const c = new Array(n).fill(0);
    for (let i = 0; i < N; i++) c[f.entero(n)]++;
    const chi2 = c.reduce((t, b) => t + (b - N / n) ** 2 / (N / n), 0);
    assert.ok(chi2 < 22.5, `χ² = ${chi2} (6 gl, p = 0,001 en 22,5)`);
    assert.throws(() => f.entero(0), RangeError);
    assert.throws(() => f.entero(1.5), RangeError);
  }],

  ['la fábrica cuenta lo que consume cada motor, y dos motores no se pisan', () => {
    const fa = new Fabrica(21);
    fa.flujo('M2', 'x', 2000).u32(); fa.flujo('M2', 'x', 2001).u32(); fa.flujo('M3', 'x', 2000).uniforme();
    assert.deepEqual(fa.consumoPorMotor(), { M2: 2, M3: 2 });
    // prender un motor no mueve los sorteos de otro: el flujo de M2 en 2000 es el mismo con o sin el de M3
    const solo = new Fabrica(21).flujo('M2', 'x', 2000).u32();
    const conOtro = (() => { const f2 = new Fabrica(21); f2.flujo('M3', 'x', 2000).u32(); return f2.flujo('M2', 'x', 2000).u32(); })();
    assert.equal(solo, conOtro);
  }],

  // ---------------------------------------------------------------- A1

  ['A1 con σ = 0 y π = 0 devuelve 1 exacto y no crea ni un flujo ni consume un sorteo', () => {
    const fa = new Fabrica(42);
    const w = pesosA1({ fabrica: fa, enlace: 'e1', emisor: 'M2', desde: 1970, hasta: 2040, sigma: 0, phi: 0.7, pi: 0, rhoC: 0.4 });
    assert.equal(w.length, 71);
    assert.ok(Array.from(w).every((x) => Object.is(x, 1)), 'todo exactamente 1');
    assert.equal(fa.flujos.length, 0);
    assert.equal(fa.sorteos(), 0);
  }],

  ['A1: parámetros fuera de cota se rechazan', () => {
    for (const mal of [{ sigma: -0.1 }, { phi: 1 }, { phi: -0.1 }, { pi: 1 }, { pi: -0.01 }, { rhoC: 1.1 }, { sigma: NaN }, { sigma: Infinity }]) {
      assert.throws(() => validarParametrosA1(mal), RangeError, JSON.stringify(mal));
    }
    assert.throws(() => pesosA1({ fabrica: new Fabrica(1), enlace: 'e', emisor: 'M2', desde: 2000, hasta: 1999, sigma: 0.1 }), RangeError);
    assert.throws(() => pesosA1({ fabrica: new Fabrica(1), enlace: 'e', emisor: 'M2', desde: 2000, hasta: 2001, sigma: 0.1, ancla: 2000 }), /ancla/);
  }],

  ['A1 es determinista y la base y el contrafactual de una semilla comparten el camino (semillas pareadas)', () => {
    const args = { enlace: 'e7', emisor: 'M4', desde: 1970, hasta: 2040, sigma: 0.3, phi: 0.5, pi: 0.1, rhoC: 0.3 };
    const a = pesosA1({ fabrica: new Fabrica(99), ...args });
    const b = pesosA1({ fabrica: new Fabrica(99), ...args });
    const c = pesosA1({ fabrica: new Fabrica(100), ...args });
    assert.deepEqual(Array.from(a), Array.from(b));
    assert.notDeepEqual(Array.from(a), Array.from(c));
    // el camino de un año no depende de dónde arranca la corrida
    const corta = pesosA1({ fabrica: new Fabrica(99), ...args, desde: 2010, hasta: 2020, ancla: 1969 });
    assert.deepEqual(Array.from(corta), Array.from(a).slice(40, 51));
  }],

  ['A1: ω ≥ 0 siempre, y sin σ los cortes dan solo 0 o 1/(1 − π)', () => {
    const fa = new Fabrica(5);
    const w = pesosA1({ fabrica: fa, enlace: 'e', emisor: 'M2', desde: 1970, hasta: 2040, sigma: 0.5, phi: 0.5, pi: 0.3, rhoC: 0.2 });
    assert.ok(Array.from(w).every((x) => x >= 0 && Number.isFinite(x)));
    const solo = pesosA1({ fabrica: new Fabrica(5), enlace: 'e', emisor: 'M2', desde: 1970, hasta: 2040, sigma: 0, pi: 0.25 });
    for (const x of solo) assert.ok(x === 0 || Math.abs(x - 1 / 0.75) < 1e-15, `valor ${x}`);
    assert.ok(Array.from(solo).some((x) => x === 0) && Array.from(solo).some((x) => x > 0));
  }],

  ['A1: el corte no cambia si cambia σ (el corte tiene su propio flujo), así que se puede parear con σ = 0', () => {
    const base = { enlace: 'e', emisor: 'M2', desde: 1970, hasta: 2040, phi: 0.5, pi: 0.3, rhoC: 0.2 };
    const a = pesosA1({ fabrica: new Fabrica(8), ...base, sigma: 0.1 });
    const b = pesosA1({ fabrica: new Fabrica(8), ...base, sigma: 0.5 });
    const c = pesosA1({ fabrica: new Fabrica(8), ...base, sigma: 0 });
    assert.deepEqual(Array.from(a).map((x) => x === 0), Array.from(b).map((x) => x === 0));
    assert.deepEqual(Array.from(a).map((x) => x === 0), Array.from(c).map((x) => x === 0));
  }],

  ['A1: con ρ_c = 1 y φ = 0 dos enlaces del mismo emisor se mueven exactamente juntos; con ρ_c = 0 no', () => {
    const args = { emisor: 'M5', desde: 2000, hasta: 2010, sigma: 0.4, phi: 0, ancla: 1999 };
    const a = pesosA1({ fabrica: new Fabrica(3), enlace: 'a', ...args, rhoC: 1 });
    const b = pesosA1({ fabrica: new Fabrica(3), enlace: 'b', ...args, rhoC: 1 });
    assert.deepEqual(Array.from(a), Array.from(b));
    const a0 = pesosA1({ fabrica: new Fabrica(3), enlace: 'a', ...args, rhoC: 0 });
    const b0 = pesosA1({ fabrica: new Fabrica(3), enlace: 'b', ...args, rhoC: 0 });
    assert.notDeepEqual(Array.from(a0), Array.from(b0));
    // otro emisor: factor común distinto
    const c = pesosA1({ fabrica: new Fabrica(3), enlace: 'a', ...args, rhoC: 1, emisor: 'M6' });
    assert.notDeepEqual(Array.from(a), Array.from(c));
  }],

  ['A1 usa los flujos que dice M10.A1 (ε del enlace, η del emisor, corte propio): referencia independiente', () => {
    const p = { sigma: 0.3, phi: 0.6, pi: 0.2, rhoC: 0.4 };
    const desde = 2005; const hasta = 2008; const ancla = 2000;
    const w = pesosA1({ fabrica: new Fabrica(77), enlace: 'e9', emisor: 'M3', desde, hasta, ancla, ...p });
    // se rehace la fórmula con flujos sacados a mano
    const fa = new Fabrica(77);
    let z = fa.flujo('e9', 'A1z0', ancla).normal();
    const esperado = [];
    for (let t = ancla + 1; t <= hasta; t++) {
      const eps = fa.flujo('e9', 'A1', t).normal();
      const eta = fa.flujo('M3', 'A1eta', t).normal();
      z = p.phi * z + Math.sqrt(1 - p.phi ** 2) * (Math.sqrt(p.rhoC) * eta + Math.sqrt(1 - p.rhoC) * eps);
      if (t >= desde) {
        const pasa = fa.flujo('e9', 'A1B', t).uniforme() < 1 - p.pi;
        esperado.push((pasa ? 1 / (1 - p.pi) : 0) * Math.exp(p.sigma * z - 0.5 * p.sigma ** 2));
      }
    }
    assert.deepEqual(Array.from(w), esperado);
  }],

  ['A1: ω tiene media 1 (σ = 0,3; π = 0,2), varianza e^σ²/(1−π) − 1 y corta con frecuencia π', () => {
    const p = { sigma: 0.3, phi: 0.5, pi: 0.2, rhoC: 0.3 };
    const m = muestraDeOmega(6000, p);
    const w = m.map((x) => x[2]); // el tercer año de cada camino
    const r = mediaEsUno(w);
    assert.ok(r.ok, `media ${r.m} ± ${r.ee}`);
    const mom = momentosA1(p);
    const v = varianza(w);
    assert.ok(Math.abs(v / mom.varianza - 1) < 0.12, `varianza ${v} frente a ${mom.varianza}`);
    const cortes = w.filter((x) => x === 0).length / w.length;
    assert.ok(Math.abs(cortes - p.pi) < 4 * Math.sqrt(p.pi * (1 - p.pi) / w.length), `frecuencia de cortes ${cortes}`);
  }],

  ['A1: la autocorrelación a un año coincide con (e^{σ²φ} − 1)/(e^{σ²}/(1−π) − 1)', () => {
    const p = { sigma: 0.5, phi: 0.6, pi: 0, rhoC: 0.2 };
    const m = muestraDeOmega(6000, p, { ancla: 1985, desde: 2000, hasta: 2001 });
    const r = correl(m.map((x) => x[0]), m.map((x) => x[1]));
    const esperado = momentosA1(p).autocorrelacion(1);
    assert.ok(Math.abs(r - esperado) < 0.05, `autocorrelación ${r} frente a ${esperado}`);
  }],

  ['A1: la correlación entre z de dos enlaces del mismo emisor tiende a ρ_c', () => {
    const rho = 0.5;
    const x = []; const y = [];
    for (let s = 1; s <= 2500; s++) {
      const fa = new Fabrica(s);
      const p = { fabrica: fa, emisor: 'M2', desde: 2005, hasta: 2005, ancla: 1995, sigma: 0.05, phi: 0.3, rhoC: rho };
      // con σ chica, ω ≈ 1 + σ z: la correlación de los ω es la de los z
      x.push(pesosA1({ ...p, enlace: 'a' })[0]);
      y.push(pesosA1({ ...p, enlace: 'b' })[0]);
    }
    const r = correl(x, y);
    assert.ok(Math.abs(r - rho) < 0.06, `correlación ${r}`);
  }],

  ['A1: el peso del cuantil 99,9 % crece con σ y con π (M10.A1: 4,1 con σ = 0,5 y π = 0)', () => {
    assert.ok(Math.abs(pesoAltoA1({ sigma: 0.5 }) - 4.14) < 0.01);
    assert.equal(pesoAltoA1({ sigma: 0 }), 1);
    assert.ok(pesoAltoA1({ sigma: 0.3, pi: 0.3 }) > pesoAltoA1({ sigma: 0.3, pi: 0 }));
  }],

  // ---- mutantes: la vara estadística tiene que rechazar una fórmula rota (si no, la prueba de arriba no sirve)

  ['MUTANTE: sin la corrección −σ²/2 la media de ω ya no es 1 y la vara lo rechaza', () => {
    const sigma = 0.5;
    const rota = [];
    for (let s = 1; s <= 6000; s++) rota.push(Math.exp(sigma * new Flujo(mezcla64(s, 'e', 0, 'z')).normal()));
    assert.ok(!mediaEsUno(rota).ok, 'la vara debería rechazar exp(σz) sin −σ²/2');
    const buena = [];
    for (let s = 1; s <= 6000; s++) buena.push(Math.exp(sigma * new Flujo(mezcla64(s, 'e', 0, 'z')).normal() - 0.5 * sigma * sigma));
    assert.ok(mediaEsUno(buena).ok, 'y debería aceptar la fórmula completa');
  }],

  ['MUTANTE: con κ = 1 en vez de 1/(1 − π) la media de ω es 1 − π y la vara lo rechaza', () => {
    const pi = 0.2;
    const rota = [];
    for (let s = 1; s <= 6000; s++) rota.push(new Flujo(mezcla64(s, 'e', 0, 'B')).uniforme() < 1 - pi ? 1 : 0);
    assert.ok(!mediaEsUno(rota).ok);
    const buena = rota.map((x) => x / (1 - pi));
    assert.ok(mediaEsUno(buena).ok);
  }],

];
