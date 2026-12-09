// M3 mínimo: embudo contable apropiación → compromiso → obligación → pago, con razones
// OBSERVADAS (datos/colombia_historico.json, 2000-2018) y la fuga como cota.
// Sin funcionarios que deciden: eso es de E2. Los parámetros marcados «prueba» no son
// calibrados; el prototipo solo mide costo.

export const PARAMETROS_M3 = {
  esPrueba: true,
  aInv: 0.035,   // apropiación de inversión como fracción del PIB del año anterior (prueba)
  fuga: 0.06,    // fuga central del rango previo 0,02-0,06-0,14 (cota, no calibrada)
  sigmaRo: 0.3,  // dispersión logit de la razón de obligación en años sin dato (prueba)
};

const mediaFinita = (x) => {
  let s = 0, n = 0;
  for (let i = 0; i < x.length; i++) if (Number.isFinite(x[i])) { s += x[i]; n++; }
  return n ? s / n : NaN;
};

// Razones condicionales por año: rc = C/A, ro = O/C, rp = P/O. Las series observadas son
// cocientes sobre la apropiación, así que se encadenan. Fuera de la ventana con dato se usa la
// media de la ventana y se marca (enVentana = 0): es un supuesto, no un dato.
export function razonesObservadas(obs) {
  const n = obs.ejecComprometido.length;
  const rc = new Float64Array(n), ro = new Float64Array(n), rp = new Float64Array(n);
  const enVentana = new Uint8Array(n);
  for (let t = 0; t < n; t++) {
    const c = obs.ejecComprometido[t], o = obs.ejecObligado[t], p = obs.ejecPagado[t];
    if (Number.isFinite(c) && Number.isFinite(o) && Number.isFinite(p) && c > 0 && o > 0) {
      rc[t] = c; ro[t] = o / c; rp[t] = p / o; enVentana[t] = 1;
    } else { rc[t] = NaN; ro[t] = NaN; rp[t] = NaN; }
  }
  const m = { rc: mediaFinita(rc), ro: mediaFinita(ro), rp: mediaFinita(rp) };
  for (let t = 0; t < n; t++) if (!enVentana[t]) { rc[t] = m.rc; ro[t] = m.ro; rp[t] = m.rp; }
  return { rc, ro, rp, enVentana, media: m };
}

// Embudo contable: C = rc·A, O = ro·C, P = rp·O, inversión efectiva = (1 − fuga)·P.
export function embudo(A, rc, ro, rp, fuga) {
  const C = rc * A, O = ro * C, P = rp * O;
  return { C, O, P, Ief: (1 - fuga) * P };
}

// Razón de obligación con la palanca de ejecución y, en años sin dato, el choque logit.
export function razonObligacion(ro, palanca, eps, sigma) {
  const r = Math.min(0.999, Math.max(0.001, ro + palanca));
  if (eps === 0) return r;
  const z = Math.log(r / (1 - r)) + sigma * eps;
  return 1 / (1 + Math.exp(-z));
}
