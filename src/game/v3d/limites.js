// Los vecinos en el suelo (game/limites.js): el nombre de cada país acostado sobre su tierra o su mar, la línea entre dos vecinos y los límites marítimos. Fijo en toda la partida.
// INV: los nombres se leen siempre: giran a saltos de 90° con la cámara y se vuelven a acostar sobre el relieve.
// TRAMPA: un solo lienzo para todos los nombres; se vuelve a pintar cuando llega la letra de la página, o quedan con la del sistema.
import * as THREE from 'three';
import { MITAD, PALETA } from './comun.js';
import { MARITIMOS, NOMBRES, dentro, lineasDeTierra } from '../limites.js';

const ALTO_PX = 128, ANCHO_PX = 1024, GIRO = Math.PI / 2, SOBRE = 0.035, CX = 20, CZ = 4;   // CX × CZ: en cuántas celdas se parte un nombre para seguir la loma

export function crearLimites(ctx) {
  const { relieve, map } = ctx, grupo = new THREE.Group();
  grupo.name = 'limites'; ctx.grupos.suelo.add(grupo);
  const y = (x, z) => Math.max(0, relieve.alturaEn(x, z)) + SOBRE, crema = new THREE.Color(PALETA.frontera.crema);
  const base = { transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 };

  // ---- las líneas, a trazos: una sola malla
  const pos = [], idx = [];
  function trazos(P, ancho, raya, hueco) {
    let s = 0;
    for (let k = 1; k < P.length; k++) {
      const [a, b] = P[k - 1], [c, d] = P[k], L = Math.hypot(c - a, d - b);
      if (!L) continue;
      const ux = (c - a) / L, uz = (d - b) / L, nx = -uz * ancho / 2, nz = ux * ancho / 2;
      for (let t = 0; t < L;) {
        const f = s % (raya + hueco), hasta = Math.min(L, t + (f < raya ? raya - f : raya + hueco - f));
        if (f < raya) {
          const n = pos.length / 3;
          for (const q of [t, hasta]) for (const l of [1, -1]) { const x = a + ux * q + nx * l - MITAD, z = b + uz * q + nz * l - MITAD; pos.push(x, y(x, z), z); }
          idx.push(n, n + 2, n + 1, n + 1, n + 2, n + 3);
        }
        s += hasta - t + 1e-6; t = hasta + 1e-6;
      }
    }
  }
  // En la maqueta solo hay tablero: lo que cae por fuera no se dibuja.
  const maqueta = ctx.marco === 'maqueta', nombres = NOMBRES.filter((n) => !maqueta || dentro(map, n.en));
  for (const P of lineasDeTierra(map, maqueta ? 0 : 12)) trazos(P, 0.07, 0.34, 0.2);
  for (const m of MARITIMOS) if (!maqueta || m.linea.every((q) => dentro(map, q))) trazos(m.linea, 0.07, m.firme ? 0.5 : 0.12, m.firme ? 0.26 : 0.22);
  const geoL = new THREE.BufferGeometry(); geoL.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geoL.setIndex(idx);
  const matL = new THREE.MeshBasicMaterial({ ...base, color: crema, opacity: 0.6, side: THREE.DoubleSide }), lineas = new THREE.Mesh(geoL, matL);
  lineas.renderOrder = 110; lineas.frustumCulled = false; grupo.add(lineas);

  // ---- los nombres
  const lienzo = document.createElement('canvas'), c2 = lienzo.getContext('2d'); lienzo.width = ANCHO_PX; lienzo.height = ALTO_PX * nombres.length;
  const tex = new THREE.CanvasTexture(lienzo); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const matN = new THREE.MeshBasicMaterial({ ...base, map: tex, opacity: 0.78 }), placas = [];
  let muerto = false, cuarto = null;
  function pintar() {
    if (muerto) return;
    c2.clearRect(0, 0, lienzo.width, lienzo.height); c2.textBaseline = 'middle'; c2.textAlign = 'center'; c2.lineJoin = 'round';
    const letra = getComputedStyle(document.body).fontFamily;
    nombres.forEach((n, k) => {
      c2.font = `${n.mar ? 'italic 600' : '700'} ${ALTO_PX * 0.62}px ${letra}`; c2.letterSpacing = `${ALTO_PX * 0.12}px`;
      n.anchoPx = Math.min(ANCHO_PX, c2.measureText(n.texto).width + ALTO_PX * 0.3);
      const cy = ALTO_PX * (k + 0.5);
      c2.lineWidth = 7; c2.strokeStyle = 'rgba(20,26,34,0.55)'; c2.strokeText(n.texto, ANCHO_PX / 2, cy, ANCHO_PX - 20); c2.fillStyle = n.mar ? '#bfe3f5' : PALETA.frontera.crema; c2.fillText(n.texto, ANCHO_PX / 2, cy, ANCHO_PX - 20);
    });
    tex.needsUpdate = true; acostar();
  }
  // Acuesta cada nombre sobre el suelo, derecho para quien mira.
  function acostar() {
    const a = (cuarto ?? 0) * GIRO, co = Math.cos(a), se = Math.sin(a);
    nombres.forEach((n, k) => {
      const m = placas[k] ??= (() => { const g = new THREE.PlaneGeometry(1, 1, CX, CZ), q = new THREE.Mesh(g, matN); q.renderOrder = 111; q.frustumCulled = false; grupo.add(q); return q; })();
      const p = m.geometry.attributes.position, uv = m.geometry.attributes.uv, alto = n.alto, ancho = (alto * n.anchoPx) / ALTO_PX;
      for (let v = 0; v < p.count; v++) {
        const s = (v % (CX + 1)) / CX - 0.5, t = 0.5 - Math.floor(v / (CX + 1)) / CZ, lx = s * ancho, lz = -t * alto;   // t: 0,5 arriba del renglón
        const x = n.en[0] - MITAD + lx * co + lz * se, z = n.en[1] - MITAD - lx * se + lz * co;
        p.setXYZ(v, x, y(x, z), z); uv.setXY(v, 0.5 + (s * n.anchoPx) / ANCHO_PX, 1 - (k + 0.5 - t) / nombres.length);
      }
      p.needsUpdate = uv.needsUpdate = true;
    });
  }
  pintar(); document.fonts?.ready.then(pintar);

  return {
    grupo,
    actualizar() { const q = Math.round((ctx.servicios.camara?.az ?? 0) / GIRO); if (q !== cuarto) { cuarto = q; acostar(); } },
    dispose() { muerto = true; ctx.grupos.suelo.remove(grupo); geoL.dispose(); matL.dispose(); matN.dispose(); tex.dispose(); for (const m of placas) m.geometry.dispose(); },
  };
}
