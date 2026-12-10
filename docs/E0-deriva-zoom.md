# E0 · Deriva del zoom, medida con el motor actual

> 9-dic-2026 · Rama `contrafactuales-pnd` · Etapa E0, compuerta 4 (sección 4.4 de `docs/ARQUITECTURA-MOTOR.md`). Corre el motor de `src/` tal como está, sin cambiarlo. Con el enganche 1 de Steven (`createWorld({ seed, policy, anclas, parametros })`, commit dd03e5a, unido a esta rama en 11e8260) las anclas de 2010, 2014 y 2026 entran **de verdad**; la primera medición, que las emulaba desde fuera, queda como contraste. Se reproduce con `node tools/deriva_zoom.js` (23.200 corridas, unos 5 minutos); las cifras completas están en `datos/deriva_zoom.json` y las pruebas en `motores/pruebas/deriva.prueba.js` (`node tools/pruebas.js deriva`). Es la **línea de base de la compuerta**, no la compuerta: la compuerta se juzga con la deriva *corregida* en el juego de parámetros aparte (`parametros`), y esa corrección todavía no existe.

## Lo que dice

- **Desde el arranque por defecto**, el statu quo cae en default en **37,0 %** de las semillas a 40 trimestres (1.000 semillas; IC de 95 %: de 34,0 a 40,0). La compuerta pide un límite superior por debajo de 20 %: **no pasa**. Es la misma cifra de la primera medición (el motor sin opciones no cambió).
- **Con el enganche real** (ancla completa, 1.000 semillas, regla fiscal apagada): 2010, **59,2 %** (Wald 56,2 a 62,2; Clopper-Pearson 56,1 a 62,3), no pasa; 2014, **17,1 %** (Wald 14,8 a 19,4; Clopper-Pearson 14,8 a 19,6), pasa por menos de un punto y solo con 1.000 semillas (con 400, el límite superior es 21,8 %); 2026, **100 %**, sin resolución por porcentaje. **La compuerta 4 no pasa.**
- **La emulación subestimaba la deriva.** Emulada frente a real: 2010, 33,9 % (fiscal) o 41,0 % (fiscal + mercado) frente a 59,2 %; 2014, 9,2 % o 11,5 % frente a 17,1 %; 2026, primer default en la mediana del trimestre 8 o 10 frente a 11. Qué lo explica, peldaño por peldaño, en la sección 3: lo que más pesa es **arrancar el riesgo en el EMBIG del año** (z^anc, de +10 a +16 puntos) y que **la tasa mundial de arranque, más baja que su media de 4 %, vuelva a ella** (de +8 a +10 puntos). Inflación, aprobación y desempleo por región casi no mueven nada.
- **Desde 2026 se lee el trimestre del primer default** (decisión de Edwin, pregunta 3): mediana en el trimestre **11** (media 10,94 ± 0,11; de 7 a 15 entre p10 y p90), sin ajuste. La medida de control, un punto más de balance primario, lo retrasa +2,29 trimestres (ee 0,14).
- **La regla fiscal no se corrió**: el código no tiene el enganche 7 y, por decisión de Edwin, es solo una referencia.

## Qué se midió y cómo

