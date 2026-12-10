# H1 · Hueco: inflexibilidad del gasto por componente y evasión de IVA y renta

> Agente `hueco-1` · 5-dic-2026 · Catálogo: `datos/catalogo/H1.json` (11 entradas, formato del encargo; los ids llevan el prefijo `h1-`) · Muestras descargadas solo en `trabajo-local/fuentes/hueco-1/` y scripts en `.../fuentes/scripts-hueco-1/`, nunca en el repo.

**Módulos:** `fiscal`, `estado`, `opinion`. **A quién alimenta:** M2 (identidad fiscal: gasto rígido y recaudo = tasa × base × (1 − evasión)), M3 (paso 1 del embudo), M6 (calibración de la evasión, patrones 8 y 9), M9 (rigidez del zoom).

**Cómo se trabajó.** La cuota de búsquedas web se agotó en este turno: toda fuente se abrió o se bajó por URL directa (curl, o las API públicas de los repositorios del Banco Mundial y de la CEPAL). No se usó ningún buscador alternativo. Los gráficos de los dos PDF del CARF son de PowerPoint y Word con etiquetas de texto: se leyeron con las posiciones de cada etiqueta (pdf.js en Node, la copia que trae `n8n`; no se instaló nada), no a ojo, y se comprobó que las columnas suman su total.

## 1. Resultado en cuatro líneas

1. **La rigidez por componente existe, abierta y descargable, desde 2019.** El CARF publica la inflexibilidad del GNC como porcentaje del gasto total, por componente (8) y por tipo (4), 2019-2027 (2026 y 2027 son proyección suya). Es una serie construida con el Portal de Transparencia Económica (PTE) y el Anexo al mensaje presidencial del PGN, no una cifra copiada del MFMP: se puede reconstruir hacia atrás con datos que ya tenemos (sección 6).
2. **La evasión tiene serie oficial de la DIAN, pero con huecos.** IVA 2005-2012 y 2015-2019; renta de personas jurídicas 2007-2012 y 2015-2019; todo en porcentaje del recaudo potencial. No hay dato para 2013-2014 ni después de 2019. La CEPAL (2020) añade IVA 2017 = 23,6 %, que coincide con la DIAN (23,5 %) y sirve de comprobación independiente.
3. **El patrón 8 no se puede sellar tal como está.** Para 2024-2025 hay cuatro cifras de «inflexibilidad» en documentos oficiales: 83 % (Comunicado 11 del CARF, oct-2024, del «gasto actual»), 86,4 % (la del patrón; MFMP 2025, no verificable), 89,6 % (CARF, abr-2025) y 90,6 % (CARF, sep-2025 y sep-2026). Con la serie del CARF, la versión «sobre gasto primario» da 88,4 %. Además, el «~45 % de los ingresos corrientes a fines de los noventa» coincide en número con la rigidez *estructural* del Banco Mundial (46 % en 2000, 45 % en 2006, de gasto primario), que es otro concepto: la tabla del mismo informe da 80 % en 2000 y 91 % en 2006 para la rigidez legal. Comparar 45 con 86-90 mezcla definiciones.
4. **Lo que sigue sin fuente abierta:** la rigidez por componente antes de 2019 (la fuente natural, el MFMP, sigue bloqueada por Radware) y la evasión antes de 2005 (1998-2004) y después de 2019. Los documentos primarios de la DIAN (Cuadernos de Trabajo y Documentos Web) no se pudieron abrir: quedan `pendiente`.

## 2. Qué existe

### 2.1 Inflexibilidad del gasto (hueco a)

**Serie del CARF, 2019-2027** (documentos `h1-carf-analisis-pgn-2027` y `h1-carf-informe-congreso-2s-2026`). Se mide como porcentaje del **gasto total del GNC, con intereses**; la comprobación es que en 2027 los intereses dan 19,8 % de 529,2 billones = 104,7 billones, igual al «Intereses» del Plan Financiero de agosto de 2026 (p. 28 del análisis). El CARF cuenta como inflexible (nota 45 del informe de septiembre de 2025, nota 3 de la diapositiva 24): SGP, pensiones, aseguramiento en salud, servicios personales, ICBF y SENA, contribuciones de nómina, subsidios de energía y gas, IESP, FOMAG, deuda de entidades, bonos pensionales, intereses, FEPC y vigencias futuras de inversión. No cuenta: adquisición de bienes y servicios, el resto de transferencias, la inversión sin vigencias futuras y el FOME (por temporal).

Tabla 1. Inflexibilidad del gasto del GNC por componente, % del gasto total (diapositiva 24 del «Análisis PGN 2027», 10-sep-2026; fuente de la lámina: «Cálculos DT-CARF»). `*` = proyección del CARF. «Otros» incluye ICBF y SENA, nómina, IESP, FOMAG, bonos, deuda de entidades y fallos judiciales.

