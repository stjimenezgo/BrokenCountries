# Brecha 05 · Separación de choques exógenos: atribución incompleta, El Niño mal contado y choques del 5-dic sin incorporar
> Etiqueta «hueco-5» · 5-dic-2026 · rama `contrafactuales-pnd` · Confianza general: **alta** en el recuento de El Niño por episodio (se recalculó con el archivo de la NOAA y se contrastó con una segunda tabla de la NOAA); **media** en la atribución de 2000-2016; **baja** en 1970-1985 y 2017-2025 (no hay estudio abierto) y en los choques del 5-dic (casi no hay efecto medido en Colombia).

Convenciones: **leído** = cifra vista por mí en el documento original; **vía [n]** = la dice otro documento y no la releí en su fuente; **cálculo propio** = calculado aquí con `datos/` y las series de la NOAA y del Banco Mundial (scripts fuera del repositorio, en `trabajo-local/inv/hueco-5-scripts/`); **no abierto** = existe pero el editor bloqueó la descarga. «pp» = puntos porcentuales de crecimiento anual del PIB. Los planes siguen la convención de TX-9: el plan *P* cubre del 7-ago de *P* al 7-ago de *P*+4.

**Límite de método.** El presupuesto de WebSearch de la sesión se había agotado cuando empecé; trabajé solo con descargas directas de documentos (curl y WebFetch sobre URL conocidas o sacadas del catálogo del repositorio) y con los metadatos de Crossref. Estaban bloqueados: el repositorio del Banco de la República (captcha), BID (403), ScienceDirect (403), la biblioteca del FMI (403). No se hizo OCR de PDF escaneados.

## Resumen: lo que cambia

1. **El Niño está contado dos veces en TX-9.** Contando por episodio y asignando cada uno al gobierno en que cae su **pico**, la pérdida de crecimiento (con los mismos −0,5 / −0,6 / −0,9 pp y los mismos cortes de TX-9) queda así: 2014-18 = **0,9** (TX-9: 2,3); 2022-26 = **0,6** (2,1); 1994-98 = **0,9** (1,8); 1990-94 = **0,6** (1,1); 1982-86 = **0,9** (1,4); 1978-82 y 1998-2002 = **0** (0,9 y 0,5); y 2002-06, 2018-22 y 2026-30, que TX-9 deja en 0, pasan a **0,5, 0,5 y 0,9**. Los cocientes TX-9 / episodio son 2,6 (2014-18) y 3,5 (2022-26). La propia tabla de TX-9 lo delata: 2002-06 tiene 14 meses de El Niño y pérdida 0; 1998-2002 tiene 1 mes y pérdida 0,5. El recuento reproduce los 14 valores de `GOB_MESES_EL_NINO` (sección 2.4).
2. **El parámetro de El Niño ya no es «no verificable», pero sigue sin abrirse el cuerpo del estudio.** El resumen de Andrian y otros (2024) (vía Crossref) confirma que es un VAR con El Niño como variable exógena y que el efecto es una proyección **para el año 2024** (0,1 a 3,4 pp de crecimiento en los países andinos; +0,7 a +3,5 pp de inflación en Colombia, Bolivia y Perú). El Cuadro 2 de CEPAL (2026) lo escribe «−0,5/−0,6/−0,9 p.p. **en 2024** con El Niño moderado/fuerte/extremo» y define «extremo» como **+2,25 °C**, no ≥ 2,0 como usa TX-9. No es un efecto «por año de El Niño»: es el efecto en el año del impacto de un episodio de esa intensidad.
3. **Hay una medición colombiana por episodio, y es menor que el parámetro:** Melo León y otros (2020) estiman para el episodio de 2015 una pérdida de **0,6 % del PIB** (el PIB habría crecido 3,7 % y no 3,1 % ese año; simulación insumo-producto, solo el año 2015). Para un episodio con ONI +2,59 el parámetro daría −0,9.
4. **Sobre la persistencia hay disputa, y TX-9 la resuelve sin decirlo.** Beltran y otros (FMI, 2023, vía CEPAL): un El Niño fuerte resta cerca de 1 % del PIB al sexto trimestre y **revierte antes de dos años** (muestra con Colombia). CEPAL (2026, proyecciones locales): un El Niño extremo resta 2 % del PIB regional en tres años (IC 95 %: −3,9 a −0,3), la mitad en el primer año. Si hubiera persistencia como la de CEPAL, la pérdida por episodio extremo se duplicaría (≈1,8 pp) y TX-9 acertaría por casualidad en 1994-98; pero seguiría contando mal 2002-06, 2014-18, 2018-22, 2022-26 y 2026-30 (sección 2.6).
5. **Atribución fuera de 1986-2011: hay más de lo que dice la brecha para 2000-2016, y nada abierto para 1970-1985 ni 2017-2025.** Fernández, González y Rodríguez (BanRep, 2015; muestra 2000T1-2014T3): los choques de precios de materias primas explican **43,5 %** (DSGE) o **47 %** (SVAR) de la varianza del ingreso real de Colombia. Fernández, Schmitt-Grohé y Uribe (2017): 33 % de las fluctuaciones del producto en 138 países (1960-2015) y 79 % desde 2000. Para 1970-1985 solo hay descripciones; Edwards (1984), Kamas (1986) y Ocampo (1989) existen pero no pude abrirlos. Los veredictos «mixto» de 1978 y 1982 siguen siendo juicio.
6. **Estimación nueva (descriptiva, no causal):** con series anuales de D1, D4 y WDI, los factores externos medidos (crecimiento mundial, precios reales del crudo y del café, tasa de la Fed, El Niño) explican como máximo 1,4 pp de la brecha de un plan frente a la media (1972-74) y casi siempre menos de 0,5 pp (sección 1.4). Las brechas grandes (1999-2002: −3,3 pp; 2023-25: −2,1; 2015-18: −1,4) quedan en el residuo.
7. **Choque petrolero de 2014-16:** el pronóstico condicional ex ante de Gruss (FMI, 2014; el Banco de la República lo aplica a Colombia) da una caída de 0,8 a 1 pp por el fin de la bonanza más ≈0,75 pp por la senda de precios de los futuros de febrero de 2014 (1,55 a 1,75 pp en total), frente a una caída observada de 1,74 pp (de 4,52 % en 2012-13 a 2,78 % en 2014-19). Es compatible con «mixto» inclinado a lo externo, pero **no** es una atribución ex post (sección 1.3).
8. **Un parámetro de «alta solidez» de los choques del 5-dic es un artefacto de medición.** El salto del rendimiento de la hoja de coca de 6,4 a 8,5 t/ha (+33 %) en 2022-23 es una actualización que UNODC y el Gobierno reconocieron en abril de 2026: «concentró la acumulación de transformaciones ocurridas durante un periodo aproximado de hasta cuatro años [...] atribuyéndole a un solo año cambios correspondientes a varios años»; el informe de 2024 no publica el indicador. La celda `tecnologia.ilegal` de `matriz_choques.json` (solidez «alta») y la fila de P8 de T07 deben bajar.
9. **Choques del 5-dic:** ninguno de los 79 contrafactuales de `contrafactuales_pnd.json` mueve M7 ni M8; de los 5 de la familia `choque`, ninguno es de tecnología, terceros no estatales o ideas, y en el texto de los 79 no aparece «celular», «internet», «digital», «redes», «evangél» ni «estallido». El efecto medido **en Colombia** existe solo para Ingreso Solidario (+14 pp de apertura de cuentas) y para la difusión (Bass); factura electrónica, régimen de la ANH, redes y protesta no tienen estimación causal colombiana (sección 3).

## 1. Atribución fuera de 1986-2011

### 1.1 Lo publicado, por periodo de muestra

