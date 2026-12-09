# F11 · Módulo `opinion`: confianza, normas y cumplimiento, cultura ciudadana, polarización y tendencias

> Etiqueta: fuente-F11 · Fecha: 5-dic-2026 · Catálogo: `datos/catalogo/F11.json` (37 entradas) · Muestras de descarga: `trabajo-local/fuentes/fuente-F11/` (nada de ellas está en el repo).
> Qué se verificó: cada URL del catálogo se probó con `curl -sIL` (58 enlaces; 3 dan 403 a clientes automáticos y se marcan `pendiente`). De 12 fuentes se bajó una muestra y se leyó. Las búsquedas web se agotaron (límite compartido del flujo) tras once; el resto se hizo con `curl` y `WebFetch` directos a páginas conocidas.

## 1. Qué existe

El módulo `opinion` cubre dos cosas distintas, y las fuentes se reparten así:

1. **Actitudes (confianza, normas, polarización).** Hay cuatro familias de encuestas con microdatos, ninguna anterior a 1996:
   - Latinobarómetro (1996-2024): microdatos abiertos sin registro; la serie más larga.
   - LAPOP / Barómetro de las Américas y Observatorio de la Democracia (2004-2023): microdatos de descarga directa (archivos .dta y .csv sin cuenta, probado el 5-dic-2026); incluye una muestra de 2013 en zonas de conflicto armado.
   - DANE, Encuesta de Cultura Política (2007-2023): oficial; microdatos públicos solo de 2021 y 2023, cuadros de todas las rondas.
   - BARCAS de Sudarsky (1997, 2005, 2011, 2017): base comparable en descarga directa (xlsx, 12.270 filas, con código de municipio); cuatro cortes de diseño idéntico, de 3.029, 3.025, 3.028 y 3.188 adultos.
   Más la Encuesta Mundial de Valores (4 oleadas de Colombia), el ELCA (panel de hogares 2010-2019) y la Encuesta Bienal de Culturas de Bogotá (2001-2021, línea base de Mockus).
2. **Tendencias estructurales** (urbanización, educación, fecundidad, internet), que sí llegan a 1964-1970 y son datos duros:
   - censos con microdatos: IPUMS 1964, 1973, 1985, 1993 y 2005, más el censo de 2018 del DANE;
   - Barro-Lee (1950-2015), las Perspectivas de Población de la ONU (1950-2100), los indicadores del Banco Mundial y las Estadísticas Vitales del DANE (defunciones por causa desde 1979).
3. **Polarización antes de 1996:** solo V-Dem (juicio de expertos, 1900-2025). Es lo único que cubre 1970-1995 para actitudes.

El hueco central no se resuelve con búsqueda: **no hay ninguna encuesta de opinión nacional abierta anterior a 1996** (BARCAS y WVS empiezan en 1997-1998). Ver sección 5.

## 2. Columna vertebral del módulo (6 fuentes)

| # | Fuente | Por qué pesa |
|---|---|---|
| 1 | **Latinobarómetro** (`latinobarometro-microdatos`, `latinobarometro-diccionario-serie-tiempo`) | La serie más larga (1996-2024) con confianza interpersonal e institucional, apoyo a la democracia, justificación de evadir impuestos, igualdad ante la ley, religión, redes sociales. Microdatos de descarga directa, sin registro. |
| 2 | **LAPOP + Observatorio de la Democracia** (`lapop-americasbarometer-colombia`, `observatorio-democracia-uniandes`) | Bienal desde 2004 con n≈1.500; confianza en cada institución, victimización por corrupción, ideología. Las muestras especiales de 2013 (zonas de conflicto) y 2015 (consolidación territorial) enlazan `opinion` con `territorio`. |
| 3 | **DANE, Encuesta de Cultura Política** (`dane-ecp-microdatos`, `dane-ecp-anexos-2007-2023`) | Dato oficial; confianza por tipo de persona y por institución (escala 1-5), red de apoyo, corrupción; marco territorial con municipios como unidades primarias. |
| 4 | **BARCAS** (`barcas-microdatos-contrial`, `barcas-metodologia-sudarsky-2022`) | Único instrumento colombiano con cuatro cortes comparables, 11 dimensiones (la tabla 3 nombra 10) y 4 factores; trae un parámetro útil: crecimiento municipal por tipo de capital social. |
| 5 | **V-Dem v16** (`vdem-v16-polarizacion`) | Única serie 1970-1995 de polarización; sirve para validar la trayectoria del módulo. |
| 6 | **Tendencias demográficas y educativas** (`ipums-international-colombia`, `dane-cnpv-2018-microdatos`, `barro-lee-escolaridad`, `un-wpp-2024`, `wdi-colombia-tendencias`) | Trayectorias exógenas 1964-2025 de urbanización, escolaridad, fecundidad, internet; microdatos de censo para las condiciones iniciales de 1970 por región. |

Complementos con su propio valor: WVS/EVS (validación cruzada), ELCA (cómo la violencia reduce la participación), Encuesta Bienal de Culturas (Mockus), Reuters DNR (confianza en noticias y plataformas).

