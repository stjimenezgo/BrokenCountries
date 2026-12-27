// Constantes, conversiones, códigos y paleta que comparten todos los módulos de la vista 3D.
// INV: ejes x = este (+i), z = sur (+j), y = arriba; y = 0 es el nivel del mar; 1 baldosa = 1 u.
// INV: ningún módulo calcula alturas por su cuenta: solo ctx.relieve.alturaEn / alturaLote.
import * as THREE from 'three';
import { hash, N, MITAD, MEDIO, FILA_AMAZONIA, enAmazonia } from '../map.js';

export { hash, N, MITAD, MEDIO, FILA_AMAZONIA, enAmazonia };   // N = baldosas por lado del mapa; MITAD y MEDIO pasan de baldosa a mundo

export const PISO = 0.045;      // alto de un piso de edificio
export const LOTE = 0.88;       // lado del lote; la calle mide CALLE entre lotes
export const CALLE = 0.12;
export const LAMINA = 0.08;     // grosor de una lámina de relieve

// ------------------------------------------------------------ conversiones
// Baldosa (i, j) → centro del mundo. La baldosa i ocupa x ∈ [i − MITAD, i − MITAD + 1].
export const aMundo = (i, j) => ({ x: i - MEDIO, z: j - MEDIO });
export const aBaldosa = (x, z) => ({ i: Math.floor(x + MITAD), j: Math.floor(z + MITAD) });

// ------------------------------------------------------------ códigos (textura de regiones)
export const REGION_CODIGO = { caribe: 1, antioquia: 2, andina: 3, santanderes: 4, pacifico: 5, llanos: 6, vecino: 7 };
export const CODIGO_REGION = Object.fromEntries(Object.entries(REGION_CODIGO).map(([k, v]) => [v, k]));
// 0 = mar. «fuera» = tierra de fuera ('.'); «amazonia» = el sur de los llanos (enAmazonia, map.js).
export const BIOMA_CODIGO = { caribe: 1, antioquia: 2, andina: 3, santanderes: 4, pacifico: 5, llanos: 6, vecino: 7, fuera: 8, amazonia: 9 };

export function biomaDe(t) {
  if (t.water) return null;
  if (t.foreign) return 'fuera';
  if (enAmazonia(t)) return 'amazonia';
  return t.region;
}

// Baldosa también fuera del 0..N (el modo abierto extiende el mundo): mar donde el borde es mar,
// tierra de fuera donde es tierra. Devuelve la baldosa real si existe, o un objeto del mismo estilo con
// `fuera: true` e `idx: -1`. TRAMPA: las baldosas extendidas no están en map.tiles ni en byRegion.
export function baldosaExt(map, i, j) {
  const t = map.at(i, j);
  if (t) return t;
  const base = map.at(Math.max(0, Math.min(map.cols - 1, i)), Math.max(0, Math.min(map.rows - 1, j)));
  const agua = base.water;
  return { i, j, ch: agua ? '~' : '.', region: null, water: agua, foreign: !agua, h: 0, idx: -1, fuera: true };
}

// Textura N×N RGBA8 con NearestFilter y sin voltear: el texel (i, j) es la baldosa (i, j).
// R = REGION_CODIGO (0 = mar o tierra de fuera) · G = BIOMA_CODIGO · B = 255 en la baldosa de capital.
// TRAMPA: en el shader hay que leer con texelFetch o con uv = (i + 0.5) / N y Nearest; los canales
// llegan normalizados (código / 255).
export function texturaRegiones(map) {
  const data = new Uint8Array(N * N * 4);
  const capitales = new Set(Object.values(map.capitals).map((t) => t.idx));
  for (const t of map.tiles) {
    const b = biomaDe(t);
    data.set([t.region ? REGION_CODIGO[t.region] : 0, b ? BIOMA_CODIGO[b] : 0, capitales.has(t.idx) ? 255 : 0, 255], t.idx * 4);
  }
  const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.magFilter = tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.flipY = false;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  tex.name = 'regiones';
  return tex;
}