| Año | Intereses | Serv. personales | SGP | Pensiones | Salud (aseg.) | FEPC | Vig. futuras | Otros | **Total** |
|---|---|---|---|---|---|---|---|---|---|
| 2019 | 15,6 | 11,8 | 20,8 | 17,1 | 7,7 | sin etiqueta | 6,7 | 10,5 | **90,0** |
| 2020 | 12,3 | 10,5 | 18,9 | 18,1 | 7,0 | sin etiqueta | 5,5 | 17,8 | **90,1** |
| 2021 | 14,4 | 9,3 | 16,8 | 15,7 | 7,6 | sin etiqueta | 5,7 | 18,4 | **87,9** |
| 2022 | 20,0 | 9,0 | 15,2 | 12,0 | 7,8 | 5,8 | 7,1 | 11,3 | **88,0** |
| 2023 | 16,9 | 9,0 | 14,5 | 14,6 | 8,5 | 7,3 | 5,1 | 11,3 | **87,3** |
| 2024 | 18,7 | 9,4 | 17,2 | 15,3 | 9,2 | 5,2 | 5,9 | 9,8 | **90,6** |
| 2025 | 19,5 | 10,9 | 18,0 | 17,1 | 8,0 | 1,8 | 4,1 | 10,4 | **89,7** |
| 2026* | 16,4 | 10,5 | 18,6 | 15,2 | 9,1 | 0,7 | 4,9 | 11,1 | **86,6** |
| 2027* | 19,8 | 10,1 | 17,7 | 16,5 | 8,9 | 1,8 | 5,7 | 10,2 | **90,7** |

Cómo se leyó: la lámina trae 7 etiquetas por columna en 2019-2021 y 8 desde 2022. La etiqueta que falta es el FEPC (≈ 0 antes de 2022). Se asignó así por tres pruebas: (i) la suma de las etiquetas da el total de cada año (diferencias ≤ 0,2); (ii) «obligaciones financieras» del otro gráfico = intereses + FEPC + vigencias futuras en los 9 años (≤ 0,1 de diferencia); (iii) el informe de abril de 2025 (p. 60) dice que las transferencias al FEPC subieron 1,2 puntos del PIB entre 2019 y 2024, y la tabla da 5,2 % × 23,2 % = 1,21 puntos en 2024: en 2019 el FEPC es ≈ 0 y la sexta etiqueta de 2019-2021 son las vigencias futuras. Para 2027 las vigencias futuras dan 5,7 % × 24,9 % = 1,42 % del PIB, contra 1,41 % que dice la diapositiva 25; para 2026, 4,9 % × 23,8 % = 1,17 % contra 1,14 %.

Tabla 2. Lo mismo por tipo, % del gasto total (misma lámina; el informe 2S-2026, gráfica 14, p. 43, repite estos valores con diferencias de 0,1 en 2021 y 2023).

| Año | Constitucional (SGP+pensiones+salud) | Legal | Obligaciones financieras | Fallos judiciales | Total |
|---|---|---|---|---|---|
| 2019 | 45,5 | 21,9 | 22,2 | 0,4 | 90,0 |
| 2020 | 44,0 | 28,0 | 17,8 | 0,3 | 90,1 |
| 2021 | 40,7 | 26,7 | 20,1 | 0,4 | 87,9 |
| 2022 | 35,4 | 19,3 | 32,8 | 0,5 | 88,0 |
| 2023 | 38,1 | 19,6 | 29,2 | 0,4 | 87,3 |
| 2024 | 41,6 | 18,7 | 29,8 | 0,4 | 90,6 |
| 2025 | 43,1 | 20,8 | 25,5 | 0,4 | 89,7 |
| 2026* | 42,9 | 21,3 | 22,1 | 0,3 | 86,6 |
| 2027* | 43,1 | 19,9 | 27,3 | 0,4 | 90,7 |

Tabla 3. Versión «sobre gasto primario», calculada con la tabla 1 como (inflexibilidad total − intereses) / (100 − intereses). Es una derivación propia, no una cifra publicada.

| Año | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026* | 2027* |
|---|---|---|---|---|---|---|---|---|---|
| % del gasto primario | 88,2 | 88,7 | 85,9 | 85,0 | 84,7 | 88,4 | 87,2 | 84,0 | 88,4 |

Trampa: los dos gráficos no cuadran exactamente en 2021-2023. «Constitucional» del gráfico de tipos es 0,4 a 0,6 puntos mayor que SGP + pensiones + salud del de componentes (2021: 40,7 contra 40,1; 2022: 35,4 contra 35,0; 2023: 38,1 contra 37,6). Algún rubro cambia de lado. Para sumar, usar un solo gráfico.

