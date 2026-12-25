// Selección (A6): de un punto de pantalla (px CSS del canvas) a la baldosa del mapa.
// Orden: 1) ficha de región (HTML, pegada a la capital), 2) raycast contra los edificios (servicios.edificios.pickables),
// 3) marcha del rayo sobre relieve.alturaEn con bisección. El agua cuenta como suelo a y = 0 (se ve y se toca ahí).
// Devuelve la baldosa de map.tiles (puede ser mar) o null si cae fuera del mapa o en el cielo.
// INV: las fichas no reciben clics del DOM (pointer-events: none): rueda, arrastre y clic pasan por el canvas y por aquí,
//      así una ficha no frena el zoom ni el paneo y un clic sobre ella elige su región.
// Contorno de la región elegida (oro) y de la del puntero (blanco, más fino): cinta de geometría opaca sobre el borde de la región.
// Por qué no una línea en el sombreador del terreno: los lotes y los edificios la tapaban. La cinta sigue el borde de las baldosas a la
// cota del lote + 0,03 u, con ancho FIJO EN PANTALLA (≥ 3 px a cualquier zoom; el vértice se desplaza en píxeles) y casco oscuro para
// que el oro se lea sobre arena y tierra clara. Esquinas limpias: cada tramo prolonga medio ancho en sus dos extremos (cabeza cuadrada).
// INV: material sin tonemapping (el oro sale exacto) y con depthTest normal; solo MSAA, nada de difuminados.
// TRAMPA: vista3d.js solo avisa ponerSeleccion a terreno y etiquetas; etiquetas.ponerSeleccion reenvía aquí. ponerHover sí llega a todos.
import * as THREE from 'three';
import { MITAD, MEDIO, aBaldosa, clamp, facil } from './comun.js';
import { N, PASO as LADO } from '../../toque/interior.js';

const Y_MAX = 2.1, Y_MIN = -0.05, PASO = 0.08;   // la tierra más alta mide ~1,7; el agua es el suelo en y = 0
const SOBRE = 0.03, MUESTRA = 0.25, MS_DIBUJO = 300;
const ORO = new THREE.Color('#ffc23d'), BLANCO = new THREE.Color('#ffffff'), CASCO = new THREE.Color('#0a0f18');

