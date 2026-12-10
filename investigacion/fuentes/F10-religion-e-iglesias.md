# F10. Religión e iglesias (módulo `religion`)

Etiqueta: fuente-F10. Fecha: 5-dic-2026. Catálogo: `datos/catalogo/F10.json` (32 entradas, ids con prefijo `rel-`). Muestras y descargas, solo en `trabajo-local/fuentes/fuente-F10/`.

El módulo `religion` del motor tiene que responder tres cosas: cuántos fieles de cada confesión hay y cómo cambian (afiliación), cuánto poder político se saca de eso (partidos e iglesias en las urnas y en la mesa) y qué papel cumplen las iglesias en el conflicto y en la paz (mediación y alianzas). Esta nota ordena lo que existe para cada una.

## Qué existe

**Composición religiosa (el estado y su cambio).** Colombia tiene siete fuentes de encuesta nacional que preguntan religión: Latinobarómetro (1995-2024), la Encuesta Mundial de Valores (cuatro olas), el Barómetro de las Américas (LAPOP), la Encuesta de Cultura Política del DANE (microdato abierto, cada dos años), las dos encuestas de Pew (2013-14 y 2024) y la Encuesta Nacional sobre Diversidad Religiosa de 2019 (ENDR, 11.034 casos, la única diseñada para esto). Pew 2024 trae además la matriz de cambio de religión entre la crianza y hoy, que es el parámetro más útil para un modelo de transición.

**Poder político de las iglesias.** Hay tres capas. Una es la narrativa y el balance de partidos evangélicos 1991-2018 (Beltrán y Quiroga 2017; MOE 2019; Basset 2018). Otra son los votos: la Registraduría publica en datos.gov.co el Senado y la Cámara de 2018 por mesa (con MIRA y Colombia Justa Libres, agregables a municipio), y el plebiscito de 2016 por municipio está en otras fuentes (catalogadas en F07 y F19). La tercera es la estructura legal: artículo 19 de la Constitución, Concordato revisado por la Corte en 1993, Ley 133 de 1994, convenios de derecho público interno y el Registro Público de Entidades Religiosas.

**Iglesias, conflicto y paz.** Es la capa más delgada. Hay un testimonio de la Comisión de Conciliación Nacional (creada por la Conferencia Episcopal el 4 de agosto de 1995), un libro de la propia Iglesia sin enlace de descarga, estudios cualitativos sobre el plebiscito y un único estudio cuantitativo municipal de religión y violencia, catalogado en F04 (Galindo-Silva y Tchuente 2021, llegada de la primera iglesia no católica). No hay volumen sobre iglesias en el informe de la Comisión de la Verdad.

**Mecanismos con parámetro estimado.** Uno solo, y es de Brasil: un choque económico regional aumenta la afiliación pentecostal y el voto pentecostal (Costa, Marcantonio y Rocha 2022, con paquete de replicación).

## Columna vertebral (las 6 fuentes que más alimentan)

1. **Latinobarómetro** (`rel-latinobarometro-microdatos` y `rel-latinobarometro-informe-religion-2026`). Es la única serie larga de afiliación con la misma pregunta desde 1996 en Colombia (religión, práctica, confianza en la Iglesia). Colombia pasa de 87 % de católicos en el primer dato (el informe lo rotula 1995, pero Colombia entra en 1996) a 57 % en 2024 y 60 % en 2025/26.
2. **Pew 2014 y Pew 2024** (`rel-pew-religion-latinoamerica-2014` y `rel-pew-religion-latinoamerica-2024`). Dan la matriz de cambio de religión (criados católicos 79 %, hoy 60 %), la retención (63 % de católicos, 65 % de protestantes) y el gradiente por edad (50 % de católicos a los 18-34 años, 72 % a los 50 o más).
3. **ENDR 2019** (`rel-endr-2019-beltran-larotta`). Composición por región con 11.034 casos, importancia de la religión, y el cruce con el voto del plebiscito. Con Beltrán 2013 (`rel-beltran-2013-pluralizacion`) da la serie histórica de protestantes 1951-2000 (0,3 % a 5,3 %).
4. **DANE, Encuesta de Cultura Política** (`rel-dane-ecp-microdatos`). Microdato público que cruza religión con voto, partidos, democracia y capital social, repetido cada dos años desde 2007 (religión verificada en 2015-2023). Es la base para calibrar la relación religión-actitud sin pagar nada, con una salvedad hallada en la verificación: entre los adultos la tabla da 78,6 % de católicos (no el 56 % que se cita, que divide entre todas las personas, menores incluidos), muy por encima de ENDR (57 %) y Pew (60 %); usarla para relaciones entre variables y no para el nivel hasta leer el cuestionario.
5. **Votos de MIRA y Colombia Justa Libres** (`rel-registraduria-senado-2018-datosgov`, `rel-registraduria-camara-2018-datosgov`, `rel-moe-2019-religion-y-politica`, `rel-beltran-quiroga-2017-pentecostalismo-electoral`). Por municipio solo existe 2018; el resto de años 1991-2014 sale agregado por partido en MOE y en Beltrán y Quiroga, con la regla de umbral (2 % desde 2003, 3 % después).
6. **Basset 2018 y la ENDR sobre el plebiscito** (`rel-basset-2018-plebiscito-cartografia`). Es la prueba de validación: el mapa municipal del voto cristiano de 2014 «no corresponde en nada» al mapa del NO de 2016 (correlación insignificante). Si el motor produce un voto religioso municipal que explique el NO, está mal calibrado. Salvedad hallada en la verificación: ese «voto cristiano» deja fuera los votos de la Misión Carismática Internacional en la lista cerrada del Centro Democrático (nota 4 de Basset), la iglesia más grande y favorable al NO, y no publica el coeficiente; es una prueba cualitativa y débil.

