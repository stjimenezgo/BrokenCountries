# F16 — Profundidad histórica 1970-1990 (módulo «todos»)

Etiqueta: «fuente-F16». Fecha: 5-dic-2026. Catálogo: `datos/catalogo/F16.json` (64 entradas; tras la verificación del 5-dic: 30 accesibles con el archivo leído, 22 con solo la página o ficha, 1 que exige registro, 10 pendientes y 1 no encontrada). Las correcciones de la verificación están en la sección «Verificación» del final. Descargas y muestras: `trabajo-local/fuentes/fuente-F16/` (nada dentro del repo).

**Límites de esta corrida.**
- La cuota de búsquedas web del turno (200, compartida por todos los agentes) estaba agotada desde la primera llamada. No se rodeó con otros buscadores ni con archivos web. Todo lo que sigue salió de URLs oficiales conocidas, de la navegación interna de los portales (DANE, Federación de Cafeteros, CINEP, CEDE, Banco Mundial, OMS) y de los índices por serie de IDEAS/RePEc (listados de los Borradores de Economía del Banco de la República y de los Documentos CEDE, no el buscador). Lo que no se pudo buscar está en «Qué falta» y no quiere decir que no exista.
- Los PDF del Banco de la República (desafío de Radware) y del repositorio de la Universidad de los Andes (desafío de BunkerWeb) responden con una página anti-bots a curl y a WebFetch. De los 30 estudios de este catálogo solo se leyeron los resúmenes de IDEAS; los valores marcados «resumen (IDEAS)» no salen de tablas del texto y no hay coeficientes extraídos de las regresiones.
- `datos/` solo tenía la carpeta `catalogo/` con los JSON de F06, F09, F11, F12A y F13; no había notas `datos/*.md` de la fase 1 que referenciar. Se cruzó con esos catálogos (sección 7).

## 1. Qué existe

### 1.1 Lo medido: el estado de Colombia en 1970-1990 con archivos descargados

Cifras calculadas aquí a partir de los archivos del catálogo (no copiadas de resúmenes), salvo donde se indica.

| Variable | 1970 | 1975 | 1980 | 1985 | 1990 | Fuente (id en el catálogo) |
|---|---|---|---|---|---|---|
| PIB per cápita (US$ de 2015) | 2.421 | 2.844 | 3.301 | 3.290 | 3.714 | WDI (`f16-wdi-colombia-estructura-1960-1995`) |
| Agro, % del PIB | 25,1 | 23,9 | 19,4 | 17,0 | 17,1 | WDI |
| Población rural, % | 41,8 | 37,9 | 35,3 | 32,9 | 30,5 | WDI |
| Fecundidad (hijos por mujer) | 5,3 | 4,4 | 3,8 | 3,2 | 3,0 | WDI |
| Inflación del IPC, % anual | 6,9 | 23,4 | 26,6 | 24,1 | 29,2 | WDI |
| Homicidios registrados | 3.264 (1968) | 4.327 | 6.797 | 12.101 | 24.033 | OMS y DANE (`f16-oms-mortalidad-colombia-1968-1996`, `f16-dane-eevv-defunciones-1979-1991`) |
| Tasa de homicidios por 100.000 | 16,5 (1968) | 18,5 | 26,0 | 41,3 | 74,1 | cálculo propio con población del Banco Mundial |
| Café colombiano Ex-dock, centavos de dólar por libra | 54,0 | 67,4 | 156,2 | 148,0 | 95,1 | Federación de Cafeteros (`f16-fnc-precios-area-produccion-cafe`) |
| Café arábica, US$ por kg | 1,15 | 1,44 | 3,47 | 3,23 | 1,97 | Pink Sheet (`f16-bm-pink-sheet-commodities-1960-2026`) |
| Petróleo, US$ por barril (promedio) | 1,2 | 10,4 | 36,9 | 27,2 | 22,9 | Pink Sheet |
| Participación del trabajo en el ingreso | 0,472 | sin leer | 0,495 | sin leer | 0,448 | PWT 11.0 (`f16-pwt-110-colombia-1950-2023`) |
| Empleo, millones | 5,64 | sin leer | 7,89 | sin leer | 10,51 | PWT 11.0 |
| Poliarquía (V-Dem, 0-1) | 0,350 | 0,445 | 0,409 | 0,454 | 0,473 | V-Dem (`f16-vdem-v16-indices-institucionales-colombia`) |
| Integridad física (V-Dem, 0-1) | 0,473 | 0,353 | 0,165 | 0,469 | 0,409 | V-Dem |
| Clientelismo (V-Dem, 0-1) | 0,752 | 0,729 | 0,803 | 0,772 | 0,757 | V-Dem |
| Freedom House, derechos políticos y libertades civiles | 2 y 2 (1972-74) | 2 y 3 | 2 y 3 | 2 y 3 | 3 y 4 (Parcialmente libre) | Freedom House (`f16-freedom-house-fiw-1973-2024`) |

Lo que sale de esa tabla y del resto de archivos:
- **La violencia homicida se multiplica por 5,6 entre 1975 y 1990** (de 4.327 a 24.033 muertes; 12 % anual compuesto y 16 % anual entre 1985 y 1991, cuando llega a 29.413) mientras el PIB per cápita sube 31 %. Entre 1980 y 1985 el ingreso por persona está plano (3.301 a 3.290).
- **El homicidio se concentra y se difunde.** Con los microdatos del DANE: 545 municipios con al menos un homicidio en 1979, 777 en 1985, 839 en 1990 y 862 en 1991. Medellín pasa de 121 a 365 por 100.000 entre 1985 y 1990 (1.749 a 5.851 homicidios). Entre los municipios de 100.000 habitantes o más, las siguientes tasas de 1990 son Itagüí (270), Bello (217), Cartago (176) y Envigado (146), según el cruce con la población municipal proyectada.
- **El DANE queda por debajo de la serie policial** de Montenegro y Posada (36, 48 y 80 por 100.000 en 1981, 1985 y 1990, según su resumen): entre 86 % y 93 %. No se pueden mezclar las dos series sin un factor de corrección. **Y en 1979 y 1981 el archivo del DANE está incompleto**: la OMS trae 8.378 y 10.079 homicidios (32,8 y 37,7 por 100.000), no 5.342 y 8.576 (20,9 y 32,1), y 172.424 y 167.293 defunciones totales frente a 110.400 y 139.505. De 1984 a 1991 ambas coinciden (salvo 69 homicidios en 1988).
- **El café pasa por una bonanza y una caída:** el precio externo se multiplica por 3,5 entre 1975 y 1977 (67 a 237 centavos por libra) y en 1990 vale el 40 % del pico de 1977.
- **La guerra civil formal no existe en 1958-1989.** Con el umbral de 1.000 muertes en combate de COW, no hay guerra entre agosto de 1958 y agosto de 1989; UCDP/PRIO clasifica el conflicto de Colombia como menor (25 a 999 muertes por año, convención de UCDP) todos los años de 1964 a 1991 salvo 1985 (guerra, con ELN, FARC y M-19).
- **Instituciones:** Freedom House mantiene a Colombia «Libre» hasta el periodo que termina en noviembre de 1988 y la califica «Parcialmente libre» desde el de noviembre de 1988 a diciembre de 1989; V-Dem muestra el hundimiento de la integridad física hacia 1980 (0,165) y un clientelismo alto y estable (0,73 a 0,80).
- **El Niño de 1982-1983** es el mayor del periodo (ONI de 2,14) y La Niña de 1973-1974 la más fuerte (-2,04).

### 1.2 Por bloque de datos

**Economía, fiscal y estado (nacional).**
- Cuentas Nacionales del DANE base 1975, 1965-1995: 47 cuadros, entre ellos cuentas de las administraciones públicas y gasto público por finalidad y objeto económico (1970-1995). Es lo más cercano a «la plata por dentro» con datos oficiales de la época.
- Series largas: Maddison (1950-2022 útil), PWT 11.0 (1950-2023, con capital, empleo y capital humano) y WDI (1960-1995, con vacíos medidos).
- Documentos con series o parámetros de la época, solo ficha: GRECO (series macro 1905-1997 y crecimiento del siglo XX), Junguito y Rincón (series fiscales 1899-2003), Rincón y otros (balance estructural 1980-2002), Rubio y otros (deuda externa 1970-2002), Echeverry (inflación 1970-1991), Martínez (ciclos 1970-2007), Sánchez (ocho reformas tributarias 1980-2003: 1983, 1986 y 1990 caen en el periodo).

**Regional.** PIB por departamento 1980-2025 retropolado con base 2015 (24 departamentos más «Nuevos departamentos»; PIB y valor agregado por actividad) y la serie contemporánea base 1975 de 1980-1995. Antes de 1980 no hay PIB regional abierto. Peso de Bogotá en 1980: 23,8 % del PIB; Antioquia, 16,6 %.

