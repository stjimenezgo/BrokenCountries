// Capas (A6): una columna hexagonal por región junto a su capital, con la rampa de color del valor y la cifra real encima
// (la cifra es HTML y la dibuja etiquetas.js a partir de cifras()). ponerCapa también tiñe el terreno
// (servicios.terreno.ponerCapa) y desatura edificios, casas y árboles (mats.ponerCapaActiva).
// Dato: iso.overlay = { key, label, values: {región: 0..1}, textos: {región: '14,2 %'} } → alto 0,6 + 1,9·v, color rampa(v).
// Tiempos: crecer desde cero 600 ms; cambiar de valor 400 ms; quitar la capa baja las columnas en 400 ms.
// Legibilidad (los jueces vieron columnas pequeñas, oscuras y turbias): material SIN luz ni tonemapping, así el color de la columna es el de
// rampa(v), el mismo del punto de la cifra; la cara iluminada lo lleva exacto y las demás lo oscurecen hasta 20 % solo para leer el volumen.
// Más anchas (×1,6), tapa más clara, plinto claro como anillo de contorno y altura mínima de 0,6 u: se ven a la escala general.
// INV: la columna ocupa una baldosa LIBRE cerca de la capital (ocupadas de cambios), a la derecha en pantalla si se puede, para
//      no tapar el edificio de la capital ni atravesar un lote; se elige al crearla y no se mueve mientras dura la capa.
// TRAMPA: con ?congelar dt vale 0 y el reloj no avanza: las animaciones saltan a su final para que la captura sea la de verdad.
import * as THREE from 'three';
import { facil, clamp, lerp, rampa, rampaCss, aMundo } from './comun.js';

const ALTO_PLINTO = 0.07, ALTO_TAPA = 0.04, R_PLINTO = 0.98, R_COLUMNA = 0.83, R_TAPA = 0.89;
const COLOR_PLINTO = new THREE.Color('#e6edf7'), BLANCO = new THREE.Color(1, 1, 1);

export const altoDeValor = (v) => 0.6 + 1.9 * clamp(v);

