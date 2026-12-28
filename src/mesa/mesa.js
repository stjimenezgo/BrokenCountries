// Pantallas de la mesa: varias personas en el mismo computador, por turnos. Las reglas están en reglas.js; aquí solo se pintan y se piden.
// INV: en la mesa el reloj del juego (G.speed) queda en 0. Un año son cuatro trimestres que corre este archivo cuando ya decidieron todos.
import * as R from './reglas.js';

const COLOR = { caribe: '#4dd0e1', antioquia: '#ffb74d', andina: '#7ee081', santanderes: '#ff8a80', pacifico: '#c79bff', llanos: '#90b4ff' };
const MS_TRIMESTRE = 5000;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const suma = (a) => a.reduce((s, x) => s + x, 0);

// jugar(paso, …): lo que cambia el país pasa por ahí y queda en la partida guardada (partida.js). Aquí, de reglas.js solo se lee.
export function crearControl({ G, ic, num, pct, correr, vista, abrirNueva, jugar, guardar, balance }) {
  const $ = (s) => document.querySelector(s);
  const caja = $('#mesa-panel'), lado = $('#mesa-lado'), cifras = $('#mesa-stats'), turno = $('#mesa-turno');
  let M = null, E = null, reloj = 0;

  // ------------------------------------------------------------ ayudas de texto
  const corto = (id) => M.w.regions.find((r) => r.id === id).name.split(' (')[0];
  const quien = (id) => R.jugador(M, id)?.nombre ?? null;
  const persona = (id) => (quien(id) ? `<b class="mq" style="--j:${COLOR[id]}">${esc(quien(id))}</b>` : `<b>${corto(id)}</b>`);
  const pib = () => M.w.hist.at(-1).gdp;                                  // billones por año
  const bill = (x, d = 0) => `${num(x * pib(), d)}\u00a0bill.`;
  const conSigno = (x, d = 0) => { const s = num(Math.abs(x), d); return /^0([,.]0*)?$/.test(s) ? '0' : `${x > 0 ? '+' : '−'}${s}`; };
  const tono = (x, d = 0) => { const s = conSigno(x, d); return s === '0' ? '' : x > 0 ? 'su' : 'ba'; };
  const plata = (d) => { const n = Math.abs(d) < 9.5 ? 1 : 0; return { txt: conSigno(d, n), cls: tono(d, n) }; };   // con decimal si es poca: «−0,4» no es «lo mismo»
  const fmt = (L, v) => (L.unidad === 'pct' ? pct(v, 0) : L.unidad === 'pib' ? bill(v) : L.unidad === 'pib2' ? bill(v, 1) : `${num(v, 2)}×`);
  const sob = (v) => num(Math.floor(v));   // 29,8 ya perdió la partida: no puede verse como 30
  const nivel = (v) => (v >= 55 ? 'var(--ok)' : v >= 42 ? 'var(--warn)' : 'var(--bad)');
  const barra = (v, color, marca = null) => `<span class="m-b" style="--c:${color}"><i style="width:${Math.max(0, Math.min(100, v)).toFixed(1)}%"></i>${marca == null ? '' : `<u style="left:${marca}%"></u>`}</span>`;
  const boton = (m, txt, cls = '', extra = '') => `<button data-m="${m}" class="${cls}" ${extra}>${txt}</button>`;

  // ------------------------------------------------------------ barra de arriba
  function pintarCifras() {
    const p = M.hist.at(-1).pais, h = M.w.hist.at(-1);
    const gr = (n, i, v, marca, c, t, txt = num(v)) => `<div class="m-g" title="${t}"><span class="k">${ic(i)}<span>${n}</span></span><span class="f"><b>${txt}</b>${barra(v, c, marca)}</span></div>`;
    const ch = (n, v, mal) => `<div class="m-g m-e ${mal ? 'mal' : ''}"><span class="k">${n}</span><span class="f"><b>${v}</b></span></div>`;
    const faltan = 4 - ((M.anio - 1) % 4);
    cifras.innerHTML = gr('Gobernabilidad', 'politica', p.gobernabilidad, 50, nivel(p.gobernabilidad), 'Apoyo en el Congreso, control del territorio, orden y confianza')
      + gr('Aprobación', 'aprobacion', p.aprobacion, 40, p.aprobacion >= 40 ? 'var(--ok)' : 'var(--bad)', 'Aprobación en todo el país')
      + gr('Bienestar', 'corazon', p.bienestar, null, nivel(p.bienestar), 'Promedio de ocho cosas que vive una familia')
      + gr('Soberanía', 'globo', p.soberania, R.SOBERANIA_MIN, p.soberania < 45 ? 'var(--bad)' : 'var(--azul)', `Si baja de ${R.SOBERANIA_MIN}, la partida termina y nadie gana`, sob(p.soberania))
      + ch('Desempleo', pct(h.u), h.u > 0.13) + ch('Inflación', pct(h.inflation), h.inflation > 0.08) + ch('Deuda/PIB', pct(h.debtGDP, 0), h.debtGDP > 0.7)
      + ch('Calificación', h.rating, ['CCC', 'CC', 'D'].includes(h.rating)) + ch('Elección en', M.fin ? 'Terminó' : `${faltan} ${faltan === 1 ? 'año' : 'años'}`, false);
  }

  // ------------------------------------------------------------ columna derecha: tabla o ficha de una región
  function pintarLado() {
    lado.innerHTML = E.region ? fichaRegion(E.region) : `${tablaHtml()}${influenciasHtml()}`;
  }
  function tablaHtml() {
    const T = R.tabla(M), hay = M.hist.length > 1, fila = (f, i) => `
      <span class="linea"></span><b>${M.puntos.length ? i + 1 : ''}</b>
      <button class="q" data-m="region" data-v="${f.region}" style="--j:${COLOR[f.region]}"><i></i><span><b>${esc(f.nombre)}${f.region === M.presidencia ? `<em class="pres">${ic('banco', '')}Presidencia</em>` : ''}</b><small>${corto(f.region)}</small></span></button>
      ${R.MEDIDAS.map((m) => `<em class="${hay ? tono(f.mejora[m.k]) : ''}">${hay ? conSigno(f.mejora[m.k]) : '·'}</em>`).join('')}
      <span class="pt">${f.puntos}${f.delAnio ? `<small>+${f.delAnio}</small>` : ''}</span>`;
    return `<section class="ms-sec"><h3>Tabla de la partida</h3>
      <p>Cuánto mejora cada región frente a lo que le habría pasado, con la misma suerte, si nadie la gobernara. Cada año suma puntos.</p>
      <div class="tb"><span></span><span></span><span class="h">Aprob.</span><span class="h">Bien.</span><span class="h">Gobern.</span><span class="h">Puntos</span>${T.map(fila).join('')}</div></section>`;
  }
  function influenciasHtml() {
    const I = M.influencias;
    const cedido = [...Object.keys(M.garantias).map((id) => [id, 'en garantía']), ...Object.entries(M.concesiones).map(([id, c]) => [id, c.perdido ? 'perdido' : 'en concesión'])];
    return `<section class="ms-sec"><h3>Quién influye sobre el país</h3>
      ${R.INFLUENCIAS.map((f) => { const v = I[f.k], cap = v >= 60; return `<div class="inf ${cap ? 'cap' : ''}"><span>${f.nombre}${cap ? `<small>${f.captura}</small>` : ''}</span>${barra(v, cap ? 'var(--bad)' : v >= 40 ? 'var(--warn)' : 'var(--azul)', 60)}<b>${num(v)}</b></div>`; }).join('')}
      <p class="pie">${cedido.length ? `<b>Cedido:</b> ${cedido.map(([id, e]) => `${R.REGION0[id].bien} (${e})`).join(', ')}.` : 'Al pasar de 60, quien influye decide algo por ustedes.'}</p></section>`;
  }
  function fichaRegion(id) {
    const h = M.hist.at(-1).reg[id], ini = M.hist[0].reg[id], dif = (a, b) => `<em class="${tono(a - b)}">${conSigno(a - b)}</em>`;
    return `<section class="ms-sec"><header class="fr"><h3 style="--j:${COLOR[id]}">${corto(id)}</h3><button class="x" data-m="region" data-v="" aria-label="Volver a la tabla">${ic('cerrar', '')}</button></header>
      <p>${quien(id) ? `Gobierna ${persona(id)}` : 'Sin persona: sigue como hoy y vota según la plata que le llegue'}. Cambio desde el comienzo.</p>
      ${R.MEDIDAS.map((m) => `<div class="cf gr">${ic(m.icono)}<span>${m.nombre}</span>${barra(h[m.k], nivel(h[m.k]), ini[m.k])}<b>${num(h[m.k])}</b>${dif(h[m.k], ini[m.k])}</div>`).join('')}
      <h4>Bienestar: lo que vive una familia</h4>
      ${R.COMPONENTES.map((c) => `<div class="cf">${ic(c.icono)}<span>${c.nombre}</span>${barra(h.componentes[c.k], nivel(h.componentes[c.k]), ini.componentes[c.k])}<b>${num(h.componentes[c.k])}</b>${dif(h.componentes[c.k], ini.componentes[c.k])}</div>`).join('')}
      <p class="pie">Desempleo ${pct(h.u)} · pobreza ${pct(h.pobreza, 0)} · crimen ${num(100 * h.crimen)} (al comienzo, 100) · control del territorio ${num(h.control)}</p></section>`;
  }

  // ------------------------------------------------------------ panel de decisiones
  const cab = (t, sub, id = null) => `<header class="mp-cab" ${id ? `style="--j:${COLOR[id]}"` : ''}><h2>${t}</h2><span>${sub}</span></header>`;
  const pie = (izq, der) => `<footer class="mp-pie"><div>${izq}</div><div class="bts">${der}</div></footer>`;
  const paso = (k, nombre, valor, cambio, que, icono = null) => `<div class="ps ${cambio ? 'mov' : ''}">${icono ? ic(icono) : ''}<span class="n"><b>${nombre}</b><small>${que}</small></span>
    <span class="st"><button data-m="menos" data-v="${k}" aria-label="Bajar ${nombre}">−</button><b>${valor}</b><button data-m="mas" data-v="${k}" aria-label="Subir ${nombre}">+</button></span></div>`;

  const VISTAS = {
    // Presentación: qué se hace cada año y cómo se gana
    comienzo: () => `${cab('Así se juega', `${M.jugadores.length} personas, una sola Colombia, ${M.anios} años`)}
      <ol class="pasos">
        <li><b>La presidencia propone</b><span>Impuestos, gasto, fuerza pública y cuánto recibe cada región. Salió por sorteo: ${persona(M.presidencia)}.</span></li>
        <li><b>Las seis regiones votan</b><span>Con ${R.VOTOS_LEY} votos es ley. Si no pasa, queda el plan anterior o se firma un decreto, que cuesta aprobación.</span></li>
        <li><b>Cada quien reparte lo suyo</b><span>Salud, educación, obras, policía, agua, cultura, alimentación y empleo.</span></li>
        <li><b>Corre el año</b><span>Si el país deja de pagar, hay que negociar: cada oferta pide algo a cambio.</span></li>
      </ol>
      ${pie(`<b>Cómo se gana:</b> cada año suma más puntos quien más mejora su región en aprobación, bienestar y gobernabilidad. <b>Lo que es de todos:</b> si la soberanía de Colombia baja de ${R.SOBERANIA_MIN}, la partida termina y nadie gana. Cada cuatro años la presidencia pasa a quien tenga la aprobación más alta.`, boton('a-plan', `Empezar el año 1${ic('flecha', '')}`, 'primary'))}`,

    plan: () => {
      const p = E.prop, act = M.plan, antes = R.porHabitante(M), ahora = R.porHabitante(M, p), f = R.faltante(M, p), riesgo = f > 0.065 ? ['ba', 'muy alto'] : f > 0.045 ? ['av', 'alto'] : ['su', 'manejable'];
      const grupo = (g) => R.PLAN.filter((l) => l.grupo === g).map((l) => paso(l.k, l.nombre, fmt(l, p[l.k]), Math.abs(p[l.k] - act[l.k]) > 1e-9, l.que)).join('');
      const impago = R.enImpago(M), igual = !cambios(p).length;
      return `${cab(`Plan del año ${M.anio}`, `Propone ${persona(M.presidencia)} desde la presidencia`, M.presidencia)}
        <div class="cols3">
          <section><h4>Impuestos</h4>${grupo('Impuestos')}</section>
          <section><h4>Gasto y fuerza pública</h4>${grupo('Gasto')}${grupo('Fuerza pública')}</section>
          <section><h4>Cuánto recibe cada región</h4>${M.w.regions.map((r) => { const d = (ahora[r.id] - antes[r.id]) * r.pop * pib(); return `<div class="ps ${Math.abs(p.partes[r.id] - act.partes[r.id]) > 1e-9 ? 'mov' : ''}" style="--j:${COLOR[r.id]}"><i class="cj"></i><span class="n"><b>${corto(r.id)}</b><small>${quien(r.id) ? esc(quien(r.id)) : 'Sin persona'} · ${num(r.pop * 100)}\u00a0% de la gente</small></span>
            <span class="st"><button data-m="menos" data-v="parte:${r.id}" aria-label="Darle menos a ${corto(r.id)}">−</button><b>${bill(ahora[r.id] * r.pop)}<small class="${plata(d).cls}">${plata(d).txt}</small></b><button data-m="mas" data-v="parte:${r.id}" aria-label="Darle más a ${corto(r.id)}">+</button></span></div>`; }).join('')}
            <p class="nota">Lo que sube una región lo ceden las demás, salvo que suba el total para las regiones.</p></section>
        </div>
        ${pie(`<span class="falta">Habría que pedir prestado <b class="${riesgo[0]}">${bill(Math.max(0, f))}</b> este año, ${pct(Math.max(0, f))} del PIB. Riesgo de que no presten: <b class="${riesgo[0]}">${riesgo[1]}</b>.</span>${E.aviso ? `<span class="aviso">${ic('atencion')}${E.aviso}</span>` : ''}${impago ? `<span class="aviso">${ic('crisis')}El país sigue sin pagar su deuda.${M.acuerdoEn ? ` El acuerdo llega en ${M.acuerdoEn - M.w.t} trimestres.` : ''}</span>` : ''}`,
          `${boton('ofertas', impago && !M.acuerdoEn ? 'Negociar la deuda' : 'Conseguir plata', '', E.firmoAnio === M.anio ? 'disabled title="Una oferta por año"' : '')}${igual ? '' : boton('restaurar', 'Deshacer')}${boton('a-voto', igual ? 'Seguir con el mismo plan' : 'Llevarlo a votación', 'primary')}`)}`;
    },

    voto: () => {
      const of = E.oferta, o = of && R.OFERTAS.find((x) => x.id === of.id), C = R.contar(Object.fromEntries(Object.entries(E.votos).filter(([, v]) => v != null))), faltan = 6 - C.si - C.no;
      const antes = R.porHabitante(M), ahora = of ? antes : R.porHabitante(M, E.prop);
      const t = of ? `${o.nombre}: ${o.que.toLowerCase()}` : `Plan del año ${M.anio}`;
      const que = of ? `<p class="mp-txt">${o.cede}${of.region ? ` El bien es <b>${R.REGION0[of.region].bien}</b>.` : ''}</p><div class="chs">${efectosOferta(o)}</div>`
        : `<div class="chs">${cambios(E.prop).map((c) => `<span class="ch">${c}</span>`).join('')}</div>`;
      const tarjeta = (r) => {
        const id = r.id, v = E.votos[id], p = quien(id), fijo = !p || id === M.presidencia, d = (ahora[id] - antes[id]) * r.pop * pib();
        const efecto = of ? (of.region === id ? '<small class="ba">Entrega el bien</small>' : '<small>No entrega nada</small>') : `<small>Recibe <em class="${plata(d).cls}">${plata(d).txt === '0' ? 'lo mismo' : `${plata(d).txt} bill.`}</em></small>`;
        return `<div class="vt ${v == null ? '' : v ? 'si' : 'no'}" style="--j:${COLOR[id]}"><b>${p ? esc(p) : corto(id)}</b><small>${p ? corto(id) : 'Sin persona'}</small>${efecto}
          ${fijo ? `<span class="fijo">${v ? ic('ok') : ic('cerrar')}${v ? 'Sí' : 'No'}${p ? '' : `<small>${E.razones[id]}</small>`}</span>` : `<span class="dos">${boton('si', 'Sí', v === true ? 'on' : '', `data-v="${id}" aria-pressed="${v === true}"`)}${boton('no', 'No', v === false ? 'on' : '', `data-v="${id}" aria-pressed="${v === false}"`)}</span>`}</div>`;
      };
      const cuenta = faltan ? `<b>${C.si} a favor, ${C.no} en contra.</b> Faltan ${faltan} por votar; se necesitan ${R.VOTOS_LEY}.` : C.pasa ? `<b class="su">Aprobado con ${C.si} votos: es ley.</b>` : `<b class="ba">No pasó: ${C.si} a favor y hacían falta ${R.VOTOS_LEY}.</b> Un decreto vale ya, pero quita 4 puntos de aprobación en el país y 6 más en la región de ${persona(M.presidencia)}. La Corte puede tumbarlo.`;
      return `${cab(t, 'Votación de las seis regiones', M.presidencia)}${que}<div class="vts">${M.w.regions.map(tarjeta).join('')}</div>
        ${pie(cuenta, faltan ? '' : C.pasa ? boton('ley', of ? 'Firmar por ley' : 'Que sea ley', 'primary') : `${of ? boton('volver-oferta', 'Ver otras ofertas') : E.reviso ? '' : boton('revisar', 'Cambiar la propuesta')}${boton('decreto', 'Firmar por decreto')}${of ? '' : boton('anterior', 'Seguir con el plan anterior')}`)}`;
    },

    region: () => {
      const id = E.cola[0], f = E.fichas, usadas = suma(Object.values(f)), g = R.porRenglon(M, id, f), act = R.porRenglon(M, id, M.fichas[id]), r = M.w.regions.find((x) => x.id === id), libres = R.FICHAS - usadas;
      return `${cab(`${esc(quien(id))} reparte ${bill(R.porHabitante(M)[id] * r.pop)}`, `${corto(id)} · año ${M.anio}`, id)}
        <div class="rgs">${R.RENGLONES.map((x) => { const d = (g[x.k] - act[x.k]) * r.pop * pib(); return `<div class="rg" style="--j:${COLOR[id]}">${ic(x.icono)}<span class="n"><b>${x.nombre}</b><small>${x.que}</small></span>
          <span class="fi" aria-hidden="true">${Array.from({ length: R.FICHAS_MAX }, (_, i) => `<i class="${i < f[x.k] ? 'h' : ''}"></i>`).join('')}</span>
          <span class="st"><button data-m="menos" data-v="${x.k}" aria-label="Quitar a ${x.nombre}" ${f[x.k] ? '' : 'disabled'}>−</button><b>${bill(g[x.k] * r.pop, 1)}<small class="${tono(d, 1)}">${conSigno(d, 1)}</small></b><button data-m="mas" data-v="${x.k}" aria-label="Poner en ${x.nombre}" ${libres && f[x.k] < R.FICHAS_MAX ? '' : 'disabled'}>+</button></span></div>`; }).join('')}</div>
        ${pie(`<b>${libres ? `Te ${libres === 1 ? 'queda una ficha' : `quedan ${libres} fichas`} por poner.` : 'Pusiste todas las fichas.'}</b> Para subir un renglón, quita fichas de otro. Dos fichas es lo de hoy.`, `${boton('parejo', 'Dos en cada uno')}${boton('region-lista', E.cola.length > 1 ? `Listo, sigue ${esc(quien(E.cola[1]))}` : 'Listo, que corra el año', 'primary', libres ? 'disabled' : '')}`)}`;
    },

    anio: () => `<div class="corre"><b>Corre el año ${M.anio}</b><span class="tq">${[1, 2, 3, 4].map((q) => `<i class="${q <= E.hechos ? 'h' : q === E.hechos + 1 ? 'va' : ''}" style="--ms:${MS_TRIMESTRE}ms"></i>`).join('')}</span><span>Trimestre ${Math.min(4, E.hechos + 1)} de 4</span></div>`,

    ofertas: () => {
      const imp = R.enImpago(M), L = R.ofertas(M), sel = L.find((o) => o.id === E.oferta?.id), libres = M.w.regions.filter((r) => R.puedeEntregar(M, r.id));
      const lista = sel && (!sel.bien || E.oferta.region);
      return `${cab(imp ? 'El país dejó de pagar su deuda' : 'Conseguir plata', imp ? 'El gobierno sigue. Lo que cambia es quién presta y qué pide a cambio' : 'Antes de que falte: nadie presta gratis', M.presidencia)}
        <div class="ofs n${L.length}">${L.map((o) => `<button class="of ${sel?.id === o.id ? 'on' : ''}" data-m="oferta" data-v="${o.id}" aria-pressed="${sel?.id === o.id}"><b>${o.nombre}</b><small>${o.que}</small><span class="da ${o.plata ? '' : 'cero'}">${o.plata ? `${bill(o.plata)} en un año` : 'No entra plata'}</span><span class="cd">${o.cede}</span>${o.aviso ? `<span class="in">${ic('lupa')}${o.aviso}</span>` : ''}<span class="chs">${efectosOferta(o)}</span></button>`).join('')}</div>
        ${sel?.bien ? `<div class="bienes"><b>¿Qué bien se entrega?</b>${libres.map((r) => `<button data-m="bien" data-v="${r.id}" class="${E.oferta.region === r.id ? 'on' : ''}" style="--j:${COLOR[r.id]}"><i class="cj"></i>${R.REGION0[r.id].bien}</button>`).join('') || '<span>Ya no queda ninguno por entregar.</span>'}</div>` : ''}
        ${pie(sel?.id === 'nada' ? 'No hace falta votarlo.' : 'Por ley se vota y la plata llega un trimestre después. Por decreto llega ya, quita aprobación y la Corte puede tumbarlo.',
          `${E.enAnio ? '' : boton('a-plan', 'Volver al plan')}${sel?.id === 'nada' ? boton('nada', 'No firmar nada', 'primary') : `${boton('of-decreto', 'Firmar por decreto', '', lista ? '' : 'disabled')}${boton('of-voto', 'Llevarlo a votación', 'primary', lista ? '' : 'disabled')}`}`)}`;
    },

    cierre: () => {
      const h = M.hist.at(-1), a = M.hist.at(-5), ult = M.puntos.at(-1);
      const col = (f) => {
        const c = R.COMPONENTES.map((x) => ({ n: x.nombre, d: h.reg[f.region].componentes[x.k] - a.reg[f.region].componentes[x.k] })).sort((x, y) => y.d - x.d), sube = c[0], baja = c.at(-1);
        return `<div class="ci" style="--j:${COLOR[f.region]}"><b>${esc(f.nombre)}</b><small>${corto(f.region)}</small><span class="pu">+${ult[f.region]}<small>puntos</small></span>
          ${R.MEDIDAS.map((m) => { const d = h.reg[f.region][m.k] - a.reg[f.region][m.k]; return `<span class="l">${m.nombre}<em class="${tono(d)}">${conSigno(d)}</em></span>`; }).join('')}
          <span class="mo">${conSigno(sube.d) !== '0' && sube.d > 0 ? `Lo que más subió: ${sube.n.toLowerCase()} (${conSigno(sube.d)}).` : 'Nada subió.'} ${conSigno(baja.d) !== '0' && baja.d < 0 ? `Lo que más bajó: ${baja.n.toLowerCase()} (${conSigno(baja.d)}).` : ''}</span></div>`;
      };
      return `${cab(`Cierre del año ${M.anio - (M.fin ? 0 : 1)}`, 'Cambios frente al año pasado y puntos que suma cada persona')}
        <div class="cis">${R.tabla(M).map(col).join('')}</div>${pie(`En cada medida, quien más mejora suma ${M.jugadores.length} puntos, quien sigue ${M.jugadores.length - 1}, y así hasta 1. Con la misma cifra, los mismos puntos.`, boton('sigue-cierre', M.fin ? 'Ver el resultado' : E.toca ? 'A elecciones' : `Seguir al año ${M.anio}`, 'primary'))}`;
    },

    eleccion: () => `${cab('Elecciones', 'La presidencia es de quien tenga la aprobación más alta en su región')}
      <div class="els">${E.eleccion.orden.map((j, i) => `<div class="el ${i ? '' : 'on'}" style="--j:${COLOR[j.region]}"><b>${esc(j.nombre)}</b><small>${corto(j.region)}</small>${barra(j.ap, COLOR[j.region])}<span>${num(j.ap)}</span></div>`).join('')}</div>
      ${pie(E.eleccion.antes === E.eleccion.ahora ? `<b>${persona(M.presidencia)} sigue en la presidencia.</b>` : `<b>La presidencia pasa de ${persona(E.eleccion.antes)} a ${persona(M.presidencia)}.</b>`, boton('a-plan', `Empezar el año ${M.anio}`, 'primary'))}`,

    fin: () => {
      const T = R.tabla(M), perdida = M.fin.motivo === 'soberania', W = R.ganadores(M), varios = W.length > 1, p = M.hist.at(-1).pais, i = M.hist[0].pais;
      return `${cab(perdida ? 'Nadie gana' : varios ? `Empate: ${W.map((f) => esc(f.nombre)).join(', ')}` : `Gana ${esc(T[0].nombre)}`, perdida ? `La soberanía de Colombia bajó de ${R.SOBERANIA_MIN}: otros deciden por el país` : varios ? 'Sus regiones suman los mismos puntos y mejoraron lo mismo' : `Con ${corto(T[0].region)} sumó más puntos en ${M.puntos.length} años`, perdida || varios ? null : T[0].region)}
        <div class="finn"><section><h4>Puntos por año</h4><table><tr><th></th>${M.puntos.map((_, k) => `<th>${k + 1}</th>`).join('')}<th>Total</th></tr>${T.map((f) => `<tr style="--j:${COLOR[f.region]}"><th><i class="cj"></i>${esc(f.nombre)} <small>${corto(f.region)}</small></th>${M.puntos.map((x) => `<td>${x[f.region]}</td>`).join('')}<td><b>${f.puntos}</b></td></tr>`).join('')}</table></section>
        <section><h4>Cómo queda Colombia</h4>${[['Gobernabilidad', 'gobernabilidad'], ['Aprobación', 'aprobacion'], ['Bienestar', 'bienestar'], ['Soberanía', 'soberania']].map(([n, k]) => `<div class="cf"><span>${n}</span>${barra(p[k], k === 'soberania' ? 'var(--azul)' : nivel(p[k]), i[k])}<b>${k === 'soberania' ? sob(p[k]) : num(p[k])}</b><em class="${tono(p[k] - i[k])}">${conSigno(p[k] - i[k])}</em></div>`).join('')}
          <p class="nota">${Object.keys(M.concesiones).length + Object.keys(M.garantias).length ? `Se cedieron ${Object.keys(M.concesiones).length + Object.keys(M.garantias).length} bienes.` : 'No se cedió ningún bien.'} La marca blanca es el punto de partida.</p></section></div>
        <section class="fin-c"><h4>Lo que cambiaron sus decisiones</h4>${balance(M.sombra.w)}</section>
        ${pie('', `${boton('mirar', 'Mirar el mapa')}${boton('nueva', 'Nueva partida', 'primary')}`)}`;
    },
  };

  function efectosOferta(o) {
    const nom = Object.fromEntries(R.INFLUENCIAS.map((x) => [x.k, x.nombre[0].toLowerCase() + x.nombre.slice(1)]));
    return `<span class="ch">Soberanía <em class="${tono(-o.soberania)}">${conSigno(-o.soberania)}</em></span>${Object.entries(o.influye).map(([k, v]) => `<span class="ch">Influencia de ${nom[k]} <em class="ba">+${v}</em></span>`).join('')}`;
  }
  // Lista legible de lo que el plan propuesto cambia.
  function cambios(p) {
    const a = M.plan, L = R.PLAN.filter((l) => Math.abs(p[l.k] - a[l.k]) > 1e-9).map((l) => `${l.nombre}: ${fmt(l, a[l.k])} → <b>${fmt(l, p[l.k])}</b>`);
    if (M.w.regions.some((r) => Math.abs(p.partes[r.id] - a.partes[r.id]) > 1e-9)) L.push('Cambia el <b>reparto entre regiones</b>');
    return L;
  }

  function pintar() {
    if (!M) return;
    pintarCifras();
    pintarLado();
    caja.hidden = !E.vista;
    caja.className = `chrome v-${E.vista}`;
    const foco = document.activeElement?.closest?.('#mesa-panel') ? [document.activeElement.dataset.m, document.activeElement.dataset.v] : null;
    const y = caja.querySelector('.mp-cuerpo')?.scrollTop ?? 0;
    const html = E.vista ? VISTAS[E.vista]() : '';
    const corte = html.lastIndexOf('<footer');     // el pie con los botones queda fijo; lo demás puede deslizarse
    caja.innerHTML = corte > 0 ? `<div class="mp-cuerpo">${html.slice(0, corte)}</div>${html.slice(corte)}` : html;
    const cuerpo = caja.querySelector('.mp-cuerpo');
    if (cuerpo && E.vista === E.ultima) cuerpo.scrollTop = y;
    E.ultima = E.vista;
    if (foco) [...caja.querySelectorAll('button[data-m]')].find((b) => b.dataset.m === foco[0] && (b.dataset.v ?? undefined) === foco[1])?.focus({ preventScroll: true });
    const id = E.vista === 'region' ? E.cola[0] : ['plan', 'ofertas'].includes(E.vista) ? M.presidencia : null;
    turno.innerHTML = id ? `<small>Turno de</small><b style="--j:${COLOR[id]}">${esc(quien(id))}</b>` : E.vista === 'voto' ? '<small>Turno de</small><b>Todos</b>' : `<small>Año</small><b>${M.anio} de ${M.anios}</b>`;
    turno.innerHTML += boton('tabla', document.body.classList.contains('mesa-tabla') ? 'Cerrar' : 'Tabla', 'solo-cel');   // en el celular el panel tapa la tabla
    document.body.classList.toggle('mesa-fin', !!M.fin);
    guardar();   // con la pantalla en que va
    vista().servicios?.etiquetas?.ponerDuenos?.(Object.fromEntries(M.jugadores.map((j) => [j.region, { nombre: j.nombre, color: COLOR[j.region], preside: j.region === M.presidencia }])));
  }

  // ------------------------------------------------------------ pasos de la partida
  const ir = (v, mas = {}) => { Object.assign(E, { vista: v, aviso: null }, mas); pintar(); };
  const alPlan = () => ir('plan', { prop: E.prop && E.anioProp === M.anio ? E.prop : M.plan, anioProp: M.anio, oferta: null, region: null });
  // INV: mirar las ofertas por primera vez sortea quién está detrás del consorcio: es un paso de la partida y va antes de pintar.
  const aOfertas = (mas) => { if (M.fachada == null) jugar('ofertas'); ir('ofertas', { oferta: null, ...mas }); };
  function aRegiones() {
    const orden = M.jugadores.map((j) => j.region);
    // Empieza quien sigue a la presidencia, para que no siempre decida primero la misma persona.
    const i = (orden.indexOf(M.presidencia) + 1) % orden.length;
    const cola = [...orden.slice(i), ...orden.slice(0, i)];
    ir('region', { cola, fichas: M.fichas[cola[0]], reviso: false });
  }
  function aVotar(oferta = null) {
    const votos = {}, razones = {};
    for (const r of M.w.regions) {
      if (r.id === M.presidencia) { votos[r.id] = true; continue; }
      if (quien(r.id)) { votos[r.id] = null; continue; }
      const v = oferta ? R.votoOferta(M, r.id, R.OFERTAS.find((o) => o.id === oferta.id), oferta.region) : R.votoPlan(M, r.id, E.prop);
      votos[r.id] = v.si; razones[r.id] = v.por;
    }
    ir('voto', { votos, razones, oferta });
  }
  function correrAnio(hechos = 0) {
    ir('anio', { hechos, region: null });
    clearTimeout(reloj);
    reloj = setTimeout(unTrimestre, MS_TRIMESTRE);
  }
  function unTrimestre() {
    const antes = R.enImpago(M);
    correr(() => jugar('trimestre'));    // game.js sincroniza el mapa y saca los avisos
    E.hechos += 1;
    if (M.fin) { jugar('cerrar'); return ir('fin'); }
    if (!antes && R.enImpago(M)) return aOfertas({ enAnio: true });
    if (E.hechos < 4) { pintar(); reloj = setTimeout(unTrimestre, MS_TRIMESTRE); return; }
    cerrar();
  }
  function cerrar() {
    const toca = R.tocaElegir(M);
    jugar('cerrar');
    ir('cierre', { toca });
  }
  // Después de firmar: si fue en medio del año, el año sigue; si no, se vuelve al plan.
  function firmada() {
    E.firmoAnio = M.anio;
    correr();   // sin paso: solo saca los avisos de lo que se acaba de firmar
    if (M.fin) { jugar('cerrar'); return ir('fin'); }
    if (E.enAnio) { E.enAnio = false; E.oferta = null; return E.hechos < 4 ? correrAnio(E.hechos) : cerrar(); }
    return alPlan();
  }

  function accion(m, v) {
    const of = E.oferta;
    switch (m) {
      case 'region': E.region = v || null; G.selected = vista().selected = v || null; pintarLado(); break;
      case 'tabla': document.body.classList.toggle('mesa-tabla'); E.region = null; pintar(); break;
      case 'a-plan': alPlan(); break;
      case 'mas': case 'menos': {
        const d = m === 'mas' ? 1 : -1;
        if (E.vista === 'region') { E.fichas = R.moverFicha(E.fichas, v, d); E.aviso = null; }
        else if (v.startsWith('parte:')) { E.prop = R.moverParte(E.prop, v.slice(6), d); E.aviso = null; }
        else { const r = R.moverPlan(M, E.prop, v, d); E.prop = r.plan; E.aviso = r.motivo; }
        pintar(); break;
      }
      case 'restaurar': E.prop = M.plan; E.aviso = null; pintar(); break;
      case 'a-voto': if (cambios(E.prop).length) aVotar(); else aRegiones(); break;
      case 'si': case 'no': E.votos[v] = m === 'si'; pintar(); break;
      case 'ley': if (of) { jugar('firmar', of.id, 'ley', of.region, E.votos); firmada(); } else { jugar('plan', E.prop, 'ley', E.votos); aRegiones(); } break;
      case 'decreto': if (of) { jugar('firmar', of.id, 'decreto', of.region); firmada(); } else { jugar('plan', E.prop, 'decreto'); aRegiones(); } break;
      case 'anterior': jugar('rechazar'); E.prop = M.plan; aRegiones(); break;
      case 'revisar': E.reviso = true; ir('plan', { oferta: null }); break;
      case 'ofertas': aOfertas({ enAnio: false }); break;
      case 'oferta': E.oferta = { id: v, region: null }; pintar(); break;
      case 'bien': E.oferta = { ...of, region: v }; pintar(); break;
      case 'of-voto': aVotar(of); break;
      case 'of-decreto': jugar('firmar', of.id, 'decreto', of.region); firmada(); break;
      case 'volver-oferta': aOfertas(); break;
      case 'nada': jugar('firmar', 'nada', 'ley'); firmada(); break;
      case 'parejo': E.fichas = R.fichasParejas(); pintar(); break;
      case 'region-lista': {
        jugar('fichas', E.cola[0], E.fichas);
        const cola = E.cola.slice(1);
        if (cola.length) ir('region', { cola, fichas: M.fichas[cola[0]] }); else correrAnio();
        break;
      }
      case 'sigue-cierre': if (M.fin) ir('fin'); else if (E.toca) ir('eleccion', { eleccion: jugar('elegir'), toca: false }); else alPlan(); break;
      case 'mirar': ir(null); break;
      case 'nueva': abrirNueva(); break;
    }
  }
  for (const el of [caja, lado, turno]) el.addEventListener('click', (e) => { const b = e.target.closest('button[data-m]'); if (b && !b.disabled) accion(b.dataset.m, b.dataset.v); });

  return {
    get activa() { return !!M; },
    get M() { return M; },
    get E() { return E; },
    accion,
    // jugadores: [{ nombre, region }]. Devuelve el mundo para que game.js lo dibuje.
    crear({ jugadores, seed, anios }) { M = R.crearMesa({ seed, jugadores, anios }); E = { vista: 'comienzo', prop: null, hechos: 0, region: null }; return M.w; },
    get pantalla() { return E; },   // en qué iba la mesa, para la partida guardada: solo datos
    retomar(m, pantalla) { M = m; E = { ...pantalla, vista: pantalla.vista ?? 'fin' }; },
    // Si se cerró con el año corriendo, sigue en el trimestre en que iba.
    mostrar() { document.body.classList.add('en-mesa'); lado.hidden = cifras.hidden = turno.hidden = false; if (E.vista === 'anio') correrAnio(E.hechos); else pintar(); },
    terminar() { clearTimeout(reloj); M = E = null; document.body.classList.remove('en-mesa', 'mesa-fin', 'mesa-tabla'); caja.hidden = lado.hidden = cifras.hidden = turno.hidden = true; vista().servicios?.etiquetas?.ponerDuenos?.(null); },
    verRegion(id) { if (E) { E.region = id && id !== 'vecino' ? id : null; if (E.region) document.body.classList.add('mesa-tabla'); pintar(); } },
    pintar,
  };
}

// Formulario «Varias personas» de la pantalla de inicio.
export function formulario(regiones) {
  return regiones.map((r) => `<label class="mj" style="--j:${COLOR[r.id]}"><i class="cj"></i><span><b>${r.name.split(' (')[0]}</b><small>${Math.round(r.pop * 100)}\u00a0% de la gente</small></span><input type="text" maxlength="14" data-region="${r.id}" placeholder="Nombre" autocomplete="off" aria-label="Quién gobierna ${r.name}"></label>`).join('');
}
export const leerFormulario = (raiz) => [...raiz.querySelectorAll('input[data-region]')].map((i) => ({ nombre: i.value.trim(), region: i.dataset.region })).filter((j) => j.nombre);
