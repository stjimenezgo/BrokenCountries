// Etiquetas (A6): una ficha HTML por región clavada a su capital, con la guía hasta el edificio, y la cifra real sobre cada
// columna de capa. Texto nítido a cualquier zoom: se coloca con transform entero en píxeles del dispositivo (nunca fraccionario).
// Dato → ficha: r.name, r.u (barra; > 13 % en --bad), r.firms; chips: Incendio (w.fireEvents con w.t − t < 1 en la región),
//   Epidemia (r.sick > 0,02), Crimen alto (r.crime > 1,15·r.crimeBase), Huelga (w.macro.strike > 0), Se muda al vecino (mudanzas del
//   último sync, en la región de origen), Default / Holdouts (w.debt.status, en Andina: la capital nacional).
// INV: las fichas leen cuadro.w cada cuadro (pocas cuentas), así «Negociar» o un cambio de política se nota sin esperar al sync.
// INV: solo se escribe el DOM de lo que cambia (firma por ficha); nada se reconstruye cada trimestre.
// INV: las fichas no reciben clics (pointer-events: none en css/v3d.css): regionEn(sx, sy) las resuelve y seleccion.js la usa.
// INV: nunca se solapan (resolución de choques por prioridad) y nunca salen de la zona segura (se pegan al borde).
// INV: ninguna ficha ni cifra corta un rectángulo del HUD (barra, dock, demanda, capas, zoom, panel de región, alertas, avisos):
//      se leen del DOM con caché de 160 ms (nunca cada cuadro) y entran como obstáculos fijos. La ficha se desplaza con su tallo (la guía)
//      al hueco libre más cercano; si el hueco queda lejos, usa la versión corta (nombre corto y cifra). Sin hueco: se esconde, no se solapa.
// INV: con una capa activa las cifras se colocan PRIMERO (van pegadas a su columna, desplazamiento ≤ 1,5 alto de rótulo) y las fichas ceden.
import * as THREE from 'three';
import { aMundo, clamp } from './comun.js';
import { NEIGHBOR } from '../../config.js';

const SVGNS = 'http://www.w3.org/2000/svg';
// Íconos de 16×16 (relleno currentColor). Propios y en el módulo: no dependen del sprite de la interfaz.
const ICONOS = {
  incendio: 'M8 1.2c.5 2.3 3.9 3.7 3.9 7.4A3.9 3.9 0 0 1 8 14.8 3.9 3.9 0 0 1 4.1 11c0-1.7.8-2.7 1.7-3.5.2 1.3.8 1.9 1.4 2.1C7 7.2 6.8 3.6 8 1.2z',
  epidemia: 'M6 2h4v4h4v4h-4v4H6v-4H2V6h4z',
  crimen: 'M3.5 12.6V8.4a4.5 4.5 0 0 1 9 0v4.2zM2 13.8h12v1.8H2zM7.2.8h1.6v2H7.2z',
  huelga: 'M3 1.5h1.7v13H3zM5.7 2.6h7.3L11 5.8 13 9H5.7z',
  muda: 'M1 4.2h8.2v7H1zM10.2 6.2h2.6l2.2 2.6v2.4h-4.8zM4.2 10.2a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM12 10.2a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4z',
  alerta: 'M8 1.4l7 12.6H1zM7.2 5.8v4h1.6v-4zM7.2 10.9v1.6h1.6v-1.6z',
};
const CHIPS = [   // orden de aparición = prioridad
  ['incendio', 'Incendio', 'incendio'], ['epidemia', 'Epidemia', 'epidemia'], ['crimen', 'Crimen alto', 'crimen'], ['huelga', 'Huelga', 'huelga'],
  ['muda', 'Se muda al vecino', 'muda'], ['default', 'Default', 'alerta'], ['holdouts', 'Holdouts', 'alerta'],
];
const corto = (nombre) => nombre.split(' (')[0].split(' y ')[0];

function elemento(tag, clase, texto) {
  const e = document.createElement(tag);
  if (clase) e.className = clase;
  if (texto != null) e.textContent = texto;
  return e;
}
function icono(clave) {
  const s = document.createElementNS(SVGNS, 'svg');
  s.setAttribute('viewBox', '0 0 16 16'); s.setAttribute('class', 'v3d-ic'); s.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS(SVGNS, 'path');
  p.setAttribute('d', ICONOS[clave]);
  if (clave === 'alerta') p.setAttribute('fill-rule', 'evenodd');
  s.appendChild(p);
  return s;
}
const nodoSvg = (tag, clase) => { const e = document.createElementNS(SVGNS, tag); if (clase) e.setAttribute('class', clase); return e; };