| Elemento | Valor |
|---|---|
| Motor | `src/model.js`, `src/debt.js`, `src/anclas.js`, `src/config.js` sin cambios; importado como en `tools/headless.js` |
| Política | statu quo: `DEFAULT_POLICY`, sin palancas; regla fiscal apagada (no existe en el código) |
| Horizonte | 40 trimestres (`step` 40 veces) |
| Default | `w.outcome.default` distinto de nulo dentro de los 40 trimestres; su valor es el trimestre del primer default |
| Semillas | consecutivas desde 1000. Las celdas de 200 y 400 son las primeras 200 y 400 de las 1.000 (la de 400 es el lote 1000-1399 del 5-dic). Las del despeje de z^anc son 1 a 100: no se cruzan con las de la medición |
| Intervalo | 95 %: Wald, $\hat p \pm 1{,}96\sqrt{\hat p(1-\hat p)/N}$ (el de la pregunta 4); Wilson y Clopper-Pearson de contraste |
| Compuerta 4 | pasa si $\hat p + 1{,}96\sqrt{\hat p(1-\hat p)/N} < 0{,}20$: con 200 semillas, un medido de 15,0 % o menos; con 1.000, de 17,6 % o menos |
| Primer default | trimestre del primer default; la semilla que no quiebra cuenta 41 (M9.38), así que un 41 en un percentil quiere decir «sin default en 40 trimestres»; percentiles por rango más cercano |
| A1 | apagado: el código actual no lo tiene |
| Anclado **real** | `createWorld({ seed, anclas })`: cada campo llega a su variable por mundo; `P` y `REGIONS` no se tocan; no se usa `parametros` (el juego aparte queda en los valores de `config.js`) |
| Anclado **emulado** (contraste) | el de la primera medición: se muta `P.initialDebtGDP` y `P.targetRevenue` antes de `createWorld` y `w.debt`/`w.macro` después; todo se restaura en un `finally` |

## 1. Arranque por defecto (`createWorld({ seed })`)

| Semillas | Con default | $\hat p$ | IC de 95 %, Wald | Wilson | Clopper-Pearson | Límite superior | ¿Pasa? |
|---|---|---|---|---|---|---|---|
| 200 | 79 | 39,5 % | 32,7 a 46,3 | 33,0 a 46,4 | 32,7 a 46,6 | 46,3 % | No |
| 400 (1000-1399) | 161 | 40,3 % | 35,4 a 45,1 | 35,6 a 45,1 | 35,4 a 45,2 | 45,1 % | No |
| 1.000 | 370 | 37,0 % | 34,0 a 40,0 | 34,1 a 40,0 | 34,0 a 40,1 | 40,0 % | No |

Cuando quiebra, lo hace entre los trimestres 14 y 40 (el primer default más temprano de las 1.000 semillas es el 14). Trimestre del primer default: p10 28, mediana 41 (sin default), p90 41. Para pasar con 1.000 semillas hay que bajar de 37,0 % a 17,6 % o menos.

## 2. Anclas 2010, 2014 y 2026 con el enganche real

**Los valores** (fracciones en el enganche; aquí en puntos porcentuales). Lo que viene de `datos/` lleva el id de su serie; lo que no está en `datos/` sale de la tabla «Estado» de `docs/motores/M9-zoom-de-steven.md` (H7 y f02) y se dice.

