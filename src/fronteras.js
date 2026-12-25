// Fronteras, grupos armados, coca, contrabando, desplazamiento, migración y escolaridad (docs/MODELO.md, sección 19).
// Solo corre con createWorld({ fronteras: true }); sin la opción w.fr es null y el motor da lo mismo de siempre, al último decimal.
// INV: azar propio (w.fr.rng), nunca w.rng, y siempre el mismo número de sorteos por trimestre: con la misma semilla, dos políticas
//      viven los mismos choques en la frontera.
// INV: todo va en desviaciones. En el año base cada índice vale 1, los flujos valen los suyos y ningún efecto mueve el resto del modelo.
// INV: los flujos del año base ya están en P.gLF; a la población de la región (r.N, 1 = su trayectoria) solo le entra la diferencia frente a ellos.
import { BORDERS, TERRITORY, DEFAULT_POLICY, P } from './config.js';
import { makeRng } from './rng.js';

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const sigmoid = (x) => 1 / (1 + Math.exp(-x));
const logit = (p) => Math.log(p / (1 - p));
const sum = (a) => a.reduce((x, y) => x + y, 0);
const F = P.fronteras, E = P.escuela;
const alcance = (b, r) => b.alcance[r.id] ?? 0;
const PUERTOS = 1 - sum(BORDERS.map((b) => b.contra0));     // contrabando que entra por mar
const POR_MAR = 1 - sum(BORDERS.map((b) => b.coca0));       // cocaína que sale por mar
// Peso de cada región en una frontera: su presencia armada por la parte que llega hasta allá (suma 1).
const PESO = Object.fromEntries(BORDERS.map((b) => {
  const x = Object.entries(b.alcance).map(([id, a]) => [id, a * TERRITORY[id].armados]), tot = sum(x.map(([, v]) => v));
  return [b.id, Object.fromEntries(x.map(([id, v]) => [id, v / tot]))];
}));
const SALE0 = { superior: F.salen.superior0 * F.salen.x0, resto: (1 - F.salen.superior0) * F.salen.x0 };  // emigrantes del año base, fracción de la población
const DOLARES0 = F.remesas + F.rentas.narco * F.coca.enCasa;
// Lo que se ahorra quien entra mercancía sin pagar arancel ni IVA.
const cuna = (pol) => (1 + pol.tariff) * (1 + pol.vat) - 1;
// Parte de la cosecha que llega al mercado frente a la del año base: contienda en razón entre armados y Estado (x = 1 en el año base).
const contienda = (x) => x / (1 - F.coca.q0 + F.coca.q0 * x);

export function iniciarFronteras(w) {
  w.fr = {
    rng: makeRng((w.seed ^ 0x5f3759df) >>> 0),
    paises: BORDERS.map((b) => ({ id: b.id, name: b.name, s: 0, g: 0, exodo: 0, dip: 0, T: b.T0, cerrada: false, refugiados: 1, narco: 1, contrabando: 1, viven: b.viven0, entran: b.entran0, vuelven: b.entran0 })),
    contrabando: F.contrabando.k0, cocaina: 1, transicion: 0, salen: { ...SALE0 }, afuera: { superior: 1, resto: 1 }, pob: 1,
    remesas: 0, narcoIngreso: 0, costo: 0, dolares: DOLARES0, dolaresPrev: DOLARES0,
  };
  const sup0 = sum(w.regions.map((r) => r.pop * TERRITORY[r.id].superior));
  w.fr.tasa0 = { superior: SALE0.superior / sup0, resto: SALE0.resto / (1 - sup0) };  // salida al año por persona de cada grupo
  for (const r of w.regions) {
    const t = TERRITORY[r.id], refugio0 = sum(BORDERS.map((b) => alcance(b, r) * b.refugio0));
    Object.assign(r, {
      N: 1, lf0: r.lf, armados: 1, coca: 1, cocaina: 1, violencia: 1, desplaza: t.desplaza, refugio0, refugio: refugio0, secEf: 1, cierre: 0,
      conSup: t.superior, sinSup: 1 - t.superior, anios0: (t.anios - E.aniosSuperior * t.superior) / (1 - t.superior),
      cobertura: t.cobertura, escolaridad: t.anios, calidad: 1, gEdu: 1, brecha: 0, sale: { ...w.fr.tasa0 },
    });
    r.anios = r.anios0;
  }
}

