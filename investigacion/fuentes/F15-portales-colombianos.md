# F15 · Barrido de portales colombianos de datos (módulo «todos»)

> Etiqueta: fuente-F15 · Fecha: 5-dic-2026 · Catálogo: `datos/catalogo/F15.json` (29 entradas) · Muestras de descarga: `trabajo-local/fuentes/fuente-F15/` (nada de ellas está en el repo).
> Qué se verificó: se probaron unos 90 enlaces con `curl` (GET con rango corto, `-L`) y las 53 URL del catálogo (52 responden 2xx; `maparegalias.sgr.gov.co` no resuelve y queda como `no_encontrado`). Se leyó el metadato de unos 45 conjuntos de datos.gov.co, se recorrió el catálogo completo del DANE (582 estudios), se bajó una muestra de 13 MB (exportaciones 1970-1990) y se calcularon cifras sobre tres archivos (planes de desarrollo, SINERGIA y los anexos del IPM).
> Límite: la búsqueda web se agotó antes de empezar (tope de 200 por turno, compartido con los otros agentes). Todo salió de `curl`, de la API del catálogo de datos.gov.co y de `WebFetch`. No pude buscar portales que yo no conociera de antemano.
> Este agente toca portales, no temas: cuando un portal ya lo catalogó otro agente (F01 a F20), la nota remite a su id en vez de repetirlo.

## 1. Qué existe

Los portales oficiales se reparten en cuatro tipos de acceso, y eso decide cuánto cuestan:

1. **Con API real y datos abiertos (lo mejor):**
   - **datos.gov.co** (Socrata): 8.470 conjuntos. SODA da JSON y CSV con filtros y agregaciones en el servidor. Todo lo que cuelga de ahí (MinDefensa, UARIV, CNMH, MEN, ICFES, DNP, Superfinanciera, ADRES, UNGRD, INS) es CC BY-SA 4.0 en lo que revisé.
   - **DANE ANDA** (microdatos.dane.gov.co): 582 estudios con API de metadatos y descargas por enlace sin registro.
   - **SUAMECA del Banco de la República**: API REST de series (TRM, tasa de política, IBR, IPP).
2. **Con datos pero sin API (descarga a mano):** anexos de Excel del DANE (pobreza, IPM), `peaceaccords.nd.edu` (Kroc), PDF del Banco de la República.
3. **Solo consulta en pantalla:** CHIP, SISPRO (cubos), TerriData, SINERGIA (con clave), SICODIS (prototipo), Geoportal del IGAC.
4. **Cerrados o caídos desde este equipo:** Registraduría (403 a `curl` y a `WebFetch`), Mapa Regalías (el host ya no tiene registro DNS), `odc.minjusticia.gov.co` (no conecta), `datlascolombia.com` y `ungrd.gov.co` (no resuelven), SGC y `datos.ideam.gov.co` (403).

Hallazgos que cambian cómo se trabaja:

- **Hay datos municipales desde 1944 y 1970, pero solo de dos clases.** Eventos del conflicto (SIEVCAC del CNMH, desde 1944, municipio) y comercio exterior con departamento de origen (DANE EXPO e IMPO, desde 1970). Todo lo demás a nivel municipal arranca en 1993 (censo), 2003 (MinDefensa), 2004 (educación C-600) o 2010 (MEN e ICFES).
- **Las exportaciones del DANE reconcilian con el Banco Mundial.** Sumé `FOBDOL` de 1970, 1975, 1980, 1985 y 1990 y quedaron a 0,0 % a 1,2 % del total del WDI (`TX.VAL.MRCH.CD.WT`): 735,7 contra 727; 1.465,2 contra 1.465; 3.945,0 contra 3.924; 3.551,9 contra 3.552; 6.765,0 contra 6.721 (millones de USD). Sirve para validar el sector externo desde 1970.
- **Las metas y los avances de los Planes Nacionales de Desarrollo sí están abiertos desde 2002.** Cinco planes en un conjunto de 22.740 filas y el de 2022-2026 en otro de 494 indicadores. El documento de arquitectura (§5.2) anota «metas y avances del PND» como faltante del módulo M3; esto lo cubre, con el aviso de que es autorreporte.
- **La brecha territorial no se cerró.** El IPM en los municipios PDET fue 39,8 % en 2018 y 21,2 % en 2025; el nacional, 19,1 % y 9,9 %. La razón es 2,1 en ambos años: cayó a la mitad en los dos sin cerrar la brecha relativa.
- **Una trampa de acceso en Windows:** `curl` con Schannel falla con `CRYPT_E_REVOKED` en el micrositio del Observatorio del CNMH y es intermitente en la Contaduría; con `--ssl-no-revoke` abren. Los otros agentes marcaron como `pendiente` fuentes por este motivo.
- **MEN, matrícula 2010-2025: falta 2018.** La agregación por año salta de 2017 a 2019. La matrícula total pasa de 11.122.874 (2010) a 9.311.478 (2025).

