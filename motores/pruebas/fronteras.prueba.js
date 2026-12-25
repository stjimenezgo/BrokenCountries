// Pruebas de src/fronteras.js (docs/MODELO.md, sección 19). La identidad del motor con la opción apagada la cuida tools/regresion.js.
// «Quieto» = el módulo solo, con la economía congelada en el año base y sin choques: ahí se ve cada ecuación sin el ruido del resto.
import assert from 'node:assert/strict';
import { createWorld, step } from '../../src/model.js';
import { pasoFronteras, efectoContrabando } from '../../src/fronteras.js';
import { P, BORDERS, TERRITORY } from '../../src/config.js';

const F = P.fronteras, sum = (a) => a.reduce((x, y) => x + y, 0);
const reg = (w, id) => w.regions.find((r) => r.id === id), pais = (w, id) => w.fr.paises.find((v) => v.id === id);
const sinAzar = { next: () => 1, normal: () => 0 };   // next = 1: ni éxodos ni cierres
function quieto(cambio = () => {}) {
  const w = createWorld({ seed: 3, fronteras: true });
  w.fr.rng = sinAzar;
  cambio(w);
  return w;
}
const pasos = (w, n) => { for (let i = 0; i < n; i++) pasoFronteras(w); return w; };
// Corre `fn` con un parámetro cambiado y lo devuelve a su sitio aunque falle.
const conParametro = (o, k, v, fn) => { const a = o[k]; o[k] = v; try { return fn(); } finally { o[k] = a; } };
const debeFallar = (fn, que) => assert.throws(fn, assert.AssertionError, `el mutante no se detectó: ${que}`);

function anioBase() {
  const w = pasos(quieto(), 40);
  for (const r of w.regions) {
    for (const k of ['armados', 'coca', 'violencia', 'secEf', 'N', 'calidad']) assert.ok(Math.abs(r[k] - 1) < 1e-9, `${r.id}.${k} = ${r[k]}`);
    assert.ok(Math.abs(r.hc - r.hc0) < 1e-9 && Math.abs(r.escolaridad - TERRITORY[r.id].anios) < 1e-9, `${r.id}: capital humano o escolaridad se movieron`);
  }
  for (const v of w.fr.paises) assert.ok(Math.abs(v.narco - 1) < 1e-9 && Math.abs(v.contrabando - 1) < 1e-9 && Math.abs(v.T - BORDERS.find((b) => b.id === v.id).T0) < 1e-9, v.id);
  for (const k of ['remesas', 'narcoIngreso', 'costo', 'transicion']) assert.ok(Math.abs(w.fr[k]) < 1e-9, `${k} = ${w.fr[k]}`);
  assert.deepEqual(Object.values(efectoContrabando(w)).map((x) => +x.toFixed(9)), [1, 1]);
}

function refugio() {
  const w = pasos(quieto((x) => { reg(x, 'santanderes').sec *= 1.3; }), 1), r = reg(w, 'santanderes');
  assert.ok(r.refugio > r.refugio0 * 1.05, 'perseguir más debe empujar a más combatientes al otro lado');
  assert.ok(r.secEf < 1.3 && r.secEf > 1, `la seguridad efectiva (${r.secEf}) debe subir menos que la del Estado`);
  const t = pasos(quieto((x) => { pais(x, 'venezuela').T = 0.8; }), 1);
  assert.ok(reg(t, 'santanderes').refugio > r.refugio0, 'con más tensión el vecino coopera menos y cruzan más');
  const mas = pasos(quieto((x) => { for (const y of x.regions) y.armados = 2; }), 1);
  assert.ok(pais(mas, 'venezuela').T > 0.45, 'más combatientes refugiados deben tensar la frontera');
}

function globo() {
  const w = pasos(quieto((x) => { reg(x, 'pacifico').sec *= 1.4; }), 6);
  assert.ok(reg(w, 'pacifico').coca < 0.95, 'la coca debe bajar donde aprieta el Estado');
  for (const id of ['llanos', 'santanderes', 'caribe']) assert.ok(reg(w, id).coca > 1.02, `parte del área debe irse a ${id}`);
}