// Un trimestre. Corre después de updateRegions, así que lee el empleo, el crimen, la seguridad y el ingreso de este trimestre;
// lo que deja (población, precio del contrabando, capital humano, costo fiscal) pesa en el siguiente.
export function pasoFronteras(w) {
  vecinos(w);
  tensionYRefugio(w);
  coca(w);
  contrabando(w);
  armados(w);
  const mov = desplazamiento(w);
  migracion(w, mov);
  escuela(w, mov);
  cuentas(w);
}

// F1. Situación del país vecino: un vaivén persistente más, rara vez, un éxodo que sube en dos años y se apaga en unos seis.
function vecinos(w) {
  const { rng, paises } = w.fr;
  BORDERS.forEach((b, i) => {
    const v = paises[i];
    v.s = F.situacion.rho * v.s + F.situacion.sigma * rng.normal();
    v.dip = F.diplomacia.rho * v.dip + F.diplomacia.sigma * rng.normal();
    v.g *= F.exodo.apaga;
    if (rng.next() < b.exodo) {
      v.g += F.exodo.empuje;
      w.log('externo', `Crisis en ${b.name}: empieza un éxodo hacia el país.`);
    }
    v.exodo += F.exodo.sube * (v.g - v.exodo);
  });
}

// F2 y F3. La persecución empuja a los combatientes a cruzar; al otro lado el Estado no los alcanza y la relación con el vecino se daña.
function tensionYRefugio(w) {
  const { rng, paises } = w.fr, R = F.refugio, T = F.tension, C = F.cierre;
  for (const r of w.regions) { r.refugio = 0; r.cierre = 0; }
  BORDERS.forEach((b, i) => {
    const v = paises[i];
    let cruzados = 0, cruzados0 = 0;
    for (const r of w.regions) {
      const a = alcance(b, r);
      if (!a) continue;
      const z = sigmoid(logit(b.refugio0) + R.presion * Math.log(r.sec / r.sec0) + R.tension * (v.T - b.T0) + R.vecino * (v.s + v.exodo));
      r.refugio += a * z;
      cruzados += TERRITORY[r.id].armados * a * r.armados * z;
      cruzados0 += TERRITORY[r.id].armados * a * b.refugio0;
    }
    const antes = v.refugiados;
    v.refugiados = cruzados / cruzados0;
    if (v.refugiados > 1.3 && antes <= 1.3) w.log('externo', `Más grupos armados cruzan a ${b.name} para refugiarse: perseguirlos rinde menos y la relación se tensa.`);
    const meta = sigmoid(logit(b.T0) + T.refugio * (v.refugiados - 1) + T.narco * (v.narco - 1) + T.contrabando * (v.contrabando - 1) + T.migracion * Math.log(v.entran / b.entran0) + v.dip);
    v.T += T.speed * (meta - v.T);
    const azar = rng.next();
    if (!v.cerrada && azar < C.p0 * (v.T / C.T) ** C.exp) {
      v.cerrada = true;
      w.log('externo', `Se cierra la frontera con ${b.name}: el comercio formal se frena y crecen las trochas.`);
    } else if (v.cerrada && azar < (C.abre * (1 - v.T)) / (1 - C.T)) {
      v.cerrada = false;
      w.log('externo', `Se reabre la frontera con ${b.name}.`);
    }
    if (v.cerrada) for (const r of w.regions) r.cierre += alcance(b, r);
  });
  // Seguridad efectiva: la del Estado, menos lo que se pierde porque una parte de los combatientes está al otro lado.
  for (const r of w.regions) r.secEf = ((r.sec / r.sec0) * (1 - r.refugio)) / (1 - r.refugio0);
}

const porId = (w) => Object.fromEntries(w.regions.map((r) => [r.id, r]));
// Seguridad efectiva (en log) de las regiones que dan a una frontera.
const vigilancia = (b, reg) => sum(Object.entries(PESO[b.id]).map(([id, p]) => p * Math.log(reg[id].secEf)));

// F4. Coca, cocaína y rutas. El área se va de donde aprieta el Estado a donde no (efecto globo) y la salida cambia de ruta igual.
function coca(w) {
  const { paises } = w.fr, C = F.coca, reg = porId(w), omega = w.regions.map((r) => TERRITORY[r.id].coca), tot0 = sum(omega);
  const atrae = w.regions.map((r) => (r.armados / r.secEf) * (r.u / r.u0) ** C.u);
  const V = sum(atrae.map((x, i) => omega[i] * x)) / tot0;
  w.regions.forEach((r, i) => {
    r.coca += C.speed * (atrae[i] * V ** (C.area - 1) - r.coca);
    r.cocaina = r.coca * contienda(r.armados / r.secEf);
  });
  w.fr.cocaina = sum(w.regions.map((r, i) => omega[i] * r.cocaina)) / tot0;
  const paso = BORDERS.map((b, i) => b.coca0 * Math.exp(C.tension * (paises[i].T - b.T0) - C.seguridad * vigilancia(b, reg)));
  const mar = POR_MAR * (C.pacifico * (reg.pacifico.sec / reg.pacifico.sec0) ** -C.seguridad + (1 - C.pacifico) * (reg.caribe.sec / reg.caribe.sec0) ** -C.seguridad);
  const tot = sum(paso) + mar;
  BORDERS.forEach((b, i) => { paises[i].narco = (w.fr.cocaina * paso[i]) / tot / b.coca0; });
}

