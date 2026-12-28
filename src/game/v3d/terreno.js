// Terreno (A1): una malla con el relieve de relieve.js y todo el color por fragmento, sin desenfoque ni posproceso.
// - Biomas NÍTIDOS por baldosa (textura de clases, NearestFilter): el corte entre Llanos y Amazonía mide ≤ 2 px; el moteado es ruido
//   de mundo que se apaga con fwidth cuando la celda baja de ~4 px (sin centelleo).
// - Láminas apiladas (maqueta topográfica): tapa plana y canto de ancho constante en planta; si la separación entre curvas baja de
//   ~3 px el patrón se funde con su color medio (sin muaré). Tapas +1,2 % por lámina; canto −14 %.
// - Fronteras por distancia analítica a la arista de baldosa, ancho mínimo en píxeles: crema entre regiones, roja doble hacia el
//   vecino, tenue hacia la tierra de fuera. El borde de color vecino/fuera NO sigue la arista: se decide por pesos bilineales de las 4 baldosas
//   más cercanas con el dominio desviado por ruido de baja frecuencia (esquinas redondeadas de ~0,3 baldosa, sin dientes de sierra en diamante).
// - El contorno oro/blanco de la selección y del puntero es una cinta de geometría en seleccion.js (A6); aquí solo queda el tinte suave de la región.
// - Playa y lecho por distancia a la costa (atributo), cavidad por curvatura (atributo, ≤ 15 %), tinte de capa con fundido.
// - La tierra de fuera continúa Llanos y Amazonía apagada (−35 % de saturación, −10 % de luz). En abierto un anillo plano de pocos
//   triángulos prolonga el borde del dominio hasta el horizonte: no hay borde de mundo. En maqueta, solo las baldosas del bloque.
// INV: la malla usa la rejilla y la diagonal de relieve.js; aplicar() solo cambia COLOR bajo las baldosas ocupadas, nunca la altura.
// TRAMPA: con ?congelar el cuadro trae dt = 0: los fundidos (capa, selección) saltan a su fin en vez de quedarse a medias.
import * as THREE from 'three';
import { MITAD, enAmazonia, PALETA, REGION_CODIGO, BIOMA_CODIGO, rampa, clamp } from './comun.js';
import { selvaDeFuera } from '../vecinos.js';

const LAMINA = 0.08;
const RADIO_ANILLO = 700;
const K_REL = 2.2;                                              // exageración del relieve SOLO en la luz: pendientes de 0,1 se leen como colinas
const hexLin = (h) => new THREE.Color(h);                       // THREE.Color ya guarda lineal
function apagado(hex, mezclaGris = 0) {                         // −35 % de saturación, −10 % de luz (en sRGB)
  const c = new THREE.Color(hex), hsl = {};
  c.getHSL(hsl, THREE.SRGBColorSpace);
  c.setHSL(hsl.h, hsl.s * 0.65, hsl.l * 0.9, THREE.SRGBColorSpace);
  if (mezclaGris) c.lerp(new THREE.Color(PALETA.bioma.fuera), mezclaGris);
  return c;
}
const glsl = (c) => `vec3(${c.r.toFixed(5)}, ${c.g.toFixed(5)}, ${c.b.toFixed(5)})`;

