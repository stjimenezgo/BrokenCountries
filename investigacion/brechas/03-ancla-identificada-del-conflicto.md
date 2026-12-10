# Brecha 03 · El ancla identificada del conflicto: lo micro, lo agregado y la etiqueta «efecto»

> Agente `hueco-3` · 5-dic-2026 · Rama `contrafactuales-pnd` · Corrige y completa: `sintesis/03-contrafactuales.md` (TX-3, CF-1982-4, CF-2002-4), `temas/T08` (P4, P8, P9), `temas/T12` (P6, C6), `docs/motores/M2-nacion.md` (β_V) y `docs/ARQUITECTURA-MOTOR.md` §2.3 (M2) · Descargas y scripts en `trabajo-local/inv/hueco-3/` y `.../inv/hueco-3-scripts/` (nada en el repo salvo esta nota).

**Límites de esta pasada.** La cuota de WebSearch estaba agotada: todo salió de enlaces directos (DOI, repositorios, NBER, IDEAS, arXiv, Uniandes, Dataverse) y de un navegador para Cárdenas (2007) y la fe de erratas de Rozo. No se leyó el texto completo de Camacho y Rodríguez (JCR, SAGE devuelve 403) ni de Arias, Ibáñez y Zambrano en *World Development* (Elsevier); de ambos se leyó el resumen publicado y una versión anterior (capítulo de 2014 y documento CEDE 2014). Lo dudoso va marcado.

## 0. En una página

**Veredicto.** No existe en el banco, ni en lo que pude leer, una estimación identificada del efecto agregado del conflicto sobre la economía de Colombia. Los tres contrafactuales con etiqueta «efecto» (TX-3, CF-1982-4, CF-2002-4) deben pasar a «techo», peldaño 5, y salir de la atribución con Shapley. Con ellos salen de «efecto» todos los contrafactuales de conflicto de los siete planes de 1982 a 2006. Quedan 8 contrafactuales elegibles de los 11 actuales.

Cinco hallazgos sostienen el veredicto:

1. **La regresión que ancla todo no está en la versión publicada.** La elasticidad de la PTF a los homicidios (0,04; R² ajustado 0,39; t = −3,81) está en el documento de trabajo de 2001 (CID WP 83, p. 14) y **no** en Cárdenas (2007), que `M2-nacion.md` y la arquitectura citan como «publicado». La versión de 2007 la reemplaza por un VAR en diferencias con pruebas de Granger y por regresiones entre países. Las series son I(1) y el propio texto rechaza la cointegración (§3).
2. **El mejor estudio de planta fue corregido en mayo de 2026.** Rozo (2018) dio −0,39 de elasticidad del producto agregado a los homicidios. La fe de erratas del 21-may-2026 (REStat 108(3): 862) rehace las Tablas 1 y 3 por un error de archivo: la elasticidad del producto de las plantas pasa de −0,20 a entre −0,08 y −0,13 (errores estándar 0,07-0,08), el estadístico F de la primera etapa cae de 25-54 a 6,8 o menos y el número de firmas queda sin identificar (F ≈ 0 en dos columnas) (§2.1).
3. **Los demás estudios de planta no miden el conflicto agregado.** Camacho y Rodríguez miden la salida de plantas manufactureras (5,5 puntos porcentuales por desviación estándar de ataques en la versión de la revista; no 8,1), Pshisva y Suárez miden inversión de grandes firmas frente a secuestros de directivos (1,7 puntos por desviación estándar en la versión de 2010; no 0,57) y los propios autores dicen que «el efecto causal no está plenamente identificado»; Arias y otros miden hogares rurales. Ninguno entrega un efecto sobre la PTF (§2).
4. **Los estudios agregados no están identificados y los diseños municipales se contradicen.** Villa, Restrepo y Moscoso rechazan la exogeneidad estricta al 1 % y llaman a sus coeficientes «predicciones». Sobre el cese al fuego de 2014: De Roux y Martínez hallan +0,14 log de luces nocturnas en municipios de alta exposición a las FARC; Fajardo-Steinhäuser halla ceros «precisos» en luces, valor agregado, empleo formal y firmas; mi propia diferencia en diferencias sobre el valor agregado municipal del DANE (2011-2024p) da entre −4,5 % y +2,7 % según el diseño, casi todo dentro del error (§4).
5. **Lo identificado, agregado con una regla explícita, da mucho menos que los techos.** Con la regla de la §5, un cambio de 0,60 log en los homicidios (el de TX-3 en 1986-1998) vale entre 0 y 1,2 % del producto (central ≈ 0,6 %), frente a +8 %, +20 % y +41 % del canal de crecimiento de TX-3 y a 1,2-4,8 % de PTF de la cota de Cárdenas (2001).

**Qué cambia en la respuesta a «cuánto más rica sería Colombia sin conflicto».** La cifra de +20 % (rango +8 a +41 %) deja de ser un efecto: es un techo de peldaño 5 que supone que la pérdida no se recupera. Lo que sí respalda la evidencia identificada es del orden de 0 a 1-2 % del producto por el canal de las plantas manufactureras, más los costos que el banco ya cuenta por separado (gasto en seguridad, desplazamiento, mortalidad). El canal M4 → M2 queda con una banda ancha que incluye el cero.

## 1. Qué se reetiqueta ya, y qué pasa con Shapley

| Contrafactual | Etiqueta actual | Etiqueta propuesta | Motivo (una línea) |
|---|---|---|---|
| TX-3 · Paz temprana (planes 1982-2006) | «efecto», peldaño 2 | **«techo», peldaño 5** | Canal (a): asociación en niveles de series I(1) del WP de 2001. Canal (b): 0,3 / 0,54 / 2,0 puntos por año de estudios observacionales sin identificación; los propios autores lo dicen (§4.1). |
| CF-1982-4 · tregua sostenida y homicidios en 40 | «efecto», peldaño 2 | **«techo», peldaño 5** | Misma elasticidad 0,02-0,04-0,08 (PTF 0,9 / 1,9 / 3,7 %). |
| CF-2002-4 · homicidios en 70,4 | «efecto», peldaño 2 | **«techo», peldaño 5** | Misma elasticidad (PTF −0,8 / −1,6 / −3,1 %). |

Consecuencias, en cifras:

