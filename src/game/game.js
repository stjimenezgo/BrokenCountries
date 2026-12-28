// Controlador del juego: une el motor (model.js) con la vista del mapa (3D o clásica) y la interfaz de consola.
import { setPolicy } from '../model.js';
import { LEVERS, TOGGLES, SECTORS, SECTOR_KEYS, LENDER_TYPES, REGIONS, BORDERS, NEIGHBOR, P } from '../config.js';
import { STRATEGIES } from '../experiments.js';
import { MODOS, abrirLibreta, dar, guardada, mundoDe, paquete, retomar, sinDecisiones } from '../partida.js';
import { crearVista, preferenciaVista } from './vista.js';
import { VistaEnEspera } from './espera.js';
import { leerPrueba } from './escenas.js';
import { advise } from './advisors.js';
import { crearControl, formulario, leerFormulario } from '../mesa/mesa.js';
import { crearTerreno } from '../toque/toque.js';
import { filasPais, pintarComercio } from './comercio.js';
import { alternarAcuerdo, vendeRegion } from '../comercio.js';
import { comparar, enFrase } from './comparar.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
// Formato es-CO: coma decimal, punto de miles, signo menos real (U+2212) y espacio duro antes de «%».
const num = (x, d = 0) => {
  const s = x.toLocaleString('es-CO', { maximumFractionDigits: d, minimumFractionDigits: d });
  return /^-0([,.]0*)?$/.test(s) ? s.slice(1) : s.replace('-', '−');
};
const pct = (x, d = 1) => (x == null || !isFinite(x) ? '–' : `${num(x * 100, d)}\u00a0%`);
const lever = (k) => LEVERS.find((l) => l.key === k);
const fmtLever = (l, v) => (l.unit === 'pct' ? pct(v, 0) : l.unit === 'pib' ? pct(v, 2) : l.unit === 'x' ? `${num(v, 2)}×` : num(v, 2));

// Milisegundos por trimestre: lento para que alcance a leer las señales de los asesores y a decidir (un año en Tortuga = 4 min 40 s).
const SPEED_MS = { 1: 70000, 2: 35000, 3: 12000 };
const G = { w: null, speed: 0, resume: 2, last: 0, frac: 0, overlay: null, selected: null, chart: null, picks: new Set(['u', 'poverty', 'debtGDP', 'approval']), seenEvents: 0, flows: {}, advice: [], adviceLevel: {}, saidAt: {}, pauseOnRed: true, refs: [], ideology: '', preset: 'statu_quo', shownElection: new Set() };

// GANCHO 1 (INV): la vista la elige vista.js (3D con respaldo 2D). La clásica y las partidas de prueba se esperan aquí; el juego normal arranca con una
// vista en espera y traerVista pone la 3D cuando su primer cuadro ya está listo.
// INV: antes de todo se deja pintar la página. Armar la partida toma medio segundo en un celular y retrasaba la foto, que ya estaba lista.
// TRAMPA: un requestAnimationFrame no alcanza: corre antes de pintar. Una pestaña de fondo no pinta: no se espera; el tope es para un navegador que no avise.
if (window.__arranque?.foto && !document.hidden) await new Promise((f) => { new PerformanceObserver(f).observe({ type: 'paint', buffered: true }); setTimeout(f, 2000); });
const prueba = leerPrueba(location.search);   // null en el juego normal; con ?escena, ?semilla o ?trimestres corre una partida de prueba
let iso = prueba || preferenciaVista() === '2d' ? await crearVista($('#iso'), prueba) : new VistaEnEspera($('#iso'));
if (iso instanceof VistaEnEspera) document.body.classList.add('vista-3d');
let llegada = Promise.resolve();   // relevos de vista en curso: uno a la vez

// ------------------------------------------------------------ ayudas de la interfaz

const ICONOS = 'recursos/iconos.svg';
const ic = (n, cls = 'ic') => `<svg ${cls ? `class="${cls}" ` : ''}aria-hidden="true"><use href="${ICONOS}#i-${n}"/></svg>`;
const ICONO_SECTOR = { agro: 'agro', manufactura: 'empresas', tecnologia: 'chip', servicios: 'tienda', mineria: 'mineria' };
const ICONO_ASESOR = { hacienda: 'hacienda', credito: 'deuda', banco: 'banco', trabajo: 'trabajo', seguridad: 'seguridad', salud: 'salud', empresas: 'empresas', politica: 'politica' };   // advisors.js trae emoji: aquí se cambian por íconos
const ICONO_NOTICIA = { crisis: 'crisis', social: 'sirena', politica: 'politica', empresas: 'empresas', deuda: 'deuda', externo: 'globo', fiscal: 'recibo' };
const TIPO_NOTICIA = { crisis: 'Crisis', social: 'Social', politica: 'Política', empresas: 'Empresas', deuda: 'Deuda', externo: 'Externo', fiscal: 'Fiscal' };
const NIVEL_ICONO = ['ok', 'atencion', 'alarma'];
const NIVEL_TXT = ['Tranquilo', 'Atención', 'Alarma'];
const RATING_ORDER = ['A-', 'BBB', 'BB+', 'BB-', 'B', 'CCC', 'CC', 'D'];   // igual que model.js: mayor índice, peor nota
const movil = () => matchMedia('(max-width: 760px), (max-height: 500px)').matches;   // INV: la misma condición de los @media de css/: angosto, o un teléfono acostado

// INV (nodos estables): refresh, renderDemand, renderAlerts y renderRegion crean sus nodos una sola vez y después solo cambian
// texto, clases y estilo. setText reutiliza el nodo de texto (así un MutationObserver no ve nodos reemplazados).
function setText(el, s) {
  const t = el.firstChild;
  if (t && t.nodeType === 3 && !t.nextSibling) { if (t.data !== s) t.data = s; }
  else if (el.textContent !== s) el.textContent = s;
}
function setIcon(svg, nombre) {
  const u = svg.firstElementChild, h = `${ICONOS}#i-${nombre}`;
  if (u.getAttribute('href') !== h) u.setAttribute('href', h);
}
function destello(el) { el.classList.remove('cambia'); void el.offsetWidth; el.classList.add('cambia'); }
function pintarSlider(input) {
  const p = ((+input.value - +input.min) / (+input.max - +input.min)) * 100;
  input.style.setProperty('--p', `${Math.max(0, Math.min(100, p)).toFixed(1)}%`);
}
function posSlider(input, v) { return `${Math.max(0, Math.min(100, ((v - +input.min) / (+input.max - +input.min)) * 100)).toFixed(1)}%`; }
const H = { stats: {}, demand: {}, alerts: new Map(), reg: null, adv: new Map(), bud: null, laws: null, debt: null };

// ------------------------------------------------------------ partida

// `mundo`: el de la mesa, que ya viene creado con sus reglas (mesa.js). Sin él, partida de una persona o del terreno. `vuelta`: la partida guardada que se retoma (partida.js).
function newGame({ seed = 1, preset = 'statu_quo', ideology = '', modo = 'una', mundo = null, vuelta = null } = {}) {
  const S = paquete(preset);
  if (!mundo) mesa.terminar();
  terreno.terminar();
  G.sinEmpezar = false;
  G.partida = vuelta ?? { modo, w: mundo ?? mundoDe({ modo, seed, preset }), M: mesa.M, map: iso.map };
  G.libreta = null;   // la abre quien empieza a jugar (anotarDesde): el país de fondo de la portada y las partidas de prueba no se guardan
  G.w = G.partida.w;
  G.base = vuelta?.base ?? { ...G.w.policy };
  G.ideology = ideology;
  G.preset = preset;
  G.seenEvents = G.w.events.length;
  G.flows = Object.fromEntries(SECTOR_KEYS.map((k) => [k, (vuelta?.flujos ?? []).slice(-6).map((x) => x[k])]));
  G.shownElection.clear();
  iso.selected = G.selected = null;
  G.advice = advise(G.w);
  G.adviceLevel = Object.fromEntries(G.advice.map((a) => [a.id, a.level]));
  G.saidAt = {};
  $('#g-toasts').replaceChildren();
  for (const s of Object.values(H.stats)) s.ultimo = null;   // la primera cifra de la partida no destella
  if (vuelta) iso.oc?.continuar(vuelta.oc);   // cada negocio, en la baldosa donde estaba
  iso.sync(G.w);
  iso.fit();
  refresh();
  G.last = performance.now();
  G.frac = 0;
  qbarSync(0);
  setTicker([vuelta ? 'Sigues tu partida donde la dejaste.' : mundo ? 'Comienza la partida de la mesa.' : `Comienza tu gobierno con el paquete «${S.name}». Elige Normal (o pulsa Espacio) para que corra el tiempo.`]);
}

// Todo lo que cambia el país pasa por aquí (menos lo que se escribe en w.policy): queda anotado y la partida se guarda sola.
function jugar(...paso) {
  const r = G.libreta ? G.libreta.jugar(...paso) : dar(G.partida, paso);
  guardarPartida();
  return r;
}
function guardarPartida() {
  if (!G.libreta) return;
  const pudo = G.libreta.guardar(mesa.pantalla);
  // Después de las noticias del trimestre: en el mazo solo se lee entero el último aviso.
  if (!pudo && !G.sinGuardar) setTimeout(() => toast({ kind: 'info', text: 'Este navegador no deja guardar la partida: si cierras la página, se pierde.' }));
  G.sinGuardar = !pudo;
}
function anotarDesde(inicio, pasos) { G.libreta = prueba ? null : abrirLibreta(G.partida, inicio, pasos); }

// GANCHO 2 (INV): tick(now) pasa el reloj de animación a iso.sync(w, now) (ocupacion.js mide born y dying con él).
// `paso`: en la mesa, el trimestre lo corren sus reglas, que llaman al mismo step.
function tick(now = performance.now(), paso = null) {
  const w = G.w;
  if (paso) paso(); else if (terreno.activa) terreno.paso(); else jugar('trimestre');
  for (const k of SECTOR_KEYS) {
    const s = w.sectors[k];
    G.flows[k].push(s.entries - s.exits - s.relocs);
    if (G.flows[k].length > 6) G.flows[k].shift();
  }
  iso.sync(w, now);
  const fresh = w.events.slice(G.seenEvents);
  G.seenEvents = w.events.length;
  qbarSync(0);
  if (G.silencio) {
    // Avance de prueba: sin avisos ni habla de asesores, pero los niveles quedan al día para el último trimestre.
    G.advice = advise(w);
    for (const a of G.advice) G.adviceLevel[a.id] = a.level;
    refresh();
    return;
  }
  handleEvents(fresh);
  if (terreno.activa) { if (terreno.alPasar()) setSpeed(0); G.advice = advise(w); refresh(); checkElection(); return; }   // los asesores se consultan, pero no interrumpen
  if (mesa.activa) { refresh(); return; }   // la mesa tiene sus propias elecciones y no usa asesores que pausan
  updateAdvice();
  refresh();
  checkElection();
}

// GANCHO 3 (INV): avanzar(T) corre T trimestres con nowBase − (T − k)·12000 como reloj, así el último sync cae en «ahora»
// y los anteriores quedan en el pasado (los edificios ya nacidos). Silencia avisos y asesores salvo en el último trimestre.
function avanzar(T) {
  const nowBase = performance.now();
  G.mudo = true;   // las cifras no destellan mientras se adelanta la partida (si no, la captura nace con el destello encendido)
  for (let k = 1; k <= T; k++) {
    G.silencio = k < T;
    tick(nowBase - (T - k) * 12000);
  }
  G.silencio = false;
  G.mudo = false;
}

function loop(now) {
  if (G.speed > 0 && now - G.last > SPEED_MS[G.speed]) { G.last = now; tick(); }
  iso.draw(now);
  terreno.cuadro(now);
  requestAnimationFrame(loop);
}

// INV: el tiempo en pausa no cuenta. G.frac guarda la fracción ya corrida del trimestre y G.last se recoloca al seguir; sin eso,
// cada pausa (y cada cierre del presupuesto) cumplía el trimestre de golpe. Cambiar de velocidad también conserva la fracción.
function setSpeed(s) {
  if (mesa.activa) s = 0;   // en la mesa el tiempo lo corre mesa.js
  const now = performance.now();
  if (G.speed > 0) G.frac = Math.min(1, Math.max(0, (now - G.last) / SPEED_MS[G.speed]));
  G.speed = s;
  if (s > 0) { G.resume = s; G.last = now - G.frac * SPEED_MS[s]; }
  for (const b of $$('.g-speed button')) b.classList.toggle('on', +b.dataset.speed === s);
  document.body.classList.toggle('en-pausa', s === 0);
  if (s > 0) qbarSync(G.frac);
}

// Barra de avance del trimestre: la animación CSS dura lo que el trimestre y arranca en la fracción ya transcurrida.
// Se pausa sola con body.en-pausa. INV: las longhands (no el atajo `animation`), para no pisar animation-play-state del CSS.
function qbarSync(frac) {
  const i = $('.g-qbar i');
  if (!i) return;
  const ms = SPEED_MS[G.speed || G.resume];
  i.style.animation = 'none';
  void i.offsetWidth;
  i.style.animation = '';
  i.style.animationDuration = `${ms}ms`;
  i.style.animationDelay = `${-frac * ms}ms`;
}

// ------------------------------------------------------------ HUD: las 9 cifras

