# Brecha 02 · Evidencia colombiana y costo fiscal de las medidas del catálogo de Q7

> Etiqueta «hueco-2» · 5-dic-2026 · rama contrafactuales-pnd · Insumo para `datos/medidas_escenarios.json` y `investigacion/sintesis/04-medidas-y-escenarios.md` · Descargas y cálculos: `trabajo-local/inv/hueco-2/` (fuera del repositorio) · Confianza: alta en lo leído en el texto o en datos oficiales; media en lo derivado; baja en lo marcado [?].

Convención de etiquetas: **[T]** cifra leída en el texto o en la tabla de la fuente; **[P]** cálculo propio sobre lo descargado; **[?]** sin verificar o sin leer la fuente primaria. Los números siguen la regla de `ENCARGO.md`: moneda y año en todo monto; % del PIB con el PIB corriente de `datos/colombia_historico.json` (DANE, base 2015; 2025 preliminar) [25].

## 1. Resumen

- **La evidencia colombiana existe para cuatro de las doce reformas «sin evidencia», pero es de analogía, no de la reforma misma.** Reforma laboral (MED-20): las leyes 50 de 1990 y 789 de 2002 se evaluaron, en el sentido de bajar costos de despido, y la Ley 2466 de 2025 no. Salud (MED-24): el régimen subsidiado tiene una regresión discontinua (Miller, Pinto y Vera-Hernández 2013), pero evalúa el sistema que la reforma cambia, no la reforma. Tierras (MED-28): hay un estudio de 484.000 adjudicaciones de baldíos (Faguet, Sánchez y Villaveces 2020) con efecto medido y de signo contrario donde hay latifundio. Tributaria (MED-03): hay evidencia cuasiexperimental de evasión del patrimonio (Londoño-Vélez y Ávila-Mahecha 2021) y una observación del CARF de que tres reformas tributarias de 2019-2025 no subieron el recaudo por encima de su tendencia previa. Las otras ocho (MED-04, 05, 08, 09, 16, 17, 23 y 33) siguen sin evidencia de impacto.
- **El signo de MED-20 deja de ser simétrico.** Rebajar costos de despido subió la rotación y la contratación formal (Ley 50: +6,17 % en la salida del empleo y +5,75 % en la salida del desempleo hacia el empleo formal; ≈ 10 % de la baja del desempleo 1988-1992 [1]). La Ley 789 tiene lecturas en disputa: sin efecto sobre empleo ni formalización (Gaviria 2004 [3]) frente a +6 % en la probabilidad de hallar empleo formal (Núñez 2005 [4]). Una reforma que sube el costo apunta en sentido contrario; el CARF dice que el mayor precio relativo del trabajo formal «indicaría aumentos de la NAIRU» [14].
- **Una candidata a robusta pierde fuerza.** MED-34 (seguridad urbana focalizada) recoge el experimento de Bogotá (Blattman y otros 2021 [20]) solo como riesgo de desplazamiento (T09 P5), sin su cifra: 1.919 calles asignadas al azar, patrullaje duplicado y servicios municipales; efecto directo grande solo donde coinciden ambos (−57 % de delitos reportados), pero con desplazamiento a calles vecinas y una cota de menos de 2 % de reducción total de delito en la ciudad.
- **Costos de las 16 medidas sin costo:** 8 se llenan con un rango (MED-23, 24, 25, 26, 27, 28, 29 y 32), 2 con una cota (MED-13 y 14), 2 con un dato parcial (MED-33: gasto base; MED-34: costo marginal ≈ 0) y **4 siguen sin dato** (MED-11, 15, 18 y 30). Las reformas grandes cuestan hasta 0,8 % del PIB al año (pensional 0,2-0,8; salud 0,0-0,7; laboral 0,2-0,3; descentralización 0,4-0,5) y las candidatas a robustas que no tenían costo cuestan entre 0 y 0,09 % (MED-13 ≤ 0,09; MED-27 0,06-0,08; MED-34 ≈ 0; MED-30 sin cifra). Con esas cifras la prueba de estrés H09 sí separa unas de otras por costo, y las candidatas se quedan «con razones» y no por omisión.
- **Lo que no se pudo conseguir** (sección 2): el concepto de impacto fiscal de MinHacienda de la Ley 2466, la Comisión de Expertos en Beneficios Tributarios (2021), la Comisión del Gasto (2017), Rosero-Bixby (2004), los costos de De Cero a Siempre y el texto de Albertus y Kaplan (2013).

## 2. Cómo se buscó y qué no se pudo abrir

- **La búsqueda web estaba agotada** (límite de 200 consultas por turno, compartido): no usé WebSearch ni busqué por Google, Bing u otros desde la terminal. Todo salió de URL directas: Crossref y OpenAlex **por DOI** para resúmenes y copias abiertas, la API del repositorio de la Universidad de los Andes y el catálogo de datos.gov.co (búsqueda dentro de cada repositorio), el repositorio LSE Research Online, NBER, NCBI (PMC), datos.gov.co (API Socrata de MinHacienda) y los informes del CARF y los CONPES del DNP. Cinco consultas de Crossref **por referencia bibliográfica** (no por DOI; metadatos, no buscador web) sirvieron para hallar el DOI de Kugler (1999), Faguet y otros (2020), Rocha y Soares (2010), Blattman y otros (2021) y Londoño-Vélez y otros sobre Ser Pilo Paga.
- **No abrieron** (HTTP 403 o desafío anti-bot, sin eludirlo): SAGE y SSRN (Albertus y Kaplan), ScienceDirect (versión publicada de Faguet y otros y su corrección de 2022), openICPSR, el IDB (Hincapié 2016) y el DOI de BanRep de Morales y Medina (2016). La página de la AEA solo dio el resumen de Miller y otros (se leyó la copia de autor en PMC). MinHacienda (www.minhacienda.gov.co) tiene un desafío anti-bot según F02; no lo intenté.
- **Sin leer, por eso quedan como pendiente** (sección 8): Kugler (1999) en *International Tax and Public Finance* (de pago; leí el mismo trabajo en su versión de 2004, que es el capítulo del libro de Heckman y Pagés), el texto completo de Albertus y Kaplan (solo resumen), Rocha y Soares (solo resumen), Londoño-Vélez y Ávila-Mahecha (solo resumen), la corrección de 2022 a Faguet y otros, y Camacho y Conover (solo resumen).

## 3. Hallazgos de evidencia por medida

### 3.1 Laboral: MED-20 (y su pareja MED-18)

**Lo que dice el catálogo.** MED-20 «Sin evaluación»; sentido tomado de Kugler y Kugler (2009), pero «las fichas no traen ese costo efectivo».

**Lo que hay.**

