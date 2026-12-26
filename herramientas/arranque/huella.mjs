// Resumen del país que se ve al abrir el juego: el mapa, lo que hay en los vecinos, y dónde queda cada negocio, vivienda y uso del campo con la semilla 1.
// Si cambia, las fotos de arranque ya no muestran ese país (foto.mjs).
import { createHash } from 'node:crypto';
import { createWorld } from '../../src/model.js';
import { DEFAULT_POLICY } from '../../src/config.js';
import { STRATEGIES } from '../../src/experiments.js';
import { buildMap } from '../../src/game/map.js';
import { Ocupacion } from '../../src/game/ocupacion.js';
import { VIAS, poblar } from '../../src/game/vecinos.js';

export function huella(map = buildMap()) {
  const w = createWorld({ seed: 1, policy: { ...DEFAULT_POLICY, ...STRATEGIES[0].policy, focus: {} }, fronteras: true }), oc = new Ocupacion(map);
  oc.sync(w, 0);
  const de = (x) => createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);
  return {
    mapa: de(map.tiles),
    vecinos: de([[...poblar(map).values()], VIAS]),
    reparto: de([[...oc.slots.values()].map((s) => [s.tile.idx, s.sector, s.size, s.informal]), oc.houses.map((h) => [h.tile.idx, h.informal]), [...oc.campo].map(([i, u]) => [i, u.uso])]),
  };
}
