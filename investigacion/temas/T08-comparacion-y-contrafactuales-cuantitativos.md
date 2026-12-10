# T08 · Comparación internacional y contrafactuales cuantitativos (1970–2026)
> Ficha temática · Etiqueta tema-T08 · Corte de datos: 5-dic-2026 · Cobertura 1970–2026 (la última cifra de ingreso es 2025; de gobernanza, 2025; de confianza, 2022-2023) · Confianza general: **media** (alta en series de PIB, PTF y gobernanza; media en el costo del conflicto; baja en el dividendo de paz, en las elasticidades importadas de otros países y en todo lo que no tiene medición colombiana)

**Nota de método.** El presupuesto de búsquedas web de la sesión se agotó a mitad del trabajo; después no hice más búsquedas y solo usé descargas directas, `WebFetch` y lectura de PDF. **Leí con texto completo o con tablas y páginas verificables:** Riascos y Vargas (2011) [7], Cárdenas (2001, versión de trabajo del artículo de 2007) [6], Echeverry, Salazar y Navas (2001) [8], la presentación del DNP sobre el dividendo de paz [9], el estudio de control sintético de la Cepal (2025) [10], Acemoglu, Johnson y Robinson (2001) [12], Rodrik, Subramanian y Trebbi (2004) [13], Algan y Cahuc (2010) [15], Mauro (1995) [17], Abadie y Gardeazabal (2003) [18], Olken [21], Ferraz y Finan [22], Hanushek y Woessmann [23], Hausmann, Pritchett y Rodrik [24], la diapositiva de PTF del DANE [25] y la revisión de Knack (2002) [16]. **Solo leí un resumen** (una página que resume el documento, no el texto completo) de: Hofstetter [11], Cerra y Saxena [20], el capítulo de productividad del FMI [26] (leído con el resumidor de `WebFetch`, sin números de página) y Pinotti [19] (resumen de IDEAS; la revisión de verificación confirmó en ese resumen la cifra de 16 %, pero no el texto completo). **No pude leer:** Knack y Keefer (1997) y Zak y Knack (2001) en el original (sus cifras vienen de [16] y de un resumen de búsqueda), Vargas (2003), Rubio (1995), Parra (1998), Querubín (2003) y Betancur, Libos y Ortiz (2020) (todos vía [7] o [10]), ni nada del Banco de la República ni de Fedesarrollo sobre PTF o PIB potencial (el repositorio del Banco devuelve un captcha). Los cálculos propios llevan la etiqueta «cálculo propio» y se rehacen con los scripts de `trabajo-local/inv/tema-T08-scripts/` (`an_cmp.py`, `an_pwt.py`, `an_ptf2.py`, `an_cf.py`) y los archivos de `.../inv/tema-T08/` [32]. Esta ficha completa, no reemplaza, a T11 (pobreza y distribución) y a T06 (gobernabilidad). La verificación independiente del 5-dic-2026 (sección «Verificación») recalculó las series con descargas propias y releyó las fuentes citadas; corrigió una lectura de la tabla del DANE y suavizó cinco afirmaciones causales; las cifras del FMI [26] quedan «[no verificado]».

## Resumen

1. **En la mitad de América Latina durante 55 años, y rezagada de los que convergieron.** Con paridad de compra (Maddison, USD de 2011), el PIB por habitante de Colombia pasó de 4.932 (1970) a 14.469 (2022): 2,09 % al año, frente a una mediana de 1,82 % en 12 países latinoamericanos [1][32]. Ocupa el puesto 9.º de 18 países latinoamericanos (los de habla hispana o portuguesa con Venezuela, sin Cuba, Haití ni las islas del Caribe) en 1970 y en 2022 (7.º en 1990, 10.º en 2010). Frente a EE. UU. sube de 0,21 a 0,25. Pero frente a quienes sí convergieron (Corea 5,19 % al año, Malasia 4,09 %, República Dominicana 3,85 %, Turquía 3,58 %, Polonia 2,98 %, Panamá 2,97 %) se quedó atrás. Desde 1990 el rezago frente a los pares pequeños es claro (WDI, paridad de 2021): Colombia 1,82 % al año, frente a Chile 3,00 %, Perú 2,71 %, Costa Rica 2,76 %, Panamá 3,77 %, República Dominicana 3,51 %; Colombia/Chile pasa de 0,91 a 0,61 entre 1990 y 2025 [2][32]. El rezago se concentra en 1990-2000 (0,79 % al año); desde 2000 Colombia (2,23 %) crece como Chile (2,29 %) y más que ALC (1,31 %) y la OCDE (1,23 %).
2. **Los patrones 1 y 3 de la arquitectura quedan verificados y recalculados.** PIB por habitante (WDI, USD de 2015): 3,15 % (1970-80), 1,19 % (1980-90), 0,79 % (1990-2000), 2,64 % (2000-10), 2,37 % (2010-19) y 1,34 % (2019-25), 1,94 % en 1970-2025 [2]. PTF (PWT 11.0, precios nacionales): –0,15 % al año en 1970-2023, +0,80 % en los setenta, –0,37 % en los ochenta, **–1,25 % en los noventa**, –0,09 % en 2000-10, +0,23 % en 2010-19 [3][32]. La PTF toca su máximo en 1979 y su mínimo en 2002 (–16,5 %) y en 2023 sigue 14,8 % por debajo del máximo.
3. **El estancamiento es sobre todo de productividad, no solo de acumulación.** Cárdenas (2001): el crecimiento del PIB pasó de 5 % (1950-79) a 3 % (1980-2000); por trabajador, de 1,55 % a 0,66 %, y la contribución de la productividad, de +1,01 a –0,95 puntos [6, p. 11 y Tabla 3, p. 24]. Con PWT 11.0 y capital 0,3 o 0,53 de la renta, el residuo pasa de +0,83 / +0,57 a –0,85 / –0,80 puntos por trabajador [3][32]: la PTF explica entre 75 % y 92 % de la desaceleración del producto por ocupado, pero la profundización de capital también se frenó (con 0,53, de +0,97 a +0,37 puntos, cerca de un tercio de la desaceleración) y el capital humano la amortiguó (+0,15). La conclusión de Cárdenas de que la acumulación no explica la caída vale para su cuenta con la razón capital-producto [6, p. 11], no para la de capital por trabajador. El DANE mide una PTF de apenas 0,18 puntos de un crecimiento del valor agregado de 3,52 % en 2005-2021 [25, diap. 18]. El FMI: la PTF cayó más de 10 % en los noventa y siguió estancada hasta 2019 [26] **[no verificado]**.
4. **La causa del desplome no está identificada.** La hipótesis de Cárdenas (violencia y desigualdad) es una regresión de series de tiempo (R² ajustado 0,39; elasticidad de la PTF a los homicidios –0,04 y –0,75 por unidad de Gini; [6, p. 14]) y, aplicada a los cambios de homicidios y de Gini, reproduce cerca de la mitad de la caída de la PTF de PWT (cálculo propio, 51 %; es una asociación y no una causa, y los valores del Gini de 1982 y 2000 son lectura de una gráfica **[no verificado]**). Pero la PTF también cayó en México (–1,28 % al año en 1980-2000), Brasil (–1,57 %) y Perú (–2,43 %) [3][32]: parte del golpe fue regional. Para el modelo, la violencia entra a la PTF con rango ancho (×0,5 y ×2).
5. **Costo del conflicto: de 0,3 a 2,0 puntos al año según el estudio (más de 2,5 en Rubio si se suma la menor inversión); 0,54 es el valor central escogido aquí.** Vargas (2003): –0,3 puntos de crecimiento per cápita en los noventa y casi –1 en el repunte de fines de los noventa, 90 % por la PTF [7, p. 17]; Echeverry, Salazar y Navas: –0,54 puntos frente a la tendencia propia y una pérdida acumulada de 8 % del PIB a 1999, **pero** el crecimiento de Colombia en 1984-98 (4,1 %) superó al de su región (2,8 %) [8, pp. 20-22]; Rubio (1995): –2 puntos en los ochenta y 0,7 más por la menor inversión privada [7, p. 16]. En niveles, un control sintético del conflicto vasco da cerca de –10 % [18, p. 113] y uno de la mafia en el sur de Italia, –16 % [19, solo el resumen de IDEAS]. Un cálculo aritmético con los tres rangos da +8 % a +41 % del PIB por habitante de 2016, con +20 % central (cálculo propio). Son cotas altas: suponen que la pérdida no se recupera, mientras que Cerra y Saxena [20] hallan un rebote parcial del producto tras las guerras civiles.
6. **Dividendo de paz: el rango publicado va de 0,17 a 1,9 puntos al año, y la comparación posterior simple no muestra el aumento (sin aislar el efecto de la paz).** El DNP estima 1,1 a 1,9 puntos extra al año con un estudio de eventos de 36 países «sin análisis econométrico sofisticado» [9, pp. 5 y 8]; Betancur y otros (2020), 0,17 a 0,28 [10, p. 151]; Hofstetter (2016) sostiene que, de haber efectos, difícilmente serían de ese tamaño y no durarían por siempre [11]. Tras el acuerdo, el PIB real creció 2,37 % al año en 2017-2019 frente a 3,72 % en 2012-2016 [2][32], con factores de confusión (precio del petróleo, migración, paro de 2019). El control sintético de la Cepal muestra una brecha de +0,04 a +0,11 log-puntos en 2013-2019, pero con valores p de placebo ordinarios de 0,27 a 0,53 (los estandarizados, que los autores prefieren, van de 0 a 0,27) y un 69 % del peso en Ecuador y Paraguay [10, pp. 157 y 160].
7. **Las elasticidades importadas de variable instrumental son probablemente cotas altas.** Instituciones e ingreso: 0,94 log-puntos por punto del índice de expropiación (0-10; AJR [12, Tabla 4, p. 1386]); 0,70 por desviación estándar (DE) de Estado de derecho con MCO y 2,00 con variables instrumentales (RST [13, Tabla 2, panel A y B, col. 6]). Colombia está 1,31 DE por debajo de Chile en Estado de derecho (WGI 2025: –0,63 frente a +0,68) y su PIB por habitante es 1,64 veces menor: el coeficiente implícito es 0,38 y una regresión propia de 18 países da 0,45 (EE 0,10) [4][32]. Es decir: el IV de 2,00 no es usable como elasticidad de política (juicio de esta ficha: implicaría 13,7 veces el ingreso de Chile, frente a 1,64 observado).
8. **Confianza: 0,07 puntos de crecimiento por punto de confianza (×0,5 a ×2).** Knack y Keefer: 12 puntos de confianza ≈ 1 punto de crecimiento anual y 7 puntos ≈ 1 punto de inversión/PIB en 29 economías (1980-92; el efecto sobre el crecimiento se debilita con periodos más largos) [16, p. 16]; Zak y Knack, ≈ 1 punto por cada 15 (de segunda mano, **[no verificado]**). Algan y Cahuc: con la confianza heredada de Suecia, el PIB per cápita sería +59 % en México y +69 % en Rusia [15, p. 17]; Colombia no está en su muestra. La confianza interpersonal en Colombia es 4,5 % (WVS 2022) o 14,8 % (Latinobarómetro 2023): las dos series no se empalman [5].
9. **Corrupción y fuga: no hay medición colombiana.** Mauro: +1 DE de eficiencia burocrática se asocia con +4,75 puntos del PIB de inversión y +0,8 a +1,3 puntos de crecimiento [17, pp. 696, 701]; con todos los controles de Barro el coeficiente de crecimiento se vuelve pequeño y solo es significativo al 10 % en algunas especificaciones [17, Tabla VII, cols. 12-13]. Olken (experimento): las auditorías bajaron 8 puntos un faltante de 28 puntos del gasto en caminos [21, p. 23]. El rango de `fuga` queda abierto: 0,087 (Brasil, por violación) a 0,28 (Indonesia, caminos), sin valor central.
10. **«Cuánto más rica»: depende de con quién se compare, y los cálculos no se suman.** Desde 1990 con la mediana de 10 pares latinoamericanos: +30 % del PIB por habitante de 2025 (de +24 % con Uruguay a +50 % con Chile); con Panamá, República Dominicana, Polonia o Corea: +78 % a +106 %. Con la tendencia de 1950-79: +23 % (2022). Sin el colapso de la PTF de 1980-2000: +21 % a +48 % del producto por ocupado de 2000. Cerrar un tercio de la brecha de Estado de derecho con Chile: +18 % a +36 %. Son techos alternativos, no aditivos; la cota de coherencia es la brecha con Chile (×1,64) y Panamá (×2,0) [32].
11. **Qué pesa en qué planes.** El desplome de la PTF (1979-2002) pesa en los PND 1978 a 1998; el conflicto, de 1982 a 2006; el dividendo de paz y su prueba posterior, en 2014, 2018 y 2022; la confianza baja, en 2010-2022; el rezago frente a los pares pequeños, en 1994-1998 (ver P10).
12. **Huecos más graves:** sin PTF ni PIB potencial del Banco de la República ni de Fedesarrollo leídos; sin estudio colombiano de `fuga`, de confianza y crecimiento ni de control sintético del conflicto completo; Hofstetter solo en su resumen (verificado).

## Cortes de método que hay que respetar

