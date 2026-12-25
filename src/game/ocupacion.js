// Dónde está cada empresa y cada vivienda del país. Lo comparten la vista 2D (iso.js) y la 3D (v3d/).
// Extraído tal cual de IsoView.sync, freeTile, vecinoUsed y placeHouses de iso.js (75fa998).
// INV: deja cada empresa y cada vivienda en la MISMA baldosa que el iso.js de 75fa998; la prueba
//      herramientas/ps5/ocupacion.mjs lo comprueba contra una copia fija del código viejo.
// INV: no escribe en w ni llama al motor; solo lee. Los slots guardan una referencia (solo lectura) a la empresa.
import { hash } from './map.js';
import { sembrar } from './campo.js';
import { vacio } from '../toque/interior.js';

// Slot  = { tile, born, sector, size, informal, region (id), firm (ref, solo lectura), dying? }
// House = { tile, region, informal, unemployed }
// Effect (lo usa iso.js) = { kind:'fire', tile, t0, dur:7000 } | { kind:'truck', from, to, t0, dur:durCamion, sector }
export class Ocupacion {
  constructor(map, { durCamion = 3200, durMuerte = 1400 } = {}) {
    this.map = map;
    this.durCamion = durCamion;
    this.durMuerte = durMuerte;
    this.slots = new Map();       // firm id → Slot
    this.vecinoSlots = new Map(); // firm id → Slot (empresas que se mudaron al vecino)
    this.houses = [];
    this.effects = [];            // solo para iso.js; la 3D usa cambios.arden y cambios.mudanzas
    this.seenFires = new Set();
    this.w = null;
    // Baldosas apartadas por «en el terreno» (src/toque/reglas.js): { obras: Map idx → obra, casas: Map idx → { tile, informal }, lotes: Set idx, dentro: Map idx → interior, campo: Map idx → baldosa del campo }.
    // INV: null en las demás partidas, y entonces nada de este archivo cambia.
    this.fijas = null;
    this.previa = null;           // { w, sitios: Map id → idx }: dónde estaba cada negocio en la Ocupacion que se continúa
    this.usos = sembrar(map);
  }

  // Qué hay en el campo: idx → { tile, uso, … }. En el terreno cambia con lo que se hace; en las demás partidas es siempre el mismo.
  get campo() { return this.fijas?.campo ?? this.usos; }

  // De `dentro` solo cuenta lo construido: un lote vacío que se está mirando sigue libre, o mirar cambiaría dónde caen los negocios.
  apartar(used) {
    if (!this.fijas) return;
    for (const m of [this.fijas.obras, this.fijas.casas, this.fijas.lotes]) for (const idx of m.keys()) used.add(idx);
    for (const [idx, I] of this.fijas.dentro) if (!vacio(I)) used.add(idx);
  }

  // Sigue la partida de otra Ocupacion: la vista se rehace al cambiar la calidad o al recuperar el contexto gráfico. INV: cada negocio se queda en su baldosa.
  // Repartidos de nuevo, 4 de cada 10 cambiaban de sitio y en el terreno la comparación con sinDecidir dejaba de dar 0.
  continuar(otra) {
    this.fijas = otra.fijas;
    this.w = null;   // el próximo sync reparte desde cero con esos sitios, aunque esta ya hubiera repartido el mismo país
    this.previa = { w: otra.w, sitios: new Map([...otra.slots, ...otra.vecinoSlots].map(([id, s]) => [id, s.tile.idx])) };
  }
  sitioPrevio(region, used, id) {
    const t = this.previa?.w === this.w && this.map.tiles[this.previa.sitios.get(id)];
    return t && t.region === region && !used.has(t.idx) ? t : null;
  }