## 2. Columna vertebral del módulo (6 fuentes)

| # | Fuente | Por qué pesa |
|---|---|---|
| 1 | **datos.gov.co, API SODA** (`f15-datos-gov-co-socrata-api`) más sus series municipales | Un solo cliente HTTP trae homicidio, secuestro, extorsión, terrorismo y hurto por municipio y día desde 2003 (MinDefensa, 346.287 filas solo en homicidio); eventos del conflicto desde 1944 (CNMH); desplazamiento desde 1985 (UARIV); coca por municipio desde 2001; educación desde 2010 (MEN, ICFES). Es la tubería de datos del panel municipal. |
| 2 | **DANE ANDA** (`f15-dane-anda-nada-api`) | Censos con microdatos abiertos (1993, 2005 y 2018; los de 1973 y 1985 están en ANDA solo como metadatos), calidad de vida desde 1993, pobreza desde 2012, GEIH y EAM, y comercio exterior desde 1970. Sin registro. |
| 3 | **EXPO e IMPO del DANE 1970-2026** (`f15-dane-expo-1970-2026`, `f15-dane-impo-1970-2026`) | Única base abierta con producto, país y departamento desde 1970; reconcilia con el WDI. Mueve el sector externo y la composición de lo que se exporta (café, petróleo, flores). IMPO 1970-1988 trae hasta los aranceles pagados por posición. |
| 4 | **Metas y avance de los PND** (`f15-dnp-planes-desarrollo-nacionales-2002-2022-indicadores`, `f15-dnp-sinergia-seguimiento-pnd-2022-2026`) | Es la medida abierta de lo que se prometió contra lo que se reportó. Calibra la brecha entre plan y ejecución del módulo del Estado. |
| 5 | **SUAMECA, API REST del Banco de la República** (`f15-banrep-suameca-api-rest`) | TRM diaria desde 1991, tasa de política desde 1998, IBR desde 2008: las entradas macro del módulo de la Nación y del reloj externo. |
| 6 | **IPM del DANE con PDET** (`f15-dane-ipm-anexos-2025-nacional-pdet-victimas`) más educación MEN e ICFES (`f15-men-estadisticas-educacion-municipio-2011-2024`, `f15-icfes-saber-11-2010-2022`) | Validación territorial del bienestar: brecha PDET contra nacional, matrícula, deserción y puntajes por municipio. |

Complementos: MinDefensa terrorismo, voladuras y hurtos (`f15-mindefensa-terrorismo-voladuras-hurtos-2003-2026`), Superfinanciera (`f15-superfinanciera-puntos-atencion-municipio-2023-2026`, `f15-superfinanciera-inclusion-financiera-2021-2026`) para pagos digitales, y los censos de 1993 y 2005.

## 3. Tabla de fuentes