## Cifras que chocan (católicos, % de adultos)

Las fuentes no cuadran entre sí, así que el módulo debe calibrar contra una banda y no contra un valor.

| Año | Fuente | Católicos | Nota |
|---|---|---|---|
| 1970 | World Religion Database (vía Pew 2014) | 95 | modelado |
| 1970 | Proyecto Religión Mundial | 97,4 | modelado; serie casi plana hasta 1995 |
| 1995-96 | Latinobarómetro | 87 | encuesta; el informe lo rotula 1995 y Colombia entra en 1996 |
| 1995 | Proyecto Religión Mundial | 95 | contradice a Latinobarómetro |
| 1998 | Encuesta Mundial de Valores, ola 3 | 86,3 | sin ponderar |
| 2005 | Encuesta Mundial de Valores, ola 5 | 74,1 | sin ponderar |
| 2010 | Beltrán, 16 localidades urbanas | 70,9 | solo urbano |
| 2012 | Encuesta Mundial de Valores, ola 6 | 61,5 | sin ponderar |
| 2013-14 | Pew | 79 | n = 1.508 |
| 2018 | Encuesta Mundial de Valores, ola 7 | 39,4 | atípico: 46,5 % «sin denominación»; probable problema de codificación |
| 2019 | ENDR | 57 | 11.034 casos |
| 2019 | ECP del DANE, sobre todas las personas ponderadas (la cita de Beltrán y Larotta) | 56 | menores incluidos en el denominador |
| 2019 | ECP del DANE, solo 18 años o más (microdatos) | 78,6 | valor atípico; verificación; ver nota de la fuente |
| 2004 | LAPOP, microdatos | 83,4 | verificación |
| 2010 | LAPOP, microdatos | 75,3 | |
| 2014 | LAPOP, microdatos | 71,5 | |
| 2018 | LAPOP, microdatos | 66,5 | |
| 2024 | Latinobarómetro | 57 | |
| 2024 | Pew | 60 | |
| 2025/26 | Latinobarómetro | 60 | |

Otras series con corte de método:
- El Proyecto Religión Mundial pasa de 1,2 % de protestantes en 1995 a 13,5 % en 2000, y PROLADES da 4,4 % en 1995. Es un empalme de fuentes y no demografía, así que para 1970-1995 no hay serie confiable: solo órdenes de magnitud (católicos entre 87 % y 97 %, protestantes entre 1 % y 4 %).
- Los católicos por Pew bajan de 79 % (2013-14) a 60 % (2024), casi el doble de rápido que el promedio de 1996 a 2025 en Latinobarómetro, aunque son dos fuentes distintas y la Encuesta Mundial de Valores de 2012 (61,5 %) no concuerda con Pew 2013-14.
- Los «sin afiliación» de Pew 2024 (23 %) son más que los «creyentes sin afiliación» (cerca de 10 %) más los ateos y agnósticos (cerca de 5 %) de la ENDR 2019.
- La votación de MIRA en el Senado de 2018 es 491.499 en la base de datos.gov.co y 501.489 en el preconteo que cita La Silla Vacía.

