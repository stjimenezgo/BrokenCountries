# H5 · Hueco: la serie de ayuda de EE. UU. a Colombia, 1970-1999 (y hasta 2026)

> Etiqueta «hueco-5» · 5-dic-2026 · rama contrafactuales-pnd · Catálogo: `datos/catalogo/H5.json` (9 fichas) · Confianza general: alta en las cifras de la serie (reconciliadas entre dos archivos y con CRS), media en la agrupación militar, policial y económica (juicio del agente)

Módulo: externo y territorio (M1 choque semiendógeno; M4 coeficiente de la ayuda y patrón reservado 24). El hueco venía de `docs/FUENTES-MOTOR.md` (línea 1210), que daba la serie de 1970-1999 por faltante y la mandaba a derecho de petición, y de la ficha `foreignassistance-gov-datos` (F18), que quedó en «solo página».

Convención de etiquetas: **[T]** cifra leída en el archivo o en el texto; **[P]** cálculo propio sobre lo descargado; **[?]** pendiente.

## 1. Qué se encontró

**El hueco se cierra. No hace falta derecho de petición.** La serie anual 1946-2026 existe, es abierta y sirve con curl desde una copia pública en S3; el portal oficial la publica con los mismos archivos.

- **Por qué la ficha anterior decía «solo página».** ForeignAssistance.gov está detrás de un desafío de Cloudflare («Just a moment…»): curl y WebFetch reciben 403 en la raíz, en `/data` y en `/static/*`. Con un navegador real, la página `/data` lista los archivos como enlaces a `https://foreignassistance.gov/static/…` y declara «Data last updated on: 12/2/2026». La aplicación no era una caja vacía: la protección anti-robots impedía verla [T].
- **Dos rutas de descarga, que son la misma publicación.** (a) Portal, solo con navegador: `/static/us_foreign_aid_country.csv` (Last-Modified 3-dic-2026). (b) Copia en S3 de DevTech, el contratista del portal, que sirve con curl: `https://s3.amazonaws.com/files.explorer.devtechlab.com/us_foreign_aid_country.csv` (2.423.934 bytes; Last-Modified 2-sep-2026). Las filas de Colombia de 1946 a 2000 son idénticas en las dos copias (suma de obligaciones 4.041.087.312 USD corrientes y 16.063.384.452 constantes) y de 2001 a 2023 difieren en menos de 0,001 % [P].
- **Antes de 2001 sí hay lo militar frente a lo económico, pero no donde se esperaba.** El archivo por país (`country.csv`) solo trae obligaciones y desembolsos. La división por cuenta de 1946-2000 (FMF, MAP, IMET, INCLE, Defensa antidrogas, Exceso de Artículos de Defensa, PL-480, USAID, Cuerpo de Paz…) está en el archivo completo `complete.csv`, que incorpora el Greenbook («Unknown - Historical Greenbook», cuentas «INACTIVE - …»). Pesa 3,75 GB, así que se leyó en flujo (curl hacia un script, sin guardarlo) y solo se conservó el agregado de Colombia: 38.414 filas de 3.990.705 [T].
- **Cuidado con el campo «objetivo».** `Foreign Assistance Objective Name` (Económico o Militar) clasifica el INCLE y los antinarcóticos policiales como «Economic». Todo el INCLE de Colombia antes de 2001 (incluidos 205,9 millones en 1999 y 894,4 en 2000, que contienen 1.011,7 millones de «INCLE Country Program (Supplemental)») viene marcado «Economic»; con ese campo, el grueso de Plan Colombia quedaría como ayuda económica. Por eso la agrupación de la sección 3 es por cuenta.
- **El Greenbook original ya no está.** `explorer.usaid.gov` no resuelve (error de DNS) desde curl y WebFetch; tampoco `explorer.devtechlab.com` ni `data.usaid.gov`. Lo que queda es lo que alimenta ForeignAssistance.gov.

## 2. La columna vertebral (seis fuentes)