**Lectura de lo que dice el CARF.**
- «En 2027, el 90,7 % del gasto total sería inflexible. Cerca del 70 % de esa inflexibilidad proviene de mandatos constitucionales o legales» (diapositiva 24: 43,1 + 19,9 = 63,0 de 90,7 = 69,5 %).
- El gasto **flexible** es el complemento: 9,3 % del gasto total en 2027 y 13,4 % en 2026. Con el gasto total de 2027 (529,2 billones, 24,9 % del PIB, Plan Financiero de agosto de 2026, p. 28), son unos 49 billones o 2,3 % del PIB. Las partidas potencialmente discrecionales (adquisición de bienes y servicios más inversión sin vigencias futuras) pasan de 1,9 % a 1,4 % del PIB entre 2026 y 2027 (informe 2S-2026, p. 43); las vigencias futuras de inversión suben de 1,1 % a 1,4 % del PIB.
- Los fallos judiciales rígidos son pequeños (0,3-0,5 % del gasto total), pero el pasivo es grande: la deuda judicial exigible de la Nación es COP 16,4 billones y el PGN 2027 apropia COP 2,5 billones en sentencias y conciliaciones (análisis PGN 2027, diapositiva 31).
- Proyección a mediano plazo: 92,7 % en 2036 sin reformas (informe de septiembre de 2025, p. 8). Promedio 2019-2025: 89,1 % (cálculo propio con la tabla 1); el informe de abril de 2026 (p. 23) dice «cerca del 88 %» desde 2019.

**Vintages: la serie se revisa.** El informe de abril de 2025 (p. 60) da 89,6 % para 2024; desde septiembre de 2025 la misma serie da 90,6 % para 2024. El informe de septiembre de 2025 (p. 45) da 87,9 % para el PGN 2026 y el de septiembre de 2026 da 86,6 %. Entre los informes de septiembre de 2025 y de 2026, «Otros» cambia en 0,1-0,2 puntos en 2020-2022. Regla práctica: citar siempre el documento y la fecha, y tomar ±1 punto de incertidumbre de edición.

**Antes de 2019: lo que sí hay abierto.**
- **Banco Mundial, Herrera y Olaberría (2020), *Budget Rigidity in Latin America and the Caribbean*** (CC BY 3.0 IGO). Tabla 3.1 (p. 28 del libro): rigidez de Colombia como % del gasto primario y % del PIB, según la literatura previa: **1990: 68 % (6 % del PIB); 2000: 80 % (13 % del PIB); «2006»: 91 % (22 % del PIB)**; y rigidez estructural: 46 % del gasto primario en 2000 y 45 % en 2006 (12-13 % del PIB). La nota de la tabla dice que los datos de 2003 son de Echeverry, Bonilla y Moya (2006) y los de 1990 y 2000 de Lozano (2000); la fila de Colombia se rotula 2006 pero la nota apunta a 2003: el año exacto del 91 % queda sin confirmar. El recuadro 4.1 (p. 36) resume a Echeverry (2019, inédito, «Combating Budget Inflexibility in Colombia 2000-2016»): cuatro canales de flexibilización «redujeron las inflexibilidades de 95 % a cerca de 75 % del presupuesto colombiano», y luego «el movimiento es pendular»: lo flexibilizado se deshizo por demandas sociales y gastos del acuerdo de paz. El gráfico B4.1.1 (nómina, SGP, pensiones en % del PIB, 1994-2016) no trae etiquetas. En el resumen, la media de rigidez de América Latina y el Caribe en 2000-2017 es menos de 70 % del gasto total con la medida nueva del informe, y que los estudios previos daban más de 90 % del gasto total para muchos países: es otra definición.
- **PTE: cadena presupuestal 2000-2026.** Ya está en F02 (`f02-pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes`; funcionamiento más deuda entre 77 % y 88 % de las apropiaciones). Bajé el libro de corrientes y miré sus 27 hojas: los cuadros 2 (2000-2018) y 5 (2019-2026) traen funcionamiento por «Gastos de personal», «Adquisición de bienes y servicios» y «Transferencias» (agregado: 113.059 mil millones en 2019), servicio de la deuda con intereses internos y externos, e inversión. **No separan SGP, pensiones ni salud dentro de «Transferencias»**: con eso solo se reconstruyen intereses y servicios personales hacia atrás, no los componentes del CARF. Falta el detalle de transferencias (el Anexo al mensaje presidencial, o las hojas sectoriales C11-C13 y la hoja de SGP del PTE de F02).

### 2.2 Evasión del IVA y de la renta (hueco b)

**Documento técnico del CARF (26-ago-2022; el archivo se llama 2022-08-25) `h1-carf-documento-tecnico-recaudo-por-gestion-2022`.** Reúne en sus tablas 4, 5 y 6 y en el gráfico 1 (pp. 6-7) las estimaciones de la DIAN. Definición: **tasa de evasión = evasión / recaudo potencial**, con el potencial calculado desde las cuentas nacionales del DANE (matriz insumo-producto para el IVA; cuentas de sociedades para la renta). Es la misma forma de la identidad de M2 (recaudo = tasa × base × (1 − evasión)).

Tabla 4. Tasa de evasión de la DIAN, % del recaudo potencial. Valores con un decimal leídos del gráfico 1 del documento; coinciden con sus tablas 4, 5 y 6.