**Violencia y conflicto.**
- Municipal: muertes por homicidio de 1979 a 1991 (DANE, microdatos abiertos; los años 1979 y 1981 son incompletos, ver arriba) y población municipal proyectada 1985-1994 (cruce probado por código DIVIPOLA).
- Nacional: homicidios 1968-1977 en años sueltos (OMS), UCDP/PRIO (1964 en adelante) y COW.
- Estudios municipales con datos que no son públicos: Sánchez y Chacón (2005) arman actividad armada de FARC, ELN y M-19 por municipio en 1974-1982 con datos del IEPRI (cinco periódicos), y ataques de guerrilla, autodefensas y delincuentes en 1985-2002 con bases de la Fundación Social, el DNP y la Presidencia (sus coeficientes están en el catálogo); Rubio (2002; datos de 1987-1998), Sánchez y Núñez (2000 y 2001; la econometría del segundo es de 1991-1998) y el Documento CEDE 2000-08 de María Alejandra Vélez, que trae la serie de hombres y frentes de FARC y ELN de 1964 a 1998.
- Herencia de La Violencia (1946-1966), que es el punto de partida de 1970: Chacón (2004), Fergusson, Ibáñez y Riaño (2015), Ricciulli (2020; -10,3 % del recaudo municipal), y el índice municipal de Guzmán y otros, que no se halló en línea.
- Protesta y violencia política: Base de Luchas Sociales del CINEP (1975-2019; en línea solo hay tableros agregados por periodo: 3.015, 2.382 y 2.418 luchas en 1975-1980, 1981-1985 y 1986-1990), Banco de Datos de Derechos Humanos y Violencia Política (nace en 1988; la plataforma abarca desde 2000 y lo anterior se pide por correo) y archivo de prensa desde 1979.

**Sociedad y censos.** Los microdatos de los censos de 1973 y 1985 solo están en IPUMS Internacional (muestras del 10 %: 1.988.831 y 2.643.125 personas; subconteo de 7,2 % y 8,8 %; unas 3.000 viviendas sin empadronar en 1985 por actividad guerrillera). El DANE publica las fichas y la documentación pero «Data Access Not Available». NBI municipal de 1993 (NBI.xls) y de 2005 (otro archivo de la misma página); el de 1985 solo en una presentación. Población nacional por edad y sexo 1950-2017. Bases históricas de empleo y hogares del CEDE (1963-1984, ciudades; acceso restringido).

**Instituciones y política.** V-Dem (poliarquía, clientelismo, corrupción, justicia, sociedad civil, polarización), Freedom House (1972-2023) y Polity5 (1800-2018; Colombia 1832-2018, polity2 entre 7 y 9). Kalmanovitz (1999) para la historia de las instituciones. Para resultados electorales de 1958-1990 no se encontró nada en línea (ver «Qué falta»).

**Externo y choques.** Precio del café colombiano desde 1913 (anual) y 1944 (interno mensual), producción desde 1956 y exportaciones desde 1958 (Federación de Cafeteros); Pink Sheet desde 1960 (petróleo, café, banano, azúcar, cacao, carbón, oro); ONI (El Niño y La Niña) desde 1950; comercio por producto SITC desde 1962 (Harvard, solo página).

### 1.3 Las pistas del encargo y lo que se encontró

| Pista | Resultado |
|---|---|
| GRECO | Existe: Borradores de Economía n.º 95 y 121 (series 1905-1997), 134 (crecimiento del siglo XX) y 170 (exportaciones no tradicionales). Solo ficha: los PDF están tras Radware. El libro de 2002 no tiene copia digital localizada. |
| Junguito y Rincón | Existe (Borrador 318; series fiscales 1899-2003). Solo ficha. |
| Censos de 1973 y 1985 (IPUMS) | Existen, con registro; geografía mínima: municipios de 20.000 habitantes o más en 1993. El DANE no entrega los microdatos. |
| Anuarios del DANE | No se localizaron en línea (no se buscó el Anuario General de Estadística). Sí están las cuentas nacionales base 1975 y las estadísticas vitales. |
| Estadísticas vitales (homicidios desde los sesenta) | DANE desde 1979 (microdatos municipales, abiertos); OMS de 1968 a 1977 en años sueltos. Antes de 1968, nada. |
| Comisión de Estudios sobre la Violencia (1987) | No se localizó una copia digital (entrada pendiente). |
| CINEP desde 1975 | Existe: luchas sociales desde 1975, pero lo público son tableros agregados por periodo (no hay eventos ni descarga). |
| Registraduría desde 1958 (CEDE) | No verificado: la Registraduría responde con un desafío de Cloudflare (403) y el catálogo del CEDE que se leyó no trae electoral anterior a 1993. |
| Cuentas departamentales del DANE desde 1980 | Existen: retropolación 1980-2025 y base 1975 de 1980-1995. |
| Sánchez y Núñez, Rubio, Montenegro y Posada | Existen como Documentos CEDE y Borradores. Los PDF de Uniandes se leyeron con un navegador real (curl y WebFetch reciben una página de bot); el de Montenegro y Posada (BanRep) no abre. Rubio (1999) en libro, sin copia digital localizada. |
| Ocampo y Kalmanovitz | Kalmanovitz sí (Borradores 69, 112, 131, 255 y el libro de 2006 como pendiente); Ocampo (1987) no tiene copia digital localizada. |
| Datos de La Violencia | Solo en estudios CEDE; el índice municipal de Guzmán y otros no se encontró. |
| Encuesta Nacional de Hogares de los setenta | No está en el ANDA del DANE. El CEDE tiene «Empleo y Desempleo» de 1963 a 1970 y otras bases urbanas por solicitud. |
| Fondo Nacional del Café | Existe: dos libros de Excel abiertos (precios, área y producción; exportaciones). |

## 2. Columna vertebral del módulo

Las seis fuentes que más alimentan 1970-1990, en orden de rendimiento por esfuerzo:

1. **DANE, defunciones 1979-1991 + población municipal 1985-1994** (`f16-dane-eevv-defunciones-1979-1991`, `f16-dane-proyecciones-poblacion-municipal-1985-1994`). Es el único panel municipal abierto de violencia anterior a 1991: homicidios por municipio y mes y sus tasas. Alimenta `territorio` (calibración y validación), `ilegal` y `sociedad`. Verificado: todas las cifras se reproducen; usar la OMS en vez del DANE para 1979 y 1981.
2. **DANE, cuentas nacionales base 1975 (1965-1995) y PIB departamental (1980-1995 y retropolado 1980-2025)** (`f16-dane-cuentas-nacionales-base-1975-1965-1995`, `f16-dane-pib-departamental-retropolado-1980-2025`, `f16-dane-pib-departamental-base-1975-1980-1995`). Estado inicial y trayectoria de `economia`, `fiscal` y `estado`, con gasto público por finalidad y objeto económico.
3. **Federación Nacional de Cafeteros + Pink Sheet del Banco Mundial + ONI** (`f16-fnc-precios-area-produccion-cafe`, `f16-fnc-exportaciones-cafe-1958`, `f16-bm-pink-sheet-commodities-1960-2026`, `f16-noaa-oni-enso-1950-2026`). Las trayectorias de entrada externas: café, petróleo y clima. Alimentan `externo` y mueven `economia` y `territorio`.
4. **Series largas: GRECO, Junguito y Rincón, Maddison y PWT** (`f16-greco-desempeno-macroeconomico-series-1905-1997`, `f16-junguito-rincon-politica-fiscal-siglo-xx`, `f16-maddison-project-2023-colombia`, `f16-pwt-110-colombia-1950-2023`). Contexto de crecimiento, carga tributaria y estructura productiva para dar historia al motor (limitación L2 del diagnóstico) y poner un modelo de crecimiento (L1). Maddison, PWT y WDI están descargados y leídos y sus cifras coinciden; GRECO y Junguito-Rincón son solo ficha (el PDF de BanRep no abre) y sus series quedan sin verificar.
5. **Censos de 1973 y 1985** (`f16-ipums-colombia-censos-1973-1985`, `f16-dane-anda-censo-1973`, `f16-dane-anda-censo-1985`, `f16-dane-nbi-1985-1993-2005`). Estructura social, escolaridad, ocupación y urbanización por zona. Alimenta `sociedad` y `opinion` (tendencias). Requiere cuenta de IPUMS; el ANDA no entrega microdatos; del NBI hay 1993 y 2005 por municipio (dos archivos) y no 1985.
6. **Estudios de conflicto y descentralización (Sánchez y Chacón 2005; Rubio 2002; Chacón 2004) y los registros de protesta y violencia política del CINEP** (`f16-sanchez-chacon-conflicto-estado-descentralizacion-1974-2002`, `f16-rubio-conflicto-finanzas-publicas-municipales`, `f16-chacon-dinamica-determinantes-la-violencia`, `f16-cinep-luchas-sociales-1975-2019`, `f16-cinep-banco-datos-ddhh-sivel`). Es lo único que explica por qué el conflicto se desplaza a lo local desde mediados de los ochenta y quién se disputa el territorio. Sánchez y Chacón (2005), Rubio (2002) y Chacón (2004) se leyeron completos con un navegador y sus coeficientes están en el catálogo; el CINEP solo ofrece tableros agregados; los datos del IEPRI de 1974-1982 no son públicos. Se suma la serie de hombres y frentes de FARC y ELN 1964-1998 del Documento CEDE 2000-08 (Vélez), el único cuadro cuantitativo de fuerza guerrillera por año.

## 3. Tabla de fuentes

