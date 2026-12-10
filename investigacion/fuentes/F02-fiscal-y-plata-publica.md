# F02 · Fuentes para los módulos «fiscal» y «estado» (la plata pública)

> Agente fuente-F02 · 5-dic-2026 · Catálogo: `datos/catalogo/F02.json` (49 entradas, formato del encargo; los ids llevan el prefijo `f02-`) · Muestras descargadas solo en `trabajo-local/fuentes/fuente-F02/`, nunca en el repo.

**Cómo se reparte con F03.** F03 («estado por dentro») ya cataloga SECOP, el IDF, el MDM, las ejecuciones territoriales de 1984-2012 del DNP, FUT/CUIPO en xlsx, Mapa de Inversiones, SIGEP, FURAG, SIRI, ITA e INTEGRA. No los repito. Esta nota cubre lo que F03 no tiene: **la hacienda nacional** (series fiscales largas, recaudo por impuesto, cadena del PGN, deuda y calificaciones), **la hacienda territorial desde los conjuntos de la Contraloría y el DNP en datos.gov.co**, y **las reglas escritas** (normas) con las que se contrastan las cifras. Los puntos de contacto con F03 se señalan con su id. No encontré archivos `datos/*.md` de la fase 1 (la carpeta `datos/` solo tenía dos JSON de alianzas y `catalogo/`); las fuentes de F01 (PIB y cuentas nacionales, necesarias para pasar pesos corrientes a % del PIB) y F13 (parámetros) se citan por id.

## 1. Qué existe

Colombia publica series fiscales largas, pero repartidas en cuatro tipos de fuente. Lo que hay, en seis bloques:

**A. Series fiscales largas del gobierno (1899-2024).** Junguito y Rincón (2004) reconstruyeron las series del gobierno central de 1899 a 2003 con metodología de operaciones efectivas de caja (OEC); el FMI las prolonga hasta 2024 en la base *Public Finances in Modern History* (ingresos, gasto, intereses, balance primario y deuda de 1905 a 2024, con API abierta). El Banco de la República tiene su propia base histórica del sector público desde 1923, pero su sitio bloquea a los clientes automáticos y **no pude abrirla** (la verificación tampoco; queda fuera de la columna vertebral hasta que se abra). Cuatro estudios fijan lo que esas series significan: Avella (2007, fechas de quiebre), Perez-Reyna y Osorio-Rodríguez (2016, regímenes de financiamiento del déficit), Rincón, Berthel y Gómez (2003, elasticidades) y Ricciulli, Bonet y Pérez (2023, series territoriales de 1923 a 2020).

**B. Recaudo.** La DIAN publica el recaudo de los tributos que administra **desde 1970**, por impuesto y año (mensual desde 2000, por seccional desde 2005). Es la serie de impuestos abierta que más atrás llega. No hay en datos abiertos una serie de evasión ni de gasto tributario (ver «Qué falta»).

**C. La cadena presupuestal del gobierno nacional.** El Portal de Transparencia Económica (PTE) del Ministerio de Hacienda tiene libros de Excel con la ejecución del PGN de 2000 a 2026 (apropiación, compromiso, obligación y pago por sector), el **rezago presupuestal** (reservas y cuentas por pagar), las **pérdidas de apropiación**, los decretos de aplazamiento y reducción de los años electorales, el detalle del SGP y las transferencias territoriales **desde 1986**. Con eso se mide lo que el modelo hoy no tiene: que un peso apropiado no es un peso ejecutado.

