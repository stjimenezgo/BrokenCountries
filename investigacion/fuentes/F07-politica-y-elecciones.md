# F07 · Fuentes para el módulo `politica` (elecciones, partidos, Congreso, oposición, aprobación, cortes y política armada)

> Agente «fuente-F07» · 5-dic-2026 · Catálogo: `datos/catalogo/F07.json` (52 entradas) · Muestras y descargas: `trabajo-local/fuentes/fuente-F07/` (fuera del repositorio)

## Resumen

- **Hay mucho material y casi todo es colombiano y abierto, pero está partido en tres capas.**
  1. Lo **municipal y largo** (elecciones 1958-2023, partidos, candidatos) está en el CEDE de los Andes y **es abierto (CC0) en su DataHub**: lo verificó el segundo pase (la primera versión de esta nota decía que había que pedirlo). El sitio protege los archivos con un desafío de prueba de trabajo: curl recibe 403, un navegador real entra.
  2. Lo **abierto y estructurado** está en datos.gov.co (Senado, Cámara, Consejo de Estado, Corte Constitucional, CNE) y cubre sobre todo **2010-2026**, no 1970-1990.
  3. Lo **causal** (qué hace un grupo armado con el voto, qué hace un político con el enemigo) vive en artículos con **paquete de replicación en Harvard Dataverse**, que se descargó y se leyó.
- **La política de 1970-1990 ya no es un hueco municipal.** La base del CEDE (abierta, v2.0) trae Presidencia, Senado, Cámara y asambleas desde 1958, concejos desde 1972 y alcaldías desde 1988, con código DANE. A escala nacional están el Political Database of the Americas (curules 1970-1998) y V-Dem (índices desde el siglo XIX).
- **Tres hechos que cambian cómo se calibra:**
  1. La serie de Invamer, la más larga de aprobación, **se interrumpió en agosto de 2025** («por primera vez en más de 30 años» no se hizo, dice la propia casa, por la nueva ley de encuestas) y **no hay cifras descargables de ninguna edición** (la edición 168 es un PDF sin datos). El archivo abierto de aprobación (EAD) termina en 2018.
  2. El dominio `cnecuentasclaras.com` (con .com) **redirige a un sitio ajeno**; el oficial es `cnecuentasclaras.gov.co`.
  3. La suma de los ingresos de campaña de 2019 en datos.gov.co da $53,5 billones: la base **no se puede usar sin limpiar**.

Convención de claves para unir con los módulos `territorio`, `estado`, `ilegal` y `tierra`: **código DANE del municipio** (4-5 dígitos). Aparece como `muni_code` (Fergusson et al.), `codmpio` (Daly), `codemun` (Arjona et al.), `MPIO_CCNCT` (plebiscito) y `nmpio` (resultados 2018).

## 1. Qué existe

### 1.1 Elecciones y partidos

- **CEDE, Universidad de los Andes.** Tres piezas hermanas:
  - *Resultados electorales de Colombia* (Torres, Barinas-Forero, Forero-Mesa, Sánchez, Tibavisco; Documentos CEDE 2026-16; v1.1.1 del 18-feb-2026): **128 bases** con la gran mayoría de las elecciones de alcaldes, concejos, asambleas, gobernaciones, Cámara, Senado y Presidencia, **1958-2023**. Parece la continuación de Pachón y Sánchez (2014), que llegaba a 2011 (el resumen no lo dice; es lo que indican las referencias cruzadas).
  - *Una caracterización histórica de los partidos políticos de Colombia: 1958-2022* (Documentos CEDE 2023-36): clasifica cada partido, movimiento o coalición en cinco dimensiones: ideología, grupos identitarios, tradicionalidad, nacionalización y longevidad.
  - *The Colombian Politicians Archive: 1958-2022* (Documentos CEDE 2026-54): 661.725 candidaturas de 452.404 personas, enlazadas con los resultados.
  - Acceso (verificado en el segundo pase): los tres conjuntos están **abiertos, con licencia CC0 1.0, en el DataHub de la Universidad de los Andes**: resultados electorales v2.0 (doi:10.71590/R2KLKI, 258 archivos .dta y .tab), clasificación de partidos v1.1 (doi:10.57924/XNHDBQ) y versión pública del archivo de políticos (doi:10.71590/TY2LEG). Solo la versión restringida del archivo de políticos (cédula y SISBEN) es por solicitud. Los PDF del repositorio y el DataHub exigen pasar un desafío de prueba de trabajo (curl da 403; un navegador real entra).
- **Political Database of the Americas (Georgetown).** Tablas HTML: presidenciales 1826-2010, Cámara 1931-1990 (porcentaje por partido), **curules por partido en Senado y Cámara 1970-1998** (de Dávila y Bejarano 1998), alcaldías por partido y región 1988-1997. Ejemplo medido: curules liberales en el Senado de 45 (1970) a 66 (1974) y 48 (1998); ANAPO con 38 en 1970.
- **Registraduría.** El portal rechaza curl (HTTP 403), pero abre en un navegador real: tiene la página «Histórico de resultados electorales» y un visor del Observatorio Electoral; no se halló descarga masiva. En datos.gov.co sí están los **resultados de 2018 por mesa** de Senado (5,19 millones de filas) y Cámara (4,14 millones), y los programas de gobierno de 1.132 elegidos locales.
- **MOE.** Libros de resultados (2015, Congreso 2018, presidenciales 2018 y 2022, locales 2023), en PDF.

### 1.2 Régimen, instituciones y líderes

- **V-Dem v16** (marzo de 2026, CC BY-SA 4.0): Colombia **1789-2025**. Se descargó y se extrajeron las 237 filas de Colombia. Índices que sirven al módulo: control estatal del territorio (`v2svstterr`), clientelismo (`v2xnp_client`), compra de votos (`v2elvotbuy`), institucionalización y cohesión de partidos, polarización, restricciones judiciales y legislativas al Ejecutivo, participación de la sociedad civil, violencia electoral, censura.
- **V-Party v2** (feb-2022): posición izquierda-derecha, populismo, clientelismo y fuerza organizativa por partido; evaluaciones de expertos 1970-2019; Colombia con 13 unidades de codificación. La descarga pasa por un formulario con correo electrónico (registro gratuito).
- **Archigos**: líderes 1875-2015 en el archivo verificado (v4.1; la v5.0 «hasta 2025» está anunciada pero su archivo de datos no se encontró).
- **DPI 2020 (BID)**: verificado en el segundo pase: 180 países, 1975-2020 (Colombia, 46 años), abierto en data.iadb.org (dta, xlsx y diccionario). La URL de la primera versión estaba mal; la corregida es publications.iadb.org/en/database-political-institutions-2020-dpi2020.

