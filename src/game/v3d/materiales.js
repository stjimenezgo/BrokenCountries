// Materiales de la ciudad (A3): fachadas, vidrio, ladrillo, teja, zinc, lotes y suelo, con los patrones en el shader.
// Nombres del contrato: liso, metal, fachada, vidrio, teja, zinc, loteFormal, loteInformal, loteGrava, tierra, emisivo,
// humo, llama, gente, bandera, ponerCapaActiva. Extras propios: ladrillo, vidrioPrisma, banderaOnda, campo.
// INV: sin texturas de imagen. Todo patrón repetido se FILTRA por el área del píxel (cobB con fwidth): promedia solo,
//      sin muaré ni centelleo al alejar; no hay umbrales de «celda < 4 px» que parpadeen.
// INV: los materiales de instancia van en BLANCO (instanceColor los multiplica). Las coordenadas de pared salen del
//      espacio LOCAL de la pieza (vLoc · escala de la instancia): el patrón arranca en la esquina y no depende del mundo.
// TRAMPA: las BANDERAS de estilo viajan en el propio instanceColor sumando 2 al canal (R = vitrina de planta baja,
//      G = nave industrial, B = ventanas a oscuras); el vértice las lee y las resta. Solo valen en fachada/ladrillo/vidrio.
// TRAMPA: vSeed es `flat`. Interpolado, llegaba a cada píxel con un error de ~1e-7 que h21 (muy sensible) amplificaba hasta
//      voltear la ventana encendida/apagada de algunas celdas: puntos blancos y negros tipo dither en las torres de noche.
// TRAMPA: customProgramCacheKey único por material: sin él three comparte el programa por el texto de onBeforeCompile. «metal» lleva la de «liso» a propósito: mismo bloque y mismos defines, solo cambian uniformes.
import * as THREE from 'three';
import { MITAD, N, PALETA, REGION_CODIGO, clamp } from './comun.js';

// ---------------------------------------------------------------- GLSL compartido
const VARY = 'varying vec3 vWP; varying vec3 vLoc; varying vec3 vSz; varying vec3 vNO; varying vec3 vNW; varying vec3 vAxX; varying vec3 vFlg; varying float vBaseH; flat varying float vSeed;';

const GL_COMUN = `
${VARY}
uniform float uNoche; uniform float uDesat; uniform float uLuces[8]; uniform sampler2D uRegiones; uniform vec3 uSolDir; uniform vec3 uSolColor;
uniform float uSelC; uniform float uSelK; uniform float uHovC; uniform float uHovK;
float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
// Integral de una caja periódica (periodo 1, de lo a hi) hasta x: da el promedio EXACTO bajo el píxel (ancho w).
float cdfB(float x, float lo, float hi){ float f = floor(x); return f * (hi - lo) + clamp(x - f - lo, 0.0, hi - lo); }
float cobB(float x, float w, float lo, float hi){ w = max(w, 1e-3); return (cdfB(x + 0.5 * w, lo, hi) - cdfB(x - 0.5 * w, lo, hi)) / w; }
float lejos2(vec2 w){ return smoothstep(0.3, 0.8, max(w.x, w.y)); }
// Código de región (1..7, 0 = mar o fuera) de la baldosa bajo wp, leído de la textura de regiones.
int codRegion(vec3 wp){
  ivec2 t = clamp(ivec2(floor(wp.x + ${MITAD}.0), floor(wp.z + ${MITAD}.0)), ivec2(0), ivec2(${N - 1}));
  return int(texelFetch(uRegiones, t, 0).r * 255.0 + 0.5);
}
// Fracción de ventanas encendidas de la región bajo wp (U.uLuces[código de región]).
float luzRegion(vec3 wp){ return uLuces[clamp(codRegion(wp), 0, 7)]; }
// Región elegida +8 % de luz y el resto −12 % (con el fundido uSelK); región bajo el puntero +5 %.
float luzSeleccion(vec3 wp){
  float c = float(codRegion(wp));
  float f = uSelC > 0.5 ? (abs(c - uSelC) < 0.5 ? 0.08 : -0.12) * uSelK : 0.0;
  f += (uHovC > 0.5 && abs(c - uHovC) < 0.5 && abs(uHovC - uSelC) > 0.5) ? 0.05 * uHovK : 0.0;
  return 1.0 + f;
}
// Tramos de 3 a 5 ventanas contiguas del mismo piso (nada de ventana por ventana).
float tramo(vec2 cell, float seed, float frac){
  float len = 3.0 + floor(h21(vec2(cell.y, seed)) * 3.0);
  float off = floor(h21(vec2(cell.y + 11.0, seed)) * 5.0);
  float run = floor((cell.x + off) / len);
  return step(h21(vec2(run + seed * 7.0, cell.y)), frac);
}
vec3 tibia(float h){ return h < 0.34 ? vec3(1.0, 0.665, 0.323) : (h < 0.67 ? vec3(1.0, 0.57, 0.194) : vec3(1.0, 0.792, 0.527)); }
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
// Tangente horizontal de una cara vertical. TRAMPA: en una cara horizontal cross(up, n) = 0 y normalize daría NaN (negro).
vec3 tangenteH(vec3 n){ return vec3(n.z, 0.0, -n.x) / max(length(n.xz), 1e-4); }
// Reflejo analítico del cielo (degradado + destello del sol) para el vidrio: n = normal de mundo ya facetada.
// Devuelve el color a SUMAR como emisión; de noche se apaga (la luna no destella).
vec3 reflejoCielo(vec3 n, float refuerzo){
  vec3 vd = normalize(vWP - cameraPosition);
  vec3 rf = reflect(vd, n);
  float ndv = clamp(dot(-vd, n), 0.0, 1.0);
  float fres = 0.1 + 0.9 * pow(1.0 - ndv, 4.0);
  vec3 cielo = mix(vec3(0.58, 0.72, 0.9), vec3(0.13, 0.3, 0.62), clamp(rf.y * 1.5, 0.0, 1.0));
  cielo = mix(vec3(0.3, 0.3, 0.29), cielo, step(0.0, rf.y));   // abajo se refleja el pavimento claro de la ciudad
  float dia = 1.0 - uNoche;
  float destello = pow(max(dot(rf, normalize(uSolDir)), 0.0), 120.0) * 5.0;
  return (cielo * fres * 0.5 * refuerzo + uSolColor * destello * refuerzo) * dia;
}
`;