| Campo de `anclas` | 2010 | 2014 | 2026 | Fuente |
|---|---|---|---|---|
| año del dato | 2010 | 2014 | 2025 (el último dato anual) | |
| `deuda_bruta_pib` | 38,6 | 40,2 | 64,45 | `gnc_deuda_bruta_pib_compuesta` (`datos/colombia_historico.json`) |
| `balance_primario_pib` | −1,13 | −0,18 | −3,54 | `gnc_balance_primario_pib_compuesta` |
| `spread_previo` (EMBIG, pb) | 172 | 196 | 198 | M9, tabla «Estado» (`h7-bcrp-embig-colombia-diario-pd04715xd`; 31-dic-2010, 31-dic-2014, 3-sep-2026). No está en `datos/` |
| `tasa_mundial` (Tesoro a 5 años) | 1,93 | 1,64 | 4,77 | M9 (`h7-fred-gs5-gs10-rendimiento-tesoro-mensual`). No está en `datos/` |
| `nota` | BB+ | BBB | BB+ | M9 (`f02-irc-calificacion-credito-historica-1993-2026`). No está en `datos/`; la de 2026 es el punto medio de «entre Baa3 y BB−» en la escala del motor |
| `tasas_del_saldo` `{ iDom, iFx, iMulti }` | 9,84 · 3,65 · 2,65 | 7,21 · 3,60 · 2,60 | **neutro** (sin dato) | Regla de M9: $i^{fx}=r^*+s$, $i^{mul}=i^{fx}-1$ punto, $i^{dom}$ despejada para que el promedio ponderado (35 % en dólares, 12 % multilateral) sea la tasa implícita del GNC: intereses entre deuda del mismo año, 7,07 % y 5,55 % (`gnc_intereses_pib_compuesta`) |
| `inflacion` | 3,18 | 3,66 | 5,10 | `inflacion_ipc_dic_dic` |
| `aprobacion` | 63,1 | 43,5 | **neutro** (45 %) | `ead_aprobacion_presidencial_anual` (`datos/politica_gobernabilidad.json`; media anual, a 0,1 puntos); la serie termina en 2018 |
| desempleo nacional | 11,98 | 9,40 | 8,89 | `desempleo_nacional_geih_dane` |
| `desempleo_por_region` (Caribe · Antioquia · Andina · Santanderes · Pacífico · Llanos) | 12,8 · 10,5 · 11,1 · 10,5 · 15,1 · 14,0 | 10,0 · 8,2 · 8,7 · 8,2 · 11,9 · 11,0 | 9,5 · 7,8 · 8,2 · 7,8 · 11,2 · 10,4 | El perfil del año base de Steven (`u0`, de 9 % a 13 %) movido en proporción hasta el desempleo nacional del año. **No hay serie regional en `datos/`** (la GEIH departamental está en el catálogo, no bajada) |
| `z_anc` | +0,841 | +0,858 | −0,354 | Despejado: el valor que deja el spread medio del primer trimestre (semillas 1 a 100) en el EMBIG del año, por bisección, como en `tools/anclas.js` pero con 100 semillas en vez de 12 (el spread del primer trimestre varía unos 30 pb entre semillas) |

**En el neutro**, dicho con todas las letras:

- **`composicion_deuda`** (moneda extranjera y multilateral por año): **el repositorio no la tiene** (en `datos/cobertura_series.json`, «deuda neta y su composición» figura sin bajar). Se deja en 35 % del mercado en dólares y 12 % multilateral, los de `config.js`. Con ella cambiaría el efecto de la devaluación sobre la deuda y el peso de la tasa multilateral.
- **`tasas_del_saldo` y `aprobacion` en 2026**: sin dato (M9 los deja «sin dato»).
- **`deficit_suavizado`** (0,05): `datos/` sí trae el balance global del GNC (−3,86 %, −2,41 % y −6,35 % del PIB), pero no se usó; no se probó cuánto mueve el resultado.
- **`informalidad_por_region`** (≈ 53 % nacional), **`seguridad_por_region`** (de M4), **`indice_petroleo`** (1, que es el valor del ancla) y **`parametros`** (el juego aparte).

Con z^anc el primer trimestre simulado cae a menos de 5 pb del EMBIG del año (la media de 1.000 semillas; el spread de una semilla varía unos 20 a 30 pb) y a 0,1 puntos del balance primario del dato. El balance del primer trimestre queda unos 0,1 puntos por encima del dato porque el modelo neutro sube ≈ 0,1 puntos en ese trimestre (`docs/MODELO.md`, sección 14.1):

| Primer trimestre simulado (media de 1.000 semillas) | 2010 | 2014 | 2026 |
|---|---|---|---|
| Dato: EMBIG (pb) · balance primario (% del PIB) | 172 · −1,13 | 196 · −0,18 | 198 · −3,54 |
| Real, ancla completa | 170,9 · −1,04 | 194,2 · −0,10 | 202,1 · −3,42 |
| Emulada, fiscal | 69,1 · −1,12 | 74,5 · −0,17 | 375,1 · −3,59 |
| Emulada, fiscal + mercado | 166,3 · **−0,77** | 189,1 · **+0,20** | 181,6 · −3,70 |