## 3. Tabla de fuentes

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| **Latinobarómetro**, microdatos por oleada | individuo; Colombia 1996-2024 (sin 1999, 2012, 2014, 2019, 2021-22); n=1.200 en 2023 | abierto (sin registro), no comercial | calibración, validación | alta |
| Latinobarómetro, diccionario de series 1995-2024 | documento xlsx; mapea ítems por oleada | abierto | estructura | alta |
| Latinobarómetro, Informe 2026 | nacional; apoyo a la democracia de Colombia 58 % (2025-26) frente a 48 % (2024) | abierto | calibración, validación | alta |
| **LAPOP**, Barómetro de las Américas Colombia | individuo; 2004-2023, n=1.503 en 2023 (2.993 en 2021) | abierto (descarga directa), uso no comercial | calibración, validación | alta |
| LAPOP, serie Colombia 2004-2018 | individuo; archivo combinado «Premium» | pago (suscripción) | calibración, validación | alta |
| **Observatorio de la Democracia (Uniandes)**, bases 2004-2018 y muestras especiales 2011, 2013, 2015 | individuo; incluye zonas de conflicto armado (2013) | abierto (descarga directa; aceptar condiciones) | calibración, validación, parámetro | alta |
| Observatorio de la Democracia, estudio sobre el Acuerdo de Paz 2025 | nacional, un corte | abierto | validación | media |
| WVS/EVS, archivo de tendencia 1981-2022 | individuo; 4 oleadas de Colombia (1998 a 2018) | abierto | calibración, validación | media |
| OWID, confianza interpersonal (IVS) | nacional; 4 puntos de Colombia | abierto | validación | media |
| **DANE ECP**, microdatos 2021 y 2023 | individuo adulto; municipios de 7.000 hab. o más; 2021-2023 | abierto (descarga directa) | calibración, validación | alta |
| DANE ECP, boletines y anexos 2007-2023 | cuadros nacionales y regionales; 9 rondas | abierto | calibración, validación | alta |
| **BARCAS**, bases 1997-2017 | individuo; 4 cortes de unos 3.000 adultos, ciudades desde 2005; código de municipio | abierto (descarga directa en CONTRIAL; el artículo habla de protocolo) | calibración, validación, parámetro | alta |
| BARCAS, artículo metodológico 2022 | estudio, CC BY 4.0; tablas 3 y 4 | abierto | estructura, parámetro | alta |
| **V-Dem v16**, polarización (`v2cacamps`, `v2smpolsoc`) | país-año; 1900-2025 | abierto, CC BY-SA 4.0 | calibración, validación | media |
| Executive Approval Project | aprobación del ejecutivo; Colombia no confirmada | pendiente | calibración, validación | media |
| Invamer Poll | aprobación y opinión; serie sin localizar | pendiente | validación | media |
| **IPUMS Internacional**, Colombia 1964-2005 | persona; 5 censos, 2 % a 10 %; municipios de 20.000 hab. o más | registro gratuito | entrada, calibración, validación | alta |
| DANE, Censo 2018, microdatos | persona; 2018; archivos por departamento | abierto | entrada, calibración, validación | alta |
| **Barro-Lee** | país; 1950-2015 quinquenal | abierto | entrada, calibración | media |
| ONU, Perspectivas de Población 2024 | país-año; 1950-2100 | abierto | entrada, calibración | alta |
| Banco Mundial WDI (urbanización, internet, celulares, fecundidad) | país-año; 1960-2025 | abierto (API) | entrada, calibración | alta |
| DANE, Estadísticas Vitales | departamento-año; defunciones desde 1979, nacimientos desde 1998 | abierto | entrada, validación | alta |
| **ELCA** (Uniandes) | hogar; 2010, 2013, 2016, 2019; ≈10.000 hogares | solicitud | calibración, validación, parámetro | alta |
| CEDE, cap. 7 de Colombia en movimiento 2019 | estudio sobre ELCA | abierto | calibración, validación, parámetro | alta |
| **Encuesta Bienal de Culturas de Bogotá** | individuo; Bogotá 2001-2021; línea base de Mockus | solicitud (gratis) | validación, parámetro, estructura | media |
| Corpovisionarios, Encuesta de Cultura Ciudadana | Bogotá 2008, 2016; otras ciudades; sin microdatos localizados | no disponible | estructura | media |
| DANE, Encuesta de Convivencia y Seguridad Ciudadana | individuo; victimización y percepción de seguridad; 2024 la más reciente | abierto | validación | media |
| Pew, Religión en América Latina 2014 | individuo; 2013-14; religión de la infancia | registro gratuito (cuenta de Pew) | calibración, validación | media |
| Reuters, Digital News Report Colombia | encuesta en línea; confianza en noticias 32 % (2025) | abierto | calibración, validación | media |
| OCDE, Encuesta de confianza 2024, nota Colombia | individuo; no se pudo leer (403) | pendiente | calibración | alta |
| World Justice Project, Colombia | índice país-año; solo página | pendiente | calibración, validación | media |
| Barómetro Global de la Corrupción (TI) | edición LAC 2017-2019; Colombia no confirmada | pendiente | validación | media |
| MinTIC, Colombia TIC | portal; dataset sin localizar | pendiente | entrada | media |
| UIT, DataHub | país-año; 403 a clientes automáticos | pendiente | entrada | alta |
| García Villegas (2009), *Normas de papel* | libro; seis casos de incumplimiento; sin copia electrónica | no disponible | estructura | media |
| Algan y Cahuc (2010) | estudio AER; paquete de replicación en openICPSR | registro gratuito (sin leer) | parámetro | alta |
| Knack y Keefer (1997); Zak y Knack (2001) | estudios; referencias confirmadas, sin texto | pendiente | parámetro | alta |

## 4. Cómo se usaría cada fuente clave

Las propuestas son hipótesis de diseño para quien arme el módulo; los valores de ejemplo son los que se verificaron.

### 4.1 Latinobarómetro: calibración y validación de `confianza`, `cumplimiento` y legitimidad
- **Calibración de `confianza`.** Anclar el nivel de confianza interpersonal en 2023: **14,8 % de 1.200 adultos** dicen que se puede confiar en la mayoría (15,0 % sobre válidos; 16,7 % ponderado con `wt`), calculado de `Latinobarometro_2023_Esp_Stata_v1_0.dta`, variable `P9STGBS`. El informe 2026 da 15 % para toda la región.
- **Calibración de `cumplimiento`.** Ítem `P22ST` («¿cuán justificable es evadir impuestos?», 1-10): **36,8 %** responde «nada justificable» y la media es 3,81 (ponderado, sobre 1.163 válidos). Propuesta: meter en `chooseInformality` un término de norma social que resta del ahorro de informalizarse, y ajustar su peso para que, con la detección de la DIAN actual, la informalidad dé cerca del 53 % del año base del motor.
- **Validación fuera de muestra.** Reproducir la trayectoria 1996-2024 de apoyo a la democracia y de confianza institucional a partir de choques de desempleo, crimen y paros del propio modelo. El diccionario integrado dice qué ítems forman serie larga.
- **Religión como calibración del módulo `religion`:** 63,4 % católicos, 16,8 % evangélicos sin especificar y 13,9 % sin religión en 2023 (sin ponderar, `S1`).
- **Trampa:** no empalmar con WVS. La misma pregunta de confianza da 14,8 % aquí y 4,5 % en la WVS 2018 (vía OWID). Usar una sola serie como base y la otra como contraste.

### 4.2 LAPOP y Observatorio de la Democracia: validación por institución y puente con `territorio`
- **Validación.** Confianza en Congreso, partidos, justicia, policía, presidente y victimización por soborno (2004-2023), para que el modelo reproduzca el orden entre instituciones y su caída tras choques.
- **Parámetro.** La muestra de 2013 en zonas de conflicto armado frente a la nacional da la diferencia de confianza y apoyo según el control territorial. Es la entrada directa del módulo `territorio` a `opinion`. Verificado el 5-dic-2026: los microdatos de esa muestra se bajan sin registro (1.505 casos frente a 1.511 de la muestra nacional de 2013). Sin ponderar, «muy confiable» es 29,6 % frente a 23,8 %, y «nada» de confianza en los partidos 27,6 % frente a 34,1 %: en zonas de conflicto la confianza institucional no es menor, y la diferencia no controla por composición.
- **Aprobación presidencial.** La fórmula del motor (`0,45 + 0,33·tanh(x)`) necesita una serie larga de aprobación: LAPOP la trae como ítem bienal desde 2004; para antes habría que localizar Invamer o el Executive Approval Project (ver sección 5).

