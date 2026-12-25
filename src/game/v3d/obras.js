// Obras puestas por quien juega «en el terreno» (src/toque/): cuatro tipos, con su etapa en construcción, y el resaltado de baldosas.
// INV: el contenido sale de cambios.oc.fijas.obras (idx → { tipo, tile, listaEn }); sin fijas (las demás partidas) no dibuja nada.
// INV: usa los lotes de ciudad(ctx) y registra sus piezas: el clic sobre una obra da su baldosa sin código aparte.
import * as THREE from 'three';
import { MEDIO, LOTE, PALETA, PISO, clamp, facil, hash } from './comun.js';
import { ciudad, registrar, olvidar } from './materiales.js';
import { PASO, posDe } from '../../toque/interior.js';
import { LINEAS } from '../transporte.js';

const T0 = 0.014, MS = 900;
const BLANCO = '#f2f4f5', ROJO = '#d8323f', AZUL = '#2f6fd0', AGUA = '#3aa7d8', PASTO = '#5f9e3f', GRIS = '#8c9096', ASFALTO = '#3d4249', AMARILLO = '#ffc23d', LADRILLO = '#c96f43';

const DIBUJO = {
  hospital(p, L) {
    p(L.fach, -0.1, T0, -0.12, 0.54, 5 * PISO, 0.3, BLANCO); p(L.fach, 0.2, T0, 0.1, 0.24, 3 * PISO, 0.44, BLANCO);
    const y = T0 + 5 * PISO;
    p(L.liso, -0.1, y, -0.12, 0.56, 0.012, 0.32, '#dfe5e8'); p(L.emi, -0.1, y + 0.012, -0.12, 0.2, 0.012, 0.06, ROJO); p(L.emi, -0.1, y + 0.012, -0.12, 0.06, 0.013, 0.2, ROJO);
    p(L.emi, -0.1, T0 + 0.1, 0.034, 0.1, 0.03, 0.008, ROJO); p(L.emi, -0.1, T0 + 0.065, 0.034, 0.03, 0.1, 0.009, ROJO);
    p(L.liso, -0.22, T0, 0.24, 0.12, 0.05, 0.055, '#ffffff'); p(L.emi, -0.22, T0 + 0.05, 0.24, 0.03, 0.012, 0.03, ROJO);
    p(L.copa, -0.36, T0, 0.34, 0.12, 0.14, 0.12, PASTO); p(L.copa, 0.02, T0, 0.36, 0.1, 0.12, 0.1, PASTO);
  },
  via(p, L) {
    p(L.liso, 0, T0, 0, LOTE, 0.008, 0.34, ASFALTO); p(L.liso, 0, T0, 0, 0.34, 0.009, LOTE, ASFALTO);
    for (let k = -3; k <= 3; k++) if (k) { p(L.liso, k * 0.12, T0 + 0.009, 0, 0.06, 0.002, 0.014, AMARILLO); p(L.liso, 0, T0 + 0.009, k * 0.12, 0.014, 0.002, 0.06, AMARILLO); }
    for (const [x, z] of [[-0.31, -0.31], [0.31, 0.31], [-0.31, 0.31], [0.31, -0.31]]) p(L.liso, x, T0, z, 0.24, 0.02, 0.24, PASTO);
    p(L.liso, -0.28, T0 + 0.01, 0.08, 0.2, 0.07, 0.075, ROJO); p(L.liso, 0.26, T0 + 0.01, -0.08, 0.17, 0.08, 0.075, BLANCO); p(L.liso, 0.375, T0 + 0.01, -0.08, 0.05, 0.055, 0.07, AZUL);
    for (const [x, z] of [[-0.21, -0.21], [0.21, 0.21]]) { p(L.met, x, T0, z, 0.012, 0.22, 0.012, GRIS); p(L.emi, x, T0 + 0.22, z, 0.05, 0.01, 0.02, '#ffe7a8'); }
  },
  acueducto(p, L) {
    for (const [x, z] of [[-0.09, -0.09], [0.09, -0.09], [-0.09, 0.09], [0.09, 0.09]]) p(L.met, -0.2 + x, T0, -0.2 + z, 0.02, 0.28, 0.02, GRIS);
    p(L.cilL, -0.2, T0 + 0.28, -0.2, 0.32, 0.17, 0.32, '#5fb4dc'); p(L.conoM, -0.2, T0 + 0.45, -0.2, 0.34, 0.07, 0.34, BLANCO);
    for (const [x, z, d] of [[0.2, -0.2, 0.36], [-0.2, 0.22, 0.34], [0.2, 0.22, 0.34]]) { p(L.cilL, x, T0, z, d, 0.05, d, '#cfd6d9'); p(L.cilL, x, T0 + 0.05, z, d * 0.88, 0.004, d * 0.88, AGUA); p(L.met, x, T0 + 0.055, z, d * 0.9, 0.012, 0.02, GRIS); }
  },
  // La línea de la región para en la esquina de esta baldosa (transporte.js): color es el de esa línea.
  estacion(p, L, color) {
    p(L.liso, 0, T0, 0, LOTE, 0.006, LOTE, '#d8d6cf'); p(L.vid, 0, T0, -0.05, 0.62, 0.13, 0.34, '#a9cfe0'); p(L.zincA, 0, T0 + 0.13, -0.05, 0.44, 0.09, 0.72, color, Math.PI / 2); p(L.liso, 0, T0 + 0.1, 0.122, 0.62, 0.03, 0.012, color);
    p(L.met, 0.33, T0, 0.3, 0.02, 0.34, 0.02, GRIS); p(L.emi, 0.33, T0 + 0.34, 0.3, 0.1, 0.1, 0.03, color); for (const x of [-0.3, -0.12, 0.06]) p(L.liso, x, T0 + 0.006, 0.3, 0.1, 0.02, 0.03, '#8c6a4a');
    for (const [x, z] of [[-0.38, -0.36], [0.38, -0.36], [-0.38, 0.36]]) p(L.copa, x, T0, z, 0.1, 0.13, 0.1, PASTO); for (let n = 0; n < 7; n++) p(L.liso, -0.25 + n * 0.08, T0 + 0.006, 0.2 + 0.05 * (n % 3), 0.012, 0.028, 0.012, ['#e7b63c', '#2f9c95', '#dd6f4a', '#3f78b8'][n % 4]);
  },
};
function enConstruccion(p, L) {
  p(L.liso, 0, T0, 0, 0.6, 0.03, 0.5, '#a9a294');
  for (const [x, z] of [[-0.25, -0.2], [0, -0.2], [0.25, -0.2], [-0.25, 0.2], [0, 0.2], [0.25, 0.2]]) p(L.liso, x, T0 + 0.03, z, 0.035, 0.13, 0.035, '#b9b2a4');
  p(L.lad, 0, T0 + 0.03, -0.2, 0.5, 0.08, 0.03, LADRILLO); p(L.lad, -0.25, T0 + 0.03, 0, 0.03, 0.05, 0.4, LADRILLO);
  p(L.met, 0.34, T0, -0.34, 0.03, 0.56, 0.03, AMARILLO); p(L.met, 0.14, T0 + 0.52, -0.34, 0.56, 0.022, 0.022, AMARILLO); p(L.met, -0.06, T0 + 0.3, -0.34, 0.006, 0.22, 0.006, '#30343a');
  p(L.liso, 0.3, T0, 0.33, 0.14, 0.06, 0.08, AMARILLO); p(L.liso, -0.32, T0, 0.34, 0.1, 0.05, 0.1, '#c9a35f');
}

