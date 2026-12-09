# E0 · Deriva del zoom, medida con el motor actual

> 9-dic-2026 · Rama `contrafactuales-pnd` · Etapa E0, compuerta 4 (sección 4.4 de `docs/ARQUITECTURA-MOTOR.md`). Corre el motor de `src/` tal como está, sin cambiarlo. Se reproduce con `node tools/deriva_zoom.js` (56 s); las cifras completas están en `datos/deriva_zoom.json` y las pruebas en `motores/pruebas/deriva.prueba.js` (`node tools/pruebas.js deriva`). Es la **línea de base de la compuerta**, no la compuerta: la compuerta se juzga con la deriva *corregida* en el juego de parámetros aparte, y esa corrección todavía no existe.

## Lo que dice

- **Desde el arranque por defecto**, el statu quo cae en default en **37,0 %** de las semillas a 40 trimestres (1.000 semillas; IC de 95 %: de 34,0 a 40,0). Con 200 semillas, 39,5 % (límite superior 46,3 %). La compuerta pide un límite superior por debajo de 20 %: **no pasa**. Reproduce las cifras que ya se tenían: 36 % de la arquitectura y 40,3 % ± 4,8 de M9 (aquí, 161 de 400 semillas, las mismas 1000-1399).
- **El código no permite anclar en 2010, 2014 y 2026**: `createWorld` solo recibe `{ seed, policy }`. Falta el enganche 1 de M9, `createWorld({ anclas, parametros })`, que debe aprobar Steven (sección 5). Se pudo **emular desde fuera** el ancla fiscal (deuda, balance primario) y, en una variante, el mercado (spread, tasa y z^anc). La emulación reproduce la tabla del 5-dic dentro del error de muestreo.
- **Con el ancla emulada**: 2010 no pasa (33,9 % o 41,0 %); 2014 sí pasa (9,2 % o 11,5 %, límite superior de 11,0 % y 13,5 %); 2026 quiebra en el 100 % de las semillas, así que la compuerta por porcentaje no tiene resolución ahí.
- **Desde 2026 se lee el trimestre del primer default** (decisión de Edwin, pregunta 3): mediana en el trimestre 8 (media 8,3 ± 0,08; de 5 a 11 entre p10 y p90), sin ajuste. La medida de control, un punto más de recaudo, lo retrasa +1,95 trimestres (ee 0,12) con el signo que da la contabilidad.
- **La regla fiscal no se corrió**: el código no tiene el enganche 7 y, por decisión de Edwin, es solo una referencia.

## Qué se midió y cómo

| Elemento | Valor |
|---|---|
| Motor | `src/model.js`, `src/debt.js`, `src/config.js` sin cambios; importado como en `tools/headless.js` |
| Política | statu quo: `DEFAULT_POLICY`, sin palancas |
| Horizonte | 40 trimestres (`step` 40 veces) |
| Default | `w.outcome.default` distinto de nulo dentro de los 40 trimestres; su valor es el trimestre del primer default |
| Semillas | consecutivas desde 1000. Las celdas de 200 y 400 son las primeras 200 y 400 de las 1.000 (la de 400 es el lote 1000-1399 del 5-dic) |
| Intervalo | 95 %: Wald, $\hat p \pm 1{,}96\sqrt{\hat p(1-\hat p)/N}$ (el de la pregunta 4); Wilson y Clopper-Pearson de contraste |
| Compuerta 4 | pasa si $\hat p + 1{,}96\sqrt{\hat p(1-\hat p)/N} < 0{,}20$: con 200 semillas, un medido de 15,0 % o menos; con 1.000, de 17,6 % o menos |
| Primer default | trimestre del primer default; la semilla que no quiebra cuenta 41 (M9.38); percentiles por rango más cercano |
| A1 | apagado: el código actual no lo tiene |

## 1. Arranque por defecto (`createWorld({ seed })`)

| Semillas | Con default | $\hat p$ | IC de 95 %, Wald | Wilson | Clopper-Pearson | Límite superior | ¿Pasa? |
|---|---|---|---|---|---|---|---|
| 200 | 79 | 39,5 % | 32,7 a 46,3 | 33,0 a 46,4 | 32,7 a 46,6 | 46,3 % | No |
| 400 (1000-1399) | 161 | 40,3 % | 35,4 a 45,1 | 35,6 a 45,1 | 35,4 a 45,2 | 45,1 % | No |
| 1.000 | 370 | 37,0 % | 34,0 a 40,0 | 34,1 a 40,0 | 34,0 a 40,1 | 40,0 % | No |