// Coordenadas de pared compartidas por fachada, ladrillo y vidrio. along = distancia desde la esquina de la cara;
// vert = altura sobre la base de la pieza. TRAMPA: las derivadas (fwidth) se piden SIEMPRE, fuera de ramas.
const GL_PARED = `
vec3 nlo = vNO;
bool pared = abs(nlo.y) < 0.5;
float cxz = step(abs(nlo.z), abs(nlo.x));
#ifdef PRISMA
vec2 tg = normalize(vec2(-nlo.z, nlo.x) + 1e-5);
float along = (dot(vLoc.xz, tg) + 0.1545) * vSz.x;
#else
float along = (mix(vLoc.x, vLoc.z, cxz) + 0.5) * mix(vSz.x, vSz.z, cxz);
#endif
float vert = vLoc.y * vSz.y;
float cara = nlo.x > 0.5 ? 1.0 : (nlo.x < -0.5 ? 2.0 : (nlo.z > 0.5 ? 3.0 : 4.0));
float aoPie = mix(0.7, 1.0, smoothstep(0.0, 0.04, vBaseH));
`;

const BLOQUES = {
  // Pared de revoque con rejilla de ventanas: marco claro, antepecho y franja de forjado por piso (PISO = 0,045).
  fachada: `
vec3 base = diffuseColor.rgb;
${GL_PARED}
float estilo = vFlg.r + 2.0 * vFlg.g;
float indus = step(1.5, estilo), vitr = step(0.5, estilo) * (1.0 - indus);
vec2 cel = mix(vec2(0.06, 0.045), vec2(0.12, 0.09), indus);
vec2 q = vec2(along, vert) / cel;
vec2 w = fwidth(q);
float wr = fwidth(along / 0.02);
vec4 pn = indus > 0.5 ? vec4(0.07, 0.93, 0.58, 0.82) : (vitr > 0.5 ? vec4(0.09, 0.91, 0.16, 0.84) : vec4(0.19, 0.81, 0.23, 0.81));
vec4 ov = indus > 0.5 ? vec4(0.04, 0.96, 0.52, 0.88) : (vitr > 0.5 ? vec4(0.04, 0.96, 0.10, 0.90) : vec4(0.13, 0.87, 0.17, 0.87));
vec2 sl = indus > 0.5 ? vec2(0.46, 0.52) : (vitr > 0.5 ? vec2(0.0, 0.0) : vec2(0.10, 0.17));
float pane = cobB(q.x, w.x, pn.x, pn.y) * cobB(q.y, w.y, pn.z, pn.w);
float ext = cobB(q.x, w.x, ov.x, ov.y) * cobB(q.y, w.y, ov.z, ov.w);
float sill = cobB(q.x, w.x, 0.09, 0.91) * cobB(q.y, w.y, sl.x, sl.y);
float losa = cobB(q.y, w.y, 0.90, 1.0);
#ifdef FACHADA_SIMPLE
ext = pane; sill = 0.0; losa = 0.0;
#endif
float rib = indus * cobB(along / 0.02, wr, 0.0, 0.4);
vec2 cid = floor(q);
float hv = h21(cid + cara * 13.0 + vSeed * 91.0);
float lej = lejos2(w);
vec3 wall = base * mix(1.0, aoPie, float(pared));
wall *= 1.0 - 0.10 * rib;
vec3 trim = mix(wall, vec3(0.92, 0.9, 0.86), 0.55);
vec3 vidrio = vec3(0.05, 0.08, 0.11) * mix(0.7 + 0.6 * hv, 1.0, lej);
float cWall = clamp(1.0 - ext - sill - losa, 0.0, 1.0);
vec3 col = wall * cWall + trim * max(ext - pane, 0.0) + vidrio * pane + wall * 0.78 * sill + wall * 0.9 * losa;
float frac = luzRegion(vWP) * (1.0 - vFlg.b);
float encCelda = tramo(cid, vSeed * 31.0 + cara, frac);
float enc = mix(encCelda, frac, lej);
enc = mix(enc, max(enc, 0.6 * frac), vitr);
diffuseColor.rgb = pared ? col : base * 0.74;
fRough = pared ? mix(0.88, 0.16, pane) : 0.95;
fMetal = pared ? 0.5 * pane : 0.0;
fEmis = pared ? tibia(hv) * enc * pane * uNoche * 1.25 + reflejoCielo(normalize(vNW), 0.45) * pane : vec3(0.0);
`,
  // Muro cortina de torre: montante fino, antepecho opaco y vidrio espejado con facetas (la normal varía por panel).
  vidrio: `
vec3 base = diffuseColor.rgb;
${GL_PARED}
vec2 q = vec2(along, vert) / vec2(0.06, 0.045);
vec2 w = fwidth(q);
float gX = cobB(q.x, w.x, 0.08, 1.0);
float vidr = gX * cobB(q.y, w.y, 0.30, 1.0);
float antep = gX * cobB(q.y, w.y, 0.0, 0.30);
float mont = 1.0 - gX;
vec2 cid = floor(q);
float hv = h21(cid + cara * 7.0 + vSeed * 53.0);
float lej = lejos2(w);
vec3 cristal = base * mix(0.5 + 0.5 * hv, 0.75, lej) * mix(1.0, aoPie, float(pared));
vec3 pretil = base * 0.42 + vec3(0.07);
vec3 marco = vec3(0.74, 0.76, 0.78);
float frac = luzRegion(vWP) * (1.0 - vFlg.b);
float enc = mix(tramo(cid, vSeed * 19.0 + cara, frac), frac, lej);
fCell = cid; fJit = pared ? (1.0 - lej) * vidr : 0.0;
vec3 tW = tangenteH(vNW);
vec2 jj = (vec2(h21(cid * 1.3 + 3.1), h21(cid * 2.1 + 8.7)) - 0.5) * 0.12 * fJit;
vec3 nJ = normalize(vNW + tW * jj.x + vec3(0.0, 1.0, 0.0) * jj.y);
diffuseColor.rgb = pared ? cristal * vidr + pretil * antep + marco * mont : vec3(0.55, 0.57, 0.6);
fRough = pared ? 0.14 * vidr + 0.5 * antep + 0.35 * mont : 0.7;
fMetal = pared ? 0.55 * vidr + 0.3 * antep + 0.4 * mont : 0.2;
fEmis = pared ? tibia(hv) * enc * vidr * uNoche * 1.1 + reflejoCielo(nJ, 1.0) * vidr : vec3(0.0);
`,
  // Ladrillo a la vista con traba y pocas ventanas (variante informal).
  ladrillo: `
vec3 base = diffuseColor.rgb;
${GL_PARED}
vec2 bq = vec2(along / 0.024, vert / 0.009);
bq.x += 0.5 * mod(floor(bq.y), 2.0);
vec2 bw = fwidth(bq);
float junta = max(cobB(bq.y, bw.y, 0.0, 0.16), cobB(bq.x, bw.x, 0.0, 0.07));
float lejB = lejos2(bw);
float varB = mix(0.84 + 0.3 * h21(floor(bq) + cara * 5.0 + vSeed * 17.0), 1.0, lejB);
vec2 q = vec2(along, vert) / vec2(0.06, 0.045);
vec2 w = fwidth(q);
vec2 cid = floor(q);
float hv = h21(cid + cara * 9.0 + vSeed * 77.0);
float lej = lejos2(w);
float pres = mix(step(0.5, hv), 0.5, lej);
float pane = cobB(q.x, w.x, 0.22, 0.78) * cobB(q.y, w.y, 0.25, 0.78) * pres;
float marco = cobB(q.x, w.x, 0.17, 0.83) * cobB(q.y, w.y, 0.19, 0.83) * pres - pane;
vec3 ladr = base * varB * mix(1.0, aoPie, float(pared));
vec3 mortero = vec3(0.34, 0.31, 0.27);
vec3 col = mix(ladr, mortero, junta * 0.7);
col = mix(col, col * 0.55, clamp(marco, 0.0, 1.0));
col = mix(col, vec3(0.04, 0.06, 0.08), pane);
float frac = luzRegion(vWP) * (1.0 - vFlg.b);
float enc = mix(tramo(cid, vSeed * 23.0 + cara, frac), frac, lej);
diffuseColor.rgb = pared ? col : base * 0.7;
fRough = pared ? mix(0.95, 0.2, pane) : 0.95;
fMetal = pared ? 0.3 * pane : 0.0;
fEmis = pared ? tibia(hv) * enc * pane * uNoche * 1.1 : vec3(0.0);
`,
  // Teja de barro: hiladas con traba en la dirección de la pendiente (la normal del faldón da el sentido).
  teja: `
vec3 base = diffuseColor.rgb;
vec2 dd = length(vNW.xz) > 0.15 ? normalize(vNW.xz) : normalize(vAxX.xz);
float abajo = dot(vWP.xz, dd) / 0.011;
float cruz = dot(vWP.xz, vec2(-dd.y, dd.x)) / 0.017 + 0.5 * mod(floor(abajo), 2.0);
vec2 tw = fwidth(vec2(cruz, abajo));
float labio = cobB(abajo, tw.y, 0.0, 0.3);
float lateral = cobB(cruz, tw.x, 0.0, 0.08);
float lejT = lejos2(tw);
float varT = mix(0.88 + 0.22 * h21(floor(vec2(cruz, abajo)) + vSeed * 31.0), 1.0, lejT);
diffuseColor.rgb = base * varT * (1.0 - 0.38 * labio - 0.22 * lateral);
fRough = 0.78;
`,
  // Zinc corrugado paralelo a la pendiente, sin óxido: nervaduras y hojas de tono apenas distinto.
  zinc: `
vec3 base = diffuseColor.rgb;
vec2 dd = length(vNW.xz) > 0.15 ? normalize(vNW.xz) : normalize(vAxX.xz);
float cruz = dot(vWP.xz, vec2(-dd.y, dd.x));
float c = cruz / 0.018;
float cw = clamp(fwidth(c), 1e-3, 1.0);
float amp = sin(3.14159 * cw) / (3.14159 * cw);
float onda = 0.5 + 0.5 * sin(c * 6.28318);
float hoja = h21(vec2(floor(cruz / 0.09), vSeed * 41.0));
diffuseColor.rgb = base * (1.0 + (onda - 0.5) * 0.36 * amp) * (0.95 + 0.1 * mix(hoja, 0.5, smoothstep(0.2, 0.6, cw)));
fRough = mix(0.42, 0.55, 1.0 - amp);
fMetal = 0.22;
`,
  // Lote de piedra con juntas cada 0,11 u y bordillo; los costados son muro de contención con hiladas.
  loteFormal: `
vec3 base = diffuseColor.rgb;
vec2 p = vLoc.xz * vSz.xz;
bool arriba = vNO.y > 0.5;
vec2 q = (p + 0.44) / 0.11;
vec2 w = fwidth(q);
float jx = cobB(q.x + 0.06, w.x, 0.0, 0.12), jy = cobB(q.y + 0.06, w.y, 0.0, 0.12);
float junta = jx + jy - jx * jy;
float lej = lejos2(w);
float varP = mix(0.93 + 0.11 * h21(floor(q) + vSeed * 13.0), 1.0, lej);
float m = max(abs(p.x), abs(p.y));
float aa = max(fwidth(m), 1e-4);
float bordillo = smoothstep(0.412 - aa, 0.412 + aa, m);
vec3 piedra = mix(base * varP, base * 0.74, junta * 0.7);
vec3 curb = vec3(0.427, 0.416, 0.392) * 0.55 + base * 0.2;
float hy = vLoc.y * vSz.y;
float hh = fwidth(hy / 0.025);
float hilada = cobB(hy / 0.025, hh, 0.0, 0.1);
diffuseColor.rgb = arriba ? mix(piedra, curb, bordillo) : curb * (1.0 - 0.18 * hilada);
fRough = 0.92;
`,
  // Lote informal: tierra apisonada con grano nítido y borde irregular más oscuro.
  loteInformal: `
vec3 base = diffuseColor.rgb;
vec2 p = vLoc.xz * vSz.xz;
bool arriba = vNO.y > 0.5;
vec2 q = p / 0.03;
vec2 w = fwidth(q);
float lej = smoothstep(0.12, 0.45, max(w.x, w.y));
float gr = mix(h21(floor(q) + vSeed * 7.0), 0.5, lej);
float m = max(abs(p.x), abs(p.y));
float aa = max(fwidth(m), 1e-4);
float borde = smoothstep(0.418 - aa, 0.418 + aa, m);
vec3 tierra = base * (0.9 + 0.2 * gr);
diffuseColor.rgb = arriba ? mix(tierra, base * 0.55, borde) : base * 0.55;
fRough = 1.0;
`,
  // Grava minera: moteado de piedras claras y oscuras.
  loteGrava: `
vec3 base = diffuseColor.rgb;
vec2 p = vLoc.xz * vSz.xz;
bool arriba = vNO.y > 0.5;
vec2 q = p / 0.03;
vec2 w = fwidth(q);
float lej = smoothstep(0.12, 0.45, max(w.x, w.y));   // el moteado se funde antes: a 3 px por piedra se vería estática
float gr = mix(h21(floor(q) + vSeed * 3.0), 0.5, lej);
float m = max(abs(p.x), abs(p.y));
float aa = max(fwidth(m), 1e-4);
float borde = smoothstep(0.418 - aa, 0.418 + aa, m);
vec3 g = base * (0.86 + 0.26 * smoothstep(0.2, 0.8, gr));
diffuseColor.rgb = arriba ? mix(g, base * 0.5, borde) : base * 0.5;
fRough = 1.0;
`,
  // Tierra de taludes y escombreras: estratos horizontales y grano.
  tierra: `
vec3 base = diffuseColor.rgb;
float yy = vWP.y / 0.022;
float yw = fwidth(yy);
float estr = mix(h21(vec2(floor(yy), vSeed * 5.0)), 0.5, smoothstep(0.3, 0.8, yw));
vec2 q = vWP.xz / 0.03;
vec2 w = fwidth(q);
float gr = mix(h21(floor(q) + floor(yy)), 0.5, lejos2(w));
vec3 t = base * (0.78 + 0.18 * estr + 0.16 * gr);
diffuseColor.rgb = vNO.y > 0.5 ? base * (0.9 + 0.2 * gr) : t;
fRough = 1.0;
`,
  // Pintura lisa y metal: solo contacto con el suelo y la capa de datos.
  liso: `
vec3 base = diffuseColor.rgb;
float aoPie = mix(0.7, 1.0, smoothstep(0.0, 0.04, vBaseH));
diffuseColor.rgb = base * mix(1.0, aoPie, step(abs(vNO.y), 0.5));
`,
};

