# H3 · Hueco: la detección judicial (del hecho a la condena) para corrupción, delitos electorales y homicidio

> Agente hueco-3 · 5-dic-2026 · Catálogo: `datos/catalogo/H3.json` (20 entradas, formato del encargo) · Muestras y tablas municipales solo en `trabajo-local/fuentes/hueco-3/`, nunca en el repo · Módulos: opinion, estado, alianzas, politica (M6 sanción esperada, M3 detección del desvío, M8 costo de exposición, M5 delitos electorales).

**El hueco, en una línea.** La detección (capacidad judicial × pena) entra en tres motores y no tenía un solo dato; `FUENTES-MOTOR` (g.3) daba por no validables las tasas de falso positivo y de falso negativo. Hay datos: la Fiscalía publica el embudo completo por municipio y año desde 2010, y con la Rama Judicial, el CEJ, el DANE y el Código Penal se arma casi toda la cadena. Lo que no hay es la **pena que se cumple** (no hay fechas ni años de condena) ni nada anterior a 2010 o sobre aforados.

## 1. Qué existe

**A. El embudo de la Fiscalía (datos abiertos del SPOA, Ley 906).** Tres bases de datos.gov.co, sin token y con API de agregación, que se enlazan por el identificador anonimizado del proceso:
- *Procesos V3* (`dbdv-iihs`): 23.918.639 filas proceso-delito creadas desde 2010, con código DANE del municipio del hecho, delito, etapa (indagación, investigación, juicio, ejecución de penas) y estado (activo o inactivo).
- *Procesados V3* (`piva-db2c`): 16.619.534 registros de personas, con categoría (indiciado, imputado, acusado, sentenciado) y **tipo de sentencia** (condenado, absuelto, sancionado). Es lo que convierte la etapa en un resultado.
- *Víctimas V3* (`hr73-zqjf`): 18.114.060 registros; sirve poco (ver trampas).

**B. La capacidad que procesa el embudo.** La Rama Judicial publica el movimiento de procesos penales despacho a despacho (ingresos, egresos e inventario), con páginas anuales de 2014 a 2026 y un histórico agregado desde 1993. El CEJ da fiscales por habitante y la provisionalidad (2024). INPEC da el hacinamiento por establecimiento (2022-2026).

**C. Los hechos y el primer eslabón.** Para el homicidio hay un denominador independiente de la Fiscalía (MinDefensa 2003-2026 y Medicina Legal 2015-2024). Para los delitos con víctima personal, la ECSC del DANE mide cuánto se denuncia (30,8 %). Para la corrupción y los delitos electorales **no hay denominador**: nadie mide los hechos que nunca entran.

**D. La sanción y su costo.** El Código Penal da la pena (rangos en meses); el Consejo de Estado da las pérdidas de investidura 1991-2022; la base de «Cuentas Claras» del CNE (2019) da el dinero de campaña; la Policía da las capturas (flagrancia).

**E. Estudios para el costo de exposición y el freno de Becker** (Becker 1968; Olken 2007; Avis, Ferraz y Finan 2018; Ferraz y Finan 2008; Chalfin y McCrary 2017): todos fuera de Colombia, con efectos de la detección sobre la corrupción.

## 2. Columna vertebral