| Estudio | Método y muestra | Resultado | Cómo leerlo | Estado de mi lectura |
|---|---|---|---|---|
| Echavarría y otros (BanRep, BDE 728, 2012) [11] | FAVAR, 1986T3-2011T4 | Externos: 50,4 % (todo); 59,3 % (1986T3-1995T1); 30,4 % (1998T1-2000T1); 74,2 % (2008T1-2009T4) | Peso relativo de barras, no varianza; lo «local» es residuo | **Releído:** coincide con T07 (Cuadro 1) |
| Fernández, González y Rodríguez (BanRep, BDE 915, 2015) [12] | DSGE con choques de materias primas y factor común; 2000T1-2014T3; Brasil, Chile, Colombia, Perú | Colombia, varianza del ingreso real: **43,5 %** (17,6 % idiosincrático + 25,8 % factor común); a 1 trimestre 21,1 %; a 4 trimestres 27,9 %; a 12 trimestres 32,2 %. Productividad (z): 45,4 %. SVAR: 47 %. Sin los choques de precios la desviación típica del ingreso cae a 75,4 % de la observada | Ciclo, no tendencia. Cubre 2012-2014, que la brecha daba por vacío | **Leído** (Cuadros 5, 6 y 9) |
| Fernández, Schmitt-Grohé y Uribe (NBER w22833; JIE 108, 2017) [13] | Panel de 138 países, varios precios mundiales y tasa mundial | 33 % de las fluctuaciones del producto (1960-2015); 79 % desde 2000; con un solo precio (términos de intercambio) menos de 10 %. Citan como consistente el ≈50 % de [12] para Brasil, Chile, Colombia y Perú | Promedio de países: no es de Colombia | **Leído** (resumen e introducción) |
| Izquierdo, Romero y Talvi (BID, 2008) y Österholm y Zettelmeyer (FMI WP 07/176; Staff Papers 55(4), 2008) [21] | VAR, 1990-2006 (7 países) y 1994-2006 (América Latina) | «Parte significativa» de la varianza; **50 a 60 %** de la variación del crecimiento latinoamericano por choques externos | Agregado regional, no Colombia; 1994-2006 | Resumen (Crossref); ya en T07 por [4] |
| Toro y otros (BanRep, BDE 906, 2015) [14] | Descriptivo del choque petrolero 2014-15 | Sin descomposición propia; cita al FMI (2014): −USD 10 por barril → exportaciones −0,9 % del PIB, ingresos fiscales −0,4 % del PIB, crecimiento −0,5 pp acumulado a 6 meses (VAR). Sin el efecto de los términos de intercambio de 2006-2015, el ingreso nacional bruto disponible habría sido 4,5 % menor en promedio | Las cifras del FMI son **vía [14], p. 52**; no pude abrir esos documentos del FMI | **Leído** el texto de [14] |
| Melo-Becerra y otros (BanRep, BDE 961, 2016) [15] | VAR con parámetros cambiantes, 1985T1-2015T4 | Un choque de −10 % al precio del crudo en enero de 2015: depreciación real de **8,1 %** un trimestre después y deuda del gobierno +**8,9 %** al año; la inversión cae de forma permanente desde el tercer trimestre; respuesta del consumo ambigua | Canal cambiario y fiscal; no da respuesta del PIB | **Leído** (pp. 22-25) |
| Gruss (FMI WP/14/154, 2014) [16] | Modelo anual 1970-2013 de exportadores de materias primas de ALC; pronóstico condicional 2014-19 | Con precios estables en niveles de 2013: crecimiento medio 0,8 pp menor que en 2012-13 y 1,8 pp menor que en el auge (sección de resultados); «casi 1 pp» y «más de 1,5 pp» en la introducción y las conclusiones. Con la senda de los futuros de feb-2014, ≈0,75 pp menos; con el escenario adverso, otros 0,5 pp (−0,1 a −1,2 por país) | Promedio del exportador de ALC; no hay número propio de Colombia en el texto. [14] (p. 52) lo aplica a Colombia: ≈3,5 % en 2014-19 con precios estables | **Leído** (introducción, resultados y conclusiones) |
| Francis y Restrepo-Angel (BanRep, BDE 1055, 2018) [17]; Roch (FMI WP/17/208, 2017) [18]; Grigoli, Herman y Swiston (FMI, 2017) [19]; Ojeda-Joya (BanRep, BDE 1061, 2019) [20] | SVAR y proyecciones locales 2000T1-2017T3 (BDE 1055); respuesta a choques de términos de intercambio y estudio de eventos de la caída reciente (WP/17/208); explicación transversal del choque de 2014-16 en exportadores de petróleo; cointegración 1986-2017 | BDE 1055: un choque positivo del petróleo sube el PIB, baja la percepción de riesgo, aprecia el tipo de cambio; la industria cae entre el 2.º y el 5.º trimestre. Grigoli y otros: los fundamentos previos explican **la mitad** de la variación entre países del impacto. BDE 1061: los factores cíclicos explican la mayor parte del deterioro de la cuenta corriente en 1987-98 (acceso al financiamiento externo privado) y 2000-15 (ciclo de crédito y precio de la vivienda) | Solo resúmenes; no hay cifra de Colombia que sirva para el modelo | **No abiertos** (solo resumen) |
| FMI, Colombia: Selected Issues (may-2016) [23] | Capítulo de inflación: traspaso cambiario, El Niño y salarios | Existe un capítulo que mide el efecto de El Niño sobre la inflación de 2015-16 | Contenido no leído | **No abierto** (eLibrary 403) |

### 1.2 Cobertura por periodo (lo que la brecha preguntaba)

| Periodo | Atribución cuantitativa abierta | Dónde queda el juicio |
|---|---|---|
| 1970-1985 | Ninguna que haya podido abrir. Identificados sin leer: Edwards (1984), *World Development* 12(11-12): 1107-1117; Kamas (1986), *World Development* 14(9): 1177-1198; Ocampo (1989), *Coyuntura Económica* (no encontré enlace abierto). T07 ya trae a Jaramillo (1979) para la bonanza de 1975-77 | 1978 y 1982 («mixto»): sigue siendo juicio |
| 1986-2011 | FAVAR [11]; Hernández (2013) y Oviedo y Sierra (2019) ya en T07 | Ya cubierto |
| 2000-2014 | [12] (43,5-47 % para precios de materias primas); [13] (promedio mundial) | Complementa el FAVAR en 2012-14 |
| 2015-2016 | Solo el pronóstico condicional de [16] y respuestas a choques de [15]; resúmenes de [17], [18] | 2014 («mixto»): ver 1.3 |
| 2017-2025 | **Ninguna.** Ni para COVID ni para la inflación mundial de 2021-23 | 2018 («mixto»): juicio |

### 1.3 Cálculo para 2014-18 (cálculo propio con D1, [14] y [16])

| Magnitud | Valor | Fuente |
|---|---|---|
| Crecimiento medio del PIB, 2012-13 | 4,52 % | D1 `pib_crec_dane_empalmado` |
| Crecimiento medio del PIB, 2014-19 | 2,78 % (4,50; 2,96; 2,09; 1,36; 2,56; 3,19) | D1 |
| Caída observada | **−1,74 pp** | cálculo propio |
| Fin de la bonanza, precios estables en niveles de 2013 | −0,8 pp (resultados) a ≈ −1 pp (introducción) | [16] (exportador promedio de ALC) |
| Senda de precios de los futuros de feb-2014 | ≈ −0,75 pp adicionales | [16] |
| Suma | −1,55 a −1,75 pp | cálculo propio |
| El Niño 2015-16, por episodio | −0,9 pp acumulados en el plan = −0,23 pp por año (TX-9: −2,3 = −0,58 por año) | sección 2 |

**Lectura.** El pronóstico condicional de febrero de 2014, antes de la caída de 2014-16, ya anticipaba casi toda la desaceleración observada. Eso apoya que lo externo (fin de la bonanza y precios del petróleo) pesó en 2014-18 y deja el veredicto «mixto» en la frontera del criterio «predomina lo externo» de la síntesis 01 (que exige que un choque exógeno adverso tenga más peso que toda causa interna y que la evidencia le atribuya el grueso de la brecha). **Por qué no basta para cambiarlo:** (1) es un pronóstico para el exportador *promedio* de ALC, no una descomposición ex post de Colombia; (2) el ajuste procíclico y la ejecución de las 4G (peso 4 en la síntesis 01) no tienen cuantificación; (3) la cercanía de 1,55-1,75 con 1,74 puede ser suerte. Úsese como cota de orden de magnitud y no como porcentaje.