// Cola común: desaturación con capa activa (60 %). La oclusión de contacto va en cada bloque que la usa.
const COLA = 'float lumC = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(lumC), uDesat); diffuseColor.rgb *= luzSeleccion(vWP);';

function parchar(mat, ctx, nombre, bloque, uDesat, S, { prisma = false, simple = false, clave = nombre, uniforms = {} } = {}) {
  const U = ctx.U;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uNoche = U.uNoche; sh.uniforms.uDesat = uDesat;
    sh.uniforms.uSelC = S.uSelC; sh.uniforms.uSelK = S.uSelK; sh.uniforms.uHovC = S.uHovC; sh.uniforms.uHovK = S.uHovK;
    sh.uniforms.uLuces = U.uLuces; sh.uniforms.uRegiones = U.uRegiones; sh.uniforms.uSolDir = U.uSolDir; sh.uniforms.uSolColor = U.uSolColor;
    for (const [k, v] of Object.entries(uniforms)) sh.uniforms[k] = v;
    const defs = (prisma ? '#define PRISMA\n' : '') + (simple ? '#define FACHADA_SIMPLE\n' : '');
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\n${VARY}`)
      .replace('#include <color_vertex>', `#include <color_vertex>
vFlg = vec3(0.0);
#ifdef USE_INSTANCING_COLOR
vFlg = step(vec3(1.5), vColor.rgb); vColor.rgb -= 2.0 * vFlg;
#endif`)
      .replace('#include <project_vertex>', `#include <project_vertex>
{
  mat4 imx = mat4(1.0);
  #ifdef USE_INSTANCING
  imx = instanceMatrix;
  #endif
  vec3 scl = max(vec3(length(imx[0].xyz), length(imx[1].xyz), length(imx[2].xyz)), vec3(1e-4));
  vWP = (modelMatrix * (imx * vec4(transformed, 1.0))).xyz;
  vLoc = transformed; vSz = scl; vNO = objectNormal;
  vNW = normalize(mat3(modelMatrix) * (mat3(imx) * (objectNormal / (scl * scl))));
  vAxX = normalize(mat3(modelMatrix) * imx[0].xyz);
  vBaseH = transformed.y * scl.y;
  vec3 tp = (modelMatrix * (imx * vec4(0.0, 0.0, 0.0, 1.0))).xyz;
  vSeed = fract(sin(dot(floor(tp.xz * 40.0), vec2(12.9898, 78.233))) * 43758.5453);
}`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `${defs}#include <common>\n${GL_COMUN}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float fRough = roughness, fMetal = metalness; vec3 fEmis = vec3(0.0); float fJit = 0.0; vec2 fCell = vec2(0.0);
{
${bloque}
${COLA}
}`)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nroughnessFactor = clamp(fRough, 0.04, 1.0); metalnessFactor = fMetal;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if (fJit > 0.0) {
  vec2 jj = vec2(h21(fCell * 1.3 + 3.1) - 0.5, h21(fCell * 2.1 + 8.7) - 0.5) * 0.12 * fJit;
  vec3 tW = tangenteH(vNW);
  normal = normalize(normal + (viewMatrix * vec4(tW * jj.x + vec3(0.0, 1.0, 0.0) * jj.y, 0.0)).xyz);
}`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += fEmis;');
  };
  mat.customProgramCacheKey = () => `bc3-${clave}`;
  return mat;
}

// Variables declaradas dentro del bloque { } no llegan a la tapa del shader: fRough, fMetal, fEmis, fJit y fCell
// se declaran ANTES de la llave, y el bloque solo las asigna. base/q/etc. quedan locales al bloque.

export function crearMateriales(ctx) {
  const est = (o) => new THREE.MeshStandardMaterial({ color: 0xffffff, ...o });
  const uDesat = { value: 0 };
  // Región elegida y región bajo el puntero (códigos de REGION_CODIGO) con su fundido: los anima animarCiudad.
  const mats = { _uDesat: uDesat, _uSel: { uSelC: { value: 0 }, uSelK: { value: 0 }, uHovC: { value: 0 }, uHovK: { value: 0 } } };
  const P = (nombre, o, bloque, extra) => { mats[nombre] = parchar(est(o), ctx, nombre, bloque, uDesat, mats._uSel, extra); return mats[nombre]; };
  const simple = !(ctx.CAL?.fachadaCompleta ?? true);
  P('liso', { roughness: 0.85 }, BLOQUES.liso);
  P('metal', { roughness: 0.5, metalness: 0.3 }, BLOQUES.liso, { clave: 'liso' });   // metalness baja: sin mapa de entorno un metal puro sale negro
  P('fachada', { roughness: 0.88 }, BLOQUES.fachada, { simple });
  P('vidrio', { roughness: 0.14, metalness: 0.55 }, BLOQUES.vidrio);
  P('vidrioPrisma', { roughness: 0.14, metalness: 0.55 }, BLOQUES.vidrio, { prisma: true });
  P('ladrillo', { roughness: 0.95 }, BLOQUES.ladrillo);
  P('teja', { roughness: 0.78 }, BLOQUES.teja);
  P('zinc', { roughness: 0.45, metalness: 0.22 }, BLOQUES.zinc);
  P('loteFormal', { roughness: 0.92 }, BLOQUES.loteFormal);
  P('loteInformal', { roughness: 1 }, BLOQUES.loteInformal);
  P('loteGrava', { roughness: 1 }, BLOQUES.loteGrava);
  P('tierra', { roughness: 1 }, BLOQUES.tierra);

  // Emisivo: la corona de las torres. De día un acento tenue y de noche brilla (sin halo: es solo color más claro).
  const emisivo = new THREE.MeshBasicMaterial({ color: 0xffffff });
  emisivo.onBeforeCompile = (sh) => {
    sh.uniforms.uNoche = ctx.U.uNoche;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uNoche;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(0.85, 1.7, uNoche);');
  };
  emisivo.customProgramCacheKey = () => 'bc3-emisivo';
  mats.emisivo = emisivo;

  // Material del campo de cultivo: surcos nítidos; el color de la parcela viaja en el atributo de vértice «color» y
  // la dirección (0 = a lo largo de x, 1 = a lo largo de z) y el tipo (+2 = invernadero, 4 = sin surcos, +5 = surcos sobre agua) en aSurco.
  mats.campo = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  mats.campo.onBeforeCompile = (sh) => {
    sh.uniforms.uDesat = uDesat;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSurco; varying float vSurco; varying vec3 vWPc;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvSurco = aSurco; vWPc = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying float vSurco; varying vec3 vWPc; uniform float uDesat;
float cdfB(float x, float lo, float hi){ float f = floor(x); return f * (hi - lo) + clamp(x - f - lo, 0.0, hi - lo); }
float cobB(float x, float w, float lo, float hi){ w = max(w, 1e-3); return (cdfB(x + 0.5 * w, lo, hi) - cdfB(x - 0.5 * w, lo, hi)) / w; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{
  float agua = step(4.5, vSurco), liso = step(3.5, vSurco) - agua, inv = step(1.5, vSurco) - agua - liso;
  float dirz = vSurco - 2.0 * inv - 4.0 * liso - 5.0 * agua;
  float c = mix(vWPc.x, vWPc.z, dirz) / mix(0.042, 0.06, inv);
  float cw = fwidth(c);
  float fila = cobB(c, cw, 0.2, 0.8);
  fila = max(fila, liso);
  vec3 suelo = pow(mix(vec3(0.30, 0.21, 0.13), vec3(0.36, 0.52, 0.56), agua), vec3(2.2));
  vec3 cultivo = diffuseColor.rgb;
  vec3 techo = mix(cultivo, vec3(0.78, 0.82, 0.8), 0.7);
  diffuseColor.rgb = mix(suelo, mix(cultivo, techo, inv), fila);
  float lumC = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(lumC), uDesat);
}`);
  };
  mats.campo.customProgramCacheKey = () => 'bc3-campo';

  // Bandera con onda: la tela es un plano subdividido anclado al asta (x = 0); la onda crece hacia la punta.
  mats.banderaOnda = est({ roughness: 0.85, side: THREE.DoubleSide });
  mats.banderaOnda.onBeforeCompile = (sh) => {
    sh.uniforms.uTiempo = ctx.U.uTiempo;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTiempo;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.z += sin(uTiempo * 4.2 + transformed.x * 9.0) * 0.16 * transformed.x;');
  };
  mats.banderaOnda.customProgramCacheKey = () => 'bc3-banderaOnda';

  // Para los módulos de efectos y sociales (A5): materiales simples sin patrón.
  mats.humo = est({ roughness: 1, flatShading: true });
  mats.llama = new THREE.MeshBasicMaterial({ color: 0xffffff });
  mats.gente = est({ roughness: 0.9 });
  mats.bandera = est({ roughness: 0.9, side: THREE.DoubleSide });

  mats.ponerCapaActiva = (activa) => { ctx.U.uCapaActiva.value = activa ? 1 : 0; };
  mats.dispose = () => {
    for (const m of Object.values(mats)) if (m?.isMaterial) m.dispose();
    const c = mats._ciudad;
    if (c) { for (const g of c.geos) g.dispose(); mats._ciudad = null; }
  };
  ctx.servicios.materiales = mats;
  return mats;
}

