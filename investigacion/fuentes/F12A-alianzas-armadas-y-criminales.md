# F12A · Fuentes para el módulo «alianzas»: actores armados y criminales con actores políticos, económicos y estatales (1958-2026)

> Etiqueta `fuente-F12A` · 5-dic-2026 · Catálogo: `datos/catalogo/F12A.json` (33 entradas) · Base codificada: `datos/alianzas_armadas_politicas.json` (48 alianzas) · Complementa al agente de alianzas sociales (`datos/alianzas_sociales_politicas.json`), que cubre lo no armado.

## Resumen

- Hay **fallos y expedientes** abundantes para 1989-2012 (parapolítica, Corte IDH, Corte Suprema, Justicia y Paz) y **procesos abiertos** de la JEP para 1984-2016. No hay ninguna base única de «alianzas»: hay que **codificarlas** a partir de sentencias, informes oficiales y estudios. La base `alianzas_armadas_politicas.json` es ese primer ejercicio: 48 entradas, 23 con fallo, 11 con informe oficial, 12 con estudio y 2 con prensa verificada (tras la verificación, «farcpolítica» pasó de fallo a prensa verificada).
- Los datos **municipales listos para usar** son pocos pero buenos: Daly (alcaldes ligados a paramilitares 1988-2015, 1.128 municipios) y Nieto-Matiz (catastro, predial y justicia local en 2007-2011), ambos con réplica abierta en Harvard Dataverse.
- Lo más débil es **antes de 1982** (solo el marco legal de 1965) y **después de 2016** (grupos armados y política local con fallos recientes; Paz Total). Ver «Qué falta».
- **Límite del método:** el presupuesto de `WebSearch` del flujo se agotó a mitad de la tarea. Lo que sigue se verificó con `curl` y `WebFetch` sobre URLs conocidas y con descargas leídas en la carpeta de descargas. Lo que no se pudo abrir queda marcado «pendiente».

## Qué existe

| Familia | Qué hay | Estado |
|---|---|---|
| Fallos judiciales colombianos | Sentencias de la Corte Suprema contra aforados (88 de 2006 a 2022), condenas de Noguera (2011, 2017) y de Santofimio (2011; revisión inadmitida en 2023), Corte Constitucional C-572/97 (Convivir) y C-525/23 (Paz Total) | Leídos vía síntesis oficiales (comunicados, CEV); las sentencias completas no se descargaron |
| Fallos internacionales | Corte IDH: 19 Comerciantes (2004), Mapiripán (2005), Pueblo Bello (2006), Ituango (2006), La Rochela (2007), Cepeda Vargas (2010), Unión Patriótica (2022). Plea de Chiquita ante un tribunal federal de EE. UU. (2007) | Textos leídos en copias; el sitio de la Corte IDH bloquea clientes automáticos |
| Informes oficiales | CNMH, ¡Basta Ya! (2013); CEV (2022): consultoría sobre parapolítica y fichas del Proceso 8000; JEP macrocasos 06 (UP) y 08 (fuerza pública + paramilitares + terceros civiles) con su estado | Leídos |
| Microdatos municipales | Daly (alcaldes 1988-2015); Nieto-Matiz (catastro y predial) | Descargados y revisados |
| Estudios con parámetros | Acemoglu, Robinson y Santos (2013); Dube y Naidu (2015) | El primero leído y con paquete de réplica (.dta); el segundo leído en su versión NBER de 2014 (la publicada es de pago) |
| Bases internacionales | UCDP, PA-X, Kroc PAM, ACLED, Mapping Militants | UCDP, PA-X y Kroc con muestra descargada y contada; ACLED y Mapping Militants solo páginas |
| Prensa y ONG | Verdad Abierta, HRW (1996), La Silla Vacía, SUR/Nuevo Arco Iris, El Espectador, El Tiempo (archivo) | Leídos los pasajes citados |

## Columna vertebral del módulo (6 fuentes)