**D. Deuda y mercado.** El portal del inversionista de Hacienda (IRC) publica el histórico de calificaciones de las cinco agencias **desde 1993** (Moody's, S&P, Fitch, DBRS y R&I) y archivos mensuales del perfil de deuda del GNC. Reinhart y Rogoff dan los incumplimientos de la deuda externa desde 1826 (el último de Colombia termina en 1944; su libro de cálculo llega a 2012). FMI y Banco Mundial dan deuda y balance comparables, con **definiciones que no coinciden** (ver trampas). El spread soberano (EMBI) y los TES deberían estar en el SUAMECA del Banco de la República, pero no los pude localizar.

**E. Hacienda territorial en datos abiertos.** La Contraloría publica el CHIP de gastos 2008-2020 (26,5 millones de filas, con apropiación inicial y definitiva, compromiso, obligación y pago), el CUIPO 2023-2026 de ingresos y gastos (con proyecto, política pública y tercero), la certificación de la Ley 617 (2011-2020) y el Registro de Deuda Pública. El DNP publica la ejecución financiera de proyectos y las regalías liquidadas por municipio (2012-2021). Hay un **hueco 2021-2022** entre el CHIP y el CUIPO en datos.gov.co.

**F. Reglas escritas y transparencia.** El libro del PTE sobre el proceso presupuestal describe la cadena plan → presupuesto → obligación → pago; las normas (Constitución, Estatuto Orgánico, leyes de SGP, disciplina fiscal territorial, regla fiscal, regalías y contratación) están en la Secretaría del Senado con notas de vigencia. Como validación externa de la transparencia presupuestal están la Open Budget Survey (2006-2023) y el Índice de Percepción de la Corrupción de Transparencia Internacional.

## 2. Columna vertebral del módulo

Las seis fuentes que más alimentan, en orden de uso:

1. **Serie fiscal larga del gobierno: Junguito y Rincón (2004) + FMI FPP (1905-2024)** (`junguito-rincon-2004-series-fiscales-1899-2003`, `fmi-public-finances-modern-history-colombia`). Da ingresos, gasto, intereses, balance primario y deuda en % del PIB para calibrar cada época y validar los regímenes. El banco de la serie oficial (`banrep-series-historicas-sector-publico`) queda pendiente de abrir.
2. **DIAN, recaudo por impuesto desde 1970** (`dian-recaudo-anual-por-impuesto-1970-2026`, con la mensual y la de seccionales). Da la composición del recaudo, el efecto de cada reforma tributaria y el calendario de impuestos nuevos.
3. **PTE: la cadena presupuestal del PGN, 2000-2026** (`pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes`, `pte-rezago-presupuestal-pgn-2000-2025`, `pte-perdidas-de-apropiacion-y-ajustes-electorales-pgn-2000-2025`, `pte-sgp-y-transferencias-territoriales-1986-2026`). Calibra `ejecucion`, `rigidez` y la política de aplazamientos en año electoral.
4. **Deuda y mercado: calificaciones desde 1993 y regímenes de financiamiento** (`irc-calificacion-credito-historica-1993-2026`, `reinhart-rogoff-incumplimiento-externo-colombia`, `perez-reyna-osorio-2016-historia-fiscal-y-monetaria-1963-2012`, `fmi-gdd-deuda-gobierno-central-colombia-1950-2023`). Es la entrada y la validación del mercado de deuda soberana del modelo (el precipicio del grado de inversión).
5. **Hacienda territorial: CHIP 2008-2020, CUIPO 2023-2026, ICLD (Ley 617) y deuda pública registrada** (`cgr-chip-presupuesto-gastos-historico-2008-2020`, `cgr-cuipo-ejecucion-gastos-2023-2026`, `cgr-cuipo-ejecucion-ingresos-2023-2026`, `cgr-icld-ley-617-2011-2020`, `cgr-registro-deuda-publica`). Con las ejecuciones de 1984-2012 de F03 forma la serie municipal de gasto. Calibra `capacidadTerritorial` y la rigidez territorial.
6. **Reglas escritas** (`pte-libro-aspectos-generales-proceso-presupuestal-2023` y los registros `marco-*`). No son datos sino la estructura: qué regla fija cada tope, cuándo cambió y qué artículo la crea.

## 3. Tabla de fuentes

Calidad: alta, media o baja según oficialidad, cobertura y problemas de método. «Uso» son los usos del encargo. «Solo página» y «pendiente» indican que no pude descargar los datos (el detalle está en `verificado.como` de cada entrada).

| Fuente (id) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Junguito y Rincón (2004), series fiscales del gobierno (`junguito-rincon-2004-series-fiscales-1899-2003`) | nacional-anual, 1899-2003 | abierto, pdf | calibracion, validacion, estructura | alta |
| Rincón, Berthel y Gómez (2003), balance estructural y elasticidades (`rincon-berthel-gomez-2003-balance-fiscal-estructural`) | nacional-anual, 1980-2002 | abierto, pdf | parametro, validacion | alta |
| Avella (2007), hechos y quiebres desde 1923 (`avella-2007-hechos-finanzas-publicas-desde-1923`) | nacional-anual, 1923-2003 | abierto, pdf | validacion, estructura | media |
| Perez-Reyna y Osorio-Rodríguez (2016), historia fiscal y monetaria (`perez-reyna-osorio-2016-historia-fiscal-y-monetaria-1963-2012`) | nacional-anual, 1963-2012 | abierto, pdf | validacion, estructura | media |
| Ricciulli, Bonet y Pérez (2023), cien años de finanzas territoriales (`ricciulli-bonet-perez-2023-finanzas-territoriales-1923-2020`) | nivel de gobierno-anual (municipios, departamentos, nación), 1923-2020 | abierto, pdf (CC BY-NC-SA 4.0); series solo en figuras | calibracion, validacion, estructura | media |
| Rojas, balance de los estudios de historia fiscal (`rojas-balance-estudios-historia-fiscal-siglo-xx`) | documento (balance de literatura, 2018), 1970-2018 | solo página (el pdf devuelve 403) | estructura | media |
| Banco de la República, series históricas del sector público (`banrep-series-historicas-sector-publico`) | nacional-anual, 1923-2024 | abierto, xlsx; **pendiente de verificar** | calibracion, entrada, validacion | alta |
| FMI, Public Finances in Modern History (FPP) (`fmi-public-finances-modern-history-colombia`) | nacional-anual, 1905-2024 | abierto, json | calibracion, validacion, entrada | media |
| FMI, WEO: balance y deuda del gobierno general (`fmi-weo-colombia-balance-y-deuda-gobierno-general`) | nacional-anual, 1982-2031 | abierto, json | entrada, validacion | alta |
| FMI, Global Debt Database: deuda del gobierno central (`fmi-gdd-deuda-gobierno-central-colombia-1950-2023`) | nacional-anual, 1950-2023 | abierto, json | calibracion, validacion | media |
| Banco Mundial, WDI: finanzas del gobierno central (`bm-wdi-finanzas-gobierno-central-colombia`) | nacional-anual, 1998-2024 | abierto, json | validacion, entrada | media |
| DIAN, recaudo anual por impuesto (`dian-recaudo-anual-por-impuesto-1970-2026`) | nacional-anual, 1970-2026 | abierto, xlsx | calibracion, entrada, validacion | alta |
| DIAN, recaudo mensual por impuesto (`dian-recaudo-mensual-por-impuesto-2000-2026`) | nacional-mensual, 2000-2026 | abierto, xlsx | calibracion, validacion | alta |
| DIAN, recaudo bruto por seccional (`dian-recaudo-bruto-por-seccional-2005-2026`) | seccional DIAN-anual, 2005-2026 | abierto, xlsx | calibracion, validacion | media |
| PTE, ejecución del PGN 2000-2026 (`pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes`) | sector-anual, 2000-2026 | abierto, xlsx | calibracion, validacion, entrada | alta |
| PTE, rezago presupuestal del PGN (`pte-rezago-presupuestal-pgn-2000-2025`) | sector-anual, 2000-2025 | abierto, xlsx | calibracion, validacion, parametro | alta |
| PTE, pérdidas de apropiación y ajustes de año electoral (`pte-perdidas-de-apropiacion-y-ajustes-electorales-pgn-2000-2025`) | sector-anual, 2000-2025 | abierto, xlsx | calibracion, validacion, parametro | alta |
| PTE, SGP y transferencias territoriales (`pte-sgp-y-transferencias-territoriales-1986-2026`) | nacional-anual, 1986-2026 | abierto, xlsx | calibracion, entrada, estructura | alta |
| PTE, gasto social del PGN (`pte-gasto-social-2000-2027`) | nacional-anual, 2000-2027 | abierto, xlsx | calibracion, validacion | alta |
| PTE, libro del proceso presupuestal (`pte-libro-aspectos-generales-proceso-presupuestal-2023`) | documento, edición 2023 | abierto, pdf | estructura | alta |
| IRC, deuda del GNC (histórico mensual) (`irc-deuda-gnc-historico-mensual`) | nacional-mensual, jun-2001 a oct-2026 | abierto, xls | calibracion, validacion | media |
| IRC, calificaciones de crédito 1993-2026 (`irc-calificacion-credito-historica-1993-2026`) | evento (cambio de calificación por agencia), 1993-2026 | abierto, pdf | entrada, calibracion, validacion | alta |
| MinHacienda, ingresos del PGN por vigencia (`minhacienda-ingresos-pgn-por-vigencia`) | rubro-mensual, 2019-2026 | abierto, json | calibracion, validacion | alta |
| MinHacienda, ingresos desagregados por entidad (`minhacienda-ingresos-desagregados-por-vigencia`) | entidad-concepto-mensual, 2019-2026 | abierto, json | calibracion | alta |
| MinHacienda, MFMP, Plan Financiero y cierres fiscales (`minhacienda-mfmp-plan-financiero-cierres-fiscales`) | nacional-anual, 2003-2026 | abierto, pdf; **pendiente de verificar** | entrada, parametro, validacion | alta |
| CARF, informes y herramientas (`carf-informes-y-herramientas-regla-fiscal`) | documento, 2022-2026 | abierto, pdf; solo página | estructura, validacion, entrada | alta |
| Reinhart y Rogoff, incumplimientos de deuda externa (`reinhart-rogoff-incumplimiento-externo-colombia`) | episodio de incumplimiento (país), 1826-2012 | abierto, xlsx | validacion, parametro | alta |
| SUAMECA (EMBI y TES por localizar) (`suameca-banrep-portal-series-economicas`) | nacional-diario y mensual, sin rango verificado | abierto, api; **pendiente de verificar** | entrada, calibracion, validacion | alta |
| CGR-CHIP, gastos territoriales 2008-2020 (`cgr-chip-presupuesto-gastos-historico-2008-2020`) | municipio-trimestral, 2008-2020 | abierto, json | calibracion, validacion | media |
| CGR-CUIPO, ejecución de gastos (`cgr-cuipo-ejecucion-gastos-2023-2026`) | entidad-periodo-cuenta, 2023-2026 | abierto, json | calibracion, validacion | media |
| CGR-CUIPO, ejecución de ingresos (`cgr-cuipo-ejecucion-ingresos-2023-2026`) | entidad-periodo-cuenta, 2023-2026 | abierto, json | calibracion | media |
| CGR, ICLD y Ley 617 (`cgr-icld-ley-617-2011-2020`) | municipio-anual, 2011-2020 | abierto, json | calibracion, validacion, parametro | alta |
| CGR, Registro de Deuda Pública (`cgr-registro-deuda-publica`) | contrato de crédito-cierre contable, 1944-2020 | abierto, json | calibracion, validacion | media |
| DNP, ejecución financiera de proyectos (`dnp-mapa-inversiones-ejecucion-financiera-proyectos`) | proyecto-vigencia, 2008-2026 | abierto, json | calibracion, validacion | media |
| DNP, regalías liquidadas por municipio (`dnp-liquidacion-regalias-municipal-2012-2021`) | municipio-recurso-periodo, 2012-2021 | abierto, json | calibracion, entrada | media |
| MinHacienda, ejecución del SGR 2025-2026 (`minhacienda-sgr-ejecucion-presupuestal-2025-2026`) | entidad territorial-fondo, 2025-2026 | abierto, json | calibracion | media |
| CGR, ingresos del SGR 2016-2018 (`cgr-sgr-ingresos-historico-2016-2018`) | municipio-trimestral, 2016-2018 | abierto, json | calibracion | media |
| CEDE, panel municipal y finanzas del DNP (`cede-catalogo-finanzas-territoriales-y-panel-municipal`) | municipio-anual, 1993-2023 | solicitud, dta; solo página | calibracion, validacion | media |
| IBP, Open Budget Survey (`ibp-open-budget-survey-colombia-2006-2023`) | nacional (encuesta periódica), 2006-2023 | abierto, pdf; solo página | validacion, entrada | alta |
| Transparencia Internacional, IPC (`transparencia-internacional-ipc-historico`) | nacional-anual, 2012-2025 | abierto, xlsx | validacion, entrada | media |
| UNU-WIDER, Government Revenue Dataset (`wider-grd-government-revenue-dataset`) | nacional-anual, hasta 2025 | registro gratuito, xlsx; requiere formulario | validacion, entrada | alta |
| CIAT Data (`ciat-data-portal-tributario`) | nacional-anual, hasta 2026 | abierto, xlsx; solo página | validacion, parametro | alta |
| Constitución de 1991, hacienda pública (`marco-constitucion-1991-hacienda-publica`) | documento (norma), norma vigente | abierto, html | estructura | alta |
| Estatuto Orgánico del Presupuesto y Ley 152 (`marco-estatuto-organico-presupuesto-y-ley-planeacion`) | documento (norma), norma vigente | abierto, html | estructura | alta |
| Leyes 60/1993, 715/2001 y 1176/2007 (SGP) (`marco-transferencias-territoriales-sgp`) | documento (norma), norma vigente | abierto, html | estructura | alta |
| Leyes 358/1997, 617/2000 y 819/2003 (`marco-disciplina-fiscal-territorial`) | documento (norma), norma vigente | abierto, html | estructura | alta |
| Regla fiscal (A.L. 03/2011, Leyes 1473 y 2155; la creación del comité por la Ley 2155 no se confirmó en el texto del Senado) (`marco-regla-fiscal-y-comite-autonomo`) | documento (norma), norma vigente | abierto, html | estructura | alta |
| Regalías (Ley 141/1994, A.L. 05/2011, Ley 1530/2012) (`marco-regalias-fondo-nacional-y-sgr`) | documento (norma), norma vigente | abierto, html | estructura | alta |
| Leyes 80/1993, 1150/2007 y 1474/2011 (`marco-contratacion-y-anticorrupcion`) | documento (norma), norma vigente | abierto, html | estructura | alta |

## 4. Cifras ancla medidas por mí

No son de un estudio: las leí o las calculé sobre los archivos y APIs el 5-dic-2026. Sirven para saber en qué escala debe quedar el modelo.

| Magnitud | Valor | Fuente (id) |
|---|---|---|
| Ingresos del gobierno, % del PIB | 9,3 (1970); 8,7 (1990); 12,3 (1999); **23,6 (2000)**; 28,4 (2024). El salto de 1999 a 2000 es un corte de cobertura (de gobierno central a gobierno general), no un cambio fiscal | `fmi-public-finances-modern-history-colombia` |
| Gasto del gobierno, % del PIB | 10,0 (1970); 9,4 (1990); 19,3 (1999); **26,6 (2000)**; 34,6 (2024). Mismo corte | `fmi-public-finances-modern-history-colombia` |
| Deuda bruta, % del PIB | FPP: 16,7 (1970); 8,0 (1980); 16,7 (1990); 38,0 (2000); 65,3 (2020); 61,2 (2024). GDD, gobierno central: 14,4; 7,3; 16,6; 26,4; 52,4; 43,9 (2023). Banco Mundial, 2024: 71,2 | `fmi-public-finances-modern-history-colombia`, `fmi-gdd-deuda-gobierno-central-colombia-1950-2023`, `bm-wdi-finanzas-gobierno-central-colombia` |
| Balance primario, % del PIB | -0,2 (1970); 0,3 (1990); 0,8 (2000); 3,3 (2005); -4,2 (2020); -1,9 (2024) | `fmi-public-finances-modern-history-colombia` |
| Composición del recaudo interno (DIAN) | Renta 78,8 % e IVA 13,2 % en 1970 (en 1970-1974 la columna «IVA» es el impuesto sobre las ventas; el IVA se ve desde 1975); renta 56,0 % e IVA 30,9 % en 2025 (calculado sobre la actividad interna) | `dian-recaudo-anual-por-impuesto-1970-2026` |
| Estructura de las apropiaciones del PGN | Inversión: 15,1 % (2000), 12,5 % (2003), 23,1 % (2013), 19,1 % (2024), 15,3 % (2026*). Funcionamiento: 52,2 % (2000), 68,5 % (2020), 66,9 % (2026*). Servicio de la deuda: 32,7 % (2000), 38,1 % (2003), 17,3 % (2020), 17,8 % (2026*). Lo que no es inversión es entre 77 % y 88 % del total en todos los años | `pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes` |
| Rezago presupuestal sobre el presupuesto total del PGN | 10,3 % (2000); 5,2 % (2007); 11,3 % (2012); 7,9 % (2017) | `pte-rezago-presupuestal-pgn-2000-2025` |
| Contratos con fecha de firma, SECOP Integrado | 113.522 (2008); 473.286 (2012); 1.547.017 (2018); 2.178.771 (2025). Antes de 2011 el registro es ralo | F03: `secop-integrado` (conteo propio) |
| Transparencia presupuestal, Open Budget Survey | 58 (2012); 57 (2015); 50 (2017); 47 (2019); 50 (2021); 50 (2023). Participación 20 y supervisión 70 en 2023 | `ibp-open-budget-survey-colombia-2006-2023` |
| Índice de Percepción de la Corrupción, 2025 | 37 de 100, puesto 99 de 182 | `transparencia-internacional-ipc-historico` |
| Calificación vigente | Moody's Baa3 (pasó de Baa2 el 26-jun-2025); S&P BB- (8-abr-2026); Fitch BB (16-dic-2025); DBRS BB (High); R&I BBB | `irc-calificacion-credito-historica-1993-2026` |
| Desempeño fiscal municipal 2025 (DNP) | Promedio 57,25 (55,86 en 2024); 706 de 1.103 municipios (64,0 %) en riesgo o deterioro. Metodología vigente desde 2021 | Noticia del DNP (WebFetch); F03: `dnp-idf-desempeno-fiscal` |
| Incumplimientos de la deuda externa | Años con incumplimiento: 1826-1845, 1850-1861, 1873, 1880-1896, 1900-1904 y 1932-1944 (huecos 1846-1849 y 1897-1899); ninguno de 1945 a 2014 | `reinhart-rogoff-incumplimiento-externo-colombia` |

## 5. Cómo se usaría cada fuente clave

Mapa a los mecanismos del encargo (`ejecucion`, `fuga`, `rigidez`, `capacidadTerritorial`, `ahorroBonanza`, `estabilidadReglas`) y a los parámetros del modelo (`P.initialDebtGDP`, `P.targetRevenue`, `P.inflexibleSpending`). Entre paréntesis, la clase de uso. Lo que `docs/ARQUITECTURA-MOTOR.md` pide a M2 (fisco por identidad: recaudo = tasa × base × (1 − evasión); gasto rígido por componente: pensiones, SGP, intereses, rentas atadas y mandatos de la Corte; reacción fiscal de Bohn) y a M3 (rezagos observados entre compromiso, obligación y pago; piso legal de gasto rígido) se cubre así: recaudo, ejecución, rezago, SGP e intereses tienen serie (secciones 5.1 a 5.3); evasión, pensiones y mandatos de la Corte, no (sección 6).

### 5.1 Serie fiscal larga (Junguito y Rincón, FMI FPP)
- **Calibración por época.** El modelo hoy calibra un solo año moderno (deuda 55 %, recaudo 22,5 % del PIB). Con estas series se puede sembrar cada época con su propio punto de partida: ingresos de 9 % del PIB y deuda de 17 % en 1970 y 1990, contra 28 % y 61 % en 2024. El corte de cobertura de 2000 obliga a calibrar 1905-1999 y 2000-2024 por separado, o a empalmar con la serie del gobierno central.
- **Validación fuera de muestra.** Hay tres patrones que el modelo debe reproducir cuando se le abra la historia: los regímenes de financiamiento del déficit (deuda externa 1963-1975, emisión 1976-1991, deuda interna desde 1991; Perez-Reyna y Osorio-Rodríguez 2016), los quiebres de la tasa media de impuestos (1983), la deuda interna (1981) y el gasto (1943) (Avella 2007), y la ausencia de episodios de incumplimiento externo después de 1944 (Reinhart y Rogoff, cuyo libro de cálculo llega a 2012 y marca 0 hasta 2014; Perez-Reyna y Osorio-Rodríguez lo confirman hasta 2012). Este último punto es importante para el laboratorio: la «tasa de países quebrados» del Monte Carlo no tiene equivalente observado en Colombia en esos 60 a 70 años, lo que obliga a decidir si el modelo representa a Colombia o a un país latinoamericano promedio.
- **Función de reacción fiscal (Bohn 1998).** La serie trae el balance primario (1906-2024, con huecos) y la deuda (1905-2024) en % del PIB, que es lo que pide la estimación del coeficiente de reacción del balance primario a la deuda. Estimarlo por separado para 1906-1999 (gobierno central) y 2000-2024 (gobierno general), por el corte de cobertura; el coeficiente es una propuesta de uso, no un valor que yo haya estimado.
- **Parámetro.** Elasticidad de los ingresos tributarios al PIB de unos 0,8 a mediados de los ochenta y por encima de 1 a finales de los noventa (Rincón, Berthel y Gómez 2003, Gráfica 4); 1,77 en el estimador Box-Cox no restringido; participación de las transferencias en los ingresos corrientes de 0,22 en 1980. La elasticidad es la sensibilidad automática del recaudo al ciclo.

### 5.2 DIAN, recaudo por impuesto
- **Calibración.** El peso de la renta en el recaudo interno baja de 78,8 % a 56,0 % de 1970 a 2025 y el del IVA sube de 13,2 % a 30,9 %: la mezcla tributaria que el modelo debe reproducir al abrir la historia, junto con `corpTax` y `vat`.
- **Entrada.** El recaudo por impuesto de cada reforma (GMF, CREE, riqueza, régimen simple, carbono, impuestos saludables) como trayectoria exógena de política tributaria en las corridas históricas.
- **Validación.** Pasar de pesos corrientes a % del PIB con el PIB nominal del DANE (F01) y confirmar que el modelo reproduce la respuesta del recaudo a las alzas de tasa, no solo el nivel.
- **Trampa.** La serie es de lo que administra la DIAN: sin parafiscales ni seguridad social (los estudios de parafiscales están en F13). Mide recaudo, no evasión.

### 5.3 PTE, cadena presupuestal del PGN
- **`ejecucion`.** La cadena apropiación → compromiso → obligación → pago por sector y fuente, 26 años, da los tramos de pérdida; el rezago presupuestal (reservas y cuentas por pagar) vale entre 5,2 % y 11,3 % del presupuesto en 2000-2017; las pérdidas de apropiación son lo que nunca se ejecuta. F03 mide la foto de la ejecución de 2026 por entidad (87,1 % de compromisos, 78,5 % de obligaciones, 78,3 % de pagos); estas series dan el historial por sector.
- **`rigidez`.** Funcionamiento más servicio de la deuda suman entre 77 % y 88 % de las apropiaciones del PGN en todos los años desde 2000, y la inversión fluctúa entre 12,5 % y 23,1 %. El parámetro de rigidez del modelo (`P.inflexibleSpending`, 2,3 % fijo según el diagnóstico) está por muy debajo de esta cifra, aunque no se especifica si es del PIB o del gasto; hay que decidir qué rubros del funcionamiento (pensiones, SGP, nómina) son realmente inflexibles y calibrar con el detalle de transferencias.
- **Entrada.** Los decretos de aplazamiento y reducción de los años electorales (por ejemplo el Decreto 325 de 2010, de unos 5,8 billones de pesos corrientes, y el 2461 de 2014, de unos 6,2 billones) como choques de recorte con fecha, para validar que el modelo recorta en el año después de las elecciones. El monto de la hoja se asume en pesos corrientes del año del decreto.
- **Estructura.** Las transferencias territoriales desde 1986 (situado fiscal, participación en el IVA y en los ingresos corrientes, SGP desde 2002) dibujan la secuencia de reglas 1986 → 1993 → 2001 → 2007; el modelo puede cambiar de régimen en esas fechas.

### 5.4 Deuda, calificaciones y mercado
- **Entrada.** Las fechas de cambio de calificación fijan el calendario del precipicio del grado de inversión. Moody's: grado de inversión (Baa3) el 19-sep-1995, perdido (Ba2) el 11-ago-1999, recuperado (Baa3) el 31-may-2011, Baa2 desde el **28-jul-2014** (el 8-jul-2013 solo cambió la perspectiva a positiva; la versión anterior de esta nota decía Baa2 desde el 8-jul-2013, error corregido en la verificación) y de nuevo Baa3 el 26-jun-2025. S&P: perdido (BB+) el 21-sep-1999, recuperado (BBB-) el 16-mar-2011, perdido otra vez el 19-may-2021. Fitch: perdido (BB+) el 17-mar-2000, recuperado (BBB-) el 22-jun-2011, perdido el 1-jul-2021. Las fechas de las cinco agencias se leen bien con `pdftotext -table`; el PDF de agosto de 2026 está desactualizado en los renglones recientes y hay que completarlo con la tabla de la página (S&P BB- 8-abr-2026, Fitch BB 16-dic-2025, R&I BBB 21-oct-2024).
- **Calibración.** Con el EMBI y los TES (pendientes) se calibra el spread de equilibrio por calificación; con la deuda del GNC por instrumento (IRC, histórico mensual) se calibran los plazos y el reparto entre prestamistas locales y globales.
- **Validación.** Ningún incumplimiento externo desde 1944 y el financiamiento con deuda interna desde 1991 son los hechos que debe reproducir el módulo de deuda en la historia.
- **Trampa.** Tres definiciones de deuda del FMI y una del Banco Mundial difieren hasta 10 puntos del PIB (61 % contra 71 % en 2024): el modelo debe fijar una sola (deuda bruta del GNC) y documentarla.

### 5.5 Hacienda territorial (Contraloría y DNP en datos.gov.co)
- **`capacidadTerritorial`.** El CHIP 2008-2020 y el CUIPO 2023-2026 dan, por entidad y cuenta, la cadena apropiación-compromiso-obligación-pago territorial: la proporción ejecutada por tipo de entidad es el parámetro de capacidad, que F03 cruza con el IDF y el MDM.
- **`rigidez` territorial y reglas.** La certificación de la Ley 617 da el cumplimiento del tope de gasto de funcionamiento por categoría de municipio; el CUIPO de ingresos marca las rentas con destinación específica. La Ley 617 y la 358 se pueden codificar tal cual.
- **`ahorroBonanza`.** Las regalías liquidadas por municipio y recurso (2012-2021) y el reparto del SGR separan lo que recibe el productor de lo que se ahorra y reparte.
- **Trampa.** El CHIP y el CUIPO son autorreporte de las entidades; el Registro de Deuda Pública y el presupuesto de ingresos del SGR histórico tienen conteos que parecen cortados (100.000 filas exactas).

### 5.6 Reglas escritas
- **`estabilidadReglas`.** Los cambios de norma (Ley 60/1993, A.L. 01/2001, Ley 715/2001, A.L. 04/2007, A.L. 03 y 05/2011, Ley 1530/2012, Ley 2155/2021) dan la fecha en que cada regla cambió, para medir cuánto se mueve el marco y su efecto sobre el costo de capital.
- **Estructura.** El libro del PTE (cap. 2 y 3) define la cadena presupuestal, el MFMP y la regla fiscal; es la fuente para modelar vigencias futuras, reservas y el ancla de deuda.

## 6. Qué falta

- **Banco de la República y Ministerio de Hacienda bloquean a los clientes automáticos.** Son las dos fuentes oficiales más ricas (series históricas del sector público desde 1923; MFMP, Plan Financiero y cierres fiscales). Sus URL salieron de resultados de búsqueda y de la página de Cifras Presupuestales del PTE, y no las pude abrir ni descargar. Están marcadas como `pendiente`. Hay que abrirlas desde un navegador o pedirlas al Banco y a Hacienda. No intenté eludir el bloqueo.
- **Gasto tributario y estimaciones de evasión de renta e IVA.** No localicé ninguna fuente abierta. Debe estar en el MFMP (pendiente) y en estudios de CEPAL y CIAT que no pude verificar. La Comisión de Expertos en Beneficios Tributarios (2021) tampoco la pude abrir.
- **EMBI Colombia, TES y su historia.** Deben estar en el SUAMECA; no pude localizar los códigos de serie.
- **Ejecución del PGN por entidad antes de 2026.** Los libros del PTE son por sector, y la ejecución por entidad es una sola foto (F03: `mhcp-pgn-ejecucion-presupuestal`). La ejecución por entidad de 1970 a 1999 solo existe en los Informes Financieros de la Contraloría, no digitalizados que yo sepa.
- **Finanzas municipales antes de 1984 y entre 1970 y 1993 en general.** El catálogo del CEDE ofrece un panel municipal desde 1993 que no menciona finanzas, y las ejecuciones del DNP (F03) empiezan en 1984. La serie centenaria de Ricciulli y coautores existe y su PDF es abierto, pero las series están solo en figuras (las tablas A1-A4 del anexo son listas de fuentes): hay que digitalizar las figuras o pedir los datos a los autores.
- **Hueco 2021-2022 en datos.gov.co** entre el CHIP (hasta 2020) y el CUIPO (desde 2023).
- **Medida directa de la fuga.** Sigue sin existir. Lo más cercano en esta nota es la transparencia presupuestal (OBS) y la percepción (IPC): no miden desvío.
- **Funcionarios antes de 2018, nómina estatal y pensiones.** Sin serie abierta; el pasivo pensional está en el MFMP (pendiente).
- **Mandatos de la Corte con efecto fiscal y pensiones.** Sin serie: las sentencias que ordenan gasto (salud, desplazados, pensiones) no están en ninguna fuente de esta nota, y el pasivo pensional está en el MFMP (pendiente).
- **Multiplicadores fiscales.** No encontré ningún estudio con el multiplicador del gasto o del impuesto para Colombia; solo la elasticidad del recaudo (Rincón y coautores 2003). Es el parámetro que más falta para los contrafactuales de política.

### Pistas que no seguí por el límite de búsquedas

El cupo de búsquedas web (200 por turno, compartido entre agentes) se agotó a mitad de la tarea, cuando faltaban estas verificaciones. No están en el catálogo:

- Estimaciones de evasión del IVA y la renta (DIAN-CEPAL, CIAT) y el informe de la Comisión de Expertos en Beneficios Tributarios (2021).
- Informes de las misiones del gasto (2018), del ingreso (2021) y de descentralización del DNP.
- Series del Banco de la República del EMBI Colombia y de las tasas de los TES.
- La versión publicada de Junguito y Rincón (2007) en *Economía colombiana del siglo XX*.
- Estudios de multiplicadores fiscales y de elasticidades de la inversión pública en Colombia.
- La Revista del Banco de la República de diciembre de 2003 (vol. 76, n.º 914), que el Banco cita como fuente de las cuentas fiscales 1998-1999.
- CEPALSTAT fiscal (el portal es una aplicación sin catálogo en HTML; F01 lo registra como `cepalstat-colombia`) y el FMI GFS.

## 7. Reglas de uso y trampas

- **Los libros del PTE tienen unidades equivocadas en el encabezado.** El Cuadro 1 dice «millones de pesos» pero las cifras (50.594 para el total de 2000) están en miles de millones. El libro de SGP mezcla millones y miles de millones por fila. Siempre contrastar con el orden de magnitud conocido.
- **Corte de cobertura del FMI en 2000.** Ingresos 12,3 % del PIB en 1999 y 23,6 % en 2000: no es política, es la definición del gobierno. No calibrar con la serie completa sin tratar el corte.
- **Cuatro definiciones de la deuda.** FPP bruta, GDD gobierno central, GDD gobierno general y Banco Mundial no coinciden. La serie del Banco Mundial de 1998-2000 (5,4 % del PIB en 1998) es parcial.
- **Pesos corrientes.** DIAN, PTE, CHIP y CUIPO vienen en pesos corrientes de cada año. El PTE trae un deflactor; para el resto, el IPC.
- **El mismo tributo, según quién lo recauda.** La DIAN excluye lo que recaudan los territorios (predial, ICA): sumar con el CHIP o el CUIPO para el total del sector público.
- **Autorreporte.** CHIP, CUIPO y FUT son informados por las mismas entidades; la Ley 617 es certificada por la Contraloría.
- **Conteos que parecen cortados.** El Registro de Deuda Pública de la Contraloría y el presupuesto de ingresos del SGR histórico devuelven exactamente 100.000 filas por la API: verificar la completitud antes de agregar.
- **Gasto social del PTE = proyecto de presupuesto.** El libro `pte-gasto-social-2000-2027` trae en todos los años el proyecto presentado al Congreso, no la ejecución, y tiene un corte metodológico en 2021 (nómina reclasificada de protección social a gastos de personal).
- **La columna «IVA» de la DIAN en 1970-1974** es el impuesto sobre las ventas; el IVA estricto empieza en 1975.
- **CHIP 2020 y vigencias del Mapa de Inversiones.** El CHIP trae 1,79 millones de filas en 2020 frente a 2,62 en 2019 (posible carga incompleta). El conjunto de ejecución financiera de proyectos mezcla ejecución y programación: tiene vigencias futuras hasta 2075 y valores anómalos (1900, 201, 202, 213, 215, 219, 220, 2103).
- **Calificaciones: el PDF no está al día.** El histórico de agosto de 2026 no trae los últimos cambios de S&P, Fitch ni R&I; completar con la página del portal.
- **El 1,77 de Rincón et al. no es el valor central.** Es el Box-Cox no restringido evaluado en las medias; el propio texto prefiere la forma doble-log con elasticidad unitaria no rechazada (la Gráfica 4 da 0,8 a más de 1).
- **Personas.** Algunos conjuntos (CUIPO con el tercero, SECOP, SIRI) traen nombres y documentos. Usar solo conteos y totales por entidad.
- **Normas.** Los textos de la Secretaría del Senado traen notas de vigencia, pero no indican qué reforma cambió cada artículo de la Constitución: contrastar con los actos legislativos citados en el registro `marco-constitucion-1991-hacienda-publica`.

## Verificación

> Verificador adversarial `verif-F02` · 5-dic-2026 · Muestras en `trabajo-local/fuentes/verif-F02/` (fuera del repo). El catálogo `datos/catalogo/F02.json` se actualizó: `verificado.estado`, `verificado.como` y `verificado.fecha` de las 49 entradas, y las correcciones que siguen.

**Resultado.** 49 entradas; 71 URL únicas de los campos `url` y `url_datos` y 22 más citadas en las notas (15 de ellas normas del Senado) probadas con `curl -sIL` y GET con rango. Estados: 40 accesible, 5 solo_pagina, 3 pendiente (Banco de la República, MFMP de Hacienda y SUAMECA: bloqueados o sin series), 1 requiere_registro (UNU-WIDER). Ninguna fuente resultó inexistente (`no_encontrado`: 0) y no hubo que sacar ninguna de la columna vertebral, pero las dos fuentes oficiales pendientes (Banco y MFMP) quedan fuera de ella hasta que se abran. Los JSON parsean y cumplen el formato del encargo (campos, enumeraciones, números como números). No hay base de alianzas en F02, así que el punto de personas y delitos no aplica.

**Cómo se verificó.** `curl -sIL` y GET con rango a esas URL; WebFetch para UNU-WIDER y la página del Banco; descarga y lectura (xlsx con un lector propio de zip y XML, xls con Excel en solo lectura y macros desactivadas, PDF con pdftotext) de las seis fuentes de datos de la columna vertebral (FMI-FPP, DIAN anual, PTE ejecución y rezago, IRC calificaciones, Contraloría en datos.gov.co) y de los estudios. Las cifras de la sección 4 de esta nota se recalcularon desde los archivos.

**Errores corregidos (resumen).**
1. IRC: Moody's pasó a Baa2 el **28-jul-2014**, no el 8-jul-2013; las fechas de S&P y Fitch sí se pueden alinear (`pdftotext -table`) y el PDF de agosto de 2026 está desactualizado.
2. Libro del PTE sobre el proceso presupuestal: la edición es **2023**, no 2021 (cambió el id `...-2021` por `...-2023`).
3. Reinhart y Rogoff: la hoja «Table_6.4» es una imagen y no tiene filas de Colombia; los años salen de «ExternalDefaultDummys» y tienen huecos (1846-1849 y 1897-1899); el libro llega a 2012.
4. Ricciulli et al. (2023): el PDF es abierto y las tablas A1-A4 son de fuentes, no de datos (las series están solo en figuras); la unidad es el nivel de gobierno, no el departamento.
5. Open Budget Survey: la caída de transparencia 2012-2019 es de 11 puntos, no de 8.
6. PTE gasto social: todas las cifras son proyecto de presupuesto y hay un corte metodológico en 2021.
7. IRC deuda del GNC: la serie mensual va de jun-2001 a oct-2026 (el catálogo no tenía el inicio ni había abierto el xls).
8. IPC de Transparencia Internacional: la hoja histórica cubre 2012-2025, no antes. Rojas (2018): año y serie completados. Mapa de Inversiones: vigencias futuras hasta 2075 y más años anómalos. Rincón et al.: advertencia sobre el 1,77.

**Sin confirmar.** Creación del Comité Autónomo de la Regla Fiscal por la Ley 2155 de 2021 (el texto del Senado no la menciona); cobertura de Colombia en UNU-WIDER; la serie 1923-2024 del Banco y las cifras del MFMP; EMBI y TES; la disponibilidad de los PDF del OBS desde 2006; las cifras ajenas a F02 de la sección 4 (SECOP Integrado y el desempeño fiscal municipal de 2025, que no traen enlace). El texto completo de Rojas (2018) responde 403.

| Fuente (id sin prefijo `f02-`) | Estado | Cómo | Nota |
|---|---|---|---|
| La política fiscal en el siglo XX en Colombia (series fiscales del gobierno, 1899-2003) (`junguito-rincon-2004-series-fiscales-1899-2003`) | accesible | PDF de 785 KB leído: resumen (p. 1) y Anexo 3 de 1970-1980 | Cifras correctas (5 %, 14 %, 54 %; en 1970: balance primario -0,2, total -0,7, deuda 16,7). Se añadió el gasto de 1970 (10,0) para cotejar con el FMI. |
| Balance fiscal estructural y cíclico del Gobierno Nacional Central de Colombia, 1980-2002 (`rincon-berthel-gomez-2003-balance-fiscal-estructural`) | accesible | PDF leído: Gráfica 4 (p. 17), secciones 5.1 y 5.2 (p. 18), Anexo 3 (p. 30) | Los cinco parámetros coinciden con su página. Advertencia añadida: el 1,77 es el Box-Cox no restringido; el texto prefiere doble-log. |
| Algunos hechos característicos de las finanzas públicas en Colombia desde la primera misión Kemmerer (1923) (`avella-2007-hechos-finanzas-publicas-desde-1923`) | accesible | PDF leído: Tabla 1 (p. 6) y pp. 6-7 | Fechas de quiebre y participación agrícola correctas. La ruta /docum/ftp/ da 404, como dice el catálogo. |
| The Fiscal and Monetary History of Colombia: 1963-2012 (`perez-reyna-osorio-2016-historia-fiscal-y-monetaria-1963-2012`) | accesible | PDF leído: introducción, p. 2 | Regímenes y déficit máximo de 6 % correctos. |
| Cien años de finanzas públicas territoriales en Colombia (`ricciulli-bonet-perez-2023-finanzas-territoriales-1923-2020`) | accesible | PDF de 3,3 MB bajado del enlace de la revista y leído | Corrección: el PDF es abierto (CC BY-NC-SA 4.0), no «solicitud». Las tablas A1-A4 son de fuentes, no de datos; las series están solo en figuras. Sube a accesible. |
| Los estudios en historia fiscal de Colombia sobre el siglo XX (balance de 40 estudios, 1970-2018) (`rojas-balance-estudios-historia-fiscal-siglo-xx`) | solo_pagina | Ficha de IDEAS leída; el PDF del repositorio da 403 con desafío | Se completó: año 2018, serie Borradores 17180 de la Universidad de Antioquia. 40 estudios y 1970-2018 correctos. |
| Series estadísticas históricas de Colombia: sector público (`banrep-series-historicas-sector-publico`) | pendiente | curl y WebFetch: redirección a Radware, también en la otra URL del Banco | Sigue pendiente; no se intentó eludir el bloqueo. Fuera de la columna vertebral. |
| FMI, Public Finances in Modern History Database (`fmi-public-finances-modern-history-colombia`) | accesible | API: 6 indicadores bajados; cobertura, huecos y valores de 8 años recalculados | Todo coincide. El corte de 2000 queda demostrado: desde 2000 FPP es idéntica al Fiscal Monitor (gobierno general: 23,64) y antes de 2000 a Junguito y Rincón (gobierno central). También afecta a la deuda. |
| FMI, World Economic Outlook: balance fiscal y deuda bruta del gobierno general de Colombia (con proyecciones) (`fmi-weo-colombia-balance-y-deuda-gobierno-general`) | accesible | API: dos series bajadas; años y valores 2024-2029 recalculados | Coincide (1982-2031 y 1996-2031). |
| FMI, Global Debt Database: deuda del gobierno central y del gobierno general de Colombia (% del PIB) (`fmi-gdd-deuda-gobierno-central-colombia-1950-2023`) | accesible | API: CG y GG bajadas; NFPS y PS sin Colombia | Coincide (74 y 29 observaciones; valores de 8 años). |
| Banco Mundial, WDI: finanzas del gobierno central de Colombia (`bm-wdi-finanzas-gobierno-central-colombia`) | accesible | API v2: 13 indicadores; FRED cotejado | Valores y cobertura 1998-2024 correctos; 2 indicadores fallan, como dice el catálogo. |
| DIAN: recaudo anual de los tributos administrados, por tipo de impuesto, 1970-2026 (`dian-recaudo-anual-por-impuesto-1970-2026`) | accesible | zip abierto; participaciones de 1970 y 2025 recalculadas | Correcto. 2026 solo hasta octubre; la «IVA» de 1970-1974 es impuesto a las ventas. |
| DIAN: recaudo mensual por tipo de impuesto, 2000-2026 (`dian-recaudo-mensual-por-impuesto-2000-2026`) | accesible | zip y xlsx abiertos (antes sin abrir) | Cobertura enero de 2000 a octubre de 2026 confirmada. |
| DIAN: recaudo bruto por seccional y tipo de impuesto, 2005-2026 (`dian-recaudo-bruto-por-seccional-2005-2026`) | accesible | xlsx abierto (antes sin abrir) | 2005-2026(p), 51 seccionales (con aduanas), 22 columnas de impuestos. Sin nota metodológica sobre la asignación a la seccional. |
| Portal de Transparencia Económica: ejecución del Presupuesto General de la Nación 2000-2026 (`pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes`) | accesible | xlsx de 27 hojas; participaciones recalculadas con el Cuadro 1 | Todas las cifras de la nota coinciden. Se añadieron dos parámetros. Trampa de unidades confirmada. |
| Portal de Transparencia Económica: rezago presupuestal del PGN (`pte-rezago-presupuestal-pgn-2000-2025`) | accesible | xlsx; fila «% rezago / presupuesto total» de C1 y C2 | Coincide (10,3; 5,2; 11,3; 7,9). Se añadió 13,0 % en 2024 y que «2000-2025» es el año de constitución. |
| Portal de Transparencia Económica: pérdidas de apropiación del PGN, 2000-2025, y decretos de aplazamiento y... (`pte-perdidas-de-apropiacion-y-ajustes-electorales-pgn-2000-2025`) | accesible | xlsx; hoja de decretos leída | Los tres parámetros (decretos 325/2010, 2461/2014, 662/2018) y los de 2002 coinciden. |
| Portal de Transparencia Económica: detalle del Sistema General de Participaciones (`pte-sgp-y-transferencias-territoriales-1986-2026`) | accesible | xlsx; dos hojas | Cobertura y trampa de unidades (88.352 frente a 81.984.183) confirmadas. |
| Portal de Transparencia Económica: distribución del gasto social del PGN, 2000-2027 (`pte-gasto-social-2000-2027`) | accesible | xlsx; hoja única | Corrección: todos los años son proyecto de presupuesto; corte metodológico en 2021. |
| Aspectos generales del proceso presupuestal colombiano (libro de la DGPPN, edición 2023) (`pte-libro-aspectos-generales-proceso-presupuestal-2023`) | accesible | PDF de 15 MB: portada, créditos, presentación e índice | Corrección: la edición es 2023, no 2021 (se cambió el id). Las páginas del índice (92, 117, 130, 149) coinciden. |
| Portal del Inversionista (Crédito Público) (`irc-deuda-gnc-historico-mensual`) | accesible | xls de 9,8 MB abierto con Excel en solo lectura | Cobertura jun-2001 a oct-2026 (el catálogo no tenía el inicio). El título de la hoja dice «COP billones» pero las columnas están en millones. |
| Calificación de crédito histórica de largo plazo en moneda extranjera de Colombia (`irc-calificacion-credito-historica-1993-2026`) | accesible | PDF con pdftotext -table y página de calificación | Error corregido: Moody's pasó a Baa2 el 28-jul-2014, no el 8-jul-2013. Fechas de S&P y Fitch ya alineadas. El PDF no está al día frente a la página. |
| MinHacienda: ingresos generales de la Nación por vigencia (rubro y fuente), 2019-2026 (`minhacienda-ingresos-pgn-por-vigencia`) | accesible | API: conteo, año y columnas | 26.334 filas; 2019-2026; variables existen. |
| MinHacienda: ingresos desagregados de la Nación por vigencia, entidad y concepto, 2019-2026 (`minhacienda-ingresos-desagregados-por-vigencia`) | accesible | API: conteo, año y columnas | 1.431.744 filas; 2019-2026. |
| Marco Fiscal de Mediano Plazo, Plan Financiero y cierres fiscales del Gobierno Nacional Central (MinHacienda) (`minhacienda-mfmp-plan-financiero-cierres-fiscales`) | pendiente | curl: redirección a Radware | Sigue pendiente; sin respaldo para gasto tributario ni pensiones. Fuera de la columna vertebral. |
| Comité Autónomo de la Regla Fiscal (`carf-informes-y-herramientas-regla-fiscal`) | solo_pagina | portada y /herramientas leídas | Sin cambios de estado. La creación del comité por la Ley 2155 no se confirma en el texto del Senado. |
| Reinhart y Rogoff, «This Time Is Different»: apéndice de datos de incumplimientos y reestructuraciones de l... (`reinhart-rogoff-incumplimiento-externo-colombia`) | accesible | xlsx de 18 hojas; Colombia leída en «ExternalDefaultDummys» | Corrección: «Table_6.4» es una imagen sin filas. Los años exactos tienen huecos (1846-1849, 1897-1899); el libro llega a 2012 y marca 0 hasta 2014. |
| SUAMECA (Banco de la República) (`suameca-banrep-portal-series-economicas`) | pendiente | portada 200 (aplicación de una página) | Sigue pendiente: EMBI y TES sin localizar. |
| Contraloría General (CHIP) (`cgr-chip-presupuesto-gastos-historico-2008-2020`) | accesible | API: conteo, filas por año y columnas | Coincide (26.485.784; 2008: 60.926). Se avisó que 2020 trae 0,8 millones de filas menos que 2019. |
| Contraloría (OVCF): CUIPO, ejecución de gastos de las entidades públicas, 2023-2026 (`cgr-cuipo-ejecucion-gastos-2023-2026`) | accesible | API: conteo, periodos y columnas | 13.175.689 filas; 15 cortes trimestrales hasta 2026-09. |
| Contraloría (OVCF): CUIPO, ejecución de ingresos de las entidades públicas, 2023-2026 (`cgr-cuipo-ejecucion-ingresos-2023-2026`) | accesible | API: conteo, periodos y columnas | 2.799.002 filas; 15 cortes trimestrales. |
| Contraloría: certificación de ingresos corrientes de libre destinación y relación gastos de funcionamiento/... (`cgr-icld-ley-617-2011-2020`) | accesible | API: conteo, vigencias y columnas | 11.243 filas; 1.107 a 1.132 por año. |
| Contraloría: Registro de Deuda Pública (`cgr-registro-deuda-publica`) | accesible | API: conteo, rango de cierres y filas por año | Exactamente 100.000 filas, que suman todos los años: el tope es real; 1944-2020. |
| DNP, Mapa Inversiones: ejecución financiera de los proyectos de inversión pública (`dnp-mapa-inversiones-ejecucion-financiera-proyectos`) | accesible | API: conteo, filas por vigencia y columnas | Se añadió que hay vigencias futuras hasta 2075 y más valores anómalos que los dos citados. |
| DNP, Mapa Inversiones: liquidación de regalías por municipio y recurso natural no renovable, 2012-2021 (`dnp-liquidacion-regalias-municipal-2012-2021`) | accesible | API: conteo, filas por vigencia y columnas | 53.397 filas; 2019-2021 con menos filas. |
| MinHacienda: ejecución presupuestal de regalías (SGR), bienio 2025-2026, por entidad territorial y fondo (`minhacienda-sgr-ejecucion-presupuestal-2025-2026`) | accesible | API: conteo y vigencia | 5.358 filas; una sola vigencia. |
| Contraloría: presupuesto de ingresos del Sistema General de Regalías, histórico, 2016-2018 (`cgr-sgr-ingresos-historico-2016-2018`) | accesible | API: conteo y filas por año | 100.000 filas exactas que suman 2016-2018: el tope es real. |
| CEDE (Universidad de los Andes) (`cede-catalogo-finanzas-territoriales-y-panel-municipal`) | solo_pagina | catálogo del CEDE leído | Coincide: panel 1993-2023 sin finanzas; ejecuciones departamentales 2003-2010; FUT 2011-2012. |
| International Budget Partnership, Open Budget Survey: Colombia (`ibp-open-budget-survey-colombia-2006-2023`) | solo_pagina | página del país leída (el HEAD da 500) | Corrección: la caída 2012-2019 es de 11 puntos, no de 8. Los PDF y la disponibilidad desde 2006 no se verificaron. |
| Transparencia Internacional: Índice de Percepción de la Corrupción (serie histórica, con Colombia) (`transparencia-internacional-ipc-historico`) | accesible | xlsx de 6 hojas leído | 37, puesto 99 de 182 correctos. La hoja «CPI Historical» cubre 2012-2025, no antes. |
| UNU-WIDER Government Revenue Dataset (GRD): ingresos del gobierno y tributación, comparable entre países (`wider-grd-government-revenue-dataset`) | requiere_registro | curl da 403; WebFetch leyó la página | Sin cambios: cobertura y Colombia sin verificar; descarga con formulario. |
| CIAT Data: recaudo, gastos tributarios, alícuotas e instrumentos tributarios de los países miembros (`ciat-data-portal-tributario`) | solo_pagina | portada y ficha de Colombia leídas | Módulos listados; ninguno abierto. |
| Constitución Política de 1991: título XII (`marco-constitucion-1991-hacienda-publica`) | accesible | 22 páginas del Senado, todas 200; títulos leídos | Normas correctas. |
| Estatuto Orgánico del Presupuesto (`marco-estatuto-organico-presupuesto-y-ley-planeacion`) | accesible | ídem | Decreto 111/1996 compila las leyes 38/1989, 179/1994 y 225/1995: correcto. |
| Normas de las transferencias territoriales: Ley 60 de 1993, Ley 715 de 2001 (SGP) y Ley 1176 de 2007 (`marco-transferencias-territoriales-sgp`) | accesible | ídem | Leyes 715/2001, 60/1993 y 1176/2007 correctas. |
| Normas de disciplina fiscal territorial: Ley 358 de 1997 (`marco-disciplina-fiscal-territorial`) | accesible | ídem | Leyes 617/2000, 358/1997 y 819/2003 correctas. |
| Regla fiscal: Acto Legislativo 03 de 2011 (`marco-regla-fiscal-y-comite-autonomo`) | accesible | ídem | No se confirma que la Ley 2155 cree el comité: el texto del Senado no menciona la regla fiscal. Se marcó en el nombre y las notas. |
| Normas de las regalías: Ley 141 de 1994 (`marco-regalias-fondo-nacional-y-sgr`) | accesible | ídem | Leyes 141/1994, 1530/2012 y A.L. 05/2011 correctas. |
| Normas de contratación y anticorrupción: Ley 80 de 1993 (`marco-contratacion-y-anticorrupcion`) | accesible | ídem | Leyes 80/1993, 1150/2007 y 1474/2011 correctas. |