const VERT = /* glsl */`
attribute vec3 aOtro;   // el otro extremo del tramo
attribute vec2 aK;      // x: 0 inicio / 1 fin; y: lado (-1 / +1)
uniform vec2 uPantalla; // px CSS del lienzo
uniform float uAncho;   // ancho total de la cinta en px CSS
varying vec2 vXZ;
void main() {
  vec4 p = projectionMatrix * viewMatrix * vec4(position, 1.0);
  vec4 q = projectionMatrix * viewMatrix * vec4(aOtro, 1.0);
  vXZ = position.xz;
  if (p.w < 0.05 || q.w < 0.05) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }   // detrás del plano cercano: el tramo se esconde
  vec2 sp = p.xy / p.w * 0.5 * uPantalla, sq = q.xy / q.w * 0.5 * uPantalla;
  vec2 d = aK.x < 0.5 ? sq - sp : sp - sq;                                           // dirección inicio → fin en pantalla
  d = dot(d, d) < 1e-6 ? vec2(1.0, 0.0) : normalize(d);
  vec2 fuera = aK.x < 0.5 ? -d : d;                                                   // prolongación del extremo (cabeza cuadrada)
  vec2 px = (fuera + vec2(-d.y, d.x) * aK.y) * 0.5 * uAncho;
  gl_Position = p;
  gl_Position.xy += px / (0.5 * uPantalla) * p.w;
}`;
const FRAG = /* glsl */`
uniform vec3 uColor; uniform vec2 uCentro; uniform float uR;
varying vec2 vXZ;
void main() {
  if (distance(vXZ, uCentro) > uR) discard;     // el contorno se dibuja desde la capital hacia afuera
  gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;

export function crearSeleccion(ctx) {
  const { map, relieve } = ctx;
  const rayo = new THREE.Raycaster(), ndc = new THREE.Vector2(), p = new THREE.Vector3();

  // ------------------------------------------------------------ contorno de región
  // Tramos del borde de la región (aristas de baldosa con vecina de otra región, mar o fuera del mapa), cada 0,25 u.
  function tramos(id) {
    const out = [], cap = map.capitals[id], c = cap ? { x: cap.i - MEDIO, z: cap.j - MEDIO } : { x: 0, z: 0 };
    let rMax = 0;
    for (const t of map.tiles) {
      if (t.region !== id) continue;
      const hIn = relieve.alturaLote(t);
      for (const [di, dj] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const v = map.at(t.i + di, t.j + dj);
        if (v && v.region === id) continue;
        const hOut = v ? relieve.alturaLote(v) : -Infinity;
        // arista: extremos en el borde de la baldosa (x = i − 13 … i − 12)
        const x0 = di ? t.i - MITAD + (di > 0 ? 1 : 0) : t.i - MITAD, z0 = dj ? t.j - MITAD + (dj > 0 ? 1 : 0) : t.j - MITAD;
        const sx = di ? 0 : 1, sz = dj ? 0 : 1;
        const n = Math.round(1 / MUESTRA);
        for (let k = 0; k < n; k++) {
          const a = k / n, b = (k + 1) / n, A = [x0 + sx * a, z0 + sz * a], B = [x0 + sx * b, z0 + sz * b];
          const y = (x, z) => Math.max(relieve.alturaEn(x, z), hIn, hOut, 0) + SOBRE;
          out.push([A[0], y(A[0], A[1]), A[1], B[0], y(B[0], B[1]), B[1]]);
          rMax = Math.max(rMax, Math.hypot(A[0] - c.x, A[1] - c.z), Math.hypot(B[0] - c.x, B[1] - c.z));
        }
      }
    }
    return { out, c, rMax: rMax + 0.5 };
  }
  function geometria(lista) {
    const n = lista.length, pos = new Float32Array(n * 12), otro = new Float32Array(n * 12), k = new Float32Array(n * 8), idx = new Uint32Array(n * 6);
    lista.forEach((s, m) => {
      for (let v = 0; v < 4; v++) {
        const fin = v >> 1, lado = v & 1 ? 1 : -1, o = m * 12 + v * 3;
        for (let e = 0; e < 3; e++) { pos[o + e] = s[fin * 3 + e]; otro[o + e] = s[(1 - fin) * 3 + e]; }
        k[m * 8 + v * 2] = fin; k[m * 8 + v * 2 + 1] = lado;
      }
      idx.set([m * 4, m * 4 + 1, m * 4 + 2, m * 4 + 1, m * 4 + 3, m * 4 + 2], m * 6);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aOtro', new THREE.BufferAttribute(otro, 3));
    g.setAttribute('aK', new THREE.BufferAttribute(k, 2));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    return g;
  }
  // Una cinta = casco oscuro (más ancho) + cuerpo de color; ambas opacas. El cuerpo se dibuja después y por eso gana.
  function crearCinta(color, orden, factor) {
    const uni = () => ({ uPantalla: { value: new THREE.Vector2(1, 1) }, uAncho: { value: 3 }, uColor: { value: new THREE.Color() }, uCentro: { value: new THREE.Vector2() }, uR: { value: 0 } });
    // TRAMPA: el casco NO escribe profundidad: con ella, la cabeza de un tramo tapaba el oro del vecino y la cinta salía a trazos.
    const mat = (c, escribe) => {
      const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: uni(), side: THREE.DoubleSide, depthWrite: escribe, polygonOffset: true, polygonOffsetFactor: factor, polygonOffsetUnits: factor });
      m.uniforms.uColor.value.copy(c);
      return m;
    };
    const casco = new THREE.Mesh(new THREE.BufferGeometry(), mat(CASCO, false)), cuerpo = new THREE.Mesh(new THREE.BufferGeometry(), mat(color, true));
    casco.renderOrder = orden; cuerpo.renderOrder = orden + 1;
    for (const m of [casco, cuerpo]) { m.frustumCulled = false; m.visible = false; m.name = 'seleccion-cinta'; ctx.grupos.efectos.add(m); }
    return { casco, cuerpo, id: null, c: { x: 0, z: 0 }, rMax: 1, t0: null, k: 1 };
  }
  function ponerRegion(cinta, id) {
    if ((id ?? null) === cinta.id) return false;
    cinta.id = id ?? null;
    for (const m of [cinta.casco, cinta.cuerpo]) { m.geometry.dispose(); m.visible = false; }
    if (!cinta.id || !map.byRegion[cinta.id]) { cinta.id = null; return true; }
    const { out, c, rMax } = tramos(cinta.id);
    cinta.c = c; cinta.rMax = rMax; cinta.t0 = null; cinta.k = 0;
    for (const m of [cinta.casco, cinta.cuerpo]) { m.geometry = geometria(out); m.visible = out.length > 0; m.material.uniforms.uCentro.value.set(c.x, c.z); }
    return true;
  }
  const oro = crearCinta(ORO, 20, -3), blanca = crearCinta(BLANCO, 10, -2);
  let sel = null, hov = null;
  const anchos = (H) => ({ sel: clamp(H / 300, 3.4, 6), hov: clamp(H / 480, 2.2, 3.6), borde: clamp(H / 700, 1.2, 2) });

  // ------------------------------------------------------------ rayo
  const rayoDe = (sx, sy) => {
    const { ancho, alto } = ctx.tam;
    if (!ancho || !alto) return null;
    ndc.set((sx / ancho) * 2 - 1, -(sy / alto) * 2 + 1);
    ctx.camara.updateMatrixWorld();
    rayo.setFromCamera(ndc, ctx.camara);
    return rayo;
  };

  // Punto del suelo bajo el píxel, o null. Marcha con paso fijo y bisecciona el cruce.
  function sueloEn(sx, sy) {
    const r = rayoDe(sx, sy);
    if (!r) return null;
    const o = r.ray.origin, d = r.ray.direction;
    if (d.y >= -1e-4) return null;
    const alturaSuelo = (x, z) => Math.max(0, relieve.alturaEn(x, z));
    const sobre = (t) => { p.copy(d).multiplyScalar(t).add(o); return p.y > alturaSuelo(p.x, p.z); };
    const t0 = Math.max(0, (Y_MAX - o.y) / d.y), t1 = (Y_MIN - o.y) / d.y;
    let t = t0, previo = t0;
    if (!sobre(t)) return null;
    while (t < t1) {
      t += PASO;
      if (!sobre(t)) {
        let a = previo, b = t;
        for (let it = 0; it < 14; it++) { const m = (a + b) / 2; if (sobre(m)) a = m; else b = m; }
        return p.copy(d).multiplyScalar(b).add(o).clone();
      }
      previo = t;
    }
    return null;
  }

  const api = {
    baldosaEn(sx, sy) {
      const ficha = ctx.servicios.etiquetas?.regionEn?.(sx, sy);
      if (ficha && map.capitals[ficha]) return map.capitals[ficha];
      const r = rayoDe(sx, sy);
      if (!r) return null;
      const ed = ctx.servicios.edificios;
      if (ed?.pickables?.length) {
        const hit = r.intersectObjects(ed.pickables, false)[0];
        const idx = hit ? ed.baldosaDeInstancia(hit.object, hit.instanceId) : null;
        if (idx != null && idx >= 0 && map.tiles[idx]) return map.tiles[idx];
      }
      const q = sueloEn(sx, sy);
      if (!q) return null;
      const { i, j } = aBaldosa(q.x, q.z);
      return map.at(i, j);
    },
    // Lote (0..63) de una baldosa que se mira por dentro, o null si el punto cae fuera de ella. Las baldosas vecinas no estorban.
    loteEn(t, sx, sy, suelo = false) {
      const r = rayoDe(sx, sy), ed = ctx.servicios.edificios;
      if (!r) return null;
      let q = suelo ? null : r.intersectObjects(ed?.pickables ?? [], false).find((h) => ed.baldosaDeInstancia(h.object, h.instanceId) === t.idx)?.point;
      if (!q) { const o = r.ray.origin, d = r.ray.direction; if (d.y > -1e-4) return null; q = p.copy(d).multiplyScalar((relieve.alturaLote(t) + 0.012 - o.y) / d.y).add(o); }
      const x = Math.floor((q.x - t.i + MEDIO) / LADO + N / 2), y = Math.floor((q.z - t.j + MEDIO) / LADO + N / 2);
      return x < 0 || y < 0 || x >= N || y >= N ? null : y * N + x;
    },
    // Punto del mundo bajo el píxel ({x, y, z}) o null: lo usan las pruebas.
    puntoEn(sx, sy) { const q = sueloEn(sx, sy); return q ? { x: q.x, y: Math.max(0, relieve.alturaEn(q.x, q.z)), z: q.z } : null; },
    ponerSeleccion(id) { sel = id ?? null; ponerRegion(oro, sel); ponerRegion(blanca, hov === sel ? null : hov); },
    // INV: el blanco no se dibuja sobre la región elegida (el oro ya la marca).
    ponerHover(id) { hov = id ?? null; ponerRegion(blanca, hov === sel ? null : hov); },
    actualizar(cuadro) {
      const { ancho, alto } = ctx.tam, a = anchos(alto || 1), congelado = cuadro.dt === 0;
      for (const [cinta, px, instante] of [[oro, a.sel, false], [blanca, a.hov, true]]) {
        if (!cinta.id) continue;
        if (cinta.k < 1) {
          if (cinta.t0 === null) cinta.t0 = cuadro.now;
          cinta.k = instante || congelado ? 1 : clamp((cuadro.now - cinta.t0) / MS_DIBUJO);
        }
        const R = facil.entradaSalida(cinta.k) * cinta.rMax * 1.001;
        for (const [m, extra] of [[cinta.casco, 2 * a.borde], [cinta.cuerpo, 0]]) {
          const u = m.material.uniforms;
          u.uPantalla.value.set(ancho, alto); u.uAncho.value = px + extra; u.uR.value = cinta.k >= 1 ? 1e3 : R;
        }
      }
    },
    dispose() {
      for (const cinta of [oro, blanca]) for (const m of [cinta.casco, cinta.cuerpo]) { ctx.grupos.efectos.remove(m); m.geometry.dispose(); m.material.dispose(); }
    },
  };
  ctx.servicios.seleccion = api;
  return api;
}