function rutas() {
  const w = pasos(quieto((x) => { pais(x, 'ecuador').T = 0.8; }), 1);
  assert.ok(pais(w, 'ecuador').narco > 1.2, 'sin cooperación en la frontera, más cocaína sale por ahí');
  assert.ok(pais(w, 'venezuela').narco < 1, 'y menos por las otras');
}

// Fisman y Wei (2004): cada punto de impuesto a lo importado sube cerca de 3 % lo que no se declara.
function cuna() {
  const w = quieto(), d = 0.01 / (1 + w.policy.vat);  // un punto de cuña
  w.policy.tariff += d;
  pasos(w, 1);
  const sube = w.fr.contrabando / F.contrabando.k0 - 1;
  assert.ok(sube > 0.028 && sube < 0.033, `un punto de cuña subió el contrabando ${(100 * sube).toFixed(2)} %`);
  assert.ok(efectoContrabando(w).aduana < 1 && efectoContrabando(w).costo < 1);
}

function desplaza() {
  const w = pasos(quieto((x) => { reg(x, 'pacifico').crime *= 2 ** (1 / 0.3); }), 1), r = reg(w, 'pacifico');
  assert.ok(Math.abs(r.desplaza / TERRITORY.pacifico.desplaza - (r.violencia ** 0.63)) < 1e-9);
  assert.ok(Math.abs(r.violencia - 2) < 0.02 && r.desplaza / TERRITORY.pacifico.desplaza > 1.5, 'duplicar la violencia multiplica el desplazamiento por 1,55');
  assert.ok(r.N < 1 && reg(w, 'andina').N > 1, 'salen del Pacífico y llegan a otras regiones');
}

// Personas: lo que cambia la población es lo que entra menos lo que sale del país. Moverse entre regiones no crea ni borra a nadie.
function conserva() {
  const w = quieto((x) => { reg(x, 'pacifico').crime *= 3; pais(x, 'venezuela').exodo = 0.8; pais(x, 'venezuela').g = 0.8; x.macro.fxReal = 1.2; });
  for (let i = 0; i < 12; i++) {
    const gente = () => sum(w.regions.map((r) => r.pop * r.N));
    const antes = gente(), con = w.regions.map((r) => [r.N, r.conSup, r.sinSup]);
    pasoFronteras(w);
    const entran = sum(w.fr.paises.map((v) => v.entran - v.vuelven)) / 4;
    const salen = sum(w.regions.map((r, j) => (r.pop * ((r.sale.superior - w.fr.tasa0.superior) * con[j][1] + (r.sale.resto - w.fr.tasa0.resto) * con[j][2])) / 4));
    const cruzan = sum(w.regions.map((r, j) => (r.pop * con[j][0] * (r.desplaza - TERRITORY[r.id].desplaza)) / 4)) * F.desplazados.lejos * F.desplazados.cruzan;
    assert.ok(Math.abs(gente() - antes - (entran - salen - cruzan)) < 1e-12, `trimestre ${i + 1}: sobran o faltan personas`);
  }
}

function fuga() {
  const w = pasos(quieto((x) => { x.macro.fxReal = 1.3; }), 1), r = reg(w, 'andina');
  const s = r.sale.superior / w.fr.tasa0.superior, n = r.sale.resto / w.fr.tasa0.resto;
  assert.ok(s > n && n > 1, `con mejor paga afuera se van más, y sobre todo los que tienen educación superior (${s.toFixed(2)} y ${n.toFixed(2)})`);
  const v = pasos(quieto((x) => { reg(x, 'pacifico').crime *= 4; }), 1), p = reg(v, 'pacifico');
  assert.ok(p.sale.resto / v.fr.tasa0.resto > p.sale.superior / v.fr.tasa0.superior, 'la violencia saca más a quienes no tienen educación superior');
  const largo = pasos(quieto((x) => { x.macro.fxReal = 1.3; }), 80);
  assert.ok(largo.regions.every((x) => x.conSup / x.N < TERRITORY[x.id].superior && x.hc < x.hc0), 'la fuga sostenida baja la educación superior y el capital humano');
}