1. **Consultoría de la CEV (2022) sobre parapolítica**: 88 sentencias, 10 pactos con fecha, lugar, alcance, firmantes y situación jurídica. Es la mejor tabla de «alianza → resultado judicial».
2. **CNMH ¡Basta Ya! (2013) y su Observatorio de Memoria y Conflicto**: atribución por actor (paramilitares 38,4 % de los asesinatos selectivos y 58,9 % de las masacres) y narrativa documentada de las alianzas 1965-2005.
3. **Corte IDH (7 sentencias de 2004 a 2022)**: define la colaboración fuerza pública-paramilitares y su medida (en la UP: 71,5 % paramilitares, 16,4 % agentes estatales, 6,2 % en acción conjunta).
4. **Daly y Nieto-Matiz**: microdatos municipales de alcaldes aliados con paramilitares y sus efectos en seguridad, educación, catastro y recaudo.
5. **Acemoglu, Robinson y Santos (2013)**: el canal electoral y el «quid pro quo» ejecutivo-paramilitares, con coeficientes.
6. **JEP macrocasos 06 y 08, y el balance de la Sala Especial de Primera Instancia (2026)**: estado actual de los procesos (imputaciones de 2025 y 2026) y tasa de judicialización vigente.

Paz Total (Ley 2272 de 2022 y C-525 de 2023) aporta la **estructura** del marco legal vigente, pero casi no aporta datos.

## Tabla de fuentes

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| CEV, consultoría «Partidos políticos y paramilitarismo» (2022) | Sentencia y pacto regional; 1990-2022 | Abierto (PDF) | calibración, validación, estructura | Alta |
| CNMH, ¡Basta Ya! (2013) | Nacional; 1958-2012 | Abierto (PDF) | calibración, validación, estructura | Alta |
| CNMH, Observatorio de Memoria y Conflicto | Evento; 1958-2018 (por verificar) | Abierto; no se halló descarga (el micrositio no responde) | calibración, validación | Alta |
| Corte IDH, sentencias de Colombia (7 casos) | Caso-sentencia; 1987-2022 | Abierto (copias; el sitio oficial bloquea) | calibración, estructura | Alta |
| Corte IDH, Unión Patriótica (Serie C 455) | Caso; 1984-2022 | Abierto | calibración, validación, parámetro | Alta |
| JEP, macrocaso 08 | Caso y compareciente; 1999-2026 | Abierto (página) | calibración, estructura | Alta |
| JEP, macrocaso 06 | Caso; 1984-2016 | Abierto (página) | calibración, validación | Alta |
| Corte Suprema, balance de la Sala Especial 2026 | Agregado; 2018-2026 | Abierto | calibración | Alta |
| Daly, alcaldes ligados a paramilitares (Dataverse) | Municipio-año; 1981-2019 | Abierto (tab, 5 MB) | calibración, validación, parámetro | Alta |
| Nieto-Matiz, colusión criminal y capacidad estatal (Dataverse, CC0) | Municipio; 2004-2011 | Abierto (.rda) | calibración, parámetro | Alta |
| Acemoglu, Robinson y Santos (2013) | Municipio-año; 1991-2006 | Abierto (PDF y paquete de réplica .dta/.do, 25 MB) | parámetro, validación, estructura | Alta |
| Dube y Naidu (2015) | Municipio-año; 1988-2005 | Abierto en la versión NBER 2014; la publicada es de pago | parámetro, validación | Alta |
| UCDP (eventos, díadas, acuerdos) | Evento y díada; 1989-2025 | Abierto | calibración, validación | Alta |
| PA-X (acuerdos de paz) | Acuerdo; 1990-2025 | Abierto | estructura, parámetro | Alta |
| Kroc PAM (Acuerdo Final 2016) | Estipulación-mes; 2016-2024 (578 estipulaciones, dic-2016 a nov-2024) | Abierto (xlsx) | calibración, validación | Alta |
| ACLED | Evento; 2018-2026 | Registro gratuito | validación | Media |
| Mapping Militants (ahora en Rice) | Organización; 1964-2026 (perfiles de FARC, AUC, ELN y Clan del Golfo) | Abierto; el PDF exige sesión | estructura, validación | Media |
| MOE, mapas y factores de riesgo electoral | Libros por elección nacional; 2014-2026 (escala sin verificar) | Abierto | validación, entrada | Media |
| VerdadAbierta.com | Nota y expediente; 2000-2026 | Abierto | estructura | Media |
| CEV, Proceso 8000 y narcotráfico-Congreso | Legislatura; 1978-1996 | Abierto | calibración | Media |
| El Tiempo (archivo): condenas y votación del Proceso 8000 | Caso; 1994-1996 | Abierto | validación | Media |
| HRW, Colombia's Killer Networks (1996) | Informe; 1982-1996 | Abierto | estructura | Media |
| DOJ de EE. UU., plea de Chiquita (2007) | Caso; 1997-2007 | Abierto | calibración, estructura | Alta |
| Corte Constitucional C-572/97 (Convivir) | Norma-sentencia; 1994-1997 | Abierto | estructura | Alta |
| Ley 2272 de 2022 y C-525 de 2023 (Paz Total) | Norma-sentencia; 2022-2026 | Abierto | estructura | Alta |
| Acto Legislativo 03 de 2017 y Acuerdo Final | Norma; 2016-2026 | Abierto | estructura, parámetro | Alta |
| Corte Suprema, comunicados Santofimio (2023) y Noguera (2017) | Caso-sentencia; 1989-2023 | Abierto | calibración | Alta |
| «Farcpolítica»: archivo de procesos y nulidad de 2016 | Caso; 2008-2016 | Abierto (prensa) | validación | Media |
| SUR/Nuevo Arco Iris: cohesión del ELN (2024) | Artículo; 2022-2024 | Abierto | estructura, validación | Media |
| La Silla Vacía: monitor de Paz Total | Proceso de paz; 2022-2026 | Abierto | entrada, validación | Media |
| El Espectador: Quibdó y Clan del Golfo (2024) | Nota; 2024 | Abierto | validación | Media |
| CEV, Informe Final (hallazgos y recomendaciones) | Informe; 1958-2016 | Abierto | estructura, calibración | Alta (sin leer) |
| Defensoría, Sistema de Alertas Tempranas | Alerta; 2017-2026 (380 alertas en el listado) | Abierto (listado web; sin descarga masiva) | validación, entrada | Media |

