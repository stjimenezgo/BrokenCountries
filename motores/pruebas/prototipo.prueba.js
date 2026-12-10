// Pruebas del prototipo de costo (motores/prototipo/). Cada caso_* lanza Error si falla y recibe la
// implementación bajo prueba (por defecto, la real); `mutantes` trae, por caso, una implementación rota a
// propósito. `pruebas` (al final) corre cada caso y su mutante en el formato de tools/pruebas.js:
//   node tools/pruebas.js prototipo
import { nDecidir, horas, DISENO } from '../prototipo/presupuesto.js';
import { uniforme, normal, claveAnio, MOTOR } from '../prototipo/azar.js';
import { corrida, corridaPareja, prepararEntradas, PIEZAS, SERIES_CUNA, PALANCA_NEUTRA, N_ANIOS, ANIO0 } from '../prototipo/corrida.js';
import { pasoDeuda } from '../prototipo/m2.js';
import { embudo, razonesObservadas } from '../prototipo/m3.js';
import { probTransicion, siguienteEstado, N_DEP, PARAMETROS_M4 } from '../prototipo/m4.js';
import { crearCunas } from '../prototipo/cunas.js';

const real = { nDecidir, horas, uniforme, normal, claveAnio, corrida, corridaPareja, pasoDeuda, embudo, probTransicion, siguienteEstado, razonesObservadas };
const ENT = prepararEntradas();
const afirma = (c, m) => { if (!c) throw new Error(m); };
const cerca = (a, b, tol, m) => afirma(Math.abs(a - b) <= tol, `${m}: ${a} frente a ${b} (tolerancia ${tol})`);
const PAL = { desde: 1990, hasta: 2010, ejecucion: 0.1, recaudo: 0.01 };
const iguales = (x, y) => { for (let k = 0; k < x.length; k++) if (x[k] !== y[k]) return false; return true; };
const ULT = 2025 - ANIO0; // índice del último año observado

// ---------------------------------------------------------------- M10.27 y M10.41

export function caso_conteo_m10_27(impl = real) {
  const d5 = impl.nDecidir({ ...DISENO, nS: 5 });
  cerca(d5.condicionado, 94500, 0, 'modo condicionado, n_s = 5');
  cerca(d5.emergente, 31500, 0, 'modo emergente, n_s = 5');
  cerca(d5.partes, 180000, 0, 'dos partes extra, n_s = 5');
  cerca(d5.total, 306000, 0, 'total, n_s = 5');
  cerca(impl.nDecidir({ ...DISENO, nS: 20 }).total, 1224000, 0, 'total, n_s = 20 (A1)');
  // Con variantes y otras formas: se evalúa la fórmula a mano.
  const v = impl.nDecidir({ ...DISENO, nS: 5, VOA: 18, nThetaR: 10, nSR: 5, nPhi: 4 });
  const mano = 21 * 24 * (50 * 5 + 18 * 10 * 5) + 2 * 20 * 18 * 50 * 5 + 3 * 21 * 18 * 10 * 5;
  cerca(v.total, mano, 0, 'con variantes y formas de la cuña');
  cerca(v.formas, 56700, 0, 'solo las otras formas de la cuña');
}

export function caso_horas_m10_41(impl = real) {
  cerca(impl.horas(0.041, 1224000, 1), 13.94, 0.01, '0,041 s por corrida, 1.224.000 corridas, P = 1');
  cerca(impl.horas(1, 1224000, 1), 340, 1e-9, '1 s por corrida');
  cerca(impl.horas(1, 1224000, 10), 34, 1e-9, 'P = 10 divide entre 10');
  cerca(impl.horas(2, 7200, 2), 2, 1e-12, 'caso a mano: 2 s × 7.200 / (3.600 × 2)');
}

// ---------------------------------------------------------------- azar

