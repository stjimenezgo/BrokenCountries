// Luz, cielo y ciclo de día (A2).
// INV: escribe U.uNoche, U.uSolDir (HACIA la luz clave: sol de día, luna de noche), U.uSolColor, la exposición,
//      environmentIntensity, la niebla y las luces. Además publica en ctx.U lo que leen agua y marco:
//      uCieloAlto, uCieloHoriz, uCieloMar, uCieloSuelo (Color), uSolDisco, uLunaDir (Vector3), uLlaveI (float), uAmbiente (Color).
// INV: la cámara de sombra se ajusta a lo visible y se alinea al texel con extensiones CUANTIZADAS: sin eso las sombras
//      reptan al mover la cámara. Nada de posproceso ni sombras difusas (PCFShadowMap, borde duro).
// TRAMPA: el sol da la vuelta de este a oeste pasando por el sur (+z) y se pone hacia el noroeste (az 210°): a esa hora
//         queda delante de la cámara (que mira al noroeste) y el mar tiene brillos duros; a las 16 h la luz viene de atrás
//         y la izquierda, así una cara visible de cada edificio queda iluminada y la otra en media sombra.
import * as THREE from 'three';
import { PALETA, lerp, clamp, suave } from './comun.js';

const RAD = Math.PI / 180;

// ------------------------------------------------------------ reloj
// Ciclo de 8 min: 06→18 h en 300 s; 18→19:30 en 45 s; 19:30→04:30 en 90 s; 04:30→06 en 45 s. Arranca a las 14:00.
const CICLO_S = 480, OFFSET_S = 200; // a las 14:00 han pasado 200 s desde las 06:00
export function horaDeCiclo(ms) {
  const s = (((ms / 1000 + OFFSET_S) % CICLO_S) + CICLO_S) % CICLO_S;
  let h;
  if (s < 300) h = 6 + (12 * s) / 300;
  else if (s < 345) h = 18 + (1.5 * (s - 300)) / 45;
  else if (s < 435) h = 19.5 + (9 * (s - 345)) / 90;
  else h = 28.5 + (1.5 * (s - 435)) / 45;
  return h % 24;
}

// ------------------------------------------------------------ trayectorias (hora, azimut°, elevación°)
// Azimut medido desde +x (este) hacia +z (sur): 0° = este, 90° = sur, 180° = oeste, 225° = noroeste (hacia donde mira la cámara).
const SOL = [[4.5, 355, -20], [6, 8, 2], [7, 20, 15], [9, 45, 40], [12, 95, 66], [14, 125, 55], [16, 150, 38], [16.8, 185, 28], [17.4, 208, 21], [18, 222, 10], [18.6, 232, 0], [19.5, 245, -14]];
const LUNA = [[18.5, 65, 30], [20, 85, 45], [22, 120, 58], [24, 150, 55], [26, 180, 45], [28.5, 215, 30]];

// Spline cardinal con paso no uniforme (tangentes por diferencias); fuera del rango se sujeta al extremo.
function spline(T, h, col) {
  if (h <= T[0][0]) return T[0][col];
  const n = T.length;
  if (h >= T[n - 1][0]) return T[n - 1][col];
  let k = 0;
  while (h > T[k + 1][0]) k++;
  const [t0, t1] = [T[k][0], T[k + 1][0]], p0 = T[k][col], p1 = T[k + 1][col], dt = t1 - t0, u = (h - t0) / dt;
  const m0 = k > 0 ? ((p1 - T[k - 1][col]) / (t1 - T[k - 1][0])) * dt : p1 - p0;
  const m1 = k + 2 < n ? ((T[k + 2][col] - p0) / (T[k + 2][0] - t0)) * dt : p1 - p0;
  const u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * p1 + (u3 - u2) * m1;
}
function dirDe(az, el, out) {
  const c = Math.cos(el * RAD);
  return out.set(Math.cos(az * RAD) * c, Math.sin(el * RAD), Math.sin(az * RAD) * c);
}