| # | Fuente (id del catálogo) | Uso | Qué trae |
|---|---|---|---|
| 1 | `h5-foreignassistance-country-csv` | entrada, calibración, validación | Obligaciones 1946-2026 y desembolsos 2001-2026 de EE. UU. a Colombia, en dólares corrientes y de 2025. 55 años con obligaciones antes de 2001 |
| 2 | `h5-foreignassistance-complete-csv` | calibración, estructura | La misma serie por cuenta y actividad desde 1946: lo militar, lo policial-antinarcótico y lo económico antes de 2001 |
| 3 | `h5-foreignassistance-funding-csv` | entrada, calibración | 2001-2026 por agencia y cuenta (FMF, IMET, INCLE, Programas Antidrogas Andinos, Defensa antidrogas, ESF…), con obligaciones, desembolsos y «asignado» |
| 4 | `h5-foreignassistance-presupuesto-csv` | entrada | Solicitud del presidente (2008-2024) y asignación del Congreso (2006-2023): la señal suave frente a las obligaciones |
| 5 | `h5-serie-derivada-ayuda-colombia-por-grupo` | entrada, calibración, validación | La tabla de la sección 3 y la serie «militar más policial», comparable con la de Dube y Naidu |
| 6 | `h5-dube-naidu-2015-definicion-serie-ayuda` | parámetro, validación | Qué serie usaron los autores del patrón 24: militar y antinarcóticos del Greenbook, en logaritmo |

Complementos: `h5-foreignassistance-portal-descargas` (enlaces reales, FAQ y API), `h5-foreignassistance-diccionario-pdf` (sin leer) y `h5-usaid-explorer-greenbook` (inexistente hoy). Ya en el catálogo y útiles aquí: `crs-r48287-colombia-relaciones` (cuadro 1, FY2020-FY2025) y `mejia-restrepo-2008-plan-colombia`.

## 3. La serie, año por año

Obligaciones de EE. UU. a Colombia por año fiscal (octubre a septiembre; el año fiscal *t* empieza el 1-oct de *t*−1), en millones de USD corrientes, agrupadas por cuenta. «Militar» = FMF, MAP, IMET, Exceso de Artículos de Defensa, Defensa antidrogas (y operación y mantenimiento), NADR, no proliferación de Energía y otros subsidios militares. «Policial y antinarcótica» = INCLE y Programas Antidrogas Andinos. «Económica» = el resto (ESF, desarrollo, préstamos de USAID, PL-480, Cuerpo de Paz, ayuda humanitaria, Fundación Interamericana…). Desembolsos solo desde 2001. [P] sobre `complete.csv` y `country.csv`; 0 discrepancias de más de 0,1 % por año y tipo entre los dos archivos.