// piso = oscilación mínima que ocupa la mini-línea (para que ruido diminuto no parezca una montaña); rel = piso relativo a la media.
const STATS = [
  { k: 'gdp', v: (h) => `${num(h.gdp)} bill.`, x: (h) => h.gdp, piso: 0.03, rel: true },
  { k: 'growth', v: (h) => pct(h.growth), x: (h) => h.growth, piso: 0.01, est: (h) => (h.growth < 0 ? 'bad' : h.growth > 0.03 ? 'good' : '') },
  { k: 'u', v: (h) => pct(h.u), x: (h) => h.u, piso: 0.01, est: (h) => (h.u > 0.13 ? 'bad' : '') },
  { k: 'inflation', v: (h) => pct(h.inflation), x: (h) => h.inflation, piso: 0.01, est: (h) => (h.inflation > 0.08 ? 'bad' : '') },
  { k: 'poverty', v: (h) => pct(h.poverty, 0), x: (h) => h.poverty, piso: 0.02, est: (h) => (h.poverty > 0.38 ? 'bad' : '') },
  { k: 'debtGDP', v: (h) => pct(h.debtGDP, 0), x: (h) => h.debtGDP, piso: 0.05, est: (h) => (h.debtGDP > 0.7 ? 'bad' : '') },
  { k: 'rating', v: (h) => h.rating, x: (h) => -Math.max(0, RATING_ORDER.indexOf(h.rating)), piso: 3, est: (h) => (['CCC', 'CC', 'D'].includes(h.rating) ? 'bad' : ['B', 'BB-'].includes(h.rating) ? 'warn' : 'good') },
  { k: 'approval', v: (h) => pct(h.approval, 0), x: (h) => h.approval, piso: 0.05, est: (h) => (h.approval < 0.4 ? 'bad' : 'good') },
];
const ESTADO_ICONO = { good: ['ok', 'bien'], warn: ['atencion', 'atención'], bad: ['alarma', 'alarma'] };

function construirHUD() {
  for (const el of $$('#g-stats .stat')) {
    const k = el.dataset.k;
    H.stats[k] = { el, v: el.querySelector('.v'), st: el.querySelector('.st'), poly: el.querySelector('.spark polyline'), pips: el.querySelector('.pips'), ultimo: null, txt: '' };
  }
  // Mandato en trimestres: una <i> por trimestre entre elecciones.
  H.stats.election.pips.innerHTML = '<i></i>'.repeat(P.electionEvery);
  H.stats.election.pipEls = [...H.stats.election.pips.children];
  // Demanda de empresas: cinco filas creadas una vez.
  $('#g-demand').innerHTML = SECTOR_KEYS.map((k) => {
    const S = SECTORS[k];
    return `<div class="dem-row" data-sec="${k}" style="--c:${S.color}" title="Empresas que entran menos las que quiebran o se van (últimos 6 trimestres)"><span class="dn">${ic(ICONO_SECTOR[k] ?? 'empresas', '')}${S.name.split(' ')[0]}</span><div class="dem-bar"><i></i></div><b class="dv"></b></div>`;
  }).join('');
  for (const row of $$('#g-demand .dem-row')) H.demand[row.dataset.sec] = { bar: row.querySelector('.dem-bar i'), dv: row.querySelector('.dv') };
  construirPresupuesto();
  construirLeyes();
  construirDeuda();
}

// Mini-línea: últimos 12 trimestres con escala vertical propia (la serie ocupa la altura salvo oscilaciones diminutas).
function puntosSpark(vals, piso, rel) {
  const n = vals.length;
  if (n < 2) return '0,10 64,10';
  let lo = Math.min(...vals), hi = Math.max(...vals);
  const span = Math.max(hi - lo, rel ? piso * Math.abs((hi + lo) / 2) : piso);
  const c = (hi + lo) / 2;
  lo = c - span / 2;
  return vals.map((v, i) => `${((i / (n - 1)) * 64).toFixed(1)},${(17 - ((v - lo) / span) * 14).toFixed(1)}`).join(' ');
}

function refresh() {
  const w = G.w, h = w.hist.at(-1);
  setText($('#g-date'), `Año ${Math.floor(w.t / 4) + 1} · T${(w.t % 4) + 1}`);
  const serie = w.hist.slice(-12);
  let malas = 0, atencion = 0;
  for (const S of STATS) {
    const n = H.stats[S.k], txt = S.v(h), est = S.est?.(h) ?? '', raw = S.x(h);
    setText(n.v, txt);
    if (n.ultimo !== null && txt !== n.txt && !G.mudo) destello(n.v);
    n.ultimo = raw; n.txt = txt;
    for (const c of ['good', 'warn', 'bad']) n.el.classList.toggle(c, c === est);
    n.st.toggleAttribute('hidden', !est);
    if (est) { setIcon(n.st, ESTADO_ICONO[est][0]); n.st.setAttribute('aria-label', ESTADO_ICONO[est][1]); }
    const pts = puntosSpark(serie.map(S.x), S.piso, S.rel);
    if (n.poly.getAttribute('points') !== pts) n.poly.setAttribute('points', pts);
    if (est === 'bad') malas++; else if (est === 'warn') atencion++;
  }
  // Elecciones en: el mandato son P.electionEvery trimestres; las <i> vividas se rellenan.
  const hecho = w.t % P.electionEvery, faltan = P.electionEvery - hecho, E = H.stats.election, estE = faltan <= 2 ? 'warn' : '';
  const txtE = `${faltan} trim.`;
  setText(E.v, txtE);
  if (E.ultimo !== null && txtE !== E.txt && !G.mudo) destello(E.v);
  E.ultimo = faltan; E.txt = txtE;
  for (const c of ['good', 'warn', 'bad']) E.el.classList.toggle(c, c === estE);
  E.st.toggleAttribute('hidden', !estE);
  if (estE) { setIcon(E.st, 'atencion'); E.st.setAttribute('aria-label', 'atención'); }
  E.pipEls.forEach((p, i) => p.classList.toggle('h', i < hecho));
  if (estE) atencion++;
  // Resumen de «Las 9» (celular): cuántas en alarma y cuántas en atención.
  const cu = $('.g-stats-toggle .cuentas');
  const set = (cls, n) => { const el = cu.querySelector(`.cuenta.${cls}`); el.toggleAttribute('hidden', !n); if (n) setText(el.querySelector('b'), String(n)); };
  set('bad', malas); set('warn', atencion);
  cu.querySelector('.cuenta.ok').toggleAttribute('hidden', malas + atencion > 0);
  renderDemand();
  renderAlerts();
  renderRegion();
  paintOverlay();
  if (!$('#win-debt').hidden) renderDebt();
  if (!$('#win-charts').hidden) renderChart();
  if (!$('#win-laws').hidden) renderLaws();
  if (!$('#win-trade').hidden) renderTrade();
  if (!$('#win-advisors').hidden) renderAdvisors();
  renderAdviceBadge();
}

function renderDemand() {
  for (const k of SECTOR_KEYS) {
    const S = SECTORS[k], n = Math.max(3, G.w.sectors[k].n * 0.12), suma = G.flows[k].reduce((a, b) => a + b, 0);
    const v = Math.max(-1, Math.min(1, suma / n)), d = H.demand[k];
    const s = d.bar.style;
    if (v >= 0) { s.left = '50%'; s.right = 'auto'; s.width = `${v * 50}%`; s.background = S.color; }
    else { s.right = '50%'; s.left = 'auto'; s.width = `${-v * 50}%`; s.background = ''; }
    setText(d.dv, suma === 0 ? '0' : `${suma > 0 ? '+' : '−'}${Math.abs(suma)}`);
    d.dv.classList.toggle('pos', suma > 0);
    d.dv.classList.toggle('neg', suma < 0);
  }
}

// Alertas del país, de la más grave a la menos. Cada una crea su nodo al aparecer y lo actualiza; al irse, se quita.
const ALERTAS = [
  { id: 'strike', on: (w) => w.macro.strike > 0, cls: 'bad', ico: 'huelga', txt: (w) => `<b>${cap(w.macro.strikeKind)}</b>: producir cuesta ${Math.round(w.macro.strike * 100)}\u00a0% más mientras dure.`, btn: '<button data-act="negotiate">Negociar</button>' },
  { id: 'default', on: (w) => w.debt.status === 'default', cls: 'bad', ico: 'crisis', txt: () => '<b>El país está en default.</b> Nadie te presta; el banco central imprime para pagar.', btn: '<button data-act="open-debt">Ver deuda</button>' },
  { id: 'holdouts', on: (w) => w.debt.status === 'holdouts', cls: '', ico: 'mazo', txt: () => '<b>Holdouts litigando</b>: bloquean tu regreso a los mercados.', btn: '<button data-act="open-debt">Ver deuda</button>' },
  { id: 'austerity', on: (w) => w.austerity > 0.02, cls: '', ico: 'tijera', txt: (w) => `Recorte de emergencia del ${Math.round(w.austerity * 100)}\u00a0% del gasto: no alcanzó el financiamiento.`, btn: '' },
];

function renderAlerts() {
  const w = G.w, caja = $('#g-alerts');
  let i = 0;
  for (const A of ALERTAS) {
    let el = H.alerts.get(A.id);
    if (!A.on(w)) { if (el) { el.remove(); H.alerts.delete(A.id); } continue; }
    if (!el) {
      el = document.createElement('div');
      el.className = `alert ${A.cls}`.trim();
      el.dataset.alerta = A.id;
      el.innerHTML = `<span class="al-ic">${ic(A.ico, '')}</span><span class="txt"></span>${A.btn}`;
      el._t = '';
      H.alerts.set(A.id, el);
    }
    const t = A.txt(w);
    if (el._t !== t) { el.querySelector('.txt').innerHTML = t; el._t = t; }
    if (caja.children[i] !== el) caja.insertBefore(el, caja.children[i] ?? null);   // el orden es la gravedad
    i++;
  }
  if (i > 1) caja.dataset.mas = String(i - 1); else delete caja.dataset.mas;   // «+N» en el celular (solo se ve una alerta)
  if (i > 2) caja.dataset.extra = String(i - 2); else delete caja.dataset.extra;   // en el computador se ven dos
}

const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : '');

// ------------------------------------------------------------ capas del mapa

// fmt(r) = el texto REAL de la región para esa capa («14,2 %»); lo usan las columnas y fichas 3D (GANCHO 4).
const pct1 = (x) => `${num(x * 100, 1)}\u00a0%`;
const LAYERS = [
  { key: null, label: 'Ninguna' },
  { key: 'u', label: 'Desempleo', f: (r) => (r.u - 0.05) / 0.15, fmt: (r) => pct1(r.u), lo: '5\u00a0%', hi: '20\u00a0%' },
  { key: 'informality', label: 'Informalidad', f: (r) => (r.informality - 0.35) / 0.4, fmt: (r) => `${num(r.informality * 100, 0)}\u00a0%`, lo: '35\u00a0%', hi: '75\u00a0%' },
  { key: 'crime', label: 'Crimen', f: (r) => (r.crime - 0.3) / 0.9, fmt: (r) => `${Math.round((r.crime / r.crimeBase) * 100)}`, lo: 'bajo', hi: 'alto' },
  { key: 'health', label: 'Salud', f: (r) => 1 - (r.health - 0.4) / 0.7, fmt: (r) => num(r.health, 2), lo: 'buena', hi: 'débil' },
  { key: 'sec', label: 'Seguridad', f: (r) => 1 - (r.sec - 0.3) / 0.7, fmt: (r) => num(r.sec, 2), lo: 'alta', hi: 'baja' },
  { key: 'infra', label: 'Infraestructura', f: (r) => 1 - (r.infra - 0.3) / 0.8, fmt: (r) => num(r.infra, 2), lo: 'buena', hi: 'mala' },
  { key: 'd', label: 'Demanda', f: (r) => 1 - (r.d - 0.8) / 0.4, fmt: (r) => `${Math.round(r.d * 100)}`, lo: 'fuerte', hi: 'débil' },
  { key: 'rcap', label: 'Costo del capital', f: (r) => (r.rcap - 0.05) / 0.12, fmt: (r) => pct1(r.rcap), lo: '5\u00a0%', hi: '17\u00a0%' },
];

function buildLayers() {
  $('#g-layers').innerHTML = LAYERS.map((l, i) => `<button data-layer="${i}" class="${i === 0 ? 'on' : ''}">${l.label}</button>`).join('');
  $('#g-layers').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) aplicarCapa(+b.dataset.layer);
  });
}

function aplicarCapa(i) {
  G.overlay = LAYERS[i].key ? LAYERS[i] : null;
  for (const x of $$('#g-layers button')) x.classList.toggle('on', +x.dataset.layer === i);
  paintOverlay();
}

function paintOverlay() {
  const L = G.overlay;
  if (!L) { iso.overlay = null; if ($('#g-legend').firstChild) $('#g-legend').replaceChildren(); return; }
  // GANCHO 4: iso.js ignora lo que le sobra (key, label, textos); la vista 3D los usa en columnas y fichas.
  iso.overlay = {
    key: L.key, label: L.label,
    values: Object.fromEntries(G.w.regions.map((r) => [r.id, L.f(r)])),
    textos: Object.fromEntries(G.w.regions.map((r) => [r.id, L.fmt(r)])),
  };
  const html = `<div class="grad"></div><div class="ends"><span>${L.lo}</span><span>${L.hi}</span></div>`;
  if ($('#g-legend').dataset.k !== L.key) { $('#g-legend').innerHTML = html; $('#g-legend').dataset.k = L.key; }
}

// ------------------------------------------------------------ región seleccionada

