// Marco (A2): lo que rodea al país.
// ABIERTO (por defecto, decisión de Edwin): domo de cielo con degradado por hora y horizonte nítido que sigue a la cámara,
//   sol y luna de borde duro, y el color de mar lejano bajo el horizonte (el agua se funde con él a gran distancia).
//   `puntosEncuadre` = baldosas jugables (regiones nacionales y vecino). Sin placa, sin bloque, sin nubes.
// MAQUETA (?marco=maqueta, secundaria): cortes con estratos, paneles de resina con menisco, zócalo de nogal con filete de
//   latón, placa con la calificación y piso de pizarra. Solo existe en ese modo.
// INV: el cielo usa los uniformes que publica luz.js (U.uCielo*): no calcula colores por su cuenta.
// INV: nada de desenfoque; las sombras las recibe el piso de pizarra con el mismo mapa del sol.
import * as THREE from 'three';
import { MITAD, MEDIO, PALETA, N } from './comun.js';
import { CIELO_VS, CIELO_FS } from './luz.js';

const BASE_Y = -1.25, ZOCALO_H = 0.9, ALERO = 0.22;
const PLACA_W = 2560, PLACA_H = 320;   // relación 8:1 (la geometría de la placa usa la misma)
const LADOS = [ // di, dj, normal, punto k-ésimo de S+1 sobre el lado (x, z); orientados en sentido antihorario visto desde arriba
  [0, 1, [0, 0, 1], (i, j, k, S) => [i - MITAD + k / S, j - MITAD + 1]],
  [1, 0, [1, 0, 0], (i, j, k, S) => [i - MITAD + 1, j - MITAD + 1 - k / S]],
  [0, -1, [0, 0, -1], (i, j, k, S) => [i - MITAD + 1 - k / S, j - MITAD]],
  [-1, 0, [-1, 0, 0], (i, j, k, S) => [i - MITAD, j - MITAD + k / S]],
];

