# Brecha 08 · Canales fiscales de M2 sin parámetro con fuente: capital público, multiplicadores e inestabilidad tributaria
> Ficha de brecha · Etiqueta hueco-8 · Corte: 5-dic-2026 · Cubre TX-1, TX-2, TX-5, MED-05, MED-06, MED-10, MED-11 y MED-36 · Confianza general: **media** en el capital público y el ahorro de bonanzas; **baja** en la inestabilidad tributaria (no hay magnitud colombiana)

**Nota de método.** La cuota de `WebSearch` de la sesión se agotó antes de empezar, así que no hice búsquedas. Trabajé con descargas directas (`curl`), `WebFetch` sobre URLs de las fuentes y lectura de PDF. Varias fuentes quedaron cerradas: Wiley, ScienceDirect y el repositorio del IDB devuelven 403; el repositorio del Banco de la República exige validación de robots (no la salté); el sitio del Senado no conectó. Cuando solo leí el resumen, la ficha lo dice. Los resúmenes de IDEAS (RePEc) me dieron además el grafo de citas que llevó a los estudios colombianos de multiplicadores. Coyuntura Económica (Fedesarrollo) y Planeación y Desarrollo (DNP) no se consultaron: sin buscador no había cómo localizar artículos.

## Resumen

1. **El multiplicador de 0,5 a 1,0 de las fichas de 2006, 2010 y 2022 deja de ser «supuesto sin fuente», pero no queda fijado.** Hay cuatro estimaciones colombianas del multiplicador del gasto total y dan 0,12-0,17 (SVAR 1990-2005), 0,59-2,11 según el horizonte (SVAR 1980-2007), «menor que uno» en promedio con «cerca de uno» en expansión y «mayor que uno» en contracción (SVAR y proyecciones locales 2000-2018), y 0,9 en consolidaciones fiscales de 14 países de América Latina [7][8][9][10]. El 0,5-1,0 cabe dentro de ese rango, que es de un orden de magnitud.
2. **El multiplicador de la inversión pública depende de la eficiencia y del acervo inicial, no de una constante.** En 11 economías de América Latina y el Caribe da 1,1 a dos años en promedio, ≈ 0 con baja eficiencia y 2,5 con alta [4]. Con el acervo de capital público inicial, va de 0,15 (acervo/PIB de 1,33) a 2,15 (0,16) [3]. El FMI da 0,3 (cuartil de menor eficiencia) y 0,6 (mayor) tras cuatro años por cada 1 % del PIB [5]. Colombia no está en la muestra de [3] y no pude confirmar si lo está en la de [4].
3. **La elasticidad 0,083-0,106-0,122 mezcla horizonte con incertidumbre.** Son el efecto de corto plazo (0,083), el promedio general (0,106) y el de largo plazo (0,122) del capital del gobierno central en 578 estimaciones de 68 estudios de 1983-2008, concentrados en economías de la OCDE [1]. Un segundo estudio con 88 países, **Colombia incluida**, da 0,07-0,10 para un índice físico de infraestructura [2]. Propongo 0,07 / 0,09 / 0,12.
4. **El efecto de TX-1 sobre el PIB cambia hasta 20 veces según el canal.** Por el canal de capital, 1,21 puntos del PIB de obligaciones adicionales al año (plan 2026) dan +0,15 a +0,37 puntos de PIB por año de flujo. Por el canal de demanda, entre +0,18 y +3,0 puntos según el multiplicador (§1.6). El orden entre planes no cambia, porque ambos canales son lineales en Δ. Cambia la escala y el orden frente a medidas de otros canales.
5. **`ahorroBonanza` no fue ≈ 0 en 2003-2006.** El Fondo de Ahorro y Estabilización Petrolera (FAEP) existe desde 1995 [13]. Recibió 0,0 / 0,1 / 0,2 / 0,3 % del PIB en 2003-2006, que es 25-33 % del aumento del excedente de Ecopetrol sobre 2003 (cálculo propio con [15]). Los subsidios a los combustibles absorbieron 1,2-1,8 % del PIB al año en el mismo periodo. TX-2 debe corregirse para ese episodio.
6. **Colombia gastó sin ciclo claro y algo procíclico en la bonanza de 2000-2009.** La correlación entre los ciclos del gasto y del PIB fue 0,04 (1960-2009), 0,00 (1960-1999) y +0,17 (2000-2009), y Colombia figura como país que no «se graduó» de la prociclicidad [14].
7. **El tipo de cambio real responde al petróleo de forma moderada.** Elasticidad anual de 0,07-0,09 (con ruido) y de 0,25-0,33 en las dos grandes oscilaciones de 2003-2008 y 2011-2016 (cálculo propio con series del BIS y del Banco Mundial).
8. **Inestabilidad tributaria: sigue sin magnitud colombiana.** Hay un estudio colombiano de dirección (la incertidumbre fiscal enfría el ciclo [17]; solo leí el resumen), un estudio de EE. UU. con magnitud [16] y un índice de incertidumbre para Colombia de 1994-2016 que se mueve con las recesiones y no identifica el efecto de los impuestos [18]. `P.cap.policyVol` = 0,4 sigue siendo una creencia del modelo. Además tiene **un segundo uso sin fuente**: entra por 6 × `policyVol` en el logit del default (`src/debt.js`, línea 60).

## 1. Capital público y multiplicadores (TX-1, MED-10, MED-11, MED-36, fichas 2006, 2010 y 2022)

### 1.1 Elasticidad del producto al capital público

| Estudio | Qué mide | Cifra | Muestra | Calidad y peldaño |
|---|---|---|---|---|
| Bom y Ligthart (2014), J. Economic Surveys 28(5): 889-916 [1] | Elasticidad del producto privado al capital público, metarregresión | Promedio 0,106; corto plazo 0,083 y largo plazo 0,122 para capital del gobierno central; la infraestructura básica regional o local casi duplica esas cifras (el resumen no da el número) | 578 estimaciones de 68 estudios, 1983-2008; los autores concluyen que el capital público está «subprovisto en la OCDE» | Estimación académica, observacional. Peldaño 3. Leí el resumen en IDEAS; el texto completo está cerrado |
| Bom y Ligthart, versión de 2008 (citada en [2], p. 11, nota 7) | Igual, corregida por sesgo de publicación | 0,086 | Igual | Segunda mano |
| Calderón, Moral-Benito y Servén (2015), J. Applied Econometrics 30(2): 177-198 [2] | Elasticidad de largo plazo del PIB por trabajador a un índice sintético de infraestructura (telecomunicaciones, energía, carreteras) | 0,07-0,10 (≈ 0,08 en la regresión base); sin diferencias significativas entre países ricos y pobres ni entre muchos y pocos activos | 88 países, 1960-2000, **Colombia incluida en el panel de países en desarrollo**; estimador de media agrupada (PMG) | Estimación académica, observacional con panel. Peldaño 3: Colombia es una observación, no hay estimación propia. Leí el documento del Banco de España (DT 1103) |