// F5. Contrabando: crece con lo que se ahorra en arancel e IVA y con la crisis del vecino; baja con fiscalización y vigilancia.
function contrabando(w) {
  const { paises } = w.fr, K = F.contrabando, reg = porId(w);
  const comun = K.cuna * (cuna(w.policy) - cuna(DEFAULT_POLICY)) - K.dian * Math.log(Math.max(0.1, w.exec.enforcement / DEFAULT_POLICY.enforcement));
  let tot = PUERTOS * Math.exp(comun);
  BORDERS.forEach((b, i) => {
    const v = paises[i];
    v.contrabando = Math.exp(comun - K.seguridad * vigilancia(b, reg) + K.vecino * (v.s + v.exodo) + (v.cerrada ? K.cierre : 0));
    tot += b.contra0 * v.contrabando;
  });
  // El tope también baja lo que pasa por cada frontera: la tensión y las rentas no pueden responder a más mercancía de la que entra.
  const cabe = Math.min(1, K.max / (K.k0 * tot));
  for (const v of paises) v.contrabando *= cabe;
  w.fr.contrabando = K.k0 * tot * cabe;
}

// F3. Grupos armados: crecen con sus rentas y con el desempleo; bajan con la escolaridad y con la seguridad que de verdad los alcanza.
function armados(w) {
  const { paises } = w.fr, A = F.armados, R = F.rentas;
  for (const r of w.regions) {
    const t = TERRITORY[r.id], deCoca = R.narco * t.coca, deOtras = R.otras * t.armados;
    let contra = 0, contra0 = 0;
    BORDERS.forEach((b, i) => {
      const x = R.contrabando * b.contra0 * (PESO[b.id][r.id] ?? 0);
      contra0 += x;
      contra += x * paises[i].contrabando;
    });
    const rentas = (deCoca * r.cocaina + contra + deOtras) / (deCoca + contra0 + deOtras);
    const meta = rentas ** A.rentas * (r.u / r.u0) ** A.u * Math.exp(-A.escuela * (r.escolaridad - t.anios)) * r.secEf ** -A.seguridad;
    r.armados = clamp(r.armados + A.speed * (meta - r.armados), 0.1, 5);
  }
}

// Entre los desplazados hay menos gente con educación superior que en su región.
const supDesplazados = (r) => (r.conSup / r.N) * F.desplazados.superior;

// F6 y F7. Violencia y desplazamiento. Devuelve lo que cada región pierde y recibe frente al año base (fracción de su población base).
function desplazamiento(w) {
  const D = F.desplazados, f = w.fr;
  const sale = w.regions.map((r) => {
    const antes = r.desplaza, base = TERRITORY[r.id].desplaza;
    r.violencia = r.armados ** F.violencia.armados * (r.crime / r.crimeBase) ** (1 - F.violencia.armados);
    r.desplaza = base * r.violencia ** D.elast;
    if (r.desplaza > 1.4 * base && antes <= 1.4 * base) w.log('social', `Desplazamiento masivo en ${r.name}: la violencia saca a la gente de su tierra.`);
    return ((r.desplaza - base) / 4) * D.lejos * r.N;
  });
  f.transicion += sum(w.regions.map((r) => (r.pop * r.N * (r.desplaza - TERRITORY[r.id].desplaza)) / 4)) - f.transicion / D.trimestres;
  // Gravedad: los que se quedan en el país van a donde hay más gente y menos violencia. Llevan su educación: sup = los que tienen superior, anios = años de estudio que suman los demás.
  const entra = w.regions.map(() => ({ n: 0, sup: 0, anios: 0 }));
  w.regions.forEach((r, i) => {
    const peso = w.regions.map((s, j) => (j === i ? 0 : (s.pop * s.N) / s.violencia)), tot = sum(peso), sup = supDesplazados(r);
    w.regions.forEach((s, j) => {
      const x = (sale[i] * (1 - D.cruzan) * r.pop * peso[j]) / tot / s.pop;
      entra[j].n += x; entra[j].sup += x * sup; entra[j].anios += x * (1 - sup) * r.anios;
    });
  });
  return { sale, entra };
}

