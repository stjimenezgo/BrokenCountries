// Vegetación (A4): árboles con forma por bioma, instanciados por especie (una llamada de dibujo por especie).
// Decorado: no representa datos del modelo. Se genera una sola vez (determinista, solo del mapa y del relieve)
// y después solo se muestran u ocultan instancias según la ocupación del suelo.
// INV: nunca sobre lotes, vías, cauces ni agua. Al ocuparse una baldosa se quitan sus árboles (instancias por baldosa).
// INV: depende de cambios.ocupadas y de las empresas agro, nunca de w más allá de eso; no escribe en w.
// TRAMPA: instanceColor MULTIPLICA el color del vértice; por eso el material lleva una máscara por vértice (aMat) que
//         decide qué partes se tiñen con el color de la instancia (copas) y cuáles no (troncos, luces).
// TRAMPA: los lotes del kit crecen ×2 al llenarse y reemplazan la malla; aquí se dimensionan una vez para que no crezcan.
import * as THREE from 'three';
import { MITAD, MEDIO, hash, baldosaExt, biomaDe, clamp, lerp, suave } from './comun.js';
import { selvaDeFuera } from '../vecinos.js';

const CLAVE = (i, j) => (j + 40) * 128 + (i + 40);

// ---------------------------------------------------------------- material compartido (lo usa también vias.js)
// aMat por vértice: 0 = color fijo del vértice · 1 = teñido por el color de la instancia · 2 = emisivo de noche.
// Sin texturas: el moteado de las copas va en el fragmento y se apaga con fwidth cuando la celda baja de ~1 px.
export function materialPaisaje(ctx, { doble = false, nombre = 'paisaje', rugosidad = 0.9, metal = 0 } = {}) {
  const U = ctx.U;
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: rugosidad, metalness: metal, side: doble ? THREE.DoubleSide : THREE.FrontSide });
  m.name = nombre;
  const propios = { uViento: { value: 1 }, uDesat: { value: 0 }, uEmis: { value: 1 } };
  m.userData.propios = propios;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uTiempo: U.uTiempo, uNoche: U.uNoche }, propios);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
attribute float aMat; varying float vMat; varying vec3 vObj; uniform float uTiempo; uniform float uViento;`)
      .replace('#include <color_vertex>', `#include <color_vertex>
{ float tinte = step(0.5, aMat) * step(aMat, 1.5); vColor.rgb = color * mix(vec3(1.0), instanceColor.rgb, tinte); }
vMat = aMat;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vObj = position;
{ float h = max(position.y, 0.0);
  float fase = instanceMatrix[3].x * 2.1 + instanceMatrix[3].z * 1.7;
  float amp = uViento * 0.11 * h * h * step(0.5, aMat) * step(aMat, 1.5);
  transformed.x += sin(uTiempo * 1.4 + fase) * amp;
  transformed.z += cos(uTiempo * 1.1 + fase * 0.8) * amp * 0.7; }`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying float vMat; varying vec3 vObj; uniform float uDesat; uniform float uNoche; uniform float uEmis;
float h13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ float tinte = step(0.5, vMat) * step(vMat, 1.5);
  vec3 q = vObj * 38.0;
  float fw = max(fwidth(q.x), max(fwidth(q.y), fwidth(q.z)));
  float aa = 1.0 - smoothstep(0.30, 0.85, fw);
  float n = h13(floor(q));
  float mot = n > 0.80 ? 0.20 : (n < 0.20 ? -0.18 : 0.0);
  diffuseColor.rgb *= 1.0 + tinte * aa * mot;
  float l = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l), 0.6 * uDesat); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * (step(1.5, vMat) * uNoche * uEmis * 1.5);`);
  };
  m.customProgramCacheKey = () => `paisaje-v1-${doble ? 'd' : 's'}`;
  return m;
}

// ---------------------------------------------------------------- constructor de geometría facetada
// Triángulos sueltos (normales planas) con color por vértice y máscara aMat. Las unidades son u de mundo.
export class ConstructorGeo {
  constructor() { this.p = []; this.c = []; this.m = []; }
  get tris() { return this.p.length / 9; }
  // Agrega una geometría de three transformada. grad = [abajo, arriba] multiplica el color según la altura
  // dentro de la pieza (oscurece el pie: contacto sin oclusión en pantalla). jitter = desplazamiento radial
  // determinista por posición, así los vértices que coinciden se mueven igual y no se abren grietas.
  // tono = amplitud de la variación de brillo POR CARA (pintado a mano: cada faceta un poco distinta); cortar = descarta las caras
  // cuya normal local mira hacia abajo más que este valor (la panza de un lóbulo no se ve nunca y cuesta triángulos).
  // TRAMPA: la sombra del sol se dibuja con las caras traseras: cortar solo la panza (la cara que mira al suelo) y no las del lado de sombra.
  agregar(geo, { pos = [0, 0, 0], esc = [1, 1, 1], rx = 0, ry = 0, rz = 0, color = '#ffffff', mat = 0, grad = [1, 1], jitter = 0, semilla = 0, tono = 0, cortar = null } = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const P = g.attributes.position, n = P.count;
    const M = new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(...esc));
    const col = new THREE.Color(color), v = new THREE.Vector3(), xyz = new Float32Array(n * 3), cae = new Uint8Array(n / 3);
    let y0 = Infinity, y1 = -Infinity;
    for (let k = 0; k < n; k++) {
      v.fromBufferAttribute(P, k);
      if (jitter) {
        const s = 1 + (hash(Math.round(v.x * 997), Math.round(v.y * 997), Math.round(v.z * 997) + semilla) - 0.5) * 2 * jitter;
        v.x *= s; v.z *= s; v.y *= 1 + (s - 1) * 0.5;
      }
      v.applyMatrix4(M);
      xyz[k * 3] = v.x; xyz[k * 3 + 1] = v.y; xyz[k * 3 + 2] = v.z;
      y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y);
    }
    if (cortar != null) for (let f = 0; f < n / 3; f++) {
      const a = new THREE.Vector3().fromBufferAttribute(P, f * 3), b = new THREE.Vector3().fromBufferAttribute(P, f * 3 + 1), c = new THREE.Vector3().fromBufferAttribute(P, f * 3 + 2);
      cae[f] = b.sub(a).cross(c.sub(a)).normalize().y < cortar ? 1 : 0;
    }
    for (let f = 0; f < n / 3; f++) {
      if (cae[f]) continue;
      const cx = (xyz[f * 9] + xyz[f * 9 + 3] + xyz[f * 9 + 6]) / 3, cy = (xyz[f * 9 + 1] + xyz[f * 9 + 4] + xyz[f * 9 + 7]) / 3, cz = (xyz[f * 9 + 2] + xyz[f * 9 + 5] + xyz[f * 9 + 8]) / 3;
      const ft = tono ? 1 + (hash(Math.round(cx * 1999), Math.round(cy * 1999), Math.round(cz * 1999) + semilla + 5) - 0.5) * 2 * tono : 1;
      for (let q = 0; q < 3; q++) {
        const k = f * 3 + q, h = lerp(grad[0], grad[1], y1 > y0 ? (xyz[k * 3 + 1] - y0) / (y1 - y0) : 1) * ft;
        this.p.push(xyz[k * 3], xyz[k * 3 + 1], xyz[k * 3 + 2]);
        this.c.push(col.r * h, col.g * h, col.b * h);
        this.m.push(mat);
      }
    }
    return this;
  }
  // Triángulo suelto: a, b, c = [x, y, z]; f = factores de brillo por vértice.
  tri(a, b, c, color = '#ffffff', mat = 0, f = [1, 1, 1]) {
    const col = new THREE.Color(color);
    [a, b, c].forEach((q, k) => { this.p.push(q[0], q[1], q[2]); this.c.push(col.r * f[k], col.g * f[k], col.b * f[k]); this.m.push(mat); });
    return this;
  }
  // Triángulo orientado hacia afuera de un sólido convexo cuyo interior contiene el punto ref.
  triFuera(a, b, c, ref, color, mat = 0, f = [1, 1, 1]) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const dentro = nx * ((a[0] + b[0] + c[0]) / 3 - ref[0]) + ny * ((a[1] + b[1] + c[1]) / 3 - ref[1]) + nz * ((a[2] + b[2] + c[2]) / 3 - ref[2]) < 0;
    return dentro ? this.tri(a, c, b, color, mat, [f[0], f[2], f[1]]) : this.tri(a, b, c, color, mat, f);
  }
  quad(a, b, c, d, color, mat = 0, f = [1, 1, 1, 1]) { return this.tri(a, b, c, color, mat, [f[0], f[1], f[2]]).tri(a, c, d, color, mat, [f[0], f[2], f[3]]); }
  // Fronda en dos tramos (base → medio → punta) de ancho w0 → w1 → 0, apuntando al giro ang.
  hoja(base, ang, l1, dy1, l2, dy2, w0, w1, color, mat, f = [0.7, 1, 1.12]) {
    const ca = Math.cos(ang), sa = Math.sin(ang), nx = -sa, nz = ca;
    const P = (l, dy, w) => [base[0] + ca * l + nx * w, base[1] + dy, base[2] + sa * l + nz * w];
    const A = P(0, 0, w0), B = P(0, 0, -w0), C = P(l1, dy1, w1), D = P(l1, dy1, -w1), T = P(l1 + l2, dy2, 0);
    this.quad(A, B, D, C, color, mat, [f[0], f[0], f[1], f[1]]);
    return this.tri(C, D, T, color, mat, [f[1], f[1], f[2]]);
  }
  // Copa de sombrilla (acacia): lente plano de borde irregular con n lados. rx/rz = radios, h = alto sobre el borde,
  // abajo = fondo bajo el borde. El borde irregular rompe el círculo: de lejos se lee hoja de copa, no bolita.
  sombrilla({ pos = [0, 0, 0], rx = 0.15, rz = 0.14, h = 0.03, abajo = 0.012, n = 9, color = '#ffffff', mat = 1, semilla = 0, giro = 0, irregular = 0.22, tono = 0.08 } = {}) {
    const rim = [];
    for (let k = 0; k < n; k++) {
      const a = giro + (k / n) * 6.2832 + (hash(semilla, k, 71) - 0.5) * 0.4, r = 1 + (hash(semilla, k, 72) - 0.5) * 2 * irregular;
      rim.push([pos[0] + Math.cos(a) * rx * r, pos[1], pos[2] + Math.sin(a) * rz * r]);
    }
    const top = [pos[0], pos[1] + h, pos[2]], bot = [pos[0], pos[1] - abajo, pos[2]], ref = [pos[0], pos[1] + (h - abajo) / 2, pos[2]];
    for (let k = 0; k < n; k++) {
      const a = rim[k], b = rim[(k + 1) % n], ft = 1 + (hash(semilla, k, 73) - 0.5) * 2 * tono;
      this.triFuera(top, a, b, ref, color, mat, [1.14 * ft, 0.9 * ft, 0.9 * ft]);
      this.triFuera(bot, b, a, ref, color, mat, [0.5, 0.68, 0.68]);
    }
    return this;
  }
  geometria() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aMat', new THREE.Float32BufferAttribute(this.m, 1));
    g.computeVertexNormals();   // sin índice: normal plana por cara
    g.computeBoundingSphere();
    return g;
  }
}

