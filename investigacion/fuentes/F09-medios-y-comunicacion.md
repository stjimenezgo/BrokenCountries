# F09 · Medios y comunicación: fuentes para el módulo `medios`

> Etiqueta fuente-F09 · 5-dic-2026 · Catálogo: `datos/catalogo/F09.json` (39 entradas) · Confianza general: media (buena oferta de datos recientes, poca historia 1970-1990)

Alcance: propiedad, audiencias, desiertos informativos, ataques a periodistas y redes. Alimenta también `opinion` (confianza), `territorio` (control de la información), `politica` (estigmatización y elecciones) y `estado` (pauta oficial). No se revisó `datos/*.md` porque la fase 1 aún no había dejado ninguno (solo existía `datos/alianzas_armadas_politicas.json`).

## 1. Qué existe

| Bloque | Qué hay | Mejor fuente |
|---|---|---|
| Oferta de medios por municipio | Listado de las 1.802 emisoras con licencia (corte nov-2026) con municipio DANE, concesionario y clase | MinTIC, Mapa de Radio |
| Violencia contra la prensa | Asesinatos 1977-2015 en tablas del CNMH; agresiones desde 2006 en la FLIP; informes 2026 con cifras por actor y departamento | CNMH y FLIP |
| Libertad de prensa, serie larga | Evaluaciones de expertos por año: V-Dem (1789-2025 según el libro de códigos v16; el índice de Colombia se leyó en el espejo de Our World in Data), Freedom House 1980-2017, RSF | V-Dem y Freedom House |
| Conectividad y consumo | Accesos fijos por municipio y trimestre, cobertura móvil por centro poblado, conexiones de TV por suscripción y comunitaria, WDI desde 1960, DANE (uso de radio, TV e Internet en el hogar) | MinTIC y DANE |
| Confianza y hábitos | Reuters DNR 2025-2026, LAPOP ítem B37 (2004-2021), Latinobarómetro y WVS (por confirmar ítems) | LAPOP y DNR |
| Propiedad y captura | MOM Colombia (2014-2017), Pauta Visible (2018), SECOP II para contratos de publicidad | MOM y FLIP-MOE |
| Estudios con parámetros | Fergusson, Vargas y Vela (escándalos de prensa y coerción); Aparicio, Jetter y Parsons (mensajes por radio a las FARC); Armand, Atwell y Gomes (radio y deserción, otro país) | los tres, con cautela |
| Reglas del juego | Ley 182 de 1995 (televisión) y Ley 1341 de 2009 (TIC) | Secretaría del Senado |

Lo que no existe de forma abierta: audiencias por medio y municipio (EGM, ECAR y Kantar IBOPE son de pago), propiedad actualizada después de 2017, una base nacional de pauta oficial, y cualquier serie de medios por municipio antes de 2005.

## 2. Columna vertebral del módulo (6 fuentes)

1. **Listado de emisoras de MinTIC** (`mintic-listado-emisoras-2026-11`). Es el censo abierto de medios más completo que se halló con código de municipio. Da oferta local, concesionarios y tipo (comercial, comunitaria, interés público).
2. **FLIP y CNMH sobre violencia contra la prensa** (`flip-balance-gobierno-petro-2026`, `flip-informe-elecciones-2026`, `cnmh-la-palabra-y-el-silencio-2015`). Cubren 1977-2026 con agresor, departamento y tipo de medio. El tablero de la FLIP estaba caído el 5-dic-2026 (el verificador lo confirmó: el iframe da 404), así que de la FLIP solo se usan los dos informes en pdf.
3. **Conectividad de MinTIC y DANE** (`mintic-accesos-fijos-internet-municipio-trimestral`, `mintic-cobertura-movil-centro-poblado-2015-2023`, `dane-ecv-tic-hogares`) más el WDI (`wdi-tic-colombia`) para la tendencia de 1960 a 2024.
4. **V-Dem, Freedom House y RSF** (`vdem-v16-libertad-de-expresion-medios`, `freedom-house-fotp-1980-2017`, `rsf-indice-libertad-de-prensa`). Son la única forma de tener una trayectoria de libertad de prensa para 1970-1990.
5. **Confianza en los medios** (`lapop-b37-confianza-medios`, `reuters-dnr-colombia`; luego `latinobarometro` y `wvs-confianza-prensa-television` cuando se confirmen los ítems).
6. **Propiedad y captura** (`mom-colombia-rsf-fecolper`, `flip-moe-pauta-visible-2018`, `secop-ii-contratos-electronicos`). Dan la estructura de concentración y el canal del dinero público hacia los medios.

## 3. Lo que se midió en esta sesión (cálculos propios)