1. **Procesos V3 + Procesados V3** (`fgn-procesos-v3`, `fgn-procesados-v3`). El embudo por municipio, año de creación y delito, con etapa y sentencia. Es la columna: sin ella no hay nada.
2. **Rama Judicial, movimiento penal** (`rama-judicial-movimiento-procesos-penal`). La capacidad: 401 juzgados penales del circuito, con 155.977 ingresos, 130.266 egresos y 149.003 procesos en inventario (2022). Egresos sobre ingresos: 0,835.
3. **CEJ, informe SPOA 2024** (`cej-informe-spoa-2024`). Control independiente del embudo y ancla de capacidad (8,9 fiscales por 100 mil, 79,9 % en provisionalidad, 81,9 % de los evacuados archivados).
4. **ECSC del DANE** (`dane-ecsc-cifra-oculta`). El primer eslabón: 30,8 % de las víctimas denuncia; 69,2 % es cifra oculta.
5. **Código Penal** (`ley-599-2000-codigo-penal`). La pena: peculado por apropiación 96-270 meses, cohecho propio 80-144, concusión 96-180, homicidio 208-450, delitos electorales 4-9 años.
6. **Denominadores del homicidio** (`mindefensa-homicidio-m8fd-ahd9`, `inmlcf-presuntos-homicidios-vtub-3de2`). Sin ellos el embudo del homicidio sale 2,3 a 2,7 veces inflado.

## 3. Tabla de fuentes

| id | Qué es | Cobertura | Unidad | Acceso | Verificado |
|---|---|---|---|---|---|
| `fgn-procesos-v3` | Noticias criminales del SPOA: etapa, estado, delito, municipio | 2010-2026 (corte 30-nov-2026) | proceso-delito con código DANE | abierto, API | accesible |
| `fgn-procesados-v3` | Procesados y tipo de sentencia | 2010-2026 | persona-proceso-delito | abierto, API | accesible |
| `fgn-victimas-v3` | Víctimas; caracterización del homicidio | 2010-2026 (homicidio útil solo desde 2018) | víctima-proceso-delito | abierto, API | accesible (calidad baja) |
| `fgn-portal-estadisticas` | Página de estadísticas de la Fiscalía | 2026 | portal | abierto | accesible |
| `rama-judicial-movimiento-procesos-penal` | Ingresos, egresos e inventario por juzgado | 1993-2026 (despacho a despacho en los archivos anuales; solo se abrió 2022) | despacho-año, sin DANE | abierto, xlsx | accesible |
| `cej-informe-spoa-2024` | Informe del CEJ sobre el SPOA en 2024 | 2024 | nacional | abierto (nota web; sin pdf) | solo_pagina |
| `dane-ecsc-cifra-oculta` | Victimización, denuncia y cifra oculta | 2020-2024 verificados | individuo; 13 ciudades | abierto, microdatos | accesible |
| `policia-capturas-3jdh-nmwu` | Capturas por conducta y municipio | 2010-jul 2026 | evento | abierto, API | accesible |
| `mindefensa-homicidio-m8fd-ahd9` | Víctimas de homicidio por municipio y fecha | 2003-2026 | evento | abierto, API | accesible |
| `inmlcf-presuntos-homicidios-vtub-3de2` | Presuntos homicidios (Medicina Legal) | 2015-2024 | individuo | abierto, API | accesible |
| `consejo-estado-perdida-investidura` | Pérdidas de investidura de congresistas | 1991-2022 (+2023) | decisión | abierto, API | accesible |
| `inpec-poblacion-intramural-ux6v-gpit` | Capacidad y hacinamiento por establecimiento | 2022-2026 | establecimiento-mes | abierto, API | accesible |
| `cne-cuentas-claras-ingresos-2019` | Ingresos de campañas locales | 2019 | ingreso de campaña | abierto, API | accesible |
| `ley-599-2000-codigo-penal` | Penas del Código Penal | vigente | norma | abierto | accesible |
| `moe-cartilla-delitos-electorales` | Cartilla de delitos electorales | 2023 | documento | abierto | solo_pagina |
| `becker-1968-crime-and-punishment` | Teoría de la sanción esperada | 1968 | estudio | abierto (resumen) | solo_pagina |
| `olken-2007-monitoring-corruption` | Auditoría y gasto no explicado | Indonesia | estudio | abierto (resumen) | solo_pagina |
| `avis-ferraz-finan-2018-audits` | Auditorías y corrupción posterior | Brasil | estudio | abierto (resumen) | solo_pagina |
| `ferraz-finan-2008-exposing-corrupt-politicians` | Divulgación de auditorías y reelección | Brasil | estudio | abierto (resumen) | solo_pagina |
| `chalfin-mccrary-2017-criminal-deterrence` | Revisión de la disuasión | EE.UU. y otros | estudio | abierto (resumen) | solo_pagina |