// F8. Migración internacional: entran y vuelven extranjeros según cómo esté su país; salen nacionales, con y sin educación superior.
function migracion(w, mov) {
  const f = w.fr, G = F.entran, X = F.salen, fxReal = w.macro.fxReal;
  const uNat = sum(w.regions.map((r) => r.u * r.lf)) / sum(w.regions.map((r) => r.lf));
  mov.llega = w.regions.map(() => 0);
  BORDERS.forEach((b, i) => {
    const v = f.paises[i], u = v.s + v.exodo;
    v.entran = b.entran0 * Math.exp(G.vecino * u) * (v.cerrada ? 1 - F.cierre.trochas : 1);
    v.vuelven = b.entran0 * (v.viven / b.viven0) * Math.exp(-G.vuelven * u);
    const neto = (v.entran - v.vuelven) / 4;
    v.viven += neto;
    // Llegan más a donde hay menos desempleo. Si son más los que vuelven a su país, al revés, y en proporción a la gente que queda (r.N): con un reparto fijo una región podía quedar con población negativa.
    const peso = w.regions.map((r) => (b.llegan[r.id] ?? 0) * (neto < 0 ? r.N * Math.exp(G.u * (r.u - uNat)) : Math.exp(-G.u * (r.u - uNat)))), tot = sum(peso);
    w.regions.forEach((r, j) => { mov.llega[j] += (neto * peso[j]) / tot / r.pop; });
  });
  // En un país casi vacío no pueden volver más de los que quedan.
  mov.llega = mov.llega.map((x, j) => Math.max(x, -0.2 * w.regions[j].N));
  const total = { superior: 0, resto: 0 };
  for (const r of w.regions) {
    // Brecha con el exterior: lo que gana aquí un trabajador, en dólares y frente al año base.
    r.brecha = Math.log(fxReal) - Math.log((r.income / r.lf) / (r.income0 / r.lf0));
    for (const k of ['superior', 'resto']) {
      const e = X[k];
      r.sale[k] = f.tasa0[k] * Math.exp(clamp(e.brecha * r.brecha + e.violencia * (r.violencia - 1) + e.u * (r.u - r.u0), -2, 2)) * f.afuera[k] ** e.red;
      total[k] += r.pop * r.sale[k] * (k === 'superior' ? r.conSup : r.sinSup);
    }
  }
  if (total.superior > 1.4 * SALE0.superior && f.salen.superior <= 1.4 * SALE0.superior) w.log('social', 'Fuga de capital humano: se van muchos más profesionales y técnicos que de costumbre.');
  f.salen = total;
  // Los que ya viven afuera: el acervo sigue al flujo, a la velocidad con que un flujo del año base lo renueva.
  for (const k of ['superior', 'resto']) f.afuera[k] += (X.x0 / X.afuera0 / 4) * (total[k] / SALE0[k] - f.afuera[k]);
}

// F9. Escuela. La cobertura fija los años de estudio de los que entran a trabajar; el acervo cambia por relevo de generaciones y por quién llega y quién se va.
function escuela(w, mov) {
  const f = w.fr, mu = P.hcSpeed, G = F.entran;
  w.regions.forEach((r, i) => {
    const t = TERRITORY[r.id], g = Math.max(0.05, r.gEdu);
    r.cobertura = sigmoid(logit(t.cobertura) + E.gasto * Math.log(g) - E.violencia * (Math.min(4, r.violencia) - 1)
      - E.pobreza * (w.macro.poverty - P.poverty0) + E.transferencias * (w.exec.transfers / DEFAULT_POLICY.transfers - 1));
    const avance = r.cobertura / t.cobertura, supNuevos = Math.min(0.9, t.superior * avance);
    const llega = mov.llega[i], supLlega = llega > 0 ? G.superior : r.conSup / r.N, entra = mov.entra[i], sale = mov.sale[i], supSale = supDesplazados(r);
    const dAnios = mu * (1 - supNuevos) * r.N * (r.anios0 * avance - r.anios) + Math.max(0, llega) * (1 - G.superior) * (G.anios - r.anios)
      + entra.anios - (entra.n - entra.sup) * r.anios;
    const dSup = mu * (supNuevos * r.N - r.conSup) + llega * supLlega + entra.sup - sale * supSale - ((r.sale.superior - f.tasa0.superior) / 4) * r.conSup;
    const dRes = mu * ((1 - supNuevos) * r.N - r.sinSup) + llega * (1 - supLlega) + entra.n - entra.sup - sale * (1 - supSale) - ((r.sale.resto - f.tasa0.resto) / 4) * r.sinSup;
    r.conSup += dSup;
    r.sinSup += dRes;
    r.anios += dAnios / r.sinSup;  // entre los que quedan: promediar sobre los de antes creaba o borraba años de estudio
    r.N = r.conSup + r.sinSup;
    const e = r.conSup / r.N;
    r.escolaridad = E.aniosSuperior * e + r.anios * (1 - e);
    // Calidad: lo que el gasto enseña de más sin sumar años. Junto con los años da la misma respuesta de largo plazo que el motor sin el módulo.
    r.calidad += mu * (g ** E.calidad - r.calidad);
    r.hc = clamp(r.hc0 * r.calidad * Math.exp(E.retorno * (r.escolaridad - t.anios)), 0.2, 2.5);
  });
}