| Estudio | Reforma y diseño | Resultado | Cifra y unidad |
|---|---|---|---|
| Kugler (2004), capítulo en Heckman y Pagés (eds.), *Law and Employment*, pp. 183-228; NBER WP 10215 [1] | **Ley 50 de 1990.** Bajó las cesantías pagadas al despedir (de un mes por año sobre el último salario a un depósito anual en fondo). Diferencias en diferencias: trabajadores formales (cubiertos) frente a informales, encuestas de hogares de junio; modelos de riesgo con n = 55.683 | Los formales salen del empleo más rápido y salen del desempleo hacia empleos formales más rápido; más rotación entre jóvenes, más educados y firmas grandes | Riesgo de salir del empleo: **+6,17 %**; riesgo de salir del desempleo: **+5,75 %**; hacia empleo formal permanente: +6,1 %. Efecto neto sobre el desempleo: **0,15 puntos** de una baja de 1,6 (1988-1992) o 1,8 (1988-1996): **≈ 10 %** [T] |
| Kugler (1999), *Int. Tax and Public Finance* 6(3): 389-410 [2] | Mismo diseño, versión publicada | [?] No leída | — |
| Gaviria (2004), Documentos CEDE 45 [3] | **Ley 789 de 2002** (jornada diurna más larga, menos recargos dominicales y festivos, menos indemnización para antigüedad de 10 años o más, contrato de aprendizaje). Encuestas de hogares más una encuesta propia a empresas | La rebaja del costo esperado de despido fue de **1,2 %** del salario mensual (salarios de hasta 10 SMMLV) y **2,8 %** (más de 10 SMMLV), cotas superiores; «equivalente» al alza de 2 puntos en la cotización pensional de la Ley 797 de 2003, que va gradual. Sin efecto sustancial en generación de empleo ni en formalización; «claramente inconsistente» con los 200.000 empleos por año citados en el Congreso. Efecto claro en contratos de aprendizaje (30.128 en 2002 a 56.847 en 2003, +89 %) y probable en el subempleo por horas [T] | pp. 6-8 y 27-28 |
| Núñez (2005), Documentos CEDE 2005-43 [4] | Ley 789; análisis de supervivencia con diferencias en diferencias | La duración del desempleo cae; la probabilidad de hallar empleo en el sector formal sube **cerca de 6 %** por la reforma [T, resumen] | — |

**Lectura (hechos y disputa).** Los dos estudios de la Ley 789 miden el mismo año y llegan a lugares distintos (cero frente a +6 %); el catálogo debe presentar las dos lecturas y no escoger. Las dos reformas medidas **bajan** el costo de despedir. La Ley 2466 de 2025 sube costos (recargos y estabilidad). No hay evaluación de la Ley 2466; lo que existe son estimaciones fiscales y una advertencia del CARF.

**Costo efectivo de la Ley 2466** (el hueco del catálogo). El CARF cuenta solo los efectos directos sobre las erogaciones del GNC: **0,2 % del PIB en 2026** (pp. 31 y 39 del informe de abril de 2026) y **0,3 % del PIB en 2027** (p. 56) [14, T]. Añade que «esta reforma también podría tener efectos indirectos en el mercado laboral, el margen de utilidades de las empresas y el crecimiento económico» y que el mayor precio relativo del trabajo formal, explicado «por algunas disposiciones de la reforma laboral y las decisiones de aumento del salario mínimo, indicaría aumentos de la NAIRU» (p. 20). Esos efectos no están cuantificados. La estimación de MinHacienda (art. 7 de la Ley 819 de 2003) no se pudo abrir.

**Qué cambia para el modelo.**
- MED-20 pasa de «sin evidencia» a **evidencia por analogía, peldaño 3, con signo**: si el costo esperado de despedir sube 1-3 puntos del salario mensual, la probabilidad de hallar empleo formal baja entre 0 y 6 % (cota alta: la Ley 789 de Núñez y la Ley 50 de Kugler, 5,75-6,17 %; cota baja: Gaviria). Es una inversión de signo, supuesto que debe quedar escrito: las respuestas a subir y a bajar costos no tienen por qué ser simétricas. [P]
- Los recargos nocturno y dominical entran por el costo no salarial, no por el despido. Esa parte sigue en Kugler y Kugler (2009), -0,16 / -0,27 / -0,50 % de empleo formal por punto de cotización (ya en MED-18), con la advertencia de que Bernal y otros (2017) encuentran «un cuarto» de ese efecto.
- Costo fiscal directo central para MED-20: 0,2-0,3 % del PIB (hoy el catálogo dice 0,0). [P]

**MED-18 (rebaja de aportes), costo.** Sigue **sin dato verificado**. Contexto: la exoneración de 2012 (SENA 2 %, ICBF 3 %, salud 8,5 %: 13,5 puntos para salarios de menos de 10 SMMLV) se compensó con el CREE de 9 % sobre utilidades desde 2013 [23]; el proyecto de Ley de Financiamiento de 2026 (PL 004/2026) propone **bajar** de 10 a 3 SMMLV el umbral de la exoneración [15], es decir, deshacer parte de MED-18. Para dar escala: los presupuestos totales de las entidades que perdieron esa renta fueron SENA COP 6,27 billones de 2025 (0,34 % del PIB) e ICBF COP 10,76 billones (0,58 %) [16]; no son el costo de la exoneración.

### 3.2 Salud: MED-24

**Lo que dice el catálogo.** «Sin evaluación en Colombia»; Costa Rica «8 %, resumen, no verificado».

**Lo que hay.**
- **Miller, Pinto y Vera-Hernández (2013), AEJ: Applied 5(4): 61-91 [5].** Regresión discontinua difusa sobre el puntaje del Sisbén simulado, con umbral propio de cada municipio (promedios de 45,03 en la ECV de 2003 y de 45,83 en la encuesta DHS de 2005), ancho de banda de ±2 puntos, solo urbano. Resultados del 2SLS por afiliación al régimen subsidiado [T, tablas 3 y 4]:

| Resultado | Efecto (error estándar) | Media de los no afiliados | Significancia |
|---|---|---|---|
| Gasto de bolsillo en hospitalización (COP, ECV 2003) | −58.870 (33.263) | 11.360 | 10 % |
| Variabilidad del gasto en hospitalización | −67.499 (32.906) | 26.338 | 5 % |
| Visita médica preventiva (probabilidad) | +0,29 (0,11) | 0,39 | 1 % (aumento de 75 %) |
| Controles de crecimiento y desarrollo (por año) | +1,50 (0,69) | 1,00 | 5 % |
| Días perdidos por enfermedad del niño (último mes) | −1,40 (0,65) | 0,65 | 5 % |
| Peso al nacer (kg) | +0,26 (0,29) | 3,25 | no significativo |

  Los autores advierten que pocas estimaciones son significativas por debajo de 10 % y que deben leerse como cotas inferiores; la ganancia en salud es sugerente, no definitiva. No hay efectos significativos en el gasto en educación, en alimentos ni en el gasto total del hogar. Evalúa el **aseguramiento subsidiado de la Ley 100**, que la reforma de 2023-2025 reorganiza (EPS a gestoras, redes integradas); **no evalúa** esa reorganización.
