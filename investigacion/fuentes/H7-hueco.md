# H7 · Hueco de fuentes: EMBI de Colombia y tasa de la Reserva Federal (módulos «fiscal» y «externo»)

> Agente hueco-7 · 5-dic-2026 · Catálogo: `datos/catalogo/H7.json` (19 entradas, formato del encargo; los ids llevan el prefijo `h7-`) · Muestras descargadas solo en `trabajo-local/fuentes/hueco-7/`, nunca en el repo. Los scripts de análisis están en `trabajo-local/scripts-h7/`.

**Aviso de alcance.** El cupo de búsquedas web de la sesión estaba agotado desde antes de que yo pudiera buscar (el aviso es del sistema). Por eso todo lo que sigue sale de lecturas directas de URL: las que traía el encargo, las que salen de los metadatos y del código de los propios portales, y las de DOI que verifiqué en Crossref. No busqué artículos nuevos ni paquetes de replicación. Lo que dependa de buscar queda en «Qué falta».

## 0. Resultado en breve

1. **El EMBI de Colombia es más largo de lo que decía el encargo.** El BCRP publica también una serie **diaria**, `PD04715XD`, del **2-ene-1998 al 3-sep-2026** (7.480 días con dato), además de la mensual `PN01133XM` (ago-2006 a sep-2026). Se encontró recorriendo el CSV de metadatos del BCRP (17.167 series). La mensual y el promedio de la diaria coinciden en los 242 meses comunes (diferencia media absoluta de 0,19 pb). Con eso el spread de M2 y M9 ya no se ancla solo en calificaciones: queda cubierto **1998-2026**. Sigue sin fuente abierta el tramo 1970-1997.
2. **No estaba en SUAMECA y no lo estará.** Revisé el catálogo completo de SUAMECA (6 categorías): no tiene EMBI, CDS ni riesgo país. Lo que sí tiene y F02 no había abierto: las tasas cero cupón de los TES a 1, 5 y 10 años en pesos y en UVR (diarias, 2003-2026), la tasa Prime de EE. UU. (diaria desde 1987) y el saldo de la deuda externa (mensual, 2001-2025).
3. **La tasa de la Reserva Federal se baja sin navegador.** `FEDFUNDS` (mensual, jul-1954 a nov-2026, 869 meses) y `DFF` (diaria) salen de FRED con `curl`. En mis pruebas el corte de conexión lo causa el User-Agent de navegador (`-A "Mozilla/5.0"`); con el `curl` por defecto responde 200. Comparé los 869 meses con el archivo oficial de la publicación H.15 de la Reserva Federal: **0 diferencias**.
4. **Contra el motor.** Con estas series se puede por primera vez contrastar el mercado de deuda del motor con datos. Lo medido (sección 4 y 6): el spread de arranque del motor (220 pb) cae dentro de lo observado en 2026 (de 273 pb en dic-2025 a 198 el 3-sep-2026); **el coeficiente +10 de la tasa de EE. UU. en el riesgo percibido tiene el signo contrario al de la asociación observada en cambios** (-62 pb por punto porcentual en cambios diarios, 1998-2026), y la asociación se debilita al agregar el VIX; el tope de spread del motor (4.000 pb) es 3,7 veces el máximo observado desde 1998 (1.076 pb).

## 1. Qué existe

**A. El EMBIG de Colombia.** Diferencial de rendimiento del índice de bonos soberanos de mercados emergentes de JPMorgan (EMBI Global). El BCRP lo retransmite con fuente declarada «Reuters, JPMorgan». Hay dos frecuencias: diaria desde 1998 y mensual (promedio del mes) desde ago-2006. Junto al de Colombia vienen las series de Perú, Argentina, Brasil, Ecuador, México, Venezuela, Chile, América Latina y emergentes, en ambas frecuencias (en la diaria, Chile desde may-1999; en la mensual, Chile y emergentes desde ene-2017). Con el agregado latinoamericano se separa lo común de lo idiosincrático.

