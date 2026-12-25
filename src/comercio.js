// Comercio exterior: socios, acuerdos, productos y recargos (docs/MODELO.md, sección 20).
// Solo corre con createWorld({ comercio: true }); sin la opción w.com es null y el motor da lo mismo de siempre, al último decimal.
// INV: azar propio (w.com.rng), nunca w.rng, y siempre el mismo número de sorteos por trimestre: con la misma semilla, dos políticas viven los mismos recargos.
// INV: todo va en desviaciones. Las ventas y las importaciones del año base ya traen su comercio dentro: aquí cada índice empieza en 1.
// INV: el arancel entra una sola vez. Con este módulo, precios, recaudo y mudanzas leen el arancel de aquí y no pol.tariff, que pasa a ser el general: el que paga quien
//      no tiene acuerdo. El contrabando sí sigue leyendo pol.tariff: compite con lo que llega de esos países.
import { ACUERDOS, SOCIOS, PRODUCTOS, DEFAULT_POLICY, NEIGHBOR, P } from './config.js';
import { makeRng } from './rng.js';

const K = P.comercio, sum = (a) => a.reduce((x, y) => x + y, 0);
const TRANSABLES = Object.keys(K.importa), T0 = DEFAULT_POLICY.tariff;
const acuerdosCon = (s) => ACUERDOS.filter((a) => a.socios.includes(s.id));
const I = Object.fromEntries(TRANSABLES.map((k) => [k, Object.fromEntries(SOCIOS.map((s, i) => [s.id, { origen: K.importa[k].origen[i], paga: K.importa[k].paga[i], sin: K.importa[k].sin[i] }]))]));
const conAcuerdo = (s) => acuerdosCon(s).some((a) => a.vigente && !a.recargo);
// Cuánto rige el mejor acuerdo con ese socio (0 = nada, 1 = todo lo pactado) y qué parte de su recargo sigue en pie.
const rebaja = (com, s) => Math.max(0, ...acuerdosCon(s).map((a) => (a.recargo ? 0 : com.acuerdos[a.id].f)));
const sigue = (com, s) => 1 - Math.max(0, ...acuerdosCon(s).map((a) => (a.recargo ? com.acuerdos[a.id].f : 0)));

// Lo que paga aquí lo que viene de un socio y lo que paga allá un producto nuestro, con el recargo del momento.
// La palanca mueve el arancel general en proporción. Lo pactado no se mueve con ella: es un compromiso, y un tope (si el general queda por debajo, se paga el general). Quien no tiene acuerdo paga hoy `paga`; si firma, queda la parte K.nuevo.
export function arancelAqui(w, k, s) {
  const o = I[k][s.id], f = rebaja(w.com, s), general = (w.policy.tariff / T0) * (conAcuerdo(s) ? o.sin : o.paga);
  return general * (1 - f) + Math.min(general, conAcuerdo(s) ? o.paga : K.nuevo * o.paga) * f;
}
// El recargo de un socio sobre un producto. En Estados Unidos p.us = [medio de hoy, parte que paga el general]: lo demás del medio es el del acero y el aluminio, que no se negocia aquí.
function extra(com, p, s) {
  if (!s.recargo) return 0;
  const [hoy, parte] = s.id === 'eeuu' ? p.us : [0, 1];
  return Math.max(0, hoy + parte * (com.recargo[s.id] * sigue(com, s) - s.recargo.base));
}
export function arancelAlla(w, p, s) {
  const d = p.destinos[s.id], f = rebaja(w.com, s);
  return d.sin * (1 - f) + (conAcuerdo(s) ? d.con : K.nuevo * d.sin) * f + extra(w.com, p, s);
}
// Lo que el gobierno decidió sobre un acuerdo; sin decidir, sigue como en el año base.
export const quiere = (w, a) => w.policy.acuerdos?.[a.id] ?? a.vigente;
const frontera = (w, s) => w.fr?.paises.find((v) => v.id === s.id), cerrada = (w, s) => s.tierra && frontera(w, s)?.cerrada;