**Tres matices que las fichas no traen.**
- **0,083 y 0,122 no son los extremos de un intervalo.** Son el horizonte corto y el largo de la misma elasticidad. T08 P8, T10 y F13 los rotulan «bajo-central-alto»; conviene rotularlos «corto plazo / promedio / largo plazo». La incertidumbre real incluye además el 0,07 de [2].
- **Las unidades difieren.** [1] mide dinero (acervo de capital público) y [2] mide cantidades físicas (índice sintético). El motor define el capital público efectivo como inversión × ejecución × (1 − fuga) (arquitectura §2.3, M2), que es dinero, así que [1] es la unidad correcta y [2] es el contraste.
- **El resultado de ilustración de [2] ayuda a leer la escala.** Subir la dotación de infraestructura desde la mediana mundial de 2000 hasta el percentil 75 eleva el producto por trabajador 7,7 % (0,08 × 0,96 de diferencia de índice) [2, sección de resultados].

**Propuesta para M2 (`ejecucion` → PTF y producto):** elasticidad 0,07 (bajo, Calderón y otros) / 0,09 (central, entre el 0,086 corregido por sesgo y el 0,08 de [2]) / 0,12 (alto, largo plazo de [1]). El 0,106 sin corregir queda como sensibilidad. Para infraestructura básica local (vías terciarias, acueductos) el alto puede subir hacia ≈ 0,2 (la regla «casi duplica» de [1]; sin cifra verificada).

### 1.2 Cuánto capital público tiene Colombia (el divisor que falta)

La elasticidad se traduce a PIB solo con el cociente capital público / PIB (k): ΔY/Y = ε × ΔK/K = ε × (inversión adicional / PIB) / k.
- **Sin dato oficial en el repositorio.** El Banco de la República y Fedesarrollo no tienen serie publicada que yo haya hallado (F01 §6 ya lo anotó: «Stock de capital y PTF oficiales: no hallados»). La base de datos de inversión y acervo de capital (ICSD) del FMI sería la fuente probable, pero no la abrí.
- **Orden de magnitud propio (supuesto).** La FBKF del gobierno general fue 2,4-3,7 % del PIB en 2005-2024 (DANE base 2015, `datos/colombia_historico.json`, serie `inversion_fbkf_gobierno_general_pib_dane_b2015`) y 3,1-4,7 % en 1994-2005 (base 1994). En estado estacionario k = (I/Y) / (crecimiento + depreciación). Con I/Y de 3,1-3,6 %, crecimiento de 3 % y depreciación de 2-5 % sale **k ≈ 0,4 a 0,7**. Es un supuesto, no una medición.
- **Por qué importa.** [3] muestra que el multiplicador de la inversión pública cae a cero cuando el cociente supera 1 y supera 1 cuando es menor de 0,25. Con k ≈ 0,4-0,7, Colombia queda en el tramo medio-bajo (europeos: mediana 0,63, multiplicador de 0,8 a dos años): una interpolación gruesa, que no leí en la curva exacta de [3], da ≈ 0,8 o más, siempre que la eficiencia lo permita.

### 1.3 Eficiencia de la inversión pública en Colombia

| Hallazgo | Cifra | Fuente | Lectura |
|---|---|---|---|
| Brecha de eficiencia promedio, indicador híbrido de cobertura y calidad | 27 % en economías emergentes (40 % en países de bajos ingresos, 13 % en avanzadas); ≈ 30 % de «ineficiencia» en promedio | [5] párr. 14-15 y resumen | El FMI no publica la cifra de Colombia en el texto leído. «Sin dato» para Colombia |
| Índice de gestión de la inversión pública (PIMI, 0-4), 71 países en desarrollo, fuentes de 2007-2010 | Colombia **3,07**, tercera después de Sudáfrica (3,53) y Brasil (3,12). Subíndices: evaluación previa 4,00; selección 2,80; **ejecución 2,13**; evaluación posterior 3,33. Media de la muestra: 1,68 | [6] Tablas 1a y 1b; recalculé 3,07 como promedio de los cuatro subíndices | Mide el diseño de las instituciones (de jure). El eslabón débil de Colombia es la ejecución, lo que coincide con el diagnóstico de T13 (obras inconclusas, 1.795 proyectos) |
| Evaluación PIMA del FMI para Colombia | Sin dato | No localizada en esta sesión (tres intentos: página del FMI 404, reporte de 2015 sin Colombia, T13 ya la había anotado como no hallada) | Pendiente |
| Costo de la ineficiencia del gasto público, BID (2018) | 4,8 % del PIB | T03 [26], vía prensa; T03 no abrió el informe | Dato de segunda mano, no verificado aquí. Es del gasto total, no de la inversión |
| Efecto de la eficiencia sobre el producto | 1 % del PIB más de inversión pública sube el producto 0,3 % (cuartil de menor eficiencia) o 0,6 % (mayor) a los cuatro años | [5] párr. 17 | Peldaño 3, panel internacional |

**Regla de no doble conteo.** Las fichas ya multiplican por `ejecucion` y por (1 − `fuga`), que son la eficiencia en el motor. Si además se usa un multiplicador que depende de la eficiencia [4][5], el mismo canal entra dos veces, y la arquitectura exige «un efecto, un canal» (§2.3 y `datos/efectos.json`). Hay que elegir: o la elasticidad del capital con ejecución × (1 − fuga), o el multiplicador condicional a la eficiencia, con ejecución y fuga fuera de él.

### 1.4 Multiplicadores fiscales para Colombia (gasto total)

| Estudio | Método y muestra | Resultado para el gasto | Impuestos | Peldaño y observaciones |
|---|---|---|---|---|
| Restrepo y Rincón (2006), BE 397 [7] | SVAR trimestral con identificación Blanchard-Perotti, 1990-2005 | **0,12** por peso de gasto en el impacto y **0,17** acumulado (el texto lo dice «12 centavos» y «17 centavos» más de producto); Chile: 1,9 y 1,37. El coeficiente contemporáneo es 0,025 (t = 1,65) | Efecto sobre el producto no significativo | Peldaño 2, identificación débil. Los autores lo atribuyen a las finanzas públicas inestables y poco creíbles desde mediados de los noventa (déficit del GNC ≈ 7 % del PIB en 1999; una reforma tributaria casi cada año en 1998-2003) |
| Lozano y Rodríguez (2009), BE 552; J. Financial Economic Policy 3(3), 2011 [8] | SVAR, 1980T1-2007T4, base trimestral construida por los autores | Multiplicador acumulado **1,12** (4.º trimestre), **0,59** (8.º), **1,20** (12.º), **2,11** (16.º). El resumen dice «entre 1,12 y 1,19»: omite el 0,59, que la nota 10 reconoce. Inversión pública: 3,64 en el 4.º año en el modelo más simple (una sola estimación) | Los impuestos directos afectan sobre todo a la inversión privada; los indirectos casi nada | Peldaño 2. Cita a Leigh (2008, modelo GIMF del FMI): 1,15 a corto plazo para Colombia, y a Abrego y Österholm (2007) con un resultado similar |
| Restrepo-Ángel, Rincón-Castro y Ospina-Tejeiro (2020), BE 1114; Latin American J. of Central Banking 3(3), 2022 [9] | SVAR y proyecciones locales, GNC, 2000T1-2018T4 | **Menor que 1** sin condicionar; **≈ 1 en expansión**; **> 1 en contracción** | Multiplicador negativo y mucho menor que el del gasto | Peldaño 2, el mejor ajustado al periodo de la regla fiscal. Solo leí el resumen: el texto completo está cerrado (repositorio con validación de robots y ScienceDirect 403). Faltan las cifras |
| Carrière-Swallow, David y Leigh (2018), FMI WP 18/142; JMCB 53(6), 2021 [10] | Consolidaciones fiscales identificadas con documentos de política, 14 países de América Latina y el Caribe | ≈ 0,9 (efecto contractivo), cercano al de la OCDE | — | Peldaño 3 si Colombia no está en la muestra. **El encargo dice que la incluye; no lo verifiqué** (solo leí el resumen) |
| Ilzetzki, Mendoza y Végh (2013), JME 60(2) [11] | 44 países, datos trimestrales | El multiplicador es menor en países en desarrollo, **cero con tipo de cambio flexible** y negativo con deuda alta | — | Peldaño 3. No pude leer la lista de países (el PDF salió con la tipografía ilegible); Colombia flota desde 1999 (conocimiento general, no verificado aquí) |
| Rincón, Rodríguez, Toro y Téllez (2017), «FISCO», Ensayos sobre Política Económica 35(83) [12] | Modelo fiscal para Colombia | Multiplicador de la inversión pública que [3] usa en su Tabla 1 | — | **No leído.** La tabla de [3] es una imagen. Es la primera fuente que hay que abrir |

