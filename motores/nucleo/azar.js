// Azar por módulo (M10.16) y sorteo de los pesos de A1 (M10.A1).
//
// Cada flujo de azar es determinista en (semilla, motor, nombre del flujo, año, unidad):
//   semilla_{k,t,i}(s) = mezcla64(s, id_k, t, i)       (M10.16)
// La mezcla es splitmix64 (Steele, Lea y Flood 2014) y el generador de cada flujo es xoshiro128**
// (Blackman y Vigna 2021), de 128 bits de estado: mulberry32 (src/rng.js) tiene un solo ciclo de 2^32
// y muchos flujos largos podrían traslaparse.
//
// INV: prender un motor o un enlace no mueve los sorteos de los demás: cada uno saca su propio flujo.
// INV: con σ = 0 y π = 0, A1 devuelve 1 exacto y no crea ni un flujo (no consume sorteos).
// INV: src/rng.js no se toca: el zoom de Steven conserva su generador y su semilla es s misma.
// TRAMPA: la semilla 0 se rechaza (makeRng la convierte en 1 y dos partidas distintas darían lo mismo).
// TRAMPA: el factor común de un emisor sale de (emisor, año), sin el enlace: es lo que lo hace común.

const M64 = (1n << 64n) - 1n;
const GAMMA = 0x9e3779b97f4a7c15n;