// ---------------------------------------------------------------- especies
const ICO = new THREE.IcosahedronGeometry(1, 0), ICO1 = new THREE.IcosahedronGeometry(1, 1), OCTA = new THREE.OctahedronGeometry(1, 0);
const tronco = (rt, rb, h, n) => new THREE.CylinderGeometry(rt, rb, h, n, 1, true).translate(0, h / 2, 0);
const cono = (r, h, n) => new THREE.ConeGeometry(r, h, n, 1, true).translate(0, h / 2, 0);
const G = (f) => () => f(new ConstructorGeo()).geometria();   // se arma al pedirla (geoDe): cada especie tiene hasta tres geometrías y una calidad usa una
// Raíces tabulares: un triángulo por raíz, del fuste (arriba) al suelo (abajo). El pie del tronco deja de ser un cilindro clavado.
const raices = (g, n, r, h, color, s = 0) => {
  for (let k = 0; k < n; k++) {
    const a = (k / n) * 6.2832 + hash(s, k, 31) * 1.2, w = 0.55, c = Math.cos, sn = Math.sin;
    g.triFuera([c(a) * r * 0.42, h, sn(a) * r * 0.42], [c(a - w) * r, 0, sn(a - w) * r], [c(a + w) * r, 0, sn(a + w) * r], [0, h * 0.4, 0], color, 0, [1.05, 0.68, 0.68]);
  }
  return g;
};
// Lóbulo de copa: icosfera aplastada, sin panza, con jitter radial y variación de brillo por cara. El tinte (color) multiplica el de la instancia:
// lóbulos altos más claros y amarillos, bajos más fríos y oscuros → la copa tiene tono propio por dentro (no es una masa de un solo color).
const lobulo = (g, ico, pos, esc, ry, tinte, semilla, grad = [0.55, 1.12], jitter = 0.15) =>
  g.agregar(ico, { pos, esc, ry, color: tinte, mat: 1, grad, jitter, semilla, tono: 0.085, cortar: -0.3 });