Cuando quiebra, lo hace entre los trimestres 14 y 40 (el primer default más temprano de las 1.000 semillas es el 14). Para pasar con 1.000 semillas hay que bajar de 37,0 % a 17,6 % o menos.

## 2. Anclas 2010, 2014 y 2026, emuladas

**De dónde salen los números.** Deuda bruta y balance primario del GNC, de `datos/colombia_historico.json` (`gnc_deuda_bruta_pib_compuesta` y `gnc_balance_primario_pib_compuesta`; el ancla 2026 usa el último dato, el de 2025). El spread (EMBIG) y la tasa (Tesoro a 5 años) **no están en `datos/*.json`**: son los de la tabla «Estado» de `docs/motores/M9-zoom-de-steven.md` (serie H7).

| Ancla | Deuda bruta | Balance primario | EMBIG | Tesoro a 5 años | `P.targetRevenue` calibrado | z^anc |
|---|---|---|---|---|---|---|
| 2010 | 38,6 % | −1,13 % | 172 pb | 1,93 % | 0,2062 | +1,03 |
| 2014 | 40,2 % | −0,18 % | 196 pb | 1,64 % | 0,2157 | +1,08 |
| 2026 (dato de 2025) | 64,45 % | −3,54 % | 198 pb | 4,77 % | 0,1812 | −0,54 |

**Cómo se emula** (todo en memoria, restaurado en un `finally`; `src/` intacto). *Principal, «anclas fiscales»*, como la exploración del 5-dic: `P.initialDebtGDP` = deuda del ancla, y `P.targetRevenue` calibrado con una secante para que el balance primario del primer trimestre (`hist[1].revenue − hist[1].spending`, promedio de 20 semillas) dé el del ancla (error menor que 0,001 puntos). El resto queda como en la base de Steven. *Extendida, «fiscal + mercado»*: además, `w.debt.spread` y `w.macro.prevSpread` = EMBIG del ancla, `w.macro.rf` = Tesoro del ancla, y z^anc por la reputación (`w.debt.reputation`, que decae 0,95 por trimestre como $z^{anc}\,0{,}95^t$ de M9.26), calibrada por bisección para que el spread del primer trimestre dé el EMBIG (172,0, 197,9 y 198,0 pb).

| Ancla | Variante | 200 semillas: $\hat p$ (límite sup.) | 1.000 semillas: $\hat p$ | IC Wald | Límite sup. (Wald / Wilson / CP) | ¿Pasa? |
|---|---|---|---|---|---|---|
| 2010 | principal | 30,5 % (36,9) | 33,9 % | 31,0 a 36,8 | 36,8 / 36,9 / 36,9 | No |
| 2010 | fiscal + mercado | 42,5 % (49,4) | 41,0 % | 38,0 a 44,0 | 44,0 / 44,1 / 44,1 | No |
| 2014 | principal | 7,5 % (11,2) | 9,2 % | 7,4 a 11,0 | 11,0 / 11,2 / 11,2 | Sí |
| 2014 | fiscal + mercado | 13,0 % (17,7) | 11,5 % | 9,5 a 13,5 | 13,5 / 13,6 / 13,6 | Sí |
| 2026 | principal | 100 % (100) | 100 % | 100 a 100 | 100 / 100 / 100 | No |
| 2026 | fiscal + mercado | 100 % (100) | 100 % | 100 a 100 | 100 / 100 / 100 | No |

Los tres intervalos coinciden en cada veredicto. En 2014 el «Sí» vale solo con el AR(1) de Steven para el petróleo y la tasa; con el petróleo observado el mismo documento midió 91,5 % (la minería deja de producir), así que ese 9 % no es evidencia de que el zoom esté bien en 2014.

**Validación contra la tabla «Desde anclas fiscales» del 5-dic** (AR(1) de Steven, 400 semillas, 1000-1399):

| Ancla | Doc (5-dic) | Esta emulación (principal) | Diferencia | Error combinado | ¿Dentro de 2 errores? |
|---|---|---|---|---|---|
| 2010 | 31,5 % | 34,8 % | +3,3 puntos | 3,3 | Sí, por poco |
| 2014 | 7,3 % | 8,8 % | +1,5 | 1,9 | Sí |
| 2026 | 100 % | 100 % | 0 | 0 | Sí |

