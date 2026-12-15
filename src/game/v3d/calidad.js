// Niveles de calidad y el gobernador de carga.
// INV: la resolución nunca baja de la nativa en el computador (bajarla es desenfoque). Solo el celular
//      puede ir de pr 2 a 1,5, y solo el gobernador lo hace.
// INV: CAL es un objeto VIVO: el gobernador cambia sus campos. Los módulos releen CAL.x en actualizar()
//      o implementan alCambiarCalidad(CAL, paso) (Vista3D lo llama en cada módulo que lo tenga).

const GPU_DEBIL = /Intel|UHD|Iris|Mali|Adreno|PowerVR|Apple GPU|SwiftShader|llvmpipe|Basic Render/i;
export const NIVELES = ['alto', 'medio', 'celular'];

let _gpu = null;
export function gpuNombre() {
  if (_gpu !== null) return _gpu;
  _gpu = '';
  try {
    const g = document.createElement('canvas').getContext('webgl2');
    const e = g?.getExtension('WEBGL_debug_renderer_info');
    _gpu = e ? String(g.getParameter(e.UNMASKED_RENDERER_WEBGL)) : (g ? 'webgl2' : '');
    g?.getExtension('WEBGL_lose_context')?.loseContext(); // no gastar uno de los ~16 contextos del navegador
  } catch { /* sin WebGL */ }
  return _gpu;
}

function normalizar(n) {
  const s = String(n ?? '').toLowerCase();
  if (s === 'alta' || s === 'alto') return 'alto';
  if (s === 'media' || s === 'medio') return 'medio';
  if (s === 'celular' || s === 'baja' || s === 'movil') return 'celular';
  return null; // 'auto', '2d', vacío…
}

function nivelAutomatico() {
  const tactil = matchMedia('(pointer: coarse)').matches;
  if (tactil && Math.min(innerWidth, innerHeight) < 700) return 'celular';
  return GPU_DEBIL.test(gpuNombre()) ? 'medio' : 'alto';
}

// Prioridad: forzada (constructor) → ?calidad → localStorage['bc-calidad'] → automático.
export function elegirCalidad({ forzada } = {}) {
  let nivel = normalizar(forzada);
  if (!nivel) { try { nivel = normalizar(new URLSearchParams(location.search).get('calidad')); } catch { /* sin location */ } }
  if (!nivel) { try { nivel = normalizar(localStorage.getItem('bc-calidad')); } catch { /* sin almacenamiento */ } }
  if (!nivel) nivel = nivelAutomatico();
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const base = {
    alto: {
      subdiv: 8, sombra: { tam: 4096, terreno: true, vegetacion: true }, vegetacion: 1, trafico: 1, gente: 40, lucesPuntuales: 3,
      contraluz: true, viento: true, ondas: { n: 4, animada: true }, casas: [7, 12], fachadaCompleta: true, faros: true,
      meta: { fps: 90 }, presupuesto: { tri: 2.0e6, llamadas: 220 },
    },
    // MEDIO (Intel UHD a 1920x1080): medido a solas, MSAA + resolución nativa ya cuestan ~10 ms; las luces puntuales (cada una cuesta ~1,4 ms
    // aunque esté apagada: el número fijo evita recompilar), el contraluz (~1 ms) y la vegetación densa se recortan aquí en vez de bajar la resolución.
    // El terreno no proyecta sombra en medio (-0,3 ms por cuadro; la imagen general y la de cerca quedan igual a simple vista). Las sombras de
    // los edificios sobre el terreno siguen. El mapa se rehace cada 50 ms con la cámara quieta (SOMBRA_CADA_MS en vista3d.js).
    medio: {
      subdiv: 6, sombra: { tam: 2048, terreno: false, vegetacion: false }, vegetacion: 0.5, trafico: 0.45, gente: 24, lucesPuntuales: 1,
      contraluz: false, viento: true, ondas: { n: 3, animada: true }, casas: [6, 10], fachadaCompleta: true, faros: true,
      meta: { fps: 55 }, presupuesto: { tri: 1.1e6, llamadas: 160 },
    },
    celular: {
      subdiv: 4, sombra: { tam: 2048, terreno: false, vegetacion: false }, vegetacion: 0.35, trafico: 0.3, gente: 12, lucesPuntuales: 0,
      contraluz: false, viento: false, ondas: { n: 2, animada: false }, casas: [4, 6], fachadaCompleta: false, faros: false,
      meta: { fps: 30 }, presupuesto: { tri: 0.6e6, llamadas: 130 },
    },
  }[nivel];
  const CAL = { nivel, pr: dpr, ...base, sombra: { ...base.sombra } };
  // Solo para medir: ?cal=lucesPuntuales:1,contraluz:0,vegetacion:0.5 pisa campos de primer nivel (números y 0/1 para booleanos).
  try {
    for (const par of (new URLSearchParams(location.search).get('cal') ?? '').split(',').filter(Boolean)) {
      const [k, v] = par.split(':');
      if (k === 'ondas') CAL.ondas = { ...CAL.ondas, n: Number(v) };
      else if (k in CAL && typeof CAL[k] !== 'object') CAL[k] = typeof CAL[k] === 'boolean' ? v === '1' : Number(v);
    }
  } catch { /* sin location */ }
  return CAL;
}