const MEDIDORES = [['infra', 'Infraestructura', 1.3], ['hc', 'Capital humano', 1.3], ['sec', 'Seguridad', 1.2], ['health', 'Salud', 1.3], ['fire', 'Bomberos', 1.6]];
const SECTOR_CORTO = (k) => SECTORS[k].name.split(' ')[0];
const CABEZA_REGION = (extra) => `
    <header class="rg-head">
      <span class="rg-ic">${ic('region', '')}</span>
      <div class="rg-tit"><h2></h2><div class="sub"></div></div>
      <span class="rg-peek"><span class="k"></span><b></b></span>
      <button class="rg-plegar" aria-expanded="false" aria-label="Mostrar el detalle de la región">${ic('abajo', '')}</button>
      <button class="x" data-act="deselect" aria-label="Cerrar">${ic('cerrar', '')}</button>
    </header>${extra}`;

function refsCabeza(box) {
  return { h2: box.querySelector('h2'), sub: box.querySelector('.sub'), pk: box.querySelector('.rg-peek .k'), pb: box.querySelector('.rg-peek b') };
}

// El panel se construye al CAMBIAR de región (o al pasar a un país vecino) y después solo se actualizan textos, clases y estilos.
function construirRegion(box) {
  box.innerHTML = CABEZA_REGION(`
    <div class="rg-cifras">
      <div><span class="k">Desempleo</span><b data-f="u"></b></div>
      <div><span class="k">Informalidad</span><b data-f="inf"></b></div>
      <div><span class="k">Crimen <small>(base = 100)</small></span><b data-f="crimen"></b></div>
      <div><span class="k">Costo del capital</span><b data-f="rcap"></b></div>
      <div><span class="k">Demanda local</span><b data-f="d"></b></div>
      ${G.w.fr ? '<div><span class="k">Grupos armados <small>(base = 100)</small></span><b data-f="armados"></b></div><div><span class="k">Desplazados al año</span><b data-f="desplaza"></b></div><div><span class="k">Años de estudio</span><b data-f="escolar"></b></div>' : ''}
      <div class="mal" data-f="epi" hidden><span class="k">Epidemia</span><b>${ic('virus')}activa</b></div>
    </div>
    <div class="sect">Bienes públicos <span>(Bogotá = 1)</span></div>
    <div class="rg-medidores">${MEDIDORES.map(([k, label]) => `<div class="med" data-m="${k}"><span class="k">${label}</span><b></b><div class="meter"><i></i></div></div>`).join('')}</div>
    <div class="sect">Empresas por sector</div>
    <div class="rg-mezcla" aria-hidden="true">${SECTOR_KEYS.map((k) => `<i data-sec="${k}" style="background:${SECTORS[k].color}"></i>`).join('')}</div>
    <div class="chips">${SECTOR_KEYS.map((k) => `<span data-sec="${k}"><i style="background:${SECTORS[k].color}"></i>${SECTOR_CORTO(k)} <b></b></span>`).join('')}</div>
    ${G.w.com ? '<div class="sect">Lo que vende a otros países <span>(base = 100)</span></div><div class="chips" data-f="vende"></div>' : ''}
    <div class="sect">Prioridad de inversión</div>
    <div class="law"><div class="lab"><span>Infraestructura, educación, policía, salud y bomberos</span><b id="focus-v"></b></div>
      <input type="range" id="focus" min="0.25" max="3" step="0.25" value="1">
      <div class="hint">El total del gasto no cambia: lo que pongas aquí se lo quitas a las demás regiones.</div></div>`);
  const f = (n) => box.querySelector(`[data-f="${n}"]`);
  H.reg = {
    id: G.selected, vecino: false, ...refsCabeza(box),
    f: { u: f('u'), inf: f('inf'), crimen: f('crimen'), rcap: f('rcap'), d: f('d'), epi: f('epi'), armados: f('armados'), desplaza: f('desplaza'), escolar: f('escolar'), vende: f('vende') },
    med: Object.fromEntries(MEDIDORES.map(([k]) => { const m = box.querySelector(`.med[data-m="${k}"]`); return [k, { el: m, b: m.querySelector('b'), i: m.querySelector('.meter i') }]; })),
    mix: Object.fromEntries(SECTOR_KEYS.map((k) => [k, box.querySelector(`.rg-mezcla i[data-sec="${k}"]`)])),
    chip: Object.fromEntries(SECTOR_KEYS.map((k) => [k, box.querySelector(`.chips span[data-sec="${k}"] b`)])),
    focus: box.querySelector('#focus'), focusV: box.querySelector('#focus-v'),
  };
  H.reg.focus.addEventListener('input', (e) => {
    const v = +e.target.value, id = G.selected;
    if (!id || !REGIONS.some((r) => r.id === id)) return;
    G.w.policy.focus = { ...G.w.policy.focus, [id]: v };
    setText(H.reg.focusV, `${num(v, 2)}×`);
  });
}

// Un país con frontera. Ecuador es además la región 'vecino' del mapa: allá se mudan las empresas.
const PAIS = (id) => (id === 'vecino' ? NEIGHBOR.id : BORDERS.some((b) => b.id === id) ? id : null);
function construirVecino(box) {
  const fila = (k, f) => `<div class="kvr"><span class="k">${k}</span><b ${f ? `data-f="${f}"` : ''}></b></div>`;
  const id = PAIS(G.selected), muda = id === NEIGHBOR.id, F = filasPais(G.w, id, { num, pct }), lista = (L, k) => `<div class="rg-lista">${L.map(([n], i) => fila(n, k + i)).join('')}</div>`;
  box.innerHTML = CABEZA_REGION(`
    <p class="rg-nota hint">${F.limite}</p><div class="sect">Frontera</div>${lista(F.frontera, 'fr')}<div class="sect">Comercio</div>${lista(F.comercio, 'co')}${muda ? `
    <div class="sect">Empresas que se mudan allá</div>
    <div class="rg-lista">${fila('Renta de empresas', '')}${fila('Prima de riesgo', '')}${fila('Costo laboral / salario', '')}${fila('Empresas que se mudaron', 'n')}</div>
    <div class="sect">Por sector</div>
    <div class="chips">${SECTOR_KEYS.map((k) => `<span data-sec="${k}" hidden><i style="background:${SECTORS[k].color}"></i>${SECTOR_CORTO(k)} <b></b></span>`).join('')}<span data-sec="ninguna">Ninguna todavía</span></div>
    <p class="rg-nota hint">Desde allá siguen vendiéndote, pero pagan impuestos y empleo afuera. Se van cuando el valor de producir allá (menos lo que pierden al mudarse) supera al de quedarse.</p>` : ''}`);
  const f = (n) => box.querySelector(`[data-f="${n}"]`), b = [...box.querySelectorAll('.rg-lista b:not([data-f])')];
  if (muda) { b[0].textContent = '25\u00a0% (no cambia)'; b[1].textContent = '+2 pp sobre la tasa mundial'; b[2].textContent = '1,30 (aquí 1,44)'; }
  H.reg = {
    id: G.selected, vecino: true, ...refsCabeza(box), n: f('n'), fr: F.frontera.map((_, i) => f(`fr${i}`)), co: F.comercio.map((_, i) => f(`co${i}`)),
    chip: Object.fromEntries(SECTOR_KEYS.map((k) => [k, box.querySelector(`.chips span[data-sec="${k}"]`)])), ninguna: box.querySelector('.chips span[data-sec="ninguna"]'),
  };
  setText(H.reg.h2, BORDERS.find((x) => x.id === id).name);
  setText(H.reg.sub, muda ? 'País vecino. Compite contigo por las empresas.' : 'País vecino. No lo gobiernas.');
  setText(H.reg.pk, 'Tensión');
}

function renderRegion() {
  if (mesa.activa) { mesa.verRegion(G.selected); return; }
  const box = $('#g-region'), w = G.w;
  const r = w.regions.find((x) => x.id === G.selected);
  const vecino = !r && !!PAIS(G.selected);
  if (!r && !vecino) {
    if (!box.hidden) { box.hidden = true; box.classList.remove('abierto'); H.reg = null; medirZonaSegura(); setTimeout(medirZonaSegura, 450); }
    return;
  }
  const cambio = box.hidden || !H.reg || H.reg.id !== G.selected;
  if (cambio) {
    box.classList.remove('abierto');
    (vecino ? construirVecino : construirRegion)(box);
    box.hidden = false;
  }
  const R = H.reg;
  if (vecino) {
    const por = {};
    for (const f of w.relocated) por[f.sector] = (por[f.sector] || 0) + 1;
    const F = filasPais(w, PAIS(G.selected), { num, pct });
    for (const [L, E] of [[F.frontera, R.fr], [F.comercio, R.co]]) L.forEach(([, v, mal], i) => { setText(E[i], v); E[i].classList.toggle('mal', !!mal); });
    setText(R.pb, F.frontera[1][1]);
    if (R.n) setText(R.n, String(w.relocated.length));
    if (R.n) for (const k of SECTOR_KEYS) { R.chip[k].toggleAttribute('hidden', !por[k]); if (por[k]) setText(R.chip[k].querySelector('b'), String(por[k])); }
    R.ninguna?.toggleAttribute('hidden', w.relocated.length > 0);
  } else {
    const bySector = Object.fromEntries(SECTOR_KEYS.map((k) => [k, 0]));
    for (const f of w.firms) if (f.region === r.idx) bySector[f.sector]++;
    const lfTot = w.regions.reduce((a, x) => a + x.lf, 0);
    setText(R.h2, r.name);
    setText(R.sub, `${pct(r.lf / lfTot, 0)} de la fuerza laboral · ${r.firms} empresas`);
    setText(R.pk, 'Desempleo'); setText(R.pb, pct(r.u));
    setText(R.f.u, pct(r.u)); setText(R.f.inf, pct(r.informality, 0)); setText(R.f.crimen, String(Math.round((r.crime / r.crimeBase) * 100)));
    setText(R.f.rcap, pct(r.rcap)); setText(R.f.d, String(Math.round(r.d * 100)));
    if (w.fr) { setText(R.f.armados, String(Math.round(r.armados * 100))); setText(R.f.desplaza, `${num(r.desplaza * 100, r.desplaza < 0.001 ? 2 : 1)}\u00a0%`); setText(R.f.escolar, num(r.escolaridad, 1)); }
    if (w.com) { const t = vendeRegion(w, r).productos.map((x) => `<span>${x.name} <b class="${x.va < 0.95 ? 'mal' : ''}">${Math.round(x.va * 100)}</b></span>`).join(''); if (R.f.vende._t !== t) R.f.vende.innerHTML = R.f.vende._t = t; }
    R.f.epi.toggleAttribute('hidden', !(r.sick > 0.01));
    for (const [k, , max] of MEDIDORES) {
      const m = R.med[k], v = r[k], ratio = Math.max(0, Math.min(1, v / max));
      setText(m.b, num(v, 2));
      m.i.style.width = `${Math.max(3, ratio * 100)}%`;
      m.el.classList.toggle('baja', ratio < 0.5);
    }
    for (const k of SECTOR_KEYS) { R.mix[k].style.flexGrow = String(bySector[k]); setText(R.chip[k], String(bySector[k])); }
    if (document.activeElement !== R.focus) {
      const focus = w.policy.focus?.[r.id] ?? 1;
      if (+R.focus.value !== focus) R.focus.value = focus;
      pintarSlider(R.focus);
      setText(R.focusV, `${num(focus, 2)}×`);
    }
  }
  if (cambio) { medirZonaSegura(); setTimeout(medirZonaSegura, 450); }
}

// Celular: la región plegada es un asa de una línea; tocarla abre la hoja (≤ 60 % de la altura) y volver a tocarla la pliega.
function alternarRegion() {
  const box = $('#g-region');
  const abierto = box.classList.toggle('abierto');
  box.querySelector('.rg-plegar')?.setAttribute('aria-expanded', String(abierto));
  medirZonaSegura();
  setTimeout(medirZonaSegura, 450);
}

// ------------------------------------------------------------ presupuesto

const TAX_ROWS = [['corpTax', 'corp', 'Renta de empresas', 'empresas'], ['vat', 'vat', 'IVA', 'carrito'], ['payrollTax', 'payroll', 'Parafiscales a la nómina', 'nomina'], ['royalty', 'royalty', 'Regalías mineras', 'mineria'], ['tariff', 'tariff', 'Aranceles', 'contenedor']];
const SPEND_ROWS = [['security', 'Policía y justicia', 'seguridad'], ['fire', 'Bomberos', 'fuego'], ['health', 'Salud', 'salud'], ['education', 'Educación', 'educacion'], ['infra', 'Infraestructura y transporte', 'via'], ['transfers', 'Subsidios y transferencias', 'corazon'], ['enforcement', 'Fiscalización (DIAN)', 'lupa'], ['competition', 'Autoridad de competencia', 'leyes']];

function control(k, label) {
  const l = lever(k);
  return `<div class="ctl-wrap" data-k="${k}"><button data-d="-1" aria-label="Bajar">−</button><input type="range" min="${l.min}" max="${l.max}" step="${l.step}" aria-label="${label}"><button data-d="1" aria-label="Subir">+</button><span class="v"></span></div>`;
}
const celdas = '<td data-c="pct"></td><td data-c="bill"></td>';