- **Rocha y Soares (2010), Health Economics 19(S1): 126-158 [7]** (peldaño 3, Brasil). El Programa de Salud de la Familia redujo la mortalidad en toda la distribución de edades, sobre todo en las menores, y más en las regiones pobres; además subió la oferta laboral de adultos, bajó la fecundidad y subió la matrícula en los municipios pobres. «Muy costo-efectivo» según los autores [T, resumen; magnitudes sin leer]. Es la analogía de la parte de **atención primaria** de MED-24.
- **Camacho y Conover (2011), AEJ: Economic Policy 3(2): 41-65 [6].** Documenta manipulación del puntaje del Sisbén: un salto en la densidad justo en el umbral de elegibilidad cuando se liberó el algoritmo a los funcionarios locales, y entrevistas con estrategia electoral. Importa por **focalización**: Miller y otros usan puntajes simulados precisamente para esquivar ese problema; también toca a MED-21 y MED-22.

**Costo fiscal de la reforma** (el catálogo dice «sin dato»). El CARF (septiembre de 2025, pp. 8 y 57-58) [13, T]: sin reforma, el aporte de la Nación a salud sube 1,3 puntos del PIB entre 2026 y 2036 (de 2,4 a 3,7 %); con reforma, 1,5 puntos y un salto de nivel de 0,5 puntos en 2026; la presión adicional promedio es **0,6 % del PIB por año** frente al esquema vigente y 0,7 frente al escenario oficial. El aval fiscal de MinHacienda, según el CARF, da superávit promedio de 0,2 % del PIB en 2026-2036 con los «impuestos saludables», con usos que crecen 1,4 puntos del PIB. Las dos lecturas están en disputa y se anotan las dos.

**Qué cambia.** MED-24 pasa de «sin evidencia» a **evidencia parcial**: (a) ampliar aseguramiento subsidiado a pobres, peldaño 2, con efecto medido en uso preventivo y riesgo financiero; (b) atención primaria, peldaño 3 (Brasil, y Costa Rica sin verificar); (c) el **cambio de aseguramiento** (quién administra el riesgo y los pagos) sigue sin ninguna evidencia. Conviene partir MED-24 en dos filas (APS y reorganización del aseguramiento) y dejar el intervalo simétrico para la segunda.

### 3.3 Tierras: MED-28

**Lo que dice el catálogo.** «Sin efecto medido sobre ingreso o producción»; Albertus y Kaplan solo en resumen (F06).

**Lo que hay.**
- **Faguet, Sánchez y Villaveces (2020), *World Development* 136: 105036 [9]** (leí la versión aceptada de diciembre de 2019). Datos: 484.000 adjudicaciones de tierras públicas (baldíos) de 1960 a 2010 cruzadas con más de 800 municipios (23 millones de hectáreas desde 1901). Para esquivar la endogeneidad construyen una «distribución potencial de tierra» tipo Bartik. Resultados [T]:

| Variable | Efecto de +1 unidad logarítmica de hectáreas distribuidas por habitante | Efecto de +1 desviación estándar |
|---|---|---|
| Gini de tamaños de predio | −0,012 puntos | −0,021 (21 % de su desviación; 3 % de su media) |
| Tamaño medio del predio | positivo | +0,22 unidades logarítmicas (+1,25 ha) |
| NBI (necesidades básicas insatisfechas) | **−1,9 a −2,9 puntos** (Tabla 4, cuatro especificaciones: −2,876, −2,385, −1,889, −1,954) | hasta −3,7 puntos (6 % de la media); −2,5 con todos los controles |

  El latifundio (predios de 500 ha o más en 1960) revierte buena parte: con todos los controles, un desvío estándar del término de interacción **devuelve 1,9 puntos de NBI**, es decir, anula tres cuartas partes del beneficio (66-79 % según la especificación); sobre el tamaño medio del predio revierte 89 %. Por deciles de latifundio, el contraefecto anula 40 % del beneficio en el 7.º, 62 % en el 8.º, **100 % en el 9.º y 161 % en el 10.º** (más que el beneficio y de signo contrario): en el 10.º, repartir más tierra empeora el desarrollo local. El canal es político y fiscal: la distribución sube participación, competencia electoral y servicios, pero los terratenientes los desvían con relaciones clientelares. Los autores distinguen entre reforma que redistribuye predios privados y distribución de tierra pública, y dicen que Colombia es «sobre todo» lo segundo.
- **Albertus y Kaplan (2013), *J. of Conflict Resolution* 57(2): 198-231 [8]** (solo resumen). Municipal 1988-2000: los grandes propietarios frenaron la reforma de gran escala; esta solo se aplicó donde había amenaza de violencia seria y élites en juego, y en esas áreas redujo la actividad guerrillera. Sin coeficientes.
- **Crowther y Klymak (2022) [10]**, tal como lo transcribe F13 (no lo abrí): hogares restituidos con +26-27 % de pertenencia a asociaciones, +9 % de solicitud de crédito y +15,2 % de venta de cosechas; el estudio mide integración social y de mercado de corto plazo, no productividad ni ingreso.

**Qué cambia.** MED-28 deja de ser «intervalo ancho y simétrico»: la evidencia indica un efecto **heterogéneo y de signo condicionado a la concentración local** (positivo en municipios sin latifundio; nulo o negativo con latifundio alto), a favor de un diseño que mira la concentración inicial de cada municipio. **Límite de validez externa:** la reforma de 2022-2026 compra predios privados y adjudica tierra; la evidencia de Faguet y otros es de baldíos. Se clasifica peldaño 3 (analogía), no 2. La corrección de 2022 (*World Development* 154: 105886) no se pudo leer [?].

**Costo fiscal de la reforma** (el catálogo dice «sin dato agregado»). Apropiación vigente de la Agencia Nacional de Tierras (ANT) más la Unidad de Restitución (URT) [16, P]: 0,04-0,05 % del PIB en 2019-2022; 0,14 % en 2023; **0,27 % en 2024** (ANT COP 4,21 billones); 0,12 % en 2025. Incluye funcionamiento y toda la inversión de las entidades; no solo compra de predios.

### 3.4 Tributaria: MED-03, MED-04 y MED-05