### 1.3 Aprobación presidencial

- **Executive Approval Database** (Carlin, Hartlyn, Hellwig, Love, Martínez-Gallardo, Singer y otros): el archivo de replicación de Martínez-Gallardo et al. (CC0) trae **100 observaciones trimestrales de Colombia, 1994-2018**. Media 49,2 %, mínimo 24,5 % (enero de 2018), máximo 73,8 % (julio de 2008).
- **Carlin et al. (2018)**: ciclo de aprobación de las presidencias latinoamericanas (luna de miel, desgaste, repunte final), con su paquete de replicación (CC0).
- **Invamer Poll**: **no hay cifras**: la única edición enlazada (168, ago-2025) salió sin datos por la nueva ley de encuestas y no se halló ninguna edición anterior descargable. Marcada «no_encontrado».

### 1.4 Congreso, control judicial y reglas

- **Congreso (datos.gov.co):**
  - votaciones de la plenaria del Senado: 16.733 votos de 202 senadores sobre 233 proyectos, 2017-2024;
  - directorio de senadores 2018-2022 (106 filas, con partido y votos);
  - proyectos de ley de la Cámara 2010-2026 (6.606; el Senado publica los suyos, 2.274);
  - representantes 2026-2027 (362 filas, mal alineadas).
- **Congreso Visible** (Uniandes): congresistas y proyectos desde 1998, votaciones y control político, **solo por la web**: no se halló descarga ni API.
- **Consejo de Estado:** 658 procesos de **pérdida de investidura** 1991-2021 (el título del conjunto dice 2022).
- **Presidencia:** 12.030 normas con sanción presidencial (10.538 decretos, 856 leyes, 30 actos legislativos).
- **Corte Constitucional:**
  - 29.551 sentencias 1992-oct 2026 (T 21.287; C 7.597; SU 667);
  - 203 exhortos al Congreso;
  - 115 decretos de la emergencia del Covid-19, con la decisión por artículo;
  - 46 sentencias del Fast Track de la paz.
- **Reglas de juego (texto):**
  - Ley 1909 de 2018 (Estatuto de la Oposición);
  - Actos Legislativos 01 de 2003, 01 de 2009 y 02 de 2015;
  - Ley 1475 de 2011;
  - Ley 130 de 1994;
  - Constitución de 1991 en Constitute.

### 1.5 Financiación de campañas

- Portal **Cuentas Claras** del CNE (2011 en adelante), sin descarga masiva visible.
- En datos.gov.co: ingresos de las locales de 2019 (188.171 filas) y gastos del Congreso 2022 (167.088 filas).
- Tableros de Transparencia por Colombia (2015-2022) que cruzan con la contratación pública (SECOP).
- Informes de la MOE y de Transparencia por Colombia sobre la presidencial de 2026.

### 1.6 Política armada (parapolítica y violencia electoral)

- **Oficial:**
  - Comisión de la Verdad, *Caso Parapolítica* (2022): **88 sentencias condenatorias 2006-2022** (35 contra senadores, 37 contra representantes, 16 contra gobernadores), 18 de 32 departamentos, 12 partidos y 16 estructuras de las AUC;
  - compilación de la Corte Suprema con el ICTJ (diciembre de 2007 a septiembre de 2010; 455 páginas).
- **Estudios con parámetros:** Acemoglu, Robinson y Santos (2013); Fergusson, Robinson, Torvik y Vargas (2016); Dube y Naidu (2015).
- **Paquetes de replicación (Dataverse):**
  - Fergusson, Querubín, Ruiz y Vargas (2021): alcaldías 1997-2011;
  - Daly: alcaldes con vínculos paramilitares;
  - Nieto-Matiz: efecto sobre el predial;
  - Arjona, Chacón y García-Montoya (2025): asesinatos de políticos locales;
  - Rueda (2017): compra de votos;
  - Duque-Salazar et al. (2026): experimento con 11.392 élites locales.
- **Plebiscito de 2016** por municipio (Lara-Rodríguez, 1.122 municipios) y encuesta de perfiles de votantes (Muñoz y Pachón).

## 2. Columna vertebral del módulo

| # | Fuente o familia | Por qué pesa |
|---|---|---|
| 1 | **CEDE: resultados electorales 1958-2023 + clasificación de partidos + archivo de políticos** | Es la única que da el sistema de partidos por municipio durante 65 años, con ideología e identidad de cada partido y la carrera de cada candidato. Alimenta estado inicial, calibración y validación, y se une con `territorio` por el código DANE. **Acceso verificado: abierto (CC0) en el DataHub de Uniandes, 258 archivos.** |
| 2 | **V-Dem v16 + V-Party v2** | Cubre 1970-2025 completos (y desde 1789) con índices comparables de clientelismo, control del territorio, partidos, polarización y cortes. Es lo que permite validar trayectorias sin depender de una encuesta. V-Dem abierta y descargada; V-Party exige un formulario con correo. |
| 3 | **Aprobación: EAD 1994-2018 + Carlin et al. 2018** (Invamer se quitó: sin cifras descargables) | Calibra y valida la única ecuación política que hoy tiene el modelo (la de aprobación). Hay serie trimestral abierta hasta 2018 (Carlin, hasta 2016); después hay hueco. |
| 4 | **Paquete de la parapolítica: Acemoglu-Robinson-Santos, Dube-Naidu, Fergusson et al. 2016 y 2021, Daly, Nieto-Matiz, Arjona et al. + sentencias (CEV, Corte Suprema)** | Es la evidencia causal de cómo un actor armado entra al sistema político (voto, concentración, captura del alcalde, sanción al partido). Da parámetros con su tabla y datos municipales listos para usar. |
| 5 | **Cortes y reglas: Corte Constitucional (29.551 sentencias), Consejo de Estado (pérdida de investidura), Ley 1909 y reformas electorales (AL 01/2003, AL 01/2009, AL 02/2015, Ley 1475/2011)** | Convierte «las cortes» y «la oposición» en actores con reglas verificables y cadencia medida. Es lo que hoy no existe en el modelo. |
| 6 | **Congreso abierto: votaciones del Senado, proyectos de ley, directorio y Congreso Visible** | Permite medir gobernabilidad: cuántos proyectos terminan en ley, cuánto votan juntas las bancadas. Cobertura corta (2010-2026) y con huecos. |

## 3. Tabla de fuentes