Las que llevan id `f15-` están en `datos/catalogo/F15.json`. Las demás, con su agente, ya las trae otro catálogo.

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| **datos.gov.co, API SODA y catálogo** (`f15-datos-gov-co-socrata-api`) | 8.470 conjuntos; municipio-día, evento o persona; 1944-2026 según conjunto | abierto, CC BY-SA 4.0 en lo revisado | entrada, calibración, validación | alta |
| **DANE ANDA, API de metadatos** (`f15-dane-anda-nada-api`) | 582 estudios; persona, hogar, empresa, transacción; 1970-2026 | abierto, sin registro | entrada, calibración, validación | alta |
| **SUAMECA, API REST** (`f15-banrep-suameca-api-rest`) | nacional diario o mensual; TRM 1991, TPM 1998, IBR 2008 a 2026 | abierto | entrada, calibración, validación | alta |
| Planes de desarrollo 2002-2022, metas y avance (`f15-dnp-planes-...`) | 22.740 filas por indicador; cinco planes | abierto | calibración, validación, estructura | media |
| SINERGIA, PND 2022-2026 (`f15-dnp-sinergia-seguimiento-pnd-2022-2026`) | 494 indicadores; cortes 2023, 2024 y 2025 | abierto | calibración, validación | media |
| **DANE EXPO 1970-2026** (`f15-dane-expo-1970-2026`) | transacción por producto, destino y departamento; anual | abierto | entrada, calibración, validación | alta |
| **DANE IMPO 1970-2026** (`f15-dane-impo-1970-2026`) | por producto, país de origen y departamento de destino; con aranceles hasta 1988; mensual en 1970-1988 | abierto | entrada, calibración, validación | alta |
| Censo 1993 (`f15-dane-censo-1993-microdatos`) y Censo 2005 (`f15-dane-censo-2005-microdatos`) | persona, hogar, vivienda; municipio | abierto (1 a 2.600 MB por archivo) | entrada, calibración | alta |
| ENCV y ECV 1993-2025 (`f15-dane-encv-ecv-1993-2025`) | hogar y persona; departamento y región; años salteados | abierto | calibración, validación | alta |
| Pobreza monetaria e IPM, microdatos (`f15-dane-pobreza-monetaria-ipm-microdatos`) | hogar y persona; 2010-2025, empalme 2012-2020 | abierto | calibración, validación | alta |
| **Anexos del IPM 2025 con PDET** (`f15-dane-ipm-anexos-2025-nacional-pdet-victimas`) | nacional, región, departamento y PDET; 2010-2025 (PDET desde 2018) | abierto | calibración, validación | alta |
| ELCO 2019 y 2022 (`f15-dane-elco-2019-2022`) | panel de hogares; dos rondas | abierto | calibración, parámetro | media |
| Educación Formal C-600 (`f15-dane-educacion-formal-c600-2004-2025`) | sede educativa; 2004-2025; incluye desplazados por el conflicto | abierto | entrada, calibración | alta |
| MEN, estadísticas por municipio (`f15-men-estadisticas-educacion-municipio-2011-2024`) | municipio-año; 2011-2024; 15.707 filas | abierto | entrada, calibración, validación | alta |
| MEN, matrícula (`f15-men-matricula-educacion-basica-2010-2025`) | sede × grado × edad; 2010-2025 sin 2018; 37,9 millones de filas | abierto | entrada, calibración | alta |
| ICFES, Saber 11 (`f15-icfes-saber-11-2010-2022`) | individuo con código de municipio; 2010-2022; 7,1 millones | abierto | calibración, validación, entrada | alta |
| ICFES, Saber Pro (`f15-icfes-saber-pro-2018-2022`) | individuo; 2018-2022; 1,2 millones | abierto | calibración | media |
| MinDefensa, terrorismo, voladuras y hurtos (`f15-mindefensa-...`) | municipio-día; 2003-2026 | abierto | calibración, validación, entrada | media |
| Superfinanciera, puntos de atención (`f15-superfinanciera-puntos-atencion-...`) | municipio × entidad × canal; mensual 2023-2026 | abierto | entrada, calibración | alta |
| Superfinanciera, inclusión financiera (`f15-superfinanciera-inclusion-...`) | municipio × entidad; trimestral 2021-2026 | abierto | entrada, calibración | media |
| DNP, muestra del Sisbén IV (`f15-dnp-sisben-iv-muestra-2022`) | persona con municipio; marzo de 2022; 4,5 millones | abierto | calibración | media |
| ADRES, BDUA contributivo (`f15-adres-bdua-...`) | municipio × EPS; una instantánea | abierto | calibración | media |
| CHIP de la Contaduría (`f15-chip-contaduria-portal`) | entidad-año; consulta en pantalla | abierto, sin API | estructura, calibración | media |
| Geoportal del IGAC (`f15-igac-geoportal-datos-abiertos`) | capas geográficas; no bajé ninguna | abierto | estructura, entrada | media |
| SISPRO de MinSalud (`f15-sispro-minsalud-portal`) | cubos en pantalla | abierto, sin API | calibración, validación, estructura | media |
| SNIES (`f15-snies-educacion-superior-portal`) | programa o institución-año; no bajé nada | abierto | calibración | media |
| DANE, RESOP, secuestro y extorsión, policía (`f15-dane-registros-militares-policia-solo-metodologia`) | solo PDF de metodología; microdatos no disponibles | no disponible | estructura | media |
| Mapa Regalías (`f15-mapa-regalias-portal-no-resuelve`) | el host no resuelve | no encontrado | estructura | media |

## 4. Barrido portal por portal

La prueba de acceso es del 5-dic-2026 con `curl` desde Windows (Schannel). «`--ssl-no-revoke`» indica que sin esa bandera falló el certificado.

