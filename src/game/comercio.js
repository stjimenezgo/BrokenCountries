// Ventana «Comercio exterior»: los acuerdos (se denuncian y se negocian aquí), los productos con el arancel que pagan afuera y la ficha de cada país vecino.
// La cuenta la lleva src/comercio.js; aquí no se calcula nada.
import { ACUERDOS, SOCIOS, PRODUCTOS, SECTORS, BORDERS, P } from '../config.js';
import { conSocio, producto, entra, quiere } from '../comercio.js';
import { VECINOS } from './limites.js';

const mayus = (s) => s[0].toUpperCase() + s.slice(1);
const VISIBLE = 0.05, NOTA = 0.005;   // parte de las ventas desde la que un destino sale en la tabla, y diferencia de arancel desde la que cuenta como ventaja o desventaja
const trimestres = (n) => (n === 1 ? 'un trimestre' : `${n} trimestres`);
// Fase del acuerdo → [texto, clase, botón, lo que hace el botón].
function estado(v, a, si) {
  // Decidido y sin aplicar: el motor lo toma en el trimestre que sigue.
  if (si !== ['vigente', 'desgravando', 'negociando'].includes(v.fase)) return [si ? (v.fase === 'denunciado' ? 'Se retira la denuncia' : 'Se empieza a negociar') : v.fase === 'negociando' ? 'Se deja de negociar' : 'Se denuncia', 'med', 'Deshacer', 'Corre desde el próximo trimestre.'];
  if (v.fase === 'vigente') return ['Vigente', 'ok', 'Denunciar', `Deja de regir ${trimestres(a.aviso)} después${a.recargo ? ' y vuelve el recargo' : ': suben los aranceles de ida y de vuelta'}.`];
  if (v.fase === 'desgravando') return [`Bajando aranceles: ${Math.round(v.f * 100)} %`, 'ok', 'Denunciar', `Deja de regir ${trimestres(a.aviso)} después.`];
  if (v.fase === 'denunciado') return [`Denunciado: termina en ${trimestres(v.q)}`, 'mal', 'Retirar la denuncia', 'Sigue como estaba.'];
  if (v.fase === 'negociando') return [`En negociación: faltan ${trimestres(v.q)}`, 'med', 'Suspender', 'Se deja de negociar.'];
  return ['Sin acuerdo', '', 'Negociar', `Tarda ${trimestres(a.tarda)} en entrar en vigor${a.recargo ? '' : `; después los aranceles bajan por partes durante ${Math.round(P.comercio.plazo / 4)} años`}.`];
}