function construirEspecies() {
  const E = {};
  // Selva: tronco con raíces tabulares y copa de tres lóbulos (el mayor al centro, uno bajo y frío, uno alto y claro).
  E.selva = { geo: G((g) => {
    g.agregar(tronco(0.0095, 0.0165, 0.14, 5), { color: '#4b3a2b', grad: [0.62, 1], tono: 0.07 });
    raices(g, 4, 0.036, 0.034, '#47372a', 1);
    lobulo(g, ICO1, [0, 0.152, 0], [0.122, 0.072, 0.112], 0.4, '#ffffff', 1);
    lobulo(g, ICO, [0.070, 0.114, 0.036], [0.084, 0.058, 0.078], 1.1, '#d9ead6', 2, [0.5, 1.05]);
    lobulo(g, ICO, [-0.046, 0.198, -0.028], [0.070, 0.056, 0.064], 0.8, '#fff4c4', 3, [0.7, 1.15], 0.1);
    return g;
  }),
    media: G((g) => {
      g.agregar(tronco(0.0095, 0.0165, 0.14, 4), { color: '#4b3a2b', grad: [0.62, 1], tono: 0.07 });
      lobulo(g, ICO1, [0, 0.152, 0], [0.122, 0.072, 0.112], 0.4, '#ffffff', 1);
      lobulo(g, ICO, [-0.040, 0.196, -0.026], [0.074, 0.058, 0.068], 0.8, '#fff4c4', 3, [0.7, 1.15], 0.1);
      return g;
    }),
    radio: 0.12, sombra: true, paleta: ['#24502d', '#2c5e34', '#356b3a', '#3f7a3f'] };
  // Selva alta: fuste más largo y copa en dos pisos (ancha abajo, estrecha arriba); da una segunda silueta al dosel.
  E.selvaB = { geo: G((g) => {
    g.agregar(tronco(0.0085, 0.0155, 0.20, 5), { color: '#52402f', grad: [0.62, 1], tono: 0.07 });
    raices(g, 3, 0.034, 0.03, '#4b3a2b', 2);
    lobulo(g, ICO1, [0, 0.205, 0], [0.108, 0.058, 0.100], 0.9, '#f0f7ea', 4, [0.52, 1.1]);
    lobulo(g, ICO, [0.014, 0.252, -0.008], [0.072, 0.056, 0.066], 0.3, '#fff2bd', 5, [0.7, 1.15], 0.1);
    lobulo(g, ICO, [-0.066, 0.178, 0.034], [0.052, 0.042, 0.05], 1.4, '#cfe3cb', 6, [0.5, 1.0], 0.1);
    return g;
  }),
    media: G((g) => {
      g.agregar(tronco(0.0085, 0.0155, 0.20, 4), { color: '#52402f', grad: [0.62, 1], tono: 0.07 });
      lobulo(g, ICO1, [0, 0.205, 0], [0.108, 0.058, 0.100], 0.9, '#f0f7ea', 4, [0.52, 1.1]);
      lobulo(g, ICO, [0.014, 0.250, -0.008], [0.070, 0.054, 0.064], 0.3, '#fff2bd', 5, [0.7, 1.15], 0.1);
      return g;
    }),
    radio: 0.11, sombra: true, paleta: ['#2a5a32', '#326639', '#3a7240', '#27532f'] };
  // Ceiba emergente: tronco alto con raíces, copa en sombrilla muy ancha de dos lóbulos.
  E.ceiba = { geo: G((g) => {
    g.agregar(tronco(0.012, 0.024, 0.27, 6), { color: '#6a5a4a', grad: [0.65, 1], tono: 0.06 });
    raices(g, 4, 0.05, 0.06, '#665646', 3);
    lobulo(g, ICO1, [0, 0.297, 0], [0.19, 0.040, 0.178], 0.2, '#ffffff', 4, [0.6, 1.12], 0.12);
    lobulo(g, ICO, [0.06, 0.328, 0.02], [0.105, 0.040, 0.098], 0.9, '#fff4c4', 5, [0.7, 1.15], 0.12);
    return g;
  }),
    media: G((g) => {
      g.agregar(tronco(0.012, 0.024, 0.27, 5), { color: '#6a5a4a', grad: [0.65, 1] });
      lobulo(g, ICO1, [0, 0.297, 0], [0.19, 0.040, 0.178], 0.2, '#ffffff', 4, [0.6, 1.12], 0.12);
      return g;
    }),
    radio: 0.19, sombra: true, paleta: ['#3a7a3a', '#448240', '#2f6e38'] };
  // Bosque andino: copa cónica y ancha en tres pisos, con tono por cara.
  E.andino = { geo: G((g) => g
    .agregar(tronco(0.008, 0.013, 0.06, 5), { color: '#5a4332', grad: [0.7, 1] })
    .agregar(cono(0.118, 0.112, 7), { pos: [0, 0.036, 0], mat: 1, grad: [0.55, 1.0], jitter: 0.12, semilla: 6, tono: 0.08 })
    .agregar(cono(0.088, 0.105, 7), { pos: [0, 0.104, 0], ry: 0.4, mat: 1, grad: [0.62, 1.05], jitter: 0.12, semilla: 7, tono: 0.08, color: '#f4fbe8' })
    .agregar(cono(0.056, 0.095, 6), { pos: [0, 0.166, 0], ry: 0.9, mat: 1, grad: [0.72, 1.14], jitter: 0.1, semilla: 8, tono: 0.08, color: '#fff4c4' })),
    radio: 0.118, sombra: true, paleta: ['#3f7d3a', '#4b8a41', '#35703a', '#57924a'] };
  // Palma de cera: fuste fino y pálido de 0,35 u y corona de frondas.
  E.cera = { doble: true, geo: G((g) => {
    g.agregar(tronco(0.007, 0.0115, 0.31, 6), { color: '#d2cab6', grad: [0.75, 1.05] })
      .agregar(tronco(0.0125, 0.0105, 0.03, 6), { pos: [0, 0.30, 0], color: '#86a548', grad: [0.9, 1.05] });
    for (let k = 0; k < 9; k++) g.hoja([0, 0.328, 0], (k / 9) * 6.2832 + 0.3, 0.07, 0.022, 0.075, -0.03, 0.011, 0.016, '#ffffff', 1, [0.62, 1, 1.12]);
    return g;
  }), radio: 0.1, sombra: true, paleta: ['#4f8a3a', '#5a9442', '#478036'] };
  // Frailejón: tronco corto con roseta plateada.
  E.frailejon = { doble: true, geo: G((g) => {
    g.agregar(tronco(0.0125, 0.017, 0.06, 5), { color: '#76664d', grad: [0.7, 1] })
      .agregar(cono(0.05, 0.04, 8), { pos: [0, 0.052, 0], mat: 1, grad: [0.7, 1.15], jitter: 0.12, semilla: 9 });
    for (let k = 0; k < 8; k++) g.hoja([0, 0.062, 0], (k / 8) * 6.2832, 0.03, 0.026, 0.02, 0.004, 0.009, 0.007, '#ffffff', 1, [0.8, 1.05, 1.15]);
    return g;
  }), radio: 0.055, sombra: false, paleta: ['#b5b98a', '#a8ad7e', '#c2c596'] };
  // Cocotero: tronco inclinado en dos tramos y corona de siete frondas arqueadas.
  E.cocotero = { doble: true, geo: G((g) => {
    g.agregar(tronco(0.009, 0.013, 0.15, 5), { color: '#8a6a4a', rz: -0.1, grad: [0.7, 1.05] })
      .agregar(tronco(0.0075, 0.009, 0.14, 5), { pos: [0.0150, 0.1493, 0], color: '#8a6a4a', rz: -0.26, grad: [0.85, 1.1] });
    for (let k = 0; k < 7; k++) g.hoja([0.045, 0.283, 0], (k / 7) * 6.2832 + 0.2, 0.075, 0.02, 0.085, -0.045, 0.012, 0.017, '#ffffff', 1, [0.62, 1, 1.12]);
    return g;
  }), radio: 0.13, k: 1.15, sombra: true, paleta: ['#5e9a3e', '#6aa646', '#548f38'] };
  // Moriche: palma esbelta de los Llanos con abanico rígido de diez frondas.
  E.moriche = { doble: true, geo: G((g) => {
    g.agregar(tronco(0.0075, 0.012, 0.2, 5), { color: '#9a8466', grad: [0.7, 1.05] });
    for (let k = 0; k < 10; k++) g.hoja([0, 0.205, 0], (k / 10) * 6.2832, 0.05, 0.04, 0.06, 0.005, 0.011, 0.014, '#ffffff', 1, [0.66, 1, 1.12]);
    return g;
  }), radio: 0.11, k: 1.35, sombra: true, paleta: ['#6f9a44', '#7aa84d', '#628d3c'] };
  // Acacia de sabana: fuste inclinado con horquilla y dos pisos de copa en sombrilla de borde irregular (silueta en T, no bola).
  E.sabana = { geo: G((g) => g
    .agregar(tronco(0.0075, 0.013, 0.15, 5), { color: '#5d4a38', rz: 0.12, grad: [0.7, 1] })
    .agregar(tronco(0.0045, 0.0075, 0.072, 4), { pos: [-0.0105, 0.088, 0], color: '#5d4a38', rz: -0.55, grad: [0.85, 1.05] })
    .sombrilla({ pos: [-0.018, 0.146, 0], rx: 0.17, rz: 0.15, h: 0.030, abajo: 0.011, n: 9, semilla: 10, giro: 0.3 })
    .sombrilla({ pos: [0.030, 0.170, 0.010], rx: 0.10, rz: 0.09, h: 0.025, abajo: 0.009, n: 8, semilla: 11, giro: 1.1 })),
    radio: 0.17, sombra: true, paleta: ['#8c9a4c', '#9aa356', '#7d8f46', '#a39a50', '#7f9453'] };
  // Acacia esbelta: fuste alto y un solo disco de copa; da una segunda silueta al racimo.
  E.acacia = { geo: G((g) => g
    .agregar(tronco(0.006, 0.0105, 0.17, 5), { color: '#5d4a38', rz: -0.1, grad: [0.7, 1] })
    .sombrilla({ pos: [0.017, 0.168, 0], rx: 0.115, rz: 0.105, h: 0.028, abajo: 0.010, n: 8, semilla: 14, giro: 0.7 })
    .sombrilla({ pos: [-0.02, 0.19, 0.012], rx: 0.058, rz: 0.055, h: 0.02, abajo: 0.007, n: 6, semilla: 15, giro: 0.2 })),
    radio: 0.12, sombra: true, paleta: ['#98a052', '#a8a458', '#869a4c', '#b0a45a', '#8a9a50'] };
  // Roca suelta: dos cantos facetados de distinto tamaño (el color sale de la piedra del bioma, no del follaje).
  E.roca = { fija: true, geo: G((g) => g
    .agregar(ICO, { pos: [0, 0.008, 0], esc: [0.050, 0.030, 0.043], ry: 0.3, mat: 1, grad: [0.62, 1.1], jitter: 0.26, semilla: 20, tono: 0.09 })
    .agregar(ICO, { pos: [0.048, 0.004, 0.022], esc: [0.026, 0.016, 0.024], ry: 1.2, mat: 1, grad: [0.62, 1.1], jitter: 0.26, semilla: 21, tono: 0.09 })),
    radio: 0.05, sombra: false, paleta: ['#9c8566', '#8d7859', '#a89274'] };
  // Peñasco de arenisca: tres bloques apilados y desplazados (aflora en los claros y rompe la planicie).
  E.penasco = { fija: true, geo: G((g) => g
    .agregar(ICO, { pos: [0, 0.022, 0], esc: [0.105, 0.052, 0.088], ry: 0.2, mat: 1, grad: [0.58, 1.08], jitter: 0.2, semilla: 22, tono: 0.08 })
    .agregar(ICO, { pos: [0.014, 0.070, -0.006], esc: [0.076, 0.046, 0.066], ry: 0.9, mat: 1, grad: [0.72, 1.12], jitter: 0.2, semilla: 23, tono: 0.08 })
    .agregar(OCTA, { pos: [-0.01, 0.112, 0.01], esc: [0.044, 0.036, 0.04], ry: 0.5, mat: 1, grad: [0.85, 1.18], jitter: 0.12, semilla: 24 })),
    radio: 0.11, sombra: true, paleta: ['#b8996f', '#a98a63', '#c2a67f'] };
  // Pajón seco: cinco hojas finas que se abren desde el centro; micro-detalle del suelo liso.
  E.pajon = { fija: true, doble: true, geo: G((g) => {
    for (let k = 0; k < 5; k++) {
      const a = k * 1.27 + 0.4, ca = Math.cos(a), sa = Math.sin(a), l = 0.026 + 0.012 * (k % 3), h = 0.046 + 0.016 * ((k + 1) % 3);
      g.tri([-sa * 0.0045, 0, ca * 0.0045], [sa * 0.0045, 0, -ca * 0.0045], [ca * l, h, sa * l], '#ffffff', 1, [0.72, 0.72, 1.15]);
    }
    return g;
  }), radio: 0.03, sombra: false, paleta: ['#bcaa62', '#cdb976', '#aa9a58', '#b9a468'] };
  // Matorral: tres masas bajas sin panza, la mayor oscura y la alta clara (también sirve de arbusto de sabana).
  E.matorral = { geo: G((g) => g
    .agregar(ICO, { pos: [0, 0, 0], esc: [0.078, 0.046, 0.070], ry: 0.3, mat: 1, grad: [0.6, 1.1], jitter: 0.18, semilla: 12, tono: 0.1, cortar: -0.3 })
    .agregar(ICO, { pos: [0.050, 0, 0.030], esc: [0.048, 0.034, 0.046], ry: 1.2, mat: 1, grad: [0.62, 1.12], jitter: 0.18, semilla: 13, tono: 0.1, cortar: -0.3, color: '#f2f6e0' })
    .agregar(ICO, { pos: [-0.034, 0.010, 0.036], esc: [0.040, 0.032, 0.040], ry: 0.6, mat: 1, grad: [0.7, 1.15], jitter: 0.18, semilla: 16, tono: 0.1, cortar: -0.3, color: '#fff4c4' })),
    radio: 0.08, sombra: false, paleta: ['#8c9a4c', '#9aa356', '#7d8f46', '#a09a58'] };
  // Arbusto verde (sotobosque de selva y de la tierra de fuera húmeda): dos masas bajas con tono por cara.
  E.arbusto = { fija: true, geo: G((g) => g
    .agregar(ICO, { pos: [0, 0, 0], esc: [0.062, 0.040, 0.056], ry: 0.5, mat: 1, grad: [0.6, 1.15], jitter: 0.18, semilla: 30, tono: 0.1, cortar: -0.3 })
    .agregar(ICO, { pos: [0.040, 0, 0.022], esc: [0.040, 0.030, 0.040], ry: 1.4, mat: 1, grad: [0.62, 1.15], jitter: 0.18, semilla: 31, tono: 0.1, cortar: -0.3, color: '#fff4c4' })),
    radio: 0.065, sombra: false, paleta: ['#2f6a3a', '#3a7a40', '#2a5c35', '#44853f'] };
  // Helecho: seis frondas de un triángulo (base ancha, punta alzada) abiertas en estrella; rompe la alfombra lisa bajo el dosel.
  E.helecho = { fija: true, doble: true, geo: G((g) => {
    for (let k = 0; k < 6; k++) {
      const a = k * 1.047 + 0.2, ca = Math.cos(a), sa = Math.sin(a), l = 0.034 + 0.012 * (k % 2), h = 0.030 + 0.010 * (k % 3);
      g.tri([-sa * 0.007, 0.002, ca * 0.007], [sa * 0.007, 0.002, -ca * 0.007], [ca * l, h, sa * l], '#ffffff', 1, [0.6, 0.6, 1.22]);
    }
    return g;
  }), radio: 0.04, sombra: false, paleta: ['#4a9a4a', '#3f8a44', '#58a850', '#357a3e'] };
  // Variantes de poco detalle para el celular (≈ 60 % de los triángulos, misma silueta general).
  E.selva.baja = G((g) => g
    .agregar(tronco(0.010, 0.017, 0.11, 4), { color: '#4b3a2b', grad: [0.7, 1] })
    .agregar(ICO, { pos: [0, 0.150, 0], esc: [0.118, 0.074, 0.108], ry: 0.4, mat: 1, grad: [0.58, 1.12], jitter: 0.14, semilla: 1 })
    .agregar(OCTA, { pos: [0.05, 0.200, -0.03], esc: [0.064, 0.050, 0.060], ry: 0.8, mat: 1, grad: [0.7, 1.15], jitter: 0.1, semilla: 3 }));
  E.selvaB.baja = G((g) => g
    .agregar(tronco(0.0085, 0.0155, 0.20, 4), { color: '#52402f', grad: [0.62, 1] })
    .agregar(ICO, { pos: [0, 0.215, 0], esc: [0.104, 0.07, 0.098], ry: 0.9, mat: 1, grad: [0.52, 1.12], jitter: 0.14, semilla: 4 }));
  E.ceiba.baja = G((g) => g
    .agregar(tronco(0.012, 0.024, 0.27, 5), { color: '#6a5a4a', grad: [0.65, 1] })
    .agregar(ICO, { pos: [0, 0.300, 0], esc: [0.19, 0.045, 0.178], ry: 0.2, mat: 1, grad: [0.62, 1.12], jitter: 0.12, semilla: 4 }));
  E.sabana.baja = G((g) => g
    .agregar(tronco(0.0075, 0.013, 0.15, 4), { color: '#5d4a38', rz: 0.12, grad: [0.7, 1] })
    .sombrilla({ pos: [-0.012, 0.150, 0], rx: 0.17, rz: 0.15, h: 0.030, abajo: 0.011, n: 8, semilla: 10, giro: 0.3 }));
  E.matorral.baja = G((g) => g
    .agregar(ICO, { pos: [0.01, 0, 0.005], esc: [0.078, 0.046, 0.070], ry: 0.3, mat: 1, grad: [0.62, 1.1], jitter: 0.16, semilla: 12 }));
  return E;
}

