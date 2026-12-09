// Forma canónica y huella (M0.20): claves ordenadas, sin espacios, UTF-8 sin BOM y LF.
// INV: la misma estructura da siempre los mismos bytes; un valor que JSON descartaría en silencio
// (undefined, NaN, Infinity) es un error, porque taparía un cambio de datos con la misma huella.
import { createHash } from 'node:crypto';

export function canonico(valor) {
  if (valor === null) return 'null';
  switch (typeof valor) {
    case 'boolean': return valor ? 'true' : 'false';
    case 'string': return JSON.stringify(valor);
    case 'number':
      if (!Number.isFinite(valor)) throw new Error(`canonico: número no finito (${valor})`);
      return JSON.stringify(valor);
    case 'object': {
      if (Array.isArray(valor)) return '[' + valor.map(canonico).join(',') + ']';
      const claves = Object.keys(valor).sort();
      return '{' + claves.map((k) => JSON.stringify(k) + ':' + canonico(valor[k])).join(',') + '}';
    }
    default: throw new Error(`canonico: tipo no permitido (${typeof valor})`);
  }
}

export const sha256 = (texto) => createHash('sha256').update(texto, 'utf8').digest('hex');
export const huella = (valor) => sha256(canonico(valor));
