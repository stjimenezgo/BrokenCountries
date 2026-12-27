// Cámara (A6): encuadre dentro de la zona segura, arrastre con inercia, rueda hacia el cursor, giro (botón derecho, Q/E, dos dedos),
// doble toque, vuelos, vistas con nombre, región que queda tapada por el panel y órbita de fondo (título y elecciones).
// INV: perspectiva con FOV fijo (Vista3D lo pone: 26° o 32° en vertical); rumbo por defecto 45° (desde el sureste mirando al noroeste,
//      como iso.js; 20° en vertical). Cabeceo ligado al zoom: elev = lerp(36°, ELEV_GENERAL, suave(dMin, dAjuste, d)).
// INV: PANORAMA (el cielo entra en el cuadro): con cabeceo bajo Y FOV ancho. Con el FOV de 26° el horizonte solo se ve por debajo de
//      ~10° de cabeceo (el país quedaría plano); por eso el panorama sube también el FOV. Se mezcla de dos formas: (a) 'fondo'
//      (título y elecciones) lo trae del todo (ELEV_FONDO, FOV_FONDO); (b) en el juego, al alejar más allá de PANO_D0·dAjuste la mezcla
//      sube hasta ELEV_PANO/FOV_PANO en PANO_D1·dAjuste (D_MAX_K·dAjuste es el zoom máximo). A la distancia de ajuste el cabeceo y el FOV son los de siempre.
//      Con 17° y 52° el horizonte cae al ~20 % del alto de la pantalla: tras la barra superior queda una franja de cielo de ~13 %.
//      Fondo con zona libre baja (celular con la ventana de título, < 55 % del alto): ELEV_FONDO_CORTO, sin horizonte (ver elevFondo).
// INV: Vista3D fija el FOV base (26° o 32°) al medir el lienzo; la cámara detecta ese cambio (leerFovBase) y lo toma como base.
// INV: coordenadas de puntero en px CSS relativos al canvas (como IsoView). La zona segura son insets en px { top, right, bottom, left }.
// INV: actualizar(dt) recibe SEGUNDOS reales (no el cuadro): con ?congelar el reloj de animación se detiene pero la cámara sigue.
// INV: toda rotación y todo zoom se hacen alrededor de un punto del suelo que se mantiene fijo en pantalla (fijarPunto); así el
//      país no «baila» al girar aunque la zona segura no esté centrada en el lienzo.
// Extensiones al contrato que Vista3D usa si existen: autoFit (bool), panelRegion (rect|null), traerRegion(id).
import * as THREE from 'three';
import { MEDIO, lerp, clamp, suave, facil, aMundo } from './comun.js';

const RAD = Math.PI / 180, D_MIN = 3.5, CAJA = 14, ELEV_GENERAL = 47 * RAD, ELEV_VERTICAL = 64 * RAD;   // general ~47°: así lo jugable llena ≥ 80 % del ancho y ≥ 90 % del alto; en vertical sube a 64° para llenar más alto
const ELEV_PANO = 17 * RAD, FOV_PANO = 52, ELEV_FONDO = 17 * RAD, FOV_FONDO = 56;   // panorama: ver el cabecero del archivo
const ELEV_DENTRO = 52 * RAD, D_MIN_DENTRO = 1.3;                                    // por dentro de una baldosa: más desde arriba y más cerca
const D_ABRE = 5.5, K_SALE = 1.7;                                                   // zoom que abre y cierra (ver alTope): una baldosa a 5,5 ocupa un quinto del ancho en el computador y más de la mitad en el celular; se sale al alejarse 1,7 veces la distancia con que se entró
const ELEV_FONDO_CORTO = 36 * RAD;                                                  // fondo con la zona libre baja (celular con la ventana de título): el horizonte no cabe y el país quedaba tras el panel
const D_MAX_K = 1.7, PANO_D0 = 1.1, PANO_D1 = 1.7;                                  // múltiplos de dAjuste: zoom máximo y rampa del panorama (a 2,1× el país era un punto y se veían los bordes del mundo)
const FONDO_K = 0.85, FONDO_DESV = 0.1;                                            // fondo: distancia = 0,85 de la que encaja el país y el país queda 10 % de la zona más abajo, para que el horizonte caiga en el tercio superior
const RADIO_NUCLEO = 3.5;                                                           // celular: baldosas a ≤ 3,5 de una capital (el núcleo con edificios)
const TAU_PAN = 0.25, TAU_GIRO = 0.3, TAU_ZOOM = 0.12;
const elevDe = (d, dAjuste, vert = false) => lerp(36 * RAD, vert ? ELEV_VERTICAL : ELEV_GENERAL, suave(D_MIN, Math.max(dAjuste, D_MIN + 1), d));
const angCorto = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };
const haciaValor = (x, objetivo, paso) => (x < objetivo ? Math.min(objetivo, x + paso) : Math.max(objetivo, x - paso));

