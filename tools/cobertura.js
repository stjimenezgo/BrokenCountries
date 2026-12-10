// Informe de cobertura: para cada variable que el contrato (datos/ecuaciones_motores.json) pide a M1 y a M2,
// qué años hay en datos/series_nacionales.json y qué falta. Escribe datos/cobertura_series.json y
// docs/E0-cobertura-series.md. Uso: node tools/cobertura.js
// INV: la tabla VARIABLES es un juicio de quien la escribe (qué serie cubre qué variable); el guion solo
//      cuenta años. Si el contrato gana o pierde una variable de M1 o M2, el guion se niega a correr.
// INV: «sin serie» y «no es serie» no son huecos de años: son otra cosa y se cuentan aparte.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Series, compactarAnios } from '../motores/m1/series.js';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.join(aqui, '..');
export const VENTANA = [1970, 2026]; // M1 corre 1970-2026 en modo histórico (docs/motores/M1-reloj-y-choques.md)

// --- Lenguaje de la tabla -------------------------------------------------------------------------------
// s(nombre, [serie principal, ...suplentes], opciones): una serie anual de Colombia en series_nacionales.
// sin(nombre, por, catalogo): se necesita y no hay serie en datos/ (el catálogo dice dónde buscarla, si lo dice).
// noes(nombre, por): no es una serie anual nacional (lista de eventos, definición, municipal o escenario).
const s = (nombre, series, o = {}) => ({ tipo: 'serie', nombre, series, ...o });
const sin = (nombre, por, catalogo = []) => ({ tipo: 'sin_serie', nombre, por, catalogo });
const noes = (nombre, por, clase = 'no_es_serie') => ({ tipo: clase, nombre, por });
const mun = (nombre, por) => noes(nombre, por, 'no_nacional');

