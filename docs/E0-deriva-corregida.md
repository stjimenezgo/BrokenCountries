# E0 · Deriva del zoom con el juego de parámetros aparte

> 9-dic-2026 · Rama `contrafactuales-pnd` · Etapa E0, compuerta 4 (sección 4.4 de `docs/ARQUITECTURA-MOTOR.md`), con la corrección que pide M9 («Calibración», pasos 1, 2, 3 y 5). Sigue a `docs/E0-deriva-zoom.md`, que midió la deriva **sin** corregir. El juego aparte entra por `createWorld({ seed, anclas, parametros })`, el enganche 1 de Steven: `src/` no se toca y `node tools/regresion.js` sigue dando «Sin regresión». Se reproduce con `node tools/juego_aparte.js` (unos 11 minutos) y `node tools/juego_aparte.js --escalera` (unos 3 minutos más); el juego base, el cribado de Morris y su ruido, con `--base`, `--morris` y `--ruido` (sección 9). Las cifras completas están en `datos/deriva_corregida.json`, las series de mercado en `datos/mercado_externo.json` y las pruebas en `motores/pruebas/juego_aparte.prueba.js` (`node tools/pruebas.js juego`: 14 pruebas y 14 mutantes).

## Lo que dice

- **La compuerta 4 no pasa con la deriva corregida, con ninguno de los dos juegos.** Con 1.000 semillas y el mercado de la historia:
  - **Juego base**, el de la prueba de estrés desde el 9-dic: los datos del paso 1 con el riesgo de Steven (sección 7).
    - 2010 cae en default en **21,3 %** (IC de 95 %: 18,8 a 23,8) y no pasa por 3,8 puntos.
    - 2014 en **0,8 %** y pasa.
    - 2026 en **99,9 %**, con el primer default en la mediana del trimestre **15** (11 sin corregir).
    - Desde el arranque por defecto, 13,2 % (37 % sin corregir).
  - **Juego completo**, con el riesgo calibrado del paso 2 y el g_M del paso 3:
    - 2010 en **33,2 %** (30,3 a 36,1) y no pasa;
    - 2014 en **3,5 %** (2,4 a 4,6) y pasa, pero solo gracias al crecimiento que hunde el desempleo (escalera, sección 5);
    - 2026 en **99,8 %**, también con la mediana en el trimestre **15**.
- **Los datos solos (paso 1) bajan mucho la deriva.** Fijar por dato la fuerza laboral, el tope del spread y la media de la tasa lleva 2010 de 59 % a 33 % y 2014 de 18 % a 3 % (escalera, sección 5). Lo que más pesa es la fuerza laboral. La de Steven crece 2,6 % al año, el doble de la población; con la de los datos, la economía ya no se queda sin empleo. En una exploración de 200 semillas, la fuerza laboral sola baja 2010 de 59 % a 47 % y 2014 de 18 % a 4,5 %; la media de la tasa, a 52 % y 7,5 %; y el tope del spread, a 56,5 % y 10,5 %.
- **El riesgo calibrado con el EMBIG real empuja hacia el default, no lo frena.** El bloque de deuda forzado ajusta el EMBIG de 1998-2014 con c_0 = −2,32 y c_r = −8,5, con un error de 103 pb. Con los valores de Steven (−4,3 y 10) el error es de 317 pb: su motor da un tercio del EMBIG de esos años. El c_0 calibrado queda fuera del rango previo de M9 (−5 a −3,5).
- **El bloque calibrado no valida fuera de muestra.**
  - En 2015-2021 y 2021-2025 da 599 y 817 pb, frente a 225 y 338 del EMBIG.
  - Califica a Colombia en CCC y CC cuando la nota real era BBB y BB+.
  - Tampoco lo arreglan los pesos de la deuda y el déficit en las esquinas de su rango, ni un término del VIX emulado (sección 3).
  - Con los valores de Steven pasa al revés: valida bien en 2015-2025 (113 pb de error y notas parecidas a las reales) y falla en 1998-2014.
  - **Ningún juego de los probados ajusta las dos ventanas.** Es el patrón «nivel del spread fuera de la calibración» de M9, y falla.
- **El mercado de prestamistas importa tanto como el riesgo.** En el bloque, la crisis de 1998-2003 atrae hedge funds y fondos buitre que se quedan. El zoom arrancaba siempre con los 17 prestamistas fijos de `initDebt`. Con el mercado que deja la historia, 2010 baja de 74 % a 33 % y 2014 de 27 % a 3,5 %. Es lo coherente con la calibración, que se hizo con ese mercado.
- **g_A no sirve y el desempleo queda como patrón fallido.** Multiplicar por 2,5 la deriva de productividad sube el PIB constante unas décimas: en el motor de Steven el PIB lo manda el tamaño del mercado.
  - g_M se calibró para que el PIB constante crezca 2,85 % al año antes del default. Quedó en **0,0092**, fuera del rango previo de M9 (0,005 a 0,0075).
  - Con ese g_M el desempleo cae 3,5 y 4,7 puntos en diez años (2010 y 2014).
  - La regla de M9 para este caso es fijar g_M con el PIB y publicar la tendencia del desempleo como patrón fallido.
- **Morris: la fecha del primer default en 2026 la mandan los pesos de la deuda y del déficit (sección 6).** Son supuestos de Steven sin evidencia. Recorrer su rango adelanta el primer default 8,2 y 5,7 trimestres; c_0 lo mueve 4,5.
  - La compuerta de 2010 la mueve sobre todo c_0: 33 puntos de un extremo a otro de su rango.
  - c_v no mueve nada mientras la política no cambie, y g_A no mueve el PIB.
  - **El default de 2014, con 1.000 semillas por punto (10-dic, tercera corrida):** lo mueven con claridad c_0 (5,1 puntos), g_M (4,1), c_b, c_r, μ_r y c_a. La compuerta de 2014 pasa en 296 de los 300 puntos; los 4 que no pasan tienen c_0 en −3,5, el borde alto de su rango.
