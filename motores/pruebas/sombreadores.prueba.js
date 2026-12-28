// Los sombreadores del mapa 3D, leídos como texto: node no tiene tarjeta de video y los errores de compilación solo salen en el aparato que los rechaza.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const V3D = new URL('../../src/game/v3d/', import.meta.url);
// TRAMPA: las Mali (Galaxy S20 FE) rechazan un arreglo local con valores calculados y ese material no se dibuja. Los `const` de alcance global sí los aceptan.
const arreglos = (glsl) => glsl.split('\n').filter((l) => /^\s*(float|int|vec[234]|ivec[234])\s+\w+\[\d+\]\s*=/.test(l));

export const pruebas = [
  ['ningún sombreador arma un arreglo local con valores calculados', () => {
    const archivos = readdirSync(V3D).filter((n) => n.endsWith('.js'));
    assert.ok(archivos.includes('terreno.js'));
    for (const n of archivos) assert.deepEqual(arreglos(readFileSync(new URL(n, V3D), 'utf8')), [], n);
  }],
  ['MUTANTE un arreglo calculado se nota, y uno constante no', () => {
    assert.equal(arreglos('  float dd[4] = float[4](f.x, 1.0 - f.x, f.y, 1.0 - f.y);\nconst float AMP[2] = float[2](1.0, 2.0);').length, 1);
  }],
];