// El esqueleto se crea una vez; pintarPresupuesto() lo actualiza (así el deslizador no pierde el foco ni se repiten animaciones).
function construirPresupuesto() {
  const tax = TAX_ROWS.map(([k, , label, ico]) => `<tr data-r="${k}" title="${lever(k).help}"><td>${ic(ico)}${label}</td><td class="ctl">${control(k, label)}</td>${celdas}</tr>`).join('');
  const gas = SPEND_ROWS.map(([k, label, ico]) => `<tr data-r="${k}" title="${lever(k).help}"><td>${ic(ico)}${label}</td><td class="ctl">${control(k, label)}</td>${celdas}</tr>`).join('');
  $('#budget-body').innerHTML = `
    <div class="bud-cols">
      <section class="bud-col">
        <h3 class="bud-h ing"><span>Ingresos</span><b data-f="ing-h"></b></h3>
        <table class="bud"><thead><tr><th>Partida</th><th>Tasa</th><th>% del PIB</th><th>Bill./año</th></tr></thead><tbody>
          ${tax}
          <tr class="fijo" data-r="other"><td>${ic('recibo')}Otros (predial, GMF, timbre…)</td><td class="ctl hint">depende de la formalidad</td>${celdas}</tr>
          <tr class="tot" data-r="revTot"><td>Total ingresos</td><td></td>${celdas}</tr>
        </tbody></table>
      </section>
      <section class="bud-col">
        <h3 class="bud-h gas"><span>Gastos</span><b data-f="gas-h"></b></h3>
        <table class="bud"><thead><tr><th>Partida</th><th>Asignación</th><th>% del PIB</th><th>Bill./año</th></tr></thead><tbody>
          ${gas}
          <tr class="fijo" data-r="inflex"><td>${ic('candado')}Pensiones y gasto inflexible</td><td class="ctl hint">no se puede mover</td>${celdas}</tr>
          <tr class="fijo" data-r="interest"><td>${ic('porcentaje')}Intereses de la deuda</td><td class="ctl hint">los pone el mercado (spread)</td>${celdas}</tr>
          <tr class="tot" data-r="spTot"><td>Total gastos</td><td></td>${celdas}</tr>
        </tbody></table>
      </section>
      <div class="bud-sum">
        <div class="bs ing" data-s="ing"><span class="k">Total ingresos</span><b></b><small></small><i class="bs-bar"></i></div>
        <div class="bs gas" data-s="gas"><span class="k">Total gastos</span><b></b><small></small><i class="bs-bar"></i></div>
        <div class="bs bal" data-s="bal"><span class="k"><svg class="ic" aria-hidden="true"><use href="${ICONOS}#i-baja"/></svg><span></span></span><b></b><small></small></div>
      </div>
    </div>
    <p class="hint">Los ingresos que ves son los del último trimestre: <b>si subes un impuesto, el recaudo cambia cuando las empresas reaccionen</b> (se informalizan, producen menos o se van). Por eso no basta con subir todas las tasas. Los gastos sí cambian de inmediato. La marca fina en cada barra es el valor con que empezaste.</p>
    <p class="hint" data-f="terreno" hidden></p>
    <p class="hint" data-f="aust" style="color:var(--bad)" hidden></p>
    <div class="row-end"><button data-act="reset-budget">${ic('nueva', '')}Volver al presupuesto inicial</button><button class="primary" data-close>Listo</button></div>`;
  const body = $('#budget-body'), fila = {};
  for (const tr of body.querySelectorAll('tr[data-r]')) {
    const cel = tr.querySelectorAll('td[data-c]');
    fila[tr.dataset.r] = { pct: cel[0], bill: cel[1], wrap: tr.querySelector('.ctl-wrap'), slider: tr.querySelector('input'), v: tr.querySelector('.ctl-wrap .v') };
  }
  const bs = (s) => { const e = body.querySelector(`.bs[data-s="${s}"]`); return { el: e, b: e.querySelector('b'), small: e.querySelector('small'), bar: e.querySelector('.bs-bar'), k: e.querySelector('.k span:last-child'), ico: e.querySelector('.k svg use') }; };
  H.bud = { fila, ingH: body.querySelector('[data-f="ing-h"]'), gasH: body.querySelector('[data-f="gas-h"]'), aust: body.querySelector('[data-f="aust"]'), terreno: body.querySelector('[data-f="terreno"]'), ing: bs('ing'), gas: bs('gas'), bal: bs('bal') };
}

// En el terreno subir un gasto le quita plata al fondo: se dice aquí mismo, también mientras se arrastra.
function notaFondo() { const t = terreno.gasto(); setText(H.bud.terreno, t); H.bud.terreno.toggleAttribute('hidden', !t); }

function renderBudget() {
  notaFondo();
  const w = G.w, h = w.hist.at(-1), gdp = h.gdp, B = H.bud;
  const bill = (s) => num(s * gdp);
  const fila = (k, p, bl) => { setText(B.fila[k].pct, p); setText(B.fila[k].bill, bl); };
  let revTot = 0;
  for (const [k, hk] of TAX_ROWS) { revTot += h[hk]; fila(k, pct(h[hk], 1), bill(h[hk])); }
  revTot += h.other;
  fila('other', pct(h.other, 1), bill(h.other));
  fila('revTot', pct(revTot, 1), bill(revTot));
  const aust = 1 - w.austerity;
  let spTot = 0;
  for (const [k] of SPEND_ROWS) {
    const s = w.policy[k] * (k === 'enforcement' || k === 'competition' ? 1 : aust);
    spTot += s;
    fila(k, pct(s, 2), bill(s));
  }
  spTot += P.inflexibleSpending;
  fila('inflex', pct(P.inflexibleSpending, 1), bill(P.inflexibleSpending));
  const interest = h.interest ?? 0.035;
  spTot += interest;
  fila('interest', pct(interest, 1), bill(interest));
  fila('spTot', pct(spTot, 1), bill(spTot));
  // deslizadores: texto, marca de «cambiado» y posición (sin tocar el que se está arrastrando)
  for (const [k, F] of Object.entries(B.fila)) {
    if (!F.slider) continue;
    const l = lever(k), v = w.policy[k], cambiado = Math.abs(v - G.base[k]) > 1e-9;
    setText(F.v, fmtLever(l, v));
    F.v.classList.toggle('changed', cambiado);
    if (document.activeElement !== F.slider) F.slider.value = v;
    F.slider.style.setProperty('--p', posSlider(F.slider, v));
    F.slider.style.setProperty('--b', posSlider(F.slider, G.base[k]));
  }
  setText(B.ingH, `${pct(revTot, 1)} del PIB · ${bill(revTot)} bill./año`);
  setText(B.gasH, `${pct(spTot, 1)} del PIB · ${bill(spTot)} bill./año`);
  const bal = revTot - spTot + w.policy.monetization, mayor = Math.max(revTot, spTot) || 1;
  setText(B.ing.b, pct(revTot, 1)); setText(B.ing.small, `${bill(revTot)} bill./año`); B.ing.bar.style.setProperty('--w', `${(revTot / mayor) * 100}%`);
  setText(B.gas.b, pct(spTot, 1)); setText(B.gas.small, `${bill(spTot)} bill./año`); B.gas.bar.style.setProperty('--w', `${(spTot / mayor) * 100}%`);
  B.bal.el.classList.toggle('neg', bal < 0);
  B.bal.el.classList.toggle('pos', bal >= 0);
  setIcon(B.bal.el.querySelector('.k svg'), bal < 0 ? 'baja' : 'sube');
  setText(B.bal.k, `${bal >= 0 ? 'Superávit' : 'Déficit'} proyectado`);
  setText(B.bal.b, pct(bal, 1));
  setText(B.bal.small, `${num(bal * gdp)} bill./año · ${w.policy.monetization > 0 ? `incluye ${pct(w.policy.monetization, 1)} de emisión` : 'lo que falte se pide prestado'}`);
  setText(B.aust, `Recorte de emergencia vigente: ${Math.round(w.austerity * 100)}\u00a0% del gasto discrecional.`);
  B.aust.toggleAttribute('hidden', !(w.austerity > 0.02));
}

function bindControls(root, rerender) {
  // Mientras se arrastra solo cambia la cifra; al soltar se recalcula la tabla.
  root.addEventListener('input', (e) => {
    const wrap = e.target.closest('.ctl-wrap');
    if (!wrap || e.target.type !== 'range') return;
    const k = wrap.dataset.k, v = +e.target.value;
    setPolicy(G.w, { [k]: v });
    const val = wrap.querySelector('.v');
    setText(val, fmtLever(lever(k), v));
    val.classList.toggle('changed', Math.abs(v - G.base[k]) > 1e-9);
    if (H.bud) notaFondo();
  });
  root.addEventListener('change', (e) => { if (e.target.closest('.ctl-wrap')) rerender(); });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-d]');
    if (!b) return;
    const k = b.closest('.ctl-wrap').dataset.k, l = lever(k);
    const v = Math.min(l.max, Math.max(l.min, +(G.w.policy[k] + +b.dataset.d * l.step).toFixed(5)));
    setPolicy(G.w, { [k]: v });
    rerender();
  });
}

// ------------------------------------------------------------ leyes

const renderTrade = () => pintarComercio(G.w, $('#trade-body'), { num, pct });

function construirLeyes() {
  const law = (k) => {
    const l = lever(k);
    return `<div class="law" data-k="${k}"><div class="lab"><span>${l.label}</span><b></b></div>
      <input type="range" min="${l.min}" max="${l.max}" step="${l.step}" aria-label="${l.label}"><div class="hint">${l.help}</div>${k === 'regulation' ? '<div class="hint" data-f="tramites" hidden></div>' : ''}</div>`;
  };
  $('#laws-body').innerHTML = `
    ${law('minWage')}${law('regulation')}${law('monetization')}
    <div class="sect">Decretos sobre la deuda</div>
    <div class="laws-dec">${TOGGLES.map((t) => `<label class="tog"><input type="checkbox" data-tog="${t.key}"><span>${t.label}<small>${t.help}</small></span></label>`).join('')}</div>`;
  H.laws = { leyes: $$('#laws-body .law[data-k]').map((el) => ({ el, k: el.dataset.k, b: el.querySelector('b'), slider: el.querySelector('input') })), togs: $$('#laws-body [data-tog]'), tramites: $('#laws-body [data-f="tramites"]') };
}

// Lo mismo que notaFondo, para los trámites.
function notaTramites() { const t = terreno.tramites(); setText(H.laws.tramites, t); H.laws.tramites.toggleAttribute('hidden', !t); }

function renderLaws() {
  notaTramites();
  const w = G.w;
  for (const L of H.laws.leyes) {
    const v = w.policy[L.k];
    setText(L.b, fmtLever(lever(L.k), v));
    if (document.activeElement !== L.slider) L.slider.value = v;
    pintarSlider(L.slider);
  }
  for (const t of H.laws.togs) if (document.activeElement !== t) t.checked = !!w.policy[t.dataset.tog];
}

// ------------------------------------------------------------ deuda

// Umbrales de la interfaz para colorear tarjetas (el modelo no define «bueno» o «malo»): nota B- o peor = atención; CCC o peor = alarma.
function construirDeuda() {
  const tarjeta = (f, k) => `<div class="card" data-f="${f}"><div class="k"><span>${k}</span><svg aria-hidden="true"><use href="${ICONOS}#i-atencion"/></svg></div><div class="v"></div></div>`;
  $('#debt-body').innerHTML = `
    <div class="cards">${tarjeta('debt', 'Deuda / PIB')}${tarjeta('spread', 'Spread')}${tarjeta('rating', 'Calificación')}${tarjeta('pd', 'Prob. de default (mercado)')}</div>
    <div class="debt-txt">
      <p data-f="estado"></p><p data-f="colchon"></p><p data-f="puente"></p>
      <p class="hint">¿Quién tiene tus bonos? Cuando los conservadores se llenan o te bajan la nota, el spread sube y aparecen prestamistas con más apetito de riesgo… y después los fondos buitre.</p>
    </div>
    <div class="lend-bar">${Object.entries(LENDER_TYPES).map(([k, T]) => `<i data-l="${k}" style="background:${T.color}" title="${T.name}"></i>`).join('')}</div>
    <div class="chips" style="margin-bottom:12px">${Object.entries(LENDER_TYPES).map(([k, T]) => `<span data-l="${k}"><i style="background:${T.color}"></i><em style="font-style:normal"></em></span>`).join('')}</div>
    <div class="crisis">
      <button class="danger" data-act="default">Declarar default (dejar de pagar)</button>
      <label class="fld" style="margin:0">Quita ofrecida a los acreedores: <b id="haircut-v">40\u00a0%</b>
        <input type="range" id="haircut" min="0.1" max="0.8" step="0.05" value="0.4" style="--p:42.9%"></label>
      <button data-act="restructure">Ofrecer reestructuración</button>
      <button data-act="settle">Pagarle a los holdouts</button>
    </div>`;
  const body = $('#debt-body'), q = (f) => body.querySelector(`[data-f="${f}"]`);
  H.debt = {
    card: Object.fromEntries(['debt', 'spread', 'rating', 'pd'].map((f) => { const c = q(f); return [f, { el: c, v: c.querySelector('.v'), ico: c.querySelector('.k svg') }]; })),
    estado: q('estado'), colchon: q('colchon'), puente: q('puente'),
    bar: Object.fromEntries(Object.keys(LENDER_TYPES).map((k) => [k, body.querySelector(`.lend-bar i[data-l="${k}"]`)])),
    leyenda: Object.fromEntries(Object.keys(LENDER_TYPES).map((k) => [k, body.querySelector(`.chips span[data-l="${k}"] em`)])),
    btn: { default: body.querySelector('[data-act="default"]'), restructure: body.querySelector('[data-act="restructure"]'), settle: body.querySelector('[data-act="settle"]') },
  };
}