COVID (cálculo propio con WDI y D1): PIB −7,2 % en 2020 (Colombia), −6,9 % (América Latina y el Caribe) y −2,9 % (mundo); en 2021, +10,8 %, +7,1 % y +6,5 %. Colombia cayó 0,3 pp más que la región y rebotó 3,7 pp más. La clasificación del choque como exógeno no cambia; lo que queda abierto es cuánto de la brecha de 2019 (antes de la pandemia) es interno.

### 1.4 Estimación nueva con series anuales (cálculo propio; no sustituye al FAVAR)

*Datos:* crecimiento del PIB de Colombia (D1, DANE empalmado), crecimiento mundial y de América Latina (WDI `NY.GDP.MKTP.KD.ZG`), Δln del precio real del crudo promedio y del arábica (D4, base 2000 = 100), Δ de la tasa Fed funds (D4), ONI (NOAA). Mínimos cuadrados ordinarios, 1972-2025, errores estándar ordinarios (sin rezagos ni errores robustos). No hay FAVAR trimestral porque D4 solo trae series anuales y el PIB trimestral 1986-2025 no está en el repositorio.

| Especificación | n | R² | Crec. mundial | Δln crudo | Δln café | Δ Fed funds | El Niño | Otros |
|---|---|---|---|---|---|---|---|---|
| A, sin 2020-21 | 51 | 0,22 | 0,41 (0,28) | 0,58 (1,04) | 1,65 (1,13) | 0,19 (0,19) | — | — |
| B: A + El Niño como TX-9 (ONI pico anual ≥ 1,0, en °C) | 51 | 0,25 | 0,39 (0,28) | −0,02 (1,13) | 1,50 (1,13) | 0,17 (0,19) | **−0,50 (0,38)** | — |
| C: A + El Niño por episodio (pico del episodio, año del pico) | 51 | 0,22 | 0,42 (0,28) | 0,48 (1,08) | 1,59 (1,15) | 0,19 (0,20) | **−0,15 (0,43)** | — |
| D: solo mundo + episodio | 51 | 0,17 | 0,67 (0,22) | — | — | — | −0,31 (0,40) | — |
| G: como C con todo 1972-2025 | 54 | 0,53 | 0,43 (0,28) | 0,54 (1,07) | 1,44 (1,13) | 0,19 (0,19) | −0,13 (0,42) | COVID 2020: −8,0 (2,6); rebote 2021: +5,0 (2,3) |

Entre paréntesis, el error estándar. Ningún coeficiente de El Niño es significativo: los datos anuales ni confirman ni contradicen −0,5 a −0,9 pp (con un ONI de 2,5 °C, el coeficiente por episodio daría −0,4 pp y el codificado como TX-9, −1,25 pp). El crecimiento medio en los 10 años de pico de episodio (3,12 %) es 0,8 pp menor que en los otros 41 (3,94 %).

**Descomposición por plan con la especificación G** (cada plan cubre los años *P*+1 a *P*+4; media de 1972-2025 = 3,68 %; el último plan, 2023-25):

| Plan | Años | Crec. medio | Brecha | Externo anual (mundo, precios, Fed) | El Niño | COVID | Residuo |
|---|---|---|---|---|---|---|---|
| 1970 | 1972-74 | 6,71 | +3,03 | +1,41 | −0,04 | +0,06 | +1,61 |
| 1974 | 1975-78 | 4,83 | +1,15 | +0,24 | +0,04 | +0,06 | +0,81 |
| 1978 | 1979-82 | 3,35 | −0,33 | −0,39 | +0,04 | +0,06 | −0,04 |
| 1982 | 1983-86 | 3,58 | −0,10 | −0,15 | −0,03 | +0,06 | +0,02 |
| 1986 | 1987-90 | 4,03 | +0,34 | −0,03 | −0,01 | +0,06 | +0,33 |
| 1990 | 1991-94 | 4,27 | +0,58 | −0,55 | −0,01 | +0,06 | +1,09 |
| 1994 | 1995-98 | 3,14 | −0,54 | +0,04 | −0,03 | +0,06 | −0,60 |
| 1998 | 1999-2002 | 0,36 | −3,32 | −0,44 | 0,00 | +0,06 | −2,95 |
| 2002 | 2003-06 | 5,08 | +1,40 | +0,82 | +0,04 | +0,06 | +0,48 |
| 2006 | 2007-10 | 3,91 | +0,23 | −0,36 | −0,01 | +0,06 | +0,54 |
| 2010 | 2011-14 | 5,12 | +1,44 | −0,07 | +0,04 | +0,06 | +1,41 |
| 2014 | 2015-18 | 2,24 | −1,44 | −0,14 | −0,08 | +0,06 | −1,28 |
| 2018 | 2019-22 | 3,53 | −0,15 | −0,11 | +0,04 | −0,69 | +0,61 |
| 2022 | 2023-25 | 1,63 | −2,05 | +0,11 | −0,04 | +0,06 | −2,17 |

**Lectura honesta.** (1) Con variables anuales, la parte externa medida casi nunca pasa de ±0,5 pp; solo 1970-74 (+1,41) y 2002-06 (+0,82) la superan. (2) 1978-82 y 1982-86 tienen brechas de −0,33 y −0,10 pp: los factores anuales no las explican ni las descartan, porque el canal de esos años (tasas de EE. UU. y cierre del crédito) no entra bien en este modelo (la tasa Fed sale con signo positivo y no significativo). Es una confirmación de que esos veredictos siguen siendo juicio. (3) La brecha de 1998-2002 (−3,3 pp) cae casi entera en el residuo, en línea con el FAVAR (30,4 % externo en 1998-2000 y residuo de −8,3 pp en 1999 en T07). (4) El rebote de 2021-22 compensa la caída de 2020: el plan 2018 queda cerca de la media en crecimiento (3,53 %), por lo que su «mixto» depende de pobreza, desempleo y desigualdad, no del PIB.

### 1.5 Qué hacer con los veredictos de la síntesis 01

- **1978-82 y 1982-86 (mixto):** sin cambio; mantener la nota «juicio, sin atribución cuantitativa abierta». Primer paso para cerrar: Edwards (1984), Kamas (1986) y Ocampo (1989) por una biblioteca con acceso.
- **1998-2002 (mixto, en disputa):** sin cambio; el FAVAR y la estimación nueva coinciden en que lo externo no explica el grueso.
- **2014-18 (mixto):** sin cambio de etiqueta; agregar la cota de 1.3 y corregir la cifra de El Niño (de 2,3 a 0,9 pp acumulados).
- **2018-22 (mixto):** sin cambio; aclarar que el PIB de 2019-22 (3,53 %) no se separa de la media.
- **2022-26 (predomina lo interno):** el veredicto de la síntesis 01 no usa TX-9 en lo que leí; la corrección baja la fuerza externa atribuida a El Niño en este plan de 2,1 a 0,6 pp, y el episodio de 2026 (pico ≥ +2,73 °C en SON de 2026) pasa a 2026-30.

## 2. El Niño: de «por año» a «por episodio»

### 2.1 Qué se sabe del parámetro