La emulada «fiscal + mercado» arrancaba unos 0,4 puntos mejor que el dato en 2010 y 2014: cambiar el spread y la tasa después de crear el mundo mueve el recaudo del primer trimestre (lo único que la separa de la emulada fiscal). El enganche los pone antes de calibrar.

**Resultados con el ancla completa:**

| Ancla | Semillas | Con default | $\hat p$ | IC de 95 %, Wald | Wilson | Clopper-Pearson | Límite superior (Wald / Wilson / CP) | ¿Pasa? |
|---|---|---|---|---|---|---|---|---|
| 2010 | 200 | 118 | 59,0 % | 52,2 a 65,8 | 52,1 a 65,6 | 51,8 a 65,9 | 65,8 / 65,6 / 65,9 | No |
| 2010 | 400 | 237 | 59,3 % | 54,4 a 64,1 | 54,4 a 64,0 | 54,3 a 64,1 | 64,1 / 64,0 / 64,1 | No |
| 2010 | 1.000 | 592 | 59,2 % | 56,2 a 62,2 | 56,1 a 62,2 | 56,1 a 62,3 | 62,2 / 62,2 / 62,3 | No |
| 2014 | 200 | 36 | 18,0 % | 12,7 a 23,3 | 13,3 a 23,9 | 12,9 a 24,0 | 23,3 / 23,9 / 24,0 | No |
| 2014 | 400 | 72 | 18,0 % | 14,2 a 21,8 | 14,5 a 22,1 | 14,4 a 22,1 | 21,8 / 22,1 / 22,1 | No |
| 2014 | 1.000 | 171 | 17,1 % | 14,8 a 19,4 | 14,9 a 19,6 | 14,8 a 19,6 | 19,4 / 19,6 / 19,6 | **Sí** (por 0,4 puntos) |
| 2026 | 200 | 200 | 100 % | 100 a 100 | 98,1 a 100 | 98,2 a 100 | 100 / 100 / 100 | No |
| 2026 | 400 | 400 | 100 % | 100 a 100 | 99,0 a 100 | 99,1 a 100 | 100 / 100 / 100 | No |
| 2026 | 1.000 | 1.000 | 100 % | 100 a 100 | 99,6 a 100 | 99,6 a 100 | 100 / 100 / 100 | No |

Los tres intervalos coinciden en cada veredicto. En 2014 el «Sí» es frágil por tres razones: el margen es de 0,4 puntos, desaparece con 400 semillas o menos, y vale solo con el AR(1) de Steven para el petróleo y la tasa (con el petróleo observado, la exploración del 5-dic midió 91,5 %: la minería deja de producir).

**Trimestre del primer default** (41 = sin default en 40 trimestres):

| Ancla | p10 / p25 / mediana / p75 / p90 | Mínimo | Media ± ee |
|---|---|---|---|
| Arranque por defecto | 28 / 36 / 41 / 41 / 41 | 14 | 37,62 ± 0,18 |
| 2010 | **23 / 28 / 37 / 41 / 41** | 13 | 34,21 ± 0,23 |
| 2014 | **36 / 41 / 41 / 41 / 41** | 20 | 39,81 ± 0,10 |
| 2026 | **7 / 8 / 11 / 13 / 15** | 4 | 10,94 ± 0,11 |

## 3. Emulada frente a real, y qué cambió

Mismas semillas, mismos 40 trimestres, 1.000 semillas. $\hat p$ con su IC de 95 % (Wald); entre paréntesis, el límite superior.

