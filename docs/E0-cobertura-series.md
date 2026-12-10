# Cobertura de series para M1 y M2 en modo forzado

> 9-dic-2026 · Lo genera `tools/cobertura.js` desde el contrato (`datos/ecuaciones_motores.json`) y `datos/series_nacionales.json`. No se edita a mano. Ventana: 1970-2026 (el modo histórico de M1), salvo donde una variable no existe antes de cierta fecha.

**Cuenta.** 41 variables de M1 y 21 de M2 en el contrato. Por variable: 4 completa salvo 2026, 3 completa, 19 no es serie, 4 no es nacional, 11 sin serie, 21 parcial. «Completa» es que toda la ventana tiene valor; «completa salvo 2026», que solo falta el año en curso, cuya cifra oficial aún no existe; «parcial», que falta algún año o algún componente; «sin serie», que no hay serie en `datos/` (el catálogo dice dónde buscarla, cuando lo dice); «no es serie» y «no es nacional», que la variable es una lista de eventos, una definición, un escenario o algo municipal, y no se mide en años.

**Cómo leerlo.** Los años de 2026 casi nunca están: es diciembre de 2026 y las cifras oficiales llegan con un año o más de rezago. El estado y la falta son los de la serie principal, que es la definición que pide el contrato; si una serie suplente (otra definición u otra unidad) cubre un año que la principal no tiene, sale como «con otra definición» y no cuenta como cubierto.

## M1 · lo que el contrato le pide