| Serie | Corte o trampa | Efecto | Fuente |
|---|---|---|---|
| Maddison 2023 (`gdppc`, USD de 2011 en paridad) | Termina en 2022; la paridad (2011) es distinta de la de WDI (2021) | Los niveles y razones de Maddison y de WDI no se mezclan: Colombia/Chile da 0,64 en 2022 con Maddison y 0,61 en 2025 con WDI | [1][2] |
| PIB por habitante en USD constantes de 2015 (WDI, `NY.GDP.PCAP.KD`) frente a paridad de compra | T11 usa USD constantes; esta ficha usa paridad | Colombia/Corea en 1970: 1,2 en USD constantes (T11) y 1,66 en paridad (Maddison): la brecha con Corea es mayor en USD de mercado | [1][2][30] |
| PWT 11.0, `rtfpna` | PTF de precios nacionales: solo sirve para tasas de crecimiento, no para comparar niveles entre países; la participación del trabajo de 1950-70 es una extrapolación (0,472) | Las tasas por década son comparables entre países; los niveles no | [3][27] |
| Cárdenas (2001 frente a 2007) | Cárdenas trabaja con producto por trabajador y con capital de 0,3; PWT usa 0,47-0,53 | Los «+1,01 y –0,95» no coinciden con el residuo de PWT (+0,57 y –0,80 por trabajador con capital de 0,53); el signo y la fecha sí | [6][3] |
| Empleo en PWT | El PIB por ocupado de 1980-2000 es 0,03-0,14 % en PWT y 0,66 % en Cárdenas | La serie de empleo cambia la contribución del capital, no la de la PTF | [3][6] |
| Confianza interpersonal | La misma pregunta da 4,5 % (WVS 2022) y 14,8 % (Latinobarómetro 2023); los años de OWID son los de cierre de cada oleada | No empalmar; usar una sola serie como base | [5] |
| WGI | Escala de –2,5 a +2,5 sobre una muestra mundial; los indicadores se actualizan hacia atrás | Las cifras de 1996-2025 son las de la edición de 25-sep-2026 | [4] |
| Elasticidades de otros países | Son efectos de nivel de largo plazo (25-30 años) o de promedios de 10-40 años, no de un año | No aplicarlas como shocks anuales | [12][13][14][23] |

---

## P1. ¿Cuánto creció el ingreso por habitante de Colombia frente a sus pares, 1970-2025?

**Hechos (Maddison 2023, USD de 2011 en paridad de compra) [1][32].**

| País | 1970 | 1990 | 2022 | Crecimiento anual 1970-2022 | Razón con Colombia 1970 | Razón con Colombia 2022 |
|---|---|---|---|---|---|---|
| **Colombia** | 4.932 | 7.693 | 14.469 | **2,09 %** | 1,00 | 1,00 |
| Chile | 8.195 | 10.203 | 22.741 | 1,98 % | 1,66 | 1,57 |
| México | 6.873 | 9.699 | 16.235 | 1,67 % | 1,39 | 1,12 |
| Brasil | 4.635 | 7.842 | 14.640 | 2,24 % | 0,94 | 1,01 |
| Perú | 6.143 | 4.795 | 12.763 | 1,42 % | 1,25 | 0,88 |
| Argentina | 11.639 | 10.254 | 18.292 | 0,87 % | 2,36 | 1,26 |
| Uruguay | 8.030 | 10.305 | 20.182 | 1,79 % | 1,63 | 1,39 |
| Costa Rica | 5.984 | 7.567 | 15.497 | 1,85 % | 1,21 | 1,07 |
| Panamá | 5.131 | 7.119 | 23.557 | 2,97 % | 1,04 | 1,63 |
| Ecuador | 4.535 | 6.221 | 10.124 | 1,56 % | 0,92 | 0,70 |
| Rep. Dominicana | 2.488 | 3.939 | 17.714 | 3,85 % | 0,50 | 1,22 |
| Corea del Sur | 2.975 | 13.874 | 41.321 | 5,19 % | 0,60 | 2,86 |
| Malasia | 3.314 | 8.179 | 26.629 | 4,09 % | 0,67 | 1,84 |
| Turquía | 4.398 | 8.606 | 27.362 | 3,58 % | 0,89 | 1,89 |
| Polonia | 7.058 | 8.150 | 32.468 | 2,98 % | 1,43 | 2,24 |
| Tailandia | 2.700 | 7.385 | 16.421 | 3,53 % | 0,55 | 1,13 |
| España | 9.503 | 19.215 | 34.123 | 2,49 % | 1,93 | 2,36 |
| EE. UU. | 23.958 | 36.982 | 58.487 | 1,73 % | 4,86 | 4,04 |

Fuente: [1], columna `gdppc` (base 2011), cálculo propio de la tasa compuesta (`an_cmp.py`). Colombia/EE. UU.: 0,206 (1970), 0,229 (1980), 0,208 (1990), 0,185 (2000), 0,227 (2010), 0,241 (2019), 0,247 (2022).

**Décadas: Colombia frente a 12 pares latinoamericanos (Chile, México, Brasil, Perú, Argentina, Uruguay, Costa Rica, Panamá, Ecuador, R. Dominicana, Bolivia, Paraguay; sin Venezuela) [1][32].**

| Periodo | Colombia | Mediana de los 12 | Rango de los 12 | Colombia, WDI (USD de 2015) |
|---|---|---|---|---|
| 1970-80 | 3,24 % | 2,85 % | 0,97 a 6,11 | 3,15 % |
| 1980-90 | 1,26 % | –0,29 % | –3,43 a 1,24 | 1,19 % |
| 1990-2000 | 1,00 % | 2,36 % | –0,66 a 5,59 | 0,79 % |
| 2000-10 | 2,79 % | 2,93 % | 1,54 a 5,21 | 2,64 % |
| 2010-19 | 2,19 % | 2,18 % | –0,64 a 4,84 | 2,37 % |
| 2019-22 (WDI: 2019-25) | 2,08 % | 0,59 % | –1,48 a 2,21 | 1,34 % |
| 1970-2022 (WDI: 1970-2025) | 2,09 % | 1,82 % | 0,87 a 3,85 | 1,94 % |

Colombia no tuvo «década perdida» en los ochenta (+1,26 % frente a una mediana de –0,29 %) y sí perdió terreno en los noventa. Posición entre 18 países latinoamericanos (Maddison): 9.º (1970), 7.º (1990), 10.º (2010), 9.º (2022); Colombia/mediana de los otros 17: 1,06 (1970), 1,24 (1990), 0,99 (2010), 1,13 (2022).

**Después de 1990 (WDI, `NY.GDP.PCAP.PP.KD`, USD de 2021 en paridad) [2][32].**

| País | 1990 | 2025 | Crecimiento 1990-2025 | Crecimiento 2000-2025 | Razón con Colombia 1990 | Razón con Colombia 2025 |
|---|---|---|---|---|---|---|
| **Colombia** | 9.999 | 18.779 | **1,82 %** | **2,23 %** | 1,00 | 1,00 |
| Chile | 10.955 | 30.863 | 3,00 % | 2,29 % | 1,10 | 1,64 |
| Perú | 6.316 | 16.079 | 2,71 % | 3,01 % | 0,63 | 0,86 |
| Costa Rica | 10.980 | 28.443 | 2,76 % | 2,87 % | 1,10 | 1,51 |
| Uruguay | 14.061 | 32.742 | 2,44 % | 2,25 % | 1,41 | 1,74 |
| Panamá | 10.264 | 37.516 | 3,77 % | 3,85 % | 1,03 | 2,00 |
| Rep. Dominicana | 7.328 | 24.543 | 3,51 % | 3,30 % | 0,73 | 1,31 |
| México | 17.170 | 21.912 | 0,70 % | 0,27 % | 1,72 | 1,17 |
| Brasil | 12.633 | 20.025 | 1,32 % | 1,44 % | 1,26 | 1,07 |
| Argentina | 17.007 | 27.847 | 1,42 % | 0,90 % | 1,70 | 1,48 |
| Ecuador | 9.105 | 14.319 | 1,30 % | 1,79 % | 0,91 | 0,76 |
| Corea del Sur | 14.378 | 55.697 | 3,95 % | 3,03 % | 1,44 | 2,97 |
| Polonia | 12.821 | 46.925 | 3,78 % | 3,78 % | 1,28 | 2,50 |
| Turquía | 12.184 | 37.301 | 3,25 % | 3,75 % | 1,22 | 1,99 |
| Tailandia | 8.703 | 22.432 | 2,74 % | 2,66 % | 0,87 | 1,19 |
| América Latina y el Caribe (agregado) | 12.426 | 20.287 | 1,41 % | 1,31 % | 1,24 | 1,08 |
| OCDE (agregado) | 33.168 | 54.546 | 1,43 % | 1,23 % | 3,32 | 2,90 |
| EE. UU. | 44.384 | 76.931 | 1,58 % | 1,35 % | 4,44 | 4,10 |

Colombia en 2000: 10.813; 2010: 14.037; 2019: 17.337; 2024: 18.482 (USD de 2021 en paridad) [2]. Mediana de 10 pares latinoamericanos (Chile, México, Brasil, Perú, Argentina, Uruguay, Costa Rica, Panamá, Ecuador, R. Dominicana) en 1990-2025: 2,58 % al año; media 2,29 %. Frente al promedio de ALC Colombia sube de 0,81 (1990) a 0,93 (2025): converge hacia un agregado frenado por México, Brasil y Argentina, y se aleja de Chile, Perú, Costa Rica, Panamá y República Dominicana.

**Interpretación.** Según el par que se elija la lectura cambia: contra la región Colombia se sostuvo (1970-2022, Maddison) y contra los pares pequeños que despegaron perdió desde 1990. El modelo debe fijar la comparación antes de contar un «rezago» (ver P7). Colombia 2026: sin dato de ingreso por habitante (WDI llega a 2025; PIB real 2025 +2,64 % [2], provisional).

---

## P2. ¿Fue acumulación o productividad? Contabilidad del crecimiento y PTF

**Hechos.**

**Tabla P2.1. Cárdenas (2001): descomposición del crecimiento del producto por trabajador (puntos por año) [6, Tabla 3, p. 24; texto p. 11].**

| Periodo | Producto por trabajador | Razón capital-producto | Capital humano | Productividad |
|---|---|---|---|---|
| 1955-79 (retornos de Núñez y Sánchez) | 1,55 | –0,21 | 0,74 | **+1,01** |
| 1980-2000 | 0,66 | 0,64 | 0,96 | **–0,95** |
| 1960-69 | 1,31 | –0,32 | 0,72 | 0,91 |
| 1970-79 | 1,91 | –0,33 | 1,02 | 1,22 |
| 1980-89 | 0,63 | 0,39 | 1,08 | –0,84 |
| 1990-99 | 1,12 | 1,02 | 0,80 | –0,71 |
| 1955-79 (retornos de Psacharopoulos 1994) | 1,55 | –0,21 | 1,11 | +0,64 |
| 1980-2000 (idem) | 0,66 | 0,65 | 1,03 | –1,03 |

El PIB creció 5 % al año en 1950-80 y 3 % en 1980-2000 [6, resumen]. «Antes de 1979 la productividad añadió un punto al crecimiento del producto por año; después de 1979 restó casi lo mismo» [6, p. 11].

**Tabla P2.2. Misma cuenta con PWT 11.0 (cálculo propio, `an_pwt.py`) [3][32]**, puntos por año por ocupado, con capital de 0,53 (1 – participación laboral de PWT, 0,47) y con 0,3 (el de Cárdenas):

| Periodo | PIB por ocupado | Capital (α=0,53) | Cap. humano (α=0,53) | Residuo (α=0,53) | Residuo (α=0,3) |
|---|---|---|---|---|---|
| 1955-79 | 1,85 | 0,97 | 0,31 | **+0,57** | +0,83 |
| 1980-2000 | 0,03 | 0,37 | 0,46 | **–0,80** | –0,85 |
| 1970-79 | 1,98 | 0,79 | 0,28 | +0,91 | +1,11 |
| 1980-89 | 0,35 | 0,73 | 0,34 | –0,73 | –0,58 |
| 1990-99 | –0,12 | 0,39 | 0,57 | –1,08 | –1,17 |
| 2000-09 | 1,04 | 0,04 | 0,46 | +0,53 | +0,33 |
| 2010-19 | 2,15 | 1,39 | 0,45 | +0,30 | +0,68 |
| 2000-23 | 1,50 | 0,65 | 0,45 | +0,40 | +0,47 |
| 1970-2023 | 1,04 | 0,59 | 0,42 | +0,03 | +0,09 |

Con α = 0,53, la desaceleración del PIB por ocupado (de 1,85 a 0,03: –1,8 puntos) se debe en un 75 % a la PTF (–1,37 puntos), y con α = 0,3, en un 92 % (–1,68). Coincide con Cárdenas en la fecha y en el signo, y muestra que su conclusión no depende de los datos de empleo.

**Tabla P2.3. PTF de PWT 11.0 por década, Colombia (patrón 3 de la arquitectura) [3][31][32].**