// ---------------------------------------------------------------- lotes compartidos por edificios y viviendas
// Cada lote es UNA llamada de dibujo (geometría × material). Los comparten edificios.js y viviendas.js para no
// duplicar llamadas: el presupuesto del diseño es ≤ 40 entre color y sombra.
const aGeo = (g) => { g.deleteAttribute('uv'); return g; };
function geoPrisma(n) {
  const g = new THREE.CylinderGeometry(0.5, 0.5, 1, n, 1).translate(0, 0.5, 0).toNonIndexed();
  g.computeVertexNormals();
  return aGeo(g);
}
// Tela de bandera: x de 0 (asta) a 1, y de 0 a 1, subdividida en 6 para la onda.
function geoBandera() {
  const g = new THREE.PlaneGeometry(1, 1, 6, 1).translate(0.5, 0.5, 0);
  return aGeo(g);
}

export function ciudad(ctx) {
  const mats = ctx.mats;
  if (mats._ciudad) return mats._ciudad;
  const { kit } = ctx;
  const geos = [];
  const mk = (g) => { geos.push(g); return g; };
  const prisma = mk(geoPrisma(10)), bandera = mk(geoBandera());
  const lote = (forma, mat, cap, nombre, sombra = true) => kit.lote(forma, mat, cap, { nombre, sombra, recibe: true });
  // En el celular miden pocos píxeles y son más de mil: con la mitad de caras, de cerca se queda bajo el tope de calidad.js.
  const pocas = ctx.CAL.nivel === 'celular', cil = pocas ? 'cil6' : 'cil12', aro = pocas ? mk(new THREE.TorusGeometry(0.4, 0.1, 4, 12).translate(0, 0.5, 0)) : 'toro';
  const L = {
    fach: lote('caja', mats.fachada, 2048, 'c-fachada'),
    lad: lote('caja', mats.ladrillo, 1024, 'c-ladrillo'),
    vid: lote('caja', mats.vidrio, 256, 'c-vidrio'),
    pri: lote(prisma, mats.vidrioPrisma, 64, 'c-prisma'),
    liso: lote('caja', mats.liso, 1024, 'c-liso'),
    met: lote('caja', mats.metal, 512, 'c-metal'),
    loteF: lote('caja', mats.loteFormal, 512, 'c-loteF', false),
    loteI: lote('caja', mats.loteInformal, 512, 'c-loteI', false),
    loteG: lote('caja', mats.loteGrava, 64, 'c-loteG', false),
    tal: lote('talud', mats.tierra, 256, 'c-talud', false),
    teja: lote('dosAguas', mats.teja, 1024, 'c-teja'),
    cuatro: lote('cuatroAguas', mats.teja, 1024, 'c-cuatro'),
    zincA: lote('dosAguas', mats.zinc, 1024, 'c-zincA'),
    zincC: lote('caja', mats.zinc, 512, 'c-zincC'),
    diente: lote('diente', mats.zinc, 256, 'c-diente'),
    cilL: lote(cil, mats.liso, 512, 'c-cilL'),
    cilM: lote(cil, mats.metal, 512, 'c-cilM'),
    conoM: lote(pocas ? 'cono6' : 'cono12', mats.metal, 128, 'c-conoM'),
    toro: lote(aro, mats.metal, 64, 'c-toro'),
    copa: lote('ico0', mats.liso, 1024, 'c-copa'),
    emi: lote('caja', mats.emisivo, 128, 'c-emisivo', false),
    ban: lote(bandera, mats.banderaOnda, 128, 'c-bandera', false),
  };
  const R = { L, geos, meta: new Map(Object.values(L).map((l) => [l, new Map()])), ultimo: null, luces: false, cola: [], colaIdx: 0, ahora: 0 };
  mats._ciudad = R;
  return R;
}