Las bases de sanción y de control disciplinario y fiscal (SIRI de la Procuraduría, hallazgos de las contralorías, SECOP) están en F03 (`pgn-siri-antecedentes`, `agr-auditorias-hallazgos`, `secop-*`) y no se repiten aquí.

## 4. Cifras ancla medidas por mí

Todas salen de la API de datos.gov.co con corte al 30-nov-2026 (agregaciones SODA), salvo las que dicen otra fuente. «Núcleo de corrupción» es una definición mía: peculado, cohecho, concusión, contrato sin requisitos legales, interés indebido, enriquecimiento ilícito de servidor, tráfico de influencias, celebración indebida y fraude de subvenciones, dentro del título de administración pública.

### 4.1 El embudo por familia de delitos (2010-2026)

| Familia | Procesos | Indagación | Investigación | Juicio | Ejecución | Procesados | Condenados | Absueltos | Condenado sobre (condenado + absuelto) |
|---|---|---|---|---|---|---|---|---|---|
| Todos los delitos | 23.918.639 | 91,7 % | 0,7 % | 3,6 % | 3,9 % | 16.619.534 | 1.161.704 | 223.057 | 83,9 % |
| Administración pública (todo) | 540.112 | 88,8 % | 1,5 % | 6,7 % | 3,0 % | n.d. | 21.016 | 6.217 | 77,2 % |
| Núcleo de corrupción | 136.632 | 84,5 % | 2,3 % | 8,6 % | 4,6 % | 144.462 | 10.558 | 3.011 | 77,8 % |
| Delitos electorales | 21.025 | 96,5 % | 0,6 % | 1,9 % | 0,9 % | 14.898 | 400 | 173 | 69,8 % |
| Homicidio (art. 103, con agravantes) | 588.919 | 82,2 % | 1,9 % | 5,8 % | 10,1 % | 220.535 | 67.677 | 10.761 | 86,3 % |

Se reprodujeron los números de la prueba del encargo: 539.818 procesos de administración pública (más 294 de una variante del título, 540.112 en total) en 1.123 códigos, 88,8 / 6,7 / 3,0 % y 21.025 electorales. De los de indagación en administración pública, 287.955 (53 % del total) están «inactivos»: archivados, suspendidos o terminados.

**Lectura por delito (administración pública).** El embudo no es parejo: omisión del agente retenedor es un delito tributario (115.311 procesos, 21 % del título); abuso de autoridad (92.285) casi nunca sale de indagación (99,7 %); peculado por apropiación (34.354) tiene 85,8 % en indagación, 8,3 % en juicio y 4,0 % en ejecución; cohecho por dar u ofrecer (14.511) tiene 39 % en juicio o ejecución porque es flagrancia: la Policía registra 9.001 capturas por él, contra 2.483 por peculado por apropiación (que tiene 34.354 procesos). Para el motor de desvío, el cohecho por dar u ofrecer no mide detección de la fuga.

### 4.2 La curva de maduración del núcleo de corrupción (por año de creación)

La etapa y la sentencia son una foto de hoy; la cohorte vieja ya tuvo tiempo. Por eso hay que leer por edad de la cohorte.