- **Radio.** El listado de nov-2026 trae 1.802 emisoras: 582 comerciales, 880 comunitarias y 340 de interés público; 285 AM y 1.517 FM. Solo 851 de los 1.122 códigos del universo MinTIC (municipios y áreas no municipalizadas) tienen al menos una (el 24 % no tiene ninguna) y 46 municipios tienen únicamente emisoras de interés público. A fin de 2021 eran 1.652 (informe de la CRC).
- **Quién tiene las licencias** (conteo por nombre del concesionario, aproximado): unas 90 emisoras de la Fuerza Pública en 69 municipios; unas 135 con concesionario de nombre religioso en 115 municipios; 62 de Radio Cadena Nacional y 62 de Caracol; 72 de RTVC.
- **Desiertos informativos.** La FLIP 2019 contó 666 municipios sin medios que produzcan noticias locales (353 sin ningún medio y 313 solo con música o entretenimiento), de unos 1.100. Es mayor que el 24 % sin licencia de radio, lo que indica que tener licencia no basta: se necesita noticia local.
- **Internet fijo, 4.º trimestre de 2025.** Mediana municipal de 5,5 accesos por 100 habitantes; 519 de 1.121 municipios tienen menos de 5; el país va en 19,5 (10,34 millones de accesos). El uso de Internet de las personas (DANE 2025) va de 31,3 % en Vichada a 89,3 % en Valle del Cauca.
- **Internet en el WDI.** 0,2 % en 1995, 11 % en 2005, 36,5 % en 2010, 69,8 % en 2020, 79,3 % en 2024.
- **Periodistas asesinados (CNMH).** 152 entre dic-1977 y ago-2015: 9, 9, 34, 28, 27, 31, 8 y 6 por quinquenio (1977-80 a 2011-15). Por medio: prensa 55, radio 57, televisión 17. Cerca de la mitad de los casos prescribió.
- **Agresiones recientes (FLIP).** 2.003 agresiones contra 870 periodistas del 7-ago-2022 al 31-jul-2026; 378 atribuidas a grupos armados (Arauca 65, Norte de Santander 52); 514 a funcionarios (226 estigmatizaciones); 40 desplazamientos y 19 exilios. En el año electoral, 150 agresiones del 1-ene al 15-may-2026 (44 por cubrimiento electoral, frente a 16 en 2022).
- **Confianza.** DNR: 32 % en 2025 y 25 % en 2026. LAPOP B37: 27,2 % en 2021, el más bajo de 10 países (promedio de la región 39,4 %, desde 65,7 % en 2004).
- **Concentración.** MOM (datos EGM 2014): tres grupos tienen el 57 % del alcance de los medios tradicionales; los dos mayores canales de TV, el 78 % de los ingresos por publicidad de TV (la nota de RSF no los nombra). EGM 2020 (vía CRC): Internet 83,1 %, TV 73,9 %, radio 55,9 %.
- **Pauta oficial.** Pauta Visible: 30 contratos de 10 alcaldías en 2018 por $91.612 millones corrientes; el 58 % de las 2.128 piezas fue autopromoción. SECOP II: 5.674 contratos con «PUBLICIDAD» en la descripción (2024: $95.452 millones), muy por debajo de los más de $500.000 millones por año que estimó FECOLPER.