| Ancla | Emulada, fiscal (la «principal» de la primera medición) | Emulada, fiscal + mercado | **Real, ancla completa** |
|---|---|---|---|
| 2010 | 33,9 % (31,0 a 36,8) | 41,0 % (38,0 a 44,0) | **59,2 %** (56,2 a 62,2) |
| 2014 | 9,2 % (7,4 a 11,0) | 11,5 % (9,5 a 13,5) | **17,1 %** (14,8 a 19,4) |
| 2026, trimestre del primer default (p10 / mediana / p90) | 5 / 8 / 11 | 7 / 10 / 14 | **7 / 11 / 15** |
| 2026, con default | 100 % | 100 % | 100 % |
| ¿Pasa la compuerta 4? | 2010 no; 2014 sí; 2026 no | 2010 no; 2014 sí; 2026 no | 2010 no; 2014 sí (por poco); 2026 no |

El veredicto no cambia, pero **los números sí, y en la dirección de más deriva**: de 18 a 25 puntos más en 2010 y de 6 a 8 en 2014, y de uno a tres trimestres más en 2026 antes del primer default. Para ver qué lo mueve, el ancla real se construyó por peldaños, cada uno sumando campos al anterior (z^anc se despeja de nuevo en cada peldaño que trae spread):

| Peldaño | Campos que suma | 2010 | 2014 | 2026: primer default, p10 / mediana / p90 |
|---|---|---|---|---|
| A. Fiscal por dato | `deuda_bruta_pib`, `balance_primario_pib` | 29,5 % (26,7 a 32,3) | 7,0 % (5,4 a 8,6) | 5 / 8 / 12 |
| B. + spread | `spread_previo` y `z_anc` | 45,3 % (42,2 a 48,4) | 16,6 % (14,3 a 18,9) | 7 / 10 / 15 |
| C. + tasa mundial | `tasa_mundial` | 54,8 % (51,7 a 57,9) | 24,3 % (21,6 a 27,0) | 7 / 11 / 15 |
| D. + saldo y nota | `tasas_del_saldo` (2010 y 2014), `nota` | 58,5 % (55,4 a 61,6) | 16,7 % (14,4 a 19,0) | 7 / 11 / 15 (no hay tasas de 2026 y la nota es la neutra: es el mismo mundo que C) |
| E. Completa | `inflacion`, `aprobacion` (2010 y 2014), `desempleo_por_region` | **59,2 %** (56,2 a 62,2) | **17,1 %** (14,8 a 19,4) | 7 / 11 / 15 |
| z^anc despejado en B, C, D y E | | 0,859 · 0,842 · 0,841 · 0,841 | 0,876 · 0,857 · 0,858 · 0,858 | −0,360 · −0,354 · −0,354 · −0,354 |

Lo que cada peldaño dice (el error de muestreo de cada celda es de 1,5 puntos en 2010 y de 1,2 en 2014, así que un salto de tres puntos o menos entre peldaños vecinos se lee con cuidado):

