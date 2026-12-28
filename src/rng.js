// Generador pseudoaleatorio con semilla (mulberry32) para que cada partida sea reproducible.
export function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  const next = () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  let spare = null;
  const normal = () => {
    if (spare !== null) { const v = spare; spare = null; return v; }
    let u = 0;
    while (u === 0) u = next();
    const v = next();
    const r = Math.sqrt(-2 * Math.log(u));
    spare = r * Math.sin(2 * Math.PI * v);
    return r * Math.cos(2 * Math.PI * v);
  };
  const poisson = (lam) => {
    if (lam <= 0) return 0;
    if (lam > 30) return Math.max(0, Math.round(lam + Math.sqrt(lam) * normal()));
    const L = Math.exp(-lam);
    let k = 0, p = 1;
    do { k++; p *= next(); } while (p > L);
    return k - 1;
  };
  const pick = (weights) => {
    const total = weights.reduce((a, b) => a + b, 0);
    let x = next() * total;
    for (let i = 0; i < weights.length; i++) { x -= weights[i]; if (x <= 0) return i; }
    return weights.length - 1;
  };
  return { next, normal, poisson, pick };
}

// El sorteo de una sola cosa en el trimestre que corre (una empresa, una región, una huelga). Con w.mismaSuerte sale de la semilla, la fecha y la cosa, no de un sorteo en
// cadena: dos países con la misma semilla viven lo mismo aunque decidan distinto. TRAMPA: con el hilo único basta una tienda de menos para correr todos los sorteos que siguen, y al
// comparar «con tus decisiones» y «sin ellas» se medía la suerte (a los 16 trimestres, 6,6 puntos de aprobación por una sola tienda).
// Es un número: con otro, la misma semilla vive otro camino de la economía. INV: sin w.mismaSuerte es w.rng, el hilo de siempre: el laboratorio y la huella de tools/regresion.js no cambian.
export const COSA = { mundo: 1, precios: 2, huelga: 3, salud: 4, empresa: 5, afuera: 6, entrada: 7, nueva: 8, credito: 9, prestamista: 10 };
export function azarDe(w, cosa, n = 0) {
  if (!w.mismaSuerte) return w.rng;
  return makeRng(Math.imul(w.seed + 65537 * w.mismaSuerte, 0x9E3779B1) ^ Math.imul(w.t + 1, 0x85EBCA6B) ^ Math.imul(cosa * 1000003 + n + 1, 0xC2B2AE35));
}