| Año | IVA | Renta personas jurídicas | Fuente en el documento |
|---|---|---|---|
| 2005 | 30,2 | n.d. | Cruz (2011), tabla 5 |
| 2006 | 27,7 | n.d. | tabla 5 |
| 2007 | 24,8 | 39,5 | tabla 5; Ávila y Cruz (2015), tabla 4 |
| 2008 | 23,7 | 37,0 | ídem |
| 2009 | 26,6 | 45,2 | ídem (2009 provisional en IVA) |
| 2010 | 25,3 | 43,3 | ídem (2010 preliminar en IVA) |
| 2011 | 22,6 | 34,0 | gráfico 1 (IVA); tabla 4 (renta) |
| 2012 | 23,0 | 34,4 | ídem (2012 preliminar en renta) |
| 2013-2014 | sin dato | sin dato | |
| 2015 | 20,2 | 37,8 | DIAN (2021), tabla 6 |
| 2016 | 22,5 | 35,8 | tabla 6 |
| 2017 | 23,5 | 37,3 | tabla 6 |
| 2018 | 23,9 | 33,8 | tabla 6 |
| 2019 | 23,2 | 31,6 | tabla 6 |

Promedios del documento: IVA 2005-2010 = 26,4 %; IVA 2015-2019 = 22,7 %; renta PJ 2007-2012 = 38,9 %; renta PJ 2015-2019 = 35,3 %. Magnitudes (miles de millones de pesos corrientes): evasión de IVA 8.006 (2005), 8.717, 8.624, 8.880, 10.168, 10.614 (2010), o 2,4 %, 2,3 %, 2,0 %, 1,9 %, 2,0 % y 2,0 % del PIB; evasión de renta PJ 10.464 (2007), 11.349, 13.524, 14.468, 14.926 y 15.195 (2012), o 2,4 %, 2,4 %, 2,7 %, 2,7 %, 2,4 % y 2,3 % del PIB. Valor de un punto de evasión de IVA: 265 a 430; de renta PJ: 265 a 442 (miles de millones por punto). Otros datos que cita: Comisión de Expertos para la Equidad y el Crecimiento (2015), nombre tal como lo cita el CARF: evasión de IVA «entre 23 % y 40 %», renta PJ «promedio 39 %», contrabando USD 7 mil millones (tabla 8); Peláez (CIAT, 2022), promedio 2016-2018: IVA, eficiencia 41 %, ineficiencia por política (gasto tributario) 45 %, ineficiencia X 14 %; renta PJ, 45 %, 6 % y 49 % (tabla 3).

**CEPAL, Gómez Sabaini y Morán (2020), Serie Macroeconomía del Desarrollo N.º 215** `h1-cepal-gomez-sabaini-moran-2020-evasion-tributaria` (las páginas de CEPAL se citan por la numeración del PDF; el índice impreso va dos páginas atrás). Comprobación independiente y dos datos que la DIAN no da en el documento del CARF:
- IVA de Colombia 2017: **evasión 23,6 % de la recaudación teórica; brecha de 1,7 % del PIB; recaudo de IVA 5,5 % del PIB** (cuadro A.1, p. 70 del PDF). La DIAN da 23,5 % para 2017 en el CARF: coinciden.
- Renta de sociedades: brecha tributaria de **2,0 % del PIB en 2016** (gráfico 7, p. 31 del PDF).
- **Evasión contributiva (salud, pensiones y parafiscales): 30,0 % en Colombia, 3,0 % del PIB en 2010** (Gómez Sabaini, Cetrángolo y Morán 2014, citado en el texto, p. 33 del PDF). Útil para la cuña laboral de M2, no para la identidad IVA-renta.
- La metodología de la DIAN, explicada en el anexo 2 (pp. 74-75 del PDF): la DIAN estima el IVA «desde inicios de 2000» (Ávila y Cruz 2007, Documento Web 24: período 1998-2006) con la matriz insumo-producto; el potencial es consumo final por **vector de tarifas** (exentos, excluidos y tarifas reducidas incluidos), así que la evasión del IVA no incluye el gasto tributario. Para la renta de personas jurídicas la propia CEPAL avisa que el método «no captura la totalidad de la subdeclaración» y que sus mediciones «subestimarían su valor real», y que no depura el excedente bruto con los beneficios tributarios.

**Latinobarómetro** (ítem de evasión de impuestos, 11 oleadas) es la parte de «opinión» que ya estaba en F11 (`latinobarometro-diccionario-serie-tiempo`). Con las series de arriba, M6 ya tiene el lado conductual.

## 3. Columna vertebral