- **A, fiscal por dato.** Sale por debajo de la emulada (29,5 % frente a 33,9 %; 7,0 % frente a 9,2 %) porque el enganche fija el balance primario del *año base* y el primer trimestre simulado queda 0,1 puntos mejor (−1,02 %), mientras la emulación calibraba ese primer trimestre al dato (−1,12 %). En 2026 no hay diferencia visible (mediana 8 en las dos).
- **B, el spread de arranque (+16 y +10 puntos).** Es lo que más pesa. Sin z^anc el zoom arranca en 69 pb (2010) y 75 pb (2014), muy por debajo del EMBIG observado (172 y 196); con z^anc, el primer trimestre ya trae el riesgo que el mercado cobraba, y el efecto decae solo 0,95 por trimestre (a los 40 trimestres queda el 13,5 %). En 2026 pasa al revés: sin z^anc el arranque es de 371 pb (frente a 198) y z^anc es negativo, así que el default se retrasa dos trimestres (mediana de 8 a 10).
- **C, la tasa mundial (+9 y +8 puntos).** El Tesoro a 5 años de 2010 y 2014 (1,9 % y 1,6 %) está muy por debajo de la media de 4 % a la que el AR(1) de Steven lo devuelve, y el término de la tasa de `commonZ` se centra en la tasa del ancla: arranca en 0 y sube hasta +0,2 en logit mientras la tasa vuelve a su media, además de encarecer la deuda nueva. La emulación centraba el término en 4 %, así que ese deslizamiento no aparecía. En 2026 la tasa de arranque (4,77 %) está *por encima* de la media y el signo es el contrario (la mediana pasa de 10 a 11). Es una consecuencia del AR(1) de arranque, no de la historia: con el enganche 2 (la serie observada) habría que volver a medirlo.
- **D, las tasas del saldo (+4 y −8 puntos).** El signo lo da si la tasa implícita del GNC queda por encima o por debajo de la del saldo neutro de Steven (6,5 % ponderado): en 2010 es 7,07 % y sube el default; en 2014 es 5,55 % y lo baja. Con la regla de M9 las tasas externas quedan en 3,6 % y 2,6 %, muy por debajo del 5,5 % y el 4,5 % de Steven. La nota va en el mismo peldaño, pero solo fija el rótulo inicial: el primer trimestre la recalcula desde el riesgo.
- **E, inflación, aprobación y desempleo por región (+0,7 y +0,4 puntos; en 2026, sin cambio).** Dentro del error de muestreo. En `commonZ` la inflación pesa solo por encima de 6 % y la aprobación solo por debajo de 40 %, y las de las tres anclas (3,2 %, 3,7 % y 5,1 %; 63 % y 44 %, o el 45 % neutro) quedan del lado donde esos términos valen cero al arrancar. El desempleo por región es un reescalado del perfil de Steven. No prueban que el desempleo regional importe o no: prueban que **este** desempleo regional no mueve el default.

**Lo que no separé:** de la brecha entre la emulada «fiscal + mercado» y el peldaño C del real (13,8 puntos en 2010 y 12,8 en 2014), no sé cuánto es el centrado de la tasa, cuánto el balance que la emulada dejaba unos 0,4 puntos mejor (tabla de la sección 2), cuánto el costo de capital con que se calibra el año base (que el enganche calcula con el spread previo y la emulada con el de Steven) y cuánto z^anc entrando por `commonZ` en vez de por la reputación. Los dos últimos solo se pueden mirar con una variante del código que no es de esta medición.

**Validación contra la tabla «Desde anclas fiscales» del 5-dic** (AR(1) de Steven, 400 semillas, 1000-1399), con la emulada fiscal, que es lo que esa tabla medía: 2010, 31,5 % frente a 34,8 % (diferencia de 3,3 puntos, error combinado de 3,3); 2014, 7,3 % frente a 8,8 % (1,5 y 1,9); 2026, 100 % en las dos. Dentro de dos errores. Con el real esa tabla ya no es el contraste: el peldaño A del real (29,5 % y 7,0 % con 1.000 semillas) es el que mide lo mismo con el balance por dato.

## 4. Desde 2026: trimestre del primer default (M9.38)

Sin ajuste, el statu quo quiebra en el 100 % de las semillas, así que M9.37 (la diferencia del porcentaje de default) da 0 con error 0. La lectura es el trimestre del primer default.

| Variante | Semillas | Con default | p10 / p25 / mediana / p75 / p90 | Mínimo y máximo | Media ± ee |
|---|---|---|---|---|---|
| **real, ancla completa** | 200 | 100 % | 6 / 9 / 11 / 13 / 15 | 4 y 38 | 11,02 ± 0,27 |
| **real, ancla completa** | 1.000 | 100 % | 7 / 8 / 11 / 13 / 15 | 4 y 38 | 10,94 ± 0,11 |
| emulada, fiscal | 1.000 | 100 % | 5 / 7 / 8 / 10 / 11 | 2 y 22 | 8,31 ± 0,08 |
| emulada, fiscal + mercado | 1.000 | 100 % | 7 / 8 / 10 / 12 / 14 | 4 y 36 | 10,30 ± 0,10 |
| exploración del 8-dic (400 semillas, copia con enganches) | 400 | 100 % | 5 / 6 / 7 / 9 / 11 | 2 y 23 | — |