// Cola de trabajo repartida en cuadros: el relleno de los lotes y las casas se crean en tandas de ~3 ms para que el sync con
// reset (partida nueva) no se alargue. `dueno.gen` cambia al soltar el dueño: la tarea pendiente se descarta sola.
// TRAMPA: performance.now() aquí mide el presupuesto de tiempo del cuadro, no anima nada (INV: nada anima con él).
export function encolar(R, dueno, fn) { R.cola.push({ dueno, gen: dueno.gen ?? 0, fn }); }
function trabajar(R, ms) {
  const t0 = performance.now();
  while (R.colaIdx < R.cola.length && performance.now() - t0 < ms) {
    const it = R.cola[R.colaIdx++];
    if ((it.dueno.gen ?? 0) === it.gen) it.fn(R.ahora);
  }
  if (R.colaIdx >= R.cola.length) { R.cola.length = 0; R.colaIdx = 0; }
}

// Termina de una vez lo encolado: lo usa preparar() (vista3d.js), porque el primer cuadro reemplaza una foto donde las ciudades ya están completas.
export function* vaciarCola(ctx, ahora) { const R = ciudad(ctx); R.ahora = ahora; while (R.cola.length) { trabajar(R, 4); yield; } }

// Registra las piezas de un Grupo para el picking: idx de baldosa por (lote, id). Con idx < 0 no se registra.
export function registrar(R, grupo, idx) {
  for (const p of grupo.piezas) R.meta.get(p.lote)?.set(p.id, idx);
}
export function olvidar(R, grupo) {
  for (const p of grupo.piezas) R.meta.get(p.lote)?.delete(p.id);
}

