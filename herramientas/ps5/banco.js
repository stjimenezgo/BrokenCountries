// Banco de pruebas de la vista 3D: monta Vista3D con una LISTA BLANCA de módulos sobre un mundo real del modelo
// (semilla, paquete y trimestres salen de la URL, igual que las escenas del juego) y expone window.__banco.
// Uso en una página: import { montar } from './banco.js'; montar({ titulo, modulos: ['terreno','marco','agua'] });
// URL (todo opcional): ?escena=general&semilla=1&paquete=statu_quo&trimestres=12&vista=cerca|region:andina|baldosa:17,7|evento
//   &capa=u&region=andina&hora=16|ciclo&calidad=alto|medio|celular&marco=abierto|maqueta&congelar=ms&zona=arr,der,aba,izq
//   &modulos=terreno,marco,agua (pisa la lista de la página)  &panel=0 (sin panel)  &gobernador=1 (activa el gobernador)
// INV: igual que en el juego, la vista nunca escribe en w. El banco avanza el mundo con step(w) y llama vista.sync(w, now).
import { createWorld, step } from '../../src/model.js';
import { DEFAULT_POLICY } from '../../src/config.js';
import { STRATEGIES } from '../../src/experiments.js';
import { leerPrueba } from '../../src/game/escenas.js';
import { Vista3D, puede3D, comprobarContrato, CONTRATO } from '../../src/game/v3d/vista3d.js';

// Copia de LAYERS de game.js (f = valor 0..1 para el color; fmt = texto real). Si allá cambia, cambiar aquí.
const num = (x, d = 0) => x.toLocaleString('es-CO', { maximumFractionDigits: d, minimumFractionDigits: d });
const pct1 = (x) => `${num(x * 100, 1)} %`;
export const CAPAS = {
  u: { label: 'Desempleo', f: (r) => (r.u - 0.05) / 0.15, fmt: (r) => pct1(r.u) },
  informality: { label: 'Informalidad', f: (r) => (r.informality - 0.35) / 0.4, fmt: (r) => `${num(r.informality * 100, 0)} %` },
  crime: { label: 'Crimen', f: (r) => (r.crime - 0.3) / 0.9, fmt: (r) => `${Math.round((r.crime / r.crimeBase) * 100)}` },
  health: { label: 'Salud', f: (r) => 1 - (r.health - 0.4) / 0.7, fmt: (r) => num(r.health, 2) },
  sec: { label: 'Seguridad', f: (r) => 1 - (r.sec - 0.3) / 0.7, fmt: (r) => num(r.sec, 2) },
  infra: { label: 'Infraestructura', f: (r) => 1 - (r.infra - 0.3) / 0.8, fmt: (r) => num(r.infra, 2) },
  d: { label: 'Demanda', f: (r) => 1 - (r.d - 0.8) / 0.4, fmt: (r) => `${Math.round(r.d * 100)}` },
  rcap: { label: 'Costo del capital', f: (r) => (r.rcap - 0.05) / 0.12, fmt: (r) => pct1(r.rcap) },
};
export const overlayDe = (w, clave) => {
  const L = CAPAS[clave];
  if (!L) return null;
  return { key: clave, label: L.label, values: Object.fromEntries(w.regions.map((r) => [r.id, L.f(r)])), textos: Object.fromEntries(w.regions.map((r) => [r.id, L.fmt(r)])) };
};