// Escalado dinámico de carga. Promedia el tiempo de cuadro en ventanas de 2 s tras 10 s de calentamiento;
// si el fps queda < 0,9·meta en 2 ventanas seguidas baja un paso; si queda > 1,3·meta durante 10 s sube uno.
// INV: ≥ 4 s entre pasos. Los pasos que no aplican al nivel (p. ej. la sombra de la vegetación en «medio») se saltan.
// INV: nada se apaga en los primeros ~14 s (la primera imagen que ve el jugador): los 10 s de calentamiento cubren también la compilación
//      de sombreadores y la subida de texturas, que dan cuadros lentos que no son carga real.
// INV: los pasos van de lo menos visible a lo más visible; la vegetación (árboles que desaparecen) es el último antes de bajar la resolución.
export class Gobernador {
  constructor(CAL, aplicar) {
    this.CAL = CAL;
    this.aplicar = aplicar;                   // (CAL, { paso, nombre, sube }) → void
    this.original = structuredClone(CAL);
    this.pasos = [];                          // nombres de los pasos aplicados, en orden
    this.todos = [
      { nombre: 'sombra2048', ok: () => this.original.sombra.tam > 2048, bajar: (C) => { C.sombra.tam = 2048; }, subir: (C) => { C.sombra.tam = this.original.sombra.tam; } },
      { nombre: 'trafico-40%', ok: () => true, bajar: (C) => { C.trafico = this.original.trafico * 0.6; }, subir: (C) => { C.trafico = this.original.trafico; } },
      { nombre: 'sombraVegetacion', ok: () => this.original.sombra.vegetacion, bajar: (C) => { C.sombra.vegetacion = false; }, subir: (C) => { C.sombra.vegetacion = true; } },
      { nombre: 'contraluz', ok: () => this.original.contraluz, bajar: (C) => { C.contraluz = false; }, subir: (C) => { C.contraluz = true; } },
      { nombre: 'vegetacion-30%', ok: () => true, bajar: (C) => { C.vegetacion = this.original.vegetacion * 0.7; }, subir: (C) => { C.vegetacion = this.original.vegetacion; } },
      { nombre: 'pr1.75', ok: () => this.original.nivel === 'celular' && this.original.pr > 1.75, bajar: (C) => { C.pr = 1.75; }, subir: (C) => { C.pr = this.original.pr; } },
      { nombre: 'pr1.5', ok: () => this.original.nivel === 'celular' && this.original.pr > 1.5, bajar: (C) => { C.pr = 1.5; }, subir: (C) => { C.pr = Math.min(this.original.pr, 1.75); } },
    ].filter((p) => p.ok());
    this.acum = 0; this.n = 0; this.t = 0;    // ventana actual (ms, cuadros)
    this.bajos = 0; this.altosMs = 0;
    this.ultimoCambio = -1e9;
    this.fps = 0;
  }

  // dtMs = duración del último cuadro en ms. Llamar una vez por cuadro dibujado.
  medir(dtMs) {
    if (!(dtMs > 0) || dtMs > 1000) return;   // saltos (pestaña oculta) no cuentan
    this.t += dtMs;
    if (this.t < 10000) return;               // calentamiento (ver INV arriba)
    this.acum += dtMs; this.n++;
    if (this.acum < 2000) return;
    this.fps = (this.n * 1000) / this.acum;
    const meta = this.CAL.meta.fps, ventana = this.acum;
    this.acum = 0; this.n = 0;
    if (this.fps < 0.9 * meta) { this.bajos++; this.altosMs = 0; }
    else { this.bajos = 0; this.altosMs = this.fps > 1.3 * meta ? this.altosMs + ventana : 0; }
    if (this.t - this.ultimoCambio < 4000) return;
    if (this.bajos >= 2 && this.pasos.length < this.todos.length) this._mover(+1);
    else if (this.altosMs >= 10000 && this.pasos.length) this._mover(-1);
  }

  _mover(dir) {
    const paso = dir > 0 ? this.todos[this.pasos.length] : this.todos[this.pasos.length - 1];
    if (dir > 0) { paso.bajar(this.CAL); this.pasos.push(paso.nombre); }
    else { paso.subir(this.CAL); this.pasos.pop(); }
    this.bajos = 0; this.altosMs = 0; this.ultimoCambio = this.t;
    this.aplicar?.(this.CAL, { paso: this.pasos.length, nombre: paso.nombre, sube: dir < 0 });
  }

  estado() { return { pasos: this.pasos.length, nombres: [...this.pasos], fps: Math.round(this.fps) }; }
}
