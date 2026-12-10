// Azar por contador: cada sorteo depende solo de (semilla, motor, año, unidad, k).
// Así la base y el contrafactual con la misma semilla comparten TODOS los sorteos
// (semillas pareadas) aunque la palanca cambie el estado, y agregar una unidad
// o un motor no mueve los sorteos de los demás.
// Generador propio de 32 bits (finalizador de MurmurHash3): sirve para medir costo;
// el de producción lo define el contrato (M10.16), no este archivo.

export const MOTOR = { M2: 2, M3: 3, M4: 4 };

// Biyección de 32 bits: mezcla bien y no pierde información.
function mezclar(h) {
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

// Una clave por (semilla, motor, año): se calcula una vez y se reutiliza por unidad.
export function claveAnio(semilla, motor, anio) {
  let h = mezclar((semilla ^ 0x9e3779b9) | 0);
  h = mezclar(h ^ Math.imul(motor + 1, 0x27d4eb2f));
  h = mezclar(h ^ Math.imul(anio, 0x165667b1));
  return h;
}

// Uniforme en [0, 1) para la unidad y el k-ésimo sorteo de esa unidad.
export function uniforme(clave, unidad, k = 0) {
  const h = mezclar(clave ^ Math.imul(unidad + 1, 0x85ebca77) ^ Math.imul(k + 1, 0xc2b2ae3d));
  return h / 4294967296;
}

// Normal estándar por Box-Muller con dos sorteos de la misma unidad (k y k + 1).
export function normal(clave, unidad, k = 0) {
  const u1 = Math.max(uniforme(clave, unidad, k), 1e-12);
  const u2 = uniforme(clave, unidad, k + 1);
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}
