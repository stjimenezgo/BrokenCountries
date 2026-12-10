// Arma datos/procedencia.json (el registro «un estudio, un rol», M0.11 y M0.12) con lo que ya dicen los
// documentos: `roles`, `dobles_roles` y `particiones_por_periodo_o_variable` de datos/ecuaciones_motores.json,
// más el registro de fuentes internas (fichas, alianzas y notas) que sale de los archivos del repositorio.
//
//   node tools/armar_procedencia.js                       → reescribe datos/procedencia.json
//   node tools/armar_procedencia.js --proponer-pendientes → además anota como «pendientes» las fallas nuevas, con su razón
//
// INV: `pendientes` y `variables_distintas` los escribe una persona: al rearmar se conservan tal cual estaban.
// TRAMPA: --proponer-pendientes acepta TODO lo que hoy falla. Úsalo una vez y revisa la lista; correrlo a ciegas
//         después de un cambio convierte una regresión en «pendiente conocido».
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { probarProcedencia } from '../motores/m0/procedencia.js';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const leer = (...p) => JSON.parse(readFileSync(path.join(raiz, ...p), 'utf8'));
const FECHA = process.argv.find((a) => a.startsWith('--fecha='))?.slice(8) ?? new Date().toISOString().slice(0, 10);
const proponer = process.argv.includes('--proponer-pendientes');

const ecu = leer('datos', 'ecuaciones_motores.json');
const catalogo = leer('datos', 'catalogo_fuentes.json');
const matriz = Object.values(leer('datos', 'matriz_choques.json'));
const previo = existsSync(path.join(raiz, 'datos', 'procedencia.json')) ? leer('datos', 'procedencia.json') : {};

// --- clases de rol. R^exc de M0.12 = ancla, calibración y reservado; validar es del reservado.
function claseDe(rol) {
  if (rol === 'ancla') return ['ancla'];
  if (rol === 'patrón de calibración' || rol === 'dato de calibración') return ['calibracion'];
  if (rol === 'patrón reservado' || rol.startsWith('validación') || rol === 'dato de validación') return ['reservado'];
  if (rol.startsWith('dato de calibración y de validación')) return ['calibracion', 'reservado'];
  return ['ninguno']; // dato, contexto, «ya no calibra», «no cuenta»
}