### 4.3 DANE, Encuesta de Cultura Política: calibración de legitimidad por actor
Valores verificados del boletín 2023 (adultos que «confían mucho», escala 1-5, 4-5):
- Fuerzas Militares **24,9 %** (la institución con más confianza), Registraduría **23,4 %**, Defensoría **21,8 %**, concejos municipales **10,4 %**, partidos **6,6 %**.
- Desconocidos **5,6 %** (7,3 en 2019, 6,2 en 2021); vecinos **19,7 %** (22,2 en 2019); familia **94,0 %**.
- Red cercana de confianza y apoyo: **56,0 %** (51,8 en 2021).

Uso: fijar la «legitimidad» inicial de cada actor del juego (Estado, partidos, fuerza pública, órganos electorales) y la tendencia 2019-2023 como validación. Los microdatos 2021 y 2023 (csv, dta, sav) permiten construir la distribución regional. Antes de 2021 solo hay cuadros.

### 4.4 BARCAS: parámetro y validación de la trayectoria 1997-2017
- **Trayectoria.** Confianza institucional **119,6 → 113,9 → 101,9 → 71,6** (1997, 2005, 2011, 2017; −40 %) y participación cívica **28,4 → 21,9 → 14,6 → 17,6** (−38 %), de la tabla 3, p. 1362 del artículo de 2022. Sirve de objetivo de validación del módulo de legitimidad: una caída acumulada de cuatro décimas en veinte años.
- **Parámetro estructural.** Nota 3, p. 1353: con la base municipal de Sánchez y Núñez, el cuadrante de mayor capital social tuvo crecimiento anual compuesto de **5,2 %** (8,46 años de escolaridad) frente a **2,9 %** del «familismo amoral» (6 años) en 25 años. No hay que leerlo como causal (confunde con escolaridad), pero es el único dato colombiano que ata el tipo de capital social al crecimiento local.
- **Advertencia.** Los factores se recalculan con la ecuación de 2017 y los autores admiten una volatilidad «sorprendente». Tratar los cuatro cortes como puntos, no como una serie suave.

### 4.5 V-Dem: validación de la polarización
`v2cacamps` de Colombia (puntos del modelo de medición, vía OWID): 0,46 (1970), −0,07 (1982), 0,06 (1990), 0,50 (1998), 1,01 (2010), 1,01 (2018), 1,89 (2024). El codebook v16 ubica 0,17-1,34 en «sí, en un grado apreciable» y por encima de 1,34 en «sí, en gran medida». Uso: validar que el modelo, cuando acople medios, religión y grupos armados, reproduzca la caída de los años 80 y la subida desde 1998. Los valores 2024 y 2025 son idénticos (posible arrastre) y entre 2023 (0,68) y 2024 (1,89) hay un salto de 1,2 puntos en un año; usar las bandas `*_codelow` y `*_codehigh`.

### 4.6 Tendencias: entradas exógenas y condiciones iniciales
| Serie | Valores (fuente) |
|---|---|
| Población urbana | 58,2 % (1970), 67,1 % (1985), 70,9 % (1993), 76,0 % (2005), 78,8 % (2025); WDI/ONU |
| Escolaridad 25-64 | 3,43 (1970), 5,69 (1990), 6,81 (2000), 8,96 (2010), 8,97 (2015) años; Barro-Lee |
| Fecundidad | 5,28 (1970), 3,22 (1985), 2,57 (2000), 1,63 (2024), 1,58 (2050); UN WPP 2024 |
| Esperanza de vida | 61,5 (1970), 70,9 (2000), 77,9 (2024) años; UN WPP 2024 |
| Usuarios de internet | 2,2 % (2000), 11,0 % (2005), 36,5 % (2010), 65,0 % (2019), 79,3 % (2024); WDI/UIT |
| Celulares por 100 | 5,8 (2000), 51,9 (2005), 99,3 (2010), 174,1 (2024); WDI/UIT |

Uso: **entrada** exógena de trayectoria (el motor hoy parte de una Colombia de 2024 y no tiene historia, limitación L2 del diagnóstico). IPUMS (1964-2005) y el censo de 2018 dan, además, las condiciones iniciales de 1970 por región (escolaridad, urbanización, empleo por clase, rama) para las 6 regiones del motor, con municipios de 20.000 habitantes o más como unidad más fina. Caveat: el salto de Barro-Lee entre 2005 y 2010 (7,31 a 8,96 años) parece de fuente y debe contrastarse con el censo.

### 4.7 Fuentes de apoyo
- **ELCA y cap. 7 de Colombia en movimiento (2019):** entre 2013 y 2019 el porcentaje de hogares que envió o recibió ayudas bajó de **23,65 % a 10,7 %** en lo urbano y de **19,8 % a 2,24 %** en lo rural; los choques de violencia se asocian con menos asociatividad. Parámetro cualitativo (signo) para el acople conflicto-confianza; el coeficiente exige los microdatos.
- **Encuesta Bienal de Culturas de Bogotá:** la de 2001 es la línea base de la política de cultura ciudadana de Mockus; permite una validación antes/después de una campaña de normas, si se obtienen los microdatos (solicitud gratuita).
- **WVS/EVS y OWID:** validación cruzada de confianza (1998: 10,7 %, 2010: 14,3 %, 2014: 4,1 %, 2022: 4,5 %), con la salvedad de que los años son los de cierre de cada oleada.
- **Reuters DNR 2025:** confianza en noticias 32 % (la más baja desde que Colombia entró); Facebook 47 %, WhatsApp 35 %, YouTube 34 % como plataformas de noticias. Calibración del módulo `medios`, con el sesgo de una encuesta en línea.

## 5. Qué falta

