# F04 · Fuentes para el módulo «territorio»: municipios, presencia del Estado, control territorial y conflicto armado (1946-2026)

> Etiqueta `fuente-F04` · 5-dic-2026 · Catálogo: `datos/catalogo/F04.json` (43 entradas) · Muestras en `trabajo-local/fuentes/fuente-F04/` (fuera del repo). Verificado el 5-dic-2026 por verif-F04 (ver «Verificación» al final; las cifras de esta nota ya incluyen sus correcciones).

## Resumen

- **Lo que hay es abundante desde 1985-1988 y casi nada antes.** Hay series de eventos por municipio (CNMH desde 1944, pero con la década de 1970 casi vacía), de desplazamiento por municipio desde 1985 (RUV), de muertes por municipio desde 1979 (certificados de defunción del DANE) y de homicidios desde 2003 (Policía). Para 1966-1978 no se encontró nada municipal y estructurado.
- **Dos hechos medidos que cambian el diseño:**
  1. Las siete bases públicas de «presencia» de guerrilla y paramilitares **no coinciden**: en 2002 la fracción de municipios con guerrilla va de 18 % (UCDP) a 61 % (CEDE) y con paramilitares de 6 % a 48 % (Rutas del Conflicto, armada con masacres, da 0,7 % y 2,8 %). La presencia hay que modelarla como variable latente con error de medida.
  2. El CNMH es una **cota inferior**: la estimación JEP-CEV-HRDAG da más de 800.000 homicidios del conflicto 1985-2018 contra 450.665 registrados y vinculados (cociente ≈ 1,8; cálculo propio sobre cifras del informe).
- **Acceso:** 39 de 43 entradas son abiertas. El **Panel Municipal del CEDE** (1993-2023), que sería la fuente principal, solo se obtiene por solicitud; los paquetes de replicación abiertos (Osorio, Dube y Vargas, Acemoglu y otros) cubren casi todo lo del conflicto 1988-2005 y dan una versión pública.
- **Límite del método:** el presupuesto de `WebSearch` del flujo se agotó a mitad de la tarea. Lo que sigue se verificó con `curl`, `WebFetch` y APIs públicas sobre URLs ya conocidas. De FIP, Pares, el archivo del Observatorio de DDHH de la Vicepresidencia y el CINEP solo se probó la portada o nada. No se usó ningún buscador por la vía de `curl`.
- **Aviso sobre un certificado:** el sitio del CNMH que aloja las bases (`micrositios.centrodememoriahistorica.gov.co`) tiene un certificado que Windows considera revocado; se accedió con `curl --ssl-no-revoke` solo a datos públicos, sin enviar nada.

## Qué existe

| Familia | Qué hay | Estado |
|---|---|---|
| Eventos del conflicto | CNMH-OMC/SIEVCAC (22 bases vigentes + 17 cortes históricos, corte 30-sep-2026), UCDP GED 26.1, ACLED (desde 2018), CERAC (con inicio de sesión) | CNMH y UCDP descargados y leídos; ACLED y CERAC solo página |
| Presencia de actores armados por municipio | Paquete de Osorio (siete bases: ViPAA, CEDE, C. López, Indepaz, Rutas del Conflicto, Restrepo-CERAC, UCDP), panel de Dube y Vargas 1988-2005, paquete de Acemoglu et al. 1991-2006 | Descargados y leídos |
| Víctimas y delitos | RUV por municipio (desplazamiento 1985-2026), homicidio, secuestro y extorsión de la Policía (2003-2026), Medicina Legal (homicidios 2015-2024, desaparecidos), minas antipersonal (1990-2023), certificados de defunción del DANE (1979-2025) | API probada; microdatos del DANE de 1985 descargados (el resto solo catálogo) |
| Nivel absoluto y subregistro | JEP-CEV-HRDAG (44 fuentes, 24 millones de registros) | Informe leído; CSV no descargados |
| Capacidad estatal municipal | Panel Municipal CEDE (buen gobierno, fiscal, educación, salud), MDM del DNP (2016-2020), INTEGRA de la Procuraduría (2017-2018), PDET | CEDE por solicitud; las otras por API |
| Paz y política territorial | Barómetro Kroc (578 estipulaciones, dic-2016 a nov-2024), mapas de riesgo electoral de la MOE, Alertas Tempranas de la Defensoría, visores de Indepaz | Kroc descargado y leído; SAT de la Defensoría (380 alertas 2017-2026) en tabla HTML; el resto, página |
| La Violencia (1946-1966) | Chacón (2004), Fergusson-Ibáñez-Riaño (2020), Romero-Prieto y Meisel (2019) | Solo fichas; los PDF tienen desafío anti-bots |
| Estudios con paquete de réplica | Daly, Nieto-Matiz, Muñoz-Mora et al., Campos et al., Ahmed et al., Fergusson et al., Sharif y Carranza-Franco | Listados por la API de Dataverse; descargados solo Dube-Vargas y Acemoglu |

## Columna vertebral del módulo (6 fuentes)

