# F14 — Paquetes de replicación con datos históricos de Colombia (módulo `todos`)

Etiqueta: «fuente-F14». Fecha: 5-dic-2026. Catálogo: `datos/catalogo/F14.json` (58 entradas). Descargas y muestras: `trabajo-local/fuentes/fuente-F14/` (nada dentro del repo).

Al empezar, `datos/` solo tenía `catalogo/` con los JSON de otros agentes (F06, F09, F11, F12A y F13) y ningún `datos/*.md` de la fase 1. Para no repetir, leí los id de esos catálogos: lo que ya traen F13 y F12A (Acemoglu-García-Jimeno-Robinson 2015, Acemoglu-Robinson-Santos 2013, Daly 2021, Nieto-Matiz 2022, el estudio de Angrist y Kugler, Dube y Vargas) **no se vuelve a catalogar** aquí: se referencia por su id y solo se añaden los hechos nuevos que verifiqué.

**Límites de esta corrida.**
- El presupuesto de búsquedas web del turno estaba agotado (WebSearch devolvió «budget used up»). Barrí los repositorios con sus propias API: la búsqueda de Harvard Dataverse (por tema, autor y título), la API de DataCite (que indexa openICPSR/ICPSR, Zenodo y Mendeley Data), el archivo de datos de Acemoglu en MIT y Crossref para las citas. No consulté buscadores generales.
- Los sitios de revistas (OUP para REStud, JEEA y QJE; Elsevier para JDE) no tienen API abierta y no los pude barrer. Lo que no aparece abajo no es prueba de que no exista.
- openICPSR devuelve 403 a curl y a WebFetch, y Zenodo devuelve 403 («tráfico inusual») a clientes automáticos. Para esos paquetes solo pude confirmar el DOI y la descripción en DataCite; sus fichas quedan en estado `pendiente` o `solo_pagina`, con la lista de archivos sin ver.
- Las páginas HTML de Harvard Dataverse devuelven un 202 vacío a clientes automáticos (filtro anti-bots). Por eso verifiqué esas fichas por la API de Dataverse (200), y cada `url_datos` de Dataverse se probó con una petición real de un byte.
- Escribí un lector propio de cabeceras `.dta` y de `.xlsx` (no hay pandas ni Stata en esta máquina) para leer nombres de variables sin instalar nada.

## 1. Qué existe

**Resultado de fondo: no existe un «panel maestro» de Colombia con paquete de replicación.** Lo más cercano son dos paneles municipales de los equipos de Vargas, Dube y Shapiro, y entre los dos cubren casi todo lo que un módulo de territorio, Estado y política necesita para 1988-2013. El resto es una colección de paquetes de artículos, cada uno con su recorte de años y de variables.

- **Repositorios.** De las 58 fichas, 36 son de acceso abierto (32 en Harvard Dataverse, 2 en Zenodo, 1 en Mendeley Data y 1 en el archivo de datos de Acemoglu en MIT), 1 es por solicitud (Tundidor, en Zenodo: el archivo está restringido; la ficha decía abierto y se corrigió) y 21 están en openICPSR/ICPSR (descarga con cuenta gratuita, confirmada en el verificador).
- **Tipo y calidad.** 48 son paquetes de replicación; 7 son paneles compilados por un autor; 2 son series; 1 es un corpus de microdatos de texto. 38 tienen calidad alta (artículo revisado por pares en una revista de primer nivel), 17 media y 3 baja (índices construidos por el propio autor, sin revisión por pares identificada).
- **Verificación.** Tras el verificador (5-dic): 36 fichas `accesible` (API de Dataverse, Zenodo o Mendeley, o descarga directa), 21 `requiere_registro` (openICPSR/ICPSR: la ficha abre en un navegador real, la descarga pide cuenta), 1 `solo_pagina` (Tundidor, archivo restringido), 0 `no_encontrado` y 0 `pendiente`. Detalle en «## Verificación».
- **Módulos que más alimentan** (conteo de fichas): `parametros` 33, `territorio` 25, `estado` 20, `sociedad` 20, `economia` 20, `politica` 19, `externo` 12, `ilegal` 11, `alianzas` 10, `tierra` 10, `fiscal` 7. Lo flaco: `opinion` 3, `religion` 2 y `medios` 1.
- **Cobertura temporal.** El grueso va de 1988 a 2015. Quince fichas empiezan en 1990 o antes, pero casi todas son nacionales, departamentales o cortes de un solo año. A escala municipal y anual, el piso es 1980 (Ahmed y coautores) y 1984-1985 (Ortega Poveda); ver «Qué falta».

Lo ya catalogado por otros agentes que este barrido confirma como parte del mapa (no se repite):

| id en otro catálogo | Qué es |
|---|---|
| `f13-ars-2013-monopolio-violencia-votos` | Acemoglu, Robinson y Santos (JEEA 2013): votaciones 1991-2006 y presencia armada por municipio. Hecho nuevo: en `presence.dta` hay 1.131 municipios y 35 variables (presencia de guerrilla y paramilitares acumulada en periodos que empiezan en 1997, según los nombres par_9701, par_9705 y par_9707d; coca y amapola, Gini de tierra, up86 —por su nombre, el voto de la UP en 1986—, eficiencia de la justicia, NBI, altura); `presence_timev.dta` trae 3.393 filas (1.131 municipios por tres cortes de tiempo) |
| `f13-agjr-2015-capacidad-estatal-red` | Acemoglu, García-Jimeno y Robinson (AER 2015). Existe una copia en openICPSR (E112972, DOI confirmado en DataCite) |
| `daly-alcaldes-ligados-paramilitares-1988-2015`, `nieto-matiz-colusion-criminal-capacidad-estatal-municipal` (F12A) | Alcaldes ligados a paramilitares y debilitamiento deliberado del Estado local |
| `f13-dube-vargas-2013-commodities-conflicto`, `f13-angrist-kugler-2008-coca-ingreso-conflicto` | Estudios con parámetros; este barrido añade sus datos (ver abajo) |
| `armand-atwell-gomes-reach-of-radio` (F09), `algan-cahuc-2010-confianza-heredada` (F11) | Paquetes en openICPSR de otros módulos |

## 2. La columna vertebral (6 fuentes o bloques)

Orden por cuántos módulos alimentan.