**Lectura.**
- La dispersión es real (0,12 a 1,2) y viene de método, periodo y definición del gasto, no de errores de lectura (§Verificación, V2).
- El estudio más reciente y más ajustado a la época de la regla fiscal [9] da un multiplicador **cercano a 1 en expansión y mayor que 1 en contracción**. Esa asimetría es de grado, no de signo.
- Para TX-1 y las fichas, el multiplicador total de gasto es la medida adecuada solo para gasto corriente. Para inversión pública rige §1.5.

### 1.5 Multiplicador de la inversión pública

| Estudio | Resultado | Condición |
|---|---|---|
| Izquierdo y otros (2019), FMI WP 19/289 [3] | Europa (31 países): 0,15 de impacto y **0,80 a dos años** (frente a 0,25 del gasto primario). Con acervo/PIB de 1,33 (percentil 95): 0,15; con 0,16 (percentil 5): **2,15**; cero con cociente > 1; > 1 con cociente < 0,25. Estados de EE. UU.: 0,98 (errores de pronóstico del gasto) y 0,85 fuera de muestra con la curva europea. Provincias de Argentina: 1,6 (variables instrumentales). Argentina 1960 y 2015, fuera de muestra: 1,9 y 1,4. La eficiencia importa: con eficiencia baja el multiplicador es ≈ 0 | Depende del acervo inicial, medido como cociente al PIB |
| Ardanaz, Llempén López, Puig y Valencia (2025), J. Macroeconomics 86 [4] | 11 economías de América Latina y el Caribe, proyecciones locales: **1,1 a dos años** en promedio; **≈ 0 con baja eficiencia** y **2,5 con alta**, con más inversión privada | Depende de la eficiencia. Solo leí el resumen; no confirmé si Colombia está |
| FMI (2015) [5] | +0,3 % (cuartil de menor eficiencia) a +0,6 % (mayor) del producto a los cuatro años por cada 1 % del PIB de inversión adicional | Panel internacional, ilustrativo |
| Lozano y Rodríguez (2009) [8] | 3,64 en el 4.º año (modelo más simple) | Una estimación; implausiblemente alta, la uso solo como cota |

**Mapeo a Colombia (peldaño 3, rango ancho).** Con k ≈ 0,4-0,7 [§1.2] y eficiencia de nivel intermedio (el PIMI de ejecución de Colombia es 2,13 de 4), un rango razonable para el multiplicador de inversión a dos años es **0,3 / 1,1 / 2,5**: bajo [5], promedio regional [4], alto con eficiencia alta [4]. Es la banda que debería reemplazar al «0,5-1,0».

### 1.6 Qué cambia en TX-1 y en las fichas

**Cuadro A. TX-1, Δ con ejecución al 85 % (de 03 §4) convertido a PIB** (puntos del PIB por año de flujo; cálculo propio, `scripts-hueco-8/tablas.py`).

| Plan | Δ (puntos del PIB/año) | Canal de capital, bajo (0,083; k = 0,65) | Central (0,106; k = 0,50) | Alto (0,122; k = 0,40) | Canal de demanda m = 0,15 | m = 0,6 | m = 1,1 | m = 2,5 |
|---|---|---|---|---|---|---|---|---|
| 2002 | 0,78 | 0,10 | 0,17 | 0,24 | 0,12 | 0,47 | 0,86 | 1,95 |
| 2006 | 0,29 | 0,04 | 0,06 | 0,09 | 0,04 | 0,17 | 0,32 | 0,72 |
| 2010 y 2014 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2018 | 0,30 | 0,04 | 0,06 | 0,09 | 0,04 | 0,18 | 0,33 | 0,75 |
| 2022 | 0,86 | 0,11 | 0,18 | 0,26 | 0,13 | 0,52 | 0,95 | 2,15 |
| 2026 | 1,21 | 0,15 | 0,26 | 0,37 | 0,18 | 0,73 | 1,33 | 3,02 |

- **Canal de capital:** efecto en el nivel del PIB tras un año de flujo adicional; se acumula año tras año sin depreciación (cuatro años de flujo ≈ cuatro veces la cifra) y se reduce por (1 − `fuga`) (rango previo 0,02-0,06-0,14). Es lento y de oferta.
- **Canal de demanda:** efecto en el mismo año; no se acumula y no es de oferta.
- **No se suman.** Cuentan el mismo gasto.
- **Para el motor.** M2 modela la oferta (capital y PTF), así que el canal de capital es el consistente. El multiplicador de demanda solo se justifica si M2 incluye holguras y demanda.

**Cuadro B. Fichas que usan el multiplicador de 0,5 a 1,0.**

| Contrafactual | Impulso (puntos del PIB) | Con 0,5-1,0 (ficha) | Con 0,12-0,17 [7] | Con 1,12-1,19 [8] | Con 0,3-2,5 [4][5] |
|---|---|---|---|---|---|
| CF-2006-2 (ejecución anticíclica de 2009) | 0,12 | 0,06-0,12 | 0,014-0,02 | 0,13-0,14 | 0,04-0,30 |
| CF-2022-3 (obligar la inversión al 76,8 %, 2024) | 1,05 | 0,53-1,05 | 0,13-0,18 | 1,18-1,25 | 0,32-2,62 |

(La ficha 2010 usa el mismo supuesto; su impulso no se recalculó aquí.) El rótulo «supuesto sin fuente» pasa a «rango de estudios colombianos 0,1-1,2 para gasto total y 0,3-2,5 para inversión, según eficiencia».

**Efecto sobre las medidas.** MED-10 y MED-11 actúan sobre `ejecucion` (M3) y MED-36 sobre `infra` y `ejecucion`; todas llegan a M2 por el mismo canal. Entre ellas el orden no cambia: depende de Δ. Frente a medidas de otro canal (por ejemplo MED-01, fiscalización de la DIAN), la escala sí cambia por un factor de hasta 20. El rezago también: el canal de capital pone el efecto de MED-36 a ≈ 7 años (rango 5-10, como dice 04), y un multiplicador de demanda lo pondría en los primeros dos años. Esa diferencia afecta qué medidas parecen robustas dentro de la primera legislatura.