1. **CNMH, Observatorio de Memoria y Conflicto (SIEVCAC).** Eventos con código DANE de municipio y presunto responsable, 1944-2026. Es la base para calibrar dónde y cuánto hubo conflicto y quién lo ejerció.
2. **Paquetes abiertos de presencia y ataques por municipio 1988-2017** (Osorio 2023 + panel de Dube y Vargas + Acemoglu et al.). Dan la variable de estado «quién está en el municipio» y los controles geográficos y de tierra; su desacuerdo se usa como banda de medida.
3. **Panel Municipal del CEDE (1993-2023).** Conflicto, buen gobierno, fiscal, educación y salud por municipio y año. Hay que pedirlo al CEDE; la verificación confirmó el rango 1993-2023 y los temas en su catálogo, pero no pudo comprobar las variables ni los años por variable (se queda en la columna vertebral con esa reserva).
4. **Muertes violentas por municipio, 1979-2026:** certificados de defunción del DANE (1979-2025, un zip por año sin inicio de sesión) más homicidios de la Policía (2003-2026). Son la validación independiente del CNMH y llenan 1979-2002.
5. **RUV, desplazamiento forzado por municipio y año (1985-2026).** Único indicador municipal anual de disputa territorial que arranca en 1985.
6. **JEP-CEV-HRDAG.** Ancla del nivel absoluto (subregistro) y del reparto de responsables 1985-2018.

Fuentes de escenario (no columna vertebral): **Kroc PAM** para la velocidad de implementación de un pacto Estado-grupo armado, y **PDET** para saber en qué municipios llega la oferta estatal tras 2016.

## Tabla de fuentes

| Nombre (id del catálogo) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| CNMH-OMC bases SIEVCAC (`cnmh-omc-sievcac-bases`) | Evento georreferenciado con código DANE (con seudocódigos 00000 y xx000); 1944-2026 (corte 30-sep-2026) | Abierto, xlsx | calibración, validación | Alta |
| CNMH en datos.gov.co (`cnmh-sievcac-datos-gov-co-api`) | Los mismos casos, consultables por SoQL | Abierto, JSON | calibración, validación | Alta |
| Geoportal CNMH (`cnmh-geoportal-datos-abiertos`) | Capas por tipo de violencia; 1944-2026 (csv, zip, geojson; feed DCAT con 289 conjuntos) | Abierto | validación | Alta |
| UCDP GED 26.1 (`ucdp-ged-26-1`) | Evento; 1989-2025 | Abierto, CC BY 4.0 | validación | Media |
| ACLED (`acled-colombia`) | Evento; 2018-2026 | Registro gratuito | validación | Media |
| CERAC BDCC (`cerac-bdcc`) | Evento; desde 1988 | Registro | calibración, validación | Media |
| Osorio 2023, siete bases de presencia (`osorio-2023-presencia-armados-siete-bases`) | Municipio-año; 1988-2017 según la base | Abierto, CC0 | calibración, validación | Media |
| Panel de Dube y Vargas (`dube-vargas-panel-municipal-1988-2005`) | Municipio-año, 998 municipios; 1988-2005 | Abierto, CC0 | calibración, validación, parámetro | Media |
| Acemoglu, Robinson y Santos (`acemoglu-robinson-santos-2013-replicacion`) | Municipio-año, 1.131 municipios; 1991-2006 | Abierto | calibración, parámetro, validación | Alta |
| Dube y Vargas 2013 (`dube-vargas-2013-estudio`) | Estudio; 1988-2005 | Abierto | parámetro, validación | Alta |
| RUV desplazamiento (`ruv-desplazamiento-municipal-datos-gov-co`) | Municipio-año; 1985-2026 | Abierto | calibración, validación | Media |
| RUV hechos municipal (`ruv-cifras-hechos-municipal-datos-gov-co`) | Municipio, año en curso | Abierto | validación | Media |
| DatosPaz UARIV (`uariv-datospaz-portal`) | Visores y boletines | Abierto | validación | Media |
| Homicidio Policía/MinDefensa (`mindefensa-policia-homicidio-municipal`) | Municipio-fecha; 2003-2026 | Abierto | calibración, validación | Alta |
| Medicina Legal (`medicina-legal-homicidios-y-desaparecidos`) | Individuo; homicidios 2015-2024, desaparecidos 1930-2026 | Abierto | validación | Alta |
| DANE EEVV defunciones (`dane-eevv-defunciones-microdatos-1979-2022`) | Individuo con municipio; 1979-2025 | Abierto, con cita | calibración, validación | Alta |
| Minas antipersonal (`presidencia-minas-antipersonal-eventos-1990-2023`) | Evento; 1990-2023 | Abierto | validación | Media |
| Panel Municipal CEDE (`cede-panel-municipal`) | Municipio-año; 1993-2023 | **Solicitud** | calibración, parámetro, validación | Alta |
| Documento del Panel CEDE (`cede-panel-municipal-documento`) | Diccionario; 1993-2014 | Abierto (PDF bloqueado) | estructura | Alta |
| MDM del DNP (`dnp-medicion-desempeno-municipal-2016-2020`) | Municipio-año; 2016-2020 | Abierto | calibración, validación | Media |
| INTEGRA Procuraduría (`procuraduria-integra-2017-2018`) | Municipio; 2017-2018 | Abierto | validación | Media |
| DIVIPOLA (`dane-divipola-municipios`) | 1.122 municipios; corte 2024 | Abierto | estructura | Alta |
| Kroc PAM Barómetro (`kroc-pam-colombia-barometer-2025`) | 578 estipulaciones × 96 meses; 2016-2024 | Abierto | calibración, validación, parámetro | Alta |
| PDET (`art-pdet-municipios-e-iniciativas`) | 170 municipios, 33.007 iniciativas | Abierto | estructura, validación | Alta |
| Alertas Tempranas Defensoría (`defensoria-alertas-tempranas`) | Alerta por municipios (380 alertas 2017-2026 en tabla HTML y PDF) | Abierto | validación | Media |
| Indepaz, visores (`indepaz-visores-masacres-lideres-firmantes`) | Evento; desde 2016 | Abierto | validación | Media |
| MOE, riesgo electoral (`moe-mapas-riesgo-electoral`) | Municipio; mapa 2026 verificado | Abierto (PDF) | validación | Media |
| JEP-CEV-HRDAG (`hrdag-jep-cev-subregistro-1985-2018`) | Individuo; 1985-2018 | Abierto, CC BY-NC-SA | calibración, validación | Alta |
| Rutas del Conflicto (`rutas-del-conflicto-masacres`) | Masacres; 1982-2012 | No descargable | validación | Media |
| Chacón 2004; Fergusson-Ibáñez-Riaño 2020; Romero-Prieto y Meisel 2019 (`chacon-2004-…`, `fergusson-ibanez-riano-…`, `romero-prieto-meisel-2019-…`) | La Violencia, 1946-1966 | Solo fichas | estructura, calibración | Media |
| Paquetes de réplica de Daly, Nieto-Matiz, Muñoz-Mora et al., Campos et al., Ahmed et al., Fergusson et al., Sharif y Carranza-Franco | Municipio, 1988-2020 según el caso | Abierto | parámetro, validación | Media a alta |
| Galindo-Silva 2021; Galindo-Silva y Tchuente 2021; Fajardo-Steinhäuser 2023; Angrist y Kugler 2008 | Estudios con efectos municipales o departamentales | Abierto (texto) | parámetro, validación | Media |