function renderDebt() {
  const w = G.w, d = w.debt, h = w.hist.at(-1), D = H.debt;
  const lend = h.lenders;
  const tot = Object.values(lend).reduce((a, x) => a + x.share, 0) || 1;
  const nivel = (el, cls, icono) => { el.classList.toggle('warn', cls === 'warn'); el.classList.toggle('bad', cls === 'bad'); if (icono) setIcon(D.card[icono].ico, cls === 'bad' ? 'alarma' : 'atencion'); };
  setText(D.card.debt.v, pct(h.debtGDP, 0));
  nivel(D.card.debt.el, h.debtGDP > 0.7 ? 'bad' : '', 'debt');
  setText(D.card.spread.v, h.spread == null ? '–' : `${num(h.spread * 10000)} pb`);
  setText(D.card.rating.v, h.rating);
  nivel(D.card.rating.el, ['CCC', 'CC', 'D'].includes(h.rating) ? 'bad' : ['B', 'BB-'].includes(h.rating) ? 'warn' : '', 'rating');
  setText(D.card.pd.v, pct(h.pDefault, 1));
  nivel(D.card.pd.el, h.pDefault >= 0.1 ? 'bad' : h.pDefault >= 0.05 ? 'warn' : '', 'pd');
  const status = { normal: 'Pagando normalmente', default: `En default desde T${d.defaultSince}`, holdouts: 'Reestructurada, con holdouts litigando' }[d.status];
  D.estado.innerHTML = `<b>Estado:</b> ${status}${d.pledged ? ' · regalías pignoradas' : ''}`;
  D.colchon.hidden = h.cushion == null;
  if (h.cushion != null) D.colchon.innerHTML = `<b>Colchón del mercado:</b> compraría ${pct(h.cushion, 0)} de lo que hay que refinanciar; con una nota menos, ${pct(h.cushionDown, 0)}. Por debajo de 100\u00a0% se cierra la puerta.`;
  D.puente.innerHTML = `<b>Puente del multilateral:</b> ${d.bridge > 0 ? `usado ${pct(d.bridge / (4 * w.macro.gdpTrendReal * w.macro.cpi), 1)} del PIB de ${pct(P.bridge.max, 0)}; ` : ''}${Math.max(0, Math.floor(P.bridge.quarters - d.bridgeQ))} de ${P.bridge.quarters} trimestres disponibles si se cierran los mercados.`;
  for (const [k, T] of Object.entries(LENDER_TYPES)) {
    D.bar[k].style.width = `${((lend[k]?.share ?? 0) / tot) * 100}%`;
    setText(D.leyenda[k], `${T.name}: ${pct((lend[k]?.share ?? 0) / tot, 0)} (${lend[k]?.n ?? 0})`);
  }
  D.btn.default.disabled = d.status !== 'normal';
  D.btn.restructure.disabled = d.status !== 'default';
  D.btn.settle.disabled = d.status !== 'holdouts';
}

// ------------------------------------------------------------ asesores

const LEVEL = ['ok', 'warn', 'bad'];

// Un asesor habla cuando su señal empeora; si llega a alarma roja, el juego se pausa (como los desastres de SimCity).
function updateAdvice() {
  G.advice = advise(G.w);
  let red = false;
  for (const a of G.advice) {
    const prev = G.adviceLevel[a.id] ?? 0;
    // Sin repetir: vuelve a hablar si la señal empeora más que la última vez o si pasaron dos años.
    const said = G.saidAt[a.id];
    if (a.level > prev && (!said || a.level > said.level || G.w.t - said.t >= 8)) {
      speak(a);
      G.saidAt[a.id] = { t: G.w.t, level: a.level };
      if (a.level === 2) red = true;
    }
    G.adviceLevel[a.id] = a.level;
  }
  if (red && G.pauseOnRed && G.speed > 0) {
    setSpeed(0);
    setTicker(['Pausa: un asesor da alarma roja. Revisa sus gráficas, ajusta y elige una velocidad para seguir.']);
  }
}

const lvlHtml = (n) => `${ic(NIVEL_ICONO[n], '')}${NIVEL_TXT[n]}`;

function speak(a) {
  const el = document.createElement('div');
  el.className = `toast advice ${LEVEL[a.level]}`;
  el.innerHTML = `<span class="t-ic">${ic(ICONO_ASESOR[a.id] ?? 'asesores', '')}</span><div class="t-cuerpo">
    <div class="who"><b></b><span class="lvl">${lvlHtml(a.level)}</span></div><div class="say"></div>
    <div class="acts"><button data-chart="${a.id}" aria-label="Ver en gráfica">${ic('graficas', '')}<span class="bt">Ver en gráfica</span></button><button data-dismiss aria-label="Descartar">${ic('cerrar', '')}</button></div></div>
    ${a.level < 2 ? '<i class="t-vida" style="--vida:14s"></i>' : ''}`;
  el.querySelector('.who b').textContent = a.name;
  el.querySelector('.say').textContent = a.say;
  $('#g-toasts').appendChild(el);
  if (a.level < 2) setTimeout(() => { el.remove(); recortarAvisos(); }, 14000);
  recortarAvisos();
}

function renderAdviceBadge() {
  const worst = Math.max(0, ...G.advice.map((a) => a.level));
  const n = G.advice.filter((a) => a.level > 0).length;
  const b = $('#adv-badge');
  b.hidden = !n;
  setText(b, String(n));
  const cls = `badge ${LEVEL[worst]}`;
  if (b.className !== cls) b.className = cls;
}

// Serie del asesor: la primera de a.series (×100 salvo las de eje propio), con sus líneas de referencia dentro de la escala.
const SERIES_CRUDAS = new Set(['gdp', 'firms', 'relocatedTotal']);
function sparkAsesor(a) {
  const k = a.series[0], esc = SERIES_CRUDAS.has(k) ? 1 : 100;
  const vals = G.w.hist.slice(-16).map((r) => (r[k] == null ? null : r[k] * esc)).filter((v) => v != null);
  const refs = (a.refs ?? []).map((r) => r.v);
  if (vals.length < 2) return { pts: '0,17 120,17', refs: [] };
  const todos = [...vals, ...refs.filter((r) => r > Math.min(...vals) - (Math.max(...vals) - Math.min(...vals) + 1) && r < Math.max(...vals) + (Math.max(...vals) - Math.min(...vals) + 1))];
  let lo = Math.min(...todos), hi = Math.max(...todos);
  const piso = Math.max(Math.abs((hi + lo) / 2) * 0.04, 1e-6), span = Math.max(hi - lo, piso), c = (hi + lo) / 2;
  lo = c - span / 2;
  const y = (v) => 30 - ((v - lo) / span) * 26;
  return { pts: vals.map((v, i) => `${((i / (vals.length - 1)) * 120).toFixed(1)},${y(v).toFixed(1)}`).join(' '), refs: refs.map((r) => y(r)).filter((yy) => yy > 1 && yy < 33) };
}

function construirAsesor(a) {
  const el = document.createElement('div');
  el.className = 'adv ok';
  el.dataset.id = a.id;
  el.innerHTML = `
    <div class="adv-head"><span class="adv-ic">${ic(ICONO_ASESOR[a.id] ?? 'asesores', '')}</span><b></b><span class="lvl"></span></div>
    <svg class="adv-spark" viewBox="0 0 120 34" preserveAspectRatio="none" aria-hidden="true"><line class="ref" x1="0" x2="120"/><line class="ref r2" x1="0" x2="120"/><polyline points=""/></svg>
    <p></p>
    <button data-chart="${a.id}">${ic('graficas', '')}Ver en gráfica</button>`;
  el.querySelector('b').textContent = a.name;
  const n = { el, lvl: el.querySelector('.lvl'), p: el.querySelector('p'), poly: el.querySelector('polyline'), refs: el.querySelectorAll('.ref'), nivel: -1 };
  H.adv.set(a.id, n);
  $('#advisors-body .advisors').append(el);
  return n;
}

function renderAdvisors() {
  const body = $('#advisors-body');
  if (!body.firstChild) {
    body.innerHTML = `
      <p class="hint">Cada asesor mira una señal temprana del modelo. Amarillo es atención; rojo, alarma. «Ver en gráfica» abre las series que lo muestran, con la línea de alerta punteada. La mini-línea es la serie principal de cada uno.</p>
      <div class="advisors"></div>
      <label class="tog"><input type="checkbox" id="pause-red" ${G.pauseOnRed ? 'checked' : ''}><span>Pausar el juego cuando un asesor da alarma roja</span></label>`;
  }
  // Los nodos de cada asesor se crean una vez; el orden por gravedad se pide con CSS (order), sin mover nodos.
  for (const a of G.advice) {
    const n = H.adv.get(a.id) ?? construirAsesor(a);
    if (n.nivel !== a.level) {
      n.el.className = `adv ${LEVEL[a.level]}`;
      n.lvl.innerHTML = lvlHtml(a.level);
      n.el.style.order = String(2 - a.level);
      n.nivel = a.level;
    }
    setText(n.p, a.say);
    const s = sparkAsesor(a);
    if (n.poly.getAttribute('points') !== s.pts) n.poly.setAttribute('points', s.pts);
    n.refs.forEach((l, i) => { const yy = s.refs[i]; l.toggleAttribute('hidden', yy == null); if (yy != null) { l.setAttribute('y1', yy.toFixed(1)); l.setAttribute('y2', yy.toFixed(1)); } });
  }
  const c = [0, 1, 2].map((n) => G.advice.filter((a) => a.level === n).length);
  $('#adv-resumen').innerHTML = `${c[2] ? `<b class="n-bad">${c[2]} en alarma</b> · ` : ''}${c[1] ? `<b class="n-warn">${c[1]} en atención</b> · ` : ''}${c[0]} tranquilos`;
}

function showAdvice(id) {
  const a = G.advice.find((x) => x.id === id);
  if (!a) return;
  G.picks = new Set(a.series);
  G.refs = a.refs;
  for (const c of $$('#chart-picks input')) c.checked = G.picks.has(c.dataset.s);
  const nota = $('#chart-note'), txt = document.createElement('span'), nom = document.createElement('b');
  nom.textContent = `${a.name}: `;
  txt.append(nom, a.say);
  nota.innerHTML = ic(ICONO_ASESOR[a.id] ?? 'asesores', '');
  nota.append(txt);
  nota.hidden = false;
  openWin('charts');
}

// ------------------------------------------------------------ gráficas

const SERIES = [
  ['gdp', 'PIB (billones)', '#f5b83d', 'y1'], ['growth', 'Crecimiento', '#9ccc65'], ['u', 'Desempleo', '#ef5350'],
  ['informality', 'Informalidad', '#a1887f'], ['poverty', 'Pobreza', '#ab47bc'], ['inflation', 'Inflación', '#ff9800'],
  ['debtGDP', 'Deuda/PIB', '#42a5f5'], ['spread', 'Spread', '#26c6da'], ['approval', 'Aprobación', '#66bb6a'],
  ['crime', 'Crimen (base = 100%)', '#e53935'], ['revenue', 'Recaudo/PIB', '#8d6e63'], ['deficit', 'Déficit/PIB', '#ec407a'],
  ['cushion', 'Colchón del mercado', '#00e5ff'], ['cushionDown', 'Colchón con una nota menos', '#80deea'], ['pDefault', 'Prob. de default', '#ff5252'],
  ['grievance', 'Malestar social', '#f06292'], ['monet', 'Emisión/PIB (trim.)', '#ffcc80'], ['sick', 'Población enferma', '#b39ddb'],
  ['firms', 'Empresas activas', '#90a4ae', 'y1'], ['relocatedTotal', 'Empresas que se fueron (acum.)', '#ff7043', 'y1'],
];

function buildChartPicks() {
  $('#chart-picks').innerHTML = SERIES.map(([k, label, c]) => `<label style="--c:${c}"><input type="checkbox" data-s="${k}" ${G.picks.has(k) ? 'checked' : ''}><i></i>${label}</label>`).join('');
  $('#chart-picks').addEventListener('change', (e) => {
    const k = e.target.dataset.s;
    if (e.target.checked) G.picks.add(k); else G.picks.delete(k);
    G.refs = [];
    $('#chart-note').hidden = true;
    renderChart();
  });
}

function renderChart() {
  // Chart.js solo lo usa esta ventana: se pide al abrirla y no con la página. Si no llega, se dice, y se vuelve a pedir la próxima vez.
  if (!window.Chart && G.graficas !== 'falló') {
    if (G.graficas) return;   // ya viene en camino
    G.graficas = 'pedidas';
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js';
    s.onload = s.onerror = () => { G.graficas = window.Chart ? 'listas' : 'falló'; renderChart(); };
    document.head.append(s);
    return;
  }
  const vacia = $('.chart-vacia');
  if (vacia) vacia.hidden = !!window.Chart;
  if (!window.Chart) { G.graficas = null; return; }
  const h = G.w.hist;
  const datasets = SERIES.filter(([k]) => G.picks.has(k)).map(([k, label, c, axis]) => ({
    label, borderColor: c, backgroundColor: c, pointRadius: 0, borderWidth: 2, yAxisID: axis ?? 'y',
    data: h.map((r) => (r[k] == null ? null : axis ? r[k] : r[k] * 100)),
  }));
  const labels = h.map((r) => `A${Math.floor(r.t / 4) + 1}T${(r.t % 4) + 1}`);
  for (const ref of G.refs) {
    datasets.push({ label: ref.label, data: h.map(() => ref.v), borderColor: '#cfd8dc', borderDash: [6, 4], borderWidth: 1.5, pointRadius: 0, yAxisID: 'y' });
  }
  if (!G.chart) {
    Chart.defaults.color = '#b4c0d3';
    Chart.defaults.borderColor = 'rgba(150,175,215,0.14)';
    Chart.defaults.font.family = "'Saira', 'Segoe UI', system-ui, sans-serif";
    G.chart = new Chart($('#g-chart'), {
      type: 'line', data: { labels, datasets },
      options: { animation: false, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        scales: { y: { title: { display: true, text: '%' } }, y1: { position: 'right', grid: { drawOnChartArea: false }, title: { display: true, text: 'billones' } } },
        plugins: { legend: { display: false } } },
    });
  }
  G.chart.data.labels = labels;
  G.chart.data.datasets = datasets;
  const right = SERIES.filter(([k, , , axis]) => axis && G.picks.has(k)).map(([, label]) => label);
  G.chart.options.scales.y1.display = right.length > 0;
  G.chart.options.scales.y1.title.text = right.join(' · ');
  G.chart.options.plugins.legend.display = G.refs.length > 0;
  G.chart.update();
}