| Periodo | Colombia | Chile | México | Brasil | Perú | Corea | España | EE. UU. |
|---|---|---|---|---|---|---|---|---|
| 1970-80 | **+0,80** | –1,39 | –0,16 | +2,09 | –1,25 | +0,69 | +1,77 | +0,15 |
| 1980-90 | –0,37 | –0,48 | –2,45 | –2,53 | –4,17 | +2,67 | +0,86 | +0,61 |
| 1990-2000 | **–1,25** | +1,83 | –0,09 | –0,60 | –0,66 | +1,42 | –0,36 | +0,83 |
| 2000-10 | –0,09 | –0,38 | –1,43 | +0,05 | +1,41 | +1,57 | –0,60 | +0,67 |
| 2010-19 | +0,23 | –0,81 | –0,64 | –2,02 | –0,58 | +0,43 | –0,03 | +0,28 |
| 1970-2019 | **–0,15** | | | | | | | |
| 1970-2023 | –0,15 | –0,29 | –0,95 | –0,61 | –1,17 | +1,23 | +0,29 | +0,53 |
| 1980-2000 | –0,81 | +0,67 | –1,28 | –1,57 | –2,43 | +2,05 | +0,25 | +0,72 |
| 2000-2023 | +0,02 | –0,63 | –1,01 | –0,92 | –0,02 | +0,77 | –0,31 | +0,53 |

Confirmación del patrón 3 (que la arquitectura marcaba «por verificar» con PWT 10): –0,15 % al año en 1970-2019, +0,8 % en los setenta y –1,25 % en los noventa. Máximo de la PTF en 1979 (índice 1,155) y mínimo en 2002 (0,964): –16,5 %; en 2023, 0,983 (–14,8 % frente al máximo).

**PTF oficial del DANE (LAKLEMS, 2005-2021) [25, diap. 18].** Promedio anual: servicios de capital 1,97 puntos, servicios laborales 1,36, **PTF 0,18**, valor agregado 3,52 %. La PTF aporta cerca de 5 % del crecimiento. Las cifras son contribuciones en puntos que suman el valor agregado. El DANE marca 2020 (capital +0,42, trabajo –9,38, PTF +1,59, valor agregado –7,37) y 2021 (PTF +0,53, valor agregado +9,79).

**FMI (2024) [26] [no verificado: el PDF del FMI no se pudo abrir en la verificación y la página resumen no trae estas cifras].** La PTF cayó más de 10 % en los noventa y siguió estancada hasta 2019, sin crecimiento desde 2019 según estimaciones recientes. Brasil y México muestran caídas similares; Perú y Chile, mejor; China, India y Corea, +20 % a +40 %. La PTF de la manufactura cae cerca de 7 % entre 2005 y 2019; construcción, comercio y transporte suben 5 % a 10 % en 2014-2019. Desviación estándar del logaritmo de la productividad de ingresos de las empresas (2005): 0,70 en Colombia, 0,63 en China, 0,67 en India y cerca de 0,45 en EE. UU. Con una elasticidad de sustitución de 3, llevar la dispersión al nivel de EE. UU. subiría la PTF cerca de 43 %; bajarla de 0,70 a 0,60 en dos décadas, cerca de 20 % (casi un punto de crecimiento potencial por año). Las cifras salen del resumidor de `WebFetch`, sin números de página: verificar con el PDF (Informe del país N.° 24/83).

**Interpretación.** La PTF de Colombia no es una excepción regional: en 1980-2000 cayó también en México, Brasil y Perú (y no en Chile ni en Corea). En los ochenta cayó mucho menos que en México (–2,45 % al año), Brasil (–2,53) y Perú (–4,17); en los noventa, en cambio, Colombia cae (–1,25) mientras Chile sube (+1,83). Lo propio de Colombia es el momento (el máximo es de 1979 y el golpe llega tarde, en los noventa), no la magnitud.

## P3. ¿Qué explica el desplome de la PTF después de 1979?

No hay una identificación causal. Las hipótesis y su estado:

| Hipótesis | Evidencia | Calidad | Fuente |
|---|---|---|---|
| H1. Violencia y narcotráfico desvían capital y trabajo hacia usos improductivos | ln PTF = 5,13 – 0,04 ln(tasa de homicidios) – 0,75 Gini + 0,004 (crecimiento de ALC); t = 47,6; –3,81; –4,22; 2,53; R² ajustado 0,39. La tasa de homicidios pasa de 23 por 100.000 (setenta) a 41 (ochenta) y 62 (noventa); la cocaína, de menos de 100 a más de 500 toneladas (1980-1999). Con esos valores, el término de homicidios resta 0,04 de ln PTF y el del Gini (0,46 en 1982 a 0,53 en 2000, lectura de la Figura 7 **[no verificado]**) 0,05: en total 0,09, el 51 % de la caída de ln PTF de PWT (–0,18) entre 1979 y 2002 (cálculo propio) | **Observacional, series de tiempo con tendencia (riesgo de regresión espuria); sin identificación** | [6, pp. 12 y 14]; [7, p. 17]; [3][32] |
| H2. Desigualdad (el Gini baja hasta 1982 y sube después) | Misma regresión; en el corte transversal de países el Gini no explica el ingreso pero sí la PTF de 1987 | Observacional | [6, p. 16 y Tabla 4, p. 25] |
| H3. Choque externo regional (fin de la bonanza cafetera y crisis de la deuda, 1980-82) | Cárdenas lo considera insuficiente para explicar la caída; sin embargo, la PTF también cae en México, Brasil y Perú en 1980-2000 (cálculo propio con PWT) | Hipótesis sin prueba | [6, p. 11-12]; [3][32] |
| H4. Mala asignación y poca entrada de empresas | Dispersión 0,70 frente a 0,45 en EE. UU.; menos de 10 % de las empresas muestreadas son nuevas; la salida de empresas pesa en la PTF agregada **[no verificado: cifras del FMI]** | Observacional, con supuestos (elasticidad de sustitución de 3) | [26] |
| H5. Apertura comercial y reformas de 1990 | Selección: +3,3 puntos log de PTF en 1992-1998 tras bajar aranceles (Eslava y otros 2013, Tabla 7); los costos de ajuste de factores restan 20-25 puntos log (Eslava y otros 2010) | Observacional con microdatos de plantas | [27] (F01) |
| H6. Medición (PWT y empleo) | La serie de empleo cambia el nivel del PIB por ocupado en 1980-2000 (0,03-0,14 % en PWT; 0,66 % en Cárdenas), no el signo | Cota | [3][6] |

El modelo debe tratar H1 como un canal con rango ancho y no como la explicación de la PTF: la regla de la arquitectura es que la cuña absorbe lo que los canales no explican, y esta ficha muestra que los coeficientes de H1 reproducen «cerca de la mitad» de la caída en el mejor caso (cálculo propio, con series que no son la misma de Cárdenas).

---

## P4. ¿Cuánto costó el conflicto? Estudios colombianos y casos externos

| Estudio | Método y periodo | Resultado | Tipo | Fuente |
|---|---|---|---|---|
| Rubio (1995) | MCO, tasa de homicidios y PTF, años ochenta | Pérdida de ≈ 2 puntos de crecimiento al año; 0,7 más por menor inversión privada; más de 2,5 en total | Observacional | [7, p. 16] |
| Collier (1999) | Entre países, segunda mitad del siglo XX | Guerra civil: –2,2 puntos de crecimiento | Observacional | [7, p. 16] |
| Parra (1998) | Tasa de inversión sobre homicidios | Con la violencia de ALC (–75 % de los homicidios), la inversión sería 50 % mayor | Observacional | [7, p. 16] |
| Cárdenas (2001) | Series de PTF y homicidios | Ver P3 | Observacional | [6, p. 14] |
| Vargas (2003) | 3SLS trimestral 1988-2001, conflicto con ataques, enfrentamientos y bajas | –0,3 puntos del crecimiento per cápita en los noventa; casi –1 en el repunte de fines de los noventa; 90 % por la PTF y 10 % por el capital físico | Observacional (sin tratar endogeneidad) | [7, p. 17] |
| Querubín (2003) | Panel departamental, segundas diferencias | +10 puntos en la tasa de variación de los homicidios: –0,37 puntos del crecimiento del PIB; secuestros –0,13; ataques ilegales –0,07 | Observacional (controla efectos fijos; no la causalidad inversa) | [7, p. 18] |
| Echeverry, Salazar y Navas (2001) | Unos 40 conflictos internos de 1950-1998; crecimiento durante el conflicto frente a la región y a la tendencia de largo plazo | Colombia 1984-1998: 4,1 % frente a 2,8 % de la región (+1,3 puntos); frente a su tendencia, –0,54 puntos al año; pérdida acumulada ≈ 8 % del PIB en 1999; los autores advierten que la pérdida anual en flujos «está subestimada» por la desviación permanente de la senda | Observacional (comparación, sin contrafactual formal) | [8, pp. 20-22, Cuadros 3 y 4] |
| Abadie y Gardeazabal (2003) | Control sintético, País Vasco, terrorismo desde fines de los sesenta | PIB per cápita ≈ 10 puntos porcentuales menor frente al control sin terrorismo | Cuasiexperimental | [18, p. 113] |
| Pinotti (2015) | Control sintético, mafia en Apulia y Basilicata desde fines de los setenta | PIB per cápita 16 % menor; una réplica lo da algo menor **[no verificado]** | Cuasiexperimental | [19] (resumen de IDEAS verificado: «lowers GDP per capita by 16%»; texto completo no leído) |
| Cerra y Saxena (2008) | Panel, crisis financieras y políticas | Guerra civil: el producto se recupera en parte, a diferencia de las crisis financieras | Observacional | [20] (resumen del AER verificado: rebote parcial del producto tras guerras civiles, no tras crisis financieras) |

**Aritmética del costo (cálculo propio, `an_cf.py`).** Si la pérdida anual se acumulara sin recuperación hasta 2016:

| Escenario | Cuenta | PIB por habitante de 2016 sobre el observado |
|---|---|---|
| a) 0,3 puntos al año, 1990-2016 (Vargas) | exp(0,003×27) | **+8 %** |
| b) 0,54 puntos al año, 1984-2016 (Echeverry y otros) | exp(0,0054×33) | **+20 %** |
| c) 2,0 puntos al año en 1980-89 (Rubio) y 0,54 en 1990-2016 | exp(0,02×10+0,0054×27) | **+41 %** |
| d) 1,0 punto al año, 1984-2016 (ilustrativo) | exp(0,01×33) | +39 % |
| e) 0,5 puntos al año hasta 1999 (como Echeverry y otros) | exp(0,005×15) | +8 % (coincide con el 8 % publicado) |

Los casos externos (10 % vasco, 16 % italiano) quedan entre a) y b). **Lectura.** El costo anual de 0,5 puntos es compatible con que Colombia haya crecido más que su región en 1984-1998 (la región creció menos, en parte por la crisis de la deuda de los ochenta [6, p. 12]). Por eso el contrafactual «sin conflicto» exige fijar si se compara con la región o con la propia tendencia; con la región el costo es nulo o negativo (Echeverry y otros, Cuadro 3: +1,3 puntos). Los propios autores advierten que la pérdida colombiana es «leve» frente a otros conflictos y que el narcotráfico, actividad ilegal pero próspera, la compensó en parte [8]. Los escenarios a) a e) son cotas altas porque suponen que la pérdida no se recupera (Cerra y Saxena [20] hallan un rebote parcial tras las guerras civiles). Como referencia, la presentación del DNP [9, p. 35] lista nueve estudios colombianos con impactos de 0,3 a 4,4 puntos (promedio simple 1,4); las cifras que atribuye a cada estudio no siempre coinciden con las de la revisión [7] (por ejemplo, Vargas: 1,3 frente a 0,3-1).

## P5. ¿Cuánto valió la paz? El dividendo de paz y su prueba posterior

**Hechos.**

| Estimación | Método | Resultado | Fuente |
|---|---|---|---|
| DNP (2016) | Estudio de eventos: 36 países que terminaron conflictos (muestra 1), 31 con acuerdo (muestra 2) y 18 «con condiciones similares» (muestra 3); promedios antes y después, sin econometría «sofisticada» | +1,1 (36 países), +1,6 (31) y +1,9 (18) puntos de crecimiento del PIB al año; PIB per cápita +54 % sin el componente tendencial (los cocientes brutos son ×1,7 a ×2,1); +5,5 puntos del PIB de inversión (muestra 3); IED ×3; +2,5 puntos en el crecimiento del consumo de los hogares | [9, pp. 5, 8-10, 16-19] |
| Betancur, Libos y Ortiz (2020) | Citado por Martín y Rivera | +0,17 a +0,28 puntos de crecimiento al año en 2017-2031; desmovilización de las FARC-EP +0,05 a +0,16; Fondo de Inversión para la Paz +0,12 | [10, p. 151] (de segunda mano) |
| Hofstetter (2016) | Argumento sobre el consenso de la época | Frente a la idea de que la paz sube el crecimiento «entre 1 y 2 puntos porcentuales, por siempre», argumenta que, de haber efectos atribuibles al fin del conflicto, «difícilmente serían de ese tamaño» y «no durarían por siempre»; el fin del conflicto sería una gran noticia por otras razones, no por el PIB futuro | [11] (solo el resumen de IDEAS, verificado) |
| Martín y Rivera (2025) | Control sintético, 15 países donantes, 1995-2019, tratamiento en 2013 | Brecha de PIB per cápita real (log): +0,036 (2013), +0,058, +0,087, +0,107 (2016), +0,093, +0,090, +0,105 (2019); valores p de placebo 0,533, 0,400, 0,400, 0,267, 0,400, 0,400, 0,400 (estandarizados: 0,267, 0,133, 0,067, 0, 0, 0,067, 0); pesos del control sintético: Ecuador 0,423, Paraguay 0,266, Perú 0,183, Brasil 0,088, Honduras 0,040 | [10, Tabla 1, p. 157; Tabla 3, p. 160] |