Calidad: alta = fuente primaria o paquete de replicación leído; media = cobertura parcial, compilación de tercero o juicio de expertos; baja = datos con errores evidentes.

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| **Elecciones y partidos** | | | | |
| Resultados electorales de Colombia (CEDE 2026, v2.0, 258 archivos) | municipio-opción de voto-elección, 1958-2023 (el 95 % de las contiendas ordinarias) | abierto, CC0, DataHub Uniandes (doi:10.71590/R2KLKI; desafío antibots) | entrada, calibración, validación | alta |
| Base de resultados electorales CEDE 1958-2011 (Pachón y Sánchez 2014) | municipio, 1958-2011 (antecedente; la cubre la v2.0) | documento abierto; datos reemplazados | calibración, validación | alta |
| Partidos políticos en Colombia 1958-2022 (CEDE 2023) | partido-movimiento; 5 dimensiones | abierto, CC0, DataHub Uniandes (doi:10.57924/XNHDBQ) | entrada, estructura | alta |
| Colombian Politicians Archive (CEDE 2026) | individuo: 661.725 candidaturas, 1958-2022 | versión pública abierta, CC0 (doi:10.71590/TY2LEG); la restringida, por solicitud | calibración, validación | alta |
| Political Database of the Americas, Colombia | nacional; presidenciales 1826-2010, curules 1970-1998 | abierto (HTML) | calibración, validación | media |
| Resultados 2018 Senado y Cámara por mesa (Registraduría, datos.gov.co) | mesa; 2018; 5,19 M y 4,14 M de filas | abierto, CC BY-SA 4.0 | calibración, validación | alta |
| Registraduría, resultados históricos | visor web; sin descarga masiva hallada | abre en navegador (curl: 403) | calibración, validación | alta |
| Programas de gobierno de elegidos (datos.gov.co) | 1.132 filas, gobernadores y alcaldes | abierto | estructura | media |
| MOE, libros de resultados 2015-2023 | municipio, cortes sueltos | abierto (PDF) | validación | media |
| **Régimen, instituciones y líderes** | | | | |
| V-Dem Country-Year v16 | nacional-anual, 1789-2025 | abierto, CC BY-SA 4.0 | calibración, validación, entrada | media (expertos) |
| V-Party v2 | partido, 1970-2019 | registro gratuito (formulario con correo) | calibración, estructura | media |
| Archigos | líder-mandato, 1875-2015 (v4.1; la v5.0 hasta 2025 sin archivo hallado) | abierto | calibración | alta |
| DPI 2020 (BID) | país-año, 1975-2020 (Colombia, 46 años) | abierto (data.iadb.org) | calibración, validación | media |
| **Aprobación** | | | | |
| EAD, archivo de Colombia | nacional-trimestral, 1994-2018 (100 obs.) | abierto, CC0 | calibración, validación, parámetro | media |
| Carlin et al. 2018 (paquete) | 18 democracias, trimestral | abierto, CC0 | parámetro, validación | alta |
| Invamer Poll | sin cifras: la edición 168 (ago-2025) es un PDF vacío | no_encontrado | ninguno hasta que se consigan ediciones | media |
| **Financiación** | | | | |
| Cuentas Claras (portal CNE) | candidato-campaña, 2011-2026 | abierto, sin descarga masiva | calibración | media |
| Ingresos Cuentas Claras 2019 (datos.gov.co) | 188.171 registros | abierto | calibración | **baja** |
| Gastos Congreso 2022 (datos.gov.co) | 167.088 registros | abierto | calibración | media |
| Transparencia por Colombia, tableros 2015-2022 | candidato-campaña, cruce con SECOP | abierto (documento; tablero no localizado) | calibración, estructura | media |
| **Congreso y control judicial** | | | | |
| Congreso Visible | individuo, desde 1998 | abierto, solo web | calibración, validación, estructura | alta |
| Votaciones plenaria del Senado | voto individual, 2017-2024, 16.733 | abierto | calibración, validación | media |
| Directorio de senadores 2018-2022 | individuo, 106 filas | abierto | calibración | media |
| Proyectos de ley de la Cámara | proyecto, 2010-2026, 6.606 | abierto | calibración, validación | media |
| Representantes 2026-2027 | 362 filas con columnas desalineadas | abierto | calibración | baja |
| Pérdidas de investidura 1991-2021 | proceso, 658 | abierto | calibración, validación | alta |
| Normativa con sanción presidencial | norma, 12.030 (casi todas de 2016-2026) | abierto | calibración, estructura | media |
| Sentencias de la Corte Constitucional | sentencia, 1992-2026, 29.551 | abierto, CC BY-SA 4.0 | calibración, validación, estructura | alta |
| Exhortos de la Corte al Congreso | sentencia, 203 | abierto | calibración, estructura | alta |
| Decretos legislativos del Covid (control constitucional) y sentencias Fast Track | decreto/sentencia, 115 y 46 | abierto | calibración, estructura | alta |
| **Reglas de juego (texto)** | | | | |
| Ley 1909/2018, AL 01/2003, AL 01/2009, AL 02/2015, Ley 1475/2011, Ley 130/1994 | nacional; 1994-2026 | abierto | estructura, parámetro | alta |
| Constitución 1991 (rev. 2015) en Constitute | nacional | abierto | estructura | alta |
| **Política armada** | | | | |
| Comisión de la Verdad, *Caso Parapolítica* | sentencia, 2006-2022 (88) | abierto | calibración, validación, estructura | alta |
| Corte Suprema-ICTJ, compilación 2007-2010 | auto o sentencia, 455 pp. | abierto | estructura, validación | alta |
| Acemoglu, Robinson y Santos 2013 | municipio, 1991-2006 | abierto (PDF); sin paquete | parámetro, validación | alta |
| Fergusson, Robinson, Torvik y Vargas 2016 | municipio-mes, 2002-2009 | abierto (PDF); paquete en Wiley sin verificar | parámetro | alta |
| Dube y Naidu 2015 | municipio-año, 1988-2005 | abierto (PDF) | parámetro | alta |
| Fergusson, Querubín, Ruiz y Vargas 2021 (paquete) | municipio, alcaldías 1997-2011 | abierto, Dataverse | parámetro, calibración, validación | alta |
| Daly: alcaldes con vínculos paramilitares (paquete) | municipio-año, 1981-2019 | abierto, Dataverse | parámetro, validación | alta |
| Nieto-Matiz: predial y alcaldes afines (paquete) | municipio, desde 2007 | abierto, CC0 | parámetro, validación | alta |
| Arjona, Chacón y García-Montoya: asesinatos de políticos locales (paquete) | municipio-año, 1934-2023 | abierto, CC0 | calibración, validación, parámetro | alta |
| Rueda 2017: compra de votos (paquete) | mesa | abierto, Dataverse | parámetro, validación | alta |
| Duque-Salazar et al. 2026: élites locales ante candidatos con vínculos armados | individuo, 11.392 | abierto, CC0 | parámetro | media |
| Plebiscito de 2016 por municipio (Lara-Rodríguez) | municipio, 1.122 | abierto, CC0 | validación, calibración | media |
| Muñoz y Pachón 2020: perfiles de votantes | individuo; Bogotá y en línea | abierto, CC0 | parámetro, validación | media |