| Portal | Conjuntos que sirven | API | Formatos | Cobertura | Prueba de acceso | Dónde está catalogado |
|---|---|---|---|---|---|---|
| **datos.gov.co** | MinDefensa (homicidio, secuestro, extorsión, masacres, terrorismo, hurtos), SIEVCAC del CNMH, UARIV, coca, MEN, ICFES, DNP, Superfinanciera, SECOP, FURAG, INS | Sí: catálogo y SODA | JSON, CSV | 1944-2026 según conjunto | 200 en catálogo, `/resource/<id>.json`, `.csv` y `rows.csv` | F15 (API), F03, F04, F05, F07, F20 |
| **DANE ANDA** | EXPO/IMPO, censos, ENCV/ECV, pobreza e IPM, GEIH, EAM, C-600, ELCO, EEVV | Sí, de metadatos (`api/catalog/<idno>`) | zip con csv, dta, sav, dbf, txt | 1970-2026 | 200 en búsqueda, ficha, archivos y descargas (HEAD) | F15, F01, F04, F06, F11 |
| **Banco de la República** | SUAMECA: TRM, TPM, IBR, IPP; GRECO y series históricas largas | Sí: REST en `estadisticas-economicas-back`; SDMX solo lista los dataflows | json, xlsx | 1991-2026 (SUAMECA); 1905-2021 (GRECO) | SUAMECA 200; `banrep.gov.co/es/estadisticas` redirige a un control anti-bot (perfdrive); SDMX `/data` respondió 500 | F15, F02, F01 |
| **TerriData (DNP)** | Indicadores municipales de la plataforma | No encontré: es una aplicación Angular y su cascarón no revela endpoints | descarga por interfaz | no verificada | 200 en `index-app.html` (cascarón) | F03 `dnp-terridata` |
| **CHIP (Contaduría)** | FUT, CUIPO, estados financieros | No | consulta en pantalla | no verificada | 200 en `chip.gov.co/schip_rt/index.jsf`; `contaduria.gov.co` falló una vez y abrió con `--ssl-no-revoke` | F15, F02, F03 |
| **SIIF y PTE (MinHacienda)** | Ejecución del PGN, rezago, SGP, gasto social | Sin API; hay descargas | xlsx | 1986-2027 | 200 en `pte.gov.co` | F02, F03 |
| **Registraduría** | Resultados electorales históricos, 2018 por mesa en datos.gov.co | No | html, csv en datos.gov.co | desde 1958 (histórico) | **403** a `curl` y a `WebFetch` | F07 (vía datos.gov.co y CEDE) |
| **CNMH, Observatorio (OMC)** | SIEVCAC: 11 tipos de caso y sus víctimas | Sí, vía datos.gov.co | csv, json | 1944-2026 | micrositio 200 solo con `--ssl-no-revoke`; datos.gov.co 200 | F04, F08 |
| **Unidad de Víctimas (RUV)** | Cifras por hecho, municipio y vigencia; desplazamiento anualizado (24,7 millones de filas) | Sí, vía datos.gov.co | json, csv | 1985-2026 | 200 | F04, F08 |
| **IGAC** | Cartografía básica, mapas históricos, consulta catastral | No encontré | shp, servicios en Colombia en Mapas | no verificada | 200 en el Geoportal; Colombia en Mapas 206 | F15, F06 |
| **UPRA, SIPRA** | Frontera agrícola, UAF, informalidad, precios de tierra | Datasets en datos.gov.co | csv | 2014-2019 y más | 206 en `sipra.upra.gov.co` (cascarón) | F06 |
| **Mapa Regalías** | Proyectos del SGR | No | — | — | el host **no resuelve** (sin registro DNS, confirmado por dns.google); `sgr.gov.co` 200; SICODIS 200 (prototipo no oficial) | F15, F02, F03 |
| **Observatorio de Drogas (ODC)** | Coca municipal 2001-2024, erradicación | Sí, vía datos.gov.co | csv | 2001-2024 | `odc.minjusticia.gov.co/odc` **no conecta** (tiempo de espera); la página SIDCO en `minjusticia.gov.co` 200 | F05 |
| **MinTIC, Colombia TIC y Postdata** | Internet y telefonía por municipio | Datasets en datos.gov.co | csv | 2015-2026 | `postdata.gov.co` 200 | F09, F17 |
| **ICFES** | Saber 11 (2010-2022), Saber Pro (2018-2022), Saber TyT | Sí, vía datos.gov.co | json, csv | 2010-2022 | 200 en la página `data-icfes` y en datos.gov.co | F15 |
| **MEN y SNIES** | Estadísticas por municipio, matrícula, establecimientos (606.206 filas); SNIES | Datasets en datos.gov.co; SNIES por interfaz | json, csv | 2010-2025 | MEN y SNIES 200 | F15 |
| **MinSalud, SISPRO** | Afiliaciones, vacunación, observatorios; RIPS y RUAF sin abrir | No | consulta en pantalla | no verificada | 200 en `sispro.gov.co` | F15 |
| **Instituto Kroc** | Matriz de implementación del Acuerdo | Descarga directa | xlsx | 2016-2024 | 200 en `peaceaccords.nd.edu` | F04, F06, F12B |

Otros portales que probé de paso: Congreso Visible (200), Cuentas Claras del CNE (200), `mindefensa.gov.co` (200), `sinergiapp.dnp.gov.co` (200 con `--ssl-no-revoke`, pide inicio de sesión), `portal.gestiondelriesgo.gov.co` (200), `portalsivigila.ins.gov.co` (200). SGC y `datos.ideam.gov.co` dieron 403 (de ese tema se ocupa F20).

## 5. Cómo se usaría cada fuente clave

Los códigos M son los módulos de `docs/ARQUITECTURA-MOTOR.md` §2.3.