## 4. Tabla de fuentes

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| MinTIC, Listado de emisoras (Mapa de Radio) (`mintic-listado-emisoras-2026-11`) | emisora-municipio (corte nov-2026); 2026 | abierto | entrada, calibracion, validacion | alta |
| CRC, Estudio de radiodifusión sonora (`crc-estudio-radiodifusion-sonora-2022`) | nacional (sector radiodifusión); encuesta a emisoras; 2020-2022 | abierto | calibracion, estructura | media |
| MinTIC, Accesos fijos a Internet por municipio (`mintic-accesos-fijos-internet-municipio-trimestral`) | municipio-trimestral; 2023-2026 | abierto | entrada, calibracion | alta |
| MinTIC, Internet fijo por proveedor y tecnología (histórico) (`mintic-internet-fijo-proveedor-tecnologia-2016-2023`) | municipio-proveedor-trimestre; 2016-2023 | abierto | entrada, calibracion | media |
| MinTIC, Internet fijo por proveedor y municipio (reciente) (`mintic-internet-fijo-proveedor-municipio-2023-2026`) | municipio-proveedor-trimestre; 2023-2026 | abierto | entrada, calibracion | alta |
| MinTIC, Cobertura móvil por tecnología (`mintic-cobertura-movil-centro-poblado-2015-2023`) | centro poblado-proveedor-trimestre; 2015-2023 | abierto | entrada, calibracion | media |
| MinTIC, Conexiones de TV por suscripción y comunitaria (`mintic-conexiones-tv-suscripcion-comunitaria-2021-2026`) | centro poblado-proveedor-mes; 2021-2026 | abierto | entrada, calibracion | alta |
| MinTIC, Ingresos de TV por suscripción y pauta (`mintic-ingresos-tv-suscripcion-pauta-2021-2026`) | proveedor-mes; 2021-2026 | abierto | calibracion | media |
| Banco Mundial WDI, TIC de Colombia (`wdi-tic-colombia`) | nacional-anual; 1960-2024 | abierto | entrada, calibracion | alta |
| DANE, TIC en hogares (ECV 2025) (`dane-ecv-tic-hogares`) | departamento-anual, por área (cabecera, centros poblados y rural disperso); 2025 | abierto | calibracion, validacion | alta |
| DataReportal, Digital 2026 Colombia (`datareportal-digital-colombia`) | nacional-anual; 2025-2026 | abierto | entrada, validacion | media |
| Reuters Institute, Digital News Report Colombia (`reuters-dnr-colombia`) | nacional-anual (encuesta en línea); 2025-2026 | abierto | calibracion, validacion | media |
| LAPOP, Confianza en los medios (B37) (`lapop-b37-confianza-medios`) | individuo; 2004-2021 | abierto | calibracion, validacion | alta |
| Latinobarómetro (`latinobarometro`) | individuo; 1995-2025 | abierto (solo página) | calibracion, validacion | alta |
| WVS, Confianza en prensa y televisión (`wvs-confianza-prensa-television`) | individuo; 1998-2018 | abierto (solo página) | calibracion, validacion | alta |
| V-Dem v16, Libertad de expresión y medios (`vdem-v16-libertad-de-expresion-medios`) | nacional-anual; 1970-2025 | registro_gratuito | entrada, calibracion, validacion | alta |
| Freedom House, Freedom of the Press 1980-2017 (`freedom-house-fotp-1980-2017`) | nacional-anual; 1979-2016 | abierto | entrada, validacion | media |
| RSF, Clasificación de libertad de prensa (`rsf-indice-libertad-de-prensa`) | nacional-anual; 2002-2026 | abierto (solo página) | validacion | media |
| CPJ, Periodistas asesinados en Colombia (`cpj-periodistas-asesinados-colombia`) | evento-individuo (periodista asesinado); 1992-2026 | abierto (solo página) | validacion | media |
| FLIP, Tablero de agresiones a la prensa (`flip-agresiones-libertad-de-prensa`) | evento (agresión a periodista o medio, con departamento y fecha); 2006-2026 | no_disponible (solo página) | calibracion, validacion | alta |
| FLIP, Balance 2022-2026: Prensa señalada y desprotegida (`flip-balance-gobierno-petro-2026`) | nacional y departamento, periodo de gobierno; 2022-2026 | abierto | calibracion, validacion | alta |
| FLIP, Elecciones 2026 y la prensa (`flip-informe-elecciones-2026`) | nacional, con detalle por departamento; 2026 | abierto | calibracion, validacion | alta |
| CNMH, La palabra y el silencio (1977-2015) (`cnmh-la-palabra-y-el-silencio-2015`) | evento-individuo (periodista asesinado) con año, departamento, medio, victimario; 1977-2015 | abierto | calibracion, validacion | alta |
| FLIP, Cartografías de la información (vía IJNet) (`flip-cartografias-informacion-2019`) | municipio (1.100 municipios); 2019 | no_disponible (solo página) | calibracion, validacion | media |
| FLIP, Estudio de 34 municipios (vía El Espectador) (`flip-estudio-34-municipios-2025`) | proyecto de medios en 34 municipios intermedios; 2025 | no_disponible (solo página) | calibracion, parametro | media |
| RSF y FECOLPER, Media Ownership Monitor Colombia (`mom-colombia-rsf-fecolper`) | grupo de medios y propietario (los 10 grupos y las 15 personas o familias más importantes); 2014-2017 | abierto | calibracion, estructura | media |
| FLIP y MOE, Pauta Visible 2018 (`flip-moe-pauta-visible-2018`) | contrato y pieza publicitaria de alcaldía; 2018 | abierto | calibracion, estructura | alta |
| SECOP II, Contratos electrónicos (publicidad oficial) (`secop-ii-contratos-electronicos`) | contrato; 2015-2026 | abierto | entrada, calibracion | media |
| Fergusson, Vargas y Vela, Sunlight Disinfects? (`fergusson-vargas-vela-sunlight-disinfects`) | municipio y candidato; 2006 | no_disponible (solo página) | parametro, estructura | alta |
| Aparicio, Jetter y Parsons, Peacefully Demobilizing Rebels (`aparicio-jetter-parsons-iza-16054`) | municipio-día; 2003-2016 | no_disponible (solo página) | parametro, validacion | media |
| Armand, Atwell y Gomes, The Reach of Radio (`armand-atwell-gomes-reach-of-radio`) | celda geográfica-mes; 2008-2015 | abierto (solo página) | parametro | alta |
| ACIM, EGM y ECAR (`acim-egm-ecar`) | individuo (encuesta cara a cara en ciudades principales); 2020 | pago (solo página) | calibracion | media |
| Kantar IBOPE Media, rating de TV (`kantar-ibope-media-colombia`) | hogar y programa (rating); 2026 | pago (solo página; la URL redirige a fifty5blue.com) | calibracion | alta |
| GDELT (`gdelt-project`) | evento codificado desde noticias, con ubicación; 1979-2026 | abierto (solo página) | validacion | baja |
| CRC, Postdata (portal) (`postdata-crc-portal`) | nacional y regional (por tablero); 2026 | abierto (solo página) | calibracion, estructura | media |
| MinTIC, Colombia TIC (portal) (`colombiatic-mintic-portal`) | nacional, departamento y municipio según el boletín; 2011-2026 | abierto (solo página) | calibracion | media |
| Ley 182 de 1995 (televisión) (`ley-182-1995-television`) | norma; 1995 | abierto | estructura | alta |
| Ley 1341 de 2009 (TIC) (`ley-1341-2009-tic`) | norma; 2009 | abierto | estructura | alta |
| Internews, Evaluación del ecosistema de información 2023 (`internews-iea-colombia-2023`) | ecosistema de información nacional (estudio cualitativo y cuantitativo); 2023 | no_disponible (no encontrado, 404) | calibracion | media |

