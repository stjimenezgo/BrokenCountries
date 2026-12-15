// Prueba de equivalencia: Ocupacion (src/game/ocupacion.js) debe dejar cada empresa y cada vivienda en la
// MISMA baldosa que el iso.js de 75fa998. La referencia es una copia fija del código viejo (sin canvas).
// Uso (desde cualquier carpeta): node herramientas/ps5/ocupacion.mjs   → «idéntico» o la primera diferencia.
// INV: la copia de abajo NO se edita aunque iso.js cambie; es la referencia congelada.
import { createWorld, step } from '../../src/model.js';
import { DEFAULT_POLICY } from '../../src/config.js';
import { STRATEGIES } from '../../src/experiments.js';
import { buildMap, hash } from '../../src/game/map.js';
import { Ocupacion } from '../../src/game/ocupacion.js';

// ---- copia fija de IsoView.sync / vecinoUsed / freeTile / placeHouses (75fa998) ----
class Vieja {
  constructor(map) { this.map = map; this.slots = new Map(); this.vecinoSlots = new Map(); this.effects = []; this.seenFires = new Set(); this.houses = []; this.w = null; }
  sync(w, now) {
    const reset = this.w !== w;
    this.w = w;
    if (reset) { this.slots.clear(); this.vecinoSlots.clear(); this.effects = []; this.seenFires.clear(); }
    const regionId = (f) => w.regions[f.region].id;
    const used = new Set();
    for (const s of this.slots.values()) used.add(s.tile.idx);
    const alive = new Set(w.firms.map((f) => f.id));
    const relocated = new Set(w.relocated.map((f) => f.id));
    const burned = new Map();
    for (const e of w.fireEvents) if (!this.seenFires.has(e.id)) { burned.set(e.id, e); this.seenFires.add(e.id); }
    for (const [id, s] of this.slots) {
      if (alive.has(id) || s.dying) continue;
      if (!reset && burned.has(id)) {
        this.effects.push({ kind: 'fire', tile: s.tile, t0: now, dur: 7000 });
        this.slots.delete(id);
      } else if (!reset && relocated.has(id)) {
        const dest = this.freeTile('vecino', this.vecinoUsed(), s.sector);
        this.effects.push({ kind: 'truck', from: s.tile, to: dest, t0: now, dur: 3200, sector: s.sector });
        this.slots.delete(id);
        if (dest) this.vecinoSlots.set(id, { tile: dest, born: now + 3200, sector: s.sector, size: s.size, informal: false });
      } else {
        s.dying = now;
      }
    }
    for (const [id, s] of this.slots) if (s.dying && now - s.dying > 1400) this.slots.delete(id);
    used.clear();
    for (const s of this.slots.values()) used.add(s.tile.idx);
    for (const f of w.firms) {
      const typ = w.sectors[f.sector].sTypical || 1;
      const size = Math.max(0.35, Math.min(2.2, Math.sqrt(f.sales / typ)));
      let s = this.slots.get(f.id);
      if (!s) {
        const tile = this.freeTile(regionId(f), used, f.sector, f.id);
        if (!tile) continue;
        used.add(tile.idx);
        s = { tile, born: reset ? now - 5000 : now, sector: f.sector };
        this.slots.set(f.id, s);
      }
      s.size = size;
      s.informal = f.e > 0.55;
    }
    for (const id of this.vecinoSlots.keys()) if (!relocated.has(id)) this.vecinoSlots.delete(id);
    for (const f of w.relocated) {
      if (this.vecinoSlots.has(f.id)) continue;
      const tile = this.freeTile('vecino', this.vecinoUsed(), f.sector, f.id);
      if (tile) this.vecinoSlots.set(f.id, { tile, born: now - 5000, sector: f.sector, size: 1, informal: false });
    }
    this.placeHouses(w, used);
  }
  vecinoUsed() { return new Set([...this.vecinoSlots.values()].map((s) => s.tile.idx)); }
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
  placeHouses(w, used) {
    this.houses = [];
    const lfTot = w.regions.reduce((a, r) => a + r.lf, 0);
    for (const r of w.regions) {
      const list = this.map.byRegion[r.id];
      const n = Math.round((r.lf / lfTot) * 120);
      let k = 0;
      for (const t of list) {
        if (k >= n) break;
        if (used.has(t.idx)) continue;
        this.houses.push({ tile: t, informal: hash(t.i, t.j, 13) < r.informality, unemployed: hash(t.i, t.j, 17) < r.u * 2.2 });
        k++;
      }
    }
  }
}

// ---- comparación ----
const instantanea = (o) => JSON.stringify({
  slots: [...o.slots].map(([id, s]) => [id, s.tile.idx, s.born, s.sector, +s.size.toFixed(9), s.informal, s.dying ?? null]),
  vecino: [...o.vecinoSlots].map(([id, s]) => [id, s.tile.idx, s.born, s.sector, +s.size.toFixed(9), s.informal]),
  houses: o.houses.map((h) => [h.tile.idx, h.informal, h.unemployed]),
  effects: o.effects.map((e) => [e.kind, e.tile?.idx ?? e.from.idx, e.to?.idx ?? null, e.t0, e.dur, e.sector ?? null]),
});

let comparaciones = 0, fallos = 0, eventos = { arden: 0, mudanzas: 0, mueren: 0, nacen: 0, borrados: 0, vecinoNacen: 0, vecinoSeVan: 0 };
const map = buildMap();
for (const preset of ['statu_quo', 'populismo', 'ortodoxo']) {
  const S = STRATEGIES.find((s) => s.id === preset);
  for (let seed = 1; seed <= 5; seed++) {
    const nueva = new Ocupacion(map, { durCamion: 3200, durMuerte: 1400 });
    const vieja = new Vieja(map);
    let w = createWorld({ seed, policy: { ...DEFAULT_POLICY, ...S.policy, focus: {} } });
    let now = 1000;
    const paso = (etiqueta) => {
      const c = nueva.sync(w, now); vieja.sync(w, now);
      for (const k of Object.keys(eventos)) eventos[k] += Array.isArray(c[k]) ? c[k].length : 0;
      comparaciones++;
      const a = instantanea(nueva), b = instantanea(vieja);
      if (a !== b) {
        fallos++;
        if (fallos <= 3) console.log(`DIFERENCIA en ${preset} semilla ${seed} ${etiqueta}\n  nueva: ${a.slice(0, 300)}\n  vieja: ${b.slice(0, 300)}`);
      }
    };
    paso('t0 (reset)');
    for (let t = 1; t <= 40; t++) {
      step(w);
      now += 12000;
      paso(`t${t}`);
      // Mundo nuevo a mitad de camino: ambos deben reiniciarse igual.
      if (t === 20) { w = createWorld({ seed: seed + 100, policy: { ...DEFAULT_POLICY, ...S.policy, focus: {} } }); paso('reset a mitad'); }
    }
  }
}
console.log(`${comparaciones} comparaciones; eventos vistos: ${JSON.stringify(eventos)}`);
if (fallos) { console.log(`DIFERENTE (${fallos} fallos)`); process.exit(1); }
if (!eventos.arden || !eventos.mudanzas || !eventos.mueren) console.log('AVISO: la prueba no vio algún tipo de evento (incendio, mudanza o quiebra); revisar cobertura');
console.log('idéntico');