### datos.gov.co, series municipales (M4 territorio, M3 estado)

- **Entrada y calibración (M4):** homicidio, secuestro, extorsión, terrorismo y voladura de infraestructura por municipio-año desde 2003. Se agregan en el servidor (por ejemplo con `date_extract_y(fecha_hecho)` y `$group`, como en F04) y se arma el panel municipal 2003-2026.
- **Validación (M4):** la §2.6 de la arquitectura parte los observables en dos grupos que no se cruzan. De estas series, los homicidios y la extorsión de MinDefensa, el desplazamiento de la UARIV, la coca y los asesinatos selectivos y masacres del CNMH van al grupo «para probar»; las acciones bélicas del CNMH, al de «inferir la zona». Para 1970-1992 la arquitectura valida con eventos del CNMH y homicidios del DANE desde 1979 (F04, `dane-eevv-defunciones-microdatos-1979-2022`).
- **Parámetro:** ninguno directo. La densidad de eventos por habitante da el nivel inicial de control territorial, que luego se calibra.
- **Cautela:** el CNMH registra 60 casos de asesinato selectivo en 1970, 3.475 en 1990 y 13.701 en 2002. La curva refleja registro, no solo violencia; usarla para 1970-1990 solo con el ajuste de subregistro de F04 (HRDAG).

### DANE ANDA (M1 reloj, M2 nación, M6 normas, M7 tendencias)

- **Entrada:** EXPO e IMPO traen la composición del comercio y el país de destino por año desde 1970, como choques externos sobre el sector externo. IMPO 1970-1988 incluye los aranceles pagados: con ellos se obtiene el arancel efectivo por producto antes de la apertura.
- **Calibración:** censos de 1993, 2005 y 2018 (los de 1973 y 1985 solo tienen metadatos en ANDA) dan urbanización, educación y estructura de hogares por municipio; ECV desde 1993 da acceso a servicios.
- **Validación:** el total de EXPO 1970-1990 contra el WDI (diferencia de 0,0 % a 1,2 %); la pobreza monetaria y el IPM 2010-2025 contra lo que el motor produzca para bienestar.
- **Parámetro:** ELCO da dos rondas de panel para movilidad de ingreso; sirve para una elasticidad de transición laboral, no para una dinámica larga.

### Metas y avance de los PND (M3 estado por dentro)

- **Calibración:** el avance reportado del plan 2014-2018 llega a 100 % o más en 57,1 % de 3.381 indicadores (mediana 100) y queda por debajo de 50 % en 12,1 %. Es la «ejecución reportada» que el módulo debe contrastar con la ejecución real y con la fuga.
- **Validación:** el PND 2022-2026, con cortes entre dic-2024 y nov-2025 (la mayoría a 30-jun-2025 o 31-dic-2024), tiene mediana de avance de 40 % y media de 44,6 % sobre 468 indicadores con dato; 13,7 % ya llegó al 100 % y 53,6 % está por debajo de 50 %. Una trayectoria de ejecución del modelo para ese plan debería quedar en ese rango.
- **Estructura:** `tipoindicador`, nivel y línea del plan dicen cómo se organiza cada plan (producto, resultado, gestión).
- **Cautela:** autorreporte de las entidades; metas que ellas mismas fijan. Cumplir la meta no prueba efecto, y por eso este dato nunca debe usarse como medida de efectividad, solo como lo que el Estado dice de sí mismo.

### SUAMECA (M1 reloj, M2 nación)

- **Entrada:** TRM diaria (693,32 el 27-nov-1991; 3.523,12 el 7-dic-2026), tasa de política desde el 13-feb-1998 (27,0 % entonces, 12,25 % el 6-dic-2026) e IBR desde 2008. Se bajan con `consultaInformacionSerie?idSerie=<id>` y se promedian al año.
- **Validación:** la trayectoria de tasas que el motor produzca para el período 1998-2026 contra la TPM observada.
- **Cautela:** hay que usar la dirección `estadisticas-economicas-back/rest/...`; la de `estadisticas-economicas/rest/...` devuelve HTML.

### IPM con PDET, educación MEN e ICFES (M4 territorio, M7 tendencias)

- **Validación:** brecha PDET contra nacional en el IPM (2,1 veces en 2018 y en 2025); matrícula y deserción por municipio, con la matrícula total cayendo 16,3 % de 2010 a 2025; puntajes de Saber 11 por municipio y por estrato.
- **Calibración:** `fami_tieneinternet` y `fami_tienecomputador` en Saber 11 dan la difusión de lo digital en hogares de estudiantes por municipio desde 2010.
- **Cautela:** la ECV es representativa por dominio, no por municipio: el IPM-PDET es un agregado de 170 municipios y no una serie municipal.

## 6. Qué falta