// ------------------------------------------------------------ periódico, eventos y elecciones

const PRIORITY = { crisis: 0, politica: 1, social: 2, deuda: 3, externo: 4, fiscal: 5, empresas: 6 };

function renderNews() {
  const w = G.w, h = w.hist.at(-1);
  const recent = w.events.filter((e) => w.t - e.t < 4).sort((a, b) => PRIORITY[a.kind] - PRIORITY[b.kind] || b.t - a.t);
  const lead = recent[0]?.text ?? (h.growth > 0.03 ? `La economía crece ${pct(h.growth)} y el gobierno celebra` : 'Semana tranquila en la economía nacional');
  const rest = recent.slice(1, 7);
  const ops = [];
  if (w.policy.corpTax > NEIGHBOR_TAX + 0.15) ops.push(`Los gremios advierten: «con una renta de ${pct(w.policy.corpTax, 0)} contra 25\u00a0% en el vecino, las empresas se van a ir».`);
  if (h.crime > 1.15) ops.push('Columnistas piden más policía; economistas recuerdan que el desempleo también empuja el crimen.');
  if ((h.deficit ?? 0) > 0.05) ops.push(`Analistas: «un déficit de ${pct(h.deficit, 1)} del PIB no se financia para siempre; los mercados ya lo notan».`);
  if (h.informality > 0.58) ops.push(`Casi ${pct(h.informality, 0)} de los trabajadores son informales: no pagan parafiscales ni IVA, y tampoco tienen pensión.`);
  if (h.approval < 0.35) ops.push('Encuesta: la mayoría desaprueba al gobierno. La oposición ya habla de las próximas elecciones.');
  if (w.policy.monetization > 0) ops.push('El banco central financia al gobierno. Los ahorradores compran dólares.');
  if (!ops.length) ops.push('Editorial: gobernar es elegir qué problema dejar para después.');
  $('#news-body').innerHTML = `
    <div class="masthead"><div class="name">La Gaceta del País</div><div class="meta">Año ${Math.floor(w.t / 4) + 1}, trimestre ${(w.t % 4) + 1} · Edición nacional</div></div>
    <div class="lead">${lead}</div>
    <div class="cols">${rest.map((e) => `<p><b>${e.text.split(':')[0]}</b>${e.text.includes(':') ? e.text.slice(e.text.indexOf(':') + 1) : ''}</p>`).join('') || '<p>Sin más noticias esta semana.</p>'}</div>
    <div class="op">${ops.slice(0, 3).join(' ')}</div>`;
}
const NEIGHBOR_TAX = 0.25;

function handleEvents(list) {
  if (!list.length) return;
  const sorted = [...list].sort((a, b) => PRIORITY[a.kind] - PRIORITY[b.kind]);
  // Entran como mucho 2 noticias por trimestre en el computador (3 en el celular). Se agregan de menos a más importante,
  // así el más grave queda el último: el que se lee primero y el último en salir.
  for (const e of sorted.slice(0, movil() ? 3 : 2).reverse()) toast(e);
  setTicker(G.w.events.slice(-8).reverse().map((e) => e.text));
}

function recortarAvisos() {
  // Mazo en computador y celular: el último aviso va entero y los anteriores quedan plegados tras un «+N» (CSS). Tope de 4 en el mazo.
  const caja = $('#g-toasts'), max = 4;
  while (caja.children.length > max) caja.firstElementChild.remove();
  if (caja.children.length < 2) caja.classList.remove('abierto');
}

function toast(e) {
  const el = document.createElement('div');
  el.className = `toast ${e.kind}`;
  el.innerHTML = `<span class="t-ic">${ic(ICONO_NOTICIA[e.kind] ?? 'globo', '')}</span><div class="t-cuerpo"><span class="t-tipo">${TIPO_NOTICIA[e.kind] ?? ''}</span><p></p></div><i class="t-vida" style="--vida:6s"></i>`;
  el.querySelector('p').textContent = e.text;
  $('#g-toasts').appendChild(el);
  setTimeout(() => { el.remove(); recortarAvisos(); }, 6000);
  recortarAvisos();
}

function setTicker(items) {
  const run = $('#g-ticker .tk-run'), texto = items.join('   •   ');
  if (run.firstElementChild?.textContent === texto) return;   // el mismo mensaje no reinicia el desplazamiento
  const span = document.createElement('span');
  span.textContent = texto;
  span.style.animationDuration = `${Math.max(25, texto.length / 9)}s`;
  run.replaceChildren(span);
}

function checkElection() {
  const w = G.w;
  if (w.t % P.electionEvery !== 0 || G.shownElection.has(w.t)) return;
  G.shownElection.add(w.t);
  const h = w.hist.at(-1);
  const won = h.approval >= 0.4;
  const term = w.t / P.electionEvery;
  const final = won && term >= 2;
  setSpeed(0);
  terreno.afuera();
  $('#end-title').textContent = won ? (final ? 'Terminaste dos mandatos' : '¡Reelegido!') : 'Perdiste las elecciones';
  $('#win-end').classList.toggle('gano', won);
  $('#win-end').classList.toggle('perdio', !won);
  setText($('#end-kicker span'), `Elecciones · fin del año ${Math.floor(w.t / 4)}`);
  const sin = sinDecisiones(G.partida), ap = sin.hist.at(-1).approval, B = compararCon(sin, 'Sin tus decisiones');
  $('#end-body').innerHTML = `
    <p class="re-lead">${won ? `Tu coalición gana con <b>${pct(h.approval, 0)}</b> de aprobación.` : `Tu coalición saca <b>${pct(h.approval, 0)}</b>: necesitabas 40\u00a0%.`}
    ${w.outcome.default != null ? 'El país entró en default durante tu gobierno.' : 'El país nunca dejó de pagar.'}</p>
    <div class="re-medidor" style="--a:${Math.min(100, h.approval * 100).toFixed(1)}%;--meta:40%" role="img" aria-label="Aprobación ${pct(h.approval, 0)}, se necesitaba 40 %">
      <div class="re-pista"><i class="re-llena"></i><i class="re-meta"><span>Para reelegirte · 40\u00a0%</span></i></div>
      <div class="re-escala"><span>0\u00a0%</span><span>25\u00a0%</span><span>50\u00a0%</span><span>75\u00a0%</span><span>100\u00a0%</span></div>
    </div>
    <h3 class="re-tit">Lo que cambiaron tus decisiones</h3>
    <p class="re-como">${enFrase(B, 'Tus decisiones')} Cada cifra va del comienzo a hoy; debajo, cómo habría quedado el país con la misma suerte y sin nada de lo que decidiste${G.preset === 'statu_quo' ? '' : ', tampoco el paquete con el que empezaste'}.</p>
    ${B.html}
    ${terreno.balance() || `<p>Sin tus decisiones habrías sacado <b>${pct(ap, 0)}</b>${ap >= 0.4 === won ? '' : ap >= 0.4 ? ': habrías ganado' : ': habrías perdido'}.</p>`}
    <p class="hint">Exporta la partida para sumar tu resultado al experimento: ¿qué tan seguido deja de pagar el país según lo que cada quien cree?</p>
    <div class="row-end"><button data-act="export">${ic('exportar', '')}Exportar partida (JSON)</button>${final ? '' : `<button ${won ? 'class="primary"' : ''} data-act="continue">${won ? 'Seguir gobernando' : 'Seguir de todas formas'}</button>`}<button ${won ? '' : 'class="primary"'} data-act="new">Nueva partida</button></div>`;
  openWin('end');
}

const compararCon = (sin, comoSeDice) => comparar(G.w, sin, { num, pct, ic, notas: RATING_ORDER, sin: comoSeDice });

function exportGame() {
  const w = G.w;
  const data = {
    version: 1, source: 'juego', fronteras: !!w.fr, ideology: G.ideology || null, preset: G.preset, seed: w.seed, quarters: w.t,
    outcome: w.outcome, finalPolicy: w.policy, policyPath: w.policyHist,
    history: w.hist.map(({ t, gdp, growth, u, informality, poverty, inflation, debtGDP, spread, rating, status, deficit, approval, relocatedTotal, crime, strike }) =>
      ({ t, gdp, growth, u, informality, poverty, inflation, debtGDP, spread, rating, status, deficit, approval, relocatedTotal, crime, strike })),
  };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = `broken-countries-juego-semilla${w.seed}-t${w.t}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ------------------------------------------------------------ ventanas

function cerrarMenus() {
  for (const [sel, btn] of [['.g-top', '.g-stats-toggle'], ['.g-tools', '.g-more']]) {
    $(sel)?.classList.remove('abierto');
    $(btn)?.setAttribute('aria-expanded', 'false');
  }
}

function openWin(name) {
  if (name === 'help' && !$('#win-new').hidden) G.volverATitulo = true;   // «Cómo se juega» desde el título vuelve al título
  else if (name !== 'new') G.volverATitulo = false;
  for (const x of $$('.win')) if (x.id !== `win-${name}`) x.hidden = true;
  const win = $(`#win-${name}`);
  // Las ventanas donde se decide paran el tiempo; closeWins lo reanuda a la misma velocidad.
  if (['budget', 'laws', 'debt', 'trade'].includes(name) && G.speed > 0) { G.pausaVentana = G.speed; setSpeed(0); }
  if (name === 'new') { guardarPartida(); pintarGuardada(); }
  if (name === 'budget') renderBudget();
  if (name === 'laws') renderLaws();
  if (name === 'debt') renderDebt();
  if (name === 'trade') renderTrade();
  if (name === 'news') renderNews();
  if (name === 'advisors') renderAdvisors();
  win.hidden = false;
  if (name === 'charts') renderChart();
  for (const b of $$('.g-tools [data-win]')) b.classList.toggle('on', b.dataset.win === name);
  const desdeTitulo = name === 'help' && G.volverATitulo;   // la ayuda abierta desde el título conserva el fondo del título
  document.body.classList.toggle('en-titulo', name === 'new' || desdeTitulo);
  cerrarMenus();
  // GANCHO 6: título y elecciones ponen la escena en órbita detrás de la ventana, con la zona segura a su derecha.
  const fondo = name === 'new' || name === 'end';
  iso.modo = fondo || desdeTitulo ? 'fondo' : 'juego';
  medirZonaSegura(fondo ? ventanaFondo(name) : null);
}

// Cerrar la portada sin haber empezado ninguna partida es empezar la que está marcada: detrás solo hay un país en pausa que no responde.
function cerrar() {
  if (G.sinEmpezar && !$('#win-new').hidden) $('#new-go').click(); else closeWins();
}

function closeWins() {
  document.body.classList.remove('arranque');   // la portada solo entra sin animarse la primera vez
  for (const x of $$('.win')) x.hidden = true;
  for (const b of $$('.g-tools [data-win]')) b.classList.remove('on');
  cerrarMenus();
  if (G.volverATitulo) { G.volverATitulo = false; openWin('new'); return; }
  document.body.classList.remove('en-titulo');
  if (G.pausaVentana) { setSpeed(G.pausaVentana); G.pausaVentana = 0; }
  iso.modo = 'juego';
  medirZonaSegura();
}

// La ventana de título ocupa todo el visor (la columna de texto va a la izquierda y la escena orbita a la derecha), así que la zona
// segura no es la ventana entera sino la columna del panel; en el celular, la franja de arriba que deja ver el mapa.
function ventanaFondo(name) {
  const win = $(`#win-${name}`);
  if (name !== 'new') return win;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize), cab = win.querySelector('.ti-hero');
  const hero = cab.getBoundingClientRect(), panel = win.querySelector('.ti-panel').getBoundingClientRect();
  const rect = movil()
    ? { left: 0, right: innerWidth, top: hero.top + parseFloat(getComputedStyle(cab).paddingTop), bottom: innerHeight }
    : { left: 0, right: panel.right + rem, top: 0, bottom: innerHeight };
  return { hidden: false, getBoundingClientRect: () => rect };
}

