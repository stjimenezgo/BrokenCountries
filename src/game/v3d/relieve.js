// Relieve fijo del país (A1). Una sola fuente de alturas para la malla del terreno, la cámara, los lotes y el rayo de selección.
// INV: depende SOLO del mapa y de la calidad; nunca de w ni de qué baldosas están ocupadas.
// INV: alturaEn(x, z) devuelve exactamente lo que dibuja la malla (misma diagonal por celda; ver terreno.js).
// Coordenadas: baldosa (i, j) ocupa u ∈ [i, i+1] con u = x + MITAD; el centro de la baldosa es x = i − MEDIO.
// La rejilla es rectilínea y NO uniforme: S celdas por baldosa dentro del 0..N, 2 en las 2 baldosas de fuera más cercanas y 1 más lejos.
// NÚCLEO (regiones y vecino): superficie CONTINUA con pendiente acotada (|gx|+|gz| ≤ PEND). Cualquier baldosa puede ser un lote, así que el
// desnivel de la huella (0,88 u) queda en ≤ ~0,1 u sin escalones ni juntas por baldosa. La subida acumulada es amplia porque la cota se calcula
// como «el techo con esa pendiente desde las costas y los llanos lejanos» (campo macro, ver macro()), no baldosa por baldosa.
// FUERA del núcleo no hay lotes: ahí sí hay montaña de verdad (macizos con crestas, cañadas que siguen los ríos).
// TRAMPA: no volver a la terraza plana por baldosa: dejaba una rejilla visible (calle-rampa de 0,12 u) en toda la tierra sin lote.
import * as THREE from 'three';
import { hash, CAUCES, baldosasDe } from '../map.js';
import { MITAD, MEDIO, N, LOTE, lerp, clamp, suave } from './comun.js';

const MONTANA = new Set(['antioquia', 'andina', 'santanderes']);
const PEND = 0.1;                               // pendiente máxima del núcleo: la huella de un lote (0,88) varía ≤ 0,09 u (≤ 0,12 con el detalle)
const PEND_SIERRA = 0.3;                        // dentro de la cordillera, donde no hay lotes
const TECHO_MESETA = 0.86;                      // cota de las mesetas urbanas si la pendiente permite subir hasta ahí
const TOPE_CELDAS_ALTO = 246;                   // 2·246² + anillo ≈ 121 mil triángulos: tope de terreno en alto (hay holgura en el presupuesto de calidad.js)
const RC = 4;                                   // celdas por baldosa del campo macro
const DI = [1, -1, 0, 0], DJ = [0, 0, 1, -1];   // las 4 vecinas de una baldosa. TRAMPA: el orden cuenta (se suman en él)

// Las cuatro esquinas son hash() de map.js con la cuenta de la celda hecha una sola vez (pasar a la vecina es sumar su factor). INV: da lo mismo que llamar a hash cuatro veces:
// si cambia hash, cambia aquí.
const revuelto = (h) => { h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function vnoise(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), q = (xi * 374761393 + yi * 668265263 + (90 + s) * 2147483647) | 0;
  const a = revuelto(q), b = revuelto((q + 374761393) | 0), c = revuelto((q + 668265263) | 0), d = revuelto((q + 374761393 + 668265263) | 0);
  const ab = a + (b - a) * u;
  return ab + (c + (d - c) * u - ab) * v;
}
function ridged(x, y) {
  let f = 0, amp = 0.6, fr = 1;
  for (let o = 0; o < 4; o++) { const n = 1 - Math.abs(vnoise(x * fr, y * fr, o) * 2 - 1); f += n * n * amp; amp *= 0.5; fr *= 2.03; }
  return f;
}
function fbm(x, y, s = 0) { return 0.55 * vnoise(x, y, s) + 0.3 * vnoise(x * 2.1, y * 2.1, s + 1) + 0.15 * vnoise(x * 4.3, y * 4.3, s + 2); }

// Cauces: salen de CAUCES (map.js), que dice por qué baldosas pasa cada río. Aquí el camino se vuelve una curva: centros con un vaivén pequeño y dos
// pasadas de recorte de esquinas, en coordenadas de baldosa (u = columna, v = fila), de la fuente a la desembocadura.
// INV: la curva no se sale de sus baldosas (vaivén de 0,1 y el recorte va siempre por dentro): el lote de al lado no se moja.
// `ancho` es el ancho en la desembocadura; el cauce nace angosto y se ensancha con la distancia recorrida (ver distRio).
export const RIOS = CAUCES.map((r) => {
  let puntos = baldosasDe(r).map(([i, j]) => [i + 0.5 + 0.2 * (hash(i, j, 71) - 0.5), j + 0.5 + 0.2 * (hash(i, j, 72) - 0.5)]).concat(r.sigue);
  for (let k = 0; k < 2; k++) {
    const f = [puntos[0]];
    for (let q = 0; q < puntos.length - 1; q++) { const [a, b] = puntos[q], [c, d] = puntos[q + 1]; f.push([lerp(a, c, 0.25), lerp(b, d, 0.25)], [lerp(a, c, 0.75), lerp(b, d, 0.75)]); }
    puntos = [...f, puntos[puntos.length - 1]];
  }
  const cum = [0];
  for (let k = 0; k < puntos.length - 1; k++) cum.push(cum[k] + Math.hypot(puntos[k + 1][0] - puntos[k][0], puntos[k + 1][1] - puntos[k][1]));
  const us = puntos.map((q) => q[0]), vs = puntos.map((q) => q[1]);
  return { id: r.id, ancho: r.ancho, puntos, cum, largo: cum[cum.length - 1], caja: [Math.min(...us) - 3, Math.max(...us) + 3, Math.min(...vs) - 3, Math.max(...vs) + 3] };
});
// Los tramos de todos los ríos en fila, en el orden de RIOS y planos (se miran cientos de miles de veces): extremo, vector, largo², largo, recorrido al empezar,
// ancho en sus dos puntas (crece con el recorrido) y número de río.
const TR = 10, TRAMOS = Float64Array.from(RIOS.flatMap((r, n) => r.puntos.slice(1).flatMap(([bx, by], k) => {
  const [ax, ay] = r.puntos[k], dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy, ancho = (s) => r.ancho * (0.25 + 0.75 * Math.pow(s / r.largo, 0.9));
  return [ax, ay, dx, dy, L2, Math.sqrt(L2), r.cum[k], ancho(r.cum[k]), ancho(r.cum[k + 1]), n];
})));