- **Elegibles para Shapley:** de 11 pasan a 8. Por plan: de 5 a 3 (CF-1990-1, CF-1994-4, CF-2010-3). Transversales: de 6 a 5 (TX-4, TX-6, TX-7, TX-8, TX-9). El texto de `03` §0 debe decir «3 «efecto» y 66 «techo»» por plan y «5 y 5» en los transversales.
- **Planes que pierden su único «efecto» de conflicto:** 1982 (CF-1982-4), 1986, 1990, 1994, 1998 y 2006 (solo TX-3) y 2002 (CF-2002-4 y TX-3). En la atribución, `conflicto_ilegalidad` debe aparecer como **«sin ancla identificada»**, no como cero ni como residuo: de lo contrario el conflicto queda subatribuido de forma silenciosa.
- **El archivo de máquina** `datos/contrafactuales_pnd.json` tiene los campos `etiqueta` y `peldano` en TX-3 (`transversales`, posición 2) y en los dos contrafactuales por plan; deben cambiar igual.
- **Procedencia (§1.6 de `03`).** Cárdenas (2001) sale de la lista de anclas que «pueden fijar magnitudes». Queda como «previo descriptivo» (cota). Un estudio, un rol: no se usa también como patrón (ya no lo era).
- **Lo que se conserva como techo:** los números de las tablas de CF-1982-4, CF-2002-4 y TX-3 (los cálculos aritméticos son correctos; ver Verificación). Cambia lo que significan.

## 2. Los estudios de planta, firma y hogar, leídos con su tabla

Tabla de lectura (cifras tal como las dan los textos; unidades al final de cada fila).

| Estudio | Muestra y medida de violencia | Identificación | Resultado principal | Qué mide en realidad |
|---|---|---|---|---|
| **Rozo (2018) y fe de erratas (2026)** [1][2] | 317 municipios, 16.776 plantas, 124.247 observaciones, EAM 1995-2010 (plantas con 10 trabajadores o más); tasa de homicidios por 100 mil | Variables instrumentales: voto por Uribe en 2002 × (año ≥ 2002); efectos fijos de planta o municipio y de año | Original: producción −0,20 (EE 0,03), firmas −0,19 (EE 0,07), suma −0,39. **Corregido: producción −0,0837 / −0,1275 / −0,1327 (EE 0,069 / 0,076 / 0,082; F 5,54 / 6,80 / 6,03); firmas −0,2129 (EE 0,340; F 5,17), −8,12 y −11,49 (F 0,00)** | Respuesta de planta formal urbana al **homicidio**, no al conflicto armado: la autora dice que su muestra tiene menos conflicto y que la correlación homicidios-conflicto no es significativa |
| **Camacho y Rodríguez (2013)** [4][5] | EAM 1993-2004, 296 municipios, 12.714 plantas, 35.506 observaciones; ataques de guerrilla y paramilitares por 100 mil (media 2,345; DE 2,384) | Efectos fijos de planta y año; instrumentos: operaciones antinarcóticos y laboratorios desmantelados rezagados | Revista: +1 DE de ataques → **+5,5 puntos porcentuales** de probabilidad de salida (0,28 DE). Capítulo de 2014: +0,22 DE (≈ 4,4 puntos); mínimos cuadrados: sin efecto. FARC 0,353 DE, ELN 0,476 DE, AUC no significativo | Salida de plantas manufactureras (4,2 % de salida media) en 296 municipios, 65 % de la muestra en cinco ciudades; el efecto es mayor en plantas jóvenes, pequeñas y de poco capital |
| **Pshisva y Suárez (2010)** [6][7] | ≈ 11.000 firmas de la Superintendencia de Sociedades, 32 departamentos, 1996/97-2003; secuestros de directivos por 100 mil | Mínimos cuadrados agrupados con efectos fijos (firma, año, industria, departamento); la identificación es la diferencia entre tipos de delito | Secuestros de directivos: **−1,332 (EE 0,496)** de inversión sobre activos por punto de la tasa; 1 DE = 1,30 → **−1,7 puntos** (inversión media: −0,3 % de los activos). Homicidios, ataques de la guerrilla y secuestros totales: sin efecto. Firmas victimizadas: −10,6 (EE 7,5), no significativo; no victimizadas: −1,186 (EE 0,461) | Inversión de grandes firmas formales. Los autores escriben (traducción): el efecto causal de la violencia sobre la inversión no está plenamente identificado en su estrategia |
| **Arias, Ibáñez y Zambrano (2019)** [8][9] | Hogares rurales (ELCA ola I; 3.760 observaciones en las tablas del documento de 2014; «4.800 hogares» en el resumen publicado), cuatro microrregiones; choques violentos y años de presencia armada | Pares de veredas contiguas con y sin presencia armada (discontinuidad espacial) y efectos fijos del par | Dos o tres tipos de choque: probabilidad de invertir −23,3 y −36,6 puntos. Presencia de 1-3 años: inversión −26,9 %; 4-6 años: +26 %; 7 o más: +83,6 %. Resumen publicado: los hogares «aprenden a vivir en medio del conflicto», con una trayectoria de ingreso más baja | Decisiones de uso del suelo e inversión de pequeños productores; versión de trabajo, no el texto de *World Development* |

### 2.1 Rozo (2018): leído completo, con su fe de erratas

- **Qué se leyó.** El PDF abierto (CC BY 4.0), el paquete de replicación (`doi:10.7910/DVN/8PTX1L`: README y *do-files*; la EAM es reservada, así que solo se replican la primera etapa y los controles públicos) y la fe de erratas del 21-may-2026, de acceso libre. El catálogo `F05` marca el artículo como «pago» y sin elasticidades: ambas cosas se corrigen aquí.
- **Instrumento.** `DS = Share Uribe 1ª vuelta × I[año ≥ 2002]`. La exclusión exige que los municipios que votaron por Uribe no hayan cambiado en otra cosa desde 2002 (ella revisa transferencias, otros gastos y tendencias previas). La reducción de homicidios que explota es la de la «Seguridad Democrática» (2002-2010), la misma caída que el banco usa en CF-2002-4.
- **La fe de erratas** dice (traducción) que la autora detectó un error de archivo que afectó los resultados de las Tablas 1 y 3; se rehicieron con una nueva submuestra aleatoria de firmas. La Tabla 2 (precios; −1,14 de elasticidad del precio del producto) **no aparece en la fe de erratas**; mientras no se lea el PDF de la nota no hay motivo para darla por cambiada ni por intacta.
- **Lectura.** Con F < 10 en todas las columnas (5,5 a 6,8), los instrumentos son débiles; con los controles completos el número de firmas queda sin primera etapa (F = 0,00 y coeficientes de −8 y −11). La elasticidad agregada «producción + firmas = −0,39» del artículo original **ya no existe**. El intervalo de 95 % del margen intensivo (columna 5) es [−0,29; +0,03].
- **Dónde aplica.** Manufactura formal en municipios urbanos y homicidio común. No es una estimación del conflicto armado.