// GANCHO 5 (INV): zona segura = el lienzo menos los paneles fijos (.g-top, .g-tools, #g-ticker; en el celular también el dock).
// Se le pasa a iso.zonaSegura como insets en px { top, right, bottom, left } y, aparte, el rectángulo de #g-region
// (bordes en px del lienzo) a iso.panelRegion cuando está abierta. IsoView los ignora.
function medirZonaSegura(ventana = null) {
  const lienzo = iso.canvas ?? $('#iso');
  const C = lienzo.getBoundingClientRect();
  if (!C.width || !C.height) return;
  const z = { top: 0, right: 0, bottom: 0, left: 0 };
  const acumular = (el) => {
    if (!el || el.hidden) return;
    const R = el.getBoundingClientRect();
    const x0 = Math.max(R.left, C.left), x1 = Math.min(R.right, C.right), y0 = Math.max(R.top, C.top), y1 = Math.min(R.bottom, C.bottom);
    if (x1 <= x0 || y1 <= y0) return;           // no toca el lienzo (con la vista 2D los paneles quedan fuera de él)
    if (x1 - x0 >= 0.6 * C.width) { if ((y0 + y1) / 2 < (C.top + C.bottom) / 2) z.top = Math.max(z.top, y1 - C.top); else z.bottom = Math.max(z.bottom, C.bottom - y0); }
    else if ((x0 + x1) / 2 < (C.left + C.right) / 2) z.left = Math.max(z.left, x1 - C.left);
    else z.right = Math.max(z.right, C.right - x0);
  };
  for (const sel of ['.g-top', '.g-tools', '#g-ticker', '#mesa-lado', '#toque-lado']) acumular($(sel));
  if (terreno.dentro && movil()) acumular($('#toque-guia'));   // INV: con el país a la vista no cuenta: correría el encuadre y la foto de arranque no coincidiría
  const obras = $('#toque-obras');   // por dentro de una baldosa la barra es alta y taparía los lotes de abajo
  if (terreno.dentro && obras.offsetHeight) z.bottom = Math.max(z.bottom, C.bottom - obras.getBoundingClientRect().top);
  acumular(ventana);
  let panel = null;
  const reg = $('#g-region');
  if (reg && !reg.hidden) { const R = reg.getBoundingClientRect(); panel = { left: R.left - C.left, top: R.top - C.top, right: R.right - C.left, bottom: R.bottom - C.top }; }
  const firma = JSON.stringify([z, panel]);
  if (firma === G.firmaZona) return;
  G.firmaZona = firma;
  iso.zonaSegura = z;
  iso.panelRegion = panel;
}

function act(name) {
  const w = G.w;
  if (name === 'negotiate') jugar('negociar');
  else if (name === 'open-debt') openWin('debt');
  else if (name === 'default') jugar('impago');
  else if (name === 'restructure') jugar('reestructurar', +$('#haircut').value);
  else if (name === 'settle') jugar('pagarPleitos');
  else if (name === 'deselect') { G.selected = iso.selected = null; }
  else if (name === 'reset-budget') { for (const [k] of [...TAX_ROWS, ...SPEND_ROWS]) w.policy[k] = G.base[k]; renderBudget(); }
  else if (name === 'export') exportGame();
  else if (name === 'continue') { closeWins(); setSpeed(G.resume); }
  else if (name === 'new') { openWin('new'); return; }
  const fresh = w.events.slice(G.seenEvents);
  G.seenEvents = w.events.length;
  handleEvents(fresh);
  refresh();
}

// ------------------------------------------------------------ arranque

// La mesa (varias personas en este computador): sus reglas y pantallas están en src/mesa/.
const mesa = crearControl({
  G, ic, num, pct, vista: () => iso, abrirNueva: () => openWin('new'), jugar, guardar: () => guardarPartida(),
  balance: (sin) => { const B = compararCon(sin, 'Sin ustedes'); return `<p class="re-como">${enFrase(B, 'Sus decisiones')} Cada cifra va del comienzo a hoy; debajo, cómo habría quedado el país con la misma suerte si nadie lo gobernara.</p>${B.html}`; },
  // Sin paso, solo saca los avisos que las reglas dejaron en w.events al firmar algo.
  correr(paso) {
    if (paso) { tick(performance.now(), paso); return; }
    const nuevos = G.w.events.slice(G.seenEvents);
    G.seenEvents = G.w.events.length;
    handleEvents(nuevos);
  },
});

// En el terreno (el país, baldosa por baldosa): reglas y pantallas en src/toque/. Es la partida de una persona con eso encima.
const terreno = crearTerreno({
  G, ic, num, vista: () => iso, jugar,
  // El reloj del trimestre arranca de nuevo: el que venía corriendo no se suma al que se acaba de pasar.
  pasar() { G.last = performance.now(); G.frac = 0; tick(); },
  medir: () => medirZonaSegura(),
  avisar() { G.seenEvents = G.w.events.length; },   // lo que se acaba de hacer ya se ve en el mapa: no sale además como aviso
  guiaVista: (ya) => (ya ? guardar('bc-guia', '1') : leer('bc-guia', '')),   // la guía de la primera partida sale una vez por navegador
});

function empezarTerreno(seed = 1, vuelta = null, pasos = []) {
  const inicio = vuelta?.inicio ?? { modo: 'terreno', seed, fenomenos: 1 + Math.floor(Math.random() * 1e5) };
  newGame({ seed, modo: 'terreno', vuelta });
  closeWins();
  setSpeed(0);
  G.partida.Q = terreno.empezar(inicio.fenomenos, vuelta?.Q);
  anotarDesde(inicio, pasos);
  const lote = pasos.findLast(([que]) => que === 'entrar' || que === 'salir');
  if (lote?.[0] === 'entrar') jugar('salir', lote[1]);   // se cerró la página mirando un lote por dentro; se retoma sobre el mapa
  medirZonaSegura();
  iso.fit();
  if (!vuelta) setTicker(['Ganas si llegas a las elecciones con 40 % de aprobación. Tienes cinco acciones por trimestre. Toca un barrio para entrar y construir lote por lote. El presupuesto, las leyes y la deuda siguen en el menú.']);
}

function elegirModo(modo) {
  const varias = modo === 'varias';
  $('#new-terreno').hidden = modo !== 'terreno';
  $('#new-una').hidden = modo !== 'una';
  $('#new-varias').hidden = !varias;
  pintarGuardada();
}

// La partida guardada del modo que está marcado: una por modo.
function pintarGuardada() {
  const modo = $('#new-modo input:checked').value, g = guardada(modo), f = g?.ficha;
  $('#new-guardada').hidden = !g;
  $('#new-go').classList.toggle('primary', !g);
  $('#new-go').firstChild.data = g ? 'Empezar otra' : modo === 'varias' ? 'Empezar la partida' : 'Empezar a gobernar';
  $('#new-falla').hidden = true;
  if (!g) return;
  const anio = Math.floor(f.t / 4) + 1;
  setText($('#new-seguir small'), f.fin ? `Terminada: ver el resultado · ${f.quienes.join(', ')}` : f.quienes ? `Año ${Math.min(anio, g.inicio.anios)} de ${g.inicio.anios} · ${f.quienes.join(', ')}` : `Año ${anio}, trimestre ${(f.t % 4) + 1} · ${pct(f.aprobacion, 0)} de aprobación`);
}

function seguir() {
  const modo = $('#new-modo input:checked').value, g = guardada(modo), P = g && retomar(g, iso.map, () => iso.oc);
  if (!P) { $('#new-falla').hidden = false; return; }
  const { seed, preset, ideology } = g.inicio;
  P.inicio = g.inicio;
  if (modo === 'terreno') empezarTerreno(seed, P, g.pasos);
  else {
    if (P.M) { mesa.terminar(); mesa.retomar(P.M, g.pantalla); }
    newGame({ seed, preset, ideology, modo, mundo: P.M ? P.w : null, vuelta: P });
    closeWins();
    setSpeed(0);
    anotarDesde(g.inicio, g.pasos);
    if (P.M) { mesa.mostrar(); medirZonaSegura(); }
  }
  if (!P.M && P.w.t > 0) checkElection();   // se cerró con el resultado en pantalla
}

function empezarMesa() {
  const jugadores = leerFormulario($('#mesa-form'));
  $('#mesa-falta').hidden = jugadores.length >= 2;
  if (jugadores.length < 2) return;
  mesa.terminar();
  const seed = Math.max(1, +$('#new-seed').value || 1);
  const inicio = { modo: 'varias', seed, jugadores, anios: 8 };
  newGame({ seed, modo: 'varias', mundo: mesa.crear(inicio) });
  closeWins();
  setSpeed(0);
  anotarDesde(inicio);
  mesa.mostrar();
  medirZonaSegura();
}

// Los <select> ocultos (#new-ideology, #new-preset, #aj-calidad, #aj-hora) son la fuente de verdad: game.js lee su .value.
// Los radios de la interfaz los reflejan y, al cambiar, los sincronizan (y disparan 'change' si hay quien escuche).
function enlazarRadios(grupo, select, { evento = false } = {}) {
  const sel = $(select);
  const marcar = () => { for (const r of $$(`${grupo} input[type=radio]`)) r.checked = r.value === sel.value; };
  for (const r of $$(`${grupo} input[type=radio]`)) r.addEventListener('change', () => { sel.value = r.value; if (evento) sel.dispatchEvent(new Event('change', { bubbles: true })); });
  marcar();
  return marcar;
}

