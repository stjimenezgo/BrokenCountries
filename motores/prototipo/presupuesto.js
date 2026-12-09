// Presupuesto de corridas: M10.27 (conteo del diseño) y M10.41 (horas).

// N_decidir = (M+1)(C_cond+C_emer)(n_θ·n_s + V_OA·n'_θ·n'_s) + 2M·C_cond·n_θ·n_s
//           + (n_φ−1)(M+1)·C_cond·n'_θ·n'_s
// M medidas más el statu quo en las 18 celdas condicionadas y las 6 emergentes; el segundo
// término son las dos corridas extra de las tres partes de cada cifra (M10.17); el tercero,
// las otras formas de la cuña (M10.9). Sin variantes (V_OA = 0) ni otras formas (n_φ = 1)
// quedan solo los dos primeros.
export function nDecidir({ M, Ccond, Cemer, nTheta, nS, VOA = 0, nThetaR = 0, nSR = 0, nPhi = 1 }) {
  const base = (M + 1) * (Ccond + Cemer) * (nTheta * nS + VOA * nThetaR * nSR);
  const partes = 2 * M * Ccond * nTheta * nS;
  const formas = (nPhi - 1) * (M + 1) * Ccond * nThetaR * nSR;
  return { condicionado: (M + 1) * Ccond * (nTheta * nS + VOA * nThetaR * nSR), emergente: (M + 1) * Cemer * (nTheta * nS + VOA * nThetaR * nSR), partes, formas, total: base + partes + formas };
}

// M10.41: horas = c·ΣN / (3600·P), con c en segundos por corrida y P procesos en paralelo.
export function horas(c, N, P = 1) {
  return (c * N) / (3600 * P);
}

// Caso de M10.27 con las cifras del documento: malla de 18 + 6 celdas, 20 medidas y 50 juegos.
export const DISENO = { M: 20, Ccond: 18, Cemer: 6, nTheta: 50 };