- **Morris contra los criterios de calibración (sección 6, segunda corrida): la regla 4.5 se cumple, pero el bloque no llega a los datos.**
  - c_0, c_r y g_M mueven los 14 criterios; el tope es 4 libres.
  - Dentro de los rangos de M9, ningún punto llega a los picos del VIX (268 a 303 pb; como mucho 61), a la pendiente frente al VIX (12,9; como mucho 7,0) ni a los niveles de 2000-2014.
  - Falta el término del VIX del enganche 2, no otro libre.
- **Qué quiere decir.** El zoom no entra a Q6 ni a Q7, que ya era la regla si la compuerta fallaba. Queda como prueba de estrés desde 2026, leída en el trimestre del primer default con diferencias pareadas (decisión D1). Lo nuevo es que su lado de deuda no valida con los datos de Colombia. El nivel absoluto del spread y la fecha del default no son confiables. Solo la diferencia pareada entre dos corridas con las mismas semillas puede servir, y con calidad baja.

## 1. Qué se hizo

| Paso de M9 | Qué | Valor | De dónde | Papel |
|---|---|---|---|---|
| 1 | g_LF, crecimiento de la fuerza laboral | 0,003 por trimestre | población, 1,20 % al año en 2011-2024 (`wdi-colombia-api`); el de Steven, 0,0065, es el doble | ancla por dato (proxy) |
| 1 | Tope del spread | 1.076 pb | máximo del EMBIG diario de 1998-2014, el 24-sep-2002 (`h7-bcrp-embig-colombia-diario-pd04715xd`); el de Steven es 4.000 | ancla por dato |
| 1 | Media de la tasa mundial | 3,77 % | Tesoro a 5 años, 1990-2026 (`h7-fred-gs5-gs10-rendimiento-tesoro-mensual`); la de Steven es 4 % | entrada (de M1) |
| 2 | c_0, intercepto del riesgo | **−2,317** | bloque forzado contra el EMBIG trimestral de 1998-2014 (sección 2) | libre |
| 2 | c_r, peso de la tasa de EE. UU. | **−8,46** | ídem; el perfil es plano entre −10 y 0 (de 107 a 111 pb): los datos lo identifican poco | libre |
| 3 | g_M, crecimiento del mercado | **0,00923** por trimestre | PIB constante de 2,85 % al año antes del default, desde 2010 y 2014 (sección 4) | libre |
| — | g_A, escala de la productividad | 1 (la de Steven) | no se libera: a 2,5 veces mueve el PIB constante unas décimas (sección 4) | — |
| — | c_V, peso del VIX | sin término | `commonZ` no lo tiene: es el enganche 2. Se emuló solo como sensibilidad (sección 3) | — |
| — | Prima de la deuda en pesos, procesos de precio y tasa | los de Steven | la prima necesita la inflación esperada de M2; ρ y σ no están en `parametros` (enganche 2) | pendiente |

**Las tres decisiones de método de esta corrida.** Ninguna agrega un parámetro.
- **El mercado de la historia.** El zoom arranca con los prestamistas que dejó el bloque forzado, corrido desde 1998 hasta el año del ancla con la misma semilla. Es lo único que se cambia después de `createWorld`: `w.lenders`, que `createWorld` no usa para calibrar nada. Con el mercado de `initDebt` se mide de contraste.
- **El crecimiento antes del default.** g_M se calibra con el PIB constante hasta el último año completo antes del primer default. Si no, el ajuste compensaría con más crecimiento la recesión que trae el propio default.
- **g_M sin 2026.** Desde 2026 todas las semillas quiebran temprano: su «crecimiento antes del default» es el de la crisis, 1,5 %, no el de la tendencia. Con 2026 adentro, g_M se iba al tope de la búsqueda.

## 2. Paso 2: el bloque de deuda forzado

Es el mercado de deuda de Steven (`src/debt.js`, sin cambios) alimentado trimestre a trimestre con lo observado. Se fuerzan los fundamentales y se dejan libres los prestamistas y la nota:

| Fundamental | Serie | Cómo |
|---|---|---|
| Deuda/PIB | `gnc_deuda_bruta_pib_compuesta` | saldo de fin de año, interpolado entre fines de año |
| Déficit | −`gnc_balance_global_pib_compuesta` | flujo del año, constante dentro del año; es también la necesidad de financiamiento del trimestre |
| Inflación | `inflacion_ipc_dic_dic` | fin de año, interpolada |
| Aprobación | `ead_aprobacion_presidencial_anual` | media del año. La serie termina en 2021 y de 2022 en adelante se arrastra la de 2021 (30,5 %), solo en la validación |
| Tasa mundial | Tesoro a 5 años, promedio del trimestre | `datos/mercado_externo.json` |
| Petróleo | Brent real anual del Pink Sheet (`f16-bm-pink-sheet-commodities-1960-2026`) | relativo a su media de 1998-2014, así el término del precio vale 0 en promedio, como en el zoom |
| Reglas, reputación, prenda | 0 | Colombia no ha caído en default |
| Prestamistas y nota | libres | entran y salen con `lenderDynamics` y la semilla; la nota la saca el motor de su riesgo (`ratingFromP`) |

- **Calibración.** c_0 y c_r minimizan el error cuadrático medio entre el spread medio del bloque (40 semillas, 8 trimestres de calentamiento) y el EMBIG trimestral de 1998T1 a 2014T4 (68 trimestres). Primero una malla (c_0 de −5,5 a −1,5 cada 0,25; c_r en −30, −20, −10, −5, 0, 5, 10 y 20) y después Nelder-Mead desde el mejor punto.
- **Diagnóstico.** Con 200 semillas.
- **Validación.** El mismo bloque sigue hasta 2025T4 y se miran sus tramos de 2015-2025, cuyo EMBIG no entró a la calibración.

| Tramo | Trimestres | EMBIG (pb) | Calibrado (pb) | Steven (pb) |
|---|---|---|---|---|
| 1998T1-1999T2 (crisis, con grado de inversión de la época) | 6 | 515 | 628 | 151 |
| 2000T2-2011T1 (sin grado de inversión) | 44 | 390 | 373 | 90 |
| 2011T3-2014T4 (con grado de inversión) | 14 | 162 | 136 | 20 |
| Error cuadrático medio, 1998-2014 | 68 | | **103** | 317 |
| 2015T1-2021T1, validación (BBB) | 25 | 225 | **599** | 114 |
| 2021T3-2025T4, validación (BB+ y BB) | 18 | 338 | **817** | 309 |
| Error cuadrático medio, 2015-2025 | 44 | | **480** | 113 |