export async function montar({ modulos = null, titulo = 'Banco de pruebas', porDefecto = { escena: 'general' } } = {}) {
  const q = new URLSearchParams(location.search);
  document.title = `${titulo} · Broken Countries 3D`;
  // 1. Pedido de prueba: la URL manda; si no trae escena, semilla ni trimestres se usa `porDefecto`.
  let P = leerPrueba(location.search);
  if (!P) { const q2 = new URLSearchParams(location.search); for (const [k, v] of Object.entries(porDefecto)) q2.set(k, v); P = leerPrueba('?' + q2); }
  const lista = q.has('modulos') ? q.get('modulos').split(',').map((x) => x.trim()).filter(Boolean) : modulos;

  // 2. DOM: escenario a pantalla completa con el canvas; Vista3D agrega .v3d-capa justo después del canvas.
  document.documentElement.style.cssText = 'margin:0;height:100%;background:#0b0f16;';
  document.body.style.cssText = 'margin:0;height:100%;overflow:hidden;background:#0b0f16;font:13px/1.35 system-ui,sans-serif;color:#e9edf2;';
  let escenario = document.getElementById('escenario');
  if (!escenario) { escenario = document.createElement('div'); escenario.id = 'escenario'; document.body.prepend(escenario); }
  escenario.style.cssText = 'position:fixed;inset:0;overflow:hidden;';
  let canvas = escenario.querySelector('canvas');
  if (!canvas) { canvas = document.createElement('canvas'); canvas.id = 'iso'; escenario.appendChild(canvas); }
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block;';

  if (!puede3D()) { escenario.textContent = 'Este navegador no tiene WebGL2.'; throw new Error('sin WebGL2'); }

  // 3. Vista y mundo.
  const vista = new Vista3D(canvas, {
    calidad: P.calidad ?? undefined, hora: P.hora, marco: P.marco ?? 'abierto', modulos: lista ?? undefined, congelar: P.congelar,
    prueba: true, zona: P.zona, gobernador: q.get('gobernador') === '1',
  });
  const S = STRATEGIES.find((s) => s.id === P.paquete) ?? STRATEGIES[0];
  let w = createWorld({ seed: P.semilla, policy: { ...DEFAULT_POLICY, ...S.policy, focus: {} }, fronteras: true });
  vista.sync(w, performance.now());
  // Igual que avanzar(T) de game.js: el último sync cae en «ahora» y los anteriores en el pasado (12 s por trimestre).
  const avanzar = (T = 1) => {
    const base = performance.now();
    for (let k = 1; k <= T; k++) { step(w); vista.sync(w, base - (T - k) * 12000); }
    if (vista.overlay?.key) vista.overlay = overlayDe(w, vista.overlay.key);
  };
  avanzar(P.trimestres);
  if (P.capa) vista.overlay = overlayDe(w, P.capa);
  if (P.region) vista.selected = P.region;
  vista.onSelect = (id) => { vista.selected = id; };
  let tileSobre = null;
  vista.onHover = (t) => { tileSobre = t; };
  if (P.vista && P.vista !== 'fondo') vista.enfocar(P.vista);
  if (P.vista === 'fondo') vista.modo = 'fondo';

  // 4. Panel (oculto con ?panel=0) y teclas Q/E/+/-/0 como en el juego.
  let panel = null, texto = null;
  if (q.get('panel') !== '0') {
    panel = document.createElement('div');
    panel.style.cssText = 'position:fixed;left:8px;top:8px;z-index:20;background:#161b22;border:1px solid #3a4452;border-radius:6px;padding:6px 8px;font:11px/1.4 ui-monospace,Consolas,monospace;max-width:340px;pointer-events:auto;';
    const cab = document.createElement('div');
    cab.style.cssText = 'font:600 12px system-ui,sans-serif;margin-bottom:3px;';
    cab.textContent = titulo;
    texto = document.createElement('div');
    const botones = document.createElement('div');
    botones.style.cssText = 'margin-top:4px;display:flex;gap:4px;flex-wrap:wrap;';
    const btn = (t, f) => { const b = document.createElement('button'); b.textContent = t; b.style.cssText = 'font:11px system-ui;padding:2px 6px;background:#232b36;color:#e9edf2;border:1px solid #3a4452;border-radius:4px;cursor:pointer;'; b.onclick = f; botones.appendChild(b); };
    btn('+1 trim.', () => avanzar(1));
    btn('capa ▸', () => { const ks = [null, ...Object.keys(CAPAS)]; const i = ks.indexOf(vista.overlay?.key ?? null); const k = ks[(i + 1) % ks.length]; vista.overlay = k ? overlayDe(w, k) : null; });
    btn('hora ▸', () => { const hs = [7, 12, 16, 17.5, 19, 21, 0, 'ciclo']; const i = hs.indexOf(vista.hora); vista.hora = hs[(i + 1) % hs.length]; });
    btn('ver todo', () => vista.recenter());
    panel.append(cab, texto, botones);
    document.body.appendChild(panel);
  }
  addEventListener('keydown', (e) => {
    if (e.target.matches?.('input, select')) return;
    if (e.key === 'q' || e.key === 'Q') vista.rotateBy(-Math.PI / 4);
    if (e.key === 'e' || e.key === 'E') vista.rotateBy(Math.PI / 4);
    if (e.key === '+' || e.key === '=') vista.zoomBy(1.25);
    if (e.key === '-') vista.zoomBy(0.8);
    if (e.key === '0') vista.recenter();
  });

  // 5. Bucle de dibujo.
  let corre = true, ultimoPanel = 0;
  const bucle = (now) => {
    if (corre) vista.draw(now);
    if (texto && now - ultimoPanel > 500) {
      ultimoPanel = now;
      const i = vista.info();
      texto.textContent = `T${w.t} · ${i.calidad} · ${i.gpu.slice(0, 28)} · ${i.fps} fps · ${(i.triangulos / 1000).toFixed(0)} mil tri · ${i.llamadas} llamadas · sync ${i.msSync} ms`
        + (tileSobre ? ` · baldosa ${tileSobre.i},${tileSobre.j} ${tileSobre.region ?? (tileSobre.water ? 'mar' : 'fuera')}` : '')
        + (i.contrato.ok ? '' : ` · CONTRATO: ${i.contrato.faltan.join(', ')}`);
    }
    requestAnimationFrame(bucle);
  };
  requestAnimationFrame(bucle);

  // 6. window.__banco: lo que usan los guiones de captura y las páginas de cada agente.
  const banco = window.__banco = {
    vista, P, titulo, modulos: lista,
    get ctx() { return vista.ctx; },
    get w() { return w; },
    set w(nuevo) { w = nuevo; },
    get map() { return vista.map; },
    get listo() { return !!window.__v3d?.listo; },
    avanzar,
    // Mundo nuevo (otra semilla o paquete): sync con reset, como «Nueva partida».
    nuevoMundo({ semilla = 1, paquete = 'statu_quo', trimestres = 0 } = {}) {
      const S2 = STRATEGIES.find((s) => s.id === paquete) ?? STRATEGIES[0];
      w = createWorld({ seed: semilla, policy: { ...DEFAULT_POLICY, ...S2.policy, focus: {} }, fronteras: true });
      vista.sync(w, performance.now());
      avanzar(trimestres);
      return w;
    },
    capa: (k) => { vista.overlay = k ? overlayDe(w, k) : null; },
    region: (id) => { vista.selected = id ?? null; },
    enfocar: (v) => vista.enfocar(v),
    hora: (h) => { vista.hora = h; },
    info: () => vista.info(),
    // Comprobación de contrato de todos los módulos creados: { ok, faltan: [] }.
    contrato() {
      const faltan = [];
      for (const n of Object.keys(CONTRATO)) { const api = vista.servicios[n === 'materiales' ? 'materiales' : n]; if (api) faltan.push(...comprobarContrato(n, api)); }
      return { ok: !faltan.length, faltan, modulos: Object.keys(vista.servicios) };
    },
    // Cuadros por segundo reales contando requestAnimationFrame durante `ms`.
    fps: (ms = 3000) => new Promise((ok) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < ms) requestAnimationFrame(f); else ok(Math.round((n * 1000) / (performance.now() - t0))); }; requestAnimationFrame(f); }),
    pausar: () => { corre = false; },
    reanudar: () => { corre = true; },
  };
  return banco;
}