export function crearCamara(ctx) {
  const cam = ctx.camara, canvas = ctx.renderer.domElement, { map, relieve } = ctx;
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const reducido = () => mq.matches;
  const v = new THREE.Vector3(), derecha = new THREE.Vector3(), arriba = new THREE.Vector3(), tmp = new THREE.Vector3();
  const rayo = new THREE.Raycaster(), ndc = new THREE.Vector2();
  // INV: zona, panel y modo viven en la THREE.Camera (userData): la cámara de este módulo se reconstruye tras perder el contexto
  // WebGL (_recuperar) y sin esto el país volvería a encuadrarse en el lienzo entero.
  const memoria = (cam.userData.camaraA6 ??= { zona: { top: 0, right: 0, bottom: 0, left: 0 }, modo: 'juego', panel: null });
  const zona = memoria.zona;
  let _modo = memoria.modo, _panel = memoria.panel, sucia = true, vuelo = null, alTocarCb = null, alMoverCb = null, alTopeCb = null;
  let metaDist = 40, zoomAnc = null;            // zoom suavizado: distancia objetivo y punto del suelo bajo el cursor
  const vel = { x: 0, z: 0 };                   // inercia del paneo (u/s)
  let velAz = 0, pivoteGiro = null;             // inercia del giro (rad/s) y su punto fijo
  let fondoK = 0, fondoPivote = null;           // mezcla hacia el panorama de fondo (0..1) y punto sobre el que orbita el fondo
  let fovBase = cam.fov, fovPuesto = cam.fov;   // FOV de Vista3D y el último que puso esta cámara
  let dentro = null, dentroK = 0, afuera = null, distDentro = 0;   // baldosa que se mira por dentro, su mezcla (0..1), la pose a la que se vuelve al salir y la distancia con que se entró
  let sobra = false, ultRueda = 0;              // el gesto que abrió o cerró una baldosa sigue llegando: no cuenta (ver alTope)
  const dMin = () => (dentro ? D_MIN_DENTRO : D_MIN);
  let pendiente = null, hoverPend = null;       // región por traer a la zona y puntero por avisar (una vez por cuadro)
  let toqueAnt = null;
  const tactilPrevio = canvas.style.touchAction;
  canvas.style.touchAction = 'none';

  const api = {
    objetivo: new THREE.Vector3(), distancia: 40, dAjuste: 40, az: Math.PI / 4, elev: 0.8, autoFit: true,
    get zona() { return zona; },
    set zona(z) { zona.top = z?.top ?? 0; zona.right = z?.right ?? 0; zona.bottom = z?.bottom ?? 0; zona.left = z?.left ?? 0; if (_modo === 'fondo') irAFondo(true); },
    get panelRegion() { return _panel; },
    set panelRegion(r) { _panel = memoria.panel = r ?? null; if (pendiente) pendiente.revisar = true; },
    get modo() { return _modo; },
    get afuera() { return afuera; },
    set modo(m) {
      if (m === _modo) return;
      _modo = memoria.modo = m;
      vel.x = vel.z = velAz = 0; pivoteGiro = null; pendiente = null;
      if (m === 'fondo') irAFondo(true);
      else api.fit({ animar: true });
    },
    alTocar(fn) { alTocarCb = fn; },
    alMover(fn) { alMoverCb = fn; },
    alTope(fn) { alTopeCb = fn; },
  };

  // ------------------------------------------------------------ pose y geometría de pantalla
  const panoJuego = () => suave(PANO_D0, PANO_D1, api.distancia / Math.max(api.dAjuste, D_MIN));   // 0 al ajustar, 1 al alejar del todo
  // TRAMPA: con cabeceo 17° y FOV 56° el horizonte cae al 21 % del alto; si la zona libre acaba por encima, el pivote no tiene suelo bajo
  // ese píxel (puntoSuelo = null, fijarPunto no hace nada) y el país se queda tras la ventana. Zona corta (< 55 % del alto): se mira más hacia abajo.
  const elevFondo = () => { const z = zonaPx(); return (z.y1 - z.y0) < 0.55 * z.H ? ELEV_FONDO_CORTO : ELEV_FONDO; };
  const elevActual = () => lerp(lerp(lerp(elevDe(api.distancia, api.dAjuste, vertical()), ELEV_PANO, panoJuego()), ELEV_DENTRO, suave(0, 1, dentroK)), elevFondo(), suave(0, 1, fondoK));
  const fovActual = () => lerp(lerp(fovBase, FOV_PANO, panoJuego()), FOV_FONDO, suave(0, 1, fondoK));
  // Si alguien más (Vista3D al medir) cambió el FOV, ese valor es la nueva base.
  const leerFovBase = () => { if (Math.abs(cam.fov - fovPuesto) > 1e-3) { fovBase = cam.fov; fovPuesto = cam.fov; } };
  const ponerFov = (f) => { if (Math.abs(cam.fov - f) > 1e-3) { cam.fov = f; cam.updateProjectionMatrix(); } fovPuesto = cam.fov; };
  function pose() {
    leerFovBase();
    api.elev = elevActual();
    ponerFov(fovActual());
    const ce = Math.cos(api.elev), o = api.objetivo;
    cam.position.set(o.x + Math.sin(api.az) * ce * api.distancia, o.y + Math.sin(api.elev) * api.distancia, o.z + Math.cos(api.az) * ce * api.distancia);
    cam.lookAt(o);
    cam.updateMatrixWorld(true);
    sucia = true;
  }
  const ponerPose = (o, d, az, elev) => { // pose temporal para probar encuadres (no toca api.*)
    const ce = Math.cos(elev);
    cam.position.set(o.x + Math.sin(az) * ce * d, o.y + Math.sin(elev) * d, o.z + Math.cos(az) * ce * d);
    cam.lookAt(o); cam.updateMatrixWorld(true);
  };
  const aspecto = () => (ctx.tam.ancho || 1) / (ctx.tam.alto || 1);
  const vertical = () => aspecto() < 0.8;
  const rumbo = () => 10 * RAD;   // casi derecho, con el norte arriba: así se reconoce el país (a 45° Colombia no se parece a su mapa)
  const suelo = (x, z) => Math.max(0, relieve.alturaEn(x, z));

  // Zona segura en px (con el panel de región como inset derecho si se pide) y su centro.
  function zonaPx(conPanel = false) {
    const W = ctx.tam.ancho || 1, H = ctx.tam.alto || 1;
    let r = zona.right, b = zona.bottom;
    // TRAMPA: en el celular la región es una hoja inferior que ocupa todo el ancho (left = 0): restarla como columna dejaba 40 px de zona libre.
    if (conPanel && _panel) { if (_panel.right - _panel.left >= 0.6 * W) b = Math.max(b, H - _panel.top); else r = Math.max(r, W - _panel.left); }
    const x0 = zona.left, x1 = Math.max(x0 + 40, W - r), y0 = zona.top, y1 = Math.max(y0 + 40, H - b);
    return { x0, x1, y0, y1, W, H, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
  }
  // Centro de encuadre del país. En el celular la alerta y los avisos cuelgan bajo la barra y tapan lo de arriba (game.js no los suma
  // a la zona porque van y vienen): el país se centra un poco más abajo para que no quede pegado a ellos.
  function centroEncuadre(zn) {
    return [(zn.x0 + zn.x1) / 2, (zn.y0 + zn.y1) / 2 - (vertical() ? 0.1 * (zn.y1 - zn.y0) : 0)];
  }
  // Dónde cae en pantalla el pivote del fondo: bajo el centro de la zona (FONDO_DESV de su alto) para dejar sitio al cielo y al horizonte.
  const centroFondo = () => { const z = zonaPx(); return [z.cx, z.cy + FONDO_DESV * (z.y1 - z.y0)]; };
  // Zona segura en NDC con margen del 3 %.
  function zonaNdc(conPanel = false) {
    const z = zonaPx(conPanel);
    const x0 = -1 + (2 * z.x0) / z.W, x1 = -1 + (2 * z.x1) / z.W, y1 = 1 - (2 * z.y0) / z.H, y0 = 1 - (2 * z.y1) / z.H;
    const mx = 0.03 * (x1 - x0), my = 0.03 * (y1 - y0);
    return { x0: x0 + mx, x1: x1 - mx, y0: y0 + my, y1: y1 - my };
  }
  const aPantalla = (x, y, z) => {
    v.set(x, y, z).project(cam);
    return [((v.x + 1) / 2) * (ctx.tam.ancho || 1), ((1 - v.y) / 2) * (ctx.tam.alto || 1), v.z < 1 && v.z > -1];
  };
  function puntoSuelo(sx, sy, Y) {
    const { ancho, alto } = ctx.tam;
    ndc.set((sx / ancho) * 2 - 1, -(sy / alto) * 2 + 1);
    rayo.setFromCamera(ndc, cam);
    const o = rayo.ray.origin, d = rayo.ray.direction;
    if (d.y > -1e-4) return null;
    return new THREE.Vector3().copy(d).multiplyScalar((Y - o.y) / d.y).add(o);
  }
  // Punto bajo el píxel: el terreno que se ve (marcha de seleccion.js) y, si no hay, el plano del objetivo. Anclar al terreno real
  // evita que el punto «resbale» unos píxeles al hacer zoom o arrastrar sobre una montaña.
  const puntoBajo = (sx, sy) => {
    const h = ctx.servicios.seleccion?.puntoEn?.(sx, sy);
    return h ? new THREE.Vector3(h.x, h.y, h.z) : puntoSuelo(sx, sy, api.objetivo.y);
  };
  function limitar() { api.objetivo.x = clamp(api.objetivo.x, -CAJA, CAJA); api.objetivo.z = clamp(api.objetivo.z, -CAJA, CAJA); }
  // Traslada el objetivo (solo x, z) para que el punto P del suelo caiga en el píxel (sx, sy). Exacto: la pose solo se traslada.
  function fijarPunto(P, sx, sy, acotar = true) {
    const Q = puntoSuelo(sx, sy, P.y);
    if (!Q) return;
    api.objetivo.x += P.x - Q.x; api.objetivo.z += P.z - Q.z;
    if (acotar) limitar();
    pose();
  }

  // ------------------------------------------------------------ encuadre
  const cabe = (pts, zn) => { for (const p of pts) { v.copy(p).project(cam); if (v.z > 1 || v.x < zn.x0 || v.x > zn.x1 || v.y < zn.y0 || v.y > zn.y1) return false; } return true; };

  // Los puntos que pueden mandar en una caja proyectada. Sobran los repetidos (las baldosas vecinas comparten esquinas) y los de suelo parejo que tienen
  // otro a cada lado en su misma fila: están en la recta entre los dos. INV: la caja sale igual que con todos; encajar la mide unas cien veces por encuadre.
  function extremos(pts) {
    const filas = new Map();
    for (const p of pts) { const k = `${p.x},${p.y}`, f = filas.get(k); if (!f) filas.set(k, [p, p]); else if (p.z < f[0].z) f[0] = p; else if (p.z > f[1].z) f[1] = p; }
    return [...new Set([...filas.values()].flat())];
  }

  // Encaja los puntos en la zona segura: busca la distancia mínima a la que la caja proyectada cabe en el ancho y el alto de
  // la zona (no depende de dónde esté centrada) y recentra el objetivo hasta que la caja caiga en el centro de la zona.
  // TRAMPA: probar «cabe» con la caja centrada en pantalla falla siempre si la zona está a un lado (ventana de fin de partida).
  // elevDeD: cabeceo con el que se prueba (ELEV_GENERAL en el encuadre general; el ligado al zoom en lo demás).
  // alto: puntos con los que se centra de arriba abajo, si no son los mismos que mandan en el ancho.
  function encajar(pts, az, elevDeD, conPanel = false, fov = null, alto = pts) {
    leerFovBase();
    ponerFov(fov ?? fovBase);                  // TRAMPA: el encuadre se prueba con su propio FOV, no con el del panorama que la cámara tenga puesto
    const zn = zonaNdc(conPanel), zc = centroEncuadre(zn), zw = zn.x1 - zn.x0, zh = zn.y1 - zn.y0;
    const t = pts.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / pts.length);
    const igual = alto === pts;
    pts = extremos(pts); alto = igual ? pts : extremos(alto);
    const th = Math.tan((cam.fov / 2) * RAD);
    const caja = (pts) => {
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const p of pts) { v.copy(p).project(cam); if (v.z > 1) return null; x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
      return [x0, x1, y0, y1];
    };
    const recentrar = (d) => {
      for (let it = 0; it < 4; it++) {
        ponerPose(t, d, az, elevDeD(d));
        const c = caja(pts), h = caja(alto); if (!c || !h) return;
        derecha.setFromMatrixColumn(cam.matrixWorld, 0); arriba.setFromMatrixColumn(cam.matrixWorld, 1);
        t.addScaledVector(derecha, ((c[0] + c[1]) / 2 - zc[0]) * th * d * aspecto()).addScaledVector(arriba, ((h[2] + h[3]) / 2 - zc[1]) * th * d);
      }
    };
    // Tres pasadas: buscar la distancia y recentrar. La perspectiva hace que la caja cambie al recentrar, y una sola pasada
    // deja ~2 % de aire en el lado que manda.
    let d = 500;
    for (let pasada = 0; pasada < 3; pasada++) {
      let lo = dMin(), hi = pasada ? Math.min(500, d * 1.15) : 500;
      for (let it = 0; it < 26; it++) {
        const m = (lo + hi) / 2;
        ponerPose(t, m, az, elevDeD(m));
        const c = caja(pts);
        if (c && c[1] - c[0] <= zw && c[3] - c[2] <= zh) hi = m; else lo = m;
      }
      d = hi;
      recentrar(d);
    }
    for (let k = 0; k < 14; k++) { // la perspectiva puede sacar una esquina: alejar de a 1 %
      ponerPose(t, d, az, elevDeD(d));
      if (cabe(pts, zn)) break;
      d *= 1.01; recentrar(d);
    }
    return { t, d };
  }

  const esquinas = (t) => [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].map(([dx, dz]) => {
    const x = t.i - MEDIO + dx, z = t.j - MEDIO + dz;
    return new THREE.Vector3(x, suelo(x, z) + 0.15, z);
  });
  // Las baldosas nacionales con mar por los cuatro lados: San Andrés y Providencia.
  const esIsla = (t) => ![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => map.at(t.i + a, t.j + b)?.region);
  const puntosNacionales = () => map.tiles.filter((t) => t.region && t.region !== 'vecino').flatMap(esquinas);
  function puntosGenerales() {
    if (vertical()) {
      // En vertical, el NÚCLEO de las regiones nacionales: las baldosas a ≤ RADIO_NUCLEO de su capital (donde están los edificios).
      // La periferia vacía (costa, llanura, selva) se recorta por los bordes: así el país llena el ancho del celular y no queda
      // pequeño con aire arriba y abajo. TRAMPA: con todas las baldosas nacionales el país es casi un cuadrado y el ancho manda.
      // Las islas sí entran: quedaban fuera de la pantalla. Cuestan entre 8 y 15 % del tamaño de la baldosa.
      const pts = [];
      for (const t of map.tiles) {
        if (!t.region || t.region === 'vecino') continue;
        const c = map.capitals[t.region];
        if (c && Math.hypot(t.i - c.i, t.j - c.j) <= RADIO_NUCLEO || esIsla(t)) pts.push(...esquinas(t));
      }
      return pts.length ? pts : puntosNacionales();
    }
    return ctx.servicios.marco?.puntosEncuadre?.length ? ctx.servicios.marco.puntosEncuadre : [new THREE.Vector3(-13, 0, -13), new THREE.Vector3(13, 0, 13)];
  }
  // Fondo (título y elecciones): solo las regiones nacionales, para que el país llene la franja y el vecino y la selva queden de marco.
  const puntosFondo = () => { const pts = puntosNacionales(); return pts.length ? pts : puntosGenerales(); };
  const puntosDeRegion = (id) => (map.byRegion[id] ?? []).flatMap(esquinas);

  const estadoActual = () => ({ x: api.objetivo.x, y: api.objetivo.y, z: api.objetivo.z, dist: api.distancia, az: api.az });
  function aplicar(e) {
    api.objetivo.set(e.x, e.y ?? api.objetivo.y, e.z); api.distancia = e.dist; api.az = e.az;
    metaDist = e.dist; vel.x = vel.z = velAz = 0; zoomAnc = null; pivoteGiro = null;
    pose();
  }

  api.fit = function fit({ animar = false } = {}) {
    dentro = afuera = null;
    const az = rumbo();
    const { t, d } = encajar(puntosGenerales(), az, () => (vertical() ? ELEV_VERTICAL : ELEV_GENERAL), false, null, vertical() ? puntosNacionales() : undefined);
    api.dAjuste = d;
    if (_modo === 'fondo') { pose(); irAFondo(animar); return; }
    const fin = { x: t.x, y: t.y, z: t.z, dist: d, az };
    api.autoFit = true;
    pose(); // encajar() deja la cámara en una pose de prueba: se restablece la real
    if (animar && !reducido()) { vel.x = vel.z = velAz = 0; vuelo = { a: estadoActual(), b: fin, t: 0, ms: 800, anc: null }; }
    else { vuelo = null; aplicar(fin); }
  };
  api.recenter = function recenter() { if (dentro) api.entrar(dentro); else api.fit(); };
  // Baja a una baldosa hasta que llene la zona libre; con null vuelve a donde estaba.
  // En vertical la baldosa va derecha (no en rombo): así cada lote mide lo que un dedo.
  api.entrar = function entrar(tile) {
    if (!tile && !dentro) return;
    let fin = afuera;
    if (tile) {
      afuera ??= estadoActual();
      dentro = tile;
      const giro = Math.PI / 2, desfase = vertical() ? 0 : giro / 2, az = Math.round((api.az - desfase) / giro) * giro + desfase;
      const y = relieve.alturaLote(tile), p = [];
      for (const a of [-0.45, 0.45]) for (const b of [-0.45, 0.45]) for (const h of [0, 0.1]) p.push(new THREE.Vector3(tile.i - MEDIO + a, y + h, tile.j - MEDIO + b));
      const { t, d } = encajar(p, az, () => ELEV_DENTRO);
      fin = { x: t.x, y: t.y, z: t.z, dist: distDentro = d, az };
      pose();   // encajar() deja la cámara en una pose de prueba
    } else dentro = afuera = null;
    api.autoFit = false; vel.x = vel.z = velAz = 0; zoomAnc = null;
    if (reducido()) { vuelo = null; dentroK = dentro ? 1 : 0; aplicar(fin); } else vuelo = { a: estadoActual(), b: fin, t: 0, ms: 800, anc: null };
  };

  // Fracción de la zona segura que ocupan los puntos de encuadre con la pose actual (para pruebas).
  api.cobertura = function cobertura() {
    const z = zonaPx();
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const p of puntosGenerales()) { const [sx, sy] = aPantalla(p.x, p.y, p.z); x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); }
    return { ancho: (x1 - x0) / (z.x1 - z.x0), alto: (y1 - y0) / (z.y1 - z.y0), caja: [x0, y0, x1, y1].map(Math.round), zona: [z.x0, z.y0, z.x1, z.y1].map(Math.round) };
  };
  api.aPantalla = aPantalla;

  // Pone el punto (x, z) en el centro de la zona segura a la distancia dada (instantáneo).
  function centrarEn(x, z, dist, az = rumbo()) {
    const P = new THREE.Vector3(x, suelo(x, z) + 0.1, z), zc = zonaPx();
    vuelo = null;
    api.objetivo.copy(P); api.distancia = dist; api.az = az; metaDist = dist; vel.x = vel.z = velAz = 0; zoomAnc = null;
    pose();
    fijarPunto(P, zc.cx, zc.cy, false);
    api.autoFit = false;
  }

  api.vista = function vista(nombre) {
    if (nombre === 'general') return api.fit();
    if (nombre === 'cerca') { const c = map.capitals.andina, p = aMundo(c.i, c.j); return centrarEn(p.x + 0.2, p.z + 0.4, vertical() ? 13 : 10.5); }
    if (nombre === 'evento') {
      const ev = ctx.servicios.eventos?.eventoPrincipal?.();
      return ev ? centrarEn(ev.x, ev.z, vertical() ? 11 : 8) : api.fit();
    }
    if (nombre?.startsWith('region:')) {
      const pts = puntosDeRegion(nombre.slice(7));
      if (!pts.length) return api.fit();
      const { t, d } = encajar(pts, rumbo(), (m) => elevDe(m, api.dAjuste, vertical()), true);
      vuelo = null; aplicar({ x: t.x, y: t.y, z: t.z, dist: Math.max(d, 6), az: rumbo() }); api.autoFit = false; return;
    }
    if (nombre?.startsWith('baldosa:')) {
      const [i, j] = nombre.slice(8).split(',').map(Number), p = aMundo(i, j);
      return centrarEn(p.x, p.z, 6.5);
    }
    return api.fit();
  };

  // ------------------------------------------------------------ vuelos
  // Un vuelo interpola objetivo, distancia y rumbo con easeInOutCubic. Con ancla ({P, s0, s1}) el objetivo no se interpola: se
  // deriva para que el punto P del suelo vaya de la posición de pantalla s0 a s1 (así nada se desplaza de lado al girar).
  api.volarA = function volarA({ x, y, z, dist, az, ms = 1200 }) {
    const P = new THREE.Vector3(x, suelo(x, z) + 0.1, z);
    if (ms <= 0 || reducido()) { vuelo = null; aplicar({ x, y: y ?? P.y, z, dist, az: az ?? api.az }); return; }
    const zc = zonaPx(), [sx, sy] = aPantalla(P.x, P.y, P.z);
    vel.x = vel.z = velAz = 0; zoomAnc = null;
    vuelo = { a: estadoActual(), b: { x, y: P.y, z, dist, az: az ?? api.az }, t: 0, ms, anc: { P, s0: [sx, sy], s1: [zc.cx, zc.cy] } };
  };
  api.rotateBy = function rotateBy(rad) {
    api.autoFit = false;
    if (reducido()) { const zc = zonaPx(), P = puntoBajo(zc.cx, zc.cy); api.az += rad; pose(); if (P) fijarPunto(P, zc.cx, zc.cy); return; }
    const acumulado = vuelo?.rot ? vuelo.b.az : api.az;      // Q o E repetidas suman sobre el giro en curso
    const zc = zonaPx(), P = (vuelo?.rot ? vuelo.anc.P : puntoBajo(zc.cx, zc.cy));
    if (!P) return;
    const [sx, sy] = vuelo?.rot ? vuelo.anc.s1 : [zc.cx, zc.cy];
    vel.x = vel.z = velAz = 0; zoomAnc = null;
    vuelo = { a: estadoActual(), b: { x: api.objetivo.x, y: api.objetivo.y, z: api.objetivo.z, dist: api.distancia, az: acumulado + rad }, t: 0, ms: 400, rot: true, anc: { P, s0: [sx, sy], s1: [sx, sy] } };
  };

  // ------------------------------------------------------------ zoom
  // Zoom suavizado (τ = 0,12 s) que mantiene bajo el cursor el punto del suelo que estaba bajo él al empezar.
  api.zoomAt = function zoomAt(sx, sy, k) {
    if (sobra && vuelo) return;
    vuelo = null; api.autoFit = false; vel.x = vel.z = 0;
    metaDist = clamp(metaDist / k, dMin(), D_MAX_K * api.dAjuste);
    const P = puntoBajo(sx, sy);
    zoomAnc = P ? { P, sx, sy } : null;
    if (reducido()) { api.distancia = metaDist; pose(); if (zoomAnc) fijarPunto(P, sx, sy); zoomAnc = null; }
    alTope(sx, sy, k);
  };
  api.zoomBy = function zoomBy(k) { const z = zonaPx(); api.zoomAt(z.cx, z.cy, k); };
  // El zoom que abre y cierra: acercarse hasta D_ABRE, o alejarse estando por dentro. Quien escucha decide si pasa algo (true).
  // INV: lo que sobra de ese gesto se descarta; si no, la rueda que sigue girando (o los dedos que siguen abriéndose) corta el vuelo a medio camino.
  function alTope(sx, sy, k) {
    if (dentro ? k >= 1 || metaDist < K_SALE * distDentro : k <= 1 || metaDist > D_ABRE) return;
    if (alTopeCb?.(sx, sy)) { sobra = true; pellizco = arrastre = null; }
  }
  function zoomDirecto(k) { api.distancia = clamp(api.distancia / k, dMin(), D_MAX_K * api.dAjuste); metaDist = api.distancia; zoomAnc = null; }

  // ------------------------------------------------------------ región tapada por el panel
  // Si la capital de la región elegida queda fuera de la zona libre (zona menos panel), el objetivo se corre 600 ms lo justo.
  // TRAMPA: game.js llama traerRegion antes de fijar panelRegion: la petición espera (≤ 0,5 s) a que el panel exista.
  api.traerRegion = function traerRegion(id) { pendiente = id ? { id, espera: 0.5, revisar: true } : null; };
  function revisarPendiente(dt) {
    const p = pendiente;
    if (!p || _modo !== 'juego' || arrastre || vuelo) return;
    p.espera -= dt;
    if (!p.revisar && p.espera > 0) return;
    p.revisar = false;
    const c = map.capitals[p.id];
    if (!c) { pendiente = null; return; }
    const q = aMundo(c.i, c.j), y = relieve.alturaLote(c) + 0.6, L = zonaPx(true);
    const [sx, sy, ok] = aPantalla(q.x, y, q.z);
    if (!ok) { pendiente = null; return; }
    const mx = Math.min(90, (L.x1 - L.x0) * 0.2), mt = Math.min(130, (L.y1 - L.y0) * 0.3), mb = 40;     // la ficha cuelga arriba
    const nx = clamp(sx, L.x0 + mx, Math.max(L.x0 + mx, L.x1 - mx)), ny = clamp(sy, L.y0 + mt, Math.max(L.y0 + mt, L.y1 - mb));
    if (Math.abs(nx - sx) > 1 || Math.abs(ny - sy) > 1) {
      const P0 = puntoSuelo(sx, sy, api.objetivo.y), P1 = puntoSuelo(nx, ny, api.objetivo.y);
      if (P0 && P1) {
        const fin = { x: clamp(api.objetivo.x + P0.x - P1.x, -CAJA, CAJA), y: api.objetivo.y, z: clamp(api.objetivo.z + P0.z - P1.z, -CAJA, CAJA), dist: api.distancia, az: api.az };
        api.autoFit = false;
        if (reducido()) aplicar(fin); else vuelo = { a: estadoActual(), b: fin, t: 0, ms: 600, anc: null };
      }
    }
    if (_panel || p.espera <= 0) pendiente = null;
  }

  // ------------------------------------------------------------ fondo (título y elecciones)
  // Órbita de 2°/s alrededor del centro del país, que se mantiene en el centro de la zona segura (la que deja libre la ventana).
  function irAFondo(animar) {
    const pts = puntosFondo();
    fondoPivote = new THREE.Vector3(pts.reduce((a, p) => a + p.x, 0) / pts.length, 0, pts.reduce((a, p) => a + p.z, 0) / pts.length);
    if (!ctx.tam.ancho) return;
    // 0,9 · distancia de ajuste de la zona ACTUAL con el cabeceo y el FOV de fondo (dAjuste puede ser de otra zona si el jugador movió la cámara).
    const dist = FONDO_K * encajar(pts, rumbo(), elevFondo, false, FOV_FONDO).d, zc = centroFondo();
    pose();
    if (!animar || reducido()) {
      vuelo = null; fondoK = 1; api.distancia = dist; metaDist = dist; pose(); fijarPunto(fondoPivote, zc[0], zc[1], false);
      return;
    }
    const [sx, sy] = aPantalla(fondoPivote.x, fondoPivote.y, fondoPivote.z);
    vuelo = { a: estadoActual(), b: { x: api.objetivo.x, y: api.objetivo.y, z: api.objetivo.z, dist, az: api.az }, t: 0, ms: 1200, anc: { P: fondoPivote, s0: [sx, sy], s1: zc } };
  }

  // ------------------------------------------------------------ entrada
  const pts = new Map();
  let arrastre = null, pellizco = null;
  const rel = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const dedos = () => { const [a, b] = [...pts.values()]; return { d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), ang: Math.atan2(b.y - a.y, b.x - a.x), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; };
  const iniciarPaneo = (sx, sy, movido, umbral, boton, tNow) => {
    arrastre = { sx, sy, tipo: boton === 0 ? 'pan' : 'giro', movido, umbral, ancla: boton === 0 ? puntoBajo(sx, sy) : null, ultimo: [sx, sy], boton, muestras: [], pivote: null };
    if (boton !== 0) { const zc = zonaPx(), P = puntoBajo(zc.cx, zc.cy); arrastre.pivote = P ? { P, sx: zc.cx, sy: zc.cy } : null; }
    arrastre.muestras.push({ t: tNow, x: api.objetivo.x, z: api.objetivo.z, az: api.az });
  };
  const onDown = (e) => {
    if (_modo === 'fondo') return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { canvas.setPointerCapture(e.pointerId); } catch { /* puntero sintético */ }
    vuelo = null; vel.x = vel.z = velAz = 0; metaDist = api.distancia; zoomAnc = null; pivoteGiro = null; pendiente = null;
    if (pts.size === 2) { pellizco = dedos(); pellizco.d0 = pellizco.d; arrastre = null; return; }
    if (pts.size > 2) return;
    const [sx, sy] = rel(e);
    iniciarPaneo(sx, sy, false, e.pointerType === 'touch' ? 8 : 4, e.button, e.timeStamp);
    if (e.button === 0) canvas.style.cursor = 'grabbing';
  };
  const onMove = (e) => {
    if (_modo === 'fondo') return;
    if (pts.has(e.pointerId)) pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pellizco && pts.size === 2) {
      const p = dedos(), r = canvas.getBoundingClientRect(), P = puntoBajo(pellizco.mx - r.left, pellizco.my - r.top);
      api.autoFit = false;
      zoomDirecto(p.d / pellizco.d);
      api.az += angCorto(pellizco.ang, p.ang);   // dos dedos que giran en el sentido del reloj giran el mapa igual
      pose();
      if (P) fijarPunto(P, p.mx - r.left, p.my - r.top);
      p.d0 = pellizco.d0; pellizco = p;
      if (Math.abs(p.d / p.d0 - 1) > 0.1) alTope(p.mx - r.left, p.my - r.top, p.d / p.d0);   // girar con dos dedos también los acerca o separa un poco: eso no abre nada
      return;
    }
    const [sx, sy] = rel(e);
    if (arrastre) {
      if (!arrastre.movido && Math.hypot(sx - arrastre.sx, sy - arrastre.sy) > arrastre.umbral) arrastre.movido = true;
      if (arrastre.movido) {
        api.autoFit = false;
        if (arrastre.tipo === 'pan' && arrastre.ancla) {
          const cur = puntoSuelo(sx, sy, arrastre.ancla.y);
          if (cur) { api.objetivo.x += arrastre.ancla.x - cur.x; api.objetivo.z += arrastre.ancla.z - cur.z; limitar(); pose(); }
        } else if (arrastre.tipo === 'giro') {
          api.az -= (sx - arrastre.ultimo[0]) * 0.3 * RAD; pose();
          if (arrastre.pivote) fijarPunto(arrastre.pivote.P, arrastre.pivote.sx, arrastre.pivote.sy);
        }
        arrastre.ultimo = [sx, sy];
        arrastre.muestras.push({ t: e.timeStamp, x: api.objetivo.x, z: api.objetivo.z, az: api.az });
        if (arrastre.muestras.length > 8) arrastre.muestras.shift();
      }
      return;
    }
    if (e.pointerType !== 'touch') hoverPend = [sx, sy];
  };
  // Velocidad de salida a partir de las muestras de los últimos 100 ms; sin inercia si el puntero se detuvo antes de soltar.
  function inercia(tSoltar) {
    const m = arrastre?.muestras ?? [];
    if (!arrastre?.movido || reducido() || m.length < 2) return;
    const ult = m[m.length - 1];
    if (tSoltar - ult.t > 80) return;
    const ini = m.find((q) => ult.t - q.t <= 100) ?? m[0], dtm = (ult.t - ini.t) / 1000;
    if (dtm < 0.012) return;
    if (arrastre.tipo === 'pan') {
      vel.x = (ult.x - ini.x) / dtm; vel.z = (ult.z - ini.z) / dtm;
      const s = Math.hypot(vel.x, vel.z), tope = 0.9 * api.distancia;       // u/s: tope proporcional al zoom
      if (s > tope) { vel.x *= tope / s; vel.z *= tope / s; }
    } else {
      velAz = clamp(angCorto(ini.az, ult.az) / dtm, -1.6, 1.6); pivoteGiro = arrastre.pivote;
    }
  }
  const onUp = (e) => {
    pts.delete(e.pointerId);
    canvas.style.cursor = '';
    if (_modo === 'fondo') { arrastre = null; pellizco = null; return; }
    if (pellizco) {                                   // al soltar uno de los dos dedos, el que queda sigue arrastrando sin saltos
      pellizco = null; arrastre = null;
      if (pts.size === 1) { const q = [...pts.values()][0], r = canvas.getBoundingClientRect(); iniciarPaneo(q.x - r.left, q.y - r.top, true, 8, 0, e.timeStamp); }
      return;
    }
    if (e.type === 'pointerup' && arrastre) {
      if (!arrastre.movido && arrastre.boton === 0) {
        const [sx, sy] = rel(e);
        const doble = e.pointerType === 'touch' && toqueAnt && e.timeStamp - toqueAnt.t < 400 && Math.hypot(sx - toqueAnt.sx, sy - toqueAnt.sy) < 36;
        if (doble) { toqueAnt = null; api.zoomAt(sx, sy, 1.6); }          // doble toque: acerca ×1,6 en el punto tocado
        else { toqueAnt = e.pointerType === 'touch' ? { t: e.timeStamp, sx, sy } : null; alTocarCb?.(sx, sy); }
      } else inercia(e.timeStamp);
    }
    if (!pts.size) arrastre = null;
  };
  const onRueda = (e) => {
    e.preventDefault();
    if (_modo === 'fondo') return;
    const [sx, sy] = rel(e), dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY;
    const seguida = e.timeStamp - ultRueda < 200;
    ultRueda = e.timeStamp;
    if (sobra && (vuelo || seguida)) return;
    sobra = false; pendiente = null;
    api.zoomAt(sx, sy, Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0015)));
  };
  const onSalir = () => { hoverPend = null; alMoverCb?.(null); };
  const sinMenu = (e) => e.preventDefault();
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('pointerleave', onSalir);
  canvas.addEventListener('wheel', onRueda, { passive: false });
  canvas.addEventListener('contextmenu', sinMenu);

  // ------------------------------------------------------------ cuadro a cuadro
  // dt en segundos reales. Devuelve true si la cámara se movió desde la última llamada (Vista3D reajusta la sombra).
  api.actualizar = function actualizar(dt) {
    if (typeof dt !== 'number' || !isFinite(dt)) return false; // INV: dt en segundos (Vista3D la llama aparte, sin cuadro)
    dt = clamp(dt, 0, 0.1);
    const objK = _modo === 'fondo' ? 1 : 0;
    if (fondoK !== objK) { fondoK = reducido() ? objK : haciaValor(fondoK, objK, dt / (objK ? 1.2 : 0.8)); sucia = true; if (!vuelo) pose(); }
    const objD = dentro ? 1 : 0;
    if (dentroK !== objD) { dentroK = haciaValor(dentroK, objD, dt / 0.8); sucia = true; if (!vuelo) pose(); }
    if (vuelo) {
      vuelo.t += dt * 1000;
      const k = facil.entradaSalida(vuelo.t / vuelo.ms), { a, b, anc } = vuelo;
      api.distancia = lerp(a.dist, b.dist, k); metaDist = api.distancia;
      api.az = a.az + angCorto(a.az, b.az) * k;
      if (anc) { pose(); fijarPunto(anc.P, lerp(anc.s0[0], anc.s1[0], k), lerp(anc.s0[1], anc.s1[1], k), false); }
      else { api.objetivo.set(lerp(a.x, b.x, k), lerp(a.y, b.y, k), lerp(a.z, b.z, k)); pose(); }
      if (vuelo.t >= vuelo.ms) vuelo = null;
    } else if (_modo === 'fondo') {
      if (!reducido() && fondoPivote && !arrastre) { api.az += 2 * RAD * dt; pose(); const zc = centroFondo(); fijarPunto(fondoPivote, zc[0], zc[1], false); }
    } else {
      if (Math.abs(metaDist - api.distancia) > 1e-4 * api.distancia) {
        const k = 1 - Math.exp(-dt / TAU_ZOOM);
        api.distancia += (metaDist - api.distancia) * k;
        if (Math.abs(metaDist - api.distancia) < 5e-4 * api.distancia) api.distancia = metaDist;
        pose();
        if (zoomAnc) fijarPunto(zoomAnc.P, zoomAnc.sx, zoomAnc.sy);
      } else zoomAnc = null;
      if (vel.x || vel.z) {
        const nx = api.objetivo.x + vel.x * dt, nz = api.objetivo.z + vel.z * dt;
        api.objetivo.x = clamp(nx, -CAJA, CAJA); api.objetivo.z = clamp(nz, -CAJA, CAJA);
        if (api.objetivo.x !== nx) vel.x = 0;                                  // tropezó con el borde de la caja
        if (api.objetivo.z !== nz) vel.z = 0;
        const f = Math.exp(-dt / TAU_PAN); vel.x *= f; vel.z *= f;
        if (Math.hypot(vel.x, vel.z) < 0.03) vel.x = vel.z = 0;
        pose();
      }
      if (velAz) {
        api.az += velAz * dt; velAz *= Math.exp(-dt / TAU_GIRO);
        pose();
        if (pivoteGiro) fijarPunto(pivoteGiro.P, pivoteGiro.sx, pivoteGiro.sy);
        if (Math.abs(velAz) < 0.004) { velAz = 0; pivoteGiro = null; }
      }
    }
    if (pendiente) revisarPendiente(dt);
    if (hoverPend) { const h = hoverPend; hoverPend = null; if (!arrastre) alMoverCb?.(h[0], h[1]); }
    const m = sucia; sucia = false;
    return m;
  };
  api.dispose = function dispose() {
    canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onUp);
    canvas.removeEventListener('pointerleave', onSalir); canvas.removeEventListener('wheel', onRueda);
    canvas.removeEventListener('contextmenu', sinMenu);
    canvas.style.touchAction = tactilPrevio; canvas.style.cursor = '';
    pts.clear(); arrastre = null; pellizco = null; vuelo = null; alTocarCb = alMoverCb = alTopeCb = null;
  };
  ctx.servicios.camara = api;
  pose();
  if (_modo === 'fondo') irAFondo(true);
  return api;
}
