// Los países vecinos poblados (game/vecinos.js): ciudades, pueblos, fincas y vías. Solo dibujo, fijo en toda la partida.
// INV: las piezas no se registran (materiales.js): un clic sobre una casa cae en el suelo de su baldosa, que da la ficha del país como antes.
// INV: en Ecuador se instalan de verdad las empresas que se mudan (edificios.js). La baldosa que toma una se despeja aquí, y vuelve si la empresa se va.
// INV: usa los lotes de ciudad(ctx) y el material del campo: una sola llamada de dibujo más, la del suelo.
import * as THREE from 'three';
import { MEDIO, MITAD, PALETA, PISO } from './comun.js';
import { ciudad, encolar } from './materiales.js';
import { dibujarUso, mallaDeParcelas, parcelasDe, pincel } from './campo.js';
import { ACABADO } from './formas.js';
import { SUELO } from './casas.js';
import { VIAS, bajoNombre, claveDe, esquinasDe, poblar } from '../vecinos.js';

// Cómo se ve de lejos un cultivo cuyo color lo dan las matas: sin ellas, el suelo solo parecía un hueco.
const DE_LEJOS = { cacao: '#5c7a3a', palma: '#5f8238', papa: '#567f3c' };
const ANCHO_VIA = 0.085, PUENTE = 0.035, LISO = 4, Q = Math.PI / 2;
const TEJA = ['#b5523b', '#a8482f', '#c0614a'], ZINC = ['#8f9aa1', '#a4adb2', '#7f6a58'], PLANO = ['#c9c4b8', '#b9b4a8', '#d6d0c2'];
const de = (l, h) => l[Math.floor(h * l.length)];
// Los colores de allá van un poco apagados, como sus árboles (vegetacion.js): el país donde se juega es el que resalta.
const apagar = (c) => { const g = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b, m = (v) => (v + (g - v) * 0.22) * 0.94; return c.setRGB(m(c.r), m(c.g), m(c.b)); };

// Un cuerpo que baja hasta lo más hondo de su huella: el terreno de fuera tiene más pendiente que un lote. Devuelve la cota de su techo.
function cuerpo(k, x, z, w, d, alto, color) {
  const C = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => k.cota(x + a * w / 2, z + b * d / 2)), lo = Math.min(...C) - 0.01, y = Math.max(...C) + alto;
  k.g.pieza(k.L.fach, x, lo, z, w, y - lo, d, color);
  return y;
}
// Una construcción de `pisos`: las bajas, con el techo de su clima; las altas, con azotea.
function casa(k, x, z, w, d, pisos, n) {
  const { L, h } = k, Z = ACABADO[k.zona], y = cuerpo(k, x, z, w, d, pisos * PISO, de(Z.muros, h(n + 400))), tono = h(n + 410), lado = w >= d;
  if (pisos > 2 || Z.techo === 'plano') k.g.pieza(L.liso, x, y, z, w * 1.05, 0.006, d * 1.05, de(PLANO, tono));
  else k.g.pieza(Z.techo === 'teja' ? L.teja : L.zincA, x, y, z, (lado ? d : w) * 1.18, 0.04, (lado ? w : d) * 1.12, Z.techo === 'teja' ? de(TEJA, tono) : de(ZINC, tono), lado ? Q : 0);
}

const DIBUJO = {
  // nivel 3: torres; 2: edificios de tres a cinco pisos; 1: barrio de casas.
  ciudad(k, { nivel }) {
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) {
      const n = a * 3 + b, { h } = k, x = (a - 1) * 0.29 + (h(n) - 0.5) * 0.05, z = (b - 1) * 0.29 + (h(n + 10) - 0.5) * 0.05;
      if (h(n + 20) < 0.14) { if (!k.liviano) { k.arbol(x, z, 0.17, n); k.arbol(x + 0.09, z - 0.06, 0.14, n + 60); } continue; }
      const pisos = nivel === 3 ? 4 + Math.floor(h(n + 30) ** 2 * 9) : nivel === 2 ? 2 + Math.floor(h(n + 30) * 3.4) : h(n + 30) < 0.2 ? 2 : 1;
      casa(k, x, z, 0.14 + 0.08 * h(n + 40), 0.14 + 0.08 * h(n + 50), pisos, n);
    }
  },
  // La iglesia, la plaza y unas casas alrededor.
  pueblo(k) {
    const { L, h, g } = k, muro = '#f4f1e8', y = cuerpo(k, -0.03, -0.14, 0.11, 0.2, 0.08, muro), t = cuerpo(k, -0.03, -0.01, 0.065, 0.065, 0.15, muro);
    g.pieza(L.teja, -0.03, y, -0.14, 0.13, 0.05, 0.21, TEJA[0]); g.pieza(L.conoM, -0.03, t, -0.01, 0.08, 0.07, 0.08, TEJA[1]);
    k.arbol(0.08, 0.1, 0.17, 1); k.arbol(-0.12, 0.12, 0.15, 2);
    [[-0.33, -0.32], [-0.33, -0.08], [-0.32, 0.18], [-0.1, 0.33], [0.16, 0.33], [0.33, 0.14], [0.32, -0.1], [0.24, -0.33]].forEach(([x, z], n) => { if (h(n + 20) < 0.85) casa(k, x, z, 0.12 + 0.05 * h(n + 40), 0.12 + 0.05 * h(n + 50), 1, n); });
  },
  // Las matas y los animales, solo junto a la frontera; más lejos basta el color de las parcelas, con una casa o un árbol de vez en cuando. En el celular, solo el color.
  finca(k, { uso }) {
    const { h } = k;
    if (k.detalle || uso === 'petroleo') dibujarUso(uso, k);
    else if (k.liviano) return;
    else if (h(20) < 0.3) casa(k, -0.27, -0.27, 0.15, 0.12, 1, 0);
    else if (h(20) < 0.6) k.arbol(0.3, -0.25, 0.24, 1);
  },
};