**Oficial como contraste (peldaño 4, del plan).** El modelo de equilibrio general del DNP para 1995-98 daba 4,6 % de crecimiento solo con infraestructura frente a 3,8 % sin más gasto: +0,8 puntos por año atribuidos a la infraestructura (ficha 1994 §3, vía [1] de esa ficha). No trae la magnitud del gasto, así que no se convierte en elasticidad.

## 2. Ahorro de bonanzas (TX-2, MED-06)

### 2.1 El FAEP: existe, y el ahorro de 2003-2006 no fue cero

- **Existencia.** Sugawara (2014) lista para Colombia el «Oil Stabilization Fund (FAEP)», establecido en 1995, entre los 68 países ricos en recursos de su panel [13, Apéndice 2]. Seis de los 68 se excluyeron del análisis principal por falta de datos y no verifiqué si Colombia es uno de ellos. Esto resuelve el «[no verificado]» de T07 (P11, P12 y fila C6) en cuanto al hecho. El número de la ley (209 de 1995) y su reforma (781 de 2002) siguen sin corroboración mía: el sitio del Senado no conectó.
- **Aportes.** Asignación del excedente operacional de Ecopetrol (% del PIB), [15, recuadro del párrafo 12]:

| Año | Excedente de Ecopetrol | FAEP | Subsidios a combustibles | FAEP / excedente | FAEP / aumento del excedente sobre 2003 |
|---|---|---|---|---|---|
| 2003 | 3,0 | 0,0 | 1,2 | 0 % | — |
| 2004 | 3,4 | 0,1 | 1,3 | 2,9 % | 25 % |
| 2005 | 3,6 | 0,2 | 1,8 | 5,6 % | 33 % |
| 2006 (proyección) | 4,0 | 0,3 | n. d. | 7,5 % | 30 % |

  Los dos últimos cocientes son cálculo propio. Usar 2003 como nivel previo es una convención; contra el excedente «nocional» (antes de subsidios: 4,2, 4,7 y 5,4) el cociente baja a 20 % y 17 % en 2004 y 2005.
- **Saldo.** US$ 2.100 millones, 0,9 % del PIB, a mediados de 2009 [13, Figura 3]. Los aportes sumados de 2003-2006 son 0,6 puntos del PIB; la diferencia hasta 0,9 puede venir de 2007-2009 y de rendimientos, pero no tengo los flujos de esos años.
- **Corrección a TX-2.** El texto dice `ahorroBonanza` «≈ 0 en casi todos los episodios». Para 2002-2006 fue **≈ 0,2-0,3 del aumento del excedente de Ecopetrol**, con los subsidios a los combustibles consumiendo más (1,2-1,8 % del PIB al año). El contrafactual de 0,5 es entonces un aumento de ≈ 0,2-0,3, no de 0,5. Es lo que ya anota la ficha 2002 (corrección C1). La cifra de 1998 (superávit del FAEP de 0,06 % del PIB, CONPES 3020) viene de la ficha 1994 y no la releí.

### 2.2 Cíclicidad del gasto

Frankel, Végh y Vuletin (2013): correlación entre los componentes cíclicos del gasto real del gobierno central y del PIB (filtro HP), clase «todavía en la escuela» (no se graduó) [14, Apéndice 2]:

| País | 1960-2009 | 1960-1999 | 2000-2009 | Calidad institucional 1984-2008 |
|---|---|---|---|---|
| Colombia | 0,04 | 0,00 | **0,17** | 0,46 |
| Chile (comparador) | 0,20 | 0,27 | −0,64 | 0,66 |

Colombia fue acíclica en el largo plazo y algo procíclica durante la bonanza de 2000-2009; Chile pasó a ser fuertemente contracíclico con la regla de 2001. Peldaño 1 como dato, observacional en lo causal. El motor puede usar +0,17 como reacción del gasto al ciclo en el auge sin regla. Mi propio cálculo con consumo público real del Banco Mundial da signo igual y magnitud mayor (§Verificación, V5).

### 2.3 Fondos de estabilización y volatilidad del gasto

Sugawara (2014) [13]: en 68 países ricos en recursos (1988-2012), la volatilidad del gasto público es **13 % menor** con fondo (columna 4; significativa al 1 % y 5 %). En diferencias en diferencias, la brecha de volatilidad entre tratados y control pasa de +24 % a −7 %, un cambio de −30 puntos porcentuales. El efecto crece con buenas instituciones políticas y con reglas fiscales. Mide **volatilidad del gasto, no crecimiento**. Peldaño 3 (observacional); Colombia está en la lista de 68 países, pero no verifiqué que entre en la estimación principal. No identifica el efecto sobre el crecimiento, que es lo que TX-2 necesita.

### 2.4 Multiplicador en el auge y en la caída

El resultado colombiano más pertinente es [9]: el multiplicador del gasto es **≈ 1 en expansión y > 1 en contracción**. Dos consecuencias para TX-2:
- **Ahorrar en el auge no es casi gratis.** Si el multiplicador en el auge es ≈ 1, retirar un peso de gasto reduce el producto en ≈ un peso ese año. La premisa «si el multiplicador en el auge es bajo, ahorrar casi no cuesta crecimiento» no tiene respaldo en Colombia con la evidencia leída.
- **Gastar el fondo en la caída rinde más (> 1).** Si la regla libera el fondo en la contracción, el efecto neto sobre el nivel del PIB es positivo cuando lo gastado en la caída es al menos lo retirado en el auge, y mejora si además se reduce la volatilidad [13]. La magnitud depende de las cifras de [9], que no tengo.

### 2.5 Respuesta del tipo de cambio real

No encontré una estimación colombiana publicada de la elasticidad del tipo de cambio real a los precios del petróleo o del café (Edwards 1986 y Kamas 1986 sobre la bonanza cafetera no se consultaron). Cálculo propio con el índice real efectivo del BIS (FRED `RBCOBIS`, promedios anuales, 1994-2025) y del Banco Mundial (`PX.REX.REER`, base 2010 = 100), y el Brent anual (FRED `POILBREUSDA`); un aumento del índice es apreciación:

| Medida | BIS | Banco Mundial |
|---|---|---|
| Regresión anual Δln REER sobre Δln Brent, 1993/94-2025 | 0,070 (error 0,049; R² 0,07; n = 31) | 0,087 (error 0,050; R² 0,09; n = 33) |
| 2003 → 2008 (Brent +121,8 puntos log) | REER +35,3 (cociente 0,29) | +32,5 (0,27) |
| 2011 → 2016 (Brent −90,5 puntos log) | −22,4 (0,25) | −30,0 (0,33) |

Lectura: el vínculo anual es débil y ruidoso, y en las oscilaciones multianuales el tipo de cambio real se mueve 0,25-0,33 por unidad de petróleo (en logaritmos). No controla la tasa de la Reserva, el dólar ni el EMBI, que se mueven con el petróleo. Peldaño 1-2, descriptivo. Para el motor: **0,07 / 0,28 / 0,33** como bajo, central y alto (central = promedio de los cuatro cocientes de episodio).

### 2.6 Qué cambia en TX-2 y MED-06