## 5. Cómo se usaría cada fuente clave

Las propuestas de reglas son hipótesis de diseño para discutir; la fuente da el dato, no la regla.

**1. Listado de emisoras de MinTIC**
- *Entrada:* estado inicial de oferta informativa por municipio: número de emisoras por clase, presencia de comunitaria, concesionario (cadena nacional, Fuerza Pública, iglesia, universidad). Permite poner a cada municipio un nivel de «cobertura local» antes de modelar.
- *Calibración:* el modelo debería reproducir que el 24 % de los municipios no tiene emisora y que 46 solo tienen interés público.
- *Validación:* contra los 666 municipios sin medios con noticias locales (FLIP 2019): el desierto informativo debe ser mayor que el desierto de licencias.
- *Cuidado:* es un solo corte; sin historia de licencias no se puede modelar la expansión de 1970 a 2000. Hay que pedir al MinTIC el histórico.

**2. FLIP y CNMH (violencia contra la prensa)**
- *Calibración:* el número anual de asesinatos y agresiones (CNMH por quinquenio; FLIP desde 2006) y su reparto por departamento y por agresor. Con las cifras de 2022-2026: 378 de 2.003 agresiones (19 %) son de grupos armados y 514 (26 %) de funcionarios.
- *Validación:* el patrón temporal: pico 1986-2005 (34, 28, 27 y 31 por quinquenio), caída desde 2006 (8 y 6) y repunte de otras agresiones (amenazas, acoso judicial, estigmatización) en los años recientes.
- *Entrada:* cruzada con la presencia armada, da el «silencio por miedo» (periodistas que se van o callan) como estado de cada municipio. FLIP documenta 40 desplazamientos y 19 exilios en un cuatrienio.
- *Parámetro:* no hay elasticidad estimada del silencio frente a las amenazas; hay que construirla con un panel departamento-año con la base de la FLIP.

**3. Conectividad (MinTIC, DANE, WDI)**
- *Entrada:* trayectoria de digitalización: usuarios de Internet de 0,2 % (1995) a 79 % (2024) y celulares de 5,8 a 174 por 100. Es la tendencia exógena que desplaza consumo de TV y radio hacia redes.
- *Calibración:* la distribución municipal (mediana de 5,5 accesos fijos por 100; 519 municipios bajo 5) y la brecha rural del DANE (por departamento y área).
- *Validación:* que el uso de Internet que resulta del modelo en 2025 caiga entre 31 % y 89 % según departamento.

**4. V-Dem, Freedom House y RSF**
- *Entrada:* serie histórica 1970-2025 de libertad de prensa (censura, acoso, sesgo), la misma para todos los gobiernos y sin ideología asignada por el modelo.
- *Validación:* el modelo, con sus ataques y su captura, debería producir una libertad de prensa que sube y baja como las series (Freedom House: «No libre» 2003-2006; puntaje de 48 a 63 desde 1995; RSF: puesto 115 en 2025 y 102 en 2026).
- *Cuidado:* son juicios de expertos y los cambios de escala se anotan en la entrada; no usarlos como conteos.

**5. Confianza (LAPOP, DNR, y luego Latinobarómetro y WVS)**
- *Calibración:* el nivel y la tendencia de `confianza` en medios: 27,2 % (LAPOP 2021), 32 % (DNR 2025), 25 % (DNR 2026). DNR mide solo a quienes están en línea y LAPOP a toda la población: conviene calibrar un rango, no un punto.
- *Validación:* que la confianza caiga con la polarización y el aumento de estigmatización, como lo observa DNR 2025 y 2026.
- *Parámetro:* DNR da el reparto de plataformas para noticias en 2025 (Facebook 47 %, WhatsApp 35 %, YouTube 34 %, Instagram 28 %, TikTok 27 %) y la parte que se informa por creadores (35 % semanal en 2026).