export function iniciarComercio(w) {
  const com = w.com = {
    rng: makeRng((w.seed ^ 0x2545f491) >>> 0),
    acuerdos: Object.fromEntries(ACUERDOS.map((a) => [a.id, { f: a.vigente ? 1 : 0, fase: a.vigente ? 'vigente' : 'sin', q: 0 }])),
    recargo: Object.fromEntries(SOCIOS.filter((s) => s.recargo).map((s) => [s.id, s.recargo.base])),
    vende: Object.fromEntries(PRODUCTOS.map((p) => [p.id, Object.fromEntries(Object.keys(p.destinos).map((id) => [id, 1]))])),   // índice por producto y socio
    empresa: {}, precio: {}, recauda: {}, insumos: {}, caro: 1, caroPrev: 1, sobrecosto: 0, arancel: T0, dolares: 0, dolaresPrev: 0,
  };
  com.alla0 = Object.fromEntries(PRODUCTOS.map((p) => [p.id, Object.fromEntries(SOCIOS.filter((s) => p.destinos[s.id]).map((s) => [s.id, arancelAlla(w, p, s)]))]));
  com.aqui0 = Object.fromEntries(TRANSABLES.map((k) => [k, Object.fromEntries(SOCIOS.map((s) => [s.id, arancelAqui(w, k, s)]))]));
  // Parte de las ventas de cada sector que sale del país e importaciones a precio de afuera, en fracción del PIB.
  com.sale = {}; com.trae = {};
  for (const k of TRANSABLES) {
    const ventas = sum(w.firms.map((f) => (f.sector === k ? f.sales : 0))) / w.macro.gdpReal;
    com.sale[k] = Math.min(K.tope, sum(PRODUCTOS.map((p) => (p.sector === k ? p.x : 0))) / ventas);
    com.trae[k] = w.sectors[k].importBill / (1 + T0) / w.macro.gdpReal;
  }
  medir(w);
  com.dolaresPrev = com.dolares;
  // El motor sin el módulo cobra el arancel general a todo. Aquí los socios con acuerdo casi no pagan: lo que ya no entra por la aduana del año base pasa a «otros ingresos», para que el recaudo total sea el mismo.
  w.calib.otherRev += sum(TRANSABLES.map((k) => (T0 / (1 + T0) - com.recauda[k]) * w.sectors[k].importBill)) / w.macro.gdpReal;
}

// Un trimestre. Corre antes de los mercados: el arancel que se decide hoy se paga hoy, como sin el módulo.
export function pasoComercio(w) {
  acuerdos(w);
  recargos(w);
  ventas(w);
  medir(w);
}

// C1. Un acuerdo se denuncia con aviso y deja de regir de una vez; uno nuevo se negocia y después baja los aranceles por partes.
function acuerdos(w) {
  for (const a of ACUERDOS) {
    const v = w.com.acuerdos[a.id], si = quiere(w, a);
    if (si && v.fase === 'denunciado') { v.fase = v.f < 1 ? 'desgravando' : 'vigente'; v.q = 0; w.log('externo', `El gobierno retira la denuncia: ${a.name} sigue en pie.`); }
    else if (si && v.fase === 'sin') { v.fase = 'negociando'; v.q = a.tarda; w.log('externo', `Empieza la negociación: ${a.name}.`); }
    else if (!si && v.fase === 'negociando') { v.fase = 'sin'; v.q = 0; w.log('externo', `Se suspende la negociación: ${a.name}.`); }
    else if (!si && (v.fase === 'vigente' || v.fase === 'desgravando')) { v.fase = 'denunciado'; v.q = a.aviso; w.log('externo', `El gobierno denuncia ${a.name}: deja de regir en ${a.aviso} trimestres.`); }
    if (v.q > 0 && --v.q === 0) {
      if (v.fase === 'denunciado') { v.fase = 'sin'; v.f = 0; w.log('externo', a.recargo ? `Termina ${a.name}: vuelve el recargo.` : `Termina ${a.name}: suben los aranceles de ida y de vuelta.`); }
      else if (a.recargo) { v.fase = 'vigente'; v.f = 1; w.log('externo', `Entra en vigor ${a.name}: se quita el recargo.`); }
      else { v.fase = 'desgravando'; v.f = K.deUna; w.log('externo', `Entra en vigor ${a.name}: los aranceles empiezan a bajar.`); }
    } else if (v.fase === 'desgravando') { v.f = Math.min(1, v.f + (1 - K.deUna) / K.plazo); if (v.f === 1) v.fase = 'vigente'; }
  }
}