function escuela() {
  const largo = (g) => pasos(quieto((x) => { for (const r of x.regions) { r.gEdu = g; r.armados = 1; } }), 1500);
  for (const g of [0.6, 1.5]) for (const r of largo(g).regions) {
    const motor = Math.sqrt(g), aqui = r.hc / r.hc0;
    assert.ok(Math.abs(aqui / motor - 1) < 0.07, `${r.id}: con gasto × ${g} el capital humano llega a ${aqui.toFixed(3)} y el motor sin módulo da ${motor.toFixed(3)}`);
    assert.ok(Math.sign(r.escolaridad - TERRITORY[r.id].anios) === Math.sign(g - 1), 'los años de estudio siguen al gasto');
  }
  const v = pasos(quieto((x) => { reg(x, 'pacifico').crime *= 4; }), 1);
  assert.ok(reg(v, 'pacifico').cobertura < TERRITORY.pacifico.cobertura - 0.02, 'la violencia saca niños de la escuela');
}

// El lazo refugio → tensión → refugio y el lazo coca → rentas → armados → coca se apagan solos si la economía está quieta.
function estable() {
  const w = quieto((x) => { for (const r of x.regions) { r.armados = 2.5; r.coca = 2; } for (const v of x.fr.paises) v.T = 0.9; });
  pasos(w, 300);
  for (const r of w.regions) assert.ok(Math.abs(r.armados - 1) < 0.05, `${r.id}: los armados quedaron en ${r.armados.toFixed(2)}`);
  for (const v of w.fr.paises) assert.ok(Math.abs(v.T - BORDERS.find((b) => b.id === v.id).T0) < 0.03, `${v.id}: la tensión quedó en ${v.T.toFixed(2)}`);
}

const huella = (w) => w.fr.paises.map((v) => [v.s, v.dip, v.g].join()).join('|');
function mismosChoques() {
  const a = createWorld({ seed: 11, fronteras: true }), b = createWorld({ seed: 11, fronteras: true, policy: { security: 0.04, tariff: 0.3 } });
  for (let i = 0; i < 40; i++) { step(a); step(b); }
  assert.equal(huella(a), huella(b));
}