// La hoja css/v3d.css debe estar cargada: si la página no la enlaza (p. ej. páginas del banco), se enlaza desde aquí.
function asegurarHoja(contenedor, alCargar) {
  if (getComputedStyle(contenedor).getPropertyValue('--v3d-css').trim()) return null;
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = new URL('../../../css/v3d.css', import.meta.url).href;
  l.addEventListener('load', alCargar);
  document.head.appendChild(l);
  return l;
}

export function crearEtiquetas(ctx) {
  const { map, relieve, contenedor } = ctx;
  const ids = Object.keys(map.capitals);
  let sucio = true;                                     // hay que volver a medir las cajas
  const hoja = asegurarHoja(contenedor, () => { sucio = true; });
  document.fonts?.ready.then(() => { sucio = true; });

  const guias = nodoSvg('svg', 'v3d-guias');
  contenedor.appendChild(guias);
  const fichas = new Map();                             // id → ficha
  let elegir = null, ov = null, sel = null, hov = null, w = null, oc = null, muda = new Set(), compacta = false, duenos = null, oculta = null;
  const cifras = new Map();                             // id → elemento de cifra de capa

  for (const id of ids) {
    const el = elemento('div', 'v3d-ficha' + (id === 'vecino' ? ' vecino' : ''));
    el.dataset.region = id;
    const nom = elemento('div', 'v3d-nom'), n = elemento('span', 'v3d-n'), nc = elemento('span', 'v3d-nc'), uc = elemento('span', 'v3d-uc');
    nom.append(n, nc, uc);
    const due = elemento('span', 'v3d-dueno');
    due.hidden = true;
    const sub = elemento('div', 'v3d-sub'), barra = elemento('div', 'v3d-barra'), rel = document.createElement('i'), chips = elemento('div', 'v3d-chips');
    barra.appendChild(rel);
    el.append(due, nom, sub, barra, chips);
    contenedor.appendChild(el);
    const g = nodoSvg('g'), sombra = nodoSvg('line', 'g-sombra'), linea = nodoSvg('line', 'g-linea'), punto = nodoSvg('circle', 'g-punto');
    punto.setAttribute('r', '3.5');
    g.append(sombra, linea, punto);
    guias.appendChild(g);
    const c = map.capitals[id], pos = aMundo(c.i, c.j);
    fichas.set(id, {
      id, el, due, n, nc, uc, sub, barra, rel, chips, g, sombra, linea, punto, cap: c, x: pos.x, z: pos.z, yAnc: relieve.alturaLote(c) + 0.9, yBase: relieve.alturaLote(c),
      chip: new Map(), firma: '', guia: '', ancho: 0, alto: 0, anchoC: 0, altoC: 0, corta: false, px: NaN, py: NaN, rect: null, vista: false, ax: 0, ay: 0, bx: 0, by: 0, vis: '',
    });
  }

  // ------------------------------------------------------------ datos
  function chipsDe(r, ri, id) {
    const a = [];
    if (w.fireEvents.some((e) => e.region === ri && w.t - e.t < 1)) a.push('incendio');
    if (r.sick > 0.02) a.push('epidemia');
    if (r.crime > 1.15 * r.crimeBase) a.push('crimen');
    if (w.macro.strike > 0) a.push('huelga');
    if (muda.has(id)) a.push('muda');
    if (id === 'andina' && w.debt?.status === 'default') a.push('default');
    if (id === 'andina' && w.debt?.status === 'holdouts') a.push('holdouts');
    return a;
  }
  function chipEl(f, clave) {
    let e = f.chip.get(clave);
    if (!e) {
      const [, texto, ic] = CHIPS.find((c) => c[0] === clave);
      e = elemento('span', `v3d-chip c-${clave}`);
      e.append(icono(ic), elemento('span', null, texto));
      e.title = texto;
      f.chip.set(clave, e);
    }
    return e;
  }
  // Actualiza el DOM de una ficha solo si su firma cambió. Devuelve true si cambió el tamaño probable.
  function pintar(f) {
    const reg = w.regions.findIndex((x) => x.id === f.id), r = reg >= 0 ? w.regions[reg] : null;
    let nombre, cortoN, u = 0, sub, chips = [];
    if (r) {
      nombre = r.name.split(' (')[0]; cortoN = corto(r.name); u = r.u;
      const e = r.firms;
      sub = `<b>${Math.round(r.u * 100)} %</b> desempleo · <b>${e}</b> ${e === 1 ? 'empresa' : 'empresas'}`;
      chips = chipsDe(r, reg, f.id);
    } else {
      const k = w.relocated.length;
      nombre = cortoN = NEIGHBOR.name; u = null;
      sub = k ? `<b>${k}</b> ${k === 1 ? 'empresa que se fue' : 'empresas que se fueron'}` : 'sin empresas que se fueron';
    }
    const ucTexto = u == null ? '' : ` ${Math.round(u * 100)} %`;
    const d = duenos?.[f.id];
    const firma = `${d ? `${d.nombre}${d.preside}` : ''}|${nombre}|${cortoN}|${ucTexto}|${sub}|${u == null ? '' : Math.round(u * 1000)}|${chips.join(',')}`;
    if (firma === f.firma) return;
    f.firma = firma; sucio = true;
    f.due.hidden = !d;
    if (d) { f.due.textContent = d.preside ? `${d.nombre} · presidencia` : d.nombre; f.due.style.setProperty('--j', d.color); }
    f.n.textContent = nombre; f.nc.textContent = cortoN; f.uc.textContent = ucTexto; f.sub.innerHTML = sub;
    if (u == null) f.barra.style.display = 'none';
    else {
      f.barra.style.display = '';
      f.rel.style.width = `${clamp(u / 0.3) * 100}%`;
      f.barra.className = 'v3d-barra' + (u > 0.13 ? ' alta' : u > 0.09 ? ' med' : '');
    }
    f.chips.replaceChildren(...chips.map((c) => chipEl(f, c)));
  }

  // Techo del edificio más alto junto a la capital: la ficha cuelga encima y la guía baja hasta él.
  function recalcularAnclas() {
    const ed = ctx.servicios.edificios;
    for (const f of fichas.values()) {
      let top = relieve.alturaLote(f.cap) + 0.35;
      if (oc && ed?.anclaDe) {
        for (const [id, s] of oc.slots) {
          if (Math.hypot(s.tile.i - f.cap.i, s.tile.j - f.cap.j) > 1.6) continue;
          const a = ed.anclaDe(id);
          if (a && isFinite(a.y + a.alto)) top = Math.max(top, a.y + a.alto);
        }
      }
      f.yAnc = top + 0.12;
    }
  }

  // ------------------------------------------------------------ obstáculos del HUD
  // Rectángulos (px del lienzo) de lo que cuelga sobre el mapa. Caché de 160 ms: leer el DOM fuerza el diseño de la página.
  // TRAMPA: game.js mide el panel de región una sola vez, a mitad de su animación de entrada: por eso se lee aquí del DOM, no de camara.panelRegion.
  const OBST = ['.g-top', '.g-tools', '#g-ticker', '.g-demand', '.g-layers', '.g-zoom', '#g-region', '#g-alerts > *', '#g-toasts > *', '#mesa-lado', '#mesa-panel', '#toque-lado', '#toque-obras'];
  let hud = [], hudT = -Infinity, hudAncho = 0, hudAlto = 0;
  function medirHud(W, H) {
    const ahora = performance.now();
    if (ahora - hudT < 160 && W === hudAncho && H === hudAlto) return hud;
    hudT = ahora; hudAncho = W; hudAlto = H;
    const o = contenedor.getBoundingClientRect(), out = [];
    for (const sel of OBST) {
      for (const e of document.querySelectorAll(sel)) {
        if (e.closest('[hidden]') || contenedor.contains(e)) continue;
        const r = e.getBoundingClientRect();
        if (r.width < 4 || r.height < 4) continue;
        const x0 = r.left - o.left, y0 = r.top - o.top, x1 = r.right - o.left, y1 = r.bottom - o.top;
        if (x1 <= 0 || y1 <= 0 || x0 >= W || y0 >= H) continue;
        out.push({ x0, y0, x1, y1, hud: true });
      }
    }
    hud = out;
    return hud;
  }

  // ------------------------------------------------------------ colocación
  const v = new THREE.Vector3();
  const colocadas = [];                                  // obstáculos de este cuadro: HUD, cifras, lotes de capitales y fichas ya puestas
  let ultimoAncho = 0, ultimoAlto = 0, dprRed = 1, pata = 14;
  const SEP_HUD = 6;

  function medir() {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    pata = Math.round(rem * 0.9);
    for (const f of fichas.values()) {
      const antes = f.el.classList.contains('corta');
      f.el.classList.remove('corta'); f.ancho = f.el.offsetWidth; f.alto = f.el.offsetHeight;
      f.el.classList.add('corta'); f.anchoC = f.el.offsetWidth; f.altoC = f.el.offsetHeight;
      f.el.classList.toggle('corta', antes);
    }
    for (const e of cifras.values()) { e.ancho = e.el.offsetWidth; e.alto = e.el.offsetHeight; }
    sucio = false;
  }
  const choca = (r, o, sep) => r.x0 < o.x1 + sep && r.x1 > o.x0 - sep && r.y0 < o.y1 + sep && r.y1 > o.y0 - sep;
  // Busca el hueco libre MÁS CERCANO a (x0, y0) para una caja a × h dentro de L. Devuelve { r, costo } o null (no cabe en ningún lado).
  // `propio` = id de la ficha: su propio lote no es obstáculo (la ficha cuelga encima de él) pero cuesta cubrirlo, y más cubrir su ancla
  // (el punto (ax, ay)): así el desplazamiento prefiere dejar a la vista el edificio y su tallo.
  // Candidatos: la posición ideal, pegada a cada obstáculo por sus cuatro lados y alineada a sus bordes, y, si ninguna sirve, una rejilla de 14 px.
  function buscar(x0, y0, a, h, L, sep, propio = null, ax = null, ay = null) {
    const mk = (x, y) => { x = clamp(x, L.x0, Math.max(L.x0, L.x1 - a)); y = clamp(y, L.y0, Math.max(L.y0, L.y1 - h)); return { x0: x, y0: y, x1: x + a, y1: y + h }; };
    const sepDe = (o) => (o.lote != null ? 0 : o.hud ? SEP_HUD : sep);
    const libre = (c) => { for (const o of colocadas) if (!(o.lote != null && o.lote === propio) && choca(c, o, sepDe(o))) return false; return true; };
    const lote = propio != null ? colocadas.find((o) => o.lote === propio) : null;
    const costo = (c) => {
      let d = Math.abs(c.x0 - x0) + Math.abs(c.y0 - y0);
      if (ax != null && ax >= c.x0 - 6 && ax <= c.x1 + 6 && ay >= c.y0 - 6 && ay <= c.y1 + 6) d += 90;
      else if (lote && choca(c, lote, 0)) d += 40;
      return d;
    };
    const lista = [mk(x0, y0)];
    for (const o of colocadas) {
      if (o.lote != null && o.lote === propio) continue;
      const g = sepDe(o);
      for (const x of [x0, o.x0 - g - a, o.x1 + g, o.x0, o.x1 - a]) for (const y of [y0, o.y0 - g - h, o.y1 + g, o.y0, o.y1 - h]) lista.push(mk(x, y));
    }
    let mejor = null, mejorC = Infinity;
    for (const c of lista) { const k = costo(c); if (k < mejorC && libre(c)) { mejor = c; mejorC = k; } }
    if (mejor) return { r: mejor, costo: mejorC };
    for (let y = L.y0; y <= L.y1 - h + 0.5; y += 14) for (let x = L.x0; x <= L.x1 - a + 0.5; x += 14) {
      const c = mk(x, y), k = costo(c);
      if (k < mejorC && libre(c)) { mejor = c; mejorC = k; }
    }
    return mejor ? { r: mejor, costo: mejorC } : null;
  }
  const redondeo = (x) => Math.round(x * dprRed) / dprRed;

  function poner(el, x, y, estado) {
    const rx = redondeo(x), ry = redondeo(y);
    if (estado.px !== rx || estado.py !== ry) { el.style.transform = `translate(${rx}px,${ry}px)`; estado.px = rx; estado.py = ry; }
  }
  const mostrar = (el, estado, si) => { const t = si ? 'visible' : 'hidden'; if (estado.vis !== t) { el.style.visibility = t; estado.vis = t; } };
  // Tallo: del borde de la caja más cercano al ancla (con 10 px de margen en las esquinas) hasta el ancla. `est` = { g, sombra, linea, punto, guia }.
  function tallo(est, r, ax, ay, hay) {
    if (!hay) { if (est.g.style.display !== 'none') est.g.style.display = 'none'; return; }
    let x1, y1;
    if (ay < r.y0) { x1 = clamp(ax, r.x0 + 10, r.x1 - 10); y1 = r.y0 - 1; }
    else if (ay > r.y1) { x1 = clamp(ax, r.x0 + 10, r.x1 - 10); y1 = r.y1 + 1; }
    else { x1 = ax < r.x0 ? r.x0 - 1 : r.x1 + 1; y1 = clamp(ay, r.y0 + 6, r.y1 - 6); }
    if (est.g.style.display === 'none') est.g.style.display = '';
    const k = `${x1.toFixed(1)}|${y1.toFixed(1)}|${ax.toFixed(1)}|${ay.toFixed(1)}`;
    if (k === est.guia) return;
    est.guia = k;
    for (const l of [est.sombra, est.linea]) { l.setAttribute('x1', x1.toFixed(1)); l.setAttribute('y1', y1.toFixed(1)); l.setAttribute('x2', ax.toFixed(1)); l.setAttribute('y2', ay.toFixed(1)); }
    est.punto.setAttribute('cx', ax.toFixed(1)); est.punto.setAttribute('cy', ay.toFixed(1));
  }

  function crearCifra(id) {
    const el = elemento('div', 'v3d-cifra'), sw = document.createElement('i'), b = elemento('b');
    el.append(sw, b);
    contenedor.appendChild(el);
    const g = nodoSvg('g'), sombra = nodoSvg('line', 'g-sombra'), linea = nodoSvg('line', 'g-linea'), punto = nodoSvg('circle', 'g-punto');
    punto.setAttribute('r', '2.5');
    g.append(sombra, linea, punto); g.style.display = 'none';
    guias.appendChild(g);
    const e = { id, el, sw, b, texto: null, ancho: 0, alto: 0, px: NaN, py: NaN, vis: '', rect: null, color: '', g, sombra, linea, punto, guia: '' };
    cifras.set(id, e);
    sucio = true;
    return e;
  }

  const api = {
    aplicar(c) {
      w = c.w; oc = c.oc ?? oc;
      muda = new Set((c.mudanzas ?? []).map((m) => m.region));
      recalcularAnclas();
    },
    ponerCapa(o) {
      ov = o;
      contenedor.classList.toggle('con-capa', !!o);
      sucio = true;
    },
    ponerSeleccion(id) {
      sel = id ?? null;
      ctx.servicios.seleccion?.ponerSeleccion?.(sel);          // vista3d.js no lo avisa a seleccion: el contorno oro cuelga de aquí
      for (const [k, f] of fichas) { f.el.classList.toggle('sel', k === sel); f.g.classList.toggle('sel', k === sel); f.el.style.zIndex = k === sel ? 2 : ''; }
    },
    ponerHover(id) {
      hov = id ?? null;
      for (const [k, f] of fichas) f.el.classList.toggle('hov', k === hov);
    },
    // Ficha bajo el píxel (px del canvas) o null. Las fichas no reciben eventos del DOM: seleccion.js llama aquí.
    regionEn(sx, sy) {
      for (let i = colocadas.length - 1; i >= 0; i--) {
        const r = colocadas[i];
        if (r.ficha && sx >= r.x0 - 1 && sx <= r.x1 + 1 && sy >= r.y0 - 1 && sy <= r.y1 + 1) return r.ficha;
      }
      return null;
    },
    colocar(cuadro) {
      const W = cuadro.ancho, H = cuadro.alto, cw = cuadro.w ?? w;
      if (!cw || !W || !H) return;
      if (cw !== w) { w = cw; }
      const dpr = window.devicePixelRatio || 1;
      if (dpr !== dprRed) { dprRed = dpr; sucio = true; for (const f of fichas.values()) f.px = f.py = NaN; for (const e of cifras.values()) e.px = e.py = NaN; }
      const comp = W < 760 || H < 500;   // angosto, o un teléfono acostado
      if (comp !== compacta || W !== ultimoAncho || H !== ultimoAlto) {
        if (comp !== compacta) { compacta = comp; contenedor.classList.toggle('compacta', comp); }
        ultimoAncho = W; ultimoAlto = H; sucio = true;
      }
      for (const f of fichas.values()) pintar(f);
      // Cifras: crear las que faltan y fijar texto y color (solo si cambian).
      const lista = ctx.servicios.capas?.cifras?.() ?? [];
      for (const c of lista) {
        const e = cifras.get(c.id) ?? crearCifra(c.id);
        if (e.texto !== c.texto) { e.b.textContent = c.texto; e.texto = c.texto; sucio = true; }
        if (e.color !== c.color) { e.el.style.setProperty('--k', c.color); e.color = c.color; }
      }
      // TRAMPA: por dentro de un barrio toque.css esconde esta capa (display: none) y todo mide cero. Medir ahí dejaba las fichas corridas, encimadas y sin clic al salir.
      if (sucio && contenedor.getClientRects().length) medir();
      // En el título y en las elecciones (modo fondo) la escena orbita sin datos encima: las fichas se esconden.
      if (ctx.servicios.camara?.modo === 'fondo') {
        colocadas.length = 0;
        for (const f of fichas.values()) { mostrar(f.el, f, false); f.g.style.display = 'none'; }
        for (const e of cifras.values()) { mostrar(e.el, e, false); e.g.style.display = 'none'; }
        return;
      }

      const cam = ctx.camara, z = cuadro.zona ?? { top: 0, right: 0, bottom: 0, left: 0 };
      const panel = ctx.servicios.camara?.panelRegion, m = 8;
      const L = { x0: z.left + m, x1: W - Math.max(z.right, panel ? W - panel.left : 0) - m, y0: z.top + m, y1: H - z.bottom - m };
      if (L.x1 - L.x0 < 60 || L.y1 - L.y0 < 60) { L.x0 = m; L.x1 = W - m; L.y0 = m; L.y1 = H - m; }
      const sep = Math.round(pata * 0.3) || 4;
      colocadas.length = 0;
      for (const h of medirHud(W, H)) colocadas.push(h);
      const pxU = H / (2 * Math.tan((cam.fov * Math.PI) / 360) * (ctx.servicios.camara?.distancia || 40));   // px por unidad de mundo en el objetivo

      // 1. cifras de capa: encima del tope de su columna, con prioridad (van pegadas a ella). Solo ceden ante el HUD y entre sí.
      const activas = new Set();
      for (const c of lista) {
        const e = cifras.get(c.id); activas.add(c.id);
        v.set(c.x, c.y, c.z).project(cam);
        const ax = ((v.x + 1) / 2) * W, ay = ((1 - v.y) / 2) * H;
        if (!c.texto || !(v.z < 1 && v.z > -1) || ax < -e.ancho || ax > W + e.ancho || ay < -e.alto || ay > H + e.alto) { mostrar(e.el, e, false); e.g.style.display = 'none'; continue; }
        const x0 = ax - e.ancho / 2, y0 = ay - e.alto - Math.round(pata * 0.35);
        const b = buscar(x0, y0, e.ancho, e.alto, L, sep);
        if (!b) { mostrar(e.el, e, false); e.g.style.display = 'none'; continue; }
        const r = b.r;
        colocadas.push(r);
        poner(e.el, r.x0, r.y0, e); mostrar(e.el, e, true);
        tallo(e, r, ax, ay, Math.hypot(r.x0 - x0, r.y0 - y0) > 3);       // tallo a la columna solo si la cifra se corrió
        // La columna misma es obstáculo de las fichas (de la base a la tapa): una ficha encima la tapaba.
        v.set(c.x, c.y - c.h - 0.11, c.z).project(cam);
        const by = ((1 - v.y) / 2) * H, rc = 0.42 * pxU;
        if (by > ay) colocadas.push({ x0: ax - rc, x1: ax + rc, y0: ay, y1: by });
      }
      for (const [k, e] of cifras) if (!activas.has(k)) { mostrar(e.el, e, false); e.g.style.display = 'none'; }

      // 2. fichas: proyectar y ordenar (la elegida, luego las nacionales de adelante hacia atrás, el vecino al final).
      const orden = [];
      for (const f of fichas.values()) {
        v.set(f.x, f.yAnc, f.z).project(cam);
        f.vista = v.z < 1 && v.z > -1 && f.id !== oculta;
        f.ax = ((v.x + 1) / 2) * W; f.ay = ((1 - v.y) / 2) * H;
        v.set(f.x, f.yBase, f.z).project(cam);
        f.bx = ((v.x + 1) / 2) * W; f.by = ((1 - v.y) / 2) * H;       // pie del lote en pantalla (el edificio va entre el ancla y el pie)
        if (f.vista) orden.push(f);
      }
      orden.sort((a, b) => (b.id === sel) - (a.id === sel) || (a.id === 'vecino') - (b.id === 'vecino') || b.ay - a.ay);
      const rl = clamp(0.5 * pxU, 8, 40);
      // Los lotes de TODAS las capitales visibles son obstáculos de las demás: ninguna ficha tapa el edificio de otra región
      // (si no, un clic sobre un edificio elegiría la región equivocada).
      // TRAMPA: con cabeceo bajo (panorama 17°) el techo queda muy por encima del pie: el obstáculo cubre todo el edificio, no solo el ancla.
      for (const f of orden) colocadas.push({ lote: f.id, x0: Math.min(f.ax, f.bx) - rl, x1: Math.max(f.ax, f.bx) + rl, y0: f.ay - 0.35 * rl, y1: Math.max(f.ay + 1.1 * rl, f.by + 0.5 * rl) });
      for (const f of fichas.values()) if (!f.vista) { mostrar(f.el, f, false); f.g.style.display = 'none'; }
      for (const f of orden) {
        // Si el ancla cae fuera del lienzo no hay ficha.
        const dentroPantalla = f.ax > -0.02 * W && f.ax < 1.02 * W && f.ay > -0.02 * H && f.ay < 1.02 * H;
        if (!dentroPantalla) { mostrar(f.el, f, false); f.g.style.display = 'none'; continue; }
        const lim = Math.max(120, 2.2 * f.alto);
        const intentar = (c) => { const a = c ? f.anchoC : f.ancho, h = c ? f.altoC : f.alto; return buscar(f.ax - a / 2, f.ay - pata - h, a, h, L, sep, f.id, f.ax, f.ay); };
        let corta = false, b = intentar(false);
        if (!compacta && (!b || b.costo > lim)) {      // el hueco queda lejos o no hay: se prueba la versión corta y gana la que menos se desplaza
          const bc = intentar(true);
          if (bc && (!b || bc.costo < b.costo - 30)) { b = bc; corta = true; }
        }
        if (!b) { mostrar(f.el, f, false); f.g.style.display = 'none'; continue; }       // sin hueco: se esconde, nunca se solapa
        if (corta !== f.corta) { f.corta = corta; f.el.classList.toggle('corta', corta); }
        const r = b.r;
        r.ficha = f.id; f.rect = r;
        colocadas.push(r);
        poner(f.el, r.x0, r.y0, f); mostrar(f.el, f, true);
        tallo(f, r, f.ax, f.ay, !(f.ax >= r.x0 && f.ax <= r.x1 && f.ay >= r.y0 && f.ay <= r.y1));
      }
    },
    alElegir(fn) { elegir = fn; },
    // { region: { nombre, color, preside } } o null: la mesa dice quién gobierna cada región.
    // En el terreno, la ficha de la región que se juega tapaba baldosas y se quedaba con sus clics.
    ocultar(id) { oculta = id; },
    ponerDuenos(d) { duenos = d; if (w) for (const f of fichas.values()) pintar(f); },
    dispose() {
      for (const f of fichas.values()) f.el.remove();
      for (const e of cifras.values()) e.el.remove();
      fichas.clear(); cifras.clear(); colocadas.length = 0;
      guias.remove(); hoja?.remove();
      contenedor.classList.remove('con-capa', 'compacta');
      elegir = null;
    },
  };
  // El clic en la ficha llega por el canvas (seleccion.regionEn); alElegir queda por contrato y por si una ficha recibe el evento.
  for (const [id, f] of fichas) f.el.addEventListener('click', (e) => { e.stopPropagation(); elegir?.(id); });
  ctx.servicios.etiquetas = api;
  return api;
}
