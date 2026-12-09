# Auditoría de 30 cotejos del banco de efectos (M0.18, V1)

> 9-dic-2026 · Rama `contrafactuales-pnd` · Muestra reproducible de 30 efectos de `datos/efectos.json` (56 efectos con cita literal), semilla 20261209. Se regenera con `python tools/auditoria30.py --semilla 20261209 --escribir`. Aún no hay ningún cotejo hecho: la columna «Resultado» está vacía.

## Para qué sirve

El banco lo armaron agentes de IA, que leyeron los originales, y una prueba mecánica comprobó que cada cita está en el archivo guardado. Eso encuentra una cita inventada, pero no encuentra una cifra bien citada que se lea mal. Por eso la arquitectura (§2.3 y §4.4) y la decisión 2 de Edwin del 8-dic piden que **una persona**, no un agente, coteje 30 efectos al azar contra el documento original. Con 30 cotejos sin errores, el error real del banco puede llegar a 9,5 % (cota de 95 %, Clopper y Pearson), que queda bajo el 10 % tolerado; con un solo error la cota es 14,9 % y el banco queda «sin verificar».

## Cómo cotejar (cada efecto, unos 5 minutos)

1. Lea la **ficha** del efecto más abajo (viene con el valor que dice el banco, la cita literal, el lugar exacto y el enlace).
2. Abra el enlace «Documento» (si no abre, pruebe el «Original»; el enlace de web.archive.org es una copia del mismo archivo). Vaya a la página o tabla que dice «Dónde».
3. **Compruebe la cita:** ¿está esa frase o esa fila de tabla, tal cual, en el documento? Las diferencias de espacios, saltos de línea, guiones o el signo menos no cuentan.
4. **Compruebe la cifra:** ¿el número que dice «Valor» es el que el documento trae para ese efecto, en esa tabla, fila y columna, con su signo? Mire también la unidad (puntos porcentuales, log, razón) y, si la ficha da error estándar o intervalo, que esos números también estén.
5. Anote en la tabla de abajo, columna **Resultado**, una de estas dos palabras exactas: **coincide** o **no coincide**. Ponga su nombre en «Quién coteja» y qué documento abrió en «Fuente que consultó» (si no es el enlace de la ficha, diga cuál). Si hay algo raro, escríbalo en «Observación».

**Cuenta como «no coincide»:** la cita no está en el documento; el número es otro; está en otra tabla, fila o columna; el signo o la unidad cambian el sentido; o el documento no se puede abrir de ninguna forma (en ese caso explique en «Observación»).
**No cuenta como error:** un redondeo de formato (0.0743 frente a 0,0743), que la página impresa sea distinta de la página del PDF, o que el documento tenga una versión posterior distinta si la ficha avisa que usó la de trabajo.
Si quien coteja es quien construyó el modelo, debe declararlo en «Observación».

## Criterio (M0.18)

Cota superior de 95 % de una cola de la tasa de error, binomial exacta (Clopper y Pearson 1934) con n = 30 cotejos; el banco pasa V1 si la cota queda bajo ε* = 10 %:

| Errores en 30 | Tasa observada | Cota superior de 95 % | ¿Pasa? |
|---|---|---|---|
| 0 | 0,0% | 9,5% | sí |
| 1 | 3,3% | 14,9% | no: el banco queda «sin verificar» y se reverifica todo antes de E1 |
| 2 | 6,7% | 19,5% | no: el banco queda «sin verificar» y se reverifica todo antes de E1 |
| 3 | 10,0% | 23,9% | no: el banco queda «sin verificar» y se reverifica todo antes de E1 |
| 4 | 13,3% | 28,0% | no: el banco queda «sin verificar» y se reverifica todo antes de E1 |

Para evaluar la tabla ya llena: `python tools/auditoria30.py --evaluar`.

## La muestra

Algoritmo: de los 56 efectos con cita literal (ordenados por id), cada id recibe la llave SHA-256 de la cadena `20261209:<id>`; se ordenan por llave ascendente y se toman los primeros 30. No usa generador de números aleatorios: se repite igual en cualquier lenguaje. La semilla por defecto, 20261209, es la fecha de construcción y la fijó quien armó el banco **después** de armarlo; M0.18 pide que la semilla se guarde antes de mirar el banco, así que, para que la auditoría sea independiente, Edwin o Steven (quien guarda el sello, D9) pueden fijar la suya con `--semilla` antes de abrir la muestra y volver a escribir este archivo.

Cómo cayó: 22 de peldaño 2 (de 41) y 8 de peldaño 3 (de 15); por rol: 25 ancla, 1 calibracion, 4 sin rol en el registro. La muestra es al azar simple, no repartida por peldaño.

Esta muestra cubre solo `datos/efectos.json`. M0.18 habla de efectos **y patrones**: si se quiere una sola muestra de 30 sobre ambos, hay que ampliar la población con `datos/patrones.json` antes de sortear.

| N.º | Efecto | Valor del banco | Resultado (coincide / no coincide) | Quién coteja | Fuente que consultó | Observación |
|---|---|---|---|---|---|---|
| 1 | `avis-ferraz-finan-2018-auditorias` | -0,079 |  |  |  |  |
| 2 | `attanasio-2005-fa-asistencia-urbano` | 5,2 |  |  |  |  |
| 3 | `lauer-2020-incubacion` | 5,1 |  |  |  |  |
| 4 | `blattman-2021-patrullaje-servicios` | -0,57 |  |  |  |  |
| 5 | `ortega-scartascini-2015-visita` | 0,136 |  |  |  |  |
| 6 | `agjr-2015-capacidad-estatal-red` | 11,2 |  |  |  |  |
| 7 | `dube-vargas-2013-cafe-ataques` | -0,611 |  |  |  |  |
| 8 | `penaloza-pacheco-2022-empleo` | -0,1 |  |  |  |  |
| 9 | `penaloza-pacheco-2022-salario` | -0,004 |  |  |  |  |
| 10 | `acemoglu-2019-democracia-crecimiento` | 25 |  |  |  |  |
| 11 | `julio-2006-regla-phi-y` | 0,55 |  |  |  |  |
| 12 | `villar-2005-corto-plazo-deuda-externa` | 0,64 |  |  |  |  |
| 13 | `cardenas-ostrom-2004-reciprocidad` | 0,371 |  |  |  |  |
| 14 | `rincon-2003-renta-petrolera` | 1,44 |  |  |  |  |
| 15 | `rodrik-2004-estado-de-derecho` | 2,0 |  |  |  |  |
| 16 | `knack-2002-confianza-crecimiento` | 0,0833 |  |  |  |  |
| 17 | `gomez-gonzalez-kiefer-2006-umbral-C` | 10,2 |  |  |  |  |
| 18 | `kugler-kugler-2009-aportes-empleo` | -0,3047 |  |  |  |  |
| 19 | `attanasio-2005-fa-asistencia-rural` | 10,1 |  |  |  |  |
| 20 | `eslava-2013-apertura-ptf` | 0,0207 |  |  |  |  |
| 21 | `gomez-gonzalez-kiefer-2006-capitalizacion` | -0,0596 |  |  |  |  |
| 22 | `mejia-restrepo-rozo-2017-aspersion` | 0,026 |  |  |  |  |
| 23 | `guriev-2021-3g-voto-populista` | 0,115 |  |  |  |  |
| 24 | `villar-2005-corto-plazo-kappa` | -0,23 |  |  |  |  |
| 25 | `ortega-scartascini-2015-correo` | 0,153 |  |  |  |  |
| 26 | `miller-2013-visita-preventiva` | 0,29 |  |  |  |  |
| 27 | `guriev-2021-3g-sin-censura` | -0,1 |  |  |  |  |
| 28 | `uniandes-icbf-2017-de-cero-a-siempre` | 0,25 |  |  |  |  |
| 29 | `hernandez-romero-2024-cuentas-ahorro` | 7,9 |  |  |  |  |
| 30 | `rincon-2003-elasticidad-recaudo` | 0,96 |  |  |  |  |

## Fichas de cotejo

### 1. `avis-ferraz-finan-2018-auditorias`

- **Qué mide:** Reducción de los actos de corrupción hallados en una auditoría aleatoria por haber sido auditado antes (municipios de Brasil), en logaritmos.
- **Valor:** -0,079 (error estándar 0,028)
- **Unidad:** log-puntos del número de actos de corrupción (−0,079 ≈ −7,9 % de actos de corrupción)
- **Lugar y periodo:** Brasil, sorteos 22 a 38 del programa (desde 2003). Peldaño 3; rol: ancla.
- **Documento:** Avis, Ferraz y Finan (2018), Do Government Audits Reduce Corruption? Estimating the Impacts of Exposing Corrupt Politicians, Journal of Political Economy 126(5): 1912-1964; borrador de mayo de 2017 (copia de Frederico Finan en Berkeley)
- **Enlace:** https://eml.berkeley.edu/~ffinan/Finan_PoliticalSelection.pdf
- **Dónde:** pág. 52 del PDF (impresa 51), Tabla 2 («The Effects of the Audits on Corruption and Mismanagement»), fila «Audited in the past», col. 9 (Acts of Corruption, especificación preferida): −0.079* con error estándar robusto [0.028] y valor p por inferencia de aleatorización (0.01). Texto: pág. 23 del PDF (impresa 22): «Municipalities that had experienced a previous audit committed 7.9 percent fewer acts of corruption compared to those that had not.» Resumen e introducción: «8 percent».
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Table 2: The Effects of the Audits on Corruption and Mismanagement Number of Irregularities Acts of Mismanagement Acts of Corruption (1) (2) (3) (4) (5) (6) (7) (8) (9) Audited in the past -0.034 -0.045* -0.058* 0.010 0.001 -0.023 -0.059* -0.070* -0.079* [0.021] [0.021] [0.021] [0.040] [0.040] [0.042] [0.028] [0.027] [0.028] (0.09) (0.03) (0.01) (0.60) (0.52) (0.30) (0.03) (0.03) (0.01)

- **Advertencias del cotejo mecánico:** El −8 % del motor coincide con el resumen («We find that being audited in the past reduces future corruption by 8 percent») y con la tabla principal: Tabla 2, col. 9, −0.079 (e.e. robusto 0.028; valor p por inferencia de aleatorización 0.01), que el texto lee como «7.9 percent fewer acts of corruption». Ahora la tabla sí se leyó: el estudio trae error estándar (0,028), de modo que el rango [0, 2c] del motor puede sustituirse por el estadístico. UNIDAD: el coeficiente está sobre el LOGARITMO del número de actos de corrupción; −0,079 log-puntos equivale en rigor a exp(−0,079)−1 ≈ −7,6 %; el artículo lo lee como 7,9 %. Es una reducción de la corrupción hallada POR auditoría posterior de un muni […sigue en `datos/efectos.json`, campo `notas`]