| Pregunta de la brecha | Respuesta | Fuente |
|---|---|---|
| ¿Se midió para Colombia? | Sí: VAR por país con El Niño como variable exógena (Colombia, Bolivia, Ecuador y Perú); el Cuadro 2 de CEPAL da −0,5/−0,6/−0,9 pp en Colombia | [5] (resumen vía Crossref); [4], Cuadro 2 |
| ¿Es por año o por episodio? | Es un **escenario para 2024**: efecto en el crecimiento de ese año si hay un El Niño moderado, fuerte o extremo. No dice cuántos años dura ni cómo se reparte en un episodio de dos o tres años | [4], Cuadro 2 («en 2024»); [5] («en 2024») |
| ¿Cómo se define la intensidad? | Solo la nota 2 de CEPAL: «extremo» = aumento de **2,25 °C** en el índice Niño 3.4. Los cortes moderado y fuerte no están en CEPAL; los de TX-9 (1,0-1,5; 1,5-2,0; ≥ 2,0) son **supuesto de la síntesis**, y TX-9 usa ≥ 2,0 para «extremo». `matriz_choques.json` y `docs/CHOQUES-MOTOR.md` (sección 4.3) usan 2,25 | [4], nota 2; síntesis 03, TX-9 |
| ¿Está abierto el original? | No: el BID responde 403 desde curl, WebFetch y doi.org. Se confirmó título, ocho autores, fecha (5-ene-2024), método y rangos por el resumen | [5] |
| Inflación | +1,7/+2,3/+3,3 pp para Colombia (CEPAL); el resumen dice +0,7 a +3,5 pp para Colombia, Bolivia y Perú: el rango contiene los tres valores | [4]; [5] |
| Aviso | En el resumen el máximo de pérdida de crecimiento es 3,4 pp; CEPAL pone −4,4 pp para Ecuador en el caso extremo. El Cuadro 2 mezcla celdas de distintos autores (lo advierte el catálogo F20), así que la atribución fina de cada cifra a su estudio depende de leer el original | [4]; [5]; F20 |

### 2.2 Qué dicen los otros estudios (por episodio)

| Estudio | Alcance | Resultado | Lectura para TX-9 |
|---|---|---|---|
| Melo León, Riveros, Romero, Álvarez, Díaz y Calderón (DNP, Archivos de Economía 466; RIE WP 55, 2020) [6] | Colombia; episodio de 2015; insumo-producto con −20 % de oferta hídrica y +4,5 % en el precio de la electricidad | Producción −0,27 % = $3,1 billones de 2015 = **0,6 % del PIB**; el PIB habría crecido 3,7 % y no 3,1 % en 2015; más 0,1 % del PIB por servicios ecosistémicos de los incendios: costo mínimo de no adaptarse 0,7 % del PIB | **Efecto de un episodio, medido en Colombia** (solo el año 2015). Es menor que −0,9. CEPAL lo cita como «0,6 p.p. del crecimiento en 2015-2016», pero el documento solo mide 2015 |
| Martin (BID, 2016), vía [8] y [4] | Colombia, estimación histórica | Crecimiento −0,76 pp; inflación ≈ +1,2 pp | No abierto; no sé si es por episodio o por año |
| Beltran, Hadzi-Vaskov y Stepanov (FMI, REO Hemisferio Occidental, oct-2023, Anexo 2), vía [4] | Centroamérica, Panamá, República Dominicana, Colombia, Ecuador, Perú | El Niño fuerte: pérdida acumulada cercana a −1 % del PIB al sexto trimestre, con reversión antes de dos años | Por episodio, con reversión |
| CEPAL (2026), proyecciones locales [4] | América Latina y el Caribe | El Niño extremo: pérdida acumulada de 2 % del PIB regional en tres años (IC 95 %: −3,9 a −0,3), la mitad en el primer año | Por episodio, con persistencia |
| Callahan y Mankin (2023), vía [4] | Panel global; no específico de Colombia | PIB per cápita acumulado −0,97 (1 año), −2,18 (3 años), −2,92 (5 años) | Cota alta, otro universo |
| Cashin, Mohaddes y Raissi (FMI WP/15/89; JIE 106, 2017) [7] | GVAR de 21 modelos y 33 países; el choque es una reducción de una desviación típica del índice de oscilación del sur | **Colombia no está en la muestra.** Sudamérica: Argentina, Brasil, Chile, Perú; crecimiento de Perú −0,33 % tras 4 trimestres, no significativo; Chile −0,19 al impacto y luego positivo | Peldaño 3 y sin Colombia; sirve para decir que los efectos de El Niño en la región son pequeños y heterogéneos |
| Abril-Salcedo, Melo-Velandia y Parra-Amado (2020) y Bejarano-Salcedo y otros (BDE 1102, 2020) [10] | Alimentos de Colombia; 8 episodios fuertes (mar-1962 a dic-2018) | Respuesta acumulada de +7,3 pp de la inflación de alimentos entre los meses 5 y 9; el efecto depende de la intensidad y el ONI es una medida imperfecta del clima local | Es **por episodio fuerte**, no por año |

### 2.3 Por qué el pico anual cuenta dos veces

`ONI_PICO_ANUAL` toma el valor extremo de cada año calendario. Un episodio que cruza el 31 de diciembre aparece en dos años: 1982-83 (2,12 y 2,14), 1986-88 (1,21 y 1,49), 1991-92 (1,43 y 1,54), 1997-98 (2,37 y 2,22), 2015-16 (2,59 y 2,50) y 2023-24 (1,99 y 1,84). TX-9 suma el parámetro en cada año con pico ≥ 1,0 y luego asigna el año al plan de los años *P*+1 a *P*+4. Eso produce tres errores:

1. **Doble conteo** de los seis episodios de arriba.
2. **Mala asignación por calendario:** el pico del episodio 1982-83 es DJF 1983 (gobierno 1982-86), pero TX-9 carga 1982 (NDJ, ONI 2,12) al plan 1978; el episodio de 2002 (JJA 2002 a JFM 2003; pico OND 2002) lo carga al plan 1998 y no al de 2002; el de ASO 2018 a MJJ 2019 lo carga al plan 2014 y no al de 2018.
3. **El episodio de 2026** (AMJ a SON 2026; pico +2,73 °C en SON, todavía creciendo: +2,16 en JAS, +2,51 en ASO, +2,73 en SON) se carga al plan 2022 solo porque el año 2026 cae en la ventana del plan; su pico es posterior al 7-ago-2026 y le corresponde a 2026-30.

### 2.4 Recuento por episodio (cálculo propio con [1]; contraste con [2] y [3])

Episodio = al menos 5 trimestres móviles consecutivos con ONI ≥ +0,5 (definición de la NOAA y de D4). Pérdida con los cortes y valores de TX-9 (moderado 1,0-1,5: −0,5; fuerte 1,5-2,0: −0,6; extremo ≥ 2,0: −0,9). Episodios con pico < 1,0 (1976-77, 1994-95, 2004-05, 2006-07 y 2019-20) no cuentan, como en TX-9.

| Plan | TX-9 (pp) | Episodio asignado por su pico (trimestre, ONI, categoría) | Por episodio (pp) | Reparto por meses del episodio (pp) | Con extremo ≥ 2,25 (pp) | TX-9 / episodio |
|---|---|---|---|---|---|---|
| 1970 | 0,6 | 1972-73 · OND 1972 · +1,84 · fuerte | **0,6** | 0,60 | 0,6 | 1,0 |
| 1974 | 0 | — | **0** | 0 | 0 | — |
| 1978 | 0,9 | — (el pico de 1982-83 es posterior al 7-ago-1982) | **0** | 0,19 | 0 | — |
| 1982 | 1,4 | 1982-83 · DJF 1983 · +2,14 · muy fuerte | **0,9** | 0,71 | 0,6 | 1,6 |
| 1986 | 0,5 | 1986-88 · ASO 1987 · +1,49 · moderado | **0,5** | 0,50 | 0,5 | 1,0 |
| 1990 | 1,1 | 1991-92 · DJF 1992 · +1,54 · fuerte | **0,6** | 0,60 | 0,6 | 1,8 |
| 1994 | 1,8 | 1997-98 · NDJ 1997 · +2,37 · muy fuerte | **0,9** | 0,90 | 0,9 | 2,0 |
| 1998 | 0,5 | — (el pico de 2002 es posterior al 7-ago-2002) | **0** | 0,06 | 0 | — |
| 2002 | 0 | 2002-03 · OND 2002 · +1,19 · moderado | **0,5** | 0,44 | 0,5 | 0 |
| 2006 | 0,6 | 2009-10 · NDJ 2009 · +1,50 · fuerte | **0,6** | 0,60 | 0,6 | 1,0 |
| 2010 | 0 | — | **0** | 0 | 0 | — |
| 2014 | 2,3 | 2014-16 · NDJ 2015 · +2,59 · muy fuerte | **0,9** | 0,90 | 0,9 | 2,6 |
| 2018 | 0 | 2018-19 · NDJ 2018 · +1,05 · moderado | **0,5** | 0,50 | 0,5 | 0 |
| 2022 | 2,1 | 2023-24 · NDJ 2023 · +1,99 · fuerte | **0,6** | 1,05 | 0,6 | 3,5 |
| 2026 | 0 | 2026 (abierto) · SON 2026 · +2,73 · muy fuerte | **0,9** | 0,45 | 0,9 | 0 |

