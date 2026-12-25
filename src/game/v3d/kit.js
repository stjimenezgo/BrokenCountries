// Lotes de instancias DINÁMICOS: cada forma de cada material es UNA llamada de dibujo, con matriz y color por
// instancia; admiten poner, mover y quitar sin reconstruir (los id son estables). Un edificio = un Grupo de piezas.
// INV: las formas unitarias tienen la base en y = 0, miden 1 y van centradas en x/z (el toro es la excepción
//      documentada abajo). La matriz de cada instancia las estira.
// TRAMPA: instanceColor MULTIPLICA el color del material, así que los materiales de instancia van en blanco.
// TRAMPA: al llenarse, el lote crece ×2 reemplazando la malla (lote.malla cambia). No guardes la malla:
//         pide lote.malla cada vez (los `pickables` de edificios se arman con un getter).
import * as THREE from 'three';
import { colorDe } from './comun.js';

// Normales planas (facetado) para las formas de pocas caras.
function facetar(g) {
  const n = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(n.attributes)) if (k !== 'position') n.deleteAttribute(k);
  n.computeVertexNormals();
  return n;
}
function tris(pts) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts.flat()), 3));
  g.computeVertexNormals();
  return g;
}
const sobreSuelo = (g) => { g.translate(0, 0.5, 0); return g; };

const CONSTRUCTORES = {
  caja: () => sobreSuelo(new THREE.BoxGeometry(1, 1, 1)),
  // Prisma a dos aguas: ancho en x, cumbrera a lo largo de z.
  dosAguas: () => tris([
    [-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5], // base (hacia abajo)
    [-0.5, 0, -0.5], [0, 1, -0.5], [0.5, 0, -0.5], [-0.5, 0, 0.5], [0.5, 0, 0.5], [0, 1, 0.5],     // frentones
    [-0.5, 0, -0.5], [-0.5, 0, 0.5], [0, 1, -0.5], [0, 1, -0.5], [-0.5, 0, 0.5], [0, 1, 0.5],       // faldón -x
    [0.5, 0, -0.5], [0, 1, -0.5], [0.5, 0, 0.5], [0.5, 0, 0.5], [0, 1, -0.5], [0, 1, 0.5],           // faldón +x
  ]),
  // Cuatro aguas: cumbrera de 0,44 a lo ancho (x), alero en todo el borde. Techos de teja y de palma.
  cuatroAguas: () => tris([
    [-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5], // base
    [-0.5, 0, 0.5], [0.5, 0, 0.5], [0.22, 1, 0], [-0.5, 0, 0.5], [0.22, 1, 0], [-0.22, 1, 0],         // faldón +z
    [0.5, 0, -0.5], [-0.5, 0, -0.5], [-0.22, 1, 0], [0.5, 0, -0.5], [-0.22, 1, 0], [0.22, 1, 0],       // faldón -z
    [0.5, 0, 0.5], [0.5, 0, -0.5], [0.22, 1, 0], [-0.5, 0, -0.5], [-0.5, 0, 0.5], [-0.22, 1, 0],       // culatas
  ]),
  // Diente de sierra: cara vertical en x = -0.5, pendiente hacia +x.
  diente: () => tris([
    [-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5], // base
    [-0.5, 0, -0.5], [-0.5, 1, -0.5], [0.5, 0, -0.5], [-0.5, 0, 0.5], [0.5, 0, 0.5], [-0.5, 1, 0.5], // lados
    [-0.5, 0, -0.5], [-0.5, 0, 0.5], [-0.5, 1, -0.5], [-0.5, 1, -0.5], [-0.5, 0, 0.5], [-0.5, 1, 0.5], // cara vertical
    [-0.5, 1, -0.5], [-0.5, 1, 0.5], [0.5, 0, -0.5], [0.5, 0, -0.5], [-0.5, 1, 0.5], [0.5, 0, 0.5],   // techo inclinado
  ]),
  cil6: () => sobreSuelo(new THREE.CylinderGeometry(0.5, 0.5, 1, 6)),
  cil12: () => sobreSuelo(new THREE.CylinderGeometry(0.5, 0.5, 1, 12)),
  cil20: () => sobreSuelo(new THREE.CylinderGeometry(0.5, 0.5, 1, 20)),
  cono6: () => sobreSuelo(new THREE.ConeGeometry(0.5, 1, 6)),
  cono12: () => sobreSuelo(new THREE.ConeGeometry(0.5, 1, 12)),
  ico0: () => facetar(sobreSuelo(new THREE.IcosahedronGeometry(0.5, 0))),
  ico1: () => facetar(sobreSuelo(new THREE.IcosahedronGeometry(0.5, 1))),
  cupula: () => { const g = new THREE.SphereGeometry(0.5, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); g.scale(1, 2, 1); return g; },
  // Anillo en el plano XY (eje z): diámetro 1 y grosor 0,2; centrado en x, con la base en y = 0.
  toro: () => { const g = new THREE.TorusGeometry(0.4, 0.1, 6, 20); g.translate(0, 0.5, 0); return g; },
  // Cuadrado horizontal de 1 × 1 que mira hacia +y, en y = 0.
  plano: () => { const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); return g; },
  prisma6: () => facetar(sobreSuelo(new THREE.CylinderGeometry(0.5, 0.5, 1, 6))),
  // Tronco de pirámide: base 1×1 en y = 0, tapa 0,8×0,8 en y = 1 (talud de un lote en ladera).
  talud: () => {
    const a = 0.5, b = 0.4, P = (x, y, z) => [x, y, z];
    const A = P(-a, 0, -a), B = P(a, 0, -a), C = P(a, 0, a), D = P(-a, 0, a);
    const E = P(-b, 1, -b), F = P(b, 1, -b), G = P(b, 1, b), H = P(-b, 1, b);
    return tris([E, G, F, E, H, G, A, F, B, A, E, F, B, G, C, B, F, G, C, H, D, C, G, H, D, E, A, D, H, E]);
  },
};
export const FORMAS = Object.keys(CONSTRUCTORES);

