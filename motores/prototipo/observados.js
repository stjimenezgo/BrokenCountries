// Lee de datos/colombia_historico.json las series que el prototipo usa como «observadas».
// Es la única parte que toca el disco; el resto del prototipo recibe arreglos.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const ANIO0 = 1970;
export const ANIO1 = 2040;
export const ULTIMO_OBSERVADO = 2025; // últimos datos de datos/colombia_historico.json
export const N_ANIOS = ANIO1 - ANIO0 + 1;

const RUTA = fileURLToPath(new URL('../../datos/colombia_historico.json', import.meta.url));

// Serie anual de Colombia en un Float64Array indexado por año - ANIO0; NaN = sin dato (no es cero).
function serie(j, id, escala = 1) {
  const a = j.series[id].anual.COL;
  const x = new Float64Array(N_ANIOS).fill(NaN);
  for (let t = 0; t < N_ANIOS; t++) {
    const v = a[String(ANIO0 + t)];
    if (v !== null && v !== undefined) x[t] = v * escala;
  }
  return x;
}

export function cargarObservados(ruta = RUTA) {
  const j = JSON.parse(readFileSync(ruta, 'utf8'));
  return {
    crecimiento: serie(j, 'pib_crec_dane_empalmado', 0.01),        // fracción anual real
    inflacion: serie(j, 'inflacion_ipc_dic_dic', 0.01),            // fracción anual
    deuda: serie(j, 'gnc_deuda_bruta_pib_compuesta', 0.01),        // fracción del PIB
    primario: serie(j, 'gnc_balance_primario_pib_compuesta', 0.01),// fracción del PIB
    intereses: serie(j, 'gnc_intereses_pib_compuesta', 0.01),      // fracción del PIB
    homicidios: serie(j, 'homicidios_tasa_100mil_compuesta'),      // por 100.000 habitantes
    ejecComprometido: serie(j, 'ejecucion_inversion_pgn_compromiso_apropiacion_pte'), // C / apropiación
    ejecObligado: serie(j, 'ejecucion_inversion_pgn_obligacion_apropiacion_pte'),     // O / apropiación
    ejecPagado: serie(j, 'ejecucion_inversion_pgn_pagos_apropiacion_pte'),            // P / apropiación
  };
}
