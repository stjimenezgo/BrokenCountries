// Agua (A2): mar y ríos hasta el horizonte, sin trama ni lechosidad.
// El cuerpo de agua es translúcido sobre el lecho que pinta terreno.js (opacidad 0,6 en la orilla → 1 en lo hondo);
// la profundidad sale de la altura del relieve (textura de media precisión remuestreada de relieve.rejilla).
// Oleaje: suma de 5-9 ondas planas con ángulos por el ángulo áureo (isótropo), fase deformada por ruido suave y pendiente analítica
//   por fragmento. TRAMPA: con solo 2 trenes cruzados se dibujan rombos y rayas largas; el ruido de gradiente/valor como pendiente
//   deja la retícula a la vista (creases en el reflejo rasante). Cada onda se apaga por px (u por píxel, fwidth) antes de ser sub-píxel.
// Brillos del sol/luna: teselas duras (umbral del reflejo contra el vector medio, antialias analítico) con una pendiente fina
//   propia; sin lóbulo suave y apagados a distancia. Espuma: banda nítida a partir de la distancia REAL a la costa
//   (canal G de la textura, de relieve.rejilla.dCosta) y rompientes paralelas a la costa que se funden con px.
// INV: nada de sombras sobre el mar (los polígonos de sombra sobre el agua están vetados) ni posproceso.
// INV: lee CAL.ondas en cada cuadro (el gobernador lo cambia en vivo) y todo el tiempo sale de cuadro.t (congelable).
// TRAMPA: fuera del dominio del relieve (abierto) la profundidad vale «hondo»; se funde en 4,5 baldosas para no ver el borde.
import * as THREE from 'three';
import { MITAD, N, clamp } from './comun.js';
import { MAR_LEJANO } from './luz.js';

const VS = `
varying vec3 vWP;
void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWP = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`;