| Año fiscal | Militar | Policial y antinarcótica | Económica | Total obligaciones | Total en USD de 2025 | Total desembolsos |
|---|---|---|---|---|---|---|
| 1970 | 7,4 | 0,0 | 131,1 | 138,5 | 899,6 | — |
| 1971 | 6,7 | 0,0 | 97,7 | 104,4 | 645,1 | — |
| 1972 | 8,6 | 0,0 | 116,0 | 124,6 | 735,4 | — |
| 1973 | 10,5 | 0,0 | 96,6 | 107,1 | 605,7 | — |
| 1974 | 0,5 | 0,3 | 53,2 | 54,0 | 285,4 | — |
| 1975 | 0,7 | 0,6 | 27,9 | 29,2 | 139,5 | — |
| 1976 | 20,6 | 0,9 | 27,7 | 49,2 | 220,1 | — |
| 1976tq | 0,5 | 3,8 | 9,4 | 13,7 | 59,5 | — |
| 1977 | 0,7 | 0,1 | 9,0 | 9,7 | 40,7 | — |
| 1978 | 52,1 | 2,4 | 4,9 | 59,4 | 232,2 | — |
| 1979 | 13,0 | 3,9 | 5,0 | 21,8 | 78,7 | — |
| 1980 | 0,3 | 16,0 | 7,2 | 23,4 | 77,9 | — |
| 1981 | 0,2 | 3,6 | 2,1 | 6,0 | 18,2 | — |
| 1982 | 10,3 | 2,7 | 0,3 | 13,4 | 37,9 | — |
| 1983 | 0,6 | 3,5 | 0,4 | 4,5 | 12,3 | — |
| 1984 | 25,3 | 6,8 | 1,4 | 33,5 | 87,6 | — |
| 1985 | 0,8 | 10,7 | 0,6 | 12,1 | 30,6 | — |
| 1986 | 1,0 | 10,6 | 0,9 | 12,5 | 31,1 | — |
| 1987 | 1,4 | 11,6 | 0,4 | 13,4 | 32,4 | — |
| 1988 | 4,2 | 9,8 | 0,5 | 14,5 | 34,1 | — |
| 1989 | 60,5 | 10,0 | 1,1 | 71,5 | 161,5 | — |
| 1990 | 91,0 | 20,0 | 1,1 | 112,0 | 244,1 | — |
| 1991 | 54,6 | 20,0 | 1,0 | 75,6 | 158,9 | — |
| 1992 | 58,3 | 23,4 | 0,9 | 82,7 | 169,6 | — |
| 1993 | 30,6 | 25,0 | 25,9 | 81,5 | 163,4 | — |
| 1994 | 8,6 | 20,0 | 1,8 | 30,4 | 59,6 | — |
| 1995 | 11,0 | 16,0 | 1,5 | 28,5 | 54,8 | — |
| 1996 | 3,9 | 16,0 | 1,0 | 20,9 | 39,5 | — |
| 1997 | 69,5 | 33,5 | 1,9 | 104,8 | 194,2 | — |
| 1998 | 68,6 | 43,0 | 4,3 | 115,9 | 212,1 | — |
| 1999 | 110,0 | 205,9 | 9,6 | 325,5 | 588,3 | — |
| 2000 | 131,6 | 894,4 | 142,6 | 1168,6 | 2069,1 | — |
| 2001 | 194,6 | 48,0 | 21,7 | 264,3 | 456,9 | 275,6 |
| 2002 | 120,3 | 373,9 | 40,1 | 534,3 | 909,3 | 565,2 |
| 2003 | 196,5 | 467,2 | 22,5 | 686,2 | 1145,9 | 716,7 |
| 2004 | 283,0 | 333,8 | 12,0 | 628,7 | 1024,8 | 350,6 |
| 2005 | 262,0 | 422,7 | 14,4 | 699,1 | 1105,9 | 446,0 |
| 2006 | 239,2 | 968,0 | 15,2 | 1222,4 | 1872,8 | 704,4 |
| 2007 | 231,5 | 124,9 | 22,4 | 378,8 | 564,9 | 356,8 |
| 2008 | 175,6 | 436,2 | 103,6 | 715,4 | 1045,0 | 519,7 |
| 2009 | 193,1 | 432,4 | 238,0 | 863,5 | 1248,6 | 656,2 |
| 2010 | 192,7 | 403,1 | 198,6 | 794,5 | 1138,9 | 620,3 |
| 2011 | 166,4 | 46,9 | 183,1 | 396,4 | 557,0 | 767,9 |
| 2012 | 105,8 | 336,3 | 255,0 | 697,1 | 962,2 | 481,6 |
| 2013 | 98,5 | 6,2 | 148,5 | 253,2 | 343,3 | 456,1 |
| 2014 | 88,4 | 260,6 | 214,2 | 563,3 | 749,9 | 451,1 |
| 2015 | 77,9 | 568,0 | 194,1 | 840,0 | 1106,9 | 709,9 |
| 2016 | 110,4 | 3,9 | 208,4 | 322,6 | 421,8 | 417,0 |
| 2017 | 121,4 | 167,6 | 230,0 | 519,0 | 667,2 | 408,6 |
| 2018 | 105,2 | 155,3 | 267,9 | 528,4 | 664,5 | 445,2 |
| 2019 | 88,3 | 269,9 | 441,2 | 799,5 | 987,4 | 503,5 |
| 2020 | 102,7 | 268,7 | 456,9 | 828,3 | 1009,7 | 588,6 |
| 2021 | 84,4 | 183,7 | 512,0 | 780,1 | 919,7 | 755,0 |
| 2022 | 71,4 | 197,6 | 418,6 | 687,5 | 757,0 | 747,3 |
| 2023 | 67,9 | 205,2 | 470,2 | 743,4 | 782,3 | 709,0 |
| 2024 | 61,0 | 175,5 | 350,0 | 586,5 | 601,9 | 722,2 |
| 2025 | 57,5 | 98,4 | 234,5 | 390,4 | 390,4 | 493,3 |
| 2026 | -2,1 | 0,9 | 37,0 | 35,7 | 34,7 | 87,4 |