export const VARIABLES = {
  // ----------------------------------------------------------------------------------------- M1
  'm1.precios': [
    s('café arábica, real (deflactado con el MUV)', ['CAFE_ARABICA_REALMUV2000', 'CAFE_ARABICA_REAL2000']),
    s('petróleo (promedio Brent, Dubái y WTI), real', ['PETROLEO_PROM_BM_REALMUV2000', 'PETROLEO_PROM_BM_REAL2000']),
    s('carbón de Australia, real', ['CARBON_AUSTRALIA_REALMUV2000', 'CARBON_AUSTRALIA_REAL2000']),
    s('oro, real', ['ORO_REALMUV2000', 'ORO_REAL2000']),
  ],
  'm1.cafe_interno': [s('precio interno del café por carga de 125 kg', ['cafe_precio_interno_fnc_prom_anual'], { nota: 'el contrato lo pide en logaritmo de pesos constantes: la serie es nominal (pesos corrientes), hay que deflactarla con un IPC y tomar el logaritmo' })],
  'm1.ti': [s('términos de intercambio (cuentas nacionales)', ['TOT_CUENTAS_NACIONALES_2000', 'TOT_CEPAL_BIENES_2000', 'TOT_UVI_BM_2000'])],
  'm1.tasas_ext': [
    s('tasa de los fondos federales', ['EEUU_FEDFUNDS_PROM']),
    s('Tesoro a 10 años', ['EEUU_GS10_PROM']),
    s('Tesoro a 5 años', ['EEUU_GS5_PROM']),
    s('inflación de EE. UU. (dic-dic)', ['EEUU_INFLACION_DIC', 'EEUU_INFLACION_PROM']),
    s('MUV (índice de valor unitario de manufacturas)', ['MUV_BM_2000']),
  ],
  'm1.crisis_global': [noes('régimen de crisis global G (0/1)', 'se define por la lista de años de M1.3 (1982, 1998, 2009, 2020), no por una serie')],
  'm1.exposicion': [mun('exposición fija por municipio y precio por exposición', 'es municipal; entra con la base H4 de M4')],
  'm1.mercado_deuda_obs': [
    s('EMBI (spread) de Colombia', ['embig_colombia_prom_anual_pb', 'embig_colombia_fin_de_anio_pb'], { ventana: [1998, 2026], porQueVentana: 'el EMBIG de Colombia empieza el 2-ene-1998 (el BCRP no trae datos antes)', nota: 'promedio de los días del año (principal) y último día; el contrato no dice cuál de los dos' }),
    s('calificaciones soberanas', ['calificacion_moodys_fin_de_anio_escala', 'calificacion_sp_fin_de_anio_escala', 'calificacion_fitch_fin_de_anio_escala', 'calificacion_dbrs_fin_de_anio_escala', 'calificacion_ri_fin_de_anio_escala'], { ventana: [1993, 2026], porQueVentana: 'el histórico del IRC empieza en 1993', nota: 'juicio: el contrato dice «escala» sin fijarla; se codificó en 21 pasos (AAA = 21 … BBB− = 12, el último grado de inversión … D = 0), vigente el 31 de diciembre; la principal es Moody\'s' }),
    s('VIX', ['EEUU_VIX_PROM', 'EEUU_VIX_CIERRE'], { ventana: [1990, 2026], porQueVentana: 'el VIX de FRED empieza el 2-ene-1990' }),
    s('tasas de los TES', ['tes_pesos_10a_prom_anual', 'tes_pesos_5a_prom_anual', 'tes_pesos_1a_prom_anual'], { ventana: [2003, 2026], porQueVentana: 'la curva cero cupón de SUAMECA empieza el 2-ene-2003', nota: 'juicio: el contrato dice «tasas de los TES» sin plazo; se bajaron 1, 5 y 10 años en pesos (la de 10 es la principal) y quedan sin bajar los de UVR' }),
  ],
  'm1.enso': [
    s('ONI, media anual', ['ONI_MEDIA_ANUAL']), s('ONI, pico anual', ['ONI_PICO_ANUAL']), s('fase anual (+1/0/−1)', ['ENSO_FASE_ANUAL']),
  ],
  'm1.desastres': [noes('desastres (conteo y daño % del PIB)', 'son eventos con magnitud: datos/choques_historicos.json; no hay serie anual de daño')],
  'm1.emergencias_mun': [mun('emergencias por municipio', 'es municipal; sale de la UNGRD por municipio en M4')],
  'm1.pandemia': [sin('rigor de las medidas (0-100) y tasa de ataque', 'el perfil de 2020 está en choques_historicos.json; el índice de rigor no está como serie')],
  'm1.dengue': [sin('dengue, casos por 100.000', 'sin serie en datos/')],
  'm1.migracion_nac': [
    s('flujo neto de migración (ONU)', ['MIGRACION_NETA_ONU']),
    s('venezolanos en Colombia (stock)', ['VENEZOLANOS_EN_COLOMBIA_MIGCOL', 'VENEZOLANOS_EN_COLOMBIA_ACNUR'], { ventana: [2015, 2026], porQueVentana: 'antes de 2015 el stock de venezolanos vale 0 por definición del modo histórico' }),
  ],
  'm1.migracion_enclave': [mun('exposición fija por enclave', 'es municipal; viene del censo de 2018')],
  'm1.ayuda': [s('ayuda de EE. UU., AOD neta (USD constantes de 2024, año calendario)', ['AYUDA_EEUU_AOD_NETA_USD2024'], { nota: 'el contrato la pide en USD de 2025 y año fiscal: la unidad no coincide' })],
  'm1.aod': [s('AOD total recibida', ['AOD_TOTAL_RECIBIDA_USD'])],
  'm1.certificacion': [noes('certificación D y exención W (0/1)', 'son decisiones con fecha (eventos), no una serie anual')],
  'm1.venezuela': [sin('exportaciones al socio que se cierra (Venezuela)', 'no hay serie bilateral en datos/', ['wits-comercio-bilateral-colombia'])],
  'm1.multilateral': [noes('financiamiento multilateral disponible B^max', 'en modo histórico está «ausente» (no 0); solo existe en escenarios')],
  'm1.desembolsos': [
    s('desembolsos del Banco Mundial (BIRF)', ['ids_desembolsos_birf_usd'], { nota: 'US$ corrientes, deuda externa pública y con garantía pública; el contrato los pide en millones de USD' }),
    s('desembolsos del BID', ['ids_desembolsos_bid_usd'], { nota: 'US$ corrientes, deuda externa pública y con garantía pública; el contrato los pide en millones de USD' }),
    s('desembolsos del FMI', ['ids_desembolsos_fmi_compras_usd'], { nota: 'US$ corrientes (el contrato los pide en millones de USD); son las compras al FMI, lo que Colombia giró: una línea de crédito sin giro no aparece; los ceros son del IDS' }),
  ],
  'm1.tec_cobertura': [sin('llegada y cobertura de celular, internet y banda ancha', 'el WDI las trae (IT.CEL.SETS.P2 y otras) pero no se bajaron a datos/', ['wdi-colombia-api'])],
  'm1.tec_adopcion': [sin('adopción de pagos digitales, internet satelital, gobierno digital e IA', 'sin serie histórica en datos/; la cartera 2027-2040 es de escenarios', ['worldbank-findex-colombia'])],
  'm1.drones': [noes('ataques con drones armados', 'en modo histórico vale 0; el flujo de ataques es de escenarios')],
  'm1.coca_rendimiento': [sin('rendimiento de la hoja de coca', 'sin serie en datos/', ['unodc-colombia-coca-survey-2013'])],
  'm1.saltos': [noes('saltos técnicos w_k y roya (0/1)', 'son parámetros y eventos, no una serie anual')],
  'm1.reglas': [noes('reglas vigentes V (registro ADICO)', 'es un registro de reglas con fecha: reformas tributarias, leyes y fallos están como eventos en politica_gobernabilidad.json')],
  'm1.ier': [sin('índice de estabilidad de reglas', 'se deriva del registro de reglas; no hay serie')],
  'm1.calendario': [noes('calendario electoral y del plan', 'son fechas reales, no una serie')],
  'm1.eventos': [noes('eventos con fecha (paz, desmovilización, revelaciones, emergencias)', 'son 223 eventos en datos/choques_historicos.json; su cobertura se audita aparte')],
  'm1.eventos_ideas': [noes('eventos de ideas y normas por agenda', 'son eventos con fecha (choques_historicos.json y M7)')],
  'm1.produccion': [
    s('exportaciones de café (valor)', ['cafe_exportaciones_valor_fnc_musd']),
    s('exportaciones totales de bienes', ['exportaciones_mercancias_banco_mundial_musd', 'exportaciones_totales_comtrade_musd']),
    s('producción de café (sacos de 60 kg)', ['cafe_produccion_fnc_miles_sacos'], { nota: 'miles de sacos de café verde equivalente, año calendario; 2026 no se publica porque el acumulado de los meses es parcial' }),
    sin('producción de petróleo (barriles)', 'no hay serie física en datos/; la fuente sería la ANH o el Ministerio de Minas y Energía y el catálogo no la trae como archivo bajable'),
  ],
  'm1.remesas': [
    s('remesas, % del PIB', ['REMESAS_PIB']),
    sin('renta neta al exterior, % del PIB', 'sin serie en datos/'),
  ],
  'm1.precios_coca_obs': [sin('precios de la coca en finca y de la cocaína', 'sin serie en datos/', ['unodc-colombia-coca-survey-2013'])],
  'm1.damnificados': [mun('damnificados por departamento', 'es por departamento')],
  'm1.regularizacion': [sin('regularización de migrantes (fracción con permiso)', 'sin serie en datos/', ['migracion-colombia-etpv-preregistro'])],
  'm1.decisiones': [
    s('salario mínimo nominal', ['salario_minimo_mensual_nominal']),
    sin('tarifas, aportes, fiscalización, aspersión y erradicación', 'solo existen como reglas con fecha (m1.reglas), no como serie'),
  ],
  'm1.agenda': [noes('agenda de reformas observada', 'son eventos con fecha (reformas_tributarias_1970_2026 y fichas)')],
  'm1.contexto': [
    s('población total (WDI)', ['SP.POP.TOTL', 'PWT_pop']),
    s('indicadores de gobernanza WGI (efectividad)', ['GE.EST'], { ventana: [1996, 2026], porQueVentana: 'el WGI empieza en 1996' }),
    sin('V-Dem (censura de internet) y presencia de terceros', 'está en el catálogo, no en las series', ['vdem-v16-country-year-colombia']),
  ],
  'm1.bitacora': [noes('clase de cada choque y bitácora', 'es una salida del propio M1, no un dato')],
  'm1.series_zoom': [noes('series trimestrales del modo series (zoom)', 'son trimestrales y mensuales de H7 (EMBIG, Tesoro, VIX); no son anuales')],
  'm1.senda_climatica': [noes('senda climática 2027-2040', 'es un escenario (χ_t = 1 en 1970-2026)')],

  // ----------------------------------------------------------------------------------------- M2
  'm2.pib': [
    s('crecimiento del PIB real (%)', ['pib_crec_dane_empalmado', 'pib_crec_banco_mundial']),
    s('PIB por habitante (US$ de 2015)', ['NY.GDP.PCAP.KD', 'PWT_pibpc_na']),
    s('nivel del PIB en pesos de 2015', ['pib_volumen2015_dane_empalmado'], { nota: 'miles de millones de pesos de 2015 (el contrato pide billones: dividir por 1.000); serie encadenada de volumen, empalme de la retropolación (hasta 2004) y la vigente; empieza en 1975' }),
  ],
  'm2.tendencias': [noes('crecimiento de tendencia del PIB y de la fuerza laboral', 'se deriva del PIB (filtro) y de la población; no es dato')],
  'm2.valor_agregado': [
    s('valor agregado de agro (% del PIB)', ['NV.AGR.TOTL.ZS'], { ventana: [1970, 2026] }),
    s('valor agregado de manufactura (% del PIB)', ['NV.IND.MANF.ZS']),
    s('valor agregado de minería e hidrocarburos (rama B)', ['va_b_minas_volumen2015_dane_empalmado'], { nota: 'miles de millones de pesos de 2015 (el contrato pide billones constantes: dividir por 1.000); la rama B del DANE incluye petróleo, gas, carbón y minerales; empieza en 1975' }),
    sin('valor agregado de servicios', 'qué ramas cuentan como servicios es un juicio de M2 y no se agruparon: las 12 ramas del DANE están en datos/ (va_*_volumen2015_dane_empalmado y va_*_corriente_dane_empalmado)', ['dane-cn-retropolacion-base-2015', 'ggdc-etd-2023']),
  ],
  'm2.ingreso_pc': [
    s('ingreso por habitante nacional', ['NY.GDP.PCAP.KD', 'PWT_pibpc_na']),
    mun('ingreso por habitante por departamento', 'es por departamento (PIB departamental del DANE, 1980-2025, en el catálogo)'),
  ],
  'm2.desempleo': [
    s('desempleo (% de la fuerza de trabajo)', ['desempleo_nacional_geih_dane', 'desempleo_nacional_estimado_ilo_banco_mundial', 'desempleo_modelado_ilo_banco_mundial'], { nota: 'la serie del DANE empieza en 2001; antes solo hay la estimación de la OIT (otra definición)' }),
    sin('participación laboral', 'sin serie en datos/', ['dane-geih-anexos-mercado-laboral']),
  ],
  'm2.inflacion': [
    s('inflación (IPC dic-dic)', ['inflacion_ipc_dic_dic', 'inflacion_ipc_promedio_anual_banco_mundial']),
    s('salario real (aproximado por el salario mínimo real)', ['salario_minimo_real_pesos_2025'], { nota: 'es el mínimo, no el salario medio' }),
    sin('meta de inflación e inflación esperada', 'sin serie en datos/'),
  ],
  'm2.pobreza': [
    s('pobreza monetaria (%)', ['pobreza_monetaria_dane_vigente', 'pobreza_monetaria_dane_mesep', 'pobreza_cepal_nacional', 'pobreza_internacional_830usd_pip'], { nota: 'cuatro fuentes con cortes metodológicos; la oficial empieza en 2002' }),
    s('Gini', ['gini_pip_banco_mundial', 'gini_dane_vigente', 'gini_cepal_nacional', 'gini_wiid_valor_de_trabajo'], { nota: '1970-1978 solo el WIID, de baja calidad' }),
    sin('ingreso de los 20 grupos de hogares', 'sin serie en datos/', ['f15-dane-pobreza-monetaria-ipm-microdatos']),
  ],
  'm2.bajo_minimo': [
    s('salario mínimo sobre la mediana de los asalariados', ['salario_minimo_sobre_mediana_asalariados_ilo']),
    sin('ocupados con ingreso menor que el mínimo', 'sale de los microdatos de la GEIH', ['dane-geih-microdatos']),
  ],
  'm2.recaudo': [
    s('ingresos tributarios del GNC (% del PIB)', ['gnc_ingresos_tributarios_pib_compuesta']),
    s('recaudo total de la DIAN', ['recaudo_dian_total_dian'], { nota: 'millones de pesos corrientes; el contrato lo pide en % del PIB (dividir por el PIB corriente: pib_corriente_dane_base2015, que está en miles de millones); 2026 no se publica porque la cifra de la DIAN es de enero a octubre' }),
    s('recaudo del impuesto de renta y complementarios', ['recaudo_dian_renta_y_complementarios'], { nota: 'millones de pesos corrientes; el contrato pide % del PIB' }),
    s('recaudo del IVA interno', ['recaudo_dian_iva_interno'], { nota: 'millones de pesos corrientes; el IVA externo (sobre importaciones) es otra serie: recaudo_dian_iva_externo' }),
    sin('impuestos por grupo y demás impuestos', 'qué impuestos forman cada grupo es un juicio de M2; las 29 columnas del libro de la DIAN están en datos/ como recaudo_dian_*', ['f02-dian-recaudo-anual-por-impuesto-1970-2026']),
  ],
  'm2.balance': [
    s('balance global del GNC (% del PIB)', ['gnc_balance_global_pib_compuesta']),
    s('balance primario del GNC (% del PIB)', ['gnc_balance_primario_pib_compuesta']),
    s('intereses del GNC (% del PIB)', ['gnc_intereses_pib_compuesta']),
    sin('ajuste flujo-saldo y umbral de la regla fiscal', 'sin serie en datos/', ['f02-carf-informes-y-herramientas-regla-fiscal']),
  ],
  'm2.deuda': [
    s('deuda bruta del GNC (% del PIB)', ['gnc_deuda_bruta_pib_compuesta', 'gnc_deuda_pib_cepal']),
    sin('deuda neta, composición y tasa efectiva', 'el saldo mensual desde 2001 está en el catálogo', ['f02-irc-deuda-gnc-historico-mensual']),
    s('tasa interna de los TES', ['tes_pesos_10a_prom_anual', 'tes_pesos_5a_prom_anual', 'tes_pesos_1a_prom_anual'], { ventana: [2003, 2026], porQueVentana: 'la curva cero cupón de SUAMECA empieza el 2-ene-2003', nota: 'juicio: el contrato no dice el plazo; se tomó el de 10 años como principal' }),
  ],
  'm2.rigidez': [s('rigidez del gasto del GNC', ['rigidez_gasto_gnc_carf', 'rigidez_proxy_pte'], { nota: 'solo desde 2000 (aproximada por el PTE) y 2019 (CARF)' })],
  'm2.presupuesto': [sin('presupuesto aprobado del año siguiente y deflactor', 'sin serie en datos/', ['mhcp-pte-transparencia-economica'])],
  'm2.clausula': [noes('cláusula de escape y gasto de emergencia con fecha', 'son eventos (emergencias_economicas_declaradas en politica_gobernabilidad.json y el MFMP)')],
  'm2.tipo_cambio': [
    s('tipo de cambio nominal (TRM)', ['trm_prom_anual', 'trm_fin_de_anio', 'PA.NUS.FCRF'], { nota: 'la TRM empieza el 27-nov-1991; para 1970-1990 solo está la tasa oficial del WDI (PA.NUS.FCRF), que es otra definición; promedio anual (principal) y último día del año' }),
    s('tipo de cambio real', ['itcr_ipc_total_prom_anual', 'itcr_ipp_total_prom_anual'], { nota: 'juicio: el contrato dice «índice» sin fijarlo; se tomó el ITCR del Banco de la República con ponderaciones del comercio total, según IPC (principal) o IPP; base 2010 = 100; empieza en diciembre de 1986' }),
  ],
  'm2.ingreso_nacional': [
    s('ajuste por términos de intercambio (% del PIB)', ['TOT_AJUSTE_PIB']),
    sin('ingreso nacional disponible', 'sin serie en datos/'),
  ],
  'm2.participaciones': [
    s('participación del agro en el valor agregado', ['NV.AGR.TOTL.ZS']),
    s('participación de la manufactura en el valor agregado', ['NV.IND.MANF.ZS']),
    sin('participación de servicios y de minería', 'la participación es un cociente: el valor agregado de cada rama y el total del DANE están en datos/ (va_*_corriente_dane_empalmado y va_total_corriente_dane_empalmado) y no se calculó aquí', ['dane-cn-retropolacion-base-2015']),
  ],
  'm2.estado': [noes('estado del año para las escalas de M8', 'es la historia del propio motor, no un dato')],
  'm2.empleo_ia': [noes('empleo expuesto a la IA', 'en modo histórico vale 0 (F^IA = 0); es de escenarios')],
  'm2.brecha_producto': [noes('brecha del producto ŷ', 'se deriva del PIB con un filtro; hereda la cobertura de m2.pib')],
  'm2.monetizacion': [sin('monetización del déficit (base monetaria)', 'la base monetaria está en el Borrador 318, no en las series', ['f02-junguito-rincon-2004-series-fiscales-1899-2003'])],
};