«Acceso» incluye cuánto se pudo verificar: «descargado» (archivo bajado y leído), «PDF leído (navegador)» (el PDF de Uniandes solo se obtiene con un navegador real), «solo ficha» (página o ficha leída; el archivo está tras un desafío anti-bots, un inicio de sesión o pide cuenta) y «pendiente».

| Nombre (id) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| DANE: Estadísticas Vitales, defunciones 1979-1991 (microdatos anonimizados, con municipio de ocurrencia y de residencia) (`f16-dane-eevv-defunciones-1979-1991`) | individuo; 1979-1991 | abierto; descargado | calibracion, validacion | media |
| DANE: proyecciones (retroproyecciones) de población por municipio, 1985-1994, por área (`f16-dane-proyecciones-poblacion-municipal-1985-1994`) | municipio-anual; 1985-1994 | abierto; descargado | entrada, calibracion | media |
| DANE: proyecciones de población nacional 1950-2017, por área, sexo y edad (`f16-dane-proyecciones-poblacion-nacional-1950-2017`) | nacional-anual; 1950-2017 | abierto; descargado | entrada, calibracion | media |
| DANE: Cuentas Nacionales de Colombia, base 1975, serie 1965-1995 (47 cuadros) (`f16-dane-cuentas-nacionales-base-1975-1965-1995`) | nacional-anual; 1965-1995 | abierto; descargado | calibracion, validacion, entrada | alta |
| DANE: PIB por departamento, serie retropolada 1980-2025 (base 2015), con valor agregado por actividad (`f16-dane-pib-departamental-retropolado-1980-2025`) | departamento-anual; 1980-2025 | abierto; descargado | calibracion, validacion | media |
| DANE: PIB departamental base 1975, serie 1980-1995 (total, per cápita y por ramas de actividad) (`f16-dane-pib-departamental-base-1975-1980-1995`) | departamento-anual; 1980-1995 | abierto; descargado | calibracion, validacion | media |
| DANE: Necesidades Básicas Insatisfechas (NBI) de los censos de 1985, 1993 y 2005 (`f16-dane-nbi-1985-1993-2005`) | municipio-censal; 1985-2005 | abierto; descargado | calibracion, validacion | media |
| DANE: Censo Nacional de Población y Vivienda de 1985 (ficha y documentación en el ANDA) (`f16-dane-anda-censo-1985`) | individuo, hogar y vivienda; 1985 | no disponible; solo ficha | calibracion, validacion | alta |
| DANE: Censo Nacional de Población y Vivienda de 1973 (ficha y documentación en el ANDA) (`f16-dane-anda-censo-1973`) | individuo, hogar y vivienda; resultados por total municipal, cabecera y resto del municipio; 1973 | no disponible; solo ficha | calibracion, validacion | alta |
| IPUMS Internacional: muestras del 10 % de los censos de Colombia de 1973 y 1985 (`f16-ipums-colombia-censos-1973-1985`) | individuo; 1973-1985 | registro gratuito; solo ficha | calibracion, validacion | alta |
| Federación Nacional de Cafeteros: precios del café (externo desde 1913, interno desde 1944), producción desde 1956 y área (`f16-fnc-precios-area-produccion-cafe`) | nacional-mensual y anual; 1913-2026 | abierto; descargado | entrada, calibracion | alta |
| Federación Nacional de Cafeteros: exportaciones de café, volumen y valor mensual desde 1958 (`f16-fnc-exportaciones-cafe-1958`) | nacional-mensual; 1958-2026 | abierto; descargado | entrada, calibracion, validacion | alta |
| Banco Mundial: Commodity Price Data (Pink Sheet), series históricas anuales y mensuales desde 1960 (`f16-bm-pink-sheet-commodities-1960-2026`) | mundial-anual y mensual, precios de referencia en dólares; 1960-2026 | abierto; descargado | entrada, calibracion | alta |
| Banco Mundial (WDI): estructura de Colombia 1960-1995 (PIB per cápita, agro, población rural, fecundidad, inflación) (`f16-wdi-colombia-estructura-1960-1995`) | nacional-anual; 1960-1995 | abierto; descargado | entrada, calibracion, validacion | media |
| Maddison Project Database 2023: PIB per cápita y población de Colombia, 1 a 2022 (`f16-maddison-project-2023-colombia`) | nacional-anual; 1-2022 | abierto; descargado | calibracion, validacion | media |
| Penn World Table 11.0: Colombia 1950-2023 (PIB real, empleo, horas, capital humano, participación del trabajo, capital) (`f16-pwt-110-colombia-1950-2023`) | nacional-anual; 1950-2023 | abierto; descargado | calibracion, parametro, validacion | media |
| OMS: Base de Datos de Mortalidad (CIE-8 y CIE-9), Colombia 1968-1996, por causa, sexo y edad (`f16-oms-mortalidad-colombia-1968-1996`) | nacional-anual; 1968-1996 | abierto; descargado | calibracion, validacion | media |
| Freedom House: Freedom in the World, calificaciones y estatus de los países, ediciones 1973-2024 (`f16-freedom-house-fiw-1973-2024`) | nacional-anual; 1972-2023 | abierto; descargado | validacion | media |
| V-Dem v16: índices de poliarquía, clientelismo, corrupción, integridad física, justicia, sociedad civil y polarización, Colombia 1789-2025 (`f16-vdem-v16-indices-institucionales-colombia`) | nacional-anual; 1789-2025 | abierto; descargado | validacion, calibracion | media |
| Polity5: serie anual de regímenes políticos 1800-2018 (Center for Systemic Peace) (`f16-polity5-1800-2018`) | nacional-anual; 1800-2018 | abierto; descargado | validacion | media |
| UCDP/PRIO Armed Conflict Dataset v25.1: conflicto armado de Colombia por díada y año, 1964-2024 (`f16-ucdp-prio-conflicto-armado-1946-2024`) | díada de actores-año; 1964-2024 | abierto; descargado | validacion | media |
| Correlates of War: Intra-State War Data v4.1, guerras civiles de Colombia (`f16-cow-intrastate-war-v4-1`) | guerra; 1840-1989 | abierto; descargado | validacion | media |
| NOAA: Oceanic Niño Index (ONI), El Niño y La Niña por trimestre móvil, 1950-2026 (`f16-noaa-oni-enso-1950-2026`) | global-trimestral móvil; 1950-2026 | abierto; descargado | entrada, validacion | alta |
| CINEP: Base de Datos de Luchas Sociales en Colombia (protesta social desde 1975) (`f16-cinep-luchas-sociales-1975-2019`) | evento-georreferenciado; 1975-2019 | abierto; solo ficha | calibracion, validacion | media |
| CINEP: Banco de Datos de Derechos Humanos y Violencia Política (sistema SIVeL, revista Noche y Niebla) (`f16-cinep-banco-datos-ddhh-sivel`) | evento-georreferenciado; 2000-2025 | solicitud; solo ficha | validacion, calibracion | media |
| CINEP: Archivo Digital de Prensa desde 1979 y base de acciones colectivas por la paz (Datapaz) desde 1979 (`f16-cinep-archivo-prensa-1979-datapaz`) | documento de prensa; 1979-2026 | solicitud; solo ficha | validacion | media |
| CEDE (Universidad de los Andes): bases históricas de empleo, gasto de hogares y vacantes, 1963-1984 (más censos 1964-1993 restringidos) (`f16-cede-bases-historicas-1963-1984`) | hogar y persona; 1963-1994 | solicitud; solo ficha | calibracion, validacion | media |
| Harvard Growth Lab, Atlas de Complejidad Económica: comercio por producto SITC Rev. 2 desde 1962 (`f16-harvard-atlas-comercio-sitc-1962`) | país-producto-año; 1962-2022 | abierto; solo ficha | entrada, calibracion | media |
| GRECO: El desempeño macroeconómico colombiano, series estadísticas 1905-1997 (segunda versión) (`f16-greco-desempeno-macroeconomico-series-1905-1997`) | nacional-anual; 1905-1997 | abierto; solo ficha | entrada, calibracion, validacion | alta |
| GRECO: El crecimiento económico colombiano en el siglo XX, aspectos globales (`f16-greco-crecimiento-economico-siglo-xx-aspectos-globales`) | nacional-anual; 1900-1999 | abierto; solo ficha | parametro, calibracion, estructura | alta |
| GRECO: Exportaciones no tradicionales de Colombia (`f16-greco-exportaciones-no-tradicionales`) | nacional-anual; periodo sin verificar | abierto; solo ficha | entrada, calibracion | media |
| Comercio exterior y actividad económica de Colombia en el siglo XX: exportaciones totales y tradicionales (`f16-urrutia-posada-comercio-exterior-siglo-xx`) | nacional-anual; 1900-2000 | abierto; solo ficha | entrada, calibracion, estructura | alta |
| La política fiscal en el siglo XX en Colombia (`f16-junguito-rincon-politica-fiscal-siglo-xx`) | nacional-anual; 1899-2003 | abierto; solo ficha | calibracion, validacion, estructura | alta |
| Balance fiscal estructural y cíclico del Gobierno Nacional Central de Colombia, 1980-2002 (`f16-rincon-berthel-gomez-balance-fiscal-estructural-1980-2002`) | nacional-anual; 1980-2002 | abierto; solo ficha | calibracion, parametro | alta |
| Deuda externa, inversión y crecimiento en Colombia, 1970-2002 (`f16-rubio-ojeda-montes-deuda-externa-1970-2002`) | nacional-anual; 1970-2002 | abierto; solo ficha | calibracion, parametro, validacion | media |
| The rise and perpetuation of a moderate inflation, Colombia 1970-1991 (`f16-echeverry-inflacion-moderada-1970-1991`) | nacional-anual; 1970-1991 | abierto; solo ficha | calibracion, validacion, parametro | alta |
| Anatomía de los ciclos económicos en Colombia 1970-2007 (`f16-martinez-anatomia-ciclos-economicos-1970-2007`) | nacional-anual; 1970-2007 | abierto; solo ficha | validacion, parametro | media |
| Criminalidad en Colombia (`f16-montenegro-posada-criminalidad-en-colombia`) | nacional-anual; 1981-1992 | abierto; solo ficha | calibracion, validacion | media |
| Las instituciones colombianas en el siglo XX (`f16-kalmanovitz-instituciones-colombianas-siglo-xx`) | nacional-anual; 1900-1999 | abierto; solo ficha | estructura | media |
| La agricultura en Colombia entre 1950 y 2000 (`f16-kalmanovitz-lopez-agricultura-1950-2000`) | nacional-anual; 1950-2000 | abierto; solo ficha | calibracion, estructura, validacion | media |
| La educación primaria y secundaria en Colombia en el siglo XX (`f16-ramirez-tellez-educacion-siglo-xx`) | nacional-anual; 1900-2000 | abierto; solo ficha | calibracion, estructura | media |
| El acceso de Colombia al financiamiento externo durante el siglo XX: una síntesis (`f16-avella-financiamiento-externo-siglo-xx`) | nacional-anual; 1900-2000 | abierto; solo ficha | estructura, calibracion | media |
| La transición hacia una economía urbana y el aumento del producto per cápita: el caso colombiano del siglo XX (`f16-posada-tamayo-transicion-economia-urbana`) | nacional-anual; 1900-2000 | abierto; solo ficha | estructura, parametro | media |
| Conflicto, Estado y descentralización: del progreso social a la disputa armada por el control local, 1974-2002 (`f16-sanchez-chacon-conflicto-estado-descentralizacion-1974-2002`) | municipio-anual; 1974-2002 | abierto; PDF leído (navegador) | parametro, calibracion, estructura, validacion | alta |
| Determinantes del crimen violento en un país altamente violento: el caso de Colombia (`f16-sanchez-nunez-determinantes-crimen-violento`) | municipio-anual; 1991-1998 (la tendencia 1950-2000 es solo introducción) | abierto; PDF leído (navegador) | parametro, calibracion, validacion | media |
| FARC-ELN: evolución y expansión territorial (`f16-cede-farc-eln-expansion-territorial`) | nacional-anual (hombres y frentes) 1964-1998; ejercicios municipales | abierto; PDF leído (navegador) | calibracion, validacion, parametro | media |
| Conflicto y finanzas públicas municipales en Colombia (`f16-rubio-conflicto-finanzas-publicas-municipales`) | municipio-anual; 1987-1998 | abierto; PDF leído (navegador) | parametro, calibracion | media |
| Geography and economic development: a municipal approach for Colombia (`f16-sanchez-nunez-geografia-desarrollo-municipal`) | municipio; 1973-1995 | abierto; PDF leído (navegador) | parametro, estructura | media |
| Dinámica y determinantes de la violencia durante La Violencia en Colombia (`f16-chacon-dinamica-determinantes-la-violencia`) | municipio; 1946-1963 | abierto; PDF leído (navegador) | parametro, calibracion, validacion | media |
| Conflict, educational attainment and structural transformation: La Violencia in Colombia (`f16-fergusson-ibanez-riano-la-violencia-educacion`) | municipio-cohorte; 1946-1966 | abierto; PDF leído (navegador) | parametro, validacion | media |
| The fiscal cost of conflict: evidence from La Violencia in Colombia (`f16-ricciulli-costo-fiscal-conflicto-la-violencia`) | municipio-anual; 1940-1964 (9 años de 1940 a 1953 y 1957-1964) | abierto; PDF leído (navegador) | parametro, validacion | alta |
| Cambio social en Colombia durante la segunda mitad del siglo XX (`f16-gaviria-cambio-social-segunda-mitad-siglo-xx`) | nacional; 1950-2000 | abierto; PDF leído (navegador) | estructura, validacion | media |
| Impuestos y reformas tributarias en Colombia, 1980-2003 (`f16-sanchez-impuestos-reformas-tributarias-1980-2003`) | nacional-anual; 1980-2003 | abierto; PDF leído (navegador) | estructura, calibracion, validacion | alta |
| Comisión de Estudios sobre la Violencia: «Colombia: violencia y democracia» (informe de 1987) (`f16-comision-estudios-violencia-1987-informe`) | nacional-anual; 1987 | no disponible; pendiente | estructura, validacion | alta |
| Archila (2003): Idas y venidas, vueltas y revueltas, protestas sociales en Colombia 1958-1990 (`f16-archila-2003-protestas-1958-1990`) | nacional-anual; 1958-1990 | no disponible; pendiente | calibracion, validacion | alta |
| Ocampo (comp., 1987): Historia económica de Colombia (`f16-ocampo-1987-historia-economica-de-colombia`) | nacional-anual; periodo sin verificar | no disponible; pendiente | estructura | alta |
| Urrutia y Arrubla (1970): Compendio de estadísticas históricas de Colombia (`f16-urrutia-arrubla-1970-compendio-estadisticas-historicas`) | nacional-anual; periodo sin verificar | no disponible; pendiente | calibracion, entrada | alta |
| Londoño (1995): Distribución del ingreso y desarrollo económico, Colombia en el siglo XX (`f16-londono-1995-distribucion-ingreso-siglo-xx`) | nacional-anual; periodo sin verificar | no disponible; pendiente | calibracion, validacion | media |
| Rubio (1999): Crimen e impunidad, precisiones sobre la violencia (`f16-rubio-1999-crimen-e-impunidad`) | nacional-anual; periodo sin verificar | no disponible; pendiente | parametro, calibracion | media |
| GRECO (2002): El crecimiento económico colombiano en el siglo XX (`f16-greco-2002-libro-crecimiento`) | nacional-anual; 1900-2000 | no disponible; pendiente | parametro, estructura, calibracion | alta |
| Kalmanovitz y López (2006): La agricultura colombiana en el siglo XX (`f16-kalmanovitz-lopez-2006-libro-agricultura`) | nacional-anual; 1900-2000 | no disponible; pendiente | calibracion, estructura | media |
| Guzmán y otros (2006): índice municipal de La Violencia (citado por Chávez, 2021) (`f16-guzman-et-al-2006-indice-la-violencia`) | municipio; 1946-1966 | no disponible; no encontrada en línea | validacion, calibracion | media |
| Registraduría Nacional: resultados electorales históricos (Congreso, presidencia y alcaldes desde 1988) (`f16-registraduria-resultados-electorales-1958-1990`) | municipio-anual; periodo sin verificar | abierto; pendiente | calibracion, validacion | media |
| Banco de la República: series estadísticas (precios, tasa de cambio, monetarias, cuentas externas) (`f16-banrep-series-estadisticas-historicas`) | nacional-mensual; periodo sin verificar | abierto; pendiente | entrada, calibracion | media |

