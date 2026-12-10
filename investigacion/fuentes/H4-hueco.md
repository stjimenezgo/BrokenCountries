# H4 · Hueco: la base municipal de M4 (población, luces nocturnas, actividad económica y clima)

> Agente `hueco-4` · 5-dic-2026 · Catálogo: `datos/catalogo/H4.json` (17 entradas, formato del encargo; los ids llevan el prefijo `h4-`) · Muestras descargadas solo en `trabajo-local/fuentes/hueco-4/` y scripts en `.../scratchpad/scripts-h4/`, nunca en el repo.

**Módulos:** `territorio`, `economia`, `estado`, `externo`. **A quién alimenta:** M4 (denominador de todas las tasas, peso para agregar a subregiones, actividad económica en la calibración 1993-2012 y la bóveda 2013-2024), M3 (denominador per cápita de recaudo, transferencias y regalías), M5 (participación electoral), M1 (exposición municipal al clima, que hoy solo tiene el ONI nacional).

**Cómo se trabajó.** La cuota de búsquedas web del turno estaba agotada (los dos intentos de WebSearch devolvieron el aviso de límite). No se usó ningún buscador alternativo: todo salió de las cuatro rutas que traía el encargo, de la navegación interna de las páginas del DANE, de CHIRPS y de las API públicas de figshare, Harvard Dataverse, datos.gov.co, geoBoundaries y HDX. No existían notas `datos/*.md` de la fase 1 que referenciar; se cruzó con los catálogos F01, F04, F14, F15, F16 y F20. Los tres rasters, las cinco proyecciones y los archivos de clima se leyeron con lectores propios en Python estándar (ni GDAL ni pandas en el equipo; no se instaló nada).

## 1. Resultado en seis líneas

1. **Población 1995-2042: cerrada y descargable.** Los tres archivos del DANE (1995-2004, 2005-2017_VP y 2018-2042) responden 200 y encadenan con el de 1985-1994 que ya estaba: 1.122 códigos de 1985 a 2017 y 1.123 desde 2018. Los empalmes son suaves (+1,7 % nacional entre 1994 y 1995, +1,2 % entre 2004 y 2005, +1,8 % entre 2017 y 2018). Quedan tres trampas que rompen las tasas si no se tratan (sección 3.1): columnas invertidas entre archivos, 90 códigos con población 0 antes de existir el municipio, y el quiebre de Riosucio en 2024.
2. **La serie armonizada de luces (Li y otros) no evita el corte de 2013-2014 en los pueblos.** Se midió en las 1.122 cabeceras: las ciudades grandes casi no cambian (2 % a 6 %), pero las cabeceras de brillo medio salen a 0,44-0,50 de su nivel de 2013 en 2014, y 187 de 1.122 pasan de «con luz» a «sin luz». En años normales el cambio mediano es de 0 % a 8 %. El orden entre municipios sí se conserva (Spearman 0,96). La arquitectura debe tratar el empalme como un cambio de sensor con corrección por tramo de brillo (sección 3.2).
3. **Hay una alternativa mejor posicionada para la bóveda:** Chen y otros (versión 2, 1992-2025, CC0, Harvard Dataverse, actualizada el 2-dic-2026) lleva todos los años a unidades tipo VIIRS. Cada año pesa de 68,5 a 185,6 MB (zip de la versión 2) y no se pudo muestrear con el tope de 50 MB: queda como prueba pendiente antes de elegir.
4. **La actividad económica municipal tiene un objetivo oficial desde 2011:** el DANE publica el valor agregado de 1.123 municipios, 2011-2024p, en un solo xlsx de 2 MB (actualizado el 3-jul-2026). Está a precios corrientes y con tres grupos de actividad. Cubre toda la bóveda y los dos últimos años de la calibración, y **cruza el empalme de sensor**, así que sirve para estimar y vigilar la relación luces-actividad a ambos lados. La relación cambia: R² de 0,44 a 0,55 entre 2013 y 2014.
5. **El clima municipal sale de CHIRPS v3.0** (550 archivos mensuales de América Latina, 1981 a oct-2026, 4 MB cada uno). Con diez sitios y los 45 diciembres de 1981 a 2025, la respuesta de la lluvia al ONI va de −61 % por °C (Riohacha) a +5 % (Leticia): El Niño y La Niña no pegan igual, y en la Amazonia el signo se invierte.
6. **Sigue abierto:** la población municipal de 1973 a 1984 (hay que interpolar entre los censos y no se localizó el total municipal de 1973 en línea), la tabla de municipios padre-hijo para los 90 códigos con ceros, y el clima de 1970 a 1980 (CHIRPS empieza en 1981).