const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4(), _c = new THREE.Color();
const MAX = 400;

export function crearObras(ctx) {
  const { kit, relieve } = ctx, R = ciudad(ctx), { L } = R;
  const obras = new Map();   // idx → { lista, g, x, y, z, nace }
  const mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false });
  const marcas = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.94, 0.94).rotateX(-Math.PI / 2), mat, MAX);
  marcas.count = 0; marcas.frustumCulled = false; marcas.renderOrder = 5; marcas.name = 'obras-marcas';
  ctx.grupos.efectos.add(marcas);

  const base = (o, k) => _m.compose(_v.set(o.x, o.y, o.z), _q.identity(), _s.set(1, Math.max(0.001, k), 1));
  const soltar = (o) => { olvidar(R, o.g); o.g.quitar(); };
  function levantar(idx, obra, lista, now) {
    const t = obra.tile, o = { lista, x: t.i - MEDIO, z: t.j - MEDIO, y: relieve.alturaLote(t), nace: now };
    o.g = kit.grupo(base(o, 1));
    const p = (lote, x, y, z, w, h, d, color, ry = 0) => o.g.pieza(lote, x, y, z, w, h, d, color, ry);
    p(L.tal, 0, -0.3, 0, LOTE * 1.1, 0.304, LOTE * 1.1, '#8c867a');
    p(lista ? L.loteF : L.loteG, 0, 0, 0, LOTE, 0.012, LOTE, lista ? PALETA.suelo.loteFormal : '#b8a88a');
    (lista ? DIBUJO[obra.tipo] : enConstruccion)(p, L, LINEAS[t.region].color);
    registrar(R, o.g, idx);
    o.g.ponerBase(base(o, 0));
    obras.set(idx, o);
  }

  const api = {
    aplicar(c) {
      const F = c.oc.fijas?.obras ?? new Map();
      for (const [idx, o] of obras) if (!F.has(idx) || c.reset) { soltar(o); obras.delete(idx); }
      for (const [idx, obra] of F) {
        const lista = obra.listaEn <= c.w.t, o = obras.get(idx);
        if (o && o.lista === lista) continue;
        if (o) soltar(o);
        levantar(idx, obra, lista, c.now);
      }
    },
    // [{ tile, color }] o [] para quitar. Con `c` (y `ancho`) se marca ese lote de adentro y no la baldosa entera.
    resaltar(lista) {
      marcas.count = Math.min(MAX, lista.length);
      for (let k = 0; k < marcas.count; k++) {
        const { tile: t, color, c = null, ancho = 1 } = lista[k], p = posDe(t, c, ancho), e = c == null ? 1 : (PASO * ancho - 0.006) / 0.94;
        marcas.setMatrixAt(k, _m.makeScale(e, 1, e).setPosition(p.i - MEDIO, relieve.alturaLote(t) + (c == null ? 0.03 : 0.021), p.j - MEDIO));
        marcas.setColorAt(k, _c.set(color));
      }
      marcas.instanceMatrix.needsUpdate = true;
      if (marcas.instanceColor) marcas.instanceColor.needsUpdate = true;
    },
    actualizar(cuadro) {
      for (const o of obras.values()) {
        if (o.nace == null) continue;
        const k = clamp((cuadro.now - o.nace) / MS);
        o.g.ponerBase(base(o, facil.salida(k)));
        if (k >= 1) o.nace = null;
      }
    },
    dispose() { for (const o of obras.values()) soltar(o); obras.clear(); ctx.grupos.efectos.remove(marcas); marcas.geometry.dispose(); mat.dispose(); marcas.dispose(); },
  };
  return api;
}