## Cómo se usaría cada fuente clave

**1. Consultoría de la CEV (calibración, validación y estructura)**

- Calibración. Cuántos pactos hubo (10 entre marzo de 2000 y septiembre de 2003), de qué alcance (municipal, departamental, regional, nacional) y con qué intensidad. Entre las 88 sentencias hay 35 contra senadores, 37 contra representantes y 16 contra gobernadores, en 18 de los 32 departamentos y con 12 partidos. Con esto se fija cuántas alianzas activas tiene el módulo por elección y cómo se reparten entre partidos y regiones.
- Estructura. El patrón repetido es: reunión convocada por el jefe armado, uno o dos meses antes de las elecciones, con 90 a 600 asistentes; escogencia de un candidato único por votación pública (Chivolo: 410 votantes, 266 contra 138); reglas de contratación (Córdoba: un 10 %); oficial de enlace con la gobernación (El Cañito); documento firmado en 32 ejemplares (Ralito).
- Validación. El rezago entre el pacto y la condena: por los años de pacto y sentencia, de siete a once años en los congresistas (Ralito 2001 → sentencia de 2008; Chivolo 2000 → 2011; El Cañito 2000 → 2011; Barranco de Loba 2003 → 2012) y unos veinte en un alcalde local (Granadazo 2000 → 2020). Cálculo propio sobre fechas verificadas.

**2. CNMH ¡Basta Ya! (calibración, validación y estructura)**

- Calibración. Ponderación de actores en la violencia letal: 220.000 muertes, 81,5 % civiles; asesinatos selectivos (23.161): paramilitares 38,4 %, guerrillas 16,8 %, fuerza pública 10,1 %; masacres (1.982): paramilitares 58,9 %, guerrillas 17,3 %, fuerza pública 7,9 %.
- Estructura. Hitos de alianza codificados: Decreto 3398 de 1965, MAS (Procuraduría 1983: 163 personas, 59 militares en servicio activo), ACDEGAM, Los Pepes, Convivir (414 en marzo de 1997), Urabá 1995-1998 y Ralito.
- Validación. Sirve para comprobar que el modelo reproduce el pico de violencia 1996-2002 y su caída tras las desmovilizaciones de 2003-2006 (serie de violencia por actor del Observatorio).

**3. Corte IDH (estructura y calibración)**

- Estructura. Fija qué cuenta como «colaboración»: transporte y paso por zonas militares (Mapiripán), omisión durante la masacre y encubrimiento, información e instrucción a civiles, cobertura legal (Decreto 3398 y Convivir).
- Calibración. En la UP, de 2.967 casos con autor reconocido: 71,5 % paramilitares, 16,4 % agentes del Estado, 6,2 % acción conjunta. Esta mezcla es un parámetro para decidir cuánta violencia paramilitar va con respaldo estatal.