**B. Tasas de EE. UU.** Tres rutas que coinciden: la tasa efectiva de fondos federales y los rendimientos del Tesoro a 5 y 10 años en FRED (desde 1953-54), el archivo oficial de la Reserva Federal (H.15, XML de descarga masiva) y el BCRP (Tesoro a 5, 10 y 30 años diarios desde 1997-2000). SUAMECA agrega la tasa Prime desde 1987.

**C. TES.** Curva cero cupón del Banco de la República, pesos y UVR, a 1, 5 y 10 años, diaria desde el 2-ene-2003.

**D. Contexto de riesgo global.** El VIX de la CBOE (diario, desde 1990, vía FRED). No lo pedía el encargo; lo agrego porque sin él la tasa de EE. UU. aparece explicando lo que es aversión al riesgo (sección 6).

**E. Estudios.** Tres referencias con DOI verificado en Crossref (Uribe y Yue 2006; Kaminsky 2002; Longstaff, Pan, Pedersen y Singleton 2011). No leí los textos: solo el resumen de Longstaff y otros (un componente global explica el 64 % de la variación de los spreads soberanos y la prima de riesgo es cerca de un tercio del spread). Los otros dos quedan como lectura pendiente, sin valores extraídos.

## 2. Columna vertebral

1. **`PD04715XD`: EMBIG Colombia diario, 1998-2026** (`h7-bcrp-embig-colombia-diario-pd04715xd`). Entrada y calibración del spread de M2 y M9; validación de los estudios de eventos de calificación.
2. **`PN01133XM`: EMBIG Colombia mensual, 2006-2026** (`h7-bcrp-embig-colombia-mensual-pn01133xm`). Llega hasta fin de sep-2026 (la diaria se queda en el 3-sep). Es la que cita el encargo; sirve de contraste y de ancla mensual.
3. **FEDFUNDS, GS5 y GS10 de FRED** (`h7-fred-fedfunds-dff-tasa-efectiva-fondos-federales`, `h7-fred-gs5-gs10-rendimiento-tesoro-mensual`), con la H.15 como control (`h7-fed-h15-descarga-masiva-xml`). Es `rf` del motor: trayectoria observada para la prueba de re-anclaje y calibración de su AR(1). Para una deuda de 6 años (`maturityQ` = 24 trimestres) corresponde el Tesoro a 5 años más que la tasa de un día.
4. **TES cero cupón de SUAMECA** (`h7-suameca-tes-cero-cupon-2003-2026`). Tasa interna observada, a contrastar con `iDom` y con la fórmula de emisión nueva del motor.
5. **VIX** (`h7-fred-vixcls-indice-volatilidad-cboe`). Control para separar el efecto de la tasa de EE. UU. del de la aversión al riesgo global.
6. **Calificaciones del IRC** (ya catalogadas en F02: `f02-irc-calificacion-credito-historica-1993-2026`). Las fechas de mi estudio de eventos y de los regímenes salen de ahí.

## 3. Tabla de fuentes