// C2. Recargos que un socio pone por encima de lo pactado. El motivo los vuelve más probables: la cocaína que sale o la tensión en la frontera.
function recargos(w) {
  for (const s of SOCIOS) if (s.recargo) {
    const R = s.recargo, x = w.com.rng.next(), v = frontera(w, s), alto = w.com.recargo[s.id] === R.alto;
    const motivo = !w.fr ? 1 : R.por === 'coca' ? w.fr.cocaina : v.T / v.T0;
    if (!alto && x < R.sube * motivo ** K.motivo) { w.com.recargo[s.id] = R.alto; w.log('externo', `${s.name} sube el recargo a los productos del país: ${R.razon}.`); }
    else if (alto && x < R.baja / motivo ** K.motivo) { w.com.recargo[s.id] = R.base; w.log('externo', `${s.name} levanta el recargo a los productos del país.`); }
  }
}

// C3. Lo que compra cada socio de cada producto: responde al arancel que paga allá, al cambio real y al cierre de la frontera, y tarda en ajustarse.
function ventas(w) {
  const com = w.com;
  for (const p of PRODUCTOS) for (const s of SOCIOS) if (p.destinos[s.id]) {
    const meta = ((1 + arancelAlla(w, p, s)) / (1 + com.alla0[p.id][s.id])) ** -K.sigmaVende * w.macro.fxReal ** K.cambioReal * (cerrada(w, s) ? 1 - K.cierre.vende : 1);
    com.vende[p.id][s.id] += K.speed * (meta - com.vende[p.id][s.id]);
  }
}

// Exportaciones de un producto frente al año base.
export const exporta = (com, p) => sum(Object.entries(p.destinos).map(([id, d]) => d.parte * com.vende[p.id][id]));

// C4 y C5. Lo que leen los mercados: ventas de cada sector en cada región, costo del importado, recaudo, arancel medio y dólares.
function medir(w) {
  const com = w.com, E = Object.fromEntries(PRODUCTOS.map((p) => [p.id, exporta(com, p)]));
  let trae = 0, medio = 0, caro = 0, ins = 0;
  for (const k of TRANSABLES) {
    const suyos = PRODUCTOS.filter((p) => p.sector === k), pais = suyos.length ? sum(suyos.map((p) => p.x * E[p.id])) / sum(suyos.map((p) => p.x)) : 1;
    com.empresa[k] = w.regions.map((r) => {
      const pesos = suyos.map((p) => p.x * (p.regiones[r.id] ?? 0)), tot = sum(pesos);
      return 1 + com.sale[k] * ((tot ? sum(suyos.map((p, i) => pesos[i] * E[p.id])) / tot : pais) - 1);
    });
    // Quien compra cambia de origen según lo que sube cada uno: el arancel a unos países desvía el comercio hacia los demás.
    let G = 0, paga = 0, tau = 0;
    for (const s of SOCIOS) {
      const m = I[k][s.id].origen, t = arancelAqui(w, k, s), t0 = com.aqui0[k][s.id], sube = ((1 + t) / (1 + t0)) * (cerrada(w, s) ? 1 + K.cierre.trae : 1), q = m * sube ** (1 - K.sigmaTrae);
      G += q; paga += (q * t) / (1 + t); tau += q * t;
    }
    const precio = (G / sum(K.importa[k].origen)) ** (1 / (1 - K.sigmaTrae));
    // Una parte de lo importado compite con lo que se hace aquí: el arancel la encarece y protege a las empresas. El resto son insumos y maquinaria: ahí el arancel es un costo de ellas.
    const C = K.compite[k], rival = 1 + C * (precio - 1);
    caro += com.trae[k] * (1 - C) * precio; ins += com.trae[k] * (1 - C);
    com.precio[k] = (1 + T0) * rival;
    com.recauda[k] = paga / G;
    medio += com.trae[k] * (tau / G);
    trae += com.trae[k] * rival ** -K.demanda;
  }
  const M = sum(Object.values(com.trae));
  com.arancel = medio / M;
  com.caroPrev = com.caro; com.caro = caro / ins;
  for (const k of Object.keys(K.insumos)) com.insumos[k] = 1 + K.insumos[k] * (com.caro - 1);
  com.dolaresPrev = com.dolares;
  com.dolares = sum(PRODUCTOS.map((p) => p.x * E[p.id])) - trae;
}

// Los costos de un mercado como serían con los aranceles del año base: los n primeros son empresas de aquí (insumos) y los nF que siguen, importadores.
export const costosDeAntes = (w, k, costs, n, nF) => costs.map((c, i) => (i < n ? c / w.com.insumos[k] : i < n + nF ? (c * (1 + T0)) / w.com.precio[k] : c));