1. **Panel municipal de Bazzi, Blair, Blattman, Dube, Gudgeon y Peck (2022)** (`f14-bazzi-et-al-2022-panel-conflicto-municipal`). Municipio-año 1991-2004, 687 columnas: 22 resultados de violencia del año siguiente (choques, ataques de gobierno, paramilitares y guerrilla) y 455 predictores con rezagos. Junta en un archivo los choques de precios (café, petróleo, carbón, oro, plata, platino, coca andina) por exposición municipal, bases militares de EE. UU., finanzas del DNP, presencia estatal, elecciones y herencia colonial. Alimenta `territorio`, `estado`, `ilegal`, `politica`, `externo` y `fiscal`. CC0.
2. **Panel fiscal y de violencia de Ch, Shapiro, Steele y Vargas (2018)** (`f14-ch-shapiro-steele-vargas-2018-impuestos-y-conflicto-municipal`). 1.182 municipios, 1988-2013: ingresos propios, predial, industria y comercio, regalías, transferencias, gasto por sector, concentración electoral y acciones por grupo armado. Alimenta `fiscal`, `estado`, `territorio` y `politica`. Prohibida su redistribución fuera de Dataverse.
3. **Paquete de Acemoglu, Robinson y Santos (2013)** (`f13-ars-2013-monopolio-violencia-votos`, ya en F13). Junta votaciones por municipio de Senado, Cámara y Presidencia 1991-2006 con presencia armada acumulada desde 1997. Alimenta `politica`, `alianzas` y `territorio`.
4. **Paquete de Acemoglu, García-Jimeno y Robinson (2015)** (`f13-agjr-2015-capacidad-estatal-red`, ya en F13). Capacidad estatal local como red de municipios, con instrumentos de 1560, 1843 y 1918. Alimenta `estado`, `territorio` y `parametros`.
5. **Políticos locales y actores armados: Daly (2021) y Fergusson, Querubín, Ruiz y Vargas (2021)** (`daly-alcaldes-ligados-paramilitares-1988-2015` en F12A y `f14-fergusson-querubin-ruiz-vargas-2021-elecciones-locales-y-violencia`). Alcaldías 1988-2015 y 1997-2011, con márgenes de victoria como diseño. Alimentan `politica`, `alianzas` y `territorio`.
6. **Coca, erradicación y violencia: Prem, Vargas y Mejía (2023) y Campos-Contreras, Nieto-Matiz y Schenoni (2025)** (`f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica`, `f14-campos-nieto-matiz-schenoni-2025-aspersion-aerea-y-violencia`; con apoyo de `f14-alvarez-2024-homicidio-actores-ilegales-y-coca-mensual-2012-2019`). Coca municipal 2008-2018, aspersión y violencia 2000-2015 y homicidios mensuales 2012-2019. Alimentan `ilegal`, `territorio` y `estado`.

### Cómo se usaría cada una

**1. Panel de Bazzi et al. (2022).**
- *Entrada.* Las trayectorias de precios internacionales por exposición municipal (café por intensidad cafetera, petróleo por producción de 1988, carbón y metales por reservas de 1978) son los choques exógenos que mueven la violencia en `territorio`; sirven para construir el vector de choques del módulo `externo` con historia real de 1991 a 2004.
- *Calibración.* Nivel y reparto de ataques por actor (gobierno, paramilitares, guerrilla), frecuencia de focos persistentes de violencia y relación con presencia estatal (juzgados, notarías, cárceles, hospitales, escuelas, inspecciones de policía, oficinas de impuestos).
- *Validación.* Un modelo de control territorial debe reproducir lo que el resumen del artículo reporta: focos persistentes de violencia y que los historiales desagregados de violencia predicen mejor que un autorregresivo simple.
- *Parámetro.* Las elasticidades violencia-precio y violencia-bases militares están en el apéndice del artículo; no las extraje. Los nombres de variable coinciden con los diseños de Dube y Vargas y de Dube y Naidu (es una inferencia por nombres que hay que confirmar).

**2. Panel de Ch et al. (2018).**
- *Calibración.* Ingresos propios (predial, industria y comercio), regalías y transferencias por municipio, y gasto por sector, 1988-2013. Atiende la limitación L4 del diagnóstico (el motor actual no tiene gobiernos territoriales ni capacidad estatal: cada peso de gasto se vuelve bien público).
- *Validación.* La respuesta del recaudo local al nivel de violencia por grupo armado (FARC, ELN, AUC, paramilitares).
- *Parámetro.* La sensibilidad del recaudo a la violencia está en la tabla principal del artículo; no la extraje.
- *Estructura.* Reglas de reparto (SGP, regalías por mineral) para el módulo `fiscal`.

**3 y 4. Acemoglu y coautores.** Los parámetros ya están en F13 (voto de terceros +16,6 y +16,2 puntos en 2002 y 2006 en zonas de alta presencia paramilitar; complementariedad estratégica 0,02 entre agencias estatales; −3 puntos de pobreza en equilibrio parcial y −11 en general al subir los municipios bajo la mediana). Aquí se añade cómo usar los datos: `presence.dta` fija la presencia armada inicial por municipio; la matriz de adyacencia fija los vecinos entre los que se contagian la capacidad estatal y la violencia.

**5. Daly y Fergusson et al.**
- *Parámetro.* Fergusson et al. (AJPS 2021): la victoria estrecha de un partido de izquierda antes excluido en una alcaldía aumenta la violencia paramilitar en una desviación estándar; la guerrillera no cambia. Es el acople «apertura política que amenaza a élites con ventaja en violencia produce violencia armada aliada a ellas».
- *Calibración.* Probabilidad de que gane un candidato ligado a armados (Daly, F12A) y distribución de márgenes de victoria.
- *Validación.* La trayectoria de la violencia paramilitar por elección local (1997, 2000, 2003, 2007 y 2011).

**6. Coca y erradicación.**
- *Entrada.* Precios de la coca (hoja, pasta e hidrocloruro, 2005-2018, sin 2017) y las palancas del gobierno: erradicación aérea y manual, sustitución (PNIS).
- *Calibración.* Coca por municipio (2008-2018) y hectáreas históricas (2000-2015).
- *Validación.* Que la aspersión eleve la violencia paramilitar y de crimen organizado y no la insurgente (resumen de Campos et al.); que el anuncio de pagos a cultivadores eleve las siembras (Prem et al.).
- *Parámetro.* La magnitud de cada efecto está en las tablas principales de los artículos; no la extraje.

### Fuentes de apoyo de alto valor (todas en el catálogo F14)

- **Ahmed, Johnson y Vásquez-Cortés (2025).** Panel municipal 1980-2012 con titulación colectiva, ataques por actor desde 1980, presencia estatal, herencia colonial, invasiones de la ANUC (1971-78) y presencia armada de 1985. Es el panel municipal más largo que bajé; mis sumas por año (ataques paramilitares 295, 80 y 883 en 1985, 1990 y 2000; guerrilleros 26, 996 y 837) quedan como parámetros de validación.
- **Ortega Poveda (2024).** Panel 1985-2005, votos de concejo 1984-2003 (29 MB), casos del Observatorio de Memoria y Conflicto y población DANE 1985-2017.
- **Arjona, Chacón y García-Montoya (2025).** Asesinatos de políticos locales desde 1980: en la tabla que bajé suman 402 en los ochenta, 675 en los noventa, 579 en los 2000, 154 en los 2010 y 45 en 2020-2023.
- **Alles, Pachón y Muñoz (2021) y Navia (2024).** Listas de Cámara y Senado por departamento 1970-2002 y número efectivo de partidos y facciones 1958-1990: son lo que hay en `politica` para el Frente Nacional y los ochenta.
- **Osorio (2023).** Contiene el panel municipal 1988-2005 de 998 municipios con las variables de Dube y Vargas (café, petróleo, minerales, coca) y seis medidas de presencia armada que coinciden poco entre sí (en el artículo publicado, que compara siete medidas, el Jaccard llega como máximo a 28,7 % con actores agregados y baja a 14,4 % con grupos específicos; las cifras de 37,1 % y 18,6 % son de la descripción del depósito, una versión previa con seis medidas).
- **Acemoglu, Fergusson, Robinson, Romero y Vargas (2020), «falsos positivos».** Incentivos fuertes sobre una métrica observable (bajas) dentro del Ejército: parámetro de los motivos de quienes se saltan las reglas.
- **Acemoglu, García-Jimeno y Robinson (2012), «Eldorado».** Alfabetización 1918 y 1938, vacunación, electricidad, acueducto y alcantarillado de 1938, pobreza 1993 y 2005: lo único anterior a 1970 a escala municipal.
- **Tundidor (2026), Astorga (2024) y Díaz Pabón (2022).** Gini de tierra y analfabetismo departamental de 1950, 1960 y 1970 (Tundidor: el archivo tiene acceso restringido y se entrega por solicitud; hoy no se puede descargar); Gini nacional 1920-2011; protesta, violencia y variables macro 1948-2016.