## 2. Qué existe

### 2.1 Ya estaba en el catálogo y se reutiliza (no se vuelve a fichar)

| Qué | id | Uso en esta capa |
|---|---|---|
| Población municipal 1985-1994 (retroproyecciones DANE) | `f16-dane-proyecciones-poblacion-municipal-1985-1994` | Primer eslabón de la cadena de población |
| Códigos y coordenadas de cabecera, 1.122 municipios (corte 2024) | `dane-divipola-municipios` | Clave de unión; las coordenadas sirvieron para muestrear rasters |
| Luces 1992-2013 dentro del paquete de Ch y otros | `f14-ch-shapiro-steele-vargas-2018-impuestos-y-conflicto-municipal` (`LIGHT92_13.dta`, 23.298 filas) | Se conserva como contraste; no se verificó si está intercalibrado entre satélites (F14 no lo dice) |
| PIB departamental 1980-2025 y geovisor de valor agregado municipal | `dane-pib-departamental` | Ancla departamental para reconstruir hacia atrás el valor agregado municipal |
| ONI 1950-2026 | `noaa-oni-enso`, `f16-noaa-oni-enso-1950-2026` | Variable explicativa del clima; se usa tal cual |
| Censos de 1973 y 1985 | `f16-dane-anda-censo-1973`, `f16-ipums-colombia-censos-1973-1985`, `ipums-international-colombia` | Para 1973-1984 (ver «Qué falta») |
| Elasticidad luminosidad-acceso a mercados (0,25) y la de PIB-luces (0,3, Henderson y otros) | `f13-prem-purroy-vargas-minas-desminado` | Parámetros de otra clase (de crecimiento, no de corte transversal) |

### 2.2 Lo que se agrega (17 fichas en `H4.json`)

| Capa | ids | Qué es |
|---|---|---|
| Población | `h4-dane-proyecciones-poblacion-municipal-1995-2004`, `...-2005-2017-vp`, `...-2018-2042-pped` | Tres xlsx con total, cabecera y rural por municipio y año |
| Población, complementos | `h4-dane-proyecciones-poblacion-municipal-area-sexo-edad`, `h4-dane-poblacion-certificada-decreto-1652-2021`, `h4-dane-nota-tecnica-pped-jul2025` | Edad y sexo (42 a 132 MB, no descargados), población certificada (xls) y nota técnica del modelo |
| Luces | `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024`, `h4-li-2020-sci-data-ntl-armonizada`, `h4-chen-2021-npp-viirs-like-ntl-1992-2025`, `h4-eog-viirs-vnl-anual-v2` | La serie pedida, su artículo, una alternativa y la radiancia VIIRS cruda (con registro) |
| Actividad económica | `h4-dane-valor-agregado-municipal-2011-2024p`, `h4-dane-indicador-importancia-economica-municipal-2011-2017` | Serie vigente y los anexos viejos (descontinuados) |
| Clima | `h4-chirps-v3-latam-mensual-1981-2026`, `h4-funk-2015-chirps-articulo`, `h4-ideam-precipitacion-10min-datos-gov-co` | Lluvia en celdas, su artículo y estaciones del IDEAM para contrastar |
| Mapa base | `h4-geoboundaries-col-adm2`, `h4-ocha-cod-ab-col` | Polígonos municipales para promediar celdas |

## 3. Qué se encontró al abrir los archivos

### 3.1 Población: la cadena y sus trampas