Antes de 1970, 1946-1959 suma 90 millones de USD corrientes y 1960-1969 suma 902 millones, casi todo económico (el pico es 1963 con 128 millones corrientes y 1.029 millones de 2025) [P]. En el año fiscal «1976tq» (trimestre de transición, julio a septiembre de 1976) hay 13,7 millones.

**Lectura por periodos [P]** (obligaciones acumuladas y composición por cuenta):

| Periodo | Total | Por año | Militar | Policial y antinarcótica | Económica |
|---|---|---|---|---|---|
| 1970-1979 | 698 | 70 | 17 % | 1 % | 82 % |
| 1980-1989 | 205 | 20 | 51 % | 42 % | 7 % |
| 1990-1999 | 978 | 98 | 52 % | 43 % | 5 % |
| 2000-2005 | 3.981 | 664 | 30 % | 64 % | 6 % |
| 2006-2012 | 5.068 | 724 | 26 % | 54 % | 20 % |
| 2013-2025 | 7.842 | 603 | 14 % | 33 % | 53 % |

**Saltos fechables para M1** (militar más policial-antinarcótica, obligaciones, millones corrientes) [P]:

| Año fiscal | Salto | Antes → después | Contexto (fuente ya en el catálogo) |
|---|---|---|---|
| 1989 | ×5,0 | 14,0 → 70,5 | Galán es asesinado el 18-ago-1989 y la cumbre de Cartagena es el 15-feb-1990 (F18); lo que causó el salto no se verificó [?] |
| 1997 | ×5,2 | 19,9 → 102,9 | Después de la descertificación de 1996 y la exención de interés nacional (F18, eventos de 1996-1997) |
| 1999 | ×2,8 | 111,6 → 315,9 | Anuncio de Plan Colombia (sep-1999, F18) |
| 2000 | ×3,2 | 315,9 → 1.026,0 | P.L. 106-246 del 13-jul-2000, cerca de 1.300 millones de USD el paquete (F18). Total FY2000: 1.168,6 millones corrientes, 2.069,1 millones de 2025: **el máximo de toda la serie 1946-2026** |
| 2002 | policial ×7,8 | 48,0 → 373,9 | Aparece la cuenta de Programas Antidrogas Andinos (19x1154, 2002-2025); en 2002 EE. UU. autoriza usar la ayuda antinarcóticos para contrainsurgencia (F18) |
| 2006 | máx. posterior | 1.207 (mil. + pol.) | Obligaciones muy por encima de los desembolsos (704 totales): es calendario de obligación, no gasto |
| 2013 y 2016 | mínimos | 253 y 323 totales | Las dos obligaciones totales más bajas entre 2002 y 2025; la ayuda económica sube desde 2019 |
| 2025 | caída | 390 | Cierre de USAID y recortes (F18); 2026 es parcial (35,7) |

**Dos señales sobre la calidad [P]:** (1) las obligaciones se desplazan entre años: en las cuentas policiales son 968 millones en 2006, 125 en 2007, 47 en 2011 y 336 en 2012, mientras que lo asignado cae de forma suave de 481 millones (2006) a 135 (2015-2016); (2) en 2001-2003 los desembolsos de las cuentas militares y policiales son idénticos a las obligaciones, sin dato propio de desembolso.

## 4. Cómo usar cada fuente

### M1 · choque semiendógeno de ayuda (`externo`)

- **Entrada.** `A_t` = ayuda militar más policial (serie 5), año fiscal convertido a año calendario con la regla que fije M1. La clase es semiendógena: Q2a no la separa, la reporta como canal de la política interna (arquitectura, secciones 2.3 y 2.7).
- **Evento.** El salto de Plan Colombia se fecha en el FY2000, con la escalera previa de 1989, 1997 y 1999. Como pulso: `A_t = ρ·A_{t−1} + ε_t`, con memoria (forma A de F18). F18 decía que no había estimación de ρ para ningún choque de tercero. Con esta serie sale una primera, exploratoria [P]: AR(1) de `ln A_t` con φ = 0,71 (e.e. 0,12; n = 35; 1990-2025, obligaciones), 0,80 con la serie mixta (obligaciones hasta 2000, desembolsos después) y 0,77 con 1993-2012 (n = 19); semivida de 2 a 3 años y desviación de los residuos en logaritmos de 0,57 a 0,78. La ayuda es muy irregular: ρ entra con intervalo ancho (regla 5 de la arquitectura).
- **Calibración y validación.** Que el modelo reproduzca el cambio de composición: de 5 % económica en 1990-1999 a 6 % en 2000-2005, a 53 % en 2013-2025 [P]. Es un patrón político, no un parámetro.