export function caso_azar_por_contador(impl = real) {
  const k = impl.claveAnio(7, MOTOR.M4, 2000);
  afirma(impl.uniforme(k, 3, 0) === impl.uniforme(impl.claveAnio(7, MOTOR.M4, 2000), 3, 0), 'el mismo contador debe dar el mismo sorteo');
  // Cambiar cualquier componente cambia el sorteo.
  const v0 = impl.uniforme(k, 3, 0);
  afirma(impl.uniforme(impl.claveAnio(8, MOTOR.M4, 2000), 3, 0) !== v0, 'la semilla no cuenta');
  afirma(impl.uniforme(impl.claveAnio(7, MOTOR.M2, 2000), 3, 0) !== v0, 'el motor no cuenta');
  afirma(impl.uniforme(impl.claveAnio(7, MOTOR.M4, 2001), 3, 0) !== v0, 'el año no cuenta');
  afirma(impl.uniforme(k, 4, 0) !== v0, 'la unidad no cuenta');
  afirma(impl.uniforme(k, 3, 1) !== v0, 'el índice k no cuenta');
  // Las 33 unidades de un año salen todas distintas.
  afirma(new Set(Array.from({ length: 33 }, (_, d) => impl.uniforme(k, d))).size === 33, 'unidades con el mismo sorteo');
  // Momentos: uniforme en [0, 1) con media 1/2; normal estándar.
  let s = 0, n = 0, s2 = 0;
  for (let a = 0; a < 200; a++) for (let d = 0; d < 100; d++) {
    const u = impl.uniforme(impl.claveAnio(1, MOTOR.M3, a), d);
    afirma(u >= 0 && u < 1, 'uniforme fuera de [0, 1)'); s += u; n++;
    const z = impl.normal(impl.claveAnio(2, MOTOR.M2, a), d); s2 += z * z;
  }
  cerca(s / n, 0.5, 0.01, 'media de la uniforme');
  cerca(s2 / n, 1, 0.05, 'segundo momento de la normal');
}

export function caso_semillas_pareadas(impl = real) {
  const a = impl.corrida({ semilla: 5, entradas: ENT }), b = impl.corrida({ semilla: 5, entradas: ENT });
  afirma(iguales(a.estados, b.estados) && iguales(a.lnY, b.lnY) && iguales(a.b, b.b), 'misma semilla: la trayectoria debe ser idéntica');
  const c = impl.corrida({ semilla: 6, entradas: ENT });
  afirma(!iguales(a.estados, c.estados), 'semilla distinta: la cadena de M4 debe cambiar');
  afirma(!iguales(a.lnY, c.lnY), 'semilla distinta: la producción debe cambiar');
  // Base y contrafactual comparten los sorteos: con la palanca neutra son la misma trayectoria…
  const n = impl.corridaPareja({ semilla: 9, palanca: PALANCA_NEUTRA, entradas: ENT });
  for (const k of ['estados', 'lnY', 'b', 'pb', 'hom', 'Ief']) afirma(iguales(n.base[k], n.cf[k]), `palanca neutra: ${k} debe coincidir`);
  // …y una palanca que solo toca el recaudo cambia la deuda pero deja la cadena de M4 intacta.
  const r = impl.corridaPareja({ semilla: 9, palanca: { desde: 2000, hasta: 2010, ejecucion: 0, recaudo: 0.01 }, entradas: ENT });
  afirma(iguales(r.base.estados, r.cf.estados), 'con los mismos sorteos y sin canal, la cadena no debe moverse');
  afirma(r.cf.b[2040 - ANIO0] < r.base.b[2040 - ANIO0] - 1e-6, 'más recaudo debe bajar la deuda');
  afirma(iguales(r.base.b.slice(0, 2000 - ANIO0), r.cf.b.slice(0, 2000 - ANIO0)), 'antes de la palanca no hay diferencia');
}

// ---------------------------------------------------------------- cuñas