## 4. Cómo se usaría cada fuente clave

Lo que sigue son **propuestas de uso**, no ecuaciones validadas. Las cifras citadas se midieron en las descargas o salen de la tabla indicada.

### 4.1 CEDE: elecciones, partidos y políticos (entrada, calibración, validación)

- **Entrada.** Estado inicial del sistema de partidos en 1970: participación de liberales, conservadores y ANAPO (en el Senado, 45, 33 y 38 curules de 118 en 1970, según Georgetown), y por municipio con la base del CEDE.
- **Calibración.** Fragmentación (número efectivo de partidos), nacionalización y volatilidad por elección; tasa de rotación y paso entre cargos con el archivo de políticos.
- **Validación.** El modelo debe reproducir, fuera de muestra:
  - el paso del bipartidismo del Frente Nacional a la fragmentación de los noventa (Senado: 66 liberales en 1990, 57 en 1994, 48 en 1998);
  - la reagrupación posterior a las reformas de 2003 y 2009 (umbral del 2 % y luego del 3 % para el Senado).
- **Tipos de actor.** La clasificación de partidos (ideología, base identitaria) da los tipos del actor «partido». Con V-Party se completan posición económica, clientelismo y populismo.
- **Base ya localizada:** abierta (CC0) en el DataHub de Uniandes; antes de contar curules hay que leer el diccionario (en el Senado de 1970 el partido de la ANAPO figura como conservador y el conteo ingenuo de «elegido» da 134, no 118). Comprobación: la suma municipal de la presidencial de 1970 coincide con los totales nacionales de Georgetown (Pastrana 1.625.025; Rojas 1.561.468).

### 4.2 V-Dem y V-Party (validación, calibración, entrada)

Valores medidos en la descarga (expertos; usar con sus intervalos `*_codelow` y `*_codehigh`):

| Indicador (Colombia) | 1970 | 1990 | 2002 | 2016 | 2025 |
|---|---|---|---|---|---|
| Control estatal del territorio, % (`v2svstterr`) | 72,2 | 66,2 | 71,0 | 83,8 | 82,0 |
| Clientelismo (`v2xnp_client`, más alto = más) | 0,752 | 0,757 | 0,762 | 0,657 | 0,596 |
| Poliarquía (`v2x_polyarchy`) | 0,350 | 0,473 | 0,534 | 0,682 | 0,679 |
| Cohesión de bancadas (`v2pscohesv`) | −0,57 | −2,49 | −3,12 | 0,31 | −0,16 |
| Límites judiciales al Ejecutivo (`v2x_jucon`) | 0,574 | 0,639 | 0,815 | 0,823 | 0,846 |
| Polarización política (`v2cacamps`, más alto = más) | 0,46 | 0,06 | 0,78 | 0,90 | 1,89 |

Mínimo y máximo del control estatal del territorio entre 1948 y 2025: 62,0 % (1998) y 87,0 % (2021).

- **Validación.** Trayectorias que el modelo debe seguir: caída del control territorial en los noventa, colapso de la cohesión de bancadas hacia 2002 y su recuperación hacia 2016 (después de las reformas de 2003, 2009 y 2011; la relación causal con el indicador no se verificó), ascenso de los límites judiciales tras 1991.
- **Calibración.** El nivel inicial de control estatal (72 % en 1970) fija cuánto territorio disputa el módulo `territorio` desde el comienzo.
- **Entrada.** Índices exógenos de polarización (`v2cacamps`) y de clientelismo como parámetros de la «cultura política» de cada época.
- **Cautela.** Es juicio de expertos: tendencia, no cifra exacta. `v2smpolsoc` (polarización en redes) existe solo desde 2000.

### 4.3 Aprobación (calibración, validación, parámetro)

- **Calibración.** El modelo actual usa `0,45 + 0,33·tanh(x)`, que sale entre 12 % y 78 %. La serie observada va de 24,5 % a 73,8 %, con media de 49,2 % (1994-2018). Persistencia trimestral estimada con un AR(1) simple: **0,94** (cálculo propio, sobrestimado por el suavizado de la serie).
- **Validación.** El ciclo de luna de miel tras cada elección, desgaste a mitad del mandato y repunte final (Carlin et al. 2018) debe salir del modelo sin forzarlo.
- **Parámetro.** El archivo trae crecimiento (`q_growth`) e inflación (`q_inflation`) trimestrales de Colombia: permite **reestimar** con datos colombianos los coeficientes de la fórmula de aprobación. Pendiente: leer las tablas de Carlin et al. (la página del artículo da 403) o reestimar.
- **Hueco.** 2019-2026 sin serie abierta; Invamer paró en 2025.

### 4.4 Parapolítica y política armada (parámetro, validación, estructura)

Todas son **asociaciones estimadas por los autores**, no responsabilidades individuales.

| Parámetro | Valor | Dónde |
|---|---|---|
| Efecto de alta presencia paramilitar sobre la votación de terceros partidos al Senado, 2002 | +13,7 puntos (e.e. 1,98); 2006: +14,5 (1,99). Votación media de terceros antes de 2001: cerca de 15 % | Acemoglu, Robinson y Santos, Tabla 3, col. 4 |
| Concentración de la votación en la lista ganadora, 2002 | +4 a 5 puntos (antes de 2001, cerca de 30 %); desaparece en 2006 | Tabla 6 |
| Voto del presidente ganador en áreas de alta presencia paramilitar frente al ganador de 1998 | +11,45 puntos (e.e. 1,67) | Tabla 7, col. 4 |
| Efecto de 1 % más de ayuda estadounidense sobre ataques paramilitares en municipios con base militar (variables instrumentales) | +3 % (gobierno: +2,6 %); la ayuda creció 92 % anual entre 1988 y 2005 | Dube y Naidu, Tabla I |
| Caída de la actividad militar del gobierno tras las tres mayores derrotas de las FARC | −0,00121 acciones por municipio-día (de 0,00211 a 0,00074); −0,00148 adicional donde el Presidente hizo Consejos Comunales | Fergusson, Robinson, Torvik y Vargas, Tabla 3, panel (d) |
| Elección ajustada de un partido de izquierda excluido | +1 desviación estándar en eventos violentos de paramilitares | Fergusson, Querubín, Ruiz y Vargas (resumen; tabla pendiente) |