### 2. `attanasio-2005-fa-asistencia-urbano`

- **Qué mide:** Efecto de Familias en Acción sobre la asistencia escolar de niños de 12 a 17 años en zona urbana (68,5 % sin FA frente a 73,7 % con FA).
- **Valor:** 5,2
- **Unidad:** puntos porcentuales
- **Lugar y periodo:** Colombia, 2002-2003. Peldaño 2; rol: ancla.
- **Documento:** Attanasio, Battistin, Fitzsimons, Mesnard y Vera-Hernández (2005), How effective are conditional cash transfers? Evidence from Colombia, IFS Briefing Note No. 54, Institute for Fiscal Studies
- **Enlace:** https://discovery.ucl.ac.uk/14766/1/14766.pdf
- **Dónde:** p. 5 impresa (p. 6 del PDF), Sección 4.1, Tabla 1, bloque «Urban», fila «Aged 12–17»: 68.5 % sin FA, 73.7 % con FA, impacto 5.2*; el asterisco se explica en la nota al pie de la tabla
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Aged 12–17 68.5% 73.7% 5.2* * Statistically significantly different from zero at the 95% confidence level.

- **Advertencias del cotejo mecánico:** Verificado: urbano 5.2 con asterisco (significativo al 95 %). Sin error estándar, IC ni tamaño de muestra en la nota: punto_sin_rango. Mismo documento, diseño y definición de tratado que attanasio-2005-fa-asistencia-rural (la copia del PDF y del texto está en la carpeta de ese efecto). Efecto de intención de tratar sobre niños elegibles (~90 % de inscripción), no sobre inscritos. El estudio solo da los dos niveles por área y su diferencia; 0.052 y 0.101 del motor son 5.2 y 10.1 puntos en fracción.

### 3. `lauer-2020-incubacion`

- **Qué mide:** Mediana del periodo de incubación de la COVID-19 en casos confirmados notificados públicamente fuera de la provincia de Hubei.
- **Valor:** 5,1 (intervalo 4.5 a 5.8)
- **Unidad:** días (mediana)
- **Lugar y periodo:** 50 provincias, regiones y países fuera de Wuhan; los 181 casos están fuera de la provincia de Hubei (108 en 24 países y regiones fuera de China continental, 73 en 25 provincias de China continental), casos detectados antes del 24 de febrero de 2020. Peldaño 3; rol: ancla.
- **Documento:** Lauer et al. (2020), The Incubation Period of Coronavirus Disease 2019 (COVID-19) From Publicly Reported Confirmed Cases: Estimation and Application, Annals of Internal Medicine 172(9): 577-582
- **Enlace:** https://pmc.ncbi.nlm.nih.gov/articles/PMC7081172/
- **Dónde:** PMC7081172 (texto del artículo, Annals of Internal Medicine 2020;172(9):577-582): sección Results, «Fitting the log-normal model to all cases...» (Figura 2); también en el resumen (Results): «The median incubation period was estimated to be 5.1 days (95% CI, 4.5 to 5.8 days)».
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Fitting the log-normal model to all cases, we estimated the median incubation period of COVID-19 to be 5.1 days (CI, 4.5 to 5.8 days) (Figure 2). We estimated that fewer than 2.5% of infected persons will show symptoms within 2.2 days (CI, 1.8 to 2.9 days) of exposure, and symptom onset will occur within 11.5 days (CI, 8.2 to 15.6 days) for 97.5% of infected persons. The estimate of the dispersion parameter was 1.52 (CI, 1.32 to 1.72), and the estimated mean incubation period was 5.5 days.

- **Advertencias del cotejo mecánico:** Cifra e IC coinciden con el motor. SÍ: los «181 casos fuera de Hubei» son la muestra (resumen: «There were 181 confirmed cases with identifiable exposure and symptom onset windows»; Resultados: «We collected data from 181 cases with confirmed SARS-CoV-2 infection detected outside Hubei province before 24 February 2020»). Abrí el texto de PubMed Central (HTML; EuropePMC dio error 500 y el PDF de EuropePMC pidió verificación). ADVERTENCIA de estimando (no de cifra): el artículo da una MEDIANA (5.1 d) y estima también una MEDIA de 5.5 días; el motor usa ν = 1/mediana (0,196/día; 1/5,8 = 0,172 y 1/4,5 = 0,222 con el IC de la mediana). En un modelo compartimental con salida exponencial, ν = 1/med […sigue en `datos/efectos.json`, campo `notas`]

### 4. `blattman-2021-patrullaje-servicios`