// Finalizador de splitmix64: una permutación de 64 bits con muy buena difusión (cada bit de entrada
// cambia cerca de la mitad de los de salida). No es criptográfico; solo pide que flujos distintos no se traslapen.
const finalizar = (z) => {
  z = ((z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n) & M64;
  z = ((z ^ (z >> 27n)) * 0x94d049bb133111ebn) & M64;
  return z ^ (z >> 31n);
};

// splitmix64 completo: un generador de 64 bits con estado de 64 bits. Se usa para sembrar a xoshiro
// y como prueba de referencia (con estado inicial 0 su primera salida es 0xe220a8397b1dcdaf).
export function splitmix64(estadoInicial) {
  let e = BigInt.asUintN(64, BigInt(estadoInicial));
  return () => {
    e = (e + GAMMA) & M64;
    return finalizar(e);
  };
}

// Texto -> 64 bits con FNV-1a sobre UTF-8. Los nombres de motor y de flujo son cortos y se repiten: se guardan.
const FNV_OFFSET = 0xcbf29ce484222325n;
const FNV_PRIMO = 0x100000001b3n;
const cacheFnv = new Map();
const codificador = new TextEncoder();
function fnv1a64(texto) {
  const t = String(texto);
  const previo = cacheFnv.get(t);
  if (previo !== undefined) return previo;
  let h = FNV_OFFSET;
  for (const b of codificador.encode(t)) h = ((h ^ BigInt(b)) * FNV_PRIMO) & M64;
  cacheFnv.set(t, h);
  return h;
}

// La semilla de una partida: entero de 1 a 2^64 − 1 (Number seguro o BigInt).
export function validarSemilla(s) {
  const ok = typeof s === 'bigint' ? s >= 1n && s <= M64 : Number.isSafeInteger(s) && s >= 1;
  if (!ok) throw new RangeError(`semilla inválida (${String(s)}): debe ser un entero de 1 a 2^64 − 1; la semilla 0 se rechaza`);
  return BigInt(s);
}

// semilla del zoom = s misma (M10.16): createWorld usa makeRng(s) con un solo flujo y la huella no cambia.
export const semillaDelZoom = (s) => { validarSemilla(s); return s; };

export function mezcla64(semilla, motor, anio, flujo = '', unidad = 0) {
  let h = finalizar((validarSemilla(semilla) + GAMMA) & M64);
  const partes = [fnv1a64(motor), BigInt.asUintN(64, BigInt(anio)), fnv1a64(flujo), BigInt.asUintN(64, BigInt(unidad))];
  for (const p of partes) h = finalizar(((h ^ p) + GAMMA) & M64);
  return h;
}

const rotl = (x, k) => (x << k) | (x >>> (32 - k));

// xoshiro128**. El estado se guarda como enteros de 32 bits con signo; la salida es sin signo.
export class Xoshiro128 {
  constructor(s0, s1, s2, s3) {
    this.s0 = s0 | 0; this.s1 = s1 | 0; this.s2 = s2 | 0; this.s3 = s3 | 0;
    if ((this.s0 | this.s1 | this.s2 | this.s3) === 0) throw new Error('xoshiro128**: el estado no puede ser todo ceros');
  }
  siguiente() {
    const resultado = Math.imul(rotl(Math.imul(this.s1, 5), 7), 9) >>> 0;
    const t = this.s1 << 9;
    this.s2 ^= this.s0;
    this.s3 ^= this.s1;
    this.s1 ^= this.s2;
    this.s0 ^= this.s3;
    this.s2 ^= t;
    this.s3 = rotl(this.s3, 11);
    return resultado;
  }
}

// Un flujo: xoshiro128** sembrado con la mezcla de 64 bits y con su cuenta de sorteos.
export class Flujo {
  constructor(semilla64) {
    const sm = splitmix64(semilla64);
    const a = sm();
    const b = sm();
    this.gen = new Xoshiro128(Number(a & 0xffffffffn), Number(a >> 32n), Number(b & 0xffffffffn), Number(b >> 32n));
    this.u32s = 0;
    this.sobra = null;
  }
  u32() { this.u32s++; return this.gen.siguiente(); }
  // Uniforme en [0, 1) con 53 bits (dos palabras, como nextDouble de Java).
  uniforme() { return ((this.u32() >>> 5) * 67108864 + (this.u32() >>> 6)) / 9007199254740992; }
  // Normal estándar por Box-Muller: cada par de uniformes da dos normales y la segunda se guarda.
  normal() {
    if (this.sobra !== null) { const z = this.sobra; this.sobra = null; return z; }
    const u1 = 1 - this.uniforme(); // (0, 1]: log(0) no ocurre
    const u2 = this.uniforme();
    const r = Math.sqrt(-2 * Math.log(u1));
    this.sobra = r * Math.sin(2 * Math.PI * u2);
    return r * Math.cos(2 * Math.PI * u2);
  }
  bernoulli(p) { return this.uniforme() < p; }
  // Entero uniforme en [0, n) sin sesgo de módulo (rechazo sobre 32 bits).
  entero(n) {
    if (!Number.isInteger(n) || n < 1 || n > 4294967296) throw new RangeError('entero: n debe estar entre 1 y 2^32');
    const tope = 4294967296 - (4294967296 % n);
    let x;
    do { x = this.u32(); } while (x >= tope);
    return x % n;
  }
}

// La fábrica reparte flujos de una partida y lleva la cuenta de lo que consume cada motor
// (M10.16: «en E0 se mide cuántos sorteos consume cada motor por corrida»).
export class Fabrica {
  constructor(semilla) {
    this.semilla = validarSemilla(semilla);
    this.flujos = [];
    this.memo = new Map();
  }
  flujo(motor, nombre, anio, unidad = 0) {
    const f = new Flujo(mezcla64(this.semilla, motor, anio, nombre, unidad));
    f.motor = String(motor);
    this.flujos.push(f);
    return f;
  }
  // Un valor que varios consumidores comparten (el factor común de un emisor) se saca una sola vez.
  recordar(clave, calcular) {
    if (!this.memo.has(clave)) this.memo.set(clave, calcular());
    return this.memo.get(clave);
  }
  consumoPorMotor() {
    const r = {};
    for (const f of this.flujos) r[f.motor] = (r[f.motor] ?? 0) + f.u32s;
    return r;
  }
  sorteos() { return this.flujos.reduce((s, f) => s + f.u32s, 0); }
}

// ---------------------------------------------------------------------------------------------------
// A1 · peso aleatorio de un enlace entre motores (M10.A1)
//   ω = κ · exp(σ z − σ²/2),  κ = B / (1 − π),  B ~ Bernoulli(1 − π)
//   z_t = φ z_{t−1} + √(1−φ²) (√ρ_c η_{i,t} + √(1−ρ_c) ε_{e,t}),  z_0, η, ε iid N(0, 1)
// η es del emisor i (común a sus enlaces); ε es del enlace e. Media 1 y ω ≥ 0 siempre.

export const ANIO_ANCLA_A1 = 1969; // z_0 se sortea aquí: así el camino de un año no depende de dónde arranque la corrida

export function validarParametrosA1({ sigma = 0, phi = 0, pi = 0, rhoC = 0 }) {
  const ok = (x) => typeof x === 'number' && Number.isFinite(x);
  if (![sigma, phi, pi, rhoC].every(ok)) throw new RangeError('A1: los parámetros deben ser números finitos');
  if (sigma < 0) throw new RangeError('A1: σ ≥ 0');
  if (phi < 0 || phi >= 1) throw new RangeError('A1: 0 ≤ φ < 1');
  if (pi < 0 || pi >= 1) throw new RangeError('A1: 0 ≤ π < 1');
  if (rhoC < 0 || rhoC > 1) throw new RangeError('A1: 0 ≤ ρ_c ≤ 1');
  return { sigma, phi, pi, rhoC };
}

// Pesos de un enlace para los años desde..hasta (ambos incluidos), como Float64Array.
export function pesosA1({ fabrica, enlace, emisor, desde, hasta, sigma = 0, phi = 0, pi = 0, rhoC = 0, ancla = Math.min(ANIO_ANCLA_A1, desde - 1) }) {
  validarParametrosA1({ sigma, phi, pi, rhoC });
  if (!Number.isInteger(desde) || !Number.isInteger(hasta) || hasta < desde) throw new RangeError('A1: desde y hasta deben ser años enteros con hasta ≥ desde');
  if (ancla >= desde) throw new RangeError('A1: el año ancla debe ser anterior al primer año');
  const n = hasta - desde + 1;
  const w = new Float64Array(n).fill(1);
  // Neutro exacto: ni un flujo, ni un sorteo.
  if (sigma === 0 && pi === 0) return w;

  if (sigma > 0) {
    const raizRho = Math.sqrt(rhoC);
    const raizResto = Math.sqrt(1 - rhoC);
    const paso = Math.sqrt(1 - phi * phi);
    let z = fabrica.flujo(enlace, 'A1z0', ancla).normal();
    for (let t = ancla + 1; t <= hasta; t++) {
      const eps = fabrica.flujo(enlace, 'A1', t).normal();
      const eta = fabrica.recordar(`A1eta|${emisor}|${t}`, () => fabrica.flujo(emisor, 'A1eta', t).normal());
      z = phi * z + paso * (raizRho * eta + raizResto * eps);
      if (t >= desde) w[t - desde] = Math.exp(sigma * z - 0.5 * sigma * sigma);
    }
  }
  if (pi > 0) {
    // El corte tiene su propio flujo: así B no cambia si cambia σ (y se puede parear una corrida con σ = 0).
    const kappa = 1 / (1 - pi);
    for (let t = desde; t <= hasta; t++) {
      const pasa = fabrica.flujo(enlace, 'A1B', t).uniforme() < 1 - pi;
      w[t - desde] *= pasa ? kappa : 0;
    }
  }
  return w;
}

// Momentos teóricos de ω (M10.A1): sirven de vara para las pruebas.
// Con cortes independientes por año la covarianza no cambia (E[κ] = 1) y la varianza sí: la correlación baja.
export function momentosA1({ sigma, phi = 0, pi = 0 }) {
  const varianza = Math.exp(sigma * sigma) / (1 - pi) - 1;
  return {
    media: 1,
    varianza,
    autocorrelacion: (k) => (varianza === 0 ? 0 : (Math.exp(sigma * sigma * phi ** k) - 1) / varianza),
  };
}

// Peso en el cuantil 99,9 % (M10.A1, estabilidad): el lazo entre motores se prueba con él.
export const pesoAltoA1 = ({ sigma, pi = 0 }) => Math.exp(3.09 * sigma - 0.5 * sigma * sigma) / (1 - pi);