| Año de creación | Edad (años) | Procesos | Siguen en indagación | Llegaron a juicio o ejecución | Procesados | Condenados | Condenados / procesados |
|---|---|---|---|---|---|---|---|
| 2010 | 16 | 5.298 | 83,7 % | 14,7 % | 6.809 | 716 | 10,5 % |
| 2012 | 14 | 7.653 | 88,8 % | 10,0 % | 9.080 | 658 | 7,2 % |
| 2014 | 12 | 7.120 | 78,8 % | 18,0 % | 9.013 | 1.094 | 12,1 % |
| 2016 | 10 | 8.988 | 78,6 % | 18,2 % | 11.821 | 1.333 | 11,3 % |
| 2017 | 9 | 10.892 | 80,3 % | 17,2 % | 12.827 | 1.319 | 10,3 % |
| 2019 | 7 | 9.141 | 83,1 % | 15,2 % | 9.972 | 799 | 8,0 % |
| 2021 | 5 | 7.497 | 83,8 % | 14,0 % | 4.952 | 167 | 3,4 % |
| 2023 | 3 | 7.476 | 85,9 % | 11,9 % | 6.418 | 127 | 2,0 % |
| 2025 | 1 | 8.271 | 91,4 % | 7,3 % | 7.047 | 36 | 0,5 % |

En las cohortes de 2014 a 2017 (maduras): 17,5 % de los procesos llegó a juicio o ejecución y 10,9 % de los procesados está condenado. La proporción llega a su meseta (10 a 12 %) hacia los 9 años de edad. Delitos electorales, cohortes 2010-2019: 9.644 procesados, 363 condenados (3,8 %). Homicidio, cohortes 2010-2018: 36,0 a 39,6 % de los procesados condenado, que equivale a 0,29 a 0,49 condenados por víctima (MinDefensa).

### 4.3 Territorio

- Núcleo de corrupción: 1.120 municipios con al menos un proceso; 13.383 pares municipio-año con proceso; 875 municipios con al menos uno en juicio o ejecución; 598 de 1.117 con al menos un condenado. En los 82 municipios con 200 o más procesados, condenados sobre procesados tiene percentil 10 de 1,3 %, mediana de 5,6 % y percentil 90 de 14,8 %.
- La concentración es alta y es de lugar del hecho, no de la entidad: Bogotá reúne el 21 % de los procesos de administración pública y los diez primeros municipios el 50 %.
- Delitos electorales: 1.103 municipios con procesos y 242 con alguno en juicio o ejecución; 103 con al menos un condenado.

### 4.4 Ciclo electoral (validación para M5)

Los hechos electorales por mes del hecho se concentran en octubre de los años de elecciones locales (2011: 1.553; 2015: 1.251; 2019: 1.327; 2023: 1.993) y en marzo de los de Congreso (2010: 539; 2014: 360; 2018: 478; 2022: 647; 2026: 715). Los tres delitos más frecuentes: corrupción de sufragante (4.618), fraude en inscripción de cédulas (4.182) y constreñimiento al sufragante (3.160). La financiación con fuentes prohibidas y la violación de topes suman 333 procesos en 17 años, 97 % en indagación.

### 4.5 Cotas observadas de los falsos positivos y los falsos negativos (el punto de g.3)

| Qué | Cota | Valor | Fuente | Qué no es |
|---|---|---|---|---|
| Falso negativo 1: el hecho no entra | Cifra oculta | 69,2 % de las víctimas no denuncia (30,8 % sí; en ciudades de 24,0 % a 43,1 %) | ECSC 2024, ref. 2023 | No cubre corrupción ni delitos electorales |
| Falso negativo 2: entra y no se esclarece | Procesos que nunca salen de indagación | 78,6 a 80,3 % del núcleo de corrupción en las cohortes de 2014 a 2017; 93,2 % de los casos activos de todos los delitos en 2024 | Procesos V3; CEJ | La indagación inactiva puede ser archivo legítimo |
| Falso negativo 2b: no se identifica a nadie | Archivos por imposibilidad de identificar el sujeto | 53 % de los archivos de 2024 | CEJ | Todos los delitos |
| Falso positivo 1: denuncia infundada | Archivos por atipicidad o inexistencia del hecho | 42,8 % de los archivos de 2024 | CEJ | Incluye denuncias mal calificadas, no solo las de mala fe |
| Falso positivo 2: acusación que no prospera | Absoluciones | 22,2 % de las decisiones de fondo del núcleo de corrupción; 56,6 % de los juicios orales completos de 2024 | Procesados V3; CEJ | Los condenados incluyen preacuerdos y aceptaciones (49,4 % de las condenas de 2024) |
| Falso positivo 3: condena errónea | Sin dato | n.d. | n.d. | No es observable en estas bases |