export function caso_cunas_historia_mas_delta(impl = real) {
  const obs = ENT.obs;
  const base = impl.corrida({ semilla: 3, entradas: ENT });
  // La base reproduce lo observado 1971-2025, en las cuatro series con cuña.
  for (let t = 1; t <= ULT; t++) {
    cerca(base.g[t], Math.log(1 + obs.crecimiento[t]), 1e-12, `crecimiento ${ANIO0 + t}`);
    cerca(base.b[t], obs.deuda[t], 1e-10, `deuda ${ANIO0 + t}`);
    cerca(base.pb[t], obs.primario[t], 1e-12, `balance primario ${ANIO0 + t}`);
    if (Number.isFinite(obs.homicidios[t])) cerca(base.hom[t], obs.homicidios[t], 1e-9, `homicidios ${ANIO0 + t}`);
  }
  // Sin dato, la cuña es la media de las anteriores (no cero).
  const w = base.cunas.w.A, t26 = 2026 - ANIO0;
  let s = 0; for (let t = 1; t <= ULT; t++) s += w[t];
  cerca(w[t26], s / ULT, 1e-12, 'cuña de 2026 = media de 1971-2025');
  afirma(Math.abs(w[t26]) > 1e-6, 'la cuña media no debe ser cero');
  // Contrafactual con palanca neutra = base; con palanca, igual antes y distinto después.
  const par = impl.corridaPareja({ semilla: 3, palanca: PAL, entradas: ENT });
  const neutro = impl.corridaPareja({ semilla: 3, palanca: PALANCA_NEUTRA, entradas: ENT });
  for (const k of ['lnY', 'b', 'pb', 'a', 'hom', 'estados', 'Ief']) afirma(iguales(neutro.base[k], neutro.cf[k]), `neutro: ${k} distinto de la base`);
  afirma(iguales(par.base.b.slice(0, 1990 - ANIO0), par.cf.b.slice(0, 1990 - ANIO0)), 'antes de la palanca el contrafactual es la base');
  afirma(Math.abs(par.cf.lnY[70] - par.base.lnY[70]) > 1e-6, 'con palanca el contrafactual debe diferir (Δ)');
  afirma(par.cf.cunas === par.base.cunas, 'el contrafactual debe leer las cuñas de la base, no recalcularlas');
}

// ---------------------------------------------------------------- M2: identidad de la deuda

export function caso_identidad_de_la_deuda(impl = real) {
  cerca(impl.pasoDeuda(0.5, 0.1, 0.05, 0.01, 0.002), (1.1 / 1.05) * 0.5 - 0.01 + 0.002, 1e-15, 'caso a mano de M2.20');
  cerca(impl.pasoDeuda(0.5, 0.1, 0.05, 0.01, 0.002), 0.5158095238, 1e-9, 'valor numérico del caso a mano');
  const par = impl.corridaPareja({ semilla: 4, palanca: PAL, entradas: ENT });
  for (const r of [par.base, par.cf]) {
    for (let t = 1; t < N_ANIOS; t++) {
      const esperado = ((1 + r.i[t]) / (1 + r.gam[t])) * r.b[t - 1] - r.pb[t] + r.a[t];
      cerca(r.b[t], esperado, 1e-12, `identidad de la deuda ${ANIO0 + t}`);
      // γ es el crecimiento nominal: (1 + g)(1 + π) − 1.
      cerca(r.gam[t], Math.expm1(r.g[t]) + ENT.m2.pi[t] + Math.expm1(r.g[t]) * ENT.m2.pi[t], 1e-12, `γ nominal ${ANIO0 + t}`);
    }
  }
}

// ---------------------------------------------------------------- M3: el embudo