| Fuente (id) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| BCRP, EMBIG Colombia diario `PD04715XD` (`h7-bcrp-embig-colombia-diario-pd04715xd`) | nacional-diario, 2-ene-1998 a 3-sep-2026 | abierto, api (JSON) | entrada, calibracion, validacion | alta |
| BCRP, EMBIG Colombia mensual `PN01133XM` (`h7-bcrp-embig-colombia-mensual-pn01133xm`) | nacional-mensual, ago-2006 a sep-2026 | abierto, api (JSON, CSV) | entrada, calibracion, validacion | alta |
| BCRP, EMBIG de pares y agregados, diario (`h7-bcrp-embig-pares-latam-emergentes-diario`) | nacional-diario, 1998-2026 | abierto, api | entrada, validacion | alta |
| BCRP, Tesoro de EE. UU. 5, 10 y 30 años (`h7-bcrp-tesoro-ee-uu-diario-5-10-30`) | nacional-diario, 1997/2000-2026 | abierto, api | entrada | alta |
| BCRPData, API y metadatos (`h7-bcrpdata-api-metadatos-condiciones`) | catálogo de 17.167 series | abierto, api y CSV | estructura | alta |
| FRED, FEDFUNDS y DFF (`h7-fred-fedfunds-dff-tasa-efectiva-fondos-federales`) | mensual 1954-2026 y diaria | abierto, csv | entrada, calibracion | alta |
| Reserva Federal, H.15 descarga masiva (`h7-fed-h15-descarga-masiva-xml`) | diaria 1954-2026, mensual 1953-2026 | abierto, xml (se retira en 2027) | entrada, calibracion, validacion | alta |
| FRED, GS5 y GS10 (`h7-fred-gs5-gs10-rendimiento-tesoro-mensual`) | mensual 1953-2026 | abierto, csv | entrada, calibracion | alta |
| FRED, VIXCLS (`h7-fred-vixcls-indice-volatilidad-cboe`) | diario 1990-2026 | abierto, csv; con derechos de la CBOE | entrada, validacion | alta |
| SUAMECA, TES cero cupón (`h7-suameca-tes-cero-cupon-2003-2026`) | diario 2003-2026 | abierto, api interna | entrada, calibracion, validacion | alta |
| SUAMECA, tasa Prime (`h7-suameca-prime-tasa-externa-1987-2026`) | diario 1987-2026 | abierto, api interna | entrada | media |
| SUAMECA, deuda externa (`h7-suameca-deuda-externa-saldo-2001-2025`) | mensual 2001-2025 | abierto, api interna | calibracion, validacion | alta |
| SUAMECA, catálogo sin EMBI (`h7-suameca-catalogo-sin-embi`) | resultado negativo | — | estructura | alta |
| Banrep, series históricas (`h7-banrep-series-estadisticas-historicas-colombia`) | bloqueada por captcha | pendiente | calibracion | media |
| Banco Mundial API, GEM y GFD sin spread soberano (`h7-bancomundial-api-gem-gfd-sin-spread-soberano`) | resultado negativo | — | estructura | alta |
| FRED, ICE BofA y OCDE Colombia: no útiles (`h7-fred-ice-bofa-y-ocde-colombia-no-utiles`) | resultado negativo | — | estructura | baja |
| Uribe y Yue (2006) (`h7-uribe-yue-2006-country-spreads`) | estudio, texto no leído | pago (sin verificar) | parametro, validacion | alta |
| Kaminsky (2002) (`h7-kaminsky-schmukler-2002-calificaciones-y-riesgo-pais`) | estudio, texto no leído | pago (sin verificar) | parametro, validacion | alta |
| Longstaff y otros (2011) (`h7-longstaff-pan-pedersen-singleton-2011-riesgo-soberano`) | estudio, resumen leído | pago (sin verificar) | parametro, validacion | alta |

## 4. Cifras ancla medidas por mí

Son cálculos propios sobre las muestras descargadas el 5-dic-2026; no vienen de un estudio. Los scripts están fuera del repo. **Son asociaciones, no efectos causales.**

**4.1 Nivel del EMBIG Colombia por régimen de calificación** (diario, pb; fechas de las agencias de F02):