**4. Daly y Nieto-Matiz (parámetro y validación)**

- Daly: 515 elecciones municipales reñidas, 358 con alcalde «tratado» en 220 municipios. El resultado del artículo es menos inseguridad y crimen y peor educación bajo un alcalde ligado a milicias. El efecto se puede usar como elasticidad del módulo de territorio a la alianza local.
- Nieto-Matiz: la victoria de un alcalde afín a los paramilitares en 2007 reduce el predial y empeora catastro, titulación y justicia local. Es la elasticidad para la capacidad territorial del Estado (módulos `estado` y `tierra`). Los datos están en .rda (se leen con R; el verificador los abrió con un lector propio en Python: 1.086 municipios y 49 variables).

**5. Acemoglu, Robinson y Santos (parámetro, validación y estructura)**

- Parámetro. Efecto de la presencia paramilitar sobre el voto a terceros partidos en el Senado (Tabla 3, columna 1): 10,04 en 1994; 12,54 en 1998; 42,22 en 2002; 38,66 en 2006 (puntos porcentuales de voto a terceros por cada ataque paramilitar por 1.000 habitantes; verificado contra el PDF y reproducido con los datos de réplica, N = 5.379).
- Validación. Un modelo con acción armada sobre elecciones debe reproducir el salto posterior a 2002 y la persistencia paramilitar donde sube el voto del candidato presidencial cercano (Tabla 6).
- Estructura. El «quid pro quo» con las votaciones de los artículos 70 y 71 de la Ley de Justicia y Paz.

**6. JEP y Corte Suprema 2026 (validación y calibración)**

- JEP caso 08: 15.710 víctimas atribuidas a la fuerza pública y 56.502 a paramilitares; 2.840 comparecientes (2.812 de la fuerza pública, 23 terceros civiles). Imputación del 10-nov-2026 por 32 masacres de Montes de María. JEP caso 06: 5.733 víctimas de la UP; 9-dic-2025, imputación de genocidio a cinco exmilitares. Son imputaciones, no sentencias.
- Corte Suprema, balance del 27-feb-2026: 34 sentencias y 55 procesos activos contra congresistas desde 2018. Es el nivel actual de judicialización; no se limita a la parapolítica.

## Hallazgos para el diseño del módulo

- **Alianza como intercambio con calendario electoral.** Los pactos regionales se fechan entre 1 y 4 meses antes de las elecciones (Chivolo, El Cañito, Barranco de Loba, Casanare 2003, Magdalena 2001; El Difícil, unos nueve meses antes) y se sellan con candidatura única, contratación y burocracia. Sirve como regla de decisión: el actor armado busca candidato; el político busca votos y orden.
- **Tres canales de pago documentados:** contratación (10 %), burocracia y co-gobierno, y protección o seguridad (alcaldes de Daly: menos crimen, menos educación). El pago de empresas (Chiquita: más de 100 pagos y más de USD 1,7 millones, 1997-2004) aparece como protección bajo amenaza.
- **Respaldo estatal gradual:** de la base legal (1965-1989), a Convivir (1994-1997, C-572/97 corta las armas), a la acción u omisión operativa (Mapiripán, Ituango, Urabá). Cada escalón tiene su corte o ruptura: Decreto 815 de 1989, C-572 de 1997 y las condenas de 2006 en adelante.
- **Rupturas:** la exposición judicial (2006), la desmovilización (2003-2006), y las negociaciones de paz. En paralelo el Estado también pacta con las guerrillas (M-19, EPL, PRT y Quintín Lame en 1989-1991; FARC en 1984, 1998-2002 y 2016) con pagos en curules, amnistía y zonas.
- **Neutralidad.** «Farcpolítica» se incluyó con el mismo rasero: acusación sin condena verificada (la Corte Suprema desacreditó los computadores de «Raúl Reyes» como prueba; el Consejo de Estado anuló una destitución en 2016).

## Base codificada: `datos/alianzas_armadas_politicas.json`