## 3. Choques externos y nuevos movimientos sociales (agregado del 5-dic)

Lo que este barrido aporta para que las ecuaciones reaccionen a algo más que precios y tasas:

- **Terceros (EE. UU., Venezuela, empresas).** Bases y ayuda militar de EE. UU. (variables `usmil_*` en el panel de Bazzi et al.), Plan Colombia y aspersión (Dion y Russler 2008; Campos et al. 2025), anuncio del PNIS (Prem et al. 2023), contratos de seguridad entre empresas extractivas y el Estado 2000-2020 (Shenk 2026), migración venezolana (Bahar, Cowgill y Guzmán 2023; Urbina, Rozo, Moya e Ibáñez 2023; Castaño y Mesa-Guerra 2025; Rozo y Vargas 2021) y actores transnacionales contra derechos (21 de 792 en Payne 2026).
- **Tecnología.** Un experimento con anuncios de Facebook enviados a más de cuatro millones de votantes que subió los reportes de irregularidades (Garbiras-Díaz y Montenegro 2022), acceso a centros urbanos y productividad agrícola (Pellegrina y Gafaro), costos de transporte (Allen et al. 2024) y un antecedente histórico de adopción lenta (carreta en el siglo XIX, Durán y Guerra-España 2026). Los parámetros de Bass y los umbrales de Granovetter y Centola están en F13.
- **Movimientos sociales.** Protestas de CINEP 1948-2016 (Díaz Pabón), resistencia civil y violencia rebelde 1985-2005 (Ortega Poveda), asesinato de líderes sociales 2017-2019 (Albarracín et al. 2023), titulación colectiva a comunidades negras y ataques paramilitares (Ahmed et al. 2025), invasiones de la ANUC en 1971-78 y 107 actores colombianos contra derechos de minorías, 33 de ellos religiosos (Payne 2026).
- **Choques naturales y sanitarios.** Lluvia y temperatura municipales en los paneles de Bazzi et al. y Osorio; malaria y erradicación hacia 1955 (Bleakley 2010); pandemia y regularización de migrantes (Urbina et al. 2023). No encontré paquete para El Niño, La Niña, terremotos o avalanchas con datos municipales históricos (ver «Qué falta»).

## 4. Tabla de fuentes

Acceso: «abierto» es descarga sin cuenta, comprobada; «registro gratuito» son los paquetes de openICPSR/ICPSR (la ficha se abre con un navegador real y la descarga pide una cuenta gratuita, confirmado en el verificador); «solicitud» es un archivo restringido que hay que pedir. Uso: los de la clasificación del encargo. Calidad: alta es artículo revisado en revista de primer nivel con datos abiertos; media es compilación o depósito sin revista identificada o con solo parte de los datos; baja es índice del propio autor.

### Conflicto armado, control territorial y violencia

| Fuente (id del catálogo) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Panel municipal de violencia y factores de riesgo de Colombia (Colombia_prepped), paquete de «… (`f14-bazzi-et-al-2022-panel-conflicto-municipal`) | municipio-anual; 1991-2004 | abierto | calibracion, validacion, entrada | alta |
| Panel municipal 1988-2005 con las variables del diseño de Dube y Vargas y seis medidas de pres… (`f14-osorio-2023-panel-dube-vargas-y-seis-bases-de-actores-armados`) | municipio-anual; 1988-2005 | abierto | calibracion, validacion, entrada, parametro | alta |
| Resistance and Repression: panel municipal 1985-2005 de resistencia civil y violencia rebelde,… (`f14-ortega-poveda-2024-resistencia-civil-y-represion-rebelde-1985-2005`) | municipio-anual; 1985-2005 | abierto | calibracion, validacion, parametro | alta |
| Land Titling, Race, and Political Violence (`f14-ahmed-johnson-vasquez-cortes-2025-titulacion-colectiva-y-ataques-1980-2012`) | municipio-anual; 1980-2012 | abierto | calibracion, validacion, parametro, entrada | alta |
| Do All Good Things Go Together? Ayuda al desarrollo y violencia insurgente (`f14-weintraub-2016-ayuda-al-desarrollo-y-violencia-insurgente-1988-2010`) | municipio-anual; 1988-2010 | abierto | parametro, validacion | alta |
| The Impact of Political Assassinations on Turnout (`f14-arjona-chacon-garcia-montoya-2025-asesinatos-de-politicos-locales`) | municipio-anual; 1934-2023 | abierto | validacion, calibracion, parametro | alta |
| Local Competitive Authoritarianism and Post-Conflict Violence (`f14-albarracin-milanese-valencia-wolff-2023-asesinato-de-lideres-sociales`) | municipio; 2017-2019 | abierto | validacion, calibracion | media |
| Is Murder Bad for Business? Panel municipal 1995-2010 de homicidios, votos de Uribe, transfere… (`f14-rozo-2018-homicidios-y-empresas-manufactureras`) | municipio-anual; 1995-2010 | abierto | parametro, validacion | alta |
| The Perils of High-Powered Incentives (`f14-acemoglu-fergusson-robinson-romero-vargas-2020-falsos-positivos`) | municipio-anual; 2000-2010 | registro gratuito | parametro, validacion | alta |
| The Human Capital Peace Dividend (`f14-prem-vargas-namen-2023-dividendo-de-paz-en-capital-humano`) | municipio y año; años por confirmar | registro gratuito | parametro, validacion | alta |
| How Peace Saves Lives: víctimas de minas antipersonal 2007-2019 y negociación de paz (`f14-perilla-prem-purroy-2023-minas-antipersonal-y-paz`) | municipio-anual; 2007-2019 | registro gratuito | parametro, validacion | alta |

### Economía ilegal y política antidrogas

| Fuente (id del catálogo) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| The Rise and Persistence of Illegal Crops (`f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica`) | municipio-anual; 2008-2018 | abierto | calibracion, validacion, entrada, parametro | alta |
| Spraying Conflict: aspersión aérea de coca y violencia armada, panel municipal 2000-2015 (`f14-campos-nieto-matiz-schenoni-2025-aspersion-aerea-y-violencia`) | municipio-anual; 2000-2015 | abierto | parametro, validacion, calibracion | alta |
| Eradication Efforts, the State, Displacement and Poverty (`f14-dion-russler-2008-coca-y-erradicacion-en-el-plan-colombia`) | departamento; 2001-2005 | abierto | parametro, validacion | media |
| Rural Windfall or a New Resource Curse? Datos de replicación (`f14-angrist-kugler-2008-datos-de-coca-mortalidad-y-ocupacion`) | departamento-anual-sexo-edad; 1990-2000 | abierto | parametro, validacion | alta |
| Homicide and illegal actors in Colombia 2012-2019 (`f14-alvarez-2024-homicidio-actores-ilegales-y-coca-mensual-2012-2019`) | municipio-mes; 2012-2019 | abierto | validacion, calibracion | media |
| Local Incentives and National Tax Evasion (`f14-saavedra-romero-2021-mineria-ilegal-por-satelite-y-reforma-de-regalias`) | municipio y pixel de imagen satelital; años por confirmar | abierto | parametro, estructura | alta |

### Estado, fiscal y reglas

