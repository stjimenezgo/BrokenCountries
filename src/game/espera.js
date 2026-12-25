// Vista en espera: ocupa el lugar de la 3D mientras se arma (traerVista en game.js), para que la partida, las cifras y los botones no esperen al mapa.
// No dibuja nada: encima del lienzo está la foto de arranque (index.html) o el último cuadro de la vista anterior.
// INV: el mapa y el reparto de negocios y viviendas (oc) son los de la partida; la 3D recibe ese mapa y continúa ese reparto (Ocupacion.continuar).
// INV: lo que se le pide a la cámara mientras tanto se anota y se cumple en el relevo; acercar y girar no, porque la foto no se mueve.
import { buildMap } from './map.js';
import { Ocupacion } from './ocupacion.js';

const nada = () => {};

export class VistaEnEspera {
  constructor(canvas, { map = buildMap(), oc = null, estado = null } = {}) {
    this.canvas = canvas;
    this.map = map;
    this.oc = new Ocupacion(map);
    if (oc) this.oc.continuar(oc);
    this.cambios = 0;          // cuántas veces cambió el país: si se mueve mientras se prepara la 3D, hay que prepararla otra vez
    this.estado = estado;      // cámara de la vista anterior, al cambiar la calidad
    this.pedido = null;        // lo último que se le pidió a la cámara: (vista) => …
    this.selected = null; this._modo = 'juego'; this.overlay = null; this.hora = null; this.zonaSegura = null; this.panelRegion = null;
    this.servicios = { camara: { autoFit: true, distancia: Infinity, volarA: (a) => { this.pedido = (v) => { const c = v.servicios.camara; c.autoFit = false; c.volarA({ ...a, dist: Math.min(a.dist, c.distancia) }); }; } } };
    let baja = null;
    this._oir = new AbortController();
    const oir = (que, fn) => canvas.addEventListener(que, fn, { signal: this._oir.signal });
    oir('pointerdown', (e) => { baja = e.isPrimary && e.button === 0 && this.modo === 'juego' ? { x: e.clientX, y: e.clientY } : null; });
    oir('pointerup', (e) => { if (baja && Math.hypot(e.clientX - baja.x, e.clientY - baja.y) < 8) this._anotar(e.clientX, e.clientY); baja = null; });
    // Ya está en otra cosa: cumplir el toque viejo la desharía, y con una obra en la mano la construiría y la cobraría.
    for (const q of ['pointerdown', 'keydown']) document.addEventListener(q, (e) => { if (e.target !== canvas) this._olvidar(); }, { capture: true, signal: this._oir.signal });
  }

  // El toque queda marcado en el mapa hasta que la 3D lo cumple: sin la marca parecería que no se sintió. INV: hay marca si y solo si hay toque por cumplir.
  _anotar(x, y) {
    const r = this.canvas.getBoundingClientRect();
    this.toque = { x: x - r.left, y: y - r.top };
    this._marca ??= this.canvas.parentElement.appendChild(Object.assign(document.createElement('i'), { className: 'marca-toque' }));
    this._marca.style.translate = `${this.toque.x}px ${this.toque.y}px`;
  }
  _olvidar() { this.toque = null; this._marca?.remove(); this._marca = null; }

  // La foto que toca: la de la portada o la del país. INV: los nombres son los de index.html y herramientas/arranque/foto.mjs; la tapa de cambiarCalidad no tiene corte y no se cambia.
  _foto(modo) { return `recursos/arranque/${modo === 'fondo' ? 'portada' : 'pais'}-${document.getElementById('foto').dataset.corte}.webp`; }
  get modo() { return this._modo; }
  set modo(m) {
    this._modo = m;
    const f = document.getElementById('foto');
    if (!f?.dataset.corte || f.getAttribute('src') === this._foto(m)) return;
    f.src = this._foto(m);
    f.classList.toggle('portada', m === 'fondo');
    // Mientras llega, el fondo: el navegador deja a la vista la anterior, y la de la portada sin el panel encima es una mancha de selva.
    if (!f.complete) { f.style.visibility = 'hidden'; f.addEventListener('load', () => { f.style.visibility = ''; }, { once: true }); }
  }

  sync(w, now = performance.now()) { this.cambios++; return this.oc.sync(w, now); }
  fit() { this.pedido = this.estado = null; }
  recenter() { this.fit(); }
  enfocar(que) { this.pedido = (v) => v.enfocar(que); }
  puntoDe() { return null; }
  loteEn() { return null; }
  dispose() { this._oir.abort(); this._olvidar(); }
}
for (const m of ['draw', 'zoomBy', 'zoomAt', 'rotateBy', 'resaltar', 'entrar']) VistaEnEspera.prototype[m] = nada;