- **Calibración y validación.** 88 sentencias condenatorias 2006-2022 en 18 de 32 departamentos y 12 partidos (CEV); 1.876 muertes de políticos locales entre 1934 y 2023 en el archivo de Arjona et al., con picos de 125 en 1988, 111 en 2000 y 108 en 2002 (cálculo propio).
- **Estructura.** La Ley 1475 de 2011 (Art. 10, numeral 5, y Art. 12, numeral 6) traslada la sanción del individuo al partido: ante condenas ejecutoriadas por vínculos con grupos armados, el partido que inscribió al condenado no puede presentar candidato en la siguiente elección de esa circunscripción, y pierde la personería jurídica si, al restar los votos de los congresistas condenados, no alcanza el umbral.
- **Datos municipales listos para correr** (con código DANE): Fergusson et al. 2021 (1.006 municipios, 5 elecciones), Daly (1.128 municipios, 1981-2019), Arjona et al. (panel municipal con 41.516 filas).
- **Cautela.** El informe de la CEV recoge una afirmación de los jefes de las AUC (haber influido en 35 % de los congresistas) que **no es un hallazgo judicial**. No usar nombres: solo agregados y casos con fallo y estado del proceso.

### 4.5 Cortes, oposición y reglas (estructura, calibración, parámetro)

- **Corte Constitucional.**
  - Cadencia de las sentencias de constitucionalidad (tipo C), medida: 52 en 1992, 394 en 2000, 110 en 2018, 101 en 2024. Origen de las 7.597 C: 6.367 demandas de inconstitucionalidad, 505 leyes aprobatorias de tratados, 404 decretos legislativos.
  - 203 exhortos al Congreso: sirven para medir el rezago entre el mandato de la Corte y la ley.
  - La base abierta **no dice el sentido del fallo**; para tasas de inexequibilidad solo están los 115 decretos de la emergencia del Covid-19 (con artículos exequibles, condicionados e inexequibles).
- **Consejo de Estado.** Pérdida de investidura: 658 procesos 1991-2021; al menos 85 decretadas; pico de 101 decisiones en el año 2000.
- **Estatuto de la Oposición (Ley 1909 de 2018).** Reglas verificadas en el texto:
  - declaración de gobierno, independencia u oposición dentro del mes siguiente a la posesión (Art. 6);
  - financiación adicional del 5 % del monto de funcionamiento de los partidos (Art. 12);
  - curul en el Senado para el candidato que sigue en votos al Presidente electo y en la Cámara para el que sigue al Vicepresidente electo (Art. 24);
  - información oficial en 5 días (Art. 16);
  - publicación de programas, proyectos y autores de modificaciones al plan plurianual de inversiones de los planes de desarrollo (Art. 22).
- **Reglas electorales.** Umbral para repartir curules en el Senado: 2 % (AL 01/2003), 3 % (AL 01/2009 y AL 02/2015); reposición estatal para listas con 50 % del umbral y para gobernador o alcalde con 4 % de los votos válidos (Ley 1475). AL 02/2015 prohíbe la reelección presidencial.

### 4.6 Congreso abierto (calibración, validación)

- **Gobernabilidad.** De los proyectos de ley que ya terminaron (archivados, retirados, ley o acto legislativo), **18,3 %** llegan a ley o acto legislativo (888 de 4.851; cálculo propio sobre 2010-2026). Es una tasa base de aprobación por proyecto.
- **Bancadas.** 16.733 votos nominales del Senado sobre 233 proyectos: 96 % «Sí» (solo se registran Sí y No, sin ausencias). Con el directorio de senadores 2018-2022 (Centro Democrático 18, Cambio Radical 16, Liberal 14, de la U 13, Conservador 13, Alianza Verde 9, Comunes 5, Polo 5) se arman bloques de votación.
- **Actividad del Ejecutivo.** 10.538 decretos frente a 856 leyes en el registro de la Presidencia (casi todo de 2016-2026): proporción entre norma por decreto y por ley.

### 4.7 Plebiscito de 2016 (validación)

El archivo de Lara-Rodríguez (1.122 municipios) permite validar patrones geográficos del voto sobre la paz. Cálculo propio: «Sí» promedio de 52,4 % entre municipios (51,0 % ponderado por población; 546 municipios con menos de 50 %); mayor donde hay presencia de las FARC (54,9 % frente a 50,2 %); correlación del «Sí» con pobreza rural de 0,51 y con participación de −0,23. Es una compilación de un tercero: el resultado oficial por municipio hay que traerlo de la Registraduría o de CEDE.

## 5. Qué falta

Por orden de importancia para el modelo:

1. ~~Acceso a la base electoral del CEDE~~ **Resuelto en el segundo pase:** está abierta (CC0) en el DataHub de Uniandes (v2.0, 258 archivos). Queda por bajar y validar archivo por archivo (el desafío antibots obliga a usar navegador) y leer el diccionario.
2. **Elecciones municipales y legislativas de 1970-1990 en formato de datos.** Cubiertas por el CEDE v2.0 (los archivos de alcaldías empiezan en 1988); Georgetown sirve de contraste nacional.
3. **Aprobación presidencial después de 2018 y antes de 1994.** El EAD 3.0 (113 países; versiones anual, trimestral y mensual) se anuncia en `executiveapproval.org`, pero su página de descarga se genera con JavaScript y no se pudo leer; Invamer interrumpió su serie en 2025 y no tiene cifras descargables.
4. **Coaliciones de gobierno y composición de gabinetes por partido**, de 1970 a hoy: no se encontró base abierta. Habría que codificarla a mano con el registro de Congreso Visible y los textos de los gobiernos.
5. **Votaciones nominales anteriores a 2017** y de la Cámara: Congreso Visible las tiene en la web sin descarga; hay que pedirlas o raspar.
6. **Sentido de las sentencias de constitucionalidad.** La base abierta no trae exequible o inexequible; haría falta leer la relatoría o cruzar con otra fuente.
7. **Estados de excepción 1949-1991** (estado de sitio) y reformas constitucionales antes de 1991, en formato de datos: no se halló.
8. **Financiación de campañas.** Solo hay cortes sueltos (ingresos de 2019, gastos del Congreso de 2022). Los datos de 2019 tienen valores inverosímiles. No hay serie de las presidenciales de 2014, 2018 y 2022 en abierto.
9. **Declaraciones de oposición, independencia o gobierno por partido** (Ley 1909): se declaran ante el CNE; no se encontró base.
10. **Paquetes de replicación que no aparecieron:** Acemoglu, Robinson y Santos (2013), Fergusson, Robinson, Torvik y Vargas (2016; dicen estar en la revista, que da 403), Chacón, Robinson y Torvik (La Violencia), Weintraub, Vargas y Flores (voto presidencial de 2014), López (2010, *Y refundaron la patria*).
11. **Elites parlamentarias (PELA, Salamanca)** y **CLEA**: sus sitios no respondieron o dieron 403; quedan pendientes (DPI ya se verificó; la Registraduría abre en navegador, sin descarga masiva hallada).
12. **Resultados oficiales del plebiscito por municipio y puesto.**
13. **Verificación de la parapolítica por vía judicial más allá de 2022** (procesos aún abiertos y casos en la JEP).