| Archivo | Años | Filas de datos | Códigos | Suma nacional (primer y último año) | Hoja | Códigos con población 0 |
|---|---|---|---|---|---|---|
| 1985-1994 (F16) | 1985-1994 | 33.672 según F16 | 1.122 | 30.419.892 a 35.629.174 | Municipal | 89 (779 filas) |
| 1995-2004 | 1995-2004 | 33.660 | 1.122 | 36.229.830 a 41.188.093 | Municipal | 54 (201 filas) |
| 2005-2017_VP | 2005-2017 | 43.758 | 1.122 | 41.671.878 a 47.419.200 | NuevaMpal | 4 (11 filas) |
| 2018-2042 (PPED) | 2018-2042 | 84.225 | 1.123 | 48.258.494 a 56.038.651 | PobMunicipalxárea | 2 (29 filas) |

Cada código tiene tres filas por año: «Cabecera Municipal», «Centros Poblados y Rural Disperso» y «Total».

**Lo que hay que tratar antes de calcular una sola tasa:**

- **Columnas invertidas.** En 1995-2004 `DPMP` es el código y `MPIO` el nombre; en 2005-2017 es al revés; en 2018-2042 el código vuelve a `MPIO` y la población se llama `TOTAL`. El encabezado empieza en la fila 12, 12 y 8. Leer por contenido (cinco dígitos), no por nombre de columna.
- **Ceros estructurales.** En total 90 códigos distintos valen 0 en algún año: 89 en 1985-1994 (54 de ellos siguen en 0 en 1995-2004 y 4 hasta 2006-2007) y 2 en 2018-2042 (`27493` Nuevo Belén de Bajirá, hasta 2023, y `94663`, en todos los años hasta 2042). Los primeros son municipios que aún no existían; qué es `94663` no se verificó. **El municipio de origen conserva su población completa:** Riosucio (`27615`) pasa de 60.070 en 2023 a 30.082 en 2024, el año en que Bajirá aparece con 29.812. Dividir por esos ceros da error y dividir por el padre sin corregir da tasas bajas antes de la creación y un quiebre después. El primer año con población mayor que cero da el año de creación; el padre no sale de estos archivos.
- **Vintage.** Las páginas del DANE dicen que las series se basan en el censo de 2018 y se actualizaron con datos posteriores a la pandemia (nota del 22-mar-2023; la nota técnica de julio de 2025 describe un modelo de componentes por cohortes multirregional y una revisión de la migración internacional). La suma de 1993 en el archivo (35,03 millones) es el resultado de esa reconciliación; paneles armados con proyecciones anteriores (por ejemplo, el del CEDE) pueden dar otra cifra y no se compararon.
- **El crecimiento sube en 2019-2020** (+2,1 % y +2,3 % frente a +1,2 % a +1,8 % en los años anteriores y +1,4 % y +1,0 % en 2021 y 2022). No se atribuyó a una causa: la nota técnica solo menciona la revisión de la migración.
- **Desde 2026 es proyección** (hoy es dic-2026): Medellín empieza a perder población en 2026 y Bogotá en 2027. Para la bóveda de M4 (hasta 2024) sirve; lo posterior es escenario.

### 3.2 Luces nocturnas: el empalme de sensor, medido

**El producto.** Li y otros, figshare versión 10 (publicada el 10-ago-2025): 33 GeoTIFF armonizados (1992-2024, 1.051 MB en total) y uno de traslape (`DN_NTL_2013_simVIIRS.tif`). De 1992 a 2013 son DMSP-OLS calibrados entre satélites; de 2014 a 2024 son VIIRS convertidos a DN tipo DMSP con una sigmoide que el artículo ajusta con el año 2013 y aplica a todo el mundo. Los autores recomiendan usar píxeles con DN mayor que 7. Formatos distintos a cada lado del corte: hasta 2013, 8 bits sin signo con PackBits y teselas de 4.336 × 1.696; desde 2014, 16 bits con signo, LZW y teselas de 256 × 256.

**Ventana rectangular de Colombia** (de 79,1° O a 66,8° O y de 4,3° S a 13,5° N; incluye bordes con Venezuela, Ecuador, Perú, Brasil y Panamá):