### M4 · coeficiente de la ayuda en la cadena y patrón 24 (`territorio`)

- **Covariable de las transiciones** (paso 2 de la dinámica de M4): `ln A_t` por la exposición municipal. La serie es nacional; el reparto territorial viene de las bases militares, como en Dube y Naidu (el efecto es el de la ayuda en municipios con base frente a los que no tienen). Su ventana, 1993-2012, está cubierta por toda la serie (sección 3).
- **Qué serie.** Dube y Naidu usan «las categorías combinadas militar y antinarcóticos» del Greenbook, en logaritmo, **en desembolsos** (PDF p. 18). La serie de ForeignAssistance.gov para 1988-2000 es de obligaciones. Propuesta: estimar con las tres versiones y reportar la sensibilidad: (i) obligaciones militar más policial; (ii) mixta (obligaciones hasta 2000, desembolsos después); (iii) asignado (2006-2023), la más suave.
- **Patrón reservado 24 (solo valida).** Con la serie, el patrón puede probarse: coeficiente de `ln A × base` positivo sobre los ataques paramilitares y sin efecto sobre los guerrilleros. Sin ella, el coeficiente de la ayuda quedaba sin la variable que debía medir.
- **No se reproduce el 92 %.** Dube y Naidu dicen que la ayuda creció «92 % por año en promedio» en 1988-2005 (PDF p. 19). La media aritmética de los cambios anuales de la serie militar más policial da **72 %** con obligaciones y **71 %** con la mixta (1989-2005) [P]. El orden de magnitud y el patrón (salto por tramos, no tendencia) son los mismos; la cifra de los autores no se puede reproducir con esta serie, y no se sabe si por el año base, por usar desembolsos del Greenbook o por la definición de la categoría. No debe usarse el 92 % como entrada de la serie.
- **Instrumento.** Dube y Naidu instrumentan con la ayuda militar de EE. UU. a países fuera de América Latina. El archivo completo trae los 248 países, la región y el campo «Military» desde 1946; falta un segundo pase de lectura para reconstruirlo. No se hizo: es la siguiente tarea natural de M4 [?].
- **Cruce con Plan Colombia.** Mejía y Restrepo dan 3.800 millones de USD «desembolsados» por EE. UU. en 2000-2005. El portal da 3.981,2 millones de **obligaciones** para FY2000-FY2005 y 2.354,2 millones de desembolsos para 2001-2005 (2000 sin dato) [P]. La cifra del estudio se parece a las obligaciones.

### Cruce independiente con CRS R48287 (cuadro 1, FY2020-FY2023) [P]

| Concepto | Asignado en `funding.csv` | CRS R48287 |
|---|---|---|
| INCLE | 180,0; 189,0; 189,0; 150,0 | 180,0; 189,0; 189,0; 150,0 (4 de 4) |
| FMF | 38,5; 38,5; 40,0; 38,5 | 45,5; 38,5; 40,0; 38,5 (3 de 4; FY2020 difiere en 7,0) |
| ESF | 146,3; 141,0; 141,0; 131,4 | 146,3; 154,1; 147,0; 144,0 (1 de 4) |
| Total | 451,7; 465,1; 484,4; 453,9 | 460,2; 478,2; 490,3; 453,1 |

## 5. Qué falta y límites