**6. Propiedad y captura (MOM, Pauta Visible, SECOP II)**
- *Estructura:* MOM da la forma de la concentración (tres grupos con el 57 % del alcance; dos canales con el 78 % de la publicidad de TV).
- *Parámetro inicial:* la pauta oficial como dependencia de los medios locales: el 42 % de los proyectos de medios encuestados en 34 municipios la cuenta entre sus fuentes principales y el 75 % dice que sus ingresos no cubren los costos (FLIP 2025). Con el 58 % de piezas de autopromoción en 10 alcaldías, la pauta puede comprar visibilidad del gobierno local sin información.
- *Calibración:* el monto anual de pauta oficial (más de $500.000 millones según FECOLPER; SECOP II da un piso de $95.452 millones en 2024).
- *Cuidado:* MOM es de 2014-2017 y debe actualizarse; los nombres de propietarios son hechos empresariales públicos, no imputaciones.

**Estudios con parámetros**
- *Fergusson, Vargas y Vela:* regla cualitativa a implementar: una revelación de prensa sobre un actor coercitivo no baja su voto donde coaccionar es barato (presencia paramilitar, Estado débil). Faltan los coeficientes; hay que abrir el PDF y buscar el paquete de replicación.
- *Aparicio, Jetter y Parsons:* más de 1.000 desmovilizados de las FARC por mensajes de tema familiar emitidos en partidos de la selección (2003-2016), sin efecto de los de unidad nacional. El verificador leyó el PDF completo: coeficiente 0,0067 (error estándar 0,0013) del partido del día anterior × periodo de campaña sobre desmovilizaciones por municipio-día (Tabla 2, col. 2; media de 0,0028), 17,6 desmovilizaciones adicionales tras juegos al anochecer frente a 4,2 tras los demás, y 21,5 tras derrotas inesperadas (Figura 3). Es un ancla de efecto de la comunicación del Estado sobre el reclutamiento armado; el diseño es de intención de tratar.
- *Armand, Atwell y Gomes (otro país):* una desviación estándar de mensajes (20 minutos diarios) baja 3 % las muertes y sube 1 % los retornados; con más de una hora diaria, 15 % y 6 %. Sirve de orden de magnitud, no como evidencia sobre Colombia.

## 6. Qué falta

- **Historia 1970-1990 por municipio:** no hay series de radios, TV, prensa ni licencias. Pendiente el histórico de licencias de MinTIC (y de Inravisión y de la CNTV para TV), los anuarios estadísticos de la UNESCO (no se pudieron abrir) y el CNTS de Banks (de pago, sin verificar). Sí existen V-Dem, Freedom House y el CNMH desde 1977.
- **Audiencias por medio y municipio:** EGM, ECAR y Kantar IBOPE son de pago y sin acceso verificado. Solo hay cifras agregadas de 2020 vía CRC.
- **Base de agresiones de la FLIP:** el tablero (que según su página exporta XLSX, CSV y JSON) estaba caído el 5-dic-2026. Hay que pedir la base a la FLIP. Las tablas del CNMH están dentro del PDF y deben transcribirse; las páginas de 5 y 10 años son legibles, las tablas por región y por victimario salen con formato roto.
- **Cartografías de la información:** no se halló la página primaria de la FLIP ni la base municipal; las cifras de 666, 353 y 313 vienen de IJNet (2019) y El Espectador (2025), y el propio estudio de 2025 dice que el diagnóstico es anterior a la expansión digital.
- **Propiedad actualizada:** MOM llega a 2017; hay compras y cambios de control posteriores sin fuente abierta. El listado de concesionarios del MinTIC ayuda solo para radio.
- **Pauta oficial:** sin base nacional; SECOP II y SECOP I solo dan un piso y mezclan ruido por texto libre; faltan los contratos de régimen especial.
- **Redes sociales:** no hay datos abiertos por municipio; DataReportal es un cálculo agregado de plataformas.
- **Parámetros causales:** solo se hallaron tres estudios con efecto; el verificador extrajo los coeficientes de Aparicio, Jetter y Parsons (Tabla 2) y las magnitudes de Armand, Atwell y Gomes (otro país), pero no los de Fergusson, Vargas y Vela, cuyo pdf no está accesible. No se alcanzó a buscar estudios sobre redes y plebiscito de 2016, medios locales y corrupción, ni cobertura móvil y conflicto. Los ítems de medios del Latinobarómetro y de la WVS (olas de Colombia) están por confirmar.
- **Medios y grupos armados o iglesias:** no hay fuente verificada de emisoras ilegales o capturadas por actores armados; el conteo de emisoras religiosas es aproximado y necesita una clasificación manual.
- **UNESCO:** no se pudo abrir el observatorio de periodistas asesinados (sin respuesta), por lo que no está en el catálogo.

## 7. Trampas y notas de proceso