Entonces `FUENTES-MOTOR` g.3 puede cambiar de «sin validar» a «con cota observada» para el falso negativo (parcial: no hay denominador de hechos de corrupción) y para el falso positivo de la acusación; el falso positivo de la condena sigue sin dato.

### 4.6 Validaciones cruzadas que hice

- Fiscalía contra CEJ: entraron 1,90 millones de filas en 2024 (CEJ: 1,87 millones de noticias); 94,7 % de las filas de 2024 están en indagación (CEJ: 93,2 % de los casos activos).
- Víctimas de homicidio, Fiscalía contra Medicina Legal: la Fiscalía supera a Medicina Legal entre 9 % y 27 % (2018-2024). MinDefensa difiere de Medicina Legal hasta 6,2 % en uno u otro sentido, en cualquier año de 2015-2024.
- Procesos de homicidio contra víctimas: 28 a 40 mil procesos por año de creación frente a 12 a 16 mil víctimas; el 68,4 % de los procesos nace de actos urgentes.

### 4.7 Capacidad (2022, juzgados penales)

| Tipo de juzgado | Despachos | Ingresos | Egresos | Inventario final | Egresos / ingresos | Inventario / egresos |
|---|---|---|---|---|---|---|
| Circuito | 401 | 155.977 | 130.266 | 149.003 | 0,835 | 1,14 |
| Municipal | 310 | 203.285 | 169.759 | 102.314 | 0,835 | 0,60 |
| Especializado | 77 | 17.027 | 14.733 | 12.545 | 0,865 | 0,85 |
| Municipal de control de garantías | 289 | 280.857 | 233.312 | 6.286 | 0,831 | 0,03 |

Una evacuación de 0,83 significa que de cada 100 procesos que entran quedan sin salir 17 en el año. Es el parámetro de la cola que se acumula en juicio.

## 5. Cómo se usaría cada fuente

**M6 · Sanción esperada (freno de Becker).** La ecuación esqueleto es `S = π_proceso × π_condena × pena efectiva × δ^edad`. Con estos datos:
- `π_proceso` (el hecho llega a ser noticia criminal): ECSC, 0,31, solo para delitos con víctima personal (**parámetro**). Para corrupción no hay medida: se queda como parámetro libre con rango, y la entrada a la Fiscalía es en buena parte de oficio o compulsa de copias (14,9 % en administración pública y 20,4 % en electorales).
- `π_condena` por persona procesada: corrupción 0,109 (cohortes 2014-2017; 0,099 a 0,121 por año), delitos electorales 0,038, homicidio 0,36 a 0,40 (**calibración**: el modelo debe reproducir estas proporciones por cohorte; **validación**: las cohortes de 2010 a 2013 caen en el rango 7 a 11 %). Es cota inferior si parte de las denuncias es infundada; la cota superior es la razón de condena entre las decisiones de fondo (0,78).
- `δ^edad`: la meseta se alcanza a los 9 años. En el motor, la condena llega con rezago de casi una década, lo que debilita el freno de un funcionario con horizonte corto.
- `pena efectiva`: rangos del Código Penal en meses. La rebaja por preacuerdo no está en los datos: el CEJ da 49,4 % de condenas por preacuerdo o aceptación de cargos en 2024.
- Capacidad: egresos sobre ingresos de los juzgados (0,83) y fiscales por 100 mil (8,9) como **entrada** que mueve la evacuación.
- Estudio: Chalfin y McCrary (2017) respaldan que el freno dependa de la certeza y no de la severidad de la pena.