Cruces con otros módulos que se vieron pero **no** se catalogaron aquí: el Panel Municipal del CEDE 1993-2023 (conflicto, buen gobierno, educación; en el catálogo de CEDE), la base de Osorio sobre presencia territorial de actores armados con seis fuentes (Dataverse `doi:10.7910/DVN/IBEO6B`), el SIEVCAC del Centro Nacional de Memoria Histórica en datos.gov.co (`x27p-cm5t`) y las encuestas de opinión (LAPOP y otras) del módulo `opinion`.

## 6. Notas de calidad y de reglas de evidencia

- **Neutralidad.** Todo lo de parapolítica son hechos con fallo o informe oficial, o estimaciones académicas con su tabla. No se nombran personas.
- **Cifras propias.** Las que dicen «cálculo propio» las produjo el agente sobre las descargas: persistencia de la aprobación (0,94), media y extremos de la aprobación, la tasa de proyectos que terminan en ley (18,3 %), el promedio del plebiscito y la suma de muertes de políticos locales. El verificador las recalculó todas y coinciden (ver «Verificación»).
- **Dos datos con problemas de calidad**: ingresos de Cuentas Claras 2019 (suma de $53,5 billones) y la lista de representantes 2026-2027 (columnas desalineadas, filas duplicadas).
- **Lo que no se pudo abrir con curl:** Registraduría, DPI, SAGE, Wiley, OUP (403 antibots); el repositorio y el DataHub de la Universidad de los Andes (desafío de prueba de trabajo, que un navegador real sí pasa); MOE: el enlace del informe de enero de 2026 redirige a la portada.

## Verificación

Verificador adversarial «verif-F07» · 5-dic-2026 · descargas y scripts en `trabajo-local/fuentes/verif-F07/` (fuera del repositorio).

**Método.** (1) Probadas las 89 URL del catálogo con `curl -sIL` y, cuando falló, una petición GET parcial; las 403 se reintentaron con un navegador real. (2) Descargadas muestras de las fuentes de datos principales (V-Dem v16 completo, EAD, Carlin, CEDE, Fergusson et al., Daly, Arjona et al., Lara-Rodríguez, Muñoz-Pachón, Archigos, DPI) y consultadas todas las API de datos.gov.co. (3) Leídos los textos de los estudios (Acemoglu-Robinson-Santos, Fergusson-Robinson-Torvik-Vargas, Dube-Naidu), de la CEV y de las normas. (4) Recalculadas todas las cifras marcadas como «cálculo propio». (5) JSON validado con `json.load` y reescrito sin cambiar el formato.

**Resultado.** 52 entradas: accesible 45, solo_pagina 5, requiere_registro 1, no_encontrado 1. Las correcciones más importantes:

- **CEDE es abierta.** Las tres piezas (resultados 1958-2023 v2.0, clasificación de partidos y archivo de políticos público) están en el DataHub de Uniandes con CC0 1.0. La ficha decía «solicitud». Es la corrección de mayor peso: la columna vertebral 1 queda confirmada y llena el hueco municipal de 1970-1990.
- **Invamer no tiene cifras** (PDF sin datos): `no_encontrado` y fuera de la columna vertebral.
- **Archigos** termina en 2015 (no en 2025); **V-Party** pide un formulario con correo; **DPI** tenía la URL mal pero sí existe y es abierto; **Normativa de la Presidencia** es casi toda de 2016-2026; **pérdidas de investidura** llegan a dic-2021; **exhortos** empiezan en 1994; **programas de gobierno** son todos de 2019; **Cuentas Claras** llega a 2026.
- **Estudios:** los valores de los parámetros de los tres artículos con tabla (Tablas 3, 4, 6, 7 y 8 de Acemoglu et al.; Tablas 1 y 3 de Fergusson et al.; Tabla I de Dube y Naidu) coinciden con el texto, con sus páginas. Quedan pendientes dos cosas ya señaladas en el catálogo: el coeficiente de +1 desviación estándar de Fergusson, Querubín, Ruiz y Vargas (solo del resumen) y los coeficientes de Carlin et al. 2018 (no hay Stata).
- **Alianzas y delitos (regla de evidencia):** esta nota no tiene una base de alianzas propiamente dicha; las entradas con delito de por medio son la CEV (88 sentencias), la compilación de la Corte Suprema, Daly (sentencias de la Corte Suprema) y el artículo de Nieto-Matiz. Todas tienen fallo o informe oficial, salvo que en la de Nieto-Matiz la definición de «alcalde afín a los paramilitares» es del artículo y no se pudo contrastar con un fallo: se dejó, con advertencia y solo para uso agregado. No se quitó ninguna entrada. La cifra del 35 % de congresistas viene de los jefes de las AUC y está rotulada como dicho, no como hallazgo.
- Las cifras de «cálculo propio» (0,94; 49,2; 24,5; 73,8; 18,3 %; 52,4 %; 1.876 muertes) se recalcularon y coinciden. Se agregaron dos parámetros nuevos (inexequibilidad en los decretos del Covid).
- **Pendiente:** la búsqueda web no estaba disponible (cupo agotado) para confirmar la cifra «324 encuestas» de Carlin et al.; se retiró de la ficha. No se bajó el archivo completo de ninguna elección del CEDE más allá de 1970; no se probaron las URL de los otros cuatro libros de la MOE (no están en la ficha) ni los aplicativos app.cne.gov.co.