### 2.2 Camacho y Rodríguez (2013): tres cifras para una misma pregunta

- T12 cita **8,1 puntos** (versión de 2010, resumen). El resumen de la revista dice **5,5 puntos o 0,28 DE** [4]. El capítulo de 2014 dice **0,22 DE** y «10 % más ataques → 10,3 % más tasa de salida» [5]. Con una salida media de 4,2 % y DE de 0,202, 0,22 DE son 4,4 puntos y 0,28 DE son 5,7 (la revista dice 5,5): las dos cifras recientes son coherentes entre sí; la de 8,1 no debe usarse.
- **Identificación.** Los mínimos cuadrados dan cero y los instrumentos dan un efecto grande: señal clásica de que el instrumento hace trabajo pesado. La exclusión (las operaciones antinarcóticos afectan la salida solo por los ataques) se argumenta y se prueba con una correlación entre el residuo y el otro instrumento, no se muestra la primera etapa en el capítulo. La aspersión y la erradicación pueden afectar directamente la economía local de las zonas cocaleras.
- **Aplicación al modelo.** La salida de plantas que más sube son las jóvenes, pequeñas y de poco capital, probablemente las menos productivas: al agregarse, ese tipo de salida no baja la PTF por sí mismo y puede subirla por selección. El efecto macro pasa por capital y trabajo destruidos, no por PTF (regla R6, §5).

### 2.3 Pshisva y Suárez: la versión de 2010 no es la de 2006

- La nota [7] (FEDS 2006) da **0,57 puntos** por DE (0,44 × 1,30), con inversión media de 0,29 %. El capítulo [6] da **1,7 puntos** (1,332 × 1,30) con inversión media de −0,3 %. La diferencia es de tres veces; el texto de 2010 no explica el cambio de muestra y de controles (la introducción dice 1997-2003 y las notas de las tablas dicen 1996-2003).
- Los autores condicionan sus propios resultados (traducción): la distribución de la violencia y de los secuestros en Colombia no es realmente aleatoria, así que el efecto causal no queda plenamente identificado.
- Sirve como evidencia de dirección y de canal (miedo de los directivos, no demanda, crédito ni costos administrativos) para firmas grandes.

### 2.4 Arias, Ibáñez y Zambrano: adaptación, no pérdida permanente

Lo útil para el modelo es la **dinámica**: la inversión cae en los primeros años de presencia armada y se recupera con la presencia prolongada (+26 % y +83,6 %). Eso apoya un factor de transferencia φ < 1 en el tiempo (§5): el efecto de corto plazo sobre la inversión no se acumula como una pérdida de crecimiento permanente. El resumen publicado añade «con una trayectoria de ingreso más baja», sin cifra.

## 3. Cárdenas (2007) abierto con navegador

El DOI `10.32468/Espe.5305` devuelve el PDF desde `repositorio.banrep.gov.co` en un navegador real (curl recibe el captcha de Radware); se bajó con la sesión del navegador. Resultado de la lectura completa (pp. 220-259):

| Punto | Cárdenas (2001), WP 83 | Cárdenas (2007), publicado |
|---|---|---|
| Regresión `ln PTF = 5,13 − 0,04 ln homicidios − 0,75 Gini + 0,004 crec. ALC` (t: 47,6; −3,81; −4,22; 2,53), R² ajustado 0,39 | **Sí** (p. 14; el autor la presenta como una «indicación parcial», traducción de *partial indication*) | **No está** |
| Prueba de relación homicidios-PTF | Mínimos cuadrados en niveles | VAR(12) de diferencias de logs, sin cointegración; Granger: homicidios → productividad p = 0,0011 (12 rezagos); productividad → homicidios p = 0,5207; área de coca → homicidios p = 0,0078 |
| Series | — | ADF de ln homicidios −1,23 (crítico −2,92) y de ln PTF −2,75 (−2,97): I(1); «se rechaza la hipótesis nula de cointegración» |
| Entre países, nivel (Tabla 4) | — | Homicidios 1995 negativo y significativo solo en la ecuación 4 (sin expropiación); instrumentos geográficos y de mortalidad; el modelo predice para Colombia un ingreso 41-57 % **menor** que el observado |
| Entre países, crecimiento (Tabla 5, ecuación 2) | — | ln homicidios: **−0,003 (t = −2,29)**, N = 123 país-décadas 1971-1999, R² 0,502, mínimos cuadrados agrupados |

Notas de lectura:

- **La elasticidad de 0,04 solo existe en la versión de 2001.** La ficha de M2 (`β_V`, línea 546) y la arquitectura (línea 162) la atribuyen a la versión de 2007: hay que citar el WP de 2001. T08 ya cita el WP, pero 03 y la arquitectura mezclan las dos.
- **Riesgo de regresión espuria (inferencia propia).** La regresión de 2001 pone en niveles dos series I(1) sin cointegración: en ese caso un R² de 0,39 y un t de −3,81 no distinguen una relación causal de una tendencia compartida. El autor, en 2007, la abandona por diferencias. El VAR(12) con dos variables sobre 1958-2005 deja unas 35 observaciones para 25 coeficientes por ecuación (cálculo propio): las pruebas de Granger tienen pocos grados de libertad.
- **La causalidad que afirma 2007 es predictiva.** «La evidencia sugiere una relación causal de las drogas al crimen y del crimen a la productividad» se apoya en pruebas de Granger y en funciones de impulso-respuesta, no en variación exógena.
- **Unidades del coeficiente de crecimiento.** El texto dice que «1 % más de homicidios reduce 0,3 puntos el crecimiento»; con −0,003 sobre `ln`, es 1 unidad de logaritmo (×2,72) la que cuesta 0,3 puntos por año. Para Δln = 0,60 serían −0,18 puntos por año (≈ −3,6 % de nivel en 20 años; cálculo propio). Es del mismo orden que la cota de PTF de 2001 (2,4 % a 0,04) y unas cinco veces menor que el valor central (+20 %) del canal (b) de TX-3.
- **Para M0 (`κ_diseño`).** Las fichas dicen «×0,5 y ×2 a Cárdenas 2007 por ser correlacional»: ese ancho es de la regresión de 2001, no de la versión publicada. Con el cero dentro del rango de β_V (0 / 0,02 / 0,04 / 0,08), M2 ya admite que el canal puede no existir.