| Año | Producto | Píxeles DN > 7 | Tenues (8 a 20) | Brillantes (> 20) | Suma de DN > 7 |
|---|---|---|---|---|---|
| 2008 | DMSP calibrado | 119.298 | 82.759 | 36.539 | 2.334.416 |
| 2012 | DMSP calibrado | 144.412 | 100.361 | 44.051 | 2.904.598 |
| 2013 | DMSP calibrado | 140.101 | 96.487 | 43.614 | 2.857.002 |
| 2014 | VIIRS simulado | 112.972 | 65.492 | 47.480 | 2.758.047 |
| 2015 | VIIRS simulado | 114.189 | 67.475 | 46.714 | 2.738.402 |

La suma total cambia −3,5 % entre 2013 y 2014, pero los píxeles tenues caen 32 % y los brillantes suben 9 %: la extensión de lo iluminado cambia más que su intensidad total.

**Ventanas urbanas** (suma de DN > 7): Bogotá 90.473 (2013 DMSP) → 89.033 (2014); Medellín 66.386 → 62.358; Cali 35.440 → 34.364; Barranquilla 30.938 → 31.825; Bucaramanga 21.491 → 20.621; Cúcuta con el Táchira 30.885 → 29.434. Las ciudades casi no cambian.

**Las 1.122 cabeceras** (suma de DN en 3 × 3 píxeles alrededor de la coordenada de DIVIPOLA, sin umbral; razón mediana del año posterior sobre el anterior, por tramo de brillo del año base):

| Brillo base (suma 3 × 3) | n (2013-2014) | 2012 → 2013 | 2013 → 2014 | 2014 → 2015 |
|---|---|---|---|---|
| 20 a 60 | 171 | 1,03 | **0,44** | 1,00 |
| 60 a 150 | 479 | 1,00 | **0,50** | 1,08 |
| 150 a 400 | 268 | 1,04 | **0,78** | 1,03 |
| más de 400 | 121 | 1,02 | 1,00 | 1,00 |

- Con el umbral por píxel (DN > 7), las cabeceras con alguna luz van de 871 (2012) a 858 (2013), **674 (2014)** y 713 (2015): entre 2013 y 2014 salen 187 y entran 3, frente a 33 y 20 el año anterior y 6 y 45 el siguiente.
- El archivo de traslape (VIIRS simulado de 2013) da el mismo sentido frente al DMSP del mismo año (con umbral, razón 0,70 entre 60 y 150 y 0,76 entre 150 y 400): el cambio es de sensor, no de economía. Ese archivo es de la versión de 2020 y su piso de ruido es distinto al de los de 2014 en adelante (suma de todos los píxeles de la ventana: 6,4 millones frente a 2,9 millones), así que **no es un puente exacto de la versión 10**.
- El orden entre municipios se conserva: Spearman 0,987 (2012-2013), 0,963 (2013-2014), 0,986 (2014-2015).
- **La relación con la actividad cambia.** Regresión de log(valor agregado municipal) sobre log(1 + luz de la cabecera), 1.121 municipios: R² 0,43 (2012), 0,44 (2013), **0,55 (2014)**, 0,56 (2015); pendiente 0,64, 0,64, 0,71 y 0,74. Con el umbral DN > 7: R² 0,43, 0,44, 0,47 y 0,47, y pendiente 0,41, 0,41, 0,37 y 0,38. El signo del cambio depende de cómo se mida: con el empalme de por medio, la medida de luz tiene que decidirse antes de ver los resultados.

**Qué implica para el diseño.**

1. La calibración (1993-2012, DMSP) y la bóveda (2013-2024, que empieza con un año DMSP y sigue con VIIRS simulado) no deben compartir niveles de DN. Opciones, de más a menos conservadora: (a) rangos dentro de cada año (percentil del municipio entre los 1.122), que sobreviven al corte; (b) log(1 + suma de DN > 7 en el municipio) con efecto fijo municipal más un término de sensor por tramo de brillo base, estimado con el valor agregado 2011-2024 que cruza el corte; (c) la serie de Chen y otros, si la misma medición no encuentra el salto.
2. No usar el conteo de píxeles ni de cabeceras «encendidas» como medida de actividad a través del corte.
3. Registrar el corte de sensor como prueba de placebo de la bóveda: lo que cambie en 2014 sin cambio real de la economía es sensor.
4. Esta medición usó cabeceras (puntos), no polígonos municipales. El mismo cálculo con el polígono completo es la versión final y necesita límites (sección 6).

