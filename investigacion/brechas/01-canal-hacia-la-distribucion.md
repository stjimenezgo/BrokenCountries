# Brecha 01 · El canal hacia la distribución (Gini y pobreza)
> Hueco-1 · Corte de datos: 5-dic-2026 · Rama `contrafactuales-pnd` · Confianza general: **media** (alta en lo que viene de los documentos del CEQ, de ILOSTAT, de la WIID, del DANE y de Pachón; baja en toda lectura causal, que sigue siendo asociación)

**Nota de método.** El presupuesto de WebSearch de la sesión estaba agotado, así que no busqué por palabras clave. Llegué a las fuentes por rutas directas: el índice de documentos de trabajo del CEQ en RePEc (`repec.tulane.edu`), el catálogo de datos de ILOSTAT, el archivo completo de la WIID (el `.dta` de 40 MB que T11 ya había bajado, que leí con un lector propio sin dependencias), la API del catálogo ANDA del DANE y resolución de DOI en Crossref y OpenAlex (solo para ubicar copias abiertas; no usé sus buscadores). Las tablas que vienen como imagen en los PDF las leí renderizando la página. Los cálculos propios llevan la etiqueta «cálculo propio» y se pueden rehacer con los archivos de `trabajo-local/inv/hueco-1/` (datos) y `.../inv/hueco-1-scripts/` (scripts). Donde una lectura es de gráfico lo digo y doy la tolerancia.

## 0. Qué se pidió y qué se encontró

| # | Pregunta | Estado | Lo esencial |
|---|---|---|---|
| 1 | Incidencia fiscal por instrumento y por decil | **Completo para 2010 y 2014**; sin dato para 2017-2023 y para el IVA, la renta y los aportes por separado | Los documentos CEQ de Colombia (WP 107, WP 31, WP 92) traen la incidencia por decil y por instrumento. Dinero y aportes mueven el Gini ≈1 punto; el gasto en especie (salud y educación) otros 6-8 puntos. |
| 1b | Pensiones: 74,2 % frente a 86 % | **Reconciliado en parte** | Tres cifras con tres universos distintos. Mi cálculo con la incidencia por decil del CEQ da ≈76 % al quintil superior (rango 74-86 %) y ≈92 % a los quintiles 4 y 5. |
| 2 | Efecto distributivo del salario mínimo | **Parcial** | Evidencia 1984-2001 (Arango y Pachón; Maloney y Núñez Méndez) y descriptiva 2022-2025 (ILOSTAT). Sin estudio causal de las alzas de 2023-2026 (BanRep bloqueado). |
| 3 | Descomposición de la caída de la pobreza 2024-2025 | **Parcial**: crecimiento frente a distribución sí; por fuente de ingreso, no | De −3,8 puntos, ≈−1,6 es crecimiento del ingreso medio y ≈−2,4 es el cambio del Gini (cálculo propio). |
| 4 | Distribución antes de 1992 | **Parcial** | La WIID completa trae **77 observaciones 1960-1995** (T11 solo vio las 3 del Companion: 1964, 1991, 1994). 39 son de 1970-1982, casi todas de calidad «baja». Londoño (1995) y Berry y Urrutia: sin copia. |
| 5 | Riqueza como acervo | **Tierra: resuelto. Patrimonio: sin dato** | Serie de Gini de tierras de Pachón (2021) verificada sobre las páginas; contradicción F06 frente a T11 y D3 confirmada y resuelta por universo. Patrimonio por rangos (DIAN): sin dato. |

## 1. Qué corrige o completa

| Archivo y sección | Lo que dice hoy | Lo que cambia |
|---|---|---|
| `temas/T11` P7 y P13 («Redistribución fiscal 1 / 3 / 7 puntos») | Solo el agregado del ODS 10.4.2 | Hay incidencia por decil, por instrumento y por grupo de ingreso (§2). Ese 1-3 es el efecto de dinero e impuestos; el gasto en especie suma 6-8 puntos que el ODS no cuenta. |
| `temas/T11` P8; `temas/T03` P6.b; `sintesis/04` MED-23 («74,2 % frente a 86 %, incompatibles») | Incidencia pendiente | Hay un tercer cálculo con definición explícita (§2.6). La incompatibilidad deja de ser un misterio: son universos distintos. |
| `temas/T11` «Carencias»: fila del salario mínimo («pendiente») | Sin efecto distributivo | §3: evidencia con rango y signo, y dónde está el vacío. |
| `temas/T11` P3 interpretación y P12 (2022-2025 «vacío») | Sin descomposición | §4: crecimiento frente a distribución, y perfil de los hogares. La descomposición por fuente sigue vacía. |
| `temas/T11` P2 («la WIID trae un único dato anterior: 62,0 para 1964») | Línea base distributiva anterior a 1992 inexistente | T11 dice «un único dato anterior»; el **Companion** trae 1964, 1991 y 1994 y la base completa tiene 77 observaciones de 1960 a 1995; ver §5. |
| `sintesis/03` §0 y §1.5; fichas 1970, 1974, 1978, 1982 (Gini «s. d.») | 69 de 79 contrafactuales sin canal al Gini; 45 sin canal a la pobreza | §7 propone el texto de reemplazo para los que mueven `transfers`, `vat`, `education`, `health` y `minWage`. |
| `temas/T11` P5 («Gini de tierras: sin dato verificado»); `datos/colombia_historico` (D3); `fuentes/F06` A | F06 tiene la serie de Pachón; T11 y D3 no | §6 la deja lista para pasar a D3, con el universo de cada cifra. La «contradicción» es de universos, no de datos. |
| `docs/ARQUITECTURA-MOTOR.md` §2.3 M2 (20 grupos) y patrón 10 («solo hay 9 datos antes de 2002») | No hay cuantiles para calibrar | Hay deciles nacionales de 1992 a 2024 (26 observaciones, PIP) y área urbana/rural en 1991 y 2012-2025 (§5.6). Antes de 1992 sigue sin haber deciles por área. |
| `datos/colombia_historico.md` D3 «Pendiente»: Gini 1970-1979 (Londoño 1997) y Gini MESEP 2002-2011 | Pendientes | 1970-1979: WIID (con calidad baja); Londoño sigue sin copia. MESEP 2002-2011: se puede recalcular de los microdatos ECH 2002-2005 y GEIH 2008-2009 del ANDA (ids 75, 100, 219, 199, 206, 207); no lo hice. |

## 2. Incidencia fiscal por instrumento y por decil

### 2.1 Qué hay y qué no

- **Documento principal (CEQ WP 107, febrero de 2021)**: Martínez Pabón, Meléndez y Peña-Tenjo [1]. Incidencia de impuestos y gasto social con la Encuesta de Calidad de Vida (ECV) del DANE de **2010 y 2014**. Ingreso del hogar per cápita. Pensiones contributivas tratadas como ingreso diferido (el «ingreso de mercado más pensiones»); en un escenario extremo el 100 % de la mesada se cuenta como subsidio. Incluye renta personal, predial, vehículos, aportes a salud y pensión, IVA (supone evasión total del IVA en el campo), y transferencias monetarias, subsidios a servicios públicos, vivienda, salud y educación. **No** asigna el impuesto a las empresas ni el gasto territorial fuera del SGP.
- **Documento previo (CEQ WP 31, octubre de 2015)**: Lustig [2], con Colombia 2010 de Meléndez (2014). Da las contribuciones marginales al Gini por tipo de impuesto y transferencia (sobre deciles) y el efecto de las pensiones sobre el Gini.
- **Microsimulación de 2020 (CEQ WP 92, rev. junio de 2021)**: Lustig, Martínez Pabón, Sanz y Younger [3]. Efecto de las transferencias ampliadas por la pandemia (Ingreso Solidario y otros) sobre el Gini y la pobreza.
- **ODS 10.4.2** (ya en T11 [15]): 2014 (58 → 57), 2017 (55 → 52), 2021 (54 → 51). Los estudios detrás de 2017 y 2021 **no los encontré abiertos**: sin dato por instrumento para esos años.
- **No pude abrir** el Centro de Datos del CEQ (`commitmentoequity.org` redirige en círculo a `ceqinstitute.org`; tres intentos con `WebFetch` y `curl`) ni el *Poverty and Equity Brief* del Banco Mundial para Colombia (la ruta de `databankfiles` responde 404 en ocho ediciones). Por eso faltan la contribución marginal del IVA **solo**, de la renta **sola** y de los aportes **solos**, y todo 2017-2023.

### 2.2 Gini por concepto de ingreso (lectura de la Figura 1 de [1]; tolerancia ±0,002; el «final» de 2014 es el rótulo de la figura)