const FS = `
precision highp float;
uniform float uT, uNoche, uFogA, uFogB, uLlaveI, uBorde, uCrestas;
uniform int uN;
uniform vec3 uSolDir, uSolColor, uAlto, uHoriz, uMar, uAmbiente, uSomero, uMedio, uHondo, uEspuma;
uniform vec3 uRio[8];      // tinte del río por código de región (0 = fuera): verde-turquesa hondo con el matiz del bioma
uniform sampler2D uRegiones;
uniform sampler2D uProf;   // R = altura del relieve (m); G = distancia a la costa dentro del agua (negativa en tierra)
uniform vec4 uDom;         // x0, z0, 1/ancho, 1/alto del dominio (mundo)
uniform vec2 uDomMax;      // x1, z1
varying vec3 vWP;

float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
// Ruido de gradiente con derivadas analíticas (interpolación quíntica, C2): sin la retícula de cero-pendiente del ruido de valor,
// que era la trama de rombos. xyz = valor, d/dx, d/dy. Los gradientes son unitarios: valor en ±0,7 y pendiente del orden de 1.
vec2 hg(vec2 i){ float a = 6.28318 * h21(i + 3.7); return vec2(cos(a), sin(a)); }
vec3 gn(vec2 x){
  vec2 i = floor(x), f = fract(x);
  vec2 u = f*f*f*(f*(f*6.0-15.0)+10.0), du = 30.0*f*f*(f*(f-2.0)+1.0);
  vec2 ga = hg(i), gb = hg(i+vec2(1.,0.)), gc = hg(i+vec2(0.,1.)), gd = hg(i+vec2(1.,1.));
  float va = dot(ga, f), vb = dot(gb, f-vec2(1.,0.)), vc = dot(gc, f-vec2(0.,1.)), vd = dot(gd, f-vec2(1.,1.));
  float k = va - vb - vc + vd;
  return vec3(va + u.x*(vb-va) + u.y*(vc-va) + u.x*u.y*k,
              ga + u.x*(gb-ga) + u.y*(gc-ga) + u.x*u.y*(ga-gb-gc+gd) + du*(u.yx*k + vec2(vb,vc) - va));
}
float vn(vec2 p){ return clamp(0.5 + 0.85*gn(p).x, 0.0, 1.0); }

// Peso de una onda de longitud lam (u): se apaga cuando mide menos de ~6 px y entra del todo a más de ~18 px (px = u por píxel).
float peso(float lam, float px){ return 1.0 - smoothstep(lam / 18.0, lam / 6.0, px); }

// Oleaje = suma de ondas planas con ángulos repartidos por el ángulo áureo (isótropo: con solo 2 direcciones cruzadas se dibujan
// rombos), longitudes incommensurables y fase deformada por un ruido suave. Cada onda aporta su pendiente analítica
// A·k·cos(fase) en la dirección de avance; la velocidad sigue la dispersión del agua profunda (ω ∝ √k).
// Cada onda: a = (dir.x, dir.y, k, longitud de onda en u), b = (pendiente, fase inicial, ω = 0,85·√k). Se listan de larga a corta: nmax corta la lista.
// TRAMPA: sin arreglos ni bucle. Con las ondas en un arreglo constante indexado por el contador del bucle, el compilador de D3D lo vuelve una tabla
//         en memoria y el sombreador costó ~2 ms más en la Intel; con constantes sueltas se pliega todo en tiempo de compilación.
// INV: dir, k y ω salen de (ángulo, longitud): si cambia una onda, recalcular esas tres cifras. Se ordenan de larga a corta.
void onda(inout vec2 g, vec2 q, float t, float px, vec4 a, vec3 b){
  float w = peso(a.w, px);
  if (w >= 0.004) g += a.xy * (b.x * w * cos(dot(a.xy, q) * a.z + b.z * t + b.y));   // ya sub-píxel: no gasta el coseno
}
// Deformación de fase de baja frecuencia: rompe la periodicidad de la suma sin crear pliegues. INV: se calcula UNA vez por píxel y se pasa
// a las dos listas (cada gn cuesta 4 gradientes con cos/sin: repetirla era el gasto más caro del sombreador).
vec2 deforma(vec2 p){ return p + 2.5 * vec2(gn(p * 0.06 + 1.7).x, gn(p * 0.06 + 8.3).x); }
// Oleaje de fondo (hasta 9 ondas) y oleaje fino solo para los brillos (hasta 6).
vec2 ondasB(vec2 q, float t, float px, int nmax){
  vec2 g = vec2(0.0);
  onda(g, q, t, px, vec4(0.93937, 0.3429, 0.34907, 18.0), vec3(0.034, 0.7, 0.5022));
  if (nmax > 1) onda(g, q, t, px, vec4(-0.9243, 0.38166, 0.4488, 14.0), vec3(0.036, 2.1, 0.56944));
  if (nmax > 2) onda(g, q, t, px, vec4(0.42378, -0.90577, 0.5712, 11.0), vec3(0.036, 4.4, 0.64241));
  if (nmax > 3) onda(g, q, t, px, vec4(0.31532, 0.94898, 0.7306, 8.6), vec3(0.036, 1.3, 0.72654));
  if (nmax > 4) onda(g, q, t, px, vec4(-0.87352, -0.48679, 0.93779, 6.7), vec3(0.034, 5.2, 0.82314));
  if (nmax > 5) onda(g, q, t, px, vec4(0.97294, -0.23108, 1.2083, 5.2), vec3(0.034, 3.3, 0.93434));
  if (nmax > 6) onda(g, q, t, px, vec4(-0.54736, 0.8369, 1.53248, 4.1), vec3(0.032, 0.2, 1.05225));
  if (nmax > 7) onda(g, q, t, px, vec4(-0.16168, -0.98684, 1.9635, 3.2), vec3(0.03, 2.8, 1.19106));
  if (nmax > 8) onda(g, q, t, px, vec4(0.58168, 0.81342, 2.51327, 2.5), vec3(0.028, 4.9, 1.34753));
  return g;
}
vec2 ondasG(vec2 q, float t, float px, int nmax){
  vec2 g = vec2(0.0);
  onda(g, q, t, px, vec4(0.82534, 0.56464, 3.30694, 1.9), vec3(0.07, 1.1, 1.54572));
  if (nmax > 1) onda(g, q, t, px, vec4(-0.98999, 0.14112, 4.18879, 1.5), vec3(0.07, 3.9, 1.73966));
  if (nmax > 2) onda(g, q, t, px, vec4(0.63469, -0.77276, 5.23599, 1.2), vec3(0.07, 0.4, 1.94499));
  if (nmax > 3) onda(g, q, t, px, vec4(0.07074, 0.99749, 6.61388, 0.95), vec3(0.07, 2.6, 2.18598));
  if (nmax > 4) onda(g, q, t, px, vec4(-0.72593, -0.68777, 8.37758, 0.75), vec3(0.07, 5.5, 2.46024));
  if (nmax > 5) onda(g, q, t, px, vec4(0.995, 0.09983, 10.47198, 0.6), vec3(0.07, 4.2, 2.75064));
  return g;
}

// Cáusticas del lecho somero: red de venas finas (contornos de dos ruidos); 0 sobre la vena. Sin derivadas.
float caustica(vec2 p, float t){
  vec2 q = p * 1.1 + 0.9 * vec2(gn(p*0.7 + t*0.05).x, gn(p*0.7 - t*0.04 + 5.0).x);
  float a = abs(gn(q * 2.1 + vec2(t * 0.08, 0.0)).x * 1.4);
  float b = abs(gn(q * 2.9 + vec2(3.7, -t * 0.07)).x * 1.4);
  return min(a, b);
}

${MAR_LEJANO}

// Marejada: dos trenes de crestas de borde duro, fase deformada por ruido, cortadas en tramos al azar (cada banda se corta distinto: sin barras
// continuas ni trama periódica) y con máscara irregular. Cada cresta se afina con la distancia como las bandas de la perspectiva y se funde
// a su promedio al medir < ~2 px. Lejos (px grande) mandan los trenes largos y dan estructura al mar abierto donde el oleaje fino ya no se
// resuelve. Cerca no hay crestas: unas franjas rectas de ~1 u se ven como paneles; ahí manda el oleaje de las ondas (facetas nítidas).
float tren(vec2 q, vec2 dir, float L, float fase, float ancho, float semilla, float largo){
  float s = dot(q, dir) / L + fase;
  float k = fwidth(s) * 0.9 + 1e-4;
  float a = dot(q, vec2(-dir.y, dir.x)) * largo, b = floor(s) * 3.7 + semilla;           // tramos: ruido de valor 1D propio de cada banda
  float v = mix(h21(vec2(floor(a), b)), h21(vec2(floor(a) + 1.0, b)), smoothstep(0.0, 1.0, fract(a)));
  // INV: el grosor nace de v (0 en la punta, máximo en el centro del tramo): trazo ahusado. Con grosor constante salían franjas de extremos rectos.
  float med = ancho * smoothstep(0.52, 0.92, v), e = abs(fract(s) - 0.5);
  return (1.0 - smoothstep(med - k, med + k, e)) * step(0.002, med) * (1.0 - smoothstep(0.06, 0.20, k));
}
// a = máscara de baja frecuencia (la comparte el color del cuerpo); px = tamaño de un píxel en el mundo.
float crestas(vec2 p, float a, float px){
  float lejos = smoothstep(0.03, 0.10, px);
  if (lejos <= 0.0) return 0.0;                                                  // cerca no hay crestas: tampoco se calcula la deformación
  vec3 n = gn(p * 0.035 + 4.1);                                                  // un solo ruido: su valor y su pendiente son dos campos suaves distintos
  vec2 q = p + 3.0 * vec2(n.x, n.y * 0.5);
  return uCrestas * lejos * (tren(q, vec2(0.866, 0.5), 2.9, 0.0, 0.065, 1.3, 0.42) * smoothstep(0.25, 0.55, a)
                       + 0.8 * tren(q, vec2(0.574, 0.819), 4.7, 0.37, 0.050, 8.1, 0.27) * smoothstep(0.30, 0.65, 1.0 - a));
}

// Tinte del río de una baldosa (ij = índice de baldosa, con la textura de regiones en NearestFilter).
vec3 tintRio(vec2 ij){
  int c = int(texture2D(uRegiones, clamp((ij + 0.5) / ${N}.0, 0.5 / ${N}.0, ${N - 0.5} / ${N}.0)).r * 255.0 + 0.5);
  return uRio[c < 8 ? c : 0];
}

void main(){
  vec2 p = vWP.xz;
  float px = max(length(fwidth(p)), 1e-4);                     // tamaño de un píxel en el mundo
  vec2 uvp = (p - uDom.xy) * uDom.zw;
  vec2 pr = texture2D(uProf, uvp).rg;
  float aaC = fwidth(pr.g) * 1.3 + 1e-4;                       // derivadas fuera de toda rama: deben ser uniformes
  float de = min(min(p.x - uDom.x, uDomMax.x - p.x), min(p.y - uDom.y, uDomMax.y - p.y));
  // Borde del dominio: solo el mar ABIERTO toma la profundidad del borde; un río que lo cruza conserva la suya (no se vuelve azul de mar).
  float d = max(-pr.r, 1.3 * (1.0 - smoothstep(0.0, 4.5, de)) * uBorde * smoothstep(0.7, 2.0, pr.g));   // profundidad: + bajo el mar, − en tierra
#ifdef PASO_OPACO
  if (d < 0.5) discard;                                        // lo hondo (opacidad 1) va en una pasada opaca que escribe profundidad
  const float rio = 0.0;
#endif
#ifdef PASO_ALFA
  if (d >= 0.5) discard;                                       // la orilla somera sí deja ver el lecho
  // ¿río o mar? En un río estrecho los vecinos a 1 u son tierra (distancia a la costa < 0); en la costa del mar hay agua mar adentro.
  vec2 u1 = vec2(1.0, 0.0) * uDom.zw, u2 = vec2(0.0, 1.0) * uDom.zw;
  float dcN = max(max(texture2D(uProf, uvp + u1).g, texture2D(uProf, uvp - u1).g), max(texture2D(uProf, uvp + u2).g, texture2D(uProf, uvp - u2).g));
  float rio = 1.0 - smoothstep(0.45, 1.1, dcN);
#endif

  // Oleaje de fondo: 5-9 ondas (uN) de larga a corta; cada una se apaga sola cuando deja de resolverse (px). Con vista rasante el detalle
  // se funde (la perspectiva lo comprime en rayas largas que parecen desenfoque de movimiento) y deja el trabajo a las crestas.
  vec3 V = normalize(cameraPosition - vWP);
  float det = smoothstep(0.10, 0.50, V.y);
  vec2 g = vec2(0.0), qw = p;
  if (det > 0.003) { qw = deforma(p); g = ondasB(qw, uT, px, uN >= 4 ? 9 : (uN >= 3 ? 7 : 5)) * det; }
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 L = normalize(uSolDir);
  vec3 R = reflect(-V, N);
  // Fresnel con la normal casi lisa y con tope: el mar lejano refleja un cielo AZUL (no el blanco del horizonte) y no se vuelve lechoso.
  float fres = min(0.02 + 0.98 * pow(1.0 - max(V.y, 0.0), 5.0), mix(0.30, 0.20, rio));

  // Color del cuerpo: bandas de profundidad nítidas (borde de ~1 px por fwidth) mezcladas con el degradado liso: lee como carta náutica.
  float fd = fwidth(d) * 1.3 + 1e-4;
  vec3 cb = mix(uSomero, uMedio, smoothstep(0.07 - fd, 0.07 + fd, d));
  cb = mix(cb, mix(uMedio, uHondo, 0.5), smoothstep(0.22 - fd, 0.22 + fd, d));
  cb = mix(cb, uHondo, smoothstep(0.48 - fd, 0.48 + fd, d));
  vec3 cg = mix(mix(uSomero, uMedio, smoothstep(0.0, 0.2, d)), uHondo, smoothstep(0.2, 0.62, d));
  vec3 cuerpo = mix(cg, cb, 0.6);
  float lf = vn(p * 0.05 + 2.3);                               // baja frecuencia: matiz suave de la marejada (sin manchas)
  cuerpo *= 0.95 + 0.10 * lf;
  cuerpo = mix(cuerpo, mix(uMedio, uSomero, 0.55) * 1.25, clamp(crestas(p, lf, px), 0.0, 1.0));   // cresta = tramo más claro y turquesa
  // Río: verde-turquesa hondo con el matiz del bioma (mezcla bilineal de las 4 baldosas vecinas: sin costura en el borde de región).
  if (rio > 0.01) {
    vec2 t = p + ${MITAD}.0 - 0.5, f = fract(t), i0 = floor(t);
    vec3 tr = mix(mix(tintRio(i0), tintRio(i0 + vec2(1.0, 0.0)), f.x), mix(tintRio(i0 + vec2(0.0, 1.0)), tintRio(i0 + vec2(1.0)), f.x), f.y);
    cuerpo = mix(cuerpo, mix(tr, tr * 0.62, smoothstep(0.03, 0.30, d)), rio);
  }
  // Facetas del oleaje: más claro donde la superficie mira a la luz, más oscuro donde se aparta, en 5 niveles de borde duro (1 px por
  // fwidth): son los contornos del campo de pendientes de las ondas, no una trama; el oleaje se lee como facetas nítidas, no como mancha.
  float fx = dot(g, normalize(L.xz + 1e-4)) / 0.07;
  float lv = fx / (1.0 + abs(fx)) * 2.6, wq = fwidth(lv) * 0.8 + 1e-3;
  float fq = floor(lv) + smoothstep(0.5 - wq, 0.5 + wq, fract(lv)) - 0.5;
  cuerpo = cuerpo * (1.0 + 0.10 * clamp(fq, -2.0, 2.0)) + clamp(fq, -2.0, 2.0) * vec3(0.004, 0.016, 0.026) * (1.0 - rio);   // lo aditivo: sobre el azul hondo lo multiplicativo no se ve
  vec3 luz = uAmbiente * (1.0 - 0.5 * uNoche) + uSolColor * uLlaveI * max(dot(N, L), 0.0) * 0.30 * (1.0 - 0.5 * uNoche);
  vec3 col = cuerpo * luz;

  // Cáusticas sobre el lecho somero: venas finas y cortadas en tramos (una red entera de lazos parecería una huella dactilar).
  if (d < 0.35 && uN >= 3) {
    float c = caustica(p, uT);
    float tramo = smoothstep(0.05, 0.35, gn(p * 0.9 + 11.0).x * 1.4 + 0.5);
    float cau = (1.0 - smoothstep(0.015, 0.06, c)) * tramo * (1.0 - smoothstep(0.05, 0.30, d)) * (1.0 - smoothstep(0.03, 0.08, px)) * (1.0 - rio);
    col += uSolColor * 0.12 * cau * (1.0 - uNoche);
  }

  // Reflejo del cielo de la hora con Fresnel (poco en vista cenital, más hacia el horizonte). El degradado es el del domo: sube rápido.
  // Refleja el azul del cielo (con un toque del horizonte), no el blanco del horizonte: el mar rasante se vería gris lavanda.
  vec3 cielo = mix(uAlto, uHoriz, 0.22 * exp(-max(R.y, 0.0) * 14.0)) * 1.18;
  col = mix(col, cielo, fres);

  // Brillos del sol (o de la luna): teselas duras. La pendiente fina PROPIA del brillo es isótropa (manchas, no rayas) y se umbraliza
  // el reflejo contra el vector medio H con antialias analítico. Sin lóbulo suave. Solo cerca: lejos (px grande) no hay brillo.
  vec3 H = normalize(L + V);
  vec2 gb = g;
  if (px < 0.10 && det > 0.003) gb += ondasG(qw, uT, px, uN >= 4 ? 6 : (uN >= 3 ? 5 : 4)) * det;
  float s = dot(normalize(vec3(-gb.x, 1.0, -gb.y)), H), aa = fwidth(s) * 1.1 + 1e-5;
  float destello = smoothstep(0.9964 - aa, 0.9964 + aa, s);
  vec3 brillar = mix(uSolColor, vec3(1.0), 0.55) * (2.6 - 1.6 * uNoche);
  col += brillar * destello * (1.0 - smoothstep(0.04, 0.10, px)) * (1.0 - 0.7 * rio);

  // Espuma: distancia REAL a la costa (canal G). En el mar, banda de orilla y rompientes paralelas a la costa; en un río, solo espuma
  // donde el lecho tiene pendiente (rápidos). Lejos de la costa no hay nada que calcular.
  float alfa = mix(0.70, 1.0, smoothstep(0.0, 0.5, d));
  alfa = mix(alfa, 0.96, rio);
  float dc = max(pr.g, 0.0);
  if (dc < 0.7) {
    vec2 e = vec2(0.14, 0.0);
    float dxp = -texture2D(uProf, uvp + e.xy * uDom.zw).r, dxm = -texture2D(uProf, uvp - e.xy * uDom.zw).r;
    float dzp = -texture2D(uProf, uvp + e.yx * uDom.zw).r, dzm = -texture2D(uProf, uvp - e.yx * uDom.zw).r;
    float dmax = max(max(dxp, dxm), max(dzp, dzm));           // en un río angosto el lecho nunca es hondo
    float cuanto = mix(mix(0.35, 1.0, smoothstep(0.05, 0.20, dmax)), 0.85, rio);
    float ruido = vn(p * 3.1 + uT * 0.25);
    // TRAMPA: en un río el relieve da dc = 0 y profundidad ≈ 0 en TODO el cauce (la rejilla es más gruesa que el río): la banda de
    //         orilla lo cubriría entero de blanco. En ríos no hay orilla; solo rápidos donde el lecho tiene pendiente.
    float ancho = 0.10 + 0.035 * ruido;
    float orilla = (1.0 - smoothstep(ancho - aaC, ancho + aaC, dc)) * (1.0 - rio);
    float fase = fract(dc * 5.0 - uT * 0.30 + vn(p * 1.3) * 0.5);
    float rompe = (1.0 - smoothstep(0.20 - aaC * 5.0, 0.20 + aaC * 5.0, fase)) * (1.0 - smoothstep(0.14, 0.60, dc)) * step(0.13, dc) * smoothstep(0.0, 0.5, ruido + 0.15);
    rompe *= (1.0 - smoothstep(0.025, 0.06, px)) * (1.0 - rio);   // lejos las rompientes serían rayas sub-píxel: se funden
    float pend = smoothstep(0.55, 1.4, length(vec2(dxp - dxm, dzp - dzm)) / 0.28);
    float rapido = rio * pend * smoothstep(0.30, 0.70, ruido) * (1.0 - smoothstep(0.03, 0.07, px));
    float espuma = max(max(orilla, rompe * 0.8) * cuanto, rapido * 0.9);
    col = mix(col, uEspuma * luz * 1.15, espuma);
    alfa = mix(alfa, 0.95, espuma);
  }

  // Lejos, el mar se funde con el color del mar a ras de horizonte (el mismo que el domo bajo la línea del horizonte): sin costura.
  float dist = distance(cameraPosition, vWP);
  float niebla = smoothstep(uFogA, uFogB, dist);
  col = mix(col, marLejano(V.y, uMar, uHoriz), niebla);
  alfa = mix(alfa, 1.0, niebla);

#ifdef PASO_OPACO
  gl_FragColor = vec4(col, 1.0);
#else
  gl_FragColor = vec4(col, alfa);
#endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function crearAgua(ctx) {
  const { relieve, CAL, U } = ctx;
  const abierto = ctx.marco !== 'maqueta';
  const { i0, j0, i1, j1 } = relieve.dominio;
  const x0 = i0 - MITAD, z0 = j0 - MITAD, x1 = i1 - MITAD, z1 = j1 - MITAD;

  // ---- textura de profundidad: altura del relieve (m) remuestreada a una rejilla uniforme de media precisión.
  const res = clamp(Math.round(CAL.subdiv), 4, 8);            // muestras por baldosa
  const W = (i1 - i0) * res, H = (j1 - j0) * res;
  const datos = new Uint16Array(W * H * 2);                   // R = altura, G = distancia a la costa dentro del agua (− en tierra)
  {
    const { G, H: Hr, xs, dCosta } = relieve.rejilla;
    const idx = new Int32Array(W), frac = new Float32Array(W), idz = new Int32Array(H), fraz = new Float32Array(H);
    const celdas = (n, x0m, out, fr) => {
      let c = 0;
      for (let k = 0; k < n; k++) {
        const x = x0m + (k + 0.5) / res;
        while (c < G - 2 && xs[c + 1] <= x) c++;
        out[k] = c; fr[k] = clamp((x - xs[c]) / (xs[c + 1] - xs[c]));
      }
    };
    celdas(W, x0, idx, frac); celdas(H, z0, idz, fraz);
    for (let b = 0; b < H; b++) for (let a = 0; a < W; a++) {
      const k = idz[b] * G + idx[a], fx = frac[a], fz = fraz[b];
      const w00 = (1 - fx) * (1 - fz), w10 = fx * (1 - fz), w01 = (1 - fx) * fz, w11 = fx * fz;
      const h = Hr[k] * w00 + Hr[k + 1] * w10 + Hr[k + G] * w01 + Hr[k + G + 1] * w11;
      const dc = -(dCosta[k] * w00 + dCosta[k + 1] * w10 + dCosta[k + G] * w01 + dCosta[k + G + 1] * w11);   // dCosta es + en tierra
      datos[(b * W + a) * 2] = THREE.DataUtils.toHalfFloat(h);
      datos[(b * W + a) * 2 + 1] = THREE.DataUtils.toHalfFloat(Math.max(-60, Math.min(60, dc)));
    }
  }
  const tex = new THREE.DataTexture(datos, W, H, THREE.RGFormat, THREE.HalfFloatType);
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false; tex.flipY = false; tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.name = 'profundidad-agua'; tex.needsUpdate = true;

  // ---- material
  const u = {
    uT: { value: 0 }, uNoche: U.uNoche, uSolDir: U.uSolDir, uSolColor: U.uSolColor, uLlaveI: U.uLlaveI,
    uAlto: U.uCieloAlto, uHoriz: U.uCieloHoriz, uMar: U.uCieloMar, uAmbiente: U.uAmbiente,
    uFogA: { value: 1e5 }, uFogB: { value: 2e5 }, uN: { value: CAL.ondas.n }, uBorde: { value: abierto ? 1 : 0 },
    uCrestas: { value: CAL.nivel === 'celular' ? 0.24 : 0.44 },   // celular: la vista abarca todo el país en pocos px y las crestas se leen como cintas anchas; más tenues.
    uSomero: { value: new THREE.Color('#3fc4bc') },
    uMedio: { value: new THREE.Color('#1c8fb0') },
    uHondo: { value: new THREE.Color('#0d4c82') },
    uEspuma: { value: new THREE.Color('#eef6f6') },
    uRegiones: U.uRegiones,
    // Tinte del río por código de región (0 = tierra de fuera): verde-turquesa hondo; Llanos algo turbio y oliva, Pacífico más oscuro.
    uRio: { value: ['#1f7a72', '#287f74', '#1f7459', '#256f78', '#2f7566', '#175a4b', '#3f7a55', '#2a7570'].map((h) => new THREE.Color(h)) },
    uProf: { value: tex }, uDom: { value: new THREE.Vector4(x0, z0, 1 / (x1 - x0), 1 / (z1 - z0)) }, uDomMax: { value: new THREE.Vector2(x1, z1) },
  };
// Medio y celular: menos octavas (CAL.ondas.n) y sin la segunda pendiente fina del brillo (la Intel UHD gasta ~2 ms en el mar).
  // INV: el mar hondo (d ≥ 0,5, alfa = 1) se dibuja OPACO y antes que el terreno: así el terreno bajo el agua no gasta su shader (≈ 35 % de los píxeles
  //      en la vista general); la orilla somera (d < 0,5) sigue translúcida. Ambas pasadas comparten shader y geometría; el corte en d = 0,5 es continuo.
  const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, fog: false, defines: { PASO_ALFA: 1 } });
  const matOp = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: false, depthWrite: true, fog: false, defines: { PASO_OPACO: 1 } });

  // ---- geometría: plano enorme (abierto) o las baldosas del bloque (maqueta)
  let geo;
  if (abierto) {
    geo = new THREE.PlaneGeometry(1400, 1400);
    geo.rotateX(-Math.PI / 2);
  } else {
    const pos = [], idx = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      if (!relieve.enBloque(i, j)) continue;
      const b = pos.length / 3, x = i - MITAD, z = j - MITAD;
      pos.push(x, 0, z, x + 1, 0, z, x, 0, z + 1, x + 1, 0, z + 1);
      idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
    }
    geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
  }
  const malla = new THREE.Mesh(geo, mat);
  malla.name = 'agua';
  malla.renderOrder = 2;
  malla.frustumCulled = false;
  const mallaOp = new THREE.Mesh(geo, matOp);
  mallaOp.name = 'agua-honda';
  mallaOp.renderOrder = -1;            // primero entre los opacos; el terreno va al final (renderOrder 100) y el early-Z le quita lo que queda bajo el agua
  mallaOp.frustumCulled = false;
  ctx.grupos.suelo.add(mallaOp, malla);

  const api = {
    malla,
    actualizar(cuadro) {
      u.uT.value = CAL.ondas.animada ? cuadro.t : 0;
      u.uN.value = CAL.ondas.n;
      // Niebla del mar: solo en el último tramo (3,4 a 9,5 × la distancia de la cámara); nunca sobre lo jugable.
      const d = ctx.servicios.camara?.distancia ?? 60;
      u.uFogA.value = abierto ? 3.4 * d : 1e5; u.uFogB.value = abierto ? 9.5 * d : 2e5;
    },
    dispose() {
      ctx.grupos.suelo.remove(malla, mallaOp);
      geo.dispose(); mat.dispose(); matOp.dispose(); tex.dispose();
    },
  };
  ctx.servicios.agua = api;
  return api;
}
