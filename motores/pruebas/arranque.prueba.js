// El arranque rápido depende de dos cosas hechas de antemano (herramientas/arranque): los módulos que index.html pide y las fotos del mapa.
// Estas pruebas se ponen rojas cuando una de las dos se queda atrás.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { alDia } from '../../herramientas/arranque/precarga.mjs';
import { huella } from '../../herramientas/arranque/huella.mjs';
import { buildMap } from '../../src/game/map.js';
import { createWorld } from '../../src/model.js';
import { DEFAULT_POLICY } from '../../src/config.js';
import { Ocupacion } from '../../src/game/ocupacion.js';
import { VistaEnEspera } from '../../src/game/espera.js';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const html = readFileSync(path.join(raiz, 'index.html'), 'utf8').replaceAll('\r', '');   // git puede dejarlo con CRLF en Windows
const guardada = JSON.parse(readFileSync(path.join(raiz, 'recursos', 'arranque', 'huella.json'), 'utf8'));
const FOTOS = 'las fotos de arranque muestran otro país: node herramientas/arranque/foto.mjs';

export const pruebas = [
  ['index.html pide por adelantado los módulos que el juego usa hoy', () => {
    assert.equal(html, alDia(html), 'index.html quedó atrás: node herramientas/arranque/precarga.mjs');
  }],
  ['las fotos de arranque son del país de hoy, y hay una por cada corte de index.html', () => {
    assert.deepEqual(huella(), guardada, FOTOS);
    const cortes = JSON.parse(html.match(/const corte = (\[[\d, ]+\])/)[1]);
    for (const c of cortes) for (const n of ['portada', 'pais']) assert.ok(existsSync(path.join(raiz, 'recursos', 'arranque', `${n}-${c}.webp`)), `falta ${n}-${c}.webp`);
  }],
  ['MUTANTE una baldosa que cambia de región deja atrás las fotos', () => {
    const map = buildMap(), t = map.tiles.find((x) => x.region === 'andina');
    t.region = 'caribe';
    assert.throws(() => assert.deepEqual(huella(map), guardada));
  }],
  ['la vista que releva a la de espera deja cada negocio donde estaba, también si hubo quiebras mientras se armaba', async () => {
    const { step } = await import('../../src/model.js');
    globalThis.document ??= { getElementById: () => null, addEventListener() {} };
    const w = createWorld({ seed: 3, policy: { ...DEFAULT_POLICY, focus: {} }, fronteras: true }), espera = new VistaEnEspera({ addEventListener() {} });
    const nueva = new Ocupacion(espera.map), sitios = (oc) => JSON.stringify([...oc.slots].filter(([, s]) => !s.dying).map(([id, s]) => [id, s.tile.idx]).sort((a, b) => a[0] - b[0]));
    espera.sync(w, 0); nueva.continuar(espera.oc); nueva.sync(w, 0);
    for (let t = 1; t <= 12; t++) { step(w); espera.sync(w, 3000 * t); }
    nueva.continuar(espera.oc); nueva.sync(w, 40000);
    assert.equal(sitios(nueva), sitios(espera.oc));
  }],
];