- `ahorroBonanza` observado en 2003-2006: 0,2-0,3 (no 0). Para otros episodios (1975-77, 1986, 2011-14), sigue siendo «sin dato».
- El efecto en el crecimiento sale de tres piezas: asimetría del multiplicador (≈ 1 frente a > 1 [9]), respuesta del tipo de cambio real (0,28 [propio]) y volatilidad del gasto (−13 % [13]). Ninguna es un efecto causal de un fondo sobre el crecimiento en Colombia. **MED-06 sigue en «techo» y peldaño 3.**
- La regla fiscal de 2011 y el SGR son los episodios con ahorro legal. T10 [47] da «hasta 30 %» como tope del ahorro del SGR. No leí el reporte del FAE; queda como en T10.

## 3. Estabilidad de reglas e inversión privada (TX-5, MED-05, y tarifa de renta en 2006, 2018 y 2026)

### 3.1 Qué hace hoy el motor con `P.cap.policyVol`

- `policyVolatility` (`src/model.js`, líneas 282-290) es la raíz de la suma de cuadrados de los cambios trimestrales de las cinco tarifas (`corpTax`, `vat`, `payrollTax`, `royalty`, `tariff`) en 12 trimestres, más 0,25 × el cambio del salario mínimo.
- Entra en el costo de capital regional: `rcap = rf + 0,7 × spread + 0,4 × policyVol + 0,03 × (1 − seguridad) + creditCrunch` (línea 311).
- **Entra una segunda vez**, con coeficiente 6, en el logit de la probabilidad anual de default (`src/debt.js`, línea 60). Ni TX-5 ni MED-05 lo mencionan.
- Traducción: un cambio único de 1 punto de una tarifa deja `policyVol` = 0,01 durante 12 trimestres, es decir **+40 puntos básicos** en el costo de capital y +0,06 en el logit. Un cambio de 3 puntos (por ejemplo, de una tarifa del IVA) da +120 pb y +0,18. El motor mide **cambios realizados de las tarifas**, no incertidumbre sobre ellas: un alza grande y anunciada pesa igual que una sorpresa.

### 3.2 Evidencia disponible

| Estudio | Qué encuentra | Aplicabilidad | Peldaño |
|---|---|---|---|
| Fernández-Villaverde, Guerrón-Quintana, Kuester y Rubio-Ramírez (2015), AER 105(11): 3352-3384 [16], leído en la versión NBER WP 17317 (2011) | Un aumento de dos desviaciones de la incertidumbre fiscal tiene un efecto sobre la actividad comparable al de un alza de 25 pb de la tasa de política. El producto cae a un 70 % de lo que cae con el alza de tasa en el pico; la inversión cae igual y por el doble de tiempo; el mecanismo es la caída de la inversión (y alza de márgenes) | Economía de EE. UU. calibrada; la versión AER puede diferir en cifras (no la leí) | 3 |
| Delgado-Rojas y Rincón-Castro (2017), BE 1008 [17] | Para Colombia, VAR estructural con restricciones de signo derivadas de un modelo DSGE neokeynesiano, estimado con métodos bayesianos: un aumento inesperado y transitorio de la incertidumbre sobre la política fiscal **distorsiona las decisiones y perjudica el ciclo económico**; recomienda mantener estables los impuestos y el gasto | El resumen no da cifras; el texto está en el repositorio con validación de robots | 2 en dirección; la magnitud queda sin leer |
| Índice de incertidumbre de política económica para Colombia (Perico) [18] | Cuenta mensual de artículos de **El Tiempo** con términos de cuatro categorías (E, P, U y C; la página no las traduce, y C parece ser el filtro «local» de los índices EUC y EPUC) según el método de Baker, Bloom y Davis; normalizado a 100; enero 1994 a diciembre 2016; tres índices: incertidumbre económica, local y de política local | Un solo diario, sin revisión por pares, las palabras clave solo aparecen en una imagen. **No encontré ningún índice más reciente.** Sirve como serie de contraste, no como elasticidad | 1 (dato) |

**Lo que muestra el índice (cálculo propio con el archivo del autor [18]).**
- Promedios anuales del índice de política (base 100): 1994 = 47; **1999 = 154; 2000 = 158**; 2001 = 143; 2002 = 144; 2003 = 102; 2007 = 78; **2008 = 161**; 2009 = 135; 2011 = 127; 2012 = 76; 2014 = 43; 2016 = 81.
- Correlación contemporánea (n = 23 años): con el crecimiento real del PIB −0,55; con el de la FBKF −0,46; con FBKF/PIB −0,63. Con un año de rezago, el crecimiento de la FBKF: −0,06.
- Promedio del índice en años con una reforma tributaria nacional del conjunto D5 (13 años entre 1994 y 2016): 106; en los otros 10 años: 92. La diferencia es pequeña y las leyes se aprueban casi todas en diciembre.
- **Lectura:** el índice sube con las recesiones (1999, 2008-2009), las crisis políticas y los choques externos. Sirve de serie de validación temporal para los episodios de alta incertidumbre. **No identifica el efecto de la inestabilidad tributaria sobre la inversión**: no se puede separar de la recesión.

### 3.3 Calibración posible de `P.cap.policyVol` (peldaño 3)

La única magnitud con sustento es [16]: **2 desviaciones de incertidumbre fiscal ≈ 25 pb de política monetaria en el producto (70 %) y en la inversión (100 %)**. Se puede usar como **prueba de equivalencia** en el zoom: elegir `policyVol` tal que un choque de volatilidad de dos desviaciones, definido con la desviación histórica de `policyVolatility`, mueva la inversión lo mismo que un alza de 25 pb de `rf`. Esa cifra ancla el orden de magnitud, no es una estimación para Colombia. Hasta entonces, el rango propuesto es 0 / 0,4 / 0,8: el 0,4 es la creencia del modelo y el intervalo es simétrico, como pide la regla 5 de la arquitectura. El 6 del logit del default no tiene respaldo; conviene tratarlo con un rango que incluya 0.

### 3.4 Respuesta de la inversión privada a la tarifa de renta

- **Colombia:** no localicé estimación de la inversión frente a la tarifa de renta. Galindo y Meléndez (2010, IDB-WP-173) sobre la deducción especial por inversión no se pudo abrir: el repositorio del IDB devolvió 403 y la adivinanza del identificador en IDEAS dio 404 (tres intentos). Queda «sin dato verificado».
- **Estudios con datos de empresas.** Los estados financieros NIIF de Supersociedades están en datos abiertos para 2015-2025 (8,1 millones de filas de resultados, 44.497 NIT; F01 §4.6), así que cubren las reformas de 2016 y de 2018-2019 pero no la de 2012. Todas las empresas enfrentan la misma tarifa legal, por lo que la identificación exige un control: por ejemplo, empresas con alta y baja exposición por la base gravable o por el uso de descuentos, o el calendario escalonado de la rebaja de 2019. Es un diseño propuesto, sin resultados.
- **Rango para las fichas 2006, 2018 y 2026:** «intervalo ancho y simétrico, con calidad baja», como ya dice 03 §7. Este trabajo no lo reduce.

### 3.5 Qué cambia en TX-5 y MED-05

