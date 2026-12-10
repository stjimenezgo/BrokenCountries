// Bucle anual 1970-2040 de M2, M3 y M4 en el orden del contrato (M3 → M4 → M2 dentro del año).
// Lecturas del mismo año: M4 lee la inversión efectiva de M3; M2 lee la violencia de M4 y la
// inversión de M3. Lecturas rezagadas: M3 lee el PIB del año anterior; M4 lee el crecimiento y
// los vecinos del año anterior. No hay lazo dentro del año.
// Devuelve una traza mínima para comprobar identidades. NO son resultados de Colombia.
import { ANIO0, N_ANIOS, ULTIMO_OBSERVADO, cargarObservados } from './observados.js';
import { MOTOR, claveAnio, uniforme, normal } from './azar.js';
import { crearCunas, cunaDe } from './cunas.js';
import { PARAMETROS_M2, reglaPrimario, pasoDeuda, capital, entradasM2 } from './m2.js';
import { PARAMETROS_M3, razonesObservadas, embudo, razonObligacion } from './m3.js';
import { PARAMETROS_M4, N_DEP, estructura, estadoInicial, probTransicion, siguienteEstado } from './m4.js';

export { ANIO0, N_ANIOS };

// Palanca: ejecución (suma a la razón de obligación) y recaudo (suma al balance primario),
// entre `desde` y `hasta`. Neutra: no cambia nada y el contrafactual repite la base.
export const PALANCA_NEUTRA = Object.freeze({ desde: 0, hasta: 0, ejecucion: 0, recaudo: 0 });
export const SERIES_CUNA = ['A', 'pb', 'b', 'h'];

// Piezas inyectables: las pruebas de mutación cambian una y exigen que la prueba falle.
export const PIEZAS = { pasoDeuda, embudo, siguienteEstado, cunaDe };

// Todo lo que no depende de la semilla ni de la palanca se prepara una vez por proceso.
export function prepararEntradas(obs = cargarObservados(), p2 = PARAMETROS_M2) {
  return {
    obs,
    p2, p3: PARAMETROS_M3, p4: PARAMETROS_M4,
    m2: entradasM2(obs, p2),
    m3: razonesObservadas(obs),
    est: estructura(),
  };
}

const activa = (pal, anio) => anio >= pal.desde && anio <= pal.hasta;