| Fuente | Estado | Cómo | Nota |
|---|---|---|---|
| CEDE: Resultados electorales 1958-2023 (`cede-resultados-electorales-1958-2023`) | accesible | Documento 2026-16 leído (navegador); DataHub doi:10.71590/R2KLKI abierto; bajados 1970_presidencia y 1970_senado | CORREGIDA: no es «solicitud»: es abierta, CC0, v2.0, 258 archivos .dta/.tab sin restricción; curl da 403 por prueba de trabajo. Suma municipal de la presidencial de 1970 = totales de Georgetown. La afirmación «v1.1 (oct-2023) llegaba a 2022» no se confirmó y se quitó (la v1.0 es de ene-2022). |
| CEDE: Pachón y Sánchez 2014 (`cede-pachon-sanchez-2014-resultados-1958-2011`) | solo_pagina | IDEAS 200; PDF 403 a curl, carga en navegador (no leído) | Antecedente confirmado por el documento 2026-16; sus datos los cubre la v2.0 abierta. |
| CEDE: Clasificación de partidos 1958-2022 (`cede-partidos-politicos-1958-2022`) | accesible | Catálogo CEDE y IDEAS 200; DataHub doi:10.57924/XNHDBQ; leído el encabezado del .txt; documento 2023-36 leído | CORREGIDA: abierta, CC0, v1.1 (nov-2023); la carpeta SharePoint exige login y se reemplazó. Variables reales listadas (ideologia, gradonac, tradicional, etc.). |
| CEDE: Archivo de políticos 1958-2022 (`cede-colombian-politicians-archive-1958-2022`) | accesible | IDEAS 200; documento 2026-54 leído; DataHub doi:10.71590/TY2LEG; encabezado y 2 filas del .tab | CORREGIDA: versión pública abierta (CC0, publicada 1-dic-2026); la restringida (cédula, SISBEN) por solicitud. Huecos de cobertura añadidos (concejos antes de 1990; 59.000 registros con votos nulos en listas cerradas). Tiene campos de sanción de la Procuraduría: solo agregados. |
| Georgetown PDBA, resultados (`georgetown-pdba-colombia-resultados`) | accesible | 5 páginas HTML descargadas; transcrito legis70_98 | Las 18 cifras de curules, ANAPO, y los 9 totales coinciden; presidencial 1970 coincide con el CEDE. |
| Registraduría: Senado 2018 por mesa (`datosgov-registraduria-senado-2018-por-mesa`) | accesible | API Socrata: conteo y esquema | 5.191.659 filas ✓; 10 columnas ✓; CC BY-SA ✓. |
| Registraduría: Cámara 2018 por mesa (`datosgov-registraduria-camara-2018-por-mesa`) | accesible | API Socrata: conteo y esquema | 4.135.369 filas ✓. |
| Registraduría: histórico de resultados (`registraduria-historico-resultados`) | solo_pagina | curl 403; navegador real: portal, página de histórico y visor del Observatorio | CORREGIDA: pasa de «pendiente» a «solo_pagina»: el portal y el visor abren en navegador; no hay descarga masiva hallada. |
| Registraduría: programas de gobierno (`datosgov-registraduria-programas-gobierno-electos`) | accesible | API Socrata | CORREGIDA: todo es 2019 (1.100 alcaldías y 32 gobernaciones): cobertura casi completa de un solo periodo, no «parcial». |
| V-Dem v16 (Colombia) (`vdem-v16-country-year-colombia`) | accesible | Zip de 26,9 MB descargado; 237 filas de Colombia; codebook del zip | Todas las cifras de la nota y de la tabla 4.2 recalculadas y coinciden; añadido que v2cacamps y v2x_regime empiezan en 1900. |
| V-Party v2 (`vdem-vparty-v2`) | requiere_registro | Páginas, codebook y lista de unidades | CORREGIDA: el acceso es por formulario con correo (registro gratuito), no «abierto»; Colombia con 13 unidades ✓ (p. 175). No se envió ningún dato personal. |
| Archigos (`archigos-lideres-1875-2025`) | accesible | dta v4.1 descargado y leído | CORREGIDA: el archivo verificado termina el 31-dic-2015, no en 2025; la v5.0 no tiene archivo de datos hallado (enlaces 404). |
| DPI 2020 (BID) (`dpi-2020-database-of-political-institutions`) | accesible | Navegador: página, dta y diccionario descargados | CORREGIDA: la URL de la ficha estaba mal (404); la correcta abre; datos abiertos, Colombia 1975-2020. Pasa de «pendiente» a «accesible». |
| EAD: aprobación presidencial (Colombia) (`ead-aprobacion-presidencial-colombia-1994-2018`) | accesible | Archivo de Dataverse descargado; recalculadas media, mínimo, máximo y AR(1) | Media 49,24; mín. 24,48 (ene-2018); máx. 73,77 (jul-2008); AR(1) 0,937 con 99 pares ✓. Corregido el nombre del archivo en «donde». |
| Carlin et al. 2018 (paquete) (`carlin-etal-2018-aprobacion-presidentes-latinoamericanos`) | accesible | dta y .do descargados; leídos con pandas | CORREGIDA: Colombia 1994-T1 a 2016-T2 (90 trimestres); «324 encuestas» no confirmado; coeficientes del artículo siguen pendientes. |
| Invamer Poll (`invamer-poll`) | no_encontrado | Página 200; PDF 168 descargado y leído | MARCADA no_encontrado: el PDF no contiene cifras; nombre «Colombia Opina» sin confirmar (retirado). Quitada de la columna vertebral. |
| CNE: Cuentas Claras (portal) (`cne-cuentas-claras-portal`) | solo_pagina | Portal leído; dominio .com confirmado como ajeno | CORREGIDA: cobertura llega a 2026 (procesos 2023, 2025 y 2026), no a 2023. |
| CNE: ingresos 2019 (datos.gov.co) (`datosgov-cne-ingresos-cuentas-claras-2019`) | accesible | API Socrata | 188.171 filas ✓; suma 53.518.656.672.010 ✓. |
| CNE: gastos Congreso 2022 (`datosgov-cne-gastos-congreso-2022`) | accesible | API Socrata | 167.088 filas ✓. |
| Transparencia por Colombia: tableros (`transparencia-por-colombia-tableros-financiacion`) | solo_pagina | PDF leído; visores HTTP 200 | CORREGIDA: el documento sí da las URL de los visores (Power BI, monitorciudadano.co); cobertura 2022 confirmada; cifra de 2026 verificada ($107.571.046.657, 14 candidaturas, corte 9-jun). |
| MOE: libros de resultados (`moe-libros-resultados-electorales`) | accesible | PDF de 2023 leído por su índice | Existe y trae resultados por corporación; pesa 82 MB (no guardado); los otros cuatro libros no tienen URL en la ficha. |
| Congreso Visible (`congreso-visible-uniandes`) | solo_pagina | Páginas HTTP 200; portada leída | Cifras de portada ✓ (339, 978, 2.610); /api/ 404; cuatrienios 1998-2002 a 2026-2030 listados. |
| Senado: votaciones de la plenaria (`datosgov-senado-votaciones-plenaria`) | accesible | API Socrata | 16.733 votos, 202 senadores, 233 proyectos, 16.096 Si y 637 No (0,962) ✓; el campo dice «Si» sin tilde. |
| Senado: directorio 2018-2022 (`datosgov-senado-directorio-2018-2022`) | accesible | API Socrata | 106 filas y conteo por partido ✓ (CD 19 en total). |
| Cámara: proyectos de ley (`datosgov-camara-proyectos-de-ley`) | accesible | API Socrata | 6.606 filas; 888/4.851 = 0,183 ✓; añadido que fecha_c_mara es texto sucio. |
| Cámara: representantes 2026-2027 (`datosgov-camara-representantes-2026-2027`) | accesible | API Socrata | 362 filas y conteos por partido ✓. |
| Consejo de Estado: pérdidas de investidura (`datosgov-consejo-estado-perdida-investidura-1991-2022`) | accesible | API Socrata | 658; 85 decretadas; pico 101 en 2000 ✓. CORREGIDA: los datos llegan a dic-2021. |
| Presidencia: normativa nacional (`datosgov-presidencia-normativa-nacional`) | accesible | API Socrata | 12.030 y desglose por tipo ✓. CORREGIDA: 11.992 filas son de 2016-2026; solo 5 anteriores; no es serie desde 1991. |
| Corte Constitucional: sentencias (`datosgov-corte-constitucional-sentencias`) | accesible | API Socrata | 29.551; las 12 cifras anuales y los 5 orígenes de las C recalculados ✓. |
| Corte Constitucional: exhortos (`datosgov-corte-constitucional-exhortos-al-congreso`) | accesible | API Socrata; leídas C-473/94 y C-221/97 | 203 ✓. CORREGIDA: empieza en 1994 (no 1992). |
| Corte Constitucional: decretos del Covid (`datosgov-corte-constitucional-decretos-emergencia-covid`) | accesible | API Socrata | 115 ✓; añadidos dos parámetros (11,1 % de artículos inexequibles; 6,1 % de decretos inexequibles). |
| Corte Constitucional: Fast Track (`datosgov-corte-constitucional-fast-track-paz`) | accesible | API Socrata | 46 ✓; años 2017-2018 añadidos. |
| Ley 1909 de 2018 (`ley-1909-2018-estatuto-de-la-oposicion`) | accesible | Texto descargado; arts. 6, 12, 16, 22, 24 y 29 | Los 5 parámetros ✓. |
| Acto Legislativo 01/2003 (`acto-legislativo-01-2003-reforma-politica`) | accesible | Texto leído, art. 12 | Umbral 2 % ✓. |
| Acto Legislativo 01/2009 (`acto-legislativo-01-2009-reforma-politica`) | accesible | Texto leído, art. 11 | Umbral 3 % ✓. |
| Ley 1475 de 2011 (`ley-1475-2011-partidos-y-financiacion`) | accesible | Texto leído | 50 % y 4 % ✓ (art. 21). CORREGIDA la ubicación de la sanción: está en el art. 12 num. 6, no en el art. 10. |
| Acto Legislativo 02/2015 (`acto-legislativo-02-2015-equilibrio-de-poderes`) | accesible | Texto leído, arts. 20, 21 y art. 197 | 3 % ✓ (art. 21); sin reelección ✓; arts. 15-18 del acto son inexequibles. |
| Ley 130 de 1994 (`ley-130-1994-estatuto-basico-partidos`) | accesible | Texto descargado; arts. 32-35 | Derogatoria de los arts. 32-35 ✓; art. 50 no localizado. |
| Constitución en Constitute (`constitucion-1991-rev-2015-constitute`) | accesible | HTTP 200; título | Solo título leído. |
| CEV: Caso Parapolítica (`cev-caso-parapolitica-2022`) | accesible | PDF leído, secciones 1 y 2 | 88 sentencias; 35/37/16; 18 de 32; 12 partidos; 16 estructuras; 35 % como dicho de las AUC ✓ (pp. 6 y 21-23). |
| Corte Suprema-ICTJ: compilación (`corte-suprema-ictj-parapolitica-2007-2010`) | accesible | PDF; portada y ficha | 455 p. + CD, ISBN ✓. |
| Acemoglu, Robinson y Santos 2013 (`acemoglu-robinson-santos-2013-monopolio-violencia`) | accesible | PDF del NBER; tablas 3 a 8 | 13,71 (1,98), 14,54 (1,99), 11,45 (1,67), 1,38 (0,42), ≈8 y 4-5 ✓; páginas ✓. |
| Fergusson, Robinson, Torvik y Vargas 2016 (`fergusson-robinson-torvik-vargas-2016-need-for-enemies`) | accesible | PDF de NTNU; tablas 1 y 3 | −0,00121, −0,00148, 0,00211→0,00074 y demás ✓; página 1038 ✓. |
| Dube y Naidu 2015 (`dube-naidu-2015-bases-bullets-ballots`) | accesible | PDF del NBER y apéndice | 0,0015, 92 %, 138 %, 3 % y 2,6 % ✓; 936 municipios, 34 y 32 bases ✓. |
| Fergusson et al. 2021 (paquete) (`fergusson-querubin-ruiz-vargas-2021-real-winners-curse`) | accesible | complete_sample.tab descargado | 9.216 filas, 1.006 municipios, 5 elecciones ✓; el +1 d.e. es del resumen, tabla pendiente. |
| Daly (paquete) (`daly-alcaldes-con-vinculos-paramilitares`) | accesible | Replication data.tab descargado | 40.464 filas, 1.128 municipios, 358 tratadas ✓. |
| Nieto-Matiz (paquete) (`nieto-matiz-alcaldes-paramilitares-capacidad-fiscal`) | accesible | Metadatos, .rda descargado, libro de códigos | Archivo ✓; la definición de «alcalde afín» es del artículo y no está en el libro de códigos: advertencia añadida. |
| Arjona et al. (paquete) (`arjona-chacon-garcia-montoya-asesinatos-politicos`) | accesible | kill_panel descargado | 1.966 filas, total 1.876 y las 12 cifras anuales ✓. |
| Rueda 2017 (paquete) (`rueda-2017-compra-de-votos-tamano-de-mesa`) | accesible | Datasets.zip descargado y listado | 34.441.128 bytes ✓. |
| Duque-Salazar et al. 2026 (paquete) (`duque-salazar-2026-elites-locales-candidatos-con-vinculos-armados`) | accesible | Survey_data.rds descargado | 664.003 bytes ✓; 11.392 élites ✓. |
| Lara-Rodríguez: plebiscito 2016 (`lara-rodriguez-plebiscito-2016-municipal`) | accesible | Geo_data.csv descargado | 1.122 municipios y las 6 cifras (52,4; 51,0; 546; 54,9/50,2; 0,51; −0,23) ✓. |
| Muñoz y Pachón 2020 (`munoz-pachon-2020-plebiscito-perfiles-de-votantes`) | accesible | Archivo descargado (1.385×131) | Resumen ✓; formato es .tab (tsv), no csv. |