// Cada enganche de model.js: dos mundos gemelos, uno con un valor del módulo cambiado, y qué debe moverse un trimestre después.
const gemelos = (cambio) => [() => {}, cambio].map((f) => { const w = createWorld({ seed: 4, fronteras: true }); f(w); return step(w); });
const porImportado = (w, k) => (w.hist.at(-1)[k] * w.hist.at(-1).gdp) / sum(Object.values(w.sectors).map((x) => x.importBill));
const ENGANCHES = {
  'población → fuerza laboral': [(w) => { for (const r of w.regions) { r.N = 1.1; r.conSup *= 1.1; r.sinSup *= 1.1; } }, (a, b) => Math.abs(b.regions[0].lf / a.regions[0].lf - 1.1) < 1e-9],
  'población → mercado nacional': [(w) => { w.fr.pob = 1.1; }, (a, b) => b.sectors.manufactura.importQ > a.sectors.manufactura.importQ * 1.05],
  'población → servicios de la región': [(w) => { reg(w, 'andina').N = 1.1; }, (a, b) => b.hist.at(-1).gdp > a.hist.at(-1).gdp * 1.005],
  'cierre → servicios de la región': [(w) => { for (const r of w.regions) r.cierre = 1; }, (a, b) => b.hist.at(-1).gdp < a.hist.at(-1).gdp * 0.99],
  // Por peso importado: con más contrabando entra más mercancía, y el recaudo total cae menos que la parte que no paga.
  'contrabando → aduana (arancel)': [(w) => { w.fr.contrabando = 0.4; }, (a, b) => Math.abs(porImportado(b, 'tariff') / porImportado(a, 'tariff') - 0.6 / 0.9) < 1e-9],
  'contrabando → aduana (IVA)': [(w) => { w.fr.contrabando = 0.4; }, (a, b) => b.hist.at(-1).vat < a.hist.at(-1).vat],
  'contrabando → precio del importado': [(w) => { w.fr.contrabando = 0.4; }, (a, b) => b.sectors.manufactura.price < a.sectors.manufactura.price * 0.99],
  'costo fiscal → gasto': [(w) => { w.fr.costo = 0.01; }, (a, b) => Math.abs(b.hist.at(-1).spending - a.hist.at(-1).spending - 0.01) < 0.001],
  'dólares → tipo de cambio': [(w) => { w.fr.dolares += 0.01; }, (a, b) => Math.abs(Math.log(b.macro.fx / a.macro.fx) + 0.04) < 1e-9],
  'remesas → ingreso de los hogares': [(w) => { w.fr.remesas = 0.02; }, (a, b) => b.regions[2].income > a.regions[2].income * 1.01],
  'grupos armados → crimen': [(w) => { for (const r of w.regions) r.armados = 2; }, (a, b) => b.macro.crimeIdx > a.macro.crimeIdx * 1.04],
  'desplazados → pobreza': [(w) => { w.fr.transicion = 0.05; }, (a, b) => b.macro.poverty > a.macro.poverty + 0.015],
  'desplazados y tensión → aprobación': [(w) => { for (const v of w.fr.paises) v.T = 0.9; }, (a, b) => b.macro.porque.fronteras < a.macro.porque.fronteras - 0.05],
};