**Control de resolución** (+1 punto de balance primario, es decir −2,54 % en vez de −3,54 %; 400 semillas pareadas). Con el enganche real se cambia `balance_primario_pib` y z^anc queda en su valor (el EMBIG del año no cambia: se mueve la política, no el dato); la emulada recalibraba z^anc con el recaudo nuevo.

| Variante | Δτ (trimestres) | ee | Mediana pareada | A favor / en contra / iguales |
|---|---|---|---|---|
| **real, ancla completa** | **+2,29** | 0,14 | +2 | 312 / 37 / 51 |
| emulada, fiscal | +1,95 | 0,12 | +2 | 299 / 35 / 66 |
| emulada, fiscal + mercado | +2,55 | 0,14 | +2 | 326 / 22 / 52 |
| exploración del 8-dic | +1,63 | 0,13 | +1 | 275 / 35 / 90 |

El signo es el que da la contabilidad (más balance retrasa el primer default) y es mucho mayor que dos errores en las cuatro. La mediana del real (11) queda cuatro trimestres por encima de la exploración del 8-dic (7): uno ya está en el ancla fiscal sola (8 frente a 7, peldaño A) y tres vienen de z^anc y la tasa mundial (peldaños B y C). **Esa copia no está en el repositorio**, así que no puedo compararla campo por campo ni saber si llevaba esos campos; queda como pendiente aclararlo con Steven.

## 5. Veredicto de la compuerta 4

Con el límite superior del intervalo de 95 % y 1.000 semillas:

| Ancla | Límite superior (Wald / Wilson / CP) | ¿Pasa? | Lectura |
|---|---|---|---|
| Arranque por defecto | 40,0 / 40,0 / 40,1 % | No | Es lo que se corregiría |
| 2010 | 62,2 / 62,2 / 62,3 % | **No** | A 42 puntos del umbral; ni siquiera el peldaño A (fiscal por dato, 32,3 %) pasa |
| 2014 | 19,4 / 19,6 / 19,6 % | **Sí**, por 0,4 puntos | Frágil: no pasa con 400 semillas (21,8 %) y vale solo con el AR(1) de Steven; con el petróleo observado, 91,5 % según M9 |
| 2026 | 100 / 100 / 100 % | **No** | Sin resolución: se lee el trimestre del primer default (sección 4) |

**El zoom de hoy no pasa la compuerta 4**, ni siquiera con el ancla real, y el ancla real lo empeora respecto de la emulación. Lo que la explica es la dinámica del propio modelo más que el arranque: con los datos de cada año, el statu quo de Steven tiende a quebrar a 10 años (el arranque por defecto ya lo hace en 37 %, y 2010 y 2026 parten de más). Los dos empujes que mide la escalera tocan términos que el juego aparte debe revisar: el nivel de riesgo con que arranca (c_0 y z^anc) y el término de la tasa (c_r); g_M, g_A y el tope del spread no se probaron aquí. Sin la corrección no puede pasar en 2010 ni por porcentaje en 2026. Si la compuerta se mantiene como está, desde 2026 el zoom solo puede entrar como prueba de estrés leída en Δτ, que es lo que ya decía la arquitectura («el zoom queda solo para pruebas de estrés desde 2026»). Esta medición no cambia ninguna regla de Steven ni agrega una perilla (regla 6 de la sección 4.5).

## 6. El enganche 1 ya está