1. **Antes de 2001 no hay desembolsos.** El FAQ del portal lo dice: las obligaciones son la única medida para periodos que cruzan 2001. La discrepancia con Dube y Naidu (que hablan de desembolsos 1988-2005) queda abierta.
2. **La agrupación es un juicio.** INCLE y los programas andinos mezclan policía, justicia, erradicación y desarrollo alterno; no separan «contrainsurgencia» de «antinarcóticos». La nota no mide ayuda «para la guerra» sino por cuenta.
3. **Sin reparto municipal.** La serie es nacional. La ayuda por municipio sigue pendiente (GODAD y AidData AIMS, F18); en D&N el reparto es por presencia de bases.
4. **Revisiones.** El portal avisa que la ayuda alimentaria y militar se revisan con rezagos largos. La copia S3 (2-sep) y el portal (3-dic) ya difieren desde 2001 en milésimas.
5. **Copia local.** El S3 pertenece al contratista de un portal cuyo organismo (USAID) cerró en 2025; su estabilidad no está garantizada. Los archivos grandes no entran al repositorio. Hay que guardar el agregado de Colombia (330 KB) en `datos/`: está en `trabajo-local/fuentes/hueco-5/salida/col_agregado.csv`, con la lista de cuentas anteriores a 2001 en `col_pre2001_actividades.csv`.
6. **API no usable.** Las seis rutas `/data-api/*.json` que lista `/api-docs` dieron 404 desde el navegador; el diccionario de datos en PDF (130.534 bytes) existe pero no se pudo leer.
7. **No cubre** el gasto propio de Colombia en Plan Colombia (6.900 millones según Mejía y Restrepo), la ayuda de otros donantes ni la militar que no pasa por estas cuentas (por ejemplo, contratos de empresas privadas de seguridad).
8. **Año fiscal.** Para pasar a trimestres o a años calendario hay que fijar una regla: el FY2000 ya contiene los últimos tres meses de 1999.

## 6. Cómo se hizo

- Dos archivos descargados completos a la carpeta de descargas del agente (`country.csv` 2,4 MB; `funding.csv` 22,1 MB); el tercero (3,75 GB) leído en flujo con un script ubicado fuera de la carpeta, sin guardarlo. Los scripts corren con `python -I`.
- Se leyeron el DOM de `/data`, `/about` (metodología y FAQ) y `/api-docs` en un navegador (Playwright), porque curl y WebFetch reciben el desafío de Cloudflare.
- La clasificación por cuenta de Colombia se hizo sobre 66 cuentas de 2001-2026 y unas 20 históricas; el detalle está en `col_pre2001_actividades.csv`.
- WebSearch no se pudo usar (el límite del turno ya estaba agotado); el resto de las comprobaciones es directa.
- Muestras descargadas solo en `trabajo-local/fuentes/hueco-5/`; en el repositorio solo esta nota y el catálogo. No se hizo commit.

## Verificación

Autoverificación del agente «hueco-5» · 5-dic-2026 · descargas y script en `trabajo-local/` (`fuentes/hueco-5/` y `scripts/`). **Falta un verificador adversarial independiente**; lo siguiente es lo que este agente comprobó él mismo.

### 1. Enlaces

| URL | Resultado |
|---|---|
| `https://s3.amazonaws.com/files.explorer.devtechlab.com/us_foreign_aid_country.csv` | HEAD y GET 200, `text/csv`, 2.423.934 bytes, Last-Modified 2-sep-2026; descargado y leído |
| `…/us_foreign_aid_funding.csv` | GET 200, 22.130.561 bytes, Last-Modified 2-sep-2026; descargado y leído |
| `…/us_foreign_aid_complete.csv` | HEAD 200, 3.753.448.682 bytes, Last-Modified 2-sep-2026; rangos de 4 KB y de 300 KB en seis desplazamientos (206) y lectura completa en flujo |
| `https://foreignassistance.gov/`, `/data`, `/cd/colombia`, `/about` | curl y WebFetch: **403** (Cloudflare, también con user-agent de navegador). Desde navegador: `/` y `/data` abren (título «ForeignAssistance.gov - Data»); `/cd/colombia` **404** |
| `/static/us_foreign_aid_country.csv` (y `.xlsx`), `funding.csv`, `complete.csv`, `dac_sector.csv`, `usg_sector.csv`, `implementing.csv`, `us_foreign_budget_complete.csv`, `DataDictionary_ForeignAssistancegov.pdf` | solo desde navegador: HEAD 200, Last-Modified 3-dic-2026; GET leído de `country.csv` (2.427.098 caracteres) y de `us_foreign_budget_complete.csv` (34,7 millones; 63.032 líneas; 666 de Colombia) |
| `https://foreignassistance.gov/data-api/by-country.json` (y con parámetros) | **404** desde navegador; API no verificada |
| `https://explorer.usaid.gov/`, `explorer.devtechlab.com`, `data.usaid.gov` | sin respuesta (DNS); WebFetch: `ENOTFOUND explorer.usaid.gov` |
| `https://www.nber.org/system/files/working_papers/w20213/w20213.pdf` | GET 200, 513.018 bytes; leído con pdftotext |
| Listado del cubo S3 y nombres de archivo hermanos adivinados (`greenbook`, `sector`, `category`…) | 403: no hay más archivos públicos que los tres |