1. **1970-1995 sin encuestas de actitudes.** Latinobarómetro empieza en 1996 para Colombia, BARCAS y WVS en 1997-1998. Para esa época el módulo debe apoyarse en V-Dem, censos y estadísticas vitales, y tratar confianza y normas como estados latentes reconstruidos (por ejemplo con la reconstrucción retrospectiva del BARCAS) o fijarlos a los valores de 1996-1998 con una trayectoria supuesta y marcada como tal.
2. **Moral tributaria nacional.** No encontré una encuesta de la DIAN. Lo mejor es el ítem `P22ST` del Latinobarómetro (2023 verificado; el diccionario trae el ítem en 1998, 2003, 2005, 2008-2011, 2013, 2015, 2016 y 2023) y los de la WVS. Estudios sobre moral tributaria en Colombia hay, pero locales (Pasto, Cali, Popayán); no sirven para un parámetro nacional.
3. **Aprobación presidencial larga.** El Executive Approval Project no se pudo leer (página con JavaScript) y de Invamer solo hay informes de prensa. LAPOP la trae desde 2004. Pedir la serie a Invamer/Gallup o buscar el archivo del proyecto.
4. **Parámetros (elasticidades).** No se extrajo ninguno de la literatura internacional: Knack y Keefer (1997), Zak y Knack (2001) y Algan y Cahuc (2010) están identificados y falta el coeficiente de la tabla principal. El único parámetro colombiano extraído es el de BARCAS (nota 3).
5. **Cultura ciudadana de Mockus en cifras.** Faltan los resultados cuantitativos de la época (homicidios, muertes de tránsito, aportes voluntarios) y los microdatos de la Encuesta Bienal de Culturas y de Corpovisionarios.
6. **Polarización afectiva.** Solo V-Dem (expertos). En encuestas hay módulos de LAPOP (ideología) y del Observatorio sobre el plebiscito de 2016; la entrada del Observatorio de octubre de 2026 («Tras 10 años del plebiscito…») da error y no se pudo leer.
7. **Escala municipal.** Casi todas las encuestas llegan a nación o región. La ECP tiene municipios como unidades primarias y la muestra de 2013 del Observatorio cubre zonas de conflicto, pero no hay confianza por municipio.
8. **Religión antes de 1996.** Solo Pew 2014 con religión de la infancia (retrospectivo). Remitir a la nota del módulo `religion`.
9. **Internet.** UIT responde 403 y el dataset de MinTIC no se ubicó; se usa la versión del Banco Mundial.
10. **Pagos o cerrados:** Gallup World Poll no se exploró (de pago); el archivo combinado de LAPOP 2004-2018 es «Premium».

## 6. Alertas

- **Corpovisionarios.** `corpovisionarios.org` redirige hoy a un sitio de apuestas ajeno; no abrirlo. Las referencias a su encuesta salen del documento de la Secretaría de Cultura de Bogotá.
- **Latinobarómetro frente a WVS.** Misma pregunta, 14,8 % contra 4,5 %: no mezclar. En la WVS, además, Colombia salta de 14,3 % a 4,1 % entre dos oleadas.
- **LAPOP.** El portal viejo trae la ruta `col_2023` con error 500; el archivo de 2023 se baja de datasets.americasbarometer.org (enlace desde obsdemocracia.org). Los códigos de variable se verificaron en 2021 y 2023 (ver catálogo); 2021 no trae Congreso, partidos ni justicia.
- **ECP.** Los cuadros del boletín tienen columnas desordenadas al extraerlos a texto; usar las cifras citadas en el propio texto o los anexos `.xls`. Los enlaces antiguos del DANE a microdatos de TIC en hogares (formularios.dane.gov.co/Anda_4_1) dan 404.
- **V-Dem.** Los valores de 2024 y 2025 son idénticos para Colombia, y el salto de 0,68 (2023) a 1,89 (2024) es de 1,2 puntos en un año.
- **OECD, UIT, openICPSR y Transparencia Internacional** responden 403 a curl (TI sí abre con WebFetch): se leerán desde un navegador.

## Verificación

Verificador adversarial «verif-F11», 5-dic-2026. Descargas en `trabajo-local/fuentes/verif-F11/` (nada en el repo). El catálogo tiene 37 entradas y todas existen; ninguna se marca `no_encontrado`. La columna vertebral (Latinobarómetro, LAPOP más Observatorio, DANE ECP, BARCAS, V-Dem y tendencias) se mantiene entera, y tres de sus fuentes subieron de acceso (ver correcciones).

**Qué se hizo.** (1) Se probó cada URL del catálogo con `curl -sIL` (y con una lectura por rango cuando HEAD no sirve): 64 enlaces. (2) Se descargaron y se leyeron las muestras de las seis fuentes que más pesan: Latinobarómetro 2023 (.dta), DANE ECP 2023 (boletín y csv del módulo de capital social), LAPOP 2021 y 2023 (.dta) con las muestras del Observatorio 2013, BARCAS (PDF y base comparable), V-Dem (codebook v16 más la serie de OWID) y las tendencias (WDI, Barro-Lee y UN WPP). (3) Se contrastaron con el texto los parámetros de los estudios: BARCAS (nota 3 y tabla 3), CEDE cap. 7 (p. 169) y las referencias de Algan y Cahuc y de Knack y Keefer (Crossref y DataCite). (4) No hay base de alianzas en esta nota: el punto de las entradas con delito no aplica.

**Límites.** La búsqueda web de este turno estaba agotada, así que no se buscaron fuentes nuevas ni se usaron buscadores. Quedan pendientes los coeficientes de Algan y Cahuc (2010) y de Knack y Keefer (1997) y Zak y Knack (2001): se confirmaron las referencias, no el texto.

### Tabla fuente | estado | cómo | nota