| Fuente (id del catálogo) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Endogenous Taxation in Ongoing Internal Conflict (`f14-ch-shapiro-steele-vargas-2018-impuestos-y-conflicto-municipal`) | municipio; 1988-2013 | abierto | calibracion, validacion, parametro | alta |
| Enforcing Wealth Taxes in the Developing World (`f14-londono-velez-avila-mahecha-2021-evasion-del-impuesto-al-patrimonio`) | contribuyente; 2015-2017 | registro gratuito | parametro, calibracion | alta |
| Manipulation of Social Program Eligibility (`f14-camacho-conover-2011-manipulacion-del-sisben`) | hogar; años por confirmar | registro gratuito | parametro, validacion | media |
| Buying a Blind Eye: donaciones de campaña, aplicación de la ley y deforestación por municipio (`f14-harding-prem-ruiz-vargas-2024-donaciones-de-campana-y-deforestacion`) | municipio; años por confirmar | abierto | parametro, validacion | alta |
| Roadblocks: How Property Rights Undermine Development in Colombia: datos administrativos, encu… (`f14-holland-2022-derechos-de-propiedad-y-obstaculos-a-la-infraestructura`) | proyecto de infraestructura, encuestado y país; años por confirmar | abierto | parametro, estructura | media |
| Formalizing Corporate Counterinsurgency (`f14-shenk-2026-contratos-de-seguridad-entre-el-estado-y-empresas-extractivas`) | contrato o empresa-año; 2000-2020 | abierto | validacion, estructura | media |
| Risk Protection, Service Use, and Health Outcomes under Colombia's Health Insurance Program fo… (`f14-miller-pinto-vera-hernandez-2013-regimen-subsidiado-de-salud`) | hogar e individuo; 2003-2005 | registro gratuito | parametro | alta |

### Política y elecciones

