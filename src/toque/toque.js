// Pantallas de «en el terreno»: el país se toca baldosa por baldosa. Las reglas están en reglas.js; aquí se pinta y se pide.
// INV: solo con la vista 3D (usa vista.resaltar y vista.puntoDe). El país se sigue gobernando con las ventanas de siempre.
import * as R from './reglas.js';
import { BORDERS } from '../config.js';
import { vendeRegion } from '../comercio.js';
import { MEDIO } from '../game/map.js';
import { CASAS, CLIMA, casaDe } from '../game/clima.js';
import { FAMILIAS, RIOS, USOS, nombreDeUso, sierraDe, textoDeUso } from '../game/campo.js';
import { LINEAS } from '../game/transporte.js';
import { producto, puedeVolver } from './campo.js';
import { CHICAS, celdas, conRed, porQueNo } from './interior.js';
import { EN_PUESTO, OFICIOS, condiciones } from './negocios.js';

const MARCA = { elegida: '#ffc23d', lote: '#3ddc8c', alcance: '#5cc8ff', falta: '#ff6b6b', aviso: '#ffb020' };
const MANO = { ...CHICAS, ...R.EN_CASA, ...EN_PUESTO, quitar: { nombre: 'Quitar', icono: 'cerrar', costo: 0, hace: 'Quita una obra, un tramo de calle o de tubería.' } };
const BARRA = ['reparar', 'tubo', 'calle', 'poste', 'techo', 'titulo', 'salud', 'escuela', 'policia', 'muro', 'bomberos', 'cancha', 'parque', 'tienda', 'mercado', 'quitar'];
const BARRA_NEGOCIO = ['equipo', 'capaz', 'formal', 'comedor', 'jardin', 'paneles', 'bodega', 'refuerzo', 'arreglar', 'quitar'];
const ICONO = { servicios: 'tienda', agro: 'agro', mineria: 'mineria', tecnologia: 'chip' };
const MS_FLOTA = 2600;
// Por familia del campo: icono y cómo se cuentan.
const EN_EL_CAMPO = { agro: ['agro', 'de cultivos'], ganado: ['tienda', 'de ganado'], mina: ['mineria', 'de minas con permiso'], minailegal: ['alarma', 'de minería ilegal'], coca: ['alarma', 'de coca'], monte: ['globo', 'sin uso'] };
// De dónde sale la aprobación (m.porque en model.js, más lo del terreno): cómo se dice si suma y si resta.
const PORQUE = {
  empleo: ['el empleo', 'el desempleo'], pobreza: ['menos pobreza', 'la pobreza'], precios: ['los precios estables', 'la inflación'], crecimiento: ['una economía que crece', 'una economía que crece poco'],
  subsidios: ['los subsidios', 'el recorte de subsidios'], gasto: ['el gasto en educación, vías y policía', 'el recorte en educación, vías o policía'], salud: ['el gasto en salud', 'el recorte en salud'], crimen: ['menos crimen', 'el crimen'],
  paro: ['', 'el paro'], impuestos: ['', 'los impuestos nuevos'], recorte: ['', 'el recorte de emergencia'], deuda: ['', 'no haber pagado la deuda'], fronteras: ['menos tensión en las fronteras o menos desplazados', 'la tensión en las fronteras o los desplazados'], terreno: ['lo que hiciste en el mapa', 'el malestar en las regiones'], casas: ['', 'las casas dañadas sin reparar'],
};