Coincide en el orden y en el veredicto de cada ancla. La diferencia de 2010 (3,3 puntos) es del tamaño del error de muestreo; puede venir de cómo se calibra el balance primario (aquí, promedio de 20 semillas; la copia del 5-dic no documenta el suyo).

## 3. Desde 2026: trimestre del primer default (M9.38)

Sin ajuste, el statu quo quiebra en el 100 % de las semillas, así que M9.37 (la diferencia del porcentaje de default) da 0 con error 0. La lectura es el trimestre del primer default.

| Variante | Semillas | Con default | p10 / p25 / mediana / p75 / p90 | Mínimo y máximo | Media ± ee |
|---|---|---|---|---|---|
| principal | 200 | 100 % | 5 / 7 / 8 / 10 / 11 | 3 y 16 | 8,43 ± 0,18 |
| principal | 1.000 | 100 % | 5 / 7 / 8 / 10 / 11 | 2 y 22 | 8,31 ± 0,08 |
| fiscal + mercado | 200 | 100 % | 7 / 8 / 10 / 12 / 14 | 4 y 20 | 10,20 ± 0,21 |
| fiscal + mercado | 1.000 | 100 % | 7 / 8 / 10 / 12 / 14 | 4 y 36 | 10,30 ± 0,10 |
| exploración del 8-dic (400 semillas, copia con enganches) | 400 | 100 % | 5 / 6 / 7 / 9 / 11 | 2 y 23 | — |

**Control de resolución** (+1 punto de recaudo, es decir balance primario de −2,54 % en vez de −3,54 %; 400 semillas pareadas; `P.targetRevenue` de 0,1812 a 0,1917):

| Variante | Δτ (trimestres) | ee | Mediana pareada | A favor / en contra / iguales |
|---|---|---|---|---|
| principal | +1,95 | 0,12 | +2 | 299 / 35 / 66 |
| fiscal + mercado | +2,55 | 0,14 | +2 | 326 / 22 / 52 |
| exploración del 8-dic | +1,63 | 0,13 | +1 | 275 / 35 / 90 |

El signo es el que da la contabilidad (más recaudo retrasa el primer default) y es mucho mayor que dos errores. Frente a la exploración del 8-dic, la variante principal da 0,32 trimestres más (1,8 errores combinados): mismo orden y mismo signo.

## 4. Veredicto de la compuerta 4

Con el límite superior del intervalo de 95 % y 1.000 semillas:

| Ancla | Principal | Fiscal + mercado | Lectura |
|---|---|---|---|
| Arranque por defecto | No (40,0 %) | — | Es lo que se corregiría |
| 2010 | No (36,8 %) | No (44,0 %) | Falla en las dos variantes |
| 2014 | Sí (11,0 %) | Sí (13,5 %) | Solo con el AR(1) de Steven; con el petróleo observado, 91,5 % según M9 |
| 2026 | No (100 %) | No (100 %) | Sin resolución: se lee Δτ (sección 3) |

**El zoom de hoy no pasa la compuerta 4** y, sin la corrección del juego aparte (g_M, g_A, c_0, c_V, c_r y el tope del spread), no puede pasar en 2010 ni por porcentaje en 2026. Si la compuerta se mantiene como está, desde 2026 el zoom solo puede entrar como prueba de estrés leída en Δτ, que es lo que ya decía la arquitectura («el zoom queda solo para pruebas de estrés desde 2026»). Esta medición no cambia ninguna regla de Steven ni agrega una perilla (regla 6 de la sección 4.5).

## 5. El enganche que falta (lo debe aprobar Steven)

Es el enganche 1 de M9: **`createWorld({ seed, policy, anclas, parametros })`**, con valores neutros que dejen la huella idéntica (sin `anclas`: el año base de hoy). Campos exactos:

- **`anclas`**
  - `anio` (2010, 2014 o 2026);
  - `deuda_bruta_pib` → `P.initialDebtGDP` (hoy fijo en 0,55);
  - `balance_primario_pib` → debe fijar el balance primario *por dato*: hoy solo se logra moviendo `P.targetRevenue`, que es un parámetro de calibración;
  - `composicion_deuda` → `P.fxShare` y `P.multiShare` (de M2);
  - `tasas_del_saldo` → `iDom`, `iFx`, `iMulti` de `initDebt` (hoy 7,5 %, 5,5 % y 4,5 %; la regla de M9 las despeja para la tasa implícita del GNC: 7,1 % en 2010 y 5,5 % en 2014);
  - `spread_previo` → `w.debt.spread` y `w.macro.prevSpread` (EMBIG: 172, 196 y 198 pb);
  - `z_anc` → término nuevo en `commonZ` de `src/debt.js`, que decae 0,95 por trimestre;
  - `nota` → `w.debt.rating` inicial;
  - `tasa_mundial` → `w.macro.rf` (Tesoro a 5 años);
  - `inflacion`, `deficit_suavizado` (`w.macro.deficitGDP`, hoy 0,05), `aprobacion` (`w.macro.approval`: 63,1 % en 2010 y 43,5 % en 2014) y `indice_petroleo` (1 en el ancla);
  - `desempleo_por_region` e `informalidad_por_region` → `u0` de `REGIONS` y el estado inicial de las regiones (desempleo nacional de ancla: 11,98 %, 9,40 % y 8,89 %); estado de seguridad desde M4 (`S_r0`).
- **`parametros`** (el juego aparte): `gM`, `gLF`, `gA`, `maxSpread` y los coeficientes de `commonZ`, hoy escritos a mano en `src/debt.js` (−4,3; 3,5; 12; 6; 3; −0,8; 8; 10, más el término del VIX que no existe); `P.rf0` si la media de la tasa cambia.

Dos enganches más, de la misma tabla de M9, quedan fuera de esta medición: el 2 (series observadas de tasa, Brent y VIX en lugar del AR(1)) y el 7 (regla fiscal de M9.23, la línea de referencia).

## 6. Lo que la emulación no logra

- **No re-ancla el estado de la Colombia estilizada**: desempleo (10,5 % en las tres anclas frente a 11,98 %, 9,40 % y 8,89 %), informalidad (53 %), aprobación (45 %), infraestructura, capital humano y seguridad regionales. Esto es el trabajo de M2, M3, M4 y M5 en el enganche real.
- **No cambia los intereses del saldo** (7,5 %, 5,5 % y 4,5 %) ni la composición (35 % en dólares, 12 % multilateral).
- **z^anc entra por `w.debt.reputation`**, que se comporta igual en el decaimiento pero no es el parámetro de `commonZ`; una reestructuración la lleva a 1,2 y borra el ancla. La bisección sobre 10 semillas deja el spread de 2014 en 197,9 pb (el objetivo es 196).
- **El balance primario se logra calibrando `P.targetRevenue`** (promedio de 20 semillas; el primer trimestre varía unos ±0,2 puntos entre semillas), no por dato; la mediana de 2026 sale un trimestre después que en la copia con enganches (8 frente a 7), y esta medición no separa si es por esto.
- **Petróleo y tasa siguen el AR(1) de Steven** con media de 4 % para la tasa; los procesos observados (enganche 2) mueven mucho el resultado: 2010 a 0,5 % y 2014 a 91,5 % en la exploración del 5-dic.
- **No hay corrección de la deriva ni A1 ni regla fiscal**: son las cifras de «antes».

## 7. Costo y reproducción

7.800 corridas de 40 trimestres en 56 s en este equipo: **6,6 ms por corrida** (mil semillas por ancla y variante, unos 6,6 s). `node tools/pruebas.js deriva` corre las pruebas (intervalos contra valores conocidos, compuerta con el límite superior, conteo del primer default con la semilla sin default como 41, Δτ pareado y restauración de `P` y `REGIONS`) y comprueba que cada mutante las rompa (8 pruebas y 8 mutantes). `node tools/regresion.js` sigue dando «Sin regresión».

## Pendientes

1. Aprobación de Steven del enganche 1 (y de los enganches 2 y 7 si se quiere la lectura completa).
2. Repetir con el enganche real y con la corrección del juego aparte: la compuerta se juzga con esa deriva, no con esta.
3. Repetir con las series observadas de tasa y petróleo desde 2010 y 2014, y con A1 prendido como sensibilidad.
4. Correr la regla fiscal como línea de referencia desde 2026 cuando exista el enganche 7.