## Lo que se midió directamente (muestras descargadas)

**CNMH: casos por década, y municipios alcanzados.** Esto es lo que muestra por qué «1970-1990 es escaso».

| Tipo | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | Municipios distintos |
|---|---:|---:|---:|---:|---:|---:|
| Asesinatos selectivos (157.001 casos) | 646 | 11.866 | 60.380 | 71.767 | 5.400 | 1.082 |
| Acciones bélicas (39.804) | 582 | 2.957 | 9.929 | 14.638 | 7.618 | 1.008 |
| Masacres (4.741) | 54 | 500 | 1.552 | 1.719 | 136 | — |

- Municipios con al menos un asesinato selectivo (códigos municipales, sin 00000 ni los xx000 de nivel departamento): 273 en los setenta, 733 en los ochenta, 949 en los noventa y 1.031 en los dosmil. Con los 30 códigos xx000 las cifras serían 284, 755, 972 y 1.058 (1.112 en total); la primera versión de esta nota usaba esas y las llamaba municipios.
- Picos: asesinatos selectivos 13.701 en 2002 (1.229 en 1985; 895 en 2010; 301 en 2016); acciones bélicas 2.580 en 2002; masacres 398 en 2001.
- La caída de la década de 2010 probablemente es en parte captura (menos hechos documentados y con rezago), no solo menos violencia; la comparación con la Policía (2003-2026) lo puede probar.
- Hay 1.474 asesinatos selectivos con año 0000 y 641 sin código de municipio.
- Los conteos de los xlsx coinciden exactamente con los de la API de datos.gov.co (157.001, 39.804, 4.741).

**UCDP contra CNMH.** UCDP trae 16.481 eventos de Colombia y 48.897 muertes estimadas en 1989-2025, pero solo 48 a 182 eventos al año en 1989-1998 y hasta 2.277 en 2003. En 2002 el CNMH tiene 13.701 asesinatos selectivos y 2.580 acciones bélicas contra 1.928 eventos de UCDP. El 93,6 % de los eventos de UCDP tiene precisión de segundo nivel administrativo o mejor. Sirve para validar la forma, no el nivel.

**Presencia de actores armados, año 2002 (cálculo propio sobre los paquetes de Osorio).**

| Base | Municipios en el archivo | Con guerrilla | Con paramilitares |
|---|---:|---:|---:|
| Restrepo (CERAC) | 1.154 | 55,0 % | 47,5 % |
| ViPAA (VI) | 1.100 | 46,7 % | 11,3 % |
| CEDE | 1.100 | 61,2 % | 100 % (artefacto: vale 1 en todos los municipios de 1993 a 2002 y de 2011 a 2017) |
| UCDP | 1.150 | 17,8 % | 6,2 % |
| C. López (CL) | 1.100 | 55,3 % | 37,7 % |
| Rutas del Conflicto (RC; se arma con masacres) | 1.100 | 0,7 % | 2,8 % |

Osorio mide la similitud entre las siete bases con Jaccard: en el mejor caso 0,287 para guerrilla y 0,275 para paramilitares (el mejor par, ViPAA con CEDE, 0,34) y, con actores desagregados, 0,144 para el ELN, 0,153 para las FARC y 0,239 para las AUC. VI es ViPAA (Osorio et al. 2019, a partir de narrativas del CINEP), no la Vicepresidencia.

**Panel de Dube y Vargas (998 municipios, 17.964 filas).** Ataques guerrilleros: 227 en 1988, 858 en 2002; paramilitares: 28 en 1988, 194 en 2000 y 197 en 2001 (el máximo); muertes relacionadas con la guerra 3.782 en 2002.