| # | Fuente (id) | Para qué |
|---|---|---|
| 1 | CARF, «Análisis PGN 2027» (`h1-carf-analisis-pgn-2027`) | Rigidez 2019-2027 por componente y por tipo; gasto flexible; Plan Financiero 2027. Calibración y entrada de M3 paso 1 y M9 |
| 2 | CARF, Informes al Congreso (`h1-carf-informe-congreso-2s-2026`, `-sep-2025`, `-abr-2026`, `-abr-2025`) | Misma serie con su fuente (PTE y Anexo), definición escrita (nota 45), vintages, 92,7 % en 2036, promedio ~88 % y referencia regional de ~70 % |
| 3 | CARF, documento técnico de recaudo por gestión (`h1-carf-documento-tecnico-recaudo-por-gestion-2022`) | Evasión de IVA y renta PJ, 2005-2019, con definición y fuentes primarias |
| 4 | CEPAL N.º 215 (`h1-cepal-gomez-sabaini-moran-2020-evasion-tributaria`) | IVA 2017 y brecha de renta 2016 como verificación; metodología DIAN; evasión contributiva |
| 5 | Banco Mundial, Herrera y Olaberría (2020) (`h1-wb-herrera-olaberria-2020-budget-rigidity`) | Rigidez de Colombia 1990, 2000 y 2003-2006 y referencia regional; marco de la medida «estructural» |
| 6 | CARF, elasticidades de recaudo 2026 (`h1-carf-documento-tecnico-elasticidades-recaudo-2026`) | Elasticidad recaudo-PIB 1,157 y 1,031: la respuesta del recaudo al ciclo que M2 necesita junto con la evasión |

## 4. Cómo usar cada fuente

**M2 · fisco por identidad.**
- *Gasto rígido por componente* (entrada y calibración). Tomar de la tabla 1 las razones por componente y convertirlas a % del PIB con el gasto total del GNC de cada año: 18,6 % del PIB en 2019 (informe de abril de 2025: 23,2 % en 2024 menos 4,6 puntos), 23,2 % en 2024 y 24,9 % en 2027. Resultado: inflexible = 16,7 % del PIB en 2019, 21,0 % en 2024 y 22,6 % en 2027 (cálculos propios). Las categorías del CARF corresponden a la lista de ARQUITECTURA-MOTOR (pensiones, SGP, intereses, mandatos de la Corte): pensiones, SGP, intereses y fallos judiciales (0,3-0,5 %) están tal cual; las «rentas atadas» están repartidas en servicios personales, ICBF y SENA, nómina, IESP y FOMAG (todo en «Otros» y «Serv. personales»); salud es el componente constitucional que más sube desde 2019 (7,7 a 9,2 %).
- *Evasión* (entrada de M6 a M2). La identidad cierra si la «base» es la de las cuentas nacionales ya ponderada por la estructura de tarifas del IVA (así la calculó la DIAN) y la «tasa» es la legal; no sirve para la ineficiencia «X» de CIAT (14 % en IVA), que parte de un potencial a tarifa general. Para renta PJ, la brecha de la DIAN no está depurada de beneficios tributarios (CEPAL): no sumarle un gasto tributario aparte sin revisar que no se cuente dos veces.
- *Elasticidad de recaudo al PIB* (parámetro): 1,157 (resto de impuestos no petroleros) y 1,031 (cuotas de renta), estimadas con datos de 1987 a 2025; cambian poco entre 2022 y 2026 (1,179, 1,174, 1,185, 1,175, 1,157). Convergen a 1 cuando la brecha del producto es cero.

**M3 · paso 1 del embudo** (calibración y validación). La rigidez por componente y el piso legal son la tabla 1: el piso del gasto es 86,6-90,7 % del gasto total en 2026-2027 y el margen para recortar sin tocar mandatos es 9,3-13,4 % (unos 2,3 % del PIB en 2027). Q1 se contesta con esto y con la ejecución observada (F02/F03). La rigidez no distingue entre lo que se ejecuta y lo que se apropia; se mide en el PGN.

**M6 · calibración de la evasión** (calibración y validación). Con la tabla 4, los 2 parámetros libres de M6 se ajustan contra lo que hace el contribuyente, no solo contra lo que opina. Propuesta: calibrar con 2005-2012 y validar con 2015-2019 (fuera de muestra). Direcciones que debe reproducir: IVA 30,2 → 20,2 de 2005 a 2015 y luego +3 puntos hasta 2019; renta PJ 45,2 (2009) → 31,6 (2019). Tolerancia sugerida: ±3 puntos en IVA (el salto máximo entre años consecutivos es de 2,9) y ±9 en renta PJ (de 37,0 a 45,2 entre 2008 y 2009 y de 43,3 a 34,0 entre 2010 y 2011; el documento no explica esos saltos, y las cuentas nacionales y los estados financieros que usa el método cambian de una edición a otra). Choque de detección: la factura electrónica (evidencia regional resumida en el documento del CARF: +4 % a +25 % del recaudo de IVA; México, evasión de IVA de 29,08 % a 16,40 % entre 2013 y 2016, según Fuentes y otros 2016; Perú, +5 % en ventas y compras declaradas; Uruguay, +3,7 % en pagos de IVA), que se junta con F17.