| fuente | estado | cómo | nota |
|---|---|---|---|
| `latinobarometro-microdatos` | accesible | Descargado el zip Stata 2023 (4,7 MB, HTTP 200) y leído el .dta (19.205 casos, 274 variables); Colombia idenpa=170 n=1.200. Recalculado: P9STGBS 177/1.200=14,75 % (14,99 % sobre 1.181 válidos; 16,66 % ponderado con wt sobre el total), P22ST «nada justificable» 36,8 % ponderado, media 3,81, 1.163 válidos; S1 761 católicos, 201 evangélicos sin especificar, 167 ninguna. Etiquetas de variable leídas del archivo. | Todo coincide. Corrección: el cuadro del informe 2026 con Colombia 58 % frente a 48 % está en la sección 1.1 (p. 13), no en la 1.4. |
| `latinobarometro-diccionario-serie-tiempo` | accesible | Descargado (227.480 bytes, HTTP 200); abierto el xlsx como zip y leída la hoja única «Serie de Tiempo 1995-2024»: 9.757 cadenas, encabezados LAT1995-LAT2024; ubicada la fila G_001_081 con sus códigos por oleada. | Confirmado. Se agregan las 11 oleadas con el ítem de evasión de impuestos (cierra el «otros años por averiguar» de la nota). |
| `latinobarometro-informe-2026` | accesible | PDF descargado (3.056.004 bytes, HTTP 200 application/pdf) y leído con pdftotext: ficha técnica (19.207 entrevistas, 17 países, 7-may a 17-jun de 2026, 1.200 por país en Sudamérica y México), cuadro con Colombia 58 / 48 / +10 y la frase «15% de confianza interpersonal» en 1.5. | Cifras confirmadas. Corrección de la ubicación del cuadro (sección 1.1, p. 13). |
| `lapop-americasbarometer-colombia` | accesible | Probadas las rutas del portal (col_2004, col_2018, col_2021, col_ts = 200; col_2023 = 500). Descargados sin sesión col_2021 (v1.2, 1,7 MB) y COL_2023 v1.0 (1,17 MB) y leídos con un lector propio de Stata 118: 2.993 y 1.503 casos; listados los códigos de variable reales. Informe técnico 2023 descargado: 1.503 entrevistas, 16-may a 12-jul de 2023, autoponderada, margen ±2,45 %. | Corrección: «requiere_registro» era falso para los archivos anuales (se descargan directos); se agregaron los códigos verificados y la advertencia de que 2021 no trae Congreso, partidos ni justicia. |
| `lapop-colombia-serie-2004-2018` | solo_pagina | HTTP 200 a /datasets/download/col_ts y al DOI 10.15695/lapop/DYVK4906 (redirige a esa página); texto leído: título «AmericasBarometer - Colombia 2004-2018», v1-0, publicación 2018, Stata «Premium». No se descargó. | Coincide con el catálogo; es de suscripción. |
| `observatorio-democracia-uniandes` | accesible | HTTP 200 a /encuestas/, /explorador-de-datos/ y /banco-de-preguntas/. Leída la página /encuestas/ vía API de WordPress y extraídos sus enlaces: csv y .dta directos para 2004-2020 y .dta de LAPOP para 2021 y 2023. Descargados la muestra especial 2013 (1.505 casos) y la nacional 2013 (1.511) y calculadas dos comparaciones. Probado también COL_2023 (HTTP 206, 1.171.761 bytes). | Corrección: estaba como solo_pagina y registro_gratuito; los datos se bajan directos. Se amplía la cobertura hasta 2023 y se añaden la muestra rural posconflicto 2017 y los estudios 2019-2020. Primer parámetro del puente opinion-territorio ya extraído. |
| `observatorio-democracia-acuerdo-paz-2026` | pendiente | HTTP 200; leído el cuerpo de la entrada por la API de WordPress (estudio 2025 con la Folke Bernadotte Academy; «desgaste sostenido» en el apoyo a salidas negociadas; confianza en la JEP; el informe va incrustado con EmbedPress, sin enlace directo). La entrada de octubre no se pudo reabrir. | Las cifras siguen sin extraer; el informe no tiene enlace descargable en el HTML. |
| `wvs-evs-trend-1981-2022` | solo_pagina | HTTP 200; leída la ficha: «EVS/WVS 1981-2022 trend file (v4.1; Jun 30, 2024)», WVS Trend File 1981-2022 (4.1.0), 464/160/306 encuestas; oleadas 1 a 7 listadas. El enlace de descarga no aparece en el HTML estático. No se descargó. | Coincide; falta confirmar las cuatro oleadas de Colombia en el archivo. |
| `owid-ivs-confianza-colombia` | accesible | CSV descargado (11.283 bytes) con ?csvType=full: Colombia 1998 10,72199; 2010 14,31405; 2014 4,100529; 2022 4,539474. La página del gráfico responde 404 a HEAD pero 200 a GET. | Valores idénticos a los del catálogo. |
| `dane-ecp-microdatos` | accesible | Descargado sin sesión el zip «Componente capital social» (download/23357, 4.460.948 bytes: csv, dta, sav); leído el csv (46.392 filas). Boletín técnico 2023 descargado (bol-ECP-2023.pdf, 460 KB) y comparadas todas las cifras del catálogo con el texto y las tablas 1, 13 y 14; diccionario F21 leído. | Cifras del boletín confirmadas: FF.MM. 24,9 (26,8 en 2021), Registraduría 23,4, Defensoría 21,8, concejos 10,4, partidos 6,6, desconocidos 5,6 (7,3 y 6,2), vecinos 19,7 (22,2), familia 94,0, red cercana 56,0 (51,8). Se añaden los códigos de variable y el aviso del factor de expansión. |
| `dane-ecp-anexos-2007-2023` | accesible | HTTP 200 a anexos_2011.xls (application/vnd.ms-excel); boletín 2023 descargado y leído; la página histórica enlaza comunicados 2007 y 2008 y boletines, presentaciones y anexos de 2011, 2013, 2015, 2017, 2019, 2021 y 2023 (nueve rondas). | Coincide con las nueve rondas del catálogo. |
| `barcas-microdatos-contrial` | accesible | HTTP 200 a la página; extraídos los paquetes del Download Manager (crudos 2017, variables-dimensiones-factores, comparable 97-17, formularios, bases por ciudad) y descargada sin sesión la comparable (10.698.400 bytes, xlsx): conteo por año de medición y columnas leídos del XML de la hoja. | Corrección: estaba como requiere_registro/solicitud y sin formato; se baja directo. Casos por corte y cobertura municipal confirmados. Aclarado que los cambios de −5/−10/−30 % son entre cortes consecutivos y −40 % el acumulado. |
| `barcas-metodologia-sudarsky-2022` | accesible | PDF descargado (1.005.048 bytes, application/pdf; 29 páginas, pp. 1349-1377) y leído con pdftotext: nota 3 (p. 1353), figura 2, tabla 3 (p. 1362) y tabla 4 comprobadas con el texto; los cuatro factores y la muestra de 3.000 adultos confirmados. | Valores de la tabla 3 y de la nota 3 confirmados. Corrección: el PDF tiene 29 páginas (el catálogo decía 26); aclaradas las «11 dimensiones». |
| `vdem-v16-polarizacion` | accesible | Codebook v16 descargado (3.617.986 bytes) y leída la sección 3.15.1.1 (pregunta, aclaración y cortes -3,81/-2,13/-0,83/0,17/1,34/3,94); serie de Colombia bajada de OWID (political-polarization-score.csv) y comparados los siete valores del catálogo; licencia leída en v-dem.net. El archivo país-año no se descargó (formulario). | Siete valores confirmados (0,456; -0,069; 0,064; 0,496; 1,008; 1,013; 1,892). Añadido el salto 2023-2024 (0,678 a 1,892). |
| `executive-approval-project` | solo_pagina | HTTP 200 a la portada y a /download/ (11 caracteres de texto: «EAP»); contenido por JavaScript; no se pudo listar datos ni confirmar Colombia. | Sin cambios; sigue sin evidencia de que traiga Colombia. |
| `invamer-poll` | solo_pagina | HTTP 200 a la portada; es el sitio comercial de una encuestadora (menú con «Invamer Poll»), sin informes ni series descargables. | Sin cambios; la serie de aprobación no es accesible desde aquí. |
| `ipums-international-colombia` | requiere_registro | HTTP 200 a la ficha de muestras; leídas las cinco muestras: 349.652 (1964, 2 %, 15-jul-1964), 1.988.831 (1973, 10 %, 24-oct-1973), 2.643.125 (1985, 10 %, 15-oct-1985), 3.213.657 (1993, 10 %, 24-oct-1993; sin Guainía y Vaupés) y 4.117.607 (2005, 10 %); geografía mínima «municipios de 20.000 o más habitantes en 1993». La extracción exige cuenta; no se probó. | Todas las cifras y fechas confirmadas; se añade que 1993 excluye dos departamentos pequeños y que 1964 no identifica hogares. |
| `dane-cnpv-2018-microdatos` | accesible | HTTP 200 al catálogo 643 y a /get-microdata (lista de archivos por departamento, fechados 10-08-2019). Descarga parcial por rango del archivo download/12143: HTTP 206, «05_Antioquia.zip», 361.500.950 bytes (no se bajó entero: pasa de 50 MB). | Confirmado el acceso directo sin sesión; contenido interno sin abrir. |
| `barro-lee-escolaridad` | accesible | CSV descargado (274.248 bytes, text/csv); 14 filas de Colombia 1950-2015 (quinquenal). Verificados yr_sch 3,433 (1970), 4,371 (1980), 5,688 (1990), 6,806 (2000), 7,308 (2005), 8,955 (2010), 8,970 (2015) y lu 27,75 / 14,04 / 5,53 %. | Cifras confirmadas, incluido el salto 2005-2010 (7,31 a 8,96) y el de lp (47,6 a 32,5 %). |
| `wdi-colombia-tendencias` | accesible | API del Banco Mundial (HTTP 200, application/json; última actualización 2026-11-11): descargados siete indicadores. Verificados urbanización 58,17 (1970), 67,08 (1985), 70,87 (1993), 76,00 (2005), 77,28 (2018), 78,78 (2025); internet 0,19 (1995), 2,21, 11,01, 36,50, 55,90 (2015), 65,01, 79,35 (2024); celulares 5,77, 51,86, 99,33, 174,09; fecundidad 5,28, 3,23, 2,57, 1,63; matrícula secundaria y terciaria desde 2000 hasta 2022. | Todo coincide con el catálogo. |
| `un-wpp-2024` | accesible | CSV.gz descargado (16.557.272 bytes, application/x-gzip); filtradas 152 filas de Colombia (1950-2101). Verificados TFR 5,2756 (1970), 3,2247 (1985), 2,5737 (2000), 1,6339 (2024), 1,5777 (2050) y LEx 61,46 (1970), 65,36 (1985), 70,91 (2000), 77,91 (2024). | Valores confirmados. Corrección: la serie llega a 2100 (la fila 2101 está vacía). |
| `dane-estadisticas-vitales` | solo_pagina | HTTP 200 a la página principal y a la de series históricas; leída la tabla de años: nacimientos desde 1998, defunciones no fetales 1979-1997 y 1998-2007, etc. Archivos no descargados. | Coincide con «defunciones desde 1979, nacimientos desde 1998». |
| `elca-uniandes` | solo_pagina | HTTP 200 a la portada y al catálogo de datos (la portada dice «aproximadamente 10,000 hogares», tres años entre rondas); contenido del panel leído en el capítulo 7 (3.200 + 3.212 = 6.412 hogares en el panel balanceado). Descarga no probada. | Se matiza la afirmación sobre violencia y participación (la correlación fuerte es con liderazgo, no con entrar a participar). |
| `cede-colombia-en-movimiento-cap7-2019` | accesible | PDF descargado (1.704.200 bytes, application/pdf) y leído con pdftotext: resumen de hallazgos en la p. 169 con 23,65 → 10,7 % (urbano) y 19,8 → 2,24 % (rural); panel de 3.200 + 3.212 hogares; texto sobre choques de violencia. El PDF de 2013 del capítulo responde 200. El DOI dx.doi.org/10.51573/... da 404. | Cifras y página confirmadas. Corrección: el DOI impreso en el capítulo ya no resuelve; se cita la URL del PDF. |
| `encuesta-bienal-culturas-bogota` | accesible | PDF descargado (1.280.891 bytes, application/pdf; 77 páginas) y leído: encuesta desde 2001 «diez aplicaciones», la de 2001 inspirada en Mockus como línea base, acceso a microdatos por solicitud formal, gratuito y sin límite de tiempo. Microdatos no solicitados. | Confirmado. |
| `corpovisionarios-encuesta-cultura-ciudadana` | pendiente | corpovisionarios.org y www.corpovisionarios.org responden 301 a mega168link.com (reproducido el 5-dic-2026; no abrir). El PDF de la SCRD (77 páginas) menciona tres veces a Corpovisionarios: encuesta aplicada en dos ocasiones y formulario usado hasta 2018. | Sin microdatos; la URL del catálogo es la del PDF de la SCRD, no un sitio de Corpovisionarios. |
| `dane-ecsc` | solo_pagina | HTTP 200 a la página de la encuesta y al catálogo de microdatos SEGDEF-Microdatos; sin descarga. | Sin cambios. |
| `pew-religion-latin-america-2014` | requiere_registro | HTTP 200 al reporte (texto leído, menciones de Colombia) y a la página del conjunto, que dice «This content requires a Pew Research Center account». Sin descarga. | Corrección: acceso «pendiente» pasa a registro_gratuito. |
| `reuters-digital-news-report-colombia` | accesible | HTTP 200; página leída por curl y WebFetch: confianza en noticias 32 % (−2), la más baja desde que Colombia entró; Facebook 47 %, WhatsApp 35 %, YouTube 34 %, Instagram 28 %, TikTok 27 % (+5); pago por noticias 14 %; puesto 35 de 48 en confianza. | Todas las cifras del catálogo confirmadas. |
| `oecd-trust-survey-2024-colombia` | pendiente | HEAD y GET con curl: HTTP 403 (reproducido el 5-dic-2026). No se pudo leer. | Sin cambios; leer desde un navegador. |
| `wjp-rule-of-law-index-colombia` | solo_pagina | HTTP 200 a la página de país; contenido de datos cargado por JavaScript (23 caracteres de texto). | Sin cambios. |
| `transparency-global-corruption-barometer` | solo_pagina | curl responde 403 (HEAD y GET) el 5-dic-2026; WebFetch carga la página y lista las ediciones: Latin America and The Caribbean (2017-2019), Global Corruption Barometer (2003-2017), etc.; Colombia no aparece nombrada en ninguna edición. | Corrección: ya no responde 200 a curl, sí a WebFetch; sigue sin confirmarse Colombia. |
| `mintic-colombia-tic` | solo_pagina | HTTP 200; WebFetch solo devuelve el título «Colombia TIC»; contenido no legible por servidor. | Sin cambios; sin dataset localizado. |
| `itu-datahub` | pendiente | curl con el agente por defecto: 403; con agente de navegador: 202 (reto antibots); WebFetch: 403. | Sin cambios; usar el Banco Mundial (WDI) mientras tanto. |
| `garcia-villegas-normas-de-papel` | solo_pagina | HTTP 200 en www.dejusticia.org y en develop.dejusticia.org; leído: «Six empirical cases were carried out in that project. The electronic copy of this book is not available.» | Corrección: la URL principal ya responde 200 (el catálogo la daba por 403 y usaba la copia de desarrollo); se cambia a la principal. |
| `algan-cahuc-2010-confianza-heredada` | solo_pagina | Página del artículo en aeaweb.org 200. Crossref confirma título, AER 100(5), pp. 2060-2092, diciembre de 2010, autores Algan y Cahuc y el resumen («impacto causal considerable de la confianza heredada sobre el crecimiento mundial durante el siglo XX»). DataCite confirma el paquete 10.3886/E112381V1 «Replication data for: Inherited Trust and Growth» (ICPSR, 2010); openICPSR responde 403 a curl y a WebFetch; doi.org del artículo, 403. | Referencia y DOI de replicación confirmados; coeficientes sin extraer (el resumen no los da). |
| `knack-keefer-1997-zak-knack-2001-confianza-crecimiento` | pendiente | Consulta a la API de Crossref: ambos artículos existen con los datos del catálogo (título, revista, volumen, número, páginas, año). Texto no leído; coeficiente no extraído. | Referencias reales; sigue pendiente la tabla con el coeficiente de confianza sobre crecimiento. |

