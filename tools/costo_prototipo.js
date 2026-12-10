// Mide el costo por corrida del prototipo mínimo (M2 + embudo de M3 + M4 de 3 estados por
// 33 departamentos, 1970-2040) y recalcula el presupuesto de M10.27 y M10.41.
// Uso: node tools/costo_prototipo.js [--rapido] [--sin-escribir]
// Escribe datos/costo_prototipo.json. NO mide resultados del modelo: solo tiempos.
// El prototipo es una COTA INFERIOR del costo de la cadena completa (12 motores, ~370
// ecuaciones); la tabla de sensibilidad multiplica el costo medido, sin afirmar un factor real.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { writeFileSync } from 'node:fs';
import os from 'node:os';
import { performance } from 'node:perf_hooks';
import { prepararEntradas, lote, corrida, N_ANIOS } from '../motores/prototipo/corrida.js';
import { nDecidir, horas, DISENO } from '../motores/prototipo/presupuesto.js';

// ---------------------------------------------------------------- trabajador
if (!isMainThread && workerData?.rol === 'trabajador') {
  const entradas = prepararEntradas();
  let sink = lote(3000, 7_000_000, entradas); // calentamiento del JIT en cada hilo
  parentPort.postMessage({ listo: true });
  parentPort.on('message', (m) => {
    if (m.salir) process.exit(0);
    const t0 = performance.now();
    sink += lote(m.n, m.semilla0, entradas);
    parentPort.postMessage({ ms: performance.now() - t0, sink });
  });
}

// ---------------------------------------------------------------- estadística
const ordenar = (x) => [...x].sort((a, b) => a - b);
const cuantil = (x, q) => { const s = ordenar(x); const p = (s.length - 1) * q; const i = Math.floor(p); return s[i] + (s[Math.min(i + 1, s.length - 1)] - s[i]) * (p - i); };
const mediana = (x) => cuantil(x, 0.5);
const resumen = (x) => {
  const med = mediana(x), min = Math.min(...x), max = Math.max(...x);
  const media = x.reduce((a, b) => a + b, 0) / x.length;
  const sd = Math.sqrt(x.reduce((a, b) => a + (b - media) ** 2, 0) / Math.max(1, x.length - 1));
  return { n: x.length, min, mediana: med, p90: cuantil(x, 0.9), max, cv_pct: 100 * sd / media, rango_rel_pct: 100 * (max - min) / med };
};
const redondear = (v, d = 4) => (typeof v === 'number' ? Number(v.toFixed(d)) : v);
const redo = (o, d) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, redondear(v, d)]));

// Fracción de CPU ocupada en la máquina durante `ms` milisegundos (sirve para saber si otras
// tareas corrían a la vez; este proceso está inactivo mientras tanto).
async function cargaDeFondo(ms = 1000) {
  const snap = () => os.cpus().map((c) => ({ idle: c.times.idle, total: Object.values(c.times).reduce((a, b) => a + b, 0) }));
  const a = snap();
  await new Promise((r) => setTimeout(r, ms));
  const b = snap();
  let idle = 0, total = 0;
  b.forEach((c, i) => { idle += c.idle - a[i].idle; total += c.total - a[i].total; });
  return total > 0 ? 100 * (1 - idle / total) : null;
}

// ---------------------------------------------------------------- medición
async function midePar(P, total, reps) {
  const archivo = fileURLToPath(import.meta.url);
  const ws = Array.from({ length: P }, () => new Worker(archivo, { workerData: { rol: 'trabajador' } }));
  await Promise.all(ws.map((w) => new Promise((ok) => w.once('message', ok))));
  const tiempos = [];
  for (let r = 0; r < reps; r++) {
    const t0 = performance.now();
    await Promise.all(ws.map((w, k) => new Promise((ok) => {
      w.once('message', ok);
      w.postMessage({ n: total / P, semilla0: 1_000_000 * (r + 1) + k * (total / P) });
    })));
    tiempos.push(performance.now() - t0);
  }
  ws.forEach((w) => w.postMessage({ salir: true }));
  return tiempos;
}