export function caso_embudo_contable(impl = real) {
  const e = impl.embudo(100, 0.9, 0.8, 0.7, 0.1);
  cerca(e.C, 90, 1e-12, 'C = r^c·A'); cerca(e.O, 72, 1e-12, 'O = r^o·C'); cerca(e.P, 50.4, 1e-12, 'P = r^p·O'); cerca(e.Ief, 45.36, 1e-12, 'inversión efectiva = (1 − fuga)·P');
  const r = impl.razonesObservadas(ENT.obs);
  let sc = 0, n = 0; for (let t = 0; t < N_ANIOS; t++) if (r.enVentana[t]) { sc += ENT.obs.ejecComprometido[t]; n++; }
  afirma(n === 19, `la ventana 2000-2018 tiene 19 años, salieron ${n}`);
  cerca(r.media.rc, sc / n, 1e-12, 'media de la ventana (fuera de ella se usa y se marca)');
  const tr = impl.corrida({ semilla: 2, entradas: ENT });
  for (let t = 0; t < N_ANIOS; t++) {
    afirma(tr.Aap[t] >= tr.C[t] && tr.C[t] >= tr.O[t] && tr.O[t] >= tr.P[t] && tr.P[t] >= tr.Ief[t] && tr.Ief[t] >= 0, `el embudo no es monótono en ${ANIO0 + t}`);
    const ve = r.enVentana[t] === 1;
    if (ve) { // dentro de la ventana, las razones sobre la apropiación son las observadas
      cerca(tr.C[t] / tr.Aap[t], ENT.obs.ejecComprometido[t], 1e-12, `C/A observado ${ANIO0 + t}`);
      cerca(tr.O[t] / tr.Aap[t], ENT.obs.ejecObligado[t], 1e-12, `O/A observado ${ANIO0 + t}`);
      cerca(tr.P[t] / tr.Aap[t], ENT.obs.ejecPagado[t], 1e-12, `P/A observado ${ANIO0 + t}`);
    } else if (t <= ULT) { // fuera de ella, la media marcada
      cerca(tr.C[t] / tr.Aap[t], r.media.rc, 1e-12, `C/A de la media ${ANIO0 + t}`);
    }
  }
}

// ---------------------------------------------------------------- M4: la cadena de 3 estados

export function caso_cadena_de_tres_estados(impl = real) {
  const out = new Float64Array(3);
  for (const estado of [0, 1, 2]) for (const cont of [0, 0.25, 0.5, 1]) for (const pres of [0, 0.4, 1]) for (const crec of [-0.05, 0, 0.06]) {
    impl.probTransicion(estado, cont, pres, crec, PARAMETROS_M4, out);
    cerca(out[0] + out[1] + out[2], 1, 1e-12, `la fila de ${estado} debe sumar 1`);
    afirma(out[0] >= 0 && out[1] >= 0 && out[2] >= 0, 'probabilidad negativa');
    if (estado === 0) afirma(out[2] === 0, 'del Estado no se pasa directo a dominio');
    if (estado === 2) afirma(out[0] === 0, 'del dominio no se pasa directo al Estado');
  }
  // siguienteEstado: casos a mano y el borde por redondeo.
  afirma(impl.siguienteEstado([0.2, 0.3, 0.5], 0.1) === 0 && impl.siguienteEstado([0.2, 0.3, 0.5], 0.25) === 1 && impl.siguienteEstado([0.2, 0.3, 0.5], 0.9) === 2, 'siguienteEstado a mano');
  afirma(impl.siguienteEstado([0.7, 0.3, 0], 0.9999999999999999) === 1, 'desde el Estado, un redondeo no puede dar dominio');
  // En trayectorias: estados en {0, 1, 2}, solo transiciones vecinas, y todas las ramas se recorren.
  const vistas = new Set();
  for (let semilla = 1; semilla <= 20; semilla++) {
    const e = impl.corrida({ semilla, entradas: ENT }).estados;
    for (let t = 0; t < N_ANIOS; t++) for (let d = 0; d < N_DEP; d++) {
      const s = e[t * N_DEP + d];
      afirma(s === 0 || s === 1 || s === 2, `estado fuera de {0,1,2}: ${s}`);
      if (t > 0) {
        const antes = e[(t - 1) * N_DEP + d];
        afirma(Math.abs(s - antes) <= 1, `salto no permitido ${antes} → ${s}`);
        vistas.add(`${antes}${s}`);
      }
    }
  }
  for (const par of ['00', '01', '10', '11', '12', '21', '22']) afirma(vistas.has(par), `la transición ${par} nunca ocurrió: la prueba no ejerce esa rama`);
}

// ---------------------------------------------------------------- mutantes