// ------------------------------------------------------------ tabla por hora
// h, cenit, horizonte, mar lejano (bajo el horizonte), color de la luz clave, intensidad clave, hemi cielo, hemi suelo,
// intensidad hemi, exposición (1,0 al mediodía, 1,05 a las 16, 1,15 en el ocaso, 1,35 de noche), entorno.
const NOCHE_K = ['#050b1c', '#12294a', '#0d2340', '#b4c6e6', 1.7, '#566890', '#2a3040', 0.44, 1.35, 0.32];
const K = [
  [0, ...NOCHE_K],
  [4.5, ...NOCHE_K],
  [5.5, '#14224a', '#6a5478', '#1d2c50', '#c8b4d6', 1.4, '#6377a8', '#2e2a34', 0.8, 1.3, 0.34],
  [6.3, '#2f5a9c', '#ffb582', '#4a6a86', '#ffb27a', 1.95, '#9bb3d6', '#5d4a3a', 0.56, 1.15, 0.36],
  [7.6, '#2f78c8', '#e8e0d0', '#2f78a4', '#ffe2b8', 2.7, '#b4cdee', '#6b5a44', 0.55, 1.05, 0.42],
  [10, '#2a74cc', '#cfe4f4', '#2b78a8', '#fff1dc', 3.1, '#b9d4ff', '#7a6a50', 0.55, 1.0, 0.45],
  [13, '#2a70cc', '#d4e5f2', '#2b78a8', '#fff4e6', 3.2, '#b9d4ff', '#7a6a50', 0.55, 1.0, 0.45],
  [16, '#2860b4', '#ecdcc0', '#2f76a2', '#ffe8cc', 3.0, '#b4cce8', '#7a6648', 0.52, 1.05, 0.42],
  [17.3, '#3d62ac', '#f7b87a', '#3e6e94', '#ffc482', 2.5, '#a9bcd8', '#6e543c', 0.5, 1.1, 0.38],
  [18.2, '#2c4a84', '#ea8c60', '#34557a', '#ff9a5c', 1.5, '#8a98c0', '#524038', 0.62, 1.17, 0.36],
  [18.9, '#1a2c5a', '#8c5a62', '#27395c', '#c9b6c4', 1.75, '#6577a8', '#3a3440', 0.95, 1.34, 0.42],
  [19.6, ...NOCHE_K],
  [24, ...NOCHE_K],
];
const KC = K.map((f) => [f[0], ...[1, 2, 3, 4].map((i) => new THREE.Color(f[i])), f[5], new THREE.Color(f[6]), new THREE.Color(f[7]), f[8], f[9], f[10]]);
const _a = new THREE.Color(), _b = new THREE.Color();
// Mezcla la tabla en la hora h y escribe en `s` (objeto con Colors preasignados).
function tabla(h, s) {
  let k = 0;
  while (k < KC.length - 2 && h > KC[k + 1][0]) k++;
  const A = KC[k], B = KC[k + 1], t = clamp((h - A[0]) / (B[0] - A[0]));
  const u = t * t * (3 - 2 * t);
  s.alto.copy(A[1]).lerp(B[1], u); s.horiz.copy(A[2]).lerp(B[2], u); s.mar.copy(A[3]).lerp(B[3], u); s.llave.copy(A[4]).lerp(B[4], u);
  // Mar lejano: conserva su azul hasta el horizonte (solo un toque del color del cielo); la bruma de ras de horizonte la pone MAR_LEJANO.
  s.mar.lerp(s.horiz, 0.06);
  s.llaveI = lerp(A[5], B[5], u);
  s.hemiC.copy(A[6]).lerp(B[6], u); s.hemiS.copy(A[7]).lerp(B[7], u);
  s.hemiI = lerp(A[8], B[8], u); s.expo = lerp(A[9], B[9], u); s.envI = lerp(A[10], B[10], u);
  return s;
}

