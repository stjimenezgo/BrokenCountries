# F03 · Fuentes para el módulo «estado» (la plata por dentro, los funcionarios y el control)

> Agente fuente-F03 · 5-dic-2026 · Catálogo: `datos/catalogo/F03.json` (46 entradas, formato del encargo) · Muestras descargadas solo en `trabajo-local/fuentes/fuente-F03/`, nunca en el repo.

## 1. Qué existe

Colombia publica bastante sobre su Estado por dentro, pero casi todo desde 2015. Lo que hay, en seis bloques:

**A. Capacidad y desempeño territorial (municipio × año).** Tres índices oficiales del DNP que se enlazan por código DANE: el Índice de Desempeño Fiscal (2000-2023, con quiebre de método en 2019-2020), el Índice de Desempeño Integral (2006-2017, 13.212 filas en una sola base histórica) y la Medición de Desempeño Municipal (2016-2021; datos.gov.co trae 2016-2020). Sobre las entidades (no solo municipios) está el FURAG/MIPG de Función Pública (2022-2025 en datos abiertos). La Procuraduría añade INTEGRA (capacidad frente a amenaza, solo 2017-2018) y el ITA (2019-2026, autodiagnóstico de transparencia).

**B. La plata por dentro (ejecución).** Las ejecuciones presupuestales de municipios y departamentos existen desde 1984: 1984-1999 (xls del DNP-Contraloría; la verificación los abrió: 72 a 89 % de los municipios con dato cada año y un quiebre de clasificación en 1996), 2000-2012 (xlsx que sí abrí, unas 36.300 filas municipales) y 2012-2024 (FUT, CUIPO y AESGPRI). La cadena apropiación-compromiso-obligación-pago del Presupuesto General de la Nación está abierta, pero solo como una foto de diciembre de 2026. La cadena plan-proyecto-ejecución se puede armar desde 2010 con el Mapa de Inversiones (531.991 proyectos, etiquetados con el plan de desarrollo) y con los proyectos de regalías (35.010, con ejecución física y financiera).

**C. Contratación.** SECOP Integrado (23,2 millones de filas), SECOP II contratos (5,75 millones, con valor pagado y pendiente de ejecución), SECOP II procesos (9,1 millones, con número de oferentes) y SECOP I. Todo con licencia CC BY-SA 4.0 y API de consulta. Solo sirve desde 2015-2018.

**D. Los funcionarios.** El SIGEP (272.228 servidores activos, una foto de octubre de 2026), la caracterización por entidad, el Plan Anual de Vacantes (2019-2025) y su informe 2025, que da la provisionalidad. Para una serie larga hay solo una: el empleo público sobre el empleo total del WWBI (2001-2020, 18 años). La Encuesta de Ambiente y Desempeño Institucional del DANE (2003-2025) pregunta por dentro a los servidores.

**E. Control y desvío.** Hay medidas de riesgo y de cumplimiento (ITEP 2002-2016, ITA, INTEGRA, FURAG), sanciones (SIRI 2025, multas SECOP I, hallazgos de las contralorías 2018-2022) y percepción (WGI desde 1996). No hay una medida directa de la fuga de plata. Las obras inconclusas de la Contraloría las conozco solo por prensa.

**F. Estudios y estructura.**
- Acemoglu, García-Jimeno y Robinson (2015): paquete de replicación con 26 variables de presencia estatal por municipio y su relación con violencia y bienes públicos.
- García Villegas y Espinosa (2013): descripción del «apartheid institucional» con el cruce entre bajo desempeño y presencia armada.
- Hanson y Sigman (2021): único índice nacional de capacidad estatal que cubre 1960-2015.
- Policy Priority Inference (PPI): **sí existe aplicado a Colombia**, con el PNUD (Castañeda, Guerrero y Ruiz, 2024), más un informe de 2022 del INFF. El código es abierto (`oguerrer/ppi4sd`, PyPI 3.0.7). No encontré una aplicación con el DNP ni con datos replicables de Colombia.
- Documentos de estructura y parámetros: Banco Mundial (2022), FMI (2018) y Junguito y Rincón (2004).

Datos de replicación de Acemoglu et al.: **no** los encontré en openICPSR; están en el archivo de datos de Acemoglu en el MIT, como zip de 15,9 MB, con los datos en un `.mat` de MATLAB 5 (hay que leerlo con MATLAB, Octave o scipy).

## 2. Columna vertebral del módulo

Las seis fuentes que más alimentan, en orden de uso:

1. **Desempeño municipal del DNP encadenado: IDI 2006-2017 → MDM 2016-2021, más el IDF 2000-2023** (`dnp-idi-desempeno-integral-2006-2017`, `dnp-mdm-municipal`, `dnp-idf-desempeno-fiscal`). Es la capacidad territorial (`capacidadTerritorial`) con 1.101 municipios y código DANE, de 2000 a 2021. Hay que tratar el quiebre de método de cada índice.
2. **Ejecuciones presupuestales territoriales 1984-2012 y FUT/CUIPO 2012-2024** (`dnp-ejecuciones-presupuestales-territoriales-*`, `dnp-ciffit-fut-cuipo`). Es la única serie municipal de lo que se gasta y de cuánto depende de transferencias, y la única que llega a 1984.
3. **Cadena plan → proyecto → contrato → obra: Mapa de Inversiones, proyectos de regalías, SECOP, PGN** (`dnp-mapa-inversiones-proyectos`, `dnp-sgr-proyectos-ejecucion`, `secop-integrado`, `secop-ii-*`, `mhcp-pgn-ejecucion-presupuestal`). Calibra `ejecucion` y da el desfase entre gasto y obra. Sirve desde 2015-2018 y el PGN es una sola foto.
4. **Dentro del aparato: FURAG, SIGEP, Plan Anual de Vacantes y EDI-DANE** (`funcion-publica-*`, `dane-edi-edid`). Calibra la brecha de capacidad nacional-territorial y el uso de la provisionalidad.
5. **Presencia estatal y su efecto: Acemoglu, García-Jimeno y Robinson (2015) con García Villegas y Espinosa (2013)** (`agr-2015-state-capacity-network`, `garcia-villegas-espinosa-2013`). Da el parámetro de contagio de capacidad entre municipios vecinos y los patrones que el modelo debe reproducir entre conflicto y debilidad institucional.
6. **PPI Colombia (PNUD 2024), con Hanson-Sigman y WGI como entradas de gobernanza** (`ppi-colombia-undp-2024`, `ppi-metodo-y-codigo`, `hanson-sigman-state-capacity`, `wb-wgi-colombia`). Da el mecanismo de asignación del presupuesto con ineficiencia, una calibración nacional del paso gasto-resultado y las trayectorias de gobernanza.

## 3. Tabla de fuentes

Calidad: alta, media o baja según oficialidad, cobertura y problemas de método. «Uso» son los usos del encargo (entrada, calibración, validación, parámetro, estructura). Todas son de acceso abierto salvo donde se indica.