**Controles del recuento.** (a) Mis meses de El Niño por gobierno reproducen los 14 valores de `GOB_MESES_EL_NINO` (10, 11, 3, 11, 17, 13, 17, 1, 14, 14, 0, 20, 16, 14). (b) Los picos coinciden con la tabla ONI v6 de la NOAA [2] (DJF 1983: 2,1; ASO 1987: 1,5; DJF 1992: 1,5; NDJ 1997: 2,4; OND 2002: 1,2; NDJ 2009: 1,5; NDJ 2015: 2,6; NDJ 2018: 1,1; NDJ 2023: 2,0; SON 2026: 2,7). (c) **Bordes:** ASO 1987 (1,49) y DJF 1992 (1,54) están pegados al corte de 1,5; NDJ 2009 vale exactamente 1,50; NDJ 2018 vale 1,05. Un redondeo mueve ±0,1 pp en cada uno.

**Tres lecturas del reparto** (columnas de la tabla): *por pico* es la regla principal, porque el efecto sobre el producto llega con rezago a la fase de máxima anomalía; *por meses* reparte la pérdida según los meses del episodio que caen en cada gobierno (cota inferior de lo que se carga al gobierno del pico); *con extremo ≥ 2,25* usa la definición de CEPAL y baja 1982-86 a 0,6 porque 2,14 sería «fuerte».

**Inconsistencia interna de TX-9:** la tabla pone al lado «Meses de El Niño (de 48)» y «Crecimiento perdido»: 2002-06 tiene 14 meses y 0 pérdida, 2018-22 tiene 16 meses y 0, mientras 1998-2002 tiene 1 mes y 0,5 y 1978-82 tiene 3 meses y 0,9.

### 2.5 Efecto sobre el peso de lo externo en cada plan

TX-9 reporta puntos acumulados en el plan (suma de pérdidas anuales); el crecimiento medio anual del plan baja esa cifra dividida entre cuatro.

| Plan | TX-9 (por año) | Por episodio (por año) | Brecha del plan que se quiere explicar | Parte atribuida a El Niño: TX-9 → episodio |
|---|---|---|---|---|
| 2014-18 | 0,58 pp | 0,23 pp | 2,36 pp (crecimiento 2,24 % en 2015-18 frente a 4,6 % del plan; ficha 2014) | 24 % → **≈10 %** |
| 2022-26 | 0,53 pp | 0,15 pp | — | — |

(La brecha de 2014 es el supuesto de la ficha menos el D1; no hay brecha comparable para 2022-26 en las fichas leídas.)

### 2.6 Sensibilidad por persistencia

Si la pérdida de un episodio dura dos años y el segundo año repite el primero (patrón de CEPAL: la mitad de la pérdida acumulada de tres años cae en el primer año), la pérdida por episodio se duplica: extremo 1,8 pp, fuerte 1,2 pp, moderado 1,0 pp. Entonces: 2014-18 = 1,8 (TX-9: 2,3; cociente 1,3), 2022-26 = 1,2 (cociente 1,75), 1994-98 = 1,8 (cociente 1,0), 2002-06 = 1,0, 2018-22 = 1,0 y 2026-30 = 1,8. En el otro extremo, con la reversión de Beltran y otros (pérdida de nivel de ≈1 % y recuperación en dos años), la pérdida acumulada en un plan de cuatro años es cercana a 0 en nivel. **Rango de lo que debe entrar al modelo por episodio extremo:** 0,6 pp (Melo León, 2015) a 1,8 pp (persistencia de CEPAL), con 0,9 pp como valor central (Andrian y otros). El supuesto de TX-9 («el efecto es contemporáneo y no se acumula en nivel sin la dinámica de M2») es coherente con el valor central por episodio, no con la suma de años.

### 2.7 Texto sugerido para TX-9 (no aplicado: no modifico otros archivos)

> **Cambios.** `ENSO`: episodios observados (D4 `ENSO_EPISODIOS`) → sin El Niño. Cada episodio se asigna al gobierno en que cae su pico (trimestre de máximo ONI) y entra una sola vez, con la pérdida de su categoría.
> **Justificación.** [...] Andrian y otros (2024) es un escenario para el año 2024 (VAR con El Niño exógeno), no un efecto por año de episodio; «extremo» = +2,25 °C en Niño 3.4 (CEPAL 2026, nota 2). Validación con un episodio colombiano: −0,6 pp en 2015 (Melo León y otros 2020). Rango por episodio extremo: 0,6 a 1,8 pp.
> **Tabla.** 1970: 0,6 · 1974: 0 · 1978: 0 · 1982: 0,9 · 1986: 0,5 · 1990: 0,6 · 1994: 0,9 · 1998: 0 · 2002: 0,5 · 2006: 0,6 · 2010: 0 · 2014: 0,9 · 2018: 0,5 · 2022: 0,6 · 2026: 0,9 (abierto; escenario).

## 3. Los choques que Edwin agregó el 5-dic

### 3.1 Cuánto hay en las síntesis (cálculo propio sobre los archivos del repositorio)

- `datos/contrafactuales_pnd.json`: 79 contrafactuales (69 de plan y 10 transversales). Módulos: M2 69, M3 29, M1 27, M4 26, M9 23, M6 15, M5 13; **M7 y M8: 0**. La familia `choque` tiene 5 (CF-1990-4 racionamiento de 1992-93; CF-2002-2 precio del crudo; CF-2006-5 comercio con Venezuela; TX-9 El Niño; TX-10 precios de materias primas): ninguno de tecnología, terceros no estatales, movimientos o ideas. Menciones en el texto de los 79: «factura» 1 y «coca» 1; **cero** de «celular», «internet», «digital», «redes», «tecnolog», «evangél», «plebiscito» y «estallido».
- La síntesis 03 lo dice de M7: «series de confianza, urbanización y tecnología (no lo mueve ningún contrafactual de plan)». La síntesis 01 no contiene las palabras «tecnología», «celular», «redes sociales» ni «pagos digitales». En la síntesis 04 la tecnología entra solo como medida MED-02 (factura electrónica).
- Taxonomía de causas (ENCARGO): `choque_externo` y `grupo_de_presion` con `origen`. Las 15 fichas codifican tecnología, ideas y terceros no estatales solo como episodios dentro de otras causas (por ejemplo, la migración venezolana como `choque_externo` en 2014), sin distinguir el tipo de choque.

### 3.2 Propuesta de codificación (sin tocar el ENCARGO)

Conservar las 10 claves para que los 15 planes sigan comparables y agregar a cada causa de tipo `choque_externo` o `grupo_de_presion` dos atributos obligatorios:

| Atributo | Valores | Para qué |
|---|---|---|
| `subtipo` | `precio`, `financiero`, `clima`, `sanitario`, `tecnologia`, `tercero_estatal`, `tercero_no_estatal`, `movimiento_idea` | Permite contar cuánto de la causa externa de cada plan es tecnología, terceros o ideas; hoy todo queda en «choque externo» |
| `clase` | `exogeno`, `semiendogeno` | Solo los exógenos entran a la separación de factores (arquitectura 2.7); evita atribuir a lo externo lo que es semiendógeno (la ayuda de EE. UU., la coca) |

