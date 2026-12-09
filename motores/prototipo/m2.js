// M2 mínimo: producción Cobb-Douglas con acumulación de capital e identidad de la deuda (M2.20).
// Parámetros de PRUEBA: el prototipo mide costo, no reporta resultados de Colombia.

export const PARAMETROS_M2 = {
  esPrueba: true,
  alpha: 0.4,      // participación del capital
  delta: 0.05,     // depreciación
  ahorro: 0.15,    // inversión privada / PIB
  kY0: 2.5,        // capital / producto en 1970
  nL: 0.025,       // crecimiento de la fuerza laboral
  gA: 0.004,       // deriva de la productividad
  thetaG: 0.5,     // canal de la inversión pública efectiva (de M3) a la productividad
  refIef: 0.02,    // inversión efectiva / PIB de referencia
  betaV: 0.01,     // canal de la violencia (de M4) a la productividad
  sigmaA: 0.02,    // choque de productividad en años sin dato
  rho0: 0.0,       // regla de balance primario (Bohn): intercepto
  rhoB: 0.03,      // reacción a la deuda
  bStar: 0.4,      // deuda de referencia
};

// Regla simple del balance primario como fracción del PIB.
export function reglaPrimario(bPrev, p) {
  return p.rho0 + p.rhoB * (bPrev - p.bStar);
}

// Identidad de la deuda (M2.20): b_t = (1 + i)/(1 + γ)·b_{t−1} − pb_t + a_t.
// i y γ son nominales; a_t es el ajuste flujo-saldo (la cuña de la deuda).
export function pasoDeuda(bPrev, i, gamma, pb, a) {
  return ((1 + i) / (1 + gamma)) * bPrev - pb + a;
}

// Acervo de capital: depreciado, más ahorro privado y la inversión efectiva del año anterior.
export function capital(kPrev, yPrev, iefPrev, p) {
  return (1 - p.delta) * kPrev + p.ahorro * yPrev + iefPrev;
}

// Entradas exógenas de M2 en el modo forzado: inflación, tasa implícita y fuerza laboral.
// Sin dato (NaN) se usa la media de los últimos 10 años con dato; es un supuesto, no un dato.
export function entradasM2(obs, p) {
  const n = obs.inflacion.length;
  const pi = new Float64Array(n), i = new Float64Array(n), lnL = new Float64Array(n);
  const mediaUlt = (x, hasta) => {
    let s = 0, c = 0;
    for (let t = hasta; t >= 0 && c < 10; t--) if (Number.isFinite(x[t])) { s += x[t]; c++; }
    return c ? s / c : 0;
  };
  const impl = new Float64Array(n).fill(NaN);
  for (let t = 1; t < n; t++) {
    const b0 = obs.deuda[t - 1];
    if (Number.isFinite(obs.intereses[t]) && Number.isFinite(b0) && b0 > 0.02) {
      impl[t] = Math.min(0.4, Math.max(0.01, obs.intereses[t] / b0));
    }
  }
  for (let t = 0; t < n; t++) {
    pi[t] = Number.isFinite(obs.inflacion[t]) ? obs.inflacion[t] : mediaUlt(obs.inflacion, t);
    i[t] = Number.isFinite(impl[t]) ? impl[t] : (t === 0 ? 0.05 : mediaUlt(impl, t - 1));
    lnL[t] = p.nL * t;
  }
  return { pi, i, lnL };
}
