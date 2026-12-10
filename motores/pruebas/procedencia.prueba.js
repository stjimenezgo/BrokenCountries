// Pruebas de la prueba de procedencia (M0.12) y de datos/procedencia.json.
// Hoy F > 0: lo que falla está registrado como «pendiente» con su razón. Estas pruebas exigen dos cosas:
// que NO haya fallas nuevas ni pendientes obsoletos, y que cada una de las cuatro fallas se detecte (MUTANTE).
import assert from 'node:assert/strict';
import { cargarEntradas, probarProcedencia, resolverId, indexarCatalogo, seSolapan, fallasDeEventos, estudiosRepetidos } from '../m0/procedencia.js';

const real = cargarEntradas();
const copia = () => structuredClone(real);
const nuevas = (e, tipo) => probarProcedencia(e).nuevas.filter((f) => f.tipo === tipo);
const pendientesDe = new Set(real.procedencia.pendientes.map((p) => `${p.tipo}|${p.clave}`));

export const pruebas = [
  ['la procedencia real no trae fallas nuevas ni pendientes obsoletos', () => {
    const r = probarProcedencia(real);
    assert.deepEqual(r.nuevas.map((f) => `${f.tipo}: ${f.clave}: ${f.detalle}`), []);
    assert.deepEqual(r.obsoletos.map((p) => `${p.tipo}: ${p.clave}`), []);
  }],

  ['hoy F = 0: los 19 pendientes del 9-dic se cerraron (roles, variables distintas, periodo de M8 y fuentes)', () => {
    const r = probarProcedencia(real);
    assert.equal(r.pasa, true);
    assert.equal(r.F, 0);
    assert.deepEqual(r.porTipo, {});
    assert.equal(r.pendientes.length, 0);
    // Cada d = 1 escrito trae razón y fuente, y cubre un par que sin él fallaría (no hay d = 1 de adorno).
    const d = real.procedencia.variables_distintas;
    assert.equal(d.length, 15);
    assert.equal(new Set(d.map((x) => x.evento)).size, 8);
    assert.ok(d.every((x) => typeof x.razon === 'string' && x.razon.length > 40 && x.fuente), 'razón y fuente');
    const sin = fallasDeEventos(real.matriz, []).fallas;
    for (const x of d) assert.ok(sin.some((f) => f.clave === x.evento && f.pares.some((q) => q.fija === x.cruces[0] && q.valida === x.cruces[1])), `${x.evento}: ${x.cruces}`);
    // la caída de la confianza (2019-2023) fija y validaba el mismo dato: se quitó de la validación, no se declaró distinta
    assert.ok(!d.some((x) => x.evento === 'ide-caida-confianza-2019-2023'));
  }],

  ['aviso W: catorce eventos fijan y validan dentro de una misma familia (siete sin motor común y siete partidos por variable)', () => {
    const r = probarProcedencia(real);
    const soloFamilia = r.avisos.filter((a) => a.tipo === 'evento_misma_familia' && !a.tambien_falla);
    assert.equal(soloFamilia.length, 14);
    assert.ok(r.W > 0);
  }],

  ['procedencia.json: un registro por estudio, ids únicos y todo rol declarado coincide con sus usos', () => {
    const p = real.procedencia;
    const claves = p.estudios.map((e) => e.clave);
    assert.equal(new Set(claves).size, claves.length);
    assert.ok(p.estudios.length > 250);
    for (const e of p.estudios) {
      const clases = [...new Set(e.usos.map((u) => u.clase).filter((c) => ['ancla', 'calibracion', 'reservado'].includes(c)))];
      assert.equal(e.rol, clases.length === 1 ? clases[0] : null, e.clave);
    }
    assert.equal(p.particiones.length, 19);
    assert.equal(p.pendientes.length, 0);
  }],

  ['el registro de fuentes internas trae las 15 fichas de plan y las notas que citan los parámetros', () => {
    const i = real.procedencia.fuentes_internas;
    assert.equal(i.fichas.length, 15);
    for (const n of ['M1', 'M2', 'M11', 'F19', 'T06', 'hueco-choque-4']) assert.ok(i.notas.includes(n), n);
    assert.ok(i.alianzas.includes('chiquita-banadex-auc-uraba-santa-marta-1997'));
    assert.ok(!i.alianzas.includes('conteo'));
  }],

  ['seSolapan: trimestres, años y extremos abiertos', () => {
    assert.equal(seSolapan(['1993T4', '2014T4'], ['2015T1', '2021T4']), false);
    assert.equal(seSolapan(['2012', '2012'], ['2013', '2013']), false);
    assert.equal(seSolapan(['2012', '2013'], ['2013', '2013']), true);
    assert.equal(seSolapan([null, '2014'], ['2013', '2025']), true);
    assert.equal(seSolapan([null, '2012'], ['2013', null]), false);
    assert.equal(seSolapan(null, ['2013', '2014']), true, 'sin periodo declarado se toca con todo');
    assert.equal(seSolapan(['2014T4', '2014T4'], ['2015T1', '2015T1']), false);
    assert.throws(() => seSolapan(['mil novecientos', '2000'], ['2001', '2002']), /no reconocido/);
  }],

  ['resolverId: catálogo, ids_unidos, fichas, notas, alianzas, archivos de datos/ y citas «base:sub»; lo demás no', () => {
    const idx = indexarCatalogo(real.catalogo);
    const ctx = { catalogo: idx, internas: real.procedencia.fuentes_internas };
    const ok = (id) => resolverId(id, ctx).ok;
    assert.ok(ok('pwt-11-0'));
    assert.ok(ok('wb-wdi-tic-colombia'), 'un id unido a wdi-colombia-api');
    assert.ok(ok('ficha-plan-2014:6'));
    assert.ok(ok('nota:M11'));
    assert.ok(ok('alianzas:chiquita-banadex-auc-uraba-santa-marta-1997'));
    assert.ok(ok('cepal-2026-informe-especial-3-nino:melo-leon-2020'));
    assert.ok(ok('corte-t025-2004-estado-cosas-inconstitucional'), 'en el catálogo desde el 9-dic');
    assert.ok(ok('archivo:datos/alianzas_sociales_politicas.json'));
    for (const malo of ['ficha-plan-1900:1', 'nota:no-existe', 'alianzas:conteo', 'no-existe-xyz', 'no-existe:sub', '', null,
      'archivo:datos/no-existe.json', 'archivo:../secreto.json', 'archivo:src/config.js', 'archivo:datos/alianzas_sociales_politicas.json:sub']) assert.ok(!ok(malo), String(malo));
  }],

  ['M0.11: ninguna pareja de fichas comparte DOI, ni año y título en la cita; los tres estudios con dos ids quedaron unidos (10-dic)', () => {
    assert.deepEqual(estudiosRepetidos(real.catalogo), []);
    const ctx = { catalogo: indexarCatalogo(real.catalogo), internas: real.procedencia.fuentes_internas };
    const queda = (id) => resolverId(id, ctx);
    for (const [viejo, nuevo] of [
      ['prem-vargas-mejia-2023-anuncio-coca', 'f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica'],
      ['f13-van-den-bulte-stremersch-2004-q-p', 'van-den-bulte-stremersch-2004-contagio'],
      ['caruso-et-al-2021-migracion-salarios', 'caruso-2021-venezuela-spillovers'],
    ]) assert.deepEqual(queda(viejo), { ok: true, via: 'ids_unidos', id: nuevo });
    // El artículo y el paquete de Prem, Vargas y Mejía son un solo estudio con un solo rol (patrón 23, en M4 y M6).
    const prem = real.procedencia.estudios.filter((e) => e.id?.includes('prem-vargas-mejia'));
    assert.deepEqual(prem.map((e) => [e.id, e.rol, e.usos.map((u) => u.motor).sort().join(' ')]),
      [['f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica', 'reservado', 'M4 M6']]);
  }],

  ['MUTANTE: una segunda ficha del mismo estudio se detecta por el DOI aunque la cita no se parezca', () => {
    const cat = structuredClone(real.catalogo);
    cat.push({ id: 'caruso-copia', url: 'https://doi.org/10.1093/OEP/gpz072.', cita: 'Caruso y otros, versión de la revista' });
    assert.deepEqual(estudiosRepetidos(cat), [{ llave: 'doi:10.1093/oep/gpz072', ids: ['caruso-2021-venezuela-spillovers', 'caruso-copia'] }]);
  }],

  ['MUTANTE: una segunda ficha del mismo estudio se detecta por año y título aunque no traiga DOI (tildes y mayúsculas no cuentan)', () => {
    const cat = structuredClone(real.catalogo);
    cat.push({ id: 'vdb-copia', url: 'https://ejemplo.org/borrador.pdf',
      cita: 'Van den Bulte y Stremersch (2004). SOCIAL CONTAGION and income heterogeneity in new product diffusión: a meta-analytic test. Borrador.' });
    const r = estudiosRepetidos(cat);
    assert.equal(r.length, 1);
    assert.ok(r[0].llave.startsWith('titulo:2004:social contagion and income'), r[0].llave);
    assert.deepEqual(r[0].ids, ['van-den-bulte-stremersch-2004-contagio', 'vdb-copia']);
  }],

  ['un evento con cruces distintos y motor común falla; con d = 1 escrito en variables_distintas deja de fallar', () => {
    const e = copia();
    const antes = fallasDeEventos(e.matriz).fallas.find((f) => f.clave === 'ide-feminicidio-cely-2012');
    assert.ok(antes);
    const distintas = antes.pares.map((p) => ({ evento: antes.clave, cruces: [p.fija, p.valida], razon: 'prueba', fuente: 'prueba' }));
    const despues = fallasDeEventos(e.matriz, distintas).fallas.find((f) => f.clave === 'ide-feminicidio-cely-2012');
    assert.equal(despues, undefined);
    // y un pendiente que lo cubra queda obsoleto: la prueba lo avisa para que alguien lo borre
    e.procedencia.variables_distintas = distintas;
    e.procedencia.pendientes = [{ tipo: 'evento_fija_y_valida', clave: 'ide-feminicidio-cely-2012', razon: 'pendiente de prueba, ya resuelto por el d = 1' }];
    const r = probarProcedencia(e);
    assert.ok(r.obsoletos.some((p) => p.clave === 'ide-feminicidio-cely-2012'));
  }],

  // ---- mutantes: las cuatro fallas de F

  ['MUTANTE: un estudio con dos roles excluyentes (ancla y reservado) se detecta', () => {
    const e = copia();
    const est = e.procedencia.estudios.find((x) => x.tipo === 'estudio' && x.rol === 'ancla' && !pendientesDe.has(`dos_roles|${x.clave}`));
    assert.ok(est, 'hay un estudio con un solo rol de ancla');
    est.usos.push({ clase: 'reservado', rol_original: 'patrón reservado', motor: 'M2', donde: 'patrón inventado' });
    const f = nuevas(e, 'dos_roles');
    assert.ok(f.some((x) => x.clave === est.id && /ancla .* y reservado/.test(x.detalle)), JSON.stringify(f));
  }],

  ['MUTANTE: un estudio que declara un rol distinto del que muestran sus usos se detecta', () => {
    const e = copia();
    const est = e.procedencia.estudios.find((x) => x.tipo === 'estudio' && x.rol === 'ancla');
    est.rol = 'reservado';
    assert.ok(nuevas(e, 'dos_roles').some((x) => x.clave === est.id && /declara rol reservado/.test(x.detalle)));
  }],

  ['MUTANTE: una partición que no registra uno de los roles del estudio no lo disculpa', () => {
    const e = copia();
    const est = e.procedencia.estudios.find((x) => x.id === 'ern-colombia-2004-desastres');
    est.usos.push({ clase: 'calibracion', rol_original: 'patrón de calibración', motor: 'M1', donde: 'inventado' });
    assert.ok(nuevas(e, 'dos_roles').some((x) => x.clave === est.id && /no registra el rol calibracion/.test(x.detalle)));
  }],

  ['MUTANTE: un evento que fija y valida el mismo cruce se detecta', () => {
    const e = copia();
    const validan = new Set(e.matriz.flatMap((c) => c.eventos_validacion ?? []));
    const celda = e.matriz.find((c) => (c.eventos_calibracion ?? []).some((ev) => !validan.has(ev)));
    const ev = celda.eventos_calibracion.find((x) => !validan.has(x));
    celda.eventos_validacion = [...(celda.eventos_validacion ?? []), ev];
    const f = nuevas(e, 'evento_fija_y_valida');
    assert.ok(f.some((x) => x.clave === ev && x.pares.some((p) => p.fija === celda.id && p.valida === celda.id)), JSON.stringify(f));
  }],

  ['MUTANTE: un evento que fija en un cruce y valida en otro con un motor receptor en común se detecta', () => {
    const e = copia();
    const validan = new Set(e.matriz.flatMap((c) => c.eventos_validacion ?? []));
    const a = e.matriz.find((c) => (c.eventos_anclaje ?? []).some((ev) => !validan.has(ev)));
    const ev = a.eventos_anclaje.find((x) => !validan.has(x));
    const b = e.matriz.find((c) => c.id !== a.id && c.modulos.some((m) => a.modulos.includes(m)));
    b.eventos_validacion = [...(b.eventos_validacion ?? []), ev];
    assert.ok(nuevas(e, 'evento_fija_y_valida').some((x) => x.clave === ev), 'comparten motor: ' + a.id + ' y ' + b.id);
  }],

  ['MUTANTE: un periodo de una base usado para calibrar y para validar el mismo canal se detecta', () => {
    const e = copia();
    const p = e.procedencia.particiones.find((x) => x.id === 'P06');
    p.partes.find((x) => x.clase === 'reservado').periodo = ['2010', '2026']; // se mete en la calibración de 1998-2014
    const f = nuevas(e, 'periodo_calibra_y_valida');
    assert.ok(f.some((x) => x.clave === 'P06|spread-soberano'), JSON.stringify(f));
  }],

  ['MUTANTE: un periodo sin declarar se toca con todo y se detecta', () => {
    const e = copia();
    e.procedencia.particiones.find((x) => x.id === 'P05').partes.find((x) => x.clase === 'reservado').periodo = null;
    assert.ok(nuevas(e, 'periodo_calibra_y_valida').some((x) => x.clave === 'P05|evasion-del-iva' && /sin periodo declarado/.test(x.detalle)));
  }],

  ['MUTANTE: un id sin fuente (en un parámetro de la matriz) se detecta', () => {
    const e = copia();
    e.matriz[0].parametros.push({ nombre: 'inventado', id_fuente: 'estudio-que-no-existe-2099', rol: 'ancla' });
    const f = nuevas(e, 'id_sin_fuente');
    assert.ok(f.some((x) => x.clave === 'estudio-que-no-existe-2099'), JSON.stringify(f));
  }],

  ['MUTANTE: una ficha de un plan que no existe se detecta', () => {
    const e = copia();
    e.matriz[0].parametros.push({ nombre: 'inventado', id_fuente: 'ficha-plan-1999:3', rol: 'entrada' });
    assert.ok(nuevas(e, 'id_sin_fuente').some((x) => x.clave === 'ficha-plan-1999:3'));
  }],

  ['MUTANTE: una fuente que el catálogo marca como «no encontrada» no puede dar un rol', () => {
    const e = copia();
    const marcada = e.catalogo.find((f) => f.marca);
    e.procedencia.estudios.push({ clave: marcada.id, id: marcada.id, nombre: 'x', tipo: 'estudio', rol: 'ancla', usos: [{ clase: 'ancla', rol_original: 'ancla', motor: 'M2', donde: 'inventado' }] });
    assert.ok(nuevas(e, 'id_sin_fuente').some((x) => x.clave === marcada.id && /marca|NO ENCONTRADO|SIN EL DATO/.test(x.detalle)));
  }],

  ['MUTANTE: un pendiente que ya no falla se reporta como obsoleto', () => {
    const e = copia();
    e.procedencia.pendientes.push({ tipo: 'id_sin_fuente', clave: 'pwt-11-0', razon: 'ya no falla' });
    assert.ok(probarProcedencia(e).obsoletos.some((p) => p.clave === 'pwt-11-0'));
  }],

  ['MUTANTE: quitar un d = 1 escrito lo convierte en falla nueva (nada se esconde)', () => {
    const e = copia();
    e.procedencia.variables_distintas = e.procedencia.variables_distintas.filter((x) => x.evento !== 'mig-exodo-venezolano-2015-2024');
    assert.ok(nuevas(e, 'evento_fija_y_valida').some((x) => x.clave === 'mig-exodo-venezolano-2015-2024'));
  }],

  ['MUTANTE: volver a validar la caída de la confianza en un cruce de opinión que comparte motor con su ancla se detecta', () => {
    const e = copia();
    e.matriz.find((c) => c.id === 'ideas_movimientos.opinion').eventos_validacion.push('ide-caida-confianza-2019-2023');
    assert.ok(nuevas(e, 'evento_fija_y_valida').some((x) => x.clave === 'ide-caida-confianza-2019-2023'));
  }],

  ['MUTANTE: devolverle a M8 la validación de 2013-2014 con WhoGov (la calibra M5) se detecta', () => {
    const e = copia();
    const p = e.procedencia.particiones.find((x) => x.id === 'P08');
    p.partes.find((x) => x.motor === 'M8').periodo = ['2013', '2025'];
    assert.ok(nuevas(e, 'periodo_calibra_y_valida').some((x) => x.clave === 'P08|coalicion-de-gobierno'));
  }],
];