const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
const aColor = (c, out) => (c?.isColor ? c : typeof c === 'string' ? out.copy(colorDe(c)) : out.set(c ?? 0xffffff));   // leer el texto y pasarlo a lineal, una vez por color y no por pieza

class Lote {
  constructor(kit, geo, material, capacidad, { sombra = true, recibe = true, nombre = '', padre = null, culling = false } = {}) {
    this.kit = kit; this.geo = geo; this.material = material;
    this.opts = { sombra, recibe, nombre, culling };
    this.padre = padre;
    this.capacidad = Math.max(1, capacidad | 0);
    this.usados = 0;                              // instancias vivas
    this._idIdx = new Int32Array(this.capacidad).fill(-1);   // id → índice en la malla (-1 = libre)
    this._idxId = new Int32Array(this.capacidad);             // índice → id
    this._libres = [];                            // id reciclables
    this._sigId = 0;
    this._color = new THREE.Color();
    this.malla = this._crearMalla(this.capacidad);
    padre.add(this.malla);
  }

  _crearMalla(cap) {
    const m = new THREE.InstancedMesh(this.geo, this.material, 0);
    m.instanceMatrix = new THREE.InstancedBufferAttribute(new Float32Array(cap * 16), 16);   // con `cap` en el constructor, three escribe la identidad en cada puesto vacío; poner() escribe la suya
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3);
    m.count = this.usados;
    m.castShadow = this.opts.sombra && !this.material.isMeshBasicMaterial;
    m.receiveShadow = this.opts.recibe && !this.material.isMeshBasicMaterial;
    m.frustumCulled = this.opts.culling;          // los lotes abarcan el mapa: la esfera envolvente quedaría vieja
    m.name = this.opts.nombre;
    m.userData.lote = this;
    return m;
  }

  _subir(idx) {
    const m = this.malla;
    m.instanceMatrix.addUpdateRange(idx * 16, 16);
    m.instanceMatrix.needsUpdate = true;
  }
  _subirColor(idx) {
    const c = this.malla.instanceColor;
    c.addUpdateRange(idx * 3, 3);
    c.needsUpdate = true;
  }

  _crecer() {
    const vieja = this.malla, cap = this.capacidad * 2;
    const nueva = this._crearMalla(cap);
    nueva.instanceMatrix.array.set(vieja.instanceMatrix.array);
    nueva.instanceColor.array.set(vieja.instanceColor.array);
    nueva.instanceMatrix.needsUpdate = true; nueva.instanceColor.needsUpdate = true;
    const idIdx = new Int32Array(cap).fill(-1); idIdx.set(this._idIdx); this._idIdx = idIdx;
    const idxId = new Int32Array(cap); idxId.set(this._idxId); this._idxId = idxId;
    this.capacidad = cap;
    this.padre.remove(vieja);
    this.malla = nueva;
    this.padre.add(nueva);
    vieja.dispose();                              // libera sus buffers en la GPU (la geometría se comparte y se conserva)
    this.kit.alReemplazar?.(this, vieja, nueva);
  }

  poner(m, color) {
    if (this.usados >= this.capacidad) this._crecer();
    const id = this._libres.length ? this._libres.pop() : this._sigId++;
    if (id >= this._idIdx.length) { // los id nuevos nunca superan la capacidad, pero se protege la tabla
      const t = new Int32Array(this._idIdx.length * 2).fill(-1); t.set(this._idIdx); this._idIdx = t;
    }
    const idx = this.usados++;
    this._idIdx[id] = idx; this._idxId[idx] = id;
    this.malla.count = this.usados;
    m.toArray(this.malla.instanceMatrix.array, idx * 16);
    aColor(color, this._color).toArray(this.malla.instanceColor.array, idx * 3);
    this._subir(idx); this._subirColor(idx);
    return id;
  }

  mover(id, m) {
    const idx = this._idIdx[id];
    if (idx < 0) return;
    m.toArray(this.malla.instanceMatrix.array, idx * 16);
    this._subir(idx);
  }

  color(id, c) {
    const idx = this._idIdx[id];
    if (idx < 0) return;
    aColor(c, this._color).toArray(this.malla.instanceColor.array, idx * 3);
    this._subirColor(idx);
  }

  // Quita llevando la última instancia al hueco; los id siguen siendo válidos.
  quitar(id) {
    const idx = this._idIdx[id];
    if (idx < 0) return;
    const ult = this.usados - 1;
    if (idx !== ult) {
      const mat = this.malla.instanceMatrix.array, col = this.malla.instanceColor.array;
      mat.copyWithin(idx * 16, ult * 16, ult * 16 + 16);
      col.copyWithin(idx * 3, ult * 3, ult * 3 + 3);
      const idUlt = this._idxId[ult];
      this._idIdx[idUlt] = idx; this._idxId[idx] = idUlt;
      this._subir(idx); this._subirColor(idx);
    }
    this._idIdx[id] = -1;
    this._libres.push(id);
    this.usados = ult;
    this.malla.count = ult;
  }

  // id de la instancia que está en la posición `idx` de la malla (para raycast: intersect.instanceId).
  idDe(idx) { return idx >= 0 && idx < this.usados ? this._idxId[idx] : -1; }
  existe(id) { return id >= 0 && id < this._idIdx.length && this._idIdx[id] >= 0; }

  limpiar() {
    this._idIdx.fill(-1); this._libres.length = 0; this._sigId = 0; this.usados = 0; this.malla.count = 0;
  }

  dispose() {
    this.padre.remove(this.malla);
    this.malla.dispose();
  }
}