**Qué hay que advertir.** (i) El propio DNP dice que su método da «órdenes de magnitud ilustrativos» y que no hace un análisis econométrico sofisticado [9, p. 8]. (ii) Sus 18 países «similares» incluyen Sudáfrica, Irlanda del Norte, Guatemala e Indonesia, que difieren de Colombia en tamaño y en economía ilegal (juicio de esta ficha). (iii) En el estudio de la Cepal los valores p ordinarios de placebo van de 0,27 a 0,53 (no rechazan la hipótesis nula); solo los estandarizados por el ajuste previo (Galiani y Quistorff) bajan a 0-0,27; cerca de 69 % del peso sintético está en dos países; y el texto afirma un «crecimiento anual de 9,19 %» en 2016-2019, que no cuadra con el PIB real anual de 1,4 a 3,2 % (probablemente un acumulado) [10, pp. 157, 160 y 161][2].

**Prueba posterior (cálculo propio con WDI) [2][32].** Crecimiento del PIB real: 3,91 % (2012), 5,13 % (2013), 4,50 % (2014), 2,96 % (2015), 2,09 % (2016), 1,36 % (2017), 2,56 % (2018), 3,19 % (2019). Promedio 2012-2016: 3,72 %; 2017-2019: 2,37 %. La presentación del DNP [9, p. 34] da un crecimiento potencial «en la actualidad» de 4,0 % y de 5,9 % con el dividendo (el extremo alto del rango; el valor de 5,1 % que citó la prensa queda **[no verificado]**). La comparación simple de promedios no muestra un aumento de 1,1 a 1,9 puntos en 2017-2019 (el crecimiento fue menor que en 2012-2016), pero tampoco aísla el efecto de la paz: el precio del petróleo cayó en 2014-15, hubo migración venezolana y el paro de 2019, y la presentación del DNP [9, p. 18] compara ventanas de 3, 5 y 10 años después del acuerdo, no solo de los tres primeros. Es el mismo tipo de comparación de promedios que se advierte como limitada en el estudio del DNP, y el único control sintético hallado (Cepal) va en sentido contrario, con significancia débil. Esta ficha no concluye que el dividendo no existió.

---

## P6. ¿Qué dicen los estudios internacionales sobre instituciones, confianza, corrupción y capital humano?

**P6.1 Instituciones e ingreso.**

| Estudio | Diseño | Resultado | Fuente |
|---|---|---|---|
| Acemoglu, Johnson y Robinson (2001) | Variable instrumental: mortalidad de colonizadores, 64 excolonias | +1 punto del índice de protección contra la expropiación (0-10) ⇒ +0,94 log-puntos de PIB per cápita de 1995 (EE 0,16); 0,58-1,28 según la muestra y los controles; entre Nigeria y Chile la diferencia de 2,24 puntos implicaría 206 log-puntos (≈ 7 veces), una cota superior, según los propios autores, porque parte de la diferencia medida del índice entre los dos países puede ser error de medida [12, p. 1387]; Colombia: índice 5,64 y log PIB 8,81 | [12, p. 1385 (texto); Tabla 4, p. 1386; p. 1387; Tabla A2, p. 1398] |
| Rodrik, Subramanian y Trebbi (2004) | Misma estrategia, Estado de derecho (en desviaciones estándar) | Muestra ampliada (80 países): MCO 0,70; MCO + IV 2,00 (t = 3,55) log-puntos por DE; «+1 DE ≈ 2 log-puntos o 6,4 veces», entre Bolivia y Corea del Sur; la geografía y el comercio no agregan nada | [13, p. 6; Tabla 2, panel A y B, col. (5) y (6), p. 33 del PDF] |
| Acemoglu, Naidu, Restrepo y Robinson (2019) | Panel de países 1960-2010 | Pasar a la democracia da cerca de +20 % de PIB per cápita a largo plazo (≈ 30 años) | [14, p. 3] |

**Dónde está Colombia (WGI, Banco Mundial, edición de 25-sep-2026) [4][32].** Estado de derecho: Colombia –0,95 (1996), –0,55 (2004), –0,40 (2014), –0,63 (2025); Chile +1,14, +1,26, +1,06, +0,68; Uruguay +0,44 (1996) y +0,94 (2025); Costa Rica +0,51 y +0,60; Corea +0,72 y +1,20; México –0,76 y –1,17; Perú –0,72 y –0,66. Control de la corrupción: Colombia –0,52, –0,07, –0,37, –0,31; Chile +1,59, +1,27, +1,39, +1,10; Uruguay +0,99 y +1,56; Corea +0,63 y +0,92. Efectividad del gobierno: Colombia –0,03, –0,29, –0,07, –0,09; Chile +1,01 a +1,18.

**Calibración propia de la elasticidad (18 países, corte transversal, `an_cf.py`).** Regresión de ln PIB por habitante (paridad, 2021) en el Estado de derecho de WGI: pendiente 0,45 (EE 0,10, R² 0,55) en 2025; 0,45 (R² 0,56) en 1996; residuo de Colombia +0,18 en 1996 y –0,17 en 2025 (ln). Con el control de corrupción: 0,38 (EE 0,11, R² 0,43), residuo –0,31 en 2025. Con la efectividad del gobierno: 0,67 (EE 0,12, R² 0,67), residuo –0,10. Coeficiente implícito en la brecha de Colombia con cada par (ln de la razón de PIB ÷ diferencia en Estado de derecho): Chile 0,38; Uruguay 0,35; Costa Rica 0,34; Corea 0,60; España 0,64; Polonia 0,76; Panamá 2,13 y Perú 5,13 (diferencia casi nula, no informativo). **Lectura.** Con 0,70 (MCO de RST) Colombia debería tener 2,5 veces el ingreso de Chile con el Estado de derecho de Chile; observado: 1,64. Con 2,00 (IV), 13,7 veces. Las elasticidades de variable instrumental de RST y AJR son probablemente cotas superiores (AJR lo dice de la diferencia de 7 veces; el 0,70 de MCO de RST no está probado como cota) y no deben entrar sin reducirse. No es causalidad: son 18 países.

**P6.2 Confianza y crecimiento.**

| Estudio | Diseño | Resultado | Fuente |
|---|---|---|---|
| Knack y Keefer (1997) | 29 economías de mercado de la WVS, crecimiento 1980-92 | 12 puntos más de confianza ⇒ +1 punto de crecimiento anual (≈ 0,083 por punto); 7 puntos más ⇒ +1 punto de inversión/PIB; más fuerte en países pobres | [16, p. 16] (de segunda mano) |
| Zak y Knack (2001) | 41 países | ≈ +1 punto de crecimiento por cada 15 puntos de confianza (1 DE); más robusto que el anterior | Resumen de búsqueda de segunda mano; **no verificado** en el original; ver [16, p. 16] |
| Algan y Cahuc (2010) | Confianza heredada de los descendientes de inmigrantes de EE. UU. como variable con tiempo; efectos fijos de país | Coeficiente de la confianza heredada sobre el ingreso per cápita (USD de 1990 relativo a Suecia): 23.930,95 (EE 6.181,20), Tabla VI col. (5); con la confianza sueca, el PIB per cápita de 2000 sería +69 % en Rusia, +59 % en México, +30 % en Yugoslavia, +29 % en Chequia, +17 % en Italia, +11 % en Francia, +7 % en Alemania y +6 % en el Reino Unido; Colombia no está | [15, p. 17; Tabla VI, p. 41 del PDF] |

**Confianza interpersonal en Colombia y pares (WVS/EVS vía OWID; % que dice que «se puede confiar en la mayoría») [5].** Colombia: 10,7 (1998), 14,3 (2010), 4,1 (2014), 4,5 (2022). Chile: 21,4, 12,4, 12,4, 12,9. México: 26,4, 15,4, 12,4, 10,5. Brasil: 2,8, 9,2, 7,1, 6,5. Perú: 4,9, 6,2, 8,4, 4,2. Argentina: 17,1, 17,4, 19,2, 19,2. Uruguay: 21,6, 24,6, 13,8, 14,5. Corea: 30,3, 28,0, 26,5, 32,9. España: 28,7, 27,6, 19,0, 41,0. Suecia: 56,6, 63,9, 60,1, 62,8. Latinobarómetro 2023: 14,8 % de 1.200 adultos [29]. Los 10 puntos de diferencia entre las dos encuestas (4,5 % en 2022 y 14,8 % en 2023) son más grandes que cualquier cambio atribuible a política en una década: la elasticidad solo puede aplicarse sobre cambios medidos en una misma serie.

**P6.3 Corrupción, fuga y control.**

| Estudio | Diseño | Resultado | Fuente |
|---|---|---|---|
| Mauro (1995) | Índices subjetivos de eficiencia burocrática y corrupción (Business International), países, 1960-85; MCO y 2SLS con fraccionamiento etnolingüístico | +1 DE de eficiencia burocrática (2,16 puntos de 0-10) ⇒ +4,75 puntos de inversión/PIB (0,022 × 2,16); crecimiento +1,3 (eficiencia) o +0,8 (corrupción) puntos al año con controles; si Bangladesh llegara al nivel de Uruguay (≈ +1 DE), casi 5 puntos más de inversión y más de medio punto más de crecimiento | [17, Tabla V, p. 696; p. 701 (Tabla VII, col. 5-6); p. 705] |
| Olken (2005; JPE 2007) | Experimento de campo: auditorías aleatorias (probabilidad de 4 % a 100 %) en 600 proyectos de caminos, Indonesia | «Gasto faltante» de ≈ 28 puntos en las aldeas de control; las auditorías lo bajaron 8,5 puntos (4,8 con otro control) ≈ 30 % del nivel | [21, resumen; p. 23] (versión de trabajo; la cifra de la revista puede diferir) |
| Ferraz y Finan (2009) | Auditorías sorteadas a municipios de Brasil | La parte auditada asociada con corrupción es 1,9 puntos mayor con alcaldes de segundo periodo; los recursos desviados son 27 % menores con alcaldes en primer periodo (con reelección posible); cada violación promedia 8,7 % del monto auditado | [22, pp. 4 y 11] |

No hay una tasa de fuga ni de ejecución medida en Colombia (F13 y T06 [28][30]). El único dato de pérdida que cita T06 es ≈ 1 % del PIB anual en 1989-99 [30], sin convertir a fracción del gasto.

**P6.4 Capital humano y crecimiento.** Hanushek y Woessmann (2009; revista 2012): +1 DE de puntaje en pruebas internacionales se asocia con +2 puntos de crecimiento anual del PIB per cápita en 40 años; el rango entre especificaciones es 1,2 a 2,0 [23, p. 11]. Como referencia (T11, [30]): PISA 391 (2018) en matemáticas, frente a una media de la OCDE cercana a 490 (esta última cifra no está verificada aquí): del orden de una DE por debajo.

## P7. ¿Cuánto más rica sería Colombia en trayectorias alternativas?

**Regla.** Etiqueta de la arquitectura [31, §2.3 M10]: «efecto» si hay un estudio con efecto identificado; «techo» si la magnitud es la brecha entre dos casos. Son alternativas excluyentes y no se suman. Todo es PIB por habitante, salvo donde se indica.

| # | Trayectoria alternativa | Cuenta (cálculo propio) | Más rica en… | Etiqueta | Fuente |
|---|---|---|---|---|---|
| A1 | Crecer desde 1990 como la **mediana de 10 pares latinoamericanos** (2,58 % frente a 1,82 %) | 9.999 × 1,0258^35 = 24.345 (USD de 2021 en paridad) | **+30 %** (2025); rango +24 % (como Uruguay) a +50 % (como Chile); +38 % (Costa Rica) y +36 % (Perú) | Techo | [2][32] |
| A2 | Crecer desde 1990 como **Panamá, R. Dominicana, Polonia o Corea** (3,51 % a 3,95 %) | 9.999 × (1+r)^35 | **+78 % a +106 %** (2025) | Techo (no son pares comparables) | [2][32] |
| A3 | Crecer como **ALC o la OCDE** (1,41 % y 1,43 %) | — | –12 % a –13 % (control negativo: Colombia superó a ambos desde 1990) | Techo | [2][32] |
| A4 | **Tendencia de 1950-79** (2,31 % al año) prolongada desde 1979 | 6.658 (1979) × 1,0231^43 = 17.786 en 2022 | **+23 %** (2022, Maddison; real: 14.469); con la tasa de 1970-79 (3,39 %) +93 % (cota extrema) | Techo | [1][32] |
| A5 | **La PTF no se desploma en 1980-2000** (aporte 0 en vez de –0,95; o sigue en +1,01) | exp(0,0095×20) y exp(0,0196×20) | Producto por ocupado de 2000: **+21 %** a **+48 %** | Techo | [6, Tabla 3][32] |
| A6 | **Sin conflicto** (0,3 / 0,54 / 2,0 en los ochenta + 0,54 después) | ver P4 | **+8 % / +20 % / +41 %** del nivel de 2016, sin recuperación; central +20 % | Efecto, peldaño 2, correlacional | [7][8][32] |
| A7 | **Cerrar un tercio** de la brecha con Chile en Estado de derecho (+0,44 DE) en 25-30 años | exp(β × 0,437): β = 0,38; 0,45; 0,70 | **+18 %; +22 %; +36 %** (con β = 2,0: +140 %, no usable) | Efecto, peldaño 3 (rango ampliado) | [4][13][32] |
| A8 | **Cerrar la brecha completa** con Chile en Estado de derecho (+1,31 DE) | exp(β × 1,31) | β = 0,38: ×1,65; β = 0,45: ×1,80; β = 0,70: ×2,50 (observado Chile/Colombia: 1,64) | Techo (el IV de 2,0 da ×13,7: no usable) | [4][13][32] |
| A9 | **Confianza +10 puntos** (de 4,5 % a 14,5 %, nivel de Chile o Uruguay) sostenida 20 años | exp(c × 10 × 20 ÷ 100) con c = 0,035; 0,07; 0,14 | **+7 %; +15 %; +32 %** | Efecto, peldaño 3 (extrapola a 20 años un efecto medido en 1980-92, más débil con periodos largos [16]) | [16][32] |
| A10 | **Corrupción: +1 DE** de eficiencia, sostenida 20 años | exp(g × 20) con g = 0,5; 0,8; 1,3 puntos | **+10 %; +17 %; +30 %** (supone que 1 DE de WGI ≈ 1 DE del índice de Mauro) | Efecto, peldaño 3 (asociación; con los controles de Barro el coeficiente se vuelve pequeño [17, Tabla VII, cols. 12-13]) | [17][32] |
| A11 | **Menos mala asignación**: dispersión de 0,70 a 0,60 en 20 años; al nivel de EE. UU. | — | PTF **+20 %**; PTF **+43 %** (supone sustitución = 3) **[no verificado]** | Efecto, peldaño 2 (con supuestos) | [26] |
| A12 | **Dividendo de paz**: 1,1-1,9 puntos al año por 10 años (DNP); 0,17-0,28 por 15 años (Betancur y otros) | exp(pp × años) | **+12 % a +21 %** (DNP); **+3 % a +4 %** (Betancur y otros) | Techo (DNP); Efecto (Betancur y otros, de segunda mano) | [9][10][32] |