| Fuente (id) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| MDM, DNP (`dnp-mdm-municipal`) | Municipio-año, 2016-2021; 1.101 municipios | abierto, CSV y xlsx | calibración, validación, entrada | alta |
| MDD, DNP (`dnp-mdd-departamental`) | Departamento-año, 2020-2021 | abierto, xlsx | validación | media |
| IDI 2006-2017, DNP (`dnp-idi-desempeno-integral-2006-2017`) | Solo municipios, 2006-2017; 13.212 filas (la hoja de introducción dice «gobernaciones + municipios», pero no hay gobernaciones) | abierto, xlsx | calibración, validación | media |
| IDF, DNP (`dnp-idf-desempeno-fiscal`) | Municipio y departamento, 2000-2023; quiebre 2019-2020 | abierto, xlsx | calibración, validación, entrada | alta |
| Ejecuciones presupuestales 2000-2012 (`dnp-ejecuciones-presupuestales-territoriales-2000-2012`) | Municipio-año por cuenta, 2000-2012 | abierto, xlsx | calibración, entrada | media |
| Ejecuciones presupuestales 1984-1999 (`dnp-ejecuciones-presupuestales-territoriales-1984-1999`) | Municipio 1984-1999 (72 a 89 % de los municipios por año) y departamento 1984-2005; xls abiertos por la verificación | abierto, xls | calibración, entrada | media |
| FUT, CUIPO y AESGPRI (`dnp-ciffit-fut-cuipo`) | Municipio-año, 2012-2024; formatos cambian | abierto, xlsx | calibración, validación | media |
| Mapa de Inversiones (`dnp-mapa-inversiones-proyectos`) | Proyecto, corte 2026; 531.991; plan desde 2010 | abierto, API | calibración, estructura | media |
| Proyectos de regalías con ejecución (`dnp-sgr-proyectos-ejecucion`) | Proyecto, corte 2026; 35.010 | abierto, API | calibración, validación | media |
| Presupuesto SGR histórico (`cgr-sgr-presupuesto-historico-2016-2018`) | Municipio-proyecto, 2016-2018; 2025-2026 aparte | abierto, API | calibración | media |
| Ejecución del PGN (`mhcp-pgn-ejecucion-presupuestal`) | Entidad, una foto de dic-2026; 611 filas | abierto, API | estructura, calibración | alta |
| Portal de Transparencia Económica (`mhcp-pte-transparencia-economica`) | Portal sin explorar | abierto | calibración (por explorar) | media |
| FURAG/MIPG (`funcion-publica-furag-mipg`) | Entidad-año, 2022-2025 en datos abiertos; 2018-2021 sin archivo | abierto, API | calibración, validación | media |
| SIGEP, servidores (`funcion-publica-sigep-servidores`) | Individuo, foto oct-2026; 272.228 | abierto, API | calibración, parámetro | media |
| SIGEP, caracterización (`funcion-publica-sigep-caracterizacion`) | Entidad, foto sep-2026; 4.166 | abierto, API | calibración | media |
| Plan Anual de Vacantes, datos (`funcion-publica-plan-anual-vacantes`) | Entidad-año, 2019-2025 | abierto, API | calibración | media |
| Plan Anual de Vacantes 2025, informe (`funcion-publica-plan-anual-vacantes-2025-informe`) | Nacional y territorial, vigencia 2024 | abierto, pdf | calibración, parámetro | media |
| Planta nacional por entidad (`funcion-publica-planta-empleos-nacional`) | Entidad nacional, 295; foto de 2025, no serie | abierto, API | calibración, estructura | alta |
| CNSC (`cnsc-carrera-administrativa`) | Portal; sin serie descargable | abierto, html | estructura | media |
| SECOP Integrado (`secop-integrado`) | Contrato, 23,2 millones; útil desde 2015 | abierto, API | calibración, validación, entrada | media |
| SECOP II contratos (`secop-ii-contratos`) | Contrato, 5,75 millones; 2015-2026 | abierto, API | calibración, validación | media |
| SECOP II procesos (`secop-ii-procesos`) | Proceso, 9,12 millones; 2015-2026 | abierto, API | calibración, validación | media |
| SECOP I procesos (`secop-i-procesos`) | Proceso, 6,5 millones; masa 2018-2021 | abierto, API | calibración | media |
| Multas y sanciones SECOP I (`secop-i-multas-sanciones`) | Evento, 1.718 | abierto, API | validación | baja |
| SIRI, antecedentes (`pgn-siri-antecedentes`) | Sanción, solo 2025; 41.931; trae nombres | abierto, API | validación, calibración | media |
| ITA, Procuraduría (`pgn-ita-transparencia`) | Entidad-año, 2019-2026 (sin 2021); 515.988 filas | abierto, API | validación, calibración | media |
| INTEGRA, Procuraduría (`pgn-integra-legalidad`) | Entidad territorial (en 2017, 3.374 entidades municipales en 1.082 municipios), 2017 y 2018 | abierto, API | validación | media |
| IGA, Procuraduría (`pgn-iga-gobierno-abierto`) | Municipio 2009-2016; no encontré archivo | no disponible | validación | media |
| Auditorías de contralorías, AGR (`agr-auditorias-hallazgos`) | Auditoría, 2018-2022; 31.103 | abierto, API | validación, calibración | media |
| Obras inconclusas, CGR (`cgr-obras-inconclusas-diagnostico`) | Solo cifras de prensa, corte ene-2024 | abierto; no accedí al original | validación | baja |
| ITEP, Transparencia por Colombia (`transparencia-colombia-itep`) | Entidad, 2002-2016; muestras cambiantes; solo informes pdf | abierto, pdf | validación, parámetro | media |
| SINERGIA (`dnp-sinergia-evaluaciones`) | Portal de evaluaciones y metas del PND; sin explorar | abierto | parámetro, validación, estructura | media |
| García Villegas y Espinosa 2013 (`garcia-villegas-espinosa-2013`) | Municipio, 2005-2012; solo mapas y tablas | abierto, pdf | estructura, parámetro, validación | media |
| Acemoglu et al. 2015, replicación (`agr-2015-state-capacity-network`) | Municipio, corte c. 1995-2008; unos 1.000 | abierto, `.mat` y `.m` | calibración, parámetro, validación, estructura | alta |
| PPI Colombia, PNUD 2024 (`ppi-colombia-undp-2024`) | Nacional, 2000-2022 | abierto, pdf | parámetro, validación, estructura | media |
| PPI método y código (`ppi-metodo-y-codigo`) | Código y datos de México | abierto, GitHub y PyPI | estructura, parámetro | media |
| Hanson y Sigman 2021 (`hanson-sigman-state-capacity`) | Nacional-año, 1960-2015 | abierto, CC0, tab | entrada, validación, calibración | media |
| WGI, Banco Mundial (`wb-wgi-colombia`) | Nacional-año, 1996-2025 | abierto, API | validación, entrada | media |
| WWBI, Banco Mundial (`wb-wwbi-colombia`) | Nacional-año, 2000-2022 | abierto, API | entrada, calibración | media |
| EDI-EDID, DANE (`dane-edi-edid`) | Servidor público, 2003-2025 | abierto, xls y microdatos | parámetro, calibración, validación | alta |
| Banco Mundial 2022, anticorrupción (`wb-notas-anticorrupcion-2022`) | Documento; 2003-2022 | abierto, pdf | parámetro, estructura, validación | media |
| FMI 2018, transparencia fiscal (`imf-fte-colombia-2018`) | Documento; 2012-2017 | abierto, pdf | parámetro, estructura, validación | alta |
| Junguito y Rincón 2004 (`junguito-rincon-2004`) | Documento; 1899-2003 | abierto, pdf | estructura, parámetro, calibración | alta |
| Gallego, Rivero y Martínez 2021 (`gallego-rivero-martinez-2021`) | Contratos; texto sin leer | abierto, bloqueado por anti-bots | parámetro, validación | media |
| Datos CEDE (`cede-observatorio-municipal`) | Portal; contenido sin ver | solicitud o sala | calibración | media |
| TerriData (`dnp-terridata`) | Portal; sin explorar | abierto | calibración | media |