class Grupo {
  constructor(base) {
    this.base = base.clone();
    this.piezas = [];          // { lote, id, local: Matrix4, color: Color }
    this._m = new THREE.Matrix4();
  }
  // Pieza en coordenadas locales del grupo: (x, y, z) base, (w, h, d) tamaño, giros propios rx/ry/rz.
  pieza(lote, x, y, z, w, h, d, color, ry = 0, rx = 0, rz = 0) {
    if (rx || ry || rz) _q.setFromEuler(_e.set(rx, ry, rz)); else _q.identity();
    const local = new THREE.Matrix4().compose(_v.set(x, y, z), _q, _s.set(w, h, d));
    const c = new THREE.Color(); c.copy(aColor(color, c));   // TRAMPA: aColor devuelve el mismo THREE.Color si ya lo es; antes se descartaba y quedaba blanco
    const id = lote.poner(this._m.multiplyMatrices(this.base, local), c);
    this.piezas.push({ lote, id, local, color: c });
    return this;
  }
  // Animar un edificio = cambiar la base (posición, giro y escala del conjunto).
  ponerBase(m4) {
    this.base.copy(m4);
    for (const p of this.piezas) p.lote.mover(p.id, this._m.multiplyMatrices(this.base, p.local));
  }
  colorTodo(c) { const k = aColor(c, new THREE.Color()); for (const p of this.piezas) { p.color.copy(k); p.lote.color(p.id, k); } }
  restaurarColores() { for (const p of this.piezas) p.lote.color(p.id, p.color); }
  quitar() { for (const p of this.piezas) p.lote.quitar(p.id); this.piezas.length = 0; }
}

export function crearKit(ctx) {
  const geos = new Map();
  const lotes = new Set();
  const kit = {
    alReemplazar: null,                          // opcional: (lote, vieja, nueva) cuando un lote crece
    geometria(forma) {
      if (typeof forma !== 'string') return forma;
      let g = geos.get(forma);
      if (!g) {
        if (!CONSTRUCTORES[forma]) throw new Error(`kit: forma desconocida «${forma}» (${FORMAS.join(', ')})`);
        g = CONSTRUCTORES[forma]();
        g.name = forma;
        geos.set(forma, g);
      }
      return g;
    },
    // padre por defecto: ctx.grupos.ciudad. La vegetación y el suelo pasan { padre: ctx.grupos.suelo }.
    lote(forma, material, capacidad = 64, opts = {}) {
      const l = new Lote(kit, kit.geometria(forma), material, capacidad, { ...opts, padre: opts.padre ?? ctx.grupos.ciudad });
      lotes.add(l);
      return l;
    },
    grupo(base = new THREE.Matrix4()) { return new Grupo(base); },
    dispose() {
      for (const l of lotes) l.dispose();
      lotes.clear();
      for (const g of geos.values()) g.dispose();
      geos.clear();
    },
  };
  return kit;
}