> **Nota del 9-dic (no cambia las cifras de esta tabla).** El banco de efectos (`rodrik-2004-estado-de-derecho` en `datos/efectos.json`) lee la Tabla 2 de Rodrik, Subramanian y Trebbi así: los MCO de 0,69 a 0,80 son asociación y el 2,0 de variables instrumentales (t = 3,55) es la especificación preferida del artículo; el 0,38 de A7 y A8 no es de ellos sino un cálculo propio de este tema (regresión de 18 países). Con esa lectura, A7 da exp(β × 0,437) = +35 % a +42 % con los MCO y +140 % con el 2,0; el cálculo rehecho está en MED-33 de `datos/medidas_escenarios.json`.

**Cotas de coherencia.** (1) Las brechas observadas con los pares más exitosos de la región acotan lo plausible: Chile (×1,64 en 2025) y Panamá (×2,00). Superarlos exige suponer que Colombia habría crecido más que ellos. (2) A1 a A6 describen, desde ángulos distintos, la misma brecha (el menor crecimiento relativo desde los ochenta o los noventa); sumarlas contaría dos o tres veces el mismo hecho. (3) La probabilidad de que cualquier país pase por una aceleración de al menos 2 puntos sostenida 8 años (con ≥ 3,5 % de crecimiento posterior) es 2,7 % al año (≈ 25 % por década); en ALC, 2,48 % [24, pp. 5 y 9]. Con un choque favorable de términos de intercambio sube 4,4 puntos de probabilidad y con un cambio de régimen político, 5,3 (10,8 si es hacia la autocracia y 2,9 hacia la democracia) [24, p. 20]. El modelo debe tratar la aceleración como un evento de baja probabilidad y no como el resultado esperado de una medida. (4) Para Shapley (M10) solo entran las causas que tienen contrafactual propio con efecto: aquí, A6, A7, A9, A10 y A11 como efectos; A1 a A5 y A8 solo como techos.

---

## P8. Mecanismos y parámetros para el modelo

Convención: «bajo/central/alto» son valores para barrer, no intervalos de confianza. Las elasticidades de otros países (peldaño 3) llevan el rango del estudio y, donde el estudio no da intervalo, **bajo = central ÷ 2 y alto = central × 2** (convención de esta ficha, tomada de la regla 2.2 de la arquitectura: «el rango se duplica»). Los módulos y los peldaños son los de la arquitectura [31, §2.2-2.3]. «Efecto» = signo de la relación con el sentido que se indica; los números van en magnitud.

| Clave | Módulo | Peldaño | Variable | Parámetro | Unidad | Bajo | Central | Alto | Fuente (página o tabla) |
|---|---|---|---|---|---|---|---|---|---|
| `conflicto` → crecimiento | M4 → M2 | 2 | Crecimiento anual del PIB por habitante | Pérdida anual por violencia | puntos de crecimiento por año | 0,3 | 0,54 | 2,0 (solo los años ochenta; Rubio da más de 2,5 con la menor inversión; no sostenido) | Vargas 2003 [7, p. 17]; Echeverry y otros [8, p. 20, Cuadro 4]; Rubio 1995 [7, p. 16] |
| `conflicto` → canal | M4 → M2 | 2 | Fracción de la pérdida que pasa por acumulación de capital (el resto, por PTF) | Participación del capital | fracción | 0,10 | 0,19 | 0,28 | Vargas [7, p. 17] (0,10); Rubio (0,7 de ≈ 2,5 = 0,28; [7, p. 16]); central = promedio de los dos (cálculo propio) |
| `conflicto` → PTF | M4 → M2 | 2 (correlacional) | PTF | Elasticidad de la PTF a la tasa de homicidios (ln-ln), signo negativo | elasticidad | 0,02 | 0,04 | 0,08 | Cárdenas [6, p. 14] (t = –3,81); rango ×0,5 y ×2 por ser correlacional (regla 5) |
| `conflicto`/desigualdad → PTF | M4/M6 → M2 | 2 (correlacional) | PTF | Semielasticidad de la PTF al Gini (0-1), signo negativo | ln PTF por unidad de Gini | 0,38 | 0,75 | 1,50 | Cárdenas [6, p. 14] (t = –4,22); rango ×0,5 y ×2 |
| `conflicto` → crecimiento departamental | M4 | 2 | Crecimiento del PIB departamental | Efecto de +10 puntos en la tasa de variación de la tasa de homicidios (signo negativo) | puntos de crecimiento | sin dato | 0,37 | sin dato | Querubín 2003 [7, p. 18] (también secuestros 0,13 y ataques ilegales 0,07; son otras medidas, no un rango) |
| `conflicto` (validación de nivel) | M2 | 2-3 | PIB por habitante | Pérdida de nivel tras 15-30 años de conflicto o crimen organizado | % del PIB | 8 | 10 | 16 | Echeverry y otros [8, p. 21] (8 %, 1999); Abadie y Gardeazabal [18, p. 113] (≈ 10); Pinotti [19] (16; resumen verificado) |
| `paz` → crecimiento | M4 → M2 | 3 (DNP) / 2 (Betancur y otros) | Crecimiento potencial | Puntos adicionales de crecimiento tras el fin del conflicto | puntos por año | 0,17 | 0,28 | 1,9 | Betancur y otros [10, p. 151]; DNP [9, p. 5] (1,1 a 1,9). La prueba posterior no los respalda (P5) |
| `justicia`/`estabilidadReglas`/`cumplimiento` → ingreso (nivel) | M5, M6 → M2 | 3 | log PIB por habitante de largo plazo | Elasticidad al Estado de derecho (WGI) | log-puntos por DE | 0,38 | 0,70 | 2,00 | RST [13, Tabla 2, panel A col. (6) = 0,70; panel B col. (6) = 2,00; p. 33 del PDF]; 0,38 = cálculo propio (brecha Colombia-Chile, WGI 2025) [4][32]. Ajuste en 25-30 años [14, p. 3] |
| `justicia` → ingreso (índice de expropiación) | M5, M6 → M2 | 3 | log PIB por habitante de 1995 | Efecto de +1 punto del índice 0-10 | log-puntos por punto | 0,58 | 0,94 | 1,28 | AJR [12, Tabla 4, cols. (5), (1) y (3), p. 1386]. Colombia = 5,64 [12, Tabla A2, p. 1398] |
| `confianza` → crecimiento | M6 → M2 | 3 | Crecimiento del PIB por habitante | +1 punto de confianza interpersonal | puntos de crecimiento por año | 0,035 | 0,07 | 0,14 | Knack [16, p. 16] (12 puntos ≈ 1; 0,083) y Zak y Knack (15 ≈ 1; 0,067); rango ×0,5 y ×2 |
| `confianza` → inversión | M6 → M2 | 3 | Inversión/PIB | +1 punto de confianza | puntos del PIB | 0,07 | 0,14 | 0,28 | Knack [16, p. 16] (7 puntos ≈ 1); rango ×0,5 y ×2 |
| `confianza` → nivel | M6 → M2, M7 | 3 | PIB por habitante (USD de 1990, relativo a Suecia) | +10 puntos de confianza heredada | USD de 1990 | 1.157 | 2.393 | 3.629 | Algan y Cahuc [15, Tabla VI col. (5), p. 41 del PDF] (coeficiente 23.930,95; EE 6.181,20; ±2 EE) |
| `fuga` → inversión | M3 → M2 | 3 | Inversión/PIB | +1 DE de eficiencia burocrática (DE = 2,16 puntos de 0-10) | puntos del PIB | 2,4 | 4,75 | 9,5 | Mauro [17, Tabla V, p. 696]; rango ×0,5 y ×2 |
| `fuga` → crecimiento | M3 → M2 | 3 | Crecimiento del PIB por habitante | +1 DE de integridad o eficiencia | puntos por año | 0,5 (vía inversión) | 0,8 (corrupción) | 1,3 (eficiencia) | Mauro [17, p. 705 y p. 701, Tabla VII cols. 5-6]; con todos los controles de Barro el efecto se vuelve pequeño (cols. 12-13) |
| `fuga` (nivel previo) | M3 | 3 | Fracción del gasto que no se vuelve bien público | Nivel previo para barrer | fracción 0-1 | 0,087 | sin dato | 0,28 | Ferraz y Finan [22, p. 11] (8,7 % del monto auditado por violación, Brasil); Olken [21, p. 23] (28 puntos, caminos, Indonesia). **No hay medición colombiana** |
| `fuga` ← auditoría | M3, M5 | 3 | Fracción del gasto faltante | Reducción por pasar de 4 % a 100 % de probabilidad de auditoría | puntos de gasto | 4,8 | 8 | 9,1 | Olken [21, p. 23] |
| `fuga` ← incentivo de reelección | M3, M5 | 3 | Fracción desviada | Reducción relativa con alcalde con reelección posible | fracción del nivel | 0,27 | 0,27 | 0,27 | Ferraz y Finan [22, p. 4 y p. 11] (equivale a 1,9 puntos de la parte auditada; sin intervalo leído) |
| `ejecucion` (capital público) → producto | M2 | 3 | Producto | Elasticidad del producto al capital público | elasticidad | 0,083 (corto plazo) | 0,106 | 0,122 (largo plazo) | Bom y Ligthart, tomado de F13 [28] (no releído aquí) |
| `tariff` → PTF por selección | M2 | 2 | PTF | Ganancia tras bajar aranceles (1992-98) | puntos log | 3,3 | 3,3 | 4,6 (incumbentes de 1985) | Eslava y otros 2013, Tabla 7, tomado de F01 [27] |
| `competition`/`regulation`/`justicia` → PTF | M2 | 2 (con supuestos) | PTF | Ganancia por reducir la mala asignación | % de PTF | 0 | 20 (dispersión 0,70 → 0,60 en 20 años) | 43 (al nivel de EE. UU.) | FMI [26] (Informe N.° 24/83; sin páginas) **[no verificado]** |
| educación → crecimiento | M7 → M2 | 3 | Crecimiento del PIB por habitante | +1 DE de puntaje en pruebas internacionales | puntos por año | 1,2 | 1,6 (el titular del estudio es 2,0) | 2,0 | Hanushek y Woessmann [23, p. 11] |
| aceleración de crecimiento | M1, M5 → M2 | 3 | Probabilidad de aceleración (≥ 2 puntos, 8 años, ≥ 3,5 % después) | Probabilidad anual | probabilidad | 0,0197 (África, la más baja) | 0,0248 (ALC) | 0,043 (Asia) | Hausmann, Pritchett y Rodrik [24, pp. 5 y 9]; +0,044 con choque de términos de intercambio y +0,053 con cambio de régimen político, cuyo efecto es mayor hacia la autocracia (+0,108) que hacia la democracia (+0,029) [24, p. 20] |
| `ahorroBonanza` | M1, M2 | — | — | Sin parámetro cuantitativo en esta ficha | — | sin dato | sin dato | sin dato | Frankel [33] solo describe el fondo de estabilización de Chile; sin magnitud de efecto |

**Cómo usarlos.**
1. **No sumar.** Los canales conflicto → crecimiento, conflicto → PTF y la cuña de PTF cuentan el mismo hecho; la arquitectura exige probar, canal por canal, si la cuña lo absorbe [31, §2.3 M2].
2. **Efecto de nivel frente a efecto de crecimiento.** Las elasticidades de RST, AJR y Algan y Cahuc son de nivel de largo plazo (25-30 años): en el modelo anual entran como una senda hacia un nivel, no como un shock anual.
3. **Peldaño 3.** Se publican con el rango ampliado y la marca de peldaño 3: «un resultado vale lo que su insumo más débil» [31, §2.2].
4. **El rango de `fuga` no se calibra** y no se ajusta para reproducir indicadores [31, §2.3 M3]; esta ficha solo aporta el rango previo con sus dos anclas externas.

## P9. Objetivos de calibración y validación, con rol sugerido (regla 6: un estudio, un rol)