### Correcciones hechas al catálogo y a esta nota

- latinobarometro-microdatos: parámetro del informe 2026 apuntaba a la sección 1.4; está en 1.1, p. 13
- latinobarometro-diccionario-serie-tiempo: añadidas las 11 oleadas con el ítem de evasión de impuestos
- latinobarometro-informe-2026: ubicación del cuadro corregida a sección 1.1, p. 13
- lapop-americasbarometer-colombia: acceso pasa de registro a abierto; códigos de variable verificados; 2021 sin ítems de Congreso/partidos/justicia; añadida URL del informe técnico
- observatorio-democracia-uniandes: de solo_pagina/registro a accesible/abierto; cobertura hasta 2023; añadidos dos parámetros de la muestra especial 2013 (calculados)
- dane-ecp-microdatos: añadidos códigos de variable (deducidos) y dónde está el factor de expansión
- barcas-microdatos-contrial: de requiere_registro/solicitud a accesible/abierto; formato xlsx; casos por corte (3.029/3.025/3.028/3.188); variable Mnp de municipio; aclarada la lectura de los cambios % de la tabla 3
- barcas-metodologia-sudarsky-2022: el PDF tiene 29 páginas, no 26; aclarado que la tabla 3 nombra 10 dimensiones (la 11.ª es redes sociales, 2017)
- vdem-v16-polarizacion: añadido el salto 2023 (0,678) a 2024 (1,892)
- un-wpp-2024: cobertura hasta 2100 (la fila 2101 viene vacía)
- elca-uniandes: matizada la relación choques de violencia-asociatividad (negativa en el resumen; con liderazgo, no con entrar a participar)
- cede-colombia-en-movimiento-cap7-2019: el DOI de la cita da 404; se agrega la URL del PDF como enlace vigente
- pew-religion-latin-america-2014: acceso pasa a registro_gratuito (la página exige cuenta); cifras de Colombia del reporte añadidas
- transparency-global-corruption-barometer: curl da 403 hoy (el catálogo decía 200); WebFetch sí carga la página
- garcia-villegas-normas-de-papel: URL cambiada al dominio principal de Dejusticia (responde 200)
- knack-keefer-1997-zak-knack-2001-confianza-crecimiento: añadidos los dos DOI confirmados en Crossref
- En esta nota: accesos de LAPOP, Observatorio, BARCAS y Pew; rango de la ONU (1950-2100); parámetro del Observatorio 2013 ya calculado; ítem de evasión de impuestos por oleada; salto de V-Dem 2023-2024.