Reglas de mapeo: EE. UU., el FMI y las calificadoras → `grupo_de_presion`, origen `externo`, subtipo `tercero_estatal`; carteles y redes criminales extranjeras → `conflicto_ilegalidad`, origen `externo`, subtipo `tercero_no_estatal`; Iglesias y ONG con vínculos externos → `grupo_de_presion`, `tercero_no_estatal`; difusión de celular, internet, factura electrónica o pagos digitales → `choque_externo`, subtipo `tecnologia`, clase `semiendogeno` (la llegada es exógena y la adopción depende del país, como dice CHOQUES-MOTOR sección 1.1); estallido, feminismos, evangélicos y sus contramovimientos → `grupo_de_presion`, origen `interno`, subtipo `movimiento_idea`. Una clave nueva (`cambio_tecnologico_ideas`) solo se justifica si Edwin quiere una causa separada, a costa de recodificar los 15 planes.

### 3.3 Qué hay medido en Colombia, choque por choque

Los parámetros de difusión son los de `docs/CHOQUES-MOTOR.md` (sección 3).

| Choque | Efecto medido en Colombia | Parámetro de difusión de CHOQUES-MOTOR | Hallazgo de esta brecha | Falta |
|---|---|---|---|---|
| **Factura electrónica y recaudo (DIAN)** | Solo adopción: 122.000 facturadores al empezar la obligación escalonada (15-jun-2020, Res. DIAN 000042 de 5-may-2020) y 1.143.000 en mar-2024 (×9,4); 820 millones de facturas en 2020 y 2.327 millones en 2023 (×2,8) (vía F17). La DIAN dice que el aumento no se ve en el recaudo de enero de 2024. Sin evaluación de impacto (T05, T10) | No usar Bass: la adopción la fija un plazo (escalones por grupo). Efecto: +5,5 / +7,4 / +12 % de ventas gravables reportadas (Perú; rango del banco ya duplicado); proyección de la DT-CARF de +0,2 a +1,1 % del PIB (otros países) | Tras tres intentos (Crossref ×2 y el repositorio) **no hay estimación causal para Colombia**. El rango inferior de la matriz debe seguir en 0 | Brecha del IVA por grupos de obligados (DIAN, MFMP) 2017-2024 |
| **Rendimiento de la coca por hectárea (SIMCI)** | Área (estable): 48.189 ha (2013) → 261.386 ha (2024). Rendimiento: 6,4 → 8,5 t/ha/año de hoja fresca (+33 %) y 7,8 → 10,7 kg/ha de cocaína (+37 %) entre 2022 y 2023; producción potencial 1.738 → 2.664 t (+53 %) [24, resumen 2023] | `tecnologia.ilegal`: +6,6 % anual en 2014-2023 (4,7 → 8,5) y +33 % en 2022-23; solidez «alta» | **El +33 % no es un choque técnico de 2022-23.** El informe 2024 [24] (preámbulo; mesas de Viena del 13 al 17 de abril de 2026) dice que el indicador de 2023 «concentró la acumulación de transformaciones ocurridas durante un periodo aproximado de hasta cuatro años en unas zonas del país» y que no lo publica hasta actualizar la metodología. La pendiente de largo plazo puede ser correcta; su calendario, no. Bajar la solidez a «baja», usar el **área** como variable de estado y el rendimiento como intervalo simétrico (regla 5.1) | Serie de rendimiento 2001-2021 de los informes UNODC; nueva metodología de UNODC y Gobierno |
| **Régimen de exploración de la ANH (Decreto 1760 de 2003) y reservas** | Descriptivo [14][15]: producción 541 kbd (2003), estancada en ≈540 kbd en 2004-07 y ≈1.000 kbd en 2013-15; reservas en descenso 2000-2007 y ≈2.200 millones de barriles desde 2008 (2.308 millones y 6,4 años de producción a fines de 2014); pozos exploratorios 100 (2008), 126 (2011), 131 (2012) y 24 (2015); 130 contratos E&P en 2011 y 2012; tasa de éxito exploratorio 21 % (años 80), 15 % (años 90), ≈46 % (2009-14), 38,4 % (2013) y 6,8 % (2014); de las reservas incorporadas en 2003-08, 80 % por revaluación de campos y 20 % por descubrimientos | No es difusión: es un escalón de régimen con rezago exploración-producción de varios años; sin parámetro en CHOQUES-MOTOR | **El efecto del régimen no se identifica.** Coinciden el crudo ×3,9 (2002-08), la mejora de seguridad y el cambio contractual; el propio Banco de la República los menciona juntos [14]. No hay contrafactual de plan sobre 2003-04 (solo CF-2026-5 sobre exploración y CF-2002-2 sobre precio) | Serie de reservas y de factor de recobro 2000-2025; estudio con grupo de control |
| **Pagos digitales** | Ingreso Solidario: ser elegible subió 14 puntos la probabilidad de abrir cuenta (regresión discontinua, 3.563 hogares; 3.084.987 hogares en abr-2021). Adultos con cuenta: 30,4 % (2011) → 57,1 % (2024); salario recibido en cuenta 47 % (2014) → 68 % (2024) (Findex, vía F17 y la matriz) | Sin ajuste de Bass; con 5 puntos de Findex no se identifican p, q y m | Ya estaba; no encontré efecto sobre la fuga o la entrega más corta. Se mantiene «sin estimación» | Efecto sobre la fuga (SECOP II y entrega por cuenta) |
| **Redes y protesta en 2019-2021** | CINEP: piso de 362 luchas por año (1991-95) y pico de 937 (2011-15); ρ = 0,86 (1976-2016). El 21-nov-2019 salieron ≈207.000 personas (0,4 % de la población, lejos del 3,5 % de Chenoweth); el paro de 2021 logró el retiro de la reforma en 5 días; corpus de 1.215.646 tuits del paro de 2021 (vía F19). El efecto causal de las redes sale de otros países: elasticidad 0,46 a la probabilidad de protesta (Enikolopov y otros, Rusia) y el panel de países de Fergusson y Molina (SSRN 3553514; CEDE 18002), sin magnitud extraída | Umbrales: distribución casi uniforme entre 0 y 1 (España 2011), masa crítica 25 % (laboratorio); φ, ψ, ω, κ, λ y ν **sin valor** | La serie del paquete de CINEP termina en 2016: **no cubre 2019-2021**. ACLED exige registro y no lo consulté. No hay nada que mover en M5 y M7 con evidencia colombiana | Microdatos de CINEP 2017-2024 por solicitud; panel MinTIC |
| **Terceros no estatales** (carteles extranjeros, redes religiosas, ONG, plataformas) | Ninguno (CHOQUES-MOTOR 3.5 y 5.2: «sin serie colombiana: solo priors genéricos») | Contagio de Bass con priors genéricos (p = 0,03 y q = 0,38, fuente secundaria) | Sin dato | Fuentes por tipo de tercero |

### 3.4 Contrafactuales propuestos que moverían M7 (no existen hoy)

Todos entran como «techo» o «sin magnitud» (regla 5): ninguno tiene un efecto colombiano identificado más allá de la apertura de cuentas.