- **Londoño-Vélez y Ávila-Mahecha (2021), AER: Insights 3(2): 131-148 [11]** (solo resumen). Con datos administrativos, un programa de revelación voluntaria de riqueza oculta y la amenaza de detección que trajo la filtración de los Papeles de Panamá: **dos quintos del 0,01 % más rico evaden** el impuesto al patrimonio, y esos evasores ocultan **un tercio de su riqueza en el exterior**; más fiscalización sube cumplimiento, recaudo y progresividad. Cuasiexperimental, peldaño 2. No leí la magnitud del efecto de la fiscalización en el recaudo: el valor que usa el modelo no puede salir del resumen. Sirve para H03 y H07: el recaudo retenido depende de la fiscalización, no solo de la tarifa.
- **CARF (abril de 2026), p. 23 [14, T].** De 2019 a 2025 se aprobaron **tres reformas tributarias** y los ingresos crecieron 9,9 % anual compuesto frente a 13,6 % del gasto de funcionamiento; los ingresos tributarios «se ubican en línea con la tendencia calculada a partir de su dinámica hasta 2019, en vez de presentar incrementos sostenidos, en forma de escalera» y esto «es objeto de investigación a futuro». Observación del organismo, no estimación causal (peldaño 3-4). Refuerza que la meta de la Ley 2277 (≈ 1,25 % del PIB) es un **techo estático**, no un recaudo retenido.
- **MED-04 (gastos tributarios) y MED-05 (estabilidad):** no encontré evidencia nueva. El informe de la Comisión de Expertos en Beneficios Tributarios (2021) está en el sitio de MinHacienda, que no abre. Los informes del CARF de 2025-2026 no estiman el recaudo de eliminar beneficios. Siguen «sin evidencia de impacto».

### 3.5 Pensional: MED-23

Sin evaluación de efecto (hay una ley que depende de la Corte Constitucional). Lo que sí hay es el **costo**, según el CARF [12, 13, 14]: pilar solidario ≈ 2,8 millones de personas con una renta de COP 198.698 de 2023 al mes, **0,3 % del PIB al año**; pilar semicontributivo **0,2 % del PIB al año hasta 2035**, creciendo a 0,8 % en 2070, con valor presente neto de 35,6 % del PIB; pilar contributivo **0,3 % del PIB al año** según cuentas generacionales aún sin reglamentar; valor presente de contributivo más semicontributivo cercano a **100 % del PIB a 2100** (abril de 2025, pp. 63-64). En septiembre de 2025 (p. 54): **0,4 puntos del PIB en promedio anual** en 2027-2036; en abril de 2026 (pp. 39 y 56): **0,2 % del PIB**, solo el semicontributivo.

### 3.6 Las que no cambian: MED-08, 09, 16, 17 y 33

- **MED-16 (catastro):** el costo central de 0,06 % del PIB al año es del mismo orden que el presupuesto observado del IGAC: **0,039, 0,040 y 0,034 % del PIB en 2023, 2024 y 2025** [16, P]. Se mantiene «sin evidencia de impacto».
- **MED-17 (descentralización):** el costo de 0,4-0,5 % del PIB pasa de «lectura de gráfica» a texto: el CARF dice que si la ley de competencias no traslada gasto, el impacto adicional «podría ser de hasta **0,5 pp del PIB en promedio por año entre 2027 y 2036**» (septiembre de 2025, p. 54; SGP: 2,1 puntos de presión en 2036) [13, T].
- **MED-08 (rigidez):** el CARF mantiene 87,9 % de partidas rígidas en el PGN de 2026, que subirían a 92,7 % en 2036 sin reformas (septiembre de 2025, pp. 8 y 45) [13, T]: consistente con 93,7 % del catálogo, que usa otra definición.
- **MED-09 y MED-33:** nada nuevo sobre efecto. Para MED-33 hay base de gasto (sección 5).

## 4. Hallazgo adverso a una candidata a robusta: MED-34

`datos/medidas_escenarios.json` sostiene MED-34 con Medellín (Cerdá y otros 2012) y la veda de armas, y deja como riesgo «desplazamiento del delito; validez externa». T09 conoce el experimento de Bogotá («efectos directos modestos, con desplazamiento»; T09 P5 [23] y línea 165), pero a nivel de resumen y sin cifras; el catálogo no lo usa como evidencia. Con el texto completo:

- **Blattman, Green, Ortega y Tobón (2021), *JEEA* 19(4): 2022-2051 [20]** (NBER WP 23941, leído completo). En 2016 Bogotá asignó al azar **1.919 calles** a ocho meses de patrullaje duplicado, más servicios municipales, ambos o ninguno. Resultados [T]: solos, ninguno de los dos reduce el delito con significancia; **en las calles con ambos, el delito reportado cae 57 %** (p = 0,010 en la interacción de −0,53); pero hay **desplazamiento a calles dentro de 250 m**, sobre todo de delitos contra la propiedad (+1.384, 5 % del total, significativo al 10 %), mientras que los violentos bajan 369 (3 %) y homicidios y delitos sexuales 86 (7 %, no significativo). El resumen publicado concluye que no hubo reducciones «sustantivas ni estadísticamente significativas» de delito y que se descarta una reducción total mayor de 2 %.
- **Costo:** la ciudad reasignó recursos existentes, sin aumentar presupuesto ni personal; los autores anotan costos no medidos de coordinación y oportunidad. Costo marginal ≈ 0.
- **Qué cambia:** MED-34 reúne dos intervenciones con evidencia opuesta: **urbanismo social y veda de armas** (cuasiexperimental local, efecto medido) y **patrullaje intensivo focalizado** (experimento, efecto agregado nulo con desplazamiento). La clasificación «robusta candidata» debe dejar la segunda fuera o separarla en otra fila; de las nueve candidatas, MED-34 baja a «con condiciones».

## 5. Costo fiscal de las 16 medidas sin costo

Cifras en **% del PIB por año** (positivo = costo neto). «n/d» = sin dato. Tipo: **O** dato oficial, **A** estimación académica, **D** derivado por mí sobre un dato oficial, **C** cota (no es el costo de la medida).