## 4. Cifras ancla medidas por mí

No son de un estudio: las calculé sobre los archivos o la API (5-dic-2026). Sirven para saber en qué escala debe quedar el modelo.

| Magnitud | Valor | Fuente (id) |
|---|---|---|
| Desempeño integral municipal medio | 60,1 (2006) → 72,8 (2017) | `dnp-idi-desempeno-integral-2006-2017` |
| Desempeño fiscal medio (método original) | 53,8 (2000) → 68,9 (2014); nuevo IDF 2023: 57,6 (xlsx; la nota de prensa dice 56,67) | `dnp-idf-desempeno-fiscal` |
| MDM medio | 47,8 (2016), 49,0, 50,2, 54,4 (2019), 50,8 (2020), 51,4 (2021, xlsx) | `dnp-mdm-municipal` |
| FURAG, índice institucional medio | Nacional 81,4 → 88,7 (2022-2025); territorial 57,9 → 65,8 | `funcion-publica-furag-mipg` |
| Cadena del PGN, dic-2026 | Compromisos 87,1 %, obligaciones 78,5 %, pagos 78,3 % de $543,2 billones | `mhcp-pgn-ejecucion-presupuestal` |
| Proyectos de regalías terminados | Física 98,5 % y financiera 96,3 %; en ejecución, física 61,0 % y financiera 67,2 % | `dnp-sgr-proyectos-ejecucion` |
| Proyectos en el Mapa de Inversiones | 531.991; solo 32.103 (6 %) terminados | `dnp-mapa-inversiones-proyectos` |
| Provisionalidad de las vacantes de carrera, 2024 | Nacional 48,8 % de 51.574; territorial 65,0 % de 52.950 | `funcion-publica-plan-anual-vacantes-2025-informe` |
| Empleo público sobre empleo total | 6,8 % (2001) → 3,9 % (2015) → 4,2 % (2020) | `wb-wwbi-colombia` |
| Masa salarial sobre gasto público | 22,9 % (2000) → 15,3 % (2022) | `wb-wwbi-colombia` |
| Eficacia del gobierno WGI | −0,03 (1996), −0,44 (2000), −0,09 (2025) | `wb-wgi-colombia` |
| Capacidad estatal Hanson-Sigman | −0,17 (1960) → 0,62 (2015), con un salto 1990-1995 que parece de insumos | `hanson-sigman-state-capacity` |

## 5. Cómo se usaría cada fuente clave

Mapa a los mecanismos del encargo (`ejecucion`, `fuga`, `capacidadTerritorial`, `rigidez`, `cumplimiento`, `gobernabilidad`). Entre paréntesis, la clase de uso.

### 5.1 Desempeño municipal del DNP (IDI, MDM, IDF)
- **Calibración de `capacidadTerritorial`.** Normalizar el índice 0-100 a 0-1 por municipio. La distribución (media 48-73 según índice, con cola larga hacia abajo: mínimos de 2 a 22 en el MDM) y la dispersión entre los grupos de capacidades iniciales (Ciudades y G1 a G5) es lo que el modelo debe reproducir al sembrar las regiones.
- **Entrada.** El IDF da, año por año, el peso de las transferencias en el ingreso, la capacidad de ahorro y la deuda de cada municipio: son el estado inicial de la hacienda territorial (con el 60 % del ingreso medio municipal en transferencias para 2023).
- **Validación.** Que el modelo reproduzca la brecha ciudades-periferia y la mejora promedio de 2006 a 2017. Cuidado: el alza del IDI (60 → 73) es en parte mejor reporte; no usarlo como mejora real de la gestión.
- **Trampa.** IDI, MDM e IDF cambian de método (IDI → MDM en 2016; IDF en 2019-2020). Empalmar por rangos o por rangos percentiles, no por nivel.

### 5.2 Ejecuciones presupuestales territoriales (1984-2024)
- **Calibración de la rigidez territorial.** Con las cuentas por municipio se obtiene la parte del gasto que es funcionamiento, deuda e inversión y la que depende del SGP, para estimar `rigidez` municipal y su cambio tras 1986, 1991 y 2001 (leyes 12 de 1986, 60 de 1993 y 715 de 2001).
- **Entrada.** Trayectorias de transferencias por municipio (SGP, regalías) como choque de política.
- **Trampa.** Pesos corrientes (deflactar), formatos que cambian de FUT a CUIPO y, en los xls de 1984-1999, un quiebre en 1996: las transferencias del nivel nacional pasan de ingresos corrientes (cuenta 1.3.1: 42 % del ingreso total en 1995, 6 % en 1996) a ingresos de capital (cuenta 4.2: 2 % → 23 %), así que hay que sumar ambas cuentas, y aun así la suma baja de 45 % a 29 %. Los ceros de esos archivos son dato faltante (cobertura municipal de 72 % en 1997 a 89 % en 1994-1995).