| Id propuesto | Pregunta | Palanca o mecanismo | Magnitud y fuente | Etiqueta |
|---|---|---|---|---|
| MT-1 | ¿Y si la obligación de factura electrónica hubiera cubierto a todos los grupos desde 2016 y no desde junio de 2020? | `enforcement`, `cumplimiento` (evasión del IVA, hoy 0,236 en el modelo); M1 como escalón | +5,5 a +12 % de ventas gravables reportadas (Perú, rango duplicado); 0,2 a 1,1 % del PIB (DT-CARF); en Colombia, efecto no visible en el recaudo de enero de 2024 | techo, peldaño 3 |
| MT-2 | ¿Y si Familias en Acción y similares hubieran pagado por cuenta digital desde 2018? | M3 (entrega) y M7 (adopción) | +14 pp de apertura de cuentas (Ingreso Solidario, regresión discontinua); efecto sobre la fuga: sin dato | efecto solo para la cuenta; techo para lo demás |
| MT-3 | ¿Y si la penetración de redes en 2019 hubiera sido 10 % menor? | M7 → M5 (protesta) | Elasticidad de 0,46 (0,23-0,92) a la probabilidad de protesta y 1,9 a los manifestantes (otro país) | techo, peldaño 3 |
| MT-4 | ¿Y si el rendimiento de la coca hubiera crecido la mitad de lo supuesto? | M4 `ilegal` | Sin magnitud hasta que UNODC actualice el indicador | sin magnitud |
| MT-5 | ¿Y si el régimen de contratos de 2003-04 no se hubiera adoptado? | M2, M1 (escalón) | Producción 541 kbd (2003) frente a ≈1.000 kbd (2013-15), confundida con el precio | sin magnitud |

## 4. Qué ficha o síntesis corrige o completa

| Documento | Qué corrige o completa |
|---|---|
| `investigacion/sintesis/03-contrafactuales.md`, TX-9 | Cambiar la tabla por la de 2.4 y la justificación por 2.7; corregir «Años con El Niño moderado o más» y el umbral de «extremo» (2,25) |
| `datos/contrafactuales_pnd.json`, TX-9 | Mismos valores por plan; registrar el reparto por pico como regla |
| `investigacion/temas/T07`, resumen 11 y P11 (`ENSO`) | Pasar «no verificable» a «verificado en el resumen y en CEPAL; original no abierto»; anotar «escenario para 2024», «extremo = +2,25 °C» y el rango por episodio de 2.6; agregar a Melo León como medición colombiana |
| T07 P2.1 y P2.4 | Agregar [12] y [13] (2000-2014 y 138 países); precisar que no hay descomposición de la tendencia y que para 1970-1985 y 2017-2025 no hay estudio abierto |
| T07 P8 (coca) y `datos/matriz_choques.json` (`tecnologia.ilegal`) | Bajar la solidez «alta»; marcar el +33 % de 2022-23 como artefacto de la actualización de 2023; usar el área |
| `docs/CHOQUES-MOTOR.md`, 2.1 y 4.1 | Corregir la fila «tecnología × ilegal» (2.1) y declarar el efecto de El Niño por episodio y no por año (2.1 y 4.1); el umbral de 2,25 °C de la sección 4.3 ya es el de CEPAL |
| `investigacion/sintesis/01-por-que-no-funcionaron.md`, fila 2014-18 | Agregar la cota de 1.3 y El Niño en 0,9 pp |
| `investigacion/ENCARGO.md` (taxonomía) | Proponer `subtipo` y `clase` (3.2) |
| `investigacion/sintesis/03`, sección 1.2 (módulos) | Anotar que M7 y M8 no los mueve ninguno de los 79 contrafactuales y que 3.4 propone cinco |

## 5. Vacíos que quedan

1. **1970-1985:** abrir Edwards (1984), Kamas (1986) y Ocampo (1989) con acceso bibliotecario.
2. **FAVAR 1986-2025:** no se reestimó; falta el PIB trimestral del DANE empalmado y cuatro series externas trimestrales (VIX, tasa externa, precios de materias primas, actividad mundial). D4 solo trae series anuales.
3. **FMI:** Selected Issues de 2016 (capítulo de inflación con El Niño), WP/17/208 (Roch) y WP/17/… (Grigoli y otros): eLibrary bloqueada.
4. **Andrian y otros (2024):** abrir el original (BID 403) para ver los cortes de intensidad, los intervalos y si la respuesta se extiende más allá de 2024.
5. **ONI y RONI:** la NOAA usa ahora el índice relativo (RONI) para el monitoreo oficial y la tabla ONI v6 avisa que los valores recientes pueden cambiar hasta dos meses después; el episodio de 2026 sigue abierto. El recuento debe repetirse al cerrar el episodio.
6. **Coca:** pedir a UNODC o al Gobierno la serie de rendimiento revisada.

## Fuentes

1. NOAA, Centro de Predicción del Clima, `oni.ascii.txt` (descargado el 5-dic-2026, hasta SON 2026): https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt
2. NOAA CPC, tabla ONI con ERSST v6 (valores a un decimal): https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/oni/v6/
3. `datos/choques_exogenos.json` (D4): `ENSO_EPISODIOS`, `GOB_MESES_EL_NINO`, `ONI_PICO_ANUAL`, series de precios y de la Fed; `datos/colombia_historico.json` (D1): `pib_crec_dane_empalmado`.
4. CEPAL (2026). *Los efectos del fenómeno El Niño en América Latina y el Caribe y recomendaciones para enfrentarlo*, Informe Especial N.º 3 (Cuadro 2, nota 2, gráfico 6, referencias): https://repositorio.cepal.org/server/api/core/bitstreams/405b4e6b-33cb-4c0c-8a1d-2e0aec01dc21/content
5. Andrian, Álvarez, Chávez, Díaz, Larrahondo, Serrudo, Alzamora y Cárdenas (2024). *Efectos del fenómeno «El Niño» en la Región Andina: una aproximación empírica*. BID. https://doi.org/10.18235/0005494 (metadatos y resumen: https://api.crossref.org/works/10.18235/0005494). Original no abierto.
6. Melo León, Riveros Salcedo, Romero Otálora, Álvarez, Díaz Giraldo y Calderón Díaz (2020). *Efectos económicos de futuras sequías en Colombia: estimación a partir del Fenómeno El Niño 2015*. RIE WP 55; DNP, Archivos de Economía 466: https://colaboracion.dnp.gov.co/CDT/Estudios%20Econmicos/466.pdf ; https://ideas.repec.org/p/rie/riecdt/55.html
7. Cashin, Mohaddes y Raissi (2017). «Fair weather or foul? The macroeconomic effects of El Niño», *Journal of International Economics* 106; versión IMF WP/15/89: https://www.imf.org/external/pubs/ft/wp/2015/wp1589.pdf
8. Martin, L. (2016). *¡Es Niño!: impacto económico en la Región Andina*. BID (vía [4]; no abierto). https://doi.org/10.18235/0010091
9. Beltran, Hadzi-Vaskov y Stepanov (2023). Online Annex 2, *El Niño's Potential Impact on Latin America*, REO Hemisferio Occidental, FMI (vía [4]; no abierto).
10. Abril-Salcedo, Melo-Velandia y Parra-Amado (2020), *Australian Journal of Agricultural and Resource Economics* 64(4): https://doi.org/10.1111/1467-8489.12394 (BDE 1085: https://ideas.repec.org/p/bdr/borrec/1085.html); Bejarano-Salcedo, Julio-Román, Caicedo-García y Cárdenas-Cárdenas (2020), BDE 1102: https://ideas.repec.org/p/bdr/borrec/1102.html (resúmenes).
11. Echavarría, González, López y Rodríguez (2012). BanRep, BDE 728: https://www.banrep.gov.co/sites/default/files/publicaciones/archivos/be_728.pdf
12. Fernández, González y Rodríguez (2015). «Sharing a ride on the commodities roller coaster». BanRep, BDE 915: https://www.banrep.gov.co/sites/default/files/publicaciones/archivos/be_915.pdf
13. Fernández, Schmitt-Grohé y Uribe (2017). «World shocks, world prices, and business cycles», *JIE* 108; NBER w22833: https://www.nber.org/system/files/working_papers/w22833/w22833.pdf
14. Toro, Garavito, López y Montes (2015). *El choque petrolero y sus implicaciones en la economía colombiana*. BanRep, BDE 906: https://www.banrep.gov.co/sites/default/files/publicaciones/archivos/be_906.pdf
15. Melo-Becerra, Ramos-Forero, Parrado-Galvis y Zarate-Solano (2016). *Bonanzas y crisis de la actividad petrolera y su efecto sobre la economía colombiana*. BanRep, BDE 961: https://www.banrep.gov.co/sites/default/files/publicaciones/archivos/be_961.pdf
16. Gruss, B. (2014). *After the Boom: Commodity Prices and Economic Growth in Latin America and the Caribbean*. FMI WP/14/154: https://www.imf.org/external/pubs/ft/wp/2014/wp14154.pdf
17. Francis y Restrepo-Angel (2018). BanRep, BDE 1055 (resumen): https://ideas.repec.org/p/bdr/borrec/1055.html ; https://doi.org/10.32468/be.1055
18. Roch, F. (2017). *The Adjustment to Commodity Price Shocks in Chile, Colombia, and Peru*. FMI WP/17/208 (resumen): https://doi.org/10.5089/9781484320648.001
19. Grigoli, Herman y Swiston (2017). *A Crude Shock*. FMI WP (resumen): https://doi.org/10.5089/9781484310175.001
20. Ojeda-Joya (2019). *Episodios de deterioro de la cuenta corriente en Colombia*. BanRep, BDE 1061 (resumen): https://ideas.repec.org/p/bdr/borrec/1061.html
21. Izquierdo, Romero y Talvi (2008), BID: https://doi.org/10.18235/0010885 ; Österholm y Zettelmeyer (2008), *IMF Staff Papers* 55(4): 595-623, https://doi.org/10.1057/imfsp.2008.20 (WP/07/176, resumen: 50 a 60 %).
22. Edwards (1984), *World Development* 12(11-12): 1107-1117, https://doi.org/10.1016/0305-750x(84)90005-6 ; Kamas (1986), *World Development* 14(9): 1177-1198, https://doi.org/10.1016/0305-750x(86)90119-1 ; Ocampo (1989), *Coyuntura Económica* (sin enlace). Solo metadatos.
23. FMI (2016). *Colombia: Selected Issues*, Country Report (resumen): https://doi.org/10.5089/9781484367520.002
24. UNODC-SIMCI y Gobierno de Colombia (2025). *Monitoreo de territorios con presencia de cultivos de coca 2023* (resumen): https://www.unodc.org/documents/crop-monitoring/Colombia/Colombia_monitoreo_2023.pdf ; UNODC-SIMCI (2026). *Monitoreo de los cultivos de coca 2024*: https://biesimci.org/fileadmin/2026/documentos/monitoreo_de_los_cultivos_de_coca_2024.pdf
25. Banco Mundial, WDI `NY.GDP.MKTP.KD.ZG` (COL, LCN, WLD), API v2, descargado el 5-dic-2026.
26. Repositorio: `docs/CHOQUES-MOTOR.md`; `investigacion/temas/T03, T05, T07, T10`; `investigacion/fuentes/F05, F17, F19, F20`; `investigacion/sintesis/01, 03, 04`; `datos/matriz_choques.json`; `datos/contrafactuales_pnd.json`; `datos/catalogo/F05.json` y `F20.json`.