## 4. Cómo se usaría cada fuente clave

Convención: **entrada** (trayectoria que mueve el modelo), **calibración** (valor que debe reproducir), **validación** (patrón fuera de muestra), **parámetro** (elasticidad o ritmo estimado).

**DANE, defunciones 1979-1991 y población municipal 1985-1994 → `territorio`, `ilegal`, `sociedad`.**
- Calibración: tasa de homicidios por municipio y año 1985-1991 (y por departamento 1979-1984, con la población interpolada entre los censos de 1973 y 1985). Metas nacionales: 41,3 (1985), 74,1 (1990) y 88,9 (1991) por 100.000 (1979 y 1981: usar la OMS, 32,8 y 37,7; el 20,9 y el 32,1 del DANE son subregistro); Medellín 121 y 365 (1985 y 1990); 777 y 839 municipios con homicidio en 1985 y 1990.
- Validación fuera de muestra: calibrar con 1979-1987 (de 5.342 a 15.598 homicidios) y comprobar que el motor reproduce el salto de 1988-1991 (de 18.783 a 29.413). Comprobar también que la concentración (Antioquia y Valle) y la difusión a más municipios salgan sin imponerlas.
- Parámetro: el ritmo de crecimiento de los homicidios (12 % anual en 1975-1990; 16 % en 1985-1991) y la persistencia y difusión espacial entre municipios vecinos, estimadas con el panel (el Documento CEDE 2187 de Sánchez, Díaz y Formisano, 2003, aplica econometría espacial a violencia y crimen, con datos posteriores; no se catalogó).
- Cuidado: la cifra del DANE es entre 86 % y 93 % de la serie policial; los años 1979-1983 tienen subregistro (110.400 muertes totales en 1979 y 163.692 en 1991; la OMS trae 172.424 en 1979); hay que decidir si el motor mide ocurrencia o residencia. El denominador también pesa: la población de 1990 es 32,4 millones (Banco Mundial), 33,3 (retroproyección del DANE) o 35,5 (cuentas nacionales base 1975), y la tasa nacional de 1990 va de 67,6 a 74,1.