**M3 · Detección del desvío.** El proceso penal es un tercer canal de detección, junto con los hallazgos fiscales y las sanciones disciplinarias de F03.
- La cuenta de procesos de núcleo de corrupción por municipio-año (13.383 pares) es una **cota inferior de lo detectado** (la fuga como cota, **validación**). La proporción que sale de indagación es una cota inferior de lo confirmado.
- No usar cohecho por dar u ofrecer ni violencia contra servidor público como señales de fuga: son flagrancia o agresión.
- Efecto de más auditoría sobre la fuga: Olken (4 % a 100 % de probabilidad de auditoría, 8 puntos menos de gasto no explicado) y Avis, Ferraz y Finan (−8 % de corrupción posterior, +20 % de acción legal) como **parámetro** con validez externa incierta.

**M8 · Costo de exposición de las alianzas.** El costo legal esperado de una alianza ilegal es `π_proceso × π_condena × pena` más el costo político. Anclas:
- Pérdida de investidura: 85 de 658 registros (12,9 %) decretadas, 1991-2022.
- Costo electoral de la exposición: Ferraz y Finan (2008), con efecto mayor donde hay radio local (el valor numérico no se extrajo).
- Para alianzas político-armadas el delito pertinente es el concierto para delinquir; ver el recuadro de abajo. Las bases traen solo Ley 906, Ley 1098 y jurisdicción de menores (campo `ley`): los procesos regidos por la Ley 600, entre ellos con toda probabilidad los de aforados como la parapolítica, no están (no lo verifiqué contra la Corte Suprema).

**Recuadro: el concierto para delinquir (art. 340), la cara de las organizaciones.** Las ocho variantes más grandes suman 85.391 procesos: 29,0 % en indagación, 14,0 % en investigación, 11,5 % en juicio y 45,6 % en ejecución de penas (el agravado por narcotráfico llega a 59,4 % en ejecución). De 246.710 procesados, 120.471 están condenados (48,8 %) y 7.269 absueltos: 94,3 % de las decisiones de fondo. Es el contraste con la corrupción (10,9 % de los procesados condenado): donde el Estado captura organizaciones en flagrancia y llega a preacuerdos, la sanción es casi segura; donde investiga desvíos, no. Para M8, el costo legal de pertenecer a una organización armada es alto y observable. El de un político o funcionario aliado no se puede aislar: las bases no marcan el cargo del procesado.

**M5 · Delitos electorales.** Se usa como **evento** y como **validación** del módulo político:
- La forma del ciclo (octubre en locales, marzo en Congreso) es un patrón fuera de muestra.
- `π_condena = 0,038` y 242 municipios con procesos avanzados dan el castigo esperado de comprar o constreñir votos: casi nulo, un parámetro de baja disuasión.
- El dinero de campaña local (CNE 2019, 188.171 ingresos) calibra la escala de lo legal; la cartilla de la MOE da el catálogo de conductas.

## 6. Qué falta

1. **Pena que se cumple.** No hay fecha de sentencia, años de condena ni la vía (preacuerdo, aceptación, juicio) en las bases abiertas. Se sustituye por el rango del Código Penal y el 49,4 % del CEJ. INPEC trae hacinamiento pero no delito ni pena.
2. **Denominador de hechos de corrupción y de delitos electorales.** No se mide lo que nunca entra. Solo se puede acotar con otros canales (hallazgos, SIRI, MOE).
3. **Aforados y parapolítica.** La Ley 600 no está en V3. No encontré una base abierta de la Sala de Instrucción de la Corte Suprema.
4. **Rama Judicial por municipio.** Los archivos son por juzgado y sin código DANE: hay que leer el municipio del nombre del juzgado. Solo se abrió el de 2022 (los de 2014 a 2026 distintos de ese no se abrieron); la serie 1993-2011 existe en páginas agregadas que no se descargaron.
5. **Antes de 2010.** El embudo empieza en 2010. Para 1970-2009 solo hay agregados nacionales de la Rama Judicial (1993-2011) y nada municipal.
6. **Falso positivo de la condena.** Sin dato.
7. **Enlace con la entidad.** El municipio es el del hecho; no hay llave al contrato (SECOP), a la entidad ni al servidor, y la base está anonimizada. No se puede decir qué porcentaje de las compras sospechosas termina en proceso.
8. **El CEJ en pdf.** La nota web da cifras que no pude contrastar con el informe completo.