## 4. Efectos agregados: lo que existe y lo que no

### 4.1 Villa, Restrepo y Moscoso (2014)

Panel departamental 1988-2009 (con Bogotá), efectos fijos, modelo de Solow-Swan con conflicto y crimen organizado [12]. ln del PIB departamental: **−0,04** por 1 % más de la pérdida de ingreso por ataques unilaterales de la guerrilla y **−0,36** por 1 % de la pérdida por secuestros. Reducir la actividad de la guerrilla en 100 % «aumentaría el crecimiento anual en 4,4 puntos» (IC 95 %: 0,5 a 8,3). Dicen que se rechaza al 1 % la condición de exogeneidad estricta y que por eso los estimativos «se interpretan tan solo como predicciones» (cita literal); la literatura previa carece de una estrategia de identificación «suficientemente creíble» (el texto dice que «no existe una estrategia de identificación de tales impactos o su dirección suficientemente creíble»). Tampoco hay cambio estadístico bajo el gobierno de 2003-2009 (Wald 1,51; p = 0,68). Es el techo de la banda de 0,3 a 4,4 puntos que T08 recoge de la presentación del DNP.

### 4.2 El cese al fuego de 2014 y el acuerdo de 2016

| Estudio | Diseño | Resultado | Lectura |
|---|---|---|---|
| De Roux y Martínez (2021) [13] | Diferencia en diferencias; cuartil alto de eventos de las FARC por 10 mil habitantes en 1996-2008 frente a los demás; efectos fijos de municipio y de departamento × tiempo; luces VIIRS 2012-2019; post = nov-2016 | Luces: **+0,140 log** (EE 0,025; trimestral) y +0,231 (EE 0,039; mensual). Crédito agrario a pequeños: +17 % sobre la media | El propio texto advierte (traducción) que la correlación de VIIRS con la actividad puede ser débil en zonas rurales. Documento de trabajo |
| Fajardo-Steinhäuser (2024, v2) [14] | FARC frente a ELN, 216 y 41 municipios, 2009-2019; post = 2015; efectos fijos de municipio y año | Luces −0,007 DE (EE 0,021); valor agregado del DANE per cápita −2,348 (EE 1,208, único significativo y negativo); empleo formal +0,002 (EE 0,004); entrada de firmas +0,177 (EE 0,329); índice de Anderson −0,004 (EE 0,038) | Ceros «precisos»; atribuye la falta de dividendo a la baja capacidad estatal. Luces armonizadas de Li y otros (con el salto de sensor de 2013-2014 de H4) |
| Potosí (2021), tesis [15] | Diferencia en diferencias, producción manufacturera | Nulo con ataques de las FARC como tratamiento; positivo con operaciones antinarcóticos | El resultado depende de la variable de conflicto que define el grupo de tratamiento |
| Muñoz (2024), tesis [16] | Diferencia en diferencias, recaudo municipal tras el cese de 2014 | Sin efecto en el recaudo agregado; baja el ICA y la sobretasa a la gasolina | Solo resumen |
| Martín y Rivera (2025), de T08 [22] | Control sintético, 15 donantes | Brecha de +0,036 a +0,107 log; valores p de placebo 0,27-0,53 | Sin significancia ordinaria |

Los dos diseños municipales más cercanos dan **signos opuestos** según el grupo de comparación («todos los demás» frente a «municipios del ELN»). Un diseño así no identifica un efecto: muestra que la comparación escogida decide la respuesta.

### 4.3 Estimación propia sobre el valor agregado municipal del DANE (exploratoria; no es ancla)

**Datos.** Valor agregado municipal 2011-2024p, 1.123 municipios, miles de millones de pesos corrientes (`anex-PIBDep-ValorAgreMuni-2011-2024p.xlsx`, ya localizado en H4; las sumas nacionales coinciden con las de H4: 562.283 en 2011, 959.792 en 2019 y 1.550.974 en 2024p). Exposición: eventos de las FARC (y del ELN) en el UCDP GED 26.1, 1996-2008, asignados a la cabecera más cercana de DIVIPOLA (distancia mediana 4,9 km; percentil 90: 20,4 km; 11.954 eventos); población de 2005 de las proyecciones del DANE. Código en `inv/hueco-3-scripts/` (`prep_panel.py`, `did.py`).

**Diseño.** Resultado: ln del valor agregado municipal. Efectos fijos de municipio y de año (o de municipio y de departamento × año). Errores agrupados por municipio. Tratamientos: (A) cuartil alto de eventos de las FARC por 10 mil habitantes (umbral 3,567; 280 de 1.118 municipios), al estilo de De Roux y Martínez; (B) municipios con algún evento de las FARC (664) frente a los que solo tienen eventos del ELN (73), al estilo de Fajardo-Steinhäuser; (C) continuo, ln(1 + eventos por 10 mil).

| Tratamiento | Ventana | Post | Efectos fijos | Coeficiente (EE) | t |
|---|---|---|---|---|---|
| A · cuartil alto | 2011-2019 | 2015 | municipio + año | −0,008 (0,016) | −0,48 |
| A · cuartil alto | 2011-2019 | 2015 | municipio + dpto × año | +0,018 (0,017) | +1,05 |
| A · cuartil alto | 2011-2023 | 2015 | municipio + dpto × año | +0,027 (0,019) | +1,45 |
| A · cuartil alto | 2011-2023 | 2017 | municipio + dpto × año | +0,027 (0,017) | +1,60 |
| A · sin municipios con ≥ 50 % de actividades primarias en 2011 | 2011-2019 | 2015 | municipio + dpto × año | −0,012 (0,014) | −0,92 |
| B · FARC frente a ELN-solo | 2011-2019 | 2015 | municipio + año | **−0,038 (0,021)** | −1,75 |
| B · FARC frente a ELN-solo | 2011-2023 | 2015 | municipio + año | −0,045 (0,026) | −1,74 |
| B · sin municipios primarios ≥ 50 % | 2011-2019 | 2015 | municipio + año | +0,002 (0,021) | +0,10 |
| C · continuo | 2011-2023 | 2017 | municipio + dpto × año | +0,015 (0,007) | **+2,00** |
| Placebo A (2011-2014; «post» = 2013) | | | municipio + año | −0,006 (0,015) | −0,39 |
| Placebo B | | | municipio + año | −0,010 (0,024) | −0,44 |