// Tope de triángulos de la vegetación por nivel.
// Subidos de 250/120 mil: la copa de varios lóbulos y el sotobosque cuestan más y el cuadro tiene holgura (alto ~1,0 M de 2,0 M).
const TOPE_TRIS = { alto: 380000, medio: 230000, celular: 50000 };

// ---------------------------------------------------------------- tabla por bioma (densidad por baldosa en alto)
const BIOMA = {
  pacifico: { d: 18, mez: [['selva', 0.70], ['selvaB', 0.20], ['moriche', 0.04], ['ceiba', 0.06]] },
  amazonia: { d: 18, mez: [['selva', 0.70], ['selvaB', 0.20], ['moriche', 0.04], ['ceiba', 0.06]] },
  antioquia: { d: 8, mez: [['andino', 0.8], ['matorral', 0.2]] },
  andina: { d: 7, mez: [['andino', 0.72], ['matorral', 0.28]] },
  santanderes: { d: 5, mez: [['matorral', 0.5], ['andino', 0.3], ['sabana', 0.2]] },
  // seco: no se reparte por rejilla de baldosa (daba árboles de bolita a separación pareja) sino en racimos por ruido; ver sembrarSeco.
  // Caribe conserva la rejilla solo para los cocoteros de la costa.
  caribe: { d: 3.2, mez: [['matorral', 0.5], ['sabana', 0.5]], seco: true },
  llanos: { d: 3, mez: [['sabana', 0.55], ['matorral', 0.45]], seco: true },
  vecino: { d: 5, mez: [['sabana', 0.35], ['selva', 0.3], ['matorral', 0.35]], seco: true },
};
// Racimos por bioma seco: semillas = racimos esperados por baldosa en plena mancha; rocas, peñascos y pajón en los claros.
const SECO = {
  vecino: { semillas: 1.5, rocas: 0.36, penasco: 0.16, paja: 0.55 },
  llanos: { semillas: 0.95, rocas: 0.22, penasco: 0.05, paja: 0.45 },
  caribe: { semillas: 1.05, rocas: 0.24, penasco: 0.07, paja: 0.40 },
};
const PALETA_VECINO = ['#7d9a58', '#8aa662', '#6e8c4f'];   // verdes de oliva: una paleta gris se lee como roca
// Sotobosque (helechos y arbustos por baldosa) en los biomas donde llueve.
const SUELO = { pacifico: { hel: 4, arb: 1.4 }, amazonia: { hel: 4, arb: 1.4 } };
const MONTANA = new Set(['antioquia', 'andina', 'santanderes']);