| # | Objetivo | Valor | Uso sugerido | Fuente |
|---|---|---|---|---|
| O1 | PIB por habitante (patrón 1): 3,15 / 1,19 / 0,79 / 2,64 / 2,37 / 1,34 % por periodo; 1,94 % en 1970-2025 | **Verificado**; coincide con la arquitectura (3,2 / 1,2 / 0,8 / 2,6 / 2,4 / 1,3 %) | Calibración (C) | WDI [2] |
| O2 | PTF (patrón 3): –0,15 % (1970-2019); +0,80 (setenta); –1,25 (noventa); máximo 1979 y mínimo 2002 (–16,5 %) | **Verificado con PWT 11.0** | Calibración (C); sustituye a Cárdenas Tabla 3 como patrón | PWT [3] |
| O3 | Contabilidad por ocupado: residuo +0,57 / +0,83 (1955-79) y –0,80 / –0,85 (1980-2000) según capital 0,53 o 0,3 | Cálculo propio | Calibración (M2) | PWT [3][32] |
| O4 | Cárdenas: contribución de la productividad +1,01 y –0,95 | Estudio (peldaño 2) | **Ancla** del canal violencia → PTF (no se usa también como patrón) | [6, Tabla 3] |
| O5 | PTF DANE 2005-2021: 0,18 puntos de 3,52 | Dato oficial | Calibración del año base (M2) | [25, diap. 18] |
| O6 | Dispersión de la productividad de las empresas: 0,70 (2005) frente a 0,45 en EE. UU. | FMI **[no verificado]** | Validación de M2 (empresas) | [26] |
| O7 | Colombia entre 18 países de ALC: 9.º (1970), 7.º (1990), 10.º (2010), 9.º (2022); Colombia/EE. UU. 0,21 a 0,25 | Dato | Validación (V): el modelo no debe producir una convergencia ni una divergencia mayores | [1][32] |
| O8 | Colombia menos mediana de pares: +1,5 puntos en los ochenta; –1,4 en los noventa; ≈ 0 en 2000-19 | Dato | Reservado (R): el modelo debe reproducir el signo | [1][32] |
| O9 | Crecimiento del PIB real 2012-2016 (3,72 %) y 2017-2019 (2,37 %) | Dato | Reservado (R): prueba del dividendo de paz; el modelo, con los choques observados, debe quedar cerca de 2,4 % en 2017-19 y no de 5,9 % (potencial con el dividendo en la presentación del DNP [9, p. 34]) | WDI [2] |
| O10 | Estado de derecho WGI: –0,95 (1996), –0,55 (2004), –0,40 (2014), –0,63 (2025) y brecha con Chile (1,31 DE; razón de ingreso 1,64) | Dato | Calibración de β de nivel: ≈ 0,38 | [4][32] |
| O11 | Confianza: 10,7 / 14,3 / 4,1 / 4,5 % (WVS) y 14,8 % (Latinobarómetro 2023) | Dato | Patrón 29 (C), con una sola serie | [5][29] |
| O12 | Pérdida de nivel por conflicto de 8 a 16 % tras 15-30 años | Estudios | Validación (V) de la corrida «sin conflicto» | [8][18][19] |
| O13 | Crecimiento de Colombia en 1984-98 (4,1 %) sobre la región (2,8 %) | Echeverry y otros | **No usar como patrón** (el mismo estudio fija el parámetro de –0,54): usar la comparación propia con WDI | [8, Cuadro 3] |

## P10. ¿En qué planes pesa cada hallazgo?

La columna de planes indica el periodo en que ocurre el hallazgo, no una atribución al plan. Las causas son etiquetas de trabajo (taxonomía del encargo) y, donde la ficha no mide el mecanismo, hipótesis. Los PND son 1970, 1974, 1978, 1982, 1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022 y 2026.

| Hallazgo | Planes donde pesa | Causa y origen | Peso en el modelo |
|---|---|---|---|
| Crecimiento alto de 1970-80 (3,2 % anual por habitante, 0,4 puntos sobre la mediana de ALC) con PTF creciente (+0,80 % al año en los setenta) y bonanza cafetera de fines de los setenta | PND 1970, 1974, 1978 | `choque_externo` (externo, bonanza y su fin [6, p. 12]), `financiacion` (interno) | Objetivos O1-O2 |
| Colombia en la mitad de ALC (1970-2022) y sin «década perdida» en los ochenta | PND 1982, 1986, 1990 (mejor que la región); 1994, 1998 (peor) | `choque_externo` (externo), `financiacion` (interno) | Objetivo O8 |
| Desplome de la PTF (máximo 1979, mínimo 2002; –1,25 % al año en los noventa) | PND 1978, 1982, 1986, 1990, 1994, 1998 | Hipótesis: `conflicto_ilegalidad` (interno), `choque_externo` (externo), `institucional_legal` (reformas de 1990 y costos de ajuste); sin causa identificada | Canal con rango ancho; objetivos O2-O4 |
| Mala asignación y poca entrada de empresas | PND 1990, 2002, 2010, 2018, 2022 | `incumplimiento_reglas` (informalidad), `institucional_legal` | Canal PTF de M2; O6 |
| Costo del conflicto (0,3 a 2,0 puntos al año; central 0,54) | PND 1982, 1986, 1990, 1994, 1998, 2002, 2006 | `conflicto_ilegalidad` (interno) | Canal conflicto → crecimiento; A6 |
| Dividendo de paz y su prueba posterior | PND 2014, 2018, 2022 | `diseno` (meta de crecimiento potencial basada en una estimación ilustrativa; no encontré un balance oficial posterior **[no verificado]**), `conflicto_ilegalidad` | Techo A12; objetivo O9 |
| Rezago desde 1990 frente a pares pequeños | PND 1990, 1994, 1998 (0,79 % al año), 2014, 2018 | `choque_externo` (crisis de 1999), `ejecucion` | A1, A2 |
| Estado de derecho y control de la corrupción por debajo de Chile y Uruguay | Todos; PND 1994, 1998, 2014-2022 (empeora desde 2014: –0,40 → –0,63) | `incumplimiento_reglas`, `institucional_legal` (interno) | β de nivel, A7 y A8 |
| Confianza interpersonal baja (4,5 % en 2022) y caída 2010-2014 | PND 2010, 2014, 2018, 2022 | `incumplimiento_reglas`, `politico_gobernabilidad` (interno) | Eje de la malla de escenarios; A9 |
| Fuga sin medición | Todos | `incumplimiento_reglas` (interno) | Rango previo de `fuga`, sin calibrar |
| Aceleraciones de crecimiento: baja probabilidad, con choque favorable de términos de intercambio o cambio de régimen | PND 2002, 2006, 2010 (bonanza de 2003-2014; 4,1 % en 2010-14 frente a 1,7 % de ALC [30]) | `choque_externo` (externo) | Generador de escenarios (M1) |
| PND 2026 (2026-2030) | Sin cifras de resultados; solo línea base: PIB por habitante de 2025: USD 6.976 constantes de 2015 y USD 18.779 en paridad de compra de 2021; PIB real 2025 +2,64 % [2] | — | Línea base del escenario |

## Carencias y fallas del marco de juego

| Falla | Norma o institución responsable | Efecto | Evidencia |
|---|---|---|---|
| Sin medición oficial de la fuga ni de la ejecución del gasto que permita calibrar `fuga` y `ejecucion` | Contraloría General, Auditoría General, DNP (Sinergia) y MinHacienda | El rango de `fuga` queda abierto: 0,087 a 0,28 con anclas de otros países; cualquier atribución de un fracaso a la corrupción sería un residuo | F13 y T06 [28][30]; esta ficha, P6.3 |
| Sin serie oficial larga de capital y PTF: el DANE publica PTF solo desde 2005 y PWT depende de supuestos de empleo | DANE (Dirección de Síntesis y Cuentas Nacionales), Banco de la República | El desplome de la PTF de 1979 a 2002 solo se ve con PWT y con Cárdenas; no hay serie oficial para validar M2 | [25, diap. 18]; [3][6]; F01 [27] |
| La estimación del dividendo de paz se presentó como orden de magnitud «sin análisis econométrico sofisticado»; no encontré un balance oficial posterior a 2016 **[no verificado]** (sí hay una evaluación académica, la de la Cepal [10]) | DNP (proyecciones de crecimiento), MinHacienda (Marco Fiscal) | La presentación del DNP daba un crecimiento potencial de 5,9 % con el dividendo, desde 4,0 % [9, p. 34]; el promedio observado en 2017-19 fue 2,37 %, aunque esa comparación no aísla el efecto de la paz; **no verificado** si el Marco Fiscal usó esa cifra | [9, pp. 8 y 34]; WDI [2] |
| Sin serie anual comparable de confianza interpersonal: dos encuestas dan 4,5 % y 14,8 % | Encuestas privadas y académicas (WVS, Latinobarómetro, LAPOP); sin encuesta oficial anual comparable **[no verificado]** | La elasticidad de la confianza solo puede aplicarse a cambios medidos en una sola serie | [5][29] |
| Sin estudio de control sintético del costo total del conflicto en Colombia, ni de la violencia de los noventa | Academia, Banco de la República, DNP | El contrafactual «sin conflicto» depende de estudios correlacionales (0,3 a 2,0 puntos) | P4 |
| Las estimaciones de PIB potencial y PTF del Banco de la República y de Fedesarrollo no son accesibles para la verificación automatizada | Banco de la República (repositorio con captcha), Fedesarrollo | Falta el contraste entre PWT, DANE y las estimaciones locales | Nota de método |

## Medidas con evidencia de impacto y su calidad

| Medida | Efecto y magnitud | Calidad | Fuente |
|---|---|---|---|
| Auditorías aleatorias del gasto en obras locales | Reducen 8 puntos (≈ 30 %) el gasto faltante de 28 puntos (Indonesia, caminos); más cuando la probabilidad sube de 4 % a 100 % | **Experimental** (campo; versión de trabajo) | [21, p. 23] |
| Auditoría con sorteo a municipios más reelección de alcaldes | –27 % de recursos desviados con reelección posible (Brasil) | **Cuasiexperimental** (sorteo de la auditoría; la reelección es observacional) | [22, p. 4] |
| Mejorar el Estado de derecho y la protección contra la expropiación | +0,38 a +0,70 log-puntos por DE; el IV de 2,0 es una cota superior | **Cuasiexperimental** (variable instrumental, 64-80 países) con efectos de nivel a 25-30 años | [12][13] |
| Pasar a la democracia | +20 % del PIB per cápita a largo plazo (≈ 30 años) | Cuasiexperimental (panel con IV) | [14, p. 3] |
| Elevar la confianza interpersonal | +0,035 a +0,14 puntos de crecimiento por punto de confianza (central 0,07) | Observacional (Knack y Keefer) y cuasiexperimental (Algan y Cahuc, efectos fijos y confianza heredada) | [15][16] |
| Reducir la corrupción y mejorar la eficiencia burocrática | +4,75 puntos de inversión/PIB y +0,8 a +1,3 puntos de crecimiento por DE | Observacional con IV (fraccionamiento etnolingüístico) | [17] |
| Mejorar el aprendizaje (calidad educativa) | +1,2 a +2,0 puntos de crecimiento por DE de puntaje | Observacional (países) | [23] |
| Reducir la mala asignación entre empresas | +20 % a +43 % de PTF | Observacional con supuestos (simulación) | [26] **[no verificado]** |
| Apertura comercial (aranceles) | +3,3 puntos log de PTF por selección en 1992-98 (Colombia, microdatos de plantas) | Observacional (microdatos) | [27] (F01) |
| Terminar el conflicto armado | +0,17 a +1,9 puntos de crecimiento por año (rango entre estudios); la comparación posterior simple no lo muestra (no aísla el efecto de la paz); control sintético con brecha de +4 a +11 % sin significancia ordinaria (con valores p estandarizados de 0 a 0,27) | Observacional (DNP), cuasiexperimental débil (Cepal) y opinión (Hofstetter) | [9][10][11] |
| Fondo de estabilización para bonanzas (regla fiscal estilo Chile) | Sin magnitud de efecto en esta ficha | Opinión (revisión) | [33] |

## Series útiles (con URL)