| Concepto de ingreso | 2010 | 2014 | Qué suma o resta |
|---|---|---|---|
| Mercado (sin pensiones) | ≈0,575 | ≈0,571 | — |
| Mercado + pensiones (neto de aportes a pensión) | ≈0,579 | ≈0,576 | pensiones contributivas |
| Disponible | ≈0,566 | ≈0,565 | + transferencias directas − impuestos directos y aportes a salud |
| Consumible | ≈0,556 | ≈0,553 | + subsidios indirectos − impuestos indirectos |
| Final | ≈0,480 | **0,489** | + salud, educación y vivienda en especie (a costo del gobierno) |

Texto del propio documento: la reducción entre el ingreso de mercado y el final es «alrededor de 8 puntos del Gini en 2014 y 9 en 2010»; Brasil, 11; México, 9 [1]. La mayor parte (≈6,4 puntos en 2014 y ≈7,6 en 2010) viene de la **especie**; dinero e impuestos aportan ≈1 punto. El gasto en especie se valora a costo del gobierno, no por calidad: el propio documento advierte que cuenta una «historia parcial» [1].

### 2.3 Incidencia por decil de ingreso de mercado más pensiones (% del ingreso del decil; Cuadro 5 de [1], leído sobre la imagen)

**2014** (ingreso disponible = transferencias + impuestos directos; consumible = disponible + subsidios + impuestos indirectos; final = consumible + especie)

| Decil | Pensiones contrib. | Transf. directas | Imp. directos y aportes | Disponible | Subsidios indirectos | Imp. indirectos | Consumible | Salud | Educación | Vivienda | **Final** |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0,5 | 22,9 | −1,2 | 21,7 | 17,9 | −3,3 | 36,3 | 72,2 | 93,2 | 2,2 | **203,8** |
| 2 | 0,8 | 8,1 | −1,0 | 7,2 | 7,8 | −3,6 | 11,4 | 28,8 | 39,4 | 1,9 | 81,5 |
| 3 | 1,5 | 4,0 | −2,1 | 1,9 | 5,6 | −3,7 | 3,8 | 19,8 | 24,5 | 0,4 | 48,5 |
| 4 | 1,9 | 2,7 | −2,4 | 0,3 | 4,2 | −4,2 | 0,3 | 15,8 | 18,5 | 0,3 | 35,0 |
| 5 | 3,1 | 1,9 | −3,0 | −1,1 | 3,1 | −4,6 | −2,5 | 12,5 | 14,1 | 0,5 | 24,6 |
| 6 | 3,5 | 1,2 | −3,5 | −2,3 | 2,6 | −5,1 | −4,7 | 9,6 | 11,6 | 1,0 | 17,5 |
| 7 | 6,0 | 0,9 | −4,2 | −3,4 | 2,0 | −5,4 | −6,8 | 8,0 | 8,5 | 0,2 | 9,9 |
| 8 | 5,9 | 0,5 | −4,3 | −3,9 | 1,5 | −5,8 | −8,2 | 6,3 | 6,6 | 0,5 | 5,2 |
| 9 | 8,9 | 0,3 | −4,8 | −4,6 | 1,0 | −6,3 | −9,9 | 4,8 | 4,5 | 0,0 | −0,5 |
| 10 | 9,7 | 0,1 | −5,2 | −5,1 | 0,2 | −6,1 | −11,0 | 1,7 | 1,6 | 0,0 | **−7,7** |
| Total | 7,5 | 0,9 | −4,5 | −3,6 | 1,5 | −5,7 | −7,8 | 6,3 | 7,1 | 0,2 | +5,8 |

**2010** (decil 1 / decil 5 / decil 10 / total): transferencias directas 15,2 / 1,8 / 0,1 / 0,9; impuestos directos y aportes −0,7 / −3,1 / −6,0 / −5,2; impuestos indirectos −4,3 / −5,1 / −6,7 / −6,2; subsidios indirectos 8,0 / 2,2 / 0,2 / 1,0; ingreso final **183,2 / 28,4 / −9,5 / 5,7**.

Lecturas verificables (hechos): (i) el decil 10 hace una contribución neta de solo 9,5 % (2010) y 7,7 % (2014) de su ingreso; en 2014 solo el 20 % superior es contribuyente neto [1]. (ii) La carga de impuestos directos y aportes **sube solo ≈0,5 puntos de ingreso por decil**: va de −1,2 % en el decil 1 a −5,2 % en el 10 (2014), una diferencia de 4 puntos entre la base y la cima que no basta para redistribuir. (iii) Los impuestos indirectos pesan **más en proporción** al ingreso de los deciles altos (−6,1 %) que de los bajos (−3,3 %); las exclusiones de la canasta y el supuesto de evasión rural hacen que el IVA, **tal como lo mide el CEQ**, no sea regresivo en relación con el ingreso. (iv) Los subsidios a los servicios públicos compensan sobre todo en el decil 1 (17,9 % en 2014).

### 2.4 Quién recibe cada instrumento, por grupo de ingreso (Cuadros 8 y 9 de [1]; USD de 2005 en paridad de compra por persona y día; % del beneficio)

Agrupación de este informe (cálculo propio con los cuadros): «bajo» = menos de USD 4/día; «medio» = 4 a 10; «alto» = 10 o más. La población «baja» es 36,0 % (2010) y 31,6 % (2014); la «alta», 27,4 % y 32,6 %. El ingreso de mercado más pensiones del grupo «alto» es 70,2 % y 74,3 % del total.

| Instrumento | Bajo 2010 | Medio 2010 | Alto 2010 | Bajo 2014 | Medio 2014 | Alto 2014 |
|---|---|---|---|---|---|---|
| Transferencias monetarias directas | 51,1 | 32,2 | 16,8 | **51,5** | 32,6 | 16,0 |
| Salud, régimen subsidiado | 57,3 | 35,3 | 7,5 | 52,0 | 36,2 | 11,7 |
| Educación primaria | 60,0 | 31,2 | 8,8 | 47,3 | 33,4 | 19,3 |
| Educación superior | 10,1 | 42,6 | 47,3 | 7,5 | 26,1 | 66,5 |
| Subsidios a servicios públicos | 30,5 | 41,8 | 27,7 | 32,5 | 37,2 | 30,2 |
| Subsidios de vivienda | 11,9 | 40,5 | 47,6 | 29,5 | 46,7 | 23,9 |
| **Pensiones contributivas** | **1,1** | 12,4 | **86,5** | **0,8** | 10,5 | **88,7** |
| Población | 36,0 | 36,6 | 27,4 | 31,6 | 35,9 | 32,6 |

Lectura: las transferencias directas filtran **≈48 % a hogares que no son pobres de USD 4** (con 31,6 % de la población bajo esa línea el 51,5 % del dinero llega a ella: es progresiva, pero imperfecta). El régimen subsidiado de salud es la transferencia mejor dirigida. La educación superior y las pensiones contributivas son las más concentradas arriba; los subsidios a servicios públicos y a vivienda son neutros o regresivos en términos absolutos [1].

### 2.5 Contribuciones marginales al Gini y efecto sobre la pobreza

**Gini, Colombia 2010 (sobre deciles, pensiones como ingreso de mercado; lectura de las barras de la Figura 8 de [2]; tolerancia ±0,1 punto; los totales sí están rotulados)**

| Instrumento | Contribución marginal (puntos de Gini ×100) |
|---|---|
| Impuestos directos | ≈ +0,2 |
| Transferencias monetarias directas | ≈ +0,6 |
| De mercado a disponible (total, rotulado) | **0,75** |
| Impuestos indirectos | ≈ −0,2 |
| Subsidios indirectos | ≈ +0,15 |
| De mercado a post-fiscal (total, rotulado) | **0,73** |

Es decir: **los impuestos indirectos netos de subsidios no mueven el Gini** (−0,02 punto). El efecto sobre el Gini de las pensiones contributivas cambia de signo entre versiones: **−0,39 puntos** en [2] (pensiones del 3,14 % del PIB; el Gini baja de 0,5781 a 0,5742) y **entre +0,3 y +0,5** en la figura de [1] (0,575 a 0,579). Para el motor: cero, con ±0,5.

**Pobreza (% de personas, líneas internacionales en USD de 2005 PPP; Cuadro 4 de [1])**

| Línea y año | Mercado | + pensiones | Disponible | Consumible | Efecto de dinero e imp. directos | Efecto de imp. y subs. indirectos |
|---|---|---|---|---|---|---|
| USD 4, 2010 | 38,7 | 36,0 | 36,2 | 37,3 | +0,2 | **+1,1** |
| USD 4, 2014 | 34,6 | 31,7 | 30,8 | 30,5 | −0,9 | −0,3 |
| USD 2,5, 2010 | 21,8 | 20,4 | 19,2 | 19,5 | −1,2 | +0,3 |
| USD 2,5, 2014 | 18,5 | 16,9 | 15,5 | 14,7 | −1,4 | −0,8 |