### 5.3 La cadena plan → proyecto → contrato → obra
- **`ejecucion`.** Parametrizarla como producto de tramos: apropiación → compromiso (87 %) → obligación (78,5 %) → pago (78,3 %) para el PGN a cierre de año (una foto), y desfase físico-financiero de los proyectos de regalías: en ejecución, la plata va 6 puntos adelante de la obra (67,2 % frente a 61,0 %). El tramo «obra terminada» es 98,5 % de avance físico en los terminados, pero solo el 6 % de los proyectos del Mapa de Inversiones están terminados (hay que separar los que están formulándose).
- **Contratación (`fuga` y `cumplimiento`).** SECOP da la proporción de contratación directa (78 % de los procesos en 2021, según el Banco Mundial), la concentración de contratistas por entidad, el número de oferentes por proceso y el ciclo electoral de la contratación. Esas son las variables observables que alimentarían una función de riesgo de desvío. No miden desvío.
- **Validación.** Que la distribución de la ejecución por ejecutor (alcaldías frente a entidades nacionales) y la brecha entre estados del proyecto se parezcan a las observadas.
- **Parámetro desde estudios.** FMI (2018): renegociaciones de concesiones viales 1993-2010 (25 evaluadas) con costo promedio de 280 % del costo inicial (estimación del DNP); 40 % del valor contratado en 2016 por adjudicación directa; presupuesto final entre −4 % y +2 % del aprobado entre 2012 y 2016; 111 unidades extrapresupuestales con 10,25 % del gasto del PGN en 2015.

### 5.4 Dentro del aparato (FURAG, SIGEP, vacantes, EDI)
- **Calibración de la brecha de capacidad.** El FURAG muestra una brecha nacional-territorial de 23 a 29 puntos (81-89 frente a 56-66): sembrarla como diferencia de capacidad entre el nivel nacional y el municipal.
- **Provisionalidad como canal de clientelismo.** El 48,8 % de las vacantes de carrera nacionales y el 65,0 % de las territoriales estaban en provisionalidad en 2024. Son porcentajes de las vacantes definitivas; sobre todos los empleos de carrera la provisionalidad es 22,05 % (nacional, 114.064 empleos) y 26,8 % (territorial, 128.278). Es el parámetro para modelar rotación y lealtad política de la burocracia.
- **Parámetros de `cumplimiento` y de denuncia.** EDI 2025: entre 45 % y 55 % de los servidores dicen que ninguna razón les impediría denunciar un caso de corrupción en su entidad; el temor a represalias laborales lo da 12,5 % a 15,0 %; el primer interlocutor es el jefe inmediato (38 % a 42 %), no la oficina de control interno. Se puede usar como probabilidad de que una irregularidad se denuncie internamente.
- **Entrada.** WWBI (empleo público como proporción del empleo, masa salarial sobre el gasto público) como trayectoria exógena del tamaño de la burocracia. Atención al posible cambio de encuesta de hogares en 2003-2015.

### 5.5 Acemoglu, García-Jimeno y Robinson (2015) con García Villegas y Espinosa (2013)
- **Parámetro de la capacidad entre vecinos.** La respuesta óptima del municipio al número de agencias de sus vecinos tiene pendiente ≈ 0,02 (error estándar 0,003; 0,016 a 0,022 entre columnas): complementariedad estratégica. En logaritmos del número de agencias: `ln s_i = g(x_i) + 0,02·Σ_j w_ij · ln s_j`, con pesos de adyacencia entre municipios; para usarlo con un índice 0-1 hay que mapear el índice a agencias. El efecto de equilibrio (con realimentación en la red) es mucho mayor que el directo.
- **Calibración de la capacidad inicial.** El archivo da la presencia estatal (26 variables) c. 1995 por municipio, base para los 1.100 municipios del modelo de territorio.
- **Validación.** Contrafactual de la Tabla 5: llevar a la mediana a los municipios con menos agencias (de 10 a 20,6 en equilibrio) sube la población fuera de la pobreza de 57,1 % a 68,3 %, la cobertura de servicios públicos de 53,3 a 73,7 y la matrícula secundaria de 56,6 a 82,4. En equilibrio parcial los cambios son de 1 a 4 puntos. El modelo debería reproducir que la mayor parte (74 % a 90 %) del efecto de equilibrio es de red.
- **Patrones de García Villegas.** De 229 municipios con bajo desempeño integral y de justicia, el 55 % tuvo presencia paramilitar (2000-2006) y cerca del 73 % guerrillera (2000-2012); 375 de 848 municipios (44 %) tienen justicia local baja o muy baja; la correlación entre ruralidad y desempeño integral es −0,387. Son descriptivos: sirven para validar el cruce entre debilidad institucional y control armado del módulo `territorio`.

### 5.6 PPI Colombia, Hanson-Sigman y WGI
- **Estructura del paso gasto → resultado.** PPI modela agentes que asignan presupuesto con inercia e interdependencia entre indicadores, con una fracción perdida por ineficiencia y corrupción, gobernada por el estado de derecho y la calidad del seguimiento (los WGI). Aplicable como esqueleto del módulo `estado`. Las ecuaciones no las leí.
- **Parámetros y validación.** Al ritmo actual solo el 18 % de los indicadores ODS llega a la meta en 2030 (otro 15 % entre 2030 y 2040; 67 % no llega); +20 % de presupuesto solo lo sube a 20 %; cerca del 65 % de los indicadores tienen cuellos de botella estructurales que no responden a más gasto. Son hechos estilizados para validar que un modelo de `ejecucion` baja no mejora con más plata.
- **Entrada.** El índice de capacidad estatal Hanson-Sigman (1960-2015) y el WGI de eficacia del gobierno (1996-2025) como trayectorias exógenas de gobernanza nacional, solo para contrastar los resultados del modelo en los años históricos.

## 6. Qué falta

- **Antes de 1984.** Sin datos municipales de gasto, capacidad o empleo público para 1970-1983. Para 1984-1999 hay ejecuciones presupuestales en xls (abiertos por la verificación; ver 5.2); para 1995 está la presencia estatal de Acemoglu et al. Para 1970-1990 a escala nacional solo hay Hanson-Sigman (índice latente), Junguito y Rincón (series fiscales 1899-2003 sin tabla descargable) y el Banco Mundial desde 2001.
- **Fuga y corrupción medidas.** No hay un panel de desvío de fondos. Las medidas son de riesgo (ITEP, ITA, INTEGRA), de percepción (WGI) o de sanción, con cobertura corta o subregistro: SIRI solo 2025; 1.718 multas en SECOP I; 160 a 280 hallazgos fiscales al año en el conjunto de la Auditoría General; obras inconclusas de la Contraloría solo por prensa. La cifra «≈ USD 7.500 millones al año» del GAFI es una creencia, no una medición.
- **IGA (2009-2016) y puntajes del ITEP por entidad.** No encontré archivos. El sitio del ITEP no resuelve y las páginas de la Procuraduría devuelven 404.
- **Provisionalidad histórica.** Solo la de 2024 (informe de Función Pública). Falta la serie y los datos de la CNSC.
- **El enlace plan-proyecto antes de 2014.** El Mapa de Inversiones solo etiqueta el plan para 398 proyectos de 2010-2014; 101.383 de 2014-2018; 166.887 de 2018-2022 y 261.348 de 2022-2026. La ejecución de cada PND anterior no se reconstruye con esto.
- **Cupos parlamentarios, auxilios y «mermelada».** No busqué ni encontré datos sobre estos canales de la gobernabilidad.
- **FURAG 2018-2021, MDM 2022-2023 y IDF 2024** solo como visores de Power BI o circulares.
- **Datos que no pude leer.** El artículo de Gallego et al. (bloqueado por anti-bots), la página de la CGR (403; las cifras de obras inconclusas sí se confirmaron en Infobae) y las ecuaciones de PPI. El PDF del FMI y los xls de 1984-1999 sí los leyó la verificación.