- Maddison Project Database 2023 (PIB per cápita y población desde 1800): `https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023` (datos: `https://dataverse.nl/api/access/datafile/421302`).
- Penn World Table 11.0 (`rgdpna`, `rtfpna`, `emp`, `hc`, `rnna`, `labsh`): `https://www.rug.nl/ggdc/productivity/pwt/` (datos: `https://dataverse.nl/api/access/datafile/554105`).
- Banco Mundial, WDI: `https://api.worldbank.org/v2/country/COL/indicator/NY.GDP.PCAP.KD?format=json&per_page=200`; paridad de compra, varios países: `https://api.worldbank.org/v2/country/COL;CHL;MEX;BRA;PER;ARG;URY;CRI;PAN;ECU;DOM;KOR;MYS;TUR;POL;THA;IDN;ESP;IRL;USA;LCN;OED;WLD/indicator/NY.GDP.PCAP.PP.KD?format=json&per_page=20000&date=1990:2025`; crecimiento del PIB: `.../indicator/NY.GDP.MKTP.KD.ZG`.
- WGI (Estado de derecho, control de la corrupción, efectividad), por la API de WDI con el prefijo `GOV_WGI_`: `https://api.worldbank.org/v2/country/COL;CHL;URY/indicator/GOV_WGI_RL.EST?format=json&per_page=5000` (también `GOV_WGI_CC.EST`, `GOV_WGI_GE.EST`).
- OWID, confianza interpersonal (WVS/EVS): `https://ourworldindata.org/grapher/self-reported-trust-attitudes.csv?csvType=full&useColumnShortNames=true`.
- DANE, Productividad de la economía colombiana (2022pr): `https://www.dane.gov.co/files/operaciones/PTF/Productividad-2022pr.pdf`.
- FMI, Colombia: Selected Issues (Informe del país N.° 24/83, mar-2024): `https://www.imf.org/en/Publications/CR/Issues/2024/03/28/Colombia-Selected-Issues-546908`.
- DNP (2016), Dividendo económico de la paz (presentación): `https://www.as-coa.org/sites/default/files/SIMON%20GAVIRIA%20Presentaci%C3%B3n%20Dividendo%20Econ%C3%B3mico%20de%20la%20Paz.compressed.pdf`.
- Cepal (2025), Impacto de las negociaciones de paz en el PIB real, 2013-2019: `https://repositorio.cepal.org/server/api/core/bitstreams/adc7ce81-4762-486f-82a0-f21de8ab215a/content` (inglés) y `.../620bb7e1-e0b3-4bc3-9110-aef68df081a1/content` (español).

## Vacíos que quedan (para quien siga)

1. PTF y PIB potencial del Banco de la República y de Fedesarrollo, y el stock de capital oficial (repositorio con captcha).
2. Texto completo de Hofstetter (2016) y del estudio original del DNP sobre el dividendo de paz (solo vi la presentación de 2016).
3. Primarios de Knack y Keefer (1997), Zak y Knack (2001), Vargas (2003), Rubio (1995), Parra (1998), Querubín (2003), Betancur, Libos y Ortiz (2020), Pinotti (2015) y Cerra y Saxena (2008): su cifra viene de una reseña o de un resumen.
4. Página y tabla exactas del capítulo del FMI (2024) y de la lectura de Colombia en Orbis.
5. Control sintético del costo del conflicto de 1984-2016 en Colombia (departamentos o municipios) y estimación de Colombia en la muestra de Algan y Cahuc.
6. Medición colombiana de `fuga`, de `ejecucion` y de la confianza como causa del crecimiento (no solo como correlación).
7. 1970-1990: PTF y capital solo con PWT; sin microdatos de empresas ni de hogares (ver F01 [27]).
8. Comparación de PWT con una serie nacional de empleo (cambia la contribución del capital, no la de la PTF).

## Fuentes

1. Bolt, J. y van Zanden, J. L., *Maddison Project Database 2023* (columna `gdppc`, USD de 2011 en paridad; archivo `mpd2023.xlsx`). `https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023`. Estimación académica.
2. Banco Mundial, WDI (API, edición de 11-nov-2026): `NY.GDP.PCAP.KD`, `NY.GDP.PCAP.PP.KD`, `NY.GDP.MKTP.KD.ZG`. `https://api.worldbank.org/v2/`. Dato oficial internacional.
3. Feenstra, R., Inklaar, R. y Timmer, M., *Penn World Table 11.0* (variables `rgdpna`, `pop`, `emp`, `hc`, `rnna`, `rtfpna`, `labsh`). `https://www.rug.nl/ggdc/productivity/pwt/`. Estimación académica.
4. Banco Mundial, *Worldwide Governance Indicators* (`GOV_WGI_RL.EST`, `GOV_WGI_CC.EST`, `GOV_WGI_GE.EST`; edición de 25-sep-2026), API de WDI. Estimación (organismo internacional; percepciones de expertos y encuestas).
5. Encuesta Mundial de Valores y Encuesta Europea de Valores, vía Our World in Data (`self-reported-trust-attitudes`, consulta del 5-dic-2026). `https://ourworldindata.org/grapher/self-reported-trust-attitudes`. Latinobarómetro 2023 vía F11.
6. Cárdenas, M. (2001), «Economic Growth in Colombia: A Reversal of "Fortune"?», CID Working Paper N.° 83, Universidad de Harvard; publicado como Cárdenas, M. (2007), *Ensayos sobre Política Económica* 25(53): 220-259. `https://www.hks.harvard.edu/sites/default/files/centers/cid/files/publications/faculty-working-papers/2001-cid-wp-083.pdf`. Estimación académica. Las páginas son las de la versión de 2001.
7. Riascos, A. y Vargas, J. F. (2011), «Violence and growth in Colombia: A review of the quantitative literature», *The Economics of Peace and Security Journal* 6(2): 15-20. `https://epsjournal.org.uk/index.php/EPSJ/article/download/126/120`. Estimación académica (revisión).
8. Echeverry, J. C., Salazar, N. y Navas, V. (2001), «¿Nos parecemos al resto del mundo? El conflicto colombiano en el contexto internacional», *Archivos de Macroeconomía* N.° 143, DNP. Estimación académica (funcionarios del DNP; no compromete a la entidad).
9. DNP (2016), «Dividendo económico de la paz», presentación del Director General del DNP (38 páginas). `https://www.as-coa.org/sites/default/files/SIMON%20GAVIRIA%20Presentaci%C3%B3n%20Dividendo%20Econ%C3%B3mico%20de%20la%20Paz.compressed.pdf`. Dato oficial (estimación del DNP).
10. Martín Mayoral, F. y Rivera Lasso, C. A. (2025), «Impacto de las negociaciones de paz en Colombia en el PIB real, 2013-2019», *Revista de la Cepal* 145: 147-162. `https://repositorio.cepal.org/server/api/core/bitstreams/adc7ce81-4762-486f-82a0-f21de8ab215a/content`. Estimación académica.
11. Hofstetter, M. (2016), «Paz y PIB», Documento CEDE 2016-19, Universidad de los Andes. `https://ideas.repec.org/p/col/000089/014632.html` (solo el resumen). Estimación académica.
12. Acemoglu, D., Johnson, S. y Robinson, J. A. (2001), «The Colonial Origins of Comparative Development: An Empirical Investigation», *American Economic Review* 91(5): 1369-1401. `https://pages.nyu.edu/debraj/Courses/Readings/AcemogluJohnsonRobinsonAER.pdf`. Estimación académica.
13. Rodrik, D., Subramanian, A. y Trebbi, F. (2004), «Institutions Rule: The Primacy of Institutions over Geography and Integration in Economic Development», *Journal of Economic Growth* 9(2): 131-165; NBER Working Paper 9305. `http://www.nber.org/papers/w9305`. Estimación académica.
14. Acemoglu, D., Naidu, S., Restrepo, P. y Robinson, J. A. (2019), «Democracy Does Cause Growth», *Journal of Political Economy* 127(1); NBER Working Paper 20004. `http://www.nber.org/papers/w20004`. Estimación académica.
15. Algan, Y. y Cahuc, P. (2010), «Inherited Trust and Growth», *American Economic Review* 100(5): 2060-2092. `https://www.yann-algan.com/wp-content/uploads/2016/10/Algan-et-Cahuc-2010.pdf` (versión de los autores; las páginas son las de ese PDF). Estimación académica.
16. Knack, S. (2002), «Social capital, growth and poverty: a survey of cross-country evidence», Banco Mundial (MPRA Paper 24893), p. 16, que resume Knack y Keefer (1997), *Quarterly Journal of Economics* 112(4): 1251-1288, y Zak y Knack (2001), *Economic Journal* 111(470): 295-321. `https://mpra.ub.uni-muenchen.de/24893/1/MPRA_paper_24893.pdf`. Estimación académica (revisión; originales no leídos).
17. Mauro, P. (1995), «Corruption and Growth», *Quarterly Journal of Economics* 110(3): 681-712. `https://eml.berkeley.edu/~saez/course131/Mauro95.pdf`. Estimación académica.
18. Abadie, A. y Gardeazabal, J. (2003), «The Economic Costs of Conflict: A Case Study of the Basque Country», *American Economic Review* 93(1): 113-132. `https://statmodeling.stat.columbia.edu/wp-content/uploads/2010/01/eccp.pdf`. Estimación académica.
19. Pinotti, P. (2015), «The Economic Costs of Organised Crime: Evidence from Southern Italy», *Economic Journal* 125(586): F203-F232. `https://ideas.repec.org/a/wly/econjl/v125y2015i586pf203-f232.html`. Estimación académica (solo el resumen de IDEAS, verificado en la revisión).
20. Cerra, V. y Saxena, S. C. (2008), «Growth Dynamics: The Myth of Economic Recovery», *American Economic Review* 98(1): 439-457. `https://www.aeaweb.org/articles?id=10.1257/aer.98.1.439` (solo el resumen). Estimación académica.
21. Olken, B. A. (2005), «Monitoring Corruption: Evidence from a Field Experiment in Indonesia», NBER Working Paper 11753 (publicado en *Journal of Political Economy* 2007). `http://www.nber.org/papers/w11753`. Estimación académica (experimental).
22. Ferraz, C. y Finan, F. (2009), «Electoral Accountability and Corruption: Evidence from the Audits of Local Governments», NBER Working Paper 14937 (*American Economic Review* 2011). `http://www.nber.org/papers/w14937`. Estimación académica.
23. Hanushek, E. A. y Woessmann, L. (2009), «Do Better Schools Lead to More Growth? Cognitive Skills, Economic Outcomes, and Causation», NBER Working Paper 14633 (*Journal of Economic Growth* 17(4), 2012). `http://www.nber.org/papers/w14633`. Estimación académica.
24. Hausmann, R., Pritchett, L. y Rodrik, D. (2005), «Growth Accelerations», *Journal of Economic Growth* 10: 303-329; NBER Working Paper 10566. `http://www.nber.org/papers/w10566`. Estimación académica.
25. DANE, Dirección de Síntesis y Cuentas Nacionales (nov-2022), «Productividad de la economía colombiana, año 2022pr» (LAKLEMS; diapositiva 18, «Colombia: comportamiento de la PTF 2005-2021»). `https://www.dane.gov.co/files/operaciones/PTF/Productividad-2022pr.pdf`. Dato oficial.
26. FMI (2024), «Unpacking Low Productivity in Colombia: Evidence from Firm-Level Data», capítulo de *Colombia: Selected Issues*, Informe del país N.° 24/83 (V. Chau y M. Arena). `https://www.imf.org/en/Publications/CR/Issues/2024/03/28/Colombia-Selected-Issues-546908`. Estimación de un organismo internacional (leído con el resumidor de `WebFetch`).
27. `investigacion/fuentes/F01-economia-crecimiento.md` de este repositorio (Eslava y otros 2004, 2010 y 2013; Cárdenas; PWT). Verificada.
28. `investigacion/fuentes/F13-estudios-con-parametros.md` de este repositorio (Bom y Ligthart; Algan y Cahuc; Riascos y Vargas). Verificada.
29. `investigacion/fuentes/F11-opinion-confianza-tendencias.md` de este repositorio (Latinobarómetro 2023; WVS vía OWID). Verificada.
30. `investigacion/temas/T06-economia-politica-y-gobernabilidad.md` y `investigacion/temas/T11-riqueza-y-distribucion.md` de este repositorio.
31. `docs/ARQUITECTURA-MOTOR.md` de este repositorio, secciones 1, 2.1-2.3, 2.7 y 4.1.
32. Cálculos propios con las series de [1]-[5]: scripts `an_cmp.py`, `an_pwt.py`, `an_ptf2.py` y `an_cf.py` en `trabajo-local/inv/tema-T08-scripts/`; archivos en `.../inv/tema-T08/`.
33. Frankel, J. A. (2010), «The Natural Resource Curse: A Survey», NBER Working Paper 15836. `http://www.nber.org/papers/w15836`. Estimación académica (revisión).

## Verificación

**Verificador «verif-T08» · 5-dic-2026.** Método: las series de ingreso, PTF, gobernanza y confianza se recalcularon con descargas propias (WDI y WGI por la API del Banco Mundial, Maddison 2023, PWT 11.0 y OWID; carpeta `trabajo-local/inv/verif-T08/`, scripts en `.../inv/scripts-verif-T08/`). Se releyeron en el PDF, con descarga propia, Cárdenas, el DANE, el DNP, la Cepal y Riascos y Vargas; de Echeverry y otros, AJR, RST, Knack, Algan y Cahuc, Mauro, Olken, Ferraz y Finan, Hausmann y otros, Hanushek y Woessmann, Abadie y Gardeazabal y Acemoglu y otros se usó el texto extraído de las copias que bajó el autor de la ficha (el PDF original, no una reseña). De Pinotti, Cerra y Saxena y Hofstetter se leyó el resumen en la página del editor o de IDEAS. El presupuesto de búsquedas web se agotó durante la revisión y el sitio del FMI negó la descarga, por eso el capítulo del FMI [26] no se pudo verificar. Las cifras de F01 y F13 (Eslava y otros; Bom y Ligthart) no se releyeron aquí: se heredan de esas fichas.