Dos hechos: el signo del efecto fiscal sobre la pobreza **depende de la línea y del año** (en 2010, con USD 4, la pobreza sube 1,1 puntos por los impuestos indirectos; en 2014, con la reforma de 2012, el IVA ya no la sube); y el documento de 2015 [2] decía que «la pobreza aumenta» tras el sistema fiscal, por el IVA, resultado que la versión de 2021 [1] matiza.

**Efecto de las transferencias ampliadas de 2020 (microsimulación de [3]: GEIH 2019, líneas nacional y de USD 5,5 PPP 2011; sin respuesta de conducta)**

| Concepto | Valor |
|---|---|
| Costo fiscal de las transferencias incluidas (Ingreso Solidario 0,44 %, Familias en Acción 0,19 %, Colombia Mayor 0,14 %, Bogotá Solidaria 0,06 %, Jóvenes en Acción 0,04 %) | **0,87 % del PIB** |
| Gini: aumento por el confinamiento / con transferencias | +1,2 puntos / **+0,1** (de 55,0 a 56,2 / a 55,1) |
| Pobreza nacional: ex ante / confinamiento / con transferencias | 31,8 % / 36,4 % / **34,1 %** |
| Pobreza USD 5,5 PPP 2011: ex ante / confinamiento / con transferencias | 37,6 % / 42,1 % / 40,3 % |
| **Conversión** (cálculo propio) | **−2,3 puntos de pobreza ÷ 0,87 % del PIB = 2,6 por punto del PIB** (línea nacional); 2,1 con USD 5,5; −1,1 puntos de Gini ÷ 0,87 = 1,3 por punto del PIB |

Esta conversión es la única de Colombia, con el costo en % del PIB, que sirve de ancla a la ecuación de pobreza del modelo (`docs/MODELO.md` §12: −2,5 por punto del PIB de `transfers`). Es una microsimulación contable (ingreso del hogar sin conducta, giro bien dirigido a vulnerables informales en el choque de 2020): un **techo** del efecto, no un efecto identificado.

### 2.6 Subsidios pensionales: tres cifras, tres universos

| Cifra | Qué mide, según la fuente | Verificación en esta corrida |
|---|---|---|
| **74,2 %** | DNP, 2015: «las familias de los quintiles 4 y 5 reciben el 74,2 % del total de subsidios» a las personas de edad [5] | La cita es fiel (Farné, Universidad Externado, 17-ene-2018). El DNP no se abrió. |
| **86 %** (y 0,1 % al quintil más pobre) | Comisión del Gasto y la Inversión Pública, 2017: «86 % de los subsidios pensionales se dirigen al 20 % más rico» [6] | La cita es fiel (El Espectador, 26-dic-2017). El informe no se abrió. |
| **86,5 % (2010) y 88,7 % (2014)** | CEQ: parte de las **pensiones contributivas** (no del subsidio) que recibe el grupo de ingreso ≥ USD 10/día, que es el 27 % y el 33 % de la población [1] | Leído sobre los Cuadros 8 y 9. |

Los dos primeros no pueden medir lo mismo si «quintiles 4 y 5» abarca más gente que «el quintil más rico». **Cálculo propio** (aproximado): ponderando la incidencia por decil del CEQ (Cuadro 5: 0,5 % a 9,7 % del ingreso en 2014) con las participaciones por decil del PIP como pesos (son del ingreso per cápita total, no del de mercado más pensiones, así que subestiman el peso de la cima), el flujo de pensiones se reparte así:

| Año | Decil 1-2 | Decil 1-3 | Decil 9-10 (quintil superior) | Deciles 7-10 (quintiles 4 y 5) | Decil 10 |
|---|---|---|---|---|---|
| 2014 | 0,3 % | 1,0 % | **76,1 %** | 92,4 % | 56,2 % |
| 2010 | 0,2 % | 0,8 % | **77,1 %** | 93,0 % | 58,9 % |

Resultado: el cálculo cae **entre** las dos cifras del debate para el quintil superior (74 % frente a 86 %). El 0,1 % al quintil más pobre de la Comisión coincide con mi 0,3 % de los deciles 1 y 2. Y el 74,2 % del DNP cuadra con «**quintil superior**» (76 %), no con «quintiles 4 y 5» (92 %), a menos que el DNP mida el **subsidio** y no la pensión: el subsidio es ≈4 veces el ahorro en las pensiones de un salario mínimo y ≈2 veces en las mayores [1, p. 9, citando a Alvarado, Meléndez y Pantoja 2021, manuscrito no abierto], de modo que el subsidio está menos concentrado arriba que la pensión. **Hipótesis, no verificada.** Para el motor: cuota del quintil superior = **0,76** (bajo 0,74; alto 0,86), cuota de los deciles 1-2 = 0,003.

Sobre la Ley 2381 de 2024: la exposición de motivos y el concepto de impacto fiscal **no los pude abrir** (el servidor del Senado rechazó la conexión; la Función Pública no se probó). Sin dato.

## 3. Salario mínimo y distribución

### 3.1 Lo que se hizo en 2023-2026 (hechos)

| Año | Salario mínimo (COP corrientes, sin auxilio de transporte) | Alza nominal | Inflación dic-dic del año anterior | Alza real |
|---|---|---|---|---|
| 2022 | 1.000.000 | — | — | — |
| 2023 | 1.160.000 | 16,00 % | 13,12 % | +2,5 % |
| 2024 | 1.300.000 | 12,07 % | 9,28 % | +2,5 % |
| 2025 | 1.423.500 | **9,50 %** | 5,20 % | +4,1 % |
| 2026 | 1.750.905 | 23,00 % | 5,10 % | **+17,0 %** |

Fuente: salario nominal y IPC de `datos/colombia_historico.json` (D3, series `salario_minimo_mensual_nominal` e `inflacion_ipc_dic_dic`) [18]; 2023 y 2024 coinciden con ILOSTAT (`EAR_INEE_NOC_NB`, registros administrativos) [9]. Real acumulado 2023-2025: **+9,5 %**; con 2026, **+28 %** (cálculo propio, deflactando con la inflación de diciembre del año previo). **Observación de forma:** la alza de 2025 es 9,50 % por aritmética (1.300.000 a 1.423.500); las fichas 2022 y D3 la citan como 9,54 %. El 2026 y el valor de 2025 **no están verificados en el decreto** (D3 ya lo dice); el 2026 queda fuera de toda muestra de evidencia.

### 3.2 Qué tan «vinculante» es (ILOSTAT, microdatos de la GEIH procesados por la OIT) [9]

| Año | Mínimo / mediana mensual de los asalariados | Gini del ingreso por hora de los asalariados | Pago bajo (% de asalariados con menos de 2/3 de la mediana por hora) |
|---|---|---|---|
| 2010 | 0,89 | 0,431 | 19,2 |
| 2014 | 0,88 | 0,408 | 18,1 |
| 2018 | 0,91 | 0,368 | 13,6 |
| 2019 | 0,92 | 0,389 | 14,8 |
| 2021 | 1,00 | 0,366 | 15,4 |
| **corte de serie (la OIT marca «metodología revisada» en 2010 y 2022)** | | | |
| 2022 | 0,91 | 0,395 | 13,7 |
| 2023 | 0,97 | 0,374 | 13,2 |
| 2024 | **1,00** | 0,385 | 12,6 |
| 2025 | 0,95 | **0,356** | 13,0 |

La mediana mensual de los asalariados (formales e informales, sin restringir horas) fue COP 1.100.000, 1.200.000, 1.300.000 y 1.500.000 en 2022-2025: el mínimo es la mediana, y en 2024 la mitad de los asalariados ganaba **el mínimo o menos**. Comparar solo dentro de cada bloque (2010-2021; 2022-2025). La razón del 2026 **no se puede calcular** (no hay mediana de 2026). En 1998, para hombres asalariados urbanos de 30 a 50 horas, el mínimo era 0,68 de la mediana y 0,40 de la media, y **igual al percentil 10** [8]: la norma ya era muy vinculante hace 25 años.

Hechos de empleo de D3 [18] en el mismo periodo (asociación, no efecto): desempleo nacional 11,2 % (2022), 10,2 %, 10,2 %, **8,9 %** (2025); informalidad (DANE, medición nueva) 57,95 %, 56,38 %, 55,91 %, 55,73 %.

### 3.3 Evidencia de efecto (observacional con variación temporal; no experimental)