**M9 · rigidez del zoom** (recalibración con evidencia). Hoy el modelo tiene un `P.inflexibleSpending` de 2,3 % fijo y F02 ya advirtió que no se sabe si es del PIB o del gasto. La serie del CARF da el orden: la parte rígida es del 87-91 % del gasto total (≈ 17-23 % del PIB), y la flexible es 9-13 % (≈ 2-3 % del PIB). Antes de recalibrar hay que decidir la unidad: si el 2,3 % es el margen flexible en % del PIB, coincide con el 2,3 % del PIB de 2027 (9,3 % × 24,9 %), pero esto es una coincidencia numérica, no una verificación. Dejar la rigidez del zoom como dos números, la parte rígida y la flexible, y fechar cada ancla.

### Recomendación para el patrón 8

1. Reescribirlo con la definición explícita: «inflexibilidad del gasto total del GNC (con intereses), según el CARF: 90,6 % en 2024; 87,3-90,6 % en 2019-2025; promedio 89,1 %». Es la única cifra publicada, con documento, página y fecha, y reproducible por componente.
2. Si se quiere el concepto «sobre gasto primario», calcularlo de la misma serie: (inflexibilidad total − intereses) / (100 − intereses) = 88,4 % en 2024 (84,0-88,7 % en 2019-2026; promedio 2019-2025: 86,9 %). Los valores por año están en la tabla 3 y en el JSON.
3. **No sellar el 86,4 %** mientras no se abra el MFMP 2025. Con la serie del CARF no sale en ningún año de 2019 a 2027, y el valor más parecido en la versión primaria es 85,9 % (2021) o 87,2 % (2025). La tolerancia del patrón (±10 puntos) lo cubre en cualquier caso, pero la definición debe quedar escrita antes de mover el patrón a `patrones.json`.
4. Separar la serie vieja: el «~45 %» no debe compararse con las cifras de 2019-2027. Si se necesita un recorrido largo del concepto «rigidez legal y contractual sobre gasto primario», los puntos abiertos son 68 % (1990), 80 % (2000), 91 % (2003-2006) del Banco Mundial; «de 95 % a cerca de 75 %» durante las reformas de los 2000 (recuadro 4.1), y 88 % (2019) y 88 % (2024) derivados del CARF. Cada punto tiene su definición, así que tomar el recorrido como pendular (sube en los noventa, baja entre 2000 y 2016, vuelve a subir) y no como serie.

## 5. Qué falta

- **Rigidez por componente antes de 2019.** El MFMP (Ley 819 de 2003, desde 2003) y el Anexo al mensaje presidencial del PGN de cada año siguen sin poder abrirse con curl (`www.minhacienda.gov.co` devuelve el desafío Radware, que no se eludió). Necesitan un navegador real. El Banco Mundial da tres puntos y el recorrido; no una serie.
- **Echeverry (2019)** («Combating Budget Inflexibility in Colombia 2000-2016») es inédito (Banco Mundial); **Echeverry, Bonilla y Moya (2006)** (Documento CEDE 2006-33, Uniandes) y **Lozano (2000)** no se abrieron: el repositorio de Uniandes bloquea a los clientes automáticos (ver la lista de desafíos anti-bot de FUENTES-MOTOR). Pedir el CEDE 2006-33 por correo es el camino para tener la serie de rigidez por tipo de 1994 a 2003.
- **Evasión 1998-2004 y después de 2019.** Ávila y Cruz (2007, Documento Web 24 de la DIAN) da el IVA 1998-2006; Cruz (2011, Cuaderno de Trabajo 43), Ávila y Cruz (2015, Documento Web 57) y la presentación de la DIAN a la Comisión de Expertos en Beneficios Tributarios (2021) son las fuentes primarias que el CARF resume. La DIAN respondió a un debate de la Cámara (21-oct-2021) con la misma serie, pero el enlace que cita el CARF (camara.gov.co) devuelve 410, «ya no existe». La web de la DIAN (`www.dian.gov.co`) abre, pero ninguna de las páginas que probé trae los Cuadernos de Trabajo; sin buscador no pude encontrar la ruta. Entradas `h1-dian-estudios-evasion-iva-renta` y `h1-ciat-pelaez-2022-brecha-tributaria`: `pendiente`.
- **Renta de personas naturales y retención.** Ninguna fuente abierta; el microdato está en F14 (`f14-londono-velez-avila-mahecha-2021-evasion-del-impuesto-al-patrimonio`, solo patrimonio).
- **Gasto tributario** (los beneficios que reducen el potencial en renta PJ): sigue en el informe de la Comisión de Expertos (2021) y el MFMP; sin abrir.
- **Salud y pensiones por separado dentro de «Transferencias» del PTE:** hace falta el Anexo o las hojas sectoriales para reconstruir los componentes del CARF desde 2000.
- **IADB** (Recaudar no basta, 2012): `publications.iadb.org` devuelve un desafío de Cloudflare; no se eludió.