## Tabla de fuentes

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Latinobarómetro, microdatos | Individuo, nacional (~1.200 por país); Colombia 1996-2024, con huecos | abierto | calibración, validación, entrada | alta |
| Latinobarómetro, informe «La religión en América Latina» | Nacional; Colombia primer dato (1996), 2024 y 2025/26 | abierto | calibración, validación | alta |
| Barómetro de las Américas (LAPOP), Colombia | Individuo, nacional bienal; 2004-2023 (microdatos de 2004-2018 leídos) | abierto, con acuerdo de uso | calibración, validación | alta |
| Observatorio de la Democracia, religión y actitudes (LAPOP 2016) | Individuo, nacional; 2010-2016 | abierto | calibración, validación | alta |
| Encuesta Mundial de Valores, Colombia | Individuo, nacional (1.500-3.000); 1998, 2005, 2012, 2018 | registro gratuito | calibración, validación | media |
| DANE, Encuesta de Cultura Política | Individuo 18+, nacional; 2007-2023, cada dos años | abierto | calibración, validación | alta |
| Pew 2014, Religion in Latin America | Individuo (n = 1.508 en Colombia); 2013-14 más 1910-1970 modelado | registro gratuito | calibración, parámetro | alta |
| Pew 2026, encuesta de primavera de 2024 | Individuo, 6 países; 2024 frente a 2013-14 | registro gratuito | calibración, parámetro, validación | alta |
| Pew, proyección de religiones 2020-2070 | Nacional, por decenio; 2020-2070 | abierto | entrada, validación | media |
| Proyecto Religión Mundial (COW), Colombia | Nacional quinquenal; 1945-2010 | abierto | calibración | baja |
| ENDR 2019, Beltrán y Larotta | Individuo (n = 11.034), 5 regiones, Bogotá y San Andrés; 2019-20 | abierto | calibración, validación | alta |
| Beltrán 2013, pluralización religiosa (serie PROLADES) | Nacional 1951-2000; encuesta urbana 2010 (16 localidades) | abierto | calibración, parámetro | media |
| Beltrán y Quiroga 2017, pentecostalismo y política electoral | Elecciones nacionales; 1991-2014 | abierto | calibración, parámetro, estructura | alta |
| Beltrán y Creely, pentecostales y plebiscito | Plebiscito de 2016; cualitativo | abierto | estructura, validación | media |
| Basset 2018, claves del rechazo del plebiscito | Municipio (mapas); 2014-2016 | abierto | validación | alta |
| MOE 2019, Religión y política (cap. 4) | Nacional por cuatrienio; 1991-2018 | abierto | calibración, validación, estructura | media |
| Registraduría, Senado 2018 por mesa (datos.gov.co) | Mesa, agregable a municipio; 2018 (5,19 millones de filas) | abierto | calibración, validación | alta |
| Registraduría, Cámara 2018 por mesa (datos.gov.co) | Mesa, agregable a municipio; 2018 (4,14 millones de filas) | abierto | calibración, validación | alta |
| Registraduría, plebiscito 2016 y otros procesos | Municipio; 2016 y otros años por confirmar | abierto (no verificado) | calibración, validación | alta |
| Tesis FLACSO 2023 sobre MIRA y Colombia Justa Libres | Municipio; Senado 2018 | abierto (no verificado) | validación | media |
| Registro Público de Entidades Religiosas (MinInterior) | Entidad religiosa, nacional; sin base pública | solicitud | calibración, estructura | media |
| MinInterior, informe de gestión de Asuntos Religiosos (2019) | Nacional; conteos 2014-2019 | abierto | estructura, calibración | media |
| Ley 133 de 1994 | Norma; 1994 | abierto | estructura | alta |
| Sentencia C-027 de 1993 (Concordato) | Sentencia; 1993 | abierto | estructura | alta |
| Decreto 437 de 2018 | Norma; 2018 | abierto | estructura | alta |
| Constitución de 1991, artículo 19 | Norma; 1991 | abierto | estructura | alta |
| Campos 2003, Comisión de Conciliación Nacional | Eventos; 1995-2003 | abierto | estructura, validación | media |
| Huellas de paz y reconciliación (Conferencia Episcopal) | Eventos; 1853-2016 según la prensa | no disponible | estructura | media |
| Costa, Marcantonio y Rocha 2022 (Brasil) | Microrregión de Brasil; 1980-2018 | abierto | parámetro | alta |
| Plata y Plata 2022, iglesias y paz | Perfiles de líderes en Facebook; 2016 | abierto | estructura | media |
| Gómez Giraldo et al. 2021, universitarios de Bogotá | Individuo (n = 1.053); abril de 2018 | abierto | validación | baja |
| Comisión de la Verdad, informe final | Documento por volumen; sin volumen sobre iglesias | abierto (no verificado) | estructura | alta |

Estados de verificación en el catálogo tras la ronda de verif-F10: accesible: 26, solo_pagina: 4, pendiente: 2. Los dos pendientes son el portal de la Registraduría para el plebiscito (sin respuesta; existe en Wayback Machine) y el informe final de la Comisión de la Verdad (sin leer los volúmenes). La tesis de FLACSO pasó a solo_pagina (metadatos por Wayback Machine, PDF sin leer), y LAPOP y la proyección de Pew pasaron a accesible.