| MED | Bajo | Central | Alto | Año | Fuente y cómo sale | Tipo |
|---|---|---|---|---|---|---|
| 11 Estructuración previa | n/d | n/d | n/d | — | Sin costo de preinversión en lo consultado (DNP, ANI, FDN no localizados). Hay ahorro de sobrecosto (12,3 % de valor final sobre adjudicado en SECOP II, ya en el catálogo) | — |
| 13 Auditorías aleatorias | n/d | n/d | **0,09** | 2025 | Cota: toda la Contraloría General, COP 1,62 billones de 2025 = 0,087 % del PIB (2019-2025: 0,058-0,098) [16]. El costo marginal de auditar al azar es una fracción no medida. Olken (2007): beneficios netos por encima de 150 % del costo de auditar, Indonesia [21] | C |
| 14 Mérito directivo | n/d | n/d | **0,008** | 2025 | Cota: toda la CNSC, COP 144 mil millones de 2025 = 0,0078 % del PIB (2019-2025: 0,008-0,010) [16]. El pago más alto de los directivos concursados (Chile +33 %) no tiene dato colombiano | C |
| 15 Capacidad local | n/d | n/d | n/d | — | Sin costo por agencia; el presupuesto del DNP (0,036 % del PIB en 2025) no sirve de proxy | — |
| 18 Rebaja de aportes | n/d | n/d | n/d | — | Sin dato verificado (ver 3.1); el costo de 2012 se compensó con el CREE | — |
| 23 Pensional | **0,2** | **0,4** | **0,8** | 2025-2036 | CARF: abril 2026 p. 39 (0,2, semicontributivo); septiembre 2025 p. 54 (0,4 promedio anual 2027-2036); abril 2025 pp. 63-64 (0,3 solidario + 0,2 semicontributivo + 0,3 contributivo = 0,8) [12-14] | O |
| 24 Salud | **0,0** | **0,6** | **0,7** | 2026-2036 | CARF septiembre 2025 pp. 8 y 57-58: 0,6 sobre el esquema vigente, 0,7 sobre el escenario oficial; aval fiscal de MinHacienda: superávit medio de 0,2 con impuestos saludables [13] | O |
| 25 Primera infancia | **0,33** | **0,37** | **0,44** | 2019-2025 | Apropiación vigente a diciembre de la línea de primera infancia del ICBF (COP 4,30 billones en 2019; 6,20 billones en 2025 = 0,334 %) sobre PIB corriente [16, P]. Es el gasto del programa existente, no el costo incremental de una «transición de calidad» | D |
| 26 Jornada completa | **0,06** | **0,10** | **0,12** | 2015 (por 9 años) | CONPES 3831 (3-jun-2015) [18]: infraestructura de la meta a 2018 (30.680 aulas) COP 4,5 billones de 2015 (0,56 % del PIB 2015); déficit actual de 51.134 aulas COP 7,19 billones (0,89 %) y con 0 % de deserción de 59.868 aulas COP 8,52 billones (1,06 %), según la mezcla de ampliación y obra nueva (70/30 a 50/50); repartido en nueve años (a 2023). **Solo inversión**: docentes y alimentación sin dato | A, D |
| 27 Educación superior | **0,06** | **0,07** | **0,08** | 2018 | Ser Pilo Paga [19]: costo directo del gobierno por beneficiario (matrícula y manutención, descontado a 3 %) de COP 58,1 millones (corte de puntaje) a 76,1 millones (corte de riqueza), y unos 10.000 beneficiarios por cohorte (40.000 en 2014-2018): COP 0,58-0,76 billones por cohorte, sobre el PIB de 2018. Supone que el costo de cada cohorte se incurre en el gasto anual de estado estable | D |
| 28 Reforma agraria | **0,05** | **0,12** | **0,27** | 2019-2025 | ANT más URT, apropiación vigente [16, P]: 0,05 (promedio 2019-2022), 0,12 (2025), 0,27 (2024) | D |
| 29 Llegada integral | **0,34** | **0,94** | n/d | 2017-2031 | CONPES 3932 (2018) [17]: Plan Marco de Implementación, COP 129,5 billones de 2016 en 15 años (14 % del PIB de 2017), de los cuales 46,7 del PGN (36 %), 47,7 del SGP, 18,1 de regalías y 11,6 de cooperación: bajo = solo PGN (0,34 %), central = todas las fuentes (0,94 %). Es el costo del Acuerdo, un techo de referencia para MED-29 y no su costo propio. Los 170 municipios PDET concentran ≈ 72 % del punto 1 | O, D |
| 30 Desminado | n/d | n/d | n/d | — | La línea de Presidencia (acción integral contra minas) fue de COP 2,3-8,3 mil millones por año en 2019-2025 (0,0001-0,0004 % del PIB), pero la operación está en otras entidades y en cooperación. Prem, Purroy y Vargas (2022) usan COP 66.700 por m² (≈ USD 18, Mutual-Co 2021) y obtienen una relación beneficio-costo de 7,1 [22]; el valor por m² parece alto y no lo verifiqué en la fuente primaria [?] | — |
| 32 Sustitución de cultivos | **0,08** | **0,10** | n/d | 2017 | Derivado del techo de COP 36 millones por familia para 99.097 familias (ya en el catálogo): COP 3,57 billones de 2017 = 0,39 % del PIB de 2017 en total; repartido en cinco o cuatro años da 0,08 o 0,10 al año. Las familias no se verificaron | D |
| 33 Justicia | n/d | n/d | n/d | 2025 | **Gasto base**, no costo de la medida: Fiscalía 0,354 %, Medicina Legal 0,026 % y Rama Judicial 0,577 % = **0,957 % del PIB** (2019: 0,806) [16, P]. Aritmética de sensibilidad: cada +10 % real de ese gasto cuesta 0,10 % del PIB | D |
| 34 Seguridad urbana | **0,0** | n/d | n/d | 2016 | Bogotá reasignó recursos sin aumentar presupuesto [20] (patrullaje y servicios). Urbanismo social: sin costo en Cerdá y otros | A |

**Notas de método para la tabla** [P]:
- Fuente presupuestal: «Información de Gastos del PGN» (MinHacienda, datos.gov.co, conjunto `5phs-yqfw`, 2019-2026, mensual): suma de la apropiación vigente a diciembre, vigencia actual, por entidad y línea de gasto. El conjunto entidad por entidad `xjxk-qhsc` da los mismos valores de 2026. Es la apropiación, no la ejecución.
- «Primera infancia» es la línea del ICBF cuyo nombre contiene esa expresión (cambió de nombre en 2019-2026).
- Los PIB corrientes usados (miles de millones de COP): 2015 804.692; 2017 920.471; 2018 987.791; 2025 1.852.670 (preliminar) [25].

## 6. El efecto farol: qué cambia para el orden de Q7

**Lo que se sabía.** Las nueve candidatas a robustas son medidas pequeñas con experimento; las reformas grandes entran como intervalo simétrico alrededor de cero y, por construcción, no pasan la regla del 80 %. Cuatro de las nueve (MED-13, 27, 30 y 34) no tenían costo y por eso nunca subían el riesgo de default en la prueba de estrés H09.

**Lo que muestran las cifras de arriba.**