// Entradas de M2 que son de otros motores: M2 las lee como datos en modo forzado (apéndice del informe).
export const ENTRADAS_DE_M2 = {
  'm7.poblacion': [s('población total', ['SP.POP.TOTL', 'PWT_pop', 'MPD_pop'])],
  'm7.escolaridad': [s('años de escolaridad (PWT)', ['PWT_yr_sch'])],
  'm7.migrantes': [s('venezolanos en Colombia', ['VENEZOLANOS_EN_COLOMBIA_MIGCOL', 'VENEZOLANOS_EN_COLOMBIA_ACNUR'], { ventana: [2015, 2026], porQueVentana: 'antes de 2015 vale 0' })],
  'm7.digital': [sin('celular, internet y banda ancha', 'sin serie en datos/', ['wdi-colombia-api'])],
  'm5.protesta': [sin('luchas sociales por año (CINEP)', 'sin serie en datos/', ['cinep-bdls-luchas-sociales'])],
  'm3.inversion_efectiva': [sin('inversión pública efectiva y su fuga', 'la fuga no se mide; solo hay razones de ejecución')],
  'm3.caja': [s('ejecución de la inversión del PGN (obligaciones sobre apropiación)', ['ejecucion_inversion_pgn_obligacion_apropiacion_pte'], { nota: 'solo 2000-2018' })],
  'm6.evasion': [sin('evasión del IVA y de la renta', 'sin serie anual en datos/', ['h1-dian-estudios-evasion-iva-renta'])],
  'm6.informalidad': [s('informalidad laboral', ['informalidad_ilo_nacional', 'informalidad_dane_13areas_t5_2001_2014', 'informalidad_dane_nacional_geih'], { nota: 'empieza en 2001 o 2007 según la fuente' })],
  'm6.confianza': [s('confianza interpersonal (Latinobarómetro)', ['lb_confianza_interpersonal'])],
  'm4.homicidios': [s('tasa de homicidios por 100.000', ['homicidios_tasa_100mil_compuesta', 'homicidios_tasa_100mil_unodc_banco_mundial'])],
  'm4.coca': [s('hectáreas de coca', ['coca_hectareas_historica', 'coca_hectareas_simci_municipal'])],
  'm4.desplazamiento': [s('desplazamiento forzado (personas)', ['desplazamiento_forzado_personas_ruv'])],
  'm11.tasas': [sin('tasa de política, DTF y tasas de captación y colocación', 'sin serie en datos/', ['h7-suameca-prime-tasa-externa-1987-2026', 'f16-banrep-series-estadisticas-historicas'])],
  'm11.cartera': [sin('cartera sobre el PIB por tipo de entidad', 'sin serie en datos/', ['f15-superfinanciera-inclusion-financiera-2021-2026'])],
  'm11.vivienda': [sin('precio de la vivienda (IPVU) y LTV', 'sin serie en datos/', ['escobar-et-al-2006-ipvu'])],
  'm11.rescates': [sin('desembolsos y costo neto de los rescates de FOGAFIN', 'sin serie en datos/', ['fogafin-2009-crisis-financiera-noventa'])],
};