| Fuente (id del catálogo) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| The Real Winner's Curse: elecciones de alcaldía 1997-2011 y violencia paramilitar por municipio (`f14-fergusson-querubin-ruiz-vargas-2021-elecciones-locales-y-violencia`) | municipio-elección-candidato; 1997-2011 | abierto | parametro, validacion, calibracion | alta |
| The Burden of Election Logistics (`f14-alles-pachon-munoz-2021-votos-por-lista-y-departamento-1970-2002`) | departamento-elección-lista; 1970-2002 | abierto | calibracion, validacion, parametro | alta |
| Número efectivo de partidos y de facciones por departamento, Senado y Cámara, 1958-1990 (`f14-navia-2024-fragmentacion-partidista-congreso-1958-1990`) | departamento-elección; 1958-1990 | abierto | calibracion, validacion, parametro | media |
| Small Aggregates, Big Manipulation (`f14-rueda-2017-compra-de-votos-y-tamano-de-mesa`) | mesa o puesto de votación; años por confirmar | abierto | parametro, validacion | alta |
| Political Agency, Election Quality, and Corruption (`f14-rueda-ruiz-2020-compra-de-votos-y-sanciones-disciplinarias`) | puesto de votación o municipio; años por confirmar | abierto | parametro | media |
| All Eyes on Them: experimento de campo sobre vigilancia ciudadana e integridad electoral (elec… (`f14-garbiras-diaz-montenegro-2024-vigilancia-ciudadana-de-elecciones`) | municipio y puesto de votación; 2015-2019 | registro gratuito | parametro, validacion | alta |
| ParlaIbero-CO: discursos de la Cámara de Representantes de Colombia, 2000-2025 (`f14-rodrigues-silveira-2026-discursos-de-la-camara-parlaibero-co`) | intervención; 2000-2025 | abierto | validacion, calibracion | alta |
| Brothers or Invaders? How Crisis-Driven Migrants Shape Voting Behavior (`f14-rozo-vargas-2021-migrantes-venezolanos-y-comportamiento-electoral`) | municipio; años por confirmar | abierto | parametro, validacion | alta |

### Tierra y herencia colonial

| Fuente (id del catálogo) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Land, Opportunism, and Displacement in Civil Wars (`f14-tellez-2022-tierra-oportunismo-y-desplazamiento`) | municipio-anual; años por confirmar | abierto | parametro, validacion, calibracion | alta |
| Control, Dispute, and Concentration of Land During Civil War (`f14-fortou-johansson-munoz-mora-2023-control-armado-y-tierra-en-uraba`) | predio y vereda; años por confirmar | abierto | validacion, parametro | media |
| Land Restitution and Deforestation in Colombia (`f14-peralta-boltz-delacote-2025-restitucion-de-tierras-y-deforestacion`) | municipio; años por confirmar | abierto | parametro, validacion | media |
| Historical Land Inequality and Illiteracy Database for the Americas, 1950-1970 (Colombia por d… (`f14-tundidor-2026-gini-de-tierra-y-analfabetismo-1950-1970`) | departamento-década; 1950-1970 | solicitud | calibracion, validacion | media |
| Party politics amid civil war (`f14-lara-rodriguez-2022-partidos-brutalidad-narcotrafico-y-corrupcion`) | municipio; 2010-2019 | abierto | validacion | baja |
| Structure of a Countryside at War (`f14-lara-rodriguez-2022-estructura-del-campo-en-guerra`) | municipio; 2010-2019 | abierto | validacion | baja |
| Finding Eldorado: Slavery and Long-run Development in Colombia, datos y código de replicación… (`f14-acemoglu-garcia-jimeno-robinson-2012-eldorado-esclavitud-y-desarrollo`) | municipio; 1918-2005 | abierto | estructura, calibracion, parametro | alta |

### Sociedad, religión e historia larga

| Fuente (id del catálogo) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Mobilisation and Armed Conflict (`f14-diaz-pabon-2022-protesta-y-conflicto-armado-colombia-1948-2016`) | nacional-anual; 1948-2016 | abierto | validacion, calibracion | media |
| Right-against-Rights Actors in Latin America (`f14-payne-2026-actores-contra-derechos-en-america-latina`) | actor u organización; 1908-2024 | abierto | estructura, validacion | media |
| Expropriation of the Church's wealth and political conflict in 19th century Colombia (`f14-uribe-castro-2019-expropiacion-de-la-iglesia-y-conflicto-siglo-xix`) | por confirmar; años por confirmar | registro gratuito | parametro, estructura | alta |
| Why Was the Wheel (Not) Used in the Andes? Adopción del transporte en carreta en la Colombia d… (`f14-duran-guerra-espana-2026-carretas-y-transporte-siglo-xix`) | por confirmar; años por confirmar | registro gratuito | estructura, parametro | alta |
| The Political Economy of Commodity Cartel Formation (`f14-bucheli-2025-cartel-del-cafe-colombia-brasil-1930-1940`) | por confirmar; 1930-1940 | registro gratuito | estructura, parametro | media |
| Long-Term Income Inequality in Latin America (`f14-astorga-2024-desigualdad-de-ingreso-latinoamerica-1920-2011`) | nacional; 1920-2011 | registro gratuito | calibracion, validacion | media |
| Malaria Eradication in the Americas (`f14-bleakley-2010-erradicacion-de-la-malaria-1955`) | por confirmar; años por confirmar | registro gratuito | parametro | alta |
| Risk Pooling, Risk Preferences, and Social Networks (`f14-attanasio-barr-cardenas-2012-redes-sociales-y-reparto-del-riesgo`) | individuo y grupo de reparto del riesgo; años por confirmar | abierto | parametro | alta |

### Economía, migración y política social

| Fuente (id del catálogo) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Firm Dynamics, Job Turnover, and Wage Distributions in an Open Economy (`f14-cosar-guner-tybout-2016-dinamica-de-empresas-y-apertura-comercial`) | establecimiento; años por confirmar | registro gratuito | calibracion, parametro, estructura | alta |
| Trade, Quality Upgrading, and Input Linkages (`f14-eslava-fieler-xu-2018-eslabonamientos-de-insumos-y-calidad`) | empresa; hasta 1991 | registro gratuito | parametro, calibracion | alta |
| Trade, Farmers' Heterogeneity, and Agricultural Productivity (`f14-pellegrina-gafaro-2022-comercio-y-productividad-agricola`) | finca y municipio; años por confirmar | registro gratuito | parametro, calibracion | alta |
| The Traveling Trucker Problem (`f14-allen-atkin-cantillo-hernandez-2024-camioneros-y-costos-de-transporte`) | viaje de camión; años por confirmar | registro gratuito | parametro, estructura | media |
| Refugee Entrepreneurship: registro completo de empresas de Colombia por año de creación, con l… (`f14-bahar-cowgill-guzman-2023-emprendimiento-de-refugiados-venezolanos`) | empresa registrada en cámara de comercio; 2015-2021 | registro gratuito | parametro, validacion | alta |
| Least Protected, Most Affected (`f14-rozo-moya-ibanez-2023-regularizacion-de-migrantes-y-pandemia`) | hogar o individuo; 2020-2021 | registro gratuito | parametro | alta |
| The Fiscal Impact of Immigration (`f14-castano-mesa-guerra-2025-impacto-fiscal-de-la-inmigracion-venezolana`) | por confirmar; 2013-2018 | abierto | parametro, calibracion | media |
| Reconstructing Subnational Labor Indicators in Colombia (1993-2026) (`f14-vera-jaramillo-2026-indicadores-laborales-subnacionales-1993-2026`) | departamento-mes; 1993-2026 | abierto | validacion | baja |
| Vouchers for Private Schooling in Colombia (`f14-angrist-bettinger-kremer-vales-educativos-paces`) | estudiante; años por confirmar | registro gratuito | parametro | alta |
| Subsidizing Vocational Training for Disadvantaged Youth in Colombia (`f14-attanasio-kugler-meghir-2011-jovenes-en-accion`) | joven; desde 2005 | registro gratuito | parametro | alta |
| Upstream and Downstream Impacts of College Merit-Based Financial Aid for Low-Income Students (`f14-londono-velez-rodriguez-sanchez-2020-ser-pilo-paga`) | estudiante; años por confirmar | registro gratuito | parametro | alta |


## 5. Qué falta

1. **Paquetes que busqué y no encontré.** Dube y Vargas (REStud 2013), Dube y Naidu (Journal of Politics 2015), Mejía, Restrepo y Rozo (World Bank Economic Review 2020) y Weintraub, Vargas y Flores (Research & Politics 2015). De Fergusson, Vargas y Vela («Sunlight Disinfects?») solo hay un registro del repositorio de la Universidad del Rosario (`10.48713/10336_10948`), sin datos. Hice búsquedas por autor en Dataverse y por título exacto en DataCite: 0 conjuntos de datos para los cuatro primeros. El paquete de la revista de Dube y Vargas debe estar en el sitio de la revista o en la página del autor, que no pude revisar. Las variables de su diseño están disponibles en el panel de Bazzi et al. y en el de Osorio, pero esos no son los archivos originales.
2. **1970-1987 a escala municipal.** No hay paquete con un panel municipal anual anterior a 1980. Lo que cubre esos años: listas de Cámara y Senado por departamento desde 1970 (Alles et al.), partidos y facciones desde 1958 (Navia), tres cortes de Gini de tierra y analfabetismo (1950, 1960, 1970; Tundidor, solo por solicitud), cortes de 1918 y 1938 (Eldorado) y series nacionales (Astorga 1920-2011; Díaz Pabón 1948-2016). Para 1970-1987 hay que ir a fuentes que no son paquetes de replicación: el panel CEDE (F06), el microdato de censos vía IPUMS (F11), CERAC y la Registraduría.
3. **Medios, religión y opinión.** Solo hay un corpus de discursos de la Cámara (2000-2025), un mapa de 107 actores colombianos contra derechos de minorías y una raíz del siglo XIX (expropiación de la Iglesia). Nada con voto evangélico, audiencias, ataques a periodistas o confianza que traiga paquete de replicación con datos colombianos; para eso están F09 y F11.
4. **Tecnología.** Casi no hay paquetes con celular, pagos digitales, factura electrónica, semillas, técnicas petroleras, rendimiento de la coca o automatización aplicados a Colombia. Lo único cercano es el experimento de Facebook en elecciones y los trabajos de transporte y acceso. Los datos de adopción están en F09 (MinTIC, DANE) y los modelos de difusión en F13.
5. **Choques naturales y sanitarios.** No hallé paquetes para El Niño y La Niña, avalanchas o terremotos con datos históricos municipales. Pista sin verificar: el protocolo de recuperación posterior al desastre de Armenia y Quindío (Zenodo, `10.5281/zenodo.23217991`), que Zenodo no me dejó abrir. La malaria (Bleakley) y la pandemia son los únicos choques sanitarios con paquete.
6. **Alianzas entre actores.** Hay documentación contractual (Shenk 2026) y electoral (Daly, ARS), pero no una base de pactos y alianzas con fecha. Pistas sin catalogar: los documentos individuales de la «Executive Agreements Database» de Hathaway y coautores sobre acuerdos EE. UU.-Colombia (por ejemplo `10.7910/DVN/0UQG51`, un memorando de portada en PDF) y un dataset de actores políticos de América Latina 1944-2010 de Mainwaring y Pérez-Liñán (`10.5064/F65Q4T1P`) cuya API devolvió 401.
7. **Páginas de autores.** Revisé el HTML de las de Sandra Rozo, Leopoldo Fergusson y Oeindrila Dube (Harris): no encontré enlaces a datos o replicación (pueden estar detrás de JavaScript). Los sitios de Google de otros autores que probé por una URL supuesta no existen o piden sesión; no conté ninguno como fuente.
8. **Datos reservados.** Rozo (2018), Londoño-Vélez y Ávila-Mahecha (2021), Camacho y Conover (2011) y Coşar, Guner y Tybout (2016) usan microdatos de DANE, DIAN o SISBEN que se consultan con acuerdo de confidencialidad (confirmado solo para Rozo, por su README; probable en los demás). Los paquetes solo permiten replicar la parte pública; no los traté como datos listos para usar.
9. **Licencias.** De los 32 depósitos de Harvard Dataverse, 26 son CC0 (uno con términos adicionales), 1 es CC BY 4.0, tres (Ch et al., Téllez y Harding et al.) prohíben distribuirlos fuera de Dataverse y dos (Fergusson et al. y Holland) piden contactar a los autores. Nada de eso va al repositorio: se cita el DOI y se descarga allí.

## 6. Advertencias de calidad

- **La presencia armada no tiene una sola medida.** Osorio (2023) compara varias bases (seis en el paquete, siete en el artículo) y encuentra que coinciden poco (artículo publicado: Jaccard de 28,7 % como máximo para guerrilla y paramilitares agregados y 14,4 % para grupos específicos, con siete medidas; la descripción del depósito, con seis medidas, dice 37,1 % y 18,6 %). Un modelo calibrado con una sola fuente hereda su sesgo; conviene calibrar con la unión o contra varias.
- **Imputación.** El panel de Bazzi et al. imputa faltantes con regresión y efectos fijos de departamento (variables `mi_*` marcan los imputados): hay que filtrarlos si se quiere solo lo observado.
- **Cifras sin leer.** Los valores de efecto de cada artículo (elasticidades, puntos porcentuales) que no aparecen en el resumen no están extraídos. Solo hay cifras de los resúmenes (Fergusson et al.; Londoño-Vélez y Ávila-Mahecha; Angrist et al. sobre vales; Londoño-Vélez, Rodríguez y Sánchez), del conteo directo sobre archivos descargados (Arjona et al., Ahmed et al., Payne, ParlaIbero) y de F13 (ARS y AGJR).
- **Depósitos recientes de un solo autor** (Tundidor 2026, Vera-Jaramillo 2026, Lara-Rodríguez 2022, Alvarez 2024): sin revisión por pares identificada. Las series de Vera-Jaramillo están reconstruidas con aprendizaje automático y no sustituyen a la GEIH.
- **Las sumas por año** que reporto para Ahmed et al. y Arjona et al. son mis sumas sobre las tablas que bajé; no son cifras publicadas en los artículos.
- **No se descargó** ningún archivo de más de 50 MB; para el panel de Bazzi et al. (63 MB) leí por rango de bytes el encabezado y las últimas filas.

## 7. Cómo seguir

Dos tareas rendirían más que añadir fichas: (a) bajar y leer completos el panel de Bazzi et al. (`colombia_prepped.tab`) y el paquete de Ch et al., para fijar el número de municipios por año y los faltantes antes de calibrar; (b) ya hecho por el verificador (5-dic): se abrieron en navegador las 21 fichas de openICPSR/ICPSR (todas existen y coinciden; descargar sus archivos exige una cuenta gratuita) y se leyeron Zenodo y Mendeley (el 403 de Zenodo era temporal); queda abrir con cuenta los 21 paquetes para ver sus archivos y pedir el acceso de Tundidor.

## Verificación

Verificador adversarial «verif-F14», 5-dic-2026. Muestras en `trabajo-local/fuentes/verif-F14/` (nada dentro del repo; el mayor es el zip de Ch et al., de 52 MB). Catálogo corregido: `datos/catalogo/F14.json` (58 entradas, parsea como JSON, 58 id únicos, `verificado` de las 58 actualizado con fecha 2026-12).

**Resultado.** 36 `accesible`, 21 `requiere_registro`, 1 `solo_pagina`, 0 `no_encontrado`, 0 `pendiente`. Ninguna ficha se quitó de la columna vertebral: las que están en F14 (Bazzi et al., Ch et al., Fergusson et al., y coca y erradicación con Prem et al. y Campos et al.) existen y contienen lo que se afirma; ARS, AGJR y Daly pertenecen a los catálogos F13 y F12A y no se revisaron aquí.

**1. URL.** Se probaron las 92 URL del catálogo (58 de `url` y 34 de `url_datos`) con `curl -sIL` y con un GET de rango de 1 byte, y las 21 de openICPSR/ICPSR además con un navegador real.

| Familia | N | Código y tipo con curl | Con la vía correcta |
|---|---|---|---|
| doi.org a Harvard Dataverse (páginas) | 32 | 202 `text/html` (vacío: filtro anti-bots) | API de Dataverse: 200 `application/json` en las 32 |
| `url_datos` de Dataverse (datafile) | 32 | HEAD 403 (URL firmada de S3); GET de rango 206 (`text/tab-separated-values`, `application/zip`, `text/csv`, xlsx o shapefile según el archivo) | los 32 id existen en la lista de archivos de su depósito |
| doi.org a openICPSR/ICPSR y enlace directo | 21 | 403 `text/html` (Cloudflare; WebFetch también 403) | el navegador real abre las 21 fichas; la descarga redirige a `login.icpsr.umich.edu` |
| doi.org a Zenodo | 3 | 200 `text/html` (el 403 de la corrida anterior fue temporal) | API de Zenodo 200; 1 de 3 tiene el archivo restringido |
| Mendeley Data | 2 | 200 `text/html` | zip público de 10,2 MB por la API de Mendeley |
| economics.mit.edu (página y zip) | 2 | 200 `text/html` y 200 `application/zip` (588.251 bytes) | zip descargado y listado |

Las `url_datos` nuevas (Peralta, Vera-Jaramillo y Rozo-Vargas) se probaron: 206, 200 y 200.

**2. Datos de las fuentes principales (muestras reales).** Se descargaron y contaron Bazzi et al. (DDI y rango de bytes del archivo de 63 MB), Osorio, Ch et al. (zip de 52 MB), Fergusson et al., Ahmed et al., Prem et al., Campos et al. y Weintraub, más Arjona et al., Ortega Poveda, Alles et al., Navia, Díaz Pabón, Payne, Angrist y Kugler, Álvarez, Rozo (2018), Rozo y Vargas (2021), Vera-Jaramillo y el archivo de Eldorado. Las variables, los años y las unidades coinciden con la ficha, con estas diferencias o precisiones:
- Bazzi et al.: los predictores llevan el prefijo `rhs_` (por ejemplo `rhs_cofint`, no `cofint`); `origmun` trae códigos corruptos en el `.tab`; el panel es equilibrado (1.023 municipios × 14 años).
- Ch et al.: el panel anual largo es `PANEL_FISCAL.dta` (1.122 municipios × 20 años, 1993-2012, 429 variables); `PANEL_FISCAL_pc.dta` no tiene año. La cobertura 1988-2013 vale solo para el archivo ancho `ENDOGENOUS_TAXATION_V2.dta`.
- Osorio: `data_actors.csv` va de 1988 a 2018 y tiene 1.122 municipios (la ficha no traía el rango).
- Prem et al.: `MainData.tab` cubre 2011-2018; 2008-2018 es solo `MainData_Long.tab` (10 variables).
- Rozo y Vargas: ahora se sabe que el paquete trae 1.122 municipios, alcaldías 1997-2015, presidenciales 1994-2018 y economía municipal 1994-2018.
- Eldorado: son 8 scripts `.m`, no 7.

**3. Lo que no existía o no era lo que decía.**
- Tundidor (2026): la ficha decía acceso abierto; el depósito está restringido y exige una solicitud. Se cambió a `solicitud` y `solo_pagina`; hoy no se puede usar.
- Osorio (2023): el parámetro de similitud de Jaccard estaba mal atribuido (ver punto 4).
- Lara-Rodríguez (2022), partidos: se quitó el módulo `alianzas` (ver punto 5).
- Ninguna fuente quedó en `no_encontrado`: las 58 existen y sus DOI resuelven.

**4. Estudios y parámetros.** Las 8 fichas con parámetros se contrastaron con el texto del resumen del artículo (Crossref y OpenAlex) o con un recálculo sobre el archivo:

| Parámetro | Resultado |
|---|---|
| Osorio (2023): Jaccard 37,1 % y 18,6 % | **Falso para el artículo.** El resumen publicado (International Interactions 49(2):268-285) dice siete medidas, 28,7 % como máximo con actores agregados y 14,4 % con grupos específicos. Las cifras antiguas son de la descripción del depósito (versión previa con seis medidas). Corregido en el JSON y en la nota. |
| Fergusson et al. (2021): 1 DE de violencia paramilitar | Confirmado en el resumen (AJPS 65(1):52-68); la guerrillera no cambia, como dice la ficha. |
| Londoño-Vélez y Ávila-Mahecha (2021): 40 % del 0,01 % más rico evade | Confirmado en el resumen (AER: Insights 3(2):131-148): «two-fifths», con un tercio de la riqueza afuera. |
| Angrist et al. (2002): 10 puntos porcentuales en octavo grado | Confirmado en el resumen (AER 92(5):1535-1558), «primarily because they were less likely to repeat grades». |
| Ahmed et al.: 6 sumas por año de ataques | Recalculadas sobre el archivo; coinciden (295, 80, 883 paramilitares; 26, 996, 837 guerrilleros). |
| Arjona et al.: 5 sumas por década | Recalculadas; coinciden (402, 675, 579, 154, 45, y 21 antes de 1980). |
| Payne (2026): 107 actores colombianos, 33 religiosos | 107 confirmado; 33 es un piso porque 74 son `na/dk`. |
| Rodrigues-Silveira (2026): 464.805 intervenciones | Confirmado en el README y en `corpus_info.json`. |

Las 37 citas con DOI de revista se contrastaron con Crossref (título, revista, volumen, páginas y año): todas coinciden (donde el año de la cita difiere del de Crossref es porque Crossref trae el año de publicación en línea y la cita el del volumen). Las páginas y tablas de los parámetros son los resúmenes de los artículos; las tablas principales de los artículos no se leyeron.

**5. Base de alianzas.** F14 no contiene una base de alianzas. Las fichas que tenían el módulo `alianzas` son bases agregadas de eventos o de contratos y ninguna nombra personas con delitos. La única que atribuía conductas ilícitas a partidos (Lara-Rodríguez 2022, índices de brutalidad y corrupción del propio autor, sin fallo ni informe oficial) perdió el módulo `alianzas` y quedó marcada para no usarla en ese sentido. Quedan 10 fichas con el módulo.

**6. Lo que no se pudo verificar.**
- Los archivos de los 21 paquetes de openICPSR/ICPSR (exigen cuenta gratuita); solo se confirmó que la ficha existe y que su título, resumen y listado coinciden. Las 7 fichas que viven en el sitio nuevo de icpsr.umich.edu no muestran el listado de archivos.
- Los archivos grandes: Saavedra y Romero (zip de 539 MB y 10 `.rar`), Peralta et al. (256 MB), el corpus de ParlaIbero (507 MB), Bahar et al. (1,6 GB) y Col_data de Osorio (51 MB).
- El contenido de 12 fichas de Dataverse (solo metadatos y lista de archivos): Saavedra, Téllez, Fortou, las dos de Lara-Rodríguez, Rueda (dos), Harding, Shenk, Holland, Castaño y Attanasio-Barr.
- Las tablas principales de los artículos, de donde saldrían las elasticidades que la nota dice que no extrajo.

| fuente | estado | cómo | nota |
|---|---|---|---|
| `f14-bazzi-et-al-2022-panel-conflicto-municipal` | accesible | API Dataverse (200) + DDI + rango de bytes (63 MB) | Panel equilibrado: 14.322 = 1.023 municipios × 14 años (1991-2004), 687 columnas. Los predictores llevan prefijo rhs_ (corregido en variables). origmun tiene valores corruptos. |
| `f14-osorio-2023-panel-dube-vargas-y-seis-bases-de-actores-armados` | accesible | API Dataverse (200) + archivo descargado y contado | CORREGIDO el parámetro: el artículo publicado dice 28,7 % y 14,4 % (siete medidas); 37,1 % y 18,6 % eran de la descripción del depósito (versión previa). data_actors.csv = 1.122 municipios, 1988-2018. |
| `f14-ch-shapiro-steele-vargas-2018-impuestos-y-conflicto-municipal` | accesible | API Dataverse (200) + zip de 52 MB descargado, cabeceras .dta | Confirmados 1.182 × 5.876 y 1.122 × 81. Añadido PANEL_FISCAL.dta (22.440 filas, 1993-2012); PANEL_FISCAL_pc no tiene año. No redistribuir fuera de Dataverse. |
| `f14-fergusson-querubin-ruiz-vargas-2021-elecciones-locales-y-violencia` | accesible | API Dataverse (200) + archivo descargado y contado | 9.216 × 32; 5 elecciones (1997-2011). Parámetro de 1 DE confirmado en el resumen del artículo. Términos: contactar a los autores. |
| `f14-acemoglu-fergusson-robinson-romero-vargas-2020-falsos-positivos` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Ficha, autores y periodo 2000-2010 confirmados; fuentes CINEP, CERAC, Procuraduría, CEDE, DANE, DNP, ICFES. |
| `f14-ortega-poveda-2024-resistencia-civil-y-represion-rebelde-1985-2005` | accesible | API Dataverse (200) + archivo descargado y contado | 22.437 × 20, 1985-2005. |
| `f14-ahmed-johnson-vasquez-cortes-2025-titulacion-colectiva-y-ataques-1980-2012` | accesible | API Dataverse (200) + archivo descargado y contado | 37.026 × 101, 1.122 municipios, 1980-2012. Las 6 sumas de parámetros recalculadas coinciden. Aviso: 295 en 1985 contra 80 en 1990 en ataques paramilitares. |
| `f14-weintraub-2016-ayuda-al-desarrollo-y-violencia-insurgente-1988-2010` | accesible | API Dataverse (200) + archivo descargado y contado | 26.409 × 46, 1.166 municipios, 1988-2010; 11 filas sin año. |
| `f14-arjona-chacon-garcia-montoya-2025-asesinatos-de-politicos-locales` | accesible | API Dataverse (200) + archivo descargado y contado | 1.966 × 28, 695 municipios, 1934-2023. Las 5 sumas por década recalculadas coinciden (402/675/579/154/45). |
| `f14-albarracin-milanese-valencia-wolff-2023-asesinato-de-lideres-sociales` | accesible | API Dataverse (200) + archivo descargado y contado | 1.123 × 24, corte sin año. Crossref: 49(2):237-267. |
| `f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica` | accesible | API Dataverse (200) + archivo descargado y contado | MainData cubre 2011-2018 (8.736 × 77); MainData_Long 2008-2018 (12.012 × 10); precios 2005-2018 sin 2017. Todo coincide con la ficha. |
| `f14-campos-nieto-matiz-schenoni-2025-aspersion-aerea-y-violencia` | accesible | API Dataverse (200) + archivo descargado y contado | 17.952 × 82 = 1.122 municipios × 16 años (2000-2015). |
| `f14-dion-russler-2008-coca-y-erradicacion-en-el-plan-colombia` | accesible | API Dataverse (200) + archivo descargado y contado | 32 departamentos × 12 variables. |
| `f14-angrist-kugler-2008-datos-de-coca-mortalidad-y-ocupacion` | accesible | API Dataverse (200) + archivo descargado y contado | 12.544 × 11, 1990-2000. |
| `f14-alvarez-2024-homicidio-actores-ilegales-y-coca-mensual-2012-2019` | accesible | API Dataverse (200) + archivo descargado y contado | 96.712 × 24, 2012-2019. |
| `f14-rozo-2018-homicidios-y-empresas-manufactureras` | accesible | API Dataverse (200) + archivo descargado y contado | 17.952 × 6 (1.122 × 16 años, 1995-2010). Crossref: REStat 100(5):769-782. |
| `f14-saavedra-romero-2021-mineria-ilegal-por-satelite-y-reforma-de-regalias` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | Zip de 539 MB y 10 .rar: no se bajó; el rango de años sigue sin confirmar. |
| `f14-prem-vargas-namen-2023-dividendo-de-paz-en-capital-humano` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Ficha ICPSR 135341 abre; licencia CC BY 4.0 añadida; archivos no visibles. |
| `f14-perilla-prem-purroy-2023-minas-antipersonal-y-paz` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Time periods 2007-2019 y Colombia confirmados. |
| `f14-tellez-2022-tierra-oportunismo-y-desplazamiento` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | Datos en .rds sin abrir. Términos: no redistribuir fuera de Dataverse. |
| `f14-fortou-johansson-munoz-mora-2023-control-armado-y-tierra-en-uraba` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | Solo metadatos; el .tab (142 KB) no se re-leyó. |
| `f14-peralta-boltz-delacote-2025-restitucion-de-tierras-y-deforestacion` | accesible | API Zenodo (200); README.pdf bajado, zip de 256 MB no | Antes solo_pagina (403 temporal de Zenodo); ahora API 200. Zip de 256 MB sin bajar. DOI de la ficha es el conceptual. Los datos CEDE de entrada no se redistribuyen. |
| `f14-tundidor-2026-gini-de-tierra-y-analfabetismo-1950-1970` | solo_pagina | API Zenodo (200); archivo restringido, /files da 403 | CORREGIDO: acceso restringido por solicitud, no abierto. Sin archivos visibles. No sirve hasta que concedan el acceso. |
| `f14-lara-rodriguez-2022-partidos-brutalidad-narcotrafico-y-corrupcion` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | Índices del propio autor (no son fallo ni informe oficial): se quitó el módulo alianzas. |
| `f14-lara-rodriguez-2022-estructura-del-campo-en-guerra` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | Índices del autor, calidad baja; solo metadatos. |
| `f14-alles-pachon-munoz-2021-votos-por-lista-y-departamento-1970-2002` | accesible | API Dataverse (200) + archivo descargado y contado | 5.794 × 32, 10 elecciones entre 1970 y 2002. |
| `f14-navia-2024-fragmentacion-partidista-congreso-1958-1990` | accesible | API Dataverse (200) + archivo descargado y contado | 434 × 19, 11 años (1958-1990). |
| `f14-rueda-2017-compra-de-votos-y-tamano-de-mesa` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | Zip de 34 MB sin abrir; CC0 con términos adicionales. |
| `f14-rueda-ruiz-2020-compra-de-votos-y-sanciones-disciplinarias` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | Solo metadatos. |
| `f14-garbiras-diaz-montenegro-2024-vigilancia-ciudadana-de-elecciones` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Campo 6-sep a 28-oct-2019; recolección declarada 2015-2019; 698 municipios. Corregidos unidad y formato. |
| `f14-harding-prem-ruiz-vargas-2024-donaciones-de-campana-y-deforestacion` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | 251 archivos; no redistribuir fuera de Dataverse. |
| `f14-shenk-2026-contratos-de-seguridad-entre-el-estado-y-empresas-extractivas` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | Solo metadatos; panel de contratos 2000-2020 según el depósito. |
| `f14-holland-2022-derechos-de-propiedad-y-obstaculos-a-la-infraestructura` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | Solo metadatos; pide contactar a los autores. |
| `f14-camacho-conover-2011-manipulacion-del-sisben` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Ficha abre; resumen coincide. |
| `f14-londono-velez-avila-mahecha-2021-evasion-del-impuesto-al-patrimonio` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Parámetro confirmado en el resumen (dos quintos del 0,01 % más rico; un tercio de la riqueza en el exterior); periodo 2015-2017. |
| `f14-rodrigues-silveira-2026-discursos-de-la-camara-parlaibero-co` | accesible | API Dataverse (200) + README y corpus_info leídos | 464.805 intervenciones, 1.608 sesiones, 2000-03-21 a 2025-12-16, 463.201 de discurso: confirmado en README y corpus_info.json. |
| `f14-diaz-pabon-2022-protesta-y-conflicto-armado-colombia-1948-2016` | accesible | API Dataverse (200) + archivo descargado y contado | 69 × 49, 1948-2016. |
| `f14-payne-2026-actores-contra-derechos-en-america-latina` | accesible | API Dataverse (200) + archivo descargado y contado | 792 actores; 107 de Colombia; 33 religiosos pero 74 son «na/dk» (33 es un piso); fundación 1908-2024. |
| `f14-uribe-castro-2019-expropiacion-de-la-iglesia-y-conflicto-siglo-xix` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Ficha ICPSR 107803 abre; licencia CC BY 4.0 añadida. |
| `f14-duran-guerra-espana-2026-carretas-y-transporte-siglo-xix` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Time periods 1500-1900 (el resumen apunta al siglo XIX). Crossref: 86(3):805-839. |
| `f14-bucheli-2025-cartel-del-cafe-colombia-brasil-1930-1940` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Colombia y Brasil, 1930-1940 confirmados. |
| `f14-astorga-2024-desigualdad-de-ingreso-latinoamerica-1920-2011` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Seis países, 1920-2011 confirmados. |
| `f14-bleakley-2010-erradicacion-de-la-malaria-1955` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | El paquete cubre también EE. UU., Brasil y México. |
| `f14-cosar-guner-tybout-2016-dinamica-de-empresas-y-apertura-comercial` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Ficha abre; datos de establecimientos de Colombia. |
| `f14-eslava-fieler-xu-2018-eslabonamientos-de-insumos-y-calidad` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Ficha abre: original.zip (74 MB); manufactura anterior a 1991. |
| `f14-pellegrina-gafaro-2022-comercio-y-productividad-agricola` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Ficha ICPSR 145721 abre; periodo y archivos no visibles. |
| `f14-allen-atkin-cantillo-hernandez-2024-camioneros-y-costos-de-transporte` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Ficha abre; carpeta «Replication - Public». |
| `f14-bahar-cowgill-guzman-2023-emprendimiento-de-refugiados-venezolanos` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Archivo .dta de 1,6 GB (no se baja); 2015-2021. |
| `f14-rozo-moya-ibanez-2023-regularizacion-de-migrantes-y-pandemia` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Jul-2020 a dic-2021, individuos migrantes venezolanos. |
| `f14-rozo-vargas-2021-migrantes-venezolanos-y-comportamiento-electoral` | accesible | Navegador (Playwright): la ficha abre; la descarga pide login | Antes solo_pagina; ahora zip descargado. 1.122 municipios; alcaldías 1997-2015, presidenciales 1994-2018, economía 1994-2018. Formato corregido. |
| `f14-castano-mesa-guerra-2025-impacto-fiscal-de-la-inmigracion-venezolana` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | Solo metadatos (37 archivos); los .tab no se abrieron. |
| `f14-attanasio-barr-cardenas-2012-redes-sociales-y-reparto-del-riesgo` | accesible | API Dataverse (200); solo metadatos, lista de archivos y tamaño | Zip de 2,6 MB sin abrir; año del experimento sin confirmar. |
| `f14-miller-pinto-vera-hernandez-2013-regimen-subsidiado-de-salud` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Ficha abre; 2003-2005, miembros del hogar. |
| `f14-angrist-bettinger-kremer-vales-educativos-paces` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Parámetro (10 puntos porcentuales en octavo grado) confirmado en el resumen; archivos SAS. |
| `f14-attanasio-kugler-meghir-2011-jovenes-en-accion` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Ficha abre; resumen coincide. |
| `f14-londono-velez-rodriguez-sanchez-2020-ser-pilo-paga` | requiere_registro | Navegador (Playwright): la ficha abre; la descarga pide login | Ficha abre; resumen coincide. |
| `f14-vera-jaramillo-2026-indicadores-laborales-subnacionales-1993-2026` | accesible | API Zenodo (200) + zip de 17,7 MB descargado | Antes solo_pagina; ahora zip descargado: 13.332 filas (33 × 404 meses). 24 % de las filas con factor supuesto y 27 % con cobertura parcial. |
| `f14-acemoglu-garcia-jimeno-robinson-2012-eldorado-esclavitud-y-desarrollo` | accesible | curl -sIL (200 application/zip) + zip descargado y listado | Zip re-descargado: 14 .mat y 8 .m (la ficha decía 7). Los .mat no se abrieron. |