| Grupo | Medida | Costo, % del PIB al año | Evidencia de efecto tras esta brecha |
|---|---|---|---|
| Candidatas | MED-01, 12, 31 | ≈ 0 | sin cambio |
| | MED-13 | ≤ 0,09 (cota) | sin cambio |
| | MED-27 | 0,06-0,08 | sin cambio; además JPE 2026: +18 puntos logarítmicos de ingreso a nueve años; MVPF de 1,0 a 3,2 [19] |
| | MED-30 | sin cifra; línea oficial mínima | sin cambio |
| | MED-34 | ≈ 0 | **debilitada** por el experimento de Bogotá |
| | MED-02 | ingreso de 0,2-1,1 | sin cambio |
| | MED-21 | 0,24-1,8 | sin cambio |
| Reformas | MED-23 | 0,2-0,8 | sin efecto; con costo |
| | MED-24 | 0,0-0,7 | evidencia parcial (aseguramiento, APS) |
| | MED-17 | 0,4-0,5 | sin efecto; costo en texto |
| | MED-20 | 0,2-0,3 | evidencia por analogía, con signo |
| | MED-28 | 0,05-0,27 | evidencia por analogía, con signo condicionado |

1. **Las candidatas sin costo se quedan con razones.** Tres de las cuatro cuestan menos de 0,1 % del PIB al año y la cuarta (MED-30) no tiene cifra pero su línea presupuestal visible es casi nula: no moverán el default en H09, y ahora se puede decir por qué. La excepción es MED-21, que ya tenía costo (hasta 1,8 %).
2. **MED-27 deja de ser «costo permanente que exige fuente»** en H09: 0,06-0,08 % del PIB es una décima parte o menos del costo central de MED-23 (0,4) y MED-24 (0,6).
3. **La prueba H09 sí discrimina** entre las reformas: MED-23 suma 0,2-0,8 y MED-24 hasta 0,7 puntos al año sobre un gasto que ya es 88-92 % inflexible, y MED-17 hasta 0,5.
4. **Las reformas no pasan la regla del 80 % por construcción, no por mérito.** Con la evidencia nueva, tres (MED-20, 24, 28) merecen un intervalo **asimétrico y marcado como peldaño 3**, y MED-03 un sesgo a la baja solo en el recaudo retenido frente al techo estático, sin magnitud; las otras ocho (MED-04, 05, 08, 09, 16, 17, 23, 33) siguen simétricas. Ninguna sube a peldaño 2. Un orden de Q7 debe publicarse con y sin esas asimetrías y decir cuánto cambia.
5. **MED-20 y MED-18 se contrarrestan** (H11 y H16): las dos medidas bajan o suben el mismo costo laboral; ahora las dos tienen ancla colombiana con signo contrario (Kugler y Kugler 2009 para aportes; Ley 50/789 para despido).

## 7. Qué corrige o completa

| Archivo | Dónde | Cambio propuesto (no lo hice: solo escribo esta nota) |
|---|---|---|
| `datos/medidas_escenarios.json` | MED-20 `evidencia` y `costo_fiscal_pib` | Cambiar «sin evaluación» por las leyes 50 y 789 con sus cifras (secciones 3.1); `sin_evidencia_de_impacto` sigue en true para la Ley 2466 misma, pero la etiqueta pasa a «analogía, peldaño 3, con signo»; costo central 0,2-0,3 en lugar de 0,0 |
| | MED-23, MED-24 `costo_fiscal_pib` | Valores de la sección 5; MED-24 `evidencia`: separar APS y aseguramiento (3.2) |
| | MED-28 `evidencia` y `costo_fiscal_pib` | Faguet y otros (2020) y Crowther y Klymak (2022); costo 0,05-0,12-0,27 |
| | MED-03 `evidencia` | Añadir Londoño-Vélez y Ávila-Mahecha (2021) y la observación del CARF (abril de 2026, p. 23) |
| | MED-34 `evidencia`, `clase_de_hipotesis` | Añadir Blattman y otros (2021); separar el patrullaje focalizado; revisar la clase `robusta_candidata` |
| | MED-13, 14, 25, 26, 27, 29, 32, 33 `costo_fiscal_pib` | Valores de la sección 5 (las cotas con su etiqueta «cota») |
| | MED-16, MED-17 `costo_fiscal_pib.nota` | Cruce con el IGAC (0,034-0,040 %) y texto del CARF (0,5 pp) |
| `investigacion/sintesis/04-medidas-y-escenarios.md` | §3.5 y §3.6 («Costos»), tabla de §3 y H09, H11, H16 | La lista de medidas sin costo pasa de 16 a 4 sin dato (MED-11, 15, 18, 30) y 2 con dato parcial (MED-33, MED-34); las candidatas ahora tienen cota; MED-20 con signo |
| `investigacion/temas/T09-confianza-y-cooperacion.md` | línea 165 (Bogotá, 1.919 calles) | «Una síntesis secundaria habló de una baja de 5 % de homicidios y violaciones (sin verificar)»: el texto da −7 % (86 delitos, no significativo) y −3 % de delitos violentos (369); y sí da magnitudes |
| `investigacion/fuentes/F06-tierra-y-campo.md` | «Qué falta» y catálogo F06 | Faguet, Sánchez y Villaveces (2020) no está catalogado; la copia abierta del manuscrito está en LSE Research Online (id 105046) |
| `investigacion/fuentes/F14-paquetes-de-replicacion.md` | Ficha de Miller y otros | El umbral que «hay que confirmar»: puntaje simulado del Sisbén, umbral por municipio (promedio 45,03 y 45,83), ancho de ±2 |
| `investigacion/temas/T10-medidas-que-funcionaron.md`, P7 | Costa Rica «no verificado» | Se añade Rocha y Soares (2010), Brasil; Costa Rica sigue sin verificar |

## 8. Lo que sigue sin dato

1. Concepto de impacto fiscal de MinHacienda (art. 7 de la Ley 819) de la Ley 2466 y estimaciones de Fedesarrollo o del Banco de la República sobre su costo laboral privado (no abrió MinHacienda; la búsqueda web estaba agotada).
2. Comisión de Expertos en Beneficios Tributarios (2021) y Comisión del Gasto (2017).
3. Costo de la exoneración de aportes de 2012 en % del PIB (MED-18) y su equivalente en el PL 004/2026.
4. Rosero-Bixby (2004) y la magnitud de Rocha y Soares (2010).
5. Texto completo y coeficientes de Albertus y Kaplan (2013), y el efecto de fiscalización sobre el recaudo en Londoño-Vélez y Ávila-Mahecha (2021).
6. Costo agregado del desminado (MED-30), de la preinversión (MED-11) y de la asistencia técnica municipal (MED-15).
7. Costo incremental de la primera infancia integral y del costo recurrente (docentes, alimentación) de la jornada completa.
8. Corrección de 2022 a Faguet y otros, y la versión publicada de 2020 (la leída es el manuscrito aceptado).

## Fuentes