## Cómo se usaría cada fuente clave

| Fuente | Uso | Qué entra al modelo | Valor o regla concreta |
|---|---|---|---|
| Latinobarómetro (serie y microdatos) | calibración y validación | Trayectoria de católicos, evangélicos y sin religión por año; confianza en la Iglesia como medida de su legitimidad | Católicos 87 → 57 → 60 (primer dato, 2024, 2025/26); confianza en la Iglesia en América Latina 72 → 77 → 63 (1995, 2000, 2026; promedio regional), cae mucho menos que el catolicismo |
| Pew 2014 y 2024 | parámetro | Matriz de cambio de afiliación por cohorte | Criados católicos 79 %: 22 % salieron (13 a sin afiliación, 8 a protestantes, 1 a otra), 3 % entraron; retención 63 % (católicos) y 65 % (protestantes); sin afiliación sube de 5 % (criados así) a 23 % (hoy) |
| Pew 2024 por edad | calibración | Sustitución de cohortes | Católicos 50 / 58 / 72 y sin afiliación 33 / 25 / 10 en 18-34 / 35-49 / 50 o más |
| Pew proyección 2020-2070 | entrada (contraste) | Trayectoria exógena de secularización | 2070: cristianos 75 %, sin afiliación 24 % (parece quedarse corta frente al 23 % que Pew ya mide en 2024; confirmar con la base de proyecciones) |
| ENDR 2019 | calibración y validación | Composición inicial por región; importancia de la religión; proporción de cada religión dentro de cada voto del plebiscito | Católicos 57 %; evangélicos y pentecostales cerca de 20 %; en el plebiscito, los votos NO fueron 61,5 % católicos y 24,6 % evangélicos (sesgo de recuerdo: solo 18,1 % admitió el NO frente a 50,2 % real) |
| Beltrán 2013 (PROLADES) | calibración | Punto de partida 1970 y empalme con los años 2000 | Protestantes 1,3 % (1973), 3,2 % (1990), 5,3 % (2000) |
| DANE ECP | calibración y validación | Cruce individual religión por voto, partido, democracia y capital social | Variable P6945 (religión) y P2001S4 / P2003S4 (organización religiosa) verificadas; falta calcular el cruce |
| Registraduría 2018 (datos.gov.co) | calibración | Votos de MIRA y Colombia Justa Libres por municipio; kernel de distancia a la sede de la iglesia | MIRA 491.499 y CJL 452.149 (Senado); 576.998 y 191.109 (Cámara); Bogotá aporta 113.976 y 120.823 en el Senado |
| MOE 2019 y Beltrán y Quiroga 2017 | calibración y estructura | Eficiencia de conversión de fieles en votos; dinámica de listas, umbrales y alianzas | En 2010 los candidatos pentecostales sumaron cerca de 540.000 votos (5 %) frente a un potencial de 15 % del censo: cerca de un tercio; curules evangélicas de 3 (1991-94) a 10 (2018-22); umbral de 2 % desde 2003 y de 3 % después |
| Basset 2018 | validación | Prueba negativa: el voto religioso no explica el NO municipal | Correlación municipal entre voto cristiano 2014 y NO 2016 insignificante; MIRA algo más de 325.000 votos en 2014, apoyó el SÍ; la Misión Carismática Internacional apoyó el NO |
| Registro Público de Entidades Religiosas y informe de gestión | calibración y estructura | Número de organizaciones y su crecimiento | 7.627 (informe de 2019) a más de 12.000 (portada de 2026) |
| Constitución art. 19, Ley 133, C-027/93, Decreto 437 | estructura | Reglas del juego: libertad de cultos, igualdad de confesiones, fin del carácter confesional, convenios con el Estado | Sin parámetro; son reglas que el motor codifica |
| Campos 2003 y Huellas de paz | estructura y validación | La Iglesia como mediadora aceptada por ambos bandos | Comisión de Conciliación Nacional creada el 4-ago-1995; verificó el acuerdo gobierno-ELN del 25-oct-1997 |
| Costa, Marcantonio y Rocha 2022 | parámetro | Choque económico regional a crecimiento pentecostal y voto pentecostal | Coeficiente 1,603 (+6,1 puntos logarítmicos por una desviación estándar de aranceles) y +2 puntos de voto pentecostal en 2014; es Brasil |
| Gómez Giraldo et al. 2021 | validación | Dirección del gradiente religiosidad a voto individual | Voto SÍ: no creyentes 81,1 %, creyentes 68,7 %, católicos 64,8 %, cristianos no católicos 50,8 % (estudiantes de Bogotá) |