export function crearTerreno(ctx) {
  const { relieve, map, CAL } = ctx;
  const abierto = ctx.marco !== 'maqueta';
  const { G, H, xs, diag, dCosta } = relieve.rejilla;
  const { i0, j0, i1, j1 } = relieve.dominio, DW = i1 - i0, DH = j1 - j0;

  // ---- vértices: posición, normal suave (diferencias centrales con paso no uniforme), distancia a la costa y cavidad
  const nv = G * G;
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), aCosta = new Float32Array(nv), aCav = new Float32Array(nv);
  for (let gj = 0; gj < G; gj++) for (let gi = 0; gi < G; gi++) {
    const g = gj * G + gi, ia = Math.max(0, gi - 1), ib = Math.min(G - 1, gi + 1), ja = Math.max(0, gj - 1), jb = Math.min(G - 1, gj + 1);
    const dx = (H[gj * G + ib] - H[gj * G + ia]) / (xs[ib] - xs[ia]), dz = (H[jb * G + gi] - H[ja * G + gi]) / (xs[jb] - xs[ja]);
    // Normal para la luz: la pendiente suave se exagera ×K_REL (en el núcleo no pasa de 0,1 y no se vería); las laderas fuertes vuelven a la real.
    const kr = 1 + (K_REL - 1) * (1 - Math.min(1, Math.max(0, (Math.hypot(dx, dz) - 0.15) / 0.35))), ex = dx * kr, ez = dz * kr;
    const l = Math.hypot(ex, 1, ez);
    pos[g * 3] = xs[gi]; pos[g * 3 + 1] = H[g]; pos[g * 3 + 2] = xs[gj];
    nor[g * 3] = -ex / l; nor[g * 3 + 1] = 1 / l; nor[g * 3 + 2] = -ez / l;
    aCosta[g] = dCosta[g];
    // Cavidad: el promedio de los vecinos a ±2 celdas contra el vértice, por unidad de distancia. Valle = más oscuro (hasta 15 %).
    const a0 = Math.max(0, gi - 2), a1 = Math.min(G - 1, gi + 2), b0 = Math.max(0, gj - 2), b1 = Math.min(G - 1, gj + 2);
    const prom = H[gj * G + a0] + H[gj * G + a1] + H[b0 * G + gi] + H[b1 * G + gi], dist = Math.abs(xs[a0] - xs[gi]) + Math.abs(xs[a1] - xs[gi]) + Math.abs(xs[b0] - xs[gj]) + Math.abs(xs[b1] - xs[gj]);
    const curv = (prom / 4 - H[g]) / Math.max(0.05, dist / 4);
    aCav[g] = H[g] < -0.02 ? 1 : clamp(1 - 0.45 * curv, 0.85, 1.03);
  }
  let idx = new Uint32Array((G - 1) * (G - 1) * 6), q = 0;
  for (let gj = 0; gj < G - 1; gj++) for (let gi = 0; gi < G - 1; gi++) {
    if (!abierto) {
      const cx = (xs[gi] + xs[gi + 1]) / 2 + MITAD, cz = (xs[gj] + xs[gj + 1]) / 2 + MITAD;
      if (!relieve.enBloque(Math.floor(cx), Math.floor(cz))) continue;
    }
    const a = gj * G + gi, b = a + 1, cc = a + G, d = cc + 1;
    if (diag[gj * (G - 1) + gi]) { idx[q] = a; idx[q + 1] = cc; idx[q + 2] = d; idx[q + 3] = a; idx[q + 4] = d; idx[q + 5] = b; }
    else { idx[q] = a; idx[q + 1] = cc; idx[q + 2] = b; idx[q + 3] = b; idx[q + 4] = cc; idx[q + 5] = d; }
    q += 6;
  }
  if (q < idx.length) idx = idx.slice(0, q);                      // en la maqueta solo van las celdas del bloque
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setAttribute('aCosta', new THREE.BufferAttribute(aCosta, 1));
  geo.setAttribute('aCav', new THREE.BufferAttribute(aCav, 1));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  // La misma cuenta de computeBoundingSphere (centro de la caja y el vértice más lejano) sin pasar cada vértice por Vector3: tomaba un tercio de este módulo.
  {
    let y0 = Infinity, y1 = -Infinity, r2 = 0;
    for (let g = 1; g < pos.length; g += 3) { if (pos[g] < y0) y0 = pos[g]; if (pos[g] > y1) y1 = pos[g]; }
    const cx = (pos[0] + pos[nv * 3 - 3]) * 0.5, cy = (y0 + y1) * 0.5, cz = (pos[2] + pos[nv * 3 - 1]) * 0.5;
    for (let g = 0; g < pos.length; g += 3) { const a = cx - pos[g], b = cy - pos[g + 1], c = cz - pos[g + 2], d2 = a * a + b * b + c * c; if (d2 > r2) r2 = d2; }
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, cy, cz), Math.sqrt(r2));
  }

  // ---- anillo (abierto): prolonga a lo plano el borde del dominio hasta el horizonte; mismas alturas y clases en la costura
  let geoAnillo = null;
  if (abierto) {
    const R = RADIO_ANILLO, lo = xs[0], hi = xs[G - 1];
    const P = [], Nn = [], C = [], I = [];
    const v = (x, y, z, k, cerca) => {                           // cerca = vértice de la costura: conserva la normal de la rejilla
      const n = P.length / 3;
      P.push(x, y, z); C.push(aCosta[k]);
      if (cerca) Nn.push(nor[k * 3], nor[k * 3 + 1], nor[k * 3 + 2]); else Nn.push(0, 1, 0);
      return n;
    };
    const quad = (a, b, c, d) => I.push(a, c, d, a, d, b);       // a,b,c,d = esquina mínima, +x, +z, +x+z (como las celdas)
    const tira = (kk, lado) => {                                 // kk(t) → índice del vértice del borde
      for (let t = 0; t < G - 1; t++) {
        const ka = kk(t), kb = kk(t + 1);
        const xa = pos[ka * 3], za = pos[ka * 3 + 2], xb = pos[kb * 3], zb = pos[kb * 3 + 2], ya = H[ka], yb = H[kb];
        const fa = lado === 'N' ? [xa, -R] : lado === 'S' ? [xa, R] : lado === 'W' ? [-R, za] : [R, za];
        const fb = lado === 'N' ? [xb, -R] : lado === 'S' ? [xb, R] : lado === 'W' ? [-R, zb] : [R, zb];
        const a = v(fa[0], ya, fa[1], ka, false), b = v(fb[0], yb, fb[1], kb, false), c = v(xa, ya, za, ka, true), d = v(xb, yb, zb, kb, true);
        if (lado === 'N') quad(a, b, c, d);
        else if (lado === 'S') quad(c, d, a, b);
        else if (lado === 'W') quad(a, c, b, d);
        else quad(c, a, d, b);
      }
    };
    tira((t) => t, 'N'); tira((t) => (G - 1) * G + t, 'S'); tira((t) => t * G, 'W'); tira((t) => t * G + (G - 1), 'E');
    const esquina = (k, sx, sz) => {                               // sx, sz = ±1: hacia dónde se aleja del dominio
      const x = pos[k * 3], z = pos[k * 3 + 2], y = H[k];
      const w = (px, pz) => v(px, y, pz, k, px === x && pz === z);
      const a = w(sx < 0 ? -R : x, sz < 0 ? -R : z), b = w(sx < 0 ? x : R, sz < 0 ? -R : z);
      const c = w(sx < 0 ? -R : x, sz < 0 ? z : R), d = w(sx < 0 ? x : R, sz < 0 ? z : R);
      quad(a, b, c, d);
    };
    esquina(0, -1, -1); esquina(G - 1, 1, -1); esquina((G - 1) * G, -1, 1); esquina(G * G - 1, 1, 1);
    geoAnillo = new THREE.BufferGeometry();
    geoAnillo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    geoAnillo.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3));
    geoAnillo.setAttribute('aCosta', new THREE.Float32BufferAttribute(C, 1));
    geoAnillo.setAttribute('aCav', new THREE.Float32BufferAttribute(new Float32Array(C.length).fill(1), 1));
    geoAnillo.setIndex(I);
    geoAnillo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), R * 1.6);
  }

  // ---- textura de clases del dominio completo: R = región (0 = mar o fuera), G = bioma, B = 255 si la baldosa toca una frontera con el vecino o con
  // la tierra de fuera (solo ahí el sombreador calcula el borde redondeado), A = ocupada
  const dat = new Uint8Array(DW * DH * 4);
  const bioDe = new Uint8Array(DW * DH);
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
    const t = map.at(i, j), c = relieve.clase(i, j), o = ((j - j0) * DW + (i - i0)) * 4;
    let reg = 0, bio = 0;
    if (c === 'fuera') bio = selvaDeFuera(i, j) ? 10 : BIOMA_CODIGO.fuera;
    else if (c !== 'mar') { reg = REGION_CODIGO[c]; bio = t && enAmazonia(t) ? BIOMA_CODIGO.amazonia : BIOMA_CODIGO[c]; }
    dat.set([reg, bio, 0, 0], o);
    bioDe[(j - j0) * DW + (i - i0)] = bio;
  }
  const exterior = (b) => b === 7 || b === 8 || b === 10;
  for (let j = 0; j < DH; j++) for (let i = 0; i < DW; i++) {
    const b = bioDe[j * DW + i];
    if (!b) continue;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const ii = i + di, jj = j + dj;
      if (ii < 0 || jj < 0 || ii >= DW || jj >= DH) continue;
      const n = bioDe[jj * DW + ii];
      if (n && n !== b && (exterior(n) || exterior(b))) dat[(j * DW + i) * 4 + 2] = 255;
    }
  }
  const texExt = new THREE.DataTexture(dat, DW, DH, THREE.RGBAFormat, THREE.UnsignedByteType);
  texExt.magFilter = texExt.minFilter = THREE.NearestFilter;
  texExt.generateMipmaps = false; texExt.flipY = false;
  texExt.wrapS = texExt.wrapT = THREE.ClampToEdgeWrapping;
  texExt.name = 'terreno-clases'; texExt.needsUpdate = true;

  // ---- material
  const B = PALETA.bioma;
  const BIO = [
    new THREE.Color('#000000'), hexLin(B.caribe), hexLin(B.antioquia), hexLin(B.andina), hexLin(B.santanderes), hexLin(B.pacifico),
    hexLin(B.llanos), hexLin(B.vecino), apagado(B.sabanaFuera, 0.08), hexLin(B.amazonia), apagado(B.amazonia, 0.08),
  ];
  // Amplitud del moteado por bioma: selva y bosque con copa marcada; sabana más suave; vecino y yeso casi liso.
  const AMP = [0, 0.9, 1.5, 1.0, 1.1, 1.6, 0.8, 0.8, 1.1, 1.6, 1.7];
  const k = {
    ARENA: hexLin(PALETA.agua.playa), SOMERO: hexLin(PALETA.agua.lechoSomero), MEDIO: hexLin(PALETA.agua.lechoMedio), HONDO: hexLin(PALETA.agua.lechoHondo),
    ROCA: hexLin('#857662'), ROCA_S: hexLin(B.rocaSantanderes), PARAMO: hexLin(B.paramo), NIEVE: hexLin(B.nieve), YESO: hexLin(B.fueraMaqueta),
    CREMA: hexLin(PALETA.frontera.crema), ROJA: hexLin(PALETA.frontera.roja),
    CALLE: hexLin(PALETA.suelo.calleLocal),
  };
  const U = {
    uExt: { value: texExt }, uOrigen: { value: new THREE.Vector2(i0, j0) }, uDims: { value: new THREE.Vector2(DW, DH) },
    uMaqueta: { value: abierto ? 0 : 1 }, uSelCod: { value: 0 }, uSelK: { value: 0 }, uHovCod: { value: 0 },
    uCapaCol: { value: Array.from({ length: 8 }, () => new THREE.Vector3(0, 0, 0)) }, uCapaK: { value: 0 },
  };
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, metalness: 0 });
  // Nivel de detalle del shader: 0 completo (alto); 1 sin deformar el dominio del ruido, sin la octava fina ni el segundo claro (medio y celular).
  // INV: el costo de este shader en la Intel UHD a 1920x1080 era de ~7 ms por cuadro; el nivel 1 recorta el ruido sin tocar bordes ni fronteras.
  const LIG = CAL.nivel === 'alto' ? 0 : 1;
  mat.customProgramCacheKey = () => 'bc-terreno-a1-v3-lig' + LIG;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aCosta; attribute float aCav; varying vec3 vWPos; varying vec3 vWN; varying float vCosta; varying float vCav;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal); vCosta = aCosta; vCav = aCav;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vWPos; varying vec3 vWN; varying float vCosta; varying float vCav;