- **MED-05 pasa de «sin evidencia de impacto, peldaño 5» a «dirección con evidencia colombiana de peldaño 2, sin magnitud»** una vez se lea la magnitud de [17]. Hoy solo leí el resumen, así que lo dejaría en peldaño 5 con una nota.
- **TX-5:** agregar que `policyVol` tiene un segundo uso (el logit del default) y que mide cambios, no incertidumbre. Agregar la prueba de equivalencia de §3.3 y la serie [18] como contraste. TX-5 sigue «techo».

## 4. Mecanismos para el modelo (con rango, fuente y peldaño)

| Variable | Canal | Bajo | Central | Alto | Unidad | Fuente | Peldaño |
|---|---|---|---|---|---|---|---|
| `ejecucion` → producto, elasticidad al capital público | M2: PTF y producto | 0,07 | 0,09 | 0,12 | elasticidad | [1] y [2] | 3 |
| Capital público / PIB de Colombia (divisor) | M2 | 0,4 | 0,5 | 0,7 | cociente | Supuesto propio con DANE (§1.2); sin fuente oficial | 1 (datos) con supuesto |
| Multiplicador del gasto total (si M2 incluye demanda) | M2 | 0,12 | sin central (< 1; ≈ 1 en expansión) | 1,2 (> 1 en contracción) | pesos de PIB por peso de gasto | [7][8][9] | 2 |
| Multiplicador de la inversión pública a dos años | M2 | 0,3 | 1,1 | 2,5 | pesos de PIB por peso | [3][4][5] | 3 |
| Brecha de eficiencia de la inversión pública | M3 | sin dato de Colombia | emergentes 27 % | — | % | [5] | 3 |
| `ahorroBonanza` observado 2003-2006 | M1, M2 | 0,17 | 0,25-0,33 | — | fracción del aumento del excedente de Ecopetrol | [15] y cálculo propio | 1 |
| Reacción del gasto al ciclo (correlación) | M2 | 0,00 | 0,04 | 0,17 | correlación | [14] | 1 |
| Volatilidad del gasto con fondo de estabilización | M2 | −13 % | — | −30 puntos porcentuales (dif. en dif.) | % | [13] | 3 |
| Elasticidad del tipo de cambio real al precio del petróleo | M2 | 0,07 | 0,28 | 0,33 | elasticidad | Cálculo propio con [19][20] | 1-2 |
| `P.cap.policyVol` (costo de capital) | M2, M9 | 0 | 0,4 (creencia) | 0,8 | peso de `policyVol` | [16] como prueba de equivalencia; sin estudio colombiano | 3 (prueba) / 5 |
| Coeficiente 6 de `policyVol` en el logit del default | M9 | 0 | 6 (creencia) | — | peso | `src/debt.js` línea 60 | 5 |

## 5. Qué ficha o síntesis corrige o completa

| Dónde | Qué decía | Qué queda |
|---|---|---|
| 03 §6, fila 11; fichas 2006, 2010 y 2022 | Multiplicador de 0,5 a 1,0: «supuesto sin fuente» | Completa: rango de estudios colombianos 0,12-1,2 (gasto total) y 0,3-2,5 (inversión, según eficiencia); ver §1.4-§1.6 |
| 03 §4, TX-1, «Métricas» y §7 («multiplicador del gasto de inversión pública en Colombia») | Elasticidad 0,083-0,106-0,122 «no releída»; multiplicador faltante | Releída en el resumen; corto/promedio/largo plazo, no extremos de un intervalo; falta el divisor k; el multiplicador tiene fuentes (§1.5) |
| T08 P8, T10 (tabla de mecanismos), F13 | 0,083 / 0,106 / 0,122 rotulados como bajo-central-alto | Rotular por horizonte y agregar 0,07-0,10 de [2] |
| 03 §4, TX-2 («Cambios») | `ahorroBonanza` ≈ 0 en casi todos los episodios | Para 2002-2006 es 0,2-0,3 del aumento del excedente de Ecopetrol (§2.1) |
| 03 §4, TX-2 («Justificación») y T07 P11-P12, fila C6 | «Un posible FAEP (Ley 209 de 1995) queda [no verificado]» | El FAEP existe desde 1995 [13][15]; la norma exacta sigue por confirmar |
| 04, MED-06 («Evidencia») | «Sin efecto identificado» | Agrega [9] (asimetría), [13] (−13 %), [14] (Colombia no se graduó) y el tipo de cambio real (0,28); sigue «techo», peldaño 3 |
| 03 §4, TX-5, y 04 MED-05 | `P.cap.policyVol` sin estudio, un solo uso | Dos usos; mide cambios; prueba de equivalencia con [16]; dirección colombiana [17] |
| 04, MED-36 | Elasticidad «de 0,083 a 0,122» y «efecto de otro país × ejecución observada» | Corto/largo plazo; rango 0,07-0,12; riesgo de doble conteo con eficiencia |
| 04, MED-10 y MED-11 | Efecto sin identificar; solo M3 | Llegan a M2 por el mismo canal de capital; la escala depende de §1.6 |
| 03 §7 («Elasticidades que faltan») | Inversión frente a tarifa y a inestabilidad; multiplicador colombiano de la inversión; fondo de ahorro | Multiplicador y fondo: parcialmente cubiertos; inversión frente a tarifa e inestabilidad: siguen sin dato |

## 6. Carencias, series útiles y lo que falta