Estudio de eventos (A, año base 2014, municipio y año): 2011 +0,007 (0,021); 2012 +0,011 (0,015); 2013 +0,007 (0,009); 2015 −0,002 (0,010); 2016 +0,006 (0,014); 2017 +0,007 (0,016); 2018 −0,015 (0,016); 2019 −0,002 (0,016). En B los coeficientes posteriores van de −0,019 a −0,034 sin llegar a ser significativos.

**Lectura.**

1. De 24 especificaciones, una sola tiene t ≥ 2 y los coeficientes van de −4,5 % a +2,7 %: **no hay dividendo local medible en el valor agregado municipal tras el cese de 2014**, y tampoco una pérdida robusta. Las tendencias previas son planas.
2. **Escala nacional.** El cuartil alto de exposición produce 6,1 % del valor agregado municipal nacional en 2013 (5,9 % en 2019; 6,7 % en 2023). Con el intervalo de 95 % más favorable (+5,2 % a +6,4 %) el efecto local equivaldría a +0,3 % a +0,4 % del valor agregado nacional, frente a +12 % a +21 % de «dividendo» que implican 1,1-1,9 puntos por año durante una década (T08, A12). (El grupo B no sirve para esta escala: sus «tratados» producen 82 % del valor agregado.)
3. **Lo que este diseño no puede medir.** Una diferencia en diferencias resta lo común: no identifica el efecto nacional (confianza, inversión, gasto público) ni los derrames. Sirve como cota del efecto local relativo.
4. **Cuatro límites.** (i) El valor agregado municipal del DANE se reparte desde el departamental con indicadores de importancia económica (según Fajardo-Steinhäuser); la ficha metodológica no se abrió, así que parte de la variación municipal es asignada y el sesgo es hacia cero. (ii) Precios corrientes (los efectos de año absorben la inflación) y 2024 provisional. (iii) UCDP registra solo eventos con muertes y subestima el conflicto (H4 y F04: 1.928 eventos frente a 13.701 asesinatos selectivos del CNMH en 2002); la asignación a cabeceras añade ruido de medición. (iv) La caída del petróleo de 2014-2016 coincide con el cese: los efectos de departamento × año la controlan en parte, y quitar los municipios primarios mueve B de −3,8 % a +0,2 %.
5. **Procedencia.** Esta estimación no usa a Prem y otros (patrones 22 y 23, que estudian el mismo cese pero con otros resultados: líderes sociales y coca) ni su tratamiento; no usa a Dube y Vargas (patrón 18). Su rol propuesto es «previo descriptivo / prueba de placebo»: un estudio, un rol; no fija magnitudes ni es patrón hasta que una persona independiente la revise.

### 4.4 Lo que sigue sin existir

- **Control sintético o diferencia en diferencias del costo total del conflicto 1984-2016.** No encontré ninguno para Colombia (T08, carencias). Camino viable: control sintético departamental con el PIB departamental del DANE (`dane-pib-departamental`, 1980-2025), con los departamentos de menor exposición como donantes y con el cese de 2014 como evento; el dato existe, el trabajo no está hecho.
- **Identificación de la cuña de PTF.** Sin una serie oficial de PTF antes de 2005, el desplome de 1979-2002 solo se ve con la PWT y con Cárdenas.
- **Una estimación que separe conflicto armado de homicidio común.** Villa y otros muestran que las muertes del conflicto son una fracción de los homicidios y siguen otra dinámica; Rozo muestra que en su muestra urbana ni siquiera se correlacionan.

## 5. Regla para llevar lo micro a la PTF de M2, con su rango

**Principio.** Un efecto micro identificado en una población P sirve para el modelo en la proporción en que P pesa en la economía y en la medida en que sobrevive al agregar. La PTF solo recoge lo que no es capital ni trabajo. Para no contar dos veces (Buera, Kaboski y Townsend), el modelo debe publicar la diferencia entre la suma de efectos parciales y el efecto en M2, y probar si la cuña de PTF absorbe el canal (arquitectura §2.3, M2).

| Paso | Regla | Valores (bajo · central · alto) | Fuente del valor |
|---|---|---|---|
| R1 · Misma unidad | M4 emite, además de `conflicto`, la medida que usó cada estudio: homicidios por 100 mil (Rozo; Cárdenas), ataques por 100 mil (Camacho), secuestros de directivos por 100 mil (Pshisva). Cada elasticidad solo se aplica a su medida | — | Rozo [1]; [5]; [6] |
| R2 · Peso de la población de soporte, `s` | Participación en el valor agregado nacional de la población donde se identificó. Manufactura formal de 10 o más trabajadores | 0,10 · 0,15 · 0,15 (cota: 0,60 si se extrapolara a toda la actividad formal urbana) | Manufactura ≈ 15 % del PIB [5]; 296-317 municipios, 65 % en cinco ciudades; el 0,60 es supuesto |
| R3 · De planta a producto | `Δln Y = s × ε × Δln V × φ` | ε (producción, Rozo corregido): 0 · 0,13 · 0,133 | Erratum [2], columnas 4-5; 0 porque el intervalo incluye el cero |
| R4 · De producto a PTF | `Δln A = (1 − θ) × Δln Y`, con θ la parte que pasa por capital | θ = 0,28 · 0,19 · 0,10 | T08 P8 (Rubio; Vargas) |
| R5 · Transferencia micro-macro, φ | Fracción del efecto de planta que sobrevive al agregar. 0: la cuña lo absorbe; 1: pasa íntegro | 0 · 0,5 · 1 | **Supuesto**; sin estudio. Arias y otros apoyan φ < 1 en el tiempo |
| R6 · Salida de plantas (Camacho) | Entra a K y L, no a PTF: por selección el signo en PTF es ambiguo | PTF: 0 ± ancho simétrico | §2.2 |
| R7 · Inversión (Pshisva) | `ΔI/activos = −1,33 por punto de secuestros de directivos por 100 mil`, solo en grandes firmas; va a la tasa de inversión de M2, no a PTF | 0 · −0,57 · −1,7 puntos por DE (1,30) | Versiones de 2006 y 2010 [7][6] |
| R8 · Etiqueta | Todo lo que exceda la suma de las porciones micro se publica como «techo». El piso micro solo es de peldaño 2 en su porción y con instrumentos débiles | — | Arquitectura §2.2 |