const estadoComp = (c, cobertura) => {
  if (c.tipo !== 'serie') return c.tipo;
  if (!cobertura.presentes.length) return 'sin_dato_en_la_ventana';
  if (!cobertura.faltan.length) return 'completa';
  // solo 2026: la cifra oficial de este año no existe todavía (es diciembre de 2026), no es un hueco de la serie
  return cobertura.faltan.length === 1 && cobertura.faltan[0] === VENTANA[1] ? 'completa_salvo_2026' : 'parcial';
};

function evaluarComponente(c, S, catalogo) {
  const base = { nombre: c.nombre };
  if (c.tipo !== 'serie') {
    for (const id of c.catalogo ?? []) if (!catalogo.has(id)) throw new Error(`id fuera del catálogo: ${id}`);
    return { ...base, estado: c.tipo, por: c.por, ...(c.catalogo?.length ? { en_el_catalogo: c.catalogo } : {}) };
  }
  const [d, h] = c.ventana ?? VENTANA;
  for (const id of c.series) if (!S.tiene(id)) throw new Error(`serie inexistente en series_nacionales.json: ${id}`);
  const [principal, ...suplentes] = c.series;
  // El estado es el de la serie principal: la definición y la unidad que pide el contrato. Los suplentes
  // son otras definiciones; si cubren un año que la principal no tiene, se anota aparte y no cuenta.
  const cp = S.cobertura(principal, d, h);
  const otras = new Set();
  for (const id of suplentes) for (const a of S.cobertura(id, d, h).presentes) if (cp.faltan.includes(a)) otras.add(a);
  const soloOtra = [...otras].sort((x, y) => x - y);
  return {
    ...base,
    estado: estadoComp(c, cp),
    ventana: [d, h],
    ...(c.porQueVentana ? { por_que_ventana: c.porQueVentana } : {}),
    series: c.series.map((id) => ({ id, anios: compactarAnios(S.anios(id)), unidad: S.unidad(id), fuente: S.fuente(id, S.anios(id).at(-1)) })),
    principal,
    presentes: compactarAnios(cp.presentes),
    faltan: compactarAnios(cp.faltan),
    ...(soloOtra.length ? { solo_con_otra_definicion: compactarAnios(soloOtra) } : {}),
    ...(c.nota ? { nota: c.nota } : {}),
  };
}