### Pistas que no seguí por el límite de búsquedas

El presupuesto de WebSearch de la sesión se agotó antes de que yo pudiera buscar: no pude explorar más allá de las páginas que ya conocía. No seguí:
- estadísticas de la Corte Suprema (Sala de Instrucción) y del Consejo Superior de la Judicatura disciplinario;
- sanciones del CNE por financiación de campañas;
- el Monitor Ciudadano de la Corrupción de Transparencia por Colombia (la URL que probé dio 404) y el observatorio anticorrupción de la Secretaría de Transparencia (`anticorrupcion.gov.co` no respondió);
- el Índice Global de Impunidad y otros estudios colombianos de impunidad en corrupción;
- estudios de disuasión con parámetros para Colombia (las anclas de la sección 5 son todas de otros países).

## 7. Reglas de uso y trampas

1. **Etapa no es condena.** «Juicio» o «Ejecución» es la etapa en que está hoy el proceso. La condena sale de *Procesados* (`tipo_sentencia`).
2. **Leer por cohorte.** Las cohortes de 2022 en adelante están truncadas: un proceso de 2025 no ha tenido tiempo. Usar 2014-2017 para el parámetro de hoy.
3. **`estado = Inactivo` no es impunidad.** Reúne archivos legítimos, suspendidos y procesos terminados. El 53 % de los de administración pública en indagación está inactivo.
4. **El código DANE.** Procesos V3 trae 5 dígitos; Procesados y Víctimas pierden el cero inicial en 2,5 y 2,9 millones de registros (por ejemplo «5001» por Medellín). Rellenar a 5 con ceros. La base de la Policía trae 8 dígitos, y los 3 últimos son «000». Hay 20.165 filas de Procesos con «Sin Informacion» en el código.
5. **Víctimas V3: año y mes intercambiados.** `a_o_hecho` trae el mes y `mes_hecho` trae el año. La caracterización de homicidio solo es utilizable desde 2018 (139 a 1.315 homicidios intencionales por año del hecho entre 2010 y 2017).
6. **Fila no es proceso.** Un proceso con varios delitos cuenta varias veces (519.906 procesos en 540.112 filas de administración pública). Una persona se cuenta una vez por proceso y delito.
7. **El título de administración pública no es solo corrupción.** Hay delitos tributarios, abuso de autoridad y violencia contra servidor público. Usar el núcleo.
8. **Homicidio: 68 % de los procesos nace de actos urgentes** (hallazgo de cadáver). No sirve como denominador de víctimas; usar MinDefensa o Medicina Legal.
9. **Condena incluye preacuerdo.** La razón condenados / (condenados + absueltos) no es la tasa de absolución del juicio oral (56,6 % en 2024).
10. **Lugar del hecho.** Bogotá reúne el 21 % de los procesos de administración pública: no es corrupción de los bogotanos, es donde se radican procesos de entidades nacionales y de contratos con sede en la capital (hipótesis no verificada).
11. **Personas.** Procesos y Procesados están anonimizados y no se copiaron nombres. Las bases de pérdida de investidura, «Cuentas Claras» y el movimiento de la Rama Judicial traen nombres (demandados, aportantes, funcionarios): usar solo conteos.
12. **Procesos no son fallos finales.** La propia Fiscalía lo advierte en los metadatos («sin que ello implique una afirmación definitiva de los hechos»). En alianzas que impliquen delitos, solo con fallo judicial o informe oficial y el estado del proceso (regla del encargo).