### 3.3 Actividad económica municipal

- **Archivo:** `anex-PIBDep-ValorAgreMuni-2011-2024p.xlsx` (2.130.279 bytes). Hojas: Índice y Cuadros 1 a 15. El Cuadro 1 trae el valor agregado total por municipio de 2011 a 2024p; los Cuadros 2 a 15, uno por año, lo desagregan en actividades primarias, secundarias y terciarias y dan el peso del municipio en el departamento. Unidad: miles de millones de pesos corrientes, base 2015. Actualizado el 3-jul-2026.
- **Cifras de control:** 1.123 municipios; suma nacional 562.283 (2011), 959.792 (2019), 909.303 (2020) y 1.550.974 (2024p). Peso de 2024p: Bogotá 24,5 %, Medellín 6,0 %, Cali 4,3 %, Barranquilla 2,8 %, Cartagena 2,3 %.
- **Volatilidad:** 103 de 14.581 cambios anuales de municipio (0,7 %) son de más de ×2 o menos de ×0,5; el pico es 2021 con 21 casos. Ejemplos: Buriticá 2019 ×4,63, Abejorral 2021 ×2,48, Alejandría 2011 ×0,38. Parecen municipios mineros y de hidrocarburos, pero la asignación municipal se explica en una ficha de `dane.isolucion.co` que no se abrió.
- **Lo que no trae:** serie a precios constantes, más de tres grupos de actividad, años antes de 2011. Los anexos del «indicador de importancia económica municipal» (2011 a 2017, siete archivos, todos con HEAD 200) quedaron descontinuados por el Decreto Ley 2106 de 2019 y el DANE dice que no los seguirá publicando.

### 3.4 Clima municipal: lo que CHIRPS muestra

**El producto.** CHIRPS v3.0 (publicada el 1-ene-2025): 0,05° (unos 5,5 km), de 1981 a oct-2026; el README lista al IDEAM entre las fuentes de estaciones. El directorio `monthly/latam/tifs/` tiene 550 archivos de unos 4 MB (1720 × 1900 celdas, float32, LZW) y `annual/latam/tifs/` tiene 45 (1981-2025). Bajar la serie mensual completa son unos 2,2 GB. El servidor devolvió 429 con 6 descargas simultáneas; con 1 o 2 y un reintento funcionó.

**La misma lluvia de diciembre en años de El Niño y La Niña** (mm; celda del centro):

| Sitio | Dic-1997 (El Niño) | Dic-2010 (La Niña) | Dic-2015 (El Niño) |
|---|---|---|---|
| Riohacha | 0,3 | 201,1 | 7,2 |
| Barranquilla | 0,0 | 125,3 | 11,8 |
| Cúcuta | 21,0 | 264,8 | 62,0 |
| Bogotá | 15,4 | 155,1 | 13,9 |
| Quibdó | 282,9 | 1.140,7 | 488,4 |
| Leticia | 425,7 | 310,3 | 387,2 |

**Respuesta de la lluvia de diciembre al ONI de nov-ene**, 45 años (1981-2025), media 3 × 3 celdas: pendiente en % de la media por °C del ONI y correlación.

| Sitio | Media de dic. (mm) | Correlación | Pendiente (% por °C) |
|---|---|---|---|
| Riohacha | 25,8 | −0,38 | −61,1 |
| Barranquilla | 29,6 | −0,24 | −28,7 |
| Cúcuta | 88,2 | −0,45 | −23,6 |
| Medellín | 123,9 | −0,54 | −17,7 |
| Bogotá | 72,5 | −0,38 | −16,8 |
| Pasto | 114,0 | −0,29 | −10,5 |
| Villavicencio | 205,5 | −0,18 | −8,1 |
| Quibdó | 621,4 | −0,31 | −6,6 |
| Cali | 122,1 | −0,11 | −3,5 |
| Leticia | 326,0 | +0,21 | +5,0 |