| Estudio | Datos y corte | Resultado |
|---|---|---|
| **Arango y Pachón (2004)**, Borrador 280 del Banco de la República [7] | Encuesta Nacional de Hogares de 7 ciudades, trimestral, **1984-2001**; razón mínimo/mediana del ingreso (RMM) y fracción de trabajadores entre el mínimo nuevo y el anterior (FBM) | Efecto **positivo y significativo** sobre el ingreso per cápita de las familias **por encima del percentil 25** (FBM) o 20 (RMM); **cero o negativo bajo el percentil 20**; máximo entre los percentiles 25 y 45, menor entre 50 y 90 («U invertida»). Aumenta la probabilidad de ser pobre (coeficientes probit de la suma de rezagos de la RMM: **0,611** con la mitad de la línea de pobreza y **0,838** con un tercio; no son efectos marginales). Reduce la probabilidad de empleo y las horas del jefe (suma de rezagos de la RMM: −0,617 y −2,083 en la probabilidad; −0,058 y −0,279 en las horas, según dos especificaciones). El 16,7 % de los trabajadores de 30-50 horas gana menos del mínimo, el 7,2 % exactamente el mínimo, y **el 70 % de los trabajadores en hogares pobres gana el mínimo o menos**. Conclusión de los autores: el mínimo es **regresivo**, mejora a las familias del medio y de arriba y pierde en el fondo. |
| **Maloney y Núñez Méndez (2004)**, en Heckman y Pagés (eds.), *Law and Employment*, NBER y University of Chicago Press [8] | Panel rotativo de hogares de la ENH desde 1997; hombres asalariados de 30-50 horas | **Traspaso al salario**: una alza de 1 % del mínimo sube **0,87 %** el salario de quienes ganan 0,7-0,9 mínimos y sigue significativo hasta 4 mínimos (0,16 por encima de 4). Promedio **0,64** contemporáneo menos **0,17** de rezago = **0,47**. **Empleo**: elasticidad **0,15** (0,47 × 0,32 de la elasticidad propia del empleo de Fajnzylber y Maloney); la alza de 9 % de 1999 habría restado 1,4 % del empleo. Cita a Bell (1997): elasticidad del empleo no calificado 0,15-0,33 (calificado 0,03-0,24; 0,55-1,22 para quienes ganan cerca del mínimo). |

Lectura (interpretación): el mínimo **comprime** la distribución de los salarios (la caída del Gini por hora de 2022 a 2025 es consistente con eso, sin ser prueba) y mueve los ingresos de los percentiles 25-45, pero **no llega, o resta**, en el 20 % de abajo, que está en el desempleo, la informalidad o el trabajo independiente. La evidencia es de 1984-2001 con un mínimo que era el percentil 10; hoy es la mediana de los asalariados. Esa diferencia de régimen limita lo que se puede trasladar.

### 3.4 Vacíos

- **Recuadros e informes del Banco de la República 2023-2026 sobre las alzas**: sin dato (el sitio responde con el captcha de Radware; probé el informe de política monetaria, rutas de PDF por nombre y la página del Banco; tres intentos).
- **Efecto causal de las alzas de 2023-2026**: sin dato. **Efecto de +17 % real de 2026**: sin dato (fuera de muestra).
- Un estudio con los microdatos de la GEIH (ingreso del hogar por percentil frente a la razón mínimo/mediana, 2012-2025) se puede hacer con los datos del ANDA; no se hizo.

## 4. La caída de la pobreza de 2024-2025 (−3,8 puntos)

### 4.1 Crecimiento frente a distribución (cálculo propio con el anexo del DANE 2025)

Método: aproximación lognormal con el ingreso medio per cápita de la unidad de gasto, la línea de pobreza nacional y el Gini de cada año (anexo DANE 2025: hojas «Ingpc», «LP_LI» y «Gini» [10]); descomposición simétrica (Shapley) entre el cambio del ingreso medio real (medido en líneas de pobreza) y el cambio del Gini.

| Tramo | Ingreso medio real | Gini | Pobreza observada | Pobreza lognormal | Crecimiento | Distribución |
|---|---|---|---|---|---|---|
| **2024 → 2025** | **+4,6 %** | 0,551 → **0,531** | **−3,8** | −3,9 | **−1,6** | **−2,4** |
| 2023 → 2024 | +5,0 % | 0,553 → 0,551 | −2,8 | −2,0 | −1,7 | −0,3 |
| 2022 → 2024 | +9,8 % | 0,556 → 0,551 | −4,8 | −3,9 | −3,3 | −0,6 |
| 2022 → 2025 | +14,8 % | 0,556 → 0,531 | −8,6 | −7,9 | −4,9 | −2,9 |
| 2018 → 2021 (pandemia) | +2,4 % | 0,527 → 0,563 | +4,2 | +3,1 | −0,9 | **+3,9** |

Lectura: (i) el modelo reproduce los **cambios** (−3,9 frente a −3,8 en 2024-2025) aunque sobreestima el **nivel** (36,8 % frente a 31,8 % en 2024): sirve para diferencias, no para niveles. (ii) **El 63 % de la caída de 2025 es distributiva** (el Gini cae 2,0 puntos); en 2022-2024 casi todo era crecimiento del ingreso medio. (iii) El cambio de 2025 es «significativo» según el DANE y no viene de un cambio de técnica (2024 y 2025 usan el mismo cruce con registros administrativos; T11). (iv) En 2018-2021 (pandemia) el cambio fue casi todo distribución (+3,9 frente a −0,9 por crecimiento); en 2022-2024, la mayor parte fue crecimiento del ingreso medio (−3,3 frente a −0,6).

### 4.2 Quién salió de la pobreza (DANE, perfil del jefe y del hogar; incidencia nacional, anexo 2025 [10])

| Característica | 2024 | 2025 | Diferencia (puntos) | Relativa |
|---|---|---|---|---|
| Jefe asalariado | 16,7 | 14,8 | −1,9 | −11 % |
| Jefe patrono o cuenta propia | 40,3 | 35,5 | −4,8 | −12 % |
| Jefe afiliado a pensión (variable ambigua, ver T11) | 9,3 | 7,3 | −2,0 | −22 % |
| Jefe con primaria o menos | 42,9 | 37,8 | −5,1 | −12 % |
| Jefe con universidad | 6,9 | 6,0 | −0,9 | −13 % |
| Hogar sin ocupados | 48,9 | 43,8 | −5,1 | −10 % |
| Hogar con dos o más ocupados | 21,0 | 17,7 | −3,3 | −16 % |
| Hogar sin niños menores de 12 | 19,7 | 16,5 | −3,2 | −16 % |
| Hogar con tres o más niños | 76,3 | 73,3 | −3,0 | **−4 %** |
| Total nacional | 31,8 | 28,0 | −3,8 | −12 % |

La caída fue **amplia y casi proporcional** (−8 % a −16 % en la mayoría de los grupos). Lo que se aparta: los hogares con **tres o más niños** casi no mejoraron en relativo (−4 %), y los que tienen dos o más ocupados, los pensionados y los hogares sin niños mejoraron más (−16 % a −22 %). Esto es **compatible** con una mejora del ingreso laboral de los hogares con ocupados y con un alivio menor en los hogares con muchos dependientes, y **no identifica** el canal. Los hogares sin ningún ocupado también bajaron 5 puntos, lo que apunta a ingresos que no son laborales (transferencias, pensiones), pero el anexo no separa fuentes.

### 4.3 Lo que sigue sin respuesta

- **Descomposición por fuente de ingreso (laboral, transferencias, pensiones, capital)**: sin dato. Ni el boletín ni el anexo del DANE la traen; el *Poverty and Equity Brief* del Banco Mundial no se halló (§2.1); la API del catálogo ANDA no respondió para el estudio 908. El camino abierto es la GEIH de 2024 y 2025 (microdatos con los componentes de ingreso) o la base de pobreza de 2025 con el cruce de registros; no lo hice.
- La sensibilidad de la medida a los registros administrativos (la corrección de 2023, +1,6 puntos) sigue siendo una cota de incertidumbre del nivel de 2025.

## 5. Distribución antes de 1992

### 5.1 La WIID completa corrige la lectura de T11

La base completa (`WIID_08SEP2026.dta`, 29.138 filas) tiene **451 observaciones de Colombia**; **77** son de 1960 a 1995, en 23 años distintos. Hasta 1991 hay 63; de 1970 a 1982 hay **39**, con calidad «baja» en 35, «promedio» en 3 y «sin dato» en 1. El *Companion* (que T11 usó) conserva una observación por país y año según su regla de selección; antes de 1995 solo trae 1964, 1991 y 1994. Las marcas de calidad son las de la base: alta, promedio, baja, sin dato [12].

**Cobertura y calidad (conteo propio):** alta 7, promedio 11, baja 56, sin dato 3 (1960-1995).

### 5.2 Gini por año, solo observaciones de ingreso, cobertura nacional o «toda el área» (puntos ×100; entre paréntesis, cuántas)