1. Kugler, A. (2004). «The Effect of Job Security Regulations on Labor Market Flexibility: Evidence from the Colombian Labor Market Reform». NBER Working Paper 10215 (enero de 2004); capítulo 3 en Heckman, J. y Pagés, C. (eds.), *Law and Employment: Lessons from Latin America and the Caribbean*, University of Chicago Press y NBER, pp. 183-228. https://www.nber.org/system/files/working_papers/w10215/w10215.pdf y https://www.nber.org/system/files/chapters/c10070/c10070.pdf
2. Kugler, A. (1999). «The Impact of Firing Costs on Turnover and Unemployment: Evidence from the Colombian Labour Market Reform». *International Tax and Public Finance* 6(3): 389-410. doi:10.1023/A:1008711819429. [No leída.]
3. Gaviria, A. (2004). «Ley 789 de 2002: ¿funcionó o no?». Documentos CEDE n.º 45, noviembre de 2004, Universidad de los Andes. https://hdl.handle.net/1992/7901
4. Núñez, J. (2005). «Éxitos y fracasos de la reforma laboral en Colombia». Documentos CEDE n.º 2005-43, julio de 2005. https://hdl.handle.net/1992/7945
5. Miller, G., Pinto, D. y Vera-Hernández, M. (2013). «Risk Protection, Service Use, and Health Outcomes under Colombia's Health Insurance Program for the Poor». *AEJ: Applied Economics* 5(4): 61-91. doi:10.1257/app.5.4.61. Copia de autor: https://pmc.ncbi.nlm.nih.gov/articles/PMC4208673/
6. Camacho, A. y Conover, E. (2011). «Manipulation of Social Program Eligibility». *AEJ: Economic Policy* 3(2): 41-65. doi:10.1257/pol.3.2.41. [Resumen.]
7. Rocha, R. y Soares, R. R. (2010). «Evaluating the impact of community-based health interventions: evidence from Brazil's Family Health Program». *Health Economics* 19(S1): 126-158. doi:10.1002/hec.1607. [Resumen.]
8. Albertus, M. y Kaplan, O. (2013). «Land Reform as a Counterinsurgency Policy: Evidence from Colombia». *Journal of Conflict Resolution* 57(2): 198-231. doi:10.1177/0022002712446130. [Resumen.]
9. Faguet, J.-P., Sánchez, F. y Villaveces, M.-J. (2020). «The perversion of public land distribution by landed elites: Power, inequality and development in Colombia». *World Development* 136: 105036. doi:10.1016/j.worlddev.2020.105036. Manuscrito aceptado: https://researchonline.lse.ac.uk/id/eprint/105046/1/Perversion_of_Land_Distribution_by_Landed_Elites.pdf. Corrección: *World Development* 154: 105886 (2022), doi:10.1016/j.worlddev.2022.105886 [no leída].
10. Crowther, N. y Klymak, M. (2022). «Returning to a land of opportunity? Effects of land restitution in Colombia». CSAE WPS/2022/13, Universidad de Oxford. https://ora.ox.ac.uk/objects/uuid:882c5d50-9425-4e8a-9bc6-458302697e7f [citado a través de `datos/catalogo/F13.json`].
11. Londoño-Vélez, J. y Ávila-Mahecha, J. (2021). «Enforcing Wealth Taxes in the Developing World: Quasi-Experimental Evidence from Colombia». *AER: Insights* 3(2): 131-148. doi:10.1257/aeri.20200319. [Resumen.]
12. Comité Autónomo de la Regla Fiscal (CARF) (abril de 2025). *Informe al Congreso de la República*, pp. 63-64. https://www.carf.gov.co/documents/d/guest/informe-al-congreso-2025-abril?download=true
13. CARF (septiembre de 2025). *Informe al Congreso de la República*, pp. 8, 45, 54 y 57-58 (Recuadro 2). https://www.carf.gov.co/documents/d/guest/informe-al-congreso-septiembre-2025?download=true
14. CARF (abril de 2026). *Informe al Congreso de la República*, pp. 8, 20, 23, 31, 39 y 56. https://www.carf.gov.co/documents/d/guest/informe-al-congreso-abril-2026?download=true
15. CARF (segundo semestre de 2026). *Informe al Congreso de la República*, p. 29 (nota 28 sobre el PL 004/2026). https://www.carf.gov.co/documents/d/guest/informe-al-congreso-2s-2026?download=true
16. Ministerio de Hacienda y Crédito Público. «Información de Gastos del Presupuesto General de la Nación» (datos.gov.co, `5phs-yqfw`, 2019-nov-2026) y «Ejecución Presupuestal del Presupuesto General de la Nación» (`xjxk-qhsc`, corte de 4-dic-2026). https://www.datos.gov.co/resource/5phs-yqfw.json y https://www.datos.gov.co/resource/xjxk-qhsc.json
17. DNP (2018). Documento CONPES 3932: «Lineamientos para la articulación del Plan Marco de Implementación del Acuerdo Final con los instrumentos de planeación, programación y seguimiento a políticas públicas», Tabla 1 y Tabla 8. https://colaboracion.dnp.gov.co/CDT/Conpes/Econ%C3%B3micos/3932.pdf
18. DNP (3-jun-2015). Documento CONPES 3831: «Declaración de importancia estratégica del Plan Nacional de Infraestructura Educativa para la implementación de la Jornada Única Escolar». https://colaboracion.dnp.gov.co/CDT/Conpes/Econ%C3%B3micos/3831.pdf
19. Londoño-Vélez, J., Rodríguez, C., Sánchez, F. y Álvarez-Arango, L. E. (2023, rev. 2025). «Financial Aid and Upward Mobility: Evidence from Colombia's Ser Pilo Paga». NBER WP 31737; *Journal of Political Economy* 134(7): 2119-2165 (2026), doi:10.1086/740226. https://www.nber.org/system/files/working_papers/w31737/w31737.pdf
20. Blattman, C., Green, D., Ortega, D. y Tobón, S. (2021). «Place-Based Interventions at Scale: The Direct and Spillover Effects of Policing and City Services on Crime». *JEEA* 19(4): 2022-2051, doi:10.1093/jeea/jvab002; NBER WP 23941. https://www.nber.org/system/files/working_papers/w23941/w23941.pdf
21. Olken, B. A. (2007). «Monitoring Corruption: Evidence from a Field Experiment in Indonesia». *Journal of Political Economy* 115(2): 200-249; NBER WP 11753, sección 6. https://www.nber.org/system/files/working_papers/w11753/w11753.pdf
22. Prem, M., Purroy, M. E. y Vargas, J. F. (2022). «Landmines: the Local Effects of Demining». TSE WP 22-1305, pp. 16-17 y nota 31. https://publications.ut-capitole.fr/44388/1/wp_tse_1305.pdf
23. Kugler, A., Kugler, M. y Herrera Prada, L. O. (2017). «Do Payroll Tax Breaks Stimulate Formality? Evidence from Colombia's Reform». NBER WP 23308, sección 2.1. https://www.nber.org/system/files/working_papers/w23308/w23308.pdf
24. Bernal, R. y otros (2017). Cambio de parafiscales por renta (LSE Research Online 123052). https://researchonline.lse.ac.uk/id/eprint/123052/1/63db8bd6e7936.pdf [no se usó el costo fiscal: no lo trae].
25. DANE, PIB a precios corrientes, base 2015 (retropolado 1975-2004, vigente 2005-2025pr), vía `datos/colombia_historico.json`, serie `pib_corriente_dane_base2015`.