// Rompen una sola cosa cada uno y deben hacer fallar la prueba de su nombre.
const sinParte = (p) => ({ ...p, total: p.total - p.partes });
const deudaSinAjuste = (b, i, g, pb) => ((1 + i) / (1 + g)) * b - pb;
const semillaFija = (o) => ({ ...o, semilla: 1 });
const cadenaConSaltoDirecto = (estado, cont, pres, crec, p, out) => {
  real.probTransicion(estado, cont, pres, crec, p, out);
  if (estado === 0) { out[1] -= 0.01; out[2] = 0.01; }   // suma 1, pero viola la vecindad
  return out;
};

export const mutantes = {
  // olvida las dos corridas extra de las tres partes (el término 2M·C·n_θ·n_s)
  caso_conteo_m10_27: { ...real, nDecidir: (p) => sinParte(real.nDecidir(p)) },
  // no divide entre los procesos en paralelo
  caso_horas_m10_41: { ...real, horas: (c, N) => (c * N) / 3600 },
  // el sorteo ignora la unidad: los 33 departamentos reciben el mismo número
  caso_azar_por_contador: { ...real, uniforme: (k, d, j = 0) => real.uniforme(k, 0, j) },
  // ignora la semilla
  caso_semillas_pareadas: { ...real, corrida: (o) => real.corrida(semillaFija(o)), corridaPareja: (o) => real.corridaPareja(semillaFija(o)) },
  // el contrafactual usa otra semilla (no comparte los sorteos): con palanca neutra ya difiere de la base
  caso_cunas_historia_mas_delta: {
    ...real,
    corridaPareja: (o) => { const r = real.corridaPareja(o); return { base: r.base, cf: real.corrida({ ...o, semilla: o.semilla + 1, modo: 'cf', cunas: r.base.cunas, palanca: o.palanca }) }; },
  },
  // la identidad de la deuda pierde el ajuste flujo-saldo
  caso_identidad_de_la_deuda: { ...real, pasoDeuda: deudaSinAjuste, corridaPareja: (o) => real.corridaPareja({ ...o, piezas: { ...PIEZAS, pasoDeuda: deudaSinAjuste } }) },
  // el embudo encadena mal: O sale de la apropiación y no de lo comprometido
  caso_embudo_contable: {
    ...real,
    embudo: (A, rc, ro, rp, f) => { const C = rc * A, O = ro * A, P = rp * O; return { C, O, P, Ief: (1 - f) * P }; },
    corrida: (o) => real.corrida({ ...o, piezas: { ...PIEZAS, embudo: (A, rc, ro, rp, f) => { const C = rc * A, O = ro * A, P = rp * O; return { C, O, P, Ief: (1 - f) * P }; } } }),
  },
  // la cadena permite pasar del Estado directo a dominio (la fila sigue sumando 1)
  caso_cadena_de_tres_estados: { ...real, probTransicion: cadenaConSaltoDirecto },
};

// ---------------------------------------------------------------- formato de tools/pruebas.js
// Cada caso se corre con la implementación real y otra vez con su mutante: el mutante debe romper el caso con
// la afirmación del propio caso, no con un error de programa (TypeError, ReferenceError), que no probaría nada.
const casos = { caso_conteo_m10_27, caso_horas_m10_41, caso_azar_por_contador, caso_semillas_pareadas, caso_cunas_historia_mas_delta, caso_identidad_de_la_deuda, caso_embudo_contable, caso_cadena_de_tres_estados };
const detecta = (n) => () => {
  try { casos[n](mutantes[n]); } catch (e) {
    if (e instanceof TypeError || e instanceof ReferenceError) throw new Error(`el mutante de ${n} revienta con un error de programa, no con la prueba: ${e.message}`);
    return;
  }
  throw new Error(`el mutante de ${n} NO rompió la prueba`);
};
const titulo = (n) => n.replace(/^caso_/, '').replaceAll('_', ' ');
export const pruebas = [
  ...Object.keys(casos).map((n) => [titulo(n), () => casos[n]()]),
  ...Object.keys(casos).map((n) => [`MUTANTE: ${titulo(n)} (el mutante se detecta)`, detecta(n)]),
];