- **Se agotó el presupuesto de WebSearch** de esta ronda (200 búsquedas compartidas) a mitad del trabajo; el resto se hizo con WebFetch y curl sobre páginas conocidas, sin buscadores. De ahí los huecos de la sección 6.
- **El «Estudio Nacional de Medios 2014» de la biblioteca de MOM Colombia** es la EGM de España (AIMC, universo de 39,7 millones de personas de 14 años o más), no de Colombia: no sirve.
- **El enlace del xlsx de radio** funciona solo bajo `/portal/maparadio/842/`; con el prefijo `/631/` (el que anuncia la página) devuelve 404. El nombre del archivo cambia con cada actualización mensual.
- **FLIP revisa sus cifras al alza**: las agresiones de 2024 pasaron de 530 a 536.
- **FOTP de Freedom House:** las escalas cambian en 1994, 1997 y 2002; las ediciones 1980-1993 solo traen el estatus.
- **Archivos descargados** (en `trabajo-local/fuentes/fuente-F09/`, no en el repo): el listado de radio, los PDF del CNMH, de la FLIP, de la CRC y de LAPOP, el anexo del DANE, el xlsx de Freedom House y los JSON del WDI.

## Verificación

Verificador adversarial «verif-F09», 5-dic-2026. Descargas en `trabajo-local/fuentes/verif-F09/`. Se probaron las 60 URL del catálogo (39 de página y 21 de datos) con `curl -sIL` y `curl -r 0-1023`: 58 responden 200 o 206 con el tipo esperado; solo `openicpsr.org` da 403 (protección contra robots; el DOI se confirmó con DataCite) y `internews.org` da 404. Además, `kantaribopemedia.com` ya no es de Kantar: redirige con 301 a `fifty5blue.com`. El pdf ejecutivo de la CRC, el xlsx de MinTIC, el anexo del DANE, el xlsx de Freedom House, los cuatro JSON del WDI, los pdf de la FLIP, el CNMH, Pauta Visible, HiCN e IZA se descargaron y se leyeron; los siete conjuntos de datos.gov.co se consultaron por su API SODA.

**Estado de las 39 entradas:** 24 accesibles, 13 solo con la página, 1 con registro (V-Dem) y 1 no encontrada (Internews). Ninguna de las seis fuentes de la columna vertebral se bajó de la lista: las cifras que se pudieron comprobar coinciden con el catálogo, con las salvedades de las correcciones (los archivos de V-Dem y LAPOP no se descargaron; Latinobarómetro y WVS siguen por confirmar, como ya decía la lista). Se revisaron así: MinTIC emisoras (recuento propio reproducido), FLIP y CNMH (pdf), conectividad MinTIC, DANE y WDI (API y xlsx), V-Dem, Freedom House y RSF (libro de códigos, xlsx y ficha), confianza (LAPOP, Reuters y DNR) y propiedad y captura (RSF 2016, Pauta Visible y SECOP II).

**Correcciones de fondo:**
- `mintic-internet-fijo-proveedor-tecnologia-2016-2023`: 2016 solo tiene 12 a 19 filas por trimestre; la serie útil es 2017-T2 a 2023-T3, sin traslape con el conjunto siguiente.
- `mintic-cobertura-movil-centro-poblado-2015-2023`: la lista de variables traía nombres inexistentes (`cobertura_4g`, `cobertura_hspa`); los reales son `cobertuta_4g` y `cobertura_hspa_hspa_dc`.
- `dane-ecv-tic-hogares`: el dato por departamento está en la hoja C.3 (Valle 89,28 %, Vichada 31,26 %, Vaupés 49,13 %, total 82,26 %), no en un mapa por quintiles.
- `flip-moe-pauta-visible-2018`: el pdf tiene 17 páginas, no 187.
- `mom-colombia-rsf-fecolper`: la página dice «Last change: 2019/11/25», no 2022; la nota de RSF no dice que los dos canales sean privados.
- `aparicio-jetter-parsons-iza-16054`: el pdf de IZA sí abre (`docs.iza.org/dp16054.pdf`); se extrajo la Tabla 2 y quedó `accesible`.
- `armand-atwell-gomes-reach-of-radio`: se confirmó el artículo del AER (110(5), 1395-1429) y el DOI del paquete de replicación (10.3886/E114903).
- `kantar-ibope-media-colombia`: la URL ya no sirve; se reemplazó por la de destino de la redirección y se aclaró que no confirma sucesión.
- `vdem-v16-libertad-de-expresion-medios`: confirmados los nombres de las cinco variables en el libro de códigos v16 y el rango 1789-2025; se agregó el índice de Colombia del espejo de Our World in Data como `url_datos` y parámetro.
- `rsf-indice-libertad-de-prensa`: 2025 y 2026 se confirmaron en la propia ficha; la cobertura 2002-2026 se redujo a lo visible (2025-2026).
- `flip-estudio-34-municipios-2025`: los porcentajes son de proyectos de medios encuestados en 34 municipios, no de «34 proyectos» (corregido también en la sección 5).
- `fergusson-vargas-vela-sunlight-disinfects`: el pdf de LACEA devuelve una página de Apache; 2006 no está verificado; sigue sin parámetros.
- `mintic-listado-emisoras-2026-11`: el universo de 1.122 códigos incluye áreas no municipalizadas; el conteo religioso (135 y 115) incluye el nombre de la emisora; solo con el concesionario son 134 y 114.