- **48 alianzas**, con los campos pedidos. `desde` y `hasta` son años; `hasta: null` marca procesos abiertos (6: JEP casos 06 y 08, Paz Total, ELN, Comuneros del Sur, Quibdó).
- **Distribución por década de inicio:** 1960 (1: el marco legal de 1965), 1970 (1: narcopolítica desde 1978), 1980 (10), 1990 (16), 2000 (15), 2010 (1), 2020 (4). La concentración 1980-2005 refleja dónde hay fallo, no dónde hubo más alianzas.
- **Evidencia:** `fallo` es la sentencia o el acuerdo de culpabilidad; `informe_oficial`, la fuente del Estado o de la justicia transicional (CNMH, CEV, JEP, norma); `estudio`, académico o de ONG; `prensa_verificada`, una nota (1).
- **Personas:** solo se nombra a quien tiene fallo judicial (Santofimio) o está en un comunicado oficial de la Corte; el resto se describe por institución o cargo. Los procesos abiertos se rotulan como imputación, no como sentencia.
- **Convenciones:** las fechas con día exacto van en el texto del campo `objetivo` o `resultado`; si dos fuentes difieren (La Uribe: 28-mar-1984 según el CNMH y 24-may-1984 según la Corte IDH) se deja ambas.

## Qué falta

1. **1958-1980.** Casi nada codificado. No se localizó una fuente con fallo o informe oficial para bandoleros y partidos, ni para las autodefensas campesinas anteriores a 1965. Hace falta un estudio académico con paquete de réplica sobre La Violencia y el Frente Nacional.
2. **Sentencias completas de la Corte Suprema.** Solo se leyeron síntesis (CEV, comunicados). Habría que bajar de la relatoría de la Rama Judicial cada sentencia, verificar la situación jurídica de cada firmante de Ralito y Casanare (las tablas de la CEV salieron desordenadas del PDF) y registrar las preclusiones y absoluciones.
3. **Alianzas desde 2006 con fallo.** No se encontraron ni verificaron fallos recientes sobre grupos armados y política local (Clan del Golfo, disidencias, ELN con alcaldes o concejales). El balance de la Sala Especial de 2026 no distingue la parapolítica de otros delitos.
4. **Paz Total en detalle.** Faltan decretos de ceses al fuego y zonas de ubicación temporal, el estado de las mesas con el Estado Mayor Central, la Segunda Marquetalia, la Coordinadora Nacional Ejército Bolivariano y el Clan del Golfo, y qué pasó después del cambio de gobierno del 7-ago-2026. Falta verificar si el Congreso prorrogó la vigencia de cuatro años de la Ley 2272 (vence el 4-nov-2026).
5. **Empresas.** Solo Chiquita tiene fallo verificado. No se verificaron los casos de palma y despojo en Urabá, ni los de minería de carbón en el Cesar (la JEP tiene terceros civiles en el caso 08: 23 comparecientes).
6. **Medios, iglesias, sindicatos y gremios** no se trataron (alianzas sociales: otro agente).
7. **Estudios sin réplica o sin leer:** Dube y Naidu (sin paquete de réplica; solo se leyó la versión NBER); Acemoglu, Robinson y Santos sí tienen paquete (hallado por el verificador); la ficha de Cacarica/Operación Génesis (2013) y las sentencias de la Corte IDH de 2014 a 2023; los tomos del Informe Final de la CEV.
8. **Cruce electoral.** La Registraduría respondió 403; los resultados municipales se cruzan en el módulo `politica`.
9. **Defensoría y MOE.** El repositorio de alertas tempranas está en alertastempranas.defensoria.gov.co (falta ver si permite descarga masiva); hay que abrir los mapas de riesgo electoral por elección.
10. **Cifras por verificar contra el PDF:** los coeficientes de la Tabla 3 ya quedaron verificados (ver «Verificación»). Queda la sentencia de los alcaldes de Tierralta: la consultoría de la CEV da para un mismo exalcalde 75 meses (sentencia anticipada) y 10 años y 6 meses; se usó solo «condenado».

## Limitaciones de método

