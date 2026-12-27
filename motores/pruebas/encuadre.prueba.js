// El encuadre con el que abre el juego en el celular vertical y el zoom que abre y cierra una baldosa, con la cámara de verdad (v3d/camara.js) sobre un suelo plano y sin dibujar nada.
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { buildMap } from '../../src/game/map.js';

// v3d importa 'three' por el importmap de index.html, que node no lee: se resuelve aquí a la misma copia.
const THREE_JS = new URL('../../vendor/three/build/three.module.js', import.meta.url).href;
register(`data:text/javascript,${encodeURIComponent(`export const resolve = (s, c, sig) => (s === 'three' ? { url: ${JSON.stringify(THREE_JS)}, shortCircuit: true } : sig(s, c));`)}`);

const ISLAS = { 'San Andrés': [2, 3], Providencia: [3, 1] };
// quieto: sin animaciones (prefers-reduced-motion). oir: recibe lo que el lienzo escucharía, para mandarle gestos.
async function crear(ancho, alto, map, { quieto = true, oir = () => {} } = {}) {
  const THREE = await import(THREE_JS), { crearCamara } = await import('../../src/game/v3d/camara.js'), { MEDIO } = await import('../../src/game/v3d/comun.js');
  globalThis.matchMedia = () => ({ matches: quieto, addEventListener() {} });
  const camara = new THREE.PerspectiveCamera(32, ancho / alto, 0.5, 900), nada = { addEventListener: oir, removeEventListener() {}, setPointerCapture() {}, style: {}, getBoundingClientRect: () => ({ left: 0, top: 0 }) };
  const api = crearCamara({ camara, map, renderer: { domElement: nada }, relieve: { alturaEn: () => 0, alturaLote: () => 0 }, servicios: {}, tam: { ancho, alto }, CAL: {} });
  api.zona = { top: 123, right: 0, bottom: 98, left: 0 };
  api.fit();
  return { api, camara, THREE, MEDIO };
}
// Dónde cae cada baldosa pedida, en px, y la zona libre. zona: la que mide game.js con sus barras.
async function abrir(ancho, alto, baldosas, map = buildMap()) {
  const { camara, THREE, MEDIO } = await crear(ancho, alto, map);
  camara.updateMatrixWorld(true);
  return baldosas.map(([i, j]) => { const p = new THREE.Vector3(i - MEDIO, 0.1, j - MEDIO).project(camara); return [((p.x + 1) / 2) * ancho, ((1 - p.y) / 2) * alto]; });
}
const CELULARES = [[360, 640], [390, 844], [430, 932], [600, 960]];
// Una cámara que abre `tile` cuando el zoom llega al tope, y la cierra al alejarse, como hace el juego (toque.js, tope()). `abre` false = no hay nada que abrir.
async function conTope(abre = true) {
  const gestos = {}, avisos = [], map = buildMap(), tile = map.tiles.find((t) => t.region === 'andina');
  const { api } = await crear(1600, 1000, map, { quieto: false, oir: (tipo, fn) => { gestos[tipo] = fn; } });
  let hora = 1000, esta = null;
  api.alTope(() => { if (!abre) return false; esta = esta ? null : tile; avisos.push(esta ? 'abre' : 'cierra'); api.entrar(esta); return true; });
  const pasa = (ms) => { for (let t = 0; t < ms; t += 16) { hora += 16; api.actualizar(0.016); } };
  const rueda = (veces, dy, cada = 32) => { for (let k = 0; k < veces; k++) { gestos.wheel({ preventDefault() {}, clientX: 800, clientY: 500, deltaY: dy, deltaMode: 0, timeStamp: hora }); pasa(cada); } };
  const dedo = (tipo, id, x) => gestos[tipo]({ type: tipo, pointerId: id, pointerType: 'touch', button: 0, clientX: x, clientY: 500, timeStamp: hora });
  const pellizco = (a, z, pasos = 20) => { dedo('pointerdown', 1, 800 - a); dedo('pointerdown', 2, 800 + a); for (let k = 1; k <= pasos; k++) { const d = a + ((z - a) * k) / pasos; dedo('pointermove', 1, 800 - d); dedo('pointermove', 2, 800 + d); pasa(16); } dedo('pointerup', 1, 800 - z); dedo('pointerup', 2, 800 + z); };
  return { api, avisos, pasa, rueda, pellizco };
}
const dentro = ([x, y], ancho, alto) => x > 8 && x < ancho - 8 && y > 123 && y < alto - 98;

export const pruebas = [
  ['San Andrés, Providencia y las seis capitales se ven al abrir el juego en un celular vertical', async () => {
    const map = buildMap(), capitales = Object.entries(map.capitals).filter(([k]) => k !== 'vecino').map(([k, c]) => [k, [c.i, c.j]]), sitios = [...Object.entries(ISLAS), ...capitales];
    for (const [w, h] of CELULARES) (await abrir(w, h, sitios.map(([, b]) => b), map)).forEach((p, k) => assert.ok(dentro(p, w, h), `${sitios[k][0]} cae en ${p.map(Math.round)} con la pantalla de ${w} × ${h}`));
  }],
  ['acercarse con la rueda abre la baldosa una vez, y lo que la rueda sigue girando no corta la llegada ni la vuelve a cerrar', async () => {
    const c = await conTope(), llegada = async (extra) => { const q = await conTope(); while (!q.avisos.length) q.rueda(1, -100); q.rueda(extra, -100); q.pasa(1500); return q; };
    c.rueda(5, -100); assert.deepEqual(c.avisos, [], 'abrió con el país todavía a la vista');
    const justa = await llegada(0), pasada = await llegada(25);
    assert.deepEqual(justa.avisos, ['abre']); assert.deepEqual(pasada.avisos, ['abre']);
    assert.ok(Math.abs(justa.api.distancia - pasada.api.distancia) < 0.01, `quedó a ${pasada.api.distancia} y debía quedar a ${justa.api.distancia}`);
    pasada.rueda(12, 100); pasada.pasa(1500);
    assert.deepEqual(pasada.avisos, ['abre', 'cierra'], 'alejarse no la cerró, o la volvió a abrir');
  }],
  ['con dos dedos abre y cierra igual, y girar con dos dedos no abre nada', async () => {
    const c = await conTope(), larga = await conTope(); for (let k = 0; k < 9 && !c.avisos.length; k++) c.pellizco(40, 110);
    c.pasa(1500); const d = c.api.distancia;
    larga.pellizco(40, 200); assert.deepEqual(larga.avisos, []); larga.pellizco(40, 400, 200); larga.pasa(1500);   // los dedos se siguen abriendo dos segundos después de que abrió
    assert.ok(Math.abs(larga.api.distancia - d) < 0.01, `lo que sobró del gesto la dejó a ${larga.api.distancia} y debía quedar a ${d}`);
    assert.deepEqual(c.avisos, ['abre']); c.pellizco(100, 104); c.pasa(500); assert.deepEqual(c.avisos, ['abre']);
    c.pellizco(200, 60); c.pasa(1500); assert.deepEqual(c.avisos, ['abre', 'cierra']); assert.ok(c.api.distancia > d);
    c.pellizco(100, 106); c.pasa(500); assert.deepEqual(c.avisos, ['abre', 'cierra'], 'un movimiento chico de los dedos volvió a abrir');
  }],
  ['donde no hay nada que abrir, el zoom sigue hasta su tope como siempre', async () => {
    const c = await conTope(false); c.rueda(60, -100); c.pasa(800); assert.ok(Math.abs(c.api.distancia - 3.5) < 0.01, `quedó a ${c.api.distancia}`);
  }],
];