function ruido(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(hash(xi, yi, 700 + s), hash(xi + 1, yi, 700 + s), u), lerp(hash(xi, yi + 1, 700 + s), hash(xi + 1, yi + 1, 700 + s), u), v);
}

export function crearVegetacion(ctx) {
  const { kit, relieve, map, CAL, U } = ctx;
  const matS = materialPaisaje(ctx, { nombre: 'veg' }), matD = materialPaisaje(ctx, { doble: true, nombre: 'veg-doble' });
  const E = construirEspecies();
  const lotes = {};                 // especie → Lote
  const porBaldosa = new Map();     // clave de baldosa → { i, j, idx, arboles[] }
  const todos = [], especies = new Set();
  let bloqueada = new Set();        // claves con suelo ocupado (empresas, viviendas, agro, ruinas)
  const ruinas = new Map();         // clave → trimestre en que quedó libre tras empresa o vivienda
  let generado = false, tUltimo = -1, nivelLotes = null;
  let sembrada = 0;                 // CAL.vegetacion con que se sembró: los de rank mayor no se guardan (en el celular son dos de cada tres)
  let corte = 1;                    // rank máximo visible: CAL.vegetacion o menos si el tope de triángulos lo pide
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _n = new THREE.Vector3(), _ey = new THREE.Vector3(0, 1, 0);
  const col = new THREE.Color(), hslDe = new Map();
  let desat = 0;

  // ---- bioma de cualquier baldosa del dominio (las de fuera siguen al bioma de la región más cercana)
  const regionales = [];                                    // las baldosas de región, por fila y de occidente a oriente
  let ultima = null;                                        // la más cercana de la baldosa anterior: casi siempre vuelve a ganar, y con esa cota de entrada se descartan casi todas las filas
  for (const t of map.tiles) if (t.region) (regionales[t.j] ??= []).push(t);
  const cacheBioma = new Map();
  function biomaEn(i, j) {
    const k = CLAVE(i, j);
    let r = cacheBioma.get(k);
    if (r) return r;
    const t = map.at(i, j);
    if (t && t.region) r = { bio: biomaDe(t), d: 0 };
    else if (t ? t.water : baldosaExt(map, i, j).water) r = { bio: null, d: 99 };
    else {
      let md = Infinity;
      // El ruido solo suma: una fila o una baldosa que ya va más lejos que la mejor no puede ganar. El mínimo es el mismo sin recorrerlas todas.
      const mide = (q) => {
        const d2 = (q.i - i) ** 2 + (q.j - j) ** 2;
        if (d2 >= md) return;
        const d = d2 + 1.5 * hash(i * 7 + q.i, j * 5 + q.j, 3);
        if (d < md) { md = d; ultima = q; }
      };
      if (ultima) mide(ultima);
      for (const l of regionales) if (l) {
        const dj = l[0].j - j, di = Math.max(l[0].i - i, i - l[l.length - 1].i, 0);
        if (di * di + dj * dj < md) l.forEach(mide);
      }
      // INV: igual que terreno.js (selvaDeFuera): la tierra de fuera a la altura de la Amazonía y la de Centroamérica es húmeda; el resto, sabana seca como los Llanos.
      r = { bio: selvaDeFuera(i, j) ? 'amazonia' : 'llanos', d: Math.sqrt(md), fuera: true };
    }
    cacheBioma.set(k, r);
    return r;
  }

  // ---- distancia a los cauces (u, v en baldosas) para no plantar sobre el agua
  // Los tramos van en casillas de media baldosa: recorrerlos todos por cada árbol tomaba 0,7 s de la carga en el computador y unos 3 en el celular.
  // INV: la casilla solo descarta tramos que el punto no alcanza (caja del tramo + distancia límite); decide la misma cuenta de antes, y dos casillas con la misma clave solo suman candidatos.
  const rios = relieve.rios ?? [];
  let tramos = null, margenTramos = NaN;
  const casilla = (a, b) => b * 4096 + a;
  function indexarTramos(margen) {
    tramos = new Map(); margenTramos = margen;
    for (const r of rios) {
      const pts = r.puntos, lim = r.ancho * 1.15 + margen, h = lim + 1e-6;
      for (let k = 0; k < pts.length - 1; k++) {
        const [ax, ay] = pts[k], [bx, by] = pts[k + 1], dx = bx - ax, dy = by - ay, s = { ax, ay, dx, dy, L2: dx * dx + dy * dy || 1, lim };
        const a1 = Math.floor((Math.max(ax, bx) + h) * 2), b1 = Math.floor((Math.max(ay, by) + h) * 2);
        for (let b = Math.floor((Math.min(ay, by) - h) * 2); b <= b1; b++) for (let a = Math.floor((Math.min(ax, bx) - h) * 2); a <= a1; a++) {
          const c = casilla(a, b), l = tramos.get(c);
          if (l) l.push(s); else tramos.set(c, [s]);
        }
      }
    }
  }
  function cercaDeRio(x, z, margen) {
    if (margen !== margenTramos) indexarTramos(margen);
    const u = x + MITAD, v = z + MITAD, l = tramos.get(casilla(Math.floor(u * 2), Math.floor(v * 2)));
    if (l) for (const { ax, ay, dx, dy, L2, lim } of l) {
      const t = clamp(((u - ax) * dx + (v - ay) * dy) / L2);
      if (Math.hypot(u - ax - dx * t, v - ay - dy * t) < lim) return true;
    }
    return false;
  }

  const colorDeArbol = (e, i, j, k, fuera, bio, forzado) => {
    const paleta = e.paleta;
    const base = forzado ?? (bio === 'vecino' && !e.fija && paleta.length > 2 ? PALETA_VECINO[Math.floor(hash(i, j, 810 + k) * 3)] : paleta[Math.floor(hash(i, j, 800 + k) * paleta.length)]);
    let hsl = hslDe.get(base);
    if (!hsl) hslDe.set(base, hsl = col.set(base).getHSL({}));
    let h = hsl.h + (hash(i, j, 820 + k) - 0.5) * 0.03, s = hsl.s, l = hsl.l * (0.86 + 0.28 * hash(i, j, 830 + k));
    if (fuera && !forzado) { s *= 0.75; l *= 0.93; }    // tierra de fuera: apagada, pero verde (con −35 % salían grumos grises sobre el terreno)
    return new THREE.Color().setHSL(h, clamp(s), clamp(l));
  };

  // ---- generación: una vez, determinista
  function generar() {
    const { i0, j0, i1, j1 } = relieve.dominio;
    const { vias, vecinos } = ctx.servicios;
    // (si, sj) = baldosa de la semilla (solo siembra los hash); la baldosa de la instancia sale de su posición.
    // o = { esc, alto, ry, rank } pisa los valores por defecto (los racimos dan a cada miembro su tamaño y su rank).
    sembrada = CAL.vegetacion;
    const rangoDe = (si, sj, k, peso, rank = hash(si * 3 + k, sj * 5, 930)) => rank * peso;
    // Uno que esta calidad no muestra se deja sin calcular. INV: el primero de cada baldosa y de cada especie sí pasa por valido() y por nuevo(), aunque no se guarde:
    // el orden de porBaldosa y de `especies` es el orden de las instancias y de los lotes, y tiene que ser el mismo en todas las calidades.
    const sobra = (rank, esp, x, z) => rank >= sembrada && especies.has(esp) && porBaldosa.has(CLAVE(Math.floor(x + MITAD), Math.floor(z + MITAD)));
    const nuevo = (esp, x, y, z, si, sj, k, fuera, peso, bio, o = {}) => {
      const e = E[esp], i = Math.floor(x + MITAD), j = Math.floor(z + MITAD), rank = rangoDe(si, sj, k, peso, o.rank), clave = CLAVE(i, j);
      let b = porBaldosa.get(clave);
      if (!b) { b = { i, j, idx: map.at(i, j)?.idx ?? -1, arboles: [] }; porBaldosa.set(clave, b); }
      especies.add(esp);
      if (rank >= sembrada) return;
      const a = {
        esp, x, y, z, i, j, k, ry: o.ry ?? hash(si, sj, 900 + k) * 6.2832, radio: e.radio,
        esc: o.esc ?? (esp === 'ceiba' ? 1.0 + 0.3 * hash(si, sj, 910 + k) : 0.8 + 0.45 * hash(si, sj, 910 + k)) * (e.k ?? 1),
        alto: o.alto ?? 0.9 + 0.22 * hash(si, sj, 920 + k), asp: o.asp ?? 1, col: colorDeArbol(e, si, sj, k, fuera, bio, o.color),
        rank, id: -1, lote: null,
      };
      b.arboles.push(a); todos.push(a);
    };
    const valido = (x, z, esp, y = relieve.alturaEn(x, z)) => {
      if (y < 0.025 || y > 1.32) return null;
      if (relieve.normalEn(x, z, _n).y < (map.at(Math.floor(x + MITAD), Math.floor(z + MITAD))?.sierra ? 0.5 : 0.74)) return null;   // en la cordillera el bosque sube por la ladera
      if (cercaDeRio(x, z, 0.07)) return null;
      if (vias?.bloqueaArbol?.(x, z, E[esp].radio * 0.35) || vecinos?.bloqueaArbol(x, z, E[esp].radio * 0.35)) return null;
      return y;
    };
    // ---- racimos secos (vecino, Llanos, Caribe): manchas de 2-4 acacias de distinto tamaño con matorral y pajón;
    // en los claros, rocas, peñascos y pajonales. INV: la mancha sale de un ruido en coordenadas de MUNDO, no de la baldosa:
    // los racimos cruzan el borde de baldosa sin costura y los claros se leen como claros (antes: rejilla pareja = bolitas).
    const campo = (x, z) => 0.62 * ruido(x * 0.23, z * 0.23, 31) + 0.38 * ruido(x * 0.61 + 17, z * 0.61 - 9, 32);
    const mancha = (x, z) => suave(0.34, 0.62, campo(x, z));
    function sembrarSeco(i, j, bio, fuera, d, peso) {
      const S = SECO[bio], f = fuera ? lerp(0.55, 0.3, suave(1, 9, d)) : 1, o0 = i - MITAD, p0 = j - MITAD;
      const planta = (esp, x, z, k, rk, o) => {
        if (sobra(rk * peso, esp, x, z)) return false;
        const y = valido(x, z, esp);
        if (y == null) return false;
        nuevo(esp, x, y, z, i, j, k, !!fuera, peso, bio, { rank: rk, ...o });
        return true;
      };
      const h = (s) => hash(i, j, s);
      for (let c = 0; c < 3; c++) {
        const cx = o0 + 0.1 + 0.8 * h(1000 + c), cz = p0 + 0.1 + 0.8 * h(1010 + c), base = 100 + c * 30;
        const tope = (S.semillas / 3) * f, suerte = h(1020 + c);
        if (suerte >= tope * 1.63 || suerte >= tope * (0.12 + 1.5 * mancha(cx, cz))) continue;   // 1.63: ni con la mancha llena (≤ 1); así no se calcula el ruido, que es lo caro
        const rc = h(1030 + c), rk = () => rc * 0.85 + 0.15 * h(base + 29);   // los miembros comparten rank: el recorte quita racimos enteros
        const nAc = 2 + Math.floor(h(1040 + c) * 2.6);
        for (let q = 0; q < nAc; q++) {
          const a = h(base + q * 4 + 1) * 6.2832, r = q ? 0.11 + 0.2 * h(base + q * 4 + 2) : 0.04 * h(base + q * 4 + 2);
          const esp = q === 0 || h(base + q * 4 + 3) < 0.5 ? 'sabana' : 'acacia';
          const esc = q === 0 ? 1.15 + 0.4 * h(base + q * 4 + 4) : 0.6 + 0.42 * h(base + q * 4 + 4);
          planta(esp, cx + Math.cos(a) * r, cz + Math.sin(a) * r, base + q, rk(), { esc, alto: 0.85 + 0.3 * h(base + q + 9) });
        }
        const nSc = 1 + Math.floor(h(base + 17) * 3);
        for (let q = 0; q < nSc; q++) {
          const a = h(base + 18 + q) * 6.2832, r = 0.26 + 0.26 * h(base + 21 + q);
          planta('matorral', cx + Math.cos(a) * r, cz + Math.sin(a) * r, base + 18 + q, rk(), { esc: 0.7 + 0.7 * h(base + 24 + q), alto: 0.75 + 0.5 * h(base + 27 + q) });
        }
        const nPj = 2 + Math.floor(h(base + 5) * 3);
        for (let q = 0; q < nPj; q++) {
          const a = h(base + 6 + q) * 6.2832, r = 0.1 + 0.36 * h(base + 10 + q);
          planta('pajon', cx + Math.cos(a) * r, cz + Math.sin(a) * r, base + 13 + q, rk() * 0.6, { esc: 0.8 + 0.6 * h(base + 14 + q), alto: 0.8 + 0.5 * h(base + 15 + q) });
        }
        if (h(base + 25) < S.rocas) {
          const a = h(base + 26) * 6.2832, r = 0.3 + 0.2 * h(base + 27);
          planta('roca', cx + Math.cos(a) * r, cz + Math.sin(a) * r, base + 26, rk() * 0.6, { esc: 0.7 + 0.7 * h(base + 28), alto: 0.55 + 0.45 * h(base + 28) });
        }
      }
      // Claros: lo que aflora donde no hay mancha de árboles.
      const m0 = mancha(o0 + 0.5, p0 + 0.5), claro = 1.15 - m0;
      const lugar = (s) => [o0 + 0.12 + 0.76 * h(s), p0 + 0.12 + 0.76 * h(s + 1)];
      if (h(1100) < S.penasco * f * claro) { const [x, z] = lugar(1101); planta('penasco', x, z, 1101, h(1103) * 0.6, { esc: 0.75 + 0.8 * h(1104), alto: 0.7 + 0.6 * h(1105) }); }
      for (let q = 0; q < 2; q++) if (h(1110 + q * 5) < S.rocas * f * claro) { const [x, z] = lugar(1111 + q * 5); planta('roca', x, z, 1111 + q * 5, h(1113 + q * 5) * 0.6, { esc: 0.6 + 0.9 * h(1114 + q * 5), alto: 0.55 + 0.5 * h(1115 + q * 5) }); }
      for (let g = 0; g < 2; g++) if (h(1130 + g * 8) < S.paja * f * (0.35 + claro * 0.65)) {
        const [x0, z0] = lugar(1131 + g * 8), n = 2 + Math.floor(h(1133 + g * 8) * 4);
        for (let q = 0; q < n; q++) {
          const a = h(1134 + g * 8 + q) * 6.2832, r = 0.03 + 0.12 * h(1140 + g * 8 + q);
          planta('pajon', x0 + Math.cos(a) * r, z0 + Math.sin(a) * r, 1150 + g * 8 + q, h(1133 + g * 8) * 0.6, { esc: 0.8 + 0.6 * h(1160 + g * 8 + q), alto: 0.8 + 0.5 * h(1170 + g * 8 + q) });
        }
      }
    }
    // ---- sotobosque entre los árboles, agrupado con los macizos (mismo ruido de mundo que los racimos).
    function sembrarSuelo(i, j, bio, fuera, d, peso) {
      const S = SUELO[bio];
      if (!S) return;
      const o0 = i - MITAD, p0 = j - MITAD, h = (q) => hash(i, j, q), f = fuera ? lerp(0.85, 0.5, suave(1, 9, d)) : 1;
      const cuenta = (m, q) => Math.floor(m * f) + (h(q) < (m * f) % 1 ? 1 : 0);
      for (const [esp, m, base] of [['helecho', S.hel, 1400], ['arbusto', S.arb, 1500]]) {
        for (let q = 0, n = cuenta(m, base); q < n; q++) {
          const x = o0 + 0.04 + 0.92 * h(base + 1 + q * 5), z = p0 + 0.04 + 0.92 * h(base + 2 + q * 5);
          const suerte = h(base + 3 + q * 5);
          if (sobra(h(base + 6 + q) * peso, esp, x, z) || (suerte > 0.4 && suerte > 0.4 + 0.6 * mancha(x, z))) continue;
          const y = valido(x, z, esp);
          if (y == null) continue;
          nuevo(esp, x, y, z, i, j, base + q, !!fuera, peso, bio, { esc: 0.8 + 0.7 * h(base + 4 + q * 5), alto: 0.8 + 0.5 * h(base + 5 + q * 5), rank: h(base + 6 + q) });
        }
      }
    }
    const salen = {};                                      // bioma → si ya salieron todas las especies que puede dar la rejilla de abajo
    const yaSalieron = (bio) => (salen[bio] ||= [...BIOMA[bio].mez.map(([e]) => e), ...(MONTANA.has(bio) ? ['frailejon', 'matorral', 'cera'] : bio === 'caribe' ? ['cocotero'] : [])].every((e) => especies.has(e)));
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
      const { bio, d, fuera } = biomaEn(i, j);
      if (!bio) continue;
      if (ctx.marco === 'maqueta' && !relieve.enBloque(i, j)) continue;   // en la maqueta no hay tierra fuera del bloque: los árboles flotarían en el vacío
      const P = BIOMA[bio];
      sembrarSuelo(i, j, bio, fuera, d, fuera ? 1 + 0.5 * suave(2, 9, d) : 1);
      if (P.seco) {
        sembrarSeco(i, j, bio, fuera, d, fuera ? 1 + 0.5 * suave(2, 9, d) : 1);
        if (bio !== 'caribe') continue;   // Caribe sigue abajo solo para los cocoteros de la costa
      }
      const cx = i - MEDIO, cz = j - MEDIO, yc = relieve.alturaEn(cx, cz);
      const t = map.at(i, j);
      const esParamo = MONTANA.has(bio) && yc > 0.9;
      let dens = esParamo ? 6 : P.d;
      let peso = 1;
      // Fuera: macizos de selva (densidad plena donde la máscara de mundo es alta) con claros de sotobosque entre ellos; no un grano parejo.
      if (fuera) { peso = 1 + 0.5 * suave(2, 9, d); dens *= lerp(0.85, 0.55, suave(1, 9, d)) * (0.05 + 1.55 * mancha(cx, cz)); }
      else dens *= clamp(0.55 + 0.9 * ruido(i * 0.42, j * 0.42), 0.3, 1.4);
      const n = Math.floor(dens) + (hash(i, j, 401) < dens % 1 ? 1 : 0);
      if (!n) continue;
      const g = Math.ceil(Math.sqrt(n)), paso = g + 1;
      // Borde de meseta (andina y antioqueña): ahí van las palmas de cera.
      let borde = false;
      if ((bio === 'andina' || bio === 'antioquia') && t && relieve.meseta) {
        const m0 = !!relieve.meseta(t);
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = map.at(i + a, j + b); if (q && q.region && !!relieve.meseta(q) !== m0) borde = true; }
      }
      const vistas = yaSalieron(bio);
      for (let k = 0; k < n; k++) {
        const rank = rangoDe(i, j, k, peso);
        if (rank >= sembrada && vistas && porBaldosa.has(CLAVE(i, j))) continue;   // sobra() sin saber todavía la especie ni el punto (ux y uz no se salen de la baldosa)
        const c = (k * paso + Math.floor(hash(i, j, 402) * g * g)) % (g * g);
        const ux = clamp(((c % g) + 0.5 + (hash(i, j, 600 + k) - 0.5) * 0.9) / g, 0.03, 0.97);
        const uz = clamp(((Math.floor(c / g)) + 0.5 + (hash(i, j, 620 + k) - 0.5) * 0.9) / g, 0.03, 0.97);
        const x = i - MITAD + ux, z = j - MITAD + uz;
        // Especie: mezcla del bioma y reglas por lugar.
        let esp = null, r = hash(i, j, 640 + k), acum = 0;
        for (const [e, p] of P.mez) { acum += p; if (r < acum) { esp = e; break; } }
        esp ||= P.mez[0][0];
        const y0 = relieve.alturaEn(x, z);
        if (MONTANA.has(bio) && y0 > 0.95) esp = hash(i, j, 650 + k) < 0.82 ? 'frailejon' : 'matorral';
        else if (borde && hash(i, j, 651 + k) < 0.38) esp = 'cera';
        else if (bio === 'caribe') {
          const dc = relieve.distanciaCosta?.(x, z) ?? 9;
          if (dc > 0.05 && dc < 0.75 && hash(i, j, 652 + k) < 0.7) esp = 'cocotero';
        }
        if (P.seco && esp !== 'cocotero') continue;
        if (sobra(rank, esp, x, z)) continue;
        const y = valido(x, z, esp, y0);
        if (y == null) continue;
        nuevo(esp, x, y, z, i, j, k, !!fuera, peso, bio);
      }
    }
    // Morichales: palmas en las orillas de los ríos que cruzan los Llanos y la Amazonía.
    rios.forEach((r, ri) => {
      const pts = r.puntos;
      for (let s = 0; s < pts.length - 1; s++) {
        const [ax, ay] = pts[s], [bx, by] = pts[s + 1], L = Math.hypot(bx - ax, by - ay), pasos = Math.max(1, Math.round(L / 0.45));
        for (let q = 0; q < pasos; q++) {
          const f = (q + 0.5) / pasos, u = ax + (bx - ax) * f, v = ay + (by - ay) * f;
          const ti = Math.floor(u), tj = Math.floor(v), { bio, fuera, d } = biomaEn(ti, tj);
          if (bio !== 'llanos' && bio !== 'amazonia') continue;
          if (ctx.marco === 'maqueta' && !relieve.enBloque(ti, tj)) continue;
          const nx = -(by - ay) / L, nz = (bx - ax) / L;
          for (const lado of [-1, 1]) {
            if (hash(ri * 100 + s * 10 + q, lado, 660) > 0.62) continue;
            const off = r.ancho * 1.15 + 0.14 + 0.3 * hash(ri + q, s, 661 + lado);
            const x = u + nx * off * lado - MITAD + (hash(q, s, 662) - 0.5) * 0.12, z = v + nz * off * lado - MITAD + (hash(s, q, 663) - 0.5) * 0.12;
            const i = Math.floor(x + MITAD), j = Math.floor(z + MITAD);
            const y = valido(x, z, 'moriche');
            if (y == null) continue;
            nuevo('moriche', x, y, z, i, j, 40 + ri * 7 + q * 2 + (lado > 0 ? 1 : 0), !!fuera, fuera ? 1 + 0.5 * suave(2, 9, d) : 1, bio);
          }
        }
      }
    });
    armarLotes();
    generado = true;
  }

  // Lotes por especie, dimensionados al total generado (los lotes del kit crecen ×2 y reemplazan la malla: aquí no hace falta).
  // INV: la geometría depende de CAL.nivel; si el nivel cambia en vivo se rehacen los lotes (alCambiarCalidad).
  const geos = new Map();           // receta → geometría ya armada
  const geoDe = (esp) => {
    const receta = (nivelLotes === 'celular' && E[esp].baja) || (nivelLotes === 'medio' && E[esp].media) || E[esp].geo;
    let g = geos.get(receta);
    if (!g) geos.set(receta, g = receta());
    return g;
  };
  function armarLotes() {
    for (const l of Object.values(lotes)) l.dispose();
    for (const k of Object.keys(lotes)) delete lotes[k];
    nivelLotes = CAL.nivel;
    const cuenta = Object.fromEntries([...especies].map((esp) => [esp, 0]));
    for (const a of todos) { cuenta[a.esp]++; a.id = -1; }
    for (const [esp, n] of Object.entries(cuenta)) {
      const e = E[esp];
      lotes[esp] = kit.lote(geoDe(esp), e.doble ? matD : matS, n, { padre: ctx.grupos.suelo, sombra: e.sombra && CAL.sombra.vegetacion, nombre: `veg-${esp}` });
    }
    for (const a of todos) a.lote = lotes[a.esp];
  }
  const trisDe = (esp) => geoDe(esp).attributes.position.count / 3;
  const trisActuales = () => { let t = 0; for (const [esp, l] of Object.entries(lotes)) t += l.usados * trisDe(esp); return t; };

  // ---- visibilidad por baldosa
  const solapa = (a) => {
    // ¿La base del tronco queda dentro del lote de una baldosa vecina ocupada (con holgura por la copa)?
    const m = 0.02 + 0.25 * a.radio;
    for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
      if (!di && !dj) continue;
      const ni = a.i + di, nj = a.j + dj;
      if (!bloqueada.has(CLAVE(ni, nj))) continue;
      if (Math.abs(a.x - (ni - MEDIO)) < 0.44 + m && Math.abs(a.z - (nj - MEDIO)) < 0.44 + m) return true;
    }
    return false;
  };
  let despejadas = new Set();   // la baldosa que se mira por dentro y sus vecinas (despejar)
  function ver(a, clave) { return a.rank < corte && !bloqueada.has(clave) && !despejadas.has(clave) && !solapa(a); }
  function poner(a) {
    _q.setFromAxisAngle(_ey, a.ry);
    _m.compose(_p.set(a.x, a.y - 0.006, a.z), _q, _s.set(a.esc * a.asp, a.esc * a.alto, a.esc));
    a.id = a.lote.poner(_m, a.col);
  }
  function refrescar(clave) {
    const b = porBaldosa.get(clave);
    if (!b) return;
    for (const a of b.arboles) {
      const v = ver(a, clave);
      if (v && a.id < 0) poner(a);
      else if (!v && a.id >= 0) { a.lote.quitar(a.id); a.id = -1; }
    }
  }
  // Recalcula el corte: los árboles posibles (libres y sin solape) por rank creciente hasta llenar el tope de triángulos.
  function refrescarTodo() {
    const tope = TOPE_TRIS[CAL.nivel] ?? TOPE_TRIS.alto;
    const cand = [];
    for (const [clave, b] of porBaldosa) {
      if (bloqueada.has(clave)) continue;
      const { i, j } = b, junto = bloqueada.has(CLAVE(i - 1, j - 1)) || bloqueada.has(CLAVE(i, j - 1)) || bloqueada.has(CLAVE(i + 1, j - 1)) || bloqueada.has(CLAVE(i - 1, j)) || bloqueada.has(CLAVE(i + 1, j)) || bloqueada.has(CLAVE(i - 1, j + 1)) || bloqueada.has(CLAVE(i, j + 1)) || bloqueada.has(CLAVE(i + 1, j + 1));
      for (const a of b.arboles) if (a.rank < CAL.vegetacion && !(junto && solapa(a))) cand.push(a);   // sin vecinas ocupadas no hay solape que buscar
    }
    cand.sort((p, q) => p.rank - q.rank);
    corte = CAL.vegetacion;
    let t = 0;
    for (const a of cand) { t += trisDe(a.esp); if (t > tope) { corte = a.rank; break; } }
    for (const clave of porBaldosa.keys()) refrescar(clave);
  }

  function aplicar(c) {
    if (!generado) generar();
    const t = c.w?.t ?? 0;
    if (c.reset) ruinas.clear();
    const nuevo = new Set();
    for (const idx of c.ocupadas) { const q = map.tiles[idx]; if (q) nuevo.add(CLAVE(q.i, q.j)); }
    for (const s of c.oc.slots.values()) if (s.sector === 'agro') nuevo.add(CLAVE(s.tile.i, s.tile.j));   // la parcela agro no entra en ocupadas
    for (const q of c.oc.campo.values()) if (q.uso !== 'monte') nuevo.add(CLAVE(q.tile.i, q.tile.j));
    for (const q of ctx.servicios.vecinos?.lugares ?? []) nuevo.add(CLAVE(q.i, q.j));
    // Baldosas que quedaron libres tras una quiebra, incendio o mudanza guardan escombros o ruina: sin árboles 2 trimestres.
    for (const k of bloqueada) if (!nuevo.has(k) && !c.reset && !ruinas.has(k)) ruinas.set(k, t);
    for (const k of nuevo) ruinas.delete(k);
    for (const [k, t0] of ruinas) if (t - t0 >= 2) ruinas.delete(k); else nuevo.add(k);
    const afectar = new Set();
    const tocar = (k) => { const i = (k % 128) - 40, j = Math.floor(k / 128) - 40; for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) afectar.add(CLAVE(i + di, j + dj)); };
    if (c.reset || tUltimo < 0) { bloqueada = nuevo; refrescarTodo(); }
    else {
      for (const k of nuevo) if (!bloqueada.has(k)) tocar(k);
      for (const k of bloqueada) if (!nuevo.has(k)) tocar(k);
      bloqueada = nuevo;
      for (const k of afectar) refrescar(k);
      if (trisActuales() > (TOPE_TRIS[CAL.nivel] ?? TOPE_TRIS.alto)) refrescarTodo();
    }
    tUltimo = t;
  }

  const api = {
    aplicar,
    // Esconde los árboles de esa baldosa y las ocho de alrededor mientras se mira por dentro (null = vuelven).
    despejar(tile) {
      const antes = despejadas; despejadas = new Set();
      if (tile) for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) despejadas.add(CLAVE(tile.i + di, tile.j + dj));
      for (const k of new Set([...antes, ...despejadas])) refrescar(k);
    },
    actualizar(cuadro) {
      const objetivo = U.uCapaActiva.value ? 1 : 0;
      desat = cuadro.dt > 0 ? desat + (objetivo - desat) * Math.min(1, cuadro.dt * 6) : objetivo;
      for (const m of [matS, matD]) { m.userData.propios.uDesat.value = desat; m.userData.propios.uViento.value = CAL.viento ? 1 : 0; }
    },
    // El gobernador baja la vegetación y la sombra de los árboles en vivo.
    alCambiarCalidad() {
      if (generado && CAL.vegetacion > sembrada) { porBaldosa.clear(); todos.length = 0; generar(); }   // se sembró con el gobernador ya abajo (contexto recuperado) y ahora sube
      else if (generado && CAL.nivel !== nivelLotes) armarLotes();
      for (const [esp, l] of Object.entries(lotes)) { l.opts.sombra = E[esp].sombra && CAL.sombra.vegetacion; l.malla.castShadow = l.opts.sombra; }
      if (generado) refrescarTodo();
    },
    // Árboles visibles (para la comprobación automática de la página de pruebas).
    arboles() { return todos.filter((a) => a.id >= 0).map((a) => ({ esp: a.esp, x: a.x, z: a.z, i: a.i, j: a.j, radio: a.radio })); },
    stats() {
      let arboles = 0, tris = 0, llamadas = 0;
      const porEspecie = {};
      for (const [esp, l] of Object.entries(lotes)) {
        const t = trisDe(esp);
        arboles += l.usados; tris += l.usados * t; if (l.usados) llamadas++;
        porEspecie[esp] = { arboles: l.usados, trisPorArbol: t };
      }
      return { arboles, triangulos: Math.round(tris), tope: TOPE_TRIS[CAL.nivel] ?? TOPE_TRIS.alto, corte: +corte.toFixed(3), llamadas, generados: todos.length, porEspecie };
    },
    dispose() {
      for (const l of Object.values(lotes)) l.dispose();
      for (const g of geos.values()) g.dispose();
      matS.dispose(); matD.dispose();
      porBaldosa.clear(); todos.length = 0;
    },
  };
  ctx.servicios.vegetacion = api;
  return api;
}