## Mecanismos que estas fuentes permiten alimentar (propuesta para el módulo)

Son hipótesis de diseño, no resultados. Cada una dice qué fuente la respalda y qué falta.

1. **Afiliación por cohortes y cambio de religión.** Cada cohorte de edad arranca con una mezcla de católicos, protestantes y sin afiliación y pasa por una matriz de transición. Con la sustitución de cohortes (los jóvenes tienen mucho menos catolicismo) puede bastar una matriz casi constante: Pew 2024 da las probabilidades y el gradiente por edad da el ritmo. Falta separar el ritmo por región y por contexto urbano.
2. **Conversión de capital religioso en votos.** Votos de un partido o lista confesional en un municipio = fieles del municipio × participación × eficiencia (cerca de un tercio en 2010 según Beltrán y Quiroga), con el efecto geográfico de la sede (la Misión Carismática Internacional rinde en Bogotá; la Cruzada Estudiantil y Profesional, en el Valle del Cauca). La regla de umbral (2 % desde 2003, 3 % después) es una discontinuidad que fuerza fusiones con partidos mayores; el caso MIRA 2014 (326.000 votos, 2,26 %, sin escaño) la ilustra.
3. **Choque económico a pentecostalismo.** El cambio en la afiliación pentecostal de una región responde al deterioro económico local, con el coeficiente brasileño como valor inicial y una banda ancha porque no hay análogo colombiano.
4. **Iglesia católica como mediadora y legitimadora.** Una confianza en la Iglesia que cae poco, una Comisión de Conciliación aceptada por ambos lados y presencia como socio del Estado explican por qué la Iglesia católica puede entrar como mediadora en el módulo de alianzas (ver F12B). Falta cuantificar cuántas veces y con qué resultado.
5. **Competencia religiosa y violencia.** Galindo-Silva y Tchuente (catalogado en F04) hallan que la llegada de la primera iglesia no católica a un municipio aumenta la probabilidad de violencia del conflicto, sobre todo guerrillera. Si se confirma con el texto, es un vínculo religión-territorio que el módulo de territorio puede usar.
6. **Prueba de que no se sobreestima.** El motor debe reproducir que la fuerza municipal de los partidos religiosos no predice el NO del plebiscito (Basset), y que la composición religiosa de los votos del NO sigue la de la población (ENDR).

## Qué falta

- **Afiliación religiosa por municipio.** No se halló ninguna serie municipal de religión, ni 1970-1990 ni después; no se halló pregunta de religión en los censos posteriores a 1918 (el de 1938 no la incluyó; los demás no se verificaron). La ECP y la ENDR solo dan región o departamento.
- **Votos de partidos religiosos por municipio 1991-2014 y 2022-2026.** Solo 2018 está abierto. El resto exige bajar los archivos de la Registraduría con navegador (403 a curl y a WebFetch). Para 2022 y 2026 solo hay prensa (La Silla Vacía para 2018, notas de 2026 sin cifras); el análisis de la MOE sobre la segunda vuelta de 2026 («voto cautivo») no trata de religión.
- **Registro Público de Entidades Religiosas por municipio, confesión y año.** Existe en el Ministerio del Interior (más de 12.000 entidades) pero no se publica como datos abiertos; hay que pedirlo por derecho de petición. Es el mejor proxy de presencia territorial de las iglesias.
- **Microdatos de la ENDR 2019 y de la encuesta de 2010 de Beltrán.** No aparecen publicados; solicitarlos a la Universidad Nacional.
- **Estudio municipal de religión y plebiscito.** No se encontró ninguno con regresión; Basset solo da mapas y «insignificante». Se puede construir cruzando el plebiscito por municipio (F19, F07) con el voto cristiano de 2018 y la ECP por departamento.
- **Parámetros colombianos.** No hay elasticidad colombiana de religión a economía; el único parámetro es de Brasil. Tampoco hay valores para la eficiencia de conversión en otros años que 2010.
- **Iglesias como víctimas y actores del conflicto.** No se halló un registro de líderes religiosos asesinados o secuestrados (CNMH, Registro Único de Víctimas): es una pista sin explorar. El informe de la Comisión de la Verdad no tiene volumen sobre iglesias.
- **Presencia de la Iglesia católica por municipio** (diócesis, parroquias, sacerdotes), **financiación pública a iglesias** (contratación de educación y salud, exenciones) y **cuentas de los partidos religiosos**: no se exploraron; SECOP está en datos.gov.co y se podría filtrar por contratistas religiosos.
- **1970-1990.** Casi todo lo cuantitativo es de después de 1995; para el Concordato de 1973, el Frente Nacional y la teología de la liberación solo hay normas y narrativa.
- **Variables concretas de LAPOP y ELCA.** Resuelto para LAPOP en la verificación: las rondas de Colombia son 2004-2023 y la religión es q3 (2004-2009), q3c (2010-2016) y q3cn (2018); quedan por leer 2021 y 2023. No se revisó si la Encuesta Longitudinal Colombiana (ELCA) pregunta religión.