- Las URLs del catálogo se probaron con `curl` (código 200) salvo las dos de DOI de Dataverse (202, redirección dinámica; la API del repositorio sí devuelve 200) y la de Dube y Naidu (403, la revista bloquea; se verificó con Crossref y con la versión NBER).
- Las sentencias de la Corte IDH se leyeron en copias (Nizkor, Colectivo de Abogados, EHRAC, Queen's University Belfast) porque `corteidh.or.cr` devuelve 403 a clientes automáticos; las fichas técnicas de `biblioteca.corteidh.or.cr` sí responden.
- Muestras descargadas solo en la carpeta de descargas de F12A: Daly (5,2 MB), Nieto-Matiz (ficha de variables), CNMH (23,9 MB), consultoría de la CEV (1,4 MB) y el texto de las sentencias.

## Verificación

Verificador adversarial «verif-F12A», 5-dic-2026 (fecha `2026-12`). Descargas en `trabajo-local/fuentes/verif-F12A/`. Se probaron más de 100 URL con `curl -sIL` o WebFetch: las 49 del catálogo y de la base dieron 200, salvo los DOI de Dataverse (202), los datafiles de Dataverse en HEAD (403; en GET dan 303 y luego 200) y el DOI de Dube y Naidu (403); `corteidh.or.cr` da 403 y el micrositio del CNMH no responde. El resto son enlaces nuevos hallados al verificar. Se leyeron los textos o las muestras de las fuentes importantes. El presupuesto de WebSearch del flujo estaba agotado: no se hicieron búsquedas; todo se encontró siguiendo enlaces de las propias páginas y las API abiertas de Crossref, OpenAlex y Dataverse.

Resultado: 33 de 33 entradas existen. Estados: 26 `accesible` y 7 `solo_pagina`; ninguna `no_encontrado`. Se corrigieron o completaron 21 entradas del catálogo y se cambió el contenido de 9 de la base. Las seis fuentes de datos más importantes (CEV, CNMH, Corte IDH, Daly y Nieto-Matiz, Acemoglu y otros, JEP) se descargaron o se leyeron; la Tabla 3 de Acemoglu y otros se reprodujo con los datos de réplica.

| fuente | estado | cómo | nota |
|---|---|---|---|
| CEV, consultoría de parapolítica (2022) | accesible | 200 PDF; leído con pdftotext | Cotejados 88 sentencias (35+37+16), 18 departamentos, 12 partidos, 10 pactos (marzo de 2000 a septiembre de 2003), Chivolo 410/266/138, Ralito, 10 %, 35 %. La lista de «16 estructuras» repite las ACC con dos grafías (15 distintas). |
| CNMH, ¡Basta Ya! (2013) | accesible | 200 PDF (23,9 MB); leído | Verificados 220.000, 81,5 %, 23.161 y 38,4 / 16,8 / 10,1 %, 1.982 masacres y 58,9 / 17,3 / 7,9 %, 414 Convivir, MAS 163/59, 409 municipios. |
| CNMH, Observatorio de Memoria y Conflicto | solo_pagina | la URL del catálogo da 200 pero es un blog vacío; la página real da 200 | URL corregida. El micrositio de datos no responde (certificado revocado). Sin descarga de microdatos localizada: queda fuera de la columna vertebral como fuente de datos. |
| Corte IDH, sentencias de Colombia (7 casos) | solo_pagina | biblioteca 200; fichas 200 PDF; corteidh.or.cr 403 | Copias leídas: 19 Comerciantes, La Rochela, Ituango, Mapiripán, Cepeda (ficha) y UP. Series y fechas coinciden. Fechas de supervisión e interpretación sin verificar. |
| Corte IDH, UP (Serie C 455) | accesible | 200 PDF; leído | Párr. 209 (2.967; 71,5 / 16,4 / 6,2 %) y 216 (5.733) correctos. Corregido: la lista de 6.528 víctimas está en el párr. 19, no en el 31-33. «Más de seis mil» son presuntas víctimas, no declaradas. |
| JEP, macrocaso 08 | accesible | 200 html; leído | Cifras correctas. La imputación del 10-nov-2026 es a nueve de la Armada y dos de la Policía (no del Ejército); caso abierto el 30-ago-2022. |
| JEP, macrocaso 06 | accesible | 200 html; leído | Cifras, porcentajes por departamento e imputación del 9-dic-2025 correctos. |
| Corte Suprema, balance de la Sala Especial (2026) | accesible | 200 html; leído | 34 sentencias y 55 procesos al 27-feb-2026, correcto. |
| Daly, alcaldes ligados a paramilitares | accesible | API 200; datafile GET 303 y 200; .tab de 5,2 MB descargado y contado | 40.464 filas, 1.128 municipios, 515 elecciones (diez años), 358 tratadas en 220 municipios: correcto. Corregido: formato .tab (no csv), codebook .tab (no xlsx), sin licencia declarada. |
| Nieto-Matiz, colusión criminal y capacidad estatal | accesible | API 200; .rda y codebook descargados; .rda leído en Python | 1.086 municipios, 49 variables. Corregidos los nombres (cad_0809, inf_0809, val_0809, just_0809) y la cobertura (2004-2015); share1 solo en 262 municipios. |
| Acemoglu, Robinson y Santos (2013) | accesible | nber 200; PDF 200; paquete .zip 200 (24,9 MB) | Tabla 3, col. 1 (10,04; 12,54; 42,22; 38,66) y Tabla 6 (0,14; -0,77) correctas; la Tabla 3 se reprodujo con los datos de réplica (N = 5.379). Corregidos: SÍ hay paquete de réplica y la unidad es puntos por ataque por 1.000 habitantes. |
| Dube y Naidu (2015) | accesible | doi 403; Crossref 200; NBER w20213 200 PDF | Referencia correcta. Antes sin parámetros: se leyó la versión NBER 2014 y se extrajeron cuatro (0,150 MCO; 0,315 VI; 1,116 forma reducida; 92 % anual). Cotejar con la versión publicada. |
| UCDP (GED) | accesible | país 200 (cáscara JS); GED zip 200 (39 MB) | 16.481 eventos de Colombia 1989-2025 y 48.897 muertes (mejor estimación); variables confirmadas. |
| PA-X (acuerdos de paz) | accesible | 200; CSV 200 text/csv | 2.257 acuerdos y 240 de Colombia, 1990-2025; CSV directo y libro de códigos. |
| Kroc PAM | accesible | 200; /data 200; xlsx 200 | 578 estipulaciones y 96 meses (dic-2016 a nov-2024). Corregido: llega a 2024, no a 2025. |
| ACLED | solo_pagina | 200; cobertura por país 200 | Colombia desde enero de 2018 confirmado. API no probada. |
| Mapping Militants | solo_pagina | la URL de Stanford redirige a mappingmilitants.org (200); cuatro perfiles 200 | URL y cita corregidas (ahora Rice); perfiles de FARC, AUC, ELN y Clan del Golfo. Sin descarga de datos. |
| MOE, mapas de riesgo electoral | solo_pagina | 200; categoría 200; libro de 2026 200 | La URL original es la ficha del libro de 2014; URL y cobertura corregidas (2014-2026). |
| VerdadAbierta.com, Pacto de Chivolo | accesible | 200 html; leído | La ficha tiene errores de fecha (4-feb-1980; elecciones «de 2001») y de nombre frente a la CEV. |
| CEV, Proceso 8000 | accesible | 200 html; leído | 26, 34 y 44 senadores y 12-16 % del Congreso, correctos; sin fuente citada en la ficha. |
| El Tiempo (archivo), Proceso 8000 | accesible | tres notas 200; leídas | 64 meses, 63 meses y 111 contra 43 correctos. Prensa, no la sentencia. |
| HRW, Colombia's Killer Networks (1996) | accesible | killer1 a killer5 200 | Corregido: los 57 asesinatos están en killer3 y los atribuye a la Procuraduría; los demás datos confirmados. |
| DOJ, plea de Chiquita (2007) | accesible | 200 html; leído | 25 millones, más de 100 pagos y más de 1,7 millones, 50 pagos por más de 825.000: correctos. |
| Corte Constitucional C-572 de 1997 | accesible | 200 html; leído | Parágrafo del art. 39 inexequible y seis días hábiles: correcto. |
| Ley 2272 de 2022 y C-525 de 2023 | accesible | 200 ×2; leídas | Parte resolutiva y art. 19 correctos; sin verificar la prórroga posterior a noviembre de 2026. |
| Acto Legislativo 03 de 2017 | accesible | 200; leído | Diario Oficial 50.242 y curules (5 y 5) correctos. |
| Corte Suprema, Santofimio (2023) y Noguera (2017) | accesible | 200 ×2; leídos | 24 años y AP1261-2023 correctos. Corregido: Noguera 2017 son siete años y 10 meses (los «15 días» no están). El comunicado no vincula al DAS con el Bloque Norte. |
| «Farcpolítica»: El Heraldo y Semana | accesible | 200 ×2; leídas | Correctas (sin condena). El Heraldo dice 15 años y Semana 18 por la misma sanción: sin resolver. |
| SUR / Nuevo Arco Iris, ELN (2024) | accesible | 200 html; leído | Corregido el relato del VII ciclo (previsto 8-22 de abril; reunión del 12 al 22; nuevo ciclo 20-25 de mayo). |
| La Silla Vacía, monitor de Paz Total | solo_pagina | 200 html | Última actualización febrero de 2025 (cobertura corregida a 2025); nueve procesos. |
| El Espectador, Quibdó (2024) | accesible | 200 html; leído | Acuerdo del 8 de agosto y levantamiento del cese al fuego: correctos. |
| CEV, Informe Final (hallazgos) | solo_pagina | 200 html | Solo carga la página; los tomos no se leyeron. |
| Defensoría, Alertas Tempranas | accesible | 200 + subdominio alertastempranas.defensoria.gov.co 200 | Repositorio localizado (antes «pendiente»): 2017-2026, 380 alertas; sin descarga masiva verificada. |

### Base de alianzas (`datos/alianzas_armadas_politicas.json`)

Se agregaron a las 48 entradas un campo `verificado` (estado, cómo, fecha) y un campo `respaldo_delito` con estos valores: `fallo` (10), `fallo_citado_en_consultoria_cev` (9: sentencias que cita la consultoría, con fechas y nombres cotejados en su texto, sin descargar las sentencias), `fallo_citado_en_prensa` (1), `fallo_citado_en_estudio` (1), `fallo_parcial` (1), `informe_oficial` (7), `informe_oficial_parcial` (2), `no_aplica` (12: acuerdos de paz, normas y resultados estadísticos sin imputación a personas) y `sin_fallo_ni_informe_oficial` (5).

Marcadas como `sin_fallo_ni_informe_oficial` (no usar como hecho judicial): `las-tangas-castano-epl-politicos-cordoba-1990` (se quitaron los nombres de dos personas), `pacto-de-casanare-acc-alcaldias-2003`, `pacto-el-dificil-magdalena-2003` (versión libre de un postulado), `farcpolitica-computadores-reyes-2008-2016` (la evidencia pasó de `fallo` a `prensa_verificada`: no hay condena) y `red-inteligencia-armada-barrancabermeja-orden-200-05-1991` (informe de una ONG). Marcadas como parciales: `extraditables-constituyente-1991` (la intimidación a los constituyentes solo la afirma una nota de un estudio), `convenio-politico-debate-electoral-magdalena-2001` y `das-bloque-norte-noguera-2002` (las condenas están confirmadas; el vínculo con el Bloque Norte viene de prensa).

Correcciones de contenido: `caso-19-comerciantes-1987` (la sentencia no registra el reconocimiento del 11-jun-2002; el Estado dijo ante la Comisión que no podía reconocer su responsabilidad), `exterminio-union-patriotica-corte-idh-1984-2016` («más de seis mil víctimas» eran presuntas; la Corte declara respecto de los Anexos I y III), `jep-caso-08-...` (nueve de la Armada, no del Ejército), `paz-total-eln-mesa-nacional-2022` (relato del VII ciclo y se quitó una referencia a Wikipedia) y `red-inteligencia-...` (los 57 asesinatos son de una investigación de la Procuraduría citada por HRW, no solo de testigos).

Sin verificar: las fechas de interpretación y supervisión de la Corte IDH (el sitio responde 403), el desenlace de la prórroga de la Ley 2272 y la situación jurídica de los firmantes de los pactos de Casanare y El Difícil.

### Hallazgos de la verificación que cambian el uso de las fuentes

- Hay paquete de réplica de Acemoglu y otros (24,9 MB, `.dta` y `.do`): permite estimar los efectos con datos municipales de 1991-2006 y los votos nominales de la Ley de Justicia y Paz.
- Nieto-Matiz cubre hasta 2015 (impuesto predial 2012-2015) y su margen de victoria solo existe en 262 de 1.086 municipios.
- PA-X (240 acuerdos de Colombia), Kroc (578 estipulaciones por mes) y UCDP (16.481 eventos) tienen descarga directa y sirven como series de validación.
- Se localizó el repositorio de la Defensoría (2017-2026).
- El Observatorio del CNMH no tiene descarga localizada: no se debe contar con él como serie de violencia por actor hasta que se encuentre.
