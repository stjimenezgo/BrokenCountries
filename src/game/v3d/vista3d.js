// Vista3D: la fachada con la misma API que IsoView. Crea el renderer, el contexto compartido (ctx) y los módulos
// en orden fijo, reparte los `cambios` de Ocupacion.sync y corre el ciclo de dibujo.
// INV: la vista NUNCA escribe en w ni llama a funciones del motor.
// INV: nada de posproceso: renderer con MSAA propio y pixelRatio nativo (calidad.js decide; nunca baja en el computador).
// INV: los módulos animan con cuadro.now (reloj de animación), nunca con performance.now(): así ?congelar lo detiene todo.
// TRAMPA: si el constructor lanza después de pedir el contexto webgl2, el canvas ya no da 2D: vista.js lo reemplaza.
import * as THREE from 'three';
import { buildMap } from '../map.js';
import { Ocupacion } from '../ocupacion.js';
import { elegirCalidad, gpuNombre, Gobernador } from './calidad.js';
import { MEDIO, clamp, texturaRegiones, REGION_CODIGO } from './comun.js';
import { crearKit } from './kit.js';
import { crearRelieve } from './relieve.js';
import { crearMateriales, vaciarCola } from './materiales.js';
import { crearLuz } from './luz.js';
import { crearTerreno } from './terreno.js';
import { crearMarco } from './marco.js';
import { crearAgua } from './agua.js';
import { crearVegetacion } from './vegetacion.js';
import { crearVias } from './vias.js';
import { crearHumo } from './humo.js';
import { crearEdificios } from './edificios.js';
import { crearViviendas } from './viviendas.js';
import { crearObras } from './obras.js';
import { crearCampo } from './campo.js';
import { crearHitos } from './hitos.js';
import { crearTransporte } from './transporte.js';
import { crearLimites } from './limites.js';
import { crearVecinos } from './vecinos.js';
import { crearInterior3D } from './interior.js';
import { posDe } from '../../toque/interior.js';
import { crearEventos } from './eventos.js';
import { crearSociales } from './sociales.js';
import { crearCapas } from './capas.js';
import { crearEtiquetas } from './etiquetas.js';
import { crearSeleccion } from './seleccion.js';
import { crearCamara } from './camara.js';

let _puede = null;
export function puede3D() {
  if (_puede === null) _puede = !!gpuNombre();   // '' = sin WebGL2
  return _puede;
}

// ------------------------------------------------------------ contrato de módulo
// Para cada módulo: funciones y propiedades que deben existir. Todo crearX trae además dispose().
export const CONTRATO = {
  relieve: { fn: ['alturaEn', 'normalEn', 'alturaLote', 'pendiente', 'enBloque', 'distanciaCosta', 'meseta', 'capitalY'], props: ['S', 'dominio', 'rejilla', 'rios'], sinDispose: true },
  materiales: { fn: ['ponerCapaActiva'], props: ['liso', 'metal', 'fachada', 'vidrio', 'teja', 'zinc', 'loteFormal', 'loteInformal', 'loteGrava', 'tierra', 'emisivo', 'humo', 'llama', 'gente', 'bandera'], sinDispose: true },
  luz: { fn: ['horaDe', 'ponerHora', 'ajustarSombra', 'actualizar'], props: ['sol', 'hemi', 'contra'] },
  terreno: { fn: ['ponerCapa', 'ponerSeleccion', 'ponerHover', 'aplicar', 'actualizar'], props: ['malla'] },
  agua: { fn: ['actualizar'], props: ['malla'] },
  marco: { fn: ['ponerPlaca'], props: ['grupo', 'puntosEncuadre', 'pisoY'] },
  edificios: { fn: ['aplicar', 'actualizar', 'anclaDe', 'baldosaDeInstancia', 'ocultar'], props: ['pickables'] },
  viviendas: { fn: ['aplicar', 'actualizar'] },
  obras: { fn: ['aplicar', 'actualizar', 'resaltar'] },
  campo: { fn: ['aplicar', 'actualizar'] },
  hitos: { fn: ['aplicar', 'actualizar'] },
  transporte: { fn: ['aplicar', 'actualizar'] },
  limites: { fn: ['actualizar'], props: ['grupo'] },
  vecinos: { fn: ['aplicar', 'actualizar', 'bloqueaArbol'], props: ['lugares'] },
  interior: { fn: ['aplicar', 'actualizar', 'mirar'] },
  vegetacion: { fn: ['aplicar', 'actualizar', 'despejar'] },
  vias: { fn: ['aplicar', 'actualizar', 'ruta'], props: ['puertos'] },
  humo: { fn: ['emisor', 'mover', 'ajustar', 'quitar', 'actualizar'] },
  eventos: { fn: ['aplicar', 'actualizar', 'eventoPrincipal'] },
  sociales: { fn: ['aplicar', 'actualizar'] },
  capas: { fn: ['ponerCapa', 'actualizar'] },
  etiquetas: { fn: ['aplicar', 'ponerCapa', 'ponerSeleccion', 'colocar', 'alElegir'] },
  seleccion: { fn: ['baldosaEn'] },
  camara: { fn: ['fit', 'recenter', 'zoomBy', 'zoomAt', 'rotateBy', 'volarA', 'vista', 'alTocar', 'alMover', 'alTope', 'actualizar'], props: ['modo', 'zona', 'objetivo', 'distancia', 'dAjuste', 'az', 'elev'] },
};