**La nota que pone el motor**, en porcentaje de los trimestres del tramo (200 semillas):

| Tramo (nota real) | Calibrado | Steven |
|---|---|---|
| 2000T2-2011T1 (BB+) | CCC 41, B 39, BB− 20 | BBB 45, BB+ 43, A− 11 |
| 2011T3-2014T4 (BBB) | BB− 100 | A− 100 |
| 2015T1-2021T1 (BBB) | CCC 56, B 24, CC 20 | BBB 48, BB+ 36, BB− 16 |
| 2021T3-2025T4 (BB+ y BB) | CC 89, CCC 11 | BB− 100 |

- **Calibrado.** Acierta el nivel de 1998-2014, pero para eso pone el riesgo tan alto que el motor rebaja la nota a B, CCC o CC. Con esas notas, los mandatos de los fondos globales los sacan del mercado y el spread salta.
- **En 2015-2025 el bloque calibrado no se sostiene.** La deuda pasa de 45 % a 65 % del PIB y el déficit llega a 7,8 %. El spread medio de las semillas llega al tope en 2020 y 2021, y en 7,1 % de los trimestres por semilla de 1998-2025 el mercado no cubre la necesidad. Es decir, el motor anuncia una crisis que no pasó.
- **Steven.** Acierta la nota y el nivel reciente, pero no la década de 1998-2008.

## 3. Sensibilidad del paso 2: ¿lo arregla otra cosa?

c_0 y c_r se recalibraron en cada variante, con la misma malla y el mismo Nelder-Mead. Errores en pb, con 200 semillas:

| Variante | c_0 | c_r | Error 1998-2014 | Error 2015-2025 | 2015-2021 / 2021-2025 (EMBIG 225 / 338) |
|---|---|---|---|---|---|
| Juego calibrado (c_b 3,5; c_d 12) | −2,32 | −8,5 | 103 | 480 | 599 / 817 |
| c_b 1,75 (deuda, −50 %) | −2,56 | −11,7 | 112 | 420 | 594 / 661 |
| c_d 6 (déficit, −50 %) | −2,35 | −6,3 | 100 | 451 | 593 / 767 |
| c_b 1,75 y c_d 6 | −2,57 | −9,1 | 108 | 375 | 575 / 627 |
| VIX emulado, c_V 0,02 | −2,42 | −4,8 | 98 | 434 | 511 / 762 |
| VIX emulado, c_V 0,04 | −2,48 | −2,1 | 111 | 391 | 444 / 690 |
| VIX emulado, c_V 0,06 | −2,72 | 5,9 | 141 | 330 | 346 / 593 |
| VIX emulado, c_V 0,08 | −2,96 | 16,2 | 175 | 260 | 244 / 496 |
| VIX emulado, c_V 0,105 | −3,02 | 21,6 | 200 | 254 | 208 / 447 |
| Steven (c_0 −4,3; c_r 10), sin recalibrar | −4,3 | 10 | 317 | 113 | 114 / 309 |

- **Pesos de la deuda y el déficit.** Bajarlos a la mitad mejora poco la validación: con los dos al mínimo, 2015-2021 sigue en unos 575 pb.
- **El VIX.** Se emula por `d.reputation`, que entra sumando en `commonZ` y en el bloque vale 0: c_V · (VIX − 21,4, la media de 1998-2014). Con c_V bajo no cambia nada. Con c_V alto, el rango de M9 de 0,016 a 0,105, mejora fuera de muestra a costa de dentro.
- **Lo que queda.** Ninguna variante baja de unos 200 pb de error en las dos ventanas a la vez. El problema no es un coeficiente: es la forma del mercado. El spread depende del riesgo, de la nota que el motor saca de él y de cuántos prestamistas hay. Para que el EMBIG de 1998-2014 y el de 2015-2025 salgan con las mismas reglas habría que tocar esa forma (`ratingFromP`, los mandatos o la entrada de prestamistas), y eso es de Steven.

## 4. Paso 3: crecimiento y desempleo

El PIB a precios constantes (M9.36) valora las cantidades de cada empresa a los precios del arranque de su mercado, más el valor agregado público. Se calcula fuera de `src/`, con el estado del mundo después de cada `step`.
- **Identidad en el arranque.** Coincide exacto con el PIB del modelo.
- **Empresas 10 % más productivas.** Sube 7,6 % frente a 1,8 % del PIB a precios del modelo. La exploración del 5-dic publicó 10,5 % y 1,6 %, sin decir cómo se midió.

**La búsqueda.** Bisección de g_M entre 0,005 y 0,0095, ocho pasos, con 200 semillas por ancla. Lo que se iguala es el promedio de 2010 y 2014 del crecimiento mediano del PIB constante antes del default, a la meta de 2,85 % al año.
- **Por qué 2,85 %.** Es el centro de la banda de 2,7 % a 3 % que M9 le atribuye a M2. M2 todavía no existe.
- **Contraste con lo observado.** 2011-2019 creció 3,61 % al año, y 2015-2019 más 2022-2025 creció 2,69 %, sin la pandemia (`pib_crec_dane_empalmado`).
- **Resultado:** g_M = 0,00923, o 3,75 % al año de tamaño de mercado.

| Ancla (mercado de la historia, 1.000 semillas) | PIB constante antes del default | Cambio del desempleo en el mismo tramo |
|---|---|---|
| 2010 | 2,54 % al año | −3,5 puntos |
| 2014 | 3,16 % al año | −4,7 puntos |
| 2026 | 1,48 % al año (crisis) | 0,0 puntos |

