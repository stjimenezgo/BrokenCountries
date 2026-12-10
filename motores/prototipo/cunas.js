// Cuñas (M2.0, «historia + Δ»): w = x_obs − f(estado observado). La corrida base la calcula
// y la guarda; el contrafactual la lee sin tocarla. Si la palanca es neutra, el contrafactual
// repite la base sin diferencia alguna, y con la palanca la diferencia es el Δ.

export function crearCunas(n, series) {
  const c = { w: {}, suma: {}, cuenta: {} };
  for (const s of series) { c.w[s] = new Float64Array(n); c.suma[s] = 0; c.cuenta[s] = 0; }
  return c;
}

// Cuña del año t para la serie s.
//  - base: con dato, w = obs − f; sin dato (NaN), la cuña media de los años con dato hasta ahí.
//    «Sin dato» no es cero (regla de M0): por eso no se usa 0.
//  - contrafactual: la de la base.
export function cunaDe(c, modo, s, t, obs, f) {
  if (modo !== 'base') return c.w[s][t];
  let w;
  if (Number.isFinite(obs)) {
    w = obs - f;
    c.suma[s] += w;
    c.cuenta[s] += 1;
  } else {
    w = c.cuenta[s] > 0 ? c.suma[s] / c.cuenta[s] : 0;
  }
  c.w[s][t] = w;
  return w;
}