- **Qué mide:** Cambio en los delitos reportados a la policía en las 75 calles de Bogotá que recibieron a la vez patrullaje intensivo (el doble) y servicios municipales, frente a calles de control, en un experimento de 1.919 calles asignadas al azar.
- **Valor:** -0,57
- **Unidad:** cambio relativo en delitos reportados por calle (fracción): suma de tres coeficientes = -0,423 delitos sobre la media de control 0,743 (-0,423/0,743 = -0,57)
- **Lugar y periodo:** Colombia (Bogotá), 2016 (patrullaje intensivo de febrero a octubre de 2016, 8 meses). Peldaño 2; rol: sin rol en el registro.
- **Documento:** Blattman, Green, Ortega y Tobón (2021), Place-Based Interventions at Scale: The Direct and Spillover Effects of Policing and City Services on Crime, Journal of the European Economic Association 19(4): 2022-2051 (NBER w23941; SSRN 3050823); texto abierto: BFI Working Paper 2019-40 (enero de 2019)
- **Enlace:** https://bfi.uchicago.edu/wp-content/uploads/2019/03/BFI-WP-2019-40.pdf
- **Nota del enlace:** (NBER w23941 dio 502; el resumen publicado vino de https://econpapers.repec.org/RePEc:oup:jeurec:v:19:y:2021:i:4:p:2022-2051.)
- **Dónde:** Documento de trabajo BFI WP 2019-40 (15-ene-2019, 81 págs.), sección de resultados principales, p. 32 impresa (PDF p. 34): suma de los tres coeficientes -0.423, valor p 0.008, «57% decrease» en las 75 calles con ambos tratamientos; Tabla 6, p. 33 impresa (PDF p. 35); resumen de la introducción p. 5 impresa (PDF p. 7): «reported crimes fell by 57%, statistically significant at the 1% level»; cota 2-3 %: resumen (PDF p. 2) y p. 34 impresa (PDF p. 36). La cota de «más de 2 %» del texto del encargo está en el resumen de la versión publicada (JEEA 19(4), 2021, vía EconPapers), no en el PDF que abrí
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > The sum of the three coeﬃcients is -0.423 with a p-value of 0.008 (not reported in the table), and corresponds to a 57% decrease in reported crimes on the 75 streets that received both interventions.

- **Advertencias del cotejo mecánico:** ALERTA DE USO: la cifra existe y la frase del motor es fiel, pero el 57 % es el resultado MÁS FRÁGIL del estudio. (1) Origen: no es un coeficiente de la tabla, es la suma de tres coeficientes de la especificación con interacción (patrullaje 0,035 + servicios 0,073 + ambos -0,530 = -0,423 delitos por calle en 8 meses) dividida por la media de control (0,743): -0,57. El estudio da valor p por inferencia por aleatorización (0,008 la suma; 0,010 solo «Both»), NO da error estándar (usa los valores p RI «in place of the conventional standard» errors); no hay IC para el 57 %. (2) Los propios autores lo desaconsejan como resultado principal: «we need to regard this estimate with caution because it w […sigue en `datos/efectos.json`, campo `notas`]

### 5. `ortega-scartascini-2015-visita`

- **Qué mide:** Efecto de ser asignado a la visita personal de un inspector sobre la probabilidad de pagar algo de una deuda tributaria declarada (ITT).
- **Valor:** 0,136 (error estándar 0,01)
- **Unidad:** diferencia en probabilidad de pagar algo (0.136 = 13.6 puntos porcentuales) frente al control
- **Lugar y periodo:** Colombia, campaña de cobro de la DIAN sobre deudas de 2011 a 2013. Peldaño 2; rol: ancla.
- **Documento:** Ortega, D. y Scartascini, C. (2015), Don't Blame the Messenger: A Field Experiment on Delivery Methods for Increasing Tax Compliance, IDB Working Paper Series IDB-WP-627 (octubre de 2015); versión de 2020 en Journal of Economic Behavior & Organization 170: 286-300
- **Enlace:** https://web.archive.org/web/2023/https://publications.iadb.org/publications/english/document/Dont-Blame-the-Messenger-A-Field-Experiment-on-Delivery-Methods-for-Increasing-Tax-Compliance.pdf
- **Original (si el anterior es una copia archivada):** https://publications.iadb.org/publications/english/document/Dont-Blame-the-Messenger-A-Field-Experiment-on-Delivery-Methods-for-Increasing-Tax-Compliance.pdf
- **Dónde:** p. 15 impresa (PDF p. 18), Tabla 2 «ITT Results», panel inferior, fila «Personal Visit», columna [1] «Paid» sin controles (columna [2] con controles = 0.133); e.e. entre paréntesis en la línea de abajo
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Personal Visit 0.136*** 0.133*** 0.095*** 0.099*** 0.110*** 0.110*** 1.839*** 1.792*** 0.148*** 0.138*** (0.01) (0.01) (0.01) (0.01) (0.01) (0.01) (0.12) (0.12) (0.01) (0.01)

- **Advertencias del cotejo mecánico:** ARCHIVO: publications.iadb.org dio 403 (Cloudflare) al bajar el PDF; se usó la copia de Wayback Machine (web.archive.org) del MISMO PDF del BID (portada «IDB WORKING PAPER SERIES Nº IDB-WP-627, October 2015»). Es el documento de trabajo; no se abrió la versión del JEBO 2020 (puede diferir en cifras y numeración de tablas). TABLA: «Table 2. ITT Results», p. 15 impresa (PDF p. 18). Columnas [1]-[2] = «Paid»; la fila superior es el tratamiento agrupado, la inferior cada tratamiento por separado; las columnas impares NO traen controles y las pares sí (fila «Controls» No/Yes; «Even columns include Liabilities (in log), Taxpayer type (firms), Type of tax dummies, Pre-payments (in logs), Wrong Info […sigue en `datos/efectos.json`, campo `notas`]

### 6. `agjr-2015-capacidad-estatal-red`

- **Qué mide:** Experimento contrafactual de un modelo estructural en red: llevar a la mediana (10 agencias estatales locales) a todos los municipios que están por debajo; cambio en la mediana municipal de la fracción de población fuera de pobreza (2005), equilibrio general, modelo lineal.
- **Valor:** 11,2
- **Unidad:** puntos porcentuales de población fuera de pobreza (mediana municipal, 2005)
- **Lugar y periodo:** Colombia, capacidad estatal medida en 1995; pobreza en 2005; corte transversal. Peldaño 2; rol: ancla.
- **Documento:** Acemoglu, D., García-Jimeno, C. y Robinson, J. A. (2015), «State Capacity and Economic Development: A Network Approach», American Economic Review 105(8): 2364-2409 (documento de trabajo NBER w19813, 2014)
- **Enlace:** https://voices.uchicago.edu/jamesrobinson/files/2018/06/state_capacity_published-1jyuw9h.pdf
- **Dónde:** p. 2389 impresa (p. 26 del PDF), Tabla 5, Panel I (modelo lineal), fila «Percent not in poverty»: Panel IA (parcial) 57.1 → 60.0 y Panel IB (general) 57.1 → 68.3
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Panel IA. Partial equilibrium change Panel IB. General equilibrium change Fraction due to Fraction due to Own Direct Network Panel I. Linear model From To effect Spillovers From To effect effects Local agencies 10 10 53.4% 46.6% 10 20.6 Life quality index 48.0 49.0 51.7% 48.3% 48.0 58.2 9.8% 90.2% Utilities coverage 53.3 57.2 57.1% 43.0% 53.3 73.7 18.9% 81.1% Percent not in poverty 57.1 60.0 45.5% 54.5% 57.1 68.3 25.5% 74.5%

- **Atención:** el valor del banco no está impreso como tal en la cita (es una mediana o una resta de cifras impresas); anote en «Observación» si la cuenta se sigue de lo impreso.
- **Advertencias del cotejo mecánico:** Notas de la tabla (AER): «Notes: This table reports results from an experiment that takes all municipalities below median state capacity to the median, using the estimated parameters of the models measuring state capacity as the number of local state agencies. Panel I reports the medians of the empirical and counterfactual distributions using the structural parameters of the linear model estimated with GMM as a system. Panel II reports the medians of the empirical and counterfactual distributions using the structural parameters of the nonlinear model estimated with SMM. Panels IA and IIA report the medians for the partial equilibrium exercise where municipalities’ best responses are held fix […sigue en `datos/efectos.json`, campo `notas`]

### 7. `dube-vargas-2013-cafe-ataques`

- **Qué mide:** Efecto del precio internacional del café sobre los ataques guerrilleros según la intensidad cafetera del municipio (costo de oportunidad): coeficiente de la interacción intensidad cafetera × log precio real interno del café, estimado con variables instrumentales (VI).
- **Valor:** -0,611 (error estándar 0,249)
- **Unidad:** ataques guerrilleros por municipio-año, por (mil ha de café × log del precio); signo negativo: cuando baja el precio del café suben los ataques en los municipios más cafeteros
- **Lugar y periodo:** Colombia, 1988-2005. Peldaño 2; rol: calibracion.
- **Documento:** Dube, O. y Vargas, J. F. (2013), «Commodity Price Shocks and Civil Conflict: Evidence from Colombia», Review of Economic Studies 80(4): 1384-1421, doi 10.1093/restud/rdt009 (VERSIÓN PUBLICADA)
- **Enlace:** http://odube.net/papers/Dube_commodities_conflict.pdf
- **Dónde:** p. 1403 impresa (p. 20 del PDF), Tabla 2 «The effect of the coffee and oil shocks on violence», fila «Coffee int. × log coffee price», columna (1) Guerrilla attacks (2SLS/VI)
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Dependent variables Coffee int. x log coffee price Oil production x log oil price Observations TABLE 2 The effect of the coffee and oil shocks on violence (1) Guerrilla attacks −0.611∗∗ (0.249) 0.700 (1.356)

- **Advertencias del cotejo mecánico:** Versión abierta: la PUBLICADA (no es borrador). Versiones cotejadas: borrador de nov-2008 (cgdev.org, el del motor), borrador de nov-2009 (AEA 2010; trae los mismos números que el de 2008 en las tablas de café y petróleo) y la versión de revista 2013 (la usada, con cifras distintas). También circulan versiones de 2006-2007 (UCI, Royal Holloway) que no se usaron. La tabla principal de la versión publicada es la Tabla 2 (no «Tabla IV»). Notas de la Tabla 2 publicada: «Notes: Standard errors clustered at the department level are shown in parentheses. Variables not shown include municipality ﬁxed effects, year ﬁxed effects, log of population, and linear trends by region and municipalities cultiv […sigue en `datos/efectos.json`, campo `notas`]

### 8. `penaloza-pacheco-2022-empleo`

- **Qué mide:** Efecto sobre la tasa de empleo de los trabajadores de baja calificación (menos de 11 años de educación) de un punto porcentual más de oferta laboral migrante venezolana.
- **Valor:** -0,1
- **Unidad:** puntos porcentuales de la tasa de empleo por punto porcentual de la fuerza laboral (la tabla lo imprime como −0.001 en probabilidad)
- **Lugar y periodo:** Colombia, 2013-2019 (GEIH mensual); reapertura de la frontera en 2016. Peldaño 2; rol: ancla.
- **Documento:** Peñaloza-Pacheco, L. (2022), Living with the neighbors: the effect of Venezuelan forced migration on the labor market in Colombia, Journal for Labour Market Research 56, art. 14, doi 10.1186/s12651-022-00318-3
- **Enlace:** https://link.springer.com/content/pdf/10.1186/s12651-022-00318-3.pdf
- **Dónde:** Resumen (Abstract), p. 1 del artículo (PDF p. 1). Cifra de la tabla: p. 26 de 32 (PDF p. 26), Tabla 6 «Heterogeneous effects on the labor market», columna (1) «Employment», fila «[a] Migration effect (Sd)» (grupo base = baja calificación), −0.001*** (0.000), valor p del bootstrap salvaje [0.076]; media del grupo base 0.559
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > I show that an increase in 1 p.p of labor supply due the migratory flow caused a decline in hourly wages in Colombia of 0.4% and a negative effect of 0.1 p.p. on the employ‑ ment rate of low-skilled workers.

- **Advertencias del cotejo mecánico:** Cifra y unidad coinciden con el motor. La cita es la del Resumen porque las tablas salen revueltas en el texto extraído; la fila de la tabla, copiada de texto.txt, dice: «[a] Migration effect (Sd) − 0.001*** 0.001** 0.001*** − 0.002*** 0.001*** 0.001» seguida de «(0.000) (0.000) (0.000) (0.000) (0.000) (0.000)» (Tabla 6, p. 26): las columnas 1-3 son empleo, desempleo e informalidad con la interacción por alta calificación (grupo base = baja calificación) y las 4-6 las mismas con la interacción por mujer. La columna (1) es la de baja calificación; la (4) es del grupo base en la interacción con mujer (−0.002). SIGNIFICANCIA: −0.001*** con el e.e. agrupado por departamento (0.000, es decir meno […sigue en `datos/efectos.json`, campo `notas`]

### 9. `penaloza-pacheco-2022-salario`

- **Qué mide:** Efecto sobre el salario por hora (log) de un punto porcentual más de oferta laboral migrante venezolana (participación de venezolanos 2019 sobre fuerza laboral 2015 del departamento).
- **Valor:** -0,004 (error estándar 0,001)
- **Unidad:** log del salario por hora por punto porcentual de la fuerza laboral (−0.004 ≈ −0.4 %)
- **Lugar y periodo:** Colombia, 2013-2019 (GEIH mensual); reapertura de la frontera en 2016. Peldaño 2; rol: ancla.
- **Documento:** Peñaloza-Pacheco, L. (2022), Living with the neighbors: the effect of Venezuelan forced migration on the labor market in Colombia, Journal for Labour Market Research 56, art. 14, doi 10.1186/s12651-022-00318-3
- **Enlace:** https://link.springer.com/content/pdf/10.1186/s12651-022-00318-3.pdf
- **Dónde:** p. 10 de 32 (PDF p. 10), Tabla 2 «Effects on the labor market», panel superior, columna «Hourly wages (logs)», fila «Migration effect (Sd)»; error estándar entre paréntesis y valor p del bootstrap salvaje entre corchetes en las dos filas siguientes
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Table 2 Effects on the labor market Employment Unemployment Informality Hourly wages (logs) Migration effect (Sd) − 0.004*** − 0.001*** 0.001** 0.000 (0.001) (0.000) (0.000) (0.000) P-value wild bootstrap SE [0.041] [0.136] [0.092] [0.484]

- **Advertencias del cotejo mecánico:** Cifra, tabla, página, columna y unidad coinciden con el motor. El resumen del artículo (Abstract) dice «an increase in 1 p.p of labor supply due the migratory flow caused a decline in hourly wages in Colombia of 0.4%», y la p. 10 «I find that an increase in 1 p.p. in the share of Venezuelans caused a decrease in Colombian hourly wages of about 0.4%». LO QUE IMPRIME LA TABLA: error estándar agrupado por departamento (0.001) y valor p con bootstrap salvaje [0.041]; el coeficiente y el e.e. están redondeados a tres decimales, así que −0.004 puede ser −0.0035 a −0.0045. El «error implícito 0.002» del motor es una inferencia del valor p 0.041 (z ≈ 2.04 → e.e. ≈ 0.002), NO una cifra impresa: la ta […sigue en `datos/efectos.json`, campo `notas`]

### 10. `acemoglu-2019-democracia-crecimiento`

- **Qué mide:** Horizonte (años tras una democratización) en que se materializa la mayor parte del efecto de largo plazo de la democracia sobre el PIB per cápita (alrededor de +20 %).
- **Valor:** 25
- **Unidad:** años
- **Lugar y periodo:** panel de 175 países (muestra entre países), 1960-2010. Peldaño 3; rol: ancla.
- **Documento:** Acemoglu, Naidu, Restrepo y Robinson (2019), Democracy Does Cause Growth, Journal of Political Economy 127(1): 47-100
- **Enlace:** https://economics.mit.edu/sites/default/files/publications/Democracy%20Does%20Cause%20Growth.pdf
- **Dónde:** p. 13 del PDF (impresa 59), sección de resultados del panel dinámico, párrafo sobre la Figura 2 (tiempo del efecto de una transición permanente, con intervalo de confianza al 95 %). El +20 % está en el resumen (p. 1 del PDF, impresa 47: «democratizations increase GDP per capita by about 20 percent in the long run») y en la Introducción (p. 2: «about 20 percent higher GDP per capita in the next 25 years»). Tabla 2 (p. 14 del PDF, impresa 60), columna (3), preferida: democracia 0,787 (e.e. 0,226); efecto de largo plazo 21,240 (e.e. 7,215); efecto tras 25 años 16,895 (e.e. 5,297).
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > We ﬁnd that 25–30 years after a transition to democracy, most of the long-run gains from democracy in terms of GDP are realized and GDP is about 20 percent higher.

- **Advertencias del cotejo mecánico:** Documento: versión publicada del JPE (enero de 2019), copia en el sitio del departamento de economía del MIT; el NBER (w20004) respondió 504. El indicador 'democratización' es permanente y la dinámica es un AR(4) del log PIB; 'persistencia del proceso' en la columna 3 = 0,963. Resultados de la Tabla 2 (coeficiente de democracia ×100, e.e. entre paréntesis): col. 1 0,973 (0,294), largo plazo 35,587 (13,998), a 25 años 17,791 (5,649); col. 2 0,651 (0,248), largo plazo 19,599 (8,595), a 25 años 13,800 (5,550); col. 3 (preferida) 0,787 (0,226), largo plazo 21,240 (7,215), a 25 años 16,895 (5,297). Otros enfoques: efecto de 20 a 25 años ≈ 24 % (e.e. 7,7) con puntaje de propensión. Atención: el ho […sigue en `datos/efectos.json`, campo `notas`]

### 11. `julio-2006-regla-phi-y`

- **Qué mide:** Respuesta de la tasa de política a la brecha del producto (coeficiente γ de largo plazo de la regla), Colombia 4T2000-2T2006.
- **Valor:** 0,55 (error estándar 0,18)
- **Unidad:** puntos de tasa por punto de brecha del producto (coeficiente de largo plazo, dentro de (1−ρ){…})
- **Lugar y periodo:** Colombia, 4T2000-2T2006 (trimestral). Peldaño 2; rol: ancla.
- **Documento:** Julio (2006), The Monetary Policy Rule During the Transition to a Stable Level of Inflation: The Case of Colombia, Borradores de Economía n.º 404, Banco de la República (agosto de 2006)
- **Enlace:** https://banrep.gov.co/docum/ftp/borra404.pdf
- **Dónde:** p. 16 impresa (p. 16 del PDF), sección 3.2.2 «Results», ecuación estimada con renglones «Std. Error» y «P-Value»; columna de 0.55 (segundo coeficiente dentro de la llave). Texto de apoyo: p. 17 impresa, «the output gap stabilization parameter estimate γ = 0.55»
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > it − πt = (1-0.61){ 1.21 (πt+n|t − πt∗+n)+ 0.55 zt}+ 0.61 (it−1 − πt−1) + ηt Std. Error 0.30 0.18 0.10 P-Value 0.00 0.01 0.0

- **Advertencias del cotejo mecánico:** Rango ±1,96 e.e. = 0,20 a 0,90 (0,197 a 0,903): reproduce el del motor. El autor lo llama «more aggressive» que la respuesta a la inflación y lo liga a la recuperación de la brecha tras la caída de 1998-1999 (lo dice como característica de esa muestra). Valor p impreso: 0,01 (columna de 0,55). Verificado con la imagen de la página 16 (render del PDF): el renglón «Std. Error» trae 0,30 bajo 1,21, 0,18 bajo 0,55 y 0,10 bajo 0,61; el renglón «P-Value» trae 0,00 / 0,01 / 0,0 en las mismas columnas. Por tanto la asignación del motor (ρ 0,10; φ_π 0,30; φ_y 0,18) es la correcta. No hay «cuadro» numerado de resultados: la estimación está en una ecuación en el texto (sección 3.2.2, p. 16), con los re […sigue en `datos/efectos.json`, campo `notas`]

### 12. `villar-2005-corto-plazo-deuda-externa`

- **Qué mide:** Efecto de corto plazo del cambio del endeudamiento externo privado del año anterior sobre el cambio del crédito en pesos sobre el PIB (modelo de corrección de errores), Colombia 1976-2003.
- **Valor:** 0,64 (t = 2,18)
- **Unidad:** puntos de PIB de cambio del crédito por punto de PIB de cambio del endeudamiento externo del año anterior
- **Lugar y periodo:** Colombia, 1974-2003 (relación de largo plazo); el modelo de corrección de errores se estima sobre 1976-2003 (28 observaciones, anexo C). Peldaño 2; rol: ancla.
- **Documento:** Villar, Salamanca y Murcia (2005), Crédito, represión financiera y flujos de capitales en Colombia: 1974-2003, Desarrollo y Sociedad n.º 55, primer semestre de 2005, pp. 167-209 (CEDE, Universidad de los Andes; copia de Redalyc)
- **Enlace:** https://www.redalyc.org/pdf/1691/169114664004.pdf
- **Dónde:** p. 196 impresa (p. 31 del PDF), ecuación (4), tercer término (ΔEndExt_{t−1}) y t = (2,18) debajo; anexo C, pp. 208-209 impresas (PDF 43-44)
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > ∆Cr$t = -0,23 εt-1 + 0,06 ∆EndExtt +0,64 ∆EndExtt-1 – 0,82 ∆reprt – 0,23 ∆reprt-1 (4) (-1,82) (0,18) (2,18) (-2,52) (-0,72)

- **Advertencias del cotejo mecánico:** Signo, rezago y t verificados: el coeficiente de ΔEndExt_{t−1} es +0,64 (t = 2,18), con un solo rezago anual; el término contemporáneo ΔEndExt_t es 0,06 (t = 0,18, no significativo). Los otros términos de la ecuación 4: −0,82 Δrepr_t (t −2,52), −0,23 Δrepr_{t−1} (t −0,72) y −0,23 ε_{t−1} (t −1,82). En la etapa 2 del anexo C (antes de corregir sesgo) el coeficiente de ΔEndExt_{t−1} es el mismo 0,64 (t = 2,18) y el contemporáneo es −0,05 (t = 0,18). Con t = 2,18 el error estándar implícito es ≈ 0,29 (cálculo mío), así que ±1,96 e.e. daría ≈ 0,06 a 1,22; el rango ×0,5 y ×2 del motor (0,32 a 1,28) es de criterio. Muestra del MCE: anual 1976-2003, 28 observaciones (anexo C, p. 208), no 1974-2003. […sigue en `datos/efectos.json`, campo `notas`]

### 13. `cardenas-ostrom-2004-reciprocidad`

- **Qué mide:** Reciprocidad en un juego de recursos de uso común en veredas colombianas: aumento de la desviación propia frente a la mejor respuesta de Nash por cada unidad que reducen los otros siete jugadores en la ronda anterior; tres tratamientos.
- **Valor:** 0,371
- **Unidad:** meses en el bosque de desviación de la mejor respuesta de Nash por cada unidad de reducción promedio de los otros siete
- **Lugar y periodo:** Colombia (tres veredas rurales), verano de 1998. Peldaño 3; rol: ancla.
- **Documento:** Cárdenas y Ostrom (2004), What Do People Bring Into the Game? Experiments in the Field About Cooperation in the Commons, CAPRi Working Paper 32, IFPRI (junio de 2004); publicado luego en Agricultural Systems 82: 307-326
- **Enlace:** https://ageconsearch.umn.edu/record/51816/files/capriwp32.pdf
- **Dónde:** CAPRi Working Paper 32, pág. 30 del PDF (impresa 27), Tabla 1 («Fixed-effects with OLS estimation to explain deviations from the Nash selfish strategy»), fila «Avg reduction by other 7 players DELTAVG7»: etapa 1 = 0.3916, COM = 0.2472, REG = 0.3710, con sus valores p debajo (0.000, 0.002, 0.014). Definición de la variable en la pág. 27 del PDF (impresa 24); interpretación de los coeficientes en la pág. 31 del PDF (impresa 28).
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Table 1--Fixed-effects with OLS estimation to explain deviations from the Nash selfish strategy as a function of the layers of information in Figure 1. P-values for Ho: coeff=0 under coefficients. Dependent Variable: Deviation from the Nash Stage 1: Stage 2: Strategy—A Measure of Cooperation Rounds (2 to 9) Rounds (12 to 19) Label Variable No-COMREG COM REG Material Payoffs Game: Intercept INTERCEP 4.5314 7.1965 13.4518 0.000 0.000 0.000 Avg reduction by other 7 players DELTAVG7 0.3916 0.2472 0.3710 0.000 0.002 0.014

- **Advertencias del cotejo mecánico:** Las tres cifras del motor coinciden con la fila DELTAVG7 de la Tabla 1: 0,2472 (comunicación, COM) → 0,247; 0,3710 (regulación, REG) → 0,371; 0,3916 (etapa 1, sin comunicación ni regulación) → 0,392. El orden bajo/central/alto del motor (0,247/0,371/0,392) es solo el orden numérico de los tres tratamientos. La tabla NO trae errores estándar: solo valores p (0.000, 0.002, 0.014); no hay intervalo. Por eso tipo_rango_fuente = variacion_entre_casos. Página: el motor dice «pp. 26-27»; el texto de la tabla (rótulo y descripción) empieza en la impresa 26 y la tabla está en la impresa 27 (pág. 30 del PDF). UNIDAD DUDOSA: la definición del documento dice «DELTAVG7: Change (average reduction) in mont […sigue en `datos/efectos.json`, campo `notas`]

### 14. `rincon-2003-renta-petrolera`

- **Qué mide:** Elasticidad del componente de exportaciones de los excedentes financieros de Ecopetrol transferidos al Gobierno Nacional Central respecto al precio implícito de exportación del crudo del año anterior.
- **Valor:** 1,44
- **Unidad:** elasticidad (adimensional)
- **Lugar y periodo:** Colombia, 1991-2002 (T = 12). Peldaño 2; rol: ancla.
- **Documento:** Rincón, Berthel y Gómez (2003), Balance fiscal estructural y cíclico del Gobierno Nacional Central de Colombia, 1980-2002, Borradores de Economía n.º 246, Banco de la República (6 de junio de 2003)
- **Enlace:** https://www.banrep.gov.co/docum/ftp/borra246.pdf
- **Dónde:** p. 18 del PDF (impresa 18), sección 5.1 «Ingresos tributarios y por “excedentes financieros” de Ecopetrol» («Las elasticidades estimadas son η = 1.91 y θ = 1.44»); Anexo 3, salida 3.8 (p. 32): «Método de estimación: MCO; T=12; variable dependiente: ce; variables explicativas: pxt-1; R2 ajustado= 0.75; Constante=-0.0; θ = 1.44 *; Prueba-F=4.5*» con «*» = significativo al 10 %; nota 5 en p. 7.
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > estimadas son η = 1.91 y θ = 1.44

- **Advertencias del cotejo mecánico:** Los PDF de Borradores de Economía de este banco tienen capa de texto (no es escaneado). Texto de la nota 5 (p. 7): «Uno de nuestros comentaristas señaló la necesidad de separar también el efecto cantidad de las exportaciones. Esto no fue hecho por dos razones: primero, no es claro como diferenciar los choques a las cantidades de las cantidades observadas, ya que Colombia es una país pequeño en el mercado internacional del crudo que puede vender todo el crudo que produzca y, segundo, la muestra no es lo suficientemente grande como para evitar los problemas de utilizar una metodología alternativa como el filtro de Hodrick-Prescott sobre CE.» Los autores dicen que las muestras son «muy» pequeña […sigue en `datos/efectos.json`, campo `notas`]

### 15. `rodrik-2004-estado-de-derecho`

- **Qué mide:** Efecto del Estado de derecho (índice RULE, por desviación estándar) sobre el nivel del ingreso per cápita (log PIB per cápita 1995) en una sección cruzada de países; especificación preferida con variables instrumentales (mortalidad de colonos).
- **Valor:** 2,0 (t = 3,55)
- **Unidad:** log-puntos de ingreso per cápita por desviación estándar de Estado de derecho
- **Lugar y periodo:** muestra entre países (80 países con mortalidad de colonos en la especificación preferida; 64 y 140 en las otras), PIB per cápita de 1995 (PPP), sección cruzada. Peldaño 3; rol: sin rol en el registro.
- **Documento:** Rodrik, Subramanian y Trebbi (2004), Institutions Rule: The Primacy of Institutions over Geography and Integration in Economic Development, Journal of Economic Growth 9(2): 131-165 (versión consultada: NBER Working Paper 9305, octubre de 2002)
- **Enlace:** http://web.archive.org/web/20261119141921id_/https://www.nber.org/system/files/working_papers/w9305/w9305.pdf
- **Original (si el anterior es una copia archivada):** https://www.nber.org/system/files/working_papers/w9305/w9305.pdf
- **Dónde:** p. 6 del PDF (impresa 5), Introducción; cifra en la Tabla 2 (p. 33 del PDF, impresa 31), panel B «Two-stage least squares», fila «Institutions (RULE)», columna (6) (muestra extendida de AJR, 80 países): 2.00, t = 3.55. El texto de p. 9 del PDF (impresa 8) lo compara con el MCO: «The coefficient on institutions in the IV estimation is nearly three times as large as in the corresponding OLS estimation (2 versus 0.7)»; el 0.70 es la Tabla 2, panel A, columna (6), t = 6.86.
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Our estimates indicate that an increase in institutional quality of one standard deviation, corresponding roughly to the difference between measured institutional quality in Bolivia and South Korea, produces a 2 log-points rise in per-capita incomes, or a 6.4-fold difference-

- **Advertencias del cotejo mecánico:** NBER dio 504 en la consulta directa; el PDF salió de Wayback Machine (captura del 19-nov-2026) de la misma URL del NBER; Harvard DASH respondió 404 y el sitio de Rodrik 403. Tabla 2: «All regressors are scaled in the sense that they represent deviations from the mean divided by the standard deviation» y los errores estándar se corrigen con el procedimiento de Frankel y Romer; en la tabla se imprimen los estadísticos t bajo cada coeficiente, no errores estándar (por eso ee = null y t = 3,55). En la muestra de 140 países los instrumentos no pasan la prueba de sobreidentificación (p = 0,0071 y 0,0365). En las Tablas 4 a 6 (robustez) el coeficiente VI de RULE va de 0,90 a 2,82; en la Tabla 7 (re […sigue en `datos/efectos.json`, campo `notas`]

### 16. `knack-2002-confianza-crecimiento`

- **Qué mide:** Crecimiento anual adicional del ingreso per cápita por cada punto porcentual de confianza interpersonal (WVS), según la síntesis de Knack (2002) del resultado de Knack y Keefer (1997).
- **Valor:** 0,0833
- **Unidad:** puntos porcentuales de crecimiento anual por punto porcentual de confianza (derivado de «12 puntos de confianza ≈ 1 punto de crecimiento»: 1/12)
- **Lugar y periodo:** 29 economías de mercado de las Encuestas Mundiales de Valores (sección entre países), crecimiento 1980-92 (confianza medida en 1980-81 o 1990). Peldaño 3; rol: ancla.
- **Documento:** Knack (2002), Social Capital, Growth, and Poverty: A Survey of Cross-Country Evidence, cap. 11 de Grootaert y van Bastelaer (eds.), The Role of Social Capital in Development, Cambridge University Press; MPRA Paper 24893
- **Enlace:** https://mpra.ub.uni-muenchen.de/24893/1/MPRA_paper_24893.pdf
- **Dónde:** p. 17 del PDF (impresa 16), párrafo «Knack and Keefer (1997) and Zak and Knack (2001) provide the most extensive cross-country tests…»; mismo párrafo: «Each 7 percentage point increase in trust is associated with a 1 percentage point increase in investment's share of GDP»
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Each 12 percentage point increase in trust is associated with an increase in annual income growth of about 1 percentage point.

- **Atención:** el valor del banco no está impreso como tal en la cita (es una mediana o una resta de cifras impresas); anote en «Observación» si la cuenta se sigue de lo impreso.
- **Advertencias del cotejo mecánico:** DE SEGUNDA MANO vía Knack (2002): el valor no sale del artículo original de Knack y Keefer (1997, QJE), sino de la frase del capítulo de revisión; el resumen de Knack dice «associated with», sin error estándar. El valor_central 0,0833 es 1/12 (derivado de «12 puntos ≈ 1 punto», «about 1 percentage point»), no el 0,075 del motor (que promedia con el 0,067 no hallado). La confianza se mide como el porcentaje de encuestados que acuerda con «most people can be trusted» (valores de ≈8 % para Brasil a ≈60 % para los países nórdicos; 54,5 puntos separan a Noruega de Brasil); el mismo párrafo da 7 puntos ≈ 1 punto de la inversión como proporción del PIB. Knack y Keefer también encuentran que el impa […sigue en `datos/efectos.json`, campo `notas`]

### 17. `gomez-gonzalez-kiefer-2006-umbral-C`

- **Qué mide:** Umbral de capitalización C a partir del cual el riesgo de quiebra cae más despacio (punto de quiebre de la forma funcional lineal por tramos), crisis colombiana 1998-2001.
- **Valor:** 10,2 (intervalo 10.0 a 11.0)
- **Unidad:** % (patrimonio / activos)
- **Lugar y periodo:** Colombia, junio de 1998 a diciembre de 2001 (42 meses de observación). Peldaño 2; rol: ancla.
- **Documento:** Gómez-González y Kiefer (2006), Bank failure: Evidence from the Colombian financial crisis, CAE Working Paper n.º 06-12, Cornell University (27-oct-2006); publicado también como documento del Banco de la República / OCC (2007-2) y en Int. J. of Business and Finance Research 3(2), 2009
- **Enlace:** https://cae.economics.cornell.edu/06-12.pdf
- **Dónde:** p. 16 impresa (p. 17 del PDF), nota al pie 11 de la sección 5; también p. 17 impresa: «for these specific numbers C=10.2%. Very similar results hold for a range of values of C»
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Table 4 reports the results setting the value of C equal to 10.2 percent. Nevertheless, these results remain valid for values of C in the range from 10 to 11 percent.

- **Advertencias del cotejo mecánico:** C NO es un parámetro estimado por máxima verosimilitud: los autores lo fijan al especificar CAPL («We experimented with different values of C… the data are informative enough to identify a significant nonlinearity, but not informative enough to tie down its functional form precisely», p. 8 impresa). Es entonces un parámetro de la forma funcional y su rango (10 a 11 %) es de robustez por variación de la especificación, no un intervalo de confianza. Referencia del cuadro 1 (junio de 1998, patrimonio/activos, %): bancos, percentiles 25/50/75 = 8,7/12,8/15,4; conjunto de la muestra = 11,4/14,4/21,0; por tanto 10,2 % queda entre los percentiles 25 y 50 de los bancos y por debajo del percentil 25  […sigue en `datos/efectos.json`, campo `notas`]

### 18. `kugler-kugler-2009-aportes-empleo`

- **Qué mide:** Caída del empleo de las plantas manufactureras formales ante un aumento de la tasa de aportes de nómina (aportes/salarios), reformas de seguridad social de los años noventa.
- **Valor:** -0,3047 (error estándar 0,0933)
- **Unidad:** Δ log(empleo) por unidad de Δτ (τ en fracción de los salarios); dividido entre 100 = semielasticidad por punto porcentual de la tasa de aportes (−0.3047 → −0.0030 por punto)
- **Lugar y periodo:** Colombia, 1993-94 y 1995-96 (diferencias entre pares de años); el panel cubre 1982-1996. Peldaño 2; rol: ancla.
- **Documento:** Kugler, A. y Kugler, M. (2009), Labor Market Effects of Payroll Taxes in Developing Countries: Evidence from Colombia, Economic Development and Cultural Change 57(2): 335-358; versión NBER Working Paper 13855 (marzo de 2008)
- **Enlace:** https://web.archive.org/web/2023/https://www.nber.org/system/files/working_papers/w13855/w13855.pdf
- **Original (si el anterior es una copia archivada):** https://www.nber.org/system/files/working_papers/w13855/w13855.pdf
- **Dónde:** PDF p. 29 del NBER WP 13855 (Tabla 3 sin número impreso de página), «Table 3: Estimates of the Effects of Payroll Taxes on Wages and Employment, All Workers», columna (2) «Employment» del bloque «1990s, Expansion Years»; fila «Sector Trends = Yes, Plant Trends = No», error estándar en la línea de abajo. La frase de la p. 18 (impresa y PDF) está en notas.
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Yes No - 0.1869 - 0.3047 -0.1746 -0.2093 -0.1752 -0.2086 (0.0128) (0.0933) (0.0318) (0.0343) (0.0863) (0.0704)

- **Advertencias del cotejo mecánico:** ARCHIVO: NBER (nber.org) dio 502/504 al bajar el PDF; se usó la copia de Wayback Machine (web.archive.org) del MISMO PDF del NBER (portada «NBER WORKING PAPER SERIES, Working Paper 13855, March 2008»). Es la versión de trabajo; no se pudo abrir la publicada en EDCC 57(2), cuyas cifras o numeración de tablas podrían diferir. CIFRAS: Tabla 3 col. (2) de los noventa trae −0.2725 (0.0837), −0.3047 (0.0933), −0.3841 (0.1572): coinciden con la ficha (−0,273 [0,084], −0,305 [0,093], −0,384 [0,157]; el −0,305 es el −0.3047 redondeado). La mediana de las tres es −0.3047. UNIDAD (lectura A): el texto define τijt = Tijt/Wijt (aportes totales sobre salarios; Tabla 2: promedio 0.47 a 0.60, 'as a fraction […sigue en `datos/efectos.json`, campo `notas`]

### 19. `attanasio-2005-fa-asistencia-rural`

- **Qué mide:** Efecto de Familias en Acción sobre la asistencia escolar de niños de 12 a 17 años en zona rural (46,2 % sin FA frente a 56,3 % con FA).
- **Valor:** 10,1
- **Unidad:** puntos porcentuales
- **Lugar y periodo:** Colombia, 2002-2003. Peldaño 2; rol: ancla.
- **Documento:** Attanasio, Battistin, Fitzsimons, Mesnard y Vera-Hernández (2005), How effective are conditional cash transfers? Evidence from Colombia, IFS Briefing Note No. 54, Institute for Fiscal Studies
- **Enlace:** https://discovery.ucl.ac.uk/14766/1/14766.pdf
- **Dónde:** p. 5 impresa (p. 6 del PDF), Sección 4.1 «School attendance», Tabla 1, fila «Aged 12–17» del bloque «Rural» (46.2 % sin FA, 56.3 % con FA, impacto 10.1*); la cita es la frase de texto que repite el efecto rural y urbano porque la extracción de la tabla desordena las filas
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > The FA programme has had a very important impact on the school attendance of children of these ages, increasing it by 10.1 (5.2) percentage points in rural (urban) areas.

- **Advertencias del cotejo mecánico:** Verificado: rural 10.1 con asterisco «Statistically significantly different from zero at the 95% confidence level». La nota NO publica error estándar, IC ni tamaño de muestra para este resultado (solo asteriscos al 95 %): punto_sin_rango. La definición de «tratado» es elegibilidad (hogares SISBEN 1 con hijos 0-17 en municipio donde opera FA), no inscripción: el efecto ya incluye el ~90 % de inscripción, de modo que es un efecto de intención de tratar sobre elegibles. El efecto del texto en 8-11 años es 0.1 (rural) y 1.4 (urbano), sin asterisco. La unidad de la Tabla 1 es puntos porcentuales (la nota los escribe «percentage points» en el texto y sin unidad en la columna Impact). Nota breve de […sigue en `datos/efectos.json`, campo `notas`]

### 20. `eslava-2013-apertura-ptf`

- **Qué mide:** Ganancia de PTF manufacturera por mejor selección de plantas tras la baja arancelaria: diferencia, 1992-1998, entre el log medio de la PTF física (TFPQ) de las plantas que sobreviven con los aranceles reales y con los de 1984 (simulación dinámica, todas las plantas).
- **Valor:** 0,0207 (t = 2,15)
- **Unidad:** log de PTF (diferencia de medias de ln TFPQ; 0,0207 = 2,07 puntos log)
- **Lugar y periodo:** Colombia, 1992-1998 (años agrupados; la simulación arranca en 1985 y corre hasta 1998; los años 1986-1991 no tienen ganancia significativa: 0,0022, t = 0,30). Peldaño 2; rol: ancla.
- **Documento:** Eslava, M., Haltiwanger, J., Kugler, A. y Kugler, M. (2013), «Trade and market selection: Evidence from manufacturing plants in Colombia», Review of Economic Dynamics 16(1): 135-158 (versión publicada; antes NBER w14935 y IZA DP 4256, 2009, «Trade Reforms and Market Selection»)
- **Enlace:** https://www.econ.umd.edu/sites/www.econ.umd.edu/files/pubs/Trade_Market_selection_Evidence_Manufacturing_Colombia_RED_2013.pdf
- **Dónde:** p. 151 impresa (p. 17 del PDF) de la versión publicada (RED 2013), Tabla 6, fila 1992-1998, columna (3) «Difference» (todas las plantas, incluye entrantes posteriores a 1985); t entre corchetes
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Table 6 Average TFPQ using exit between t − 1 and t as projected by exit model. Average TFPQ (using projected TFPQit for simulated continuers and actual TFPQit for actual entrants) Sample All plants 1985 incumbents Actual tariffs (1) 1984 tariffs (2) Difference (3) Actual tariffs (4) 1986–1991 1992–1998 1986–1998 1.127 (0.8021) 1.1403 (0.9507) 1.133 (0.8722) 1.1247 (0.8023) 1.1195 (0.9518) 1.1223 (0.8743) 0.0022 [0.30] 0.0207** [2.15] 0.0106* [1.78]

- **Advertencias del cotejo mecánico:** Qué mide la cifra: NO es una descomposición de Olley-Pakes ni un coeficiente de regresión; es la diferencia entre dos medias simuladas del log de TFPQ (la PTF física, sin precios ni demanda) de las plantas que el modelo de salida predice que sobreviven, con aranceles reales vs. aranceles de 1984 (promedio de 1000 simulaciones), columna (3) «Difference» para «All plants» (incluye entrantes posteriores a 1985); la columna (6) es solo para los incumbentes de 1985. Texto de la versión publicada: «By contrast, the results show a large gain in average TFPQ between 1992 and 1998 of 2.1 log points which is signiﬁcant at the 5% level for the entire sample of plants» (p. 16 del PDF). Cautelas: (a) el  […sigue en `datos/efectos.json`, campo `notas`]

### 21. `gomez-gonzalez-kiefer-2006-capitalizacion`

- **Qué mide:** Semielasticidad del riesgo instantáneo de quiebra a la capitalización (patrimonio/activos) para entidades por encima del umbral C, crisis financiera colombiana 1998-2001.
- **Valor:** -0,0596 (error estándar 0,0302)
- **Unidad:** log-riesgo por punto porcentual de capitalización (≈ −6,0 % del riesgo por punto)
- **Lugar y periodo:** Colombia, junio de 1998 a diciembre de 2001 (42 meses de observación). Peldaño 2; rol: ancla.
- **Documento:** Gómez-González y Kiefer (2006), Bank failure: Evidence from the Colombian financial crisis, CAE Working Paper n.º 06-12, Cornell University (27-oct-2006); publicado también como documento del Banco de la República / OCC (2007-2) y en Int. J. of Business and Finance Research 3(2), 2009
- **Enlace:** https://cae.economics.cornell.edu/06-12.pdf
- **Dónde:** p. 17 impresa (p. 18 del PDF), cuadro 4 «Partial likelihood estimation results», fila CAP, columnas «Constrained model» (Coefficient, Std. Err.)
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Table 4: Partial likelihood estimation results Unconstrained model Constrained model Variable Coeﬃcient Std. Err. Coeﬃcient Std. Err. CAP -.0595 .0302 -.0596 .0302

- **Advertencias del cotejo mecánico:** Rango ±1,96 e.e. = 0,0004 a 0,1188 (magnitud): reproduce el del motor. Se verificó la versión de trabajo CAE 06-12 (la que cita el catálogo); la versión de la revista (2009) no abrió (el servidor devolvió HTML, no PDF), así que no se comprobó que el cuadro 4 sea idéntico allí. Definiciones (sección 3, pp. 7-8 impresas): CAP = patrimonio / activos, en porcentaje, medido en junio de 1998 (covariable fija en el cuadro 4); CAPL = (CAP − C) × 1[CAP ≤ C], de modo que CAP es la pendiente por encima de C (bien capitalizados) y CAP + CAPL la pendiente por debajo. Cuadro 4 (p. 17 impresa): modelo no restringido CAP −,0595 (e.e. ,0302), CAPL −,2057 (,1141); modelo restringido (sin la pendiente adiciona […sigue en `datos/efectos.json`, campo `notas`]

### 22. `mejia-restrepo-rozo-2017-aspersion`

- **Qué mide:** Hectáreas de coca que se dejan de cultivar por cada hectárea adicional asperjada con herbicida desde el aire, con la frontera de 10 km con Ecuador (sin aspersión desde 2006) como variación exógena.
- **Valor:** 0,026
- **Unidad:** hectáreas de coca menos por hectárea adicional asperjada
- **Lugar y periodo:** Colombia, 2000-2010 (efecto desde 2006). Peldaño 2; rol: ancla.
- **Documento:** Mejía, Restrepo y Rozo (2017), On the Effects of Enforcement on Illegal Markets: Evidence from a Quasi-Experiment in Colombia, World Bank Economic Review 31(2): 570-594
- **Enlace:** https://openknowledge.worldbank.org/server/api/core/bitstreams/8e662da8-c490-52f0-b1ab-c479dbccda61/content
- **Nota del enlace:** (repositorio abierto del Banco Mundial, handle 10986/30965; resumen en https://ideas.repec.org/a/oup/wbecrv/v31y2017i2p570-594..html). Versión de trabajo: https://www.cedlas.econo.unlp.edu.ar/wp/wp-content/uploads/rozo-mejia-restrepo.pdf
- **Dónde:** Versión publicada (World Bank Economic Review 31(2), p. 570-594, doi:10.1093/wber/lhv051): resumen p. 570 (PDF p. 1) y Introducción p. 571 (PDF p. 2); cálculo 33-45 ha en la sección V, p. 590 (PDF p. 21); RD Tabla 2, p. 585 (PDF p. 16); DD Tabla 3, p. 588 (PDF p. 19). Versión de trabajo del CEDLAS (23-jul-2014, 32 págs.): resumen p. 1; introducción PDF p. 3 («between 0.02 and 0.065 hectares per additional hectare sprayed»); PDF p. 16 («between 0.35 and 0.65 hectares per squared kilometer»)
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Both methodologies suggest that spraying one additional hectare reduces coca cultivation by 0.022 to 0.03 hectares in a given year.

- **Atención:** el valor del banco no está impreso como tal en la cita (es una mediana o una resta de cifras impresas); anote en «Observación» si la cuenta se sigue de lo impreso.
- **Advertencias del cotejo mecánico:** Abrí AMBAS versiones y las cifras de la tabla del motor salen de ellas. (1) VERSIÓN PUBLICADA (WBER 2017, texto abierto del Banco Mundial, archivo_fuente): el resumen y la introducción dan «0.022 to 0.03 hectares»; no es un intervalo de confianza sino el rango de dos especificaciones: RD difusa (0,3 ha/km² por 10 puntos porcentuales de probabilidad de aspersión → 0,03) y DD condicional (0,22 ha/km² → 0,022); la sección V lo traduce en «between 33 and 45 hectares would have to be sprayed» para reducir 1 ha. valor_central = 0,03 es la RD (extremo alto publicado); 0,022 es la DD. (2) VERSIÓN DE TRABAJO (CEDLAS, 23-jul-2014; fuente_trabajo.pdf y texto_trabajo.txt en esta carpeta): el resumen dic […sigue en `datos/efectos.json`, campo `notas`]

### 23. `guriev-2021-3g-voto-populista`

- **Qué mide:** Aumento de la participación de los partidos populistas en el voto parlamentario europeo por unidad de cobertura 3G del distrito (de 0 a 1).
- **Valor:** 0,115 (error estándar 0,039)
- **Unidad:** fracción del voto (0 a 1) por unidad de cobertura 3G del distrito (de 0 a 1); 0,115 = 11,5 puntos de voto
- **Lugar y periodo:** 33 países de Europa, elecciones parlamentarias 2007-2018 (102 elecciones). Peldaño 3; rol: ancla.
- **Documento:** Guriev, Melnikov y Zhuravskaya (2021), 3G Internet and Confidence in Government, Quarterly Journal of Economics 136(4): 2533-2613; borrador de oct-2020 (CEPR DP14022), copia en econ.ntu.edu.tw
- **Enlace:** https://econ.ntu.edu.tw/wp-content/uploads/2023/12/HKBU_1100721.pdf
- **Dónde:** oct-2020: pág. 68 del PDF (impresa 67), Tabla IX, fila «District 3G coverage», cols. 1 a 7 (col. 1 derecha 0.086, col. 2 izquierda 0.067, col. 3 otros −0.038, col. 4 todos 0.115). Las medias (0.136 y 0.065) están en la fila «Mean dep. var» de la misma tabla y en el texto de la pág. 41 del PDF (impresa 40). Borrador de sept-2019: pág. 22 del PDF (impresa 21), Tabla 3.
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > District 3G coverage 0.086*** 0.067*** -0.038 0.115*** 0.129*** -0.007 -0.030 (0.024) (0.022) (0.024) (0.039) (0.042) (0.012) (0.053)

- **Advertencias del cotejo mecánico:** El texto de la pág. 41 del PDF (impresa 40) trae las medias: «A decade-long increase in subnational district 3G coverage, on average, results in a 4.6- percentage-point higher vote share for right-wing populists and a 3.6-percentage-point higher vote share for left-wing populists (Columns 1 and 2). The effects are large relative to the mean vote shares for right-wing and left-wing populists, equal to 13.6% and 6.5%, respectively.». VERSIONES: en el borrador de sept-2019 la misma tabla (Tabla 3) da cifras DISTINTAS (derecha 0.069, izquierda 0.059, otros −0.012, todos 0.128 en la col. 4 de derecha+izquierda y 0.116 en la col. 5 «all populists»; medias 0.148, 0.060, 0.079; 30 países y 87 elecci […sigue en `datos/efectos.json`, campo `notas`]

### 24. `villar-2005-corto-plazo-kappa`

- **Qué mide:** Velocidad de corrección del crédito en pesos sobre el PIB hacia su equilibrio de largo plazo (coeficiente del residuo de cointegración rezagado en el modelo de corrección de errores), Colombia 1974-2003.
- **Valor:** -0,23 (t = -1,82)
- **Unidad:** fracción de la desviación que se corrige por año (coeficiente impreso con signo negativo; el parámetro del motor es su magnitud 0,23, positivo)
- **Lugar y periodo:** Colombia, 1974-2003 (relación de largo plazo); el modelo de corrección de errores se estima sobre 1976-2003 (28 observaciones, anexo C). Peldaño 2; rol: ancla.
- **Documento:** Villar, Salamanca y Murcia (2005), Crédito, represión financiera y flujos de capitales en Colombia: 1974-2003, Desarrollo y Sociedad n.º 55, primer semestre de 2005, pp. 167-209 (CEDE, Universidad de los Andes; copia de Redalyc)
- **Enlace:** https://www.redalyc.org/pdf/1691/169114664004.pdf
- **Dónde:** p. 196 impresa (p. 31 del PDF), ecuación (4), coeficiente de ε_{t−1} y t = (−1,82) debajo; detalle de las tres etapas en el anexo C, pp. 207-209 impresas (PDF 42-44)
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > ∆Cr$t = -0,23 εt-1 + 0,06 ∆EndExtt +0,64 ∆EndExtt-1 – 0,82 ∆reprt – 0,23 ∆reprt-1 (4) (-1,82) (0,18) (2,18) (-2,52) (-0,72)

- **Advertencias del cotejo mecánico:** El parámetro del motor es positivo (velocidad); el coeficiente impreso es −0,23 porque es el término de corrección de errores. Con t = −1,82 el error estándar implícito es ≈ 0,126 (cálculo mío, no impreso) y ±1,96 e.e. daría −0,48 a +0,02, es decir, el coeficiente no es significativo al 5 % (sí al 10 %); el rango ×0,5 y ×2 del motor (0,115 a 0,46) es de criterio, no estadístico. Antes de la tercera etapa (corrección de sesgo) el anexo C da −0,22 (t −1,81) en la etapa 2 (1976-2003, 28 obs., 23 g.l.). Interpretación: se corrige cerca de 23 % de la brecha entre el crédito y su equilibrio cada año (vida media ≈ 2,6 años, cálculo mío). Definiciones (p. 193 y anexo C, pp. 207-209 impresas): Cr$ =  […sigue en `datos/efectos.json`, campo `notas`]

### 25. `ortega-scartascini-2015-correo`

- **Qué mide:** Efecto de ser asignado a un correo electrónico de cobro sobre la probabilidad de pagar algo de una deuda tributaria declarada (ITT).
- **Valor:** 0,153 (error estándar 0,01)
- **Unidad:** diferencia en probabilidad de pagar algo (0.153 = 15.3 puntos porcentuales) frente al control
- **Lugar y periodo:** Colombia, campaña de cobro de la DIAN sobre deudas de 2011 a 2013. Peldaño 2; rol: ancla.
- **Documento:** Ortega, D. y Scartascini, C. (2015), Don't Blame the Messenger: A Field Experiment on Delivery Methods for Increasing Tax Compliance, IDB Working Paper Series IDB-WP-627 (octubre de 2015); versión de 2020 en Journal of Economic Behavior & Organization 170: 286-300
- **Enlace:** https://web.archive.org/web/2023/https://publications.iadb.org/publications/english/document/Dont-Blame-the-Messenger-A-Field-Experiment-on-Delivery-Methods-for-Increasing-Tax-Compliance.pdf
- **Original (si el anterior es una copia archivada):** https://publications.iadb.org/publications/english/document/Dont-Blame-the-Messenger-A-Field-Experiment-on-Delivery-Methods-for-Increasing-Tax-Compliance.pdf
- **Dónde:** p. 15 impresa (PDF p. 18), Tabla 2 «ITT Results», panel inferior, fila «Email», columna [1] «Paid» sin controles (columna [2] con controles = 0.148); e.e. entre paréntesis en la línea de abajo
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Email 0.153*** 0.148*** 0.110*** 0.111*** 0.135*** 0.133*** 2.042*** 1.967*** 0.139*** 0.133*** (0.01) (0.01) (0.01) (0.01) (0.01) (0.02) (0.09) (0.09) (0.01) (0.00)

- **Advertencias del cotejo mecánico:** ARCHIVO: publications.iadb.org dio 403 (Cloudflare) al bajar el PDF; se usó la copia de Wayback Machine (web.archive.org) del MISMO PDF del BID (portada «IDB WORKING PAPER SERIES Nº IDB-WP-627, October 2015»). Es el documento de trabajo; no se abrió la versión del JEBO 2020 (puede diferir en cifras y numeración de tablas). TABLA: «Table 2. ITT Results», p. 15 impresa (PDF p. 18). Columnas [1]-[2] = «Paid»; la fila superior es el tratamiento agrupado, la inferior cada tratamiento por separado; las columnas impares NO traen controles y las pares sí (fila «Controls» No/Yes; «Even columns include Liabilities (in log), Taxpayer type (firms), Type of tax dummies, Pre-payments (in logs), Wrong Info […sigue en `datos/efectos.json`, campo `notas`]

### 26. `miller-2013-visita-preventiva`

- **Qué mide:** El régimen subsidiado de salud (inscripción) aumenta la probabilidad de una visita médica preventiva en el último año (+29 puntos, +75 % sobre la media de los no inscritos) y las visitas de control de crecimiento (+1,50 por año).
- **Valor:** 0,29 (error estándar 0,11)
- **Unidad:** probabilidad (fracción; 0.29 = 29 puntos porcentuales), no visitas por persona-año
- **Lugar y periodo:** Colombia, ECV 2003 (visita preventiva) y DHS 2005 (controles de crecimiento). Peldaño 2; rol: sin rol en el registro.
- **Documento:** Miller, Pinto y Vera-Hernández (2013), Risk Protection, Service Use, and Health Outcomes under Colombia's Health Insurance Program for the Poor, American Economic Journal: Applied Economics 5(4): 61-91 (versión: manuscrito aceptado en formato AEJ, UCL Discovery)
- **Enlace:** https://discovery.ucl.ac.uk/id/eprint/1389216/1/RiskProtectionServiceUse_preview.pdf
- **Dónde:** Tabla 4 «Use of Preventive Medical Care and Health Status», fila «2SLS Estimate, Subsidized Regime Enrollment», columna 1 «Preventive Physician Visit» (0.29***, e.e. 0.11) y columna 2 «Number of Growth Dev. Checks Last Year» (1.50**, e.e. 0.69); p. 47 del PDF del manuscrito aceptado en formato AEJ (UCL Discovery, sin paginación impresa; el texto que la comenta está en la p. 24 del PDF); el artículo publicado es AEJ: Applied Economics 5(4): 61-91
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > 2SLS Estimate, Subsidized Regime Enrollment 0.29*** 1.50** -1.40** -0.18 -0.06 0.26 [0.11] [0.69] [0.65] [0.17] [0.18] [0.29]

- **Advertencias del cotejo mecánico:** Frase del texto (p. 24 del PDF): «Specifically, SR enrollment is associated with a 29 percentage point increase in the probability of a preventive physician visit in the past year (a 75% increase; α=0.01). Importantly, the SR is also associated with 1.50 more growth-monitoring and well-care visits in the past year, a 50% increase relative to uninsured children (α=0.05).» Gasto de bolsillo: «SR enrollment lowers mean inpatient spending by about 60,000 pesos (α=0.10), around a 30% reduction among those using any inpatient services» y reduce la variabilidad del gasto hospitalario (α=0.05); sin efecto significativo en gasto ambulatorio (Tabla 3, Panel A). Versión abierta consultada: manuscrito a […sigue en `datos/efectos.json`, campo `notas`]

### 27. `guriev-2021-3g-sin-censura`

- **Qué mide:** Efecto de la cobertura 3G regional sobre la confianza en el gobierno nacional en países SIN censura de internet, y término cruzado con la censura.
- **Valor:** -0,1 (error estándar 0,023)
- **Unidad:** cambio en la probabilidad (0 a 1) de confiar por unidad de cobertura 3G; la interacción es por unidad de cobertura y por la ficticia de censura (0/1)
- **Lugar y periodo:** 116 países (los sin censura de internet; los censurados entran con la interacción; el texto no nombra a Colombia), 2008-2017. Peldaño 3; rol: ancla.
- **Documento:** Guriev, Melnikov y Zhuravskaya (2021), 3G Internet and Confidence in Government, Quarterly Journal of Economics 136(4): 2533-2613; borrador de oct-2020 (CEPR DP14022), copia en econ.ntu.edu.tw
- **Enlace:** https://econ.ntu.edu.tw/wp-content/uploads/2023/12/HKBU_1100721.pdf
- **Dónde:** oct-2020: pág. 64 del PDF (impresa 63), Tabla V, panel A («Time-variant dummy for internet censorship»), col. 1 (Confidence in national government): «Regional 3G coverage» −0.100*** (0.023); «Regional 3G coverage × Internet censorship dummy» 0.105** (0.041). Borrador de sept-2019: pág. 21 del PDF (impresa 20), Tabla 2, panel A, col. 1, mismas cifras.
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Panel A: Time-variant dummy for internet censorship Regional 3G coverage -0.100*** -0.057*** -0.117*** -0.054*** -0.081*** -0.082*** (0.023) (0.016) (0.021) (0.016) (0.016) (0.016) Regional 3G coverage × 0.105** 0.037 0.173*** 0.054* 0.093*** 0.094*** × Internet censorship dummy (0.041) (0.029) (0.043) (0.029) (0.034) (0.035)

- **Advertencias del cotejo mecánico:** El −0,100 del motor SÍ es el impreso (la tabla trae tres decimales: −0.100***), y el 0,105 también. ACTUALIZAR RANGO: el motor dice «error estándar no leído»; en la Tabla V sí están: 0,023 para la cobertura 3G y 0,041 para la interacción (clústeres de región y de país-año). Lectura del artículo (p. 27): «The coefficients on 3G, indicating the effect of 3G without internet censorship, are negative and statistically significant, whereas the coefficients on the interaction term of 3G coverage with internet censorship, indicating the difference between the effects with and without internet censorship, are positive ... and of similar magnitude in absolute value to the direct effect of 3G» (−0,100 […sigue en `datos/efectos.json`, campo `notas`]

### 28. `uniandes-icbf-2017-de-cero-a-siempre`

- **Qué mide:** Efecto inmediato (2013) de la expansión de cupos de atención integral de De Cero a Siempre sobre el lenguaje receptivo (TVIP) de niños de cohortes completamente expuestas: +0,25 desviaciones estándar (ITT); sin efecto significativo en 2016.
- **Valor:** 0,25 (error estándar 0,11)
- **Unidad:** desviaciones estándar del puntaje estandarizado de TVIP
- **Lugar y periodo:** Colombia, 2011-2013 (efecto inmediato, ELCA 2013) y 2016 (mediano plazo). Peldaño 2; rol: sin rol en el registro.
- **Documento:** Bernal, Ramírez y Arias (2017), Impactos de la estrategia «De Cero a Siempre» sobre el desarrollo integral de los niños y niñas en primera infancia, Universidad de los Andes e ICBF, 13 de diciembre de 2017
- **Enlace:** https://www.icbf.gov.co/system/files/evaluacion_de_impacto_de_cero_a_siempre_-_elca_uniandes_2017_1.pdf
- **Dónde:** p. 33 impresa (p. 33 del PDF), texto bajo el Cuadro 5 «Resultados principales», Panel A (2013), fila «Lenguaje receptivo (puntaje estandarizado)», columna ITT sin controles: 0,25** con e.e. (0.11); N=2.356; media de controles 0,05. Panel B (2016): 0,06 y 0,12, sin asteriscos. Las conclusiones están en las pp. 41-43 (el párrafo «Los resultados indican un efecto positivo y significativo sobre lenguaje receptivo en 2013» está en la p. 42 del PDF)
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > El efecto de 0,25 desviaciones estándar (DE) es estadísticamente al 95% de confianza y equivale a cerca de 4 puntos crudos de la prueba.

- **Advertencias del cotejo mecánico:** Verificado contra el informe del ICBF/Uniandes (13-dic-2017). El «≈ 1 DE para los tratados» es el efecto TOT (1,10 sin controles; 1,19 con controles): el texto dice «se observa que es un poco mayor a 1 DE»; el TOT se obtiene dividiendo el ITT por el aumento de la cobertura de educación inicial integral entre 2011 y 2013, por lo que no es una estimación independiente. El efecto de 2016 no es significativo (0,06 y 0,12 DE) y el texto explica que no hubo ganancias adicionales, posiblemente porque los niños pasaron al sistema formal; al excluir Bogotá, Medellín y Barranquilla aparecen efectos positivos al 90 % en 2016 (p. 42). El efecto equivale, según el informe, a reducir 25 % la brecha verbal […sigue en `datos/efectos.json`, campo `notas`]

### 29. `hernandez-romero-2024-cuentas-ahorro`

- **Qué mide:** Un estímulo aleatorio (SMS y llamadas con ayuda paso a paso) para pasar del pago en efectivo de Ingreso Solidario al depósito en una cuenta de ahorro digital subió la tenencia de cuentas de ahorro digitales en 7,9 puntos porcentuales, un 28 % más que el control.
- **Valor:** 7,9 (error estándar 1,4)
- **Unidad:** puntos porcentuales
- **Lugar y periodo:** Colombia, aleatorización en nov-2020; intervención abr-sep 2021; encuesta feb-mar 2022. Peldaño 2; rol: ancla.
- **Documento:** Hernández Romero, Vera-Cossio, Hoffmann y Pecha (2024), The Promises of Digital Bank Accounts for Low-income Individuals, IDB Working Paper Series No. IDB-WP-1568, enero de 2024 (DOI 10.18235/0005521)
- **Enlace:** https://publications.iadb.org/publications/english/document/The-Promises-of-Digital-Bank-Accounts-for-Low-income-Individuals.pdf
- **Nota del enlace:** (el sitio del BID da 403 por Cloudflare; el archivo se bajó de la copia de Internet Archive del 30-jun-2024: https://web.archive.org/web/20240630125219id_/https://publications.iadb.org/publications/english/document/The-Promises-of-Digital-Bank-Accounts-for-Low-income-Individuals.pdf)
- **Dónde:** p. 14 impresa (p. 18 del PDF), sección 4 «Effects on Direct Deposits and Bank Account Ownership», y Tabla 2 col. (4) «Digital Savings Account», fila «Treatment»: 0.079*** (0.014), N=4,272, media de control 0.285 (p. 31 impresa, p. 35 del PDF)
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Furthermore, column 4 shows that the probability of owning a digital savings account (targeted by the intervention) is 7.9 percentage points higher for the treatment group than the control group, representing a 28 percent increase in the ownership of digital savings accounts.

- **Advertencias del cotejo mecánico:** El 28 % del motor es el efecto relativo de la intención de tratar: 0.079 / 0.285 de media de control (el texto lo publica en la p. 14). El coeficiente publicado en puntos es 7.9 (e.e. 0.014 en fracción), de ahí que valor_central sea 7.9 puntos y el 28 % vaya en otras_especificaciones. Es efecto de ESTÍMULO (intención de tratar): el tratado recibió SMS y llamadas, no la cuenta. Población distinta de la de la regresión discontinua de IPA (β_IS, +14 puntos de apertura): aquí la población son 139.256 hogares inicialmente «inalcanzables» que cobraron su primer pago en efectivo en sept-2020; se restringió a municipios con más beneficiarios que la mediana (129.900 hogares), se sortearon 29.914 y la […sigue en `datos/efectos.json`, campo `notas`]

### 30. `rincon-2003-elasticidad-recaudo`

- **Qué mide:** Elasticidad de los ingresos tributarios brutos del Gobierno Nacional Central al PIB real, Colombia, 1970-2002 (Box-Cox no restringido, evaluada en las medias).
- **Valor:** 0,96
- **Unidad:** elasticidad (adimensional)
- **Lugar y periodo:** Colombia, 1970-2002 (T = 33); el balance fiscal analizado es 1980-2002. Peldaño 2; rol: ancla.
- **Documento:** Rincón, Berthel y Gómez (2003), Balance fiscal estructural y cíclico del Gobierno Nacional Central de Colombia, 1980-2002, Borradores de Economía n.º 246, Banco de la República (6 de junio de 2003)
- **Enlace:** https://www.banrep.gov.co/docum/ftp/borra246.pdf
- **Dónde:** p. 32 del PDF (Anexo 3, salida 3.6, «Estimación de elasticidad»): MCO del modelo doble logarítmico, T = 33; el símbolo de la elasticidad no sale en el texto extraído, es el «ε̂ = 0.96 *». La Gráfica 4 (p. 17) da ≈ 0,8 a mediados de los ochenta y > 1 a finales de los noventa; el 1,77 es el Box-Cox del Anexo 3 (p. 30)
- **Cita literal** (tal como la extrajo el cotejo mecánico):

  > Método de estimación: MCO; T=33; variable dependiente: i; variables explicativas: yt, ∧ dum91, dum99; R2 ajustado= 0.97; ε = 0.96 *;

- **Advertencias del cotejo mecánico:** Cambio de central hecho por el coordinador: el agente de lote había puesto 1,77 (Box-Cox no adoptado por los autores); el central pasa a 0,96, que es la estimación que los autores usan (elasticidad unitaria no rechazada). El texto del Anexo 3 salió de la capa de texto del PDF (no es escaneado). Valores de la salida del Box-Cox: constante -506,8; PIBR 192,3; tendencia 0,0; λ1 0,08; λ2 -0,4; λ3 10,1; FMV -156,1; R² ajustado 0,99; elasticidad 1,77. Pruebas LR: doble log (λ1=λ2=0) FMV -159, LR -6,2 «No rechazar al 1%»; lineal FMV -161, LR -10,2 «Rechazar»; no lineal FMV -163, LR -13,4 «Rechazar» (los signos negativos de LR son como se imprimen; el LR debería ser positivo, lo que indica un error  […sigue en `datos/efectos.json`, campo `notas`]

---

Este archivo lo escribe `tools/auditoria30.py`; si se regenera con otra semilla se pierden las anotaciones: guarde antes una copia con los cotejos ya hechos.