export function pintarComercio(w, caja, { num, pct }) {
  const com = w.com, h = w.hist.at(-1).com, G = Object.fromEntries(Object.keys(P.comercio.importa).map((k) => [k, entra(w, k)])), indice = (x) => { const d = Math.round((x - 1) * 100); return `<b class="${d > 0 ? 'sube' : d < 0 ? 'baja' : ''}">${d > 0 ? '+' : d < 0 ? '−' : ''}${Math.abs(d)}\u00a0%</b>`; };
  const acuerdo = (a) => {
    const v = com.acuerdos[a.id], [texto, clase, boton, que] = estado(v, a, quiere(w, a)), x = a.socios.map((id) => conSocio(w, id)), peso = x.reduce((s, y) => s + y.peso, 0);
    return `<div class="cx-ac"><div class="cx-t"><b>${mayus(a.corto)}</b><span class="cx-e ${clase}">${texto}</span></div>
      <p>${a.nota} <span class="muted">${a.recargo ? '' : `Allá va el ${pct(peso, 0)} de lo que se exporta sin contar minas y petróleo.`}</span></p>
      <div class="cx-b"><button data-acuerdo="${a.id}">${boton}</button><small>${que}</small></div></div>`;
  };
  const saldo = (d) => (d.saldo < -NOTA ? `<i class="cx-m baja" title="Paga más de lo que pagaría sin acuerdo ni recargo">desventaja</i>` : d.saldo > NOTA ? `<i class="cx-m sube" title="Sin acuerdo pagaría ${pct(d.sin)}">ventaja de ${num(d.saldo * 100, 1)} pp</i>` : '');
  const fila = (p) => {
    const { va, destinos: todos } = producto(w, p), destinos = todos.filter((d) => d.parte >= VISIBLE);
    return `<tr><td><b>${p.name}</b>${indice(va)}</td><td><div class="cx-ds">${destinos.map((d) => `<span class="cx-d"><span>${d.s.name} <em>${pct(d.parte, 0)}</em></span><b>${pct(d.paga)}</b>${saldo(d)}</span>`).join('')}</div></td></tr>`;
  };
  const recargos = SOCIOS.map((s) => conSocio(w, s.id)).filter((x) => x.recargo > 0).map((x) => `${x.s.name} ${pct(x.recargo)}`);
  const compra = ([k, x]) => `<tr><td><b>${SECTORS[k].name}</b><b>general ${pct(x.general)}</b></td><td><div class="cx-ds">${x.origenes.filter((o) => o.parte >= VISIBLE).map((o) => `<span class="cx-d"><span>${o.s.name} <em>${pct(o.parte, 0)}</em></span><b>${pct(o.paga)}</b></span>`).join('')}</div></td></tr>`;
  caja.innerHTML = `
    <div class="cx-cifras">
      <div><span class="k">Exportaciones sin minas ni petróleo</span>${indice(h.exporta)}<small>frente al inicio</small></div>
      <div><span class="k">Arancel medio que se cobra</span><b>${pct(h.arancel)}</b><small>sin acuerdo: agro ${pct(G.agro.general, 0)}, industria ${pct(G.manufactura.general, 0)}</small></div>
      <div><span class="k">Recargos contra lo nuestro</span><b class="${recargos.length ? 'baja' : ''}">${recargos.length ? recargos.join(' · ') : 'Ninguno'}</b><small>se suman al arancel; café, banano y aguacate están exentos en Estados Unidos</small></div>
      <div><span class="k">Costo de los insumos importados</span>${indice(com.caro)}<small>por los aranceles, frente al inicio</small></div>
    </div>
    <div class="sect">Acuerdos comerciales</div>
    <div class="cx-acs">${ACUERDOS.map(acuerdo).join('')}</div>
    <div class="sect">Lo que se vende: arancel que paga en cada país</div>
    <table class="cx-tabla"><tbody>${PRODUCTOS.map(fila).join('')}</tbody></table>
    <p class="hint">Junto a cada país, qué parte de las ventas del producto va allá; salen los que compran 5 % o más. Ventaja: lo que se ahorra frente a un país sin acuerdo. Desventaja: paga más que eso, por un recargo.</p>
    <div class="sect">Lo que se compra: arancel que se le cobra a cada país</div>
    <table class="cx-tabla"><tbody>${Object.entries(G).map(compra).join('')}</tbody></table>
    <p class="hint">El arancel se mueve en Presupuesto. Subirlo toca solo a los países sin acuerdo, y las compras se corren hacia los que sí tienen.</p>`;
}

// Filas de la ficha de un país vecino: la frontera (src/fronteras.js) y el comercio.
export function filasPais(w, id, { num, pct }) {
  const b = BORDERS.find((x) => x.id === id), v = w.fr.paises.find((x) => x.id === id), c = conSocio(w, id), H = P.fronteras.habitantes, i100 = (x) => String(Math.round(x * 100));
  const gente = (x) => (x >= 1e6 ? `${num(x / 1e6, 1)} millones` : `${num(Math.round(x / 1e3))} mil`), ac = c.acuerdos.find((x) => x.f > 0) ?? c.acuerdos[0];
  return {
    limite: VECINOS[id],
    frontera: [
      ['Paso', v.cerrada ? 'Cerrado' : 'Abierto', v.cerrada], [`Tensión <small>(empezó en ${i100(b.T0)})</small>`, i100(v.T), v.T > b.T0 * 1.25],
      ['Combatientes refugiados allá <small>(base = 100)</small>', i100(v.refugiados)], ['Cocaína que cruza <small>(base = 100)</small>', i100(v.narco)], ['Contrabando que entra <small>(base = 100)</small>', i100(v.contrabando)],
      ['Llegan al año', gente(v.entran * H)], ['Ya viven aquí', gente(v.viven * H)],
    ],
    comercio: [
      ['Acuerdo', ac ? `${mayus(ac.a.corto)}${ac.fase === 'vigente' ? '' : ` (${estado(ac, ac.a, quiere(w, ac.a))[0].toLowerCase()})`}` : 'Ninguno'],
      ['Cobra a lo nuestro', `${pct(c.cobran)}${c.recargo > c.base ? ', con recargo' : ''}`, c.recargo > c.base], ['Se le cobra', pct(c.cobramos)],
      [`Ventas a ${c.s.name} <small>(base = 100)</small>`, i100(c.vende), c.vende < 0.9], ...(c.compra.length ? [['Lo que más compra', c.compra.join(', ')]] : []),
    ],
  };
}
