// El encuadre con el que abre el juego en el celular vertical, con la cámara de verdad (v3d/camara.js) sobre un suelo plano y sin dibujar nada.
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { buildMap } from '../../src/game/map.js';

// v3d importa 'three' por el importmap de index.html, que node no lee: se resuelve aquí a la misma copia.
const THREE_JS = new URL('../../vendor/three/build/three.module.js', import.meta.url).href;
register(`data:text/javascript,${encodeURIComponent(`export const resolve = (s, c, sig) => (s === 'three' ? { url: ${JSON.stringify(THREE_JS)}, shortCircuit: true } : sig(s, c));`)}`);

const ISLAS = { 'San Andrés': [2, 3], Providencia: [3, 1] };
// Dónde cae cada baldosa pedida, en px, y la zona libre. zona: la que mide game.js con sus barras.
async function abrir(ancho, alto, baldosas, map = buildMap()) {
  const THREE = await import(THREE_JS), { crearCamara } = await import('../../src/game/v3d/camara.js'), { MEDIO } = await import('../../src/game/v3d/comun.js');
  globalThis.matchMedia ??= () => ({ matches: true, addEventListener() {} });
  const camara = new THREE.PerspectiveCamera(32, ancho / alto, 0.5, 900), nada = { addEventListener() {}, removeEventListener() {}, style: {}, getBoundingClientRect: () => ({ left: 0, top: 0 }) };
  const api = crearCamara({ camara, map, renderer: { domElement: nada }, relieve: { alturaEn: () => 0 }, servicios: {}, tam: { ancho, alto }, CAL: {} });
  api.zona = { top: 123, right: 0, bottom: 98, left: 0 };
  api.fit();
  camara.updateMatrixWorld(true);
  return baldosas.map(([i, j]) => { const p = new THREE.Vector3(i - MEDIO, 0.1, j - MEDIO).project(camara); return [((p.x + 1) / 2) * ancho, ((1 - p.y) / 2) * alto]; });
}
const CELULARES = [[360, 640], [390, 844], [430, 932], [600, 960]];
const dentro = ([x, y], ancho, alto) => x > 8 && x < ancho - 8 && y > 123 && y < alto - 98;

export const pruebas = [
  ['San Andrés, Providencia y las seis capitales se ven al abrir el juego en un celular vertical', async () => {
    const map = buildMap(), capitales = Object.entries(map.capitals).filter(([k]) => k !== 'vecino').map(([k, c]) => [k, [c.i, c.j]]), sitios = [...Object.entries(ISLAS), ...capitales];
    for (const [w, h] of CELULARES) (await abrir(w, h, sitios.map(([, b]) => b), map)).forEach((p, k) => assert.ok(dentro(p, w, h), `${sitios[k][0]} cae en ${p.map(Math.round)} con la pantalla de ${w} × ${h}`));
  }],
];