- **Una tabla de equivalencias de municipios 1970-2025.** DIVIPOLA en datos.gov.co trae solo el corte de dic-2024 (1.122 filas, sin fechas de creación). El documento de arquitectura la pide («tabla de equivalencias a 1993»). Hay que armarla con el CEDE (F03, F04) o a mano; no la encontré abierta.
- **Resultados operacionales de la fuerza pública.** RESOP del Ejército (2004-2016), FAC, Armada, secuestro y extorsión 1996-2015 y conductas de policía 2003-2015: en el DANE solo hay metodología y dicen `Data Access Not Available`. Es el dato que más falta para medir presión militar sobre cada grupo armado.
- **Datos municipales anteriores a 1993 distintos de eventos del CNMH y de EXPO.** Educación C-600 desde 2004, MEN desde 2010, MinDefensa desde 2003. La ejecución municipal 1984-1999 la trae F03.
- **Un registro de cumplimiento anterior a 2002.** el conjunto del DNP trae cinco planes, desde el de 2002-2006; para los de 1970 a 1998 solo hay documentos (carpeta `investigacion/pnd`).
- **Tasas de fuga.** Ninguna de estas fuentes mide cuánto se pierde de cada peso: la serie del PND dice lo reportado, no lo ejecutado ni lo desviado. Lo cubre F13 y no encontró estudio colombiano.
- **Acceso programático a CHIP, TerriData, SISPRO y Geoportal del IGAC.** Son consultas en pantalla. Se pueden cubrir en parte con las series de datos.gov.co (OVCF-CUIPO de la Contraloría, DNP-MDM) pero no son idénticas.
- **ICFES posterior a 2022 y anterior a 2010.** La página del ICFES anuncia bases nuevas que no abrí; datos.gov.co termina en 2022.
- **SNIES.** La portada abre, pero no bajé ninguna serie de matrícula ni graduados por departamento.
- **El año 2018 de la matrícula del MEN** y la serie de inflación del SUAMECA (el identificador que usa la interfaz, 100001, devuelve una lista vacía y no ubiqué el otro).
- **Registraduría histórica.** El sitio da 403; las alternativas están en F07 (datos.gov.co 2018 y CEDE 1958-2023).
- **Hosts caídos desde este equipo:** ODC, Datlas y UNGRD. Conviene repetir la prueba desde otra red antes de darlos por muertos. Mapa Regalías sí está muerto: el DNS autoritativo no tiene registro (verificado por verif-F15); su sucesor probable es Mapa Inversiones del DNP.

## 7. Cómo acceder, en una página

- **SODA:** `https://www.datos.gov.co/resource/<id>.json?$select=...&$where=...&$group=...&$limit=...`. Las cifras pueden llegar como texto. `.csv` en lugar de `.json` funciona igual. El catálogo de todo el portal está en `https://api.us.socrata.com/api/catalog/v1?domains=www.datos.gov.co&search_context=www.datos.gov.co&only=datasets&q=<texto>`; dice `resultSetSize`, fecha de actualización y columnas. Las pruebas fueron sin token de aplicación.
- **ANDA:** buscar con `index.php/api/catalog/search?sk=<texto>&format=json&ps=<n>`; ficha con `api/catalog/<idno>`; archivos con `api/catalog/<idno>/data_files`; descarga con `catalog/<id>/download/<id_archivo>`. El `id` del catálogo no sirve en la ficha de la API: hay que usar el `idno`.
- **SUAMECA:** `https://suameca.banrep.gov.co/estadisticas-economicas-back/rest/estadisticaEconomicaRestService/consultaInformacionSerie?idSerie=<id>`; el vector `data` trae `[milisegundos UTC, valor]`.
- **Windows con Schannel:** añadir `--ssl-no-revoke` a `curl` para el micrositio del CNMH y la Contaduría.
- **Cuidado con los tamaños:** EXPO 2025 pesa 53 MB; IMPO 2008, 404 MB; el censo de 2005 básico, 2,6 GB. Solo se bajó EXPO 1970-1990 (13 MB) como muestra.

## Verificación

Verificador: verif-F15, 5-dic-2026, con `curl` desde Windows y las API de cada portal. Muestras en `trabajo-local/fuentes/verif-F15/` (nada en el repo).

**Enlaces.** Las 52 URL distintas del catálogo (53 campos `url` y `url_datos`) se probaron con `curl -sIL` y con un GET de rango corto: 51 responden 2xx (las dos API de búsqueda dan 405 a HEAD pero 200 a GET; los zip de DANE dan 200 a HEAD y 206 al rango) y 1 no resuelve (`maparegalias.sgr.gov.co`, código 000). Los 11 enlaces `/resource/<id>.json?$limit=…` se repitieron con el signo de dólar bien escapado y dieron 200 `application/json`. Se probaron además otros 19 portales que cita la nota (Registraduría 403, ODC, Datlas y UNGRD sin conexión, IDEAM 403, el resto 200 o 206), todos como la nota dice.

