# E0 · Deriva del zoom con el juego de parámetros aparte

> 9-dic-2026 · Rama `contrafactuales-pnd` · Etapa E0, compuerta 4 (sección 4.4 de `docs/ARQUITECTURA-MOTOR.md`), con la corrección que pide M9 («Calibración», pasos 1, 2, 3 y 5). Sigue a `docs/E0-deriva-zoom.md`, que midió la deriva **sin** corregir. El juego aparte entra por `createWorld({ seed, anclas, parametros })`, el enganche 1 de Steven: `src/` no se toca y `node tools/regresion.js` sigue dando «Sin regresión». Se reproduce con `node tools/juego_aparte.js` (unos 11 minutos) y `node tools/juego_aparte.js --escalera` (unos 3 minutos más). Las cifras completas están en `datos/deriva_corregida.json`, las series de mercado en `datos/mercado_externo.json` y las pruebas en `motores/pruebas/juego_aparte.prueba.js` (`node tools/pruebas.js juego`: 10 pruebas y 10 mutantes).

## Lo que dice

- **La compuerta 4 no pasa con la deriva corregida.** Con el juego completo y 1.000 semillas:
  - 2010 cae en default en **33,2 %** (IC de 95 %: 30,3 a 36,1) y no pasa;
  - 2014 en **3,5 %** (2,4 a 4,6) y pasa, pero solo gracias al crecimiento que hunde el desempleo (escalera, sección 5);
  - 2026 en **99,8 %**, con el primer default en la mediana del trimestre **15** (11 sin corregir).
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

## 6. Lo que esto cambia y lo que no

- **No cambia ninguna regla de Steven.** `src/` está igual y la huella de regresión también. El juego aparte entra por `parametros`.
- **El zoom sigue fuera de Q6 y Q7.** Es lo que manda la arquitectura si la compuerta no pasa (sección 4.4, criterio 5). Desde 2026 queda como prueba de estrés leída en el primer default con diferencias pareadas, como ya decía la decisión D1.
- **Lo que sí cambia: la calidad del zoom.** Su lado de deuda no reproduce el EMBIG de Colombia en las dos ventanas con un solo juego. Por las reglas de validación de M9, la dinámica del spread queda en calidad baja.
- **La regla 6 de la sección 4.5 se respeta.** No se agregó ninguna perilla para bajar la deriva. Las tres decisiones de método de la sección 1 son de coherencia: el mercado con que se calibra, y no confundir el default con la tendencia.

## 7. Lo que falta

1. **Enganche 2** (pedido a Steven el 9-dic, comentario en el PR #1). Trae:
   - el término del VIX en `commonZ`, para calibrar c_V de verdad y no por la reputación;
   - los procesos de precio y tasa en `parametros`;
   - las series observadas, para la prueba de re-anclaje de 2014-2024.
2. **La forma del mercado de deuda**, si se quiere usar el nivel del spread: la nota que sale del riesgo, los mandatos y la entrada de prestamistas. Es de Steven. Se le puede mostrar la tabla de la sección 2.
3. **Cribado de Morris** de los parámetros del juego antes de fijar los libres (regla de 4.5). No se hizo.
4. **La prima de la deuda en pesos por ancla.** Necesita la inflación esperada de M2.
5. **Repetir con datos que hoy están en el neutro:**
   - la composición de la deuda por año;
   - el desempleo regional de la GEIH;
   - la nota histórica (f02), que además permitiría usar la nota como criterio de la calibración;
   - el déficit suavizado del ancla.
6. **M2.** Cuando exista, la meta de g_M debe ser su senda por ancla, no la banda de 2,7 % a 3 %.

## 8. Costo y reproducción

- **`node tools/juego_aparte.js`: 660 s.**
  - Calibración del paso 2: 56 s.
  - Diagnóstico y sensibilidad (ocho recalibraciones): unos 8 minutos.
  - Paso 3: 40 s.
  - Compuerta, 6.000 corridas más los despejes de z_anc: unos 2 minutos.
- **`--escalera`: 144 s.** Cinco peldaños, tres anclas y 400 semillas.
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
  - el mercado de la historia;
  - la coherencia del JSON escrito.

  Cada caso tiene un mutante que lo rompe.