## Límites de esta ronda

- El presupuesto de búsquedas web del turno se agotó a mitad del trabajo. Lo restante se completó con descargas directas y con las búsquedas internas de repositorios de datos (catálogo de datos.gov.co, Harvard Dataverse, OSF y el catálogo IHSN), que no son buscadores web.
- Los sitios de la Registraduría, MDPI, FLACSO, la Universidad San Buenaventura y la Fundación Konrad Adenauer devolvieron 403 o desafíos anti-bot. De ellos solo se cataloga lo que pudo confirmarse por otra vía o se deja como pendiente.
- El artículo de Beltrán y Creely se leyó en su traducción al español (Revista Colombiana de Sociología, 2022); la versión en inglés de MDPI (Religions 9(12): 418, 2018) no abrió. F19 cataloga el título en inglés.
- Nada de lo que se descargó está en el repositorio; las muestras (CSV de WRP, tabla de la ECP, agregado de MIRA y Colombia Justa Libres por municipio, PDF) quedan en la carpeta de descargas.

## Verificación

Verificador: verif-F10 (5-dic-2026). Descargas y scripts de lectura en `trabajo-local/fuentes/verif-F10/`. Se probaron las 49 URL del catálogo con `curl -sIL` y se registraron código y tipo de contenido (en `verif-F10/head1.txt`): 44 dan 200, 3 dan 403 (las dos de FLACSO y la página de Javeriana del DOI de Gómez Giraldo, que con cabecera de navegador da 200; FLACSO sigue en 403), 1 da 202 (reto anti-bot del DOI de Dataverse, cuya API sí responde 200) y 1 no responde (la Registraduría). En las seis fuentes de la columna vertebral (Latinobarómetro, Pew 2014 y 2024, ENDR 2019, ECP del DANE y Registraduría 2018) se descargó el archivo o se consultó la API y se recalcularon las cifras del catálogo; también se leyeron los archivos de WRP, LAPOP y las proyecciones de Pew.

Resultado: 26 accesibles, 4 solo_pagina, 2 pendientes y ninguna no_encontrada. No hay base de alianzas en F10 ni entradas con delitos: las dos entradas del módulo `alianzas` (Campos 2003 y Huellas de paz) son hechos de mediación sin imputaciones, y las menciones a parapolítica o a una investigación por lavado de activos en Beltrán y Quiroga no pasaron al catálogo.

Correcciones hechas en el catálogo (los JSON parsean todos):

1. **ECP del DANE.** El 28,5 % de P6945 vacío son los menores de 18 años. El 56 % de católicos que se cita es sobre todas las personas ponderadas (56,2 %); entre los adultos es 78,6 %, un valor atípico frente a ENDR (57 %), Pew (60 %) y LAPOP (66,5 %). Se añadió el código 11 y se bajó la calidad a media.
2. **LAPOP.** Estaba como solo_pagina con rango 2010-2016; hay 10 rondas (2004-2023) y 5 estudios especiales, con descarga directa. Se añadió la serie de católicos 83,4 a 66,5 y los nombres de variable.
3. **Latinobarómetro.** Dos variables listadas no están en la oleada de muestra: «pertenencia a organizaciones religiosas» (solo 2007) y «líderes religiosos y corrupción» (solo 2016 y 2018).
4. **Costa, Marcantonio y Rocha.** El archivo de OSF es el documento del 19-may-2022 y no el preprint v1 de 2019.
5. **MOE.** El 13 % de Pew no está en el texto de la MOE.
6. **FLACSO.** Se corrigieron título y autor con la captura de Wayback Machine.
7. **Pew, proyección.** Los datos del csv van incrustados en la página: se extrajo la serie 2020-2070; su base de 2020 (9,9 % sin afiliación) no cuadra con el 23 % medido en 2024.
8. **Registraduría 2018.** 59 de los 1.139 pares de municipios son consulados; el CNE da 463.521 votos a Colombia Justa Libres frente a 452.149 de la base (preconteo).
9. **Basset.** La prueba de validación del voto cristiano deja fuera los votos de la Misión Carismática en la lista cerrada del Centro Democrático.

Tabla de verificación:

| Fuente | Estado | Cómo | Nota |
|---|---|---|---|
| `rel-latinobarometro-microdatos` | accesible | curl 200 (página y zip 2023, 4,77 MB); .dta leído (19.205 filas, Colombia 1.200); XLSX de series | S1, S1A, P13ST.C y P41ST.I confirmadas. Corregido: «pertenencia a organizaciones religiosas» solo en 2007 y «líderes religiosos y corrupción» solo en 2016 y 2018. Colombia no está en 1995 y sí en 1996. 2023 sin ponderar: 63,4 % católicos. |
| `rel-latinobarometro-informe-religion-2026` | accesible | curl 200; PDF de 26 páginas con pdftotext | Confirmados 87 (1995), 57 (2024), 60 (2025/26), -28; región 80 a 55, ninguna 4 a 16, confianza 72/77/63. Sin cambios. |
| `rel-lapop-americasbarometer-colombia` | accesible | curl 200; directorio de datos y 15 archivos .dta de Colombia descargados y leídos (2004-2018 y especiales 2005-2013) | Pasó de solo_pagina a accesible. Corregido: rondas 2004-2023 (no solo 2010-2016); variables q3, q3c, q3cn, q5a, q5b y wt; descarga sin cuenta con acuerdo de uso. Nueva serie de católicos 83,4 (2004) a 66,5 (2018). |
| `rel-obsdemocracia-religion-lapop-2016` | accesible | curl 200 (redirige); PDF de 14 páginas con pdftotext | Todas las cifras coinciden. Matiz: «estable 2010-2016» es aproximado (microdatos LAPOP: 75,3 a 71,5 % de católicos). |
| `rel-wvs-colombia-olas-3-5-6-7` | solo_pagina | curl 200; cuatro páginas de variable del catálogo IHSN | Porcentajes y N de las cuatro olas coinciden. Microdatos no descargados (piden inicio de sesión). Se mantiene la advertencia sobre la ola 7. |
| `rel-dane-ecp-microdatos` | accesible | curl 200; zip de 2019 (3 MB) con csv leído; diccionarios 2015-2023; nueve catálogos | Corregido: los vacíos de P6945 son los 17.420 menores; entre adultos 78,6 % católicos y el 56 % citado es sobre todas las personas (56,2 %); código 11 = no sabe; P2001S4 y P2003S4 también en 2023. Calidad baja a media. |
| `rel-pew-religion-latinoamerica-2014` | accesible | curl 200; PDF de 2,5 MB con pdftotext | 79/13/6/2, 92 a 79, 74 % y 84 %, entradas y salidas, serie 80/91/95/79 (p. 28) y n = 1.508 coinciden. Sin cambios. |
| `rel-pew-religion-latinoamerica-2024` | accesible | curl 200; PDF del informe con pdftotext | 79 a 60, 13 a 15, 6 a 23, 22 %, matriz de cambio, retención 63 y 65 y gradiente por edad coinciden. Añadido: Colombia n = 1.051 (±4,3). Datos exigen cuenta de Pew. |
| `rel-pew-futuro-religiones-colombia` | accesible | curl 200; csv incrustado en la página extraído | Pasó de solo_pagina a accesible. 75 y 24 % en 2070 confirmados; añadida la serie 2020-2070. La base de 2020 (9,9 % sin afiliación) queda muy por debajo del 23 % medido en 2024. |
| `rel-wrp-religion-mundial-colombia` | accesible | curl 200; csv de 871 KB leído con python -I | Todas las cifras de católicos y protestantes (1970-2010) coinciden con las filas COL (state 100). Calidad baja se mantiene por el empalme 1995-2000. |
| `rel-endr-2019-beltran-larotta` | accesible | curl 200; PDF de 12 MB con pdftotext | 11.034 casos, 57 %, Gráfica 288, 55,3/45,8 y 18,1 frente a 50,2 coinciden. Matiz de error por región (San Andrés 3,7 %). «Otras religiones menos de 1» solo está en una gráfica. |
| `rel-beltran-2013-pluralizacion` | accesible | curl 200; PDF con pdftotext | Tabla PROLADES, censo de 1918 y encuesta de 2010 (70,9/16,7/2,2/2,5; 39 %) coinciden. |
| `rel-beltran-quiroga-2017-pentecostalismo-electoral` | accesible | curl 200 (DOI y PDF); PDF con pdftotext | 540 mil (5 %), 15 %, 69.254, 326 mil (2,26 %), 411 mil, umbrales coinciden. «Un tercio» es aritmética del catálogo; la fecha 2012 de la reforma del 3 % no se contrastó con la norma. |
| `rel-beltran-creely-pentecostales-plebiscito` | accesible | curl 200; PDF de 31 páginas con pdftotext | Resultado oficial de la nota 1 coincide. Añadida la nota 2 (Colombia Justa Libres 463.521 del CNE). Versión en inglés de MDPI no reprobada. |
| `rel-basset-2018-plebiscito-cartografia` | accesible | curl 200; PDF con pdftotext | Citas y cifras coinciden. Salvedad nueva: el voto cristiano excluye los votos de la Misión Carismática en la lista cerrada del Centro Democrático (nota 4); correlación sin coeficiente. |
| `rel-moe-2019-religion-y-politica` | accesible | curl 200; PDF de 108 páginas con pdftotext | 3 curules y 114.089 votos, 10 curules y casi 1,5 millones, 20 % de Calderón, estrategia 2003 coinciden. Corregido: el 13 % de Pew no está en el texto de la MOE. |
| `rel-registraduria-senado-2018-datosgov` | accesible | curl 200 (API SODA); consultas de conteo y agregación | 5.191.659 filas, MIRA 491.499 y CJL 452.149, 2.210 combinaciones y Bogotá coinciden. Añadido: 59 de los 1.139 pares son CONSULADOS; el CNE da 463.521 para CJL (la base parece preconteo). 501.489 de La Silla Vacía no verificado. |
| `rel-registraduria-camara-2018-datosgov` | accesible | curl 200 (API SODA); conteo y agregación | 4.135.369 filas, MIRA 576.998 y CJL 191.109 coinciden. |
| `rel-registraduria-historico-plebiscito-2016` | pendiente | curl 000 y 403; Wayback Machine 21-abr-2024 | Sigue pendiente: el portal existe (actas de escrutinio por municipio, no tabla) pero no responde. No está en la columna vertebral. |
| `rel-flacso-2023-tesis-mira-cjl` | solo_pagina | curl 403; Wayback Machine (13-may-2025) | Pasó de pendiente a solo_pagina. Corregido título y autor: Novoa García (2023), «Estrategias de la Iglesia Evangélica para la participación política en Colombia». Tablas 3.3 y 3.4 sin leer. |
| `rel-mininterior-registro-entidades-religiosas` | solo_pagina | curl 200; portada leída | «Más de 12.000 comunidades de fe registradas» confirmado. Sin datos descargables (solicitud). |
| `rel-mininterior-dar-informe-gestion` | accesible | curl 200; PDF de 13 páginas | 7.627 (1.053 + 6.573 suma 7.626), 703, 46 acciones con más de 5.864 líderes y 32 + 5 mesas coinciden. |
| `rel-ley-133-1994-libertad-religiosa` | accesible | curl 200; página leída | Título y fecha (26 de mayo de 1994) coinciden; articulado no revisado. |
| `rel-corte-c027-1993-concordato` | accesible | curl 200; texto de 1,1 MB | «Tratado sui géneris» y Ley 20 de 1974 coinciden; parte resolutiva no leída. |
| `rel-decreto-437-2018-politica-libertad-religiosa` | accesible | curl 200; PDF de 19 páginas | Encabezado y ubicación en el Decreto 1066 de 2015 coinciden. |
| `rel-constitucion-1991-art-19-libertad-cultos` | accesible | curl 200; artículo 19 localizado | Texto citado coincide. |
| `rel-drclas-campos-2003-comision-conciliacion` | accesible | curl 200; texto leído | 4-ago-1995, quince miembros, 25-oct-1997 (primer acuerdo gobierno-ELN, tres observadores de la OEA), Granada y Cocorná, mesa 1998-2002 coinciden. |
| `rel-cec-huellas-de-paz-y-reconciliacion` | solo_pagina | curl 200; nota de El Tiempo leída | Libro y cobertura 1853-2016 según la prensa confirmados; sin enlace al libro. |
| `rel-costa-marcantonio-rocha-pentecostales-recesion` | accesible | API Dataverse 200 (CC0, 13 archivos); documento de OSF con pdftotext; DOI 202 | 1,603, 0,038, 6,1, 21 % y +2 puntos coinciden. Corregido: el archivo de OSF es el documento del 19-may-2022 y no el preprint v1 de 2019. |
| `rel-plata-plata-2022-iglesias-representaciones-paz` | accesible | curl 200; PDF de 10 páginas | Título, autores, número, páginas, DOI y método coinciden. |
| `rel-gomez-giraldo-2021-universitarios-plebiscito` | accesible | curl 200 (PDF de Redalyc); PDF de 10 páginas con pdftotext | 1.053 encuestas, 28 universidades, abril de 2018 y las cifras de voto SÍ coinciden. El DOI da 403 sin cabecera de navegador. |
| `rel-cev-informe-final-iglesias` | pendiente | curl 200; página de volúmenes leída | Sigue pendiente: ningún volumen trata de iglesias; no se abrió ninguno. No está en la columna vertebral. |