// ------------------------------------------------------------ cielo (sombreador compartido con marco.js)
export const CIELO_VS = `
varying vec3 vDir;
void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`;
// Color del mar a ras de horizonte. dep = seno del ángulo bajo el horizonte (V.y en el agua, -y en el domo): agua y domo lo
// comparten, así el mar lejano no tiene costura con el cielo y conserva su azul (solo un velo de bruma en el último grado).
export const MAR_LEJANO = `
vec3 marLejano(float dep, vec3 mar, vec3 horiz){ return mix(mar, horiz, 0.17 * exp(-max(dep, 0.0) * 52.0)); }`;
// Degradado analítico cénit → horizonte, horizonte nítido, disco de sol y de luna de borde duro (fwidth), estrellas y nubes facetadas.
// El degradado sube rápido (1 - exp): el panorama (título, elecciones) solo deja ver los primeros ~11° de cielo y ahí debe haber color.
// Con ENTORNO (mapa de reflejos) lo de abajo es el color del suelo, el degradado es el clásico y el sol es más ancho: el vidrio recibe un destello.
export const CIELO_FS = `
uniform vec3 uCieloAlto, uCieloHoriz, uCieloMar, uCieloSuelo, uSolDisco, uLunaDir, uSolColor;
uniform float uNoche, uSolK, uTiempo;
varying vec3 vDir;
float h31(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
// Ruido lineal a trozos sobre malla triangular: sus contornos son polígonos (nubes facetadas, sin curvas blandas).
float tri(vec2 p){
  vec2 s = p + (p.x + p.y) * 0.3660254; vec2 i = floor(s), f = fract(s);
  vec2 a = vec2(step(f.y, f.x), 1.0 - step(f.y, f.x));
  return h21(i) * (1.0 - max(f.x, f.y)) + h21(i + a) * abs(f.x - f.y) + h21(i + vec2(1.0)) * min(f.x, f.y);
}
float nube(vec2 p){ return tri(p) * 0.62 + tri(p * 2.1 + 7.3) * 0.28 + tri(p * 4.3 + 3.1) * 0.10; }
${MAR_LEJANO}
void main(){
  vec3 d = normalize(vDir);
  float y = d.y;
  #ifdef ENTORNO
    vec3 cielo = mix(uCieloHoriz, uCieloAlto, pow(clamp(y, 0.0, 1.0), 0.45));
  #else
    float e = clamp(y, 0.0, 1.0);
    vec3 cielo = mix(uCieloHoriz, uCieloAlto, pow(1.0 - exp(-e * 12.0), 1.25));
    // Resplandor cálido del lado del sol cuando está bajo (tarde y ocaso): una banda baja y ancha de su propio color.
    float bajo = 1.0 - smoothstep(0.12, 0.62, uSolDisco.y);
    float lado = pow(max(dot(normalize(d.xz + 1e-5), normalize(uSolDisco.xz + 1e-5)), 0.0), 2.5);
    cielo = mix(cielo, uSolColor * 1.05, bajo * (0.25 + 0.55 * lado) * (1.0 - smoothstep(0.0, 0.16, e)) * (1.0 - uNoche));
  #endif
  float sd = dot(d, uSolDisco);
  float cal = pow(max(sd, 0.0), 6.0) * 0.10 + pow(max(sd, 0.0), 60.0) * 0.18;
  cielo += uSolColor * cal * (1.0 - uNoche);
  #ifdef ENTORNO
    const float DISCO = 0.9988;
  #else
    const float DISCO = 0.99965;
  #endif
  #ifndef ENTORNO
    // Nubes: pocas, lejanas, de borde duro y dos tonos (cara al sol / cara en sombra). Proyectadas sobre una capa plana: se aplastan
    // hacia el horizonte. Donde una celda mide < ~2 px se funden con el cielo (nada de borde ancho ni muaré) y no tocan el horizonte.
    if (uNoche < 0.98) {                    // sin y > 0 en la condición: fwidth debe correr en todos los píxeles del cuadrante
      vec2 cp = d.xz / (e + 0.06) * 0.55 + vec2(uTiempo * 0.010, uTiempo * 0.004);
      float n0 = nube(cp), nm = nube(cp * 1.04), n1 = nube(cp * 1.08);   // 4 y 8 % hacia el horizonte: ese lado es la base de la nube (medio tono y sombra)
      float fw = max(fwidth(cp.x), fwidth(cp.y));
      float vis = (1.0 - smoothstep(0.30, 0.70, fw)) * smoothstep(0.03, 0.10, e);
      float aa = fwidth(n0) * 0.8 + 1e-4;
      float m0 = smoothstep(0.64 - aa, 0.64 + aa, n0) * vis, mm = smoothstep(0.64 - aa, 0.64 + aa, nm), m1 = smoothstep(0.64 - aa, 0.64 + aa, n1);
      vec3 sc = uSolColor / max(max(uSolColor.r, uSolColor.g), uSolColor.b);
      vec3 cLuz = mix(vec3(1.0), sc, 0.35 + 0.55 * bajo);
      vec3 cSom = mix(uCieloAlto * 1.35, vec3(0.5), 0.5) * mix(0.9, 0.62, bajo);   // cara en sombra: gris azulado (ni marrón ni azul saturado)
      // TRAMPA: el tono no se multiplica por m0; en el borde suavizado daba medio tono claro y cada nube salía con un filete blanco.
      vec3 cMed = mix(cLuz, cSom, 0.45);
      cielo = mix(cielo, mix(cSom, mix(cMed, cLuz, m1), max(mm, m1)), m0 * (1.0 - uNoche));
    }
  #endif
  float aw = fwidth(sd) + 1e-6;
  cielo = mix(cielo, uSolColor * uSolK, smoothstep(DISCO - aw, DISCO + aw, sd));
  float md = dot(d, uLunaDir);
  float mw = fwidth(md) + 1e-6;
  cielo = mix(cielo, vec3(0.78, 0.86, 1.0) * 1.6 * uNoche, smoothstep(0.99955 - mw, 0.99955 + mw, md) * step(0.001, uNoche));
  #ifndef ENTORNO
    if (uNoche > 0.02) {
      // Estrellas: una por celda al azar, con posición, tamaño y brillo propios; borde duro por fwidth.
      vec3 q = d * 170.0; vec3 cell = floor(q); float r = h31(cell);
      vec3 f = fract(q) - 0.5 - (vec3(h31(cell + 3.1), h31(cell + 7.7), h31(cell + 11.3)) - 0.5) * 0.55;
      float l = length(f), sz = mix(0.09, 0.2, fract(r * 37.0)), w = fwidth(l) + 1e-4;
      float st = step(0.982, r) * (1.0 - smoothstep(sz - w, sz + w, l));
      vec3 tinte = mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.9, 0.7), fract(r * 91.0));
      cielo += tinte * st * uNoche * (0.55 + 0.9 * fract(r * 53.0)) * smoothstep(0.0, 0.05, y);
    }
    vec3 abajo = marLejano(-y, uCieloMar, uCieloHoriz);
  #else
    vec3 abajo = uCieloSuelo;
  #endif
  float aa2 = fwidth(y) * 1.2 + 1e-6;
  gl_FragColor = vec4(mix(abajo, cielo, smoothstep(-aa2, aa2, y)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ------------------------------------------------------------ luz
export function crearLuz(ctx) {
  const { scene, renderer, CAL, U } = ctx;
  const abierto = ctx.marco !== 'maqueta';
  // Uniformes que publica luz para agua y marco (objetos {value} vivos: nunca se reemplazan).
  U.uCieloAlto ??= { value: new THREE.Color() };
  U.uCieloHoriz ??= { value: new THREE.Color() };
  U.uCieloMar ??= { value: new THREE.Color() };
  U.uCieloSuelo ??= { value: new THREE.Color() };
  U.uSolDisco ??= { value: new THREE.Vector3(0, 1, 0) };
  U.uLunaDir ??= { value: new THREE.Vector3(0, 1, 0) };
  U.uLlaveI ??= { value: 3 };
  U.uAmbiente ??= { value: new THREE.Color(0.5, 0.5, 0.5) };
  U.uSolK ??= { value: 4 };

  const sol = new THREE.DirectionalLight(0xfff0dc, 3);
  sol.castShadow = true;
  sol.shadow.mapSize.set(CAL.sombra.tam, CAL.sombra.tam);
  sol.shadow.bias = -0.0004;
  sol.shadow.normalBias = 0.02;
  scene.add(sol, sol.target);
  const hemi = new THREE.HemisphereLight(PALETA.luz.hemiCielo, PALETA.luz.hemiSuelo, 0.55);
  scene.add(hemi);
  const contra = new THREE.DirectionalLight(PALETA.luz.contraluz, 0.35);
  contra.visible = CAL.contraluz;
  scene.add(contra, contra.target);
  scene.fog = abierto ? new THREE.Fog(0xffffff, 1e5, 2e5) : null;

  // Mapa de reflejos: el mismo cielo prefiltrado (vidrio y metal reflejan el cielo de la hora). Nada descargado.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const escenaEnv = new THREE.Scene();
  const matEnv = new THREE.ShaderMaterial({
    uniforms: { uCieloAlto: U.uCieloAlto, uCieloHoriz: U.uCieloHoriz, uCieloMar: U.uCieloMar, uCieloSuelo: U.uCieloSuelo, uSolDisco: U.uSolDisco, uLunaDir: U.uLunaDir, uSolColor: U.uSolColor, uNoche: U.uNoche, uSolK: U.uSolK, uTiempo: U.uTiempo },
    vertexShader: CIELO_VS, fragmentShader: CIELO_FS, defines: { ENTORNO: '' }, side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const geoEnv = new THREE.SphereGeometry(50, 32, 16);
  escenaEnv.add(new THREE.Mesh(geoEnv, matEnv));
  let envRT = null, horaEnv = -99;
  const tamEnv = () => (CAL.nivel === 'celular' ? 64 : 128);

  const S = { alto: new THREE.Color(), horiz: new THREE.Color(), mar: new THREE.Color(), llave: new THREE.Color(), llaveI: 1, hemiC: new THREE.Color(), hemiS: new THREE.Color(), hemiI: 1, expo: 1, envI: 0.4 };
  const dirSol = new THREE.Vector3(), dirLuna = new THREE.Vector3(), dir = new THREE.Vector3(0.3, 0.7, 0.6).normalize(), dirContra = new THREE.Vector3();
  let hora = 16, horaPuesta = NaN;

  const api = {
    sol, hemi, contra,
    get hora() { return hora; },
    horaDe: (nowMs) => horaDeCiclo(nowMs),
    estado: () => ({ hora, noche: U.uNoche.value, llaveI: sol.intensity, hemiI: hemi.intensity, expo: renderer.toneMappingExposure, envI: scene.environmentIntensity, dir: dir.toArray(), elevSol: Math.asin(dirSol.y) / RAD }),
    // Pide los programas del mapa de reflejos sin esperarlos y devuelve una textura con su misma forma y nada en la tarjeta: puesta en
    // scene.environment, los materiales se compilan con la clave que tendrán cuando ponerHora haga el de verdad.
    // TRAMPA: lo que empieza por _ es privado de PMREMGenerator (three 0.187, copiado en vendor/). Si al subir three cambia, esto lanza o la clave
    //         no coincide: la imagen queda igual y vuelve la espera del primer cuadro. Se nota en que info().programas crece al dibujar.
    pedirEntorno(destino) {
      const mats = new Set();
      pmrem._setSize(tamEnv());
      pmrem._getSourceTarget(true);
      const falso = pmrem._allocateTarget();
      pmrem._renderCube = (a, b, m) => mats.add(m);   // tapa la del prototipo: _applyPMREM crea sus materiales y no dibuja
      try { pmrem._applyPMREM(falso); } finally { delete pmrem._renderCube; }
      renderer.setRenderTarget(destino);
      try { renderer.compile(escenaEnv, ctx.camara); for (const m of mats) pmrem._compileMaterial(m); } finally { renderer.setRenderTarget(null); }
      return falso.texture;
    },
    ponerHora(h) {
      hora = ((h % 24) + 24) % 24;
      if (hora === horaPuesta) return;
      horaPuesta = hora;
      const hh = hora < 12 ? hora + 24 : hora;            // la tabla de la luna sigue de 18,5 a 28,5 (y se sujeta al extremo de día)
      tabla(hora, S);
      // Sol real (trayectoria) y luna; la luz clave pasa de uno a otra por el atardecer y el amanecer.
      dirDe(spline(SOL, hora < 4.5 ? 4.5 : hora, 1), spline(SOL, hora < 4.5 ? 4.5 : hora, 2), dirSol);
      dirDe(spline(LUNA, hh, 1), spline(LUNA, hh, 2), dirLuna);
      const nb = hora < 12 ? 1 - suave(4.8, 5.9, hora) : suave(18.3, 19.4, hora);
      dir.copy(dirSol).lerp(dirLuna, nb).normalize();
      if (dir.y < 0.12) { dir.y = 0.12; dir.normalize(); }   // nunca rasante total: la sombra no se estira al infinito
      U.uSolDir.value.copy(dir);
      U.uSolDisco.value.copy(dirSol);
      U.uLunaDir.value.copy(dirLuna);
      U.uSolColor.value.copy(S.llave);
      const noche = 1 - suave(5.2, 6.4, hora) * (1 - suave(17.6, 19.0, hora));
      U.uNoche.value = noche;
      U.uSolK.value = lerp(4.2, 2.6, noche);
      sol.color.copy(S.llave);
      sol.intensity = S.llaveI;
      U.uLlaveI.value = S.llaveI;
      hemi.color.copy(S.hemiC); hemi.groundColor.copy(S.hemiS); hemi.intensity = S.hemiI;
      scene.environmentIntensity = S.envI;
      renderer.toneMappingExposure = S.expo;
      U.uCieloAlto.value.copy(S.alto); U.uCieloHoriz.value.copy(S.horiz); U.uCieloMar.value.copy(S.mar);
      U.uCieloSuelo.value.copy(S.hemiS).multiplyScalar(0.9);
      U.uAmbiente.value.copy(S.hemiC).multiplyScalar(S.hemiI).add(_a.copy(S.horiz).lerp(S.alto, 0.5).multiplyScalar(S.envI * 0.5));
      scene.fog?.color.copy(S.horiz).lerp(S.mar, 0.6);
      // Contraluz: fría, del lado opuesto al sol y baja; sin sombra. Separa siluetas y rellena la cara en sombra.
      dirContra.set(-dir.x, lerp(0.45, 0.32, noche), -dir.z).normalize();
      contra.intensity = lerp(0.35, 1.6, noche);     // de noche es el contraluz frío de la luna: modela volúmenes y despega siluetas
      contra.color.set(PALETA.luz.contraluz).lerp(_b.set('#8fb2dc'), noche);
      if (Math.abs(hora - horaEnv) > 0.25 || horaEnv < -50) {
        horaEnv = hora;
        envRT?.dispose();
        envRT = pmrem.fromScene(escenaEnv, 0, 0.1, 100, { size: tamEnv() });
        scene.environment = envRT.texture;
      }
    },
    // Cámara de sombra: caja ortogonal ajustada a lo visible (huella del encuadre sobre el suelo en el espacio de la luz),
    // con extensiones cuantizadas en pasos de ×1,18 y centro alineado al texel: el mapa no cambia de escala al hacer
    // zoom suave y las sombras no reptan al desplazar la cámara. `radio` es solo una cota de respaldo.
    ajustarSombra(camara, objetivo, radio) {
      const tam = CAL.sombra.tam;
      if (sol.shadow.mapSize.x !== tam) { sol.shadow.map?.dispose(); sol.shadow.map = null; sol.shadow.mapSize.set(tam, tam); }
      const right = _r.crossVectors(_up, dir).normalize(), up = _u.crossVectors(dir, right).normalize();
      const y0 = Math.min(ctx.servicios.marco?.pisoY ?? -0.3, -0.3), y1 = 3.2;
      const o = camara.position, lim = Math.max(camara.position.distanceTo(objetivo) * 2.2, radio * 2);
      let xmin = Infinity, xmax = -Infinity, ymin = Infinity, ymax = -Infinity, zmin = Infinity, zmax = -Infinity;
      for (const [nx, ny] of ESQUINAS) {
        _d.set(nx, ny, 0.5).unproject(camara).sub(o).normalize();
        for (const py of [y0, y1]) {
          const t = _d.y < -1e-3 ? (py - o.y) / _d.y : Infinity;
          _p.copy(o).addScaledVector(_d, t > 0 && t < lim ? t : lim);
          const lx = _p.dot(right), ly = _p.dot(up), lz = _p.dot(dir);
          xmin = Math.min(xmin, lx); xmax = Math.max(xmax, lx); ymin = Math.min(ymin, ly); ymax = Math.max(ymax, ly);
          zmin = Math.min(zmin, lz); zmax = Math.max(zmax, lz);
        }
      }
      const cuant = (v) => 3 * Math.pow(1.18, Math.ceil(Math.log(Math.max(v, 3) / 3) / Math.log(1.18)));
      const w = cuant(xmax - xmin + 1.5), h = cuant(ymax - ymin + 1.5);
      const tx = w / tam, ty = h / tam;
      const cx = Math.round((xmin + xmax) / 2 / tx) * tx, cy = Math.round((ymin + ymax) / 2 / ty) * ty;
      const zTop = zmax + 2, rango = zTop - zmin + 4;
      // La posición de la luz se calcula en el espacio de la luz: cx·right + cy·up + zTop·dir (right, up y dir son ortonormales).
      sol.position.set(0, 0, 0).addScaledVector(right, cx).addScaledVector(up, cy).addScaledVector(dir, zTop);
      sol.target.position.copy(sol.position).addScaledVector(dir, -1);
      const c = sol.shadow.camera;
      c.left = -w / 2; c.right = w / 2; c.top = h / 2; c.bottom = -h / 2; c.near = 0.5; c.far = rango + 0.5;
      c.updateProjectionMatrix();
      const texel = Math.max(tx, ty);
      sol.shadow.bias = -0.012 / rango;           // ≈ 0,012 u de desvío: sin acné y sin hueco al pie de los edificios
      sol.shadow.normalBias = Math.max(0.006, texel * 1.1);
      contra.position.copy(objetivo).addScaledVector(dirContra, 40);
      contra.target.position.copy(objetivo);
    },
    alCambiarCalidad(C) {
      contra.visible = C.contraluz;
      horaPuesta = NaN; horaEnv = -99;            // rehace el entorno con el tamaño del nivel
    },
    actualizar() {
      // Niebla leve solo lejos (más allá de 2,2 × la distancia de la cámara): nunca sobre lo jugable.
      const d = ctx.servicios.camara?.distancia ?? 60;
      if (scene.fog) { scene.fog.near = 3 * d; scene.fog.far = 8.5 * d; }
      // Respaldo: sin módulo marco (páginas de prueba parciales) el fondo es el color del horizonte.
      if (!ctx.servicios.marco && !scene.background) scene.background = U.uCieloHoriz.value;
    },
    dispose() {
      scene.remove(sol, sol.target, hemi, contra, contra.target);
      sol.shadow.map?.dispose();
      envRT?.dispose(); pmrem.dispose(); matEnv.dispose(); geoEnv.dispose();
      scene.environment = null; scene.fog = null;
    },
  };
  ctx.servicios.luz = api;
  return api;
}
const ESQUINAS = [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0], [0, 1], [0, -1], [1, 0], [-1, 0]];
const _r = new THREE.Vector3(), _u = new THREE.Vector3(), _d = new THREE.Vector3(), _p = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