**Carencias institucionales.**
- **Sin serie oficial de capital público.** DANE y el Banco de la República publican la formación de capital del gobierno general, pero no un acervo de capital público (F01 §6, `datos/colombia_historico.json`). El MinHacienda y el DNP no publican la ejecución de la inversión por tipo de activo antes de 2000 (T03 P3).
- **Sin documento de multiplicadores en el CARF.** El listado de «Informes y documentos técnicos» (8 de 50 visibles) no trae ningún título sobre multiplicadores, ciclo o ahorro, y sí los «Elasticidades» y el «PIB tendencial» (https://www.carf.gov.co/documentos-tecnicos/informes-y-documentos-tecnicos). No es una búsqueda exhaustiva.
- **FAEP.** La norma (Ley 209 de 1995 y la Ley 781 de 2002) y los saldos anuales deberían estar en los informes al Congreso del Banco de la República y en el Marco Fiscal de Mediano Plazo; no los localicé.

**Series útiles (consultadas el 5-dic-2026).**
- Índice de incertidumbre de política de Colombia: https://www.policyuncertainty.com/media/Colombia_Policy_Uncertainty_Data.xlsx (hojas «Data» y «Sources»; 276 meses).
- REER del BIS: https://fred.stlouisfed.org/graph/fredgraph.csv?id=RBCOBIS; Brent anual: https://fred.stlouisfed.org/graph/fredgraph.csv?id=POILBREUSDA.
- Banco Mundial: `PX.REX.REER`, `NE.CON.GOVT.KD`, `NY.GDP.MKTP.KD`, `GC.XPN.TOTL.GD.ZS` (desde 1998) en `https://api.worldbank.org/v2/country/COL/indicator/<ID>?format=json&per_page=200`.
- FBKF del gobierno general: `datos/colombia_historico.json`, series `inversion_fbkf_gobierno_general_pib_dane_b1975`, `_b1994` y `_b2015`.

**Pendiente, en orden de rendimiento.**
1. Abrir [9] (BE 1114, versión de revista abierta) y [17] (BE 1008) con texto completo: cifras de multiplicador por fase y efecto de la incertidumbre fiscal en el PIB y la inversión.
2. Abrir [12] (FISCO) y la Tabla 1 de [3] para el multiplicador de inversión pública de Colombia.
3. Obtener el acervo de capital público/PIB de Colombia (ICSD del FMI) para cerrar k.
4. Leer la evaluación PIMA de Colombia y el PIE-X por país (FMI 2015).
5. Galindo y Meléndez (2010) y un panel de Supersociedades para 2016 y 2018-2019.
6. Saldos anuales del FAEP en el Banco de la República y la norma original.
7. Edwards (1986) y Kamas (1986) para el tipo de cambio real en la bonanza cafetera de 1975-79.

## Fuentes

1. Bom, P. R. D. y Ligthart, J. E. (2014). «What have we learned from three decades of research on the productivity of public capital?». *Journal of Economic Surveys* 28(5): 889-916. DOI 10.1111/joes.12037. Resumen leído en https://ideas.repec.org/a/bla/jecsur/v28y2014i5p889-916.html (el texto completo de Wiley devolvió 403). Antecedente: CESifo WP 2206 (2008). Estimación académica.
2. Calderón, C., Moral-Benito, E. y Servén, L. (2015). «Is infrastructure capital productive? A dynamic heterogeneous approach». *Journal of Applied Econometrics* 30(2): 177-198. Leí el documento de trabajo Banco de España DT 1103 (2011): http://www.bde.es/f/webbde/SES/Secciones/Publicaciones/PublicacionesSeriadas/DocumentosTrabajo/11/Fich/dt1103e.pdf (resumen, nota 7 de la p. 11, Apéndice con la lista de países). IDEAS: https://ideas.repec.org/a/wly/japmet/v30y2015i2p177-198.html. Estimación académica.
3. Izquierdo, A., Lama, R., Medina, J. P., Puig, J., Riera-Crichton, D., Végh, C. A. y Vuletin, G. (2019). «Is the public investment multiplier higher in developing countries? An empirical exploration». FMI WP/19/289. https://www.imf.org/-/media/files/publications/wp/2019/wpiea2019289-print-pdf.pdf (texto leído; la Tabla 1 es una imagen). Estimación académica.
4. Ardanaz, M., Llempén López, Z., Puig, J. y Valencia, O. (2025). «Public investment multipliers and the role of efficiency: new evidence for emerging markets». *Journal of Macroeconomics* 86: 103705. Resumen en https://ideas.repec.org/a/eee/jmacro/v86y2025ics0164070425000412.html. Estimación académica; solo resumen.
5. Fondo Monetario Internacional (2015). *Making Public Investment More Efficient*. Staff report, junio de 2015. https://www.imf.org/external/np/pp/eng/2015/061115.pdf (párr. 14-17 y resumen). Estimación multilateral.
6. Dabla-Norris, E., Brumby, J., Kyobe, A., Mills, Z. y Papageorgiou, C. (2011). «Investing in public investment: an index of public investment efficiency». FMI WP/11/37. https://www.imf.org/external/pubs/ft/wp/2011/wp1137.pdf (Tablas 1a, 1b y 3). Estimación multilateral.
7. Restrepo, J. E. y Rincón, H. (2006). «Identifying fiscal policy shocks in Chile and Colombia». Borradores de Economía 397, Banco de la República (también WP 370 del Banco Central de Chile). http://www.banrep.gov.co/docum/ftp/borra397.pdf (secciones 4.2.1-4.2.2, Tablas 2 y 3, notas 10-13). Estimación académica.
8. Lozano, I. y Rodríguez, K. (2009). «Assessing the macroeconomic effects of fiscal policy in Colombia». Borradores de Economía 552, Banco de la República; versión de revista en *Journal of Financial Economic Policy* 3(3): 206-228 (2011). http://www.banrep.gov.co/docum/ftp/borra552.pdf (resumen, Tabla 3 y notas 10 y 13). Estimación académica.
9. Restrepo-Ángel, S., Rincón-Castro, H. y Ospina-Tejeiro, J. J. (2020). «Multiplicadores de los impuestos y del gasto público en Colombia: aproximaciones SVAR y proyecciones locales». Borradores de Economía 1114 (https://ideas.repec.org/p/bdr/borrec/1114.html); versión de revista (2022): *Latin American Journal of Central Banking* 3(3), DOI 10.1016/j.latcb.2022.100070 (https://ideas.repec.org/a/eee/lajcba/v3y2022i3s2666143822000242.html). Solo resúmenes. Estimación académica.
10. Carrière-Swallow, Y., David, A. y Leigh, D. (2018). «The macroeconomic effects of fiscal consolidation in emerging economies: evidence from Latin America». FMI WP/18/142 (https://ideas.repec.org/p/imf/imfwpa/2018-142.html); *Journal of Money, Credit and Banking* 53(6) (2021). Solo resumen. Estimación académica.
11. Ilzetzki, E., Mendoza, E. G. y Végh, C. A. (2013). «How big (small?) are fiscal multipliers?». *Journal of Monetary Economics* 60(2): 239-254. Resumen leído en NBER WP 16479: https://www.nber.org/system/files/working_papers/w16479/w16479.pdf. Estimación académica.
12. Rincón, H., Rodríguez, D., Toro, J. y Téllez, S. (2017). «FISCO: modelo fiscal para Colombia». *Ensayos sobre Política Económica* 35(83): 161-187. https://ideas.repec.org/a/bdr/ensayo/v35y2017i83p161-187.html. **No leído**; citado en [3].
13. Sugawara, N. (2014). «From volatility to stability in expenditure: stabilization funds in resource-rich countries». FMI WP/14/43. https://www.imf.org/external/pubs/ft/wp/2014/wp1443.pdf (nota 3, Apéndice 2, Figura 3, Tabla 1 y sección de resultados). Estimación académica.
14. Frankel, J. A., Végh, C. A. y Vuletin, G. (2013). «On graduation from fiscal procyclicality». *Journal of Development Economics* 100(1): 32-47. Leí NBER WP 17619: https://www.nber.org/system/files/working_papers/w17619/w17619.pdf (Apéndice 2). Estimación académica.
15. Fondo Monetario Internacional (2006). *Colombia: Staff Report for the 2006 Article IV Consultation and Third and Final Review under the Stand-By Arrangement*. Country Report 06/408. https://www.imf.org/external/pubs/ft/scr/2006/cr06408.pdf (recuadro «Allocation of Ecopetrol's operating surplus», párr. 12). Dato multilateral.
16. Fernández-Villaverde, J., Guerrón-Quintana, P., Kuester, K. y Rubio-Ramírez, J. (2015). «Fiscal volatility shocks and economic activity». *American Economic Review* 105(11): 3352-3384, DOI 10.1257/aer.20121236. Leí NBER WP 17317: https://www.nber.org/system/files/working_papers/w17317/w17317.pdf (resultados 1 y 2 y sección 5.2). Estimación académica.
17. Delgado-Rojas, M. E. y Rincón-Castro, H. (2017). «Incertidumbre acerca de la política fiscal y ciclo económico». Borradores de Economía 1008, Banco de la República. https://ideas.repec.org/p/bdr/borrec/1008.html (DOI 10.32468/be.1008). Solo resumen. Estimación académica.
18. Perico, D. «Economic Policy Uncertainty for Colombia» (índice de El Tiempo, 1994-2016). https://www.policyuncertainty.com/colombia_monthly.html. Datos: https://www.policyuncertainty.com/media/Colombia_Policy_Uncertainty_Data.xlsx. Estimación académica no revisada por pares.
19. Banco Mundial, indicadores de desarrollo (WDI), API consultada el 5-dic-2026: `PX.REX.REER`, `NE.CON.GOVT.KD`, `NE.CON.GOVT.ZS`, `NY.GDP.MKTP.KD`, `GC.XPN.TOTL.GD.ZS`, `NE.GDI.FTOT.KD.ZG`, `NE.GDI.FTOT.ZS`. Dato internacional con origen en cuentas oficiales.
20. FRED (Reserva Federal de St. Louis): `RBCOBIS` (índice real efectivo del BIS, Colombia) y `POILBREUSDA` (Brent, promedio anual). Consultadas el 5-dic-2026.
21. Repositorio: `investigacion/sintesis/03-contrafactuales.md` (§4 TX-1, TX-2, TX-5; §6 fila 11; §7; CF-2006-2; CF-2022-3); `sintesis/04-medidas-y-escenarios.md` (MED-05, MED-06, MED-10, MED-11, MED-36); `temas/T07`, `T08` (P8), `T10`, `T03`, `T13`; `fuentes/F01`, `F13`; `pnd/2002`, `pnd/1994`; `datos/colombia_historico.json`, `datos/politica_gobernabilidad.json`; `docs/ARQUITECTURA-MOTOR.md` §2.2-§2.3; `src/config.js` (línea 93), `src/model.js` (líneas 282-311), `src/debt.js` (línea 60).
22. Cálculos propios, con scripts en `trabajo-local/inv/scripts-hueco-8/` (`epu.py`, `epu_corr.py`, `reer.py`, `reer2.py`, `verif.py`, `tablas.py`, `reformas_epu.py`) y descargas en `.../inv/hueco-8/`.

## Verificación

Verificación hecha por el mismo agente del hueco (no por un tercero), contra una segunda fuente o con un recálculo independiente. Cinco cifras principales:

| # | Cifra | Primera fuente | Segunda fuente o recálculo | Resultado |
|---|---|---|---|---|
| V1 | Elasticidad del producto al capital público: 0,106 (promedio), 0,083 (corto plazo) y 0,122 (largo plazo) | Resumen de [1] en IDEAS | [2] estima 0,07-0,10 con otro método y otra muestra (88 países, Colombia incluida) y cita 0,086 para [1] corregido por sesgo de publicación (nota 7, p. 11) | **Coinciden en orden de magnitud (0,07-0,12).** El 0,106 queda por encima de las dos cifras de la segunda fuente: la central propuesta es 0,09. No leí el texto completo de [1] |
| V2 | Multiplicador colombiano del gasto de 0,12 (impacto) y 0,17 (acumulado) | [7], texto de las secciones 4.2.2 y nota 13 | Recalculé desde el coeficiente contemporáneo de [7] (a32 = 0,025, Tabla 3) dividido entre el gasto del gobierno central como proporción del PIB (17-28 % en 1998-2005, Banco Mundial `GC.XPN.TOTL.GD.ZS`): 0,09-0,15. Otros estudios colombianos dan cifras distintas: [8] 0,59-2,11 y [9] «menor que uno, ≈ 1 en expansión» | **Reproducido en orden de magnitud (descarta la lectura «1,17»).** La dispersión entre estudios es real, no un error de lectura. [8] tiene además una incoherencia interna entre su resumen (1,12-1,19) y su Tabla 3 (0,59 en el 8.º trimestre) |
| V3 | Aportes del FAEP: 0,0 / 0,1 / 0,2 / 0,3 % del PIB (2003-2006) y saldo de 0,9 % del PIB (2009) | [15] recuadro (texto leído) | [13] da el saldo de mediados de 2009 (US$ 2.100 millones, 0,9 % del PIB) y el año de creación (1995). Los aportes sumados de 2003-2006 son 0,6 puntos del PIB; consistente con 0,9 hacia 2009 pero **sin los flujos de 2007-2009 no se cierra**. La ficha 2002 da los mismos aportes citando [15], por lo que no es independiente | **Coherente, no cerrada.** El cociente de 25-33 % del aumento del excedente depende de usar 2003 como base (17-20 % con el excedente nocional) |
| V4 | Elasticidad del tipo de cambio real al petróleo: 0,07 (anual) y 0,25-0,33 (episodios) | Índice del BIS (FRED `RBCOBIS`) y Brent (FRED `POILBREUSDA`) | Repetí con el índice real efectivo del Banco Mundial (`PX.REX.REER`, otra metodología): 0,087 anual y episodios 0,27 y 0,33 | **Coincide.** Banda 0,07-0,09 anual y 0,25-0,33 en episodios. Sin controles de dólar, tasa de la Reserva ni EMBI |
| V5 | Colombia fue procíclica en 2000-2009 (correlación +0,17; 0,04 en 1960-2009; 0,00 en 1960-1999) | [14], Apéndice 2 (gasto del gobierno central, filtro HP) | Calculé el filtro HP (λ = 100) del consumo real del gobierno y del PIB real del Banco Mundial: +0,27 (2000-2009), +0,34 (1960-2009), +0,35 (1960-1999). Con la muestra extendida a 2025 el filtro da +0,02 en 2000-2009 y +0,40 en 2010-2025 | **Signo confirmado (no negativo), magnitud no.** Los conceptos difieren (consumo frente a gasto total) y el filtro HP es sensible al final de la muestra. La cifra de [14] sirve como piso de prociclicidad leve |

Verificaciones menores:
- **PIMI de Colombia.** 3,07 recalculado como (4,00 + 2,80 + 2,13 + 3,33) / 4 = 3,065 con la Tabla 1b de [6]; la ordenación (Sudáfrica 3,53, Brasil 3,12, Colombia 3,07) coincide con la Tabla 1a.
- **Cuadro A.** Recalculado dos veces con `tablas.py`; los Δ vienen de 03 §4 (TX-1) sin modificar.
- **Parámetros del motor.** `P.cap.policyVol` = 0,4 (`src/config.js`, línea 93), uso en `rcap` (`src/model.js`, línea 311) y coeficiente 6 en el logit (`src/debt.js`, línea 60) leídos directamente del código.

**Límites.**
- No leí el texto completo de [1], [4], [9], [10] y [17]: solo resúmenes. Las cifras que atribuyo a ellos son las que traen esos resúmenes.
- La Tabla 1 de [3] (multiplicador colombiano de FISCO) es una imagen y no la pude leer.
- Que [10] incluya a Colombia es afirmación del encargo, no verificada.
- La cuota de búsqueda web se agotó antes de empezar: pueden existir estudios colombianos sobre productividad de la infraestructura, multiplicadores por fase del ciclo o tarifa de renta e inversión que esta ficha no vio.
- **No hay segunda fuente independiente** para el índice de incertidumbre [18] ni para la lectura de que Colombia forma parte de la muestra de [4].
- Los cálculos propios (REER, EPU, k, Cuadros A y B) son descriptivos o aritméticos: no son efectos causales.