- **El desempleo cae 3,5 a 4,7 puntos en diez años en 2010 y 2014.** Es el patrón fallido que M9 anticipa: con la productividad de Steven no hay g_M que dé a la vez el PIB de M2 y un desempleo sin tendencia.
- **g_A no lo arregla.** Con el paso 1 y g_M de 0,005 a 0,008, multiplicar g_A por 1,5, 2 o 2,5 movió el PIB constante 0,3 a 0,4 puntos, y el desempleo casi igual. Es una exploración de 200 semillas en el scratchpad de esta sesión, no está en el JSON. En el modelo, la producción la limita el tamaño del mercado (Cournot con demanda lineal y M fijo por g_M): más productividad baja precios y sube márgenes, pero vende casi lo mismo. Por eso g_A no se libera, y el pedido a Steven de liberarla ya no hace falta.

## 5. Paso 5: la compuerta

**Con el juego completo**, 1.000 semillas desde 1000, 40 trimestres, A1 apagado y sin regla fiscal. z_anc se despeja de nuevo para cada mercado, con 100 semillas desde 1, y el primer trimestre cae en el EMBIG del año.

| Ancla | Mercado | z_anc | Con default | p̂ | IC de 95 %, Wald | Límite superior (Wald / Wilson / CP) | ¿Pasa? | Primer default p10 / mediana / p90 |
|---|---|---|---|---|---|---|---|---|
| 2010 | historia | −0,349 | 332 | 33,2 % | 30,3 a 36,1 | 36,1 / 36,2 / 36,2 | **No** | 33 / 41 / 41 |
| 2014 | historia | −0,284 | 35 | 3,5 % | 2,4 a 4,6 | 4,6 / 4,8 / 4,8 | **Sí** | 41 / 41 / 41 |
| 2026 | historia | −0,784 | 998 | 99,8 % | 99,5 a 100 | 100 / 99,9 / 100 | **No** | 11 / 15 / 19 |
| 2010 | `initDebt` | −1,110 | 740 | 74,0 % | 71,3 a 76,7 | 76,7 / 76,6 / 76,7 | No | 20 / 31 / 41 |
| 2014 | `initDebt` | −1,085 | 272 | 27,2 % | 24,4 a 30,0 | 30,0 / 30,0 / 30,1 | No | 31 / 41 / 41 |
| 2026 | `initDebt` | −2,346 | 1.000 | 100 % | 100 a 100 | 100 / 100 / 100 | No | 7 / 8 / 12 |
| Arranque por defecto | `initDebt` | — | 632 | 63,2 % | 60,2 a 66,2 | 66,2 | No | 3 / 11 / 41 |

**Con el juego base**, el de la prueba de estrés: los datos del paso 1 con el riesgo de Steven (c_0 −4,3, c_r 10 y su g_M). Mismas semillas y mismo método. Las últimas dos columnas son el crecimiento del PIB constante antes del default y el cambio del desempleo en diez años (mediana de las semillas).

| Ancla | Mercado | z_anc | Con default | p̂ | IC de 95 %, Wald | Límite superior (Wald / Wilson / CP) | ¿Pasa? | Primer default p10 / mediana / p90 | PIB / desempleo |
|---|---|---|---|---|---|---|---|---|---|
| 2010 | historia | 0,984 | 213 | 21,3 % | 18,8 a 23,8 | 23,8 / 23,9 / 24,0 | **No** | 34 / 41 / 41 | 2,05 % / −1,7 |
| 2014 | historia | 1,075 | 8 | 0,8 % | 0,2 a 1,4 | 1,4 / 1,6 / 1,6 | **Sí** | 41 / 41 / 41 | 2,42 % / −2,7 |
| 2026 | historia | 0,114 | 999 | 99,9 % | 99,7 a 100 | 100 / 100 / 100 | **No** | 11 / 15 / 21 | 0,88 % / +0,5 |
| 2010 | `initDebt` | 0,843 | 309 | 30,9 % | 28,0 a 33,8 | 33,8 / 33,8 / 33,9 | No | 31 / 41 / 41 | 1,89 % / −1,2 |
| 2014 | `initDebt` | 0,860 | 38 | 3,8 % | 2,6 a 5,0 | 5,0 / 5,2 / 5,2 | Sí | 41 / 41 / 41 | 2,32 % / −2,4 |
| 2026 | `initDebt` | −0,352 | 999 | 99,9 % | 99,7 a 100 | 100 / 100 / 100 | No | 9 / 13 / 19 | 0,02 % / +1,0 |
| Arranque por defecto | `initDebt` | — | 132 | 13,2 % | 11,1 a 15,3 | 15,3 | Sí | 38 / 41 / 41 | — |

- **z_anc cambia de signo.** Con el riesgo de Steven el motor da menos spread que el EMBIG, y z_anc lo sube al del ancla (en el juego completo pasaba lo contrario). Como z_anc decae, el spread vuelve después al nivel bajo de Steven.
- **El mercado de la historia baja 2010 de 30,9 % a 21,3 %.** Es menos que con el riesgo calibrado (de 74 % a 33 %): con el riesgo de Steven el bloque da spreads más bajos en 1998-2003 y llegan menos hedge funds. En 2010, con las semillas 1000 a 1099, la historia deja en promedio 21,6 prestamistas (2,6 hedge funds y ningún buitre) con el juego base, y 31,3 (13,4 hedge funds y 5,5 buitres) con el completo; `initDebt` trae 17.
- **El arranque por defecto pasa la compuerta (13,2 %, con límite de 15,3 %).** Es el arranque sin ancla de Steven, no el de un año de Colombia.

**Escalera: qué mueve cada paso.** 400 semillas por ancla (las primeras 400 de las 1.000), con z_anc despejado en cada peldaño. Porcentaje de default a 40 trimestres; entre paréntesis, la mediana del primer default.

| Peldaño | 2010 | 2014 | 2026 | PIB constante antes del default, 2010 / 2014 | Cambio del desempleo, 2010 / 2014 |
|---|---|---|---|---|---|
| A. Steven, sin juego aparte | 59,3 % (37) | 18,0 % (41) | 100 % (10) | 0,68 / 1,90 % | +4,9 / +3,4 puntos |
| B. + paso 1: fuerza laboral, tope del spread y media de la tasa | 32,5 % (41) | 3,3 % (41) | 99,8 % (13) | 1,92 / 2,33 % | −1,3 / −2,3 |
| C. + paso 2: c_0 y c_r, con el mercado de `initDebt` | 89,0 % (24) | 53,3 % (39) | 100 % (7) | 0,36 / 1,33 % | +1,5 / +0,5 |
| D. + paso 2, con el mercado de la historia | 72,8 % (34) | 15,3 % (41) | 100 % (13) | 1,00 / 1,81 % | +1,1 / −1,0 |
| E. + paso 3: g_M, el juego completo | 34,0 % (41) | 3,5 % (41) | 100 % (14) | 2,56 / 3,14 % | −3,4 / −4,7 |