**DANE, cuentas nacionales base 1975, PIB departamental y fiscales → `economia`, `fiscal`, `estado`.**
- Calibración: el estado inicial de 1970 y de 1980 (PIB por ramas, formación de capital, consumo, balanza externa) y, con los cuadros de administraciones públicas y de gasto por finalidad y objeto económico (1970-1995), el reparto del gasto entre `transfers`, `infra`, `education`, `security` y `health` y su rigidez, que el diagnóstico fija en 2,3 %.
- Validación: PIB por departamento 1980-1995 contra las seis regiones del motor agregadas (peso de Bogotá 23,8 % y de Antioquia 16,6 % en 1980).
- Entrada: el PIB histórico como trayectoria objetivo para el contrafactual de cada plan de desarrollo (1970, 1974, 1978, 1982, 1986 y 1990).
- Cuidado: base 1975 frente a bases 1994, 2005 y 2015 (empalme); la serie departamental de 1980-1993 es una retropolación; las cifras de 1990-1995 son provisionales; los cuadros son xls binarios que no se abrieron aquí.

**Federación de Cafeteros, Pink Sheet y ONI → `externo` y choques.**
- Entrada: precio externo del café (anual desde 1913, mensual desde 1944 el interno y desde 1958 las exportaciones), petróleo, banano, azúcar y carbón (Pink Sheet desde 1960) y anomalía del Pacífico (ONI desde 1950) para mover la economía y la violencia. Hitos: bonanza del café de 1976-1977, alza del petróleo de 1973-1974 y de 1979-1980, caída del café en 1989-1990, El Niño de 1982-1983 y La Niña de 1973-1974.
- Parámetro: la sensibilidad de la violencia municipal al precio del café y del petróleo viene de Dube y Vargas (F13, `f13-dube-vargas-2013-commodities-conflicto`), medida en 1997-2005; aquí se puede contrastar si el mismo signo y orden de magnitud aparecen en 1979-1991 con los homicidios del DANE.
- Validación: bonanza cafetera de 1976-1977 y caída de 1989-1990 sobre el PIB regional de los departamentos cafeteros.
- Cuidado: no se encontró área cafetera por municipio anterior a 2002, que es lo que ponderaría el choque por municipio; la Federación solo da área por departamento desde 2002.

**GRECO, Junguito y Rincón, Rincón y otros, Maddison y PWT → `economia`, `fiscal`.**
- Parámetro fiscal medido en el texto (Sánchez y Espinosa, 2005, Cuadros 3.1 y 3.2): elasticidad del impuesto a la renta de 1,42 en promedio (máximo 3,72 en 1987) y del IVA interno de 1,31 (1981-2003; -1,12 en el año de la reforma de 1983).
- Calibración de largo plazo: PIB per cápita de 3.432 (1950), 4.932 (1970) y 7.693 (1990) en dólares internacionales de 2011 (Maddison); crecimiento de 2,3 % anual en el siglo XX (GRECO, resumen); carga tributaria de unos 5 % del PIB en la mayor parte del siglo y 14 % en 2003 (Junguito y Rincón, resumen); participación del trabajo de 0,45 a 0,50 (PWT).
- Parámetro: función de producción histórica con capital, empleo y capital humano (PWT 11.0: hc de 1,68 en 1970 a 1,92 en 1990); ciclo y balance estructural (Rincón y otros: 0,1 a 0,4 % del PIB a comienzos de los ochenta y de los noventa).
- Validación: fechas de ciclo (Martínez, 2008) contra las recesiones del motor, y la inflación moderada y persistente (entre 16 % y 34 % anual en 1975-1990 según el Banco Mundial) contra la regla de política del motor (Echeverry, 1996).
- Cuidado: GRECO y Junguito-Rincón están tras un desafío anti-bots; hay que bajarlos con navegador y comprobar si traen anexo de datos.

**Censos de 1973 y 1985 (IPUMS), NBI y bases del CEDE → `sociedad`, `opinion`, `economia`.**
- Calibración: estructura por edad, escolaridad, ocupación por rama y urbanización de 1973 y 1985 por zona; subconteo de los censos como parámetro de incertidumbre (7,2 % y 8,8 %); pobreza estructural (NBI de 1993 y 2005; el de 1985 queda pendiente).
- Parámetro: ritmos de cambio estructural medidos con el Banco Mundial en 1970-1990: el agro baja de 25,1 % a 17,1 % del PIB (unos 1,9 % anual compuesto), la población rural de 41,8 % a 30,5 % (1,6 %) y la fecundidad de 5,3 a 3,0 (2,8 %). Cálculos propios, a usar como tendencias del módulo `opinion` (urbanización, educación) hasta tener mejores estimaciones.
- Cuidado: IPUMS exige registro y la geografía mínima son municipios de 20.000 habitantes o más; la muestra de 1973 excluye indígenas y alojamientos colectivos.

**Estudios de conflicto y descentralización, CINEP, UCDP, COW → `territorio`, `alianzas`, `sociedad`.**
- Estructura: Sánchez y Chacón (2005) dan el mecanismo que el motor debe contener: la actividad guerrillera temprana (1974-1982) la explican pobreza y desigualdad; desde mediados de los ochenta, la descentralización (más autonomía fiscal y política de los gobiernos locales) la traslada a una disputa por el poder y los recursos locales. Rubio (2002): los recursos de origen energético atraen a guerrilla y paramilitares, y el narcotráfico es el actor armado con más vínculos políticos. Valores medidos (catálogo): en 1974-1978 la actividad armada se asocia con NBI (1,10), varianza de la educación (0,70) y presencia de oro (0,38), y con menor eficiencia de la justicia (-0,88); el rezago espacial es 0,22; en 1985-2002 las transferencias pesan 0,05 (FARC y autodefensas) y 0,04 (ELN), y la participación electoral -0,19, -0,06 y -0,14.
- Calibración: ritmo de expansión de FARC y ELN a más municipios (no hay serie pública por municipio: ver «Qué falta»); fuerza total: hombres de las FARC 740 (1970), 980 (1980), 2.590 (1985), 4.800 (1990) y ELN 150, 70, 700 y 2.200 (Vélez, 2000, Cuadro No. 1); intensidad nacional, con UCDP (nivel menor casi todo el periodo, guerra en 1985).
- Validación: eventos de protesta por año y región (CINEP desde 1975) y violencia política (SIVeL), cuando se pueda descargar; y que el motor no produzca guerra civil formal entre 1958 y 1989 (COW).
- Parámetro: efecto fiscal de la violencia sobre el recaudo local, de Ricciulli (2020): -10,3 % del recaudo municipal (coeficiente -0,103, error estándar 0,052, Tabla 3) y -2,8 puntos en la razón impuestos/ingresos, que se arrastran más de una década; muestra de 738 municipios, 108 afectados, años 1940-1953.

**V-Dem, Freedom House, Polity5 → `politica`.**
- Validación: trayectorias de apertura electoral (poliarquía de 0,35 en 1970 a 0,47 en 1990), clientelismo estable y alto (0,73 a 0,80), caída de la integridad física hacia 1980 y deterioro de libertades en 1988-1990 (Freedom House). Sirven para que el motor político, hoy una fórmula de aprobación, tenga una dirección de cambio que reproducir.
- Cuidado: son evaluaciones de expertos; V-Dem trae modelos de medición con incertidumbre y hay índices casi planos antes de 1975.

### Formas funcionales sugeridas (propuestas de este agente, no extraídas de los estudios)

- Violencia municipal: `ln(H_it / pob_it) = α_i + ρ·ln(H_i,t-1 / pob_i,t-1) + φ·Σ_j w_ij·ln(H_j,t-1 / pob_j,t-1) − β·Δln p_café,t·café_i + γ·T_t + ε_it`, con `w_ij` de vecindad, `café_i` el peso cafetero del municipio y `T_t` una tendencia nacional (narcotráfico). Calibrar `ρ`, `φ` y `γ` con los homicidios del DANE (1985-1991 por municipio), tomar `β` de F13 y contrastarlo. Referencia de otra época (Sánchez y Núñez, 2001, Cuadro 2, municipios 1991-1998): `ρ` entre 0,64 y 0,76 y `φ` entre 0,18 y 0,24.
- Estado inicial de una corrida que empieza en 1970 (en lugar de la Colombia de hoy del año base actual): PIB per cápita de 2.421 dólares de 2015, agro de 25 % del PIB, población rural de 42 %, fecundidad de 5,3, inflación de 7 %, homicidios de unos 16 a 17 por 100.000, café de 54 centavos por libra, petróleo de 1,2 dólares por barril, poliarquía de 0,35 y Freedom House «Libre».
- Cambio estructural: `s_agro,t = s_agro,1970 · exp(−θ·(t − 1970))` con θ ≈ 0,019 y lo mismo para población rural (θ ≈ 0,016) y fecundidad (θ ≈ 0,028) como primera aproximación, hasta cambiarla por un modelo de dos sectores (Posada y Tamayo, 2008).
- Bonanza cafetera: choque de precio `p_café` con la trayectoria de la Federación y regla de ahorro de la bonanza (`ahorroBonanza` del encargo), validada con el PIB de los departamentos cafeteros 1976-1978 y 1989-1991.