### 2. Muestras de las fuentes clave

- **`country.csv`:** 22.882 filas, 249 países, años 1946-2026 más «1976tq» (98 filas); Colombia 143 filas: 82 de obligaciones (1946-2026), 26 de desembolsos (2001-2026), 18 «Appropriated and Planned» (2006-2023) y 17 «President's Budget Requests» (2008-2024). **Las cinco cifras del encargo se confirman:** 1970 = 138,481 millones; 1980 = 23,415; 1990 = 112,050; 1999 = 325,518; 2000 = 1.168,630 (el encargo redondea a 1.170).
- **`funding.csv`:** 143.296 filas, 248 países, 2001-2026; Colombia 1.530 filas, 21 agencias y 66 cuentas con obligaciones. Los totales anuales de Colombia coinciden con los de `country.csv`.
- **`complete.csv`:** 3.990.705 filas, 56 columnas, 248 países; 38.414 de Colombia. El agregado por año y tipo coincide con `country.csv`: **0 discrepancias de más de 0,1 %** entre 1946 y 2026.
- **Portal vs. copia S3:** igualdad exacta para 1946-2000 en Colombia (4.041.087.312 corrientes; 16.063.384.452 constantes; 55 años), y diferencia de menos de 0,001 % de 2001 a 2023 (obligaciones 14.745.824.205 en el portal frente a 14.745.810.481 en S3). 2024: 586.477.824 (portal) frente a 586.471.267 (S3).
- **Dólares constantes** = 2025 (FAQ del portal; confirmado: en 2025 la cifra constante es igual a la corriente).
- **Dube y Naidu (NBER 20213):** definición de la serie en la p. 18 del PDF, `ln` de la ayuda en la p. 14 y los «92 % por año» en la p. 19; leídos con pdftotext.

### 3. Cifras contrastadas con una segunda fuente

- **CRS R48287** (cuadro 1, FY2020-FY2023): INCLE coincide 4 de 4; FMF 3 de 4; ESF 1 de 4; total dentro de 2 % (cuadro de la sección 4). FY2023: 453,9 aquí frente a 453,1 en CRS.
- **Plan Colombia:** el paquete de «cerca de 1.300 millones» (audiencia del Congreso, en F18) es coherente con las obligaciones de FY2000 (1.168,6); las obligaciones de 2000-2005 (3.981) están a 5 % de los 3.800 que dan Mejía y Restrepo.
- **Dube y Naidu:** el 92 % anual **no** se reproduce (71-72 %); queda anotado como discrepancia, no como error de ninguna de las dos partes.

### 4. Hecho no contrastado

- Nada en este hueco se contrastó con el Greenbook en papel ni con OCDE/CAD; la reconciliación es entre archivos del mismo portal y con CRS.
- El diccionario PDF no se leyó; los nombres de columnas salen de las cabeceras reales.
- El contexto de cada salto (cumbre de Cartagena, descertificación, P.L. 106-246) viene de las notas F18 y no se releyó en su fuente.
- La agrupación por cuenta es un juicio del agente; un verificador debería probar otra regla y ver cuánto se mueven las proporciones de la sección 3.

### 5. Estado del JSON

`datos/catalogo/H5.json`: 9 fichas, todas con los 19 campos del formato, `cobertura.desde` y `hasta` como números. Estados: 7 accesibles (una de ellas calculada por el agente), 1 pendiente (diccionario PDF) y 1 no encontrada (explorer.usaid.gov). La ficha `foreignassistance-gov-datos` de F18 queda sustituida por `h5-foreignassistance-portal-descargas` y `h5-foreignassistance-country-csv`; este agente no editó F18.json.