Lo que cada peldaño dice (con 400 semillas el error de muestreo de cada celda es de unos 2,5 puntos):

- **B, los datos.** Bajan 27 puntos en 2010 y 15 en 2014, y retrasan tres trimestres la mediana del primer default de 2026 (de 10 a 13). Es la única corrección que no depende de una calibración.
- **C, el riesgo calibrado.** Con el mercado chico de `initDebt` lo deshace y algo más: 89 % y 53 %. El EMBIG real es mucho más alto que el que daba Steven, y el motor no lo aguanta.
- **D, el mercado de la historia.** Devuelve 16 y 38 puntos, porque con más prestamistas el mismo riesgo se financia más barato.
- **E, g_M.** Es el que lleva 2010 a 34 % y 2014 a 3,5 %. Es también el que hace caer el desempleo 3,4 y 4,7 puntos: **2014 pasa la compuerta gracias al patrón que falla**. Sin ese g_M (peldaño D), 2014 da 15,3 % con límite superior de 18,8 %; con 1.000 semillas quedaría en la raya.

## 6. Cribado de Morris

**Qué se hizo.** Cribado de Morris (1991) con la regla de M9 («Cribado y sensibilidad»): 13 parámetros del juego más un ficticio, 20 trayectorias, 4 niveles y salto Δ = 2/3.
- Son 300 puntos de 100 semillas cada uno, siempre las mismas (1000 a 1099), con el mercado de la historia.
- En cada punto z_anc se despeja otra vez, para que el arranque siga en el EMBIG del ancla.
- Los rangos son los de la tabla de parámetros de M9. μ_r, que no tiene alto en la tabla, va de 2,81 % a 3,77 % (las medias de 2000-2026 y de 1990-2026).
- Quedan fuera la prima en pesos (no tiene cifra hasta que M2 dé la inflación esperada) y c_V (necesita el enganche 2).
- Salidas: el default de 2010 y de 2014, la media del primer default en 2026 (una semilla sin default cuenta como el trimestre 41), y el crecimiento del PIB constante y el cambio del desempleo en 2010.

El efecto μ* de un parámetro es cuánto se mueve la salida al recorrer su rango completo, en promedio sobre las 20 trayectorias.

**El ruido.** Con las mismas semillas en todos los puntos, el ficticio da efecto exactamente 0. Eso prueba que cada punto es determinista y que el pareo funciona, pero no mide el ruido.
- Para medirlo se repitieron 10 pasos con otro bloque de semillas (5000 a 5099). Se dejaron fuera los parámetros inertes: el ficticio y c_v, cuyo efecto es exactamente 0 y bajaría la cifra sin medir nada.
- El ruido de un efecto, ε̂, es la desviación de la diferencia entre los dos bloques dividida por √2.
- Un efecto es **claro** si μ* pasa de 2ε̂, y **dudoso** si queda entre ε̂ y 2ε̂. Un parámetro sin efecto daría unas 0,8 ε̂.
- Con 10 pasos, ε̂ tiene un error de una quinta parte. Mide el ruido de medir con 100 semillas, no el de despejar z_anc, que se despeja siempre con las semillas 1 a 100.

El signo es el de μ: «+» quiere decir que subir el parámetro sube la salida.

| Salida | ε̂ | Claros (μ*) | Dudosos (μ*) |
|---|---|---|---|
| Default en 2010 (puntos) | 4,7 | c_0 +32,8 · g_M −16,9 · c_b +15,2 · c_a +12,5 · c_d +9,8 · μ_r +9,7 | fuerza laboral 8,2 · g_A 7,3 · c_r 6,2 |
| Default en 2014 (puntos) | 1,5 | c_0 +5,0 | g_M 3,0 · c_b 2,9 · c_r 2,5 · μ_r 2,4 · c_a 2,2 · g_A 2,0 · c_P 1,7 |
| Primer default en 2026 (trimestres) | 0,41 | c_b −8,2 · c_d −5,7 · c_0 −4,5 · g_M +2,0 · c_r +1,9 · μ_r −1,2 · c_π +1,0 | c_P 0,8 · tope del spread 0,7 · g_A 0,6 · c_a 0,4 |
| PIB constante en 2010 (puntos por año) | 0,30 | g_M +1,4 · c_0 −0,75 | μ_r 0,42 |
| Desempleo en 2010 (puntos) | 0,78 | g_M −3,9 · fuerza laboral +3,7 · c_0 +2,2 | μ_r 1,1 |

Lo que no sale en la tabla no se distingue del ruido.

**Lo que dice.**
- **La fecha del primer default en la prueba de estrés la mandan dos supuestos sin evidencia.**
  - c_b y c_d son los pesos de la deuda y del déficit en el riesgo. Son de Steven, con ±50 % «sin evidencia» en la tabla de M9.
  - Recorrer su rango adelanta el primer default 8,2 y 5,7 trimestres; c_0 lo mueve 4,5.
  - En los 300 puntos, la media del primer default va del trimestre 11,8 al 35,8.
  - c_b y c_d actúan casi en línea recta (σ es 0,42 y 0,54 veces μ*). c_0 interactúa más (0,84).
  - Que el nivel no es confiable ya lo decía la sección 5. Lo nuevo es de dónde viene esa incertidumbre.
  - La prueba de estrés lee diferencias pareadas (decisión D1). Lo que falta saber es si c_b y c_d cambian la diferencia entre una medida y el statu quo, y eso se criba cuando exista la primera medida.