## 6. Ruta para completar la rigidez 2000-2018 con datos abiertos

El CARF construye su serie con el PTE y el Anexo (fuente de la gráfica 14, informe 2S-2026, p. 43). Los pasos que quedan, en este orden: (1) del PTE, intereses (hoja de servicio de la deuda) y servicios personales por año desde 2000 (cuadros 2 y 5 del libro de ejecución, ya descargado); (2) SGP desde la hoja «Apropiaciones de SGP» (2002) y la de «Transf Territo» (desde 1986) de F02; (3) pensiones y salud: del Anexo, o de las hojas C11-C13 por sector (Trabajo, Salud, Hacienda); (4) denominar con el gasto total del GNC (F02, FMI y Junguito-Rincón); (5) comprobar contra 2019-2025 de la tabla 1: la reconstrucción debe dar 87-91 % en esos años. Trabajo de unas pocas horas, con 2019-2025 como prueba de aceptación; es la «validación fuera de muestra» natural de M3.

## Verificación

> Agente `hueco-1` (es quien escribe la nota; **un verificador adversarial todavía no la ha revisado**) · 5-dic-2026 · Muestras en `trabajo-local/fuentes/hueco-1/` (44 archivos, 25 MB), scripts en `.../fuentes/scripts-hueco-1/`.

**Estados.** 9 de 11 entradas `accesible` (documento o PDF descargado y leído); 2 `pendiente` (estudios primarios de la DIAN y estudio de Peláez en el CIAT: sin ruta verificable). Ninguna `no_encontrado`.

**Descargas (GET, HTTP 200; tamaño en bytes; SHA-256, primeros 16):**

| Archivo | Bytes | SHA-256 | Páginas |
|---|---|---|---|
| `carf-analisis-pgn-2027.pdf` | 1.182.009 | f89228a915e152f5 | 36 |
| `carf-recaudo-por-gestion-2022.pdf` | 811.566 | fd61ac723f9d38cd | 20 |
| `carf-informe-al-congreso-2s-2026.pdf` | 1.744.720 | e4c1aae0d3ecd6a1 | 78 |
| `carf-informe-al-congreso-septiembre-2025.pdf` | 2.178.112 | 7ccd68848aeefae8 | 84 |
| `carf-informe-al-congreso-abril-2026.pdf` | 1.818.394 | 5b51d1d6cbf07056 | 72 |
| `carf-informe-al-congreso-2025-abril.pdf` | 2.231.018 | f47644965822dc42 | 99 |
| `carf-documento-tecnico-elasticidades-2026.pdf` | 803.376 | 84812d8675de26a2 | 32 |
| `cepal-gomez-moran-2020-evasion.pdf` | 1.765.257 | 95e1e548f532ead1 | 86 |
| `wb-herrera-olaberria-2020.pdf` | 2.611.226 | 6ff151c4e0675a98 | 73 |
| `pte-ejecucion-pgn-2000-2026-corrientes.xlsx` | 1.489.718 | 957d8e4d891065f6 | 27 hojas |

También se bajaron y leyeron, sin hallar serie de rigidez ni de evasión (solo menciones cualitativas): `documento-tecnico-carf-mfmp-2026.pdf` (966.405 bytes) y `documento-tecnico-de-perspectivas-fiscales-de-2025-y-2026.pdf` (1.297.265 bytes). Los cuatro informes al Congreso y estos dos documentos se hallaron probando los nombres que usa Liferay en `carf.gov.co/documents/d/guest/<título-en-minúsculas-con-guiones>?download=true` a partir de los títulos que lista el portal; 4 nombres de informes más antiguos (2023, 2024) dieron 404 y no se catalogan.

**URL probadas y resultado.**
- `carf.gov.co`: portada, `/documentos-tecnicos/informes-y-documentos-tecnicos`, `/seguimiento-fiscal`, `/informes-al-congreso-de-la-republica`, `/conceptos-t%C3%A9cnicos`, `/documentos-relacionados`: 200. Las listas de documentos se cargan con JavaScript y no traen los enlaces en el HTML; la API de Liferay (`/o/headless-delivery/...`) responde 403 y no se insistió. Los PDF: 200 `application/pdf` (arriba).
- `repositorio.cepal.org`: la página del handle (`hdl.handle.net/11362/46301`) devuelve 403 a curl; la API pública de DSpace da los metadatos (200) y el PDF (`.../bitstreams/98857a8e-ad37-4f1b-9d0d-2acc73172136/content`) se descargó completo. La entrada usa el handle como `url` (es el vínculo estable para una persona con navegador) y el PDF como `url_datos`.
- `openknowledge.worldbank.org`: handle `hdl.handle.net/10986/33571` y DOI `10.1596/978-1-4648-1520-1`: 200; PDF por API: 200, 2,6 MB. Licencia en los metadatos: CC BY 3.0 IGO.
- `www.dian.gov.co` y `/dian/cifras`: 200, sin enlaces a estudios económicos; cuatro rutas supuestas de «estudios económicos» dieron 404 y no se usan. `www.ciat.org`: 200.
- `www.camara.gov.co/sites/default/files/2021-10/RESPUESTA%20DEBATE%20DIAN%20PANDORA%20V201021.pdf` (la respuesta de la DIAN que cita el CARF): **410**.
- `www.minhacienda.gov.co`: 200 con redirección al desafío Radware (no se eludió).
- `publications.iadb.org`: 403, desafío Cloudflare (no se eludió).