**Fuentes más importantes.** Se descargaron o consultaron las seis de la columna vertebral y se recalcularon las cifras de los parámetros: datos.gov.co (catálogo, facets y 18 conjuntos), ANDA (582 estudios y acceso por estudio), EXPO 1970-1990 (zip de 13 MB, 21 años) contra el WDI, IMPO (variables y tamaños), planes de desarrollo y SINERGIA (descargas completas), SUAMECA (tres series completas) y los anexos del IPM (dos xlsx), más MEN e ICFES (conteos, años y columnas).

**Correcciones hechas en el catálogo y la nota:** (1) censos de 1973 y 1985 no tienen microdatos en ANDA; (2) el empalme del estudio 842 no trae ingresos ni IPM, y `url_datos` pasó al estudio 908; (3) tamaños del censo de 1993 y de la ENCV 1993; (4) rango de la reconciliación con el WDI y arranque de DEPTOR=0 en EXPO; (5) cortes de 2025 de SINERGIA; (6) variables de MinDefensa y del Sisbén; (7) fecha de carga de la TRM; (8) Mapa Regalías pasa a `no_disponible`. Ninguna fuente se quitó de la columna vertebral: las seis responden.

**Estudios y alianzas.** Este catálogo no trae entradas de tipo estudio ni de la base de alianzas; los «parámetros» son cifras calculadas sobre las propias bases, y todas se recalcularon (cada `donde` apunta a una hoja, columna o campo real). No hay entradas con delitos que revisar.

**JSON.** `datos/catalogo/F15.json` parsea (29 entradas, mismo formato de indentación y sin retornos de carro).