| Afirmación | Veredicto | Fuente | Nota |
|---|---|---|---|
| 1. PIB por habitante (Maddison, USD de 2011 en paridad): 4.932 (1970) a 14.469 (2022); 2,09 % anual; mediana de 12 pares 1,82 %; puesto 9.º, 7.º, 10.º y 9.º de 18; Colombia/EE. UU. 0,21 a 0,25; décadas y razones de la tabla P1 | verificada | Maddison 2023, `gdppc` (descarga propia) | Recalculado país por país; coincide. Los 18 países son los de habla hispana o portuguesa sin Cuba, Haití ni islas (definición añadida al Resumen); con los 26 de la región en Maddison el puesto sería 13.º, 10.º, 13.º y 11.º. |
| 2. PIB por habitante, USD constantes de 2015: 3,15 / 1,19 / 0,79 / 2,64 / 2,37 / 1,34 % por periodo y 1,94 % en 1970-2025 | verificada | WDI `NY.GDP.PCAP.KD` (edición de 11-nov-2026) | Coincide al centésimo. |
| 3. Paridad de compra de 2021, 1990-2025: Colombia 1,82 %; Chile 3,00; Perú 2,71; Costa Rica 2,76; Panamá 3,77; R. Dominicana 3,51; Colombia/Chile 0,91 a 0,61; mediana de 10 pares 2,58 % | verificada | WDI `NY.GDP.PCAP.PP.KD` | Coinciden las 18 filas de la tabla y los agregados de ALC y OCDE. |
| 4. PTF de PWT 11.0: –0,15 % (1970-2023), +0,80 (setenta), –0,37 (ochenta), –1,25 (noventa); máximo en 1979, mínimo en 2002 (–16,5 %), –14,8 % en 2023; tasas de Chile, México, Brasil, Perú, Corea, España y EE. UU. | verificada | PWT 11.0, `rtfpna` (descarga propia) | Coinciden todas las celdas de P2.3. Contexto de magnitud (cálculo de la verificación): de máximo a mínimo de la serie la PTF de PWT cae –16,5 % en Colombia y cerca de –42 % en México, –42 % en Brasil y –49 % en Perú (en años distintos), así que el golpe colombiano no es mayor que el de los pares. |
| 5. Cárdenas: PIB de 5 % a 3 %; por trabajador de 1,55 % a 0,66 %; productividad de +1,01 a –0,95 puntos; filas de P2.1 | verificada | Cárdenas (2001), resumen, p. 11 y Tabla 3 (p. 24) | Todas las filas, también las de Psacharopoulos. Su cuenta usa la razón capital-producto, no el capital por trabajador. |
| 6. Regresión de Cárdenas: R² ajustado 0,39; –0,04 por ln homicidios; –0,75 por Gini; t = 47,6, –3,81, –4,22, 2,53; homicidios 19, 23, 41 y 62; cocaína de menos de 100 a más de 500 toneladas | verificada | Cárdenas (2001), pp. 12 y 14 | El Gini de 0,46 (1982) y 0,53 (2000) se lee en una gráfica: **[no verificado]** y marcado así. |
| 7. DANE: PTF de 0,18 puntos sobre 3,52 del valor agregado en 2005-2021; capital 1,97; trabajo 1,36; la PTF aporta cerca de 5 % | corregida | DANE, «Productividad de la economía colombiana, 2022pr», diap. 18 | Los promedios eran correctos. La lectura de 2020 estaba mal: capital +0,42, trabajo –9,38, PTF +1,59, valor agregado –7,37; en 2021, PTF +0,53 y valor agregado +9,79. Corregido en P2. |
| 8. Costo del conflicto: Vargas –0,3 puntos en los noventa y cerca de –1 a fines de ellos, 90 % por la PTF; Rubio ≈ 2 puntos y 0,7 más por inversión; Parra; Querubín –0,37, –0,13 y –0,07 | verificada, con precisión | Riascos y Vargas (2011) | Rubio suma más de 2,5 puntos: el Resumen decía «hasta –2»; corregido. |
| 9. Echeverry, Salazar y Navas: Colombia 1984-98 a 4,1 % frente a 2,8 % de la región; pérdida de 0,54 puntos al año frente a su tendencia; pérdida acumulada de 8 % del PIB a 1999 | verificada | Echeverry y otros (2001), Cuadros 3 y 4 | Se añadió su advertencia: la pérdida es «leve» frente a otros conflictos y el narcotráfico la compensó en parte. «0,54 el más citado» no tenía respaldo: se cambió por «valor central escogido aquí». |
| 10. Abadie y Gardeazabal: PIB per cápita vasco ≈ 10 puntos menor; Pinotti: 16 % menor | verificada | AER 93(1) (resumen, p. 113); IDEAS, *Economic Journal* 125(586) (resumen) | De Pinotti solo el resumen; «una réplica lo da algo menor» sigue **[no verificado]**. |
| 11. DNP (2016): +1,1 / +1,6 / +1,9 puntos con 36, 31 y 18 países; +54 % del PIB per cápita; +5,5 puntos de inversión; IED ×3; +2,5 de consumo; «sin análisis econométrico sofisticado»; la muestra de 18 incluye Sudáfrica, Irlanda del Norte, Guatemala e Indonesia | verificada | DNP (2016), pp. 5, 8, 14, 16-22 y 30 | La presentación sí trae el potencial: 4,0 % «en la actualidad» y 5,9 % con el dividendo (p. 34); la ficha lo daba por «no verificado» y daba 5,1-5,9 %. El 5,1 % queda **[no verificado]**. |
| 12. Cepal (Martín y Rivera, 2025): brecha de +0,036 a +0,107 log-puntos; valores p 0,27 a 0,53; 69 % del peso en Ecuador y Paraguay; «9,19 %»; Betancur y otros 0,17-0,28 | verificada | Martín y Rivera (2025), Tablas 1 y 3, pp. 151, 157, 160-161 | Los valores estandarizados (0 a 0,27), que los autores prefieren, no estaban en el Resumen: añadidos. En la tabla P5 los pesos figuraban como si fueran valores p: separados. |
| 13. AJR: 0,94 (206 log-puntos entre Nigeria y Chile, «cota superior»); Colombia 5,64 y 8,81; RST: 0,70 (MCO) y 2,00 (IV, t = 3,55), 6,4 veces | verificada | AJR (2001), p. 1387 y Tabla A2; RST (2004), Tabla 2, columna 6 | AJR atribuye la cota al error de medida en la diferencia del índice; la ficha lo decía al revés («el error de medida infla el efecto»): reformulado. |
| 14. WGI: Estado de derecho de Colombia –0,95, –0,55, –0,40, –0,63 y de Chile +1,14, +1,26, +1,06, +0,68; pares; control de la corrupción y efectividad; regresión de 18 países 0,45 (EE 0,10; R² 0,55), residuo –0,17 (2025) y +0,18 (1996); coeficiente implícito 0,38 | verificada | WGI, edición de 25-sep-2026 (API de WDI) | Replicado con las 18 economías de P1. La regresión de 1996 coincide usando el PIB de 1996 (R² 0,56). |
| 15. Confianza: OWID de Colombia 10,7, 14,3, 4,1 y 4,5 %; los pares de la ficha; Knack y Keefer (12 puntos ≈ 1 punto de crecimiento; 7 ≈ 1 de inversión); Algan y Cahuc (+69 % Rusia, +59 % México; coeficiente 23.930,95, EE 6.181,20) | verificada | OWID (descarga propia); Knack (2002), p. 16; Algan y Cahuc, Tabla VI | Latinobarómetro (14,8 %) no se rehízo: viene de F11. Zak y Knack («1 por cada 15») sigue de segunda mano: **[no verificado]**. Se añadió que el efecto sobre el crecimiento se debilita con periodos más largos que 1980-92. |
| 16. Mauro: +4,75 puntos de inversión por DE (0,022 × 2,16); +1,3 (eficiencia) y +0,8 (corrupción) puntos de crecimiento | verificada, con salvedad | Mauro (1995), pp. 696 y 701, Tabla VII | Con todos los controles de Barro el coeficiente se vuelve pequeño y la corrupción solo es significativa al 10 %: añadido en el Resumen, A10 y P8. «Da» pasó a «se asocia con». |
| 17. Olken: faltante de ≈ 28 puntos, auditorías –8 (8,5; 9,1; 4,8); Ferraz y Finan: 27 %, 1,9 puntos, 8,7 %; Hausmann y otros: 2,7 % al año, 2,48 % en ALC, +4,4 y +5,3 puntos; Hanushek y Woessmann: 1,2-2,0; Acemoglu y otros: +20 % | verificada | Olken (NBER 11753); Ferraz y Finan (NBER 14937); HPR (2005); Hanushek y Woessmann (2009); Acemoglu y otros (2019) | En HPR el efecto del cambio de régimen es mayor hacia la autocracia (10,8) que hacia la democracia (2,9): añadido en P7 y P8. |
| 18. FMI (2024): PTF –10 % en los noventa; dispersión 0,70 frente a 0,45; PTF +43 % y +20 %; manufactura –7 % | no verificable | FMI, informe N.° 24/83 | PDF con acceso denegado; la página resumen solo dice que la PTF «ha caído y se ha estancado» en tres décadas. Marcado **[no verificado]** en el Resumen, P2, H4, A11, P8, O6 y Medidas. |
| 19. Aritmética de A1 a A12 y de los escenarios de P4 (por ejemplo +30 %, +23 %, +21 % a +48 %, +8 % / +20 % / +41 %) | verificada | Cálculo propio | Todo cuadra dentro del redondeo. Se añadió la moneda y el año a A1. |
| 20. Contabilidad del crecimiento con PWT (P2.2): residuo +0,57 / +0,83 y –0,80 / –0,85; 75 % y 92 % de la desaceleración por la PTF | verificada | PWT 11.0 (descarga propia) | Mi recálculo difiere hasta 0,04 puntos en algunas filas (por la forma de medir el capital humano y la participación del trabajo); los signos y los porcentajes coinciden. |
| C1. «El estancamiento es de productividad, no de acumulación» | corregida (suavizada) | Cárdenas (2001) Tabla 3; PWT (P2.2) | Con capital por trabajador, la profundización de capital también se frenó: –0,60 de los –1,82 puntos de desaceleración con α = 0,53 (un tercio). Vale «sobre todo productividad». La conclusión de Cárdenas es válida para su cuenta con la razón capital-producto. |
| C2. «La violencia explica cerca de la mitad de la caída de la PTF (51 %)» | corregida (suavizada) | Cárdenas (2001), regresión de la p. 14; cálculo propio | Es una regresión de series de tiempo con R² ajustado de 0,39 y una ficha propia que aplica sus coeficientes a la PTF de PWT; ahora dice «reproduce» y «asociación, no causa». |
| C3. «La prueba posterior no respalda el dividendo de paz» | corregida (suavizada) | WDI; DNP (2016); Cepal (2025) | La comparación de promedios 2012-16 frente a 2017-19 (3,72 % y 2,37 %, verificados) no aísla el efecto y es del mismo tipo que la crítica al DNP; el control sintético de la Cepal va en sentido contrario, con significancia débil. Se retiró «no lo respalda». |
| C4. «Las elasticidades importadas son cotas altas; el IV de 2,00 no sirve» | corregida (suavizada) | AJR (2001), p. 1387; RST (2004) | Solo AJR dice «cota superior» (de la diferencia de 7 veces). El 0,70 de MCO de RST no está probado como cota. El 13,7 veces de ingreso de Chile con β = 2,0 es aritmética propia. Ahora dice «probablemente cotas altas» y marca el juicio como de la ficha. |
| C5. «Costo del conflicto: frente a la región es nulo o negativo; central 0,54» | verificada, con salvedad | Echeverry y otros (2001); Cerra y Saxena (2008) | La comparación con la región (+1,3 puntos) está bien citada; faltaba que los autores atribuyen parte a la compensación del narcotráfico y que los escenarios sin recuperación son cotas altas (rebote parcial tras guerras civiles). Añadido. |
| C6. «La causa del desplome de la PTF no está identificada; H1 es un canal con rango ancho» | verificada | Cárdenas (2001), pp. 11-14 | Cárdenas mismo habla de una «indicación parcial» y descarta que el choque externo solo lo explique; la ficha refleja ambas cosas. |

**Neutralidad, personas, dinero y tildes.** No hay acusaciones a personas: los nombres son de autores de estudios y los únicos casos de corrupción son experimentos o auditorías de otros países, sin nombres. El rasero se igualó en el dividendo de paz: la estimación del DNP, la prueba posterior de promedios y el control sintético de la Cepal se presentan con sus límites y sus lecturas; la atribución «sin evaluación posterior» al DNP se cambió por «no encontré un balance oficial posterior [no verificado]» y se reconoce la evaluación de la Cepal. Dinero: el único dato sin moneda ni año era «USD 6.976 (2015)» en P10 (era el valor de 2025 en USD constantes de 2015): corregido; A1 ahora dice «USD de 2021 en paridad». Tildes: sin errores; las palabras sin tilde que quedan son nombres de claves (`ejecucion`) y de archivos. Formato: LF, UTF-8 sin BOM.

**No verificables o no releídos (quedan así en la ficha):** capítulo del FMI [26]; Zak y Knack (de segunda mano); lectura del Gini de la Figura 7 de Cárdenas; el 5,1 % del potencial citado por la prensa; la réplica de Pinotti; Latinobarómetro 14,8 % (F11); Eslava y otros y Bom y Ligthart (F01 y F13); la media de la OCDE en PISA 2018 (cercana a 490); texto completo de Hofstetter, de Pinotti y de Cerra y Saxena; Betancur, Libos y Ortiz (solo vía Cepal).

**Confianza final: media.** Alta en las series de PIB, PTF, gobernanza y confianza (recalculadas con descargas propias y coincidentes), alta en las cifras de los estudios que se releyeron en el original y media en las lecturas causales, que son sensibles a la comparación elegida. Baja en lo que depende del FMI y de estudios de segunda mano.