async function principal() {
  const rapido = process.argv.includes('--rapido');
  const escribir = !process.argv.includes('--sin-escribir');
  const REPS = rapido ? 5 : 15;
  const TOTAL_PAR = rapido ? 4800 : 24000; // divisible entre 1, 4, 8, 10 y 16
  const PS = [1, 4, 8, 10, 16];

  const cargaAntes = await cargaDeFondo(1000);
  const entradas = prepararEntradas();

  // La primera corrida del proceso (frío) y el calentamiento, por separado.
  let sink = 0;
  const tf = performance.now();
  sink += corrida({ semilla: 1, entradas }).b[N_ANIOS - 1];
  const primera_ms = performance.now() - tf;
  const tc = performance.now();
  sink += lote(5000, 100_000, entradas) + lote(2000, 200_000, entradas, { pareja: true });
  const calentamiento_ms = performance.now() - tc;

  // Un hilo: lotes de 1, 20 y 200 semillas, solas y en pareja (base + contrafactual).
  const lotes = {};
  for (const N of [1, 20, 200]) {
    for (const pareja of [false, true]) {
      const tot = [];
      for (let r = 0; r < REPS; r++) {
        const t0 = performance.now();
        sink += lote(N, 10_000 * (r + 1), entradas, { pareja });
        tot.push(performance.now() - t0);
      }
      const porCorrida = tot.map((x) => x / (pareja ? 2 * N : N)); // ms por trayectoria
      lotes[`${pareja ? 'pareja' : 'sola'}_${N}`] = {
        semillas: N, pareja, trayectorias_por_lote: pareja ? 2 * N : N,
        lote_ms: redo(resumen(tot), 4), por_trayectoria_ms: redo(resumen(porCorrida), 5),
      };
    }
  }

  // Paralelo con worker_threads: costo efectivo por corrida = tiempo de pared / corridas.
  const paralelo = {};
  for (const P of PS) {
    const t = await midePar(P, TOTAL_PAR, Math.max(5, REPS > 5 ? 7 : 5));
    const efMin = Math.min(...t) / TOTAL_PAR, efMed = mediana(t) / TOTAL_PAR;
    paralelo[P] = { corridas: TOTAL_PAR, pared_ms: redo(resumen(t), 2), efectivo_ms_por_corrida: { min: redondear(efMin, 6), mediana: redondear(efMed, 6) } };
  }
  const base1 = paralelo[1].efectivo_ms_por_corrida.mediana;
  for (const P of PS) paralelo[P].aceleracion_vs_P1 = redondear(base1 / paralelo[P].efectivo_ms_por_corrida.mediana, 2);

  const cargaDespues = await cargaDeFondo(1000);

  // Presupuesto M10.27 + M10.41 con el costo medido (segundos por corrida).
  const c1 = lotes.sola_200.por_trayectoria_ms.mediana / 1000;       // un hilo, mediana, lote de 200
  const c1min = lotes.sola_200.por_trayectoria_ms.min / 1000;
  const disenos = {
    n20: nDecidir({ ...DISENO, nS: 20 }),   // caso de A1
    n5: nDecidir({ ...DISENO, nS: 5 }),     // ensamble para decidir
  };
  const FACTORES = [1, 3, 10, 30, 100];
  const presupuesto = {};
  for (const [nombre, d] of Object.entries(disenos)) {
    const N = d.total;
    const porP = {};
    for (const P of PS) {
      const cef = paralelo[P].efectivo_ms_por_corrida.mediana / 1000; // s por corrida con P procesos
      porP[P] = {
        horas_medidas: redondear(horas(cef, N, 1), 4),                       // costo efectivo ya incluye el paralelo
        horas_si_el_paralelo_fuera_ideal: redondear(horas(c1, N, P), 4),     // c1·N/(3600·P)
        sensibilidad_horas: Object.fromEntries(FACTORES.map((f) => [`x${f}`, redondear(f * horas(cef, N, 1), 3)])),
        factor_maximo_que_cabe_en_24_h: redondear(24 / horas(cef, N, 1), 1),
        factor_maximo_que_cabe_en_100_h: redondear(100 / horas(cef, N, 1), 1),
        // El mismo umbral en milisegundos: costo efectivo máximo por corrida para caber en 24 h y 100 h.
        ms_efectivos_maximos_24_h: redondear((24 * 3600 * 1000) / N, 2),
        ms_efectivos_maximos_100_h: redondear((100 * 3600 * 1000) / N, 2),
        ms_de_un_hilo_equivalentes_24_h: redondear(((24 * 3600 * 1000) / N) * paralelo[P].aceleracion_vs_P1, 2),
        ms_de_un_hilo_equivalentes_100_h: redondear(((100 * 3600 * 1000) / N) * paralelo[P].aceleracion_vs_P1, 2),
      };
    }
    presupuesto[nombre] = {
      corridas: d, c_un_hilo_s: { mediana: redondear(c1, 8), minimo: redondear(c1min, 8) },
      cotas_ilustrativas_del_doc: {
        '0,041 s': { P1_h: redondear(horas(0.041, N, 1), 2) },
        '1 s': { P1_h: redondear(horas(1, N, 1), 1) },
      },
      por_P: porP,
    };
  }

  // El acumulador impide que el motor de JS descarte el trabajo medido; no es un resultado.
  if (!Number.isFinite(sink)) throw new Error('la medición produjo valores no finitos');
  const salida = {
    generado: new Date().toISOString(),
    que_es: 'Costo del prototipo mínimo (M2 + embudo de M3 + M4 3 estados × 33 departamentos, 1970-2040). Cota INFERIOR del costo de la cadena completa; no reporta resultados del modelo.',
    advertencias: [
      'Otras tareas corrían a la vez en la máquina (la medición de la deriva del zoom y el resto del equipo): los tiempos llevan ruido; se reportan mínimo, mediana y dispersión. Repetir en limpio antes de fijar el presupuesto.',
      'Los parámetros del prototipo son de prueba; el costo no depende de sus valores salvo por las ramas que toma la cadena de M4.',
      'La sensibilidad multiplica el costo medido por 1, 3, 10, 30 y 100: son escenarios, no una estimación del factor real de la cadena completa.',
    ],
    entorno: { node: process.version, plataforma: `${os.platform()} ${os.release()}`, cpu: os.cpus()[0].model, hilos_logicos: os.cpus().length, memoria_gb: redondear(os.totalmem() / 2 ** 30, 1) },
    carga_de_fondo_pct: { antes: redondear(cargaAntes, 1), despues: redondear(cargaDespues, 1) },
    configuracion: { anios: N_ANIOS, anio0: 1970, anio1: 2040, repeticiones: REPS, corridas_en_paralelo: TOTAL_PAR, definicion_de_corrida: 'una trayectoria 1970-2040 de M2 + M3 + M4 con una semilla (la pareja base + contrafactual son 2 trayectorias)' },
    frio: { primera_corrida_ms: redondear(primera_ms, 3), calentamiento_ms: redondear(calentamiento_ms, 1) },
    un_hilo: lotes,
    paralelo,
    presupuesto,
  };
  if (escribir) writeFileSync(fileURLToPath(new URL('../datos/costo_prototipo.json', import.meta.url)), JSON.stringify(salida, null, 2) + '\n');

  // Resumen legible.
  const f = (x, d = 3) => x.toFixed(d);
  console.log(`CPU ${salida.entorno.cpu} (${salida.entorno.hilos_logicos} hilos) · carga de fondo ${f(cargaAntes, 1)} % antes, ${f(cargaDespues, 1)} % después`);
  console.log(`Primera corrida (frío): ${f(primera_ms)} ms; calentamiento: ${f(calentamiento_ms, 0)} ms`);
  for (const [k, v] of Object.entries(lotes)) console.log(`${k.padEnd(11)} lote ${f(v.lote_ms.min)}/${f(v.lote_ms.mediana)} ms (mín/med) · por trayectoria ${f(v.por_trayectoria_ms.min, 4)}/${f(v.por_trayectoria_ms.mediana, 4)} ms · CV ${f(v.por_trayectoria_ms.cv_pct, 1)} %`);
  for (const P of PS) console.log(`P=${String(P).padStart(2)}  ${f(paralelo[P].efectivo_ms_por_corrida.mediana, 5)} ms/corrida efectivo (mín ${f(paralelo[P].efectivo_ms_por_corrida.min, 5)}) · aceleración ${paralelo[P].aceleracion_vs_P1}x`);
  for (const [nombre, p] of Object.entries(presupuesto)) {
    console.log(`Presupuesto ${nombre}: ${p.corridas.total.toLocaleString('es-CO')} corridas`);
    for (const P of PS) console.log(`  P=${String(P).padStart(2)}: ${f(p.por_P[P].horas_medidas, 4)} h · sensibilidad ${Object.entries(p.por_P[P].sensibilidad_horas).map(([k, v]) => `${k}=${v} h`).join(' ')} · cabe en 24 h hasta x${p.por_P[P].factor_maximo_que_cabe_en_24_h}, en 100 h hasta x${p.por_P[P].factor_maximo_que_cabe_en_100_h}`);
  }
  process.exit(0);
}

if (isMainThread) await principal();