| Año | Rango | Valores y fuente de cada uno | Calidad |
|---|---|---|---|
| 1964 | 57,2-64,7 (6) | 64,7 Cline 1972; 62,0 Paukert 1973; 60,3 Langoni 1973; 59,7 Fishlow 1972; 58,4 Cromwell 1977; 57,2 Lecaillon 1984 | baja o sin dato |
| **1970** | **52,0-56,2 (4)** | 56,0 CEPAL 1986 (hogar, ingreso bruto, ENH-presupuestos); 56,2 CEPAL 1974 vía Jain 1975 (perceptores); 55,6 ENH (activos); 52,0 DANE | baja |
| 1971 | 51,0-57,0 (2) | 51,0 CEPAL 1986 (hogar); 57,0 Fields 1989 | baja |
| 1972 | 51,0 (1) | CEPAL 1986 (hogar) | baja |
| **1974** | **46,0-52,0 (2)** | 46,0 CEPAL 1986 (per cápita neto, «Estudio sobre la Distribución de los Servicios Básicos»); 52,0 Lecaillon 1984 | baja / sin dato |
| **1978** | **54,5 (1)**; urbano 47,8-51,6; rural 52,6 | Banco Mundial 1994a (ENH, ingreso bruto) | baja |
| 1980 | 44,6 (Reyes 1988, nacional) frente a **55,1** (PIP, urbano, per cápita) y 58,8 (7 ciudades) | — | baja / **promedio** (PIP) |
| **1982** | sin dato nacional; 7 ciudades 52,0-56,0 | CEPAL 1986, solo ingresos laborales | baja |
| 1988 | 51,2 nacional; 53,1 urbano (PIP) | Banco Mundial 1994a; PIP | baja / promedio |
| 1991 | 53,1-56,7 (2); urbano 51,3 (PIP) | CEPAL 2016 serie antigua (nacional, per cápita); Székely 2003 | **alta** / promedio |
| 1992 | 51,4 (PIP, nacional) | — | promedio |
| 1993-1994 | 58,0-61,0 | Székely 2003; BID 1999; CEPAL 2016 (60,1) | baja a alta |

La **dispersión entre fuentes del mismo año** es de 8 a 19 puntos contando todas las coberturas y definiciones de la base (1964: 56-65; 1971: 41-57; 1972: 43-62; 1980: 45-59; 1993: 52-61), muy por encima de cualquier efecto de política. Las diferencias son de definición (ingreso del hogar frente a perceptores frente a activos; ingresos laborales frente a totales; bruto frente a neto; per cápita frente a hogar), de cobertura (urbano, 7 ciudades, rural) y de encuesta. **No se pueden comparar de año en año.** La propia serie antigua de la CEPAL pasa de 53,1 (1991) a 60,1 (1994), un salto de 7 puntos en tres años; el PIP muestra algo parecido (51,4 en 1992; 56,8 en 1996). Cuánto es real y cuánto es cambio de encuesta no está identificado (el PIP marca un solo bloque de comparabilidad 1988-2000).

### 5.3 Valor de trabajo para la línea base (mediana de las observaciones de ingreso de cobertura nacional o «toda el área»; no pretende precisión)

| Año del plan | Gini central | Rango | Calidad | Nota |
|---|---|---|---|---|
| 1970 | **0,55** | 0,52-0,56 | baja | 4 observaciones; dos compilaciones de la CEPAL (1974 y 1986) coinciden en 56 |
| 1974 | **0,49** | 0,46-0,52 | baja | 2 observaciones; la de 0,46 es per cápita neto |
| 1978 | **0,54** | 0,48-0,55 | baja | 1 dato nacional (0,545); urbano 0,48-0,52 y rural 0,53 |
| 1982 | sin dato nacional | 0,52-0,56 urbano (7 ciudades, solo ingresos laborales) | baja | — |
| 1988-1991 | **0,52** (urbano, PIP) | 0,51-0,57 | promedio / alta | la única serie con calidad; 1991 nacional: 0,531 (CEPAL, alta) y 0,567 (Székely) |

### 5.4 Dos reconstrucciones que no son encuestas

- **Astorga (2024)**, *Journal of Economic History* 84(4) [13] (acceso abierto): Ginis anuales 1920-2011 a partir de «tablas sociales» de cuatro grupos ocupacionales (G4: Gini general; G3: Gini laboral de los tres grupos de abajo). Para Colombia: **episodio de nivelación** de **−19,7 % en el G4 entre 1973 y 1984** y de **−20,0 % en el G3 entre 1969 y 1979** (caída de principio a fin del periodo, medias móviles de tres años). Astorga cita a Londoño (1995, 1997) como la referencia previa: Ginis de siete años de referencia entre 1938 y 1993, con una subida de 1938 a 1964 y un cambio de dirección en los setenta, que atribuye a la expansión educativa de los cincuenta y al crecimiento de los salarios reales no calificados [13]. **Choque entre fuentes:** esta reconstrucción dice que la desigualdad **bajó una quinta parte** en los setenta; las encuestas de la WIID dan 0,56 (1970) y 0,545 (1978), casi plano. **El signo del cambio de 1970 a 1982 no está identificado.** Esto pesa sobre la línea base de los planes de 1970, 1974, 1978 y 1982.
- **Londoño (1995)**, *Distribución del ingreso y desarrollo económico: Colombia en el siglo XX*, y **Berry y Urrutia (1976)**, *Income Distribution in Colombia*; **Urrutia (1984)**, *Los de arriba y los de abajo*: sin copia abierta (tres intentos; las fichas F16 ya lo registraban). **Londoño (1997)**, *Brechas sociales en Colombia*, Revista de la CEPAL 61: no ubiqué la copia.

### 5.5 Qué dice el ANDA sobre microdatos del DANE

En las 524 entradas (de 582) que pude listar del catálogo del DANE (`microdatos.dane.gov.co`, API) **no aparece la ENH de 1976-2000**. Lo anterior a 2001 que sí tiene y trae ingresos de los hogares: **ENIG 1994-1995** (id 202), **ENCV 1993** (id 210), **ENCV 1997** (id 195) y **EPCV 1991 de Bogotá** (id 163); más los censos de 1973 y 1985 (sin ingresos). Desde 2001: ECH 2001-2006 y GEIH desde 2008; también ENIG 2006-2007 y ENPH 2016-2017. El rango de 1976 a 1992 sigue sin microdatos abiertos.

### 5.6 Qué hay para calibrar los 20 grupos (decil × urbano o rural) de M2

| Dato | Cobertura | Fuente |
|---|---|---|
| Participación por decil, nacional | **1992, 1996, 1999-2005, 2008-2024 (26 observaciones)**; bloques de comparabilidad 1988-2000, 2001, 2002-2005, 2008-2011 y 2012-2024 | PIP, Banco Mundial [11] |
| Participación por decil, **urbano** | 1980, 1988, 1989, 1991 (4 observaciones) | PIP |
| Quintil 1 y quintil 5 (y a veces decil 10) | algunos años de 1964 a 1995 | WIID [12] |
| Ingreso medio y Gini, cabeceras frente a rural | 2012-2025 | DANE [10] |
| Gini urbano y rural | 1970, 1971, 1988, 1991, 1993, 1994 (baja calidad, salvo CEPAL 2016, alta) | WIID |

**Relación de ingreso medio cabeceras/rural (DANE):** 3,02 (2012 y 2014), 2,74 (2018), 2,70 (2021), **2,63 (2025)**. **Gini 2025:** cabeceras 0,507; rural 0,476. **Crecimiento por decil, PIP (cálculo propio, ingreso per cápita real; el decil 1 es ruidoso):**

| Tramo | Decil 1 | Decil 5 | Decil 8 | Decil 10 | Media |
|---|---|---|---|---|---|
| 2022 → 2024 (alzas del mínimo de 2023 y 2024) | +6,6 % | +7,9 % | +9,4 % | **+4,7 %** | +6,6 % |
| 2012 → 2019 | +5,4 % | +11,1 % | +6,9 % | +4,0 % | +6,4 % |
| 2019 → 2021 (pandemia) | +0,8 % | −5,2 % | −2,1 % | +11,7 % | +3,9 % |

En 2022-2024 el crecimiento fue mayor en los deciles medios (6 a 8) y menor en el 10 y en el 2: es la forma que se esperaría de una compresión salarial, sin ser prueba.

Cómo usarlo: de 1992 a 2024 sí se calibra el bloque nacional de deciles, con los cortes de la encuesta; el reparto urbano/rural se ancla en las razones de ingreso medio y en los Gini por área de 2012-2025. Antes de 1992 **no hay deciles por área**: los grupos se inicializan con un lognormal de dos parámetros (Gini del §5.3 con su rango y razón urbano/rural), y se validan solo con los deciles urbanos de 1980-1991 y con las cuatro dimensiones que sí tienen datos (Gini, quintil 1, quintil 5, razón urbano/rural). El patrón 10 sigue con «9 datos antes de 2002» en el PIP (1980u, 1988u, 1989u, 1991u, 1992, 1996, 1999, 2000, 2001); la WIID añade puntos de baja calidad que no cambian ese conteo de datos útiles.