// Devuelve la lista de lo que falta ([] = cumple). Se llama al crear cada módulo y desde __banco.contrato().
export function comprobarContrato(nombre, api) {
  const c = CONTRATO[nombre], faltan = [];
  if (!c) return [`módulo desconocido «${nombre}»`];
  if (!api || typeof api !== 'object') return [`${nombre}: no devolvió un objeto`];
  for (const f of c.fn) if (typeof api[f] !== 'function') faltan.push(`${nombre}.${f}()`);
  for (const p of c.props ?? []) if (!(p in api)) faltan.push(`${nombre}.${p}`);
  if (!c.sinDispose && typeof api.dispose !== 'function') faltan.push(`${nombre}.dispose()`);
  return faltan;
}

// Orden de creación (relieve y materiales siempre van primero). luz y camara son esenciales aun con lista blanca.
const ORDEN = [
  ['luz', crearLuz], ['terreno', crearTerreno], ['marco', crearMarco], ['agua', crearAgua], ['vegetacion', crearVegetacion],
  ['vias', crearVias], ['humo', crearHumo], ['edificios', crearEdificios], ['viviendas', crearViviendas], ['obras', crearObras], ['campo', crearCampo], ['hitos', crearHitos], ['transporte', crearTransporte], ['limites', crearLimites], ['vecinos', crearVecinos], ['interior', crearInterior3D], ['eventos', crearEventos],
  ['sociales', crearSociales], ['capas', crearCapas], ['etiquetas', crearEtiquetas], ['seleccion', crearSeleccion], ['camara', crearCamara],
];
const ESENCIALES = new Set(['luz', 'camara']);

// Cadencia mínima del mapa de sombra con la cámara quieta (ms). En alto (RTX) se rehace cada cuadro; en medio y celular cada 3 cuadros a 60 Hz:
// los cuadros en que no se rehace se ahorran la pasada de profundidad (~1,2 ms cada una en la Intel UHD; medido con consultas de tiempo de GPU:
// cada cuadro 15,6 ms, cada 33 ms 14,9, cada 50 ms 14,4). Lo que se mueve (autos, gente) proyecta su sombra a 20 Hz: ~1,5 px de retraso. Con
// la cámara en movimiento o la hora corriendo se rehace SIEMPRE (si no, las sombras nadan).
const SOMBRA_CADA_MS = { alto: 0, medio: 50, celular: 50 };
// Deriva de hora (h) que fuerza reajustar la cámara de sombra: 0,008 h = 0,12° de sol, menos de 1 px de sombra a la escala de la escena.
const SOMBRA_DERIVA_H = 0.008;

// ------------------------------------------------------------ trabajo por partes
// Armar la vista, la primera sincronización y la puesta a punto son generadores: cada `yield` es un sitio donde se puede soltar el hilo.
// `agotar` los corre de un tirón (constructor, sync, _recuperar); `porPartes`, cediendo cada TRAMO_MS para que la pantalla siga viva.
const TRAMO_MS = 8, TOPE_PROGRAMAS_MS = 12000, MALLAS_POR_TANDA = 24;
// TRAMPA: scheduler.yield no sirve: se cuela por delante de los temporizadores y de la red, que se quedaban segundos sin turno.
const ceder = () => new Promise((f) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); f(); }; c.port2.postMessage(0); });
const pausa = (ms) => new Promise((f) => setTimeout(f, ms));
function agotar(pasos) { let p; do p = pasos.next(); while (!p.done); return p.value; }
// Devuelve false si `sigue` dejó de cumplirse: lo que faltaba queda sin hacer.
async function porPartes(pasos, sigue = () => true) {
  for (let t = performance.now(); !pasos.next().done;) {
    if (performance.now() - t < TRAMO_MS) continue;
    await ceder();
    if (!sigue()) return false;
    t = performance.now();
  }
  return true;
}