// Un color con banderas de estilo (ver TRAMPA arriba). Devuelve un THREE.Color con canales > 1.
export function colorConBanderas(hex, { vitrina = false, industrial = false, oscura = false } = {}) {
  const c = new THREE.Color(hex);
  return c.setRGB(c.r + (vitrina ? 2 : 0), c.g + (industrial ? 2 : 0), c.b + (oscura ? 2 : 0));
}

// Luces de ventana por región (transición de 2 s) y desaturación por capa (400 ms). Idempotente por cuadro:
// la llaman edificios y viviendas y la segunda no hace nada. Con dt = 0 (?congelar) salta directo al valor.
export function animarCiudad(ctx, cuadro) {
  const R = ciudad(ctx);
  if (R.ultimo === cuadro) return;
  R.ultimo = cuadro;
  const U = ctx.U, dt = cuadro.dt, snap = !R.luces || !(dt > 0);
  const kL = snap ? 1 : 1 - Math.exp(-dt / 0.65), kD = snap ? 1 : 1 - Math.exp(-dt / 0.13);
  const w = cuadro.w;
  if (w) {
    for (const r of w.regions) {
      const code = REGION_CODIGO[r.id];
      if (code == null) continue;
      const meta = clamp(1 - 2.2 * r.u, 0.15, 0.95);
      U.uLuces.value[code] += (meta - U.uLuces.value[code]) * kL;
    }
    U.uLuces.value[REGION_CODIGO.vecino] = 0.6;
    R.luces = true;
  }
  const d = ctx.mats._uDesat;
  d.value += (U.uCapaActiva.value * 0.6 - d.value) * kD;
  // Región elegida (+8 %, el resto −12 %) y región bajo el puntero: el código cambia de golpe y la fuerza se funde en 300 ms.
  const S = ctx.mats._uSel, paso = snap ? 1 : dt / 0.3;
  const fundir = (cod, k, meta) => {
    if (meta !== 0 && meta !== cod.value) { cod.value = meta; if (!snap) k.value = 0; }
    const obj = meta !== 0 ? 1 : 0;
    k.value = snap ? obj : k.value + Math.sign(obj - k.value) * Math.min(Math.abs(obj - k.value), paso);
  };
  fundir(S.uSelC, S.uSelK, U.uSel.value);
  fundir(S.uHovC, S.uHovK, U.uHover.value);
  R.ahora = cuadro.now;
  trabajar(R, 3);
}

// Tanque de azotea y de barrio: gris acero con tapa clara (el negro puro se leía como un hueco o un ojo sobre el techo).
export const TANQUE = '#6f7c88', TAPA = '#d3dae0';
export { PALETA };