### Pistas que no seguí por el límite de búsquedas

Mi cupo de búsquedas web se agotó a media tarea (200 por turno, compartido entre agentes). No las verifiqué y no están en el catálogo:
- Bitrán, Nieto-Parra y Robledo (OECD Development Centre, 2013) sobre renegociación de concesiones en Chile, Colombia y Perú.
- Faguet y Sánchez sobre efectos de la descentralización en Colombia.
- Fergusson y coautores sobre clientelismo y medios.
- Fedesarrollo (2021) sobre contratación directa (lo cita el Banco Mundial).
- Monitor Ciudadano de la Corrupción, de Transparencia por Colombia (microdatos de casos 2016-2020).
- PIMA del FMI y revisión del gasto del Banco Mundial.
- Informes financieros anuales de la Contraloría.
- Misiones de gasto, ingreso y descentralización del DNP.
- En datos.gov.co: `cb9c-h8sn` (SECOP II adiciones) y `u99c-7mfm` (SECOP II suspensiones), que miden sobrecostos y atrasos de contratos, no abiertos (la verificación confirmó que existen: 8.639.372 y 972.075 filas).

## 7. Reglas de uso y trampas

- **Cada índice tiene su escala.** No comparar niveles entre IDI, MDM, IDF y FURAG; comparar posiciones dentro del año.
- **Autorreporte.** IDI (eficacia), FURAG, ITA (autodiagnóstico) y las ejecuciones de los municipios son reportados por el mismo ente evaluado.
- **Fechas basura.** SECOP Integrado tiene fechas de firma de 2000 a 2099; SECOP I trae años de 2075 a 2099. Filtrar.
- **Variantes de nombre.** En FURAG el nombre del índice general cambia por año; filtrar por las tres variantes.
- **Personas.** SIRI, «Puestos Sensibles a la Corrupción» y SECOP traen nombres y documentos. Usar solo conteos por entidad, cargo o municipio, y solo hechos con sanción en firme. No registrar nombres.
- **Corte único.** PGN, SIGEP, Mapa de Inversiones y proyectos de regalías son fotos de 2026: no usarlos para tendencias.
- **Pesos corrientes.** Las ejecuciones presupuestales 2000-2012 van en millones de pesos corrientes de cada año.

## Verificación

> Verificador adversarial `verif-F03` · 5-dic-2026 · muestras en `trabajo-local/fuentes/verif-F03/` (nunca en el repo) · catálogo `datos/catalogo/F03.json` (46 entradas, parsea) · No se hizo commit.

**Resumen.** 46 entradas, 86 URL del catálogo (URL distintas: 81) probadas con `curl` (HEAD y GET parcial): 83 responden 200 o 206, una responde 202 (el DOI de Hanson-Sigman, reto del WAF; los datos se bajaron por la API de Dataverse) y dos responden 403 (la página de la CGR y el PDF del FMI; el PDF del FMI se leyó por WebFetch). Estados: 38 `accesible`, 7 `solo_pagina`, 1 `no_encontrado` (IGA). Ninguna fuente de la columna vertebral se retira: las seis se descargaron o consultaron por API y sus cifras coinciden con el catálogo salvo las correcciones listadas abajo. No existe base de alianzas en F03, así que el paso 5 no aplica. Los datos con nombres de personas (SIRI, SECOP, «Puestos Sensibles a la Corrupción») no se copiaron.

**Pruebas de contenido de la columna vertebral y de otras fuentes de datos.**
- Desempeño municipal: MDM (CSV de 22.020 filas y xlsx 2021), IDI (13.212 filas) e IDF (base 2000-2014 y xlsx 2023): promedios recalculados por año; coinciden todas las cifras del catálogo.
- Ejecuciones presupuestales: xlsx 2000-2012 (1.101 municipios × 33 cuentas) y los tres xls de 1984-1999 (abiertos con un lector BIFF propio); más FUT Ingresos 2019.
- Cadena plan-proyecto-contrato-obra: PGN (611 filas; 87,1 / 78,5 / 78,3 %), regalías (35.010 proyectos; 98,5 / 96,3 y 61,0 / 67,2 %), Mapa de Inversiones (531.991 proyectos y reparto por estado y plan) y conteos y fechas de SECOP.
- Dentro del aparato: FURAG (promedios por orden y año), plan de vacantes (tablas 2 y 5 del PDF), WWBI, WGI, Hanson-Sigman (CSV de 8.837 filas) y boletín EDI-EDID 2025.

**Estudios, valores contra el texto.** Acemoglu et al. (contra el documento de trabajo NBER 19813; la versión AER no se consiguió), García Villegas y Espinosa (Tabla 1, 375 de 848, 229 municipios, 55 % y 73 %, −0,387, Moran 0,073), PPI Colombia (todas las cifras y las notas 10 a 12), Banco Mundial 2022, FMI 2018 y Junguito y Rincón: los valores coinciden salvo lo corregido.

**Correcciones aplicadas al catálogo y a esta nota.**
1. IDI: contiene solo municipios, no gobernaciones (el nombre y la tabla decían lo contrario).
2. Planta nacional por entidad: es una foto de 2025 (las 295 filas), no una serie 2019-2025.
3. FURAG: cobertura descargable 2022-2025 (el catálogo decía «desde 2018»); brecha nacional-territorial de 23 a 29 puntos, no 23 a 30.
4. Ejecuciones 1984-1999: ya no «sin abrir». Se midió la cobertura (72 a 89 % de los municipios por año) y un quiebre de clasificación en 1996 que rompe la serie de transferencias.
5. Provisionalidad (informe de vacantes): 48,8 % y 65,0 % son sobre las vacantes definitivas; sobre todos los empleos de carrera son 22,05 % y 26,8 %.
6. MDM: la ruta del xlsx 2021 es `/MDM/2021/`; las dimensiones solo están en el xlsx, no en el CSV. IDF 2023: el xlsx da 57,6 y la nota de prensa 56,67.
7. SGR histórico: el conjunto está truncado en 100.000 filas (2016 solo trimestre 4; 2018 con el trimestre 4 casi vacío).
8. INTEGRA: la unidad es la entidad (3.374 en 1.082 municipios), no el municipio.
9. Acemoglu et al.: corte transversal (no municipio-año); el panel II del documento de trabajo es MLE con 70,0 (el catálogo traía «SMM, 71,3», sin comprobar); páginas referidas al documento de trabajo.
10. García Villegas: el 73 % guerrillero es de 2000-2012; el 55 % paramilitar, de 2000-2006.
11. PPI: «arXiv 1902.00430» no es el artículo de Data & Policy (es «Quantifying the Coherence of Development Policy Priorities»).
12. FMI: el 280 % es de concesiones viales (25 evaluadas). Banco Mundial: el 27,4 % y el ITEP están en la p. 10, no en la 11.
13. SECOP y Gallego et al.: la unidad pasa de «evento-georreferenciado» a «contrato» o «proceso». Obras inconclusas de la CGR: de `pendiente` a `solo_pagina` (cifras confirmadas en Infobae; original con 403). Hanson-Sigman: 175 países con índice, no 177.