## 5. Qué falta

Hallazgos de la búsqueda; varios quedan así por la cuota de búsquedas agotada, no por prueba de que no existan.

- **Conflicto armado por municipio 1974-1984.** Los datos del IEPRI de 1974-1982 citados por Sánchez y Chacón (2005) y las bases de 1985 en adelante de la Fundación Social, el DNP y la Presidencia no tienen enlace público; es el hueco más grande de `territorio` para el periodo. El Observatorio de Memoria y Conflicto del CNMH (F12A) dice cubrir desde 1958, pero no se verificó su descarga. El Registro Único de Víctimas que lista F06 (`datos.gov.co`, 9qih-4vkc) no trae año del hecho: sus columnas son fecha de corte, hecho, municipio y conteos, y su descripción remite a la página de la Unidad para años anteriores, de modo que no sirve para series 1985-1990 sin otra descarga.
- **Violencia homicida anterior a 1979 por municipio, y 1970-1978 nacional.** Solo hay años sueltos de la OMS (1968-1977, sin 1970 leído) y nada municipal.
- **Elecciones 1958-1990.** No se vio ninguna base abierta: la Registraduría devuelve un desafío de Cloudflare y el catálogo del CEDE no lista electoral anterior a 1993. El archivo de CLEA devolvió 403. Sin votos no se pueden calibrar partidos ni coaliciones del periodo. Lo que sí hay son los indicadores de V-Dem y Freedom House (de expertos).
- **Microdatos de censos 1973 y 1985.** Solo por IPUMS, con geografía gruesa; el DANE dice «Data Access Not Available». Tampoco hay NBI por municipio de 1985 confirmado.
- **Encuestas de hogares 1970-1990 e ingresos.** No se encontró Encuesta Nacional de Hogares de los setenta ni de los ochenta en el ANDA; las bases del CEDE (1963-1984) están en un SharePoint con inicio de sesión. El Banco Mundial da el Gini solo en 5 años de 1980 a 1992; la serie de Londoño (1995) no tiene copia digital localizada. Sin distribución del ingreso (L6 del diagnóstico) no se calibra pobreza.
- **Finanzas territoriales 1970-1990** (situado fiscal, cesión del IVA de 1983 y 1986, ingresos municipales y departamentales) y **ejecución del gasto y contratación**: no se encontró ninguna serie abierta. El PIB departamental sí existe, el presupuesto departamental y municipal anterior a 1990 no.
- **Narcotráfico y economía ilegal 1970-1990:** no se encontró serie de hectáreas de coca, marihuana o cocaína anterior a 1999 (SIMCI) ni enlace al PIB de enclave ilícito de antes de 2000 (el DANE publica metodología 2000-2010 y cifras recientes). El Documento CEDE 2766 (Díaz y Sánchez, 2004, cultivos ilícitos y conflicto) y el 20088 («repercusiones económicas e institucionales del tráfico de drogas», 2000) aparecen en IDEAS pero no se catalogaron.
- **Normas del marco de juego** (Acto Legislativo 1 de 1968, leyes 14 de 1983 y 12 de 1986, elección popular de alcaldes de 1986, estados de sitio): se intentó la base de la Secretaría del Senado y devolvió errores o 404; el SUIN-Juriscol y la Función Pública respondieron 200 pero no se navegaron. No hay fuente de normas verificada para la sección de estructura.
- **Sindicatos, huelgas y gremios 1970-1990:** el sitio de la Escuela Nacional Sindical no respondió; solo hay la Base de Luchas Sociales del CINEP (consulta en línea) y el libro de Archila (2003, pendiente).
- **Estudios con parámetros del periodo:** los PDF de Uniandes sí se obtienen con un navegador real y los diez del CEDE de este catálogo se leyeron (ver la verificación); los del Banco de la República (Rincón y otros, Junguito y Rincón, GRECO, Montenegro y Posada) siguen cerrados: curl recibe una página de Radware y el navegador (probado con el Borrador 4), un inicio de sesión de DSpace. No se buscaron paquetes de replicación de estos estudios. Hallada, sin catalogar: Cubides, Olaya y Ortiz (1998), «La violencia y el municipio colombiano 1980-1997», Universidad Nacional, Colección CES, citada por Sánchez y Núñez (2001).
- **Series del Banco de la República (IPC, tasa de cambio, agregados, balanza de pagos):** el portal devuelve el desafío anti-bots; el Banco Mundial sustituye la inflación (desde 1960) pero no la tasa de cambio ni los agregados.
- **Choques de terceros y movimientos sociales** del agregado del 5-dic: no se buscó ayuda de EE. UU. (USAID, certificación), Venezuela, FMI ni difusión de tecnologías (celular, internet) anteriores a 1990; WebFetch recibió 403 en foreignassistance.gov. Terremoto de Popayán (1983) y avalancha de Armero (1985): no se verificó ninguna fuente (EM-DAT pide cuenta; no se probó DesInventar).
- **Anuarios del DANE** (Anuario General de Estadística): no se buscaron.

## 6. Advertencias de calidad

- **Subregistro y fuente única.** Los homicidios del DANE y de la OMS son la misma estadística vital de 1984 a 1991 (12.101 en 1985; en 1988 difieren 69), pero no en 1979 ni en 1981, donde la OMS tiene muchos más (8.378 y 10.079 frente a 5.342 y 8.576). La serie policial es mayor. No hay forma de verificar cuál es más cercana a la realidad con las fuentes de aquí.
- **Cortes de base.** Cuentas nacionales: base 1975 (1965-1995), 1994 (1990-2005), 2000, 2005 y 2015. Hay que empalmar y declarar el método. La retropolación departamental 1980-2025 base 2015 no es una medición de la época.
- **Retroproyecciones.** La población municipal 1985-1994 se proyectó con censos posteriores; IPUMS estima subconteo de 8,8 % en 1985. Las tasas municipales pequeñas (municipios de menos de 50.000 habitantes) son muy ruidosas.
- **Fuentes de segunda mano.** Los valores de Montenegro y Posada, GRECO, Junguito y Rincón, Rincón y otros, Rubio, Ojeda y Montes y Echeverry salen del resumen de IDEAS, no del texto (el PDF del Banco de la República no abre). Los de Sánchez y Chacón, Sánchez y Núñez, Rubio (2002), Chacón, Ricciulli, Vélez, Gaviria, Fergusson y Sánchez y Espinosa se comprobaron con el texto y las tablas del PDF. Los coeficientes de las tablas son los impresos; varios cuadros no dicen si son efectos marginales.
- **Atribución.** Los Documentos CEDE 20090, 20092 y 20096 aparecen en IDEAS con «infocede» como autor; en el PDF, 20090 (documento 2000-04) y 20096 (2001-02) son de Fabio Sánchez Torres y Jairo Núñez Méndez, y 20092 (2000-08) es una tesis de pregrado de María Alejandra Vélez. El Documento 2824 (2005-11) es de Fabio Sánchez y Silvia Espinosa (IDEAS lista solo a Sánchez).
- **Evaluaciones de expertos.** V-Dem, Freedom House y Polity miden juicios, no hechos; en V-Dem el índice de corrupción casi no varía (0,485 en 1958-1975) por falta de información.
- **El sitio nocheyniebla.org** publicó el 16-oct-2026 un aviso de que un atacante creó un administrador en su WordPress. Usar su plataforma `base.nocheyniebla.org`, y revisar cualquier archivo descargado del dominio principal.
- **Nombres de archivo con fecha.** Los enlaces de la Federación de Cafeteros y del Pink Sheet cambian con cada actualización; la ruta estable es la página.
- **Protesta por visibilidad.** La base de luchas sociales del CINEP registra lo que la prensa cubre.

## 7. Cruces con los catálogos de otros agentes

Entradas ya catalogadas que sirven para 1970-1990 y que no se repiten aquí:
- F13 (parámetros): `f13-dube-vargas-2013-commodities-conflicto` (café y petróleo sobre violencia; contraste con 1979-1991), `f13-agjr-2015-capacidad-estatal-red` (el paquete trae variables municipales con instrumentos de 1843 y 1918 y ataques desde 1988), `f13-ars-2013-monopolio-violencia-votos`, `f13-riascos-vargas-2011-violencia-crecimiento`, `f13-kugler-kugler-2009-parafiscales-manufactura` (parafiscales), `f13-cardenas-2007-reversal-of-fortune`.
- F06 (tierra): `cede-panel-municipal` (1993-2023, sin confirmar variables previas a 1993), `offstein-2005-gini-tierra-municipal-cede`, `pachon-2021-distribucion-propiedad-rural-siglo-xxi` (serie de Gini de tierra desde 1970), `uariv-ruv-cifras-victimas-por-hechos-municipal` (sin año del hecho; ver sección 5), `albertus-kaplan-2013-land-reform-counterinsurgency`, `ley-160-1994-reforma-agraria`.
- F09 (medios): `vdem-v16-libertad-de-expresion-medios` (V-Dem de medios desde 1970), `freedom-house-fotp-1980-2017` (libertad de prensa), `cnmh-la-palabra-y-el-silencio-2015` (periodistas, desde 1977), `cpj-periodistas-asesinados-colombia`, `gdelt-project` (desde 1979).
- F11 (opinión y tendencias): `ipums-international-colombia` (ficha general de IPUMS; esta nota agrega las dos muestras del periodo), `dane-estadisticas-vitales` (página general; esta nota agrega los microdatos 1979-1991), `barro-lee-escolaridad` (1950-2015), `un-wpp-2024`, `wdi-colombia-tendencias`, `wvs-evs-trend-1981-2022` (Colombia aparece desde la oleada de 1998, según F11: no hay opinión de masas anterior en esa base).
- F12A (alianzas armadas): `cnmh-observatorio-memoria-y-conflicto` (1958 en adelante, sin verificar la descarga), `cnmh-basta-ya-informe-general-2013`, `cev-proceso-8000-narcotrafico-y-congreso` (desde 1978), `hrw-colombias-killer-networks-1996` (desde 1982), `corte-constitucional-c-572-1997-convivir`, `ucdp-colombia-conflicto-y-eventos` (eventos desde 1989; esta nota agrega el conjunto por díada desde 1964).