// --- estudios, desde la tabla de roles
const estudios = new Map();
for (const r of ecu.roles) {
  let clave;
  let id = null;
  if (r.tipo === 'patrón') {
    const m = r.estudio.match(/`([^`]+)`/);
    const n = r.donde.match(/patrón (\d+)/)?.[1];
    if (m) { id = m[1]; clave = id; } else clave = `patron-${n}`;
  } else { id = r.estudio; clave = r.estudio; }
  if (!estudios.has(clave)) estudios.set(clave, { clave, id, nombre: r.nombre, tipo: r.tipo, usos: [] });
  const e = estudios.get(clave);
  if (e.tipo === 'patrón' && r.tipo !== 'patrón') { e.tipo = r.tipo; e.nombre = r.nombre; }
  for (const clase of claseDe(r.rol)) {
    const u = { clase, rol_original: r.rol, motor: r.motor, donde: r.donde };
    if (r.periodo) u.periodo = r.periodo;
    if (clase !== 'ninguno' && r.rol.startsWith('dato de calibración y de validación')) u.nota = 'rol por periodo: se parte en calibración y reservado';
    e.usos.push(u);
  }
}

// --- particiones estructuradas. Cada parte: motor, clase, canal (la variable o el canal que mide) y periodo [desde, hasta].
// null en `periodo` quiere decir sin periodo declarado (se toca con todo); null en un extremo, abierto.
const P = (id, fuentes, origen, partes, extra = {}) => ({ id, fuentes, origen, partes, ...extra });
const parte = (motor, clase, canal, periodo = null) => ({ motor, clase, canal, periodo });
const orig = (i) => ecu.particiones_por_periodo_o_variable[i].particion;
const particiones = [
  P('P01', ['ead-aprobacion-presidencial-colombia-1994-2018'], orig(0), [
    parte('M5', 'calibracion', 'aprobacion-presidencial', ['1993T4', '2014T4']),
    parte('M5', 'reservado', 'aprobacion-presidencial', ['2015T1', '2021T4']),
  ]),
  P('P02', ['cinep-bdls-luchas-sociales', 'diaz-pabon-protesta-conflicto-replicacion'], orig(1), [
    parte('M5', 'ancla', 'mu_I-persistencia-de-la-protesta', ['1975', '2014']),
    parte('M5', 'calibracion', 'luchas-y-paros-b-z', ['1975', '2014']),
    parte('M7', 'calibracion', 'tableros-de-protesta-M7', [null, '2010']),
    parte('M7', 'reservado', 'tableros-de-protesta-M7', ['2011', '2019']),
  ]),
  P('P03', ['lapop-americasbarometer-colombia', 'latinobarometro-microdatos'], orig(2), [
    parte('M6', 'calibracion', 'confianza-y-cumplimiento-M6', [null, '2014']),
    parte('M6', 'reservado', 'confianza-y-cumplimiento-M6', ['2015', null]),
    parte('M7', 'calibracion', 'creencias-M7', [null, '2012']),
    parte('M7', 'reservado', 'creencias-M7', ['2013', null]),
  ], { nota: 'El texto dice «hasta 2012-2014 según la variable y validan después»: se registra el corte más tardío de calibración.' }),
  P('P04', ['dane-ecp-microdatos'], orig(3), [
    parte('M6', 'calibracion', 'confianza-institucional-M6', ['2019', '2021']),
    parte('M6', 'reservado', 'confianza-institucional-M6', ['2015', '2018']),
    parte('M6', 'reservado', 'confianza-institucional-M6', ['2022', '2023']),
    parte('M7', 'reservado', 'afiliacion-y-percepcion-de-corrupcion-M7'),
  ]),
  P('P05', ['h1-carf-documento-tecnico-recaudo-por-gestion-2022'], orig(4), [
    parte('M6', 'calibracion', 'evasion-del-iva', ['2005', '2012']),
    parte('M6', 'reservado', 'evasion-del-iva', ['2015', '2019']),
  ]),
  P('P06', ['h7-bcrp-embig-colombia-diario-pd04715xd'], orig(5), [
    parte('M9', 'calibracion', 'spread-soberano', ['1998', '2014']),
    parte('M9', 'reservado', 'spread-soberano', ['2015', '2026']),
  ]),
  P('P07', ['f02-irc-calificacion-credito-historica-1993-2026'], orig(6), [
    parte('M9', 'calibracion', 'spread-por-regimen-de-calificacion', ['1998', '2014']),
    parte('M2', 'reservado', 'grado-de-inversion-patron-6', ['2021', '2026']),
  ]),
  P('P08', ['h2-whogov-4-0-gabinetes-1966-2025'], orig(7), [
    parte('M5', 'calibracion', 'coalicion-de-gobierno', [null, '2014']),
    // 9-dic: M8 valida desde 2015 (la propuesta de los documentos); 2013 y 2014 los calibra M5.
    parte('M8', 'reservado', 'coalicion-de-gobierno', ['2015', '2025']),
  ]),
  P('P09', ['h6-ucdp-nonstate-conflict-261'], orig(8), [
    parte('M4', 'ancla', 'reemplazo-entre-armados'),
    parte('M8', 'reservado', 'rivales-no-aliados'),
  ]),
  P('P10', ['ern-colombia-2004-desastres'], orig(9), [
    parte('M1', 'ancla', 'danos-y-reconstruccion'),
    parte('M2', 'ancla', 'danos-y-reconstruccion'),
    parte('M1', 'reservado', 'conteo-de-desastres', ['1970', '2005']),
  ]),
  P('P11', ['secop-ii-contratos-electronicos', 'agr-auditorias-hallazgos', 'fgn-procesos-v3', 'dnp-sgr-proyectos-ejecucion'], orig(10), [], { estado: 'sin_detalle', nota: 'El documento dice «M3 los parte por variable: lo que fija una cota frente a lo que se prueba» sin decir qué variable es cuál: no hay partes que comprobar.' }),
  P('P12', ['lafm-fedesarrollo-costo-paro-2021', 'cinep-informe-luchas-2013'], orig(11), [
    parte('M2', 'ancla', 'costo-del-paro'),
    parte('M9', 'ancla', 'costo-del-paro'),
  ], { nota: 'El documento dice «el mismo rol en los dos» (ancla). La tabla de roles marcaba el uso de M9 como patrón de calibración; corregida el 9-dic.' }),
  P('P13', ['mintic-cobertura-movil-centro-poblado-2015-2023', 'mindefensa-policia-homicidio-municipal', 'cnmh-sievcac-datos-gov-co-api'], orig(12), [
    parte('M4', 'calibracion', 'cobertura-celular-y-violencia-Q14', ['2015', '2020']),
    parte('M4', 'reservado', 'cobertura-celular-y-violencia-Q14', ['2021', '2024']),
  ]),
  P('P14', ['cnmh-sievcac-datos-gov-co-api'], orig(13), [
    parte('M4', 'calibracion', 'cadena-de-control-39qq-a72j'),
    parte('M4', 'reservado', 'olas-F3-sysu-pezb-d78j-f66e'),
  ], { tablas: ['39qq-a72j', 'sysu-pezb', 'd78j-f66e'] }),
  P('P15', ['hrdag-jep-cev-subregistro-1985-2018'], orig(14), [
    parte('M4', 'calibracion', 'subregistro-nacional-psi_V', ['1993', '2012']),
    parte('M4', 'reservado', 'olas-por-municipio-F3'),
  ]),
  P('P16', ['cinep-bdls-luchas-sociales', 'acled-colombia'], orig(15), [
    parte('M5', 'calibracion', 'luchas-y-paros-b-z', ['1975', '2014']),
    parte('M5', 'reservado', 'memoria-larga-y-cascada-M5', ['2015', '2019']),
    parte('M5', 'reservado', 'protesta-por-departamento-ACLED', ['2019', '2021']),
  ]),
  P('P17', [], orig(16), [
    parte('M11', 'reservado', 'costo-de-la-crisis-1982-1986', ['1982', '1986']),
  ], { nota: 'Honohan y Klingebiel (2000) y Laeven y Valencia (2008 y 2018): el intervalo entero es el criterio; solo valida.' }),
  P('P18', ['fogafin-2009-crisis-financiera-noventa'], ecu.dobles_roles.find((d) => d.estudio.startsWith('FOGAFIN')).resolucion, [
    parte('M11', 'ancla', 'razon-recuperado-sobre-desembolsado'),
    parte('M11', 'reservado', 'costo-fiscal-bruto-patron-33'),
  ], { nota: 'Revisión del 9-dic: partición por variable, la misma que escribe M11 en el patrón 33; la tabla de dobles_roles la da por corregida desde el 10-dic.' }),
  // Lombardo y otros (2021): patrón reservado de M2 (pobreza, Gini e ingreso por punto de inmigrantes, GEIH 2013-2019) y un dato
  // descriptivo que M6 toma del mismo informe (0,638 de los inscritos en el RAMV con PEP en 2018). Son variables distintas.
  P('P19', ['lombardo-2021-cedlas-290-exodo-distribucion'], ecu.dobles_roles.find((d) => d.estudio.startsWith('Lombardo')).resolucion, [
    parte('M2', 'reservado', 'pobreza-gini-e-ingreso-por-punto-de-inmigrantes', ['2013', '2019']),
    parte('M6', 'ancla', 'g_m-fraccion-con-permiso-PEP-2018', ['2018', '2018']),
  ], { nota: 'Revisión del 9-dic: partición por variable, una de las dos salidas que da la resolución («se registra partido por variable o se cita de su fuente primaria»).' }),
];

// --- registro de fuentes internas: fichas, alianzas y notas
const ids = (arr) => (Array.isArray(arr) ? arr : arr.alianzas ?? Object.values(arr).find(Array.isArray) ?? []).map((x) => x.id);
const listar = (dir, re) => readdirSync(path.join(raiz, dir)).filter((n) => n.endsWith('.md')).map((n) => n.match(re)?.[1]).filter(Boolean);
const choquesMd = readFileSync(path.join(raiz, 'docs', 'CHOQUES-MOTOR.md'), 'utf8');
const internas = {
  _regla: 'ficha-plan-AAAA:N = fila N de la ficha del plan AAAA (investigacion/pnd); alianzas:ID = id en datos/alianzas_*.json; archivo:datos/X.json = un JSON de datos/, para cifras contadas sobre él; nota:X = documento o sección de nota (docs/motores, investigacion/fuentes, investigacion/temas, «### hueco-choque-N» de docs/CHOQUES-MOTOR.md).',
  fichas: leer('datos', 'contrafactuales_pnd.json').planes.map((p) => p.id).sort(),
  archivos: readdirSync(path.join(raiz, 'datos')).filter((n) => n.endsWith('.json')).map((n) => `datos/${n}`).sort(),
  alianzas: [...new Set(['alianzas_documentadas', 'alianzas_armadas_politicas', 'alianzas_sociales_politicas'].flatMap((n) => ids(leer('datos', `${n}.json`))))].sort(),
  notas: [...new Set([
    ...listar('docs/motores', /^(M\d+)-/),
    ...listar('investigacion/fuentes', /^([FH]\d+[AB]?)-/),
    ...listar('investigacion/temas', /^(T\d+)-/),
    ...[...choquesMd.matchAll(/^### (hueco-choque-\d+) ·/gm)].map((m) => m[1]),
  ])].sort(),
};

const resultado = {
  version: 1,
  fecha: FECHA,
  descripcion: 'Registro de procedencia (M0.11 y M0.12): un estudio, un rol. Lo arma tools/armar_procedencia.js con los roles, los dobles roles y las particiones de datos/ecuaciones_motores.json; lo comprueba motores/m0/procedencia.js. `pendientes` y `variables_distintas` los escribe una persona y el armado los conserva.',
  clases: { ancla: 'fija el valor o el rango de un parámetro', calibracion: 'se ajusta para que el modelo reproduzca un patrón', reservado: 'nunca calibra ni fija: solo valida', ninguno: 'dato de contexto o de entrada, sin rol de prueba' },
  estudios: [...estudios.values()].sort((a, b) => a.clave.localeCompare(b.clave)).map((e) => {
    const exclusivas = [...new Set(e.usos.map((u) => u.clase).filter((c) => ['ancla', 'calibracion', 'reservado'].includes(c)))];
    return { clave: e.clave, id: e.id, nombre: e.nombre, tipo: e.tipo, rol: exclusivas.length === 1 ? exclusivas[0] : null, usos: e.usos };
  }),
  particiones,
  variables_distintas: previo.variables_distintas ?? [],
  _variables_distintas: 'Cada elemento dice que un evento mide variables distintas en dos cruces: {evento, cruces: [fija, valida], razon, fuente}. Es el d(c,c\') = 1 de M0.12; hoy ninguno está escrito.',
  fuentes_internas: internas,
  pendientes: previo.pendientes ?? [],
};

// --- proponer pendientes: razón de cada falla que hoy no está registrada
if (proponer) {
  const lista = probarProcedencia({ procedencia: resultado, matriz, catalogo });
  const dobles = ecu.dobles_roles;
  const doble = (clave) => dobles.find((d) => d.estudio.includes(clave) || (clave.startsWith('lombardo') && d.estudio.startsWith('Lombardo')) || (clave.startsWith('dube-naidu') && d.estudio.startsWith('Ch, Shapiro')));
  for (const f of lista.nuevas) {
    let razon;
    if (f.tipo === 'dos_roles') {
      const d = doble(f.clave);
      razon = `${f.detalle}.` + (d ? ` Los documentos ya lo tienen en dobles_roles (${d.estado}): ${d.resolucion}` : ' No figura en dobles_roles de ecuaciones_motores.json: falta decidir el rol único o registrar la partición.');
    } else if (f.tipo === 'evento_fija_y_valida') {
      razon = `${f.detalle}. M0.12 lo exige: falla mientras procedencia.json no escriba que las dos variables son distintas (variables_distintas) o el evento deje de validar.`;
    } else if (f.tipo === 'periodo_calibra_y_valida') {
      razon = `${f.detalle}. ${ecu.particiones_por_periodo_o_variable.find((p) => p.fuente.startsWith('WhoGov'))?.particion ?? ''}`.trim();
    } else if (f.tipo === 'id_sin_fuente') {
      razon = `${f.detalle}. ${f.clave === 'alianzas:conteo' ? 'No es un id de alianza sino el conteo del catálogo de alianzas: hay que citar el archivo.' : 'Hay que agregar la fuente al catálogo o citar otra.'}`;
    } else razon = f.detalle;
    resultado.pendientes.push({ tipo: f.tipo, clave: f.clave, razon });
  }
}

writeFileSync(path.join(raiz, 'datos', 'procedencia.json'), JSON.stringify(resultado, null, 1) + '\n');
const r = probarProcedencia({ procedencia: resultado, matriz, catalogo });
console.log(`procedencia.json: ${resultado.estudios.length} estudios, ${resultado.particiones.length} particiones, ${resultado.pendientes.length} pendientes`);
console.log(`F = ${r.F} (nuevas ${r.nuevas.length}, pendientes ${r.pendientes.length}, pendientes obsoletos ${r.obsoletos.length})`);