| Fuente | Estado | Cómo | Nota |
|---|---|---|---|
| datos.gov.co, API SODA (`f15-datos-gov-co-socrata-api`) | accesible | GET al catálogo y a los facets (8.470 conjuntos; 3.047, 1.392, 1.349, 245 y 10 por categoría); 18 conjuntos con count(*), metadatos y licencia | Confirmado todo. Se añadieron dos trampas de uso (escapar `$` en bash; rows.csv con fechas DD/MM/AAAA). |
| DANE ANDA (`f15-dane-anda-nada-api`) | accesible | búsqueda con ps=700 (582 estudios; 461 con acceso directo y 121 data_na); fichas por idno; descarga de EXPO 1970-1990 | Corregido: los censos de 1973 y 1985 son data_na (solo metadatos), no microdatos. Corregido también en la nota. |
| SUAMECA (`f15-banrep-suameca-api-rest`) | accesible | series 1, 59 y 241 completas; metadatos de 1, 3, 25, 59 y 241; SDMX /dataflow (11) y /data (500) | Valores y fechas iguales. Corregido: la TRM de 7-dic-2026 se cargó el 4-dic-2026, no el 5. |
| Planes de desarrollo 2002-2022 (`f15-dnp-planes-desarrollo-...`) | accesible | descarga de 22.740 filas y recálculo de todos los porcentajes por plan | Iguales (57,1 % de 3.381; 55,5 % de 155; 2.734 Desconocido). Añadido el nombre exacto del último plan en la fuente. |
| SINERGIA PND 2022-2026 (`f15-dnp-sinergia-...`) | accesible | descarga de 494 filas y recálculo de mediana, media y proporciones | Cifras iguales. Corregido: «el corte de 2025 falta en el resto» era falso (282 indicadores traen avance2025, con cortes de mar a nov-2025). |
| CHIP (`f15-chip-contaduria-portal`) | solo_pagina | GET 200 y lectura del menú; contaduria.gov.co con y sin `--ssl-no-revoke` | Sin cambios. Sin API ni descarga. |
| Geoportal del IGAC (`f15-igac-geoportal-datos-abiertos`) | solo_pagina | GET 200 y lectura de la página | Sin cambios. No se bajó ninguna capa. |
| SISPRO (`f15-sispro-minsalud-portal`) | solo_pagina | GET 200 y lectura del menú | Sin cambios. |
| ADRES BDUA (`f15-adres-bdua-...`) | accesible | count(*) = 640.875, columnas y filas de muestra | Añadido: municipio y departamento llegan como nombre, no como código. |
| ICFES Saber 11 (`f15-icfes-saber-11-2010-2022`) | accesible | count(*) = 7.109.704; periodos 20101 a 20224; 13 variables | Confirmado. |
| ICFES Saber Pro (`f15-icfes-saber-pro-2018-2022`) | accesible | count(*) = 1.217.482; periodos 20183 a 20226 | Confirmado. |
| MEN, estadísticas por municipio (`f15-men-estadisticas-...`) | accesible | count(*) = 15.707; conteo por año; 41 columnas | Añadido: los indicadores vienen en porcentaje y la cobertura neta puede pasar de 100. |
| MEN, matrícula (`f15-men-matricula-...`) | accesible | count(*) = 37.993.250; suma por año (2010, 2019, 2022 y 2025) | Confirmado, incluida la falta de 2018 y la caída de 16,3 %. |
| SNIES (`f15-snies-educacion-superior-portal`) | solo_pagina | GET 200 y lectura de las secciones | Sin cambios. |
| DANE Educación Formal C-600 (`f15-dane-educacion-formal-c600-...`) | accesible | lista de archivos y tamaños de los estudios 379 y 786; títulos de 12 estudios | Confirmado (3,7 MB el directorio de sedes; 0,85 MB los desplazados). |
| DANE EXPO (`f15-dane-expo-1970-2026`) | accesible | descarga del zip de 13 MB y suma de FOBDOL de 21 años; serie del WDI por la API del Banco Mundial | Cifras iguales. Corregidos: el rango contra el WDI es 0,0 % a 1,2 % (no 0,3 %) y DEPTOR=0 empieza en 1977 (61,3 %) con pico de 65,1 % en 1978. Añadido 1985. |
| DANE IMPO (`f15-dane-impo-1970-2026`) | accesible | Range a 4 archivos; variables y archivos por la API (18 en 1970-1988) | Variables y tamaño iguales. Añadido que 1989-1990 trae 20 variables con otros nombres y sin aranceles. |
| Censo 1993 (`f15-dane-censo-1993-microdatos`) | accesible | tamaño de los 33 archivos; descarga y lectura del de Vaupés | Corregido: pesan de 1,1 a 324 MB (no «130 a 330»); contenido y llaves por municipio confirmados. |
| Censo 2005 (`f15-dane-censo-2005-microdatos`) | accesible | Range a los dos archivos | Tamaños iguales (2,6 GB y 1,0 GB). |
| ENCV y ECV (`f15-dane-encv-ecv-1993-2025`) | accesible | títulos y años de 20 estudios; tamaño de la tabla de 2024 y de los 25 archivos de 1993 | Corregido: los zip de 1993 pesan de 10 KB a 1,3 MB (no «20 a 250 KB»). |
| Pobreza monetaria e IPM (`f15-dane-pobreza-monetaria-ipm-microdatos`) | accesible | variables y archivos de los estudios 842, 454, 908, 903 y 254 | Corregido: el estudio 842 (empalme) solo trae 5 variables (factor de empalme), no ingresos ni IPM; url_datos pasó al estudio 908. El Gini no es una variable. |
| ELCO (`f15-dane-elco-2019-2022`) | accesible | Range al zip de 165 MB; ficha del 814 y existencia del 902 | Confirmado. |
| RESOP y policía, solo metodología (`f15-dane-registros-militares-...`) | accesible | acceso data_na de los 5 estudios; Range a 4 PDF | Confirmado: lo accesible es la metodología, no los datos. |
| MinDefensa, terrorismo y hurtos (`f15-mindefensa-...`) | accesible | count(*) y min/max de fecha en los 7 conjuntos; columnas | Cifras iguales. Corregida la lista de variables (tipo_delito y zona no están en todos los conjuntos). |
| Superfinanciera, puntos de atención (`f15-superfinanciera-puntos-...`) | accesible | count(*) = 1.868.138; 45 cortes | Confirmado. |
| Superfinanciera, inclusión financiera (`f15-superfinanciera-inclusion-...`) | accesible | count(*) = 1.935.900; 22 cortes | Confirmado. |
| Sisbén IV, muestra (`f15-dnp-sisben-iv-muestra-2022`) | accesible | count(*) = 4.465.955; descripción y 48 columnas | Corregido: i1 a i15 son las 15 privaciones proxy del IPM, no activos del hogar. Añadido el diseño de la muestra. |
| Anexos del IPM 2025 con PDET (`f15-dane-ipm-anexos-...`) | accesible | descarga de los dos xlsx y lectura de las hojas de dominios | Todas las cifras iguales (29,7; 19,1; 11,5; 9,9; 39,8; 37,3; 24,4; 21,2; 47,2; 26,1; 50,8; 38,6; 22,4; 22,9; 6,3). Los «170 municipios» no se leen en el anexo (viene del Decreto 893 de 2017). Añadido el PDET2025.csv de ANDA. |
| Mapa Regalías (`f15-mapa-regalias-portal-no-resuelve`) | no_encontrado | curl 000 y consulta DNS por dns.google (A, AAAA y CNAME sin respuesta); sgr.gov.co, sicodis y Mapa Inversiones 200 | Confirmado como no encontrado y pasa a acceso no_disponible. Nunca estuvo en la columna vertebral. Sucesor probable: Mapa Inversiones del DNP. |