uniform sampler2D uExt; uniform vec2 uOrigen; uniform vec2 uDims; uniform float uMaqueta;
uniform float uSelCod; uniform float uSelK; uniform float uHovCod; uniform vec3 uCapaCol[8]; uniform float uCapaK;
const float LAMINA = ${LAMINA.toFixed(3)};
const vec3 BIO[11] = vec3[11](${BIO.map(glsl).join(', ')});
const float AMP[11] = float[11](${AMP.map((a) => a.toFixed(2)).join(', ')});
const vec3 ARENA = ${glsl(k.ARENA)}; const vec3 SOMERO = ${glsl(k.SOMERO)}; const vec3 MEDIO = ${glsl(k.MEDIO)}; const vec3 HONDO = ${glsl(k.HONDO)};
const vec3 ROCA = ${glsl(k.ROCA)}; const vec3 ROCA_S = ${glsl(k.ROCA_S)}; const vec3 PARAMO = ${glsl(k.PARAMO)}; const vec3 NIEVE = ${glsl(k.NIEVE)};
const vec3 YESO = ${glsl(k.YESO)}; const vec3 CREMA = ${glsl(k.CREMA)}; const vec3 ROJA = ${glsl(k.ROJA)};
const vec3 CALLE = ${glsl(k.CALLE)}; const float K_REL = ${K_REL.toFixed(2)};
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
vec4 tex(ivec2 c){ return texelFetch(uExt, clamp(c, ivec2(0), ivec2(uDims) - 1), 0); }
float aaStep(float v, float t){ float w = fwidth(v) * 1.2 + 0.004; return smoothstep(t - w, t + w, v); }   // borde nítido de 1 a 2 px
float lin(float d, float w, float aa){ return 1.0 - smoothstep(w - aa, w + aa, d); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float gRiser = 0.0; float gTerr = 0.0; float gFade = 0.0; vec3 gN = vec3(0.0, 1.0, 0.0); vec3 gSuave = vec3(0.0, 1.0, 0.0);
{
  vec2 tcw = vWPos.xz + ${MITAD}.0 - uOrigen;
  vec2 fl = floor(tcw); vec2 f = tcw - fl;
  bool dentro = tcw.x >= 0.0 && tcw.y >= 0.0 && tcw.x < uDims.x && tcw.y < uDims.y;
  ivec2 ci = ivec2(fl);
  vec4 T0 = tex(ci);
  float reg = floor(T0.r * 255.0 + 0.5), bio = floor(T0.g * 255.0 + 0.5), ocup = T0.a;
  // Vecinas (izquierda, derecha, arriba, abajo): fronteras y suavizado de 1 px entre biomas. fw = baldosas por píxel de la coordenada continua
  // (TRAMPA: la derivada de f = fract(tcw) salta en la arista y rompe las líneas).
  // Las vecinas solo importan cerca de una arista (bordes de bioma, fronteras, contorno): en el resto de la baldosa se ahorran 4 lecturas y los bucles.
  float fwx0 = fwidth(tcw.x) + 1e-5, fwz0 = fwidth(tcw.y) + 1e-5;
  bool cercaArista = min(min(f.x, 1.0 - f.x) / fwx0, min(f.y, 1.0 - f.y) / fwz0) < 24.0 || min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)) < 0.13;
  vec4 tl = T0, tr = T0, tu = T0, td = T0;
  if (cercaArista) { tl = tex(ci + ivec2(-1, 0)); tr = tex(ci + ivec2(1, 0)); tu = tex(ci + ivec2(0, -1)); td = tex(ci + ivec2(0, 1)); }
  // TRAMPA: nada de arreglos con valores calculados (float x[4] = float[4](...)): el compilador de las Mali los rechaza (S0032, «no default precision») y el suelo entero
  // no se dibuja: se ve el agua debajo de los lotes. Un vec4 se indexa igual.
  vec4 nr = floor(vec4(tl.r, tr.r, tu.r, td.r) * 255.0 + 0.5);
  vec4 nb = floor(vec4(tl.g, tr.g, tu.g, td.g) * 255.0 + 0.5);
  vec4 dd = vec4(f.x, 1.0 - f.x, f.y, 1.0 - f.y);
  float fwx = fwidth(tcw.x) + 1e-5, fwz = fwidth(tcw.y) + 1e-5;
  float y = vWPos.y;
  float px = 0.5 * (fwidth(vWPos.x) + fwidth(vWPos.z)) + 1e-6;       // unidades de mundo por píxel
  vec3 wn = normalize(vWN); gSuave = wn;
  float slope = 1.0 - wn.y;
  // TRAMPA: el ruido en (x,z) se estira en las paredes (xz casi no cambia con la altura) y deja rayas finas; se le suma la altura.
  // Giro y deformación del dominio del ruido: con la retícula entera los bordes de las manchas salían rectos y alineados a las baldosas.
  vec2 pr = mat2(0.8, 0.6, -0.6, 0.8) * vWPos.xz;
  vec2 np = pr + vWPos.y * vec2(1.9, -1.3);
  vec2 pw = mat2(0.6, -0.8, 0.8, 0.6) * vWPos.xz;
  ${LIG >= 1 ? '' : 'pw += 1.6 * (vec2(vn(pw * 0.23 + 4.0), vn(pw * 0.23 + 17.0)) - 0.5);'}
  float plano = smoothstep(0.25, 0.7, wn.y);
  float n1 = vn(np * 0.42);
  float fa = 1.0 - smoothstep(0.18, 0.45, 2.6 * px), fb = 1.0 - smoothstep(0.18, 0.45, 7.0 * px);   // octavas que se apagan al alejar
  float n2 = vn(np * 2.6), n3 = ${LIG >= 1 ? '0.5' : 'vn(np * 7.0)'};
  float m0 = vn(pw * 0.075 + 11.0), m1 = vn(pw * 0.19 + 3.0);                          // manchas grandes: parcelas, claros, sombras de nubes
  float mott = (n1 - 0.5) * 0.16 + (n2 - 0.5) * 0.13 * fa * plano + (n3 - 0.5) * 0.11 * fb * plano + (m0 - 0.5) * 0.62 + (m1 - 0.5) * 0.36;
  float aaY = fwidth(y) + 1e-5;
  float lineaF = 0.0, lineaR = 0.0;                                // sobre el borde redondeado: crema país | fuera, roja doble país | vecino
  vec3 col;
  if (bio > 0.5) {
    int bi = int(bio);
    // Borde de bioma sin escalera: en el último píxel antes de la arista, color y parámetros se mezclan con los de la vecina
    // (mezclar solo el color base dejaba el escalón: el moteado y el tinte de «fuera» dependen del bioma).
    float wN = 0.0; int nbi = bi;
    for (int s = 0; s < 4; s++) {
      int q = int(nb[s]);
      if (dentro && q > 0 && q != bi && q < 11) { float w = 0.5 * (1.0 - smoothstep(0.0, 1.0, dd[s] / (s < 2 ? fwx : fwz))); if (w > wN) { wN = w; nbi = q; } }
    }
    // Frontera del vecino y de la tierra de fuera: la clase ganadora sale de los pesos bilineales de las 4 baldosas más cercanas, con el dominio
    // desviado por ruido de baja frecuencia. El borde queda redondeado (~0,3 baldosa) y orgánico, y sigue siendo nítido (1 a 2 px por fwidth).
    // Las baldosas de mar votan por la propia (su orilla es geometría). Las fronteras entre regiones del país NO entran: ahí manda la línea crema.
    if (dentro && T0.b > 0.5 && min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)) < 0.4) {
      vec2 q = tcw + 0.1 * (vec2(vn(vWPos.xz * 0.37 + 5.0), vn(vWPos.xz * 0.37 + 17.0)) - 0.5);
      vec2 cq = q - 0.5; vec2 b0 = floor(cq); vec2 fr = cq - b0;
      ivec2 ib = ivec2(b0);
      vec4 gg = vec4(tex(ib).g, tex(ib + ivec2(1, 0)).g, tex(ib + ivec2(0, 1)).g, tex(ib + ivec2(1, 1)).g) * 255.0 + 0.5;
      gg = floor(gg);
      gg = vec4(gg.x < 0.5 ? bio : gg.x, gg.y < 0.5 ? bio : gg.y, gg.z < 0.5 ? bio : gg.z, gg.w < 0.5 ? bio : gg.w);
      vec4 ww = vec4((1.0 - fr.x) * (1.0 - fr.y), fr.x * (1.0 - fr.y), (1.0 - fr.x) * fr.y, fr.x * fr.y);
      vec4 S = vec4(
        dot(ww, vec4(1.0, float(gg.y == gg.x), float(gg.z == gg.x), float(gg.w == gg.x))),
        dot(ww, vec4(float(gg.x == gg.y), 1.0, float(gg.z == gg.y), float(gg.w == gg.y))),
        dot(ww, vec4(float(gg.x == gg.z), float(gg.y == gg.z), 1.0, float(gg.w == gg.z))),
        dot(ww, vec4(float(gg.x == gg.w), float(gg.y == gg.w), float(gg.z == gg.w), 1.0)));
      // peso de cada esquina por clase: el ganador es la clase de mayor suma; la segunda, la mayor suma entre las esquinas de otra clase
      float m1 = max(max(S.x, S.y), max(S.z, S.w));
      float c1 = m1 == S.x ? gg.x : (m1 == S.y ? gg.y : (m1 == S.z ? gg.z : gg.w));
      vec4 S2 = vec4(gg.x == c1 ? -1.0 : S.x, gg.y == c1 ? -1.0 : S.y, gg.z == c1 ? -1.0 : S.z, gg.w == c1 ? -1.0 : S.w);
      float m2 = max(max(S2.x, S2.y), max(S2.z, S2.w));
      float c2 = m2 == S2.x ? gg.x : (m2 == S2.y ? gg.y : (m2 == S2.z ? gg.z : gg.w));
      bool afuera = (c1 > 6.5 && c1 != 9.0) || (c2 > 6.5 && c2 != 9.0);
      if (m2 > 0.0 && afuera && c1 != c2) {
        // TRAMPA: dentro de este if la derivada es basura donde el cuadro de 2x2 cruza una arista (T0.b cambia) y dejaba rayas de puntos sueltos:
        // se acota con el tamaño real del píxel (el gradiente de m1 - m2 no pasa de ~2 por baldosa y eje).
        float aaS = min(fwidth(m1 - m2) * 1.1, 4.4 * px) + 1e-4;
        bi = int(c1); nbi = int(c2);
        wN = 0.5 * (1.0 - smoothstep(0.0, aaS, m1 - m2));
        bool f1 = c1 == 8.0 || c1 == 10.0, f2 = c2 == 8.0 || c2 == 10.0, p1 = c1 < 6.5 || c1 == 9.0, p2 = c2 < 6.5 || c2 == 9.0;
        if ((f1 && p2) || (f2 && p1)) lineaF = 1.0 - smoothstep(0.6, 1.8, (m1 - m2) / aaS * 1.1);   // distancia al borde en píxeles (m1 - m2 es lineal en el borde)
        if ((c1 == 7.0 && p2) || (c2 == 7.0 && p1)) lineaR = 1.0 - smoothstep(0.7, 1.5, abs((m1 - m2) / aaS * 1.1 - max(3.2, 0.05 / px)));
      }
    }
    col = mix(BIO[bi], BIO[nbi], wN);
    float ampB = mix(AMP[bi], AMP[nbi], wN);
    float fueraW = mix(float(bi == 8 || bi == 10), float(nbi == 8 || nbi == 10), wN);
    float rocaS = mix(float(bi == 4), float(nbi == 4), wN);
    bool fuera = bi == 8 || bi == 10;
    if (fuera && uMaqueta > 0.5) {                                    // yeso de la maqueta con la retícula grabada
      col = YESO;
      float g = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
      col *= 1.0 - 0.07 * lin(g, max(0.012, 0.8 * px), px * 0.7) * float(dentro);
    } else {
      col *= (0.985 + 0.03 * vn(tcw + uOrigen + 7.3)) * (1.0 + mott * ampB);   // ruido de retícula de baldosa: continuo en la arista (el h21 por baldosa dejaba una cuadrícula)
      // Tres tonos por parche en la tierra de fuera y el vecino: seco claro, base y húmedo oscuro (bordes nítidos por fwidth)
      float parche = ${LIG >= 1 ? 'vn(pw * 0.33 + 29.0)' : 'vn(pw * 0.33 + 29.0) * 0.65 + vn(pw * 0.9 + 5.0) * 0.35'};
      col = mix(col, col * vec3(1.22, 1.14, 0.88), aaStep(parche, 0.58) * 0.32 * fueraW);
      col = mix(col, col * vec3(0.86, 0.93, 0.80), (1.0 - aaStep(parche, 0.40)) * 0.34 * fueraW);
      col *= vec3(1.0 + 0.16 * (m1 - 0.5) + 0.1 * (m0 - 0.5), 1.0, 1.0 - 0.18 * (m1 - 0.5) - 0.1 * (m0 - 0.5));   // matiz: parcelas más cálidas y más frías
      float alto = smoothstep(0.12, 0.35, y);
      float roca = smoothstep(0.20, 0.40, slope + 0.08 * (n1 - 0.5)) * alto;
      col = mix(col, mix(ROCA, ROCA_S, rocaS) * (0.9 + 0.2 * n2), roca * mix(0.45 + 0.35 * rocaS, 0.8, fueraW));   // la cordillera del país es verde; la de Santander, de tierra roja
      float par = smoothstep(0.92, 1.12, y + 0.1 * (n1 - 0.5));
      col = mix(col, PARAMO * (0.92 + 0.16 * n1), par * (1.0 - 0.5 * roca) * (1.0 - fueraW));
      float sn = y - 1.45 + 0.10 * (n1 - 0.5) - 0.12 * slope;   // con más peso de la pendiente la nieve salía en jirones
      col = mix(col, NIEVE, smoothstep(-fwidth(sn) - 1e-4, fwidth(sn) + 1e-4, sn));
    }
    float ac = fwidth(vCosta) + 1e-4, ec = 0.2 + 0.1 * (n1 - 0.5);
    float arena = (1.0 - smoothstep(ec - ac, ec + ac, vCosta)) * (1.0 - smoothstep(0.1, 0.2, y)) * step(0.0, vCosta);
    col = mix(col, ARENA * (0.94 + 0.12 * n2), arena);
  } else col = ARENA;
  float d = clamp(-y / 0.6, 0.0, 1.0);
  vec3 lecho = d < 0.5 ? mix(SOMERO, MEDIO, d * 2.0) : mix(MEDIO, HONDO, (d - 0.5) * 2.0);
  col = mix(col, lecho * (0.94 + 0.12 * n2 * fa), 1.0 - smoothstep(-aaY, aaY, y));
  col *= vCav;
  // Láminas: curvas de nivel cada LAMINA. Separación en planta = LAMINA / pendiente; bajo ~3 px se funde (sin muaré).
  if (bio > 0.5 && y > 0.1) {
    gTerr = 1.0;
    float ny = clamp(wn.y, 0.12, 1.0);
    float grad = sqrt(max(1.0 - ny * ny, 0.0)) / ny;
    grad /= mix(K_REL, 1.0, smoothstep(0.35, 1.0, grad));          // pendiente real: la normal viene exagerada ×K_REL
    float hl = y / LAMINA, capa = floor(hl);
    float per = LAMINA / max(grad, 1e-3);
    gFade = smoothstep(2.5, 6.0, per / px);
    float dPlan = (1.0 - fract(hl)) * per;
    float rw = min(0.032, 0.35 * per);
    gRiser = lin(dPlan, rw, px * 0.8) * smoothstep(0.035, 0.09, grad);   // curvas de nivel en laderas suaves; en lo casi llano no hay escalón
    gN = normalize(vec3(wn.x, 0.0, wn.z) + vec3(0.0, 0.5, 0.0));
    float tinte = mix(hl, min(capa, 14.0), gFade);
    col *= 1.0 + 0.012 * min(tinte, 14.0);
    col *= 1.0 - 0.14 * gRiser * gFade;
  }
  // Suelo bajo los lotes y calles: la baldosa ocupada se asienta (el lote la tapa casi toda; queda el borde de calle).
  col = mix(col, CALLE * (0.9 + 0.2 * n2 * fa), 0.3 * ocup * step(0.0, y) * float(dentro));
  // Capa de datos (50 % sobre la región, no sobre el vecino) y tinte suave de la región elegida y del puntero (el contorno lo dibuja seleccion.js).
  if (reg > 0.5 && reg < 6.5) col = mix(col, uCapaCol[int(reg) - 1], 0.5 * uCapaK);
  if (reg > 0.5 && abs(reg - uSelCod) < 0.1) col *= 1.0 + 0.07 * uSelK;
  else if (reg > 0.5 && abs(reg - uHovCod) < 0.1) col *= 1.035;
  // Fronteras (solo con tierra bajo el píxel y cerca de una arista: el resto no tiene nada que dibujar).
  if (dentro && y > -0.02 && cercaArista) {
    bool aN = reg > 0.5 && reg < 6.5;
    float crema = 0.0, casing = 0.0;
    for (int s = 0; s < 4; s++) {
      float n = nr[s], dist = dd[s], fw = s < 2 ? fwx : fwz, aa = fw * 0.8;
      bool bN = n > 0.5 && n < 6.5;
      if (aN && bN && abs(n - reg) > 0.5) {
        float w = max(0.026, 0.9 * fw);
        crema = max(crema, lin(dist, w, aa)); casing = max(casing, lin(dist, w + 1.1 * fw, aa));
      }
    }
    col = mix(col, col * 0.5, casing * 0.4);
    col = mix(col, CREMA, crema * 0.95);
  }
  col = mix(col, ROJA, lineaR * 0.9 * float(dentro && y > -0.02));
  col = mix(col, CREMA * 0.8, lineaF * 0.7 * float(dentro && y > -0.02));   // país | fuera: sigue el borde redondeado, no la arista de baldosa
  diffuseColor.rgb = col;
}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if (gTerr > 0.5) {
  vec3 nLam = normalize(mix(vec3(0.0, 1.0, 0.0), gN, gRiser));
  vec3 nV = normalize((viewMatrix * vec4(normalize(mix(gSuave, nLam, gFade)), 0.0)).xyz);
#if NUM_DIR_LIGHTS > 0
  // TRAMPA: la contrahuella inclinada hacia arriba recibe sol donde la ladera real le da la espalda; ahí el mapa de sombra decide
  // píxel a píxel (acné: damero en la pared a la sombra). Hacia el terminador la normal vuelve a la de la geometría.
  vec3 ngV = normalize((viewMatrix * vec4(gSuave, 0.0)).xyz);
  nV = normalize(mix(ngV, nV, smoothstep(-0.05, 0.3, dot(ngV, directionalLights[0].direction))));
#endif
  normal = nV;
}`);
  };
  mat.name = 'terreno';
  const malla = new THREE.Mesh(geo, mat);
  malla.name = 'terreno';
  malla.castShadow = CAL.sombra.terreno;
  malla.receiveShadow = true;
  malla.frustumCulled = false;
  // INV: el terreno se dibuja al final de los opacos: el early-Z le quita los píxeles que tapan edificios, árboles y el mar hondo (agua.js lo dibuja antes).
  malla.renderOrder = 100;
  ctx.grupos.suelo.add(malla);
  let anillo = null;
  if (geoAnillo) {
    anillo = new THREE.Mesh(geoAnillo, mat);
    anillo.name = 'terreno-anillo';
    anillo.receiveShadow = true; anillo.castShadow = false;
    anillo.frustumCulled = false; anillo.renderOrder = malla.renderOrder;
    ctx.grupos.suelo.add(anillo);
  }


  // ---- capa, selección y puntero (fundidos de 400 y 300 ms)
  const ids = ['caribe', 'antioquia', 'andina', 'santanderes', 'pacifico', 'llanos'];
  const _c = new THREE.Color();
  let capaK = 0, capaMeta = 0, colT = 1;
  const colDe = new Float32Array(18), colA = new Float32Array(18);
  let selMeta = 0, selId = null;
  const colMostrado = (t) => { for (let q = 0; q < 6; q++) U.uCapaCol.value[q].set(colDe[q * 3] + (colA[q * 3] - colDe[q * 3]) * t, colDe[q * 3 + 1] + (colA[q * 3 + 1] - colDe[q * 3 + 1]) * t, colDe[q * 3 + 2] + (colA[q * 3 + 2] - colDe[q * 3 + 2]) * t); };
  const api = {
    malla, anillo,
    uniformes: U,                         // solo lectura: las páginas de prueba miden los fundidos (uCapaK, uSelK)
    triangulos: (idx.length + (geoAnillo ? geoAnillo.index.count : 0)) / 3,
    ponerCapa(ov) {
      if (!ov) { capaMeta = 0; return; }
      const nuevo = new Float32Array(18);
      ids.forEach((id, q) => { rampa(clamp(ov.values?.[id] ?? 0), _c); nuevo.set([_c.r, _c.g, _c.b], q * 3); });
      if (capaMeta === 0 && capaK === 0) { colDe.set(nuevo); colA.set(nuevo); colT = 1; }
      else { // los colores que se ven ahora pasan a ser el origen del fundido
        const t = colT; for (let q = 0; q < 18; q++) colDe[q] = colDe[q] + (colA[q] - colDe[q]) * t;
        colA.set(nuevo); colT = 0;
      }
      colMostrado(colT);
      capaMeta = 1;
    },
    ponerSeleccion(id) {
      if ((id ?? null) !== selId) U.uSelK.value = 0;             // el tinte de la región elegida entra de nuevo en 300 ms
      selId = id ?? null;
      U.uSelCod.value = REGION_CODIGO[selId] ?? 0;
      selMeta = selId ? 1 : 0;
    },
    ponerHover(id) { U.uHovCod.value = REGION_CODIGO[id] ?? 0; },
    // Las baldosas ocupadas se asientan: solo cambia el color del suelo bajo el lote (A del texel de clases).
    aplicar(cambios) {
      const oc = cambios?.ocupadas;
      if (!oc) return;
      let cambio = false;
      const sig = new Uint8Array(DW * DH);
      for (const id of oc) { const i = id % map.cols, j = (id / map.cols) | 0; sig[(j - j0) * DW + (i - i0)] = 255; }
      for (let q = 0; q < sig.length; q++) if (dat[q * 4 + 3] !== sig[q]) { dat[q * 4 + 3] = sig[q]; cambio = true; }
      if (cambio) texExt.needsUpdate = true;
    },
    actualizar(cuadro) {
      const dt = cuadro?.dt ?? 0, congelado = !(dt > 0);
      if (capaK !== capaMeta) capaK = congelado ? capaMeta : (capaMeta > capaK ? Math.min(1, capaK + dt / 0.4) : Math.max(0, capaK - dt / 0.4));
      U.uCapaK.value = capaK;
      if (colT < 1) { colT = congelado ? 1 : Math.min(1, colT + dt / 0.4); colMostrado(colT); }
      if (selMeta && U.uSelK.value < 1) U.uSelK.value = congelado ? 1 : Math.min(1, U.uSelK.value + dt / 0.3);
    },
    alCambiarCalidad(C) { malla.castShadow = C.sombra.terreno; },
    dispose() {
      ctx.grupos.suelo.remove(malla); if (anillo) ctx.grupos.suelo.remove(anillo);
      geo.dispose(); geoAnillo?.dispose(); mat.dispose(); texExt.dispose();
    },
  };
  ctx.servicios.terreno = api;
  return api;
}