- **La compuerta de 2010 la mueve sobre todo c_0.**
  - De un extremo a otro de su rango, el default de 2010 cambia 33 puntos, y el de 2014, 5.
  - Con c_0 = −5, el default de 2010 no pasa de 13 % en ninguno de los 70 puntos con ese nivel (con 100 semillas). Con −3,5, la media es 45 %.
  - Bajar c_0 para pasar la compuerta sería ajustar una perilla contra la compuerta, lo que prohíbe la regla 6 de la sección 4.5. Además, el EMBIG pide un c_0 de −2,32, que empeora la deriva (secciones 2 y 3).
- **g_A no mueve el PIB.** Su efecto en el crecimiento (0,26 puntos por año) no se distingue del ruido (0,30).
  - Confirma la sección 4: g_A no se puede calibrar con el PIB y no se libera.
  - g_M sí lo mueve (1,4) y es el que se calibra con el PIB.
- **c_v no hace nada en la prueba de estrés.** Su efecto es exactamente 0 en todas las salidas.
  - c_v multiplica la volatilidad de la política (`policyVolatility` en `src/model.js`): los cambios de impuestos y del salario mínimo en los últimos 12 trimestres. Sin medidas, esos cambios son 0.
  - Pesará cuando una medida cambie impuestos o salario, y ahí habrá que cribarlo.
- **El default de 2014 es raro y 100 semillas no alcanzan para cribarlo.**
  - Es un 2 % en promedio, y solo c_0 sale claro.
  - Cribarlo bien pide unas 1.000 semillas por punto. Se hizo el 10-dic (tercera corrida, al final de esta sección): 36 minutos con 6 hilos, porque basta el ancla de 2014.
- **El conteo de libres de la regla 4.5** sale de la segunda corrida, que viene a continuación.
- **Método.** Restar el μ* del ficticio, como pedía M10.36, no quita nada con semillas comunes. M10.36 se corrigió el 9-dic: el ficticio queda como prueba de determinismo y el ruido se mide repitiendo pasos con otras semillas.

**Segunda corrida: contra los criterios de calibración (9-dic).** Es el mismo diseño: 13 parámetros y el ficticio, 20 trayectorias, 4 niveles, Δ = 2/3, semillas 1000 a 1099 y el mercado de la historia. Lo que cambia son las salidas, que ahora son los 14 criterios con que se calibra:
- **El bloque de deuda forzado de 1998T1 a 2014T4, contra los ocho criterios del EMBIG:**
  - el nivel medio del spread en tres tramos;
  - las pendientes frente al VIX y frente a la tasa, de una sola regresión con los dos;
  - el salto del spread en el trimestre del pico del VIX de 1998, 2002 y 2008 (1998T3, 2002T3 y 2008T4).
- **El zoom, contra seis criterios:** el crecimiento del PIB constante y el cambio del desempleo en las tres anclas. En 2010 son las mismas corridas de la primera parte, y una prueba comprueba que salen iguales punto por punto.
- **El ruido** se midió igual que en la primera corrida: 10 pasos con las semillas 5000 a 5099, sin los inertes. En el bloque son inertes g_M, la fuerza laboral, g_A, c_v y el ficticio; en el zoom, c_v y el ficticio.

| Criterio | Observado | En los 300 puntos | ε̂ | Claros (μ*, con el signo de μ) | Dudosos |
|---|---|---|---|---|---|
| Nivel 1998T1-1999T2 (pb) | 515 | 29,5 a 705 | 1,26 | c_0 +253 · c_b −226 · c_π +141 · c_P +76,5 · c_r +55,5 · c_d +29,4 · c_a +14,4 · μ_r −11,5 | — |
| Nivel 2000T2-2011T1 (pb) | 390 | 27,2 a 238 | 0,31 | c_0 +134 · c_b −55,0 · c_π −15,4 · c_P +14,9 · c_r +7,44 · c_a +5,92 · μ_r −5,73 · c_d +3,73 | — |
| Nivel 2011T3-2014T4 (pb) | 162 | 5,24 a 102 | 0,10 | c_0 +37,7 · c_b −21,9 · c_P −13,8 · c_r −13,7 · c_d −8,47 · c_π −3,28 · μ_r +1,63 · c_a −0,83 | — |
| Pendiente frente al VIX (pb por punto) | 12,9 | 0,32 a 6,98 | 0,020 | c_0 +2,69 · c_b −1,92 · c_P +1,24 · c_π +0,98 · c_d +0,58 · c_a +0,42 · c_r +0,23 · μ_r −0,11 | — |
| Pendiente frente a la tasa (pb por punto) | 71,9 | 3,57 a 105 | 0,17 | c_0 +37,8 · c_b −26,6 · c_r +18,0 · c_P +13,7 · c_π +9,20 · c_a +6,52 · c_d +6,12 · μ_r −1,65 | — |
| Salto en el pico del VIX de 1998 (pb) | 268 | −69,2 a 37,8 | 0,53 | c_r −18,1 · c_π −12,0 · c_0 −9,25 · c_b +9,19 · c_P +4,97 · μ_r +3,64 · c_a −2,42 | c_d 1,01 |
| Salto en el pico del VIX de 2002 (pb) | 289 | −52,3 a 61,3 | 0,74 | c_r −40,9 · c_0 +20,7 · c_P +8,15 · c_b +8,05 · c_π −6,21 · c_d +2,73 · μ_r −2,14 | — |
| Salto en el pico del VIX de 2008 (pb) | 303 | −6,44 a 15,0 | 0,066 | c_r −6,49 · c_0 +3,04 · c_π +2,08 · c_b −1,96 · c_P −1,06 · c_d −0,86 · μ_r +0,15 | c_a 0,078 |

| Criterio | ε̂ | Claros (μ*, con el signo de μ) | Dudosos |
|---|---|---|---|
| PIB constante, ancla 2010 (puntos por año) | 0,30 | g_M +1,38 · c_0 −0,75 | μ_r 0,42 |
| Cambio del desempleo, ancla 2010 (puntos) | 0,78 | g_M −3,86 · fuerza laboral +3,73 · c_0 +2,22 | μ_r 1,07 |
| PIB constante, ancla 2014 (puntos por año) | 0,092 | g_M +1,03 · μ_r −0,31 · g_A +0,29 · c_0 −0,24 | c_r 0,13 · c_b 0,11 · c_d 0,11 |
| Cambio del desempleo, ancla 2014 (puntos) | 0,40 | g_M −3,01 · fuerza laboral +2,79 | μ_r 0,77 · c_0 0,70 · g_A 0,40 |
| PIB constante, ancla 2026 (puntos por año) | 0,37 | c_0 −0,86 · g_M +0,84 · c_b −0,84 · c_d −0,82 | g_A 0,69 · μ_r 0,66 |
| Cambio del desempleo, ancla 2026 (puntos) | 0,40 | g_M −1,08 · fuerza laboral +1,01 · c_0 +0,84 | c_d 0,74 · c_b 0,73 · μ_r 0,57 · c_r 0,43 · g_A 0,42 |