**Estudios (paso 4):** Armand, Atwell y Gomes (−3 %, +1 %, ≈−15 % y +6 %, 2.222 a 2.586 muertes, 520 de 2.073; p. 4 y sección 6.1 del documento de trabajo) y Aparicio, Jetter y Parsons (más de 1.000 desmovilizados; Tabla 2) se confirmaron con el texto. Fergusson, Vargas y Vela solo se confirmaron con el resumen, porque el documento no está accesible. El CNMH (Cuadros 6 y 27) se confirmó con el pdf.

**Base de alianzas (paso 5):** no aplica; el catálogo F09 no tiene entradas de alianzas ni de delitos. Las menciones a agresores en la FLIP son atribuciones presuntas del informe, no fallos, y así quedan anotadas.

**JSON (paso 7):** `datos/catalogo/F09.json` parsea (39 entradas, con el mismo formato de líneas que el original).

**Sin verificar por falta de acceso:** licencia del WDI (CC BY 4.0), tamaño de muestra del DNR para Colombia (2.009 según una tabla con columnas desalineadas), ítems de medios del Latinobarómetro y de la WVS, olas de Colombia de la WVS, el acceso de pago de ACIM y Kantar, la versión de V-Dem que usa el espejo de OWID, y los coeficientes de Fergusson, Vargas y Vela. El Spotlight de LAPOP se leyó en el pdf de la ronda anterior y su URL no está en el catálogo. No se usó WebSearch porque el presupuesto de la ronda estaba agotado.

**Tabla por fuente:**