function init() {
  construirHUD();
  buildLayers();
  buildChartPicks();
  const paquetes = STRATEGIES.filter((s) => !s.dynamic);
  $('#new-preset').innerHTML = paquetes.map((s) => `<option value="${s.id}">${s.name}</option>`).join('');
  $('#paq-radios').innerHTML = paquetes.map((s, i) => `<label><input type="radio" name="paquete" value="${s.id}" ${i === 0 ? 'checked' : ''}><span><b>${s.name}</b><small>${s.desc}</small></span></label>`).join('');
  try { $('#new-ideology').value = localStorage.getItem('bc-ideology') ?? ''; } catch { /* sin almacenamiento */ }
  const marcada = $('#ideo-radios input:checked');   // lo que se escogió antes de que llegara este archivo manda sobre lo guardado
  if (!marcada.defaultChecked) $('#new-ideology').value = marcada.value;
  // La portada abre en el modo de la última partida guardada, si no se había escogido otro.
  const ultima = MODOS.map(guardada).filter(Boolean).sort((a, b) => b.cuando - a.cuando)[0], modo0 = $('#new-modo input:checked');
  if (ultima && modo0.defaultChecked) $(`#new-modo [value="${ultima.inicio.modo}"]`).checked = true;
  enlazarRadios('#ideo-radios', '#new-ideology');
  enlazarRadios('#paq-radios', '#new-preset');
  $('#new-body').addEventListener('click', (e) => {
    const b = e.target.closest('[data-semilla]');
    if (b) $('#new-seed').value = Math.max(1, (+$('#new-seed').value || 1) + +b.dataset.semilla);
  });

  for (const b of $$('.g-speed button')) b.addEventListener('click', () => setSpeed(+b.dataset.speed));
  document.addEventListener('click', (e) => {
    const w = e.target.closest('[data-win]');
    if (w) { const win = $(`#win-${w.dataset.win}`); if (win) { if (win.hidden) openWin(w.dataset.win); else closeWins(); } }
    if (e.target.closest('[data-close]')) cerrar();
    const a = e.target.closest('[data-act]');
    if (a) act(a.dataset.act);
    const c = e.target.closest('[data-chart]');
    if (c) showAdvice(c.dataset.chart);
    if (e.target.closest('[data-dismiss]') || c?.closest('.toast')) { e.target.closest('.toast')?.remove(); recortarAvisos(); }
    // celular: plegables de la barra, del dock, de demanda/capas, de la región y del mazo de avisos
    if (e.target.closest('.g-stats-toggle')) { const o = $('.g-top').classList.toggle('abierto'); $('.g-stats-toggle').setAttribute('aria-expanded', String(o)); }
    else if (!e.target.closest('.g-top')) { $('.g-top').classList.remove('abierto'); $('.g-stats-toggle').setAttribute('aria-expanded', 'false'); }
    if (e.target.closest('.g-more')) { const o = $('.g-tools').classList.toggle('abierto'); $('.g-more').setAttribute('aria-expanded', String(o)); }
    else if (!e.target.closest('.g-tools-mas')) { $('.g-tools').classList.remove('abierto'); $('.g-more').setAttribute('aria-expanded', 'false'); }
    for (const sel of ['.g-demand', '.g-layers']) {
      const p = $(sel);
      if (e.target.closest(`${sel} h3`)) p.classList.toggle('abierto');
      else if (!e.target.closest(sel)) p.classList.remove('abierto');
    }
    if (movil() && e.target.closest('.rg-head') && !e.target.closest('.x')) alternarRegion();
    const av = $('#g-toasts');
    if (e.target.closest('#g-toasts') && !e.target.closest('button')) av.classList.toggle('abierto', e.target === av || !av.classList.contains('abierto') || !!e.target.closest('.toast:not(:last-child)'));
    else if (!e.target.closest('#g-toasts')) av.classList.remove('abierto');
  });
  // Cualquier deslizador del juego pinta su relleno (--p) al moverse.
  document.addEventListener('input', (e) => { if (e.target.matches?.('input[type=range]')) pintarSlider(e.target); });
  // TRAMPA: con el dedo, el deslizador salta apenas se toca. Si el gesto resulta ser deslizar la página, llega pointercancel: se devuelve el valor de antes.
  let previa = null;
  document.addEventListener('pointerdown', (e) => { previa = e.target.matches?.('input[type=range]') ? e.target.value : null; });
  document.addEventListener('pointercancel', (e) => {
    if (previa === null || !e.target.matches?.('input[type=range]')) return;
    e.target.value = previa; e.target.dispatchEvent(new Event('input', { bubbles: true }));
  });
  $('#advisors-body').addEventListener('change', (e) => { if (e.target.id === 'pause-red') G.pauseOnRed = e.target.checked; });
  bindControls($('#budget-body'), renderBudget);
  $('#laws-body').addEventListener('input', (e) => {
    const law = e.target.closest('.law[data-k]');
    if (law) { setPolicy(G.w, { [law.dataset.k]: +e.target.value }); setText(law.querySelector('b'), fmtLever(lever(law.dataset.k), +e.target.value)); notaTramites(); }
  });
  $('#laws-body').addEventListener('change', (e) => { if (e.target.dataset.tog) setPolicy(G.w, { [e.target.dataset.tog]: e.target.checked }); });
  $('#trade-body').addEventListener('click', (e) => {
    const id = e.target.closest('[data-acuerdo]')?.dataset.acuerdo;
    if (id) { setPolicy(G.w, { acuerdos: alternarAcuerdo(G.w, id) }); renderTrade(); }
  });
  $('#debt-body').addEventListener('input', (e) => { if (e.target.id === 'haircut') setText($('#haircut-v'), pct(+e.target.value, 0)); });
  $('#mesa-form').innerHTML = formulario(REGIONS);
  $('#mesa-form').addEventListener('input', () => { $('#mesa-falta').hidden = true; });
  for (const r of $$('#new-modo input')) r.addEventListener('change', () => elegirModo(r.value));
  $('#new-go').addEventListener('click', () => {
    const modo = $('#new-modo input:checked').value;
    if (modo === 'varias') { empezarMesa(); return; }
    if (modo === 'terreno') { empezarTerreno(Math.max(1, +$('#new-seed').value || 1)); return; }
    const ideology = $('#new-ideology').value;
    try { localStorage.setItem('bc-ideology', ideology); } catch { /* sin almacenamiento */ }
    const inicio = { modo, seed: Math.max(1, +$('#new-seed').value || 1), preset: $('#new-preset').value, ideology };
    newGame(inicio);
    anotarDesde(inicio);
    closeWins();
    setSpeed(2);
  });
  $('#new-seguir').addEventListener('click', seguir);
  // Lo que se cambió en el Presupuesto o en las leyes y todavía no pasó un trimestre. En el celular, salir de la página muchas veces solo avisa que se ocultó.
  addEventListener('pagehide', guardarPartida);
  document.addEventListener('visibilitychange', () => { if (document.hidden) guardarPartida(); });
  addEventListener('beforeunload', (e) => { guardarPartida(); if (G.sinGuardar && G.libreta) e.preventDefault(); });
  addEventListener('keydown', (e) => {
    if (e.target.matches?.('input, select, textarea') && !(e.key === 'Escape' && e.target.type === 'range')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;   // Ctrl+D, Ctrl+L… son del navegador
    if (e.key === 'Escape') { cerrar(); return; }
    if (document.body.classList.contains('en-titulo')) return;   // en el título no hay mapa ni ventanas que abrir
    if (e.code === 'Space') { e.preventDefault(); setSpeed(G.speed ? 0 : G.resume); }
    const k = { a: 'advisors', b: 'budget', l: 'laws', d: 'debt', c: 'trade', g: 'charts', p: 'news' }[e.key.toLowerCase()];
    if (mesa.activa && ['advisors', 'budget', 'laws', 'debt', 'trade'].includes(k)) return;
    if (k) openWin(k);
    if (e.key === '+' || e.key === '=') iso.zoomBy(1.25);
    if (e.key === '-') iso.zoomBy(0.8);
    if (e.key === '0') iso.recenter();
    // GANCHO 7: Q y E giran ±45° (solo la vista 3D lo implementa).
    if (e.key === 'q' || e.key === 'Q') iso.rotateBy?.(-Math.PI / 4);
    if (e.key === 'e' || e.key === 'E') iso.rotateBy?.(Math.PI / 4);
  });
  // Espacio sobre un botón enfocado activaba el botón además de pausar: se anula el clic al soltar.
  addEventListener('keyup', (e) => { if (e.code === 'Space' && !e.target.matches?.('input, select, textarea')) e.preventDefault(); });
  $('.g-zoom').addEventListener('click', (e) => {
    const z = e.target.closest('button')?.dataset.zoom;
    if (z === 'in') iso.zoomBy(1.25);
    else if (z === 'out') iso.zoomBy(0.8);
    else if (z === 'fit') iso.recenter();
    else if (z === 'rotl') iso.rotateBy?.(-Math.PI / 4);
    else if (z === 'rotr') iso.rotateBy?.(Math.PI / 4);
  });
  soloCon3D();

  conectarVista();
  // Letra grande del sistema: la raíz va en rem, así que su tamaño en px dice cuánto escala el usuario (16 px = 100 % en el celular).
  const medirLetra = () => document.documentElement.classList.toggle('letra-grande', movil() && parseFloat(getComputedStyle(document.documentElement).fontSize) >= 20);
  medirLetra();
  addEventListener('resize', () => { medirLetra(); medirZonaSegura(); });
  for (const [id, k, d] of [['#aj-calidad', 'bc-calidad', 'auto'], ['#aj-hora', 'bc-hora', 'ciclo']]) { const el = $(id); if (el) el.value = leer(k, d); }
  enlazarRadios('#aj-calidad-r', '#aj-calidad', { evento: true });
  enlazarRadios('#aj-hora-r', '#aj-hora', { evento: true });
  $('#aj-hora')?.addEventListener('change', (e) => { guardar('bc-hora', e.target.value); iso.hora = e.target.value === 'dia' ? 16 : 'ciclo'; });
  $('#aj-calidad')?.addEventListener('change', (e) => cambiarCalidad(e.target.value));

  const en3D = document.body.classList.contains('vista-3d');
  if (prueba) arrancarPrueba(prueba);
  else if (en3D && new URLSearchParams(location.search).has('toque')) empezarTerreno();   // ?toque entra directo al terreno
  else {
    newGame({});
    setSpeed(0);
    openWin('new');
    G.sinEmpezar = true;
  }
  window.__juego = { listo: true, prueba, G, mesa, terreno, get iso() { return iso; } };
  requestAnimationFrame(loop);
  // Lo que se tocó antes de que este archivo llegara: los radios ya cambiaron solos y los botones los anotó index.html.
  elegirModo($('#new-modo input:checked').value);
  removeEventListener('click', window.__anotar);
  for (const b of window.__botones ?? []) if (!b.closest('[hidden]')) b.click();
  if (iso instanceof VistaEnEspera) llegada = traerVista().catch(sinMapa);
}

// Los botones de giro y «En el terreno» solo tienen sentido con la vista 3D.
function soloCon3D() {
  const en3D = document.body.classList.contains('vista-3d');
  for (const b of $$('.g-zoom [data-zoom^="rot"]')) b.hidden = !en3D;
  const terr = $('#new-modo [value="terreno"]');
  terr.closest('label').hidden = !en3D;
  if (!en3D && terr.checked) { $('#new-modo [value="una"]').checked = true; elegirModo('una'); }
}

// La vista en espera (iso) deja su lugar a la 3D, o a la clásica si la 3D no se pudo armar.
// INV: lo que se jugó mientras se preparaba cuenta: si el país cambió, se prepara otra vez con lo último; a la tercera se muestra sin esperar más.
async function traerVista(opciones = {}) {
  const lenta = setTimeout(() => toast({ kind: 'info', text: 'El mapa sigue llegando: la conexión está lenta. Puedes seguir gobernando.' }), 12000);
  const espera = iso, nueva = await crearVista($('#iso'), prueba, { ...opciones, map: espera.map }), en3D = document.body.classList.contains('vista-3d');
  clearTimeout(lenta);
  if (en3D) {
    let visto = null;
    for (let k = 0; k < 3 && visto !== espera.cambios; k++) { visto = espera.cambios; nueva.oc.continuar(espera.oc); await nueva.preparar(G.w, performance.now() - 2000); }   // 2 s atrás: los edificios de la foto ya están en pie, no se levantan otra vez
    if (visto !== espera.cambios) { nueva.oc.continuar(espera.oc); nueva.sync(G.w); }
  } else {
    soloCon3D();
    if (terreno.activa) { newGame({}); setSpeed(0); openWin('new'); }   // INV: antes del relevo: la clásica no sabe salir del terreno
    nueva.sync(G.w);
  }
  const { toque } = espera;
  iso = nueva;
  conectarVista();
  paintOverlay();
  iso.selected = G.selected;
  iso.fit();   // el rumbo lo pone el encuadre del juego: la órbita de la portada arranca de ahí, como en la foto
  iso.modo = espera.modo;
  if (espera.hora != null) iso.hora = espera.hora;
  G.firmaZona = null;
  const fondo = ['new', 'end'].find((n) => !$(`#win-${n}`).hidden);
  medirZonaSegura(fondo ? ventanaFondo(fondo) : null);
  if (espera.estado && iso.modo === 'juego') iso.estadoCamara = espera.estado; else iso.fit();
  espera.pedido?.(iso);
  if (mesa.activa) mesa.pintar();   // los nombres de quienes gobiernan van en el mapa
  // INV: el ciclo de dibujo ya tiene pedido el próximo cuadro; esto corre después, con el mapa dibujado debajo de la foto.
  requestAnimationFrame(() => {
    espera.dispose();
    const foto = $('#foto');
    if (foto) { foto.classList.add('fuera'); setTimeout(() => foto.remove(), 300); }
    if (toque && iso.modo === 'juego' && $$('.win').every((x) => x.hidden)) iso.tocarEn?.(toque.x, toque.y);
  });
}

// Ni la 3D ni la clásica llegaron: la foto se queda y se dice qué pasó.
function sinMapa(e) {
  console.error('El mapa no llegó:', e);
  toast({ kind: 'crisis', text: 'El mapa no terminó de llegar. Revisa la conexión y vuelve a cargar la página.' });
}

// Clics y puntero de la vista (se vuelven a conectar al cambiar de nivel de calidad en vivo).
function conectarVista() {
  if (iso.oc) iso.oc.fijas = terreno.fijas;   // la vista nueva trae otra Ocupacion
  iso.onSelect = (id, tile, sx, sy) => { if (terreno.activa && terreno.tocar(id, tile, sx, sy)) { id = null; $('#g-tip').hidden = true; } else if (!mesa.activa) id ??= tile?.pais ?? null; G.selected = iso.selected = id; renderRegion(); medirZonaSegura(); };
  iso.onTope = (tile) => { if (!terreno.activa || !terreno.tope(tile)) return false; $('#g-tip').hidden = true; G.selected = iso.selected = null; renderRegion(); medirZonaSegura(); return true; };
  iso.onHover = (t, x, y) => {
    const tip = $('#g-tip');
    const r = t && G.w.regions.find((q) => q.id === t.region), v = t && !r && G.w.fr?.paises.find((q) => q.id === t.pais), toque = terreno.activa ? terreno.encima(t, x, y) : null;
    if (!t || (!r && !v)) { tip.hidden = true; return; }
    tip.hidden = false;
    tip.innerHTML = toque ?? (r
      ? `<b>${r.name}</b><br>Desempleo ${pct(r.u)} · informalidad ${pct(r.informality, 0)}<br>Crimen ${Math.round((r.crime / r.crimeBase) * 100)} · salud ${num(r.health, 2)}<br><span class="muted">Clic para ver y priorizar inversión</span>`
      : `<b>${v.name}</b><br>Tensión ${Math.round(100 * v.T)} de 100${v.cerrada ? ' · frontera cerrada' : ''}${t.region ? `<br>${G.w.relocated.length} empresas se mudaron aquí` : ''}<br><span class="muted">Clic para ver la frontera y el comercio</span>`);
    tip.style.left = `${Math.min(x + 14, $('#g-stage').clientWidth - 250)}px`;
    tip.style.top = `${y + 14}px`;
  };
}

// GANCHO 8 (INV): partida de prueba (escenas.js): newGame con la semilla y el paquete, avanzar(T), luego capa, región,
// ventana y vista, velocidad 0 y sin la ventana «Nueva partida» (salvo la escena «inicio»). Nada se fuerza: es una corrida real.
function arrancarPrueba(P) {
  newGame({ seed: P.semilla, preset: P.paquete });
  avanzar(P.trimestres);
  if (P.capa) { const i = LAYERS.findIndex((l) => l.key === P.capa); if (i > 0) aplicarCapa(i); }
  if (P.region) { G.selected = iso.selected = P.region; renderRegion(); }
  if (P.ventana) openWin(P.ventana);
  medirZonaSegura(P.ventana === 'new' || P.ventana === 'end' ? ventanaFondo(P.ventana) : null);
  if (P.vista && P.vista !== 'fondo') iso.enfocar?.(P.vista);
  setSpeed(0);
}

// GANCHO 9: Ajustes (#win-ajustes, selects #aj-calidad y #aj-hora). Entre niveles 3D se cambia en vivo (la vista en espera entra
// por la de antes y traerVista pone la nueva, con la misma cámara); entre 2D y 3D hay que recargar, con aviso.
const leer = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };

function cambiarCalidad(nivel) {
  guardar('bc-calidad', nivel);
  const es3D = document.body.classList.contains('vista-3d');
  if (es3D !== (nivel !== '2d')) {
    const aviso = $('#aj-aviso');
    if (aviso) aviso.textContent = 'La vista cambia al recargar la página…';
    setTimeout(() => location.reload(), 900);
    return;
  }
  if (!es3D) return;
  llegada = llegada.then(() => {
    if (!document.body.classList.contains('vista-3d')) return;   // la 3D que se esperaba no se pudo armar
    const vieja = iso, foto = document.createElement('canvas');   // el último cuadro tapa el lienzo mientras se arma la otra calidad
    vieja.draw(performance.now());
    foto.id = 'foto'; foto.width = vieja.canvas.width; foto.height = vieja.canvas.height;
    foto.getContext('2d').drawImage(vieja.canvas, 0, 0);
    vieja.canvas.after(foto);
    iso = new VistaEnEspera(vieja.canvas, { map: vieja.map, oc: vieja.oc, estado: vieja.estadoCamara });
    iso.modo = vieja.modo;
    iso.sync(G.w);
    vieja.dispose();
    return traerVista({ calidad: nivel === 'auto' ? undefined : nivel });
  }).catch(sinMapa);
}

init();