**Homicidios de la Policía (2003-2026).** 22.619 (2003), 15.833 (2012), 11.957 (2017, mínimo de la serie completa), 13.497 (2024), 14.038 (2025). Las masacres de esa fuente solo empiezan en 2022; las anteriores están en el CNMH.

**Kroc.** Proporción de las 578 estipulaciones por nivel (0-3): dic-2016 85,3 % en 0 y 3,6 % en 3; dic-2018 29,8 % y 23,5 %; nov-2024 9,2 % y 33,9 %.

**RUV, desplazamiento.** Desde 1985; la tabla acumula 27 cortes mensuales y 24,7 millones de filas, por lo que hay que filtrar a una sola fecha de corte antes de sumar. Con el corte 30/09/2026: 31.622 personas en 1985, 816.111 en 2002 (el pico) y 140.219 en 2016.

## Estudios con parámetros (valores leídos)

- **Acemoglu, Robinson y Santos (2013).** Los municipios con alta presencia paramilitar (por encima del percentil 75 de ataques paramilitares por mil habitantes en 1997-2001) tuvieron un voto 16,59 puntos mayor (error estándar 1,815) para terceros partidos al Senado en 2002 y 16,18 (1,856) en 2006; con controles, 11,73 (1,798) y 7,99 (1,604). Tabla 3, columnas 4 y 5; texto, p. 30. La media de terceros antes de 2001 era cercana a 25 % (tabla 2).
- **Dube y Vargas (2013), borrador de nov-2008.** Café: coeficiente de intensidad cafetera × log precio −0,141 (ataques guerrilleros), −0,048 (paramilitares), −0,261 (choques) y −0,918 (muertes relacionadas con la guerra), con N = 10.701 (tabla II, panel A). Los coeficientes son por miles de hectáreas cafeteras × log del precio interno. Una caída de 68 % del precio del café en 1997-2003 implica +4 % de ataques guerrilleros, +7 % de paramilitares, +8 % de choques y +6 % de muertes en un municipio cafetero promedio; un alza de 137 % del petróleo, +13 % de ataques paramilitares en un municipio productor y +27 % en uno por donde pasa el oleoducto. Las cifras del artículo publicado (REStud 2013) pueden diferir.
- **JEP-CEV-HRDAG (informe metodológico, marzo 2025).** Homicidios vinculados al conflicto 1985-2018: 450.665 (436.747-464.585); con subregistro, más de 800.000 (777.852-852.756). Reparto de responsables (imputado; con subregistro): paramilitares 0,45 (0,46); FARC-EP 0,21 (0,23); agentes estatales 0,12 (0,14); otros grupos 0,09 (0,08); múltiples 0,06 (0,05); ELN 0,04 (0,03); otras guerrillas 0,02 (0,02). Tabla 13.
- **Sin cifras extraídas (el texto no las da en el resumen):** Galindo-Silva (más concejales, menos violencia contra civiles), Galindo-Silva y Tchuente (la primera iglesia no católica sube la probabilidad de violencia, más la guerrillera), Fajardo-Steinhäuser (la violencia baja, la economía no mejora donde el Estado es débil), Angrist y Kugler (más coca, más violencia, sobre todo en la zona de distensión; la tabla 7 sale desordenada en el texto).
- Los estudios de Daly, Nieto-Matiz y Prem y coautores los trabajan con más detalle `F12A` y `F13`; aquí solo se cataloga el dato municipal.

## Cómo usar cada fuente clave

**1. CNMH (SIEVCAC).**
- *Calibración:* intensidad anual de eventos por municipio y por tipo (asesinato selectivo, acción bélica, masacre, desplazamiento, secuestro); reparto por responsable (campo `Presunto Responsable`); forma de la ola de 1985-2005. Ajustar con el factor de subregistro de HRDAG (≈ 1,8 en el nivel nacional) en vez de tomar el conteo como verdad.
- *Validación:* partir la serie: calibrar con 1985-2005 y comparar 2006-2016 (descenso de 2003-2010 y paz de 2016). Excluir 2010-2026 de los ajustes de nivel por el rezago de captura.
- *Entrada:* ninguna; es resultado, no impulso.
- *Resolución:* el campo `Región` del CNMH y las 16 subregiones PDET dan agrupaciones naturales entre los 1.122 municipios y las 6 regiones del motor actual.

**2. Paquetes abiertos de presencia y ataques (Osorio, Dube-Vargas, Acemoglu).**
- *Calibración:* la fracción de municipios con guerrilla y paramilitares por año, con el rango entre bases como banda de tolerancia (por ejemplo, guerrilla 2002: 18 % a 61 %).
- *Parámetro:* elasticidad de los ataques a los precios del café y del petróleo (conecta el módulo `externo`) y efecto de la presencia paramilitar sobre el voto de terceros partidos (conecta `politica`).
- *Validación:* el simulador debe reproducir el signo y el orden de magnitud: caída del precio del café → más ataques en municipios cafeteros; alta presencia paramilitar → voto de terceros 8 a 16 puntos mayor tras 2002.
- *Estado inicial:* `controls.dta` y `presence.dta` traen Gini de tierras 1985, voto de la UP en 1986, NBI, ruralidad, altura, cultivos de coca y amapola de 1994 para 1.131 municipios.