**El conteo de la regla 4.5.** Un libre «mueve» un criterio si su efecto es claro (μ* > 2ε̂).
- c_0 mueve 13 criterios, c_r mueve 8 y g_M mueve 6. Entre los tres mueven los 14.
- El tope es un libre por cada tres criterios: 14 / 3 da 4. Con 3 libres, **la regla se cumple**, y cada libre tiene sus tres criterios propios.
- La regla cuenta como uno dos criterios de la misma serie en años vecinos. Si los tres niveles del EMBIG, que son tramos seguidos, contaran como uno, quedarían 12 criterios, y el tope sigue siendo 4.
- **g_A** mueve un solo criterio, el PIB de 2014 (0,29 puntos por año, claro con un ruido de 0,09). En 2010 no se distingue del ruido. Con un solo criterio no se libera, y queda como decidió la sección 4. Con 1.000 semillas (tercera corrida) sigue igual: g_A mueve solo el PIB de 2014.

**Lo que dice.**
- **El bloque no llega a los datos dentro de los rangos de M9.** En ninguno de los 300 puntos llega:
  - a los saltos de los picos del VIX: 268 a 303 pb observados y, como mucho, 61;
  - a la pendiente frente al VIX: 12,9 pb por punto y, como mucho, 7,0;
  - a los niveles de 2000-2014: 390 y 162 pb, y como mucho 238 y 102. El paso 2 los alcanza solo sacando a c_0 de su rango (−2,32 frente a −5 a −3,5).
- **Lo que falta es el término del VIX en `commonZ` (enganche 2), no otro libre.** El libre que más mueve los picos es c_r, y de un extremo a otro de su rango los mueve 41 pb como mucho. Agregar una perilla para cerrar esa brecha lo prohíbe la regla 4.5.6: se reporta como fallo de estructura.
- **Sí llegan el nivel de 1998-1999 y la pendiente frente a la tasa.** El observado cae dentro de lo que recorren los 300 puntos.
- **Los pesos de Steven pesan tanto como los libres.** c_b, c_d, c_a, c_P y c_π son supuestos sin evidencia y mueven con claridad los ocho criterios del EMBIG. c_b mueve el nivel de 1998-1999 en 226 pb, casi lo mismo que c_0 y cuatro veces lo que mueve c_r. Lo que se calibre de c_0 y c_r depende de dónde queden esos pesos; esa incertidumbre se reporta y no se ajusta.
- **En el zoom, g_M es el que mueve el PIB y el desempleo en las tres anclas.** La fuerza laboral mueve el desempleo, pero sale del dato (paso 1). En 2026 los pesos de la deuda y del déficit mueven el PIB tanto como g_M, porque es la prueba de estrés y el default llega antes.

**Tercera corrida: el default de 2014 con 1.000 semillas por punto (10-dic).** Es el mismo diseño y son los mismos 300 puntos de la primera corrida (13 parámetros y el ficticio, 20 trayectorias, 4 niveles, Δ = 2/3, el mercado de la historia y z_anc despejado en cada punto). Cambian dos cosas:
- solo se corre el ancla de 2014, con las semillas 1000 a 1999;
- el ruido se mide con los mismos 10 pasos de la regla, con las semillas 5000 a 5999. El guion se niega a correr si los dos bloques de semillas se cruzan.

| Salida (ancla 2014) | ε̂ | Claros (μ*, con el signo de μ) | Dudosos |
|---|---|---|---|
| Default (puntos) | 0,59 | c_0 +5,1 · g_M −4,1 · c_b +3,1 · c_r +2,8 · μ_r +2,5 · c_a +1,8 | g_A 1,2 · c_d 1,1 · fuerza laboral 1,1 · tope del spread 0,9 · c_P 0,8 |
| PIB constante (puntos por año) | 0,041 | g_M +1,03 · g_A +0,40 · c_0 −0,28 · μ_r −0,26 | c_r 0,074 · c_d 0,042 |
| Cambio del desempleo (puntos) | 0,092 | g_M −3,00 · fuerza laboral +2,78 · c_0 +0,68 · μ_r +0,65 · c_r +0,23 | g_A 0,16 · c_d 0,11 |

**Lo que dice.**
- **Con 1.000 semillas, el ruido del default de 2014 baja de 1,5 a 0,59 puntos.** La razón (2,6) es cercana a √10 ≈ 3,2, dentro del error de una quinta parte que tiene ε̂ con 10 pasos.
- **Seis parámetros mueven el default de 2014 con claridad, no solo c_0.**
  - Los que con 100 semillas eran dudosos (g_M, c_b, c_r, μ_r y c_a) pasan a claros con un μ* parecido. Eran reales y el ruido los tapaba.
  - g_A y c_P bajan de 2,0 y 1,7 a 1,2 y 0,8: buena parte de su μ* con 100 semillas era ruido.
  - El orden se parece al de 2010 (c_0, g_M, c_b), con efectos de cuatro a seis veces menores. c_r pesa más en 2014 y c_d, menos.
- **La compuerta de 2014 pasa casi en todo el rango.**
  - En los 300 puntos, el default de 2014 va de 0 a 29,9 %, con media 2,5 %.
  - Pasa (límite superior de Wald por debajo de 20 %) en 296 puntos.
  - Los 4 que no pasan tienen c_0 = −3,5, el borde alto de su rango. Con c_0 = −3,5 la media es 7,9 %; con −4, 1,8 %; con −4,5 y −5, 0,2 % y 0.
  - El juego base usa el c_0 de Steven (−4,3), entre −4,5 y −4, donde ningún punto falla. Que 2014 pase depende de que c_0 no llegue al borde alto, no de los demás parámetros.
