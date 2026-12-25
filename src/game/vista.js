// Elige la vista del mapa: 3D (v3d/vista3d.js) si hay WebGL2 y no se pidió la clásica; si no, IsoView (2D).
// La vista por defecto es la 3D (paisaje abierto). Se cae a la clásica 2D con ?2d, con localStorage['bc-calidad']==='2d',
// sin WebGL2 o si el módulo 3D no carga (ver crearVista).
// INV: IsoView y Vista3D tienen la misma API que usa game.js (sync, draw, fit, recenter, zoomBy, zoomAt, selected,
//      overlay, onSelect, onHover). Lo que IsoView ignora (modo, zonaSegura, hora, enfocar…) es opcional.
import { leerPrueba } from './escenas.js';

const POR_DEFECTO = '3d';

// Sin crear un contexto de prueba: si el navegador trae WebGL2 pero la tarjeta no lo da, falla el de verdad y crearVista pasa a la 2D.
export function preferenciaVista() {
  const q = new URLSearchParams(location.search);
  if (q.has('2d') || q.get('escena') === 'clasica') return '2d';
  if (typeof WebGL2RenderingContext === 'undefined') return '2d';
  if (q.has('3d')) return '3d';
  let guardada = null;
  try { guardada = localStorage.getItem('bc-calidad'); } catch { /* sin almacenamiento */ }
  if (guardada === '2d') return '2d';
  if (['auto', 'alto', 'medio', 'celular'].includes(guardada)) return '3d';
  return POR_DEFECTO;
}

// Opciones de Vista3D: la prueba (si la hay) manda; si no, la URL y localStorage.
function opcionesDe(prueba) {
  const q = new URLSearchParams(location.search);
  let horaGuardada = null;
  try { horaGuardada = localStorage.getItem('bc-hora'); } catch { /* sin almacenamiento */ }
  const horaQ = q.get('hora');
  const hora = prueba ? prueba.hora : horaQ === 'ciclo' ? 'ciclo' : horaQ != null && isFinite(+horaQ) ? +horaQ : horaGuardada === 'dia' ? 16 : 'ciclo';
  const marco = prueba?.marco ?? (q.get('marco') === 'maqueta' ? 'maqueta' : 'abierto');
  const cong = prueba ? prueba.congelar : q.has('congelar') && isFinite(+q.get('congelar')) ? +q.get('congelar') : null;
  // ?gobernador=1 enciende el gobernador de carga también en las pruebas (por defecto solo corre en el juego normal).
  return { calidad: prueba?.calidad ?? q.get('calidad') ?? undefined, hora, marco, congelar: cong, prueba: !!prueba, zona: prueba?.zona ?? null, gobernador: q.has('gobernador') ? true : undefined };
}

// Un archivo que no llega (un corte de la red) se vuelve a pedir: mientras tanto se juega con la foto (espera.js). A la octava vez se pasa a la clásica.
async function traerModulo() {
  for (let k = 1; ; k++) {
    try { return await import('./v3d/vista3d.js?v=2'); } catch (e) { if (k === 8 || !(e instanceof TypeError)) throw e; }   // TypeError: no llegó; lo demás es un error del archivo
    await new Promise((f) => setTimeout(f, 3000));
  }
}

// TRAMPA: si Vista3D falla después de pedir el contexto webgl2, el canvas ya no da 2D: se reemplaza por un clon.
export async function crearVista(canvas, prueba = leerPrueba(location.search), extra = {}) {
  if (preferenciaVista() === '3d') {
    try {
      const { Vista3D } = await traerModulo();
      const v = await Vista3D.crear(canvas, { ...opcionesDe(prueba), ...extra });
      document.body.classList.add('vista-3d');
      return v;
    } catch (e) {
      console.warn('Vista 3D no disponible; se usa la clásica (2D):', e);
      document.body.classList.remove('vista-3d');   // la vista en espera ya la había puesto (game.js)
      document.querySelectorAll('.v3d-capa').forEach((n) => n.remove());
      const limpio = canvas.cloneNode(false);
      canvas.replaceWith(limpio);
      canvas = limpio;
    }
  }
  const { IsoView } = await import('./iso.js');
  document.body.classList.add('vista-2d');
  return new IsoView(canvas);
}