## Verificación

Verificador: «verif-F16», 5-dic-2026. Descargas y scripts en `trabajo-local/fuentes/verif-F16/` (nada dentro del repo).

**Método.** (1) Las 111 URL del catálogo y de las notas se probaron con `curl -sIL` y, si falló, con un GET de rango (códigos y tipos de contenido en `verificado.como` de cada entrada). (2) Se bajaron de nuevo y se leyeron los archivos de las fuentes de datos (DANE, FNC, Banco Mundial, OMS, PWT, Maddison, V-Dem, Freedom House, Polity5, UCDP, COW, NOAA) y se recalcularon las cifras del catálogo. (3) Los PDF de Uniandes se obtuvieron con un navegador real (curl y WebFetch reciben una página de bot) y se leyeron por texto y, para las tablas, como imagen. (4) Los del Banco de la República no abrieron: curl recibe Radware y el navegador (probado con el Borrador 4) redirige a un inicio de sesión de DSpace. (5) La cuota de búsquedas web seguía agotada: no se verificó nada por búsqueda.

**Hallazgos principales.**
- Las cifras de las fuentes de datos se reproducen casi todas (DANE, FNC, Pink Sheet, WDI, PWT, Maddison, V-Dem, Freedom House, ONI).
- DANE: los homicidios de 1979 y 1981 son incompletos (la OMS trae 8.378 y 10.079). El catálogo decía que ambas series coinciden año a año: solo de 1984 a 1991 (salvo 1988).
- NBI.xls solo trae 1993; el censo de 1973 no es una muestra del 10 %; el interno mensual del café empieza en enero de 1944; el Gini del Banco Mundial tiene tres datos antes de 1990; COW tiene 8 guerras de Colombia y no 7.
- Estudios: cinco con periodo o autoría mal puestos (Sánchez y Núñez 2001, Rubio 2002, Ricciulli 2020, Vélez 2000 y Sánchez y Espinosa 2005) y 10 PDF del CEDE leídos, con coeficientes agregados al catálogo. Los valores de los estudios del Banco de la República siguen siendo del resumen.
- Polity5, el libro de códigos de UCDP y el NBI de 2005 se leyeron por primera vez; el Documento CEDE 2000-08 trae una serie de hombres y frentes de FARC y ELN 1964-1998.
- Sin alianzas: este catálogo no tiene base de alianzas. Las entradas con módulo `alianzas` (V-Dem, UCDP, SIVeL, Sánchez y Chacón, Chacón, Vélez y Registraduría) no atribuyen delitos a personas; en SIVeL no se consultaron casos.
- Columna vertebral: `guzman-et-al-2006-indice-la-violencia` queda como no encontrada y no entra en ninguna calibración; GRECO y Junguito-Rincón siguen en la vertebral como «solo ficha»; el NBI de 1985, la Registraduría y las series del Banco de la República siguen pendientes.
- Estados finales: 30 accesibles, 22 solo página, 1 requiere registro, 10 pendientes y 1 no encontrada.