**3. Panel Municipal del CEDE.**
- *Calibración y parámetro:* variables de buen gobierno, fiscal, educación y salud por municipio y año (capacidad estatal territorial para el módulo `estado`), y su relación con el conflicto.
- *Estructura:* el documento de Acevedo y Bornacelly (2014) da el diccionario; leerlo antes de pedir la base para solicitar solo lo necesario.
- Hasta tenerlo, usar el MDM del DNP (2016-2020) y las variables de los paquetes de Dube-Vargas y Acemoglu como sustitutos parciales.

**4. Muertes violentas por municipio (DANE + Policía).**
- *Calibración:* tasa de homicidio por municipio y año; 1979-2002 con los certificados del DANE (causa externa, homicidio), 2003-2026 con la Policía.
- *Validación:* contrastar el nivel del CNMH con el DANE año a año y municipio a municipio; la brecha es una estimación empírica del subregistro en el territorio.
- Cuidado con un posible cambio de clasificación de causas hacia 1998 (el catálogo parte la serie en 1979-1997 y 1998-2007) y con el subregistro de causa.

**5. RUV, desplazamiento.**
- *Calibración:* flujo de expulsión por municipio y año desde 1985 como proxy de disputa; picos (2002) y descenso posterior.
- *Validación:* que los municipios con más expulsión simulada sean los mismos de la serie real (correlación de rangos).

**6. JEP-CEV-HRDAG.**
- *Calibración:* nivel absoluto y reparto por actor (paramilitares 45-46 %, FARC 21-23 %, Estado 12-14 %, ELN 3-4 %).
- *Validación:* el balance de responsabilidades que produce el simulador sobre 1985-2018.

**Escenarios (Kroc y PDET).** Kroc da la velocidad de implementación como parámetro para el módulo `alianzas` y los pactos Estado-grupo armado: solo 18 % de las estipulaciones en nivel 3 tras un año (dic-2017) y 34 % tras ocho (nov-2024). PDET define el conjunto de municipios donde el Estado promete presencia.

## Qué falta

1. **1966-1978 a escala municipal.** CNMH casi vacío (54 masacres en toda la década de 1970), los certificados del DANE empiezan en 1979 y el panel CEDE en 1993. No se halló una serie de homicidio o conflicto por municipio ni por departamento para esos años (el panel de Ahmed et al. 2025 trae ataques por actor y municipio desde 1980, pero casi vacíos hasta 1987: 0 ataques guerrilleros en 1980 y 7 en 1984 contra 1.686 en 1988); la Revista Criminalidad de la Policía (1958 en adelante) es la fuente primaria probable, pero la URL probada (`policia.gov.co/revista-criminalidad`) dio 404.
2. **1946-1966 (La Violencia) por municipio.** Solo fichas de estudios (Chacón; Fergusson-Ibáñez-Riaño, que es el artículo de EDCC 69(1), 2020) y una estimación nacional (Romero-Prieto y Meisel-Roca: máximo de 57.737 muertes en 1949-1958 y 39.142 con supuestos conservadores, contra las más de 200 mil usuales). Los PDF de Uniandes y Banco de la República dan un desafío anti-bots; no se forzó. Hay que pedirlos o extraerlos por otra vía.
3. **Panel Municipal CEDE completo.** Por solicitud; su diccionario no se pudo leer, de modo que no se sabe qué variables de conflicto trae ni desde cuándo.
4. **Medida de control territorial.** Solo hay presencia (sí o no) y ataques. No hay una variable de «quién controla» frente a «quién disputa»: las excepciones son la columna `Disputa` de la base de Claudia López (1997-2005), `log_FARC_control` y `log_AUC_control` en la base de Daly (alcaldes con margen estrecho, 1988-2015) y el corte de 2011 de 610 veredas de Urabá de Muñoz-Mora et al.
5. **Presencia de grupos armados después de 2017.** Indepaz, Pares y la FIP publican informes y mapas, pero no se encontró base descargable; la Defensoría publica alertas en PDF y un listado HTML de 380 alertas de 2017 a 2026 (tipo, lugares, tema, fecha), raspable. El paquete de Osorio termina en 2017.
6. **Capacidad estatal municipal antes de 2016.** El MDM del DNP en datos.gov.co cubre 2016-2020 y el INTEGRA 2017-2018. No se verificó el Índice de Desempeño Integral (2001-2012) ni el de Desempeño Fiscal; TerriData es una aplicación que no se pudo leer sin navegador.
7. **Sociedad civil, medios, iglesias y el territorio.** Solo se halló un estudio (Galindo-Silva y Tchuente: la llegada de iglesias no católicas) y los registros de líderes asesinados (Indepaz, Sharif y Carranza-Franco). No se encontró una base municipal de organizaciones civiles ni de medios; eso depende de `sociedad`, `medios` y `religion`.
8. **Acuerdos locales y alianzas.** Hay sentencias agregadas (Daly) pero no una base de pactos entre actores a escala municipal con estado de los procesos; la cubren `F12A` y el agente de alianzas sociales.
9. **Población municipal.** Los denominadores (proyecciones del DANE por municipio) no se catalogaron aquí; los usan casi todas las tasas.
10. **No consultados por límite de búsquedas o acceso:** CINEP (403), Registraduría (403), Medicina Legal (Forensis, 403), TerriData, Revista Criminalidad, archivo del Observatorio de DDHH de la Vicepresidencia, mapas de la FIP y Pares, series históricas de la MOE.

## Trampas anotadas