| Variable del contrato | Componente | Estado | Años con dato | Falta |
|---|---|---|---|---|
| `m1.precios` Precios reales de las materias primas, ln P (café, petróleo,… | café arábica, real (deflactado con el MUV) · `CAFE_ARABICA_REALMUV2000` y 1 más | completa salvo 2026 | 1970-2025 | 2026 (con otra definición: 2026) |
|  | petróleo (promedio Brent, Dubái y WTI), real · `PETROLEO_PROM_BM_REALMUV2000` y 1 más | completa salvo 2026 | 1970-2025 | 2026 (con otra definición: 2026) |
|  | carbón de Australia, real · `CARBON_AUSTRALIA_REALMUV2000` y 1 más | completa salvo 2026 | 1970-2025 | 2026 (con otra definición: 2026) |
|  | oro, real · `ORO_REALMUV2000` y 1 más | completa salvo 2026 | 1970-2025 | 2026 (con otra definición: 2026) |
| `m1.cafe_interno` Precio interno del café | precio interno del café por carga de 125 kg · `cafe_precio_interno_fnc_prom_anual` (el contrato lo pide en logaritmo de pesos constantes: la serie es nominal (pesos corrientes), hay que deflactarla con un IPC y tomar el logaritmo) | completa | 1970-2026 | — |
| `m1.ti` Términos de intercambio TI | términos de intercambio (cuentas nacionales) · `TOT_CUENTAS_NACIONALES_2000` y 2 más | completa salvo 2026 | 1970-2025 | 2026 |
| `m1.tasas_ext` Tasa de la Reserva Federal, Tesoro a 5 y 10 años, inflación … | tasa de los fondos federales · `EEUU_FEDFUNDS_PROM` | completa | 1970-2026 | — |
|  | Tesoro a 10 años · `EEUU_GS10_PROM` | completa | 1970-2026 | — |
|  | Tesoro a 5 años · `EEUU_GS5_PROM` | completa | 1970-2026 | — |
|  | inflación de EE. UU. (dic-dic) · `EEUU_INFLACION_DIC` y 1 más | completa salvo 2026 | 1970-2025 | 2026 (con otra definición: 2026) |
|  | MUV (índice de valor unitario de manufacturas) · `MUV_BM_2000` | completa salvo 2026 | 1970-2025 | 2026 |
| `m1.crisis_global` Régimen de crisis global G | régimen de crisis global G (0/1) | no es serie | — | se define por la lista de años de M1.3 (1982, 1998, 2009, 2020), no por una serie |
| `m1.exposicion` Exposiciones fijas por municipio E y precio por exposición x | exposición fija por municipio y precio por exposición | no es nacional | — | es municipal; entra con la base H4 de M4 |
| `m1.mercado_deuda_obs` EMBI (spread), calificaciones, VIX y tasas de los TES observ… | EMBI (spread) de Colombia · `embig_colombia_prom_anual_pb` y 1 más (promedio de los días del año (principal) y último día; el contrato no dice cuál de los dos) | completa | 1998-2026 | — |
|  | calificaciones soberanas · `calificacion_moodys_fin_de_anio_escala` y 4 más (juicio: el contrato dice «escala» sin fijarla; se codificó en 21 pasos (AAA = 21 … BBB− = 12, el último grado de inversión … D = 0), vigente el 31 de diciembre; la principal es Moody's) | completa | 1993-2026 | — |
|  | VIX · `EEUU_VIX_PROM` y 1 más | completa | 1990-2026 | — |
|  | tasas de los TES · `tes_pesos_10a_prom_anual` y 2 más (juicio: el contrato dice «tasas de los TES» sin plazo; se bajaron 1, 5 y 10 años en pesos (la de 10 es la principal) y quedan sin bajar los de UVR) | completa | 2003-2026 | — |
| `m1.enso` Fase, pico y categoría de El Niño y La Niña | ONI, media anual · `ONI_MEDIA_ANUAL` | completa | 1970-2026 | — |
|  | ONI, pico anual · `ONI_PICO_ANUAL` | completa | 1970-2026 | — |
|  | fase anual (+1/0/−1) · `ENSO_FASE_ANUAL` | completa | 1970-2026 | — |
| `m1.desastres` Desastres N, daño Δ y pérdidas de fondo | desastres (conteo y daño % del PIB) | no es serie | — | son eventos con magnitud: datos/choques_historicos.json; no hay serie anual de daño |
| `m1.emergencias_mun` Emergencias por municipio | emergencias por municipio | no es nacional | — | es municipal; sale de la UNGRD por municipio en M4 |
| `m1.pandemia` Pandemia Q, rigor de las medidas y tasa de ataque | rigor de las medidas (0-100) y tasa de ataque | sin serie | — | el perfil de 2020 está en choques_historicos.json; el índice de rigor no está como serie |
| `m1.dengue` Dengue | dengue, casos por 100.000 | sin serie | — | sin serie en datos/ |
| `m1.migracion_nac` Flujo y stock nacionales de migrantes venezolanos | flujo neto de migración (ONU) · `MIGRACION_NETA_ONU` | completa salvo 2026 | 1970-2025 | 2026 |
|  | venezolanos en Colombia (stock) · `VENEZOLANOS_EN_COLOMBIA_MIGCOL` y 1 más | parcial | 2015-2021, 2026 | 2022-2025 (con otra definición: 2022-2025) |
| `m1.migracion_enclave` Exposición fija por enclave s^V_m (participación de cada mun… | exposición fija por enclave | no es nacional | — | es municipal; viene del censo de 2018 |
| `m1.ayuda` Ayuda de EE. UU. A | ayuda de EE. UU., AOD neta (USD constantes de 2024, año calendario) · `AYUDA_EEUU_AOD_NETA_USD2024` (el contrato la pide en USD de 2025 y año fiscal: la unidad no coincide) | parcial | 1970-1992, 1994-2024 | 1993, 2025-2026 |
| `m1.aod` Ayuda oficial al desarrollo y cooperación | AOD total recibida · `AOD_TOTAL_RECIBIDA_USD` | parcial | 1970-2023 | 2024-2026 |
| `m1.certificacion` Certificación D y exención W | certificación D y exención W (0/1) | no es serie | — | son decisiones con fecha (eventos), no una serie anual |
| `m1.venezuela` Exportaciones al socio que se cierra X^V y cierre K | exportaciones al socio que se cierra (Venezuela) | sin serie | — | no hay serie bilateral en datos/ Catálogo: `wits-comercio-bilateral-colombia`. |
| `m1.multilateral` Financiamiento multilateral disponible B^max | financiamiento multilateral disponible B^max | no es serie | — | en modo histórico está «ausente» (no 0); solo existe en escenarios |
| `m1.desembolsos` Desembolsos observados del FMI, el Banco Mundial y el BID | desembolsos del Banco Mundial (BIRF) · `ids_desembolsos_birf_usd` (US$ corrientes, deuda externa pública y con garantía pública; el contrato los pide en millones de USD) | completa salvo 2026 | 1970-2025 | 2026 |
|  | desembolsos del BID · `ids_desembolsos_bid_usd` (US$ corrientes, deuda externa pública y con garantía pública; el contrato los pide en millones de USD) | completa salvo 2026 | 1970-2025 | 2026 |
|  | desembolsos del FMI · `ids_desembolsos_fmi_compras_usd` (US$ corrientes (el contrato los pide en millones de USD); son las compras al FMI, lo que Colombia giró: una línea de crédito sin giro no aparece; los ceros son del IDS) | completa salvo 2026 | 1970-2025 | 2026 |
| `m1.tec_cobertura` Llegada τ_k y cobertura municipal de cada tecnología, con la… | llegada y cobertura de celular, internet y banda ancha | sin serie | — | el WDI las trae (IT.CEL.SETS.P2 y otras) pero no se bajaron a datos/ Catálogo: `wdi-colombia-api`. |
| `m1.tec_adopcion` Adopción de las tecnologías de M1: U_{k,t} y U_{k,i,t} de la… | adopción de pagos digitales, internet satelital, gobierno digital e IA | sin serie | — | sin serie histórica en datos/; la cartera 2027-2040 es de escenarios Catálogo: `worldbank-findex-colombia`. |
| `m1.drones` Ataques con drones armados | ataques con drones armados | no es serie | — | en modo histórico vale 0; el flujo de ataques es de escenarios |
| `m1.coca_rendimiento` Rendimiento de la hoja de coca | rendimiento de la hoja de coca | sin serie | — | sin serie en datos/ Catálogo: `unodc-colombia-coca-survey-2013`. |
| `m1.saltos` Avance de los saltos técnicos w_k y epidemia de roya | saltos técnicos w_k y roya (0/1) | no es serie | — | son parámetros y eventos, no una serie anual |
| `m1.reglas` Reglas vigentes V y parámetros que fijan θ (registro ADICO),… | reglas vigentes V (registro ADICO) | no es serie | — | es un registro de reglas con fecha: reformas tributarias, leyes y fallos están como eventos en politica_gobernabilidad.json |
| `m1.ier` Índice de estabilidad de reglas | índice de estabilidad de reglas | sin serie | — | se deriva del registro de reglas; no hay serie |
| `m1.calendario` Calendario electoral y del plan | calendario electoral y del plan | no es serie | — | son fechas reales, no una serie |
| `m1.eventos` Eventos con fecha: acuerdos y procesos de paz, desmovilizaci… | eventos con fecha (paz, desmovilización, revelaciones, emergencias) | no es serie | — | son 223 eventos en datos/choques_historicos.json; su cobertura se audita aparte |
| `m1.eventos_ideas` Eventos de ideas y normas por agenda | eventos de ideas y normas por agenda | no es serie | — | son eventos con fecha (choques_historicos.json y M7) |
| `m1.produccion` Producción de petróleo y de café y exportaciones por product… | exportaciones de café (valor) · `cafe_exportaciones_valor_fnc_musd` | completa salvo 2026 | 1970-2025 | 2026 |
|  | exportaciones totales de bienes · `exportaciones_mercancias_banco_mundial_musd` y 1 más | completa salvo 2026 | 1970-2025 | 2026 |
|  | producción de café (sacos de 60 kg) · `cafe_produccion_fnc_miles_sacos` (miles de sacos de café verde equivalente, año calendario; 2026 no se publica porque el acumulado de los meses es parcial) | completa salvo 2026 | 1970-2025 | 2026 |
|  | producción de petróleo (barriles) | sin serie | — | no hay serie física en datos/; la fuente sería la ANH o el Ministerio de Minas y Energía y el catálogo no la trae como archivo bajable |
| `m1.remesas` Remesas y renta neta al exterior | remesas, % del PIB · `REMESAS_PIB` | completa salvo 2026 | 1970-2025 | 2026 |
|  | renta neta al exterior, % del PIB | sin serie | — | sin serie en datos/ |
| `m1.precios_coca_obs` Precios de la coca en finca y de la cocaína (solo modo histó… | precios de la coca en finca y de la cocaína | sin serie | — | sin serie en datos/ Catálogo: `unodc-colombia-coca-survey-2013`. |
| `m1.damnificados` Damnificados por departamento | damnificados por departamento | no es nacional | — | es por departamento |
| `m1.regularizacion` Regularización de migrantes (fracción con permiso) | regularización de migrantes (fracción con permiso) | sin serie | — | sin serie en datos/ Catálogo: `migracion-colombia-etpv-preregistro`. |
| `m1.decisiones` Decisiones de política observadas (tarifas, salario mínimo, … | salario mínimo nominal · `salario_minimo_mensual_nominal` | parcial | 1970, 1980, 1984-2026 | 1971-1979, 1981-1983 |
|  | tarifas, aportes, fiscalización, aspersión y erradicación | sin serie | — | solo existen como reglas con fecha (m1.reglas), no como serie |
| `m1.agenda` Agenda de reformas observada (tipo, recaudo pedido y fecha) | agenda de reformas observada | no es serie | — | son eventos con fecha (reformas_tributarias_1970_2026 y fichas) |
| `m1.contexto` Series de contexto: población del DANE y la ONU, WGI, V-Dem … | población total (WDI) · `SP.POP.TOTL` y 1 más | parcial | 1970-2024 | 2025-2026 |
|  | indicadores de gobernanza WGI (efectividad) · `GE.EST` | parcial | 1996, 1998, 2000, 2002-2024 | 1997, 1999, 2001, 2025-2026 |
|  | V-Dem (censura de internet) y presencia de terceros | sin serie | — | está en el catálogo, no en las series Catálogo: `vdem-v16-country-year-colombia`. |
| `m1.bitacora` Clase de cada choque, interruptores aplicados y bitácora de … | clase de cada choque y bitácora | no es serie | — | es una salida del propio M1, no un dato |
| `m1.series_zoom` Series trimestrales del modo series | series trimestrales del modo series (zoom) | no es serie | — | son trimestrales y mensuales de H7 (EMBIG, Tesoro, VIX); no son anuales |
| `m1.senda_climatica` Senda climática 2027-2040: multiplicador de la pérdida esper… | senda climática 2027-2040 | no es serie | — | es un escenario (χ_t = 1 en 1970-2026) |

## M2 · lo que el contrato le pide

| Variable del contrato | Componente | Estado | Años con dato | Falta |
|---|---|---|---|---|
| `m2.pib` PIB real, PIB por habitante y crecimiento | crecimiento del PIB real (%) · `pib_crec_dane_empalmado` y 1 más | completa salvo 2026 | 1970-2025 | 2026 |
|  | PIB por habitante (US$ de 2015) · `NY.GDP.PCAP.KD` y 1 más | parcial | 1970-2024 | 2025-2026 |
|  | nivel del PIB en pesos de 2015 · `pib_volumen2015_dane_empalmado` (miles de millones de pesos de 2015 (el contrato pide billones: dividir por 1.000); serie encadenada de volumen, empalme de la retropolación (hasta 2004) y la vigente; empieza en 1975) | parcial | 1975-2025 | 1970-1974, 2026 |
| `m2.tendencias` Crecimiento de tendencia del PIB y de la fuerza laboral, par… | crecimiento de tendencia del PIB y de la fuerza laboral | no es serie | — | se deriva del PIB (filtro) y de la población; no es dato |
| `m2.valor_agregado` Valor agregado nacional y por sector | valor agregado de agro (% del PIB) · `NV.AGR.TOTL.ZS` | parcial | 1970-2024 | 2025-2026 |
|  | valor agregado de manufactura (% del PIB) · `NV.IND.MANF.ZS` | parcial | 1970-2024 | 2025-2026 |
|  | valor agregado de minería e hidrocarburos (rama B) · `va_b_minas_volumen2015_dane_empalmado` (miles de millones de pesos de 2015 (el contrato pide billones constantes: dividir por 1.000); la rama B del DANE incluye petróleo, gas, carbón y minerales; empieza en 1975) | parcial | 1975-2025 | 1970-1974, 2026 |
|  | valor agregado de servicios | sin serie | — | qué ramas cuentan como servicios es un juicio de M2 y no se agruparon: las 12 ramas del DANE están en datos/ (va_*_volumen2015_dane_empalmado y va_*_corriente_dane_empalmado) Catálogo: `dane-cn-retropolacion-base-2015`, `ggdc-etd-2023`. |
| `m2.ingreso_pc` Ingreso por habitante, nacional y por departamento | ingreso por habitante nacional · `NY.GDP.PCAP.KD` y 1 más | parcial | 1970-2024 | 2025-2026 |
|  | ingreso por habitante por departamento | no es nacional | — | es por departamento (PIB departamental del DANE, 1980-2025, en el catálogo) |
| `m2.desempleo` Desempleo y participación laboral | desempleo (% de la fuerza de trabajo) · `desempleo_nacional_geih_dane` y 2 más (la serie del DANE empieza en 2001; antes solo hay la estimación de la OIT (otra definición)) | parcial | 2001-2025 | 1970-2000, 2026 (con otra definición: 1975-2000) |
|  | participación laboral | sin serie | — | sin serie en datos/ Catálogo: `dane-geih-anexos-mercado-laboral`. |
| `m2.inflacion` Inflación, su meta, la inflación esperada y el salario real | inflación (IPC dic-dic) · `inflacion_ipc_dic_dic` y 1 más | completa salvo 2026 | 1970-2025 | 2026 |
|  | salario real (aproximado por el salario mínimo real) · `salario_minimo_real_pesos_2025` (es el mínimo, no el salario medio) | parcial | 1970, 1980, 1984-2025 | 1971-1979, 1981-1983, 2026 |
|  | meta de inflación e inflación esperada | sin serie | — | sin serie en datos/ |
| `m2.pobreza` Pobreza, Gini e ingreso de los 20 grupos | pobreza monetaria (%) · `pobreza_monetaria_dane_vigente` y 3 más (cuatro fuentes con cortes metodológicos; la oficial empieza en 2002) | parcial | 2012-2025 | 1970-2011, 2026 (con otra definición: 1980, 1988-1989, 1991-1992, 1996, 1999-2005, 2008-2011) |
|  | Gini · `gini_pip_banco_mundial` y 3 más (1970-1978 solo el WIID, de baja calidad) | parcial | 1980, 1988-1989, 1991-1992, 1996, 1999-2005, 2008-2024 | 1970-1979, 1981-1987, 1990, 1993-1995, 1997-1998, 2006-2007, 2025-2026 (con otra definición: 1970, 1974, 1978, 2025) |
|  | ingreso de los 20 grupos de hogares | sin serie | — | sin serie en datos/ Catálogo: `f15-dane-pobreza-monetaria-ipm-microdatos`. |
| `m2.bajo_minimo` Ocupados con ingreso menor que el mínimo y carga legal | salario mínimo sobre la mediana de los asalariados · `salario_minimo_sobre_mediana_asalariados_ilo` | parcial | 2010, 2014, 2018-2019, 2021-2025 | 1970-2009, 2011-2013, 2015-2017, 2020, 2026 |
|  | ocupados con ingreso menor que el mínimo | sin serie | — | sale de los microdatos de la GEIH Catálogo: `dane-geih-microdatos`. |
| `m2.recaudo` Recaudo por impuesto y total; impuestos por grupo | ingresos tributarios del GNC (% del PIB) · `gnc_ingresos_tributarios_pib_compuesta` | completa salvo 2026 | 1970-2025 | 2026 |
|  | recaudo total de la DIAN · `recaudo_dian_total_dian` (millones de pesos corrientes; el contrato lo pide en % del PIB (dividir por el PIB corriente: pib_corriente_dane_base2015, que está en miles de millones); 2026 no se publica porque la cifra de la DIAN es de enero a octubre) | completa salvo 2026 | 1970-2025 | 2026 |
|  | recaudo del impuesto de renta y complementarios · `recaudo_dian_renta_y_complementarios` (millones de pesos corrientes; el contrato pide % del PIB) | completa salvo 2026 | 1970-2025 | 2026 |
|  | recaudo del IVA interno · `recaudo_dian_iva_interno` (millones de pesos corrientes; el IVA externo (sobre importaciones) es otra serie: recaudo_dian_iva_externo) | completa salvo 2026 | 1970-2025 | 2026 |
|  | impuestos por grupo y demás impuestos | sin serie | — | qué impuestos forman cada grupo es un juicio de M2; las 29 columnas del libro de la DIAN están en datos/ como recaudo_dian_* Catálogo: `f02-dian-recaudo-anual-por-impuesto-1970-2026`. |
| `m2.balance` Balance global y primario, intereses, ajuste flujo-saldo y u… | balance global del GNC (% del PIB) · `gnc_balance_global_pib_compuesta` | completa salvo 2026 | 1970-2025 | 2026 |
|  | balance primario del GNC (% del PIB) · `gnc_balance_primario_pib_compuesta` | completa salvo 2026 | 1970-2025 | 2026 |
|  | intereses del GNC (% del PIB) · `gnc_intereses_pib_compuesta` | completa salvo 2026 | 1970-2025 | 2026 |
|  | ajuste flujo-saldo y umbral de la regla fiscal | sin serie | — | sin serie en datos/ Catálogo: `f02-carf-informes-y-herramientas-regla-fiscal`. |
| `m2.deuda` Deuda bruta y neta, su composición, la tasa efectiva y la ta… | deuda bruta del GNC (% del PIB) · `gnc_deuda_bruta_pib_compuesta` y 1 más | completa salvo 2026 | 1970-2025 | 2026 |
|  | deuda neta, composición y tasa efectiva | sin serie | — | el saldo mensual desde 2001 está en el catálogo Catálogo: `f02-irc-deuda-gnc-historico-mensual`. |
|  | tasa interna de los TES · `tes_pesos_10a_prom_anual` y 2 más (juicio: el contrato no dice el plazo; se tomó el de 10 años como principal) | completa | 2003-2026 | — |
| `m2.rigidez` Rigidez y gasto rígido por componente, con su piso legal | rigidez del gasto del GNC · `rigidez_gasto_gnc_carf` y 1 más (solo desde 2000 (aproximada por el PTE) y 2019 (CARF)) | parcial | 2019-2025 | 1970-2018, 2026 (con otra definición: 2000, 2003, 2005, 2009, 2012-2013, 2015, 2017-2018) |
| `m2.presupuesto` Presupuesto aprobado para el año siguiente (envolvente y com… | presupuesto aprobado del año siguiente y deflactor | sin serie | — | sin serie en datos/ Catálogo: `mhcp-pte-transparencia-economica`. |
| `m2.clausula` Cláusula de escape activada y gasto de emergencia con fecha | cláusula de escape y gasto de emergencia con fecha | no es serie | — | son eventos (emergencias_economicas_declaradas en politica_gobernabilidad.json y el MFMP) |
| `m2.tipo_cambio` Tipo de cambio real y nominal (TRM) | tipo de cambio nominal (TRM) · `trm_prom_anual` y 2 más (la TRM empieza el 27-nov-1991; para 1970-1990 solo está la tasa oficial del WDI (PA.NUS.FCRF), que es otra definición; promedio anual (principal) y último día del año) | parcial | 1992-2026 | 1970-1991 (con otra definición: 1970-1991) |
|  | tipo de cambio real · `itcr_ipc_total_prom_anual` y 1 más (juicio: el contrato dice «índice» sin fijarlo; se tomó el ITCR del Banco de la República con ponderaciones del comercio total, según IPC (principal) o IPP; base 2010 = 100; empieza en diciembre de 1986) | parcial | 1987-2026 | 1970-1986 |
| `m2.ingreso_nacional` Ingreso nacional disponible y ganancia de intercambio | ajuste por términos de intercambio (% del PIB) · `TOT_AJUSTE_PIB` | parcial | 1970-2024 | 2025-2026 |
|  | ingreso nacional disponible | sin serie | — | sin serie en datos/ |
| `m2.participaciones` Participaciones sectoriales del valor agregado | participación del agro en el valor agregado · `NV.AGR.TOTL.ZS` | parcial | 1970-2024 | 2025-2026 |
|  | participación de la manufactura en el valor agregado · `NV.IND.MANF.ZS` | parcial | 1970-2024 | 2025-2026 |
|  | participación de servicios y de minería | sin serie | — | la participación es un cociente: el valor agregado de cada rama y el total del DANE están en datos/ (va_*_corriente_dane_empalmado y va_total_corriente_dane_empalmado) y no se calculó aquí Catálogo: `dane-cn-retropolacion-base-2015`. |
| `m2.estado` Estado del año (para las escalas de M8) | estado del año para las escalas de M8 | no es serie | — | es la historia del propio motor, no un dato |
| `m2.empleo_ia` Empleo expuesto a la IA generativa A^IA_t, desempleo atribui… | empleo expuesto a la IA | no es serie | — | en modo histórico vale 0 (F^IA = 0); es de escenarios |
| `m2.brecha_producto` Brecha del producto ŷ (la tendencia ḡ viaja con el PIB, m2.p… | brecha del producto ŷ | no es serie | — | se deriva del PIB con un filtro; hereda la cobertura de m2.pib |
| `m2.monetizacion` Monetización del déficit m (parte de la expansión de la base… | monetización del déficit (base monetaria) | sin serie | — | la base monetaria está en el Borrador 318, no en las series Catálogo: `f02-junguito-rincon-2004-series-fiscales-1899-2003`. |

## Apéndice · entradas de M2 que son de otros motores

| Variable del contrato | Componente | Estado | Años con dato | Falta |
|---|---|---|---|---|
| `m7.poblacion` Población por departamento, cohorte y área; urbanización; po… | población total · `SP.POP.TOTL` y 2 más | parcial | 1970-2024 | 2025-2026 |
| `m7.escolaridad` Escolaridad por cohorte, área y departamento | años de escolaridad (PWT) · `PWT_yr_sch` | parcial | 1970-2023 | 2024-2026 |
| `m7.migrantes` Migrantes venezolanos por departamento y edad | venezolanos en Colombia · `VENEZOLANOS_EN_COLOMBIA_MIGCOL` y 1 más | parcial | 2015-2021, 2026 | 2022-2025 (con otra definición: 2022-2025) |
| `m7.digital` Adopción de celular, internet y banda ancha; fracción que se… | celular, internet y banda ancha | sin serie | — | sin serie en datos/ Catálogo: `wdi-colombia-api`. |
| `m5.protesta` Intensidad de la protesta I | luchas sociales por año (CINEP) | sin serie | — | sin serie en datos/ Catálogo: `cinep-bdls-luchas-sociales`. |
| `m3.inversion_efectiva` Inversión pública efectiva I^ef, con su cota por la fuga | inversión pública efectiva y su fuga | sin serie | — | la fuga no se mide; solo hay razones de ejecución |
| `m3.caja` Gasto ejecutado en caja, rezago (reservas y cuentas por paga… | ejecución de la inversión del PGN (obligaciones sobre apropiación) · `ejecucion_inversion_pgn_obligacion_apropiacion_pte` (solo 2000-2018) | parcial | 2000-2018 | 1970-1999, 2019-2026 |
| `m6.evasion` Evasión del IVA y de la renta de sociedades | evasión del IVA y de la renta | sin serie | — | sin serie anual en datos/ Catálogo: `h1-dian-estudios-evasion-iva-renta`. |
| `m6.informalidad` Informalidad laboral y necesidad | informalidad laboral · `informalidad_ilo_nacional` y 2 más (empieza en 2001 o 2007 según la fuente) | parcial | 2007-2019, 2021-2025 | 1970-2006, 2020, 2026 (con otra definición: 2001-2006) |
| `m6.confianza` Confianza interpersonal T^p | confianza interpersonal (Latinobarómetro) · `lb_confianza_interpersonal` | parcial | 1996-1998, 2000-2011, 2013, 2015-2018, 2020, 2023-2024 | 1970-1995, 1999, 2012, 2014, 2019, 2021-2022, 2025-2026 |
| `m4.homicidios` Tasa de homicidios | tasa de homicidios por 100.000 · `homicidios_tasa_100mil_compuesta` y 1 más | parcial | 1972, 1974-1977, 1979, 1981, 1984-2025 | 1970-1971, 1973, 1978, 1980, 1982-1983, 2026 |
| `m4.coca` Coca: hectáreas, producción potencial y renta realizada | hectáreas de coca · `coca_hectareas_historica` y 1 más | parcial | 1994-2024 | 1970-1993, 2025-2026 |
| `m4.desplazamiento` Desplazamiento por municipio de origen | desplazamiento forzado (personas) · `desplazamiento_forzado_personas_ruv` | parcial | 1985-2025 | 1970-1984, 2026 |
| `m11.tasas` Tasa de política del Banco de la República i^pol, tasa de re… | tasa de política, DTF y tasas de captación y colocación | sin serie | — | sin serie en datos/ Catálogo: `h7-suameca-prime-tasa-externa-1987-2026`, `f16-banrep-series-estadisticas-historicas`. |
| `m11.cartera` Cartera sobre el PIB por tipo de entidad y total; brecha de … | cartera sobre el PIB por tipo de entidad | sin serie | — | sin serie en datos/ Catálogo: `f15-superfinanciera-inclusion-financiera-2021-2026`. |
| `m11.vivienda` Precio real de la vivienda (IPVU), razón préstamo-valor LTV … | precio de la vivienda (IPVU) y LTV | sin serie | — | sin serie en datos/ Catálogo: `escobar-et-al-2006-ipvu`. |
| `m11.rescates` Desembolsos de rescate 𝒟, recuperaciones ℛ y costo neto C^n… | desembolsos y costo neto de los rescates de FOGAFIN | sin serie | — | sin serie en datos/ Catálogo: `fogafin-2009-crisis-financiera-noventa`. |