// Una trayectoria. modo 'base' calcula y guarda las cuñas; 'cf' las reutiliza.
export function corrida({ semilla, modo = 'base', cunas = null, palanca = PALANCA_NEUTRA, entradas, piezas = PIEZAS }) {
  const { obs, p2, p3, p4, m2, m3, est } = entradas;
  const n = N_ANIOS, nd = N_DEP;
  const c = cunas ?? crearCunas(n, SERIES_CUNA);
  const z = (len = n) => new Float64Array(len);
  const lnY = z(), lnK = z(), lnA = z(), g = z(), b = z(), pb = z(), a = z(), gam = z();
  const Aap = z(), C = z(), O = z(), P = z(), Ief = z(), V = z(), hom = z();
  const estados = new Int8Array(n * nd);
  const probs = new Float64Array(3);
  const alpha = p2.alpha;

  // Año 0 (1970): condición inicial observada o de prueba.
  lnY[0] = 0;
  lnK[0] = Math.log(p2.kY0);
  lnA[0] = -alpha * lnK[0];
  b[0] = obs.deuda[0]; pb[0] = obs.primario[0];
  for (let d = 0; d < nd; d++) { estados[d] = estadoInicial(d); V[0] += est.pop[d] * p4.tasa[estados[d]]; }
  hom[0] = p4.kHom * V[0];
  {
    const e = piezas.embudo(p3.aInv, m3.rc[0], m3.ro[0], m3.rp[0], p3.fuga);
    Aap[0] = p3.aInv; C[0] = e.C; O[0] = e.O; P[0] = e.P; Ief[0] = e.Ief;
  }

  for (let t = 1; t < n; t++) {
    const anio = ANIO0 + t;
    const pal = activa(palanca, anio);

    // M3 (paso 5): apropiación sobre el PIB del año anterior y embudo con razones observadas.
    const yPrev = Math.exp(lnY[t - 1]);
    Aap[t] = p3.aInv * yPrev;
    const epsO = normal(claveAnio(semilla, MOTOR.M3, anio), 0);
    const conDato = m3.enVentana[t] === 1;
    // Fuera de la ventana observada el choque de la razón de obligación sí actúa.
    const ro = razonObligacion(m3.ro[t], pal ? palanca.ejecucion : 0, (conDato || anio <= ULTIMO_OBSERVADO) ? 0 : epsO, p3.sigmaRo);
    const e = piezas.embudo(Aap[t], m3.rc[t], ro, m3.rp[t], p3.fuga);
    C[t] = e.C; O[t] = e.O; P[t] = e.P; Ief[t] = e.Ief;

    // M4 (paso 7): presencia del Estado desde M3, crecimiento y contagio rezagados.
    const presNac = Math.min(1, Ief[t] / yPrev / 0.04);
    const crecPrev = g[t - 1];
    const k4 = claveAnio(semilla, MOTOR.M4, anio);
    const o0 = (t - 1) * nd, o1 = t * nd;
    let v = 0;
    for (let d = 0; d < nd; d++) {
      const j = 4 * d;
      const cont = ((estados[o0 + est.vec[j]] > 0) + (estados[o0 + est.vec[j + 1]] > 0)
        + (estados[o0 + est.vec[j + 2]] > 0) + (estados[o0 + est.vec[j + 3]] > 0)) * 0.25;
      probTransicion(estados[o0 + d], cont, presNac * est.peso[d], crecPrev, p4, probs);
      const s = piezas.siguienteEstado(probs, uniforme(k4, d));
      estados[o1 + d] = s;
      v += est.pop[d] * p4.tasa[s];
    }
    V[t] = v;
    hom[t] = p4.kHom * v + piezas.cunaDe(c, modo, 'h', t, obs.homicidios[t], p4.kHom * v);

    // M2 (paso 9): capital, productividad con canales de M3 y M4 y cuña, producción y deuda.
    const kt = capital(Math.exp(lnK[t - 1]), yPrev, Ief[t - 1], p2);
    lnK[t] = Math.log(kt);
    const fA = lnA[t - 1] + p2.gA + p2.thetaG * (Ief[t] / yPrev - p2.refIef) - p2.betaV * (V[t] - V[t - 1]);
    const lnYm = fA + alpha * lnK[t] + (1 - alpha) * m2.lnL[t];
    const obsLn = Number.isFinite(obs.crecimiento[t]) ? Math.log(1 + obs.crecimiento[t]) : NaN;
    const wA = piezas.cunaDe(c, modo, 'A', t, obsLn, lnYm - lnY[t - 1]);
    // Sin dato, además de la cuña media actúa el choque de productividad.
    const choque = Number.isFinite(obsLn) ? 0 : p2.sigmaA * normal(claveAnio(semilla, MOTOR.M2, anio), 0);
    lnA[t] = fA + wA + choque;
    lnY[t] = lnA[t] + alpha * lnK[t] + (1 - alpha) * m2.lnL[t];
    g[t] = lnY[t] - lnY[t - 1];

    const rule = reglaPrimario(b[t - 1], p2);
    pb[t] = rule + piezas.cunaDe(c, modo, 'pb', t, obs.primario[t], rule) + (pal ? palanca.recaudo : 0);
    gam[t] = Math.expm1(g[t]) + m2.pi[t] + Math.expm1(g[t]) * m2.pi[t];
    const fb = piezas.pasoDeuda(b[t - 1], m2.i[t], gam[t], pb[t], 0);
    a[t] = piezas.cunaDe(c, modo, 'b', t, obs.deuda[t], fb);
    b[t] = piezas.pasoDeuda(b[t - 1], m2.i[t], gam[t], pb[t], a[t]);
  }
  return { semilla, modo, anio0: ANIO0, n, lnY, lnK, lnA, g, b, pb, a, gam, i: m2.i, Aap, C, O, P, Ief, V, hom, estados, cunas: c };
}

// Pareja base + contrafactual con la misma semilla: comparten todos los sorteos y las cuñas.
export function corridaPareja({ semilla, palanca, entradas, piezas = PIEZAS }) {
  const base = corrida({ semilla, modo: 'base', entradas, piezas });
  const cf = corrida({ semilla, modo: 'cf', cunas: base.cunas, palanca, entradas, piezas });
  return { base, cf };
}

// Lote de semillas semilla0 … semilla0 + N − 1; devuelve una suma para que el motor de JS no
// descarte el trabajo (no es un resultado del modelo).
export function lote(N, semilla0, entradas, { pareja = false, palanca = PALANCA_NEUTRA } = {}) {
  let s = 0;
  for (let k = 0; k < N; k++) {
    if (pareja) { const r = corridaPareja({ semilla: semilla0 + k, palanca, entradas }); s += r.cf.b[N_ANIOS - 1] - r.base.b[N_ANIOS - 1]; }
    else s += corrida({ semilla: semilla0 + k, entradas }).b[N_ANIOS - 1];
  }
  return s;
}