**Aplicación a TX-3** (Δln V = ln(homicidios observados / 35); mismos homicidios que `03`):

| Plan | Δln V | Regla micro, central: s = 0,15; ε = 0,13; φ = 0,5 (producto / PTF) | Regla micro, alta: ε = 0,133; φ = 1 (producto / PTF) | Cota de Cárdenas (2001): PTF 0,02 / 0,04 / 0,08 × Δln V |
|---|---|---|---|---|
| 1982 | 0,148 | 0,14 % / 0,12 % | 0,30 % / 0,27 % | 0,30 / 0,59 / 1,19 % |
| 1986 | 0,599 | 0,58 % / 0,47 % | 1,19 % / 1,07 % | 1,20 / 2,40 / 4,79 % |
| 1990 | 0,855 | 0,83 % / 0,68 % | 1,70 % / 1,53 % | 1,71 / 3,42 / 6,84 % |
| 1994 | 0,580 | 0,57 % / 0,46 % | 1,15 % / 1,04 % | 1,16 / 2,32 / 4,64 % |
| 1998 | 0,663 | 0,65 % / 0,52 % | 1,32 % / 1,19 % | 1,33 / 2,65 / 5,30 % |
| 2002 | 0,305 | 0,30 % / 0,24 % | 0,61 % / 0,55 % | 0,61 / 1,22 / 2,44 % |
| 2006 | 0,047 | 0,05 % / 0,04 % | 0,09 % / 0,08 % | 0,09 / 0,19 / 0,38 % |

Para Δln V = 0,60: central 0,6 % del producto; alta 1,2 %; con el −0,39 original de Rozo (retirado) habría sido 3,5 %; extrapolando a toda la economía formal urbana (s = 0,60) y φ = 1, 4,8 %. El canal (b) de TX-3 (+8, +20 y +41 % del PIB por habitante de 2016) queda entre 7 y 34 veces por encima del valor alto de la regla micro (1,2 %), que ya es generoso. **Qué hacer con TX-3:** conservar las dos tablas (canal a y canal b) como «techo», añadir la columna de la regla micro como «piso micro (peldaño 2 en su porción)» y escribir la pregunta con la dosis separada: *homicidio común* y *conflicto armado* no son la misma variable.

**Lo que la regla no cubre** (se cuenta aparte o no se cuenta): gasto en seguridad (2,5 → 4,5 % del PIB, ya contabilizado en M2 y M3), mortalidad, desplazamiento y capital humano (Ibáñez; Rodríguez y Sánchez), y el sector informal y agropecuario (Arias y otros; Iglesias, Fulginiti y Perrin 2024, de T12). Cada uno necesita su propia fila con su propia unidad.

**Se aplica igual a otros «efecto» que van de planta a PTF.** CF-1990-1 (Eslava y otros 2013: selección de plantas por la apertura) tiene el mismo paso de planta a PTF; no se evaluó aquí.

## 6. Qué ficha o síntesis corrige o completa

| Archivo | Dónde | Corrección o complemento |
|---|---|---|
| `sintesis/03-contrafactuales.md` | §0 (líneas 9 y 13) | Cifras de «efecto»: 5 → 3 por plan y 6 → 5 en transversales; quitar a Cárdenas (2001) de la lista de estudios con «efecto identificado» |
| ídem | §1.1 (línea 24) y §1.6 (línea 68) | La definición ya exige «estudio con efecto identificado»: Cárdenas (2001) no cumple; sale de la lista de anclas |
| ídem | CF-1982-4 (511-519), CF-2002-4 (997-1005), TX-3 (1668-1689) | Etiqueta «techo», peldaño 5; citar el WP de 2001, no 2007; añadir la columna de la regla micro (§5) en TX-3 |
| `datos/contrafactuales_pnd.json` | `transversales[2]` (TX-3) y los dos de plan | `etiqueta` → «techo»; `peldano` → 5 |
| `temas/T08-comparacion-y-contrafactuales-cuantitativos.md` | P4 (línea 187), P8 (línea 291), P9-O4 (línea 326), A6 (línea 271), verificación 6 y C2 (líneas 453 y 469) | La regresión es del WP de 2001, no de la versión publicada; rol de O4: «previo descriptivo»; el rango ×0,5 y ×2 es una convención, no un intervalo; A6 pasa a «techo» |
| `temas/T12-conflicto-y-economias-ilegales.md` | P6 (líneas 175-180) y C6 (línea 615) | Pshisva y Suárez: 0,57 es de 2006, el capítulo de 2010 da 1,7 y el diseño no está plenamente identificado; Camacho y Rodríguez: 8,1 es de 2010, la revista da 5,5; Rozo: fe de erratas de 2026 |
| `docs/motores/M2-nacion.md` | línea 85 y fila `β_V` (línea 546) | «publicado en 2007» es incorrecto para esta regresión; peldaño «ancla» → «cota»; añadir la regla de la §5 |
| `docs/ARQUITECTURA-MOTOR.md` | línea 162; líneas 837 y 872 | «violencia (Cárdenas 2007…)» → «Cárdenas 2001»; la lista de PDF que había que bajar con navegador ya incluye a Cárdenas (2007): hecho |
| `docs/motores/M0-banco-de-evidencia.md` | línea 322 | `κ_diseño` ×0,5 y ×2 se atribuye a Cárdenas 2007: corregir |
| `fuentes/F05-economias-ilegales.md` y su catálogo | línea 121; entrada `rozo-2018-restat-murder-bad-for-business` | Rozo (2018) es de acceso abierto (CC BY 4.0), tiene fe de erratas de 2026 y sus magnitudes ya están extraídas (§2.1) |
| `datos/catalogo/F13.json` | `f13-cardenas-2007-reversal-of-fortune` | Leído completo; las cifras 1,01 y −0,95 de PTF y la regresión de homicidios deben apuntar a 2001 |
| `datos/catalogo/F04.json` | `fajardo-steinhauser-2023-dividendos-de-paz` | Pasa de «solo_pagina» a leído (versión 2, dic-2024); trae coeficientes (§4.2) |
| `sintesis/01-por-que-no-funcionaron.md` | líneas 235 y 499 | Ya dice «sin identificación causal convincente»: queda coherente con la etiqueta de «techo»; añadir referencia a esta nota |

