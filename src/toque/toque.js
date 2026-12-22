// Pantallas de «en el terreno»: el país se toca baldosa por baldosa. Las reglas están en reglas.js; aquí se pinta y se pide.
// INV: solo con la vista 3D (usa vista.resaltar y vista.puntoDe). El país se sigue gobernando con las ventanas de siempre.
import * as R from './reglas.js';

const MARCA = { elegida: '#ffc23d', lote: '#3ddc8c', alcance: '#5cc8ff' };
const MS_FLOTA = 2600;

export function crearTerreno({ G, ic, num, vista, pasar, avisar }) {
  const $ = (s) => document.querySelector(s);
  const lado = $('#toque-lado'), barra = $('#toque-obras'), capa = $('#toque-capa');
  const movil = () => matchMedia('(max-width: 760px)').matches;
  // Q: el país (null si el modo no está activo). T: la región que se mira (null = todo el país).
  let Q = null, T = null, E = null, abierta = 0;
  const pines = new Map(), flotas = [];

  // ------------------------------------------------------------ ayudas de texto
  const plata = (x) => `$${num(Math.round(x))}`;
  const pesos = (miles) => `$${num(Math.round(miles / 10) * 10)}.000`;   // ingreso del hogar, redondeado a diez mil pesos
  const signo = (x) => { const n = Math.round(Math.abs(x)); return n ? `${x > 0 ? '+' : '−'}${n}` : '0'; };
  const nivel = (v) => (v >= 55 ? 'var(--ok)' : v >= 42 ? 'var(--warn)' : 'var(--bad)');
  const medidor = (v) => `<span class="tq-m" style="--c:${nivel(v)}"><i style="width:${v.toFixed(0)}%"></i></span>`;
  const cuenta = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const fecha = (t) => `Año ${Math.floor(t / 4) + 1}, T${(t % 4) + 1}`;
  const mirar = (tile) => { const t = R.regionDe(Q, tile); if (t && t !== T) { T = t; letreros(); } return t; };
  const familiasEn = (T, b) => T.familias.filter((f) => f.barrio === b);
  const alcanza = (tipo, tile) => { const a = R.alcance(R.regionDe(Q, tile), tipo, tile); return `${cuenta(a.barrios.length, 'barrio', 'barrios')} y ${cuenta(a.negocios.length, 'negocio', 'negocios')}`; };
  const estadoNegocio = (f) => (f.lossStreak ? `Pierde plata hace ${cuenta(f.lossStreak, 'trimestre', 'trimestres')}` : R.margen(f) < 0 ? 'Perdió plata este trimestre' : R.enApuros(f) ? 'Gana muy poco' : R.margen(f) > 0.12 ? 'Le va bien' : 'Gana lo justo');

  // ------------------------------------------------------------ columna: el país, una región con sus familias o lo que se tocó
  function pintar() {
    const ap = T ? R.apoyo(T) : R.apoyoPais(Q), d = ap - (T ? T.hist[0].apoyo : Q.hist[0]), entra = R.aportePais(Q);
    lado.innerHTML = `
      <header class="tq-cab">
        <div class="tq-tit"><h2>${T ? T.region.name : 'Todo el país'}</h2>${T ? '<button data-t="pais">Ver todo el país</button>' : ''}</div>
        <div class="tq-apoyo" title="Promedio de la vida en los barrios y del ánimo de las familias"><span>Apoyo</span>${medidor(ap)}<b>${num(ap)}</b><em class="${d >= 0.5 ? 'su' : d <= -0.5 ? 'ba' : ''}">${signo(d)}</em></div>
        <div class="tq-cuentas">
          <span class="tq-acc" title="Acciones que quedan este trimestre"><small>Acciones</small><span aria-label="Quedan ${Q.caja.quedan} de ${R.ACCIONES}">${Array.from({ length: R.ACCIONES }, (_, k) => `<i class="${k < Q.caja.quedan ? 'on' : ''}"></i>`).join('')}</span></span>
          <span title="Miles de millones de pesos, para todo el país. Entran ${plata(entra)} cada trimestre"><small>Fondo, miles de millones</small><b>${plata(Q.caja.fondo)}</b> <em>${signo(entra)} por trimestre</em></span>
        </div>
      </header>
      <button class="tq-hoja" data-t="hoja"><span>${T ? 'Las dos familias' : 'Las regiones'}</span><span>Cerrar</span></button>
      <div class="tq-cuerpo">${E.tile ? ficha() : T ? familias() : regiones()}</div>
      <footer class="tq-pie"><p role="status">${E.aviso ?? ''}</p><button class="primary" data-t="pasar">Pasar el trimestre${ic('flecha', '')}</button></footer>`;
    barra.querySelectorAll('button').forEach((b) => { const o = R.OBRAS[b.dataset.v]; b.disabled = o.costo > Q.caja.fondo || Q.caja.quedan < 1; b.classList.toggle('on', E.poner === b.dataset.v); });
    vista().servicios.etiquetas?.ocultar(T?.region.id ?? null);
    resaltar();
  }

  function regiones() {
    const h = Math.round(100 * Q.suma);
    return `<h3>Regiones</h3>${[...Q.regiones.values()].map((t) => {
      const ap = R.apoyo(t), d = ap - t.hist[0].apoyo;
      return `<button class="tq-reg" data-t="region" data-v="${t.region.id}"><b>${t.region.name}</b><span class="tq-apoyo">${medidor(ap)}<b>${num(ap)}</b><em class="${d >= 0.5 ? 'su' : d <= -0.5 ? 'ba' : ''}">${signo(d)}</em></span><small>${t.familias.map((f) => `${f.corto}: <span class="${R.votaria(f) ? 'su' : 'ba'}">${R.votaria(f) ? 'sí votaría' : 'no votaría'}</span>`).join(' · ')}</small></button>`;
    }).join('')}
    <p class="tq-guia">${h ? `Lo que has hecho en los barrios ${h > 0 ? 'le suma' : 'le quita'} ${cuenta(Math.abs(h), 'punto', 'puntos')} a tu aprobación en el país.` : 'Toca una región, o cualquier negocio, barrio o lote del mapa. Mejorar los barrios sube tu aprobación en el país.'}</p>`;
  }

  function familias() {
    return `<h3>Dos familias</h3>${T.familias.map((f) => {
      const p = R.textoPedido(f);
      return `<button class="tq-fam" data-t="ir" data-v="${f.barrio.tile.idx}">
        <span class="tq-f1"><b>${f.nombre}</b><em class="${R.votaria(f) ? 'su' : 'ba'}">${R.votaria(f) ? 'Votaría por ti' : 'No votaría por ti'}</em></span>
        <small>${f.quienes} ${R.oficioDe(T, f)}.</small>
        <span class="tq-f2">${ic('corazon')}${medidor(f.animo)}<span>${pesos(R.ingreso(T, f))} al mes</span></span>
        ${p ? `<span class="tq-pide"><b>Pide:</b> ${p}</span>` : '<span class="tq-pide">Por ahora no pide nada.</span>'}
        ${f.historia[0] ? `<small class="${f.historia[0].bueno ? 'su' : 'ba'}">${fecha(f.historia[0].t)}: ${f.historia[0].texto}</small>` : ''}
      </button>`;
    }).join('')}
    <p class="tq-guia">Toca un negocio, un barrio o un lote libre para ver qué puedes hacer ahí. ${R.lotesLibres(T).length ? '' : 'Aquí no quedan lotes libres: para construir hay que comprar un predio.'}</p>`;
  }

  const cabFicha = (icono, titulo, sub) => `<div class="tq-fh"><span class="rg-ic">${ic(icono, '')}</span><div><h3>${titulo}</h3><small>${sub}</small></div><button class="x" data-t="soltar" aria-label="Volver a las familias">${ic('cerrar', '')}</button></div>`;
  function accion(k, q) {
    const A = R.OBRAS[k] ?? R.ACCION[k], no = R.motivo(T, k, q), obra = !!R.OBRAS[k];
    const precio = A.gana ? `<b class="su">+${plata(A.gana)}</b>` : A.costo ? `<b>${plata(A.costo)}</b>` : '<b>Gratis</b>';
    return `<button class="tq-a" data-t="${obra ? 'obra' : 'accion'}" data-v="${k}" ${no ? 'disabled' : ''}>${ic(A.icono)}<span><b>${A.nombre}</b><small>${no && !/^Faltan|^Ya usaste/.test(no) ? no : A.hace}${obra ? ` <u>Alcanza ${alcanza(k, q.tile)}.</u>` : ''}</small>${no && /^Faltan|^Ya usaste/.test(no) ? `<small class="ba">${no}</small>` : ''}</span>${precio}</button>`;
  }
  function ficha() {
    const q = R.queHay(T, E.tile);
    if (!q) return `${cabFicha('empresas', 'Negocio cerrado', 'Ya no hay nadie aquí.')}`;
    const lista = `<div class="tq-as">${R.accionesDe(T, q).map((k) => accion(k, q)).join('')}</div>`;
    if (q.tipo === 'empresa') {
      const f = q.f, trabaja = T.familias.find((x) => x.trabajo === f.id);
      return `${cabFicha({ servicios: 'tienda', agro: 'agro', mineria: 'mineria', tecnologia: 'chip' }[f.sector] ?? 'empresas', R.nombreDe(f), R.sectorDe(f))}
        <p class="tq-e"><b class="${R.enApuros(f) ? 'ba' : 'su'}">${estadoNegocio(f)}.</b> De cada $100 que vende le quedan $${num(Math.round(100 * R.margen(f)))}. ${R.esInformal(f) ? 'Es informal: no paga todo lo que debe.' : 'Está casi todo en regla.'}${trabaja ? ` <b>Aquí trabaja ${trabaja.cabeza}, de la familia ${trabaja.nombre.replace('Los ', '')}.</b>` : ''}</p>${lista}`;
    }
    if (q.tipo === 'barrio') {
      const v = R.vida(T, q.b), quien = familiasEn(T, q.b);
      return `${cabFicha('corazon', quien.length ? `Barrio de ${quien.map((f) => f.corto).join(' y ')}` : 'Barrio', q.b.informal ? 'Ranchos de madera y zinc' : 'Casas de material')}
        <div class="tq-apoyo"><span>Vida</span>${medidor(v.valor)}<b>${num(v.valor)}</b></div>
        <ul class="tq-partes">${v.partes.map(([n, x, si]) => `<li class="${si ? 'si' : ''}">${ic(si ? 'ok' : 'menos', '')}${n}<em>+${x}</em></li>`).join('')}</ul>
        ${lista}${quien.map((f) => historia(f)).join('')}`;
    }
    if (q.tipo === 'obra') {
      const o = q.o, O = R.OBRAS[o.tipo], falta = o.listaEn - T.w.t;
      return `${cabFicha(O.icono, O.nombre, falta > 0 ? `En obra: ${falta === 1 ? 'falta un trimestre' : `faltan ${falta} trimestres`}` : 'Funcionando')}<p class="tq-e">${O.hace} Alcanza ${alcanza(o.tipo, q.tile)}. Cuesta ${plata(O.mant)} cada trimestre.</p>${lista}`;
    }
    if (E.poner) {
      const O = R.OBRAS[E.poner];
      return `${cabFicha(O.icono, O.nombre, `Alcanza ${alcanza(E.poner, q.tile)}`)}<p class="tq-e">${O.hace}</p><button class="primary tq-si" data-t="obra" data-v="${E.poner}">Construir aquí por ${plata(O.costo)}</button>`;
    }
    return `${cabFicha('mas', 'Lote libre', 'Escoge qué construir. Lo que alcanza depende del lote.')}${lista}`;
  }
  const historia = (f) => `<h4>Lo que ha vivido ${f.hijo ? f.corto : `la familia ${f.nombre.replace('Los ', '')}`}</h4>${f.historia.length ? `<ol class="tq-h">${f.historia.slice(0, 6).map((h) => `<li class="${h.bueno ? 'su' : 'ba'}"><small>${fecha(h.t)}</small>${h.texto}</li>`).join('')}</ol>` : '<p class="tq-e">Todavía nada nuevo.</p>'}`;

  // ------------------------------------------------------------ mapa: resaltado, letreros y textos que suben
  function resaltar() {
    const m = new Map(), poniendo = E.poner || E.mudar;
    if (poniendo) for (const r of E.mudar ? [T] : Q.regiones.values()) for (const t of R.lotesLibres(r)) m.set(t.idx, { tile: t, color: MARCA.lote });
    const foco = E.poner ? E.encima ?? E.tile : E.tile, r = R.regionDe(Q, foco), tipo = E.poner ?? (E.tile && R.queHay(T, E.tile)?.o?.tipo);
    if (tipo && foco && (!E.poner || R.queHay(r, foco)?.tipo === 'lote')) for (const t of R.alcance(r, tipo, foco).baldosas) m.set(t.idx, { tile: t, color: MARCA.alcance });
    if (foco) m.set(foco.idx, { tile: foco, color: MARCA.elegida });
    if (E.mudar && E.encima) m.set(E.encima.idx, { tile: E.encima, color: MARCA.elegida });
    vista().resaltar([...m.values()]);
  }
  function letreros() {
    const quiere = new Map();
    // De lejos, solo las obras: con las doce familias encima no se leían los nombres de las regiones.
    for (const r of Q.regiones.values()) {
      if (r === T) for (const f of r.familias) quiere.set(f.id, { tile: f.barrio.tile, alto: 0.55, cls: 'fam', color: nivel(f.animo), html: `${ic('corazon', '')}<b>${f.corto}</b>` });
      for (const o of r.obras) if (o.listaEn > Q.w.t) quiere.set(`o${o.tile.idx}`, { tile: o.tile, alto: 0.75, cls: 'obra', html: `${ic(R.OBRAS[o.tipo].icono, '')}<b>${o.listaEn - Q.w.t} trim.</b>` });
    }
    if (T) for (const f of Q.w.firms) {
      const t = f.region === T.region.idx && f.lossStreak > 0 && R.baldosaDe(T, f);
      if (t) quiere.set(`f${f.id}`, { tile: t, alto: 0.5, cls: 'mal', html: `${ic('baja', '')}<b>Pierde plata</b>` });
    }
    for (const [k, p] of pines) if (!quiere.has(k)) { p.el.remove(); pines.delete(k); }
    for (const [k, z] of quiere) {
      let p = pines.get(k);
      if (!p) { p = { el: document.createElement('span') }; capa.append(p.el); pines.set(k, p); }
      const firma = z.cls + z.html + z.color;
      if (p.firma !== firma) { p.firma = firma; p.el.className = `tq-pin ${z.cls}`; p.el.innerHTML = z.html; if (z.color) p.el.style.setProperty('--c', z.color); }
      p.tile = z.tile; p.alto = z.alto;
    }
  }
  function volar(tile, dist = Infinity) {
    const cam = vista().servicios.camara;
    cam.volarA({ x: tile.i - 12.5, z: tile.j - 12.5, dist: Math.min(dist, cam.distancia), ms: 600 });
  }
  function flotar(lista) {
    lista.forEach((f, k) => { const el = document.createElement('span'); el.className = `tq-flota ${f.bueno ? 'su' : 'ba'}`; el.textContent = f.texto; el.hidden = true; capa.append(el); flotas.push({ el, tile: f.tile, t0: performance.now() + Math.min(k, 12) * 120 }); });
  }
  // Lo llama el ciclo de dibujo: clava letreros y textos a su baldosa.
  function cuadro(now) {
    if (!Q) return;
    const poner = (el, tile, alto, sube = 0) => {
      const p = vista().puntoDe(tile, alto);
      el.hidden = !p;
      if (p) el.style.transform = `translate(${Math.round(p.x)}px, ${Math.round(p.y - sube)}px) translate(-50%, -100%)`;
    };
    for (const p of pines.values()) poner(p.el, p.tile, p.alto);
    for (let k = flotas.length - 1; k >= 0; k--) {
      const f = flotas[k], e = (now - f.t0) / MS_FLOTA;
      if (e >= 1) { f.el.remove(); flotas.splice(k, 1); } else if (e >= 0) { poner(f.el, f.tile, 0.45, 46 * (1 - (1 - e) ** 3)); f.el.style.opacity = e > 0.75 ? String((1 - e) / 0.25) : '1'; }
    }
  }

  // ------------------------------------------------------------ lo que hace quien juega
  function ejecutar(k, tile, destino = null) {
    const r = R.hacer(mirar(tile), k, tile, destino);
    E.aviso = r.texto;
    if (r.ok) { E.poner = E.mudar = E.encima = null; if (k === 'reubicar') E.tile = destino; refrescar(); flotar(r.flota); avisar(); } else pintar();
  }
  function refrescar() { vista().sync(Q.w); letreros(); pintar(); }

  // Devuelve true si el toque era del terreno; false para que game.js siga con la región de siempre.
  function tocar(id, tile) {
    if (!Q.regiones.has(id)) { soltar(); return false; }
    if (!tile) { verRegion(id); return true; }   // la ficha con el nombre de la región
    const q = R.queHay(R.regionDe(Q, tile), tile);
    if (E.mudar) {
      if (q?.tipo === 'lote') ejecutar('reubicar', E.mudar, tile); else { E.aviso = 'Escoge un lote verde de la misma región.'; pintar(); }
      return true;
    }
    if (E.poner) {
      if (q?.tipo !== 'lote') { E.aviso = 'Ahí ya hay algo. Escoge un lote verde.'; pintar(); return true; }
      if (!movil()) { ejecutar(E.poner, tile); return true; }   // en el celular no hay puntero encima: primero se ve el alcance y luego se confirma
    }
    mirar(tile); E.tile = tile; E.aviso = null;
    if (!lado.classList.contains('abierto')) { lado.classList.add('abierto'); abierta = performance.now(); }
    pintar();
    // En el celular la hoja tapa lo que se tocó. Va en el cuadro siguiente: game.js mide la zona libre después de este toque.
    if (movil()) requestAnimationFrame(() => { if (Q && E.tile === tile && (vista().puntoDe(tile)?.y ?? 0) > lado.offsetTop - 30) volar(tile); });
    return true;
  }
  function verRegion(id) {
    T = Q.regiones.get(id) ?? null; E.tile = null; E.aviso = null;
    if (movil()) lado.classList.remove('abierto');
    letreros(); pintar();
    if (T) vista().enfocar(`region:${id}`); else vista().fit();
  }
  function soltar() { if (!Q) return; E.tile = E.poner = E.mudar = E.encima = null; E.aviso = null; pintar(); }

  function encima(tile) {
    const T = R.regionDe(Q, tile), t = T && (!E.mudar || E.mudar.region === tile.region) && R.queHay(T, tile)?.tipo === 'lote' ? tile : null;
    if ((E.poner || E.mudar) && t !== E.encima) { E.encima = t; resaltar(); }
    if (!T) return null;
    const q = R.queHay(T, tile);
    if (!q) return '<b>Negocio cerrado</b>';
    if (E.poner) return q.tipo === 'lote' ? `<b>${R.OBRAS[E.poner].nombre}</b><br>Aquí alcanza ${alcanza(E.poner, tile)}<br><span class="muted">Clic para construir</span>` : '<b>Ocupado</b><br><span class="muted">Escoge un lote verde</span>';
    if (E.mudar) return t ? '<b>Mudar el barrio aquí</b>' : '<b>Ocupado</b><br><span class="muted">Escoge un lote verde</span>';
    if (q.tipo === 'empresa') return `<b>${R.nombreDe(q.f)}</b><br>${estadoNegocio(q.f)} · ${R.esInformal(q.f) ? 'informal' : 'en regla'}<br><span class="muted">Clic para actuar</span>`;
    if (q.tipo === 'barrio') { const f = familiasEn(T, q.b); return `<b>${f.length ? `Barrio de ${f.map((x) => x.corto).join(' y ')}` : 'Barrio'}</b><br>Vida ${num(R.vida(T, q.b).valor)} de 100 · ${R.tieneAgua(T, q.b) ? 'con agua' : 'sin agua'}<br><span class="muted">Clic para actuar</span>`; }
    if (q.tipo === 'obra') return `<b>${R.OBRAS[q.o.tipo].nombre}</b><br>${q.o.listaEn > T.w.t ? 'En obra' : `Alcanza ${alcanza(q.o.tipo, tile)}`}`;
    return '<b>Lote libre</b><br><span class="muted">Clic para construir</span>';
  }

  function alClic(e) {
    const b = e.target.closest('[data-t]');
    // TRAMPA: en el celular la hoja se abre bajo el dedo y el mismo toque llega después como clic a lo que quedó debajo.
    if (!Q || !b || (movil() && performance.now() - abierta < 400)) return;
    const k = b.dataset.t, v = b.dataset.v;
    if (k === 'pasar') pasar();
    else if (k === 'hoja') { lado.classList.toggle('abierto'); E.tile = null; pintar(); }
    else if (k === 'soltar') soltar();
    else if (k === 'region') verRegion(v);
    else if (k === 'pais') verRegion(null);
    else if (k === 'ir') { E.tile = Q.map.tiles[+v]; E.aviso = null; pintar(); volar(E.tile, 16); }
    else if (k === 'obra') ejecutar(v, E.tile);
    else if (k === 'accion' && R.ACCION[v].lugar) { E.mudar = E.tile; E.poner = null; E.aviso = 'Escoge en el mapa el lote verde a donde se muda.'; if (movil()) lado.classList.remove('abierto'); pintar(); }
    else if (k === 'accion') ejecutar(v, E.tile);
    else if (k === 'poner') { E.poner = E.poner === v ? null : v; E.mudar = E.tile = E.encima = null; E.aviso = E.poner ? `${R.OBRAS[v].nombre}: escoge un lote verde. Esc para cancelar.` : null; pintar(); }
  }
  lado.addEventListener('click', alClic);
  barra.addEventListener('click', alClic);
  addEventListener('keydown', (e) => { if (Q && e.key === 'Escape') soltar(); });

  return {
    get activa() { return !!Q; },
    get fijas() { return Q?.fijas ?? null; },
    get pais() { return Q; },
    tocar, encima, cuadro,
    empezar() {
      Q = R.crearPais({ w: G.w, oc: () => vista().oc, map: vista().map });
      vista().oc.fijas = Q.fijas;
      E = { tile: null, poner: null, mudar: null, encima: null, aviso: null };
      document.body.classList.add('en-toque');
      barra.innerHTML = Object.entries(R.OBRAS).map(([k, o]) => `<button data-t="poner" data-v="${k}" title="${o.hace}">${ic(o.icono, '')}<span>${o.nombre}</span><b>${plata(o.costo)}</b></button>`).join('');
      lado.hidden = barra.hidden = false;
      letreros(); pintar();
    },
    // Para la ventana de elecciones: cómo cambió el país y qué votó cada familia.
    balance() {
      if (!Q) return '';
      const F = [...Q.regiones.values()].flatMap((t) => t.familias), si = F.filter(R.votaria), no = F.filter((f) => !R.votaria(f)), h = Math.round(100 * Q.suma);
      const nombres = (l) => l.map((f) => f.nombre).join(', ');
      return `<p>El apoyo en el país pasó de <b>${num(Q.hist[0])}</b> a <b>${num(R.apoyoPais(Q))}</b>.${h ? ` Lo que hiciste en los barrios ${h < 0 ? 'le quitó' : 'le sumó'} <b>${cuenta(Math.abs(h), 'punto', 'puntos')}</b> a tu aprobación.` : ''}</p>
        <p>${si.length ? `Votaron por ti: ${nombres(si)}.` : 'Ninguna de las doce familias votó por ti.'}${si.length && no.length ? ` No votaron por ti: ${nombres(no)}.` : ''}</p>`;
    },
    paso() { E.salida = R.trimestre(Q); },
    // Después de sincronizar la vista: los letreros leen dónde quedó cada negocio.
    alPasar() { E.aviso = null; letreros(); pintar(); flotar(E.salida.flota); },
    terminar() {
      if (!Q) return;
      vista().oc.fijas = null; vista().resaltar([]); vista().servicios.etiquetas?.ocultar(null);
      Q = T = E = null; lado.hidden = barra.hidden = true; capa.replaceChildren(); pines.clear(); flotas.length = 0;
      document.body.classList.remove('en-toque');
    },
  };
}