| Régimen | Periodo | Días | Media | Mediana | p10 | p90 |
|---|---|---|---|---|---|---|
| Las tres con grado de inversión | 2-ene-1998 a 10-ago-1999 | 418 | 528 | 524 | 290 | 766 |
| Moody's lo pierde; S&P y Fitch lo mantienen | 11-ago-1999 a 20-sep-1999 | 29 | 684 | 685 | 635 | 722 |
| Solo Fitch lo mantiene | 21-sep-1999 a 16-mar-2000 | 128 | 506 | 508 | 428 | 603 |
| Ninguna con grado de inversión | 17-mar-2000 a 15-mar-2011 | 2.868 | 392 | 359 | 165 | 686 |
| Transición (S&P, luego Moody's y Fitch) | 16-mar-2011 a 21-jun-2011 | 70 | 151 | 150 | 144 | 159 |
| Las tres con grado de inversión | 22-jun-2011 a 18-may-2021 | 2.585 | 202 | 190 | 143 | 280 |
| S&P pierde el grado el 19-may-2021 (Fitch el 1-jul-2021); solo Moody's lo mantiene | 19-may-2021 a 3-sep-2026 | 1.382 | 323 | 319 | 248 | 403 |

Todo 1998-2026: mediana 267 pb; p10 160; p90 595; p99 885; máximo 1.076 (24-sep-2002); mínimo 95 (18-jun-2007). El spread supera 400 pb en el 25 % de los días, 500 en el 16 % y 700 en el 4 %. Dentro de «ninguna con grado» hay dos épocas: 2000-2007 con media 443 y 2010 a mar-2011 con media 182; la calificación explica poco por sí sola, el ciclo global pesa más.

**4.2 Anclas de M9.** Cierre del último día del año y media diaria del año: 2010, 172 y 189 pb; 2014, 196 y 167; 2026, 198 (3-sep) y 232 (1-ene a 3-sep). Promedios mensuales de dic-2010, dic-2014 y sep-2026: 161, 200 y 207. Tasa de fondos federales y Tesoro a 5 y 10 años en las mismas anclas (mensuales): dic-2010, 0,18; 1,93; 3,29; dic-2014, 0,12; 1,64; 2,21; nov-2026, 3,88; 4,77; 4,97. En dólares, Colombia pagaba al 3-sep-2026 unos 6,75 % (Tesoro a 10 años 4,77 más 1,98 de spread).

**4.3 Estudio de eventos diario de calificaciones** (16 cambios con fecha, 1999-2026, de Moody's, S&P y Fitch según el IRC: 9 rebajas y 7 alzas). Diferencia entre el cambio del EMBIG Colombia y el del EMBIG América Latina, desde el último día antes del evento hasta 1, 5 y 20 días hábiles después:

| Evento | A 1 día | A 5 días | A 20 días |
|---|---|---|---|
| Rebajas (9): diferencia media, pb | +9,9 | +6,2 | +17,0 |
| Rebajas: veces con el signo esperado | 7 de 9 | 4 de 9 | 4 de 9 |
| Alzas (7): diferencia media, pb | -5,3 | -2,4 | -4,7 |
| Alzas: veces con el signo esperado | 7 de 7 | 3 de 7 | 4 de 7 |

Lo que se ve: el efecto del día es pequeño y del lado esperado; la mediana a 5 y 20 días es cero. Las pérdidas del grado de inversión de 2021 mueven el spread de Colombia +5 (S&P) y +8 pb (Fitch) a 1 día frente a América Latina, y +8 y +13 a 20 días. **Pero en los seis meses siguientes sube más:** de jun-2021 (243,5 pb) a dic-2021 (346,5), +103 pb contra +35 del agregado latinoamericano, +69 de Brasil, +5 de Perú y +20 de México (promedios mensuales). Es la versión lenta del «precipicio», confundida con el paro nacional, la reforma tributaria retirada y el ciclo electoral de 2022. Las rebajas de 2025-2026 no suben el spread: el de Colombia baja en los 20 días siguientes a la de Moody's (-45) y a la de S&P (-50) junto con el agregado. Esto responde en primera pasada al punto 4 de la lista «Qué falta» de `docs/CHOQUES-MOTOR.md`. No es un estudio formal: la serie es de cierre diario, no hay ventanas intradía, la fecha de anuncio puede ser después del cierre, el agregado latinoamericano incluye a Colombia, y la fecha del 26-jun-2025 sale de una tabla del IRC que lista a Moody's y a S&P ese mismo día (conté un solo evento).

**4.4 Asociación con la tasa de EE. UU.** Cambio del EMBIG Colombia (pb) sobre cambio del rendimiento del Tesoro a 10 años (puntos porcentuales), errores de Newey-West:

| Frecuencia y periodo | Pendiente | Error | R2 |
|---|---|---|---|
| Diario, 1998-2026 (n = 7.319) | -61,7 | 3,3 | 0,117 |
| Diario, 1998-2005 | -83,6 | 6,6 | 0,109 |
| Diario, 2006-2019 | -66,6 | 4,2 | 0,232 |
| Diario, 2020-2026 | -25,3 | 6,6 | 0,035 |
| Mensual (fin de mes), 1998-2026 (n = 338) | -53,6 | 20,0 | 0,065 |
| Mensual, 2020-2026 | -3,6 | 20,7 | 0,001 |
| Trimestral (promedios), 1998-2026 (n = 112) | -64,3 | 26,8 | 0,096 |
| Trimestral, 1998-2026, **con el VIX**: Tesoro; VIX | -28,7; +7,96 por punto | 17,8; 1,04 | 0,44 |
| Trimestral, 2006-2026, con el VIX: Tesoro; VIX | -16,9; +6,46 | 11,6; 1,05 | 0,64 |
| **Niveles** trimestrales, 1998-2026 (n = 113) | **+73,8** | 17,3 | 0,34 |

La relación en niveles es positiva (tasas y spreads altos en 1998-2002 y en 2022-2023) y en cambios es negativa o nula. Con el VIX como control, la tasa deja de ser significativa. Parte del signo negativo diario es mecánica: el spread es rendimiento del emisor menos Tesoro, así que si el Tesoro baja de golpe el spread sube mientras el rendimiento del emisor no se ajusta, y los cierres no son simultáneos. Con el cambio mensual del agregado latinoamericano como regresor, la pendiente de Colombia es 0,70 (error 0,06; R2 0,78).

**4.5 Persistencia y volatilidad.** Del logaritmo del spread: AR(1) diario 0,9983 (vida media de unos 416 días hábiles) y AR(1) mensual 0,945 (error 0,021; residuo 0,112). Desviación estándar del cambio diario: 15,4 pb (1998-2005), 7,9 (2006-2019), 8,0 (2020-2026).

**4.6 La tasa de EE. UU. frente al `rf` del motor** (AR(1) sobre promedios trimestrales; el motor usa media 4 %, rho 0,92 y sigma 0,25 pp):

| Serie y periodo | Media | Rho | Sigma, pp por trimestre |
|---|---|---|---|
| Fondos federales 1990-2026 | 2,89 | 0,964 | 0,44 |
| Fondos federales 1970-2026 | 4,88 | 0,970 | 0,90 |
| Tesoro a 5 años 1990-2026 | 3,77 | 0,963 | 0,42 |
| Tesoro a 5 años 2000-2026 | 2,81 | 0,940 | 0,38 |
| Tesoro a 10 años 1990-2026 | 4,25 | 0,966 | 0,36 |

La tasa observada es más persistente y más volátil que el `rf` del motor (rho 0,94 a 0,97 contra 0,92; sigma 0,36 a 0,90 pp contra 0,25). Las medias con rho cercano a 1 se estiman mal: léanse como descripción.

**4.7 TES en pesos** (SUAMECA, cero cupón; pp):

| Fecha | 1 año | 5 años | 10 años | 10 años menos Tesoro 10 años |
|---|---|---|---|---|
| 2-ene-2003 | 10,75 | 15,42 | 14,69 | 10,66 |
| 31-dic-2010 | 4,38 | 7,32 | 8,26 | 4,96 |
| 31-dic-2014 | 4,94 | 6,31 | 7,50 | 5,31 |
| 27-nov-2026 | 12,16 | 13,42 | 13,74 | 8,81 |

**4.8 Deuda externa** (SUAMECA): 211.584 millones de USD en sep-2025 (48,58 % del PIB), 118.135 del sector público y 93.450 del privado; en ene-2001, 36.431 millones (37,35 %).

## 5. Qué pieza del motor alimenta cada serie

Las ecuaciones son las de `src/debt.js`, `src/config.js` y `src/model.js` (motor actual, M9). Para M2, la reacción fiscal y la deuda por identidad usan estas mismas series como entrada.

| Pieza del motor | Qué hace | Serie que la alimenta | Clase de uso |
|---|---|---|---|
| `m.rf = rf0 + 0,92 (rf - rf0) + 0,0025 ε`, `rf0 = 0,04` | Tasa mundial exógena, AR(1) | FEDFUNDS, GS5 y GS10; H.15 como control | Entrada (trayectoria observada para el re-anclaje de 2010, 2014 y 2026) y calibración de rho y sigma |
| `commonZ` = -4,3 + 3,5 (deuda/PIB - 0,6) + 12 (déficit/PIB - 0,04) + … + **10 (rf - rf0)** + reputación | Riesgo percibido común (logit de la probabilidad anual de default) | EMBIG diario, Tesoro, VIX | Parámetro y validación: signo y tamaño del término de `rf`; intercepto contra los niveles por régimen |
| `ratingFromP`: umbrales 0,4 %, 0,9 %, 1,8 %, 3,5 %, 7 %, 15 % | Pasa de p a nota | Niveles por régimen (4.1); fechas del IRC | Calibración |
| `quote`: spread = el mínimo `s` con el que la demanda de los prestamistas cubre el saldo; `maxSpread = 0,40` | Formación del precio | Distribución del EMBIG (p99 885 pb; máximo 1.076) | Validación de la cola |
| `desiredHolding` con `mandate` por calificación (precipicio: la demanda global baja de 1 a 0,8 al pasar de BBB a BB+) | Ventas forzadas al bajar de nota | Estudio de eventos (4.3) | Validación |
| `issue`: `iNewFx = rf + s`; `iNewDom = rf + s + exceso de inflación esperada + 1 pp` | Costo de la deuda nueva | EMBIG más Tesoro (dólares); TES (pesos) | Validación del nivel |
| `initDebt`: spread 0,022, calificación BB+, `iDom` 7,5 %, `iFx` 5,5 %, `iMulti` 4,5 %, `maturityQ` 24 | Estado de arranque | Anclas de 4.2 y 4.7 | Calibración de arranque por ancla |
| `rcap = rf + spreadPass (0,7) · spread + …` | Pasa el spread al costo de capital de las empresas | **Sin fuente**: falta el spread corporativo de Colombia | Pendiente |
| Compuerta 4 de M9: statu quo con menos de 20 % de default a 40 trimestres, desde 2010, 2014 y 2026 | Corrige la deriva | Trayectorias observadas 2014-2024 de spread, `rf` y TES para la prueba de re-anclaje | Validación |

## 6. Lo que estos datos dicen sobre el motor

Para recalibrar el spread en el juego de parámetros aparte (no tocar `config.js`):

1. **El nivel de arranque cuadra.** 220 pb (0,022) con calificación BB+ está dentro de lo observado en 2026 (mínimo mensual de 187,5 en jul-2026; 273 en dic-2025; 198 el 3-sep). Las anclas de 2010 y 2014 piden 160 a 200 pb.
2. **El signo de `rf` en `commonZ` no tiene respaldo.** El término +10 (rf - rf0) sube el riesgo cuando suben las tasas de EE. UU. En los datos, los cambios van en sentido contrario o no se distinguen de cero una vez controlado el VIX. Se justifica solo por un canal de financiamiento de largo plazo que estos datos no identifican. Recomendación: en el juego aparte, probar el coeficiente en cero y con rango amplio, y agregar un choque de aversión al riesgo global (el VIX, o un factor común como el de Longstaff y otros), que es lo que explica la co-movimiento (R2 de 0,44 a 0,64).
3. **`rf` es poco volátil y poco persistente frente a los datos** (sección 4.6). En 2010 y 2014 la tasa estaba en 0,1 a 0,2 %; con rho 0,92 el motor la haría subir a unos 3,9 % en 40 trimestres. Desde 2010 no ocurrió: en 2020 la tasa observada iba de 0,05 a 1,6 %. Desde 2014 sí llegó a ese nivel hacia 2023-2024 (4,48 % en dic-2024), pero después de 2022 y no de forma gradual. La prueba de re-anclaje exige usar la trayectoria observada, no el AR(1).
4. **El tope de 4.000 pb no tiene contraparte.** Cuando la demanda no alcanza, `quote` devuelve `maxSpread`; ese salto no se parece a ninguna observación colombiana desde 1998. Para la deriva (36 % de default a 40 trimestres en el statu quo), vale la pena medir cuántas partidas pasan de 1.000 pb: en Colombia se superó solo 20 días, en sep-1998 y sep-oct-2002.
5. **El precipicio del grado de inversión es lento en los datos.** No hay salto de días (4.3); el spread sube unos 100 pb en seis meses y con otras causas encima. El motor lo concentra en un trimestre vía `mandate`.
6. **Parte del spread no es probabilidad de default.** Si la prima de riesgo es cerca de un tercio del spread (Longstaff y otros), convertir spreads en `p` sin descontarla sobreestima el riesgo de impago.
7. **`iDom` y `iFx` de arranque** (7,5 % y 5,5 %) están por debajo de lo observado: la curva TES a 5 y 10 años pasa de 13 % en nov-2026 y el rendimiento en dólares es de unos 6,75 %. Si el zoom arranca desde 2026, hay que fijarlos con estas series.

## 7. Qué falta y trampas

**Qué falta**
- **EMBI de Colombia antes del 2-ene-1998** (1993-1997). No encontré fuente abierta. Los candidatos son las series históricas del Banco de la República (bloqueadas por captcha), compendios académicos y bases multilaterales, y hay que buscarlos con el cupo de búsqueda que aquí no tuve. La calibración de M2 en 1970-1997 sigue sin EMBI: queda con las calificaciones desde 1993 (F02) y los episodios de incumplimiento de Reinhart y Rogoff.
- **Series al día.** La diaria del BCRP termina el 3-sep-2026 (actualizada el 6-oct-2026) y la mensual en sep-2026. Faltan oct y nov de 2026.
- **CDS de Colombia, rendimientos en dólares de los bonos globales y spreads corporativos** (`spreadPass`). Sin fuente abierta verificada. Los ICE BofA de FRED solo dan 3 años de historia y son corporativos.
- **Parámetros de la literatura.** Las tres referencias no tienen valores extraídos salvo los del resumen de Longstaff y otros.
- **Composición del EMBIG y de «América Latina».** No se documenta en la respuesta de la API; el agregado incluye a Colombia.

**Trampas**
- La API del BCRP devuelve JSON con tipo de contenido `text/html`; las fechas diarias van como «02.Ene.98», septiembre como «Set» en la diaria y «Sep» en la mensual, y los vacíos como «n.d.».
- Los metadatos del BCRP están desactualizados frente a la API (PN01133XM dice «Ene-2007 a Dic-2025»; la API da ago-2006 a sep-2026). Manda la API.
- La API de SUAMECA no está documentada: la deduje del código JavaScript del portal. Puede cambiar sin aviso.
- La H.15 en XML y su Data Download Program **se retiran en 2027** (31-mar y 1-jul según el propio archivo). Usar FRED como ruta estable y guardar copia.
- **Derechos.** El BCRP permite reproducir citando la fuente, pero el dato es de JPMorgan y Reuters (responsabilidad del proveedor). El VIX está marcado «Copyrighted» (CBOE). El sitio del proyecto es público: publicar agregados y coeficientes, no las series diarias completas.
- Un EMBIG alto o bajo mezcla riesgo de Colombia, ciclo global y la composición del índice; no es la probabilidad de default del motor.

## Verificación

Hecha por mí el 5-dic-2026 con `curl -sSL` (GET, sin User-Agent propio) contra cada URL del catálogo; los resultados salen de `scripts-h7/verifica_urls.out`. Para las fuentes de datos clave descargué la muestra completa y la analicé.

| Qué | Resultado |
|---|---|
| API BCRP diaria `PD04715XD` (1998-1-2 a 2026-9-3) | 200, 314.377 B (`text/html` con cuerpo JSON). 7.827 filas pedidas desde 1997, 7.480 con dato; primer dato 2-ene-1998 (296), último 3-sep-2026 (198); sin huecos de 10 o más filas |
| Página BCRP `PD04715XD`, API mensual `PN01133XM` y su página | 200; 242 datos mensuales, ago-2006 a sep-2026 |
| Cruce diario contra mensual | 242 meses comparados; diferencia media absoluta 0,19 pb; la mayor es sep-2026 (la diaria tiene 3 días) |
| API BCRP `PD04708XD`, `PD04718XD`, `PD04719XD`, `PD04720XD`; descargadas además las demás de la familia (`PD04709` a `PD04714XD`, `PD38580XD`, `PD38581XD`, `PN01129` a `PN01138XM`) | 200 todas; `PN01139XM` y `PN01140XM` devuelven 35 B y no son datos |
| Ayuda de la API, condiciones de uso y CSV de metadatos del BCRP | 200; CSV de 6.892.840 B con 17.167 filas; fuente de `PD04715XD`: «Reuters, JPMorgan»; de `PN01133XM`: «Reuters» |
| FRED `FEDFUNDS`, `DFF`, `GS10`, `GS5`, `VIXCLS` (`fredgraph.csv`) | 200 `application/csv`; 869, 26.454, 884, 884 y 9.633 filas (VIX con 302 vacías por feriados) |
| FRED con User-Agent de navegador (`-A "Mozilla/5.0"`) | Se cuelga o la conexión se corta (reproducido); con `--http1.1` solo o sin opciones responde 200 |
| Reserva Federal H.15, página y `FRB_h15_xml.zip` | 200; 4.291.867 B, `Last-Modified` 4-dic-2026; el XML (71 MB) se analizó y su mensual de fondos federales coincide con FRED en los 869 meses, y su diaria llega a 3,89 % el 3-dic-2026, igual que `DFF` |
| SUAMECA: portada, catálogo (`CATALOGO_DATOS`), TES 1, 5 y 10 años pesos y UVR, Prime, deuda externa | 200 (la portada `text/html`; el resto `application/json`); catálogo de 6 categorías sin EMBI; TES a 10 años con 5.815 datos, último 13,74 % el 27-nov-2026; Prime 9.805 datos, último 7,00 el 4-dic-2026 |
| Banrep «Series estadísticas históricas» | 200 pero es una página captcha (16.044 B): **pendiente**; no se intentó eludir |
| Banco Mundial API: fuentes, indicadores de GEM (36) y GFD (108) | 200; sin EMBI ni spread soberano |
| FRED `BAMLEMCBPIOAS`; `BAMLEMRLCRPIUSOAS` y `IRLTLT01COM156N` | 200 con solo 795 filas desde 2023-12-05; los dos últimos devuelven 404 |
| Crossref: Uribe y Yue, Kaminsky, Longstaff y otros | 200; títulos, revistas, volúmenes y páginas confirmados; `doi.org` devuelve 200 (Uribe y Yue) y 403 a `curl` (Kaminsky; Longstaff y otros). Textos no leídos |
| Un cuarto DOI que recordaba (González-Rozada y Levy-Yeyati) | **Descartado**: Crossref mostró que ese DOI es de otro artículo (Caggese y Cuñat); no está en el catálogo |

**Muestras en** `trabajo-local/fuentes/hueco-7/` (91 MB en total, de ellos 6,9 MB de metadatos y 4,3 MB de la H.15; ninguna en el repo): `diaria/PD04715XD.json` y las demás diarias, `PN01129XM.json` a `PN01138XM.json`, `FEDFUNDS_fred.csv`, `DFF_fred.csv`, `GS5_fred.csv`, `GS10_fred.csv`, `VIXCLS_fred.csv`, `FRB_h15_xml.zip` y `h15x/`, `suameca/tes_15272.json` a `tes_15277.json`, `suameca/ser_88.json`, `suameca/ser_15329.json` a `ser_15332.json`, `suameca/catalogo.json`.

**Qué no pude verificar.** (1) Los textos de los tres estudios. (2) Si existe el EMBI de Colombia antes de 1998 en alguna fuente abierta (no hubo búsqueda web). (3) La metodología exacta del EMBIG en la ficha del BCRP (viene vacía); el «diferencial sobre bonos del Tesoro de EE. UU.» es la definición del índice, no un dato de la ficha. (4) Si las tres referencias tienen versión abierta. (5) Las fechas de calificación vienen de F02 (PDF del IRC de agosto de 2026, con filas recientes desactualizadas); no las recomprobé una por una. (6) El modo de actualización de la serie diaria del BCRP después del 3-sep-2026.

No hice commit.