// F10. Lo que pesa en el resto del modelo: población, remesas, dólares del narcotráfico y costo de atender a quienes llegan.
function cuentas(w) {
  const f = w.fr, fx = w.macro.fxReal, s = F.salen.superior0, acervo = s * f.afuera.superior + (1 - s) * f.afuera.resto;
  f.pob = sum(w.regions.map((r) => r.pop * r.N));
  f.dolaresPrev = f.dolares;
  f.dolares = F.remesas * acervo + F.rentas.narco * F.coca.enCasa * f.cocaina;
  f.remesas = F.remesas * (acervo * fx - 1);
  f.narcoIngreso = F.rentas.narco * F.coca.enCasa * (f.cocaina * fx - 1);
  f.costo = F.costoMigrante * sum(BORDERS.map((b, i) => f.paises[i].viven - b.viven0)) + F.costoDesplazado * f.transicion;
}

// Ingreso adicional de los hogares de una región, en fracción del PIB: remesas según su población y dinero del narcotráfico según su coca.
export const ingresoFronteras = (w, r) => w.fr.remesas * r.pop + w.fr.narcoIngreso * TERRITORY[r.id].coca;

// Lo que el contrabando le quita al costo medio de los importados (1 en el año base) y la parte del recaudo de aduana que queda.
export function efectoContrabando(w) {
  const c = cuna(w.policy);
  return { costo: 1 - ((w.fr.contrabando - F.contrabando.k0) * c) / (1 + c), aduana: (1 - w.fr.contrabando) / (1 - F.contrabando.k0) };
}

// Lo que las fronteras le suman o le restan a la aprobación: desplazados y tensión media (peso = contrabando del año base), frente al año base.
export function aprobacionFronteras(w) {
  const base = sum(w.regions.map((r) => r.pop * TERRITORY[r.id].desplaza)), ahora = sum(w.regions.map((r) => r.pop * r.N * r.desplaza));
  const tension = sum(BORDERS.map((b, i) => b.contra0 * (w.fr.paises[i].T - b.T0))) / (1 - PUERTOS);
  return -F.aprobacion.desplazados * (ahora / base - 1) - F.aprobacion.tension * tension;
}

// Fila de la serie. Los flujos van en personas al año.
export function filaFronteras(w) {
  const f = w.fr, H = F.habitantes, media = (g) => sum(w.regions.map((r) => r.pop * r.N * g(r))) / f.pob, armada = (g) => sum(w.regions.map((r) => TERRITORY[r.id].armados * g(r)));
  return {
    tension: Object.fromEntries(f.paises.map((v) => [v.id, v.T])), cerradas: f.paises.filter((v) => v.cerrada).map((v) => v.id),
    armados: armada((r) => r.armados), refugio: armada((r) => r.armados * r.refugio) / armada((r) => r.armados), cocaina: f.cocaina, contrabando: f.contrabando,
    desplazados: H * sum(w.regions.map((r) => r.pop * r.N * r.desplaza)),
    entran: H * sum(f.paises.map((v) => v.entran)), vuelven: H * sum(f.paises.map((v) => v.vuelven)), salenSuperior: H * f.salen.superior, salenResto: H * f.salen.resto,
    escolaridad: media((r) => r.escolaridad), superior: media((r) => r.conSup / r.N), cobertura: media((r) => r.cobertura),
    poblacion: f.pob, remesas: F.remesas + f.remesas, costo: f.costo,
  };
}