  // Compara el mundo con lo que ya estaba puesto y devuelve qué cambió.
  // `now` es el reloj de animación en ms; `born` y `dying` se miden con él.
  sync(w, now) {
    const reset = this.w !== w;
    this.w = w;
    if (reset) { this.slots.clear(); this.vecinoSlots.clear(); this.effects = []; this.seenFires.clear(); }
    const nacen = [], mueren = [], borrados = [], arden = [], mudanzas = [], vecinoNacen = [], vecinoSeVan = [];
    const regionId = (f) => w.regions[f.region].id;
    const used = new Set();
    for (const s of this.slots.values()) used.add(s.tile.idx);
    this.apartar(used);
    const alive = new Set(w.firms.map((f) => f.id));
    const relocated = new Set(w.relocated.map((f) => f.id));
    const burned = new Map();
    for (const e of w.fireEvents) if (!this.seenFires.has(e.id)) { burned.set(e.id, e); this.seenFires.add(e.id); }

    // Salidas: incendio, mudanza al vecino o quiebra.
    for (const [id, s] of this.slots) {
      if (alive.has(id) || s.dying) continue;
      if (!reset && burned.has(id)) {
        this.effects.push({ kind: 'fire', tile: s.tile, t0: now, dur: 7000 });
        this.slots.delete(id);
        arden.push({ id, slot: s, ev: burned.get(id) });
      } else if (!reset && relocated.has(id)) {
        const dest = this.freeTile('vecino', this.vecinoUsed(), s.sector);
        this.effects.push({ kind: 'truck', from: s.tile, to: dest, t0: now, dur: this.durCamion, sector: s.sector });
        this.slots.delete(id);
        mudanzas.push({ id, sector: s.sector, size: s.size, region: s.region, desde: s.tile, hacia: dest, t0: now, dur: this.durCamion });
        if (dest) {
          const v = { tile: dest, born: now + this.durCamion, sector: s.sector, size: s.size, informal: false, region: 'vecino', firm: s.firm };
          this.vecinoSlots.set(id, v);
          vecinoNacen.push(v);
        }
      } else {
        s.dying = now; s.cerro = w.t;
        mueren.push(s);
      }
    }
    // INV: en el terreno el lote queda libre al trimestre siguiente aunque la animación no haya terminado. Si dependiera del reloj, quien juega de afán
    // tendría los negocios nuevos en otras baldosas que el país «sin tus decisiones» (sinDecidir), y la comparación no daría 0.
    for (const [id, s] of this.slots) if (s.dying && (now - s.dying > this.durMuerte || (this.fijas && w.t > s.cerro))) { this.slots.delete(id); borrados.push(id); }
    used.clear();
    for (const s of this.slots.values()) used.add(s.tile.idx);
    this.apartar(used);

    // Empresas vivas: tamaño según ventas frente a la típica de su sector.
    for (const f of w.firms) {
      const typ = w.sectors[f.sector].sTypical || 1;
      const size = Math.max(0.35, Math.min(2.2, Math.sqrt(f.sales / typ)));
      let s = this.slots.get(f.id);
      if (!s) {
        const tile = this.sitioPrevio(regionId(f), used, f.id) ?? this.freeTile(regionId(f), used, f.sector, f.id);
        if (!tile) continue;
        used.add(tile.idx);
        s = { tile, born: reset ? now - 5000 : now, sector: f.sector, region: regionId(f), firm: f };
        this.slots.set(f.id, s);
        nacen.push(s);
      }
      s.firm = f;
      s.size = size;
      s.informal = f.e > 0.55;
    }
    // Empresas en el vecino que ya no existen.
    for (const [id, s] of this.vecinoSlots) if (!relocated.has(id)) { this.vecinoSlots.delete(id); vecinoSeVan.push({ id, slot: s }); }
    for (const f of w.relocated) {
      if (this.vecinoSlots.has(f.id)) continue;
      const tile = this.sitioPrevio('vecino', this.vecinoUsed(), f.id) ?? this.freeTile('vecino', this.vecinoUsed(), f.sector, f.id);
      if (tile) {
        const v = { tile, born: now - 5000, sector: f.sector, size: 1, informal: false, region: 'vecino', firm: f };
        this.vecinoSlots.set(f.id, v);
        vecinoNacen.push(v);
      }
    }
    this.placeHouses(w, used);

    // Baldosas con suelo ocupado: empresas con lote (sin agro), viviendas y vecino.
    const ocupadas = new Set();
    for (const s of this.slots.values()) if (s.sector !== 'agro') ocupadas.add(s.tile.idx);
    for (const h of this.houses) ocupadas.add(h.tile.idx);
    if (this.fijas) for (const m of [this.fijas.obras, this.fijas.dentro]) for (const idx of m.keys()) ocupadas.add(idx);
    for (const s of this.vecinoSlots.values()) ocupadas.add(s.tile.idx);
    return { w, now, reset, oc: this, nacen, mueren, borrados, arden, mudanzas, vecinoNacen, vecinoSeVan, viviendas: this.houses, ocupadas };
  }

  vecinoUsed() {
    return new Set([...this.vecinoSlots.values()].map((s) => s.tile.idx));
  }

  // Comercio, industria y tecnología se agrupan cerca de la capital; agro y minería van al campo.
  freeTile(region, used, sector, seed = 0) {
    const list = this.map.byRegion[region];
    if (!list) return null;
    const rural = sector === 'agro' || sector === 'mineria';
    const start = rural ? Math.floor(list.length * 0.3) : 0;
    if (rural) {
      for (let k = 0; k < 12; k++) {
        const t = list[start + Math.floor(hash(seed, k, 11) * (list.length - start))];
        if (!used.has(t.idx)) return t;
      }
    }
    for (let k = start; k < list.length; k++) if (!used.has(list[k].idx)) return list[k];
    for (const t of list) if (!used.has(t.idx)) return t;
    return null;
  }

  // Viviendas: más en las regiones pobladas; la fracción informal se ve como ranchos de zinc.
  placeHouses(w, used) {
    this.houses = [];
    const lfTot = w.regions.reduce((a, r) => a + r.lf, 0);
    for (const r of w.regions) {
      if (this.fijas) {
        for (const { tile: t, informal } of this.fijas.casas.values()) if (t.region === r.id) this.houses.push({ tile: t, region: r.id, informal, unemployed: hash(t.i, t.j, 17) < r.u * 2.2 });
        continue;
      }
      const list = this.map.byRegion[r.id];
      const n = Math.round((r.lf / lfTot) * 120);
      let k = 0;
      for (const t of list) {
        if (k >= n) break;
        if (used.has(t.idx)) continue;
        this.houses.push({ tile: t, region: r.id, informal: hash(t.i, t.j, 13) < r.informality, unemployed: hash(t.i, t.j, 17) < r.u * 2.2 });
        k++;
      }
    }
  }
}