## 6. Riqueza como acervo

### 6.1 Tierra: la serie de Pachón (2021) ya verificada, y qué universo mide cada cifra

Pachón Ariza (2021), *Revista de Economia e Sociologia Rural* 60(4):e242402 [14]. Leí las tablas 1, 4 y 5 (la Tabla 1 sobre la imagen de la página 3). Esta es la serie lista para D3 (id propuesto `gini_tierras_colombia`; unidad: índice 0-1; cada fila con su universo):

| Año | Gini | Universo y corte | Fuente de la cifra |
|---|---|---|---|
| 1970 | **0,86** | CEPAL (2004); censos y estimaciones | Pachón, Tabla 1 |
| 1985 | **0,79** | ídem | Tabla 1 |
| 1994 | **0,79** | ídem | Tabla 1 |
| 2000 | **0,854** | Predios rurales (catastro), IGAC | Tabla 5, que cita el Atlas del IGAC (2012) |
| 2001-2007 | 0,856; 0,855; 0,855; 0,856; 0,855; 0,855; 0,856 | ídem | Tabla 5 |
| 2008 | 0,860 | ídem | Tabla 5 |
| 2009 | 0,859 | ídem | Tabla 5 |
| 2010 | **0,863** | ídem | Tabla 5 |
| 2011 | **0,874** | ídem (salto de 0,011 en un año) | Tabla 5 |
| 2004, 2010, 2013, 2014, 2018, 2019 | 0,898; 0,892; 0,899; 0,896; 0,895; 0,8955 | Cálculo del autor con datos del IGAC, **sin Antioquia** (catastro propio); difiere del Atlas por el universo | Tabla 4 |
| 2009 | 0,88 | Guereña y Burgos (2016) | Tabla 2 |
| 2015, 2016, 2017, 2018, 2019 | 0,861; 0,861; 0,869; 0,868 (revisado a 0,863); 0,864 | UPRA, predios privados con destino agropecuario en frontera agrícola | `F06` A (Tabla 40 de la UPRA 2019; no la volví a abrir) |
| 2024-2025 | **0,89** predios privados rurales; **0,87** en frontera agrícola; **0,86** con destino agropecuario | IGAC, 2.ª edición (2025) | IGAC [15], leído |

Tres universos, no una serie: **predios** (0,854-0,874 en 2000-2011), **propietarios** (0,89; el de Ibáñez y Muñoz subió de 0,877 a 0,891 entre 2000 y 2010, según F06) y **frontera agrícola con destino agropecuario** (0,86). Los saltos de 0,86 (1970) a 0,79 (1985-1994) y de 0,79 a 0,854 (2000) **mezclan bases** (censos y estimaciones frente a catastro): no son dinámica real; F06 ya lo advertía. Para el motor: **modelar el nivel 0,86-0,89 desde 2000 sin pendiente identificada**, y 1970-1994 solo como orden de magnitud. El Atlas del IGAC (2012) **no se pudo abrir** (la copia que citaban las búsquedas da 404): la cotejada es la transcripción de Pachón, que sí se verificó contra el texto.

**Contradicción entre fichas:** T11 P5 dice «sin dato verificado» y D3 no trae la serie, mientras F06 A la tenía desde antes. No es una contradicción de cifras sino de cobertura: la serie existía y no se había pasado a D3.

Dato secundario (no usar como serie): «entre 1970 y 2014 las fincas de más de 500 ha pasaron del 41 % al 77 % del área agropecuaria y las de menos de 10 ha del 7 % al 4 %» (Guereña y Burgos 2016, citado por Pachón); las bases son censos agropecuarios de otra definición.

### 6.2 Patrimonio financiero y evasión

Londoño-Vélez y Ávila-Mahecha (2021), *AER: Insights* 3(2):131-148, doi:10.1257/aeri.20200319 [16] (resumen leído en Crossref y OpenAlex; el artículo es de acceso cerrado y los datos están en openICPSR con registro):

- **Dos quintos del 0,01 % más rico evaden impuestos**, y estos evasores ocultan **un tercio de su riqueza** fuera del país.
- Más fiscalización mejora el cumplimiento, el recaudo y la progresividad del impuesto al patrimonio (datos administrativos 2015-2017, el programa de revelación voluntaria y la filtración de los Panama Papers).
- **No hay distribución del patrimonio por rangos.** Estadísticas de la DIAN de declarantes por rangos de patrimonio: sin dato (la página de cifras de `dian.gov.co` no lista el documento y la ruta de estadísticas tributarias responde 404; tres intentos). El Gini del patrimonio neto de los hogares: sin dato. Lo único medido del acervo es la tierra.

## 7. Qué hacer con esto en el modelo

### 7.1 Parámetros (valores bajo / central / alto son para barrer, no intervalos de confianza)

| Canal | Variable | Parámetro | Unidad | Bajo | Central | Alto | Fuente | Calidad |
|---|---|---|---|---|---|---|---|---|
| `transfers` | Gini | efecto de las transferencias monetarias directas (marginal) | puntos de Gini por punto del ingreso de los hogares | 0,5 | 0,67 | 1,3 (por punto del PIB, choque de 2020, bien dirigido) | [2] (≈0,6 por 0,9 %); [3] (−1,1 por 0,87 % del PIB) | observacional contable; lectura de gráfico |
| `transfers` | pobreza | puntos de pobreza por punto del PIB | puntos | 1,3 (sistema regular, USD 2,5) | 2,3 | 2,6 (microsimulación 2020, línea nacional) | [1] (−1,2 a −1,4 por ≈0,9 % del ingreso); [3] | observacional contable, techo; **ningún dato respalda el 5,0** |
| `education`, `health` | Gini | efecto del gasto en especie (a costo) | puntos de Gini por punto del ingreso | 0,4 (supuesto) | 0,48 | 0,55 (supuesto) | [1], cálculo propio: −6,4 puntos con 13,6 % del ingreso (2014) = 0,47; −7,6 con 15,2 % (2010) = 0,50 | observacional contable; sin calidad |
| `vat` | Gini | impuestos indirectos netos de subsidios | puntos | −0,3 (supuesto) | 0,0 | +0,3 (supuesto) | [2] (−0,02) | observacional contable |
| `vat` | pobreza (USD 4) | efecto de impuestos y subsidios indirectos | puntos | −0,3 (2014) | +0,4 | +1,1 (2010) | [1] | observacional contable |
| `payrollTax`, renta de personas | Gini | impuestos directos y aportes | puntos | 0,0 | 0,2 (por 5 % del ingreso) | 0,3 | [2] | observacional contable |
| `corpTax` | — | incidencia | — | sin dato | sin dato | sin dato | no entra en el CEQ de Colombia | — |
| `transfers` (pensiones) | reparto | parte del flujo de pensiones al quintil superior | fracción | 0,74 | **0,76** | 0,86 | §2.6 | cálculo propio con CEQ; las otras dos son de prensa o secundarias |
| `transfers` (pensiones) | Gini | efecto de las pensiones contributivas | puntos | −0,4 | 0,0 | +0,5 | [2], [1] | signo no identificado |
| `minWage` | salarios | traspaso de +1 % del mínimo al salario: promedio neto de rezago 0,47; promedio inicial 0,64; franja de 0,7-0,9 mínimos 0,87 | elasticidad | 0,47 | 0,64 | 0,87 | [8] | observacional con panel; 1997-1999 |
| `minWage` | empleo | elasticidad del empleo al mínimo | elasticidad | 0,03 | 0,15 | 0,33 | [8], Bell (1997) citado en [8] | observacional; 1981-1999 |
| `minWage` | distribución de los hogares | ingreso familiar p20 y menos | efecto | negativo | 0 | — | [7] | observacional con panel de 7 ciudades 1984-2001 |
| `minWage` | distribución de los hogares | ingreso familiar p25-p45 | efecto | positivo | positivo | máximo | [7] | ídem |
| crecimiento y Gini en 2025 | pobreza | parte distributiva de la caída de 2024-2025 | fracción de −3,8 | 0,5 (supuesto) | **0,63** | 0,7 (supuesto) | cálculo propio §4.1 | modelo lognormal; reproduce el cambio, no el nivel |
| línea base 1970 | Gini | nivel | 0-1 | 0,52 | **0,55** | 0,56 | §5.3, WIID | baja; ±0,05 |
| tierra | Gini | nivel desde 2000 | 0-1 | 0,854 (predios 2000) | 0,87 | 0,89 (propietarios 2025) | §6.1 | media; sin pendiente |
| riqueza | evasión | parte del 0,01 % más rico que evade | fracción | — | 0,40 | — | [16] | cuasiexperimental; no hay distribución |

### 7.2 Texto de reemplazo sugerido para «Gini: sin canal medido» y «pobreza: sin canal medido» (síntesis 03)