`createWorld({ seed, policy, anclas, parametros })` está en `src/` desde dd03e5a (campos, unidades y neutros en la sección 14.1 de `docs/MODELO.md`; pruebas en `node tools/anclas.js`). Resuelve lo que la primera medición no lograba: el balance primario **por dato** (el recaudo de otras fuentes se despeja y `P.targetRevenue` no se toca), las tasas del saldo, la nota, la tasa mundial, la inflación, la aprobación y el desempleo por región como estado inicial, y z^anc como **término propio** de `commonZ` (entra entero en el primer trimestre y vale 0,95 del anterior después; una reestructuración ya no lo borra). La composición de la deuda también tiene su campo, pero sin dato por año se deja en el neutro (sección 2). Además es **por mundo**: no hace falta mutar `P` ni restaurarlo.

## 7. Lo que sigue faltando

- **Series observadas de tasa y petróleo** (enganche 2). La tasa mundial y el petróleo siguen el AR(1) de Steven, con media de 4 % para la tasa; los procesos observados mueven mucho el resultado (2010 a 0,5 % y 2014 a 91,5 % en la exploración del 5-dic), y el peldaño C de la sección 3 depende de ese AR(1).
- **Regla fiscal** (enganche 7). No se corrió; por decisión de Edwin es solo una referencia desde 2026.
- **El VIX.** `commonZ` no tiene el término de aversión global al riesgo ($V_t$): el riesgo de 2010 (crisis de la deuda europea) y de 2014 (caída del petróleo) no lo recibe.
- **Infraestructura y capital humano por región** (M3). El enganche no trae esos campos: las regiones arrancan con los $I_r$ y $H_r$ del año base de Steven en las tres anclas. Tampoco hay aprobación con su propia ecuación (M5).
- **Datos que no están en el repositorio** y quedaron en el neutro: la composición de la deuda por año, las tasas del saldo y la aprobación de 2026, el desempleo y la informalidad por región observados (hoy, el perfil de Steven reescalado), la seguridad regional de M4 y el déficit suavizado (sí hay el balance global del GNC; no se usó).
- **Ni corrección de la deriva, ni A1, ni regla fiscal**: las cifras son las de «antes» de la corrección.

## 8. Costo y reproducción

23.200 corridas de 40 trimestres en 320 s en este equipo: **9,4 ms por corrida** (la primera medición dio 6,6 ms; depende de la carga de la máquina). Se suman las calibraciones: z^anc con 100 semillas por peldaño con spread (unos 9 s cada una), y la del recaudo de la emulada. `node tools/pruebas.js deriva` corre las pruebas (intervalos contra valores conocidos, compuerta con el límite superior, conteo del primer default con la semilla sin default como 41, Δτ pareado, restauración de `P` y `REGIONS` en la emulada, los valores de las tres anclas y sus campos, que el enganche real arranque en el dato y no deje rastro en `P`, y el despeje de z^anc) y comprueba que cada mutante las rompa (12 pruebas y 12 mutantes). `node tools/regresion.js` sigue dando «Sin regresión» y `node tools/anclas.js` pasa todas sus comprobaciones.

## Pendientes

1. ~~Repetir con la corrección del juego aparte~~: hecho el 9-dic en `docs/E0-deriva-corregida.md` (`tools/juego_aparte.js`). La compuerta sigue sin pasar: 2010, 33,2 %; 2014, 3,5 %, solo con un g_M que hunde el desempleo; 2026, 99,8 %. El bloque de deuda calibrado no valida en 2015-2025.
2. Aprobación de Steven de los enganches 2 (series observadas) y 7 (regla fiscal) para la lectura completa; con el 2, repetir desde 2010 y 2014 con las series observadas de tasa y petróleo, y con A1 prendido como sensibilidad.
3. Bajar a `datos/` la composición de la deuda por año (moneda extranjera y multilateral), el desempleo regional de la GEIH y la nota histórica (f02), y repetir con esos valores en lugar de los neutros.
4. Aclarar con Steven la diferencia de 2026 con la copia del 8-dic (mediana 11 frente a 7).
5. Correr la regla fiscal como línea de referencia desde 2026 cuando exista el enganche 7.