**Lo que no se pudo verificar.** La versión AER de Acemoglu et al. (paginación y panel II); el artículo de Gallego et al.; el diagnóstico original de la CGR; el IGA 2009-2016 (la búsqueda web no se pudo repetir porque el cupo de búsquedas del turno se agotó); si los microdatos del EDI-EDID exigen registro; las ecuaciones de PPI; y el contenido de PTE, CNSC, SINERGIA, CEDE y TerriData (solo se confirmó que las páginas existen).

| Fuente (id) | Estado | Cómo (HTTP y prueba) | Nota |
|---|---|---|---|
| `dnp-mdm-municipal` | accesible | url 200 html; url_datos 200 csv. CSV descargado (1,9 MB): 22.020 filas = 4 indicadores × 1.101 municipios × 2016-2020; recalculé el MDM medio por año (47,8; 49,0; 50,2; 54,4; 50,8; mín. 2,0 y máx. 86,8 en 2019): coinciden. Abrí MDM-2021.xlsx (ruta /MDM/2021/; media 51,4; dimensiones confirmadas). Licencia CC BY-SA 4.0 en los metadatos. | Corregida la ruta del xlsx 2021 y aclarado que las dimensiones solo están en el xlsx. |
| `dnp-mdd-departamental` | accesible | url_datos 200 xlsx; url 200 html. xlsx 2020 y 2021 con 200 (el de 2021 se descargó y abrió: 4 hojas, 32 departamentos, MDD medio 65,2; 2020 tiene otra estructura de columnas). | Añadidas las dos URL y las dimensiones. |
| `dnp-idi-desempeno-integral-2006-2017` | accesible | url_datos 200 xlsx; url 200 html. xlsx descargado (2,1 MB), hoja «Base Desempeño Integral»: 13.212 filas; recalculé el promedio del Índice Integral por año y coinciden las 12 cifras (60,1 a 72,8). | Corregido: contiene solo municipios, no gobernaciones. |
| `dnp-idf-desempeno-fiscal` | accesible | url_datos 200 xlsx; url 200 html. base 2000-2014 descargada (3,7 MB; 16.995 filas de departamentos y municipios); recalculé el indicador fiscal medio (53,8; 56,3; 58,7; 62,3; 66,8; 67,3; 68,9): coinciden; 987 entidades en 2000 y 1.133 desde 2010. Abrí también el xlsx 2023 (nueva metodología, 1.102 municipios): media 57,6, no 56,67. | Cita corregida a 2000-2014; añadida la media 2023 medida (57,6 vs 56,67 de la nota de prensa). |
| `dnp-ejecuciones-presupuestales-territoriales-2000-2012` | accesible | url_datos 200 xlsx; url 200 html. xlsx descargado (5,7 MB) y abierto: hoja Municipios 36.336 filas = 1.101 municipios × 33 cuentas, hoja Departamentos 1.379 filas; columnas A2000-A2012 en millones de pesos corrientes (versión 4-sep-2013). | Sin correcciones; añadido el recuento de cuentas. |
| `dnp-ejecuciones-presupuestales-territoriales-1984-1999` | accesible | url 200 html; url_datos 200 xls; otra url 200 xls; otra url 200 xls. los tres xls responden 200 application/vnd.ms-excel; descargados (6,0; 6,1 y 0,5 MB) y ABIERTOS con un lector BIFF8 propio: cuentas, años y cobertura por año medidos (ver huecos); detecté un quiebre de clasificación en 1996. | Pasa de «sin abrir» a abierto. Nueva trampa: quiebre de 1996 en transferencias; cobertura municipal de 72 a 89 %. |
| `dnp-ciffit-fut-cuipo` | accesible | url 200 html (GET; HEAD 405); url_datos 200 xlsx. ciffit.dnp.gov.co: HEAD 405 pero GET 200 (portal «CIFFIT»); descargué 2019_FUTIngresos.xlsx (11,3 MB) y lo abrí; la página del DNP lista los archivos FUT 2012-2020, CUIPO 2021-2023 y AESGPRI 2023-2024. | Sin correcciones. |
| `dnp-mapa-inversiones-proyectos` | accesible | url 200 html; url_datos 200 json. API Socrata 200 application/json; conteo 531.991, reparto por estado (176.762; 160.038; 156.842; 32.103; 2.271; 1.905; 1.816; 254) y por plan (398; 101.383; 166.887; 261.348; 1.975 sin plan): coinciden. Metadatos: CC BY-SA 4.0, actualizado 3-dic-2026. | Añadido: no trae municipio ni fechas. |
| `dnp-sgr-proyectos-ejecucion` | accesible | url 200 html; url_datos 200 json. API 200; conteo 35.010; por estado: terminado 27.528 ($111,6 billones; física 98,5 %, financiera 96,3 %), en ejecución 6.206 ($53,9 billones; 61,0 % y 67,2 %), desaprobado 1.276 ($4,0 billones; 1,7 % y 0 %): coinciden. | Sin correcciones. |
| `cgr-sgr-presupuesto-historico-2016-2018` | accesible | url_datos 200 json; url 200 html. API 200; conteo 100.000 (tope); por año/trimestre: 2016 T4 14.041; 2017 38.005; 2018 47.954 (T4 con solo 1.291): coinciden pero revelan truncamiento. | Añadido el truncamiento en 100.000 filas. |
| `mhcp-pgn-ejecucion-presupuestal` | accesible | url_datos 200 json; url 200 html. API 200; 611 filas; recalculé: apropiación vigente $543,2 billones, compromisos 87,1 %, obligaciones 78,5 %, pagos 78,3 % (solo Nación 87,3 / 79,0 / 78,8 %): coinciden; metadatos con última actualización 4-dic-2026. | Sin correcciones. |
| `mhcp-pte-transparencia-economica` | solo_pagina | url 200 html. HTTP 200 text/html; título «Portal de Transparencia Económica - PTE - Minhacienda»; contenido no explorado. | Sin correcciones. |
| `funcion-publica-furag-mipg` | accesible | url 200 html; url_datos 200 json. API 200; 1.011.662 filas; recalculé el promedio del índice IDI por orden y año: nacional 81,4; 84,4; 86,5; 88,7 (152-163 entidades) y territorial 57,9; 55,7; 58,4; 65,8 (2.802-2.859): coinciden. Vigencias solo 2022-2025. | Brecha corregida de 23-30 a 23-29 puntos; cobertura «desde» 2018 → 2022. |
| `funcion-publica-sigep-servidores` | accesible | url 200 html; url_datos 200 json. API 200; conteo 272.228 (corte 20-oct-2026); columnas leídas de los metadatos: sexo, nacimiento, experiencia, nivel educativo, entidad, tipo de nombramiento, nivel jerárquico, salario y fecha de vinculación; sin nombres ni documento. | Sin correcciones. |
| `funcion-publica-sigep-caracterizacion` | accesible | url 200 html; url_datos 200 json. API 200; conteo 4.166, todas con año 2026 mes 9. | Sin correcciones. |
| `funcion-publica-plan-anual-vacantes` | accesible | url 200 html; url_datos 200 json. API 200; conteo 10.581; por año 854 (2019), 1.345, 1.118, 1.195, 1.241, 2.414 (2024) y 2.414 (2025). | Sin correcciones. |
| `funcion-publica-plan-anual-vacantes-2025-informe` | accesible | url 200 pdf. PDF 200 (2,8 MB) descargado; Tablas 2 y 5 leídas con pdftotext: 25.149 / 7.648 / 18.777 = 51.574 (nacional) y 34.395 / 7.728 / 10.827 = 52.950 (territorial); asistencial territorial 17.228 de 23.923: coinciden. | Añadido el denominador sobre todos los empleos de carrera (22,05 % y 26,8 %): el 48,8 % y el 65,0 % son sobre vacantes. |
| `funcion-publica-planta-empleos-nacional` | accesible | url_datos 200 json; url 200 html. API 200; conteo 295; todas con anio_aplicar = 2025. | Corregido: es una foto de 2025, no una serie 2019-2025. |
| `cnsc-carrera-administrativa` | solo_pagina | otra url 200 html; url 200 html. HTTP 200 en /datos-de-interes (título «Datos de Interés / CNSC») y en la raíz; sin serie descargable verificada. | Sin correcciones. |
| `secop-integrado` | accesible | url_datos 200 json; url 200 html. API 200; conteo 23.173.129; fecha de firma mín. 2000-01-01 y máx. 2099-12-30 (fechas basura confirmadas). Metadatos: CC BY-SA 4.0. | Unidad corregida (no son eventos georreferenciados) a «contrato». |
| `secop-ii-contratos` | accesible | url 200 html; url_datos 200 json. API 200; conteo 5.754.936; firma desde 2015-06-11 hasta 2026-12-03. Metadatos: CC BY-SA 4.0. | Unidad corregida (no son eventos georreferenciados) a «contrato». |
| `secop-ii-procesos` | accesible | url 200 html; url_datos 200 json. API 200; conteo 9.120.521. Metadatos: CC BY-SA 4.0. | Unidad corregida (no son eventos georreferenciados) a «proceso». |
| `secop-i-procesos` | accesible | url 200 html; url_datos 200 json. API 200; conteo 6.498.775; por año de firma: 2018-2021 suman ≈4,1 millones y hay años espurios 2075-2099 (confirmado). Metadatos: CC BY-SA 4.0. | Unidad corregida (no son eventos georreferenciados) a «proceso». |
| `secop-i-multas-sanciones` | accesible | url 200 html; url_datos 200 json. API 200; conteo 1.718; publicación del 28-ene-2010 al 23-nov-2026. Metadatos: CC BY-SA 4.0. | Unidad corregida (no son eventos georreferenciados) a «evento». |
| `pgn-siri-antecedentes` | accesible | url 200 html; url_datos 200 json. API 200; conteo 41.931; efectos jurídicos del 01/01/2025 al 31/12/2025; trae nombres y número de identificación (no se leyeron ni copiaron). | Sin correcciones. |
| `pgn-ita-transparencia` | accesible | url 200 html; url_datos 200 json. API 200; conteo 515.988; periodos 2019 sem. 2 (42.009), 2020, 2022, 2023, 2024, 2025 y 2026 (sin 2021): la suma coincide. | Sin correcciones. |
| `pgn-integra-legalidad` | accesible | url 200 html; url_datos 200 json. API 200; 5.363 filas = 3.845 (2017) + 1.518 (2018); recuento por orden territorial y municipios distintos medido; INTEGRA medio 66,9 y 65,7. | Unidad corregida: entidad, no municipio. |
| `pgn-iga-gobierno-abierto` | no_encontrado | url 200 html. portal procuraduria.gov.co 200 (solo portal); 3 búsquedas en el catálogo Socrata de datos.gov.co («Índice de Gobierno Abierto», «Gobierno Abierto IGA», «Transparencia ITEP») no devuelven ningún conjunto IGA; no pude repetir la búsqueda web (cupo de búsquedas agotado). | Confirmado como no encontrado; no está en la columna vertebral. |
| `agr-auditorias-hallazgos` | accesible | url 200 html; url_datos 200 json. API 200; 31.103 filas por año de rendición (5.157; 5.590; 6.518; 7.026; 6.812 en 2018-2022); hallazgos fiscales por año 180; 278; 234; 178; 159 (el catálogo dice 160 a 280): coincide. | Sin correcciones. |
| `cgr-obras-inconclusas-diagnostico` | solo_pagina | url 403 html (GET; HEAD 403); otra url 200 html. contraloria.gov.co responde 403 a curl y a WebFetch; la nota de Infobae (200) confirma las cifras: 1.795 proyectos, $21,1 billones, corte 22-ene-2024 (1.070 + 725 proyectos); el documento original no se pudo abrir. | Estado de «pendiente» a «solo_pagina»: cifra confirmada en prensa, original sin acceso. |
| `transparencia-colombia-itep` | accesible | url_datos 200 pdf; url 200 html. ITEP_15annios.pdf 200 application/pdf (0,7 MB; abril de 2017) descargado: indicador de contratación 67,9→73,1; 54,7→60,9; 58,4→62,4 (PDF p. 22) coinciden; 68,2 / 61,5 / 56,86 y 22→28 %, 21→29 % están en el documento del Banco Mundial en la p. 10. | Página corregida de 11 a 10 (Banco Mundial). |
| `dnp-sinergia-evaluaciones` | solo_pagina | url 200 html; url_datos 200 html; otra url 200 html. HTTP 200 en sinergia20app.dnp.gov.co/evaluaciones («SINERGIA v2.0»), sinergia.dnp.gov.co/abierta («Sinergia Abierta») y sinergia.dnp.gov.co; contenido no explorado. | Sin correcciones. |
| `agr-2015-state-capacity-network` | accesible | url 200 html; url_datos 200 zip. zip 200 (15,9 MB) descargado; diccionario e instrucciones leídos; .mat de MATLAB 5.0 (14,7 MB); Crossref confirma doi:10.1257/aer.20140044 (AER 105(8): 2364-2409). Contrasté los parámetros con el documento de trabajo NBER 19813 (ene-2014): Tabla 3 (pendientes 0,016 a 0,022; 0,020 con e.e. 0,003) y Tabla 5 panel I (48,0→58,2; 53,3→73,7; 57,1→68,3; 56,6→82,4; efecto de red 74,5 a 90,2 %) coinciden. La versión AER no se consiguió (aeaweb devuelve HTML): paginación AER y panel II SMM sin verificar. | Unidad corregida (corte transversal); panel II del WP es MLE con 70,0, no SMM con 71,3; páginas referidas al WP. |
| `garcia-villegas-espinosa-2013` | accesible | url 200 pdf. PDF 200 (8,4 MB; 87 páginas de pliego = 172 págs.) descargado; pdftotext: Tabla 1 (136; 239; 356; 97; 20 = 848), «375 de 848», 229 municipios, 55 % paramilitar 2000-2006, 73 % (167 de 229) guerrilla 2000-2012, Pearson −0,387 (nota 56) y Moran 0,073055 coinciden. Licencia: «puede ser descargado gratuitamente en dejusticia.org». | Aclarado el periodo de cada presencia armada. |
| `ppi-colombia-undp-2024` | accesible | url 200 pdf. PDF 200 (1,0 MB, febrero de 2024; Castañeda, Guerrero y Ruiz); leído completo con pdftotext: 18 %, 15 %, 67 %, ≈65 % de cuellos de botella, 18 → 20 % con +20 % del presupuesto, nota 10 (92 % de simulaciones), nota 11 (36/21/42 de 2020) y nota 12 (43 → 45 %, reasignación sin cifra) coinciden. | Sin correcciones. |
| `ppi-metodo-y-codigo` | accesible | url 200 html; otra url 200 html; url_datos 200 html. policypriority.org/publications, github.com/oguerrer/ppi4sd y pypi.org 200; la API de GitHub lista Code, National_data y Subnational_data (datos de México); PyPI policy-priority-inference 3.0.7; Crossref confirma doi:10.1017/dap.2020.18 (Data & Policy 2, 2020). arXiv 1902.00430 NO es ese artículo (corregido). Ecuaciones no leídas. | Corregida la referencia a arXiv. |
| `hanson-sigman-state-capacity` | accesible | url 202 html (GET; HEAD 202); url_datos 200 tab (GET; HEAD 403). API de Dataverse 200 (licencia CC0 1.0; versión 1, 10-dic-2020); descargué HansonSigman_source.tab (2,5 MB; 8.837 filas; 56 años de Colombia): Capacity −0,17 (1960) → 0,62 (2015) coincide; Crossref confirma doi:10.1086/715066 (JoP 83(4): 1495-1510). doi.org del dataset responde 202 (reto del WAF). | Aclarado: 175 países con índice, no 177. |
| `wb-wgi-colombia` | accesible | url 200 html; url_datos 200 json. API 200 application/json; GOV_WGI_GE.EST y GOV_WGI_CC.EST con 27 observaciones 1996-2025 (sin 1997, 1999 y 2001); eficacia −0,03 (1996), −0,44 (2000), −0,09 (2025): coinciden; fuente 3 «Worldwide Governance Indicators», actualizada 25-sep-2026. | Sin correcciones. |
| `wb-wwbi-colombia` | accesible | url 200 html; url_datos 200 json. API 200 (fuente 64, actualizada 24-feb-2025): BI.EMP.TOTL.PB.ZS con 18 observaciones 2001-2020 (faltan 2018-2019): 6,8 % (2001), 7,0 % (2002), 6,8 % (2003), 3,9 % (2015), 4,0 %, 3,8 % y 4,2 % (2020); BI.WAG.TOTL.PB.ZS con 23 observaciones 2000-2022: 22,9 % → 15,3 %: coinciden. | Sin correcciones. |
| `dane-edi-edid` | accesible | url_datos 200 html; url 200 html. boletín 2025 (29 págs.) descargado y leído; todas las cifras de los Gráficos 24, 25 y 26 coinciden; muestra 26.742 nacionales + 11.425 territoriales; el catálogo GOB-Microdatos (200, 64 operaciones) lista EDID 2010-2013 y 2023 entre otras; no verifiqué si los microdatos exigen registro. | Añadida la URL del boletín y páginas del PDF. |
| `wb-notas-anticorrupcion-2022` | accesible | url 200 pdf. PDF 200 (0,7 MB) descargado y leído con pdftotext: 78 % en 2021 (p. 12; figura 6: 29.874 de 38.300), >50 % y 80 % por servicios profesionales (p. 12), 27,4 % de casos en prensa (p. 10), ITEP 68,2 / 61,5 / 56,86 y 22→28 %, 21→29 % (p. 10), GAFI USD 7.500 millones (p. 2, cita p. 32): coinciden. | Página del 27,4 % corregida de 11 a 10. |
| `imf-fte-colombia-2018` | accesible | url 403 html (GET; HEAD 403). curl 403; WebFetch trae el PDF binario (1,7 MB) y lo leí con pdftotext: 111 unidades extrapresupuestales y Tabla 9 (110 en 2014; 111 en 2015; 9,74 % y 10,25 % del gasto del PGN), rentas con destinación específica ≈7 %, Tabla 14 (−3; −4; −3; +2; +1 %), 40 % del valor por adjudicación directa en 2016 y 280 % de las renegociaciones: coinciden. | El 280 % es de concesiones viales (25 evaluadas), no de todas las concesiones. |
| `junguito-rincon-2004` | accesible | url 200 pdf (GET; HEAD da html). GET descarga un PDF de 29 págs. (HEAD da text/html); pdftotext: 13 %, 14 % y 15 % (1973-1975), 7,2 % (1964-1971), 74 / 26 %, «cerca de la mitad de los impuestos nacionales» (Bird-Wiesner), carga de ≈5 % y 14 % del PIB, deuda 54 %: coinciden. | Sin correcciones. |
| `gallego-rivero-martinez-2021` | solo_pagina | url 200 html. RePEc 200 («Preventing rather than Punishing: An Early Warning Model of Malfeasance in Public Procurement», DT 16724, Universidad del Rosario, 2018); Crossref confirma doi:10.1016/j.ijforecast.2020.06.006 (IJF 37(1): 360-377); el PDF del repositorio no se pudo abrir y el artículo no se leyó. | Unidad corregida a «contrato». |
| `cede-observatorio-municipal` | solo_pagina | url 200 html; otra url 200 html. datoscede.uniandes.edu.co y /observatorio-municipal/ 200 («Datos CEDE - Facultad de Economía / Uniandes»); contenido no explorado; acceso por solicitud no verificado. | Sin correcciones. |
| `dnp-terridata` | solo_pagina | url 200 html. terridata.dnp.gov.co 200 («TerriData»); contenido no explorado. | Sin correcciones. |