// Lo que paga por entrar lo que produce una empresa que se mudó al país de al lado.
export function arancelMudada(w, k) {
  const s = SOCIOS.find((x) => x.id === NEIGHBOR.id);
  return ((1 + T0) * (1 + arancelAqui(w, k, s))) / (1 + w.com.aqui0[k][s.id]) - 1;
}

export function filaComercio(w) {
  const com = w.com, X = sum(PRODUCTOS.map((p) => p.x));
  return {
    arancel: com.arancel, exporta: sum(PRODUCTOS.map((p) => p.x * exporta(com, p))) / X, recargo: { ...com.recargo },
    acuerdos: Object.fromEntries(ACUERDOS.map((a) => [a.id, com.acuerdos[a.id].f])),
  };
}

// ---- lo que muestran las pantallas

// Lo que queda decidido sobre los acuerdos al tocar el botón de uno.
export const alternarAcuerdo = (w, id) => ({ ...w.policy.acuerdos, [id]: !quiere(w, ACUERDOS.find((a) => a.id === id)) });

// Un socio: con qué acuerdo comercia, qué cobra a lo nuestro y qué se le cobra (promedios), cuánto pesa en lo que se vende y cómo va frente al año base.
export function conSocio(w, id) {
  const com = w.com, s = SOCIOS.find((x) => x.id === id), suyos = PRODUCTOS.filter((p) => p.destinos[id]), v0 = suyos.map((p) => p.x * p.destinos[id].parte), tot = sum(v0), aqui = TRANSABLES.map((k) => com.trae[k] * I[k][id].origen);
  return {
    s, acuerdos: acuerdosCon(s).map((a) => ({ a, ...com.acuerdos[a.id] })), recargo: (com.recargo[id] ?? 0) * sigue(com, s), base: s.recargo?.base ?? 0,
    peso: tot / sum(PRODUCTOS.map((p) => p.x)), vende: tot ? sum(suyos.map((p, i) => v0[i] * com.vende[p.id][id])) / tot : 1,
    cobran: tot ? sum(suyos.map((p, i) => v0[i] * arancelAlla(w, p, s))) / tot : 0, cobramos: sum(aqui) ? sum(TRANSABLES.map((k, i) => aqui[i] * arancelAqui(w, k, s))) / sum(aqui) : 0,
    compra: suyos.map((p, i) => [p.name, v0[i]]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n]) => n),
  };
}

// Un producto en cada socio: lo que paga hoy, lo que pagaría sin acuerdo y si entra con ventaja (paga menos que quien no tiene acuerdo) o con desventaja (paga más, por el recargo).
export function producto(w, p) {
  return {
    p, va: exporta(w.com, p),
    destinos: SOCIOS.filter((s) => p.destinos[s.id]).map((s) => { const d = p.destinos[s.id], paga = arancelAlla(w, p, s); return { s, parte: d.parte, paga, sin: d.sin, saldo: d.sin - paga, va: w.com.vende[p.id][s.id] }; }).sort((a, b) => b.parte - a.parte),
  };
}

// Lo que una región vende a otros países: cómo va frente al año base y qué productos pesan más, con el que más ha cambiado.
export function vendeRegion(w, r) {
  const L = PRODUCTOS.map((p) => ({ p, v: p.x * (p.regiones[r.id] ?? 0), va: exporta(w.com, p) })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v), tot = sum(L.map((x) => x.v));
  return { va: sum(L.map((x) => x.v * x.va)) / tot, productos: L.slice(0, 3).map((x) => ({ name: x.p.name, va: x.va })) };
}

// Lo que entra, por grupo y origen: lo que paga hoy y el arancel general, el de quien no tiene acuerdo.
export function entra(w, k) {
  const o = SOCIOS.filter((s) => I[k][s.id].origen > 0).map((s) => ({ s, parte: I[k][s.id].origen, paga: arancelAqui(w, k, s), sin: (w.policy.tariff / T0) * (conAcuerdo(s) ? I[k][s.id].sin : I[k][s.id].paga) }));
  return { origenes: o.sort((a, b) => b.parte - a.parte), general: sum(o.map((x) => x.parte * (w.policy.tariff / T0) * I[k][x.s.id].sin)) / sum(o.map((x) => x.parte)) };
}