- **No cambia el conteo de la regla 4.5.**
  - Con los veredictos de 1.000 semillas en el PIB y el desempleo de 2014, c_0 mueve los 14 criterios, c_r mueve 9 (se suma el desempleo de 2014) y g_M mueve 6.
  - El tope sigue en 4 y se cumple con 3 libres.
  - g_A mueve solo el PIB de 2014 y no se libera.

## 7. Lo que esto cambia y lo que no

- **El juego base de la prueba de estrés es el de los datos con el riesgo de Steven (9-dic).**
  - La prueba de estrés arranca en 2026, y sus spreads son los de la ventana de validación (2015-2025). Ahí el riesgo de Steven acierta (113 pb de error y notas parecidas a las reales) y el calibrado no (480 pb, con notas CCC y CC).
  - El juego completo queda como sensibilidad. Con el mercado de la historia, los dos dan la misma mediana del primer default en 2026 (trimestre 15); el p10 y el p90 son 11 y 21 en el base y 11 y 19 en el completo.
  - El paso 1 es lo único que no depende de una calibración, y está en los dos.
- **No cambia ninguna regla de Steven.** `src/` está igual y la huella de regresión también. El juego aparte entra por `parametros`.
- **El zoom sigue fuera de Q6 y Q7.** Es lo que manda la arquitectura si la compuerta no pasa (sección 4.4, criterio 5). Desde 2026 queda como prueba de estrés leída en el primer default con diferencias pareadas, como ya decía la decisión D1.
- **Lo que sí cambia: la calidad del zoom.** Su lado de deuda no reproduce el EMBIG de Colombia en las dos ventanas con un solo juego. Por las reglas de validación de M9, la dinámica del spread queda en calidad baja.
- **La regla 6 de la sección 4.5 se respeta.** No se agregó ninguna perilla para bajar la deriva. Las tres decisiones de método de la sección 1 son de coherencia: el mercado con que se calibra, y no confundir el default con la tendencia.

## 8. Lo que falta

1. **Enganche 2** (pedido a Steven el 9-dic, comentario en el PR #1). Trae:
   - el término del VIX en `commonZ`, para calibrar c_V de verdad y no por la reputación;
   - los procesos de precio y tasa en `parametros`;
   - las series observadas, para la prueba de re-anclaje de 2014-2024.
2. **La forma del mercado de deuda**, si se quiere usar el nivel del spread: la nota que sale del riesgo, los mandatos y la entrada de prestamistas. Es de Steven y queda como límite conocido del zoom.
3. ~~Cribado de Morris de los parámetros del juego~~: hecho el 9-dic sobre las salidas de la compuerta y contra los 14 criterios de calibración (sección 6; la regla 4.5 se cumple con 3 libres). Falta:
   - repetirlo cuando llegue el enganche 2, con c_V dentro, porque el término del VIX es lo que les falta a los picos;
   - el de la diferencia pareada, cuando exista la primera medida;
   - ~~el default de 2014 con unas 1.000 semillas por punto~~ (hecho el 10-dic: tercera corrida de la sección 6).
4. **La prima de la deuda en pesos por ancla.** Necesita la inflación esperada de M2.
5. **Repetir con datos que hoy están en el neutro:**
   - la composición de la deuda por año;
   - el desempleo regional de la GEIH;
   - la nota histórica (f02), que además permitiría usar la nota como criterio de la calibración;
   - el déficit suavizado del ancla.
6. **M2.** Cuando exista, la meta de g_M debe ser su senda por ancla, no la banda de 2,7 % a 3 %.

## 9. Costo y reproducción

- **`node tools/juego_aparte.js`: 660 s.**
  - Calibración del paso 2: 56 s.
  - Diagnóstico y sensibilidad (ocho recalibraciones): unos 8 minutos.
  - Paso 3: 40 s.
  - Compuerta, 6.000 corridas más los despejes de z_anc: unos 2 minutos.
- **`--escalera`: 144 s.** Cinco peldaños, tres anclas y 400 semillas.
- **`--base`: 111 s.** El juego base con 1.000 semillas, dos mercados, tres anclas y el arranque por defecto.
- **`--morris`: 1.455 s** con 6 hilos (`--hilos`). 300 puntos de 100 semillas en las tres anclas, con z_anc despejado en cada uno.
- **`--ruido`: 116 s** con 6 hilos. Lee `morris` del JSON y repite 10 pasos con las semillas 5000 a 5099.
- **`--morris-calibracion`: 2.053 s** con 6 hilos. Bloque forzado (201 s) y zoom (300 puntos de 100 semillas), cada uno con su ruido de 10 pasos; escribe `morris_calibracion` en el JSON.
- **`--morris-2014`: 2.136 s** con 6 hilos (2.001 s los puntos y 135 s el ruido). Los 300 puntos de `--morris`, solo en el ancla de 2014, con 1.000 semillas (1000 a 1999) y su ruido de 10 pasos (semillas 5000 a 5999); escribe `morris_2014` en el JSON.
- **Determinismo.** Las semillas son fijas, y dos corridas completas dieron las mismas cifras.
- **Pruebas.** `node tools/pruebas.js juego` cubre:
  - calendario e interpolación;
  - fundamentales contra `datos/`;
  - los datos de mercado y sus fichas en el catálogo;
  - lo que se fuerza y `commonZ` término por término;
  - que el bloque no toque `P`;
  - el tramo y Nelder-Mead;
  - el observador del PIB constante;
  - el crecimiento antes del default;
  - el mercado de la historia y la clave de su caché;
  - las trayectorias de Morris, sus efectos y su ruido;
  - los criterios del bloque (niveles por tramo, pendientes de una sola regresión y saltos en los picos del VIX) y el conteo de la regla 4.5;
  - la coherencia del JSON escrito, también del juego base, de Morris, del cribado contra los criterios (incluido que el zoom de 2010 repite las corridas de la primera parte) y del Morris de 2014 (efectos, ruido, veredictos e inertes recalculados de los valores escritos, y que los dos bloques de semillas no se crucen).

  Cada caso tiene un mutante que lo rompe.