export function crearMarco(ctx) {
  const { map, relieve, scene, U } = ctx;
  const abierto = ctx.marco !== 'maqueta';
  const grupo = new THREE.Group();
  grupo.name = 'marco';
  ctx.grupos.fondo.add(grupo);
  const liberar = [];   // geometrías, materiales y texturas propias
  const dom = (o) => { liberar.push(o); return o; };

  // ---- puntos que la cámara debe encajar
  const puntosEncuadre = [];
  const esquinas = [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]];
  const bloque = [];   // solo maqueta: las baldosas del bloque
  if (!abierto) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (relieve.enBloque(i, j)) bloque.push([i, j]);
  const baldosas = abierto ? map.tiles.filter((t) => t.region).map((t) => [t.i, t.j]) : bloque;
  for (const [i, j] of baldosas) {
    for (const [dx, dz] of esquinas) {
      const x = i - MEDIO + dx, z = j - MEDIO + dz;
      puntosEncuadre.push(new THREE.Vector3(x, Math.max(0, relieve.alturaEn(x, z)) + 0.15, z));
    }
  }

  let domo = null, placa = null, texPlaca = null, matPlaca = null;
  let pisoY = -0.6;
  if (abierto) {
    const mat = dom(new THREE.ShaderMaterial({
      uniforms: { uCieloAlto: U.uCieloAlto, uCieloHoriz: U.uCieloHoriz, uCieloMar: U.uCieloMar, uCieloSuelo: U.uCieloSuelo, uSolDisco: U.uSolDisco, uLunaDir: U.uLunaDir, uSolColor: U.uSolColor, uNoche: U.uNoche, uSolK: U.uSolK, uTiempo: U.uTiempo },
      vertexShader: CIELO_VS, fragmentShader: CIELO_FS, side: THREE.BackSide, depthWrite: false, fog: false,
    }));
    domo = new THREE.Mesh(dom(new THREE.SphereGeometry(400, 48, 24)), mat);
    // INV: el domo se dibuja DESPUÉS de los opacos (terreno = 100): su profundidad es la del plano lejano y el early-Z le quita todo lo tapado.
    //      Antes iba primero y su sombreador corría en toda la pantalla para que luego lo taparan.
    domo.name = 'cielo'; domo.frustumCulled = false; domo.renderOrder = 200;
    grupo.add(domo);
    scene.background = U.uCieloHoriz.value;   // respaldo: cualquier píxel sin domo se ve del color del horizonte
  } else {
    pisoY = BASE_Y - ZOCALO_H - 0.04;
    scene.background = new THREE.Color(PALETA.marco.fondo);
    construirMaqueta();
  }

  // ------------------------------------------------------------ maqueta
  function construirMaqueta() {
    const inb = (i, j) => i >= 0 && j >= 0 && i < N && j < N && relieve.enBloque(i, j);
    const S = Math.max(2, Math.min(8, relieve.S ?? 4));
    const aristas = [];
    for (const [i, j] of bloque) for (const [di, dj, n, at] of LADOS) {
      if (inb(i + di, j + dj)) continue;
      const pts = [];
      for (let k = 0; k <= S; k++) { const [x, z] = at(i, j, k, S); pts.push([x, z, relieve.alturaEn(x, z)]); }
      aristas.push({ i, j, di, dj, n, pts });
    }
    // Cortes con estratos: una tira por lado; el color sale por fragmento (bandas nítidas).
    {
      const pos = [], surf = [], nrm = [], idx = [];
      for (const e of aristas) {
        const b = pos.length / 3;
        for (const [x, z, h] of e.pts) { pos.push(x, h, z, x, BASE_Y, z); surf.push(h, h); nrm.push(...e.n, ...e.n); }
        for (let k = 0; k < e.pts.length - 1; k++) { const a = b + k * 2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
      }
      const geo = dom(new THREE.BufferGeometry());
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
      geo.setAttribute('aSurf', new THREE.Float32BufferAttribute(surf, 1));
      geo.setIndex(idx);
      const estratos = PALETA.marco.estratos.map((h) => new THREE.Color(h));
      const mat = dom(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96, metalness: 0 }));
      mat.customProgramCacheKey = () => 'marco-cortes';
      mat.onBeforeCompile = (sh) => {
        sh.uniforms.uEstrato = { value: estratos };
        sh.uniforms.uHilo = { value: new THREE.Color(PALETA.marco.hiloEstrato) };
        sh.vertexShader = sh.vertexShader
          .replace('#include <common>', '#include <common>\nattribute float aSurf; varying float vSurf; varying vec3 vWP;')
          .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvSurf = aSurf; vWP = (modelMatrix*vec4(transformed,1.0)).xyz;');
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', `#include <common>
varying float vSurf; varying vec3 vWP; uniform vec3 uEstrato[5]; uniform vec3 uHilo;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }`)
          .replace('#include <color_fragment>', `#include <color_fragment>
{
  float along = vWP.x + vWP.z;
  float prof = vSurf - vWP.y;
  float y = vWP.y + 0.035*sin(along*1.7) + 0.02*sin(along*4.3+1.0);
  float bandaV = (y - ${BASE_Y.toFixed(3)}) * 5.0;
  float bi = floor(bandaV);
  vec3 c = uEstrato[int(mod(bi, 5.0))];
  float fb = fract(bandaV), aaB = fwidth(bandaV) + 1e-4;
  c = mix(c, uHilo, (1.0 - smoothstep(0.05 - aaB, 0.05 + aaB, fb)) * 0.9);
  // grano fino de la tierra; se apaga cuando la celda mide menos de ~0,4 px (sin centelleo al alejar)
  vec2 q = vec2(along, vWP.y) * 90.0;
  float g = h21(floor(q));
  c *= 1.0 + (g - 0.5) * 0.14 * (1.0 - smoothstep(0.35, 0.9, length(fwidth(q))));
  if (prof < 0.045) c = vSurf < 0.0 ? pow(vec3(0.80,0.72,0.52), vec3(2.2)) : pow(vec3(0.30,0.40,0.20), vec3(2.2));
  else if (prof < 0.12) c = pow(vec3(0.26,0.18,0.12), vec3(2.2));
  c *= 1.0 - 0.35*(1.0 - smoothstep(0.0, 0.012, vWP.y - ${BASE_Y.toFixed(3)}));
  diffuseColor.rgb = c;
}`);
      };
      const m = new THREE.Mesh(geo, mat);
      m.name = 'cortes'; m.receiveShadow = true; m.castShadow = true;
      grupo.add(m);
    }
    // Paneles de resina con menisco donde el corte cruza el mar: del nivel del mar al lecho, más denso abajo.
    {
      const pos = [], col = [], idx = [], lin = [];
      const alto = new THREE.Color('#5fb7bf'), bajo = new THREE.Color('#174a66'), off = 0.003;
      for (const e of aristas) for (let k = 0; k < e.pts.length - 1; k++) {
        const [x0, z0, h0] = e.pts[k], [x1, z1, h1] = e.pts[k + 1];
        if (h0 >= 0 && h1 >= 0) continue;
        const ox = e.n[0] * off, oz = e.n[2] * off, b = pos.length / 3;
        const c0 = alto.clone().lerp(bajo, Math.min(1, -h0 / 0.6)), c1 = alto.clone().lerp(bajo, Math.min(1, -h1 / 0.6));
        pos.push(x0 + ox, 0, z0 + oz, x0 + ox, Math.min(0, h0), z0 + oz, x1 + ox, 0, z1 + oz, x1 + ox, Math.min(0, h1), z1 + oz);
        col.push(alto.r, alto.g, alto.b, 0.55, c0.r, c0.g, c0.b, 0.9, alto.r, alto.g, alto.b, 0.55, c1.r, c1.g, c1.b, 0.9);
        idx.push(b, b + 1, b + 2, b + 2, b + 1, b + 3);
        if (h0 < 0 && h1 < 0) lin.push(x0 + ox * 2, 0.001, z0 + oz * 2, x1 + ox * 2, 0.001, z1 + oz * 2);
      }
      if (pos.length) {
        const geo = dom(new THREE.BufferGeometry());
        geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
        geo.setIndex(idx);
        const p = new THREE.Mesh(geo, dom(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false })));
        p.renderOrder = 3; p.name = 'resina';
        grupo.add(p);
        const lg = dom(new THREE.BufferGeometry());
        lg.setAttribute('position', new THREE.Float32BufferAttribute(lin, 3));
        grupo.add(new THREE.LineSegments(lg, dom(new THREE.LineBasicMaterial({ color: '#d9f3f2', transparent: true, opacity: 0.9 }))));
      }
    }
    // Zócalo de nogal lacado con filete de latón: una caja por baldosa, instanciadas (las tapas coplanares comparten color).
    const caja = dom(new THREE.BoxGeometry(1, 1, 1));
    const nogal = dom(new THREE.MeshStandardMaterial({ color: PALETA.marco.nogal, roughness: 0.34, metalness: 0 }));
    const laton = dom(new THREE.MeshStandardMaterial({ color: PALETA.marco.laton, metalness: 1, roughness: 0.3 }));
    const instancias = (mat, alto, y, crece) => {
      const im = new THREE.InstancedMesh(caja, mat, bloque.length), mx = new THREE.Matrix4();
      bloque.forEach(([i, j], k) => { mx.makeScale(1 + crece, alto, 1 + crece).setPosition(i - MEDIO, y, j - MEDIO); im.setMatrixAt(k, mx); });
      im.castShadow = im.receiveShadow = true; im.frustumCulled = false;
      grupo.add(im);
    };
    instancias(nogal, ZOCALO_H, BASE_Y - 0.04 - ZOCALO_H / 2, 2 * ALERO);
    instancias(laton, 0.05, BASE_Y - 0.02, 0.06);
    // Placa de latón en el tramo recto más largo que mira al sur (hacia la cámara).
    let mejor = null;
    const sur = aristas.filter((e) => e.dj === 1).map((e) => [e.j, e.i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    let tramo = null;
    for (const [lin, k] of sur) {
      if (tramo && tramo.lin === lin && k === tramo.fin + 1) tramo.fin = k; else tramo = { lin, ini: k, fin: k };
      const largo = tramo.fin - tramo.ini + 1;
      if (!mejor || largo > mejor.largo) mejor = { ...tramo, largo };
    }
    if (mejor) {
      const h = Math.min(ZOCALO_H * 0.82, (mejor.largo - 0.6) / 8), w = h * 8;   // INV: la placa cabe dentro del zócalo (si no, el piso la corta)
      texPlaca = dom(new THREE.CanvasTexture(document.createElement('canvas')));
      texPlaca.colorSpace = THREE.SRGBColorSpace; texPlaca.anisotropy = 8;
      // TRAMPA: con metalness alto el color de la textura casi no entra (solo refleja el entorno) y el texto salía apagado; el emisivo lo hace legible aunque la cara esté a la sombra.
      matPlaca = dom(new THREE.MeshStandardMaterial({ map: texPlaca, emissiveMap: texPlaca, emissive: 0xffffff, emissiveIntensity: 0.55, metalness: 0.35, roughness: 0.5 }));
      placa = new THREE.Mesh(dom(new THREE.PlaneGeometry(w, h)), matPlaca);
      placa.position.set((mejor.ini + mejor.fin + 1) / 2 - MITAD, BASE_Y - 0.04 - ZOCALO_H / 2, mejor.lin + 1 - MITAD + ALERO + 0.006);
      placa.name = 'placa';
      grupo.add(placa);
      pintarPlaca(null, 'normal');
    }
    // Piso de pizarra oscura que recibe la sombra del bloque.
    const piso = new THREE.Mesh(dom(new THREE.PlaneGeometry(240, 240)), dom(new THREE.MeshStandardMaterial({ color: PALETA.marco.pizarra, roughness: 0.9, metalness: 0 })));
    piso.rotation.x = -Math.PI / 2; piso.position.y = pisoY; piso.receiveShadow = true; piso.name = 'piso';
    grupo.add(piso);
  }

  // Placa: BROKEN COUNTRIES y la calificación de la deuda; esmalte rojo en default y ámbar con holdouts.
  // INV: texto claro sobre latón OSCURO y de cuerpo grande: la placa mide ~21 px de alto en la vista general, así que el título ocupa casi
  //      todo su alto (≥ 12 px en pantalla). Sin subtítulo: a ese tamaño sería ilegible.
  function pintarPlaca(calificacion, estado) {
    if (!texPlaca) return;
    const c = texPlaca.image, g = c.getContext('2d');
    c.width = PLACA_W; c.height = PLACA_H;
    const gr = g.createLinearGradient(0, 0, 0, PLACA_H);
    gr.addColorStop(0, '#6e5220'); gr.addColorStop(0.5, '#573f15'); gr.addColorStop(1, '#43310f');
    g.fillStyle = gr; g.fillRect(0, 0, PLACA_W, PLACA_H);
    g.strokeStyle = '#d6b25a'; g.lineWidth = 10; g.strokeRect(14, 14, PLACA_W - 28, PLACA_H - 28);
    g.textBaseline = 'middle';
    const fuente = (tam, peso = 800) => `${peso} ${tam}px Saira, "Arial Narrow", "Segoe UI", system-ui, sans-serif`;
    let tam = 200;                                // el título se ajusta al hueco que deja el esmalte (INV: cabe en 1880 px)
    do { g.font = fuente(tam); tam -= 4; } while (g.measureText('BROKEN COUNTRIES').width > 1880 && tam > 90);
    const y = PLACA_H / 2 + 6;
    g.textAlign = 'left';
    g.fillStyle = '#1b1004'; g.fillText('BROKEN COUNTRIES', 80 + 5, y + 5);   // sombra dura (desplazada, sin difuminar)
    g.fillStyle = '#fff3cf'; g.fillText('BROKEN COUNTRIES', 80, y);
    const esmalte = estado === 'default' ? '#c23a2e' : estado === 'holdouts' ? '#e8a21c' : '#2f6b46';
    const x0 = 2090, w = PLACA_W - x0 - 56;
    g.fillStyle = esmalte; g.beginPath(); g.roundRect(x0, 44, w, PLACA_H - 88, 26); g.fill();
    g.strokeStyle = '#1b1004'; g.lineWidth = 6; g.stroke();
    g.fillStyle = '#ffffff'; g.textAlign = 'center';
    g.font = fuente(70, 700); g.fillText('Calificación', x0 + w / 2, 96);
    g.font = fuente(150); g.fillText(calificacion ?? '—', x0 + w / 2, 212);
    texPlaca.needsUpdate = true;
  }
  let ultimaPlaca = '';

  const api = {
    grupo, puntosEncuadre, pisoY,
    ponerPlaca({ calificacion = null, estado = 'normal' } = {}) {
      if (abierto || !texPlaca) return;           // en abierto la calificación se lee en la barra y en el chip de Andina
      const k = `${calificacion}|${estado}`;
      if (k === ultimaPlaca) return;
      ultimaPlaca = k;
      pintarPlaca(calificacion, estado);
    },
    actualizar(cuadro) {
      if (domo && cuadro?.camara) domo.position.copy(cuadro.camara.position);
    },
    dispose() {
      ctx.grupos.fondo.remove(grupo);
      for (const o of liberar) o.dispose?.();
      grupo.traverse((m) => { if (m.isInstancedMesh) m.dispose?.(); });
      scene.background = null;
    },
  };
  ctx.servicios.marco = api;
  return api;
}