- **RUV en datos.gov.co:** todas las fechas de corte se apilan; sumar sin filtrar multiplica los totales.
- **CNMH:** fijar la fecha de corte (hay 17 cortes históricos) para poder reproducir; los registros con año 0000 y los sin municipio hay que tratarlos aparte.
- **MinDefensa/Policía:** la serie de homicidios empieza en 2003; las masacres, en 2022.
- **Base CEDE en el paquete de Osorio:** la columna de paramilitares vale 1 en todo municipio de 1993 a 2002 y de 2011 a 2017.
- **CNMH:** el código DANE trae seudocódigos (00000 = sin municipio; xx000 = solo departamento); excluirlos al contar municipios o unir.
- **RUV en datos.gov.co:** sin `$limit` SoQL devuelve solo 1.000 filas; la consulta por municipio y año necesita `$limit=50000` y tarda hasta 30 s. En el conjunto de hechos (`9qih-4vkc`) el código de municipio viene sin cero a la izquierda y no hay año de ocurrencia.
- **Descargas de Dataverse:** el enlace `/api/access/datafile/<id>` redirige a una URL firmada de S3 que responde 403 a HEAD pero sirve con GET.
- **Dube-Vargas:** los valores citados vienen del borrador de 2008.
- **HRDAG:** licencia CC BY-NC-SA 4.0 (no comercial); los CSV están en IPFS (el gateway devolvió 429 al probarlo).
- **Personas:** en los registros individuales (Sharif y Carranza-Franco, Daly, Medicina Legal, HRDAG) usar solo agregados por municipio; en alianzas, solo hechos con sentencia o informe oficial y su estado procesal.

## Verificación

Verificador: verif-F04, 5-dic-2026. Muestras en `trabajo-local/fuentes/verif-F04/` (fuera del repo). Catálogo corregido en `datos/catalogo/F04.json` (43 entradas; el JSON parsea y los números son números).

**Enlaces.** Se probaron las 71 URL del catálogo (43 de `url` y 28 de `url_datos`) con `curl -sIL` y una lectura parcial con GET. 50 devolvieron 200 o 206 (dos de ellos solo llevan a un inicio de sesión de Microsoft o a un captcha, abajo); 9 son DOI de Dataverse (202, página de citación) cuyos datos abren bien por la API. El resto tiene una causa:

- Datafiles de Dataverse (6 entradas): HEAD da 403 porque redirige a una URL firmada de S3, pero GET sirve el archivo (206).
- Bloqueo por User-Agent: `peaceaccords.nd.edu/data` (403) y `cerac.org.co` (406) con el de navegador; con el de curl dan 200.
- Desafíos anti-bots: `repositorio.uniandes.edu.co` (tres PDF: CEDE panel, Chacón y Fergusson et al.) y `repositorio.banrep.gov.co` (captcha). No se forzaron.
- `cede-panel-municipal` (`url_datos`): redirige al inicio de sesión de Microsoft.
- `ruv-desplazamiento-municipal-datos-gov-co` (`url_datos`): expiró a los 40 s (la consulta tarda unos 30 s); corregida con `$limit=50000`.
- La URL anterior de Fergusson et al. (PDF `dcede2020-46`) era un supuesto: se reemplazó por el DOI del artículo.

**Fuentes principales (muestra descargada o API).** Se verificaron con datos las seis de la columna vertebral que se pueden abrir y varias más: CNMH (xlsx de AS más API para AB y MA), paquetes de Osorio, Dube y Vargas y Acemoglu (descargados y recalculados), DANE (microdatos de 1985) más Policía, RUV y el informe de HRDAG; además UCDP, Kroc, Ahmed et al., Campos et al., Daly y Muñoz-Mora. El Panel Municipal del CEDE solo se pudo verificar en su catálogo (acceso por solicitud). Las variables, los años y las unidades coinciden con el catálogo salvo lo corregido abajo.

**Correcciones que cambian cifras o hechos.**

- Osorio: la similitud de Jaccard del mejor caso es 0,287 (guerrilla; 0,275 paramilitares) y 0,144 para el ELN, no 0,371 ni 0,186; son siete bases, no seis; la base VI es ViPAA y no la Vicepresidencia; el artefacto de CEDE (paramilitares = 1) cubre 1993-2002 y 2011-2017.
- CNMH: municipios con al menos un caso, 1.082 (AS) y 1.008 (AB), no 1.112 y 1.037, que contaban códigos de nivel departamento.
- Dube y Vargas (panel): el máximo de ataques paramilitares es 2001 (197), no 2000.
- RUV: la consulta de `url_datos` devolvía 1.000 filas; el conjunto de hechos apila 28 cortes y no trae año de ocurrencia.
- DANE: los microdatos de defunciones cubren 1979-2025 sin huecos y se bajan sin inicio de sesión.
- Muñoz-Mora et al.: 610 veredas en 2011 (corte transversal), no un panel municipal.
- Fergusson-Ibáñez-Riaño: título y revista corregidos (EDCC 69(1), 2020). Romero-Prieto y Meisel-Roca: título corregido; se quitaron las cifras de 113.032 y 80.498 muertes por no poder confirmarlas y se confirmaron 57.737 y 39.142 (1949-1958).
- Defensoría: el SAT es un listado HTML público con 380 alertas de 2017 a 2026 (antes solo página).
- Rutas del Conflicto: se quitó la Universidad del Rosario del productor (no aparece en el sitio).