function estadoVariable(comps) {
  const e = comps.map((c) => c.estado);
  const conSerie = e.filter((x) => x === 'completa' || x === 'completa_salvo_2026' || x === 'parcial');
  if (e.every((x) => x === 'no_es_serie')) return 'no_es_serie';
  if (e.every((x) => x === 'no_nacional')) return 'no_nacional';
  if (!conSerie.length) return e.every((x) => x === 'no_es_serie' || x === 'no_nacional') ? 'no_es_serie' : 'sin_serie';
  if (e.every((x) => x === 'completa')) return 'completa';
  return e.every((x) => x === 'completa' || x === 'completa_salvo_2026') ? 'completa_salvo_2026' : 'parcial';
}

export function armarCobertura({ S = Series.cargar(), ecuaciones = JSON.parse(readFileSync(path.join(RAIZ, 'datos', 'ecuaciones_motores.json'), 'utf8')), catalogo = new Set(JSON.parse(readFileSync(path.join(RAIZ, 'datos', 'catalogo_fuentes.json'), 'utf8')).map((c) => c.id)) } = {}) {
  const delContrato = ecuaciones.contrato.filter((v) => v.dueno === 'M1' || v.dueno === 'M2');
  const ids = new Set(delContrato.map((v) => v.id));
  for (const id of ids) if (!VARIABLES[id]) throw new Error(`el contrato pide ${id} y la tabla de cobertura no la tiene`);
  for (const id of Object.keys(VARIABLES)) if (!ids.has(id)) throw new Error(`la tabla de cobertura trae ${id}, que el contrato ya no pide a M1 ni a M2`);
  const armar = (lista, tabla) => lista.map((v) => {
    const comps = tabla[v.id].map((c) => evaluarComponente(c, S, catalogo));
    return { id: v.id, dueno: v.dueno, variable: v.variable, unidad: v.unidad, estado: estadoVariable(comps), componentes: comps };
  });
  const m1m2 = armar(delContrato, VARIABLES);
  const otras = ecuaciones.contrato.filter((v) => ENTRADAS_DE_M2[v.id]);
  for (const id of Object.keys(ENTRADAS_DE_M2)) if (!otras.find((v) => v.id === id)) throw new Error(`entrada de M2 desconocida: ${id}`);
  const entradas = armar(otras, ENTRADAS_DE_M2);
  const cuenta = (xs) => xs.reduce((a, v) => ((a[v.estado] = (a[v.estado] ?? 0) + 1), a), {});
  const comps = m1m2.flatMap((v) => v.componentes);
  return {
    meta: {
      titulo: 'Cobertura de series para M1 y M2 en modo forzado', fecha: '2026-12-09', generado_por: 'tools/cobertura.js',
      ventana: VENTANA, criterio: 'años con valor de la serie principal (la definición que pide el contrato) dentro de la ventana de cada componente; los suplentes solo se anotan como «otra definición»',
      variables_m1: m1m2.filter((v) => v.dueno === 'M1').length, variables_m2: m1m2.filter((v) => v.dueno === 'M2').length,
      estados_por_variable: cuenta(m1m2), estados_por_componente: cuenta(comps),
    },
    variables: m1m2,
    entradas_de_m2_de_otros_motores: entradas,
  };
}