- Contrafactuales que mueven **`transfers`** (CF-1982, CF-1994, CF-2018, CF-2022, y los transversales de pobreza): *Gini: −0,5 a −1,3 puntos por punto del ingreso o del PIB en transferencias bien dirigidas (CEQ 2010 y microsimulación 2020; observacional contable, techo). Pobreza: −1,3 a −2,6 puntos por punto del PIB (CEQ 2014 y 2020).* Etiqueta: «techo».
- **`education`, `health`**: *Gini: ≈ −0,5 puntos por punto del ingreso, valorado a costo y sin calidad (CEQ 2010 y 2014); el rezago es largo (`αH`).*
- **`vat`**: *Gini: ≈ 0 (±0,3); pobreza por encima de la línea de USD 4: de −0,3 a +1,1 puntos según las exclusiones (CEQ 2010 y 2014).*
- **`minWage`**: *salarios de la franja 0,7-0,9: traspaso de 0,5 a 0,9; empleo: elasticidad 0,15 (0,03-0,33); en el 20 % de abajo el efecto en el ingreso del hogar es nulo o negativo (Arango y Pachón 2004; Maloney y Núñez Méndez 2004).* Distribución del 2026: sin dato.
- Los que mueven solo **`corpTax`**, **`regulation`**, **`competition`**, **`royalty`**, **`tariff`** o los mecanismos nuevos (`ejecucion`, `fuga`, `confianza`): **siguen sin canal**; no hay incidencia del impuesto a las empresas en el CEQ de Colombia.
- Pensiones (MED-23): *el quintil superior recibe ≈76 % del flujo (rango 74-86 %); el efecto sobre el Gini de las pensiones contributivas tiene signo no identificado (±0,5).* La cifra del 74,2 % se lee como «quintil superior» o como subsidio (hipótesis).

### 7.3 Lo que esta brecha **no** cierra

| Qué falta | Intentos | Qué lo cerraría |
|---|---|---|
| Incidencia por instrumento 2017-2023; contribución marginal del IVA, la renta y los aportes por separado | CEQ Data Center (3 intentos: bucle de redirección); PEB del Banco Mundial (8 rutas, 404) | Los *master workbooks* del CEQ o recalcular con ENPH 2016-17 y GEIH 2021 |
| Ley 2381 de 2024: exposición de motivos y concepto de impacto fiscal; costo y estado ante la Corte | Senado (conexión rechazada) | La Gaceta del Congreso y la sentencia |
| Recuadros del Banco de la República 2023-2026 sobre el mínimo | Radware en `banrep.gov.co` y en el repositorio (3 intentos más rutas por nombre) | Descarga desde un navegador real |
| Descomposición por fuente de ingreso 2024-2025 | boletines y anexos del DANE; PEB; API del ANDA | Microdatos GEIH 2024-2025 con componentes de ingreso |
| Londoño (1995, 1997), Berry y Urrutia (1976), Urrutia (1984) | sin copia abierta | Biblioteca |
| Microdatos ENH 1976-2000 | ANDA no los lista | Solicitud al DANE |
| DIAN: declarantes por rangos de patrimonio | 3 intentos | Solicitud a la DIAN o los cuadros del impuesto al patrimonio |
| Gini MESEP 2002-2011 | no probé | ECH 2002-2005 y GEIH 2008-2009 del ANDA |

## Fuentes

1. Martínez Pabón, V., Meléndez, M. y Peña-Tenjo, N. (feb-2021). *El papel de la política fiscal en la reducción de la desigualdad y la pobreza en Colombia: un análisis de incidencia del gasto social y los impuestos*. CEQ Working Paper 107, Universidad de Tulane. `http://repec.tulane.edu/RePEc/ceq/ceq107.pdf`. Estimación académica (observacional contable; ECV 2010 y 2014).
2. Lustig, N. (oct-2015). *Inequality and Fiscal Redistribution in Middle Income Countries: Brazil, Chile, Colombia, Indonesia, Mexico, Peru and South Africa*. CEQ Working Paper 31. `http://repec.tulane.edu/RePEc/ceq/ceq31.pdf`. Estimación académica (Colombia 2010, de Meléndez 2014).
3. Lustig, N., Martínez Pabón, V., Sanz, F. y Younger, S. D. (ago-2020, rev. jun-2021). *The Impact of COVID-19 and Expanded Social Assistance on Inequality and Poverty in Argentina, Brazil, Colombia and Mexico*. CEQ Working Paper 92. `http://repec.tulane.edu/RePEc/ceq/ceq92.pdf`. Estimación académica (microsimulación).
4. ONU, base de datos de ODS, serie `SI_DST_FISP` (indicador 10.4.2), Colombia: 2014 (58, 57, 56), 2017 (55, 52, 52), 2021 (54, 51, 51), 2023 (sin dato, 53, 55). Archivo `inv/tema-T11/sdg_fisp.json`. Estimación (organismo internacional, con datos del Banco Mundial y del CEQ).
5. Farné, S. (17-ene-2018). «¿Es el sistema público de pensiones verdaderamente regresivo?». Portafolio / Universidad Externado, con cifras del DNP de 2015. `https://www.uexternado.edu.co/wp-content/uploads/2017/01/Art%C3%ADculo-61.pdf`. Opinión de un investigador con dato oficial citado (el informe del DNP no se abrió).
6. El Espectador (26-dic-2017). «Dieta para adelgazar el gasto público en Colombia», sobre el informe de la Comisión del Gasto y la Inversión Pública. `https://www.elespectador.com/economia/dieta-para-adelgazar-el-gasto-publico-en-colombia-article-730472/`. Prensa; el informe no se abrió.
7. Arango, C. A. y Pachón, A. (6-feb-2004). *Minimum Wages in Colombia: Holding the Middle with a Bite on the Poor*. Borradores de Economía 280, Banco de la República. `https://www.banrep.gov.co/sites/default/files/publicaciones/archivos/borra280.pdf`; doi:10.32468/be.280. Estimación académica (GET directo; el DOI y el repositorio dan captcha).
8. Maloney, W. F. y Núñez Méndez, J. (2004). «Measuring the Impact of Minimum Wages: Evidence from Latin America». En Heckman, J. y Pagés, C. (eds.), *Law and Employment: Lessons from Latin America and the Caribbean*, NBER y University of Chicago Press, pp. 109-130. `https://www.nber.org/system/files/chapters/c10068/c10068.pdf`. Estimación académica. (El encargo y el catálogo F01 los citan como «Maloney y Núñez»; el capítulo se atribuye a Jairo Núñez Méndez.)
9. OIT, ILOSTAT: `EAR_EMTM_SEX_NB_A` (mediana mensual de asalariados), `EAR_EHRG_SEX_NB_A` (Gini del ingreso por hora), `EAR_XTLP_SEX_RT_A` (pago bajo), `EAR_INEE_NOC_NB_A` (salario mínimo); `https://rplumber.ilo.org/data/indicator/?id=<ID>&ref_area=COL&type=both&format=.csv`. Dato de organismo internacional, microdatos de la GEIH procesados por la OIT; marcas de «metodología revisada» en 2010 y 2022.
10. DANE (12-jun-2026). *Pobreza monetaria 2025*, anexo nacional (hojas «Ingpc», «LP_LI», «Pobreza Monetaria», «Gini», «IP_Perfil Jefe», «IP_Perfil_Hogar»). `https://www.dane.gov.co/files/operaciones/PM/anex-PM-TotalNacional-2025.xlsx`. Dato oficial.
11. Banco Mundial, PIP (API v1; archivo `inv/tema-T11/pip_col.json`): deciles de ingreso y medias per cápita de Colombia, 1980-2024. `https://api.worldbank.org/pip/v1/pip?country=COL&year=all&fill_gaps=false&format=json`. Dato oficial internacional.
12. UNU-WIDER, *World Income Inequality Database* (WIID), versión de 8-sep-2026, base completa (`WIID_08SEP2026.dta`, 29.138 filas; 451 de Colombia, 77 de 1960 a 1995). `https://www.wider.unu.edu/database/world-income-inequality-database-wiid`. Estimación académica con marcas de calidad.
13. Astorga, P. (2024). «Revealing the Diversity and Complexity behind Long-Term Income Inequality in Latin America: 1920-2011». *The Journal of Economic History* 84(4):1029-1065. doi:10.1017/S0022050724000275. Copia abierta (CC BY): `https://www.ehes.org/wp/EHES_250.pdf`. Estimación académica (reconstrucción, no encuesta).
14. Pachón Ariza, F. A. (2021). «Distribución de la propiedad rural en Colombia en el siglo XXI». *Revista de Economia e Sociologia Rural* 60(4):e242402. doi:10.1590/1806-9479.2021.242402. `https://ageconsearch.umn.edu/record/341017/files/Fabio%20Alberto%20Pach%C3%B3n%20Ariza.pdf`. Estimación académica con datos del IGAC.
15. IGAC (2025, 2.ª edición). *Indicadores de distribución de la tenencia de la tierra: curva de Lorenz y coeficiente de Gini* (resumen de 20 láminas). `https://www.igac.gov.co/sites/default/files/2026-04/12_Concentraci%C3%B3n%20y%20fragmentaci%C3%B3n.pdf`. Dato oficial.
16. Londoño-Vélez, J. y Ávila-Mahecha, J. (2021). «Enforcing Wealth Taxes in the Developing World: Quasi-Experimental Evidence from Colombia». *American Economic Review: Insights* 3(2):131-148. doi:10.1257/aeri.20200319 (resumen vía Crossref y OpenAlex; paquete de datos doi:10.3886/E120772V1, con registro). Estimación académica (cuasiexperimental).
17. DANE, catálogo ANDA (API `microdatos.dane.gov.co/index.php/api/catalog/search`), consulta del 5-dic-2026: ENIG 1994-1995 (id 202), ENCV 1993 (id 210), ENCV 1997 (id 195), EPCV 1991 (id 163), censos 1973 y 1985, ECH 2001-2006, GEIH 2008-. Dato oficial.
18. `datos/colombia_historico.json` (D3): `salario_minimo_mensual_nominal`, `inflacion_ipc_dic_dic`, `desempleo_nacional_geih_dane`, `informalidad_dane_nacional_geih`. Dato oficial recopilado (salario mínimo de segunda mano: decretos vía Wikipedia, según D3).
19. En el repositorio: `investigacion/temas/T11-riqueza-y-distribucion.md`, `T03-la-plata-publica.md`, `investigacion/sintesis/03-contrafactuales.md` y `04-medidas-y-escenarios.md`, `investigacion/fuentes/F06-tierra-y-campo.md` y `datos/catalogo/F06.json`, `docs/MODELO.md` §12, `docs/ARQUITECTURA-MOTOR.md` §2.3.