export const pruebas = [
  ...Object.entries(ENGANCHES).map(([n, [cambio, ok]]) => [`llega al motor: ${n}`, () => { const [a, b] = gemelos(cambio); assert.ok(ok(a, b)); }]),
  ['llega al motor: la educación mueve el capital humano por la escuela', () => {
    const [a, b] = [0.045, 0.09].map((education) => { const w = createWorld({ seed: 4, fronteras: true, policy: { education } }); for (let i = 0; i < 8; i++) step(w); return w; });
    assert.ok(b.regions.every((r, i) => r.gEdu > 1.5 && r.hc > a.regions[i].hc && r.cobertura > a.regions[i].cobertura));
  }],
  ['apagado: w.fr es null y no aparece ningún campo nuevo en las regiones ni en la serie', () => {
    const w = step(createWorld({ seed: 1 }));
    assert.equal(w.fr, null);
    assert.ok(!('fr' in w.hist[1]) && !('fronteras' in w.macro.porque) && !('armados' in w.regions[0]) && !('N' in w.regions[0]));
  }],
  ['las tablas suman 1 (coca, armados, migrantes por región) y cubren las seis regiones', () => {
    for (const k of ['coca', 'armados']) assert.ok(Math.abs(sum(Object.values(TERRITORY).map((t) => t[k])) - 1) < 0.002, k);
    for (const b of BORDERS) assert.ok(Math.abs(sum(Object.values(b.llegan)) - 1) < 1e-9, b.id);
    assert.deepEqual(Object.keys(TERRITORY), createWorld().regions.map((r) => r.id));
  }],
  ['año base: sin choques, 40 trimestres dejan todo en 1 y ningún efecto sobre el resto', anioBase],
  ['no toca el azar del motor (w.rng) y siempre sortea lo mismo', () => {
    const w = createWorld({ seed: 5, fronteras: true });
    w.rng = new Proxy({}, { get() { throw new Error('src/fronteras.js usó w.rng'); } });
    pasos(w, 20);
  }],
  ['dos políticas con la misma semilla viven los mismos choques en la frontera', mismosChoques],
  ['refugio: la persecución y la tensión empujan a cruzar, y los refugiados tensan la frontera', refugio],
  ['coca: apretar una región manda parte del área a las otras (efecto globo)', globo],
  ['narcotráfico: la salida cambia de ruta hacia la frontera donde hay menos cooperación', rutas],
  ['contrabando: un punto más de arancel e IVA lo sube cerca de 3 % y baja lo que recauda la aduana', cuna],
  ['contrabando: más fiscalización lo baja', () => { const w = quieto((x) => { x.exec.enforcement *= 2; }); pasos(w, 1); assert.ok(w.fr.contrabando < F.contrabando.k0 * 0.85); }],
  ['desplazamiento: elasticidad 0,63 frente a la violencia, de la región hacia las otras', desplaza],
  ['migración: un éxodo del vecino en su punto más alto multiplica las entradas por más de 5 y tensa la frontera', () => {
    const w = quieto((x) => { pais(x, 'venezuela').g = F.exodo.empuje; });
    let pico = 0;
    for (let i = 0; i < 24; i++) { pasoFronteras(w); pico = Math.max(pico, pais(w, 'venezuela').entran / BORDERS[0].entran0); }
    assert.ok(pico > 5 && pico < 9, `pico ${pico.toFixed(1)}`);
    assert.ok(w.fr.pob > 1 && w.fr.costo > 0);
  }],
  ['personas: la población cambia solo por lo que entra y sale del país', conserva],
  ['capital humano: quién se va, según la causa, y qué deja la fuga', fuga],
  ['escuela: la respuesta de largo plazo al gasto es la del motor sin el módulo, y la violencia baja la cobertura', escuela],
  ['los lazos no explotan: con la economía quieta, un choque grande vuelve al año base', estable],
  ['240 trimestres con tres semillas: sin valores perdidos ni fuera de rango', () => {
    for (const seed of [1, 2, 3]) {
      const w = createWorld({ seed, fronteras: true });
      for (let i = 0; i < 240; i++) {
        step(w);
        for (const r of w.regions) for (const k of ['armados', 'coca', 'refugio', 'N', 'hc', 'cobertura', 'escolaridad', 'violencia', 'conSup', 'sinSup']) assert.ok(Number.isFinite(r[k]) && (r[k] > 0 || k === 'refugio' && r[k] === 0), `semilla ${seed}, t ${i}: ${r.id}.${k} = ${r[k]}`);
        for (const v of w.fr.paises) assert.ok(v.T > 0 && v.T < 1 && v.viven > 0, v.id);
      }
    }
  }],
  ['MUTANTE: si la persecución no empuja a cruzar, la prueba del refugio lo detecta', () => debeFallar(() => conParametro(F.refugio, 'presion', 0, refugio), 'refugio')],
  ['MUTANTE: si toda el área erradicada desaparece (sin efecto globo), se detecta', () => debeFallar(() => conParametro(F.coca, 'area', 1, globo), 'globo')],
  ['MUTANTE: una elasticidad de contrabando de 1 en vez de 3 se detecta', () => debeFallar(() => conParametro(F.contrabando, 'cuna', 1, cuna), 'cuña')],
  ['MUTANTE: un éxodo encendido en el año base se detecta', () => debeFallar(() => conParametro(F.situacion, 'rho', 1, () => { const w = quieto(); pais(w, 'peru').s = 0.1; pasos(w, 5); for (const r of w.regions) assert.ok(Math.abs(r.N - 1) < 1e-9); }), 'éxodo')],
  ['MUTANTE: si la violencia saca más a los de educación superior, se detecta', () => debeFallar(() => conParametro(F.salen.superior, 'violencia', 0.9, fuga), 'fuga')],
  ['MUTANTE: con la calidad contada doble (años y gasto), la respuesta de la escuela se sale y se detecta', () => debeFallar(() => conParametro(P.escuela, 'calidad', 0.5, escuela), 'escuela')],
  ['MUTANTE: un lazo de tensión y refugio demasiado fuerte no vuelve al año base y se detecta', () => debeFallar(() => conParametro(F.tension, 'refugio', 6, estable), 'lazo')],
];
