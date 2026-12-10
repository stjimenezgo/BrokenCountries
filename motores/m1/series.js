// Lector de datos/series_nacionales.json: lo que M1 y M2 leen en modo forzado.
// INV: «sin dato» es null, nunca 0. Pedir un año sin valor devuelve null; pedir una variable que no existe
//      lanza (un nombre mal escrito no puede pasar por «sin dato»).
// INV: el archivo está ordenado por (variable, año) y no repite pares; si no, el lector se niega a cargarlo.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
export const RUTA_SERIES = path.join(aqui, '..', '..', 'datos', 'series_nacionales.json');
const COLUMNAS = ['variable', 'anio', 'valor', 'unidad', 'fuente', 'nota'];

// [1970, 1971, 1972, 1975] → «1970-1972, 1975»
export function compactarAnios(anios) {
  const a = [...anios].sort((x, y) => x - y);
  const trozos = [];
  for (let i = 0; i < a.length;) {
    let j = i;
    while (j + 1 < a.length && a[j + 1] === a[j] + 1) j++;
    trozos.push(j > i ? `${a[i]}-${a[j]}` : `${a[i]}`);
    i = j + 1;
  }
  return trozos.join(', ');
}

export class Series {
  constructor(obj) {
    this.meta = obj.meta;
    this.variables_ = obj.variables;
    if (JSON.stringify(this.meta?.columnas) !== JSON.stringify(COLUMNAS)) throw new Error(`columnas inesperadas: ${JSON.stringify(this.meta?.columnas)}`);
    this.porVariable = new Map();
    let previo = null;
    for (const f of obj.filas) {
      const [variable, anio, valor] = f;
      if (!Number.isInteger(anio)) throw new Error(`año no entero en ${variable}: ${anio}`);
      if (typeof valor !== 'number' || !Number.isFinite(valor)) throw new Error(`valor no numérico en ${variable} ${anio}: ${valor}`);
      if (previo && (previo[0] > variable || (previo[0] === variable && previo[1] >= anio))) {
        throw new Error(`filas fuera de orden o repetidas: ${previo[0]} ${previo[1]} → ${variable} ${anio}`);
      }
      previo = f;
      let v = this.porVariable.get(variable);
      if (!v) this.porVariable.set(variable, (v = { anios: [], filas: new Map() }));
      v.anios.push(anio);
      v.filas.set(anio, f);
    }
  }

  static cargar(ruta = RUTA_SERIES) {
    return new Series(JSON.parse(readFileSync(ruta, 'utf8')));
  }

  variables() { return [...this.porVariable.keys()]; }
  tiene(variable) { return this.porVariable.has(variable); }

  #v(variable) {
    const v = this.porVariable.get(variable);
    if (!v) throw new Error(`variable desconocida: ${variable}`);
    return v;
  }

  info(variable) { this.#v(variable); return this.variables_[variable]; }
  anios(variable) { return [...this.#v(variable).anios]; }
  unidad(variable) { this.#v(variable); return this.variables_[variable].unidad; }

  // null si ese año no tiene dato; nunca 0.
  valor(variable, anio) { return this.#v(variable).filas.get(anio)?.[2] ?? null; }
  fuente(variable, anio) { return this.#v(variable).filas.get(anio)?.[4] ?? null; }
  nota(variable, anio) { return this.#v(variable).filas.get(anio)?.[5] ?? null; }

  // Pares [año, valor] con dato dentro de [desde, hasta]; los años sin dato no aparecen.
  serie(variable, desde = -Infinity, hasta = Infinity) {
    const v = this.#v(variable);
    return v.anios.filter((a) => a >= desde && a <= hasta).map((a) => [a, v.filas.get(a)[2]]);
  }

  // Qué años de [desde, hasta] tienen valor y cuáles faltan.
  cobertura(variable, desde, hasta) {
    const v = this.#v(variable);
    const presentes = [], faltan = [];
    for (let a = desde; a <= hasta; a++) (v.filas.has(a) ? presentes : faltan).push(a);
    return { variable, desde, hasta, presentes, faltan, completa: faltan.length === 0 };
  }

  // Cada fuente de fila debe ser null o un id del catálogo (el conjunto de ids lo pasa quien llama).
  verificarFuentes(idsCatalogo) {
    const fallas = [];
    for (const [variable, v] of this.porVariable) {
      for (const f of v.filas.values()) if (f[4] !== null && !idsCatalogo.has(f[4])) fallas.push(`${variable} ${f[1]}: fuente fuera del catálogo: ${f[4]}`);
    }
    return fallas;
  }

  // Fallas de consistencia con el resto del repositorio; lista vacía = sin fallas.
  verificar() {
    const fallas = [];
    for (const k of Object.keys(this.variables_)) if (!this.porVariable.has(k)) fallas.push(`variable sin filas: ${k}`);
    for (const k of this.porVariable.keys()) {
      const info = this.variables_[k];
      if (!info) { fallas.push(`fila sin ficha de variable: ${k}`); continue; }
      const { anios } = this.porVariable.get(k);
      if (info.n !== anios.length) fallas.push(`${k}: n=${info.n} pero hay ${anios.length} filas`);
      if (info.anio_min !== anios[0] || info.anio_max !== anios.at(-1)) fallas.push(`${k}: rango declarado ${info.anio_min}-${info.anio_max} y real ${anios[0]}-${anios.at(-1)}`);
      for (const h of info.huecos ?? []) if (this.porVariable.get(k).filas.has(h)) fallas.push(`${k}: ${h} figura como hueco y tiene valor`);
    }
    if (this.meta.n_filas !== [...this.porVariable.values()].reduce((s, v) => s + v.anios.length, 0)) fallas.push('n_filas no cuadra con las filas');
    return fallas;
  }
}