## 7. Carencias y siguientes pasos

1. Leer el texto completo de Camacho y Rodríguez (JCR) y de Arias, Ibáñez y Zambrano (*World Development*): el primero, para confirmar la primera etapa y la prueba de exclusión; el segundo, para ver si el texto publicado trae cifras de producción y no solo de inversión y uso del suelo.
2. Replicar la primera etapa de Rozo con los datos públicos del paquete (`controls.dta`, voto por Uribe e instrumento) para medir la debilidad del instrumento a escala municipal sin la EAM.
3. Hacer el control sintético departamental del cese de 2014 y del periodo 2002-2010 con el PIB departamental del DANE.
4. Leer la ficha metodológica del valor agregado municipal (DANE) para saber cuánta variación local es observada y cuánta asignada; hasta entonces el diseño de §4.3 queda como exploratorio.
5. Medir φ: la prueba de la cuña de PTF (apagar el canal y ver si la cuña lo absorbe) es la única forma de pasar de «supuesto» a «estimado».

## Fuentes

1. Rozo, S. V. (2018). «Is Murder Bad for Business? Evidence from Colombia». *The Review of Economics and Statistics* 100(5): 769-782. doi:10.1162/rest_a_00735. PDF abierto (CC BY 4.0): `http://www.mitpressjournals.org/doi/pdf/10.1162/rest_a_00735`. Tablas 1-3 en pp. 778-780. Estimación académica.
2. Rozo, S. V. (2026). «Erratum: Is Murder Bad for Business? Evidence from Colombia». *REStat* 108(3): 862, 21-may-2026. doi:10.1162/REST.x.1676. `https://direct.mit.edu/rest/article/108/3/862/136771/Erratum-Is-Murder-Bad-for-Business-Evidence-from` (acceso libre; el PDF devolvió 403). Metadatos en Crossref (`api.crossref.org/works/10.1162/rest.x.1676`).
3. Rozo, S. V. Paquete de replicación: Harvard Dataverse, doi:10.7910/DVN/8PTX1L (CC0). Leídos README y *do-files*; la EAM es reservada.
4. Camacho, A. y Rodríguez, C. (2013). «Firm Exit and Armed Conflict in Colombia». *Journal of Conflict Resolution* 57(1): 89-116. Resumen: `https://ideas.repec.org/a/sae/jocore/v57y2013i1p89-116.html` (RePEc:sae:jocore:v:57:y:2013:i:1:p:89-116). Texto completo no leído.
5. Camacho, A., Rodríguez, C. y Zárate, R. A. (2014). «Características del conflicto armado y sus efectos sobre la salida de firmas», en Arias, Camacho, Ibáñez, Mejía y Rodríguez (comps.), *Costos económicos y sociales del conflicto en Colombia*, Universidad de los Andes-CEDE, pp. 35-59. `https://hdl.handle.net/1992/26249`. Estimación académica.
6. Pshisva, R. y Suárez, G. A. (2010). «Capital Crimes: Kidnappings and Corporate Investment in Colombia», en Di Tella, Edwards y Schargrodsky (eds.), *The Economics of Crime*, NBER-University of Chicago Press, pp. 63-97. `https://www.nber.org/system/files/chapters/c11833/c11833.pdf`.
7. Pshisva, R. y Suárez, G. A. (2006). «“Captive Markets”: The Impact of Kidnappings on Corporate Investment in Colombia». FEDS 2006-18. `https://www.federalreserve.gov/pubs/feds/2006/200618/200618pap.pdf`.
8. Arias, M. A., Ibáñez, A. M. y Zambrano, A. (2014). «Agricultural Production Amid Conflict: The Effects of Shocks, Uncertainty, and Governance of Non-State Armed Actors». Documentos CEDE 2014-08. `https://hdl.handle.net/1992/8452`.
9. Arias, M. A., Ibáñez, A. M. y Zambrano, A. (2019). «Agricultural production amid conflict: Separating the effects of conflict into shocks and uncertainty». *World Development* 119: 165-184. doi:10.1016/j.worlddev.2017.11.011. Solo resumen: `https://ideas.repec.org/a/eee/wdevel/v119y2019icp165-184.html`.
10. Cárdenas, M. (2007). «Economic Growth in Colombia: A Reversal of “Fortune”?». *Ensayos sobre Política Económica* 25(53): 220-259. doi:10.32468/Espe.5305. PDF abierto con navegador desde `https://repositorio.banrep.gov.co/server/api/core/bitstreams/d1a2e4a8-7631-4feb-9047-9ea5274ad18e/content`. Tablas 4, 5 y 6 y apéndices 1 y 2.
11. Cárdenas, M. (2001). CID Working Paper n.º 83, Harvard. `https://www.hks.harvard.edu/sites/default/files/centers/cid/files/publications/faculty-working-papers/2001-cid-wp-083.pdf`, p. 14.
12. Villa, E., Restrepo, J. A. y Moscoso, M. (2014). «Crecimiento económico, conflicto armado y crimen organizado, evidencia para Colombia», en [5], pp. 181-209.
13. De Roux, N. y Martínez, L. R. (2021). «Forgone Investment: Civil Conflict and Agricultural Credit in Colombia». Documentos CEDE 2021-22. `https://hdl.handle.net/1992/49802` (tabla A10 en el apéndice).
14. Fajardo-Steinhäuser, M. (2024). «Peace Dividends: The Economic Effects of Colombia’s Peace Agreement». arXiv:2301.01843v2. `https://arxiv.org/pdf/2301.01843` (Tabla 3).
15. Potosí Majin, F. D. (2021). «El dividendo de la paz en la producción industrial manufacturera». Tesis de maestría, Universidad de los Andes. `https://hdl.handle.net/1992/55563`. Solo resumen.
16. Muñoz Sánchez, J. D. (2024). «Paz e impuestos: Evidencia para los municipios de Colombia». Tesis de maestría, Universidad de los Andes. `https://hdl.handle.net/1992/74693`. Solo resumen.
17. Hofstetter, M. (2016). «Paz y PIB». Documentos CEDE 2016-19. `https://hdl.handle.net/1992/8655` (texto ahora disponible en el repositorio; aquí solo se usó el resumen).
18. UCDP Georeferenced Event Dataset (GED) 26.1. `https://ucdp.uu.se/downloads/ged/ged261-csv.zip` (CC BY 4.0). Dato.
19. DANE. Valor agregado por municipio, serie 2011-2024p. `https://www.dane.gov.co/files/operaciones/PIB/anex-PIBDep-ValorAgreMuni-2011-2024p.xlsx` (vía `datos/catalogo/H4.json`, `h4-dane-valor-agregado-municipal-2011-2024p`). Dato oficial; los municipales se reparten desde el departamental.
20. DANE. Proyecciones de población municipal 2005-2017 (`DCD-area-proypoblacion-Mun-2005-2017_VP.xlsx`). Dato oficial.
21. Banco de este repositorio: `sintesis/01`, `sintesis/03`; `temas/T08`, `T12`; `docs/ARQUITECTURA-MOTOR.md`, `docs/motores/M0` y `M2`; `fuentes/H4-hueco.md`, `F04`, `F05`.
22. Martín y Rivera (2025), control sintético con 15 países donantes: tomado de T08 P5 (no releído).