const ETIQUETA = { completa: 'completa', completa_salvo_2026: 'completa salvo 2026', parcial: 'parcial', sin_serie: 'sin serie', no_es_serie: 'no es serie', no_nacional: 'no es nacional', sin_dato_en_la_ventana: 'sin dato en la ventana' };

export function aMarkdown(cob) {
  const L = [];
  const m = cob.meta;
  L.push('# Cobertura de series para M1 y M2 en modo forzado', '');
  L.push(`> 9-dic-2026 · Lo genera \`tools/cobertura.js\` desde el contrato (\`datos/ecuaciones_motores.json\`) y \`datos/series_nacionales.json\`. No se edita a mano. Ventana: ${m.ventana[0]}-${m.ventana[1]} (el modo histórico de M1), salvo donde una variable no existe antes de cierta fecha.`, '');
  L.push(`**Cuenta.** ${m.variables_m1} variables de M1 y ${m.variables_m2} de M2 en el contrato. Por variable: ${Object.entries(m.estados_por_variable).map(([k, n]) => `${n} ${ETIQUETA[k]}`).join(', ')}. «Completa» es que toda la ventana tiene valor; «completa salvo 2026», que solo falta el año en curso, cuya cifra oficial aún no existe; «parcial», que falta algún año o algún componente; «sin serie», que no hay serie en \`datos/\` (el catálogo dice dónde buscarla, cuando lo dice); «no es serie» y «no es nacional», que la variable es una lista de eventos, una definición, un escenario o algo municipal, y no se mide en años.`, '');
  L.push('**Cómo leerlo.** Los años de 2026 casi nunca están: es diciembre de 2026 y las cifras oficiales llegan con un año o más de rezago. El estado y la falta son los de la serie principal, que es la definición que pide el contrato; si una serie suplente (otra definición u otra unidad) cubre un año que la principal no tiene, sale como «con otra definición» y no cuenta como cubierto.', '');
  const tabla = (vars, titulo) => {
    L.push(`## ${titulo}`, '', '| Variable del contrato | Componente | Estado | Años con dato | Falta |', '|---|---|---|---|---|');
    for (const v of vars) {
      v.componentes.forEach((c, i) => {
        const dato = c.estado === 'completa' || c.estado === 'completa_salvo_2026' || c.estado === 'parcial' || c.estado === 'sin_dato_en_la_ventana' ? (c.presentes || '—') : '—';
        const otra = c.solo_con_otra_definicion ? ` (con otra definición: ${c.solo_con_otra_definicion})` : '';
        const falta = c.estado === 'completa' ? '—' : (c.estado === 'parcial' || c.estado === 'completa_salvo_2026' || c.estado === 'sin_dato_en_la_ventana' ? `${c.faltan || '—'}${otra}` : (c.por ?? '').replace(/\|/g, '/'));
        const nota = c.nota ? ` (${c.nota})` : '';
        const serie = c.series ? ` · \`${c.series[0].id}\`${c.series.length > 1 ? ` y ${c.series.length - 1} más` : ''}` : '';
        const cat = c.en_el_catalogo ? ` Catálogo: ${c.en_el_catalogo.map((x) => `\`${x}\``).join(', ')}.` : '';
        L.push(`| ${i === 0 ? `\`${v.id}\` ${v.variable.slice(0, 60)}${v.variable.length > 60 ? '…' : ''}` : ''} | ${c.nombre}${serie}${nota} | ${ETIQUETA[c.estado]} | ${dato} | ${falta}${cat} |`);
      });
    }
    L.push('');
  };
  tabla(cob.variables.filter((v) => v.dueno === 'M1'), 'M1 · lo que el contrato le pide');
  tabla(cob.variables.filter((v) => v.dueno === 'M2'), 'M2 · lo que el contrato le pide');
  tabla(cob.entradas_de_m2_de_otros_motores, 'Apéndice · entradas de M2 que son de otros motores');
  return `${L.join('\n')}\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const cob = armarCobertura();
  writeFileSync(path.join(RAIZ, 'datos', 'cobertura_series.json'), `${JSON.stringify(cob, null, 1)}\n`, 'utf8');
  writeFileSync(path.join(RAIZ, 'docs', 'E0-cobertura-series.md'), aMarkdown(cob), 'utf8');
  console.log(JSON.stringify(cob.meta.estados_por_variable), JSON.stringify(cob.meta.estados_por_componente));
}