Con n = 45 solo |r| mayor que 0,29 es significativo al 5 %: lo superan 5 de los 10 sitios y Pasto queda en el borde. Es una muestra de un solo mes y diez puntos, no una estimación: sirve para mostrar que **el choque por municipio no es el choque nacional**, no para fijar coeficientes.

## 4. Columna vertebral

| # | Fuente | Por qué |
|---|---|---|
| 1 | Proyecciones de población municipal del DANE, 1985-2042 (cuatro archivos) | Denominador de toda tasa y peso de agregación; sin esto no hay tasa municipal de homicidio, desplazamiento ni participación |
| 2 | Luces armonizadas de Li y otros (1992-2024) y, en prueba, la de Chen y otros (1992-2025) | Única actividad económica observada de forma continua en 1993-2024 a escala municipal |
| 3 | Valor agregado municipal del DANE, 2011-2024p | Objetivo oficial contra el que se ajusta y se vigila la relación luces-actividad; cubre la bóveda |
| 4 | CHIRPS v3.0 mensual de América Latina, 1981-2026 | Reparte El Niño y La Niña por municipio |
| 5 | DIVIPOLA + geoBoundaries/OCHA | Clave de unión y polígonos (con el vacío de las equivalencias históricas) |
| 6 | ONI (ya catalogado) | La variable explicativa que se combina con #4 |

## 5. Cómo usar cada fuente

| Fuente | Módulo | Uso | Cómo entra | Advertencia |
|---|---|---|---|---|
| Población municipal 1985-2025 | M4, M3, M5 | `entrada`, `calibracion` | Tasa = eventos / población × 100.000; pesos de agregación municipio → subregión; per cápita de recaudo y regalías (M3); votos sobre población en edad de votar con la versión por sexo y edad (M5) | Tabla de equivalencias para los 90 códigos con ceros; leer columnas por contenido; 2026 en adelante es proyección |
| Población certificada (Decreto 1652) | M3 | `estructura` | Denominador legal si resulta ser el del Sistema General de Participaciones (no verificado) | Años y contenido sin leer |
| Luces armonizadas | M4 (y M2 regional) | `entrada`, `calibracion`, `validacion` | Estado latente de actividad municipal: 1993-2012 para calibrar, 2013-2024 para la bóveda | Corrección por tramo de brillo en el empalme 2013-2014; ver sección 3.2 |
| Chen y otros | M4 | `validacion` | Repetir la medición del salto; si no lo tiene, es la serie de la bóveda | Zip de 68,5 a 185,6 MB por año; la versión cambió dos veces desde julio |
| Valor agregado municipal | M4, M3 | `calibracion` (2011-2012), `validacion` (2013-2024), `entrada` | Objetivo de la relación luces-actividad; capacidad fiscal potencial por habitante en la red de capacidad municipal (Q3) | Precios corrientes; 103 saltos de más de ×2; 2024 provisional |
| CHIRPS + ONI | M1 | `entrada`, `parametro` | Por municipio: anomalía estandarizada de la lluvia mensual y respuesta estimada al ONI (rezagos de 0 a 3 meses); da una matriz de exposición que se suma a las fijas (café, petróleo, oro, frontera) | Celda de 5,5 km frente a municipios pequeños; 1981 en adelante; la respuesta estimada se aplica al ONI de 1950-1980 por supuesto de estabilidad |
| IDEAM, precipitación de 10 minutos | M1 | `validacion` | Comparar CHIRPS con estaciones del mismo municipio (2003-2026) | Miles de millones de filas: agregar en el servidor; cobertura creciente |
| geoBoundaries / OCHA | M4, M1 | `estructura` | Promedio de celdas por municipio | geoBoundaries: un solo corte (2020), sin DIVIPOLA ni departamento; cruzar por geometría |

## 6. Qué falta