// Cumbres con nieve de la cordillera [columna, fila, cuánto suben sobre la cresta, radio]: Sierra Nevada, Cocuy, Ruiz, Huila y los volcanes del sur.
// Por aquí la cordillera baja y deja pasar la carretera [columna, fila]: La Línea, entre el valle del Cauca y el del Magdalena.
const PASOS = [[17.5, 24.5]];
const NEVADOS = [[26.4, 5.2, 0.95, 1.5], [31.4, 18.4, 0.6, 1.4], [18.5, 22.4, 0.75, 1.1], [16.5, 29.4, 0.6, 1.1], [9.0, 34.3, 0.45, 1.0]];
// Macizos de FUERA del país (sin lotes): los Andes que siguen al noreste y al sur, y un macizo bajo al este. Varias crestas.
const MACIZOS = [
  { u: 36.4, v: 11.0, r: 2.6, amp: 1.2, sem: 71, satelites: [[2.6, -1.6, 0.62, 1.5], [5.0, -2.6, 0.5, 1.3], [-1.4, 1.6, 0.4, 1.2]] },
  { u: 9.6, v: 45.0, r: 2.6, amp: 1.2, sem: 83, satelites: [[1.4, 2.8, 0.6, 1.6], [2.2, 6.0, 0.5, 1.7], [-1.0, -2.0, 0.4, 1.3]] },
  { u: 50.0, v: 26.0, r: 3.0, amp: 0.6, sem: 97, satelites: [[1.0, 3.0, 0.5, 2.0], [-1.2, -3.2, 0.4, 1.8]] },
];