// Sin luz: color de instancia × sombreado de cara fijo (no depende de la hora). TRAMPA: toneMapped = false o NeutralToneMapping lo apaga.
function materialColumna() {
  const m = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float vCara;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 nCara = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        vCara = nCara.y > 0.9 ? 1.0 : 0.8 + 0.2 * clamp(dot(nCara.xz, vec2(-0.6, 0.8)) * 0.5 + 0.5, 0.0, 1.0);`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vCara;')
      .replace('#include <color_fragment>', '#include <color_fragment>\n        diffuseColor.rgb *= vCara;');
  };
  m.customProgramCacheKey = () => 'bc3-columna-capa';
  return m;
}

export function crearCapas(ctx) {
  const { kit, mats, map, relieve } = ctx;
  const matColumna = materialColumna();
  const lote = kit.lote('prisma6', matColumna, 24, { nombre: 'capas' });
  const cols = new Map();          // regionId → columna
  const lista = [];                // reutilizada por cifras()
  let ocupadas = new Set();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3();
  const claro = new THREE.Color();

  // Baldosa libre y propia de la región más cercana a la capital; prefiere la derecha de la pantalla (+x, −z con rumbo 45°).
  function sitioDe(id) {
    const cap = map.capitals[id];
    let mejor = null, mejorP = Infinity;
    for (let dj = -3; dj <= 3; dj++) for (let di = -3; di <= 3; di++) {
      if (!di && !dj) continue;
      const t = map.at(cap.i + di, cap.j + dj);
      if (!t || t.water || t.region !== id || ocupadas.has(t.idx)) continue;
      const d = Math.hypot(di, dj), lado = (di - dj) / Math.SQRT2, fondo = (di + dj) / Math.SQRT2;
      const puntaje = d - 0.5 * lado + 0.25 * fondo;
      if (puntaje < mejorP) { mejorP = puntaje; mejor = t; }
    }
    const t = mejor ?? { i: cap.i + 1, j: cap.j - 1 };
    return aMundo(t.i, t.j);
  }

  // Fija la baldosa y la cota de la columna (plinto sobre la parte baja, columna desde la alta: nada flota en una ladera).
  function ubicar(c) {
    const { x, z } = sitioDe(c.id);
    let yMin = Infinity, yMax = -Infinity;
    for (const [dx, dz] of [[0, 0], [0.3, 0], [-0.3, 0], [0, 0.3], [0, -0.3], [0.22, 0.22], [-0.22, -0.22]]) {
      const y = relieve.alturaEn(x + dx, z + dz);
      yMin = Math.min(yMin, y); yMax = Math.max(yMax, y);
    }
    yMin = Math.max(yMin, -0.05);
    c.x = x; c.z = z; c.yPlinto = yMin; c.hPlinto = Math.max(yMax, 0) - yMin + ALTO_PLINTO; c.yBase = Math.max(yMax, 0) + ALTO_PLINTO;
  }
  function crear(id, v) {
    const c = {
      id, x: 0, z: 0, yPlinto: 0, hPlinto: 0, yBase: 0, h: 0, desde: 0, hasta: altoDeValor(v), t0: null, ms: 600, v, quitar: false,
      idPlinto: lote.poner(m4.identity(), COLOR_PLINTO), idCol: lote.poner(m4.identity(), '#ffffff'), idTapa: lote.poner(m4.identity(), '#ffffff'),
      cifra: { id, x: 0, y: 0, z: 0, texto: '', v, h: 0, color: rampaCss(v) },
    };
    ubicar(c);
    cols.set(id, c);
    return c;
  }
  const soltar = (c) => { lote.quitar(c.idPlinto); lote.quitar(c.idCol); lote.quitar(c.idTapa); cols.delete(c.id); };

  function dibujar(c) {
    const h = Math.max(0.001, c.h);
    lote.mover(c.idPlinto, m4.compose(p.set(c.x, c.yPlinto, c.z), q.identity(), s.set(R_PLINTO, c.hPlinto, R_PLINTO)));
    lote.mover(c.idCol, m4.compose(p.set(c.x, c.yBase, c.z), q.identity(), s.set(R_COLUMNA, h, R_COLUMNA)));
    lote.mover(c.idTapa, m4.compose(p.set(c.x, c.yBase + h, c.z), q.identity(), s.set(R_TAPA, c.h > 0.002 ? ALTO_TAPA : 0.0005, R_TAPA)));
  }

  const api = {
    // Partida nueva: las ocupadas cambian, así que las columnas existentes buscan sitio de nuevo (no se borran: game.js no repite la capa).
    aplicar(cambios) { ocupadas = cambios.ocupadas ?? ocupadas; if (cambios.reset) for (const c of cols.values()) { ubicar(c); dibujar(c); } },

    ponerCapa(ov) {
      ctx.servicios.terreno?.ponerCapa?.(ov);
      mats.ponerCapaActiva(!!ov);
      for (const id of Object.keys(map.capitals)) {
        if (id === 'vecino') continue;
        const v = ov?.values?.[id];
        let c = cols.get(id);
        if (v == null || !isFinite(v)) {
          if (c && !c.quitar) { c.desde = c.h; c.hasta = 0; c.t0 = null; c.ms = 400; c.quitar = true; }
          continue;
        }
        if (!c) c = crear(id, v);
        c.v = v; c.cifra.texto = ov.textos?.[id] ?? ''; c.cifra.v = v; c.cifra.color = rampaCss(v);
        c.desde = c.h; c.hasta = altoDeValor(v); c.t0 = null; c.ms = c.h === 0 ? 600 : 400; c.quitar = false;
        const col = rampa(v);
        lote.color(c.idCol, col);
        lote.color(c.idTapa, claro.copy(col).lerp(BLANCO, 0.34));
      }
    },

    actualizar(cuadro) {
      lista.length = 0;
      const congelado = cuadro.dt === 0;
      for (const c of [...cols.values()]) {
        if (c.h !== c.hasta) {
          if (c.t0 === null) c.t0 = cuadro.now;
          const k = congelado ? 1 : clamp((cuadro.now - c.t0) / c.ms);
          c.h = lerp(c.desde, c.hasta, facil.entradaSalida(k));
          if (k >= 1) c.h = c.hasta;
          if (c.quitar && c.h === 0) { soltar(c); continue; }
          dibujar(c);
        } else if (c.t0 === null) { c.t0 = cuadro.now; dibujar(c); }
        if (!c.quitar) { const f = c.cifra; f.x = c.x; f.z = c.z; f.y = c.yBase + c.h + ALTO_TAPA; f.h = c.h; lista.push(f); }
      }
    },

    // Cifras visibles (las lee etiquetas.js cada cuadro): posición del tope de cada columna y su texto real.
    cifras() { return lista; },
    dispose() { lote.dispose(); matColumna.dispose(); cols.clear(); lista.length = 0; },
  };
  ctx.servicios.capas = api;
  return api;
}