export class Vista3D {
  // opciones: { calidad, hora ('ciclo'|número), marco ('abierto'|'maqueta'), modulos (lista blanca), congelar (ms), prueba, zona, map }
  // `armarDespues`: solo lo usa Vista3D.crear. Sin él, al volver de `new` la vista está completa.
  constructor(canvas, opciones = {}, armarDespues = false) {
    this.canvas = canvas;
    this.opciones = opciones;
    this.map = opciones.map ?? buildMap();   // INV: al cambiar la calidad se recibe el de la vista anterior: el terreno guarda baldosas y las compara por objeto
    this.w = null;
    this.onSelect = null; this.onHover = null; this.onTope = null;
    this.CAL = elegirCalidad({ forzada: opciones.calidad });
    this.marcoModo = opciones.marco === 'maqueta' ? 'maqueta' : 'abierto';
    this._hora = opciones.hora ?? 'ciclo';
    this._congelar = Number.isFinite(opciones.congelar) ? opciones.congelar : null;
    this._selected = null; this._overlay = null; this._hoverRegion = null;
    this._tSync = null; this._t0 = null; this._ultimoDraw = null; this._syncs = 0; this._postSync = 0;
    this._fps = 0; this._fpsT = 0; this._fpsN = 0; this._msSync = 0;
    this._sombraHora = NaN; this._sombraPendiente = true; this._sombraT = -Infinity; this._cuadroSombra = null; this._cuadroActual = null;
    this._pasosSync = null; this._turno = 0; this._preparando = false; this._porCalentar = false;
    this._perdido = false; this._avisados = new Set(); this.contrato = { ok: true, faltan: [] };
    this.oc = new Ocupacion(this.map, { durCamion: 4500, durMuerte: 1400 });
    this.tam = { ancho: 0, alto: 0 };

    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false });
    r.setPixelRatio(this.CAL.pr);
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;      // borde duro: nada de sombras difusas (regla 1)
    r.toneMapping = THREE.NeutralToneMapping;   // conserva el color de los sectores
    r.toneMappingExposure = 1;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.info.autoReset = false;                   // se reinicia al empezar cada draw: info() suma sombra y color
    this.scene = new THREE.Scene();
    this.camara = new THREE.PerspectiveCamera(26, 1, 0.3, 600);
    this._fuera = new THREE.WebGLRenderTarget(1, 1);   // destino que no es el lienzo: con él puesto se piden los programas de la sombra y del mapa de reflejos
    this._capa = document.createElement('div');
    this._capa.className = 'v3d-capa';
    this._capa.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;';
    canvas.parentElement.insertBefore(this._capa, canvas.nextSibling);

    if (armarDespues) return;
    agotar(this._construir());
    this._conectar();
  }

  // Igual que `new Vista3D`, sin congelar la pantalla mientras se arma.
  static async crear(canvas, opciones = {}) {
    const v = new Vista3D(canvas, opciones, true);
    try { await porPartes(v._construir()); v._conectar(); } catch (e) { v.dispose(); throw e; }
    return v;
  }

  _conectar() {
    const { canvas, opciones } = this;
    this._perdido = this.renderer.getContext().isContextLost();   // armando por partes se pudo perder antes de escuchar el evento
    this._alPerder = (e) => { e.preventDefault(); this._perdido = true; };
    this._alRecuperar = () => this._recuperar();
    this._alSalir = () => this._alMover(null);
    canvas.addEventListener('webglcontextlost', this._alPerder);
    canvas.addEventListener('webglcontextrestored', this._alRecuperar);
    canvas.addEventListener('pointerleave', this._alSalir);
    this._ro = new ResizeObserver(() => this._medir());
    this._ro.observe(canvas);
    this._medir();
    // El gobernador de calidad se apaga en las pruebas (medidas reproducibles) salvo con gobernador:true.
    this._gob = (this.opciones.gobernador ?? !opciones.prueba)
      ? new Gobernador(this.CAL, (CAL, paso) => this._alGobernar(CAL, paso))
      : null;
    if (opciones.zona) this.zonaSegura = opciones.zona;
    if (opciones.prueba) {
      const vista = this;
      window.__v3d = { get listo() { return vista._postSync >= 2; }, info: () => vista.info(), eventoPrincipal: () => vista.servicios.eventos?.eventoPrincipal?.() ?? null, vista };
    }
  }

  get servicios() { return this.ctx.servicios; }

  // ------------------------------------------------------------ construcción de módulos
  *_construir() {
    const { scene, renderer, camara, CAL, map } = this;
    const ctx = this.ctx = {
      renderer, scene, camara, CAL, map, relieve: null, mats: null, kit: null,
      U: {
        uTiempo: { value: 0 }, uNoche: { value: 0 }, uSolDir: { value: new THREE.Vector3(0, 1, 0) }, uSolColor: { value: new THREE.Color(1, 1, 1) },
        uLuces: { value: new Float32Array(8).fill(0.8) }, uSel: { value: 0 }, uHover: { value: 0 }, uCapaActiva: { value: 0 },
        uRegiones: { value: texturaRegiones(map) },
      },
      grupos: { suelo: new THREE.Group(), ciudad: new THREE.Group(), efectos: new THREE.Group(), fondo: new THREE.Group() },
      servicios: {}, marco: this.marcoModo, opciones: this.opciones, contenedor: this._capa, tam: this.tam,
    };
    for (const [n, g] of Object.entries(ctx.grupos)) { g.name = n; scene.add(g); }
    this.modulos = [];
    this._pedidas = new WeakSet(); this._prof = new Map(); this._entorno = undefined;
    const lista = this.opciones.modulos ? new Set(this.opciones.modulos) : null;
    const crear = (nombre, f) => {
      try {
        const api = f();
        const faltan = comprobarContrato(nombre, api);
        if (faltan.length) { console.error(`contrato de ${nombre}: falta ${faltan.join(', ')}`); this.contrato.ok = false; this.contrato.faltan.push(...faltan); }
        if (!(nombre in ctx.servicios)) ctx.servicios[nombre] = api;
        return api;
      } catch (e) {
        console.error(`no se pudo crear el módulo ${nombre}:`, e);
        this.contrato.ok = false; this.contrato.faltan.push(`${nombre} (lanzó ${e.message})`);
        return null;
      }
    };
    ctx.kit = crearKit(ctx);
    yield;
    ctx.relieve = crear('relieve', () => crearRelieve(map, CAL, { marco: this.marcoModo }));
    yield;
    ctx.servicios.relieve = ctx.relieve;
    ctx.mats = crear('materiales', () => crearMateriales(ctx));
    for (const [nombre, f] of ORDEN) {
      if (lista && !lista.has(nombre) && !ESENCIALES.has(nombre)) continue;
      const api = crear(nombre, () => f(ctx));
      if (api) this.modulos.push({ nombre, api });
      yield;
      // INV: el número de luces va en la clave de cada programa. Las puntuales las crea humo: antes de él solo se piden programas si el nivel no lleva ninguna.
      if (ctx.servicios.humo || !CAL.lucesPuntuales) yield* this._pedirProgramas();
    }
    yield* this._pedirProgramas();
    // Cableado de entrada: clic y puntero salen de la cámara; la ficha, de las etiquetas.
    const S = ctx.servicios;
    S.camara?.alTocar((sx, sy) => this._alTocar(sx, sy));
    S.camara?.alMover((sx, sy) => this._alMover(sx, sy));
    S.camara?.alTope((sx, sy) => this.onTope?.(S.seleccion?.baldosaEn(sx, sy) ?? null));
    S.etiquetas?.alElegir((id) => this.onSelect?.(id));
  }

  _demoler() {
    for (const m of [...this.modulos].reverse()) { try { m.api.dispose?.(); } catch (e) { console.error(`${m.nombre}.dispose:`, e); } }
    this.modulos = [];
    try { this.ctx.kit?.dispose(); this.ctx.mats?.dispose?.(); } catch (e) { console.error('dispose de kit o materiales:', e); }
    this.ctx.U.uRegiones.value.dispose();
    for (const m of this._prof.values()) m.dispose();
    for (const g of Object.values(this.ctx.grupos)) this.scene.remove(g);
    this.scene.clear();
    for (const f of [...this._capa.children]) f.remove();
  }

  _aplicarEstado() {
    const S = this.servicios;
    if (this._overlay) { S.capas?.ponerCapa?.(this._overlay); if (!S.capas) { S.terreno?.ponerCapa?.(this._overlay); this.ctx.mats?.ponerCapaActiva?.(true); } S.etiquetas?.ponerCapa?.(this._overlay); }
    if (this._selected) { this.ctx.U.uSel.value = REGION_CODIGO[this._selected] ?? 0; S.terreno?.ponerSeleccion?.(this._selected); S.etiquetas?.ponerSeleccion?.(this._selected); }
  }

  _recuperar() {
    const estado = this.estadoCamara, w = this.w;   // la cámara de ahora: mientras no había imagen se pudo mover (el relevo, un acercamiento)
    this._turno++; this._preparando = false; this._pasosSync = null;   // lo que estuviera a medias en preparar() es de los módulos que se botan
    this._demoler();
    agotar(this._construir());
    this._sombraHora = NaN; this._sombraPendiente = true; this._sombraT = -Infinity;   // luz nueva: sin mapa ni cámara de sombra
    this._medir(true);
    this._aplicarEstado();
    if (estado) this.estadoCamara = estado;
    this._perdido = false;
    if (w) { const { oc } = this; this.oc = new Ocupacion(this.map, { durCamion: 4500, durMuerte: 1400 }); this.oc.continuar(oc); this.sync(w, performance.now()); }
  }

  // ------------------------------------------------------------ programas gráficos
  // Le pide a la tarjeta los programas de las mallas que aún no los tienen, SIN esperarlos: se compilan mientras se arma el resto. Pedidos por
  // three en el primer cuadro se compilan uno por uno con la pantalla congelada (30 programas: 4,5 a 6,8 s en el computador).
  // INV: la clave del programa lleva luces, sombra, niebla, mapa de reflejos y destino: se piden con lo mismo que habrá en el primer cuadro, o se compila dos veces.
  // `todas`: también las mallas invisibles (interior, selección, eventos), que no hacen falta para el primer cuadro.
  *_pedirProgramas(todas = false) {
    const { scene, camara, renderer: r } = this, nuevas = [];
    const ver = (o) => { if ((o.isMesh || o.isLine) && !this._pedidas.has(o)) { this._pedidas.add(o); nuevas.push(o); } };
    if (todas) scene.traverse(ver); else scene.traverseVisible(ver);
    const humo = scene.getObjectByName('humo');   // nace invisible y se enciende en el 2.º o 3.er cuadro, con las primeras chimeneas
    if (humo) ver(humo);
    if (this._entorno === undefined && nuevas.length) {
      this._entorno = this._sinFalla('luz.pedirEntorno', () => this.servicios.luz.pedirEntorno(this._fuera)) ?? null;
      yield;
    }
    const compilar = (o) => r.compile({ traverse: (f) => f(o), traverseVisible() {} }, camara, scene);   // las luces salen de `scene`
    for (const o of nuevas) {
      const { environment, fog } = scene;
      scene.environment = environment ?? this._entorno;
      this._sinFalla('compilar', () => compilar(o));
      if (o.castShadow) {
        // Sombra: three usa un material propio, privado, y sin niebla. El programa lo comparte cualquier MeshDepthMaterial con la misma clave.
        const lado = o.material.shadowSide ?? { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide }[o.material.side] ?? THREE.DoubleSide;
        if (!this._prof.has(lado)) this._prof.set(lado, new THREE.MeshDepthMaterial({ side: lado }));
        scene.fog = null; r.setRenderTarget(this._fuera);
        this._sinFalla('compilar sombra', () => compilar(Object.create(o, { material: { value: o.customDepthMaterial ?? this._prof.get(lado) } })));
        r.setRenderTarget(null); scene.fog = fog;
      }
      scene.environment = environment;
      yield;
    }
  }
  _sinFalla(donde, f) { try { return f(); } catch (e) { this._avisar(donde, e); } }

  // Espera los programas pedidos sin bloquear y después les hace la primera consulta (errores y uniformes), que three deja para el primer uso.
  // INV: primero todos listos y luego la consulta: es una llamada síncrona y espera a que la tarjeta acabe TODO lo pedido, no solo ese programa.
  // Si pasa el tope vuelve sin ellos: three los espera bloqueando, como siempre. Sin p.program, su material se botó mientras tanto.
  async _calentar(sigue) {
    const t0 = performance.now(), programas = [...this.renderer.info.programs];
    for (const p of programas) while (p.program && !p.isReady()) { if (performance.now() - t0 > TOPE_PROGRAMAS_MS) return; await pausa(8); if (!sigue()) return; }
    await porPartes((function* () { for (const p of programas) { if (p.program) p.getUniforms(); yield; } })(), sigue);
  }

  // Ensayo del primer cuadro por tandas y en un destino de 1×1: sube geometría, instancias y texturas y estrena los programas, que juntos en el
  // primer draw() son un tirón. El lienzo no se toca (al cambiar de calidad todavía muestra el último cuadro).
  // INV: con isXRRenderTarget y el espacio de color del lienzo three usa los MISMOS programas que en el lienzo; con un destino corriente compilaría otros.
  *_ensayar() {
    const { scene, camara, renderer: r } = this, mallas = [], destino = new THREE.WebGLRenderTarget(1, 1, { colorSpace: r.outputColorSpace, internalFormat: 'RGBA8', samples: 4 });
    destino.isXRRenderTarget = true;
    scene.traverseVisible((o) => { if (o.isMesh || o.isLine) mallas.push(o); });
    const esferas = new Set(mallas.filter((m) => m.boundingSphere));   // TRAMPA: three guarda la esfera del primer dibujo y con ella ordena; hecha aquí, antes del primer actualizar(), cambiaba el orden y algún píxel
    for (let k = 0; k < mallas.length; k += MALLAS_POR_TANDA) {
      const fuera = mallas.filter((m, n) => n < k || n >= k + MALLAS_POR_TANDA), capas = fuera.map((m) => m.layers.mask);
      for (const m of fuera) m.layers.mask = 0;
      r.setRenderTarget(destino);
      try { r.render(scene, camara); } finally { r.setRenderTarget(null); fuera.forEach((m, n) => { m.layers.mask = capas[n]; }); }
      for (const m of mallas) if (m.isInstancedMesh && !esferas.has(m)) m.boundingSphere = null;
      yield;
    }
    destino.dispose();
  }

  // Deja todo listo para que el primer draw() no compile nada: sincroniza con w, hace el mapa de reflejos y espera los programas.
  // INV: con w siempre sincroniza (el mismo objeto pudo cambiar por dentro). Si ya se llamó sync(w) y nada cambió, va sin w: el segundo sync borra lo que
  // acaba de pasar (un incendio, un cierre) y la imagen cambia.
  // INV: mientras corre, draw() no dibuja. Se puede llamar sync, dispose o perder el contexto a mitad de camino.
  async preparar(w = null, now = performance.now()) {
    const turno = ++this._turno, sigue = () => turno === this._turno && !this._perdido, { luz } = this.servicios;
    this._preparando = true;
    try {
      if (w) { this._acabarSync(); this._pasosSync = this._sincronizar(w, now); }
      if (this._pasosSync && !await porPartes(this._pasosSync, sigue)) return;
      this._pasosSync = null;
      if (!await porPartes(vaciarCola(this.ctx, now), sigue) || !await porPartes(this._pedirProgramas(), sigue)) return;
      await this._calentar(sigue);
      if (!sigue()) return;
      luz.ponerHora(typeof this._hora === 'number' ? this._hora : luz.horaDe(0));   // draw() arranca el reloj en 0: la misma hora, y no la repite
      await ceder();
      if (!sigue() || !await porPartes(this._ensayar(), sigue)) return;
      const gl = this.renderer.getContext(), cerca = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);   // la tarjeta va atrás del hilo: sin esperarla, el primer cuadro sale tarde
      gl.flush();
      for (let n = 0; cerca && n < 200 && sigue() && gl.getSyncParameter(cerca, gl.SYNC_STATUS) === gl.UNSIGNALED; n++) await pausa(8);   // null: contexto recién perdido
      gl.deleteSync(cerca);
      this._porCalentar = true;
    } catch (e) {
      this._avisar('preparar', e);   // lo que falte lo hace three en el primer draw(), como sin preparar
    } finally { if (turno === this._turno) this._preparando = false; }
  }

  // Lo que se verá por primera vez jugando (interior, selección, eventos) se pide después del primer cuadro, sin prisa.
  async _calentarResto() {
    const turno = this._turno, sigue = () => turno === this._turno && !this._perdido;
    await pausa(400);
    if (sigue() && await porPartes(this._pedirProgramas(true), sigue)) await this._calentar(sigue);
  }

  // ------------------------------------------------------------ tamaño
  _medir(forzar = false) {
    const r = this.canvas.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height);
    if (!w || !h || (!forzar && w === this.tam.ancho && h === this.tam.alto)) return;
    const primero = !this.tam.ancho;
    this.tam.ancho = w; this.tam.alto = h;
    this._sombraPendiente = true;     // otro encuadre: la cámara de sombra se reajusta aunque la cámara no se haya movido
    this.renderer.setPixelRatio(this.CAL.pr);
    this.renderer.setSize(w, h, false);
    this.camara.aspect = w / h;
    this.camara.fov = w / h < 0.8 ? 32 : 26;
    this.camara.updateProjectionMatrix();
    const cam = this.servicios.camara;
    if (cam && (primero || forzar || cam.autoFit)) cam.fit();
  }

  _alGobernar(CAL, info) {
    this._sombraPendiente = true;     // el paso puede cambiar el tamaño del mapa de sombra: reajusta y rehace
    this.renderer.setPixelRatio(CAL.pr);
    if (this.tam.ancho) this.renderer.setSize(this.tam.ancho, this.tam.alto, false);
    for (const m of this.modulos) m.api.alCambiarCalidad?.(CAL, info);
  }

  // ------------------------------------------------------------ entrada
  _alTocar(sx, sy) {
    const tile = this.servicios.seleccion?.baldosaEn(sx, sy) ?? null;
    this.onSelect?.(tile?.region ?? null, tile, sx, sy);     // agua o fuera del mapa → null, igual que iso.js
  }
  tocarEn(sx, sy) { this._alTocar(sx, sy); }   // cumple el toque que recibió la vista en espera
  _alMover(sx, sy) {
    const S = this.servicios;
    if (sx == null) { this._ponerHover(null); this.onHover?.(null); return; }
    const tile = S.seleccion?.baldosaEn(sx, sy) ?? null;
    this._ponerHover(S.interior?.mirando ? null : tile?.region ?? null);   // por dentro, el contorno de la región estorba
    this.onHover?.(tile, sx, sy);
  }
  _ponerHover(id) {
    if (id === this._hoverRegion) return;
    this._hoverRegion = id;
    this.ctx.U.uHover.value = REGION_CODIGO[id] ?? 0;
    for (const m of this.modulos) m.api.ponerHover?.(id);
  }

  // ------------------------------------------------------------ API de IsoView
  sync(w, now = performance.now()) {
    this._acabarSync();
    return agotar(this._sincronizar(w, now));
  }
  // Si preparar() iba a la mitad de su sincronización, la termina de un tirón: los cambios se aplican en orden y completos.
  _acabarSync() { if (this._pasosSync) agotar(this._pasosSync); this._pasosSync = null; }
  *_sincronizar(w, now) {
    const t0 = performance.now();
    const cambios = this.oc.sync(w, now);
    for (const t of this.map.tiles) if (t.hito) cambios.ocupadas.add(t.idx);   // los edificios propios también llevan calles alrededor y no llevan árboles encima
    this.w = w; this._tSync = now; this._syncs++; this._postSync = 0;
    for (const m of this.modulos) { try { m.api.aplicar?.(cambios); } catch (e) { this._avisar(`${m.nombre}.aplicar`, e); } yield; }
    this._esquivarCarpas(cambios);
    this.servicios.marco?.ponerPlaca?.({ calificacion: w.hist.at(-1)?.rating ?? null, estado: w.debt?.status ?? 'normal' });
    this._msSync = performance.now() - t0;
    return cambios;
  }

  // TRAMPA: las carpas sanitarias (sociales) toman baldosas libres que `ocupadas` no incluye y sociales aplica DESPUÉS de la
  // vegetación: se le repasa a la vegetación con esas baldosas como ocupadas para que ningún árbol atraviese la explanada.
  _esquivarCarpas(cambios) {
    const S = this.servicios, carpas = S.sociales?.baldosas?.();
    if (!S.vegetacion || (!carpas?.size && !this._habiaCarpas)) return;
    this._habiaCarpas = !!carpas?.size;
    const ocupadas = new Set(cambios.ocupadas);
    for (const idx of carpas ?? []) ocupadas.add(idx);
    try { S.vegetacion.aplicar({ ...cambios, reset: false, ocupadas }); } catch (e) { this._avisar('vegetacion.aplicar(carpas)', e); }
  }

  _avisar(donde, e) { if (!this._avisados.has(donde)) { this._avisados.add(donde); console.error(`${donde}:`, e); } }

  draw(now) {
    if (this._perdido || this._preparando || !this.tam.ancho) return;
    const S = this.servicios, U = this.ctx.U, cam = S.camara;
    const dtReal = this._ultimoDraw == null ? 1 / 60 : clamp((now - this._ultimoDraw) / 1000, 0, 0.1);
    this._ultimoDraw = now;
    // fps = cuadros por segundo del propio dibujo, promediado cada medio segundo.
    this._fpsT += dtReal; this._fpsN++;
    if (this._fpsT >= 0.5) { this._fps = this._fpsN / this._fpsT; this._fpsT = 0; this._fpsN = 0; }
    // Reloj de animación: con congelar queda fijo en «último sync + ms» (así las capturas coinciden entre corridas).
    const congelado = this._congelar != null && this._tSync != null;
    const nowAnim = congelado ? this._tSync + this._congelar : now;
    if (this._t0 == null) this._t0 = nowAnim;
    const dt = congelado ? 0 : dtReal;
    // Hora → luz → cámara → módulos → render → etiquetas.
    const hora = typeof this._hora === 'number' ? this._hora : S.luz.horaDe(nowAnim - this._t0);
    S.luz.ponerHora(hora);
    U.uTiempo.value = (nowAnim - this._t0) / 1000;
    const movida = cam ? cam.actualizar(dtReal) : false;
    // Sombra: la cámara de sombra solo se reajusta cuando la vista se movió, la hora derivó o algo la invalidó (_sombraPendiente), y el
    // mapa se rehace en ese mismo cuadro. INV: nunca se reajusta sin rehacer el mapa (la luz se movería con el mapa viejo). Con todo
    // quieto el mapa se rehace por cadencia (SOMBRA_CADA_MS) para seguir lo animado, sin tocar la cámara de sombra.
    let rehacerSombra = true;     // true = el mapa se rehace este cuadro (modo automático de three, o con cadencia cuando toca)
    if (cam) {
      rehacerSombra = false;
      const dh = Math.abs(hora - this._sombraHora), deriva = !(Math.min(dh, 24 - dh) <= SOMBRA_DERIVA_H);   // NaN (primera vez) cuenta como deriva
      if (movida || deriva || this._sombraPendiente) {
        const fovH = Math.tan((this.camara.fov * Math.PI) / 360), elev = Math.max(0.5, Math.sin(cam.elev));
        S.luz.ajustarSombra(this.camara, cam.objetivo, cam.distancia * fovH * Math.max(this.camara.aspect, 1 / elev) * 1.1);
        this._sombraHora = hora; this._sombraPendiente = false; rehacerSombra = true;
      }
      const cada = this.CAL.sombraCadaMs ?? SOMBRA_CADA_MS[this.CAL.nivel] ?? 0, sh = S.luz.sol?.shadow;   // CAL.sombraCadaMs (opcional) pisa la tabla: sirve para medir A/B
      if (!sh || cada === 0) { if (sh) sh.autoUpdate = true; rehacerSombra = true; }   // TRAMPA: en alto queda el modo automático de three, idéntico al de antes
      else {
        sh.autoUpdate = false;
        if (rehacerSombra || now - this._sombraT >= cada) { sh.needsUpdate = true; rehacerSombra = true; this._sombraT = now; }
      }
    }
    const cuadro = { now: nowAnim, dt, t: U.uTiempo.value, camara: this.camara, ancho: this.tam.ancho, alto: this.tam.alto, zona: cam?.zona, hora, noche: U.uNoche.value, w: this.w };
    this.ultimoCuadro = cuadro;
    // TRAMPA: la cámara ya se actualizó arriba con dtReal en segundos (y devuelve si se movió); no recibe el cuadro.
    for (const m of this.modulos) { if (m.nombre === 'camara') continue; try { m.api.actualizar?.(cuadro); } catch (e) { this._avisar(`${m.nombre}.actualizar`, e); } }
    this.renderer.info.reset();
    this.renderer.render(this.scene, this.camara);
    // info() reporta el cuadro MÁS CARGADO (el que lleva la pasada de sombra): el tope de calidad.js cuenta todas las pasadas.
    const ri = this.renderer.info.render;
    this._cuadroActual = { llamadas: ri.calls, triangulos: ri.triangles };
    if (rehacerSombra) this._cuadroSombra = this._cuadroActual;
    try { S.etiquetas?.colocar(cuadro); } catch (e) { this._avisar('etiquetas.colocar', e); }
    if (this._syncs && this._postSync < 2) this._postSync++;
    this._gob?.medir(dtReal * 1000);
    if (this._porCalentar) { this._porCalentar = false; this._calentarResto(); }
  }

  // Para «en el terreno»: baldosas resaltadas y el punto de pantalla (px del lienzo) a `alto` u sobre el lote, o null si queda detrás.
  resaltar(lista) { this.servicios.obras?.resaltar(lista); }
  puntoDe(tile, alto = 0, c = null, ancho = 1) {
    const p = posDe(tile, c, ancho), [x, y, ok] = this.servicios.camara.aPantalla(p.i - MEDIO, this.ctx.relieve.alturaLote(tile) + alto, p.j - MEDIO);
    return ok ? { x, y } : null;
  }

  // Por dentro de una baldosa (null = salir; `I`: su planta si es un negocio): baja la cámara y muestra la rejilla. loteEn: el lote de esa baldosa bajo el punto de pantalla, o null.
  entrar(tile, I = null) { this.servicios.interior?.mirar(tile, false, I); this._ponerHover(null); this.servicios.camara?.entrar(tile); }
  // `suelo`: sin contar lo que haya encima (para poner una obra detrás de una casa alta).
  loteEn(tile, sx, sy, suelo = false) { return this.servicios.seleccion?.loteEn(tile, sx, sy, suelo) ?? null; }

  fit() { this.servicios.camara?.fit(); }
  recenter() { this.servicios.camara?.recenter(); }
  zoomBy(k) { this.servicios.camara?.zoomBy(k); }
  zoomAt(sx, sy, k) { this.servicios.camara?.zoomAt(sx, sy, k); }
  rotateBy(rad) { this.servicios.camara?.rotateBy(rad); }

  get selected() { return this._selected; }
  set selected(id) {
    id = id ?? null;
    this._selected = id;
    const S = this.servicios;
    this.ctx.U.uSel.value = REGION_CODIGO[id] ?? 0;
    S.terreno?.ponerSeleccion?.(id);
    S.etiquetas?.ponerSeleccion?.(id);
    if (id) S.camara?.traerRegion?.(id);
  }

  // overlay: { key, label, values: {id: 0..1}, textos: {id: '14,2 %'} } | null
  get overlay() { return this._overlay; }
  set overlay(ov) {
    // game.js repinta la capa en cada refresh(): sin firma igual no se reinicia el crecimiento de las columnas.
    const firma = ov ? JSON.stringify([ov.key, ov.values, ov.textos]) : null;
    if (firma === this._firmaOverlay) return;
    this._firmaOverlay = firma;
    this._overlay = ov ?? null;
    const S = this.servicios;
    this.ctx.U.uCapaActiva.value = ov ? 1 : 0;
    if (S.capas) S.capas.ponerCapa(this._overlay);
    else { S.terreno?.ponerCapa?.(this._overlay); this.ctx.mats?.ponerCapaActiva?.(!!ov); } // sin módulo capas (páginas de prueba)
    S.etiquetas?.ponerCapa?.(this._overlay);
  }

  get modo() { return this.servicios.camara?.modo ?? 'juego'; }
  set modo(m) { const c = this.servicios.camara; if (c) c.modo = m; }
  set zonaSegura(z) { const c = this.servicios.camara; if (c) c.zona = { top: z.top ?? 0, right: z.right ?? 0, bottom: z.bottom ?? 0, left: z.left ?? 0 }; if (c?.autoFit && this.tam.ancho) c.fit(); }
  set panelRegion(r) { const c = this.servicios.camara; if (c) c.panelRegion = r; }
  get hora() { return this._hora; }
  set hora(h) { this._hora = h === 'ciclo' ? 'ciclo' : Number(h); }
  enfocar(tipo) { this.servicios.camara?.vista(tipo); }
  // Mirando por dentro va la pose de afuera: la cámara nueva no sabe desde dónde se entró, y al salir se quedaba encima del lote. A la baldosa vuelve a entrar toque.js (cuadro).
  get estadoCamara() {
    const c = this.servicios.camara;
    if (!c) return null;
    const { x, y, z, dist, az } = c.afuera ?? { x: c.objetivo.x, y: c.objetivo.y, z: c.objetivo.z, dist: c.distancia, az: c.az };
    return { x, y, z, dist, az, autoFit: c.autoFit };
  }
  set estadoCamara(e) {
    const c = this.servicios.camara;
    if (!c || !e) return;
    c.volarA({ x: e.x, y: e.y, z: e.z, dist: e.dist, az: e.az, ms: 0 });
    if ('autoFit' in c) c.autoFit = !!e.autoFit;
  }

  info() {
    const i = this.renderer.info;
    return {
      calidad: this.CAL.nivel, gpu: gpuNombre(), fps: Math.round(this._fps), llamadas: (this._cuadroSombra ?? i.render).llamadas ?? i.render.calls, triangulos: (this._cuadroSombra ?? i.render).triangulos ?? i.render.triangles,
      geometrias: i.memory.geometries, texturas: i.memory.textures, dpr: this.renderer.getPixelRatio(),
      gobernador: this._gob ? this._gob.estado() : null, msSync: +this._msSync.toFixed(2),
      marco: this.marcoModo, hora: this._hora, modulos: this.modulos.map((m) => m.nombre), contrato: this.contrato, programas: i.programs?.length ?? 0,
    };
  }

  dispose() {
    this._turno++;
    this._ro?.disconnect();
    this.canvas.removeEventListener('webglcontextlost', this._alPerder);
    this.canvas.removeEventListener('webglcontextrestored', this._alRecuperar);
    this.canvas.removeEventListener('pointerleave', this._alSalir);
    if (this.ctx) this._demoler();
    this._fuera?.dispose(); this.renderer?.dispose();
    this._capa?.remove();
    if (window.__v3d?.vista === this) delete window.__v3d;
  }
}