**Estudios: valores contra el texto.** Acemoglu, Robinson y Santos (tabla 3, p. 28 y texto, p. 30): los seis pares coeficiente y error estándar y el 25 % de terceros coinciden. Dube y Vargas (borrador de 2008): tabla II, panel A, e introducción coinciden; el artículo publicado no se pudo abrir. HRDAG (tablas 2 y 13): los intervalos y el reparto por responsable coinciden. Angrist y Kugler, Galindo-Silva, Galindo-Silva y Tchuente y Fajardo-Steinhäuser: sus afirmaciones coinciden con el resumen; no se extrajeron coeficientes.

**Columna vertebral.** No se quitó ninguna fuente: las seis existen y contienen lo que se afirma. Reservas: el CEDE (solo catálogo, por solicitud), HRDAG (informe verificado, pero los CSV de IPFS no se pudieron bajar) y RUV (hay que filtrar por fecha de corte).

**Base de alianzas.** Este catálogo no tiene una base de alianzas propia. Las entradas con alianzas (`daly-2021-alcaldes-vinculados-paramilitares`, `kroc-pam-colombia-barometer-2025`) se apoyan en sentencias de la Corte Suprema (Daly: unas 42.000 páginas) y en un barómetro de implementación del acuerdo de paz; ninguna transcribe nombres de personas ni atribuye delitos a individuos.

**Hallazgos útiles para otros módulos.** `Col_data.tab` del paquete de Osorio trae desde 1988 homicidios, PIB, precios de café, petróleo y cocaína y variables de Plan Colombia (ayuda militar y económica, bases) para el módulo `externo`. El panel de Ahmed et al. (1980-2012) y la base de Daly (`log_FARC_control`, `log_AUC_control`) aportan ataques por actor desde 1980 y una medida de control territorial.

**Pendiente.** Variables del Panel Municipal del CEDE; CSV de HRDAG; artículo publicado de Dube y Vargas; texto de Romero-Prieto y Meisel-Roca y de Fergusson et al.; contenido de los zip del DANE después de 1985; ediciones de MOE anteriores a 2026. El presupuesto de WebSearch se agotó durante la verificación y no se usó ningún buscador por la vía de `curl`.