| fuente | estado | cómo | nota |
|---|---|---|---|
| `f16-dane-eevv-defunciones-1979-1991` | accesible | Se bajaron los 13 zip y se recontó todo. | Todas las cifras coinciden. La OMS tiene más homicidios en 1979 y 1981 (8.378 y 10.079): el DANE de esos años está incompleto. Licencia: no reproducir los microdatos. |
| `f16-dane-proyecciones-poblacion-municipal-1985-1994` | accesible | Se bajó el xlsx y se cruzó con los homicidios. | 11.220 filas «Total»; Medellín 1.450.177 y 1.604.309; tasas de Medellín 121 y 365. |
| `f16-dane-proyecciones-poblacion-nacional-1950-2017` | accesible | Se bajó y leyó el archivo por área, sexo y edad. | La población de 1970 es 22,8 millones, no 20,8 como en WDI: hasta 9 % de diferencia entre fuentes. |
| `f16-dane-cuentas-nacionales-base-1975-1965-1995` | accesible | Zip con 47 xls; se abrieron 3. | Tienen gasto por finalidad y objeto económico y administraciones públicas desde 1970. La población de las cuentas es 35,5 millones en 1990. |
| `f16-dane-pib-departamental-retropolado-1980-2025` | accesible | Se leyó el Cuadro 1. | 2.072 (1980), Bogotá 23,8 % y Antioquia 16,6 % coinciden; con la serie de la época Bogotá es 21,1 %. |
| `f16-dane-pib-departamental-base-1975-1980-1995` | accesible | Se leyó el xls de PIB total; los 4 hermanos dan 200. | Serie contemporánea: total 1.555.025 millones en 1980; Bogotá 21,1 % y Antioquia 16,0 %. |
| `f16-dane-nbi-1985-1993-2005` | accesible | Se leyeron NBI.xls y el xls de 2005. | CORREGIDO: NBI.xls solo trae el censo de 1993; el de 2005 está en otro archivo; el de 1985 no está por municipio. |
| `f16-dane-anda-censo-1985` | solo_pagina | Se leyó la ficha y get-microdata. | «Data Access Not Available»; muestra cocensal del 10 %; documentación de 94 páginas. |
| `f16-dane-anda-censo-1973` | solo_pagina | Se leyó la ficha y get-microdata. | CORREGIDO: censo de enumeración completa (28 millones de registros) con muestra de avance del 4 %, no del 10 %. |
| `f16-ipums-colombia-censos-1973-1985` | requiere_registro | Se leyó la ficha de muestras. | Tamaños y subconteos coinciden; la extracción exige cuenta. Hay también muestras de 1964, 1993 y 2005. |
| `f16-fnc-precios-area-produccion-cafe` | accesible | Se bajó el xlsx y se leyeron las hojas. | Los 10 valores anuales coinciden. CORREGIDO: el interno mensual empieza en enero de 1944, no en diciembre de 1943. |
| `f16-fnc-exportaciones-cafe-1958` | accesible | Se bajó el xlsx y se leyeron las hojas 1 y 2. | 826 meses de enero de 1958 a octubre de 2026, como dice el catálogo. |
| `f16-bm-pink-sheet-commodities-1960-2026` | accesible | Se bajó el xlsx anual. | Café y petróleo coinciden. El anual termina en 2025. |
| `f16-wdi-colombia-estructura-1960-1995` | accesible | Se consultó la API (12 indicadores). | Todo coincide. CORREGIDO: el Gini tiene 3 datos antes de 1990 (1980, 1988 y 1989), no uno. |
| `f16-maddison-project-2023-colombia` | accesible | Se bajó el xlsx. | Las cifras coinciden. |
| `f16-pwt-110-colombia-1950-2023` | accesible | Se bajó el xlsx. | labsh, hc y emp coinciden; las 35 variables existen. |
| `f16-oms-mortalidad-colombia-1968-1996` | accesible | Se bajaron los dos zip y se leyó Colombia (2130). | Los años y cifras coinciden; A148 es homicidio (confirmado con EE. UU. 1970). CORREGIDO: no coincide con el DANE en 1979, 1981 y 1988. |
| `f16-freedom-house-fiw-1973-2024` | accesible | Se bajó el xlsx y se leyó Colombia. | Las calificaciones y fechas coinciden. |
| `f16-vdem-v16-indices-institucionales-colombia` | accesible | Se bajó el zip y se leyó el csv. | Los valores coinciden en los 5 parámetros. |
| `f16-polity5-1800-2018` | accesible | Se bajó y leyó el xls. | Antes sin leer: polity2 de Colombia es 7, 8 y 9; no registra el deterioro de 1988-1990. |
| `f16-ucdp-prio-conflicto-armado-1946-2024` | accesible | Se bajaron el zip y el libro de códigos. | Intensidad coincide y los umbrales quedan confirmados. CORREGIDO: años de los actores (M-19 y EPL). |
| `f16-cow-intrastate-war-v4-1` | accesible | Se bajó el csv. | CORREGIDO: son 8 guerras de Colombia, no 7. Las dos citadas coinciden. |
| `f16-noaa-oni-enso-1950-2026` | accesible | Se bajó oni.ascii.txt y se recalcularon los episodios. | Los 12 episodios de 1970-1992 y sus picos coinciden. |
| `f16-cinep-luchas-sociales-1975-2019` | solo_pagina | Se abrieron los tableros de 1975-1990. | CORREGIDO: solo hay gráficos agregados por periodo (3.015, 2.382 y 2.418 luchas); no hay eventos ni descarga. |
| `f16-cinep-banco-datos-ddhh-sivel` | solo_pagina | Se leyeron la página del SIG, SIVeL y base.nocheyniebla.org. | La plataforma cubre desde 2000 (48.187 casos); lo anterior se pide por correo. El aviso del WordPress es real. «Nace en 1988» sin verificar. |
| `f16-cinep-archivo-prensa-1979-datapaz` | solo_pagina | Se leyó la página del SIG. | Archivo de prensa por solicitud; Datapaz bajo suscripción. |
| `f16-cede-bases-historicas-1963-1984` | solo_pagina | Se leyó el catálogo del CEDE. | Fechas y ciudades coinciden; los censos son restringidos y las descargas piden inicio de sesión. |
| `f16-harvard-atlas-comercio-sitc-1962` | solo_pagina | Se leyó la página de descargas. | SITC Rev. 2 desde 1962 confirmado; el DOI de Dataverse da 202 (anti-bots). |
| `f16-greco-desempeno-macroeconomico-series-1905-1997` | solo_pagina | Se leyó la ficha de IDEAS. | CORREGIDO: la ficha sí trae resumen; las series no se vieron. PDF de BanRep cerrado. |
| `f16-greco-crecimiento-economico-siglo-xx-aspectos-globales` | solo_pagina | Se leyó la ficha de IDEAS. | El 2,3 % anual coincide con el resumen. PDF cerrado. |
| `f16-greco-exportaciones-no-tradicionales` | solo_pagina | Se leyó la ficha de IDEAS. | La ficha no tiene resumen; el período sigue sin verificar. |
| `f16-urrutia-posada-comercio-exterior-siglo-xx` | solo_pagina | Se leyó la ficha de IDEAS. | El resumen existe pero no da variables ni cifras. |
| `f16-junguito-rincon-politica-fiscal-siglo-xx` | solo_pagina | Se leyó la ficha de IDEAS. | 5 %, 14 % y 54 % del PIB coinciden con el resumen. PDF cerrado. |
| `f16-rincon-berthel-gomez-balance-fiscal-estructural-1980-2002` | solo_pagina | Se leyó la ficha de IDEAS. | 0,1 % a 0,4 % del PIB coincide. Las elasticidades no están en el resumen. |
| `f16-rubio-ojeda-montes-deuda-externa-1970-2002` | solo_pagina | Se leyó la ficha de IDEAS. | AGREGADO: 5,6 puntos de deuda por punto de crecimiento y umbral de 27,1 puntos del PIB. |
| `f16-echeverry-inflacion-moderada-1970-1991` | solo_pagina | Se leyó la ficha de IDEAS y se recalculó con WDI. | Inflación de 16 % a 34 % en 1975-1990 coincide (33,8 % en 1977). |
| `f16-martinez-anatomia-ciclos-economicos-1970-2007` | solo_pagina | Se leyó la ficha de IDEAS. | Cuatro ciclos completos desde 1970; sin fechas en el resumen. |
| `f16-montenegro-posada-criminalidad-en-colombia` | solo_pagina | Se leyó la ficha de IDEAS y la del repositorio de BanRep. | 77,5; 36, 48 y 80; Brasil, México, Venezuela y EE. UU. coinciden. PDF cerrado. |
| `f16-kalmanovitz-instituciones-colombianas-siglo-xx` | solo_pagina | Se leyó la ficha de IDEAS. | Resumen prestado de otra versión. |
| `f16-kalmanovitz-lopez-agricultura-1950-2000` | solo_pagina | Se leyó la ficha de IDEAS. | CORREGIDO: el resumen es un texto prestado sobre 1946-1957; el contenido del Borrador no está confirmado. |
| `f16-ramirez-tellez-educacion-siglo-xx` | solo_pagina | Se leyó la ficha de IDEAS. | AGREGADO: expansión educativa rápida hasta mediados de los setenta, freno hasta comienzos de los ochenta. |
| `f16-avella-financiamiento-externo-siglo-xx` | solo_pagina | Se leyó la ficha de IDEAS. | El resumen es general, sin cifras. |
| `f16-posada-tamayo-transicion-economia-urbana` | solo_pagina | Se leyó la ficha de IDEAS. | CORREGIDO: es un modelo de Lucas (U invertida); el título completo agrega «desde la perspectiva de Lucas». |
| `f16-sanchez-chacon-conflicto-estado-descentralizacion-1974-2002` | accesible | Se leyó el PDF completo con navegador; tablas como imagen. | Mecanismo y fuentes confirmados; AGREGADOS los coeficientes de los Cuadros 2 y 3; 91 municipios con actividad en 1974-1978. |
| `f16-sanchez-nunez-determinantes-crimen-violento` | accesible | Se leyó el PDF completo con navegador. | CORREGIDO: las regresiones son de 1991-1998, no de 1950-2000. Autores confirmados. AGREGADA la persistencia (0,64 a 0,76). |
| `f16-cede-farc-eln-expansion-territorial` | accesible | Se leyó el PDF completo con navegador. | CORREGIDO: autora María Alejandra Vélez (tesis, documento 2000-08). AGREGADA la serie de hombres y frentes de FARC y ELN 1964-1998. |
| `f16-rubio-conflicto-finanzas-publicas-municipales` | accesible | Se leyó el PDF completo con navegador. | CORREGIDO: datos de 1987-1998 (guerrilla) y 1990-1998 (homicidios), no 1985-2000. |
| `f16-sanchez-nunez-geografia-desarrollo-municipal` | accesible | Se leyó el PDF completo con navegador. | Porcentajes coinciden; período 1973-1995 confirmado; autores confirmados. |
| `f16-chacon-dinamica-determinantes-la-violencia` | accesible | Se leyó el PDF completo con navegador; tablas como imagen. | Más de 190.000 muertes coincide. AGREGADOS: 755 municipios (199 y 183 violentos) y los coeficientes de difusión. |
| `f16-fergusson-ibanez-riano-la-violencia-educacion` | accesible | Se leyó el PDF completo con navegador. | Resumen coincide; sin coeficientes extraídos. |
| `f16-ricciulli-costo-fiscal-conflicto-la-violencia` | accesible | Se leyó el PDF con navegador; Tabla 3 como imagen. | -10,3 % es el coeficiente -0,103 (EE 0,052) y -2,8 puntos está en p. 16. CORREGIDO: datos de 1940-1953 y 1957-1964, no 1946-1970. |
| `f16-gaviria-cambio-social-segunda-mitad-siglo-xx` | accesible | Se leyó el PDF completo con navegador. | Resumen coincide. |
| `f16-sanchez-impuestos-reformas-tributarias-1980-2003` | accesible | Se leyó el PDF completo con navegador. | Las ocho reformas coinciden. AGREGADAS las elasticidades (renta 1,42; IVA 1,31). CORREGIDO: autores Sánchez y Espinosa. |
| `f16-comision-estudios-violencia-1987-informe` | pendiente | Solo bibliografía. | Existe (citada en Sánchez y Núñez 2001); editorial corregida a COLCIENCIAS y Universidad Nacional; sin copia digital. |
| `f16-archila-2003-protestas-1958-1990` | pendiente | Solo cita en la página del CINEP. | El CINEP lo cita como 2008 y «1958-1999»; sin copia digital. |
| `f16-ocampo-1987-historia-economica-de-colombia` | pendiente | Sin evidencia nueva. | Búsqueda agotada; sin copia digital. |
| `f16-urrutia-arrubla-1970-compendio-estadisticas-historicas` | pendiente | Sin evidencia nueva. | Búsqueda agotada; sin copia digital. |
| `f16-londono-1995-distribucion-ingreso-siglo-xx` | pendiente | Solo bibliografía. | Existe (citada en Gaviria 2010); sin copia digital. |
| `f16-rubio-1999-crimen-e-impunidad` | pendiente | Sin evidencia nueva. | No aparece en la bibliografía de Rubio (2002); sin copia digital. |
| `f16-greco-2002-libro-crecimiento` | pendiente | Sin evidencia nueva. | Sin copia digital; el repositorio de BanRep está cerrado. |
| `f16-kalmanovitz-lopez-2006-libro-agricultura` | pendiente | Solo bibliografía de otro texto. | Gaviria cita un capítulo de 2007 de los mismos autores; el libro de 2006 sigue sin confirmar. |
| `f16-guzman-et-al-2006-indice-la-violencia` | no_encontrado | Se leyó la ficha de Chávez y las bibliografías de Chacón y Ricciulli. | No existe en línea como base: es el libro de 1962 (edición de 1980 en Chacón). Retirada de cualquier uso de calibración. |
| `f16-registraduria-resultados-electorales-1958-1990` | pendiente | curl a la portada y a una ruta histórica. | 403 de Cloudflare; el contenido no se vio. |
| `f16-banrep-series-estadisticas-historicas` | pendiente | curl al portal y a suameca. | Radware; suameca pide inicio de sesión; el contenido no se vio. |