// TRAMPA: lo que recorre toda la rejilla va en una función por fila, no en un bucle suelto. crearRelieve corre una sola vez: el motor solo acelera un bucle suelto compilando
// la función que lo contiene, y esta es tan grande que el código rápido llegaba cuando el bucle ya había terminado. Una función corta que se llama por fila sí alcanza.
export function crearRelieve(map, CAL, { marco = 'abierto' } = {}) {
  const abierto = marco !== 'maqueta';
  const dominio = abierto ? { i0: -12, j0: -12, i1: N + 12, j1: N + 12 } : { i0: 0, j0: 0, i1: N, j1: N };
  const { i0, j0, i1, j1 } = dominio, DW = i1 - i0, DH = j1 - j0;

  // Subdivisión: S celdas por baldosa dentro del mapa; en alto baja a lo que quepa en el tope de triángulos.
  const celdasFuera = (Sin) => (abierto ? 2 * (2 * Math.min(2, Sin) + (DW - N) / 2 - 2) : 0);
  let S = Math.max(1, CAL.subdiv | 0);
  if (CAL.nivel === 'alto') while (S > 3 && N * S + celdasFuera(S) > TOPE_CELDAS_ALTO) S--;
  const cuentaTile = (i) => {
    if (i >= 0 && i < N) return S;
    const d = i < 0 ? -i : i - N + 1;
    return d <= 2 ? Math.min(2, S) : 1;
  };
  const tk = (i, j) => (j - j0) * DW + (i - i0);

  // ---- clase de cada baldosa del dominio: 'mar' | 'fuera' | id de región.
  // Más allá del 0..N: al norte siempre mar; a los otros lados, la tierra de fuera continúa donde el borde es tierra (al occidente, Centroamérica).
  const tipo = (i, j) => {
    const t = map.at(i, j);
    if (t) return t.water ? 'mar' : (t.region ?? 'fuera');
    if (j < 0) return 'mar';
    const b = map.at(clamp(i, 0, N - 1), Math.min(j, N - 1));
    return b.water ? 'mar' : 'fuera';
  };
  const K = new Array(DW * DH);
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) K[tk(i, j)] = tipo(i, j);
  const claseDe = (i, j) => K[tk(clamp(i, i0, i1 - 1), clamp(j, j0, j1 - 1))];

  // Baldosas sin lotes dentro de una región: la cordillera (montaña de verdad) y los ríos (valle).
  const esSierra = (i, j) => !!map.at(i, j)?.sierra, esRio = (i, j) => !!map.at(i, j)?.rio;

  // ---- mesetas (fijas): el ~45 % más cercano a la capital de cada región de montaña, ordenado por map.byRegion
  const mesetas = new Set();
  for (const r of MONTANA) { const l = map.byRegion[r]; for (let k = 0; k < Math.ceil(l.length * 0.45); k++) mesetas.add(l[k].idx); }
  // Un hueco de montaña rodeado de meseta (≥ 3 de 4 vecinas) también es meseta.
  for (let vuelta = 0; vuelta < 2; vuelta++) for (const r of MONTANA) for (const t of map.byRegion[r]) {
    if (mesetas.has(t.idx)) continue;
    let n = 0;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const v = map.at(t.i + a, t.j + b); if (v && mesetas.has(v.idx)) n++; }
    if (n >= 3) mesetas.add(t.idx);
  }
  const esMeseta = (i, j) => { const t = map.at(i, j); return !!t && mesetas.has(t.idx); };

  // ---- campos por baldosa (mar y orilla)
  const T = new Float32Array(DW * DH), Tierra = new Float32Array(DW * DH);
  const dT = new Float32Array(DW * DH).fill(99);
  const bfs = (d) => {
    const cola = [];
    for (let k = 0; k < d.length; k++) if (d[k] === 0) cola.push(k);
    for (let q = 0; q < cola.length; q++) {
      const k = cola[q], i = k % DW, j = (k / DW) | 0;
      for (let n = 0; n < 4; n++) {
        const ii = i + DI[n], jj = j + DJ[n];
        if (ii < 0 || jj < 0 || ii >= DW || jj >= DH) continue;
        const kk = jj * DW + ii;
        if (d[kk] > d[k] + 1) { d[kk] = d[k] + 1; cola.push(kk); }
      }
    }
  };
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { const k = tk(i, j); if (K[k] !== 'mar') dT[k] = 0; }
  bfs(dT);
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
    const k = tk(i, j), c = K[k];
    Tierra[k] = c === 'mar' ? 0 : 1;
    T[k] = c === 'mar' ? Math.max(-0.62, -0.1 - 0.15 * (dT[k] - 1)) : 0.05;      // en tierra solo la orilla: la cota de tierra la da el campo macro
  }
  // El fondo del mar baja en rampa continua: se promedia entre baldosas de mar (3 pasadas) para que no haya escalones por baldosa.
  const alisaFondo = () => {
    const copia = T.slice();
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
      const k = tk(i, j);
      if (K[k] !== 'mar') continue;
      let sum = copia[k] * 2, w = 2;
      for (let n = 0; n < 4; n++) {
        const ii = i + DI[n], jj = j + DJ[n];
        if (ii < i0 || jj < j0 || ii >= i1 || jj >= j1 || K[tk(ii, jj)] !== 'mar') continue;
        sum += copia[tk(ii, jj)]; w++;
      }
      T[k] = sum / w;
    }
  };
  for (let pasada = 0; pasada < 3; pasada++) alisaFondo();
  // Mezcla bilineal con remate: llano en el centro de la baldosa y talud entre baldosas (k = mitad del ancho del talud).
  const muestra = (arr, u, v, k) => {
    const x = u - 0.5, y = v - 0.5, bi = Math.floor(x), bj = Math.floor(y);
    const tx = suave(0.5 - k, 0.5 + k, x - bi), ty = suave(0.5 - k, 0.5 + k, y - bj);
    const a = clamp(bi - i0, 0, DW - 1), b = clamp(bi + 1 - i0, 0, DW - 1), f = clamp(bj - j0, 0, DH - 1) * DW, g = clamp(bj + 1 - j0, 0, DH - 1) * DW;
    return lerp(lerp(arr[f + a], arr[f + b], tx), lerp(arr[g + a], arr[g + b], tx), ty);
  };

  const LIBRE = 1e-9;                                          // holgura de los descartes de macizos y ríos: tapa de sobra el redondeo

  // ---- la cordillera del núcleo y los macizos de fuera
  // Cuánto se mete (u, v) dentro de la cordillera: 0 en el borde de la baldosa y fuera, hasta 1 adentro. Distancia exacta a la baldosa sin cordillera más cercana.
  const adentro = (u, v) => {
    const i = Math.floor(u), j = Math.floor(v);
    if (!esSierra(i, j)) return 0;
    let d = 1;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if ((a || b) && !esSierra(i + a, j + b)) {
      const du = a < 0 ? u - i : a > 0 ? i + 1 - u : 0, dv = b < 0 ? v - j : b > 0 ? j + 1 - v : 0;
      d = Math.min(d, Math.hypot(du, dv));
    }
    return d;
  };
  // Alto de la montaña sobre el suelo: ladera desde el borde, cresta con picos y cañadas, y los nevados encima.
  // INV: vale 0 en el borde de la baldosa de cordillera: el lote vecino conserva su pendiente.
  const sierraEn = (u, v) => {
    const d = adentro(u, v);
    if (d <= 0) return 0;
    let alto = 0.55 + 0.45 * vnoise(u * 0.7, v * 0.7, 31) + 0.75 * (ridged(u * 1.15 + 3, v * 1.15) - 0.55);
    for (const [a, b, h, r] of NEVADOS) { const q = Math.hypot(u - a, v - b) / r; if (q < 2) alto += h * Math.exp(-1.6 * q * q); }
    for (const [a, b] of PASOS) alto *= 1 - 0.85 * Math.exp(-(((u - a) ** 2 + (v - b) ** 2) / 0.3));
    return Math.max(0.12, alto) * (1 - Math.exp(-3 * d)) * suave(0, 0.18, d);
  };
  // Un macizo: cumbre principal y satélites [du, dv, fracción de amplitud, fracción de radio]; la cresta es ruido en cresta (varias aristas), no un cono.
  // `hasta2`: cuadrado de la distancia a la que ya terminaron la cumbre y todos sus satélites (2,4 radios cada uno); casi toda la tierra de fuera queda más lejos.
  const macizos = MACIZOS.map((m) => ({ ...m, hasta2: Math.max(2.4 * m.r, ...m.satelites.map(([du, dv, , fr]) => Math.hypot(du, dv) + 2.4 * m.r * fr * 0.62)) ** 2 + LIBRE }));
  const macizo = (m, u, v) => {
    if ((u - m.u) ** 2 + (v - m.v) ** 2 > m.hasta2) return 0;
    const pico = (cu, cv, amp, r, sem) => {
      const d = Math.hypot(u - cu, v - cv) / r;
      if (d > 2.4) return 0;
      const a = Math.atan2(v - cv, u - cu);
      const aristas = 0.78 + 0.34 * Math.sin(a * 3 + sem) * Math.exp(-d * 0.6) + 0.2 * (ridged(u * 0.7 + sem, v * 0.7) - 0.45);
      return amp * Math.exp(-1.2 * d * d) * aristas;
    };
    let h = pico(m.u, m.v, m.amp, m.r, m.sem);
    for (const [du, dv, fa, fr] of m.satelites) h += pico(m.u + du, m.v + dv, m.amp * fa, m.r * fr * 0.62, m.sem + du * 7);
    return h;
  };
  const celdaEn = (u) => 1 / cuentaTile(Math.floor(u));      // tamaño de celda de la rejilla en esa baldosa
  // Distancia al cauce más cercano. Ancho = f(distancia recorrida desde la fuente): nace angosto y se ensancha hacia la desembocadura.
  // El cauce que gana es el de menor (distancia − ancho); en un empate, el primero de TRAMOS. Medir todos los tramos en cada vértice era la mitad de crearRelieve.
  // INV: los dos descartes (por baldosa y por punto) solo quitan tramos que no pueden ganar: el ancho de un tramo queda entre el de sus dos puntas y nunca bajo 0,6 celdas.
  const distTramo = (p, u, v) => {
    const x = u - TRAMOS[p], y = v - TRAMOS[p + 1], dx = TRAMOS[p + 2], dy = TRAMOS[p + 3], t = clamp((x * dx + y * dy) / TRAMOS[p + 4]), a = x - dx * t, b = y - dy * t;
    return Math.sqrt(a * a + b * b);
  };
  const cota = new Float64Array(TRAMOS.length / TR), todos = Array.from(cota, (_, k) => k * TR), porBloque = [], porBaldosa = [];
  // De `lista` (posiciones en TRAMOS), los que pueden ganar en algún punto del cuadrado de centro (x, y) y medio lado m, en el mismo orden. El ancho mínimo está entre piso0 y piso1.
  const quedan = (lista, x, y, m, piso0, piso1) => {
    const l = [], R = m * Math.SQRT2;
    let tope = Infinity;
    for (let k = 0; k < lista.length; k++) {
      const p = lista[k], c = RIOS[TRAMOS[p + 9]].caja;
      if (x + m <= c[0] || x - m >= c[1] || y + m <= c[2] || y - m >= c[3]) continue;
      const d = distTramo(p, x, y);
      cota[l.length] = d - R - Math.max(TRAMOS[p + 8], piso1);
      l.push(p);
      if (x - m > c[0] && x + m < c[1] && y - m > c[2] && y + m < c[3]) tope = Math.min(tope, d + R - Math.max(TRAMOS[p + 7], piso0));   // solo pone tope el río que cuenta en todo el cuadrado
    }
    return l.filter((p, k) => cota[k] <= tope + LIBRE);
  };
  // Los de la baldosa (i, j) salen de los de su bloque de 4×4. `piso` es el ancho mínimo en esa baldosa.
  const tramosDe = (i, j, piso) => {
    const kk = (j - j0) * (DW + 1) + (i - i0);                 // +1: el último vértice de la rejilla cae en i1, ya fuera del dominio
    if (porBaldosa[kk]) return porBaldosa[kk];
    const bi = (i - i0) >> 2, bj = (j - j0) >> 2, bk = bj * (DW + 1) + bi;
    const bloque = (porBloque[bk] ??= quedan(todos, i0 + 4 * bi + 2, j0 + 4 * bj + 2, 2, 0, 0.6));
    return (porBaldosa[kk] = quedan(bloque, i + 0.5, j + 0.5, 0.5, piso, piso));
  };
  const _rio = { u: NaN, v: NaN, d: 9, w: 0, s: 0 };           // TRAMPA: es siempre el mismo objeto; el vértice que pregunta dos veces (fueraEn y tallarCauce) no se vuelve a medir
  const distRio = (u, v) => {
    if (_rio.u === u && _rio.v === v) return _rio;
    _rio.u = u; _rio.v = v; _rio.d = 9; _rio.w = 0; _rio.s = 0;
    const piso = 0.6 * Math.max(celdaEn(u), celdaEn(v)), l = tramosDe(Math.floor(u), Math.floor(v), piso);
    let tope = Infinity;
    for (let k = 0; k < l.length; k++) {
      const p = l[k], c = RIOS[TRAMOS[p + 9]].caja;
      cota[k] = Infinity;
      if (!(u > c[0] && u < c[1] && v > c[2] && v < c[3])) continue;
      const d = distTramo(p, u, v);
      cota[k] = d - Math.max(TRAMOS[p + 8], piso);
      tope = Math.min(tope, d - Math.max(TRAMOS[p + 7], piso));
    }
    if (tope === Infinity) return _rio;
    const lejos = suave(N, N + 8, Math.max(u, v)), mean = (0.18 + 0.35 * lejos) * (vnoise(u * 0.55, v * 0.55, 5) - 0.5) + 0.05 * Math.sin(u * 5.3 + v * 3.1);
    for (let k = 0; k < l.length; k++) if (cota[k] <= tope + LIBRE) {
      const p = l[k], r = RIOS[TRAMOS[p + 9]], ax = TRAMOS[p], ay = TRAMOS[p + 1], dx = TRAMOS[p + 2], dy = TRAMOS[p + 3];
      const t = clamp(((u - ax) * dx + (v - ay) * dy) / TRAMOS[p + 4]);
      const s = TRAMOS[p + 6] + t * TRAMOS[p + 5], fr = s / r.largo;
      const w = Math.max(r.ancho * (0.25 + 0.75 * Math.pow(fr, 0.9)), piso);
      const d = Math.hypot(u - ax - dx * t, v - ay - dy * t) + mean;
      if (d - w < _rio.d - _rio.w) { _rio.d = d; _rio.w = w; _rio.s = s; }
    }
    return _rio;
  };

  // ---- campo macro del núcleo, en una rejilla fina uniforme (RC celdas por baldosa).
  // 1) Cotas máximas (techos): mesetas y crestas de montaña, topes bajos para el resto. 2) Cada celda no puede estar más alta que (techo vecino
  // + PEND · distancia), y las costas y los llanos lejanos son techos bajos: así la cordillera SUBE de forma continua hasta donde alcanza la pendiente.
  // 3) Se suaviza (un promedio conserva la cota de pendiente) y se rellena un par de baldosas hacia fuera para que la mezcla con fuera sea continua.
  const CW = DW * RC, CH = DH * RC, cu = (a) => i0 + (a + 0.5) / RC, cv = (b) => j0 + (b + 0.5) / RC;
  const valida = new Uint8Array(CW * CH), techoC = new Float32Array(CW * CH).fill(1e9);
  const distMont = (() => {                                   // baldosas hasta la montaña más cercana (BFS de 4 vecinas sobre baldosas)
    const d = new Float32Array(DW * DH).fill(99);
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) if (MONTANA.has(K[tk(i, j)])) d[tk(i, j)] = 0;
    bfs(d);
    return d;
  })();
  // Columnas y filas de celdas del 0..N: fuera de ahí no hay regiones y `valida` es 0.
  const A0 = -i0 * RC, A1 = A0 + N * RC, B0 = -j0 * RC, B1 = B0 + N * RC;
  const filaDeTechos = (b) => { for (let a = A0; a < A1; a++) {
    const u = cu(a), v = cv(b), i = Math.floor(u), j = Math.floor(v), k = tk(i, j), c = K[k];
    if (c === 'mar' || c === 'fuera') continue;
    const q = b * CW + a;
    valida[q] = 1;
    // Costa: tierra a menos de 1,1 baldosa del mar o de la tierra de fuera es un techo bajo (las costas y las fronteras no suben).
    let costa = false;
    for (let dj = -1; dj <= 1 && !costa; dj++) for (let di = -1; di <= 1; di++) {
      const cc = claseDe(i + di, j + dj);
      if ((cc === 'mar' || cc === 'fuera') && Math.hypot(u - (i + di + 0.5), v - (j + dj + 0.5)) < 1.12) { costa = true; break; }
    }
    let techo = 1e9;
    if (esRio(i, j)) techo = 0.03;                             // valle: sin este techo el cauce quedaría en alto y no se vería el agua
    else if (MONTANA.has(c)) techo = esMeseta(i, j) ? TECHO_MESETA : 0.7;
    else if (c === 'vecino') techo = 0.2;
    else if (c === 'pacifico') techo = 0.6;
    else if (c === 'caribe') techo = 0.3;
    else techo = distMont[k] >= 5 ? 0.06 : 0.42;             // llanos: planos lejos de la cordillera y piedemonte cerca
    if (costa) techo = Math.min(techo, 0.06);
    techoC[q] = techo;
  } };
  for (let b = B0; b < B1; b++) filaDeTechos(b);
  {
    // Dentro de la cordillera no hay lotes: ahí el suelo puede subir más rápido y la meseta de un lado queda más alta que el valle del otro.
    const F = techoC, paso = new Float32Array(CW * CH);
    for (let b = B0; b < B1; b++) for (let a = A0; a < A1; a++) paso[b * CW + a] = (esSierra(Math.floor(cu(a)), Math.floor(cv(b))) ? PEND_SIERRA : PEND) / RC;
    const rel = (q, nb) => { if (valida[nb] && F[nb] + paso[q] < F[q]) F[q] = F[nb] + paso[q]; };
    const ida = (b) => {
      for (let a = A0; a < A1; a++) {
        const q = b * CW + a; if (!valida[q]) continue;
        if (a > 0) rel(q, q - 1);
        if (b > 0) { rel(q, q - CW); if (a > 0) rel(q, q - CW - 1); if (a < CW - 1) rel(q, q - CW + 1); }
      }
    };
    const vuelta = (b) => {
      for (let a = A1 - 1; a >= A0; a--) {
        const q = b * CW + a; if (!valida[q]) continue;
        if (a < CW - 1) rel(q, q + 1);
        if (b < CH - 1) { rel(q, q + CW); if (a < CW - 1) rel(q, q + CW + 1); if (a > 0) rel(q, q + CW - 1); }
      }
    };
    for (let ronda = 0; ronda < 2; ronda++) { for (let b = B0; b < B1; b++) ida(b); for (let b = B1 - 1; b >= B0; b--) vuelta(b); }
  }
  // Suavizado: promedio de caja separable (radio r celdas) solo sobre las celdas de `vale`, que están todas en las columnas a0..a1 y las filas b0..b1. 3 pasadas.
  // La suma es corrida (entra una celda, sale otra). INV: da lo mismo, bit a bit, que sumar la ventana entera: son float32 de 0 o ≥ ~0,001 y ≤ ~1, y esa suma es exacta en doble precisión.
  const caja = (F, r, vale, a0, a1, b0, b1) => {
    const Tm = new Float32Array(F.length), S = new Float64Array(CW), C = new Int32Array(CW);
    const aLoAncho = (b) => {
      const f = b * CW;
      let s = 0, n = 0;
      for (let a = a0 - r; a < a1; a++) {
        const e = a + r, x = a - r - 1;
        if (e < a1 && vale[f + e]) { s += F[f + e]; n++; }
        if (x >= a0 && vale[f + x]) { s -= F[f + x]; n--; }
        if (a >= a0 && vale[f + a]) Tm[f + a] = s / n;
      }
    };
    const aLoAlto = (b) => {
      const e = b + r, x = b - r - 1;
      if (e < b1) for (let a = a0, q = e * CW + a0; a < a1; a++, q++) if (vale[q]) { S[a] += Tm[q]; C[a]++; }
      if (x >= b0) for (let a = a0, q = x * CW + a0; a < a1; a++, q++) if (vale[q]) { S[a] -= Tm[q]; C[a]--; }
      if (b >= b0) for (let a = a0, q = b * CW + a0; a < a1; a++, q++) if (vale[q]) F[q] = S[a] / C[a];
    };
    for (let b = b0; b < b1; b++) aLoAncho(b);
    for (let b = b0 - r; b < b1; b++) aLoAlto(b);
  };
  for (let p = 0; p < 3; p++) caja(techoC, 3, valida, A0, A1, B0, B1);
  // Relleno hacia fuera (celdas no válidas) con el promedio de las vecinas ya rellenas, y distancia (u) al núcleo por chamfer.
  const macroF = techoC, distN = new Float32Array(CW * CH);
  (() => {
    const lleno = valida.slice();                              // 0 = vacía, 1 = llena, 2 = se llena en la vuelta que viene
    for (let q = 0; q < macroF.length; q++) if (!valida[q]) macroF[q] = 0;
    // Cada vuelta mira solo el borde: las vacías que tocan una llena en la vuelta anterior. INV: en la misma vuelta no se leen entre ellas (siguen en 2 hasta que termina).
    let borde = [];
    const vecinas = (q) => { const a = q % CW; if (a < CW - 1) apunta(q + 1); if (a > 0) apunta(q - 1); if (q < CW * (CH - 1)) apunta(q + CW); if (q >= CW) apunta(q - CW); };
    const apunta = (q) => { if (!lleno[q]) { lleno[q] = 2; borde.push(q); } };
    for (let q = 0; q < lleno.length; q++) if (valida[q]) vecinas(q);
    for (let it = 0; it < 6 * RC; it++) {
      for (const q of borde) {
        const a = q % CW;
        let s = 0, n = 0;
        if (a < CW - 1 && lleno[q + 1] === 1) { s += macroF[q + 1]; n++; }
        if (a > 0 && lleno[q - 1] === 1) { s += macroF[q - 1]; n++; }
        if (q < CW * (CH - 1) && lleno[q + CW] === 1) { s += macroF[q + CW]; n++; }
        if (q >= CW && lleno[q - CW] === 1) { s += macroF[q - CW]; n++; }
        macroF[q] = s / n;
      }
      const ya = borde; borde = [];
      for (const q of ya) lleno[q] = 1;
      for (const q of ya) vecinas(q);
    }
  })();
  {
    const w1 = 1 / RC, w2 = Math.SQRT2 / RC;
    for (let q = 0; q < distN.length; q++) distN[q] = valida[q] ? 0 : 99;
    const rel = (q, nb, w) => { if (distN[nb] + w < distN[q]) distN[q] = distN[nb] + w; };
    const ida = (b) => { for (let a = 0; a < CW; a++) {
      const q = b * CW + a;
      if (a > 0) rel(q, q - 1, w1);
      if (b > 0) { rel(q, q - CW, w1); if (a > 0) rel(q, q - CW - 1, w2); if (a < CW - 1) rel(q, q - CW + 1, w2); }
    } };
    const vuelta = (b) => { for (let a = CW - 1; a >= 0; a--) {
      const q = b * CW + a;
      if (a < CW - 1) rel(q, q + 1, w1);
      if (b < CH - 1) { rel(q, q + CW, w1); if (a < CW - 1) rel(q, q + CW + 1, w2); if (a > 0) rel(q, q + CW - 1, w2); }
    } };
    for (let b = 0; b < CH; b++) ida(b);
    for (let b = CH - 1; b >= 0; b--) vuelta(b);
  }
  const muestraC = (F, u, v) => {
    const x = clamp((u - i0) * RC - 0.5, 0, CW - 1.001), y = clamp((v - j0) * RC - 0.5, 0, CH - 1.001), a = Math.floor(x), b = Math.floor(y), fx = x - a, fy = y - b, q = b * CW + a;
    return lerp(lerp(F[q], F[q + 1], fx), lerp(F[q + CW], F[q + CW + 1], fx), fy);
  };
  const macro = (u, v) => muestraC(macroF, u, v);
  // Máscara de tierra suavizada (promedio de caja, 2 pasadas): redondea las esquinas de la costa en diagonal (dientes de sierra de 1 baldosa).
  // Solo AGREGA tierra en las esquinas cóncavas (se combina con el máximo con la máscara seca): la huella de un lote costero nunca se moja.
  const tierraC = new Float32Array(CW * CH), todas = new Uint8Array(CW * CH).fill(1);
  const filaDeTierra = (b) => { const f = ((b / RC) | 0) * DW; for (let a = 0; a < CW; a++) tierraC[b * CW + a] = Tierra[f + ((a / RC) | 0)]; };
  for (let b = 0; b < CH; b++) filaDeTierra(b);
  for (let pasada = 0; pasada < 2; pasada++) caja(tierraC, 2, todas, 0, CW, 0, CH);
  const distNucleo = (u, v) => muestraC(distN, u, v);

  // Amplitud del detalle por clase de baldosa (lomas muy bajas: la pendiente del detalle suma a la del macro).
  const Ad = new Float32Array(DW * DH);
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
    const c = K[tk(i, j)];
    Ad[tk(i, j)] = MONTANA.has(c) ? 0.05 : c === 'pacifico' ? 0.04 : c === 'vecino' ? 0.05 : c === 'caribe' ? 0.02 : c === 'mar' || c === 'fuera' ? 0 : 0.018;
  }
  const nucleoEn = (u, v) => {
    const a = muestra(Ad, u, v, 0.4);
    return macro(u, v) + a * (1.6 * (fbm(u * 0.3, v * 0.3, 41) - 0.5) + 0.7 * (vnoise(u * 0.8, v * 0.8, 7) - 0.5));
  };
  // Tierra de fuera: lomas anchas y mesas bajas, macizos con crestas, y cañadas que continúan los ríos. Más relieve cuanto más lejos del país.
  const fueraEn = (u, v, dn) => {
    const lejos = suave(0.5, 6, dn);
    let h = 0.07 + (0.2 * (fbm(u * 0.17, v * 0.17, 51) - 0.42) + 0.12 * (ridged(u * 0.42, v * 0.42) - 0.32)) * (0.45 + 0.55 * lejos);
    h += 0.035 * (vnoise(u * 1.3, v * 1.3, 53) - 0.5) * lejos;
    const mz = suave(0.8, 2.6, dn);
    if (mz > 0) { let m = 0; for (const z of macizos) m += macizo(z, u, v); h += m * mz; }
    const dr = distRio(u, v);
    h -= 0.15 * Math.exp(-((dr.d / (0.9 + 0.7 * dr.w * 4)) ** 2)) * suave(0.4, 2.5, dn) * (1 - suave(0.35, 0.8, h - 0.1));   // cañada del cauce (no en las cumbres)
    return Math.max(h, 0.04);
  };

  const campoBase = (u, v) => {
    // warp suave de la costa: orillas orgánicas sin mover lo que está a más de 0,6 baldosas de ella
    // INV: el desvío es ≤ 0,04 u: la orilla nunca entra en la huella de un lote (0,06 u desde el borde de baldosa).
    const uw = u + 0.08 * (vnoise(u * 1.7, v * 1.7, 21) - 0.5), vw = v + 0.08 * (vnoise(u * 1.7 + 9, v * 1.7, 22) - 0.5);
    let h = muestra(T, uw, vw, 0.3);
    // Costa orgánica: la tierra se adelanta hasta ~0,27 u hacia el mar; el borde seco (k = 0,08, +0,28 de sesgo hacia el mar) deja entera la huella
    // de los lotes costeros, también en las esquinas convexas (en la diagonal el peso de la baldosa cae al producto de los dos ejes).
    const cm = Math.min(1, Math.max(muestra(Tierra, uw, vw, 0.08) + 0.28, muestraC(tierraC, uw, vw) + 0.1)), banda = 1 - Math.abs(2 * cm - 1);
    if (banda > 0) h += 0.1 * banda * Math.pow(vnoise(u * 0.9, v * 0.9, 61) * (0.5 + 0.5 * vnoise(u * 2.7, v * 2.7, 62)), 0.8) * 1.6;
    const tierra = suave(0.4, 0.62, cm);
    if (tierra > 0) {
      const dn = distNucleo(u, v), wf = suave(0.8, 3.4, dn);
      let t = nucleoEn(u, v) + sierraEn(u, v);
      if (wf > 0) t = lerp(t, fueraEn(u, v, dn), wf);
      h = lerp(h, t, tierra);
      h = Math.max(h, lerp(h, 0.04, tierra));      // sin hoyos bajo el nivel del mar tierra adentro (se verían como cráteres secos)
    }
    return h;
  };
  // Cauces: no se talla en montaña (los ríos nacen al pie) ni en el mar. El cauce es continuo (la vega aplana las lomas cercanas y el lecho baja a
  // −0,045 en el núcleo y −0,09 fuera). Nace angosto: la fuerza del tallado sube con la distancia desde la fuente.
  // Tamaño de celda que se ensancha poco a poco hacia el oriente y el sur: el cauce crece sin escalón donde cambia la resolución. Siempre >= la celda real.
  const celdaSuave = (u, v) => {
    const loc = Math.max(celdaEn(u), celdaEn(v)), d = Math.max(u - N, v - N);
    const c = d < -1 ? loc : d < 0 ? lerp(loc, 0.5, d + 1) : d < 2 ? lerp(0.5, 1, d / 2) : 1;
    return Math.max(c, loc);
  };
  // Baldosas en las que algún punto puede quedar a menos de ro + 3w del cauce (ver tallarCauce): en las demás no se mide nada.
  // INV: `alcance` no se queda corto: ro + 3w ≤ 4w + 1,27c y el vaivén de distRio (mean) no pasa de 0,315. `c` llega a 1 en el borde oriental y en el sur; más adentro es la celda.
  const conCauce = new Uint8Array((DW + 1) * (DH + 1));
  (() => {
    const alcance = (ancho, c) => 4 * Math.max(ancho, 0.6 * c) + 1.27 * c + 0.316;
    for (let p = 0; p < TRAMOS.length; p += TR) {
      const x0 = Math.min(TRAMOS[p], TRAMOS[p] + TRAMOS[p + 2]), x1 = Math.max(TRAMOS[p], TRAMOS[p] + TRAMOS[p + 2]), y0 = Math.min(TRAMOS[p + 1], TRAMOS[p + 1] + TRAMOS[p + 3]), y1 = Math.max(TRAMOS[p + 1], TRAMOS[p + 1] + TRAMOS[p + 3]);
      const fuera = alcance(TRAMOS[p + 8], 1), cerca = alcance(TRAMOS[p + 8], 1 / S);
      for (let j = Math.max(j0, Math.floor(y0 - fuera)); j <= Math.min(j1, y1 + fuera); j++) for (let i = Math.max(i0, Math.floor(x0 - fuera)); i <= Math.min(i1, x1 + fuera); i++) {
        const al = i >= 0 && j >= 0 && i < N - 1 && j < N - 1 ? cerca : fuera;
        if (i + 1 >= x0 - al && i <= x1 + al && j + 1 >= y0 - al && j <= y1 + al) conCauce[(j - j0) * (DW + 1) + (i - i0)] = 1;
      }
    }
  })();
  const tallarCauce = (h, u, v) => {
    if (h <= -0.05 || !conCauce[(Math.floor(v) - j0) * (DW + 1) + (Math.floor(u) - i0)]) return h;
    const dr = distRio(u, v), c = celdaSuave(u, v), nace = suave(0, 1.6, dr.s);
    const rf = Math.max(dr.w * 0.4, 0.72 * c), ro = rf + Math.max(dr.w * 0.6, 0.55 * c);   // lecho pleno >= 0,72 celda: la traza queda bajo el agua entre vértices
    if (dr.d >= ro + dr.w * 3) return h;
    const baja0 = (1 - suave(0.3, 0.5, h)) * (0.35 + 0.65 * nace);
    h = lerp(h, Math.min(h, 0.075), (1 - suave(ro, ro + dr.w * 3, dr.d)) * baja0);
    if (dr.d >= ro) return h;
    const baja = (1 - suave(0.3, 0.55, h)) * nace;
    const lecho = -0.045 - 0.045 * suave(-1, 2, Math.max(u - N, v - N, -u, -v));
    return lerp(h, Math.min(h, lecho), (1 - suave(rf, ro, dr.d)) * baja);
  };
  // INV: en el núcleo el cauce (vega y lecho) no baja más de 0,11 u bajo la cota original: un lote ribereño no queda a más de 0,12 u del fondo.
  // Por eso el agua solo se ve donde el terreno ya es bajo (≤ ~0,11): el río nace al pie de la cordillera, como un valle sin agua antes.
  const tallarRio = (h, u, v) => Math.max(tallarCauce(h, u, v), h - 0.11 - 0.5 * suave(-1, 2, Math.max(u - N, v - N, -u, -v)));

  // ---- rejilla rectilínea (mismas coordenadas en x y en z): S celdas por baldosa dentro del 0..N, 2 y 1 fuera.
  const us = [], inicio = [];                                  // inicio[i − i0] = primer vértice de la baldosa i
  for (let i = i0; i < i1; i++) { const n = cuentaTile(i); inicio.push(us.length); for (let k = 0; k < n; k++) us.push(i + k / n); }
  us.push(i1);
  const G = us.length;                                        // vértices por lado
  const U = Float64Array.from(us);                             // búsqueda en doble precisión
  const xs = Float32Array.from(us, (u) => u - MITAD);
  const H = new Float32Array(G * G), Hs = new Float32Array(G * G);   // Hs = sin ríos: la costa es solo la del mar
  // INV: ningún vértice de una baldosa del núcleo (borde incluido) queda bajo la orilla: la huella de un lote costero nunca se moja. El mar empieza en el
  // primer vértice fuera de la baldosa. (La interpolación de las esquinas convexas en diagonal dejaba el vértice de la esquina bajo el agua.)
  const esTierraNucleo = (i, j) => { const c = K[tk(clamp(i, i0, i1 - 1), clamp(j, j0, j1 - 1))]; return c !== 'mar' && c !== 'fuera'; };
  const pisoOrilla = (u, v) => {
    const a = Math.floor(u), b = Math.floor(v), ea = Number.isInteger(u), eb = Number.isInteger(v);
    return esTierraNucleo(a, b) || (ea && esTierraNucleo(a - 1, b)) || (eb && esTierraNucleo(a, b - 1)) || (ea && eb && esTierraNucleo(a - 1, b - 1));
  };
  const filaDeVertices = (gj) => { for (let gi = 0; gi < G; gi++) {
    let h0 = campoBase(us[gi], us[gj]);
    if (h0 < 0.035 && pisoOrilla(us[gi], us[gj])) h0 = 0.035;
    Hs[gj * G + gi] = h0; H[gj * G + gi] = tallarRio(h0, us[gi], us[gj]);
  } };
  for (let gj = 0; gj < G; gj++) filaDeVertices(gj);
  // Diagonal por celda: 1 = a–d, 0 = b–c (la que menos rompe las crestas). El terreno usa la misma.
  const diag = new Uint8Array((G - 1) * (G - 1));
  const filaDeDiagonales = (gj) => { for (let gi = 0; gi < G - 1; gi++) {
    const a = H[gj * G + gi], b = H[gj * G + gi + 1], c = H[(gj + 1) * G + gi], d = H[(gj + 1) * G + gi + 1];
    diag[gj * (G - 1) + gi] = Math.abs(a - d) < Math.abs(b - c) ? 1 : 0;
  } };
  for (let gj = 0; gj < G - 1; gj++) filaDeDiagonales(gj);
  // Celda que contiene a u (ya recortado por dentro): la última con U[lo] <= u. Sale de la baldosa y se corrige si el redondeo cayó en la vecina.
  // Sin objetos ni búsqueda binaria: pasa por aquí cada alturaEn de todos los módulos.
  const dentro = (p) => clamp(p, U[0], U[G - 1] - 1e-6);
  const celda = (u) => {
    const i = Math.floor(u);
    let lo = inicio[i - i0] + Math.floor((u - i) * cuentaTile(i));
    while (U[lo] > u) lo--;
    while (U[lo + 1] <= u) lo++;
    return lo;
  };
  // Altura y gradiente (dy/dx, dy/dz) por el plano del triángulo. Fuera de la rejilla se repite el borde (el anillo es plano).
  const evaluar = (x, z, out) => {
    const u = dentro(x + MITAD), v = dentro(z + MITAD), gi = celda(u), gj = celda(v);
    const dx = U[gi + 1] - U[gi], dz = U[gj + 1] - U[gj], fx = (u - U[gi]) / dx, fz = (v - U[gj]) / dz;
    const k = gj * G + gi;
    const Ha = H[k], Hb = H[k + 1], Hc = H[k + G], Hd = H[k + G + 1];
    let h, sx, sz;
    if (diag[gj * (G - 1) + gi]) {
      if (fz >= fx) { h = Ha + (Hd - Hc) * fx + (Hc - Ha) * fz; sx = Hd - Hc; sz = Hc - Ha; }
      else { h = Ha + (Hb - Ha) * fx + (Hd - Hb) * fz; sx = Hb - Ha; sz = Hd - Hb; }
    } else if (fx + fz <= 1) { h = Ha + (Hb - Ha) * fx + (Hc - Ha) * fz; sx = Hb - Ha; sz = Hc - Ha; }
    else { h = Hd + (Hc - Hd) * (1 - fx) + (Hb - Hd) * (1 - fz); sx = Hd - Hc; sz = Hd - Hb; }
    if (out) { out.x = sx / dx; out.y = sz / dz; }
    return h;
  };
  const alturaEn = (x, z) => evaluar(x, z, null);
  const _g = { x: 0, y: 0 };
  const normalEn = (x, z, out = new THREE.Vector3()) => { evaluar(x, z, _g); return out.set(-_g.x, 1, -_g.y).normalize(); };
  const tl = (a, b) => (typeof a === 'object' ? a : { i: a, j: b });
  const alturaLote = (a, b) => {
    const t = tl(a, b), cx = t.i - MEDIO, cz = t.j - MEDIO, m = LOTE / 2;
    let h = -Infinity;
    for (let p = -2; p <= 2; p++) for (let q = -2; q <= 2; q++) h = Math.max(h, alturaEn(cx + (p * m) / 2, cz + (q * m) / 2));
    return h + 0.004;
  };
  const pendiente = (a, b) => {
    const t = tl(a, b), cx = t.i - MEDIO, cz = t.j - MEDIO, h0 = alturaEn(cx, cz);
    let g = 0;
    for (const [p, q] of [[0.4, 0], [-0.4, 0], [0, 0.4], [0, -0.4], [0.3, 0.3], [-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3]]) g = Math.max(g, Math.abs(alturaEn(cx + p, cz + q) - h0) / Math.hypot(p, q));
    return Math.min(1, g);
  };

  // ---- distancia con signo a la costa (u; + en tierra) sobre la rejilla: cruces de y = 0 por arista + chamfer de 8 vecinos.
  const dCosta = new Float32Array(G * G).fill(1e3);
  const cruzar = (a, b, la) => {
    const ha = Hs[a], hb = Hs[b];
    if ((ha > 0) === (hb > 0)) return;
    const t = ha / (ha - hb);
    dCosta[a] = Math.min(dCosta[a], t * la); dCosta[b] = Math.min(dCosta[b], (1 - t) * la);
  };
  const filaDeCruces = (gj) => { for (let gi = 0; gi < G; gi++) {
    const k = gj * G + gi;
    if (gi < G - 1) cruzar(k, k + 1, U[gi + 1] - U[gi]);
    if (gj < G - 1) cruzar(k, k + G, U[gj + 1] - U[gj]);
  } };
  for (let gj = 0; gj < G; gj++) filaDeCruces(gj);
  // Diagonal de cada celda de una fila de alto dz. Los altos distintos son pocos: se calculan una vez y no en cada vértice.
  const anchos = U.slice(1).map((u, k) => u - U[k]), hechas = new Map();
  const diagonales = (dz) => { let f = hechas.get(dz); if (!f) hechas.set(dz, f = anchos.map((dx) => Math.hypot(dz, dx))); return f; };
  const ida = (gj) => {
    for (let gi = 0, f = gj > 0 ? diagonales(anchos[gj - 1]) : null; gi < G; gi++) {
      const k = gj * G + gi; let d = dCosta[k];
      if (gi > 0) d = Math.min(d, dCosta[k - 1] + (U[gi] - U[gi - 1]));
      if (gj > 0) {
        const dz = U[gj] - U[gj - 1];
        d = Math.min(d, dCosta[k - G] + dz);
        if (gi > 0) d = Math.min(d, dCosta[k - G - 1] + f[gi - 1]);
        if (gi < G - 1) d = Math.min(d, dCosta[k - G + 1] + f[gi]);
      }
      dCosta[k] = d;
    }
  };
  const vuelta = (gj) => {
    for (let gi = G - 1, f = gj < G - 1 ? diagonales(anchos[gj]) : null; gi >= 0; gi--) {
      const k = gj * G + gi; let d = dCosta[k];
      if (gi < G - 1) d = Math.min(d, dCosta[k + 1] + (U[gi + 1] - U[gi]));
      if (gj < G - 1) {
        const dz = U[gj + 1] - U[gj];
        d = Math.min(d, dCosta[k + G] + dz);
        if (gi < G - 1) d = Math.min(d, dCosta[k + G + 1] + f[gi]);
        if (gi > 0) d = Math.min(d, dCosta[k + G - 1] + f[gi - 1]);
      }
      dCosta[k] = d;
    }
  };
  for (let pasada = 0; pasada < 2; pasada++) { for (let gj = 0; gj < G; gj++) ida(gj); for (let gj = G - 1; gj >= 0; gj--) vuelta(gj); }
  (() => { for (let k = 0; k < dCosta.length; k++) if (Hs[k] <= 0) dCosta[k] = -dCosta[k]; })();
  const distanciaCosta = (x, z) => {
    const u = dentro(x + MITAD), v = dentro(z + MITAD), gi = celda(u), gj = celda(v), fx = (u - U[gi]) / (U[gi + 1] - U[gi]), fz = (v - U[gj]) / (U[gj + 1] - U[gj]), k = gj * G + gi;
    return lerp(lerp(dCosta[k], dCosta[k + 1], fx), lerp(dCosta[k + G], dCosta[k + G + 1], fx), fz);
  };

  const enBloque = (i, j) => {
    if (i < i0 || j < j0 || i >= i1 || j >= j1) return false;
    const c = K[tk(i, j)];
    if (c !== 'mar' && c !== 'fuera') return true;
    // mar a ≤ 2 baldosas y fuera a ≤ 1 de una baldosa de región (solo para el marco en maqueta)
    for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
      const cc = claseDe(i + di, j + dj);
      if (cc !== 'mar' && cc !== 'fuera' && Math.max(Math.abs(di), Math.abs(dj)) <= (c === 'mar' ? 2 : 1)) return true;
    }
    return false;
  };
  const meseta = (a, b) => { const t = tl(a, b), tt = map.at(t.i, t.j); return !!tt && mesetas.has(tt.idx); };
  const capitalY = (id) => { const c = map.capitals[id]; return alturaEn(c.i - MEDIO, c.j - MEDIO); };

  return {
    S, dominio, rejilla: { G, H, xs, diag, dCosta, cuenta: cuentaTile },
    alturaEn, normalEn, alturaLote, pendiente, enBloque, distanciaCosta, meseta, capitalY,
    rios: RIOS.map((r) => ({ id: r.id, ancho: r.ancho, puntos: r.puntos })),
    marco, K, clase: claseDe, esMeseta, mesetas,
  };
}