// ------------------------------------------------------------ colores
// Rampa de las capas: (46,139,87) → (240,200,60) → (214,69,52). Igual que iso.js ramp(). v en 0..1.
const PARADAS = [[46, 139, 87], [240, 200, 60], [214, 69, 52]];
function rampaRgb(v) {
  const t = Math.max(0, Math.min(1, v));
  const [a, b, k] = t < 0.5 ? [PARADAS[0], PARADAS[1], t / 0.5] : [PARADAS[1], PARADAS[2], (t - 0.5) / 0.5];
  return a.map((x, i) => x + (b[i] - x) * k);
}
export function rampa(v, out = new THREE.Color()) {
  const [r, g, b] = rampaRgb(v);
  return out.setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace); // setRGB con SRGB convierte a lineal
}
export function rampaCss(v) {
  return `rgb(${rampaRgb(v).map((x) => Math.round(x)).join(',')})`;
}

// Todos los hex de la paleta (sRGB). El color de ACENTO de cada sector NO está aquí: sale de
// SECTORS[k].color en config.js, nunca de otro lado.
export const PALETA = {
  bioma: {
    caribe: '#c9b46a', antioquia: '#5f9448', andina: '#86a85a', santanderes: '#b39558', pacifico: '#2f6b45',
    llanos: '#bfae62', amazonia: '#2a6038', vecino: '#a9b06c', sabanaFuera: '#a2ab58',
    fuera: '#9c9a86',          // tierra de fuera en abierto (A1 la mezcla con el bioma vecino)
    fueraMaqueta: '#ddd6c8',   // yeso de la maqueta
    paramo: '#a49a6a', nieve: '#f2f4f6', rocaSantanderes: '#a8664a',
  },
  agua: { playa: '#e8d9a8', lechoSomero: '#7fd0c8', lechoMedio: '#2f9fb0', lechoHondo: '#1b5f86' },
  frontera: { crema: '#f3ead2', roja: '#c8382e', oro: '#ffc23d', blanca: '#ffffff' },
  sector: {            // formas y materiales (no acentos)
    granero: '#a8402f', techoNave: '#5b4a42', vidrioCenital: '#a9c6d8', chimeneaClara: '#b8b1a8', chimeneaRoja: '#a8402f',
    revoque: '#efe6d8', castillete: '#5f6b70', escombrera: '#8a7e6e',
  },
  suelo: {
    loteFormal: '#d9d2c3', bordillo: '#6d6a64', loteInformal: '#9a7a58', grava: '#8d8a82',
    paredesPastel: ['#f1e4cf', '#e9d3b4', '#dfe3d6', '#f0d8c8', '#e6e1ee'], teja: '#b5523b',
    ladrillo: ['#b8693d', '#c27a48'], zinc: '#8f9aa1', tanque: '#2b2f33',
    viaTroncal: '#57524c', viaDestapada: '#8b7355', calleLocal: '#7d766d',
  },
  marco: {
    estratos: ['#6b5a48', '#7d6a55', '#5c4d3e', '#8a7660', '#4e4236'], hiloEstrato: '#a8957a',
    nogal: '#3b2a1f', laton: '#c9a24a', pizarra: '#161b22', fondo: '#0b0f16',
  },
  efectos: {
    llama: ['#ffd34d', '#ff7a1a', '#d93d1a'], humoIncendio: ['#3a3633', '#6b6560'], humoChimenea: '#d9d4cc',
    rutaMudanza: '#e5533d', grua: '#f2b705', patrullaFranja: '#2f6fd6', cruz: '#d32f2f', cruzFondo: '#ffffff',
    carbonizado: '#2a2522',
  },
  luz: { hemiCielo: '#b9d4ff', hemiSuelo: '#8a7a5c', hemiCieloNoche: '#1d2c4f', hemiSueloNoche: '#141210', contraluz: '#9fb8ff' },
  selva: ['#24502d', '#2c5e34', '#356b3a', '#3f7a3f'],
};

const _colores = new Map();
// Color cacheado desde hex (¡no lo mutes! para eso, colorDe(hex).clone()).
export function colorDe(hex) {
  let c = _colores.get(hex);
  if (!c) { c = new THREE.Color(hex); _colores.set(hex, c); }
  return c;
}

// ------------------------------------------------------------ utilidades numéricas
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// Curvas de 0..1 a 0..1. rebote(t, c): easeOutBack con sobreimpulso c (1,2 en el diseño).
export const facil = {
  salida: (t) => 1 - Math.pow(1 - clamp(t), 3),
  entradaSalida: (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
  rebote: (t, c = 1.2) => { t = clamp(t); const u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; },
};