| Fuente | Estado | Cómo | Nota |
|---|---|---|---|
| `cnmh-omc-sievcac-bases` | accesible | xlsx de AS bajado (157.001 filas) y recontado; AB, MA y décadas por API | Corregido: municipios 1.082 y 1.008 (los 1.112 y 1.037 incluían códigos xx000); hay seudocódigos 00000 y xx000 |
| `cnmh-sievcac-datos-gov-co-api` | accesible | conteos y sumas por año con SoQL; 15 ids vecinos leídos en /api/views | Todo coincide; los ids citados existen |
| `cnmh-geoportal-datos-abiertos` | accesible | feed DCAT (289 conjuntos); CSV de masacres bajado; FeatureServer con 4.741 | Sube de solo_pagina; formato y licencia (CC BY 4.0) completados |
| `ucdp-ged-26-1` | accesible | zip de 39 MB y CSV leídos; recuentos por año, tipo y precisión | Todo coincide |
| `acled-colombia` | requiere_registro | página y tabla de cobertura (Colombia 1/2018-Present) | Pide cuenta myACLED; sin descarga |
| `cerac-bdcc` | requiere_registro | página 200 con la descripción; datos tras login | Rango 1988-… sin confirmar; con User-Agent de navegador da 406 |
| `osorio-2023-presencia-armados-siete-bases` | accesible | 7 bases y panel DV descargados; artículo leído; presencias de 2002 recalculadas | Corregido: Jaccard 0,287 y 0,144 (no 0,371 ni 0,186); VI es ViPAA y no la Vicepresidencia; siete bases; artefacto de CEDE 1993-2002 y 2011-2017 |
| `dube-vargas-panel-municipal-1988-2005` | accesible | panel descargado y recalculado (998 municipios, 107 columnas) | Corregido: el máximo paramilitar es 2001 (197), no 2000 |
| `acemoglu-robinson-santos-2013-replicacion` | accesible | zip (120 archivos) y PDF leídos; tabla 3 y texto contrastados | Los 12 valores de la tabla 3 y el 25 % coinciden; desplazados hasta 2007, no 2005 |
| `dube-vargas-2013-estudio` | accesible | PDF del borrador leído (tabla II e introducción) | Valores coinciden (borrador de 2008); unidad = miles de ha × log del precio; se añaden +8 % choques y +6 % muertes |
| `ruv-desplazamiento-municipal-datos-gov-co` | accesible | SoQL: 24.714.332 filas, 27 cortes, totales por año | Corregido url_datos: sin $limit daba 1.000 filas; hay corte más reciente (31/10/2026) |
| `ruv-cifras-hechos-municipal-datos-gov-co` | accesible | conteo (11.566.909) y 28 cortes mensuales | Corregido: apila 28 cortes, sin año de ocurrencia; código sin cero a la izquierda |
| `uariv-datospaz-portal` | solo_pagina | curl 200 a la portada | Sin cambios |
| `mindefensa-policia-homicidio-municipal` | accesible | sumas por año recalculadas; secuestro, extorsión y masacres | Todo coincide (2017 es el mínimo de los años completos) |
| `medicina-legal-homicidios-y-desaparecidos` | accesible | conteos 125.284 y 215.058 y columnas | url_datos apunta a desaparecidos; homicidios es vtub-3de2 |
| `dane-eevv-defunciones-microdatos-1979-2022` | accesible | 18 catálogos leídos; Defun1985.zip bajado (153.947 filas, 12.101 homicidios, 1.003 municipios) | Sube de solo_pagina; cobertura hasta 2025 (decía 2022 y huecos en 2015-2018 que no existen); se baja sin login |
| `presidencia-minas-antipersonal-eventos-1990-2023` | accesible | 39.171 filas, años 1990-2023 | Sin cambios |
| `cede-panel-municipal` | requiere_registro | catálogo leído (1993-2023, municipal); datos por solicitud | Variables sin verificar |
| `cede-panel-municipal-documento` | solo_pagina | ficha de RePEc 200; PDF con desafío anti-bots | Resumen coincide; sin leer el diccionario |
| `dnp-medicion-desempeno-municipal-2016-2020` | accesible | 4.404 filas por año, 4 indicadores | Sin cambios |
| `procuraduria-integra-2017-2018` | accesible | 3.845 (2017) y 1.518 (2018) filas | Sin cambios |
| `dane-divipola-municipios` | accesible | 1.122 filas | Sin cambios |
| `kroc-pam-colombia-barometer-2025` | accesible | xlsx de 31 MB; proporciones por nivel recalculadas | Todo coincide; 55.488 filas (no 55.489) |
| `art-pdet-municipios-e-iniciativas` | accesible | 170 municipios y 33.007 iniciativas | Sin cambios |
| `defensoria-alertas-tempranas` | accesible | SAT (alertastempranas.defensoria.gov.co): 380 alertas, 2017-2026, páginas 2 y 19 leídas | Sube de solo_pagina; la alerta 032-26 está en el SAT y no en la portada de la Defensoría |
| `indepaz-visores-masacres-lideres-firmantes` | solo_pagina | portada con 2.012, 791 y 525 al 9-oct-2026 | Sin cambios; visores sin descargar |
| `moe-mapas-riesgo-electoral` | solo_pagina | página y PDF de 8,7 MB leídos | 170 y 81 coinciden; cobertura desde 2010 (no 2007) |
| `hrdag-jep-cev-subregistro-1985-2018` | solo_pagina | informe leído (tablas 2 y 13); página del proyecto | Valores coinciden; CSV de IPFS dan 429 en cuatro pasarelas |
| `rutas-del-conflicto-masacres` | solo_pagina | portada y «Quiénes somos» | Se quita la Universidad del Rosario (no aparece); 1982-2012 confirmado |
| `chacon-2004-la-violencia-municipal` | solo_pagina | ficha de RePEc 200; PDF anti-bots | Resumen coincide |
| `fergusson-ibanez-riano-la-violencia-escolaridad` | solo_pagina | Crossref y OpenAlex (resumen) | Corregido: título y revista (EDCC 69(1): 335-371, doi 10.1086/702995); la URL anterior era un supuesto |
| `romero-prieto-meisel-2019-la-violencia-demografia` | solo_pagina | Crossref y OpenAlex (resumen); PDF con captcha | Corregido: título real «Análisis demográfico de la Violencia en Colombia» (CHEE 50); 57.737 y 39.142 confirmadas; 113.032 y 80.498 quitadas |
| `daly-2021-alcaldes-vinculados-paramilitares` | accesible | Dataverse, libro de códigos y encabezado (39 columnas) | Hecho con sentencias, sin nombres; trae log_FARC_control y log_AUC_control |
| `nieto-matiz-2022-colusion-criminal-capacidad-extractiva` | solo_pagina | Dataverse (5 archivos, CC0) | Sin cambios; .rda sin abrir |
| `munoz-mora-fortou-johansson-2023-uraba-tierra` | accesible | .tab de 142 KB leído | Corregido: 610 veredas en 2011 (corte transversal), no municipio-anual |
| `campos-nieto-matiz-schenoni-2025-aspersion-aerea` | accesible | .tab de 7,7 MB leído (17.952 filas, 2000-2015) | Sin cambios; variables completadas |
| `ahmed-johnson-vasquez-cortes-2025-titulacion-violencia` | accesible | panel maestro de 13,9 MB leído (1.122 municipios, 1980-2012) | Corregido: periodo, variables y url_datos; ataques por actor desde 1980 |
| `fergusson-querubin-ruiz-2019-real-winners-curse` | solo_pagina | Dataverse (38 archivos) | Sin cambios; sin descargar |
| `sharif-carranza-franco-2025-asesinatos-lideres` | solo_pagina | Dataverse (3 archivos, CC0) | Se añade url_datos; .RData sin abrir |
| `galindo-silva-2021-concejos-apertura-politica-violencia` | solo_pagina | arXiv API: resumen y referencia | Coincide; sin leer el texto |
| `galindo-silva-tchuente-2021-competencia-religiosa-conflicto` | solo_pagina | arXiv API: resumen y referencia | Coincide; sin leer el texto |
| `fajardo-steinhauser-2023-dividendos-de-paz` | solo_pagina | arXiv API: resumen | Coincide; sin leer el texto |
| `angrist-kugler-2008-coca-conflicto` | accesible | PDF del MIT leído (resumen, datos, tabla 7) | Coincide; tabla 7 desordenada, sin coeficientes |