export function crearVecinos(ctx) {
  const { kit, relieve, mats, map, CAL } = ctx, R = ciudad(ctx), { L } = R, vacio = new THREE.Matrix4();
  const cerca = { alto: 3, medio: 1 }[CAL.nivel] ?? 0, hechas = new Map(), lugares = [], tramos = new Set();   // hechas: clave → dueño { gen, g } (ver encolar)
  let mesh = null;
  // La maqueta es el bloque del país: por fuera no hay nada.
  if (ctx.marco !== 'maqueta') for (const b of poblar(map).values()) {
    const x = b.i - MEDIO, z = b.j - MEDIO, C = [-0.45, 0, 0.45].flatMap((p) => [-0.45, 0, 0.45].map((q) => relieve.alturaEn(x + p, z + q))), lo = Math.min(...C);
    if (lo > 0.02 && Math.max(...C) - lo < (b.tipo === 'ciudad' ? 0.6 : 0.3)) lugares.push(b);   // en la ladera de un macizo o en la orilla no se construye ni se siembra
  }

  // ¿Hay Colombia a menos de `cerca` baldosas?
  const junto = ({ i, j }) => { if (cerca) for (let b = j - cerca; b <= j + cerca; b++) for (let a = i - cerca; a <= i + cerca; a++) { const t = map.at(a, b); if (t?.region && t.region !== 'vecino') return true; } return false; };
  function levantar(b) {
    const clave = claveDe(b.i, b.j), o = hechas.get(clave) ?? { gen: 0 };
    hechas.set(clave, o);
    encolar(R, o, () => {
      const g = o.g = kit.grupo(vacio.makeTranslation(b.i - MEDIO, relieve.alturaEn(b.i - MEDIO, b.j - MEDIO), b.j - MEDIO)), k = pincel(L, relieve, g, b.i, b.j, b.zona, true);
      k.g = g; k.detalle = junto(b); k.liviano = !cerca; k.balancin = (x, z, alto) => k.sitio(x, z)(L.met, 0, alto, 0, 0.22, 0.018, 0.022, '#d9a22b', 0, 0, 0.2);
      DIBUJO[b.tipo](k, b);
      for (const p of g.piezas) p.lote.color(p.id, apagar(p.color));
    });
  }
  function suelo() {
    const P = lugares.flatMap((b) => {
      const x = b.i - MEDIO, z = b.j - MEDIO;
      if (b.tipo === 'finca') return parcelasDe(b.uso, x, z, pincel(L, relieve, null, b.i, b.j, b.zona, true).h).map((p) => { if (!junto(b) && DE_LEJOS[b.uso]) p.color.set(DE_LEJOS[b.uso]); apagar(p.color); return p; });
      return [{ cx: x, cz: z, w: b.tipo === 'ciudad' ? 1 : 0.92, modo: LISO, color: apagar(new THREE.Color(SUELO[b.zona][1])).multiplyScalar(b.tipo === 'ciudad' ? 0.62 : 0.8) }];
    });
    for (const V of VIAS) esquinasDe(V).forEach(([a, b], n, E) => {
      if (!n) return;
      const [c, d] = E[n - 1], acostada = b === d, clave = `${Math.min(a, c)},${Math.min(b, d)},${acostada ? 1 : 0}`;
      if (tramos.has(clave)) return;
      tramos.add(clave);
      const largo = 1 + ANCHO_VIA;
      P.push({ cx: (a + c) / 2 - MITAD, cz: (b + d) / 2 - MITAD, w: acostada ? largo : ANCHO_VIA, d: acostada ? ANCHO_VIA : largo, modo: LISO, color: new THREE.Color(PALETA.suelo.viaTroncal), alza: 0.008, piso: PUENTE });
    });
    mesh = mallaDeParcelas(P, 2 + Math.min(cerca, 2), relieve, mats.campo); mesh.name = 'v-suelo';
    ctx.grupos.ciudad.add(mesh);
  }

  const api = {
    lugares,   // las baldosas que ocupan: vegetacion.js no siembra ahí
    bloqueaArbol(x, z, margen) {
      const u = x + MITAD, v = z + MITAD, a = Math.round(u), b = Math.round(v), lim = ANCHO_VIA / 2 + margen;
      return bajoNombre(u, v) || (Math.abs(u - a) < lim && tramos.has(`${a},${Math.floor(v)},0`)) || (Math.abs(v - b) < lim && tramos.has(`${Math.floor(u)},${b},1`));
    },
    aplicar(c) {
      const tomadas = new Set([...c.oc.vecinoSlots.values()].map((s) => claveDe(s.tile.i, s.tile.j)));
      for (const b of lugares) {
        const clave = claveDe(b.i, b.j), o = hechas.get(clave);
        if (tomadas.has(clave)) { if (o && !o.fuera) { o.gen++; o.g?.quitar(); o.g = null; o.fuera = true; } else if (!o) hechas.set(clave, { gen: 0, fuera: true }); }
        else if (!o || o.fuera) { levantar(b); hechas.get(clave).fuera = false; }
      }
    },
    actualizar() {},
    dispose() { for (const o of hechas.values()) { o.gen++; o.g?.quitar(); } hechas.clear(); if (mesh) { ctx.grupos.ciudad.remove(mesh); mesh.geometry.dispose(); mesh = null; } },
  };
  if (lugares.length) suelo();
  ctx.servicios.vecinos = api;
  return api;
}