### Enlaces probados (curl, 5-dic-2026)

| URL | código | tipo de contenido |
|---|---|---|
| http://dx.doi.org/10.51573/Andes.9789587986792.9789587986808.7 | 404 (GET: 404) [el identificador existe, la página destino da 404] | text/html;charset=utf-8 |
| https://api.worldbank.org/v2/country/COL/indicator/SP.URB.TOTL.IN.ZS | 200 | text/xml |
| https://api.worldbank.org/v2/country/COL/indicator/SP.URB.TOTL.IN.ZS?format=json&per_page=100 | 200 | application/json;charset=utf-8 |
| https://api.worldbank.org/v2/country/COL?format=json | 200 | application/json;charset=utf-8 |
| https://barrolee.github.io/BarroLeeDataSet/ | 200 | text/html; charset=utf-8 |
| https://barrolee.github.io/BarroLeeDataSet/BLData/BL_v3_MF2564.csv | 200 | text/csv; charset=utf-8 |
| https://colombiatic.mintic.gov.co/ | 200 | text/html; charset=UTF-8 |
| https://contrial.co/ | 200 | text/html; charset=UTF-8 |
| https://contrial.co/bases-de-datos-capital-social-colombia/ | 200 | text/html; charset=UTF-8 |
| https://culturarecreacionydeporte.gov.co/sites/default/files/2022-11/gco-mn-02_metodologico_de_encuestas_de_temas_de_cultura_ciudadana_y_sectoriales_vf.pdf | 200 | application/pdf |
| https://datahub.itu.int/ | 202 (con agente de navegador 202 y reto antibots; sin él, 403) | text/html; charset=UTF-8 |
| https://datoscede.uniandes.edu.co/catalogo-de-datos/ | 200 | text/html; charset=UTF-8 |
| https://datoscede.uniandes.edu.co/elca/ | 200 | text/html; charset=UTF-8 |
| https://datoscede.uniandes.edu.co/wp-content/uploads/Colombia-en-movimiento-2013-C7.pdf | 200 | application/pdf |
| https://datoscede.uniandes.edu.co/wp-content/uploads/Una-decada-colombia-en-movimiento-2019-C7.pdf | 200 | application/pdf |
| https://develop.dejusticia.org/en/publication/paper-norms/ | 200 | text/html; charset=UTF-8 |
| https://doi.org/10.1007/s11205-022-02999-2 | 200 | text/html; charset=utf-8 |
| https://doi.org/10.1257/aer.100.5.2060 | 403 (GET: 403) [aeaweb.org/articles?id=... da 200] | text/html; charset=UTF-8 |
| https://doi.org/10.15695/lapop/DYVK4906 | 200 | text/html; charset=utf-8 |
| https://doi.org/10.23696/vdemds26 | 200 | text/html; charset=utf-8 |
| https://doi.org/10.3886/E112381V1 | 403 (GET: 403) [DataCite confirma el paquete; openICPSR da 403] | text/html; charset=UTF-8 |
| https://executiveapproval.org/ | 200 | text/html; charset=UTF-8 |
| https://executiveapproval.org/download/ | 200 | text/html; charset=UTF-8 |
| https://international.ipums.org/international-action/sample_details/country/co | 200 | text/html; charset=utf-8 |
| https://international.ipums.org/international/ | 200 | text/html |
| https://lapop.app.vanderbilt.edu/datasets/ | 200 | text/html; charset=utf-8 |
| https://lapop.app.vanderbilt.edu/datasets/download/col_ts | 200 | text/html; charset=utf-8 |
| https://link.springer.com/content/pdf/10.1007/s11205-022-02999-2.pdf | 200 | application/pdf |
| https://microdatos.dane.gov.co/index.php/catalog/643 | 200 | text/html; charset=UTF-8 |
| https://microdatos.dane.gov.co/index.php/catalog/643/get-microdata | 200 | text/html; charset=UTF-8 |
| https://microdatos.dane.gov.co/index.php/catalog/822 | 200 | text/html; charset=UTF-8 |
| https://microdatos.dane.gov.co/index.php/catalog/SEGDEF-Microdatos | 200 | text/html; charset=UTF-8 |
| https://obsdemocracia.org/ | 200 | text/html; charset=UTF-8 |
| https://obsdemocracia.org/2026/06/10/resultados-del-estudio-nacional-sobre-el-acuerdo-de-paz-de-2016-y-la-paz-total/ | 200 | text/html; charset=UTF-8 |
| https://obsdemocracia.org/encuestas/ | 200 | text/html; charset=UTF-8 |
| https://ourworldindata.org/grapher/self-reported-trust-attitudes | 200 (HEAD 404; GET 200 text/html) | text/html |
| https://ourworldindata.org/grapher/self-reported-trust-attitudes.csv | 200 | text/csv |
| https://population.un.org/wpp/ | 200 | text/html |
| https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/WPP2024_Demographic_Indicators_Medium.csv.gz | 200 | application/x-gzip |
| https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/colombia | 200 | text/html; charset=UTF-8 |
| https://v-dem.net/data/the-v-dem-dataset/ | 200 | text/html; charset=utf-8 |
| https://v-dem.net/data/the-v-dem-dataset/country-year-v-dem-fullothers-v16/ | 200 | text/html; charset=utf-8 |
| https://worldjusticeproject.org/rule-of-law-index/country/Colombia | 200 | text/html; charset=utf-8 |
| https://www.aeaweb.org/articles?id=10.1257/aer.100.5.2060 | 200 | text/html; charset=UTF-8 |
| https://www.dane.gov.co/files/investigaciones/ecpolitica/anexos_2011.xls | 200 | application/vnd.ms-excel |
| https://www.dane.gov.co/index.php/estadisticas-por-tema/cultura/cultura-politica | 200 | text/html; charset=utf-8 |
| https://www.dane.gov.co/index.php/estadisticas-por-tema/cultura/cultura-politica/informacion-historica-encuesta-de-cultura-politica | 200 | text/html; charset=utf-8 |
| https://www.dane.gov.co/index.php/estadisticas-por-tema/demografia-y-poblacion/censo-nacional-de-poblacion-y-vivenda-2018 | 200 | text/html; charset=utf-8 |
| https://www.dane.gov.co/index.php/estadisticas-por-tema/demografia-y-poblacion/nacimientos-y-defunciones | 200 | text/html; charset=utf-8 |
| https://www.dane.gov.co/index.php/estadisticas-por-tema/demografia-y-poblacion/nacimientos-y-defunciones/estadisticas-vitales-nacimientos-y-defunciones-historicos | 200 | text/html; charset=utf-8 |
| https://www.dane.gov.co/index.php/estadisticas-por-tema/seguridad-y-defensa/encuesta-de-convivencia-y-seguridad-ciudadana-ecsc | 200 | text/html; charset=utf-8 |
| https://www.invamer.com.co/es/ | 200 | text/html; charset=UTF-8 |
| https://www.latinobarometro.org/ | 200 | text/html;charset=UTF-8 |
| https://www.latinobarometro.org/agregados | 200 | text/html;charset=UTF-8 |
| https://www.latinobarometro.org/documents/informe-latinobarometro-2026.pdf | 200 | application/pdf |
| https://www.latinobarometro.org/documents/latinobarometro-serie-de-tiempo-1995-2024.xlsx | 200 | application/octet-stream |
| https://www.latinobarometro.org/noticias/informe-latinobarometro-2026 | 200 | text/html;charset=UTF-8 |
| https://www.latinobarometro.org/serie-temporal | 200 | text/html;charset=UTF-8 |
| https://www.oecd.org/es/publications/encuesta-de-la-ocde-sobre-los-motores-de-la-confianza-2024_85bdcdc0-es/colombia_e356c624-es.html | 403 (GET: 403) | text/html; charset=UTF-8 |
| https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/ | 200 | text/html; charset=UTF-8 |
| https://www.pewresearch.org/religion/dataset/religion-in-latin-america/ | 200 | text/html; charset=UTF-8 |
| https://www.transparency.org/en/gcb | 403 (GET: 403) [WebFetch carga la página] | text/html; charset=UTF-8 |
| https://www.vanderbilt.edu/cgd/americasbarometer/ | 200 | text/html; charset=UTF-8 |
| https://www.worldvaluessurvey.org/WVSEVStrend.jsp | 200 | text/html;charset=utf-8 |