## Verificación

Revisé yo mismo mis cinco cifras principales contra una segunda fuente. Salvo donde se indica, abrí los dos documentos.

| # | Cifra | Primera fuente | Segunda fuente | Resultado |
|---|---|---|---|---|
| 1 | Recuento por episodio: 2014-18 = 0,9; 2022-26 = 0,6; 1994-98 = 0,9; 1990-94 = 0,6; 1982-86 = 0,9; 1978-82 y 1998-2002 = 0; 2002-06, 2018-22 y 2026-30 = 0,5, 0,5 y 0,9 | Archivo ONI de la NOAA [1]: episodios, picos y gobiernos recalculados con script propio | Tabla ONI v6 de la NOAA [2] (picos a un decimal coinciden en los diez episodios) y D4 `ENSO_EPISODIOS`; además mis meses por gobierno reproducen los 14 valores de `GOB_MESES_EL_NINO` | **Confirmada.** Bordes: 1,49 (ASO 1987), 1,50 (NDJ 2009) y 1,54 (DJF 1992) están pegados al corte de 1,5, y 2,14 (DJF 1983) cae bajo el 2,25 de CEPAL |
| 2 | Andrian y otros: −0,5/−0,6/−0,9 pp (crecimiento) y +1,7/+2,3/+3,3 pp (inflación) «en 2024»; extremo = 2,25 °C | CEPAL (2026), Cuadro 2 y nota 2 [4], leído en el PDF | Resumen de Andrian y otros vía Crossref [5]: VAR con El Niño exógeno; crecimiento −0,1 a −3,4 pp «en 2024»; inflación +0,7 a +3,5 pp en Colombia, Bolivia y Perú | **Confirmada en sentido y rango; el valor de Colombia no se pudo cotejar en el original** (BID 403). Hay una discrepancia que no pude resolver: el resumen dice un máximo de 3,4 pp y CEPAL pone 4,4 pp para Ecuador en el caso extremo |
| 3 | Melo León y otros: −0,6 pp en 2015 (3,7 % frente a 3,1 %); 0,59 % del PIB | PDF del DNP [6]: resumen, sección 5.1, conclusiones y anexo (0,59 % = 3.141 mil millones sobre 531.262 mil millones) | Ficha de IDEAS [6] (0,6 % del PIB; costo mínimo 0,7 %) y D1: el PIB de 2015 hoy es 2,96 % (el 3,1 % del texto es la cifra de la época) | **Confirmada**; el recorte «2015-2016» de CEPAL no está en el documento (solo mide 2015) |
| 4 | Colombia: choques de precios de materias primas = 43,5 % (DSGE) y 47 % (SVAR) de la varianza del ingreso real, 2000T1-2014T3 | BDE 915, Cuadro 5 y comparación con el SVAR (Cuadro 9) [12] | Fernández, Schmitt-Grohé y Uribe [13] citan ≈50 % de [12] para Brasil, Chile, Colombia y Perú; y su propio promedio de 33 % (1960-2015) y 79 % (desde 2000) en 138 países | **Confirmada** (la segunda fuente es un resumen de otro país en conjunto, no una cifra de Colombia) |
| 5 | Rendimiento de la hoja de coca 6,4 → 8,5 t/ha (+33 %) en 2022-23 y su retiro por «hasta cuatro años» acumulados en un año | Resumen del informe UNODC 2023 [24] (tabla de rendimiento: 6,4 y 8,5 tm/ha/año, +33 %; 1.738 → 2.664 t, +53 %; 7,8 → 10,7 kg/ha, +37 %) | Preámbulo del informe 2024 [24], pág. 10 (el texto citado en 3.3) | **Confirmada** con los dos documentos abiertos; coincide con `datos/catalogo/F05.json` |
| 6 | (de control) FAVAR: 50,4 % (1986-2011), 59,3 %, 30,4 %, 74,2 % | BDE 728 [11], Cuadro 1 | T07, P2.1 | **Confirmada** (T07 estaba bien) |

**Qué no verifiqué.** (a) Las cifras del FMI (2014) citadas en [14] (−0,5 pp por USD 10 de petróleo): vía [14]. (b) Martin (2016), Beltran y otros (2023) y Callahan y Mankin (2023): vía CEPAL. (c) La estimación nueva de 1.4 es descriptiva (mínimos cuadrados con errores ordinarios, n = 51 a 54) y no se contrastó con otra especificación distinta de las cinco mostradas. (d) La cota de 1.3 suma un pronóstico condicional de otro universo al caso colombiano. (e) Los hechos de 2026 (El Niño en curso) son los del archivo de la NOAA a SON 2026 y no tienen segunda fuente más allá de la tabla v6.

**Neutralidad, personas y dinero.** No se menciona ninguna persona fuera de autores de estudios. Los valores en pesos van con año («$3,1 billones de 2015»). Se aplicó el mismo rasero a todos los gobiernos: el reparto por pico se aplica a los 15 planes.
