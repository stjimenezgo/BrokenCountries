// Fotos de arranque: el primer cuadro del mapa en el celular, que index.html muestra mientras la vista 3D se arma.
//   node herramientas/arranque/foto.mjs <url del juego> <carpeta de playwright-core>            las vuelve a tomar todas (un minuto)
//   node herramientas/arranque/foto.mjs <url del juego> <carpeta de playwright-core> comprobar  compara cada foto con el mapa de hoy
// Correrlo cuando cambie cómo se ve el país al empezar (mapa, relieve, colores, edificios): si no, la foto da un salto al mapa. Si lo que cambió es el mapa o
// el reparto inicial, motores/pruebas/arranque.prueba.js se pone roja hasta que se vuelvan a tomar. Necesita un navegador con tarjeta gráfica.
// INV: los cortes (alto / ancho × 100) son los de index.html. Se toman a 430 px de ancho y densidad 2, la del lienzo del juego: en un celular más angosto
//      se reduce, nunca se estira. La hora es la que da el ciclo de día a los pocos segundos de abrir.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { huella } from './huella.mjs';

const [, , url, pw, modo] = process.argv;
const carpeta = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'recursos', 'arranque');
const CORTES = [150, 162, 175, 189, 204, 220, 223, 230, 238], ANCHO = 430, HORA = 14.4, CALIDAD = 0.85;
const { chromium } = createRequire(import.meta.url)(path.resolve(pw));
const nav = await chromium.launch({ headless: true, args: ['--use-angle=default', '--enable-gpu', '--ignore-gpu-blocklist'] });
mkdirSync(carpeta, { recursive: true });

// Corre en la página: el país recién encuadrado, sin los letreros. Con `antes` devuelve la diferencia media por canal (0 a 255) en vez de la imagen.
async function tomar({ calidad, antes }) {
  const v = __juego.iso, k = v.canvas;
  v.servicios.camara.az = (10 * Math.PI) / 180;
  v.fit(); v.draw(performance.now());
  const x = new OffscreenCanvas(k.width, k.height), c = x.getContext('2d', { willReadFrequently: true });
  c.drawImage(k, 0, 0);
  if (!antes) { const b = new Uint8Array(await (await x.convertToBlob({ type: 'image/webp', quality: calidad })).arrayBuffer()); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); }
  const A = c.getImageData(0, 0, k.width, k.height).data, im = await createImageBitmap(await (await fetch(`data:image/webp;base64,${antes}`)).blob());
  c.drawImage(im, 0, 0);
  const B = c.getImageData(0, 0, k.width, k.height).data;
  let s = 0;
  for (let i = 0; i < A.length; i++) s += Math.abs(A[i] - B[i]);
  return s / (A.length * 0.75);
}

let malas = 0;
for (const [nombre, q] of [['portada', ''], ['pais', '&toque']]) await Promise.all([0, 1].map(async (turno) => {
  for (const corte of CORTES.filter((_, i) => i % 2 === turno)) {
    const p = await nav.newPage({ viewport: { width: ANCHO, height: Math.round((ANCHO * corte) / 100) }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, ignoreHTTPSErrors: true });
    await p.goto(`${url}?hora=${HORA}${q}`);
    await p.waitForFunction(() => window.__juego?.iso?._postSync >= 2, null, { timeout: 90000 });
    await p.waitForTimeout(3000);   // las fachadas se terminan de pintar en los cuadros siguientes (cola de materiales.js)
    const ruta = path.join(carpeta, `${nombre}-${corte}.webp`);
    if (modo === 'comprobar') {
      const d = await p.evaluate(tomar, { antes: readFileSync(ruta).toString('base64') });
      if (d > 6) malas++;
      console.log(`${nombre}-${corte}: diferencia media ${d.toFixed(1)}${d > 6 ? '  NO COINCIDE' : ''}`);
    } else {
      const b = Buffer.from(await p.evaluate(tomar, { calidad: CALIDAD }), 'base64');
      writeFileSync(ruta, b);
      console.log(`${nombre}-${corte}.webp  ${Math.round(b.length / 1024)} KB`);
    }
    await p.close();
  }
}));
await nav.close();
if (modo !== 'comprobar') writeFileSync(path.join(carpeta, 'huella.json'), `${JSON.stringify(huella())}\n`);
process.exit(malas ? 1 : 0);