## Verificación

Verifiqué yo mismo las cinco cifras que más pesan y dos más, cada una contra una fuente distinta de la que la produjo. Resultado: **cinco verificadas, una discrepante que se deja registrada y una no verificable en la fuente primaria.**

| # | Cifra | Fuente primera | Segunda fuente | Resultado |
|---|---|---|---|---|
| 1 | El sistema fiscal reduce el Gini ≈1 punto sin gasto en especie y 8-9 puntos con él (Colombia 2010 y 2014) | CEQ WP 107, Figura 1 y texto (lectura de gráfico, ±0,002) [1] | ODS 10.4.2 (serie `SI_DST_FISP`, Colombia 2014: 58 antes, 57 disponible, 56 consumible) [4]; CEQ WP 31, Figura 8 (2010: 0,75 y 0,73 puntos, rotulados) [2] | **Verificada.** Coinciden dentro de ±1 punto; el ODS redondea a enteros y mide con otra versión del ingreso de mercado (58 frente a 57,1 / 57,6). |
| 2 | Pensiones contributivas: 86,5 % (2010) y 88,7 % (2014) al grupo de ≥ USD 10/día; quintil superior ≈76 % | CEQ WP 107, Cuadros 8 y 9 (leídos sobre la imagen) [1] y mi cálculo con deciles del PIP | DNP vía Farné: «74,2 % a los quintiles 4 y 5» [5] (cita verificada en el PDF); Comisión del Gasto vía El Espectador: «86 % al quintil más rico y 0,1 % al más pobre» [6] (cita verificada con `WebFetch`) | **Discrepante, sin resolver.** Las dos citas son fieles pero no pueden medir lo mismo. Mi cálculo cae entre ellas para el quintil superior (76-77 %) y acierta el 0,1 % del quintil inferior (0,2-0,3 %); no acierta el 74,2 % si se lee «quintiles 4 y 5» (me da 92-93 %). Los pesos del PIP son proxies; con una cima más concentrada el quintil superior sube. El informe del DNP y el de la Comisión no se abrieron. |
| 3 | Transferencias → pobreza: 2,6 puntos por punto del PIB (microsimulación de 2020); 1,3-1,6 por punto del ingreso (sistema de 2010-2014) | CEQ WP 92, Tablas 2 y 4 [3]: −2,3 puntos ÷ 0,87 % del PIB | CEQ WP 107, Cuadros 4 y 5 [1] (−1,2 y −1,4 puntos con USD 2,5, por ≈0,9 % del ingreso en transferencias directas); T11: costo de cerrar la brecha 1,8 % del PIB (2025) para 28 puntos de pobreza (cota 15,6) y parámetro del modelo 2,5 | **Verificada la aritmética y la coherencia de órdenes de magnitud.** 2,3 ÷ 0,87 = 2,64 y 1,8 ÷ 0,87 = 2,07 (con USD 5,5). Definiciones de línea y de base distintas (PPP 2011 frente a 2005, % del PIB frente a % del ingreso): no son intercambiables. Es contable, sin conducta. |
| 4 | Caída de 2025: −1,6 por crecimiento y −2,4 por distribución (de −3,8) | Cálculo propio lognormal con el anexo del DANE (ingreso medio, línea y Gini de 2024 y 2025) [10] | Elasticidades de T11 (crecimiento −0,9 a −2,0; +1,0 a +1,2 puntos de pobreza por 0,01 de Gini): crecimiento de −1,3 a −2,9 y Gini de −2,0 a −2,4 | **Verificada como orden de magnitud.** El rango de T11 contiene mi −1,6 y mi −2,4. Además el modelo reproduce el cambio observado (−3,9 frente a −3,8) aunque no el nivel (36,8 % frente a 31,8 %). No es una descomposición por fuente. |
| 5 | WIID completa: 77 observaciones de 1960 a 1995; 1970 entre 0,52 y 0,56; 1978 en 0,545 | Lector propio del `.dta` (sin dependencias) con las etiquetas de valores de la base [12] | Valores de PIP (1980 urbano 55,1; 1988 53,1; 1989 52,8; 1991 51,3; 1992 51,35) en `pip_col.json` [11] y la tabla de T11; el 62,0 de 1964 del *Companion* de T11 es la fila 4933 (Paukert 1973); y la serie de CEPAL de 1991 (53,1) frente a las del Banco Mundial | **Verificada la extracción y los cruces con PIP y con T11.** 1970: dos compilaciones independientes dan 56,0 y 56,2. La calidad de los años anteriores a 1982 sigue siendo «baja» en 35 de 39 observaciones. |
| 6 | Serie de Gini de tierras: 0,86 / 0,79 / 0,79 (1970, 1985, 1994) y 0,854-0,874 (2000-2011) | Pachón (2021), Tablas 1 (sobre la imagen de la página 3), 4 y 5 [14] | IGAC (2025): 0,89 / 0,87 / 0,86 por universo [15]; F06 (UPRA 2015-2019, no reabierta) | **Verificada.** La Tabla 1 de Pachón coincide con F06. Los niveles de 2024-2025 son consistentes con 0,86-0,89 de 2000-2019 por universo. El Atlas del IGAC (2012) no se abrió; la comparación es contra la transcripción de Pachón. |
| 7 | Salario mínimo 2023-2026 y razón con la mediana | D3 (decretos vía Wikipedia) [18] y ILOSTAT (mediana de la GEIH) [9] | ILOSTAT `EAR_INEE_NOC_NB_A` (administrativo): 2023 = 1.160.000; 2024 = 1.300.000 | **Verificados 2023 y 2024; no verificados 2025 y 2026** (ILOSTAT termina en 2024; D3 ya lo marca). Aritmética propia: la alza de 2025 es 9,50 % (D3 y las fichas dicen 9,54 %), diferencia de 0,04 puntos que no cambia nada. La razón mínimo/mediana usa una mediana redondeada (heaping) de la OIT: 0,89 a 1,00. |

**Neutralidad y forma.** (1) Mismo rasero: la lectura de las alzas del mínimo y de la caída de la pobreza se presenta como asociación, para los cuatro gobiernos del periodo; no atribuí la caída de 2025 a ningún gobierno ni plan. (2) Personas: no cito casos de corrupción ni acuso a nadie; las cifras de prensa (86 %) van marcadas como tales. (3) Dinero con moneda y año: salarios mínimos en COP corrientes de cada año; límites de ingreso del CEQ en USD de 2005 por paridad de compra. (4) Tildes completas; las claves del motor (`transfers`, `minWage`) van sin tilde por el encargo.

**Confianza final: media.** Alta para el contenido de los documentos CEQ, ILOSTAT, WIID, DANE y Pachón (todos releídos). Media para el cálculo propio de pensiones y de la descomposición de 2025 (ambos dependen de supuestos que dejé escritos). Baja para todo lo que se lea como efecto causal del salario mínimo en 2023-2026, de las transferencias y de las pensiones sobre el Gini.