## Verificación

Hecha por el mismo agente (5-dic-2026) con una segunda fuente por cifra; lo que no tiene segunda fuente legible se dice.

| # | Cifra principal | Primera lectura | Segunda fuente o cálculo | Resultado |
|---|---|---|---|---|
| 1 | La regresión −0,04 / R² 0,39 / t −3,81 está en 2001 y **no** en 2007 | WP 83, p. 14: ecuación y R² ajustado 0,39 | Texto de 2007 buscado entero (`regress`, `0,39`, `5,13`, `Gini`): solo aparecen las Tablas 4 y 5 y el VAR; las conclusiones de 2007 describen tres pasos (descomposición, series de tiempo, entre países) sin esa regresión. T08 verificación 6 y `M2` línea 546 coinciden con el WP de 2001 | **Confirmada**. «No está» se apoya en lectura completa del PDF de 2007 (40 páginas), no en una búsqueda por palabra |
| 2 | Rozo: original −0,20 y −0,19 (suma −0,39); corregido −0,0837 / −0,1275 / −0,1327 con F 5,54-6,80 | PDF de 2018 (texto: «10 % más homicidios → 2 % menos producción y 1,9 % menos firmas») y tabla de la fe de erratas en el sitio de MIT Press | Crossref confirma la fe de erratas (fecha 21-may-2026, relación «erratum» con el artículo). **No pude abrir el PDF de la erratas (403)**: las cifras corregidas salen de una sola copia (HTML) | **Parcial**: original verificado en el texto y en la tabla; corregido con una sola copia. Aritmética: IC 95 % de la columna 5 = −0,1327 ± 1,96 × 0,082 = [−0,293; +0,028] |
| 3 | Camacho y Rodríguez: 5,5 puntos (revista) frente a 4,4 (capítulo) y 8,1 (T12) | Resumen de IDEAS: «5,5 puntos o 0,28 DE» | Capítulo de 2014: 0,22 DE × 0,202 (DE de la salida) = 4,4; 0,28 × 0,202 = 5,7 ≈ 5,5. T12 cita la versión de 2010 | **Confirmada** la discrepancia; el 8,1 no se reproduce con ninguna versión leída |
| 4 | Pshisva y Suárez: −1,332 × 1,30 = −1,7 puntos (2010) frente a 0,44 × 1,30 = 0,57 (2006) | Tabla 2.5 y texto del capítulo NBER | FEDS 2006, texto: «0,57 % (= 0,44 % × 1,30)» | **Confirmada**; el factor 3 es real y no se explica en el capítulo |
| 5 | Mi diferencia en diferencias: A = −0,0079 (EE 0,0164) y B = −0,0375 (EE 0,0214), 2011-2019, post 2015, municipio + año | Regresión con efectos fijos por proyecciones alternas y errores agrupados (`did.py`) | Recálculo independiente como diferencia de medias en panel balanceado (`2x2`): −0,0079 (280 tratados, 838 controles) y −0,0375 (663 y 73), idénticos. Las sumas nacionales de valor agregado coinciden con las de H4 (562.283; 959.792; 1.550.974) | **Confirmada** la implementación; los errores estándar no tienen segunda fuente |
| 6 | Villa, Restrepo y Moscoso: −0,04, −0,36, +4,4 (IC 0,5-8,3), exogeneidad estricta rechazada al 1 % | Capítulo, resumen y conclusiones | T08 P4: el rango 0,3-4,4 de la presentación del DNP; cuenta 3,8 + 4,4 = 8,2 y 70/3,8 = 18,4 años, 70/8,2 = 8,5 años, coherente con el texto | **Confirmada** (la fuente es el mismo capítulo en el libro; el DNP es una referencia indirecta) |
| 7 | De Roux y Martínez: +0,14 log (trimestral) y +0,23 (mensual) | Tabla A10 (0,140 [0,025] y 0,231 [0,039]) | Texto del cuerpo: «14 puntos logarítmicos (23 a nivel mensual)» | **Confirmada** (mismo documento, dos lugares) |
| 8 | Fajardo-Steinhäuser: ceros en luces (−0,007 DE), empleo, firmas; valor agregado −2,348 | Tabla 3 de la versión 2 | Resumen de arXiv y entrada de `F04` (nulos precisos; FARC frente a ELN) | **Confirmada** |

**Pendiente para el verificador independiente.** (a) Segunda copia de las Tablas 1 y 3 corregidas de Rozo; (b) texto completo de Camacho y Rodríguez y de Arias y otros en sus revistas; (c) revisar si la Tabla 2 de Rozo (precios) cambia con la fe de erratas; (d) revisión por una persona de la estimación propia (§4.3) antes de darle cualquier rol; (e) si alguna cifra de `03` que depende de TX-3 (por ejemplo el +20 % del PIB por habitante de 2016) se cita fuera de este banco.