// jugar(paso, …): lo que cambia el país pasa por ahí y queda en la partida guardada (partida.js). Aquí, de reglas.js solo se lee.
export function crearTerreno({ G, ic, num, vista, jugar, pasar, avisar, medir, guiaVista }) {
  const $ = (s) => document.querySelector(s);
  const lado = $('#toque-lado'), barra = $('#toque-obras'), capa = $('#toque-capa'), mini = $('#tq-mini'), cartel = $('#toque-guia');
  new ResizeObserver(() => document.body.style.setProperty('--lado-h', `${lado.offsetHeight}px`)).observe(lado);   // también al girar el teléfono, que no pasa por pintar()
  const movil = () => matchMedia('(max-width: 760px), (max-height: 500px)').matches;   // la misma de game.js y de los @media de css/
  // Q: el país (null si el modo no está activo). T: la región que se mira (null = todo el país).
  // E.dentro: la baldosa que se mira por dentro (null = el mapa). E.f: su empresa, si es un negocio. E.lote: el lote tocado. E.mano: la herramienta escogida. E.sobre: el lote bajo el puntero.
  // E.res: si el resumen del trimestre está desplegado (null = según lo que haya que mirar).
  // guia: la de la primera partida (null = ya se vio). tile: el barrio que señala; hecho: ya se mejoró algo; paso: ya se pasó un trimestre.
  let Q = null, T = null, E = null, abierta = 0, camara = null, guia = null;
  const pines = new Map(), flotas = [];

  // ------------------------------------------------------------ ayudas de texto
  const plata = (x) => `$${num(Math.round(x))}`;
  const pesos = (miles) => `$${num(Math.round(miles / 10) * 10)}.000`;   // ingreso del hogar, redondeado a diez mil pesos
  const signo = (x) => { const n = Math.round(Math.abs(x)); return n ? `${x > 0 ? '+' : '−'}${n}` : '0'; };
  const nivel = (v) => (v >= 55 ? 'var(--ok)' : v >= 42 ? 'var(--warn)' : 'var(--bad)');
  const medidor = (v) => `<span class="tq-m" style="--c:${nivel(v)}"><i style="width:${v.toFixed(0)}%"></i></span>`;
  const porc = (x) => `${num(Math.round(100 * x))}\u00a0%`;
  const enlista = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} y ${l.at(-1)}` : l[0] ?? '');
  const cuenta = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const fecha = (t) => `Año ${Math.floor(t / 4) + 1}, T${(t % 4) + 1}`;
  const mirar = (tile) => { const t = R.regionDe(Q, tile); if (t && t !== T) { T = t; letreros(); } return t; };
  const familiasEn = (b) => Q.regiones.get(b.tile.region).familias.filter((f) => f.barrio === b);   // TRAMPA: no por T: el globo se pide también con todo el país a la vista (T null) o desde otra región
  const negocio = () => (E.f ? T.negocios.get(E.f.id) : null);
  const I = () => negocio() ?? Q.fijas.dentro.get(E.dentro.idx);
  const barrio = () => T.barrios.get(E.dentro.idx) ?? null;
  const nombreBarrio = (b) => { const f = familiasEn(b); return f.length ? `Barrio de ${f.map((x) => x.corto).join(' y ')}` : 'Barrio'; };
  const loteBajo = (x, y) => vista().loteEn(E.dentro, x, y, !!CHICAS[E.mano] && !CHICAS[E.mano].red);
  const herramientas = () => (E.f ? BARRA_NEGOCIO.filter((k) => k !== 'arreglar' || R.danadas(I()).length) : BARRA.filter((k) => (k === 'reparar' ? barrio() && R.danadas(barrio().I).length : barrio()) || (!CHICAS[k]?.red && !R.EN_CASA[k] && k !== 'poste' && k !== 'muro')));
  const precioDentro = (k) => (CHICAS[k] ? R.costoDe(T, k, E.dentro) : MANO[k].costo);
  const alcanza = (tipo, tile) => { const a = R.alcance(R.regionDe(Q, tile), tipo, tile), b = cuenta(a.barrios.length, 'barrio', 'barrios'); return tipo === 'estacion' ? b : `${b} y ${cuenta(a.negocios.length, 'negocio', 'negocios')}`; };
  const estadoNegocio = (f) => (f.lossStreak ? `Pierde plata hace ${cuenta(f.lossStreak, 'trimestre', 'trimestres')}` : R.margen(f) < 0 ? 'Perdió plata este trimestre' : R.enApuros(f) ? 'Gana muy poco' : R.margen(f) > 0.12 ? 'Le va bien' : 'Gana lo justo');

  // ------------------------------------------------------------ columna: el país, una región con sus familias o lo que se tocó
  function pintar() {
    const ap = T ? R.apoyo(T) : R.apoyoPais(Q), d = ap - (T ? T.hist[0].apoyo : Q.hist[0]), entra = R.aportePais(Q), pierde = Math.round(R.noCabe(Q)), b = E.dentro && barrio(), N = E.dentro && negocio(), vb = b ? R.vida(T, b).valor : N ? condiciones(N, Q.w.t).valor : 0;
    const tira = lado.querySelector('.tq-tira')?.scrollLeft ?? 0;
    lado.innerHTML = `
      <header class="tq-cab">
        <div class="tq-tit"><h2>${b ? nombreBarrio(b) : N ? R.nombreDe(E.f) : E.dentro ? 'Lote por dentro' : T ? T.region.name : 'Todo el país'}</h2>${E.dentro ? '<button data-t="salir">Salir</button>' : T ? `<button data-t="pais" aria-label="Ver todo el país"><span>Ver todo el país</span>${ic('cerrar', '')}</button>` : ''}</div>
        ${b || N ? `<div class="tq-apoyo"${N ? ' title="Condiciones de trabajo, en promedio"' : ''}><span>${N ? 'Condiciones' : 'Vida'}</span>${medidor(vb)}<b>${num(vb)}</b><em></em></div>` : E.dentro ? '' : `<div class="tq-apoyo" title="Promedio de la vida en los barrios y del ánimo de las familias"><span>Apoyo</span>${medidor(ap)}<b>${num(ap)}</b><em class="${d >= 0.5 ? 'su' : d <= -0.5 ? 'ba' : ''}">${signo(d)}</em></div>`}
        ${meta()}
        <div class="tq-cuentas">
          <span class="tq-acc" title="Acciones que quedan este trimestre"><small>Acciones</small><span aria-label="Quedan ${Q.caja.quedan} de ${R.ACCIONES}">${Array.from({ length: R.ACCIONES }, (_, k) => `<i class="${k < Q.caja.quedan ? 'on' : ''}"></i>`).join('')}</span></span>
          <span title="Miles de millones de pesos, para todo el país. Entran ${plata(entra)} cada trimestre. Guarda hasta ${plata(R.TOPE_FONDO)}"><small>Fondo, miles de millones</small><b>${plata(Math.floor(Q.caja.fondo))}</b> ${pierde ? `<em class="av">se pierden ${plata(pierde)}</em>` : `<em>${signo(entra)} por trimestre</em>`}</span>
        </div>
      </header>
      ${E.dentro ? `<div class="tq-tira">${botones()}</div>` : ''}
      <button class="tq-hoja${R.dilemaDe(Q) || R.avisoDe(Q) || Q.suceso?.t === Q.w.t ? ' hay' : ''}" data-t="hoja"><span>${!E.dentro && R.dilemaDe(Q) ? `Por decidir: ${R.dilemaDe(Q).titulo.toLowerCase()}` : b ? 'Cómo va el barrio' : N ? 'Cómo va el negocio' : E.dentro ? 'Qué se puede construir' : T ? 'Las dos familias' : Q.suceso?.t === Q.w.t ? `Qué pasó: ${Q.suceso.nombre.toLowerCase()}` : R.avisoDe(Q) ? `Aviso: ${R.avisoDe(Q).nombre.toLowerCase()}` : Q.resumen ? 'Qué cambió y las regiones' : 'Las regiones'}</span><span>Cerrar</span></button>
      <div class="tq-cuerpo">${novedades()}${E.dentro ? adentro() : E.tile ? ficha() : T ? familias() : regiones()}</div>
      <footer class="tq-pie"><p role="status"${E.aviso ? '' : ' class="falta"'}>${E.aviso ?? (R.dilemaDe(Q) ? `Falta decidir. Si pasas el trimestre, ${R.dilemaDe(Q).nada.hace}` : '')}</p>${pierde ? `<p class="av">Si pasas el trimestre así, se pierden ${plata(pierde)}: el fondo guarda hasta ${plata(R.TOPE_FONDO)}.</p>` : ''}<button class="primary" data-t="pasar">Pasar el trimestre${ic('flecha', '')}</button></footer>`;
    if (tira) lado.querySelector('.tq-tira')?.scrollTo(tira, 0);
    // Celular: las cuentas van en la barra de arriba y la hoja cerrada es un renglón. `pais`: nada escogido. `leer`: no hay nada tocado en el mapa que convenga dejar a la vista.
    mini.innerHTML = `<span class="${Q.w.macro.approval >= R.META ? 'su' : 'ba'}" title="Aprobación">${ic('aprobacion', '')}${porc(Q.w.macro.approval)}</span><span${pierde ? ' class="av"' : ''} title="Fondo, miles de millones">${ic('banco', '')}${plata(Math.floor(Q.caja.fondo))}</span><span class="tq-pips" aria-label="Quedan ${Q.caja.quedan} de ${R.ACCIONES} acciones">${Array.from({ length: R.ACCIONES }, (_, k) => `<i class="${k < Q.caja.quedan ? 'on' : ''}"></i>`).join('')}</span>${ic('abajo', '')}`;
    lado.classList.toggle('pais', !T && !E.dentro); lado.classList.toggle('leer', !E.tile && E.lote == null);
    barra.innerHTML = botones();
    document.body.classList.toggle('en-dentro', !!E.dentro);
    vista().servicios.etiquetas?.ocultar(T?.region.id ?? null);
    pintarGuia();
    resaltar();
  }

  // ------------------------------------------------------------ guía de la primera partida
  // INV: el paso se deduce de lo que ya se hizo, no se lleva una cuenta: así no se traba si se sale del barrio sin mejorar nada o se pasa el trimestre antes de tiempo.
  const pasoGuia = () => (!guia ? 0 : guia.paso ? 4 : guia.hecho ? 3 : E.dentro ? 2 : 1);
  function pintarGuia() {
    const n = pasoGuia(), clave = `${n}${n === 2 && E.f ? 'f' : ''}`;
    if (cartel.dataset.n === clave) return;   // se lee en voz alta al cambiar: no se reescribe con cada toque
    cartel.dataset.n = clave; cartel.hidden = !n; document.body.dataset.guia = n;
    if (!n) return;
    const texto = ['Entra a un barrio: tócalo, o acércate hasta que se abra.', `Escoge una herramienta de la barra de abajo y toca ${E.f ? 'uno de los puestos o lotes' : 'una de las casas o lotes'} que se marcan.`,
      'Pasa el trimestre para que se note. Antes puedes hacer más mejoras: salen de tu fondo.', `Así se juega: mejora, pasa el trimestre y mira en «Qué cambió» qué sumó y qué restó. Ganas si llegas a las elecciones con ${porc(R.META)} de aprobación.`][n - 1];
    cartel.innerHTML = `<div><b>${n < 4 ? `Paso ${n} de 3` : 'Listo'}</b><p>${texto}</p></div>${n === 1 ? '<button class="primary" data-t="guia-ir">Llévame a uno</button>' : n === 4 ? '<button class="primary" data-t="guia-fin">Entendido</button>' : ''}${n < 4 ? `<button class="x" data-t="guia-fin" aria-label="Cerrar la guía">${ic('cerrar', '')}</button>` : ''}`;
  }

  // La misma barra para las obras grandes (en el mapa) y las herramientas de adentro; en el celular la de adentro va en la hoja.
  function botones() {
    const boton = (t, k, o, precio, no, on) => `<button data-t="${t}" data-v="${k}" title="${o.hace}" class="${on ? 'on' : ''}" ${no ? 'disabled' : ''}>${ic(o.icono, '')}<span>${o.nombre}</span><b>${precio ? plata(precio) : 'Gratis'}</b></button>`;
    if (!E.dentro) return Object.entries(R.OBRAS).map(([k, o]) => boton('poner', k, o, o.costo, o.costo > Q.caja.fondo || Q.caja.quedan < 1, E.poner === k)).join('');
    return herramientas().map((k) => boton('mano', k, MANO[k], precioDentro(k), precioDentro(k) > Q.caja.fondo, E.mano === k)).join('');
  }

  // La meta, siempre a la vista: con cuánto se gana, cuánto se tiene y cuánto falta.
  function meta() {
    const a = Q.w.macro.approval, faltan = 16 - (Q.w.t % 16);
    return `<div class="tq-meta" title="Aprobación del gobierno. Ganas las elecciones si llegas con ${porc(R.META)} o más"><span>Aprobación</span><span class="tq-m" style="--c:${a >= R.META ? 'var(--ok)' : 'var(--bad)'}"><i style="width:${(100 * a).toFixed(0)}%"></i><u style="left:${100 * R.META}%"></u></span><b>${porc(a)}</b><small>Para ganar: ${porc(R.META)} en las elecciones. ${faltan === 1 ? 'Falta un trimestre' : `Faltan ${faltan} trimestres`}.</small></div>`;
  }

  // Lo que llega solo: una decisión, el aviso de un fenómeno, el que acaba de pasar y el resumen del trimestre.
  // Por dentro de una baldosa va en un renglón cada cosa: ahí se está haciendo otra.
  function novedades() {
    if (E.tile || E.lote != null) return '';
    const d = R.dilemaDe(Q), a = R.avisoDe(Q), r = Q.resumen;
    if (E.dentro) {
      const linea = (icono, texto, cls = '') => `<button class="tq-linea ${cls}" data-t="afuera">${ic(icono, '')}<span>${texto}</span></button>`, aqui = a?.barrios.includes(barrio());
      return `${d ? linea('politica', `Por decidir: ${d.titulo.toLowerCase()}`) : ''}${a ? linea('atencion', `Aviso para ${aqui ? 'este barrio' : a.T.region.name}: ${a.nombre.toLowerCase()} el próximo trimestre`, 'avi') : ''}${suceso()}`;
    }
    return `${d ? dilema(d) : ''}${a ? aviso(a) : ''}${suceso()}${r ? resumen(r, E.res ?? !(d || a || Q.suceso?.t === Q.w.t)) : ''}`;
  }
  function dilema(d) {
    return `<section class="tq-nov"><h3>${ic('politica', '')}${d.titulo}</h3><small>${Q.regiones.get(d.region).region.name}</small><p>${d.texto}</p>
      <div class="tq-as">${d.opciones.map((o, n) => { const no = (o.costo ?? 0) > Q.caja.fondo; return `<button class="tq-a" data-t="decidir" data-v="${n}" ${no ? 'disabled' : ''}>${ic(o.costo ? 'banco' : o.gana ? 'recibo' : 'flecha')}<span><b>${o.nombre}</b><small>${o.hace}</small>${no ? `<small class="ba">Faltan ${num(o.costo - Math.floor(Q.caja.fondo))} mil millones en el fondo.</small>` : ''}</span>${o.gana ? `<b class="su">+${plata(o.gana)}</b>` : `<b>${o.costo ? plata(o.costo) : 'Gratis'}</b>`}</button>`; }).join('')}</div>
      <p class="tq-guia">Si no decides, ${d.nada.hace}</p><button data-t="ver">Ver dónde es</button></section>`;
  }
  function aviso(a) {
    const n = a.barrios.length;
    return `<section class="tq-nov avi"><h3>${ic('atencion', '')}Aviso: ${a.nombre.toLowerCase()}</h3><small>${a.T.region.name}, el próximo trimestre</small><p>${a.avisa}. Puede golpear ${cuenta(n, 'barrio', 'barrios')}. ${a.casas ? `Con lo que hay hoy se dañarían unas <b>${cuenta(a.casas, 'casa', 'casas')}</b>` : 'Con lo que hay hoy casi no habría daños'}. Ayudan ${a.frena}${a.muro ? ', que queda listo de una vez,' : ''} y los bomberos, que alcanzan a llegar si se construyen ya.</p><button data-t="region" data-v="${a.T.region.id}">Ver los barrios en riesgo</button></section>`;
  }
  function resumen(r, abierto) {
    const [a, b] = r.aprobacion, d = Math.round(100 * b) - Math.round(100 * a), sin = R.sinDecidir(Q), pts = abierto && puntos(), di = (l, n) => enlista(l.filter((k) => k !== 'terreno' || porc(b) !== porc(sin)).map((k) => PORQUE[k][n]).filter(Boolean)), quienes = (l) => enlista(l.map((f) => f.nombre));
    const salen = [r.mant && `${plata(r.mant)} en mantener obras`, r.gasto - r.tramites - r.impuestos >= 1 && `${plata(r.gasto - r.tramites - r.impuestos)} por el gasto que subiste`, r.impuestos && `${plata(r.impuestos)} por el IVA y el arancel`, r.tramites && `${plata(r.tramites)} por cambiar los trámites`].filter(Boolean);
    const mueven = [r.abren && (r.abren === 1 ? 'abrió un negocio' : `abrieron ${r.abren} negocios`), r.cierran && (r.cierran === 1 ? `cerró o se fue un${r.abren ? 'o' : ' negocio'}` : `cerraron o se fueron ${r.cierran}${r.abren ? '' : ' negocios'}`)].filter(Boolean);
    return `<section class="tq-nov res"><button class="tq-plegar" data-t="resumen" aria-expanded="${abierto}">${ic('graficas', '')}<b>Qué cambió</b><span>Aprobación ${porc(a)} → <b class="${d > 0 ? 'su' : d < 0 ? 'ba' : ''}">${porc(b)}</b></span>${ic('abajo', '')}</button>${abierto ? `
      <p>${d ? `${d > 0 ? 'Sube' : 'Baja'} ${cuenta(Math.abs(d), 'punto', 'puntos')}.` : 'Sigue igual.'}${di(r.suma, 0) ? ` A favor: ${di(r.suma, 0)}.` : ''}${di(r.resta, 1) ? ` En contra: ${di(r.resta, 1)}.` : ''} Sin tus decisiones, con la misma suerte, estarías en <b>${porc(sin)}</b>.${pts.lista ? ' Lo que suma o quita cada cosa:' : ''}</p>${pts.lista}
      <ul>${r.callado ? `<li>No decidiste. ${r.callado}</li>` : ''}
        ${r.ganas.length ? `<li class="su">Ahora ${r.ganas.length > 1 || !r.ganas[0].hijo ? 'votarían' : 'votaría'} por ti: ${quienes(r.ganas)}.</li>` : ''}${r.pierdes.length ? `<li class="ba">Ya no ${r.pierdes.length > 1 || !r.pierdes[0].hijo ? 'votarían' : 'votaría'} por ti: ${quienes(r.pierdes)}.</li>` : ''}
        <li>Al fondo entraron ${plata(R.APORTE + r.entra)}${salen.length ? ` y salieron ${enlista(salen)}` : ''}.</li>${r.ajuste ? '<li class="ba">El fondo no alcanzó para todo lo que cambiaste en el Presupuesto o en los trámites: quedó en lo que se podía pagar.</li>' : ''}${r.perdido >= 1 ? `<li class="ba">Se perdieron ${plata(r.perdido)}: el fondo guarda hasta ${plata(R.TOPE_FONDO)}.</li>` : ''}
        ${r.humedad.length ? `<li class="ba">La humedad dañó casas sin arreglar: ${enlista(r.humedad.map(([donde, n]) => `${n} en ${donde}`))}.</li>` : ''}
        ${mueven.length ? `<li>En el país ${enlista(mueven)}.</li>` : ''}
        ${r.avisos.slice(0, 5).map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}</section>`;
  }

  // Los puntos de cada cosa frente al mismo país sin decidir, en enteros. INV: suman la diferencia entre los dos porcentajes que se ven (el redondeo se reparte por resto mayor).
  function puntos() {
    const h = Math.round(100 * Q.w.macro.approval) - Math.round(100 * R.sinDecidir(Q)), L = R.puntosDe(Q).map((x) => ({ ...x, n: Math.floor(100 * x.v) })), resto = (x) => 100 * x.v - x.n;
    for (const x of [...L].sort((a, b) => resto(b) - resto(a)).slice(0, h - L.reduce((s, y) => s + y.n, 0))) x.n++;
    return { h, L, lista: L.some((x) => x.n) ? `<ul class="tq-puntos">${L.filter((x) => x.n).map((x) => `<li><b class="${x.n > 0 ? 'su' : 'ba'}">${signo(x.n)}</b><span>${x.texto}</span></li>`).join('')}</ul>` : '' };
  }

  // Lo que pasó este trimestre. En la ficha de algo que se tocó no sale: ahí se está haciendo otra cosa.
  function suceso() {
    const s = Q.suceso;
    if (!s || s.t !== Q.w.t || E.tile || E.lote != null || (E.dentro && E.dentro !== s.peor)) return '';
    return `<section class="tq-suceso"><h3>${ic('alarma', '')}${s.nombre}</h3><small>${Q.regiones.get(s.region).region.name}</small><p>${R.textoSuceso(s)}${s.casas ? ` Para la próxima ayudan ${s.frena} y los bomberos.` : ''}</p>${!E.dentro && R.masDanado(Q) ? '<button data-t="suceso">Ir al barrio más golpeado</button>' : ''}</section>`;
  }
  // Qué tan preparados están: cuántas casas se dañarían hoy.
  const riesgos = (B, que) => { const n = B.reduce((x, b) => x + b.I.casas.length, 0); return `<h4>Si llega un fenómeno fuerte ${que}</h4><ul class="tq-riesgo">${R.expuestas(T, B).map((x) => { const p = x.n / n; return `<li><span>${x.nombre}</span><span class="tq-m" style="--c:${p > 0.45 ? 'var(--bad)' : p > 0.2 ? 'var(--warn)' : 'var(--ok)'}"><i style="width:${(100 * p).toFixed(0)}%"></i></span><b>${num(x.n)} de ${n} casas</b><small>Lo frenan ${x.frena} y los bomberos.</small></li>`; }).join('')}</ul>`; };

  function regiones() {
    return `<h3>Regiones</h3>${[...Q.regiones.values()].map((t) => {
      const ap = R.apoyo(t), d = ap - t.hist[0].apoyo;
      return `<button class="tq-reg" data-t="region" data-v="${t.region.id}"><b>${t.region.name}<span class="tq-clima">${CLIMA[t.region.id].temp} °C, humedad ${CLIMA[t.region.id].hum} %</span></b><span class="tq-apoyo">${medidor(ap)}<b>${num(ap)}</b><em class="${d >= 0.5 ? 'su' : d <= -0.5 ? 'ba' : ''}">${signo(d)}</em></span><small>${t.familias.map((f) => `${f.corto}: <span class="${R.votaria(f) ? 'su' : 'ba'}">${R.votaria(f) ? 'sí votaría' : 'no votaría'}</span>`).join(' · ')}</small></button>`;
    }).join('')}
    <p class="tq-guia">Toca una región, o cualquier negocio, barrio o lote del mapa. Mejorar los barrios y los negocios sube tu aprobación en el país.</p>`;
  }

  // Lo que el clima cambia en esta región: qué mejora más la vida y cuántas casas daña la humedad.
  function pesaElClima() {
    const calor = R.porCalor(T), frio = R.porFrio(T), n = R.porHumedad(T);
    const L = [
      calor && `Por el calor, el agua limpia y la sombra de un parque mejoran más la vida: <b class="su">+${calor}</b> cada una.`, frio && `Por el frío, una casa arreglada mejora más la vida: <b class="su">+${frio}</b>.`,
      n && `La humedad daña ${n >= 1.5 ? `unas <b class="ba">${Math.round(n)} casas sin arreglar</b> cada trimestre` : `una casa sin arreglar cada ${n > 0.67 ? 'trimestre' : `${Math.round(1 / n)} trimestres`}`}. Una casa arreglada la aguanta.`,
    ].filter(Boolean);
    return L.length ? `<h3>Lo que pesa el clima</h3><ul class="tq-pesa">${L.map((x) => `<li>${x}</li>`).join('')}</ul>` : '';
  }

  // El campo de la región por familias. Cada botón lleva a la siguiente baldosa de esas.
  function campo() {
    const n = {};
    for (const c of T.campo.values()) { const f = USOS[c.uso].familia; n[f] = (n[f] ?? 0) + 1; }
    return `<h3>El campo</h3><div class="tq-campo">${Object.keys(EN_EL_CAMPO).filter((f) => n[f]).map((f) => `<button data-t="campo" data-v="${f}">${ic(EN_EL_CAMPO[f][0])}<b>${n[f]}</b> ${EN_EL_CAMPO[f][1]}</button>`).join('')}</div>`;
  }
  // Los países con frontera en esta región, lo mismo que el panel de región del juego de una persona. La Andina no tiene ninguna.
  function frontera() {
    if (!Q.w.fr) return '';
    const r = T.region, V = BORDERS.map((b, i) => ({ ...Q.w.fr.paises[i], T0: b.T0, toca: b.alcance[r.id] })).filter((v) => v.toca), n = Math.round(100 * r.armados);
    return `<h3>Grupos armados${V.length ? ' y fronteras' : ''}</h3><ul class="tq-pesa"><li>Fuerza de los grupos armados: <b class="${n > 100 ? 'ba' : n < 100 ? 'su' : ''}">${n}</b> (al comenzar, 100).</li><li>Cada año la violencia desplaza a <b>${num(1e4 * r.desplaza)}</b> de cada 10.000 personas.</li><li>La gente estudia en promedio <b>${num(r.escolaridad, 1)} años</b>.</li>
      ${V.map((v) => `<li>Frontera con ${v.name}: tensión de <b>${num(100 * v.T)}</b> sobre 100 (al comenzar, ${num(100 * v.T0)})${v.cerrada ? ', <b class="ba">cerrada</b>' : ''}.</li>`).join('')}</ul>`;
  }
  // Lo que la región vende a otros países, lo mismo que el panel de región.
  function ventas() {
    if (!Q.w.com) return '';
    const v = vendeRegion(Q.w, T.region), n = (x) => `<b class="${x > 1.02 ? 'su' : x < 0.98 ? 'ba' : ''}">${Math.round(100 * x)}</b>`;
    return `<h3>Lo que vende a otros países</h3><ul class="tq-pesa"><li>En total: ${n(v.va)} (al comenzar, 100).</li>${v.productos.map((p) => `<li>${p.name}: ${n(p.va)}.</li>`).join('')}</ul>`;
  }
  function delCampo({ tile, c }) {
    const t = Q.w.t, f = USOS[c.uso].familia, falta = c.obra && c.obra.listaEn - t, y = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} y ${l.at(-1)}` : l[0]);
    const tiene = [c.asistido && 'asistencia técnica', c.vacuna >= t && 'el hato vacunado', c.agua && 'el agua limpia', c.regalias >= t && 'las regalías ya cobradas', c.guarda && 'guardabosques'].filter(Boolean);
    return `${cabFicha(EN_EL_CAMPO[f][0], nombreDeUso(c), FAMILIAS[f])}<p class="tq-e">${textoDeUso(c)}${tiene.length ? ` Tiene ${y(tiene)}.` : ''}${puedeVolver(T, c) ? ` <b class="ba">Aquí se sacó ${c.vuelve.uso === 'coca' ? 'la coca' : 'una mina ilegal'} hace poco: pueden volver.</b>` : ''}</p>
      ${c.obra ? `<p class="tq-pide"><b>En marcha:</b> en ${falta === 1 ? 'un trimestre' : `${falta} trimestres`} ${c.obra.k === 'legalizar' ? 'será una mina con permiso' : `habrá aquí ${producto(c.obra.a)}`}.</p>` : acciones({ tipo: 'campo', tile, c })}`;
  }

  function familias() {
    const C = CLIMA[T.region.id];
    return `<p class="tq-e" title="Promedio del año en ${C.de}"><b>${C.temp} °C y ${C.hum} % de humedad.</b> ${C.texto}</p>${pesaElClima()}<h3>Dos familias</h3>${T.familias.map((f) => {
      const p = R.textoPedido(f);
      return `<button class="tq-fam" data-t="ir" data-v="${f.barrio.tile.idx}" data-f="${f.id}">
        <span class="tq-f1"><b>${f.nombre}</b><em class="${R.votaria(f) ? 'su' : 'ba'}">${R.votaria(f) ? 'Votaría por ti' : 'No votaría por ti'}</em></span>
        <small>${f.quienes} ${R.oficioDe(T, f)}.</small>
        <span class="tq-f2">${ic('corazon')}${medidor(f.animo)}<span>${pesos(R.ingreso(T, f))} al mes</span></span>
        ${p ? `<span class="tq-pide"><b>Pide:</b> ${p}</span>` : '<span class="tq-pide">Por ahora no pide nada.</span>'}
        ${f.historia[0] ? `<small class="${f.historia[0].bueno ? 'su' : 'ba'}">${fecha(f.historia[0].t)}: ${f.historia[0].texto}</small>` : ''}
      </button>`;
    }).join('')}
    ${campo()}${frontera()}${ventas()}${riesgos([...T.barrios.values()], 'se dañarían')}
    <p class="tq-guia">Toca un barrio para entrar y construir lote por lote, o un negocio para entrar y mejorarlo puesto por puesto. El campo y los edificios de la ciudad también se tocan. ${R.lotesLibres(T).length ? '' : 'Aquí no quedan lotes libres: para construir hay que comprar un predio.'}</p>`;
  }

  const cabFicha = (icono, titulo, sub) => `<div class="tq-fh"><span class="rg-ic">${ic(icono, '')}</span><div><h3>${titulo}</h3><small>${sub}</small></div><button class="x" data-t="soltar" aria-label="Volver">${ic('cerrar', '')}</button></div>`;
  function accion(k, q) {
    const A = R.OBRAS[k] ?? R.ACCION[k], no = R.motivo(T, k, q), obra = !!R.OBRAS[k], P = R.paqueteDe(T, k, q);
    const precio = A.gana ? `<b class="su">+${plata(A.gana)}</b>` : P ? `<b>${P.total ? plata(P.costo || P.total) : ''}</b>` : A.costo ? `<b>${plata(R.costoDe(T, k, q.tile))}</b>` : '<b>Gratis</b>';
    return `<button class="tq-a" data-t="${obra ? 'obra' : 'accion'}" data-v="${k}" ${no ? 'disabled' : ''}>${ic(A.icono)}<span><b>${A.nombre}</b><small>${no && !/^Faltan|^Ya usaste/.test(no) ? no : P?.costo ? queTrae(P) : A.hace}${obra ? ` <u>Alcanza ${alcanza(k, q.tile)}.</u>` : ''}</small>${no && /^Faltan|^Ya usaste/.test(no) ? `<small class="ba">${no}</small>` : ''}</span>${precio}</button>`;
  }
  function queTrae({ hace, costo, total }) {
    const mant = hace.reduce((s, x) => s + (CHICAS[x.k]?.mant ?? 0), 0), L = R.enLista(hace);
    return `${costo < total ? `Con lo que hay en el fondo alcanza para ${L}. Completo vale ${plata(total)}.` : `${L[0].toUpperCase()}${L.slice(1)}.`}${mant ? ` Sostenerlo cuesta ${plata(mant)} cada trimestre.` : ''}`;
  }
  const acciones = (q) => `<div class="tq-as">${R.accionesDe(T, q).map((k) => accion(k, q)).join('')}</div>`;
  function ficha() {
    const q = R.queHay(T, E.tile);
    if (!q) return `${cabFicha('empresas', 'Negocio cerrado', 'Ya no hay nadie aquí.')}`;
    if (q.tipo === 'campo') return delCampo(q);
    if (q.tipo === 'rio' || q.tipo === 'sierra') { const [n, x] = q.tipo === 'rio' ? RIOS[q.tile.rio] : sierraDe(q.tile); return `${cabFicha('region', n, 'Aquí no se construye')}<p class="tq-e">${x}</p>`; }
    if (q.tipo === 'hito') {
      const { x } = q, k = R.accionesDe(T, q)[0];
      return `${cabFicha('politica', x.nombre, T.region.name)}<p class="tq-e">${x.texto}${{ selva: '', negocios: ` Le sirve a ${cuenta(R.alcance(T, k, q.tile).negocios.length, 'negocio', 'negocios')}.` }[x.da] ?? ` Cerca hay ${cuenta(R.alcance(T, k, q.tile).barrios.length, 'barrio', 'barrios')}.`}${x.abierto ? ` <b class="su">${{ negocios: 'Ya se amplió.', selva: 'Su guardia cuida la selva.' }[x.da] ?? 'Está abierto a los barrios.'}</b>` : ''}</p>${x.abierto ? '' : acciones(q)}`;
    }
    const lista = acciones(q);
    if (q.tipo === 'empresa') {
      // A un negocio se entra al tocarlo: aquí solo se llega si se instaló en el lote que se estaba mirando.
      return `${cabFicha(ICONO[q.f.sector] ?? 'empresas', R.nombreDe(q.f), R.sectorDe(q.f))}<p class="tq-e">Se instaló en este lote.</p><button class="primary tq-si" data-t="entrar">Entrar al negocio</button>`;
    }
    if (q.tipo === 'obra') {
      const o = q.o, O = R.OBRAS[o.tipo], falta = o.listaEn - T.w.t;
      return `${cabFicha(O.icono, O.nombre, falta > 0 ? `En obra: ${falta === 1 ? 'falta un trimestre' : `faltan ${falta} trimestres`}` : 'Funcionando')}<p class="tq-e">${o.tipo === 'estacion' ? `${LINEAS[T.region.id].nombre}. ` : ''}${O.hace} Alcanza ${alcanza(o.tipo, q.tile)}. Cuesta ${plata(O.mant)} cada trimestre.</p>${lista}`;
    }
    if (E.poner) {
      const O = R.OBRAS[E.poner];
      return `${cabFicha(O.icono, O.nombre, `Alcanza ${alcanza(E.poner, q.tile)}`)}<p class="tq-e">${O.hace}</p><button class="primary tq-si" data-t="obra" data-v="${E.poner}">Construir aquí por ${plata(O.costo)}</button>`;
    }
    return `${cabFicha('mas', 'Lote libre', 'Una obra grande ocupa todo el lote.')}${lista}<h4>O varias pequeñas</h4><button class="primary tq-si" data-t="entrar">Entrar y construir por dentro</button>`;
  }

  // ------------------------------------------------------------ por dentro de una baldosa
  // En el barrio, qué parte de las casas tiene cada cosa; en una casa, si la tiene.
  const partes = (v, casa = false) => `<ul class="tq-partes">${v.partes.map(([n, x, p]) => `<li class="${p > 0.995 ? 'si' : p > 0 ? 'medio' : ''}">${ic(p > 0.995 ? 'ok' : 'menos', '')}${n}<em>${casa ? `+${num(x * p)}` : `${num(100 * p)} %`}</em></li>`).join('')}</ul>`;
  function accionDentro(k) {
    const A = MANO[k], x = R.plan(T, k, E.dentro, E.lote);
    return `<button class="tq-a" data-t="usar" data-v="${k}" ${x.no ? 'disabled' : ''}>${ic(A.icono)}<span><b>${CHICAS[k]?.red && I().que.get(E.lote)?.casa ? (k === 'tubo' ? 'Traer el agua hasta aquí' : 'Traer la calle hasta aquí') : A.nombre}</b><small>${x.no && !/^Faltan/.test(x.no) ? x.no : A.hace}</small>${/^Faltan/.test(x.no) ? `<small class="ba">${x.no}</small>` : ''}</span><b>${x.costo ? plata(x.costo) : x.no ? '' : 'Gratis'}</b></button>`;
  }
  const lasDe = (l) => `<div class="tq-as">${l.map(accionDentro).join('')}</div>`;
  // Lo que se ve al entrar a un negocio: cómo va, su gente y lo que se puede hacer con todo él.
  function delNegocio(N) {
    const f = E.f, n = N.puestos.length, hoy = Math.round(100 * R.margen(f)), sigue = Math.round(100 * R.margenSigue(T, f)), sin = N.puestos.filter((p) => !p.formal).length, x = R.puestosExpuestos(T, N), p = x / n;
    return `<p class="tq-e"><b class="${R.enApuros(f) ? 'ba' : 'su'}">${estadoNegocio(f)}.</b> ${R.sectorDe(f)}. De cada $100 que vende le ${hoy < 0 ? `faltan $${num(-hoy)}` : `quedan $${num(hoy)}`}${sigue !== hoy ? `; como está hoy, el próximo trimestre le ${sigue < 0 ? `faltarían cerca de $${num(-sigue)}` : `quedarían cerca de $${num(sigue)}`}` : ''}. Trabajan ${n} personas${sin ? ` y ${sin === 1 ? 'una no tiene' : `${sin} no tienen`} salud ni pensión` : ', todas con salud y pensión'}.</p>
      <ul class="tq-ley"><li style="--c:#2f6fd0">Con salud y pensión</li><li style="--c:#a59d8f">Sin salud ni pensión</li><li style="--c:#ffc23d">Con gorra: se capacitó</li></ul>
      <p class="tq-guia">Toca a una persona, o escoge una herramienta y luego el puesto. Las obras van en el patio.</p>${partes(condiciones(N, Q.w.t))}
      <h4>Para todo el negocio (gasta una acción)</h4>${acciones({ tipo: 'empresa', tile: E.dentro, f, N })}
      <h4>Si llega un fenómeno fuerte se dañarían</h4><ul class="tq-riesgo"><li><span>Puestos</span><span class="tq-m" style="--c:${p > 0.45 ? 'var(--bad)' : p > 0.2 ? 'var(--warn)' : 'var(--ok)'}"><i style="width:${(100 * p).toFixed(0)}%"></i></span><b>${num(x)} de ${n}</b><small>Lo frenan el refuerzo y brigada, y los bomberos.</small></li></ul>`;
  }
  function delPuesto(N, p) {
    const v = condiciones(N, Q.w.t, p), f = p.cabeza && T.familias.find((x) => x.trabajo === N.id && x.cabeza === p.nombre), pide = f && R.textoPedido(f);
    return `${cabFicha('trabajo', p.nombre, p.oficio)}
      <p class="tq-e">${OFICIOS[N.tipo][0]}: ${p.dano != null ? 'se dañó' : p.equipo ? 'en buen estado' : 'equipo viejo'}.${f ? ` Es de la familia ${f.nombre.replace('Los ', '')}. En la casa entran ${pesos(R.ingreso(T, f))} al mes.` : ''}</p>${pide ? `<p class="tq-pide"><b>Pide:</b> ${pide}</p>` : ''}
      <div class="tq-apoyo"><span>Condiciones</span>${medidor(v.valor)}<b>${num(v.valor)}</b></div>${partes(v, true)}${lasDe([...(p.dano != null ? ['arreglar'] : []), 'equipo', 'capaz', 'formal'])}${f ? `<button class="tq-si" data-t="ir" data-v="${f.barrio.tile.idx}" data-f="${f.id}">Ir a su casa</button>` : ''}`;
  }
  function adentro() {
    const b = barrio(), N = negocio(), c = E.lote, q = c == null ? null : I().que.get(c);
    if (c == null) {
      if (N) return delNegocio(N);
      if (!b) return '<p class="tq-e">Aquí no vive nadie. Lo que construyas sirve a los barrios cercanos. Escoge una obra y luego el lote.</p>';
      const n = I().casas.length, F = familiasEn(b);
      return `<p class="tq-e">Viven ${n} familias${b.informal ? `, ${cuenta(I().casas.filter((h) => h.informal).length, 'casa', 'casas')} por arreglar` : ''}.${R.porHumedad(T, [b]) ? ' La humedad va dañando las que están sin arreglar.' : ''} Escoge una herramienta y toca el lote, o toca una casa.</p>${partes(R.vida(T, b))}
        <h4>Encargarlo para todo el barrio (gasta una acción)</h4>${acciones({ tipo: 'barrio', tile: E.dentro, b })}${riesgos([b], 'se dañarían')}${F.map(historia).join('')}`;
    }
    if (q?.puesto) return delPuesto(N, q.puesto);
    if (q?.casa) {
      const h = q.casa, v = R.vida(T, b, h), f = T.familias.find((x) => x.casa === h), p = f && R.textoPedido(f);
      return `${cabFicha('corazon', h.nombre, `${CASAS[casaDe(E.dentro, h.c, h.informal)]}${h.dano != null ? (h.humedad === h.dano ? ', dañada por la humedad' : ', dañada') : h.informal ? ', por arreglar' : ''}`)}
        ${f ? `<p class="tq-e">${f.quienes} ${R.oficioDe(T, f)}. Ganan ${pesos(R.ingreso(T, f))} al mes. <b class="${R.votaria(f) ? 'su' : 'ba'}">${R.votaria(f) ? 'Votaría por ti.' : 'No votaría por ti.'}</b></p>${p ? `<p class="tq-pide"><b>Pide:</b> ${p}</p>` : ''}` : ''}
        <div class="tq-apoyo"><span>Vida</span>${medidor(v.valor)}<b>${num(v.valor)}</b></div>${partes(v, true)}${lasDe([...(h.dano != null ? ['reparar'] : []), 'tubo', 'calle', 'techo', 'titulo'])}${f && R.empresaDe(T, f) ? `<button class="tq-si" data-t="trabajo" data-f="${f.id}">Ir al negocio donde trabaja ${f.cabeza}</button>` : ''}${f ? historia(f) : ''}`;
    }
    if (q?.obra) {
      const o = q.obra, C = CHICAS[o.tipo];
      return `${cabFicha(C.icono, C.nombre, o.listaEn > Q.w.t ? 'En obra: falta un trimestre' : 'Funcionando')}<p class="tq-e">${C.hace}${C.mant ? ` Cuesta ${plata(C.mant)} cada trimestre.` : ''}</p>${lasDe(['quitar'])}`;
    }
    if (I().calle.has(c)) return `${cabFicha('via', 'Calle', 'Sirve a las casas que quedan a su lado')}${lasDe(['quitar'])}`;
    if (N && c < N.patio) return `${cabFicha(ICONO[N.sector] ?? 'empresas', 'Zona de trabajo', 'Las obras van en el patio')}`;
    if (c === I().entrada) return `${cabFicha('via', 'Entrada', N ? 'Por aquí entran la gente y la mercancía' : 'Por aquí llegan la calle y el agua')}${b ? lasDe(['calle', 'tubo']) : ''}`;
    return `${cabFicha('mas', 'Lote vacío', 'Escoge qué construir')}${lasDe(herramientas().filter((k) => CHICAS[k] || (k === 'quitar' && I().tubo.has(c))))}`;
  }
  const historia = (f) => `<h4>Lo que ha vivido ${f.hijo ? f.corto : `la familia ${f.nombre.replace('Los ', '')}`}</h4>${f.historia.length ? `<ol class="tq-h">${f.historia.slice(0, 6).map((h) => `<li class="${h.bueno ? 'su' : 'ba'}"><small>${fecha(h.t)}</small>${h.texto}</li>`).join('')}</ol>` : '<p class="tq-e">Todavía nada nuevo.</p>'}`;

  // ------------------------------------------------------------ mapa: resaltado, letreros y textos que suben
  // Por dentro: qué pasaría con la herramienta en el lote bajo el puntero, y a qué casas les falta lo que ella da.
  function resaltarDentro() {
    const m = new Map(), pon = (c, color, ancho = 1) => m.set(`${c}/${ancho}`, { tile: E.dentro, c, ancho, color }), k = E.mano, A = CHICAS[k], i = I(), b = barrio();
    const sirve = (o) => { for (const h of i.casas) if (R.alcanzaCasa(o, h)) pon(h.c, MARCA.alcance); };
    if (A?.red) for (const h of i.casas) pon(h.c, conRed(i, k).has(h) ? MARCA.alcance : MARCA.falta);
    else if (A) { for (let c = 0; c < 64; c++) if (!porQueNo(i, k, c)) for (const x of celdas(c, A.ancho)) pon(x, MARCA.lote); }
    else if (R.EN_CASA[k] || EN_PUESTO[k]) for (const h of i.puestos ?? i.casas) { if (!R.plan(T, k, E.dentro, h.c).no) pon(h.c, MARCA.lote); }
    const c = k ? E.sobre : E.lote;
    if (c != null) {
      const x = k && R.plan(T, k, E.dentro, c), o = i.que.get(c)?.obra;
      if (x?.lotes && A && !A.red) sirve({ tipo: k, tile: E.dentro, c });
      if (o) sirve(o);
      if (x?.lotes && A?.red) for (const y of x.lotes) pon(y, MARCA.elegida);
      else if (!k || x?.lotes) { const a = o && !k ? CHICAS[o.tipo].ancho : x && A ? A.ancho : 1; pon(o && !k ? o.c : c, MARCA.elegida, a); }
    }
    vista().resaltar([...m.values()]);
  }
  function resaltar() {
    vista().servicios.interior?.mirar(E.dentro, !E.f && (E.mano === 'tubo' || E.mano === 'quitar'), negocio());   // INV: la vista se rehace al cambiar de calidad y olvida qué se miraba
    if (E.dentro) { resaltarDentro(); return; }
    const m = new Map(), poniendo = E.poner || E.mudar, s = Q.suceso, av = R.avisoDe(Q);
    if (av && !poniendo && !E.tile) for (const t of av.baldosas) m.set(t.idx, { tile: t, color: MARCA.aviso });
    if (s?.t === Q.w.t && !poniendo && !E.tile) for (const t of s.baldosas) m.set(t.idx, { tile: t, color: MARCA.falta });
    if (poniendo) for (const r of E.mudar ? [T] : Q.regiones.values()) for (const t of R.lotesLibres(r)) m.set(t.idx, { tile: t, color: MARCA.lote });
    const foco = E.poner ? E.encima ?? E.tile : E.tile, r = R.regionDe(Q, foco), tipo = E.poner ?? (E.tile && R.queHay(T, E.tile)?.o?.tipo);
    if (tipo && foco && (!E.poner || R.queHay(r, foco)?.tipo === 'lote')) for (const t of R.alcance(r, tipo, foco).baldosas) m.set(t.idx, { tile: t, color: MARCA.alcance });
    if (foco) m.set(foco.idx, { tile: foco, color: MARCA.elegida });
    else if (pasoGuia() === 1 && !poniendo) m.set(guia.tile.idx, { tile: guia.tile, color: MARCA.elegida });
    if (E.mudar && E.encima) m.set(E.encima.idx, { tile: E.encima, color: MARCA.elegida });
    vista().resaltar([...m.values()]);
  }
  function letreros() {
    const quiere = new Map();
    if (E.dentro) {
      const i = I();
      if (barrio() || E.f) quiere.set('entrada', { tile: E.dentro, c: i.entrada, alto: 0.04, cls: 'obra', html: `${ic('flecha', '')}<b>Entrada</b>` });
      for (const f of T.familias) if (f.barrio.tile === E.dentro) quiere.set(f.id, { f, tile: E.dentro, c: f.casa.c, alto: 0.16, cls: 'fam', color: nivel(f.animo), html: `${ic('corazon', '')}<b>${f.corto}</b>` });
      for (const f of T.familias) { const p = E.f && f.trabajo === E.f.id && R.puestoDe(T, f); if (p) quiere.set(f.id, { f, tile: E.dentro, c: p.c, alto: 0.09, cls: 'fam', color: nivel(f.animo), html: `${ic('corazon', '')}<b>${f.cabeza}</b>` }); }
      for (const o of i.obras) if (o.listaEn > Q.w.t) quiere.set(`d${o.c}`, { tile: E.dentro, c: o.c, ancho: CHICAS[o.tipo].ancho, alto: 0.2, cls: 'obra', html: `${ic(CHICAS[o.tipo].icono, '')}<b>1 trim.</b>` });
    } else {
    const s = Q.suceso, d = R.dilemaDe(Q), av = R.avisoDe(Q);
    if (av) quiere.set('aviso', { tile: av.tile, zona: true, alto: 0.95, cls: 'avi', html: `${ic('atencion', '')}<b>Aviso: ${av.nombre.toLowerCase()}</b>` });
    if (d) quiere.set('dilema', { tile: d.tile, zona: true, alto: 1.15, cls: 'obra', html: `${ic('politica', '')}<b>${d.titulo}</b>` });
    if (pasoGuia() === 1) quiere.set('guia', { tile: guia.tile, alto: 0.3, cls: 'guia', html: `${ic('abajo', '')}<b>Empieza aquí</b>` });
    if (s?.t === Q.w.t) quiere.set('suceso', { tile: s.tile, zona: true, alto: 0.95, cls: 'mal', html: `${ic('alarma', '')}<b>${s.nombre}</b>` });
    if (T) for (const b of T.barrios.values()) { const n = R.danadas(b.I).length; if (n) quiere.set(`r${b.tile.idx}`, { tile: b.tile, alto: 0.3, cls: 'mal', html: `${ic('mazo', '')}<b>${n}</b>` }); }
    // De lejos, solo las obras: con las doce familias encima no se leían los nombres de las regiones.
    for (const r of Q.regiones.values()) {
      if (r === T) for (const f of r.familias) quiere.set(f.id, { f, tile: f.barrio.tile, alto: 0.55, cls: 'fam', color: nivel(f.animo), html: `${ic('corazon', '')}<b>${f.corto}</b>` });
      for (const o of r.obras) if (o.listaEn > Q.w.t) quiere.set(`o${o.tile.idx}`, { tile: o.tile, alto: 0.75, cls: 'obra', html: `${ic(R.OBRAS[o.tipo].icono, '')}<b>${o.listaEn - Q.w.t} trim.</b>` });
    }
    if (T) for (const f of Q.w.firms) {
      const N = T.negocios.get(f.id), n = N ? R.danadas(N).length : 0, t = f.region === T.region.idx && (f.lossStreak > 0 || n) && R.baldosaDe(T, f);
      if (t) quiere.set(`f${f.id}`, { tile: t, alto: 0.5, cls: 'mal', html: f.lossStreak > 0 ? `${ic('baja', '')}<b>Pierde plata</b>` : `${ic('mazo', '')}<b>${n}</b>` });
    }
    }
    for (const [k, p] of pines) if (!quiere.has(k)) { p.el.remove(); pines.delete(k); }
    for (const [k, z] of quiere) {
      let p = pines.get(k);
      if (!p) { p = { el: document.createElement('span') }; capa.append(p.el); pines.set(k, p); }
      const firma = z.cls + z.html + z.color;
      if (p.firma !== firma) { p.firma = firma; p.el.className = `tq-pin ${z.cls}`; p.el.innerHTML = z.html; if (z.color) p.el.style.setProperty('--c', z.color); }
      Object.assign(p, { f: z.f ?? null, zona: z.zona ?? false, tile: z.tile, alto: z.alto, c: z.c ?? null, ancho: z.ancho ?? 1 });
    }
  }
  // El letrero que hay en ese punto de la pantalla (por dentro, solo los de familias). No reciben el puntero (frenarían el arrastre y la rueda del mapa): se mira aquí.
  function letreroEn(x, y) {
    const C = capa.getBoundingClientRect(); let q = null;
    for (const p of pines.values()) { if ((E.dentro && !p.f) || p.el.hidden) continue; const r = p.el.getBoundingClientRect(); if (x >= r.left - C.left && x <= r.right - C.left && y >= r.top - C.top && y <= r.bottom - C.top) q = p; }
    return q;
  }
  // TRAMPA: en el letrero de una región la vista devuelve la baldosa de la capital; sin mirar esto, tocar «Caribe» entraba al negocio que hubiera ahí.
  const regionEn = (x, y) => (E.dentro || E.poner || E.mudar ? null : vista().servicios.etiquetas?.regionEn(x, y));
  function irA(f) {
    const p = E.f && R.puestoDe(T, f);
    if (p) tocarDentro(p.c); else if (E.dentro === f.barrio.tile) tocarDentro(f.casa.c); else entrar(f.barrio.tile, f.casa.c);
  }
  // `lejos`: desde más arriba que eso, se acerca. TRAMPA: con autoFit puesto, abrir o cerrar la hoja del celular (zona segura) devuelve la cámara al país entero.
  function volar(tile, lejos = Infinity) {
    const cam = vista().servicios.camara;
    cam.autoFit = false;
    cam.volarA({ x: tile.i - MEDIO, z: tile.j - MEDIO, dist: Math.min(cam.distancia, lejos), ms: 600 });
  }
  function flotar(lista) {
    lista.forEach((f, k) => { const el = document.createElement('span'); el.className = `tq-flota ${f.bueno ? 'su' : 'ba'}`; el.textContent = f.texto; el.hidden = true; capa.append(el); flotas.push({ el, tile: f.tile, c: f.c ?? null, t0: performance.now() + Math.min(k, 12) * 120 }); });
  }
  // Lo llama el ciclo de dibujo: clava letreros y textos a su baldosa.
  function cuadro(now) {
    if (!Q) return;
    if (E.f && R.baldosaDe(T, E.f) !== E.dentro) salir();
    // Una vista recién hecha (otra calidad, imagen perdida) no sabe qué se miraba por dentro ni qué estaba marcado. Se conoce por la cámara, que es otra.
    // TRAMPA: interior.mirando no sirve para saberlo: cualquier pintar() lo prende sin mover la cámara, y se quedaba viendo el país con el panel por dentro.
    const cam = vista().servicios.camara;
    if (cam !== camara) { camara = cam; if (E.dentro) vista().entrar(E.dentro, negocio()); pintar(); }
    const poner = (el, { tile, c, ancho }, alto, sube = 0) => {
      const p = vista().puntoDe(tile, alto, c, ancho);
      el.hidden = !p;
      if (p) el.style.transform = `translate(${Math.round(p.x)}px, ${Math.round(p.y - sube)}px) translate(-50%, -100%)`;
    };
    for (const p of pines.values()) poner(p.el, p, p.alto);
    for (let k = flotas.length - 1; k >= 0; k--) {
      const f = flotas[k], e = (now - f.t0) / MS_FLOTA;
      if (e >= 1) { f.el.remove(); flotas.splice(k, 1); } else if (e >= 0) { poner(f.el, f, f.c == null ? 0.45 : 0.12, 46 * (1 - (1 - e) ** 3)); f.el.style.opacity = e > 0.75 ? String((1 - e) / 0.25) : '1'; }
    }
  }

  // ------------------------------------------------------------ lo que hace quien juega
  function ejecutar(k, tile, destino = null) {
    mirar(tile);
    const r = jugar('hacer', k, tile.idx, destino?.idx);
    E.aviso = r.texto;
    if (r.ok) {
      if (guia) guia.hecho = true;
      E.poner = E.mudar = E.encima = null; if (k === 'reubicar') E.tile = null;
      if (E.f && !negocio()) { salir(); E.aviso = r.texto; if (k === 'comprar') { E.tile = tile; lado.classList.add('abierto'); } }   // cerró: queda el lote
      refrescar(); flotar(r.flota); avisar(); } else pintar();
  }
  function usar(k, c) {
    const r = jugar('dentro', k, E.dentro.idx, c);
    E.aviso = r.texto;
    if (r.ok) { if (guia) guia.hecho = true; refrescar(); flotar(r.flota); avisar(); } else pintar();
  }
  function entrar(tile, c = null) {
    if (E.dentro) jugar('salir', E.dentro.idx);
    T = R.regionDe(Q, tile) ?? T;   // TRAMPA: con mirar() los letreros se rehacen mientras E.dentro es todavía el lote anterior, que ya no tiene interior. Los rehace refrescar().
    if (!jugar('entrar', tile.idx)) return;
    Object.assign(E, { dentro: tile, f: R.queHay(T, tile).f ?? null, lote: c, mano: null, sobre: null, tile: null, poner: null, mudar: null, encima: null, aviso: null });
    lado.classList.remove('abierto');
    refrescar(); medir(); vista().entrar(tile, negocio());
  }
  function salir() {
    jugar('salir', E.dentro.idx);
    Object.assign(E, { dentro: null, f: null, lote: null, mano: null, sobre: null, aviso: null });
    lado.classList.remove('abierto');
    vista().entrar(null); refrescar(); medir();
  }
  function tocarDentro(c) {
    if (E.mano) { usar(E.mano, c); return; }
    E.lote = c; E.aviso = null;
    if (movil()) { lado.classList.add('abierto'); abierta = performance.now(); }
    pintar();
  }
  function refrescar() { vista().sync(Q.w); letreros(); pintar(); }

  // Devuelve true si el toque era del terreno; false para que game.js siga con la región de siempre.
  function tocar(id, tile, sx, sy) {
    const p = !E.mano && !E.poner && !E.mudar && letreroEn(sx, sy);
    if (p?.f) { irA(p.f); return true; }
    if (p) { tile = p.tile; id = tile.region; }
    const r = p ? p.zona && id : regionEn(sx, sy);
    if (Q.regiones.has(r)) { verRegion(r); return true; }
    if (E.dentro) {
      const c = loteBajo(sx, sy);
      if (c != null) { tocarDentro(c); return true; }
      if (E.mano) { E.aviso = `Eso queda por fuera. Escoge un lote de adentro, o ${movil() ? 'toca otra vez la herramienta' : 'Esc'} para soltarla.`; pintar(); return true; }
      // Tocar otro barrio o negocio pasa a ese; tocar cualquier otra cosa solo sale.
      if (tile && R.regionDe(Q, tile) && ['barrio', 'empresa'].includes(R.queHay(R.regionDe(Q, tile), tile)?.tipo)) entrar(tile); else salir();
      return true;
    }
    if (!Q.regiones.has(id)) { soltar(); return false; }
    if (!tile) { verRegion(id); return true; }   // la ficha con el nombre de la región
    const q = R.queHay(R.regionDe(Q, tile), tile);
    if (E.mudar) {
      if (q?.tipo === 'lote') ejecutar('reubicar', E.mudar, tile); else { E.aviso = 'Escoge un lote verde de la misma región.'; pintar(); }
      return true;
    }
    if (E.poner) {
      if (q?.tipo !== 'lote') { E.aviso = `${['campo', 'sierra', 'rio'].includes(q?.tipo) ? 'Las obras van en los lotes de la ciudad' : 'Ahí ya hay algo'}. Escoge un lote verde.`; pintar(); return true; }
      if (!movil()) { ejecutar(E.poner, tile); return true; }   // en el celular no hay puntero encima: primero se ve el alcance y luego se confirma
    }
    abrir(tile, q);
    return true;
  }
  // Lo que pasa al tocar una baldosa, o al acercarse a ella hasta el tope (tope()).
  function abrir(tile, q = R.queHay(R.regionDe(Q, tile), tile)) {
    if (!E.poner && (q?.tipo === 'barrio' || q?.tipo === 'empresa' || (q?.I && q.I.obras.length))) { entrar(tile); return; }
    mirar(tile); E.tile = tile; E.aviso = null;
    if (!lado.classList.contains('abierto')) { lado.classList.add('abierto'); abierta = performance.now(); }
    pintar();
    // En el celular la hoja tapa lo que se tocó. Va en el cuadro siguiente: game.js mide la zona libre después de este toque.
    if (movil()) requestAnimationFrame(() => { if (Q && E.tile === tile && (vista().puntoDe(tile)?.y ?? 0) > lado.offsetTop - 30) volar(tile); });
  }
  function verRegion(id) {
    if (E.dentro) salir();
    T = Q.regiones.get(id) ?? null; E.tile = null; E.aviso = null;
    if (movil()) lado.classList.remove('abierto');
    letreros(); pintar();
    if (T) vista().enfocar(`region:${id}`); else vista().fit();
  }
  // Un paso atrás cada vez: la herramienta, el lote tocado y por último la baldosa.
  function soltar() {
    if (!Q) return;
    if (E.dentro) { if (E.mano || E.lote != null) { E.mano = E.lote = E.aviso = null; pintar(); } else salir(); return; }
    E.tile = E.poner = E.mudar = E.encima = null; E.aviso = null; pintar();
  }

  function encimaDentro(x, y) {
    const c = loteBajo(x, y), q = c == null ? null : I().que.get(c), k = E.mano;
    if (c !== E.sobre) { E.sobre = c; if (k) resaltar(); }
    if (c == null) return k ? '<b>Por fuera</b>' : `<b>Afuera</b><br><span class="muted">Clic para salir</span>`;
    const N = negocio(), que = q?.puesto ? q.puesto.nombre : N && c < N.patio ? 'Zona de trabajo' : q?.casa ? q.casa.nombre : q?.obra ? CHICAS[q.obra.tipo].nombre : I().calle.has(c) ? 'Calle' : c === I().entrada ? 'Entrada' : 'Lote vacío';
    if (!k) return `<b>${que}</b><br>${q?.casa ? `${q.casa.dano != null ? 'Dañada · ' : ''}Vida ${num(R.vida(T, barrio(), q.casa).valor)} de 100<br>` : q?.puesto ? `${q.puesto.dano != null ? 'Dañado · ' : ''}Condiciones ${num(condiciones(N, Q.w.t, q.puesto).valor)} de 100<br>` : ''}<span class="muted">Clic para ver</span>`;
    const p = R.plan(T, k, E.dentro, c);
    return `<b>${MANO[k].nombre}</b><br>${p.no ?? `${CHICAS[k]?.red ? `${cuenta(p.lotes.length, 'lote', 'lotes')}${q?.casa ? ` hasta ${q.casa.nombre}` : ''}` : que} · ${p.costo ? plata(p.costo) : 'gratis'}`}`;
  }
  function encima(tile, x, y) {
    const p = !E.mano && !E.poner && !E.mudar && letreroEn(x, y);
    if (p?.f) return `<b>${p.f.nombre}</b><br><span class="muted">Clic para ver ${E.f ? 'su puesto' : 'su casa'}</span>`;
    if (E.dentro) return encimaDentro(x, y);
    if (p) tile = p.tile;
    const r = Q.regiones.get(p ? p.zona && tile.region : regionEn(x, y));
    if (r) return `<b>${r.region.name}</b><br><span class="muted">Clic para ver la región</span>`;
    const T = R.regionDe(Q, tile), t = T && (!E.mudar || E.mudar.region === tile.region) && R.queHay(T, tile)?.tipo === 'lote' ? tile : null;
    if ((E.poner || E.mudar) && t !== E.encima) { E.encima = t; resaltar(); }
    if (!T) return null;
    const q = R.queHay(T, tile);
    if (!q) return '<b>Negocio cerrado</b>';
    if (E.poner) return q.tipo === 'lote' ? `<b>${R.OBRAS[E.poner].nombre}</b><br>Aquí alcanza ${alcanza(E.poner, tile)}<br><span class="muted">Clic para construir</span>` : `<b>${['campo', 'sierra', 'rio'].includes(q.tipo) ? 'Fuera de la ciudad' : 'Ocupado'}</b><br><span class="muted">Escoge un lote verde</span>`;
    if (E.mudar) return t ? '<b>Mudar el barrio aquí</b>' : '<b>Ocupado</b><br><span class="muted">Escoge un lote verde</span>';
    if (q.tipo === 'empresa') return `<b>${R.nombreDe(q.f)}</b><br>${estadoNegocio(q.f)} · ${R.esInformal(q.f) ? 'informal' : 'en regla'}<br><span class="muted">Clic para entrar</span>`;
    if (q.tipo === 'barrio') return `<b>${nombreBarrio(q.b)}</b><br>Vida ${num(R.vida(T, q.b).valor)} de 100 · agua en ${conRed(q.b.I, 'tubo').size} de ${q.b.I.casas.length} casas<br><span class="muted">Clic para entrar</span>`;
    if (q.tipo === 'obra') return `<b>${R.OBRAS[q.o.tipo].nombre}</b><br>${q.o.listaEn > T.w.t ? 'En obra' : `Alcanza ${alcanza(q.o.tipo, tile)}`}`;
    if (q.tipo === 'campo') return `<b>${nombreDeUso(q.c)}</b><br>${q.c.obra ? 'En marcha' : FAMILIAS[USOS[q.c.uso].familia]}<br><span class="muted">Clic para ver qué hacer</span>`;
    if (q.tipo === 'hito') return `<b>${q.x.nombre}</b><br><span class="muted">Clic para ver qué hacer</span>`;
    if (q.tipo === 'rio' || q.tipo === 'sierra') return `<b>${(q.tipo === 'rio' ? RIOS[tile.rio] : sierraDe(tile))[0]}</b>`;
    return '<b>Lote libre</b><br><span class="muted">Clic para construir</span>';
  }

  function alClic(e) {
    const b = e.target.closest('[data-t]');
    // TRAMPA: en el celular la hoja se abre bajo el dedo y el mismo toque llega después como clic a lo que quedó debajo.
    if (!Q || !b || (movil() && performance.now() - abierta < 400)) return;
    const k = b.dataset.t, v = b.dataset.v;
    if (k === 'pasar') pasar();
    else if (k === 'guia-ir') entrar(guia.tile);
    else if (k === 'guia-fin') { guia = null; guiaVista(true); letreros(); pintar(); medir(); }
    else if (k === 'hoja') { lado.classList.toggle('abierto'); E.tile = E.lote = null; pintar(); lado.scrollTop = 0; }
    else if (k === 'soltar') soltar();
    else if (k === 'region') verRegion(v);
    else if (k === 'pais') verRegion(null);
    else if (k === 'ir') { const f = T.familias.find((x) => x.barrio.tile.idx === +v && x.id === b.dataset.f); entrar(f.barrio.tile, f.casa.c); }
    else if (k === 'trabajo') { const f = T.familias.find((x) => x.id === b.dataset.f), t = R.baldosaDe(T, R.empresaDe(T, f)); jugar('entrar', t.idx); entrar(t, R.puestoDe(T, f)?.c); }
    else if (k === 'campo') { const L = [...T.campo.values()].filter((c) => USOS[c.uso].familia === v), t = L[(L.findIndex((c) => c.tile === E.tile) + 1) % L.length].tile; E.tile = t; E.aviso = null; pintar(); volar(t, movil() ? 18 : 13); }
    else if (k === 'afuera') salir();
    else if (k === 'resumen') { E.res = b.getAttribute('aria-expanded') !== 'true'; pintar(); }
    else if (k === 'ver') { const d = R.dilemaDe(Q); T = Q.regiones.get(d.region); E.tile = E.poner = E.mudar = E.encima = null; if (movil()) lado.classList.remove('abierto'); letreros(); pintar(); vista().enfocar(`region:${d.region}`); }
    else if (k === 'decidir') { const r = jugar('decidir', +v); E.aviso = r.texto; if (r.ok) { refrescar(); flotar(r.flota); avisar(); } else pintar(); }
    else if (k === 'suceso') { T = Q.regiones.get(Q.suceso.region); entrar(R.masDanado(Q)); }
    else if (k === 'entrar') entrar(E.tile);
    else if (k === 'salir') salir();
    else if (k === 'usar') usar(v, E.lote);
    else if (k === 'mano') { E.mano = E.mano === v ? null : v; E.lote = E.sobre = null; E.aviso = E.mano ? (CHICAS[v]?.red ? 'Toca una casa: se traza el camino más corto. O toca los lotes por donde quieras que pase.' : R.EN_CASA[v] ? 'Toca las casas marcadas en verde.' : EN_PUESTO[v] ? 'Toca los puestos marcados en verde.' : v === 'quitar' ? 'Toca lo que quieras quitar.' : 'Toca un lote verde.') : null; lado.classList.remove('abierto'); pintar(); }
    else if (k === 'obra') ejecutar(v, E.tile);
    else if (k === 'accion' && R.ACCION[v].lugar) { const t = E.dentro; salir(); E.mudar = t; E.poner = null; E.aviso = 'Escoge en el mapa el lote verde a donde se muda.'; if (movil()) lado.classList.remove('abierto'); pintar(); }
    else if (k === 'accion') ejecutar(v, E.dentro ?? E.tile);
    else if (k === 'poner') { E.poner = E.poner === v ? null : v; E.mudar = E.tile = E.encima = null; E.aviso = E.poner ? `${R.OBRAS[v].nombre}: escoge un lote verde. ${movil() ? 'Tócala otra vez' : 'Esc'} para cancelar.` : null; pintar(); }
  }
  lado.addEventListener('click', alClic);
  barra.addEventListener('click', alClic);
  cartel.addEventListener('click', alClic);
  addEventListener('keydown', (e) => { if (Q && e.key === 'Escape' && !$('.win:not([hidden])')) soltar(); });

  return {
    get activa() { return !!Q; },
    get dentro() { return E?.dentro ?? null; },
    get fijas() { return Q?.fijas ?? null; },
    get pais() { return Q; },
    tocar, encima, cuadro,
    // El zoom llegó al punto en que abre o cierra (camara.js): acercándose, como si se tocara la baldosa; alejándose por dentro, sale. true = pasó algo.
    // INV: con una obra o una mudanza en la mano no abre: ahí tocar es construir.
    tope(tile) {
      if (E.dentro) { salir(); return true; }
      if (E.poner || E.mudar || E.tile === tile || !R.regionDe(Q, tile)) return false;
      // Quien apunta de lejos al letrero de la guía cae una o dos baldosas al lado: si ahí no hay a dónde entrar, se abre el barrio señalado.
      const g = pasoGuia() === 1 && guia.tile, cerca = g && Math.hypot(tile.i - g.i, tile.j - g.j) <= 3 && !['barrio', 'empresa'].includes(R.queHay(R.regionDe(Q, tile), tile)?.tipo);
      abrir(cerca ? g : tile);
      return true;
    },
    // `hecho`: el país de una partida que se retoma; sin él, uno nuevo.
    empezar(fenomenos, hecho = null) {
      Q = hecho ?? R.crearPais({ w: G.w, oc: () => vista().oc, map: vista().map, fenomenos });
      vista().oc.fijas = Q.fijas;
      E = { dentro: null, f: null, lote: null, mano: null, sobre: null, tile: null, poner: null, mudar: null, encima: null, res: null, aviso: null };
      // Empieza por el barrio donde peor se vive: ahí cualquier mejora se nota.
      guia = hecho || guiaVista() ? null : { tile: [...Q.regiones.values()].flatMap((t) => [...t.barrios.values()].map((b) => [R.vida(t, b).valor, b.tile])).sort((a, b) => a[0] - b[0])[0][1] };
      document.body.classList.add('en-toque');
      lado.hidden = barra.hidden = false;
      refrescar();
      return Q;
    },
    // Para la ventana de elecciones: cómo cambió el país y qué votó cada familia.
    balance() {
      if (!Q) return '';
      const F = [...Q.regiones.values()].flatMap((t) => t.familias), si = F.filter(R.votaria), no = F.filter((f) => !R.votaria(f)), con = Q.w.macro.approval, sin = R.sinDecidir(Q), { h, L, lista } = puntos(), nada = L.filter((x) => x.dilema && !x.n);
      const nombres = (l) => l.map((f) => f.nombre).join(', ');
      const barra = (que, x) => `<span>${que}</span><span class="tq-m" style="--c:${x >= R.META ? 'var(--ok)' : 'var(--bad)'}"><i style="width:${(100 * x).toFixed(0)}%"></i><u style="left:${100 * R.META}%"></u></span><b>${porc(x)}</b>`;
      return `<div class="tq-balance">${barra('Con tus decisiones', con)}${barra('Sin ellas, con la misma suerte', sin)}</div>
        <p>${h ? `Tus decisiones le ${h > 0 ? 'sumaron' : 'quitaron'} <b>${cuenta(Math.abs(h), 'punto', 'puntos')}</b> a tu aprobación.` : 'Tus decisiones dejaron la aprobación donde habría quedado sin ellas.'}${con >= R.META && sin < R.META ? ' Sin ellas habrías perdido.' : con < R.META && sin >= R.META ? ' Sin ellas habrías ganado.' : ''} El apoyo en el país pasó de <b>${num(Q.hist[0])}</b> a <b>${num(R.apoyoPais(Q))}</b>.</p>${lista}
        ${nada.length ? `<p>No llegaron a mover un punto: ${enlista(nada.map((x) => x.texto))}.</p>` : ''}
        <p>${si.length ? `Votaron por ti: ${nombres(si)}.` : 'Ninguna de las doce familias votó por ti.'}${si.length && no.length ? ` No votaron por ti: ${nombres(no)}.` : ''}</p>`;
    },
    paso() { E.salida = jugar('trimestre'); E.res = null; if (guia) { guia.paso = true; guiaVista(true); } },
    // Lo que se lleva del fondo lo que se cambió en el Presupuesto, para decirlo en esa ventana. '' si no se juega en el terreno.
    gasto() {
      if (!Q) return '';
      pintar();
      const x = R.gastoDeMas(Q) - R.costoTramites(Q);
      return `En el terreno, lo que subas un gasto sale de tu fondo: ${plata(R.PRECIO / 10)} cada trimestre por cada décima del PIB. A la gente le llega de a poco, completo al año. Bajar el IVA cuesta ${plata(R.IVA)} por cada punto, que es lo que se deja de recaudar, y mover el arancel, ${plata(R.ARANCEL)} por cada punto. ${x ? `Con lo que cambiaste salen ${plata(x)} por trimestre; en total, al fondo le ${R.aportePais(Q) < 0 ? 'salen' : 'entran'} ${plata(Math.abs(R.aportePais(Q)))}.` : 'Hoy no has cambiado nada que cueste.'}`;
    },
    // Lo mismo para los trámites, en la ventana de Leyes.
    tramites() {
      if (!Q) return '';
      pintar();
      const x = R.costoTramites(Q);
      return `En el terreno, el aparato administrativo lo paga tu fondo: poner trámites pide más funcionarios, y quitarlos, oficinas y sistemas que hagan lo mismo. Son ${plata(R.TRAMITES)} cada trimestre por cada décima que los muevas. ${x ? `Con este cambio salen ${plata(x)} por trimestre.` : 'Hoy no los has movido.'}`;
    },
    // Después de sincronizar la vista: los letreros leen dónde quedó cada negocio.
    afuera() { if (E?.dentro) salir(); },   // el balance de elecciones se mira sobre el país
    alPasar() {
      const f = E.f, nuevo = E.dentro && !f && R.queHay(T, E.dentro)?.f;   // nuevo: abrió en el lote vacío que se estaba mirando
      const fue = nuevo ? `${R.nombreDe(nuevo)} abrió en el lote que estabas mirando.` : f && !negocio() && R.porQueSeFue(T, f.id, R.nombreDe(f));
      if (fue) salir();
      E.aviso = fue || null; letreros(); pintar(); flotar(E.salida.flota);
      return !!(R.dilemaDe(Q) || R.avisoDe(Q) || Q.suceso?.t === Q.w.t);   // hay algo que atender: game.js detiene el avance
    },
    terminar() {
      if (!Q) return;
      vista().oc.fijas = null; vista().entrar(null); vista().resaltar([]); vista().servicios.etiquetas?.ocultar(null);
      Q = T = E = guia = null; pintarGuia(); lado.hidden = barra.hidden = true; capa.replaceChildren(); pines.clear(); flotas.length = 0;
      document.body.classList.remove('en-toque', 'en-dentro');
    },
  };
}