**Recalculado desde los archivos.**
- Tabla 1: cada columna de 2019-2027 se leyó con las posiciones de las etiquetas y se sumó; diferencias con el total ≤ 0,2 (2019: 90,2 contra 90,0; 2024: 90,7 contra 90,6; 2022: 88,2 contra 88,0). Las 9 columnas del gráfico de tipos suman su total con ≤ 0,1. Los números de página de los CARF y del Banco Mundial son los del PDF (el Banco Mundial tiene además la numeración impresa del libro: tabla 3.1 en la p. 28 impresa, p. 44 del PDF).
- Cruces entre gráficos: «obligaciones financieras» = intereses + FEPC + vigencias futuras (≤ 0,1 en los 9 años); «constitucional» = SGP + pensiones + salud con diferencias de 0,1 (2019, 2024), 0,0 (2020, 2025-2027) y 0,4-0,6 (2021-2023): ver la trampa de la sección 2.1.
- Cruce con las vigencias futuras: 5,7 % × 24,9 % del PIB = 1,42 % del PIB (2027) contra 1,41 % de la diapositiva 25, y FEPC 2024 = 1,21 puntos del PIB contra «+1,2 puntos de 2019 a 2024» del informe de abril de 2025.
- Cruce con otro documento: la lámina de septiembre de 2025 (informe, p. 45) da para 2019-2025 los mismos totales (90,0; 90,1; 87,9; 88,0; 87,3; 90,6; 89,7) y para 2026 (PGN 2026) los componentes SGP 17,6, intereses 16,9, pensiones 16,9, servicios personales 10,7 y salud 10,0, con el mismo orden de series.
- Intereses de 2027: 19,8 % × 529,175 billones = 104,7 billones; el Plan Financiero da 104.727 mil millones (p. 28). Gasto total 2019 = 18,6 % del PIB (informe abril 2025: 23,2 % menos 4,6 puntos).
- Evasión: los promedios del documento se recalcularon (IVA 2005-2010: 26,4; IVA 2015-2019: 22,7; renta PJ 2007-2012: 38,9; renta PJ 2015-2019: 35,3). Las 13 etiquetas del gráfico 1 por año coinciden con las tablas 4, 5 y 6. Montos ÷ tasa = valor del punto (ej.: 8.006 / 30,2 = 265; 10.464 / 39,5 = 265).
- Versión «primaria» (tabla 3): (total − intereses) / (100 − intereses), por año, con la tabla 1.

**No reproducible o dudoso (marcado en las entradas).**
- **86,4 % del patrón 8:** no sale de la serie del CARF en ningún año (la versión primaria da 84,0-88,7 %). No se pudo abrir el MFMP 2025.
- **«~45 % de los ingresos corrientes»:** no se encontró en ninguna fuente abierta. La coincidencia con la rigidez estructural del Banco Mundial (46 % en 2000, 45 % en 2006, de gasto primario) puede ser un azar.
- Tablas 13-14 del documento del CARF (recaudo máximo si se eliminara toda la evasión: RPJ 25,8 billones, IVA 29,8 billones, 3,8 % del PIB): con la tasa de la tabla 13 y el recaudo proyectado de 2023 no reproduje esos montos por ninguna de las dos definiciones (recaudo × tasa da 28,6 y 14,2; recaudo × tasa/(1 − tasa) da 41,8 y 18,5). Usar las tasas, no esos montos.
- Cifra del 91 % del Banco Mundial rotulada 2006 pero atribuida por la nota a datos de 2003.
- Cifras del CIAT (Peláez 2022) y de la Comisión de Expertos de 2015: de segunda mano (las cita el CARF).
- El 2025 de la tabla 1 no lleva asterisco en la lámina (observado o cierre preliminar); 2026 y 2027 sí (proyección del CARF).

**Se encontró y se corrigió.** (1) La tarea decía que el CARF documentaba la evasión «con fecha 25-ago-2022»: la carátula dice 26 de agosto de 2022 y el nombre del archivo 2022-08-25; se citan ambas. (2) Que la fuente de la rigidez es el MFMP: la lámina 24 dice «Cálculos DT-CARF» y el informe 2S-2026 dice «Portal de Transparencia Económica y Anexo al Mensaje Presidencial del PGN 2027»; el MFMP aparece como fuente de las vigencias futuras (lámina 25) y de las desviaciones de gasto (lámina 23). (3) Que el 90,6 % de 2024 es estable: el informe de abril de 2025 daba 89,6 %.