1. **Población 1973-1984.** Los archivos del DANE empiezan en 1985. Interpolar entre los censos de 1973 y 1985 exige el total municipal de 1973, que F16 no halló en línea (la ficha del ANDA dice «Data Access Not Available» y IPUMS agrupa los municipios de menos de 20.000 habitantes en 1993). Caminos: (a) interpolación log-lineal por municipio cuando se consiga el total de 1973 de una publicación impresa; (b) retroceder desde 1985 con las tasas departamentales de 1985-1992 (el archivo departamental existe: `.../Departamental/DCD-area-proypoblacion-dep-1985-1992.xlsx`, HEAD 200 y 66.743 bytes; contenido sin leer). En ambos casos marcar 1973-1984 como interpolado y con intervalo.
2. **Municipios padre-hijo.** Los ceros aproximan el año de creación (el primer año con población mayor que cero) pero no dan el municipio de origen. La tabla de equivalencias 1970-2025 no existe en abierto (F04, F15). Sin ella, las tasas de esos 90 códigos antes de su creación y las de sus padres son inconsistentes.
3. **Prueba de Chen y otros sobre el salto de 2013-2014.** No se hizo: sus archivos pasan de 50 MB. Es la decisión que más pesa para la bóveda.
4. **Medición con polígonos.** Aquí se muestrearon cabeceras (3 × 3 píxeles). Falta la suma de luces y el promedio de lluvia por polígono municipal. geoBoundaries no trae DIVIPOLA (hay nombres repetidos) y el geojson pesa 210 MB; el Marco Geoestadístico del DANE no se pudo leer (la página de descarga es dinámica).
5. **Valor agregado antes de 2011.** Para 1993-2010 solo hay el PIB departamental (`dane-pib-departamental`) y las luces: reconstruir el valor municipal es una estimación, no un dato.
6. **Clima de 1970-1980 y otras variables.** CHIRPS empieza en 1981, de modo que El Niño de 1972-1973 y La Niña de 1973-1974 quedan sin lluvia observada. No se localizaron temperatura ni evapotranspiración (la búsqueda estaba agotada), y la serie histórica larga de estaciones del IDEAM no se verificó.
7. **Contraste con el paquete de Ch y otros.** Comparar `LIGHT92_13.dta` con la serie de Li y otros para 1992-2013 no se hizo (el zip de F14 pesa 52 MB).
8. **Anexos viejos del valor agregado.** Sus siete archivos se verificaron solo por HEAD; no se leyó cuánto se revisó cada municipio respecto de la serie vigente.

## 7. Cruces con otros catálogos

- FUENTES-MOTOR h.1 pide «las proyecciones municipales desde 1995»: queda hecho con las tres fichas `h4-dane-proyecciones-poblacion-municipal-*`.
- ARQUITECTURA 5.2 (M4) lista «luces nocturnas (DMSP y VIIRS)» sin ficha propia: ahora son `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024` (más el artículo, Chen y EOG).
- ARQUITECTURA 5.2 (M1) lista el ONI y no tiene la capa municipal: `h4-chirps-v3-latam-mensual-1981-2026` y `h4-ideam-precipitacion-10min-datos-gov-co`.
- `dane-pib-departamental` (F01) menciona el geovisor del valor agregado municipal sin probarlo; la serie descargable está en `h4-dane-valor-agregado-municipal-2011-2024p`.
- El vacío «Población municipal y mapa base» de FUENTES-MOTOR g.1 queda cubierto en la población; sigue abierto en la tabla de equivalencias.

## Verificación

Verificado por el mismo agente que escribió la nota (5-dic-2026). Marcado «no verificado» lo que sigue pendiente para el verificador independiente.

**URL del encargo, con curl y descarga:**