## Verificación

> Autoverificación del agente `hueco-3` · 5-dic-2026. No sustituye al verificador adversarial independiente: queda pendiente que otra persona la repita. Muestras en `trabajo-local/fuentes/hueco-3/` (nunca en el repo) · No se hizo commit.

**URL.** Las 33 URL del catálogo (`url` y `url_datos`, 20 entradas) se probaron con `curl -sIL` y todas respondieron 200. Los DOI de las revistas (JPE, QJE, JEL) devuelven 403 al seguirlos con curl (el editor bloquea a los robots), así que no están como URL del catálogo: se confirmaron con Crossref (`api.crossref.org/works/<doi>`, 200). La página de INPEC `inpec.gov.co/estadisticas-/tableros-estadisticos` dio 404 y no se usó. La página `transparenciacolombia.org.co/monitor-ciudadano-de-la-corrupcion/` dio 404 y `anticorrupcion.gov.co` no respondió: tampoco se usaron.

**Error propio corregido.** Había escrito el DOI del artículo de Avis, Ferraz y Finan como `10.1086/697742`; Crossref mostró que es otro artículo (Haselmann, Schoenherr y Vig). El correcto es `10.1086/699209` (JPE 126(5), 1912-1964, 2018), el que quedó en el catálogo.

**Datos descargados y reproducidos.**
- Procesos V3, Procesados V3 y Víctimas V3: metadatos (`/api/views`), muestras de 3 filas y unas 40 consultas agregadas. Se reprodujeron los números de la prueba del encargo (539.818, 1.123 códigos, 88,8 / 6,7 / 3,0 %, 21.025). Se bajaron tablas municipio × año de creación × etapa × estado (4 archivos CSV: administración pública, núcleo de corrupción, electorales y homicidio) y municipio × año × sentencia (3 archivos), unos 5 MB en total.
- Rama Judicial: descargado el xlsx penal de 2022 (271.549 bytes, 10 hojas, hojas «Circuito», «Municipal», «Especializado» y «Municipal de garantías») y sumados los despachos con un lector propio. Los otros años no se abrieron.
- DANE ECSC: descargados el boletín 2024 (pdf, 729.289 bytes) y el anexo (xlsx, 543.732 bytes); leídas con `pdftotext` las páginas de denuncia, cifra oculta y razones.
- CEJ: descargada la nota (154.925 bytes) y buscada cada cifra citada con una expresión regular en el texto; todas aparecen. El informe en pdf no se encontró.
- Código Penal: descargadas las partes pr003, pr015 y pr016 del texto de la Secretaría del Senado; los rangos de pena salen del texto de cada artículo. Las notas de vigencia (Ley 1474 de 2011, art. 33) no se leyeron: cada rango se debe cotejar con la última modificación antes de usarlo.
- Policía, MinDefensa, Medicina Legal, Consejo de Estado, INPEC y CNE: metadatos, conteos por API y muestra de 2 o 3 filas.

**Estudios.** Resumen leído en el NBER (Olken: w11753; Avis, Ferraz y Finan: w22443) y en IDEAS (Ferraz y Finan; Chalfin y McCrary; Becker). Los valores citados (8 puntos; −8 % y +20 %) están en el resumen. No se leyó el texto completo de ninguno: no hay valores de tabla.

**Lo que no se pudo verificar.**
- WebFetch no pudo leer el Código Penal (conexión rechazada); se leyó con curl.
- Se agotó el presupuesto de WebSearch de la sesión: ninguna fuente de la sección «Pistas que no seguí» se exploró.
- El año de inicio de la ECSC (anterior a 2020) y los archivos de la Rama Judicial de años distintos de 2022 quedan pendientes.
- «Núcleo de corrupción», las cohortes y los embudos son cálculos míos sobre la API; se pueden repetir con los filtros que el catálogo trae en `parametros[].donde`.
- La hipótesis de la regla 10 (Bogotá) no está verificada.