| Fuente | Estado | Cómo | Nota |
|---|---|---|---|
| `mintic-listado-emisoras-2026-11` | accesible | xlsx descargado; hoja DATOS y recuento propio de 1.802 filas | Todo coincide; el universo de 1.122 códigos incluye áreas no municipalizadas; religiosas 134-135 según el campo usado |
| `crc-estudio-radiodifusion-sonora-2022` | accesible | pdf ejecutivo convertido con pdftotext; cifras en pp. 7, 18, 21 y 22 | Todo coincide; página de la cifra de Internet (16,73 %) es la 22 |
| `mintic-accesos-fijos-internet-municipio-trimestral` | accesible | API SODA: conteo, metadatos y réplica de mediana, percentiles y totales de 2025-T4 | Todo coincide; 1.122 códigos y 1.121 con penetración |
| `mintic-internet-fijo-proveedor-tecnologia-2016-2023` | accesible | API SODA: conteo, conteo por trimestre y metadatos | Corregida la cobertura: 2016 es casi vacío y la serie útil va de 2017-T2 a 2023-T3 |
| `mintic-internet-fijo-proveedor-municipio-2023-2026` | accesible | API SODA: conteo, trimestres y metadatos | Añadido que empalma sin traslape (2023-T4) con el conjunto anterior |
| `mintic-cobertura-movil-centro-poblado-2015-2023` | accesible | API SODA: conteo, 16 campos reales y trimestres | Corregidos los nombres de campo (cobertura_hspa_hspa_dc, cobertuta_4g) y el rango 2015-T4 a 2023-T3 |
| `mintic-conexiones-tv-suscripcion-comunitaria-2021-2026` | accesible | API SODA: conteo, municipios por año y trimestres | Todo coincide |
| `mintic-ingresos-tv-suscripcion-pauta-2021-2026` | accesible | API SODA: conteo y suma de pauta por trimestre | Todo coincide; añadido un valor atípico de DIRECTV en 2026-T2 |
| `wdi-tic-colombia` | accesible | 4 JSON de la API del Banco Mundial | Todas las cifras coinciden; fuente de los datos: UIT; licencia sin confirmar |
| `dane-ecv-tic-hogares` | accesible | xlsx leído con zipfile; 16 cuadros; porcentajes de la hoja C.3 | Cifras coinciden; corregida la ubicación (hoja C.3, no un mapa); añadidas 3 cifras de Internet, radio y TV |
| `datareportal-digital-colombia` | accesible | WebFetch de Digital 2026: Colombia | Todo coincide |
| `reuters-dnr-colombia` | accesible | WebFetch de las páginas 2025 y 2026 y pdftotext del PDF 2025 (pp. 128-129) | Todo coincide; el 43 % de Caracol es alcance semanal; añadidos método (YouGov, muestra 2.009 por confirmar) |
| `lapop-b37-confianza-medios` | accesible | páginas 200; cifras leídas en el PDF del Spotlight de la ronda anterior | Cifras coinciden; falta la URL del Spotlight en el catálogo |
| `latinobarometro` | solo_pagina | WebFetch de la página | Sin ítems de medios ni términos de acceso; no usar hasta revisar cuestionarios |
| `wvs-confianza-prensa-television` | solo_pagina | WebFetch de la página de documentación | Olas 1 a 7 listadas, sin países; las olas de Colombia siguen sin confirmar |
| `vdem-v16-libertad-de-expresion-medios` | requiere_registro | página del conjunto, libro de códigos v16 en pdf y espejo CSV de OWID | Nombres de las 5 variables confirmados con página; rango 1789-2025; añadido el índice de Colombia del espejo |
| `freedom-house-fotp-1980-2017` | accesible | xlsx leído con zipfile, fila Colombia | Todo coincide; añadido que 1980-1988 trae estatus por tipo de medio |
| `rsf-indice-libertad-de-prensa` | solo_pagina | WebFetch de la ficha del país | 2025 y 2026 confirmados en la propia ficha; sin historial; añadidos los indicadores de 2026 |
| `cpj-periodistas-asesinados-colombia` | solo_pagina | WebFetch de la página | Filtros y años 1992-2026 confirmados; la tabla no carga; sin cambios |
| `flip-agresiones-libertad-de-prensa` | solo_pagina | curl a la página y al iframe | Iframe 404 confirmado; sin base descargable; cifra de 530 no contrastable |
| `flip-balance-gobierno-petro-2026` | accesible | pdf convertido con pdftotext (18 páginas) | Todo coincide; corregidas las páginas y aclarado que 9 de los 10 asesinatos tienen vínculo con el oficio |
| `flip-informe-elecciones-2026` | accesible | pdf convertido con pdftotext (14 páginas) | Todo coincide; añadido que el total de 150 fue menor que el de 2022 |
| `cnmh-la-palabra-y-el-silencio-2015` | accesible | pdf convertido con pdftotext (407 páginas) | Todo coincide; añadidos 143 casos de la FLIP, 47 % prescrito y las páginas impresas (60 y 142) |
| `flip-cartografias-informacion-2019` | solo_pagina | WebFetch de IJNet y El Espectador | 353 y 313 solo están en IJNet; 666 es suma en IJNet y dato en El Espectador; sin fuente primaria |
| `flip-estudio-34-municipios-2025` | solo_pagina | WebFetch y HTML de El Espectador | Todo coincide; añadida la Fundación Gabo; son proyectos en 34 municipios, no 34 proyectos |
| `mom-colombia-rsf-fecolper` | accesible | WebFetch del sitio y de la nota de RSF de 2016 | Corregida la fecha de última edición (2019) y que la nota no dice «privados»; cifras 57 % y 78 % están en la nota de RSF |
| `flip-moe-pauta-visible-2018` | accesible | pdf convertido con pdftotext | Cifras coinciden; corregido el tamaño del pdf (17 páginas, no 187) |
| `secop-ii-contratos-electronicos` | accesible | API SODA: conteo, rango de fechas y consultas por año | Todo coincide; añadida la suma total y los 62 contratos sin fecha |
| `fergusson-vargas-vela-sunlight-disinfects` | solo_pagina | EconPapers e IDEAS; el pdf de LACEA devuelve una página de Apache | Resumen confirmado; 2006 sin verificar; añadidas versiones de 2013 (Rosario 10484, CEDE 10487); sin coeficientes |
| `aparicio-jetter-parsons-iza-16054` | accesible | pdf de IZA descargado (docs.iza.org) y convertido con pdftotext | Corregido: el pdf sí abre; extraída la Tabla 2 (0,0067), 17,6, 4,2 y 21,5; nota 10 con 1.137 |
| `armand-atwell-gomes-reach-of-radio` | accesible | pdf de HiCN con pdftotext; Crossref y DataCite | Valores coinciden; añadidos AER 110(5) y el DOI del paquete de replicación (openICPSR 403 a curl) |
| `acim-egm-ecar` | solo_pagina | curl al HTML de la página | El HTML no menciona EGM ni ECAR; acceso de pago sin confirmar |
| `kantar-ibope-media-colombia` | solo_pagina | curl con 301 a fifty5blue.com y WebFetch | Corregida la URL (el dominio original ya no sirve); no se confirma sucesión ni cifras de Colombia |
| `gdelt-project` | solo_pagina | curl y lectura del HTML de la página de datos | El archivo reducido 1979-2013 confirma el inicio en 1979 |
| `postdata-crc-portal` | solo_pagina | curl a la portada y a los dos pdf | Sin cambios |
| `colombiatic-mintic-portal` | solo_pagina | curl y lectura del HTML | Boletines hasta 2026-T2; inicio en 2011 sin verificar |
| `ley-182-1995-television` | accesible | curl y título de la página | Texto de la ley, vigencia al 30-nov-2026; artículos no leídos |
| `ley-1341-2009-tic` | accesible | curl y título de la página | Texto de la ley, vigencia al 30-nov-2026; artículos no leídos |
| `internews-iea-colombia-2023` | no_encontrado | curl con y sin www y rutas alternas: 404 | Sin dirección vigente; no es parte de la columna vertebral |