| URL | Resultado |
|---|---|
| `.../Municipal/DCD-area-proypoblacion-Mun-1995-2004.xlsx` | HEAD 200 y GET completo (1.184.823 bytes); leído; sumas y empalme comprobados |
| `.../Municipal/DCD-area-proypoblacion-Mun-2005-2017_VP.xlsx` | HEAD 200 y GET completo (1.600.037 bytes); leído |
| `.../Municipal/PPED-AreaMun-2018-2042_VP.xlsx` | HEAD 200 y GET completo (3.948.350 bytes); leído (tres hojas) |
| `.../Municipal/DCD-area-proypoblacion-Mun-1985-1994.xlsx` (de F16) | GET completo (1.177.938 bytes) para comprobar el empalme y contar los ceros |
| `https://doi.org/10.6084/m9.figshare.9828827.v10` | 202 hacia la página del artículo; API de figshare 200 (versión 10, 34 archivos con MD5) |
| GeoTIFF de figshare: 2008, 2012, 2013, 2013 (VIIRS simulado), 2014 y 2015 | GET 200; MD5 igual al de la API en los seis; leídos con lector propio de TIFF |
| `https://data.chc.ucsb.edu/products/CHIRPS/v3.0/` | 200; README leído; `monthly/latam/tifs/` con 550 archivos; `annual/latam/tifs/` con 45 |
| CHIRPS: 45 diciembres 1981-2025 y los meses 1997.12, 2010.12, 2011.04 y 2015.12 | GET 200 (los diciembres, con reintentos tras 429); leídos (LZW, float32) |
| `.../PIB/anex-PIBDep-ValorAgreMuni-2011-2024p.xlsx` | HEAD 200 y GET completo (2.130.279 bytes); leído (16 hojas) |
| `https://geoportal.dane.gov.co/geovisores/economia/valor-agregado-por-municipio/` | HEAD 200; contenido dinámico no inspeccionado |
| Anexos del indicador de importancia económica 2011-2017 (siete) y su metodología | HEAD 200 los ocho; contenido no leído |

**Otras fuentes del catálogo:** Dataverse `doi:10.7910/DVN/YGIVCD` (API 200, versión 11, CC0, 67 archivos; GET con rango de los últimos 70.000 bytes de `2013_Version2.zip`: 206, el directorio central lista `nppviirs_like_V2_2013.tif`); `datos.gov.co/resource/s54a-sgyg` (200; fechas mínima y máxima consultadas; el conteo de filas venció por tiempo); geoBoundaries (API 200; geojson descargado una vez, 210 MB, y borrado); HDX `cod-ab-col` (200; siete recursos con tamaño); EOG VNL (la página abre; las descargas redirigen a un inicio de sesión); doi del artículo de Li y otros (200, leído el método) y de Funk y otros (200, título y volumen leídos); DANE: nota técnica PPED (200, pdf leído), población certificada (200, 204.288 bytes, xls sin leer), archivos por sexo y edad (HEAD 200, sin descargar).

**No verificado o con límites:**
- Licencia del dato de Li y otros (la API de figshare devuelve el campo vacío; el artículo es CC BY 4.0); licencias de DANE y de CHIRPS (la página no las dice).
- Resolución y calidad de los archivos de Chen y otros; si resuelven el salto de 2013-2014.
- Contenido de la población certificada (xls binario sin lector), de los archivos por sexo y edad, de los anexos viejos del valor agregado y de las fichas metodológicas de Isolucion.
- La causa de los saltos del valor agregado en municipios mineros y de la subida del crecimiento poblacional de 2019-2020.
- Las referencias de Elvidge y otros (EOG) y de Runfola y otros (geoBoundaries) no se verificaron; la ficha lo dice.

**Mediciones propias (no son datos del catálogo):** salto de sensor (1.122 cabeceras de DIVIPOLA, sumas 3 × 3 de DN; con y sin umbral de 7), regresión del valor agregado sobre luces, y pendientes de la lluvia de diciembre sobre el ONI. Los scripts están en `.../scratchpad/scripts-h4/` (`ntl.py`, `ntl3.py`, `ntl3b.py`, `ntl4.py`, `vam_ntl.py`, `enso_rain.py`, `pop.py`, `zero2.py`) y los datos en `.../scratchpad/fuentes/hueco-4/` (unos 400 MB). Se ejecutaron con `python -I` y la biblioteca estándar; no se instaló nada y no se escribió nada en el repo salvo esta nota y `datos/catalogo/H4.json`.

**Formato del catálogo:** 17 entradas, todos los campos del encargo presentes, tipos, accesos y estados dentro de los valores permitidos, ids únicos y sin colisión con los 1.001 ids de los otros catálogos (comprobado con un script).
