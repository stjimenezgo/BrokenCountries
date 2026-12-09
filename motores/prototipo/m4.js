// M4 mínimo: cadena de 3 estados por 33 departamentos, anual.
// 0 = Estado, 1 = disputa, 2 = dominio armado. Vecindad de estados como M4.6: el Estado solo
// pasa a disputa; la disputa va a Estado, se queda o pasa a dominio; el dominio va a disputa
// o se queda. Los coeficientes son de PRUEBA (no calibrados): solo miden el costo del bucle.

export const N_DEP = 33;
export const ESTADO = 0, DISPUTA = 1, DOMINIO = 2;

export const PARAMETROS_M4 = {
  esPrueba: true,
  aED: -3.0,   // Estado → disputa (nivel)
  aDE: -0.5,   // disputa → Estado
  aDA: -1.5,   // disputa → dominio
  aAD: -1.0,   // dominio → disputa
  bPres: 1.5,  // efecto de la presencia del Estado (de M3)
  gCont: 2.0,  // contagio de los vecinos del año anterior
  bCrec: 4.0,  // crecimiento del año anterior (de M2)
  tasa: [0.15, 1.0, 2.2],   // índice de violencia por estado
  kHom: 30,    // índice → homicidios por 100.000 (escala de prueba)
};

const sig = (x) => 1 / (1 + Math.exp(-x));

// Estructura fija de la prueba: 4 vecinos por departamento, peso de la presencia y población.
export function estructura(n = N_DEP) {
  const vec = new Int32Array(n * 4);
  const peso = new Float64Array(n), pop = new Float64Array(n);
  let sp = 0;
  for (let d = 0; d < n; d++) {
    vec[4 * d] = (d + 1) % n; vec[4 * d + 1] = (d + n - 1) % n;
    vec[4 * d + 2] = (d + 5) % n; vec[4 * d + 3] = (d + n - 5) % n;
    peso[d] = 0.4 + 0.6 * ((d * 7919) % n) / (n - 1);
    pop[d] = 1 + ((d * 4421) % n) / n;
    sp += pop[d];
  }
  for (let d = 0; d < n; d++) pop[d] /= sp;
  return { n, vec, peso, pop };
}

export function estadoInicial(d) { return d % 11 === 0 ? DOMINIO : d % 5 === 0 ? DISPUTA : ESTADO; }

// Probabilidades de pasar a cada estado desde `estado`, escritas en out[0..2].
// Con cero para las transiciones que M4.6 no permite (Estado→dominio, dominio→Estado).
export function probTransicion(estado, cont, pres, crec, p, out) {
  if (estado === ESTADO) {
    const q = sig(p.aED + p.gCont * cont - p.bPres * pres - p.bCrec * crec);
    out[0] = 1 - q; out[1] = q; out[2] = 0;
  } else if (estado === DISPUTA) {
    const e0 = Math.exp(p.aDE + p.bPres * pres - 0.5 * p.gCont * cont + p.bCrec * crec);
    const e2 = Math.exp(p.aDA - p.bPres * pres + p.gCont * cont - p.bCrec * crec);
    const z = e0 + 1 + e2;
    out[0] = e0 / z; out[1] = 1 / z; out[2] = e2 / z;
  } else {
    const q = sig(p.aAD + 0.5 * p.bPres * pres - 0.5 * p.gCont * cont + p.bCrec * crec);
    out[0] = 0; out[1] = q; out[2] = 1 - q;
  }
  return out;
}

// Estado siguiente dado un uniforme u.
export function siguienteEstado(probs, u) {
  if (u < probs[0]) return ESTADO;
  if (u < probs[0] + probs[1]) return DISPUTA;
  // Con p2 = 0 (desde el Estado) un redondeo no puede mandar a dominio.
  return probs[2] > 0 ? DOMINIO : DISPUTA;
}