## Verificación

**Método.** Fecha: 5-dic-2026. Cada cifra principal se volvió a leer en un archivo distinto del de la primera lectura, o se recalculó. Los PDF se convirtieron con `pdftotext -layout` y se buscaron con `grep`; los datos de MinHacienda se pidieron por dos conjuntos. Una segunda fuente **independiente** (otro autor u otra institución) solo existe en dos casos (SPP y Blattman); en los demás, la segunda lectura es de otro ejemplar de la misma fuente y se dice. **La búsqueda web estaba agotada**: no se buscaron los conceptos de MinHacienda ni de gremios.

| # | Cifra principal | Primera lectura | Segunda fuente o recálculo | Resultado |
|---|---|---|---|---|
| 1 | Kugler: +6,17 % (salida del empleo), +5,75 % (salida del desempleo), ≈ 10 % del descenso del desempleo (0,15 de 1,6-1,8 puntos) | NBER WP 10215 (texto y Tablas 16-17) | Capítulo publicado en el libro de Heckman y Pagés (NBER c10070, 274.222 bytes): coinciden «6.17 percent», «5.75 percent», «0.15 percent points» y «about 10 percent». Recálculo: 0,15 / 1,6 = 9,4 % y 0,15 / 1,8 = 8,3 % | **Confirmada** (mismo autor y datos; no es réplica independiente; la versión de 1999 no se leyó) |
| 2 | Miller y otros: −58.870 COP en gasto hospitalario; +0,29 en visita preventiva; +1,50 controles; umbrales 45,03 y 45,83 | Resumen de WebFetch sobre PMC4208673 | XML completo de PMC bajado con NCBI `efetch` (242.971 bytes) y leído con expresiones regulares: Tabla 3, panel A: −58,870 [33,263] y −67,499,38 [32,906]; Tabla 4: 0,29 [0,11] y 1,50 [0,69]; «45.03 and 45.83». El texto dice «29 percentage point increase… (a 75% increase)» y 0,29 / 0,39 = 74 % | **Confirmada.** Unidad del gasto (pesos al mes o al año) no figura en el pie de la tabla: dejada como «COP, ECV 2003» |
| 3 | Faguet y otros: NBI −1,9 a −2,9 puntos por unidad logarítmica; latifundio revierte 66-79 % | Texto del manuscrito (sección 5) | Tabla 4 del mismo manuscrito: −2,876, −2,385, −1,889 y −1,954. Recálculo: −1,954 × 1,27 (desviación de la distribución potencial) = −2,48 (el texto dice 2,5); 1,9 / 2,5 = 76 % («tres cuartos») | **Confirmada en el manuscrito.** Aviso: el cociente de los coeficientes crudos de interacción y de efecto es 48-57 %, no 66-79 %; el 66-79 % sale de efectos estandarizados (así lo dice el texto). La versión publicada y su corrección de 2022 no se leyeron: pueden cambiar cifras |
| 4 | Costos del CARF: pensional 0,2 / 0,4 / 0,8; salud 0,6; laboral 0,2 y 0,3 | PDF de abril de 2025, septiembre de 2025 y abril de 2026 | Las tres ediciones se contrastan entre sí: pensional 0,3 + 0,2 (+0,3) en abril de 2025, 0,4 de promedio en septiembre de 2025 y 0,2 del semicontributivo en abril de 2026, todas dentro de lo dicho; salud 0,6 en la p. 8 y en la p. 58 (Gráfica 36 con deltas de 0,5 a 0,7); laboral 0,2 (pp. 31 y 39, año 2026) y 0,3 (p. 56, año 2027) | **Confirmada como lectura del CARF.** La segunda fuente independiente (MinHacienda, aval fiscal) no se abrió; el 0,3 de la p. 56 se asigna a 2027 por la sección en que aparece |
| 5 | Presupuesto: ICBF primera infancia 0,334 % del PIB (2025); Rama Judicial 0,577 %; ANT 0,246 % (2024) | Conjunto mensual `5phs-yqfw` | Conjunto por entidad `xjxk-qhsc`, corte de 4-dic-2026: ICBF 11.434, Rama Judicial 11.108, Fiscalía 6.724 (+ 34 del fondo = 6.758), Contraloría 1.493 (+ 160 = 1.653), CNSC 141 y ANT 1.051 mil millones de COP: iguales a la primera lectura **de 2026**. Los PIB salen de `colombia_historico.json` | **Confirmada para 2026** (mismo productor, MinHacienda); las cifras de 2019-2025 solo salen del conjunto mensual y no tienen segunda fuente. El conjunto no trae columna de año; la vigencia 2026 se infiere por la fecha de actualización (4-dic-2026) y por el total de apropiación (COP 543,2 billones) |
| 6 | Costo de Ser Pilo Paga: COP 58,1-76,1 millones por beneficiario; ≈ 40.000 beneficiarios | NBER WP 31737 (Tabla VI y texto) | La repo ya tenía un faltante de COP 2 billones para 40.000 beneficiarios en 2018 (prensa; 0,20 % del PIB). 40.000 × 58,1 millones = COP 2,3 billones (0,24 %); × 76,1 = 3,0 billones (0,31 %) | **Consistente** (mismo orden; fuente independiente) |
| 7 | Blattman y otros: −57 % donde coinciden ambas intervenciones; desplazamiento; cota de −2 % | NBER WP 23941 (texto) | Resumen de la versión publicada (JEEA 19(4), vía OpenAlex): «did not generate substantively meaningful or statistically significant reductions… rule out total reductions in crime of more than 2%» | **Consistente** (las dos versiones; el −57 % solo está en el documento de trabajo) |

**Discrepancias y correcciones.**
1. La Ley 789 tiene dos lecturas en disputa (Gaviria: sin efecto; Núñez: +6 %): no se corrigió una con la otra.
2. En el catálogo, F14 dice que de Miller y otros «el umbral hay que confirmarlo»: confirmado en el texto (ver sección 7).
3. El 0,3 % de la reforma laboral y el 0,2 % son del mismo informe del CARF, de años distintos; no son una discrepancia.
4. El costo unitario del desminado de Prem y otros (COP 66.700 por m²) queda sin verificar y la relación beneficio-costo de 7,1 depende de él.
5. Las cifras de Albertus y Kaplan, Londoño-Vélez y Ávila-Mahecha, Camacho y Conover, y Rocha y Soares vienen **solo del resumen**; no se verificaron contra el texto.
