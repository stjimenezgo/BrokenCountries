# Síntesis 04 · Medidas y escenarios: ejes, análogos históricos, catálogo de medidas e hipótesis
> 5-dic-2026 · Rama `contrafactuales-pnd` · Fase de síntesis · Insumo para la decisión D10 de `docs/ARQUITECTURA-MOTOR.md` (quién define el catálogo de medidas de Q7) · Los mismos datos, en forma de datos: `datos/medidas_escenarios.json` · Confianza general: media (alta en las cifras que vienen de las fichas verificadas; baja en la clasificación de los gobiernos antes de 1994 y en todo lo que es juicio ordinal)

## Resumen

1. **Tres ejes con definición operativa y regla fija.** La favorabilidad es la condición de entrada (mayoría en el Senado al posesionarse, legitimidad de origen y, como comprobación, la aprobación del primer año). La gobernabilidad es la capacidad realizada en cinco subdimensiones (Congreso y coalición, ejecución del gasto, orden público, cortes y territorios), que se agregan con la mediana ordinal, sin pesos. La confianza se clasifica con un compuesto de confianza institucional por terciles de 1996-2024; antes de 1996 no hay encuestas y queda sin dato. Cada nivel se traduce en parámetros de M5, M3, M4 y M6 (sección 1).
2. **Los 15 gobiernos, en los ejes (sección 2).** Cuatro tuvieron favorabilidad alta y gobernabilidad baja (1974-1978, 1986-1990, 1994-1998 y 2022-2026); la gobernabilidad alta solo aparece en 2002-2014, que coincide en buena parte con los años de confianza institucional más alta (2004-2012); ningún gobierno tuvo favorabilidad baja con gobernabilidad media o alta. Eso solo vale con la regla de esta síntesis, que usa el partido propio como piso: con una regla única de coalición (brecha 07), 1998-2002 deja de ser F baja y 2018-2022 pasa a F baja · G media (sección 2.1). La gobernabilidad de cinco subdimensiones coincide con la columna legislativa de T06 en 10 de los 14 gobiernos con dato; difiere en 1974-1978, 1986-1990, 1990-1994 y 2022-2026, porque suma ejecución, orden público, cortes y territorios.
3. **La malla tiene poco soporte histórico.** Solo 5 de las 18 celdas tienen un gobierno análogo con la confianza medida (3 con la regla única de coalición R2 y 4 con R3; brecha 07), y 3 de los 9 pares de favorabilidad y gobernabilidad no tienen ningún análogo (favorabilidad baja con gobernabilidad media o alta, y favorabilidad media con gobernabilidad baja). Lo que el modelo diga de esas celdas es extrapolación (hipótesis H14).
4. **Catálogo de 37 medidas en 8 familias (sección 3).** 12 no tenían evidencia de impacto y están en la misma tabla, marcadas (tras la brecha 02, MED-20, MED-24 y MED-28 tienen evidencia por analogía o parcial, de peldaño 3, y ninguna sube a peldaño 2): entre ellas las reformas grandes que pidió Edwin (tributaria progresiva, pensional, laboral, salud, agraria, descentralización, rigidez). 14 tienen un efecto medido en Colombia (peldaño 2: experimentos, cuasiexperimentos, paneles o un modelo calibrado que ya es ancla del banco). Cada medida trae su mecanismo, su traducción a palancas, su costo fiscal y rezago, su factibilidad en las 18 celdas, sus riesgos y su lugar en la secuencia.
5. **Lo que señalan los contrafactuales de las 15 fichas.** Los 74 contrafactuales de las fichas de plan apuntan sobre todo a los ingresos y a la rigidez del gasto (14 de 15 planes cada uno), al ahorro de bonanzas, a la ejecución, a la capacidad territorial y a la estabilidad de las reglas (11 de 15 cada uno). Casi todos son «techo» (brecha entre dos casos), no «efecto».
6. **Hipótesis para el modelo (sección 5).** Candidatas a robustas: MED-01, MED-02, MED-12, MED-13, MED-21, MED-27, MED-30, MED-31 y MED-34 (esta última «con condiciones» tras el experimento de Bogotá; brecha 02). Solo con gobernabilidad alta: 14 medidas; solo con confianza alta: 7; solo con favorabilidad alta (por adopción): 11. Las 14 medidas que pasan por el Congreso dependen de la ventana de la primera legislatura. Hay seis combinaciones que deberían reforzarse y cuatro choques entre medidas que el modelo debe medir.
7. **Secuencia (sección 4).** Primero lo que no necesita al Congreso y deja capacidad instalada (fiscalización, contratación, auditorías, transferencias con registro, ejecutor único, cartera estructurada); en la primera legislatura, las reformas que necesitan votos, con el recaudo atado a un destino visible; después, lo que depende de la capacidad territorial; y al final la flexibilización de la rigidez y las reformas estructurales, cuando la ejecución ya puede convertir la plata en obra.
8. **Integración de las brechas (5-dic-2026).** Los costos fiscales de 12 de las 16 medidas que no lo tenían (brecha 02); evidencia por analogía para MED-20, MED-24 y MED-28 y un hallazgo adverso a MED-34 (brecha 02); la ejecución territorial medida (0,90 / 0,85 / 0,78 en lugar de 0,876 / 0,72 / 0,556; brecha 06); las coaliciones con una regla única, el conteo legislativo y la gobernabilidad con insumos (brecha 07); el prior de confianza para M6 (brecha 07); y los canales fiscales de MED-05, 06, 10, 11 y 36 (brecha 08). Cada campo cambiado del JSON lleva `correcciones_brechas` o un sufijo `_brecha0X`.
9. **Para Edwin (sección 6):** una propuesta de 23 medidas para comparar, y tres decisiones de método: qué gobernabilidad se usa para la celda observada, qué significan los dos niveles de confianza y si la aprobación entra a la favorabilidad.

## 0. Cómo leer esta síntesis

- **Tres reglas de la arquitectura mandan sobre el encargo** (`docs/ARQUITECTURA-MOTOR.md` §1, §2.1-2.3, §2.7 y §3): (1) las causas y las clasificaciones son juicio ordinal del analista: no se suman pesos ni se sacan porcentajes; (2) cada contrafactual y cada magnitud se etiqueta «efecto» (hay un estudio con efecto identificado) o «techo» (la magnitud es la brecha entre dos casos); (3) los choques van en tres clases (exógenos, semiendógenos y propios), y solo los exógenos cuentan como fuerza externa.
- **Escalera de evidencia** (§2.2): peldaño 1, dato o contabilidad; 2, efecto medido en Colombia; 3, efecto medido en otro país (rango duplicado); 4, dinámica calibrada; 5, sin efecto medido. «Sin dato» no es cero: en el modelo entra como un intervalo ancho y simétrico, marcado.
- **Un estudio, un rol** (§2.1, regla 6). Donde la mejor evidencia de una medida es un patrón reservado de la arquitectura (por ejemplo, la rebaja de aportes de 2012, el anuncio de sustitución de 2014 o los asesinatos de líderes en las zonas que dejaron las FARC), la síntesis lo dice y toma la magnitud de un ancla distinta, o la deja como intervalo.
- **Neutralidad y personas.** Los gobiernos se nombran por su periodo y su plan, no por la persona. Los gobiernos de 2022-2026 y 2026-2030 se clasifican aquí porque el encargo lo pide, pero quedan solo para el laboratorio local (decisión D11): una celda para un gobierno de cuatro meses es una afirmación política, no un dato.
- **Fuentes.** Cada cifra cita su ficha (archivo y sección: «T05 P6.1» es `investigacion/temas/T05-saltarse-las-reglas.md`, sección P6.1; «ficha 2010 §12» es la sección 12 de `investigacion/pnd/2010-prosperidad-para-todos.md`) y el estudio original. Las cifras son las de los `.md` ya verificados, no las del resumen previo a la verificación.

## 1. Los ejes de escenario

### 1.1 Favorabilidad política

**Definición.** Condiciones con que el gobierno llega al poder, fijas al posesionarse: cuánto del Congreso lo respalda, con qué legitimidad de origen y con cuánto capital político. Es una entrada del modelo (M5), no un resultado. Fuente: T06 P3; ARQUITECTURA-MOTOR §2.3 (M5) y §3 (Q6).

| Subdimensión | Qué mide | Regla o uso | Fuente |
|---|---|---|---|
| F1 · Mayoría en el Congreso | s = curules del Senado de los partidos que apoyan al gobierno al posesionarse, sobre el total | alta si s ≥ 0,50; media si 0,35 ≤ s < 0,50; baja si s < 0,35 | T06 P2-P3; datos/politica_gobernabilidad.json (coalicion_senado_inicio) |
| F2 · Legitimidad de origen | margen de la segunda vuelta o denuncia formal de fraude | un nivel menos si el margen es menor de 2 puntos o hubo denuncia formal de fraude | T06 P3 |
| F3 · Capital político (aprobación) | aprobación del primer año completo de gobierno (Executive Approval Database 3.0, 1993-2021) | solo en la variante: un nivel más si es ≥ 55 % y uno menos si es < 40 % | datos/politica_gobernabilidad.json (ead_aprobacion_presidencial_anual) |

**Regla.** T06 P3: nivel por F1, menos un nivel por F2. Es la regla que la arquitectura manda calcular con código (§2.3, M5). **Variante.** Regla principal más o menos un nivel por F3. Se publica como sensibilidad y no cambia la celda principal.

| Nivel | Cuota de coalición s0 (bajo-central-alto) | Aprobación inicial (bajo-central-alto) | Probabilidad de aprobar una reforma mayor en el cuatrienio |
|---|---|---|---|
| alta | 0,5-0,6-0,82 | 0,55-0,62-0,68 | 0,8 |
| media | 0,35-0,42-0,5 | 0,4-0,47-0,55 | 0,55 |
| baja | 0,04-0,2-0,35 | 0,3-0,35-0,4 | 0,3 |

Parámetros del modelo: `M5.s0`, cuota de coalición al posesionarse (fracción del Senado); `M5.aprobacion0`, aprobación inicial, punto de partida de la luna de miel en la ecuación de aprobación (EAD: 0,62-0,68 en 2003-2011; 0,30-0,39 en 1997-2001 y 2017-2021); `M5.margen`, si el margen de la segunda vuelta es menor de 2 puntos, la celda baja un nivel; `M5.p_aprobar_reforma_mayor`, anclas de T06 P12 (0,80 / 0,55 / 0,30) con n < 10. El conteo legislativo de la brecha 07 (registros abiertos de la Cámara y del Senado en datos.gov.co) no las reproduce: los proyectos del Ejecutivo con estado final se aprueban en 68,7 % (2010-2014), 66,7 % (2014-2018), 66,3 % (2018-2022) y 52,5 % (2022-2026), sin gradiente por la favorabilidad al posesionarse; las reformas sustantivas, en 42-57 %; Cárdenas, Junguito y Pachón dan 66,8 % para el Ejecutivo en la Cámara de 1982-2003. Propuesta de la brecha: por proyecto, 0,52 - 0,66 - 0,69; por reforma sustantiva, 0,42 - 0,55 - 0,57; efecto del año 4 de −30 a +18 puntos (−16,6 en 1982-2003); éxito frente a coalición de 0,46 a 1,35 puntos por punto (n = 4 por gobierno). La diferencia por nivel de F no se puede estimar con estos datos. Fuente: T06 P2, P3 y P12; D5 (coaliciones y EAD); rangos de aprobación: cálculo propio con D5.

### 1.2 Gobernabilidad

**Definición.** Capacidad realizada durante el periodo de convertir el respaldo en normas aprobadas y ejecutadas: cohesión de la coalición y aprobación de reformas, ejecución del gasto, orden público y relación con las cortes y con los territorios. Es una salida del modelo (modo emergente) o se fija como intervención (modo condicionado). Fuente: T06 P3 (capacidad realizada); encargo de la síntesis (ejecutar y coordinar, cohesión, orden público, cortes y territorios); ARQUITECTURA-MOTOR §3 (Q6).

| Subdimensión | Qué mide | Regla o uso | Fuente |
|---|---|---|---|
| G1 · Congreso y coalición | reformas mayores aprobadas y persistencia de la coalición | columna G de T06 P3, que es un juicio con el mismo criterio para todos (reformas aprobadas sobre presentadas, recaudo retenido, años hasta aprobar, persistencia de la coalición); «alta con costo» se lee alta y «media-baja» se lee media | T06 P3 y P5 |
| G2 · Ejecución del gasto | obligaciones sobre apropiación de inversión | obligaciones sobre apropiación de inversión del PGN, promedio del periodo: alta si ≥ 82 %; media si está entre 70 % y 82 %; baja si < 70 %. Antes de 2000, lectura de las secciones 5 y 6 de la ficha del plan | T13 P3 (promedios por plan); fichas de plan |
| G3 · Orden público | homicidios, desplazamiento y secuestro | mediana ordinal de las tendencias de homicidios, desplazamiento y secuestro entre el inicio y el fin del periodo: si cae 15 % o más, alta; si sube 15 % o más, baja; si no, media | datos/colombia_historico.json; cálculo propio |
| G4 · Relación con las cortes | normas centrales del gobierno que cayeron en las cortes | baja si cayó entera la ley del plan, una reforma constitucional o el proyecto político central del gobierno, o dos normas económicas centrales; media si cayó una norma económica central (rehecha o no) o varios artículos de la ley del plan; alta si no hay caída documentada | T01 P4; T06 P5 y P8; fichas de plan §7 y §9; D5 (inexequibles) |
| G5 · Territorios y calle | paros nacionales, desacato territorial, crisis fiscal territorial y coordinación | baja si hubo paro nacional con muertos, desacato abierto de autoridades territoriales o crisis fiscal territorial, o si la ficha del plan da a la coordinación nación-territorio un peso de 4 o más; alta si mejoró la disciplina o la presencia del Estado en el territorio sin paro nacional; media en otro caso | T06 P6 y P10; fichas de plan §11; T14 |

**Agregación.** Mediana ordinal de las subdimensiones con dato; con un número par, el más bajo de los dos valores centrales. No se suman ni se ponderan, como manda la arquitectura para los juicios ordinales.

| Nivel | Aprobar una tributaria en la legislatura | Recaudo retenido | Años hasta aprobar una reforma estructural | Pérdida de coalición por año | Obligación / apropiación de inversión (bajo-central-alto) | Compromiso territorial | Tendencia anual de homicidios (central) |
|---|---|---|---|---|---|---|---|
| alta | 0,75 | 1 | 0,5 | 0 | 0,83-0,85-0,89 | 0,90 | −4 % |
| media | 0,65 | 0,78 | 1,3 | −0,05 | 0,7-0,77-0,82 | 0,85 | 0 % |
| baja | 0,5 | 0,66 | 2,3 | −0,15 | 0,56-0,64-0,7 | 0,78 | 4 % |

**De dónde salen.** Probabilidad de aprobar una tributaria, recaudo retenido medio, años hasta aprobar y pérdida de coalición en nivel bajo (−0,15 por año, rango hasta −0,28): T06 P12. Recaudo retenido alto (1,00) es el extremo de T06; el bajo (0,66) es ≈ $15,2 de ≈ $23 billones de 2021 (ficha 2018, contrafactual 1). La pérdida de coalición de −0,05 en el nivel medio y los 0,5 años en el alto son supuestos. Con los registros abiertos (brecha 07), la deriva anual de la coalición va de −0,15 (2022-2026) a +0,09 (2018-2022): rango propuesto de −0,16 / 0 / +0,09, con n = 2. Ejecución nacional: T13 P3 (alta como en 2007-2018; media 2000-2024; baja como en 2000-2006 y 2023-2025). Ejecución territorial (brecha 06): compromisos sobre apropiación de inversión municipal de 0,80-0,90 en 2009-2019 (media 0,854; CHIP histórico de la Contraloría) y 0,89-0,93 en 2023-2025 (CUIPO, que sí trae la apropiación); alta = 0,90 (2019 y 2023-2025), media = 0,85 (media de 2009-2019) y baja = 0,78 (2012: 0,801; todas las entidades: 0,767). Antes eran 0,876 / 0,72 / 0,556: el 0,72 era un supuesto más bajo que todo lo observado y el 0,556 es una lectura del SGR a mitad de bienio (0,564 al cerrar el primer año; 0,78-0,84 al cerrar el bienio), que pasa a parámetro aparte. En obligación, el territorio (0,82-0,86 en 2023-2025) ejecuta más que la Nación (0,57-0,71). Tendencia de homicidios: cálculo propio con D3 (2002-2006 −13 % por año; 2006-2018 −4 %; 1998-2002 +3,6 %; 1986-1990 +12 %; 1977-1981 +14 %). La probabilidad de que una ley tributaria caiga por trámite no se diferencia por nivel: ≈ 0,33 con n = 1 (T06 P12), rango 0-0,5.

Parámetros del modelo: M5: probabilidad de aprobar reformas por tipo, recaudo retenido, años hasta aprobar, pérdida de coalición y riesgo de inexequibilidad; M3: ejecución nacional y territorial observadas (embudo), con la fuga como rango de sensibilidad; M4: tendencia de la violencia en el modo condicionado; en el modo emergente es salida; clasificador: la misma regla G1-G5 clasifica las corridas del modo emergente con las salidas de M5 (reformas, cortes, protesta), M3 (ejecución) y M4 (orden público).

### 1.3 Confianza y cooperación

**Definición.** Confianza interpersonal («se puede confiar en la mayoría»), confianza institucional y moral tributaria. En el modelo son los estados Tp y Ti de M6 y el costo moral del incumplimiento. Fuente: T09 P7 y P8; ARQUITECTURA-MOTOR §2.3 (M6) y §2.7 (M7).

| Subdimensión | Qué mide | Regla o uso | Fuente |
|---|---|---|---|
| C1 · Interpersonal | Latinobarómetro 1996-2024 y Encuesta Mundial de Valores, que no empalman (4,5 % en 2022 frente a 14,8-17 % en 2023) | comprobación | T09 P1.2; D5 (lb_confianza_interpersonal) |
| C2 · Institucional | Latinobarómetro (Congreso, partidos, gobierno) 1996-2024; índice LAPOP de cinco ítems 2008-2023; Encuesta de Cultura Política del DANE 2019-2023 | regla de clasificación | T09 P1.1 (Tablas 1 y 2); D5 (lb_confianza_congreso, lb_confianza_partidos, lb_confianza_gobierno) |
| C3 · Moral tributaria y tolerancia a saltarse la norma | LAPOP EXC18 (justifica el soborno) 2008-2021; Latinobarómetro P22ST (evadir impuestos), solo 2023 | comprobación: se mueve al revés que C2 (el soborno justificado baja de 21 % a 8 % mientras cae la confianza institucional) y el ítem de evasión no sirve como elasticidad (T09 P4.3) | T09 P4.3 y P6.1; T05 P10 (T05-11) |

**Regla.** Compuesto anual = media de las puntuaciones z (1996-2024) de las series institucionales con dato ese año (Latinobarómetro: Congreso, partidos y gobierno; índice LAPOP). Terciles sobre los 25 años con dato (cortes −0,81 y +0,59). Cada gobierno toma la mediana ordinal de sus años (de A+1 a B). Antes de 1996, sin dato: T09 P1.3 fija 1970-1995 en el valor de 1996-1998 ± 50 % y prohíbe sacar conclusiones de confianza antes de 1996.

**Los dos niveles de la malla.** La malla usa dos niveles, los dos dentro de lo observado en Colombia; el nivel «medio» de la historia sirve para interpolar y validar, no es una celda.

| Nivel de la malla | Ti (ECP, «confía mucho») | Índice LAPOP | Tp (Latinobarómetro) | Tp (Encuesta Mundial de Valores) | Confianza en el gobierno (Latinobarómetro) | Referencia |
|---|---|---|---|---|---|---|
| baja | 0,155 (estrés: 0,11) | 0,305-0,31 | 0,13-0,15 | 0,041-0,045 | 0,17-0,27 | nivel observado de 2017-2024; variante de estrés de T09 P7: otro choque del tamaño del de 2019-2021 (Ti ≈ 0,11) |
| alta | 0,227 | 0,47-0,52 | 0,2-0,23 | 0,107-0,143 | 0,43-0,6 | nivel observado de 2004-2011, el máximo colombiano (la ECP nacional empieza en 2019, por eso su valor alto es el de 2019) |

«Alta internacional»: confianza interpersonal de Chile o Uruguay en la Encuesta Mundial de Valores (0,13-0,25). No entra a las 18 celdas; se corre aparte, con efectos de peldaño 3 y rango duplicado.

Parámetros del modelo: `M6.Tp`, confianza interpersonal (0-1); `M6.Ti`, confianza institucional (0-1); escalones históricos de −0,124 (2012-2013) y ×0,68 (2019-2021); `M6.mu`, peso del costo moral; libre de M6, calibrado con la evasión del IVA de 2016 (23,4 %), con un prior de la brecha 07 de −1,0 logit de incumplir por unidad de confianza institucional (rango 0 a −2,4; asociación de conducta en la Encuesta de Cultura Ciudadana de 2009-2019, peldaño 5, con signo que se invierte entre ciudades); canal moral por mensaje, a lo sumo +1,4 puntos de cumplimiento frente a +3,2 de la disuasión (metaanálisis de ensayos, peldaño 3); `M6.lambda_i`, velocidad de ajuste de Ti: 0 (dato: sin recuperación en diez años), 0,03 central y 0,10 alto (supuestos); libre de M6; `M6.rho_r`, reciprocidad medida en veredas colombianas, 0,25-0,39; no cambia entre celdas; `M2.kappa_T`, PTF por punto de Tp a diez años: 0 / 0,007 / 0,035, peldaño 3 y mediado por la calidad jurídica: no se suma con el canal justicia → PTF. Fuente: T09 P1, P7 y P8; D5 (Latinobarómetro); cálculo propio del compuesto.

**Por qué la confianza se clasifica con la institucional.** Es la única de las tres que tiene serie anual comparable desde 1996, y es la que se mueve por saltos que no se recuperan (−12,4 puntos en el índice LAPOP de 2012 a 2013; ×0,68 en la ECP entre 2019 y 2021; T09 P1). La interpersonal no empalma entre encuestas, y la moral declarada se mueve en sentido contrario (T09 P4.3 y P6.1).

### 1.4 La malla de 18 celdas

- **Ejes:** favorabilidad (3) × gobernabilidad (3) × confianza (2), en diseño fraccionado y con emuladores (ARQUITECTURA-MOTOR §2.8); ensamble de 50 conjuntos × 5 semillas para decidir.
- **Modos:** emergente (la gobernabilidad sale de M5, M3 y M4 y se clasifica con la regla G1-G5) y condicionado (la gobernabilidad se fija con los parámetros de su nivel, como una intervención).
- **Choques:** La malla se cruza con trayectorias de choques exógenos de M1 (precios del café, el petróleo, el carbón y el oro; tasa de la Reserva Federal; clima; sismos; COVID; migración venezolana desde 2015). Los semiendógenos (EMBI y calificaciones; certificación, ayuda y preferencias de EE. UU.; comercio con Venezuela; precio de la coca; condicionalidad del FMI) responden a las medidas y se reportan como canal de la política, no como fuerza externa.
- **Robustez:** ARQUITECTURA-MOTOR §3 (Q7): mejora la riqueza y la distribución en al menos 80 % de los casos sin subir la violencia (M4) ni la protesta (M5), y en la prueba de estrés del zoom no sube el default frente al statu quo pareado más que el error Monte Carlo. Orden por arrepentimiento máximo, diciendo qué parte depende de efectos de peldaño 3 o 5.
- **Dos ventanas de adopción.** Para las medidas que pasan por el Congreso, la factibilidad se calcula dos veces: en la primera legislatura, cuando manda la favorabilidad (la tributaria y la ley del plan de 2022 salieron en unos tres meses), y en el resto del periodo, cuando manda además la gobernabilidad (la pensional tardó ≈ 16 meses y la laboral ≈ 27, con la coalición en 19-48 %; T06 P5).

## 2. Los gobiernos de 1970 a 2026 en los ejes (análogos históricos)

### 2.1 Clasificación

| Periodo | Plan | Favorabilidad | Gobernabilidad | Confianza | Celda de la malla | Certeza | T06 (F / G) | F con R2 (gabinete) | F con R3 (techo) | G con insumos |
|---|---|---|---|---|---|---|---|---|---|---|
| 1970-1974 | Las Cuatro Estrategias | media | media | sin dato | F media · G media · C sin dato | baja | media / media | media | media | media |
| 1974-1978 | Para Cerrar la Brecha | alta | baja | sin dato | F alta · G baja · C sin dato | baja | alta / media | alta | alta | baja |
| 1978-1982 | Plan de Integración Nacional | alta | media | sin dato | F alta · G media · C sin dato | media | alta / media | alta | alta | media |
| 1982-1986 | Cambio con Equidad | media | media | sin dato | F media · G media · C sin dato | media | media / media | alta ¹ | alta | media |
| 1986-1990 | Plan de Economía Social | alta | baja | sin dato | F alta · G baja · C sin dato | media | alta / media | alta | alta | media |
| 1990-1994 | La Revolución Pacífica | alta | media | sin dato | F alta · G media · C sin dato | media | alta / alta | alta | alta | alta |
| 1994-1998 | El Salto Social | alta | baja | media | F alta · G baja · C intermedia | media | alta / baja | alta | alta | baja |
| 1998-2002 | Cambio para Construir la Paz | baja | baja | baja | F baja · G baja · C baja | media | baja / baja | alta ¹ | alta | baja |
| 2002-2006 | Hacia un Estado Comunitario | media | alta | alta | F media · G alta · C alta | media | media / alta (con costo) | media ¹ | media | alta |
| 2006-2010 | Estado Comunitario: Desarrollo para Todos | alta | alta | alta | F alta · G alta · C alta | media | alta / alta (con costo) | media ¹ | alta | media |
| 2010-2014 | Prosperidad para Todos | alta | alta | media | F alta · G alta · C intermedia | media | alta / alta | alta | alta | alta |
| 2014-2018 | Todos por un Nuevo País | media | media | media | F media · G media · C intermedia | media | media / media | alta ¹ | alta | media |
| 2018-2022 | Pacto por Colombia, Pacto por la Equidad | alta | media | baja | F alta · G media · C baja | baja | media / media-baja | baja ¹ | alta | media |
| 2022-2026 | Colombia, Potencia Mundial de la Vida (solo laboratorio, D11) | alta | baja | baja | F alta · G baja · C baja | media | alta (2022-2023), media y luego baja (2023-2026) / media | alta ¹ | alta | baja |
| 2026-2030 | Colombia, la Patria Milagro (en preparación) (solo laboratorio, D11) | media | sin dato | sin dato | sin celda (gobernabilidad sin dato) | baja | baja con el partido propio; alta posible con la coalición; un nivel menos por el margen / sin dato | baja ¹ | media | sin dato |

**Reglas únicas (brecha 07).** La columna «Favorabilidad» usa la regla de esta síntesis, que toma la coalición documentada en D5 y el partido propio como piso donde no la había. Con una regla única cambian de nivel 6 gobiernos con R2 (partidos con ministro en los 90 primeros días; PresCab y WhoGov) y 3 con R3 (techo documentado). 1998-2002 deja de ser «baja» con cualquier regla de coalición. ¹ = nivel que depende de la regla o de un umbral. «G con insumos» es la mediana de G1, G4 y G5, sin las subdimensiones que son salidas del modelo (G2, ejecución; G3, orden público): cambian 3 de 14 (1986-1990, 1990-1994 y 2006-2010). Qué regla define la celda observada queda como decisión (sección 6).

### 2.2 Subdimensiones

«−1» en F2 = el nivel baja uno por margen estrecho o denuncia de fraude; «0» = sin ajuste.

| Periodo | F1 | F2 | F3 | G1 Congreso | G2 Ejecución | G3 Orden público | G4 Cortes | G5 Territorios | G (mediana) |
|---|---|---|---|---|---|---|---|---|---|
| 1970-1974 | alta | −1 | sin dato | media | sin dato | media | alta | media | media |
| 1974-1978 | alta | 0 | sin dato | media | baja | media | baja | baja | baja |
| 1978-1982 | alta | sin dato | sin dato | media | media | baja | baja | media | media |
| 1982-1986 | media | sin dato | sin dato | media | baja | baja | media | media | media |
| 1986-1990 | alta | sin dato | sin dato | media | baja | baja | alta | baja | baja |
| 1990-1994 | alta | sin dato | sin dato | alta | media | media | alta | media | media |
| 1994-1998 | alta | sin dato | media | baja | media | baja | baja | media | baja |
| 1998-2002 | baja | sin dato | baja | baja | baja | baja | baja | baja | baja |
| 2002-2006 | sin dato | 0 | alta | alta | baja | alta | media | alta | alta |
| 2006-2010 | alta | 0 | alta | alta | alta | alta | baja | media | alta |
| 2010-2014 | alta | 0 | alta | alta | alta | alta | alta | baja | alta |
| 2014-2018 | media | 0 | baja | media | alta | alta | media | media | media |
| 2018-2022 | alta | 0 | baja | media | media | baja | media | baja | media |
| 2022-2026 | alta | 0 | sin dato | media | baja | media | baja | baja | baja |
| 2026-2030 | alta | −1 | sin dato | sin dato | sin dato | sin dato | sin dato | sin dato | sin dato |

### 2.3 Evidencia por gobierno

**1970-1974 · «Las Cuatro Estrategias».** F media; G media; C sin dato.

- *Favorabilidad.* s = 0,678 (bloque del Frente Nacional sin la ANAPO: 80 de 118 senadores; D5). La ANAPO denunció fraude y la elección arrancó con estado de sitio y toque de queda (ficha 1970 §7; T06 P1): un nivel menos.
- *Gobernabilidad.* G1 media: UPAC por decreto y Banco de la República por ley, pero ninguna de las tres reformas con perdedores claros (urbana, tasa educativa, sociedades) pasó (ficha 1970 §12; T06 P3). G2 sin dato cuantitativo (la ficha pone la ejecución como causa de peso 3). G3 media: homicidios 17,5 (1972) → 19,3 (1974); secuestros con cifras pequeñas. G4 alta: sin caída documentada (certeza baja). G5 media: estado de sitio en 1970 y Acuerdo de Chicoral, con el que los gremios agrarios cambiaron la regla de tierras.
- *Confianza.* Sin encuestas antes de 1996 (T09 P1.3).

**1974-1978 · «Para Cerrar la Brecha».** F alta; G baja; C sin dato.

- *Favorabilidad.* s = 0,92 (los dos partidos, por el art. 120 de la Constitución de 1886: 103 de 112 senadores; D5); la mayor votación hasta entonces, 56 % (ficha 1974 §7).
- *Gobernabilidad.* G1 media: reforma tributaria por emergencia económica en 1974, aliviada luego por la Ley 49 de 1975 (T06 P3). G2 baja: el DRI cubrió 18.833 de 83.000 beneficiarios (23 %) y la inversión del GNC bajó de 2,75 % a 2,14 % del PIB (ficha 1974 §4 y §12). G3 media: homicidios 19,3 → 22,2 (+15 %), con estado de sitio desde 1976; secuestros a la baja, con cifras pequeñas. G4 baja: la Corte Suprema hundió la «Pequeña Constituyente» (ficha 1974 §7). G5 baja: 797 protestas en 1975 y paro cívico nacional de 1977 con 33 muertos (T06 P6); la ficha da peso 4 a la coordinación de los programas rurales.
- *Confianza.* Sin encuestas.

**1978-1982 · «Plan de Integración Nacional».** F alta; G media; C sin dato.

- *Favorabilidad.* s = 0,991 por el art. 120 (partido propio con 55,4 % del Senado; D5, T06 P2). Margen de la elección: sin dato en las fichas.
- *Gobernabilidad.* G1 media (T06: Estatuto de Seguridad; la Misión Bird-Wiesner no se adoptó). G2 media: la inversión ejecutada fue cerca de 75-78 % de la meta en 1980-1981 (Clavijo, vía ficha 1978 §5), pero 42,7 % de los gastos más reservas de inversión de 1979 quedó en reservas y las adiciones no tenían tope (T13 P3). G3 baja: homicidios 22,2 (1977) → 37,7 (1981); secuestros de 24 a 264. G4 baja: la Corte Suprema declaró inexequible en 1981 la reforma constitucional de 1979 (ficha 1978 §9, sin fuente primaria). G5 media (coordinación con peso 3).
- *Confianza.* Sin encuestas.

**1982-1986 · «Cambio con Equidad».** F media; G media; C sin dato.

- *Favorabilidad.* Partido propio con 43 % del Senado, frente a un Congreso de mayoría del otro partido; la coalición efectiva no está documentada (D5, T06 P2). Corrección (brecha 07): con los partidos que tuvieron ministro en los 90 primeros días (PresCab), la coalición suma 91,2 % del Senado (PL + PC; alta), y 98,2 % con el Nuevo Liberalismo; solo el partido propio la deja en media.
- *Gobernabilidad.* G1 media (T06: amnistía de 1982 y acuerdos de La Uribe; la reforma tributaria se rehízo por ley; elección popular de alcaldes y cesión del IVA en 1986). G2 baja: la inversión pública del nivel nacional quedó por debajo de la meta (ficha 1982 §4). G3 baja: homicidios 37,7 → 47,8 (+27 %); secuestros 264 → 327; toma del Palacio de Justicia en 1985. G4 media: la Corte Suprema tumbó en febrero de 1983 los artículos centrales del decreto de emergencia tributaria (ficha 1982 §9). G5 media.
- *Confianza.* Sin encuestas.

**1986-1990 · «Plan de Economía Social».** F alta; G baja; C sin dato.

- *Favorabilidad.* s = 0,509, con un gabinete de un solo partido («gobierno-oposición»; D5, T06 P1).
- *Gobernabilidad.* G1 media: la reforma constitucional se hundió en el Congreso y la ficha da a la gobernabilidad peso 4 (ficha 1986 §11). G2 baja: crédito externo contratado tarde; en 1988 el PNR tuvo en el presupuesto básico 20 % de su cuota; la inversión pública cayó 19 % real (ficha 1986 §5-§6). G3 baja: homicidios 47,8 → 75,0; desplazamiento ×2,3; secuestros ×2,4. G4 alta: sin caída de normas centrales del gobierno (la Corte Suprema tumbó en 1989 la facultad de armar civiles, que el gobierno ya había suspendido). G5 baja: la ficha da peso 4 a la coordinación nación-territorio, y hubo violencia sistemática contra la Unión Patriótica (T06 P3).
- *Confianza.* Sin encuestas.

**1990-1994 · «La Revolución Pacífica».** F alta; G media; C sin dato.

- *Favorabilidad.* s = 0,579 al posesionarse; tras la revocatoria del Congreso, 0,637 desde 1991 con la Alianza Democrática M-19 (D5).
- *Gobernabilidad.* G1 alta: Constitución de 1991, apertura y leyes 50 de 1990, 9 de 1991, 31 de 1992, 60 y 100 de 1993 (T06 P3). G2 media: la inversión del GNC quedó en 79-99 % de lo previsto y hubo racionamiento eléctrico en 1992-1993 por mala planeación y ejecución del sector (ficha 1990 §5 y §11). G3 media: homicidios 75,0 → 77,1, con el pico de 85,9 en 1991; desplazamiento +41 %; secuestros −60 %. G4 alta: sin caída de normas centrales. G5 media: descentralización de 1991-1993 sin paro nacional.
- *Confianza.* Sin encuestas (el corte de 1997 de BARCAS da el índice institucional más alto de sus cuatro cortes, pero es posterior).

**1994-1998 · «El Salto Social».** F alta; G baja; C media.

- *Favorabilidad.* s = 0,549 (D5). Aprobación de 1995: 53,5 % (EAD). Margen de la segunda vuelta: sin dato en las fichas.
- *Gobernabilidad.* G1 baja: crisis de legitimidad del Proceso 8000 (preclusión en la Cámara 111-43); reformas tributarias en dos entregas, 1995 y 1997 (T06 P3; ficha 1994 §7). G2 media, como cota superior: el DNP cuenta 79 % del plan ejecutado, pero suma lo apropiado para 1998 sin pagar; en 1995 se había ejecutado 18,2 % (ficha 1994 §5). G3 baja: homicidios −21 %, pero desplazamiento ×4,2 y secuestros ×9,8 (D3). G4 baja: la Corte tumbó la emergencia económica de 1997 (C-122/97) y frenó privatizaciones en 1995 (ficha 1994 §7). G5 media (coordinación nación-territorio con peso 3). La descertificación de EE. UU. de 1996 y 1997 es un choque semiendógeno, no externo.
- *Confianza.* Media: Latinobarómetro 1996 en el tercil bajo, 1997 en el alto y 1998 en el medio (tres puntos; certeza baja). Encuesta Mundial de Valores 1998: 10,7 %.

**1998-2002 · «Cambio para Construir la Paz».** F baja; G baja; C baja.

- *Favorabilidad.* Partido propio con 14,7 % del Senado; el bloque mayoritario (47,1 %) no era de gobierno y la coalición efectiva no está documentada (D5). Aprobación de 1999: 35,9 % (EAD). Corrección (brecha 07): con los partidos que tuvieron ministro en los 90 primeros días (PresCab), la coalición suma 61,8 % del Senado (PL 48 + PC 15 de 102; alta); Freudenreich (2016) la codifica en 70,8 % de la Cámara. Solo el partido propio la deja en baja, y esa regla no discrimina después de 1998.
- *Gobernabilidad.* G1 baja: emergencia económica de 1998 e impuesto a las transacciones financieras; dificultad para pasar la tributaria de 2000; zona de distensión de 1998-2002 (T06 P3). G2 baja: obligado 65,1 % de lo apropiado en 2000-2002 y 14,2 % sin comprometer (T13 P3). G3 baja: homicidios +15 %, desplazamiento ×3 y secuestros +38 %, hasta el máximo de 4.162 en 2002. G4 baja: la ley del plan (Ley 508 de 1999) cayó entera por vicios de forma (C-557/00) y el sistema UPAC cayó en la Corte en 1999 (la sentencia no está verificada; T06). G5 baja: crisis fiscal territorial que llevó a la Ley 617 de 2000 y al Acto Legislativo 01 de 2001.
- *Confianza.* Baja: Latinobarómetro 2000 en el tercil medio; 2001 y 2002 en el bajo.

**2002-2006 · «Hacia un Estado Comunitario».** F media; G alta; C alta.

- *Favorabilidad.* Sin partido propio con curules; la coalición se armó después de la elección y su tamaño no está documentado (D5): media según T06. Aprobación de 2003: 62,1 % (EAD), por lo que la variante la sube a alta. Brecha 07: con los partidos que tuvieron ministro en los 90 primeros días, 41,2 % del Senado (PC 13 + PL 29; media), pero 12,7 % (baja) con un umbral de 10 % de los ministro-días o una ventana de 365 días: nivel no robusto.
- *Gobernabilidad.* G1 alta (T06 «alta con costo»: impuesto al patrimonio, reformas laboral y pensional, reelección; el referendo de 2003 fracasó, con 14 de 15 preguntas sin quórum). G2 baja: obligado 66,0 % en 2003-2006, con reservas de 26-31 %, por encima del tope legal de 15 % (T13 P3). G3 alta: homicidios −42 %, desplazamiento −40 %, secuestros −82 %. G4 media: 8 de 137 artículos de la Ley 812 cayeron por unidad de materia (T01 P4; D5 da de 6 a 8). G5 alta: superávit territorial desde 2004 con la Ley 617 y fuerza pública en todos los municipios (ficha 2002 §4).
- *Confianza.* Alta: Latinobarómetro 2003 en el tercil bajo y 2004-2006 en el alto; LAPOP 2004-2006, apoyo a la democracia de 71-74 %.

**2006-2010 · «Estado Comunitario: Desarrollo para Todos».** F alta; G alta; C alta.

- *Favorabilidad.* s = 0,52 en el núcleo de tres partidos (≈ 0,68 con la coalición ampliada, sin verificar; D5); reelección con 62,35 % de los votos (T06). Aprobación de 2007: 63,0 % (EAD). Brecha 07: con los partidos que tuvieron ministro (PU y PC; Cambio Radical no tuvo ministro), 37,3 % del Senado (media); con el techo documentado, 52,0 % (alta). Nivel no robusto.
- *Gobernabilidad.* G1 alta (T06 «alta con costo»: ley del plan, reforma del SGP de 2007 y tributaria de 2006; 68 congresistas vinculados a la parapolítica a julio de 2008, investigados y no condenados). G2 alta: obligado 82,8 % (T13). G3 alta: homicidios −16 %, desplazamiento −49 %, secuestros −47 %. G4 baja: la Corte tumbó el referendo de la segunda reelección (C-141/10). G5 media (coordinación con peso 3).
- *Confianza.* Alta: 2007-2010 en el tercil alto; índice LAPOP de 49-52 %, el máximo de la serie.

**2010-2014 · «Prosperidad para Todos».** F alta; G alta; C media.

- *Favorabilidad.* s = 0,824 en cinco partidos (supuesto de composición de T06; otra fuente da ≈ 0,75; D5). Aprobación de 2011: 62,2 % (EAD).
- *Gobernabilidad.* G1 alta (T06: ley de víctimas y tierras, regla fiscal, reforma de regalías y Ley 1607 de 2012). G2 alta: obligado 86,7 % (T13). G3 alta: homicidios −17 % y secuestros −71 %, aunque el desplazamiento subió 27 %. G4 alta: ninguno de los 276 artículos de la Ley 1450 cayó por unidad de materia (T01 P4; D5 da de 0 a 1). G5 baja: paros estudiantil (2011), agrario (2013) y minero; la ficha da peso 4 a la coordinación nación-territorio (competencias del SGR sin capacidad municipal).
- *Confianza.* Media: 2011 en el tercil medio, 2012 en el alto, 2013 y 2014 en el medio; quiebre de 2012 a 2013 en el índice LAPOP (−12,4 puntos).

**2014-2018 · «Todos por un Nuevo País».** F media; G media; C media.

- *Favorabilidad.* s = 0,461 en tres partidos (D5). Aprobación de 2015: 39,2 % (EAD), por lo que la variante la baja a baja. Brecha 07: con los partidos que tuvieron ministro (PU, PC, PL y CR), 63,7 % del Senado (alta); D5 excluye al Partido Conservador (46,1 %).
- *Gobernabilidad.* G1 media (T06: plebiscito perdido el 2-oct-2016, con 50,21 % por el No; acuerdo refrendado en el Congreso; Ley 1819 de 2016). G2 alta: obligado 84,9 % (T13). G3 alta: homicidios −17 %, desplazamiento −42 %, secuestros −6 %. G4 media: 3 a 5 de 267 artículos de la Ley 1753 cayeron (T01). G5 media: paros regionales de 2016-2017 (T07) y coordinación con peso 3.
- *Confianza.* Media: 2015, 2016 y 2018 en el tercil medio y 2017 en el bajo; el apoyo a la democracia cayó de 69,0 % a 47,1 % entre 2014 y 2016 (T09).

**2018-2022 · «Pacto por Colombia, Pacto por la Equidad».** F alta; G media; C baja.

- *Favorabilidad.* s = 0,583 con cuatro partidos, un supuesto sin verificar al que D5 da confianza baja: alta por la regla. T06 la deja en media, y la aprobación de 2019, 36,5 % (EAD), también la baja a media en la variante. Es la celda más frágil de la serie. Corrección (brecha 07): el 0,583 es la coalición que se alcanza en 2021 (WhoGov: 32,4 % en 2019, 45,4 % en 2020 y 58,3 % en 2021-2022); al posesionarse, los partidos con ministro (CD y PC) sumaban 30,6 % (33 de 108): baja con la regla del gabinete. Nivel no robusto.
- *Gobernabilidad.* G1 media (T06 «media-baja»: la Ley 1943 cayó y se rehízo como Ley 2010 de 2019; la reforma de 2021 se retiró a los cinco días y se aprobó una versión reducida; el Congreso rechazó las objeciones a la ley de la JEP). G2 media: obligado 78,4 % (T13). G3 baja: homicidios +5 %, desplazamiento +70 %, secuestros ×2,3. G4 media: C-481/19 tumbó la Ley 1943, y 14 a 15 de 336 artículos de la Ley 1955 cayeron (T01 P4; D5 da de 13 a 15). G5 baja: paros nacionales de 2019 y 2021 (entre 42 y 67 muertos en 2021 según la fuente; T06 P6).
- *Confianza.* Baja: Latinobarómetro 2020 en el tercil bajo; la confianza institucional de la ECP se multiplicó por 0,68 entre 2019 y 2021 (T09).

**2022-2026 · «Colombia, Potencia Mundial de la Vida».** F alta; G baja; C baja.

- *Favorabilidad.* s = 0,546 al posesionarse (0,71 con dos bancadas más; D5). No hay aprobación comparable: la EAD termina en 2021. Brecha 07: con los partidos declarados «de gobierno» ante el CNE, 71,3 % al inicio. Aprobación 2022-2026 (brecha 07 §6): no hay serie, pero sí una banda: 48-56 % al inicio, 26-38 % en 2023 y 26-36 % en 2024 (puente de Latinobarómetro y LAPOP a la escala del EAD, ±13-15 puntos), 27-29 % a mediados de 2025 (Invamer) y 40-55 % en el primer semestre de 2026 según la casa; el rebote de 2026 es hipótesis.
- *Gobernabilidad.* G1 media (T06: tributaria en ≈ 3 meses y ley del plan en 3; pensional en ≈ 16 y laboral en ≈ 27; reforma de salud archivada dos veces; leyes de financiamiento hundidas; la coalición pasó de 55-71 % a 19-35 % en 2,4 años). G2 baja: obligado 64,2 % en 2023-2025 y 57 % en 2024 (T13). G3 media: homicidios +6 %, desplazamiento −1 %, secuestros +10 %, mientras los integrantes de grupos armados pasaron de ≈ 15.120 a ≈ 29.000 (T12). G4 baja: la Corte tumbó la emergencia económica de diciembre de 2025 y 11 a 12 de 372 artículos de la Ley 2294 (T01 P4; D5 da de 7 a 10; ficha 2022 §9). G5 baja: 17 gobernadores anunciaron en enero de 2026 que no acatarían los decretos de la emergencia (T06 P10).
- *Confianza.* Baja: Latinobarómetro 2023 y 2024 en el tercil bajo; ECP 2023: 15,2 % confía mucho, en promedio, en 15 instituciones (T09).
- *Tramos.* T06 divide el periodo en ago-2022 a abr-2023 (coalición de 55-71 %), may-2023 a dic-2024 (31-48 %) y desde ene-2025 (19-35 %). Por definición, la favorabilidad es la del inicio; la pérdida de coalición entra en G1.

**2026-2030 · «Colombia, la Patria Milagro (en preparación)».** F media; G sin dato; C sin dato.

- *Favorabilidad.* Coalición «con alianzas» de 63 de 103 senadores (0,612; ficha de gobierno de Wikipedia, sin acta formal; D5 le da confianza baja): alta; margen de 0,96 puntos en la segunda vuelta: un nivel menos. El partido propio tiene 3,9 % del Senado. La aprobación no tiene serie: la encuestadora de referencia dejó de publicarla por la ley de encuestas (T06 P6). Corrección (brecha 07): el 0,612 incluye a los partidos de apoyo legislativo (La U, Liberal y PDC); los siete partidos de gobierno de la ficha suman a lo sumo 38 de 103 (36,9 %): media −1 por el margen = baja con la regla del gabinete. Nivel no robusto.
- *Gobernabilidad.* Sin dato: cuatro meses de gobierno; las Bases del plan se presentaron el 13-nov-2026 y el proyecto de ley se anuncia para el 7-feb-2027 (ficha 2026 §1).
- *Confianza.* Sin dato: Latinobarómetro 2025-2026 se levantó antes de la segunda vuelta (T09).

Las tendencias de orden público son cálculo propio con `datos/colombia_historico.json` (homicidios, desplazamiento del RUV y secuestros del CNMH; inicio = año de la posesión o el último dato anterior, fin = último año del periodo con dato). La ejecución de 2000-2025 viene de T13 P3; antes de 2000, de las fichas de plan. La confianza, del compuesto descrito en 1.3 con `datos/politica_gobernabilidad.json` y la Tabla 1 de T09.

### 2.4 Sensibilidad: dónde cambia la celda

- **Gobernabilidad compuesta frente a la legislativa de T06.** Difieren en 1974-1978, 1986-1990, 1990-1994 y 2022-2026. En 1974-1978 y 1986-1990 la composición baja a baja por ejecución, orden público y territorios; en 1990-1994 queda en media, no alta, porque la ejecución y el orden público fueron medios (pico de homicidios de 1991, racionamiento de 1992-1993); en 2022-2026 baja a baja por ejecución, cortes y territorios. La columna de T06 sigue siendo la subdimensión G1 y la salida legislativa de M5.
- **Favorabilidad con la aprobación (variante).** La celda cambia en tres gobiernos: 2002-2006 sube a alta (62,1 % de aprobación en 2003), 2014-2018 baja a baja (39,2 % en 2015) y 2018-2022 baja a media (36,5 % en 2019). Los umbrales de 40 % y 55 % son de esta síntesis; 2014-2018 queda a menos de un punto del umbral.
- **Datos frágiles.** La brecha 07 midió las coaliciones con una regla única: la de 2018-2022 (0,583) es la de 2021 y al posesionarse era 0,306; la de 2026-2030 (0,612) incluye apoyo legislativo y el núcleo de gobierno suma a lo sumo 0,369; la de 2002-2006 es 0,412 o 0,127 según el umbral de ministro-días. Los cuatro gobiernos con nivel no robusto (2002, 2006, 2018 y 2026) son los de gabinetes con independientes; las declaraciones ante el CNE (Ley 1909) siguen sin abrirse. El margen de la segunda vuelta de 1994 no está en las fichas: si fuera menor de 2 puntos, 1994-1998 bajaría a favorabilidad media.
- **Confianza.** Con otra regla (promedio del periodo y cortes de ±0,5 desviaciones estándar en vez de terciles por año), 2002-2006 pasaría a media (su compuesto es +0,42) y 2014-2018 a baja (−0,65); los demás no cambian. El nivel de 1994-1998 se apoya en tres puntos de una sola encuesta.
- **Orden público.** El umbral de ±15 % pone justo en el borde a 1974-1978 (+15,0 % en homicidios) y a 2006-2010 (−16 %).
- **Gobernabilidad con solo insumos (brecha 07).** Con G1, G4 y G5 (Congreso, cortes y territorio), sin las salidas de M3 y M4, cambian 3 de 14 gobiernos: 1986-1990 de baja a media, 1990-1994 de media a alta y 2006-2010 de alta a media. La G de la síntesis coincide con la de insumos en 11 de 14 y con la de salidas (G2 y G3) en 9 de 14; la correlación de rangos entre la de insumos y la de salidas es 0,48. La circularidad pesa sobre todo en H02 (sección 5).

### 2.5 Qué celdas tienen análogo

| Favorabilidad · Gobernabilidad | C baja | C alta | C intermedia (historia) | C sin dato (1970-1994) |
|---|---|---|---|---|
| F alta · G alta | — | 2006-2010 | 2010-2014 | — |
| F alta · G media | 2018-2022 | — | — | 1978-1982, 1990-1994 |
| F alta · G baja | 2022-2026 | — | 1994-1998 | 1974-1978, 1986-1990 |
| F media · G alta | — | 2002-2006 | — | — |
| F media · G media | — | — | 2014-2018 | 1970-1974, 1982-1986 |
| F media · G baja | — | — | — | — |
| F baja · G alta | — | — | — | — |
| F baja · G media | — | — | — | — |
| F baja · G baja | 1998-2002 | — | — | — |

Hay 5 celdas con un análogo directo (con la confianza medida) de 18, y 6 de los 9 pares de favorabilidad y gobernabilidad tienen algún análogo. Con la variante de la favorabilidad, 2018-2022 pasa a «F media · G media · C baja» y 2002-2006 a «F alta · G alta · C alta».

**Con una regla única de coalición (brecha 07; G de la síntesis).**

| Favorabilidad · Gobernabilidad | Con R2 (gabinete a 90 días) | Con R3 (techo documentado) |
|---|---|---|
| F alta · G alta | 2010-14 | 2006-10, 2010-14 |
| F alta · G media | 1978-82, 1982-86, 1990-94, 2014-18 | 1978-82, 1982-86, 1990-94, 2014-18, 2018-22 |
| F alta · G baja | 1974-78, 1986-90, 1994-98, 1998-02, 2022-26 | ídem R2 |
| F media · G alta | 2002-06, 2006-10 | 2002-06 |
| F media · G media | 1970-74 | 1970-74 |
| F media · G baja | — | — |
| F baja · G alta | — (2002-06 en la variante con umbral de 10 %) | — |
| F baja · G media | 2018-22 | — |
| F baja · G baja | — | — |
| Pares F × G con análogo | 6 de 9 (7 con la variante) | 5 de 9 |

Con la confianza medida, las celdas de 18 con análogo pasan de 5 a 3 con R2 (4 con la variante de 2002) y a 4 con R3. Con R2 son F alta · G baja · C baja (1998-02 y 2022-26), F baja · G media · C baja (2018-22) y F media · G alta · C alta (2002-06 y 2006-10). **La celda F baja · G baja · C baja, la única que tenía un análogo de favorabilidad baja, queda vacía con R2 y con R3.** Con la G de insumos y R2, F alta · G alta pasa a 2 gobiernos (1990-94 y 2010-14) y 2006-10 pasa a F media · G media. Lo que el modelo diga de las celdas sin análogo sigue siendo extrapolación (H14).

## 3. Catálogo de medidas candidatas

### 3.1 Qué señalan los contrafactuales de las fichas

Conteo propio sobre la columna «palanca o mecanismo» de la sección 12 de las 15 fichas de plan (74 contrafactuales; búsqueda de las claves en el texto, así que es orientativo). Número de planes en los que aparece cada palanca al menos una vez:

| Palanca o mecanismo | Planes (de 15) |
|---|---|
| ingresos (vat, corpTax, payrollTax, enforcement, targetRevenue, royalty) | 14 |
| rigidez o transferencias | 14 |
| ahorroBonanza | 11 |
| ejecucion | 11 |
| capacidadTerritorial | 11 |
| estabilidadReglas | 11 |
| gobernabilidad | 9 |
| conflicto, ilegal o security | 8 |
| cumplimiento | 8 |
| infra, education o health | 6 |
| justicia | 5 |
| regulation, tariff, competition o tipo de cambio | 5 |
| tierra | 4 |
| confianza | 4 |
| fuga | 3 |

Casi todos esos contrafactuales son «techo». Por eso el catálogo no se limita a lo que tiene un estudio: la historia apunta a medidas (ahorro de bonanzas, rigidez, estabilidad de reglas, capacidad territorial) que en Colombia no tienen evaluación de impacto.

### 3.2 Cómo se lee cada medida

- **Evidencia:** calidad (experimental, cuasiexperimental, observacional, opinión o «sin evidencia de impacto»), peldaño, etiqueta («efecto», «techo» o «intervalo ancho») y rol del estudio en el banco.
- **Costo fiscal:** % del PIB por año; positivo es costo neto y negativo, ingreso neto. Si solo hay un total de varios años, va en la nota.
- **Factibilidad por celda.** Regla ordinal, fijada antes de correr el modelo. La adopción por instrumento y nivel del eje es:

| Instrumento | F alta | F media | F baja | G alta | G media | G baja |
|---|---|---|---|---|---|---|
| gestión administrativa | alta | alta | alta | alta | alta | media |
| decreto | alta | alta | media | alta | alta | media |
| presupuesto | alta | media | media | alta | media | media |
| ley | alta | media | baja | alta | media | baja |
| acto legislativo | media | baja | baja | media | baja | baja |

  Con perdedores concentrados y organizados, la columna de favorabilidad baja un nivel si F no es alta. En el resto del periodo, la adopción es la menor entre la de F y la de G; en la primera legislatura solo cuenta F. Si la medida tiene un costo visible para la mayoría, con confianza baja la adopción baja un nivel (hipótesis, apoyada en un caso: el retiro de la reforma de 2021). «Viable» es adopción media o alta. Probabilidades indicativas: alta ≈ 0,80, media ≈ 0,55, baja ≈ 0,30 (T06 P12, n < 10); el conteo de la brecha 07 no las reproduce (sección 1.1). Excepción conocida: el Acto Legislativo 01 de 2001 pasó con favorabilidad baja, en crisis y con programa del FMI.
- **Eficacia:** cuánto depende de la gobernabilidad y de la confianza (baja, media o alta), con su razón. La factibilidad dice si se adopta; la eficacia, si funciona una vez adoptada.
- **Clase de hipótesis:** se deriva de las dos anteriores con una regla (sección 5): robusta si es viable en al menos 12 de 18 celdas, su eficacia no depende alto de G ni de C y tiene efecto identificado de peldaño 2 o 3.

### 3.3 Tabla resumen

| ID | Medida | Calidad (peldaño) | Etiqueta | Costo fiscal | Rezago (años) | Celdas viables: resto / 1.ª legislatura | Eficacia depende de G / C | Clase de hipótesis |
|---|---|---|---|---|---|---|---|---|
| MED-01 | Fiscalización personalizada de la DIAN | experimental (2) | efecto | sin costo directo | 0,5 | 18 / 18 | media / media | robusta (candidata) |
| MED-02 | Factura y nómina electrónicas con cruces | cuasiexperimental en otro país (3) | efecto (otro país, rango duplicado) | ingreso neto de 0,2 a 1,1 % del PIB | 2 | 18 / 18 | media / media | robusta (candidata) |
| MED-03 | Tributaria progresiva de la renta de las personas | sin evidencia de impacto (simulación con microdatos tributarios) (5) | intervalo ancho para crecimiento e inversión | ingreso neto de 1,25 % del PIB | 1 | 4 / 6 | media / alta | solo con C alta; solo con F alta (adopción); ventana de la 1.ª legislatura |
| MED-04 | Revisión de los gastos tributarios | opinión de expertos (5) | techo | ingreso neto de 0,65 a 0,78 % del PIB | 1 | 4 / 6 | baja / media | solo con F alta (adopción); ventana de la 1.ª legislatura |
| MED-05 | Estabilidad de las reglas tributarias | sin evidencia de impacto (5) | intervalo ancho | sin costo directo | 3 | 8 / 12 | media / alta | solo con C alta; ventana de la 1.ª legislatura |
| MED-06 | Ahorro de bonanzas con regla | observacional (3) | techo | sin costo directo | 3 | 4 / 6 | media / media | solo con F alta (adopción); ventana de la 1.ª legislatura |
| MED-07 | Regla fiscal con consejo vinculante y aforo realista | observacional (contabilidad del CARF) (1) | techo | sin costo directo | 2 | 8 / 12 | media / media | ventana de la 1.ª legislatura |
| MED-08 | Flexibilizar la rigidez del gasto | sin evidencia de impacto (contabilidad) (1) | techo | sin costo directo | 1 | 1 / 3 | alta / media | solo con G alta; solo con F alta (adopción); ventana de la 1.ª legislatura |
| MED-09 | Atar el plan al presupuesto | sin evidencia de impacto (5) | techo | sin costo directo | 4 | 8 / 12 | alta / baja | solo con G alta; ventana de la 1.ª legislatura |
| MED-10 | Ejecutor único con meta y caja | observacional (comparación de casos, con contraejemplos) (1) | techo | sin costo directo | 2 | 18 / 18 | media / baja | robusta en adopción; eficacia sin efecto identificado |
| MED-11 | Estructuración previa de proyectos | observacional (1) | techo | sin dato | 3 | 18 / 18 | alta / baja | solo con G alta |
| MED-12 | Contratación competitiva | cuasiexperimental en otro país (calidad de la obra) (3) | intervalo ancho (autoinforme) | sin costo directo | 0,5 | 12 / 12 | media / media | robusta (candidata) |
| MED-13 | Auditorías aleatorias | experimental y cuasiexperimental en otros países (3) | efecto de otro país (rango duplicado), aplicado como cota porque la fuga no se mide | cota de 0,09 % del PIB por año | 1 | 18 / 18 | media / media | robusta (candidata) |
| MED-14 | Mérito en la dirección pública | cuasiexperimental en otro país (3) | efecto de otro país (rango duplicado) | cota de 0,008 % del PIB por año | 4 | 4 / 6 | media / baja | solo con F alta (adopción); ventana de la 1.ª legislatura |
| MED-15 | Capacidad estatal local | cuasiexperimental en Colombia (2) | efecto | sin dato | 5 | 18 / 18 | alta / media | solo con G alta |
| MED-16 | Catastro multipropósito y predial | sin evidencia de impacto en Colombia (5) | intervalo ancho | costo de 0,06 % del PIB por año | 4 | 18 / 18 | alta / alta | solo con G alta; solo con C alta |
| MED-17 | Descentralización con competencias | sin evidencia de impacto de la reforma (5) | intervalo ancho | costo de 0,4 a 0,5 % del PIB por año | 6 | 4 / 6 | alta / media | solo con G alta; solo con F alta (adopción); ventana de la 1.ª legislatura |
| MED-18 | Rebaja de aportes a la nómina | cuasiexperimental en Colombia (2) | efecto | sin dato | 1 | 4 / 6 | media / media | solo con F alta (adopción); ventana de la 1.ª legislatura |
| MED-19 | Regla del salario mínimo | observacional en Colombia (panel) (2) | efecto con rango ancho | sin costo directo | 2 | 8 / 9 | baja / media | intermedia |
| MED-20 | Reforma laboral de protección | analogía con las leyes 50 y 789, con signo (3) | intervalo asimétrico, signo negativo | costo de 0,2 a 0,3 % del PIB por año | 2 | 4 / 6 | media / baja | solo con F alta (adopción); ventana de la 1.ª legislatura |
| MED-21 | Transferencias focalizadas con pago digital | cuasiexperimental en Colombia (2) | efecto | costo de 0,24 a 1,8 % del PIB por año | 1 | 18 / 18 | baja / baja | robusta (candidata) |
| MED-22 | Pensión no contributiva | observacional (1) | contabilidad del ingreso | costo de 0,16 a 0,46 % del PIB por año | 0,5 | 18 / 18 | baja / baja | robusta en adopción; eficacia sin efecto identificado |
| MED-23 | Reforma pensional contributiva | sin evidencia de impacto (5) | intervalo ancho | costo de 0,2 a 0,8 % del PIB por año (central 0,4) | 2 | 3 / 6 | media / alta | solo con C alta; solo con F alta (adopción); ventana de la 1.ª legislatura |
| MED-24 | Reforma a la salud | evidencia parcial: aseguramiento subsidiado (2) y atención primaria en Brasil (3); la reorganización, sin evidencia (5) | asimétrico en la atención primaria; ancho en la reorganización | costo de 0,0 a 0,7 % del PIB por año (central 0,6) | 5 | 3 / 6 | alta / alta | solo con G alta; solo con C alta; solo con F alta (adopción); ventana de la 1.ª legislatura |
| MED-25 | Primera infancia integral | cuasiexperimental en Colombia (2) | efecto | gasto del programa de 0,33 a 0,44 % del PIB por año | 3 | 18 / 18 | alta / baja | solo con G alta |
| MED-26 | Jornada completa | cuasiexperimental en Colombia (efectos fijos de escuela) (2) | efecto | costo de 0,06 a 0,12 % del PIB por año (solo aulas) | 3 | 18 / 18 | alta / baja | solo con G alta |
| MED-27 | Educación superior de calidad para estudiantes pobres | cuasiexperimental en Colombia (crédito condonable) (2) | efecto | costo de 0,06 a 0,08 % del PIB por año | 6 | 18 / 18 | media / baja | robusta (candidata) |
| MED-28 | Reforma agraria y formalización | analogía con la adjudicación de baldíos (3) | asimétrico, con signo condicionado al latifundio | costo de 0,05 a 0,27 % del PIB por año (central 0,12) | 10 | 4 / 6 | alta / media | solo con G alta; solo con F alta (adopción); ventana de la 1.ª legislatura |
| MED-29 | Llegada integral del Estado | cuasiexperimental en Colombia (2) | efecto (deforestación) | techo de referencia de 0,34 a 0,94 % del PIB por año | 2 | 18 / 18 | alta / media | solo con G alta |
| MED-30 | Desminado humanitario | cuasiexperimental en Colombia (2) | efecto | sin dato | 1 | 18 / 18 | baja / baja | robusta (candidata) |
| MED-31 | Interdicción en vez de erradicación | observacional (modelo calibrado) y cuasiexperimental (aspersión) (2) | efecto (ancla del submódulo) | sin costo directo | 1 | 18 / 18 | media / baja | robusta (candidata) |
| MED-32 | Sustitución sin anuncio previo | cuasiexperimental en Colombia (2) | efecto, con signo contrario al buscado si se anuncia sin entregar | costo de 0,08 a 0,10 % del PIB por año | 1 | 18 / 18 | alta / alta | solo con G alta; solo con C alta |
| MED-33 | Justicia y Estado de derecho | sin evidencia de impacto en Colombia (3) | efecto de otro país, como cota (rango duplicado) | sin costo de la medida; gasto base de 0,957 % del PIB | 20 | 18 / 18 | alta / media | solo con G alta |
| MED-34 | Seguridad urbana focalizada | cuasiexperimental en Colombia (local) (2) | efecto (local) | costo marginal ≈ 0 (reasignación) | 2 | 18 / 18 | media / media | robusta (candidata) con condiciones (solo urbanismo social y veda de armas) |
| MED-35 | Competencia y menos trámites | observacional con supuestos (3) | techo | sin costo directo | 10 | 12 / 12 | media / baja | robusta en adopción; eficacia sin efecto identificado |
| MED-36 | Infraestructura estructurada | elasticidad de otros países (3) | efecto de otro país × ejecución observada (elasticidad 0,07-0,12; brecha 08) | costo de 0,35 % del PIB por año | 7 | 18 / 18 | alta / baja | solo con G alta |
| MED-37 | Cooperación local en recursos comunes | experimental en Colombia (juegos de campo) (2) | efecto (validez externa por probar) | sin costo directo | 1 | 18 / 18 | baja / alta | solo con C alta |

### 3.4 Las medidas, una por una

#### Familia A · Ingresos y cumplimiento tributario

**MED-01 · Fiscalización personalizada de la DIAN a deudores (aviso por correo electrónico y visita, en vez de carta)**

- **Mecanismo.** Sube la probabilidad percibida de sanción y el contacto directo con quien debe impuestos ya declarados; más deudores pagan. En M6 entra como respuesta del pago al contacto; en M2, como recaudo de deuda en mora.
- **En el modelo.** Palancas: enforcement: reasignar el contacto con los morosos de la carta al correo y a la visita. Mecanismos: cumplimiento: respuesta al contacto (T05-05), +0,04 con carta y +0,14-0,15 con correo o visita sobre una base de 0,05. Módulos: M6, M2. Canal único del banco: pago de deuda declarada en mora; no toca la evasión de lo no declarado.
- **Evidencia.** Calidad: experimental; peldaño 2; etiqueta: efecto. Efecto de la asignación sobre «pagó algo»: carta +4,2 puntos, correo +15,3, visita +13,6, sobre una base de 5 %; recaudo por intento ≈ USD 550 (carta), 590 (correo) y más de 2.000 (visita), con costo variable de USD 0,5, 0 y 8; solo llegaron 38 % de las cartas y 25 % de las visitas. Fuente: Ortega y Scartascini, IDB-WP-627 (2015), Tabla 2 (p. 15) y p. 20; versión de 2020. Fichas T05 P6.1 y T09 P4.3. Rol en el banco: ancla de M6 (ARQUITECTURA-MOTOR §4.1): fija el parámetro y no se usa para validar.
- **Costo fiscal y rezago.** Sin costo directo. Costo variable de USD 0 a 8 por intento: despreciable. Ingreso agregado sin dato causal; el plan de choque de la DIAN de 2025 apuntaba a 0,4 % del PIB (T05 P4.2), que no es un efecto medido. Rezago hasta el efecto: ≈ 0,5 años (rango 0-1); meses.
- **Factibilidad por escenario.** Instrumento: gestión administrativa; quién pierde: morosos (difusos). Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-alta-media | F media: alta-alta-media | F baja: alta-alta-media. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, media. Por qué: depende de la capacidad de la DIAN y de tener datos de contacto (la mitad de los contribuyentes no se pudo ubicar); el costo moral modula la respuesta, sin elasticidad colombiana.
- **Riesgos de captura o de incumplimiento.** Universalizar la visita puede perder efecto porque los contribuyentes ajustan su expectativa (lo advierten los autores); fiscalización selectiva o politizada; datos de contacto desactualizados; no alcanza la evasión de lo no declarado (IVA 23,6 % en 2017; renta de sociedades 31,6 % en 2019; T05).
- **Secuencia.** Fase 0. Año 1, con la actualización del RUT y de los datos de contacto; antes de cualquier reforma de tarifas (MED-03), para que la ley nueva llegue con capacidad de cobro.
- **Clase de hipótesis.** Robusta (candidata).

**MED-02 · Factura electrónica, nómina electrónica y cruce de información**

- **Mecanismo.** Deja rastro de cada venta y de cada pago laboral; sube la detección de la evasión. En M2 el recaudo es tasa × base × (1 − evasión).
- **En el modelo.** Palancas: enforcement. Mecanismos: cumplimiento: evasión del IVA desde 0,236 hacia abajo; tecnología como choque de adopción (curva de Bass en M1). Módulos: M6, M2, M1. Canal único del banco: evasión del IVA y de renta.
- **Evidencia.** Calidad: cuasiexperimental en otro país; observacional en Colombia; peldaño 3; etiqueta: efecto (otro país, rango duplicado); techo para la proyección del CARF. Colombia: facturas de 820 millones (2020) a 2.327 millones (2023), ×2,8; la DIAN dice que el aumento no se ve en el recaudo de enero de 2024. Perú: ventas declaradas +5 % a +7,4 % por la obligación y más de 12 % por la adopción. Proyección de la DT-CARF: +0,2 a +1,1 % del PIB de recaudo (supone 4-25 % del IVA potencial; no medida en Colombia). Fuente: Bellon y otros, IMF WP/19/231 y WP/22/57; CARF (Documento técnico, Tabla 15, p. 17). Fichas T10 P2, T03 P5 y P10, T05 P6.3. Rol en el banco: efecto de otro país: rango duplicado.
- **Costo fiscal y rezago.** Ingreso neto de 0,2 a 1,1 % del PIB. Ingreso: techo de la DT-CARF. El costo para el Estado es bajo porque los sistemas ya existen. Rezago hasta el efecto: ≈ 2 años (rango 1-3).
- **Factibilidad por escenario.** Instrumento: gestión administrativa; quién pierde: evasores e informales en el margen (difusos). Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-alta-media | F media: alta-alta-media | F baja: alta-alta-media. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, media. Por qué: sin cruce con renta y sin fiscalización, más facturas no suben el recaudo.
- **Riesgos de captura o de incumplimiento.** Carga para las empresas pequeñas; puede empujar a la informalidad total a las que están en el margen; sin cruce con renta y nómina, el efecto se queda en el registro.
- **Secuencia.** Fase 0. Ya en curso; profundizar los cruces con nómina y renta antes de MED-03.
- **Clase de hipótesis.** Robusta (candidata).

**MED-03 · Reforma tributaria progresiva de la renta de las personas (dividendos y rentas de capital como renta ordinaria, menos rentas exentas, impuesto al patrimonio)**

- **Mecanismo.** Sube la tarifa efectiva en la cima y el recaudo; mejora la distribución del ingreso disponible (hoy el sistema fiscal reduce el Gini 1-3 puntos, frente a 10 en la mediana de la OCDE). Otra reforma tributaria sube la inestabilidad de las reglas.
- **En el modelo.** Palancas: P.targetRevenue: +0,5 a +1,25 % del PIB; palanca nueva de renta de personas por decil en M2 (no existe en src/config.js); corpTax solo si toca a las sociedades. Mecanismos: distribución: incidencia en los deciles 9 y 10; cumplimiento: elusión y evasión; estabilidadReglas: costo de capital. Módulos: M2, M6. Canal único del banco: recaudo e incidencia distributiva.
- **Evidencia.** **Sin evidencia de impacto.** Calidad: sin evidencia de impacto (simulación con microdatos tributarios); peldaño 5; etiqueta: intervalo ancho para crecimiento e inversión; contabilidad para el recaudo estático. En 2010 el 1 % más rico recibía 20,4 % del ingreso y pagaba una tarifa efectiva de renta de 7-8 %; si los dividendos fueran 75 % y no 33 % de los ingresos no constitutivos, la tarifa efectiva del 0,01 % más rico pasaría de 8 % a 14 %. La Ley 2277 de 2022 tenía una meta de $19,7 billones para 2023 (≈ 1,25 % del PIB); los ingresos tributarios fueron 16,7 % del PIB en 2023 y 14,3 % en 2024. Fuente: Alvaredo y Londoño-Vélez (2013), CEQ WP 12, sección 5 y tabla 4; base de ODS de la ONU (SI_DST_FISP). Fichas T11 P4 y P7, T03 P5, ficha 2022 §4-§5. Rol en el banco: sin efecto medido: intervalo simétrico y ancho (regla 5).
- **Costo fiscal y rezago.** Ingreso neto de 1,25 % del PIB. Ingreso: −1,25 % es la meta de la Ley 2277 para 2023; el recaudo efectivo atribuible no tiene dato y no se sostuvo en 2024. Rezago hasta el efecto: ≈ 1 año (rango 1-2); recaudo al año siguiente; la distribución del ingreso disponible cambia de inmediato.
- **Integración de brechas (5-dic).** Londoño-Vélez y Ávila-Mahecha (2021; cuasiexperimental, solo resumen): dos quintos del 0,01 % más rico evadían el impuesto al patrimonio y escondían un tercio de su riqueza en el exterior; más fiscalización subió el cumplimiento, el recaudo y la progresividad. El CARF (abril de 2026, p. 23) observa que tres reformas tributarias de 2019-2025 no sacaron el recaudo de su tendencia previa a 2019. La meta de la Ley 2277 (≈ 1,25 % del PIB) es un techo estático: el recaudo retenido lleva un sesgo a la baja, sin magnitud. Incidencia (brecha 01): los impuestos directos y aportes suben solo ≈ 0,5 puntos del ingreso por decil (−1,2 % en el decil 1 y −5,2 % en el 10, en 2014) y el decil 10 aporta neto 7,7-9,5 % de su ingreso.
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: la cima de la distribución y sus gremios. Adopción viable en 4 de 18 celdas (6 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, alta. Por qué: el recaudo retenido depende de la evasión y la elusión, que M6 liga al costo moral y a la confianza institucional; con confianza baja, más elusión. Si la reforma incluye IVA o a las personas de ingreso medio, su costo se vuelve visible para la mayoría y la factibilidad baja un nivel con confianza baja (hipótesis H-03). Riesgo de caída por trámite: 1 de 3 leyes tributarias de 2018-2022 (T06 P12).
- **Riesgos de captura o de incumplimiento.** Elusión (retención de utilidades, cambio de residencia); salida de capital; menos inversión por la inestabilidad de las reglas (30 reformas tributarias nacionales en 1973-2026 según D5); caída por vicios de trámite (C-481/19); recaudo que no se sostiene.
- **Secuencia.** Fase 1. Primera legislatura, después de MED-01 y MED-02; con un destino visible del recaudo (intercambio fiscal: MED-21 o servicios) y con el compromiso de estabilidad de MED-05.
- **Clase de hipótesis.** Solo con C alta; solo con F alta (adopción); ventana de la 1.ª legislatura.

**MED-04 · Revisión de los gastos tributarios (exenciones, exclusiones y deducciones)**

- **Mecanismo.** Amplía la base sin subir tarifas; mejora la equidad horizontal y el recaudo.
- **En el modelo.** Palancas: P.targetRevenue; base del vat (exclusiones) y del corpTax (P.depAllow y rentas exentas). Mecanismos: estabilidadReglas. Módulos: M2. Canal único del banco: base gravable.
- **Evidencia.** **Sin evidencia de impacto.** Calidad: opinión de expertos; peldaño 5; etiqueta: techo. Beneficios tributarios de 6,5 % del PIB (2019, Comisión de Expertos), 7,4 % (2021) y 7,8 % (2022, MFMP 2023); recortar una décima parte valdría 0,65-0,78 % del PIB (aritmética sin respuesta de comportamiento). El MFMP sobreestimaba las exclusiones del IVA en más de 2 puntos. Fuente: Comisión de Expertos en Beneficios Tributarios (2021); MFMP 2023. Fichas T03 P5 y P10. Rol en el banco: sin efecto medido.
- **Costo fiscal y rezago.** Ingreso neto de 0,65 a 0,78 % del PIB. Ingreso: techo aritmético por recortar una décima parte de los beneficios. Rezago hasta el efecto: ≈ 1 año (rango 1-2).
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: sectores con beneficio. Adopción viable en 4 de 18 celdas (6 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, baja; de la confianza, media. Por qué: una vez aprobada se aplica sola; la evasión limita el recaudo.
- **Riesgos de captura o de incumplimiento.** Los beneficios reaparecen en la reforma siguiente o en contratos de estabilidad (el régimen RUGE de 16 años de la ficha 2026); mala medición del costo.
- **Secuencia.** Fase 1. En el mismo paquete de MED-03, para pagar una sola vez el costo político.
- **Clase de hipótesis.** Solo con F alta (adopción); ventana de la 1.ª legislatura.

**MED-05 · Estabilidad de las reglas tributarias (menos reformas y más permanentes)**

- **Mecanismo.** Baja la incertidumbre y el costo de capital; sube la inversión privada. El motor ya tiene la volatilidad de política (estabilidadReglas).
- **En el modelo.** Palancas: menor volatilidad de las palancas tributarias. Mecanismos: estabilidadReglas. Módulos: M2, M9. Canal único del banco: costo de capital.
- **Evidencia.** **Sin evidencia de impacto.** Calidad: sin evidencia de impacto; peldaño 5; etiqueta: intervalo ancho. 30 reformas tributarias nacionales en 1973-2026, una cada ≈ 1,8 años; 1 de 3 leyes tributarias de 2018-2022 cayó por trámite. Efecto sobre la inversión en Colombia: sin dato. Fuente: datos/politica_gobernabilidad.json (reformas_tributarias_1970_2026); T06 P5 y P12. Rol en el banco: sin efecto medido.
- **Costo fiscal y rezago.** Sin costo directo. Sin costo directo, salvo que se instrumente con contratos de estabilidad, que son gasto tributario. Rezago hasta el efecto: ≈ 3 años (rango 2-5).
- **Integración de brechas (5-dic).** `P.cap.policyVol` tiene dos usos en el motor: 0,4 × volatilidad en el costo de capital y 6 × volatilidad en el logit del default (src/debt.js, línea 60), el segundo sin fuente; mide cambios realizados de las tarifas, no incertidumbre (brecha 08). La incertidumbre fiscal enfría el ciclo en Colombia (Delgado-Rojas y Rincón-Castro 2017, BE 1008; solo resumen, sin magnitud). Calibración posible de peldaño 3: dos desviaciones de incertidumbre fiscal ≈ un alza de 25 pb de la tasa de política (Fernández-Villaverde y otros 2015, EE. UU.). Sigue en peldaño 5.
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: nadie en concreto; limita a los gobiernos siguientes. Adopción viable en 8 de 18 celdas (12 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: media-media-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, alta. Por qué: vale lo que valga su credibilidad, y la credibilidad en Colombia se gasta (T10 P8).
- **Riesgos de captura o de incumplimiento.** Rigidez ante choques (2020); los contratos de estabilidad congelan beneficios caros; choca con MED-03 si se promete antes de la reforma.
- **Secuencia.** Fase 1. Justo después de MED-03 y MED-04: comprometer que no habrá otra reforma en el cuatrienio.
- **Clase de hipótesis.** Solo con C alta; ventana de la 1.ª legislatura.

#### Familia B · Reglas fiscales y presupuesto

**MED-06 · Ahorro de bonanzas con regla y precio de referencia fijado por un panel independiente**

- **Mecanismo.** Ahorra una parte de los ingresos extraordinarios por precios de materias primas y la gasta en la caída; evita el gasto procíclico y que el ajuste recaiga sobre la inversión.
- **En el modelo.** Palancas: monetization (esterilizar la bonanza). Mecanismos: ahorroBonanza (nuevo): de ≈ 0 observado a 0,5 del exceso sobre el precio de referencia. Módulos: M2, M1, M9. Canal único del banco: ahorro público de la renta de materias primas.
- **Evidencia.** Calidad: observacional; peldaño 3; etiqueta: techo. Chile: la regla estructural con paneles de expertos volvió contracíclica la política fiscal (superávit nominal de más de 7 % del PIB en 2007, secundaria). Colombia: en 1976-1977 se acumularon USD 1.282 millones de reservas (razón reservas/bonanza ≈ 1,07); la regla de 2011 «no obligó a ahorrar». 11 de las 15 fichas de plan proponen un contrafactual de ahorro de bonanza, todos «techo»: por ejemplo, ahorrar la mitad de un exceso de renta petrolera de 6,7 puntos del PIB acumulados en 2011-2014 (ficha 2010). Fuente: Frankel (2011), NBER w16945; Jaramillo (1979), Revista del Banco de la República, pp. 349-350. Fichas T07 (medidas y P11), T10 P5 y P7, ficha 2010 §12, ficha 1974 §12. Rol en el banco: sin efecto identificado: contrafactuales «techo»; Chile, peldaño 3.
- **Costo fiscal y rezago.** Sin costo directo. Neutro en el ciclo: en la bonanza se gasta menos (la fracción ahorrada) y en la caída se gasta el fondo. Rezago hasta el efecto: ≈ 3 años (rango 1-5); el efecto aparece en la caída siguiente; los choques de precios duran 4-5 años (AR(1) de 0,84-0,88; T07).
- **Integración de brechas (5-dic).** El ahorro observado en 2003-2006 no fue cero: el FAEP (desde 1995) recibió 0,0-0,3 % del PIB por año, ≈ 25-33 % del aumento del excedente de Ecopetrol, mientras los subsidios a los combustibles costaban 1,2-1,8 % (brecha 08). Piezas del efecto, ninguna causal en Colombia: el multiplicador del gasto es ≈ 1 en expansión y mayor que 1 en contracción (Restrepo-Ángel y otros 2020), de modo que ahorrar en el auge no es casi gratis; el tipo de cambio real se mueve 0,07 / 0,28 / 0,33 por unidad de log del crudo; los fondos bajan 13 % la volatilidad del gasto (Sugawara 2014); y Colombia siguió siendo algo procíclica en 2000-2009 (+0,17; Frankel, Végh y Vuletin 2013). Sigue «techo», peldaño 3.
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: quien gasta la bonanza: gobierno de turno y territorios productores. Adopción viable en 4 de 18 celdas (6 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, media. Por qué: la regla vale si no se saquea el fondo ni se activa la cláusula de escape. Es más fácil aprobarla cuando no hay bonanza.
- **Riesgos de captura o de incumplimiento.** Cláusulas de escape (2020-2021 y 2025-2027) y saqueo del fondo; el ahorro del SGR bajó de un tope de 30 % (2011) a ≈ 16,5 % del remanente (2020; T14); captura del precio de referencia.
- **Secuencia.** Fase 1. Legislarla en un año sin bonanza, junto con MED-07.
- **Clase de hipótesis.** Solo con F alta (adopción); ventana de la 1.ª legislatura.

**MED-07 · Regla fiscal con consejo de concepto vinculante, aforo realista de ingresos y cláusula de escape acotada**

- **Mecanismo.** Ancla la deuda y la credibilidad; obliga a presupuestar con ingresos realistas. En M2 es la regla de reacción fiscal; en M9 baja el riesgo por el spread, que es un canal semiendógeno (calificaciones).
- **En el modelo.** Palancas: P.targetRevenue con aforo sin sobreestimar (en 2022-2025 se sobreestimó ≈ 0,6 % del PIB por año; ficha 2022). Mecanismos: regla de reacción fiscal (Bohn) de M2; EMBI y calificaciones (semiendógeno) con intervalo ancho. Módulos: M2, M9. Canal único del banco: balance primario y costo de la deuda.
- **Evidencia.** Calidad: observacional (contabilidad del CARF); peldaño 1; etiqueta: techo. La regla se cumplió en 2012-2019 y la deuda subió; se suspendió en 2020-2021 y está en cláusula de escape en 2025-2027. Incumplir las metas de 2025-2027 sube la deuda neta 7,3 puntos del PIB frente al Marco Fiscal de 2025; con las metas cumplidas, el ajuste de 2026-2028 sería 1,4 % del PIB en vez de 4,1 %. Ingresos contingentes de 0,8 % del PIB en promedio en 2012-2024. Perú: un techo sin consecuencias se erosiona (secundaria). Fuente: CARF (2023, pp. 54-57; 2026, láminas 28-29); OCDE (2025) para Perú. Fichas T10 P5, T01 P5, T03 P7, ficha 2022 §5. Rol en el banco: contabilidad; sin efecto causal sobre el costo de la deuda.
- **Costo fiscal y rezago.** Sin costo directo. Sin costo directo; evita un ajuste posterior mayor (4,1 frente a 1,4 % del PIB según el CARF). Rezago hasta el efecto: ≈ 2 años (rango 1-3); más en la calificación.
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: el margen de gasto del gobierno de turno. Adopción viable en 8 de 18 celdas (12 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: media-media-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, media. Por qué: una regla que se suspende pierde credibilidad; requiere un consejo con dientes.
- **Riesgos de captura o de incumplimiento.** Ajuste procíclico que recae en el gasto que se puede mover (en 2014-2018 el gasto fue procíclico, el ajuste de ≈ 1,2 % del PIB recayó en el gasto del GNC y en 2018 la inversión cayó 0,5 puntos del PIB; ficha 2014 §6 y su verificación); consejo sin dientes; uso discrecional de la cláusula de escape.
- **Secuencia.** Fase 1. Con MED-06 y con una protección de la inversión que sí se ejecute (MED-10 y MED-11).
- **Clase de hipótesis.** Ventana de la 1.ª legislatura.

**MED-08 · Flexibilizar la rigidez del gasto (rentas de destinación específica, indexaciones y pisos de transferencias)**

- **Mecanismo.** Libera espacio discrecional (la inversión sin vigencias futuras pesó ≈ 0,9 % del PIB en 2019-2026) para reasignarlo.
- **En el modelo.** Palancas: P.inflexibleSpending en definición amplia: 0,937 → 0,90 (−3,7 puntos). Mecanismos: rigidez; transfers. Módulos: M3, M2. Canal único del banco: espacio fiscal discrecional.
- **Evidencia.** **Sin evidencia de impacto.** Calidad: sin evidencia de impacto (contabilidad); peldaño 1; etiqueta: techo. 93,7 % del PGN de 2026 es inflexible; bajar a 90 % libera ≈ $20 billones (≈ 1,0 % del PIB; ficha 2026, contrafactual 2). El tope al crecimiento del SGP de 2001-2002 dio al plan 2002-2006 un espacio fiscal de ≈ 1,2-1,4 puntos del PIB en 2005 (ficha 2002, contrafactual 3; cálculo de la ficha, sin contraste externo). Las transferencias del GNC subieron de 4,1 % a 6,2 % del PIB en 1991-1994 (ficha 1990). Inflexibilidad de la inversión de 66 % (Iregui, Melo y Ramos 2006, vía MFMP 2019). Fuente: CARF; MFMP 2019, Recuadro 7.B. Fichas T01 P3, T03 P2, T13 P3, fichas 1990, 2002 y 2026 §12. Rol en el banco: contabilidad.
- **Costo fiscal y rezago.** Sin costo directo. Reasignación: no cuesta, libera ≈ 1,0 % del PIB. Rezago hasta el efecto: ≈ 1 año (rango 1-2); después de aprobada.
- **Factibilidad por escenario.** Instrumento: acto legislativo; quién pierde: territorios, sindicatos del sector público, pensionados y beneficiarios de rentas atadas. Adopción viable en 1 de 18 celdas (3 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: media-baja-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Con confianza baja: F alta: baja-baja-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, media. Por qué: el espacio liberado se vuelve bien público solo con buena ejecución; si no, se va a cupos y a fuga. Excepción histórica: el AL 01 de 2001 pasó con favorabilidad baja, en crisis y con programa del FMI (ventana de crisis; n = 1).
- **Riesgos de captura o de incumplimiento.** El espacio liberado se reparte en cupos si no mejora la ejecución; recorta transferencias progresivas (el SGP sube 71 % el ingreso post-fiscal del decil más pobre; T14); choca con el AL 03 de 2024 (MED-17).
- **Secuencia.** Fase 3. Después de MED-10, MED-11 y MED-12, para que el espacio se convierta en obra, y junto con MED-15.
- **Clase de hipótesis.** Solo con G alta; solo con F alta (adopción); ventana de la 1.ª legislatura.

**MED-09 · Atar el plan al presupuesto (presupuesto plurianual vinculante, metas con fuente y medición de resultados)**

- **Mecanismo.** Que las metas del plan tengan apropiación y que el seguimiento mida resultados y no productos.
- **En el modelo.** Palancas: fracción del plan de inversiones bajo control del Gobierno nacional: 0,196-0,368 → 1,0 (techo de T01 P15). Mecanismos: ejecucion; rigidez. Módulos: M3. Canal único del banco: brecha plan-presupuesto.
- **Evidencia.** **Sin evidencia de impacto.** Calidad: sin evidencia de impacto; peldaño 5; etiqueta: techo. El art. 341 permite que el presupuesto anual se aparte del plan; no hay consolidado oficial de ejecución de ningún plan de inversiones; entre 37 % y 63 % del plan de inversiones está fuera del control del gobierno central (fichas 2014 y 2018); en Sinergia, 55-68 % de los indicadores reporta avance de 100 % o más (autorreporte). Fuente: Constitución, arts. 341 y 346; Decreto 111 de 1996, art. 13. Fichas T01 P2, T13 P2, T02 P2, fichas 2014 y 2018. Rol en el banco: sin efecto medido.
- **Costo fiscal y rezago.** Sin costo directo. Rezago hasta el efecto: ≈ 4 años (rango 1-4); un cuatrienio.
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: la flexibilidad de Hacienda y del Congreso. Adopción viable en 8 de 18 celdas (12 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: media-media-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, baja. Por qué: si la ejecución es débil, atar el plan solo traslada la brecha del plan al presupuesto.
- **Riesgos de captura o de incumplimiento.** Más rigidez (choca con MED-07 y MED-08); metas infladas para ganar apropiación; la ley del plan como vehículo de artículos sin conexidad (2,4-2,7 % caen por unidad de materia; T01).
- **Secuencia.** Fase 1. La ley del plan se presenta en los primeros seis meses (art. 341).
- **Clase de hipótesis.** Solo con G alta; ventana de la 1.ª legislatura.

#### Familia C · Estado por dentro: ejecución, contratación, control y servicio civil

**MED-10 · Ejecutor único con meta anual, lista previa de beneficiarios y flujo de caja (programas físicos y reconstrucción)**

- **Mecanismo.** Un responsable con meta y caja reduce la pérdida entre el compromiso y la obra.
- **En el modelo.** Mecanismos: ejecucion nacional del programa: de 0,12-0,47 (muchos ejecutores) a 0,80-0,87 (ejecutor único). Módulos: M3. Canal único del banco: tramo compromiso → obra.
- **Evidencia.** Calidad: observacional (comparación de casos, con contraejemplos); peldaño 1; etiqueta: techo. Vivienda gratuita: 80,3 % de la meta (80.327 de 100.000 viviendas a dic-2014); Fondo Adaptación: 11,7 % de las viviendas adeudadas a mar-2015 (6.787 de 58.087); FOREC (1999-2001): 87 % de la afectación urbana atendida en el segundo año (autoevaluación); Contratos Plan: 47 % de ejecución a los 2,5 años. Contraejemplos: refinería de Cartagena y red férrea concesionada. Fuente: Fichas 2010 §12 (contrafactual 4), 1998 §6, 2026 §12 (contrafactual 3); T13 P13; T02 P4; T10 P8; T07 (medidas). Rol en el banco: techo (brecha entre casos).
- **Costo fiscal y rezago.** Sin costo directo. Reasignación; el costo de gerencia no tiene dato. Rezago hasta el efecto: ≈ 2 años (rango 1-3).
- **Integración de brechas (5-dic).** Llega a M2 por el mismo canal de capital público que MED-36 (elasticidad 0,07 / 0,09 / 0,12; brecha 08): entre estas medidas el orden no cambia, pero frente a medidas de otros canales la escala hacia el PIB puede variar hasta 20 veces según se use el canal de capital o un multiplicador de demanda. Regla de no doble conteo: o la elasticidad con ejecución × (1 − fuga), o un multiplicador condicional a la eficiencia.
- **Factibilidad por escenario.** Instrumento: decreto; quién pierde: entidades y territorios que pierden la ejecución. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-alta-media | F media: alta-alta-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, baja. Por qué: el FOREC funcionó con gobernabilidad baja (1999-2001) y la vivienda gratuita con alta: parece robusto a G, con n = 2.
- **Riesgos de captura o de incumplimiento.** Concentra poder y riesgo de captura del ejecutor; un solo punto de falla; choca con la autonomía territorial; los casos de éxito tenían productos simples (viviendas) que no se trasladan a todo.
- **Secuencia.** Fase 0. Para la reconstrucción del terremoto de 2026 y para los programas bandera.
- **Clase de hipótesis.** Robusta en adopción; eficacia sin efecto identificado.

**MED-11 · Estructuración previa de proyectos (predios, licencias, consulta previa y estudios) antes de presupuestar**

- **Mecanismo.** Baja las adiciones, las suspensiones y las renegociaciones; acorta el paso del compromiso a la obra.
- **En el modelo.** Palancas: infra (con ejecución). Mecanismos: ejecucion: tramo obligación/compromiso de 0,59-0,93; fuga como sobrecosto: valor final 12,3 % por encima del adjudicado en obras de SECOP II. Módulos: M3. Canal único del banco: tramo contrato → obra.
- **Evidencia.** Calidad: observacional; peldaño 1; etiqueta: techo. En 13 proyectos 4G con 70 % o más de construcción, 76 % tenía 70 % o menos de gestión predial; 25 concesiones viales (1993-2010) tuvieron 430 cambios contractuales, 131 años de retraso y renegociaciones de 280 % del costo inicial; en las obras de SECOP II de 2019-2024, 33 % tuvo adición en valor o en plazo. Fuente: Contraloría (auditoría 4G, jun-2020); DNP citado por el FMI (CR 18/250); SECOP II (cálculo propio de T13). Fichas T13 P4-P5, T03 P4. Rol en el banco: techo; pisos de costo y atraso, no de desvío.
- **Costo fiscal y rezago.** Sin dato anual. Preinversión sin dato; ahorra sobrecostos. Rezago hasta el efecto: ≈ 3 años (rango 2-4); primero los estudios.
- **Integración de brechas (5-dic).** Llega a M2 por el mismo canal de capital público que MED-36 (elasticidad 0,07 / 0,09 / 0,12; brecha 08): entre estas medidas el orden no cambia, pero frente a medidas de otros canales la escala hacia el PIB puede variar hasta 20 veces según se use el canal de capital o un multiplicador de demanda. Regla de no doble conteo: o la elasticidad con ejecución × (1 − fuga), o un multiplicador condicional a la eficiencia.
- **Factibilidad por escenario.** Instrumento: gestión administrativa; quién pierde: nadie en concreto (retrasa los anuncios). Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-alta-media | F media: alta-alta-media | F baja: alta-alta-media. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, baja. Por qué: depende de la ANI, el IGAC, la ANLA y el Ministerio del Interior y de que haya plata para preinversión.
- **Riesgos de captura o de incumplimiento.** Parálisis por estudios; consulta previa sin plazos; costos de preinversión que nadie financia.
- **Secuencia.** Fase 0. Cartera estructurada antes de comprometer vigencias futuras (fases 0-1).
- **Clase de hipótesis.** Solo con G alta.

**MED-12 · Contratación competitiva (pliegos tipo, menos contratación directa, alertas en SECOP II y calendario escalonado ante la Ley de Garantías)**

- **Mecanismo.** Más oferentes, precios y plazos más realistas, menos discrecionalidad; evita el pico de contratación directa de enero en años electorales.
- **En el modelo.** Mecanismos: fuga (sobrecostos, como cota); ejecucion (calendario). Módulos: M3. Canal único del banco: contrato.
- **Evidencia.** Calidad: cuasiexperimental en otro país (calidad de la obra); autoinforme en Colombia; peldaño 3; etiqueta: intervalo ancho (autoinforme); efecto de otro país en calidad. Colombia Compra Eficiente reporta de 1-3 a 42,5 oferentes por proceso y ahorros de 9-10 % (sin método ni grupo de control). India e Indonesia: la contratación electrónica no bajó precios, pero mejoró la calidad y redujo atrasos. En SECOP II, la contratación directa es 61-82 % de los contratos; en ventana presidencial, los contratos por mes caen a 0,16-0,24 y enero sube ×2,5-3,1. Fuente: CCE (nota del 26-nov-2020); Lewis-Faupel y otros, AEJ: Policy 8(3); SECOP II (cálculo propio de T06). Fichas T10 P6, T06 P9 y P11, T01. Rol en el banco: autoinforme: intervalo ancho; e-procurement: peldaño 3.
- **Costo fiscal y rezago.** Sin costo directo. Rezago hasta el efecto: ≈ 0,5 años (rango 0-1).
- **Factibilidad por escenario.** Instrumento: decreto; quién pierde: contratistas recurrentes y redes políticas locales. Adopción viable en 12 de 18 celdas (12 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-alta-media | F media: media-media-media | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, media. Por qué: depende de que las entidades usen los pliegos y de que haya fiscalización.
- **Riesgos de captura o de incumplimiento.** Colusión en pliegos estandarizados; contratación más lenta; desplazamiento a convenios con entidades sin ánimo de lucro (Decreto 092 de 2017: 42.132 contratos en 2025).
- **Secuencia.** Fase 0. Año 1.
- **Clase de hipótesis.** Robusta (candidata).

**MED-13 · Auditorías aleatorias con probabilidad alta, publicación de resultados y verificación física**

- **Mecanismo.** Sube la probabilidad de detección y con ella baja el desvío; la publicación castiga en las urnas.
- **En el modelo.** Mecanismos: fuga: rango de sensibilidad; el efecto se publica como cota (−30 % de la fuga, si la fuga está en su rango); monitoreo y detección de M3. Módulos: M3, M5. Canal único del banco: desvío de fondos.
- **Evidencia.** Calidad: experimental y cuasiexperimental en otros países; observacional en Colombia; peldaño 3; etiqueta: efecto de otro país (rango duplicado), aplicado como cota porque la fuga no se mide. Indonesia: las auditorías bajaron 8,5 puntos un faltante de 28 (≈ 30 %). Brasil: −27 % de recursos desviados con alcaldes que pueden reelegirse. Colombia: la auditoría censal de 2012 halló 148.410 estudiantes inexistentes de 8.167.051 (1,8 %; ≈ USD 110 millones; 3,5 % de la nómina de transferencias). Fuente: Olken (2007), JPE (versión de trabajo, p. 23); Ferraz y Finan (2009), pp. 4 y 11; Fergusson, Harker, Molina y Yamín (2023), pp. 15 y 17-18. Fichas T08 P6.3, T04 P1 y P14, T09 P5. Rol en el banco: efecto de otro país; la fuga es rango de sensibilidad, no parámetro.
- **Costo fiscal y rezago.** Cota de 0,09 % del PIB por año (toda la Contraloría General, 2025; brecha 02); el costo marginal no está medido. Los órganos de control y la Fiscalía cuestan ≈ 0,77 % del PIB (2020; T04); el costo marginal de las auditorías no tiene dato. Rezago hasta el efecto: ≈ 1 año (rango 1-2).
- **Integración de brechas (5-dic).** Costo con cota (brecha 02): toda la Contraloría General costó 0,087 % del PIB en 2025 (0,058-0,098 % en 2019-2025); el costo marginal de auditar al azar es una fracción no medida. Con esa cota no mueve el default en H09.
- **Factibilidad por escenario.** Instrumento: gestión administrativa; quién pierde: redes de desvío. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-alta-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, media. Por qué: depende de la independencia del auditor y de que la publicación tenga consecuencia.
- **Riesgos de captura o de incumplimiento.** Auditorías politizadas; «miedo a firmar», que no está medido; el Consejo de Estado revocó cerca de un tercio de las decisiones fiscales que revisó (T04).
- **Secuencia.** Fase 0. Con publicación por municipio desde el año 1.
- **Clase de hipótesis.** Robusta (candidata).

**MED-14 · Mérito en la dirección pública (concurso para gerentes públicos, como la Alta Dirección Pública de Chile) y fin de la provisionalidad**

- **Mecanismo.** Mejora la selección y la permanencia de quien ejecuta; reduce las cuotas.
- **En el modelo.** Palancas: merito_gerentes (nueva, T04 P10): 0 = libre nombramiento; 1 = concurso obligatorio. Mecanismos: ejecucion y fuga por sector; cuotas de M3 (pérdida de eficiencia de la coalición). Módulos: M3, M5. Canal único del banco: calidad de la gestión.
- **Evidencia.** Calidad: cuasiexperimental en otro país; observacional entre países; cuasiexperimental en Colombia para el costo de las cuotas; peldaño 3; etiqueta: efecto de otro país (rango duplicado). Chile: el concurso de directores de hospital bajó la mortalidad ≈ 8 % en tres años (rango duplicado: 0 a −16 %). 35 países: una desviación estándar más de mérito se asocia con +0,33 DE en la calificación de corrupción y +0,5 DE en la calidad burocrática. Colombia: provisionalidad de 22,05 % (nación) y 26,8 % (territorio) en 2024; cuando alcalde y gobernador son del mismo partido, los estudiantes fantasma suben 1,2-1,5 puntos y los nuevos directivos 3 puntos. Fuente: Muñoz y Otero (2022, documento de trabajo; publicado en AER 115(11) en 2025, sin verificar la versión publicada); Evans y Rauch (1999), American Sociological Review 64(5); Rauch y Evans (2000), Journal of Public Economics 75, pp. 13-14 de la versión de trabajo; Plan Anual de Vacantes 2025; Fergusson y otros (2023), Tabla 3. Fichas T04 P2, P5, P10 y P14. Rol en el banco: efecto de otro país.
- **Costo fiscal y rezago.** Cota de 0,008 % del PIB por año (toda la CNSC, 2025; brecha 02). Bajo: en Chile el pago del cargo subió 33 %, lo que no explica el efecto; el costo de los concursos de la CNSC no tiene dato. Rezago hasta el efecto: ≈ 4 años (rango 3-5).
- **Integración de brechas (5-dic).** Costo con cota (brecha 02): toda la CNSC costó 0,0078 % del PIB en 2025.
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: las cuotas de la coalición. Adopción viable en 4 de 18 celdas (6 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, baja. Por qué: una vez instalado, el concurso opera por sí solo, salvo captura.
- **Riesgos de captura o de incumplimiento.** Captura del proceso de selección; rotación tras los cambios de gobierno (en Chile, picos de nombramientos en 2011, 2015 y 2019); la provisionalidad vuelve si los concursos son lentos.
- **Secuencia.** Fase 1. La ley en la primera legislatura; los concursos en la fase 2.
- **Clase de hipótesis.** Solo con F alta (adopción); ventana de la 1.ª legislatura.

#### Familia D · Territorio y descentralización

**MED-15 · Capacidad estatal local: llevar a la mediana a los municipios de abajo, con asistencia técnica diferenciada y ejecutor nacional o proyectos tipo para los más débiles**

- **Mecanismo.** La capacidad de un municipio sube la de sus vecinos (complementariedad en red); más bienes públicos locales y menos pobreza.
- **En el modelo.** Mecanismos: capacidadTerritorial: agencias y empleados municipales bajo la mediana → mediana; ejecucion territorial. Módulos: M3, M4. Canal único del banco: red de capacidad municipal.
- **Evidencia.** Calidad: cuasiexperimental en Colombia; peldaño 2; etiqueta: efecto. Población fuera de pobreza: de 57,1 % a 60,0 % (efecto parcial lineal) y a 68,3-70,0 % con la red; servicios públicos +20,4 a +21,1 puntos; matrícula secundaria +19,8 a +25,8 puntos; multiplicador de red de 3,9 a 10,2. La verificación de requisitos del SGR tardaba 29,8 días; la brecha de desempeño entre ciudades y municipios de tipología 5 es de 27-30 puntos. Fuente: Acemoglu, García-Jimeno y Robinson (2015), AER 105(8), Tabla 5 (NBER w19813, p. 46); DNP, Balance 2014 (Fedesarrollo); MDM 2016-2020. Fichas T02 P6, P9 y P10, T14 P3, T13 P7. Rol en el banco: ancla del banco (no valida; ARQUITECTURA-MOTOR §4.1).
- **Costo fiscal y rezago.** Sin dato anual. Sin dato: no se conoce el costo por agencia. Rezago hasta el efecto: ≈ 5 años (rango 3-10); el equilibrio de red tarda.
- **Integración de brechas (5-dic).** Serie territorial nueva (brecha 06): por grupo de la MDM de 2016, el compromiso sobre apropiación de inversión municipal no sube con la capacidad (en 2016-2019 G4 y G5 ejecutan igual o más que G1 y Ciudades); la cola baja sí es peor en G1-G2 (decil inferior de 0,48 y 0,58 en 2012, frente a 0,75 de Ciudades). El parámetro de capacidad de M3 puede salir nulo con compromiso/apropiación; hay que probarlo con pagos u obligación y con la cola baja. Costo: sigue sin dato.
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: nadie en concreto. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, media. Por qué: depende del orden público (control armado del municipio) y de la coordinación nación-territorio.
- **Riesgos de captura o de incumplimiento.** Captura local por alineación política; control armado del municipio (su efecto en la ejecución no está medido: ±10,3 % como intervalo; T12 P7); nómina sin funciones.
- **Secuencia.** Fase 2. Antes de transferir competencias (MED-17) y junto con el catastro (MED-16).
- **Clase de hipótesis.** Solo con G alta.

**MED-16 · Catastro multipropósito y predial actualizado (ingreso propio municipal)**

- **Mecanismo.** Más ingreso propio local, seguridad jurídica de la tierra y base para un mercado de tierras.
- **En el modelo.** Mecanismos: tierra (catastro y predial rural); capacidadTerritorial (recaudo propio). Módulos: M4, M3. Canal único del banco: recaudo predial y formalidad de la tierra.
- **Evidencia.** **Sin evidencia de impacto.** Calidad: sin evidencia de impacto en Colombia; peldaño 5; etiqueta: intervalo ancho. Avance de 9,4 % (2022) a 41,34 % del territorio (julio de 2026), ≈ 8 puntos por año; se necesitaban COP 4,5 billones y llegaron ≈ 2 (prensa, sin año de los pesos). Un peso de impuesto propio rendiría al menos 10 veces más que uno de regalías en servicios (solo resumen, no verificado). Ch, Shapiro, Steele y Vargas (2018) liga la violencia contrainsurgente con más predial: es el patrón reservado 26 y no fija nada. Fuente: IGAC (27-jul-2026); Martínez (2016), resumen. Fichas T10 P4, T11 P5, T14 P5 y P12. Rol en el banco: sin efecto medido.
- **Costo fiscal y rezago.** Costo de 0,06 % del PIB por año. ≈ 0,26 % del PIB en total (COP 4,5 billones sobre el PIB de 2024, cálculo propio), repartido en cuatro o cinco años; ingreso predial sin dato. Rezago hasta el efecto: ≈ 4 años (rango 3-6).
- **Integración de brechas (5-dic).** Costo (brecha 02): el presupuesto observado del IGAC fue de 0,034-0,040 % del PIB en 2023-2025, del mismo orden que el costo central de 0,06.
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: grandes propietarios rurales y concejos que fijan las tarifas (en la ejecución). Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, alta. Por qué: requiere capacidad municipal y del IGAC y que los propietarios acepten el avalúo.
- **Riesgos de captura o de incumplimiento.** Resistencia de propietarios y gremios (el antecedente de Chicoral, 1972); captura de concejos; violencia contra funcionarios en zonas armadas.
- **Secuencia.** Fase 2. Con MED-15 y antes de MED-28.
- **Clase de hipótesis.** Solo con G alta; solo con C alta.

**MED-17 · Descentralización con competencias antes que recursos y reglas fiscales territoriales duras (ley de competencias del AL 03 de 2024)**

- **Mecanismo.** El SGP sube hacia 39,5 % de los ingresos corrientes de la Nación en 12 años solo si se asignan funciones, con topes de funcionamiento y de endeudamiento.
- **En el modelo.** Palancas: transfers (SGP +0,4 a +0,5 % del PIB hacia 2030). Mecanismos: rigidez; capacidadTerritorial; ejecucion territorial. Módulos: M3, M4, M2. Canal único del banco: reparto nación-territorio.
- **Evidencia.** **Sin evidencia de impacto.** Calidad: sin evidencia de impacto de la reforma; observacional para sus piezas; peldaño 5; etiqueta: intervalo ancho. El gasto social financiado con recursos propios sube la matrícula pública (coeficiente 0,097 por MCO y 0,498-0,687 por variables instrumentales); con la autonomía educativa municipal la brecha entre municipios crece (discontinuidad; sin magnitud); las reglas de la Ley 617 coinciden con superávit territorial desde 2004 (0,9 % del PIB en 2006), sin estimación causal. Sánchez y Chacón (2005) asocia transferencias con presencia armada: es el patrón reservado 17 y no fija nada. Fuente: Faguet y Sánchez (2008, 2014); Brutti (2016); FMI (2006); CARF (gráfica 40). Fichas T14 P1, P5, P6 y P7, T02 P4 y P9, T01 P6. Rol en el banco: sin efecto medido de la reforma.
- **Costo fiscal y rezago.** Costo de 0,4 a 0,5 % del PIB por año. Presión del SGP hacia 2030 según el CARF (lectura de gráfica). Rezago hasta el efecto: ≈ 6 años (rango 1-12); transición de 12 años desde 2027.
- **Integración de brechas (5-dic).** Costo (brecha 02): el CARF escribe que el impacto adicional «podría ser de hasta 0,5 pp del PIB en promedio por año entre 2027 y 2036» si la ley de competencias no traslada gasto; pasa de lectura de gráfica a texto.
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: Hacienda frente a los territorios; sectores que pierden funciones. Adopción viable en 4 de 18 celdas (6 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, media. Por qué: sin capacidad municipal, más transferencias son más rigidez sin resultados. El primer proyecto de ley de competencias se archivó el 20-jun-2026 y se radicó otro el 20-jul-2026 (T14).
- **Riesgos de captura o de incumplimiento.** Más rigidez sin capacidad; captura por élites o armados locales; duplicidad de funciones (55,2 % de las funciones analizadas con alta probabilidad de duplicidad, DAFP-ESAP 2026).
- **Secuencia.** Fase 2. Después de MED-15 y MED-16 (fases 2-3).
- **Clase de hipótesis.** Solo con G alta; solo con F alta (adopción); ventana de la 1.ª legislatura.

#### Familia E · Trabajo, formalidad y protección social

**MED-18 · Rebaja de aportes a la nómina financiada con impuestos generales**

- **Mecanismo.** Baja el costo de contratar formalmente; parte se traslada a salarios; reduce la informalidad.
- **En el modelo.** Palancas: payrollTax: −Δτ (en puntos de la tasa de aportes). Mecanismos: cumplimiento (chooseInformality). Módulos: M2, M6, M9. Canal único del banco: costo de la nómina → empleo formal.
- **Evidencia.** Calidad: cuasiexperimental en Colombia; peldaño 2; etiqueta: efecto. Ancla: el empleo formal cae 0,16 / 0,27 / 0,50 % y el salario 0,14 / 0,17 / 0,23 % por cada punto de la tasa de aportes (alzas de los años noventa). Con ese ancla, una rebaja de 13,5 puntos predice +2,2 / +3,7 / +6,8 % de empleo formal en las firmas tratadas. Validación aparte (patrón reservado 11): con la Ley 1607 de 2012 la informalidad de los afectados cayó 4,8 puntos y el empleo de micro y pequeñas subió 4,3 %. Fuente: Kugler y Kugler (2009), NBER w13855, Tabla 3 (p. 29); Fernández y Villar (2017) y Bernal y otros (2017), Economía 18(1). Fichas T05 P6.1 y P7, T10 P2. Rol en el banco: Kugler y Kugler (2009) es ancla de M6; los estudios de la rebaja de 2012 son el patrón reservado 11 y no fijan nada.
- **Costo fiscal y rezago.** Sin dato anual. No está en las fichas; la rebaja de 2012 se compensó con el CREE (9 % sobre utilidades), derogado en 2016. Rezago hasta el efecto: ≈ 1 año (rango 1-2).
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: quien paga la compensación; SENA, ICBF y salud si pierden la renta atada. Adopción viable en 4 de 18 celdas (6 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, media. Por qué: el efecto sobre la informalidad depende de fiscalizar los aportes (UGPP).
- **Riesgos de captura o de incumplimiento.** Sin efecto en medianas y grandes empresas; la fuente que la financia (renta de las empresas) puede bajar la inversión; reversión (el CREE se derogó); rentas atadas del SENA y el ICBF.
- **Secuencia.** Fase 1. Con la fiscalización de aportes de la UGPP y con MED-19.
- **Clase de hipótesis.** Solo con F alta (adopción); ventana de la 1.ª legislatura.

**MED-19 · Regla del salario mínimo (inflación más productividad) y separación entre el piso salarial y el umbral de acceso a la protección social**

- **Mecanismo.** Un mínimo muy alto frente a la mediana (0,89-0,92 en 2010-2019 y 0,95-1,00 en 2023-2025 frente a la mediana mensual de los asalariados, según ILOSTAT; el más alto de la OCDE) empuja a la informalidad a quien no alcanza esa productividad; separar el umbral de acceso a la protección social del piso salarial.
- **En el modelo.** Palancas: minWage. Mecanismos: cumplimiento: +0,117 puntos de informalidad por punto del cociente mínimo/mediana (0,257 en baja educación). Módulos: M2, M6. Canal único del banco: salario mínimo → informalidad.
- **Evidencia.** Calidad: observacional en Colombia (panel); opinión para el paquete; peldaño 2; etiqueta: efecto con rango ancho. +20 puntos del cociente mínimo/mediana → +2 puntos de informalidad y +6 en la transición al cambiar de empleo; el mínimo subió 16,0 %, 12,1 %, 9,5 % y 23,0 % nominal en 2023-2026. La Misión de Empleo (2021) recomendó separar el piso del umbral, sin cuantificar. Fuente: Mondragón-Vélez, Peña y Wills (2010), Tablas 1, 2 y 4; Misión de Empleo (2021). Fichas T05 P3 y P6.2. Rol en el banco: efecto observacional colombiano.
- **Costo fiscal y rezago.** Sin costo directo. Sin costo directo; las pensiones mínimas atadas al salario mínimo mueven el gasto pensional (sin dato). Rezago hasta el efecto: ≈ 2 años (rango 1-3).
- **Integración de brechas (5-dic).** Razón mínimo/mediana mensual de los asalariados (ILOSTAT, GEIH): 0,89-0,92 en 2010-2019, 0,91 en 2022, 0,97 en 2023, 1,00 en 2024 y 0,95 en 2025 (cortes de serie en 2010 y 2022): en 2024 la mitad de los asalariados ganaba el mínimo o menos. Alzas reales de +2,5 %, +2,5 %, +4,1 % y +17,0 % en 2023-2026 (+28 % acumulado; la de 2025 es 9,50 % nominal, no 9,54). Evidencia causal solo de 1984-2001, con un mínimo que entonces era el percentil 10: el mínimo sube el ingreso de los hogares por encima del percentil 20-25 y es nulo o negativo abajo, con más probabilidad de pobreza (Arango y Pachón 2004: regresivo); traspaso al salario de 0,87 en la franja de 0,7-0,9 mínimos y 0,47 en promedio neto; elasticidad del empleo de 0,15 (0,03-0,33) (Maloney y Núñez Méndez 2004). El Gini del ingreso por hora de los asalariados bajó de 0,395 (2022) a 0,356 (2025): asociación. El efecto de 2026 está fuera de toda muestra (brecha 01).
- **Factibilidad por escenario.** Instrumento: decreto; quién pierde: sindicatos y quien gana el mínimo; asalariados formales de ingreso medio si cambia la financiación. Adopción viable en 8 de 18 celdas (9 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-alta-media | F media: media-media-media | F baja: baja-baja-baja. Con confianza baja: F alta: media-media-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, baja; de la confianza, media. Por qué: el decreto del mínimo se aplica solo; la separación del umbral requiere ley. El gobierno fija el mínimo por decreto si no hay acuerdo, pero el costo político es alto; la separación del umbral requiere ley.
- **Riesgos de captura o de incumplimiento.** Caída del salario real de quien gana el mínimo; protesta; lectura en disputa (los críticos dicen que la evidencia de que un mínimo alto sube la informalidad perdió validez; T05 P3).
- **Secuencia.** Fase 3. Con MED-18 y MED-21 para compensar a los hogares.
- **Clase de hipótesis.** Intermedia.

**MED-20 · Reforma laboral de protección (recargos, contratos y estabilidad; tipo Ley 2466 de 2025)**

- **Mecanismo.** En disputa: más protección y menos precariedad para los formales, o más costo laboral en el margen y menos empleo formal.
- **En el modelo.** Palancas: payrollTax: costo no salarial efectivo +Δ (sin cifra en las fichas). Mecanismos: cumplimiento; justicia laboral. Módulos: M2, M6. Canal único del banco: costo laboral → empleo formal.
- **Evidencia.** **Sin evidencia de la reforma misma; analogía con signo (brecha 02).** Calidad: analogía con reformas colombianas de signo contrario; peldaño 3; etiqueta: intervalo asimétrico, con signo negativo. Antes: sin evidencia de impacto, peldaño 5, intervalo ancho. Sin evaluación. Dirección según el ancla de Kugler y Kugler: cada punto de costo sobre la nómina resta 0,16-0,50 % de empleo formal, si la reforma sube el costo efectivo; las fichas no traen ese costo efectivo. Fuente: Kugler y Kugler (2009) como dirección. Fichas T05 P3, ficha 2022 §4. Rol en el banco: sin efecto medido.
- **Costo fiscal y rezago.** Costo de 0,2 a 0,3 % del PIB por año (CARF, abril de 2026: 0,2 en 2026 y 0,3 en 2027; brecha 02). Rezago hasta el efecto: ≈ 2 años (rango 1-3).
- **Integración de brechas (5-dic).** Las reformas que bajaron el costo de despido subieron la rotación y la contratación formal: Ley 50 de 1990, +6,17 % en la salida del empleo y +5,75 % en la salida del desempleo, ≈ 10 % de la baja del desempleo de 1988-1992 (Kugler 2004). La Ley 789 de 2002 tiene dos lecturas en disputa: sin efecto en empleo ni formalización (Gaviria 2004) o +6 % en la probabilidad de empleo formal (Núñez 2005). La Ley 2466 de 2025 sube costos y no tiene evaluación; el CARF dice que el mayor precio relativo del trabajo formal «indicaría aumentos de la NAIRU». Supuesto declarado de inversión de signo: si el costo esperado de despedir sube 1-3 puntos del salario mensual, la probabilidad de hallar empleo formal baja entre 0 y 6 %. Los recargos nocturno y dominical entran por el costo no salarial (ancla de MED-18). MED-18 y MED-20 tienen ahora ancla colombiana con signo contrario (H11, H16).
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: gremios empresariales. Adopción viable en 4 de 18 celdas (6 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, baja. Por qué: el efecto depende del cumplimiento de las normas laborales (54,6 % de informalidad). La de 2023-2025 tardó ≈ 27 meses y tres legislaturas (T06 P5).
- **Riesgos de captura o de incumplimiento.** Más informalidad si sube el costo en el margen; litigiosidad; reversión.
- **Secuencia.** Fase 3. Probarla en el modelo junto con MED-18: sus efectos sobre la nómina tienen signos opuestos.
- **Clase de hipótesis.** Solo con F alta (adopción); ventana de la 1.ª legislatura.

**MED-21 · Transferencias monetarias focalizadas con registro social y pago digital (Familias en Acción, Ingreso Solidario, Renta Ciudadana)**

- **Mecanismo.** Más ingreso y consumo de los hogares pobres; asistencia escolar si hay condiciones; inclusión financiera si el pago es digital.
- **En el modelo.** Palancas: transfers (% del PIB). Mecanismos: pobreza: 2,5 puntos por punto del PIB en el modelo (docs/MODELO.md §12; cota de 15,6 con focalización perfecta); education (asistencia). Módulos: M2, M7. Canal único del banco: ingreso de los hogares pobres.
- **Evidencia.** Calidad: cuasiexperimental en Colombia; peldaño 2; etiqueta: efecto. Familias en Acción: asistencia de 12 a 17 años +10,1 puntos (rural) y +5,2 (urbano); consumo +19,5 % y +9,3 %; a más de diez años, deserción −5,8 puntos, arrestos −2,7 (hombres) y embarazo adolescente −2,3 (mujeres). Ingreso Solidario: probabilidad de reportar ingresos +5,5-5,9 puntos y de tener cuenta +14 puntos, sin efecto en el empleo; la identificación y la campaña de cuentas se hicieron en menos de un mes. Fuente: Attanasio y otros (2005), IFS, Tablas 1 y 2; Attanasio y otros (2021), NBER 29056; Smith (IPA 2022), pp. 2-4. Fichas T10 P1, T11 P7 y P13, T07 (medidas). Rol en el banco: efecto medido en Colombia.
- **Costo fiscal y rezago.** Costo de 0,24 a 1,8 % del PIB por año. Familias en Acción ≈ 0,24 % del PIB (COP 1,7 billones de 2013); Ingreso Solidario ≈ 0,56 % en un año (COP 5,6 billones, abr-2020 a abr-2021); cerrar la brecha de pobreza con focalización perfecta, 1,8 % del PIB (2025). Cálculo propio con el PIB de D3. Rezago hasta el efecto: ≈ 1 año (rango 0,2-10); meses en consumo; 1-2 años en asistencia; más de 10 en efectos de largo plazo.
- **Integración de brechas (5-dic).** Incidencia (CEQ, brecha 01): en 2014 el 51,5 % de las transferencias monetarias directas llegó al grupo de menos de USD 4 al día, que era 31,6 % de la población: son progresivas, pero ≈ 48 % filtra a hogares que no son pobres de esa línea. Conversión contable a pobreza: −2,3 puntos por 0,87 % del PIB en la microsimulación de 2020 (2,6 por punto del PIB) y −1,1 puntos de Gini (1,3 por punto); en el sistema regular de 2010-2014, −1,2 a −1,4 puntos con la línea de USD 2,5. Respalda el 2,5 del modelo; ningún dato respalda un 5. Es techo, sin respuesta de conducta.
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: contribuyentes (difusos). Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, baja; de la confianza, baja. Por qué: un ejecutor (DPS), lista previa (Sisbén IV) y pago directo.
- **Riesgos de captura o de incumplimiento.** Uso electoral de las listas; errores de inclusión y exclusión; integración de registros (el error de 2023 sumó 1,6 puntos a la pobreza medida); costo permanente sin fuente.
- **Secuencia.** Fase 0. Focalización con Sisbén IV y pago digital desde el año 1; su escala depende de la fuente (MED-01 a MED-04).
- **Clase de hipótesis.** Robusta (candidata).

**MED-22 · Pensión no contributiva ampliada (pilar solidario, Colombia Mayor)**

- **Mecanismo.** Ingreso para mayores sin pensión.
- **En el modelo.** Palancas: transfers (adultos mayores). Mecanismos: pobreza y Gini en M2. Módulos: M2. Canal único del banco: ingreso de los mayores pobres.
- **Evidencia.** Calidad: observacional; peldaño 1; etiqueta: contabilidad del ingreso; efecto en pobreza con intervalo ancho. El subsidio pasó de COP 80.000 a 230.000 al mes desde el 1-oct-2025 para mujeres mayores de 70, hombres mayores de 75 y mayores de 80; meta de 3,1 millones de beneficiarios (prensa). Asociación con mejor salud autoevaluada (secundaria). Solo 24 % de los mayores de 65 tenía pensión según la Comisión del Gasto (2017, vía prensa). Fuente: Portafolio (31-ago-2025); Comisión del Gasto y la Inversión Pública (2017), vía El Espectador. Fichas T10 P1, T03 P6.b. Rol en el banco: sin efecto medido en pobreza.
- **Costo fiscal y rezago.** Costo de 0,16 a 0,46 % del PIB por año. Cálculo propio con el PIB de 2025: 3,1 millones a COP 80.000 al mes (0,16 %) y a COP 230.000 (0,46 %, cota superior porque el monto alto es solo para algunos grupos). Rezago hasta el efecto: ≈ 0,5 años (rango 0,2-1); meses.
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: contribuyentes (difusos). Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, baja; de la confianza, baja. Por qué: pago directo con lista previa.
- **Riesgos de captura o de incumplimiento.** Costo permanente; doble subsidio con el régimen contributivo; uso electoral.
- **Secuencia.** Fase 1. Dentro de MED-23 o por presupuesto (fases 1-2).
- **Clase de hipótesis.** Robusta en adopción; eficacia sin efecto identificado.

**MED-23 · Reforma pensional contributiva (pilares, umbral y ajuste paramétrico del régimen de prima media)**

- **Mecanismo.** Reparte de otro modo el subsidio pensional, hoy regresivo; sostenibilidad fiscal de largo plazo; cobertura.
- **En el modelo.** Palancas: transfers (pilar solidario). Mecanismos: rigidez (pensiones: 2,6-4,2 % del PIB del GNC en 2019-2026); distribución por decil; ahorro. Módulos: M2, M3. Canal único del banco: subsidios pensionales e incidencia.
- **Evidencia.** **Sin evidencia de impacto.** Calidad: sin evidencia de impacto; peldaño 5; etiqueta: intervalo ancho. Sin evaluación. Los quintiles 4 y 5 reciben 74,2 % de los subsidios pensionales (DNP, datos de 2015, vía Farné) y la Comisión del Gasto (vía prensa) da 86 % al quintil más rico: no son incompatibles, miden universos distintos (brecha 01); con la incidencia por decil del CEQ, el quintil superior recibe ≈ 76 % del flujo de pensiones (rango 74-86 %), los quintiles 4 y 5 ≈ 92 % y los deciles 1 y 2 ≈ 0,3 %, y el grupo de USD 10 o más al día recibe 86,5 % (2010) y 88,7 % (2014) de las pensiones contributivas; el efecto de las pensiones sobre el Gini tiene signo no identificado (±0,5); el subsidio por pensionado de altos ingresos va de COP 456 a 1.030 millones según quién lo calcule. Según la prensa, la Ley 2381 de 2024 entra en vigor el 1-abr-2027, tras la revisión de la Corte. Fuente: DNP (2018); Farné y Nieto (2017); Comisión del Gasto (2017). Fichas T03 P6.b, T11 P8, ficha 2022 §4 y §6. Rol en el banco: sin efecto medido.
- **Costo fiscal y rezago.** Costo de 0,2 a 0,8 % del PIB por año, central 0,4 (CARF 2025-2026; brecha 02). El flujo de caja: en el corto plazo depende del traslado de cotizaciones y en el largo de los parámetros. Rezago hasta el efecto: ≈ 2 años (rango 0-30); inmediato en flujos de caja; décadas en el pasivo pensional.
- **Integración de brechas (5-dic).** Costo (brecha 02, CARF): 0,2 % del PIB (semicontributivo, abril de 2026), 0,4 de promedio en 2027-2036 (septiembre de 2025) y 0,8 sumando los tres pilares (abril de 2025); el valor presente de contributivo y semicontributivo se acerca a 100 % del PIB a 2100. Reparto (brecha 01): el quintil superior recibe ≈ 76 % del flujo de pensiones (74-86 %); 74,2 % y 86 % miden universos distintos.
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: administradoras privadas, sindicatos y futuros pensionados de ingresos altos. Adopción viable en 3 de 18 celdas (6 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Con confianza baja: F alta: media-baja-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, alta. Por qué: la gente cotiza y confía en un sistema público si cree que cumplirá; la Corte y los litigios definen la vigencia. La de 2023-2024 tardó ≈ 16 meses en el Congreso y casi cinco años hasta su vigencia (ficha 2022).
- **Riesgos de captura o de incumplimiento.** Caída por trámite; costo de transición; que el ahorro trasladado se use en gasto corriente; litigiosidad.
- **Secuencia.** Fase 1. En la primera legislatura si la favorabilidad es alta; si no, en la fase 3.
- **Clase de hipótesis.** Solo con C alta; solo con F alta (adopción); ventana de la 1.ª legislatura.

**MED-24 · Reforma a la salud (atención primaria territorial y cambio del aseguramiento)**

- **Mecanismo.** Más atención primaria y prevención; cambia quién administra el riesgo y los pagos.
- **En el modelo.** Palancas: health (% del PIB). Mecanismos: capacidadTerritorial; rigidez (el aseguramiento en salud es inflexible: $46,5 billones en el PGN de 2026); ejecucion territorial. Módulos: M2, M3. Canal único del banco: salud y gasto.
- **Evidencia.** **Evidencia parcial (brecha 02).** Calidad: cuasiexperimental en Colombia para el aseguramiento subsidiado (peldaño 2) y en Brasil para la atención primaria (peldaño 3); la reorganización del aseguramiento, sin evidencia (peldaño 5); etiqueta: asimétrico en la atención primaria, ancho y simétrico en la reorganización. Antes: sin evidencia de impacto, peldaño 5. Sin evaluación en Colombia. Costa Rica: los equipos básicos de atención primaria bajaron la mortalidad infantil 8 % (resumen; no verificado). La reforma se archivó en la Comisión Séptima del Senado en abril de 2024 y, según una fuente no verificada, de nuevo en diciembre de 2025. Fuente: Rosero-Bixby (2004), resumen. Fichas T10 P7, T06 P5 y P8, ficha 2022 §4. Rol en el banco: sin efecto medido.
- **Costo fiscal y rezago.** Costo de 0,0 a 0,7 % del PIB por año, central 0,6 (CARF, septiembre de 2025; en disputa con el aval de MinHacienda; brecha 02). Rezago hasta el efecto: ≈ 5 años (rango 3-10).
- **Integración de brechas (5-dic).** Miller, Pinto y Vera-Hernández (2013; regresión discontinua sobre el puntaje del Sisbén): el régimen subsidiado sube en +0,29 la probabilidad anual de al menos una visita preventiva (+75 % sobre 0,39) y en +1,50 los controles de crecimiento al año, y baja el gasto hospitalario de bolsillo (−58.870 COP) y su variabilidad; sin efecto en el peso al nacer. Evalúa el aseguramiento que la reforma reorganiza, no la reorganización. Rocha y Soares (2010) dan la analogía de la atención primaria en Brasil (solo resumen). Propuesta de la brecha 02: partir la medida en MED-24a (atención primaria y aseguramiento de los pobres, asimétrico, peldaño 3) y MED-24b (reorganización del aseguramiento, simétrico, peldaño 5); no se aplicó en los conteos.
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: aseguradoras, prestadores, gremios médicos y algunos territorios. Adopción viable en 3 de 18 celdas (6 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Con confianza baja: F alta: media-baja-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, alta. Por qué: la parte territorial depende de la capacidad municipal; la transición, de la confianza de usuarios y prestadores.
- **Riesgos de captura o de incumplimiento.** Interrupción del servicio en la transición; liquidez del sistema; captura territorial; ejecución territorial débil.
- **Secuencia.** Fase 3. Después de MED-15, para la parte territorial.
- **Clase de hipótesis.** Solo con G alta; solo con C alta; solo con F alta (adopción); ventana de la 1.ª legislatura.

#### Familia F · Capital humano

**MED-25 · Primera infancia integral con transición de calidad al preescolar**

- **Mecanismo.** Capital humano temprano; el efecto depende del eslabón siguiente.
- **En el modelo.** Palancas: education (primera infancia). Mecanismos: capital humano (hc de M2) con rezago. Módulos: M2, M7. Canal único del banco: desarrollo infantil.
- **Evidencia.** Calidad: cuasiexperimental en Colombia; peldaño 2; etiqueta: efecto. De Cero a Siempre: +0,25 DE en lenguaje receptivo en 2013 (≈ 1 DE para los tratados); sin efecto significativo en 2016. Los autores conjeturan, sin datos, que el preescolar siguiente, de baja calidad, borró el efecto. Fuente: Uniandes-ICBF (2017), Conclusiones, pp. 41-43. Ficha T10 P1. Rol en el banco: efecto medido en Colombia.
- **Costo fiscal y rezago.** Gasto del programa existente de 0,33 a 0,44 % del PIB por año (ICBF, primera infancia, 2019-2025; brecha 02); el costo incremental no tiene dato (es más caro por niño en centros que en hogares comunitarios). Rezago hasta el efecto: ≈ 3 años (rango 2-20); 2-3 años en desarrollo; décadas en ingreso.
- **Integración de brechas (5-dic).** Costo (brecha 02): la línea de primera infancia del ICBF fue de 0,33-0,44 % del PIB en 2019-2025 (COP 6,20 billones en 2025); es el programa existente, no el costo incremental.
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: nadie en concreto. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, baja. Por qué: depende de la calidad de la oferta y del eslabón siguiente.
- **Riesgos de captura o de incumplimiento.** Efecto que se desvanece; cobertura sin calidad.
- **Secuencia.** Fase 1. Con la jornada completa (MED-26) como eslabón siguiente (fases 1-2).
- **Clase de hipótesis.** Solo con G alta.

**MED-26 · Jornada completa en colegios oficiales**

- **Mecanismo.** Más tiempo de aprendizaje; más efecto en colegios pobres y rurales.
- **En el modelo.** Palancas: education; infra (aulas y comedores). Mecanismos: capital humano (hc). Módulos: M2, M7. Canal único del banco: aprendizaje.
- **Evidencia.** Calidad: cuasiexperimental en Colombia (efectos fijos de escuela); peldaño 2; etiqueta: efecto. ≈ +0,1 DE en las pruebas de 5.º y 9.º, más en matemáticas, en 9.º y en colegios pobres y rurales. La meta legal de jornada única (2025 urbana y 2030 rural) se derogó en 2019; en 2025 había 3.624 establecimientos en jornada única. Fuente: Hincapié (2016), BID IDB-WP-679 (resumen). Ficha T10 P1. Rol en el banco: efecto medido en Colombia.
- **Costo fiscal y rezago.** Costo de 0,06 a 0,12 % del PIB por año, solo en aulas (CONPES 3831; brecha 02); docentes y alimentación sin dato. Rezago hasta el efecto: ≈ 3 años (rango 1-6); años de exposición.
- **Integración de brechas (5-dic).** Costo (brecha 02): CONPES 3831 estimó las aulas de la jornada única en COP 4,5-8,52 billones de 2015, que repartidos en nueve años dan 0,06-0,12 % del PIB por año; docentes y alimentación sin dato.
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: nadie en concreto. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, baja. Por qué: requiere infraestructura y ejecución de las secretarías de educación.
- **Riesgos de captura o de incumplimiento.** Jornada larga sin calidad; costos recurrentes de nómina.
- **Secuencia.** Fase 2.
- **Clase de hipótesis.** Solo con G alta.

**MED-27 · Acceso de estudiantes pobres a educación superior de calidad (crédito condonable o beca condicionada a graduarse; gratuidad en públicas)**

- **Mecanismo.** Más acceso, graduación e ingreso formal de jóvenes pobres con buen puntaje.
- **En el modelo.** Palancas: education (superior). Mecanismos: capital humano (hc); distribución (movilidad). Módulos: M2, M7. Canal único del banco: educación superior.
- **Evidencia.** Calidad: cuasiexperimental en Colombia (crédito condonable); sin evaluación (gratuidad); peldaño 2; etiqueta: efecto. Ser Pilo Paga: acceso a universidad de alta calidad +36,3 puntos (101 %); título a siete años +6,2 puntos; ingreso formal +USD 55,55-59,77 al mes a siete años, cerca de un tercio de la media de control; sin pérdidas para los no elegibles. Gratuidad en públicas (939.282 estudiantes en 2025, 97 % de la matrícula pública): sin evaluación. Fuente: Londoño-Vélez, Rodríguez, Sánchez y Álvarez (2022), documento de trabajo, pp. 2-4. Ficha T10 P1. Rol en el banco: efecto medido en Colombia.
- **Costo fiscal y rezago.** Costo de 0,06 a 0,08 % del PIB por año en estado estable (Ser Pilo Paga, NBER WP 31737; brecha 02). El faltante citado en 2018 para garantizar a 40.000 beneficiarios fue de COP 2 billones (≈ 0,20 % del PIB de 2018, en varios años; cálculo propio). Gratuidad: sin dato. Rezago hasta el efecto: ≈ 6 años (rango 4-7).
- **Integración de brechas (5-dic).** Costo (brecha 02): 0,06-0,08 % del PIB por año en estado estable (COP 58,1-76,1 millones por beneficiario y ≈ 10.000 por cohorte). Deja de ser un costo permanente que exija fuente en H09. La versión publicada de Ser Pilo Paga (JPE 2026) da +18 puntos logarítmicos de ingreso a nueve años y un MVPF de 1,0 a 3,2.
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: universidades públicas, que compiten por recursos. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, baja. Por qué: depende de que haya cupos de calidad.
- **Riesgos de captura o de incumplimiento.** Costo por estudiante alto; captura por las universidades privadas; continuidad (el programa terminó en 2018 y la causa no está establecida en las fuentes).
- **Secuencia.** Fase 1. Fases 1-2.
- **Clase de hipótesis.** Robusta (candidata).

#### Familia G · Tierra, conflicto, economías ilegales y justicia

**MED-28 · Reforma agraria y formalización (compra y adjudicación, restitución y jurisdicción agraria)**

- **Mecanismo.** Redistribuye tierra y da títulos; hipótesis: más seguridad jurídica, inversión rural y menos conflicto por la tierra.
- **En el modelo.** Mecanismos: tierra (formalización y catastro); conflicto (M4); justicia. Módulos: M4, M2. Canal único del banco: propiedad y uso de la tierra.
- **Evidencia.** **Evidencia por analogía (brecha 02).** Calidad: cuasiexperimental sobre la adjudicación de baldíos (Faguet, Sánchez y Villaveces 2020); peldaño 3; etiqueta: intervalo asimétrico, con signo condicionado a la concentración local. Antes: sin evidencia de impacto, peldaño 5. Sin efecto medido sobre ingreso o producción. En 2022-2026 se compraron 254.103 ha (25,4 % de la meta) y se entregaron 90.608 (6 % de 1,5 millones). Restitución: 938.339 ha en sentencias y 633.251 entregadas (67,5 %) a 2025. El 0,4 % de las unidades agropecuarias (más de 500 ha) tenía 77,3 % del área en 2014; 52,7 % de los predios rurales eran presuntamente informales en 2019. Los hogares restituidos se integran más al mercado (sin magnitud). Fuente: Contraloría (vía Portafolio, 24-oct-2026); URT (2025), pp. 17-18; Censo Nacional Agropecuario 2014; UPRA. Fichas T10 P4, T11 P5, T05 P2.3, ficha 2022 §4 y §12, ficha 1970 §7 (Chicoral). Rol en el banco: sin efecto medido.
- **Costo fiscal y rezago.** Costo de 0,05 a 0,27 % del PIB por año, central 0,12 (apropiación de la ANT y la URT, 2019-2025; incluye funcionamiento; brecha 02). Rezago hasta el efecto: ≈ 10 años (rango 5-15); 14 años de la ley de restitución con 68 % de lo ordenado entregado.
- **Integración de brechas (5-dic).** Faguet, Sánchez y Villaveces (2020; 484.000 adjudicaciones de baldíos de 1960-2010, identificación tipo Bartik): +1 unidad logarítmica de hectáreas distribuidas por habitante baja el NBI 1,9-2,9 puntos, pero el latifundio anula 66-79 % del beneficio (100 % en el 9.º decil de latifundio y 161 %, de signo contrario, en el 10.º). El efecto es heterogéneo y depende de la concentración inicial de cada municipio; son baldíos, no compra de predios privados. Peldaño 3, no 2. La corrección de 2022 del artículo no se leyó.
- **Factibilidad por escenario.** Instrumento: ley; quién pierde: gremios agrarios, despojadores y grupos armados. Adopción viable en 4 de 18 celdas (6 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-baja | F media: baja-baja-baja | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, media. Por qué: depende del orden público, de la ANT y del registro; la compra no es entrega sin acto y registro.
- **Riesgos de captura o de incumplimiento.** Violencia contra reclamantes; captura de la adjudicación; tierras compradas sin acto ni registro; regla cambiada por la vía política (antecedente de Chicoral).
- **Secuencia.** Fase 2. Después de MED-16 (catastro) y de MED-29 (presencia del Estado) (fases 2-3).
- **Clase de hipótesis.** Solo con G alta; solo con F alta (adopción); ventana de la 1.ª legislatura.

**MED-29 · Llegada integral del Estado a las zonas que deja un grupo armado, antes de que salga**

- **Mecanismo.** Llena el vacío de poder; evita que otro armado lo ocupe; baja la deforestación y la violencia selectiva.
- **En el modelo.** Palancas: security; justicia. Mecanismos: capacidadTerritorial; conflicto / ilegal (vacíos de M4). Módulos: M4, M3. Canal único del banco: control territorial.
- **Evidencia.** Calidad: cuasiexperimental en Colombia; peldaño 2; etiqueta: efecto (deforestación); intervalo ancho (violencia). Donde se retiraron las FARC, la deforestación subió 0,12 puntos (0,23 DE), menos donde había capacidad estatal. El aumento de asesinatos de líderes donde el Estado no llegó es el patrón reservado 22 y no fija la magnitud; la magnitud de la capacidad sale del ancla de la red (MED-15). Fuente: Prem, Saavedra y Vargas (2019), HiCN WP 288, Tabla 2; Prem, Rivera, Romero y Vargas (2022), QJPS 17(3) (solo para validar). Fichas T12 P7 y P8, T02 P6. Rol en el banco: deforestación: efecto; violencia selectiva: patrón reservado 22.
- **Costo fiscal y rezago.** Techo de referencia de 0,34 a 0,94 % del PIB por año (Plan Marco de Implementación, CONPES 3932; brecha 02). Rezago hasta el efecto: ≈ 2 años (rango 1-3).
- **Integración de brechas (5-dic).** Costo de referencia (brecha 02): el Plan Marco de Implementación del Acuerdo (CONPES 3932) suma COP 129,5 billones de 2016 en 15 años: 0,34 % del PIB por año solo con el PGN y 0,94 % con todas las fuentes; es un techo, no el costo propio de la medida.
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: armados que ocupan los vacíos (no son actores del Congreso). Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, media. Por qué: exige coordinar Defensa, Justicia y la ART en territorios difíciles.
- **Riesgos de captura o de incumplimiento.** Militarización sin servicios; violencia contra líderes; captura del territorio por grupos sucesores.
- **Secuencia.** Fase 1. Antes de anunciar cualquier beneficio en esas zonas (MED-32) (fases 1-2).
- **Clase de hipótesis.** Solo con G alta.

**MED-30 · Desminado humanitario posconflicto con despeje completo**

- **Mecanismo.** Libera tierra y movilidad; sube la actividad económica y la escolaridad local.
- **En el modelo.** Mecanismos: capital y PTF local (M4 → M2); conflicto. Módulos: M4, M2. Canal único del banco: uso del territorio.
- **Evidencia.** Calidad: cuasiexperimental en Colombia; peldaño 2; etiqueta: efecto. Luminosidad nocturna +12,4 % y población +2,7 % tras cada evento; +6,7 a 8,1 puntos de probabilidad de desempeño satisfactorio en pruebas; ≈ 0,7 puntos de crecimiento por año en 2013-2019 (5,1 % acumulado); USD 7 de beneficio por dólar tras un año (cálculo aproximado de los autores). El desminado durante operaciones no tiene efecto o es negativo. Fuente: Prem, Purroy y Vargas (2022), TSE WP 22-1305, pp. 3-4. Ficha T12 P8 y medidas. Rol en el banco: efecto medido en Colombia.
- **Costo fiscal y rezago.** Sin dato anual. Sin dato; beneficio de USD 7 por dólar según los autores. Rezago hasta el efecto: ≈ 1 año (rango 1-2).
- **Integración de brechas (5-dic).** Costo (brecha 02): sigue sin dato; la línea visible de Presidencia es de 0,0001-0,0004 % del PIB por año, pero la operación está en otras entidades y en la cooperación.
- **Factibilidad por escenario.** Instrumento: gestión administrativa; quién pierde: nadie en concreto. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-alta-media | F media: alta-alta-media | F baja: alta-alta-media. Dependencia de la eficacia: de la gobernabilidad, baja; de la confianza, baja. Por qué: solo donde no hay conflicto activo; lo ejecutan organizaciones especializadas.
- **Riesgos de captura o de incumplimiento.** Solo sirve donde no hay conflicto activo; resiembra de minas.
- **Secuencia.** Fase 0. En zonas posconflicto.
- **Clase de hipótesis.** Robusta (candidata).

**MED-31 · Interdicción y destrucción de laboratorios en vez de erradicación forzosa y aspersión**

- **Mecanismo.** Golpea el eslabón de más valor del negocio; la erradicación desplaza cultivos.
- **En el modelo.** Palancas: security (asignación del gasto). Mecanismos: conflicto / ilegal: submódulo de coca de M4. Módulos: M4. Canal único del banco: oferta de cocaína y rentas armadas.
- **Evidencia.** Calidad: observacional (modelo calibrado) y cuasiexperimental (aspersión); peldaño 2; etiqueta: efecto (ancla del submódulo). +1 % de gasto en interdicción baja 0,296 % la cocaína que llega al consumidor, frente a 0,007 % en erradicación; costo por kilo de USD 175.000 frente a 940.000; reasignar daría una ganancia de eficiencia de 14,4 % (11,6 ± 8,6). La aspersión reduce 0,02-0,065 ha de coca por hectárea asperjada (USD 37.000-120.000 por hectárea reducida). ≈ 3 ha menos por laboratorio destruido (estudio en curso). Fuente: Mejía y Restrepo (2016), JEBO; Mejía, Restrepo y Rozo (2014). Fichas T12 (medidas y P9.1), T07 (medidas), T10 P3. Rol en el banco: Mejía y Restrepo es ancla del submódulo de coca de M4.
- **Costo fiscal y rezago.** Sin costo directo. Reasignación del gasto en seguridad. Rezago hasta el efecto: ≈ 1 año (rango 1-2).
- **Factibilidad por escenario.** Instrumento: gestión administrativa; quién pierde: redes del narcotráfico. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-alta-media | F media: alta-alta-media | F baja: alta-alta-media. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, baja. Por qué: depende de la capacidad de interdicción y del apoyo de EE. UU., un factor semiendógeno.
- **Riesgos de captura o de incumplimiento.** Violencia por la disputa de rutas; dependencia de la ayuda y de la certificación de EE. UU.; efectos sobre el precio.
- **Secuencia.** Fase 0.
- **Clase de hipótesis.** Robusta (candidata).

**MED-32 · Sustitución de cultivos con pagos a tiempo y sin anuncio previo de beneficios**

- **Mecanismo.** Anunciar sin capacidad de entregar crea un incentivo a sembrar; se trata de anunciar solo lo que se puede entregar y pagar a tiempo.
- **En el modelo.** Palancas: transfers condicionadas a sustitución. Mecanismos: conflicto / ilegal (M4); cumplimiento y confianza (credibilidad). Módulos: M4, M6. Canal único del banco: decisión de sembrar coca.
- **Evidencia.** Calidad: cuasiexperimental en Colombia; peldaño 2; etiqueta: efecto, con signo contrario al buscado si se anuncia sin entregar. La evaluación del PNIS atribuye al anuncio un aumento de la coca de «8,87 veces» en las celdas vecinas y 4,81 en las vecinas de las vecinas; los pagos llegaron a tiempo a 10,3 % (alimentación), 15,4 % (huertas) y 12,5 % (proyectos) de los hogares; la asistencia técnica se ejecutó 2,3 %; el proyecto productivo con huertas bajó el índice de pobreza multidimensional 0,032. El estudio del anuncio de 2014 (Mejía, Prem y Vargas) es el patrón reservado 23 y no fija la magnitud. Fuente: Ipsos-Uniandes para el DNP (2023), resumido por CESED-Uniandes (2024), pp. 12-21. Fichas T10 P3, T12 P8. Rol en el banco: efecto de la evaluación del DNP; el estudio de 2014 solo valida (patrón 23).
- **Costo fiscal y rezago.** Costo de 0,08 a 0,10 % del PIB por año (techo por familia repartido en 4-5 años; brecha 02). Techo de COP 36 millones por familia: ≈ COP 3,6 billones de 2017 para 99.097 familias (≈ 0,39 % del PIB de 2017 en varios años; cálculo propio; las familias no se verificaron). Rezago hasta el efecto: ≈ 1 año (rango 0-4); inmediato el efecto del anuncio; 2-4 años los proyectos.
- **Integración de brechas (5-dic).** Costo (brecha 02): el techo de COP 36 millones por familia para 99.097 familias (0,39 % del PIB de 2017) da 0,08-0,10 % del PIB por año repartido en cuatro o cinco años.
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: redes del narcotráfico. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, alta. Por qué: «alta al firmar, baja al ejecutar»: sin coordinación ni pagos a tiempo, el efecto cambia de signo.
- **Riesgos de captura o de incumplimiento.** Anuncio que dispara la siembra; pagos tardíos que destruyen la credibilidad; deforestación (+15,4 % a +22,7 % en las celdas del programa con proyectos y huertas).
- **Secuencia.** Fase 2. Después de MED-29 y con la plata apropiada.
- **Clase de hipótesis.** Solo con G alta; solo con C alta.

**MED-33 · Justicia y Estado de derecho (capacidad de investigación y sanción; menos impunidad)**

- **Mecanismo.** Sube la sanción esperada y la seguridad jurídica; según estudios entre países, sube el ingreso de largo plazo.
- **En el modelo.** Palancas: presupuesto de la Fiscalía y la rama judicial. Mecanismos: justicia; cumplimiento: probabilidad de sanción en M6; PTF y costo de capital en M2 (no sumar con confianza → PTF). Módulos: M6, M2. Canal único del banco: sanción esperada y seguridad jurídica.
- **Evidencia.** **Sin evidencia de impacto.** Calidad: sin evidencia de impacto en Colombia; cuasiexperimental entre países (cota); peldaño 3; etiqueta: efecto de otro país, como cota (rango duplicado). En Colombia, 5,1 % de los homicidios que entraron al sistema acusatorio en 2005-2011 terminó en condena, y 0,6 % de los delitos contra la administración pública. Entre países: 2,0 log-puntos de ingreso por desviación estándar de Estado de derecho con variables instrumentales (mortalidad de colonos; t = 3,55), la especificación preferida de Rodrik, Subramanian y Trebbi (2004, Tabla 2, panel B); rango del banco de efectos de −0,208 a 4,21 (κ = 2 por lugar). Los MCO (0,69 a 0,80) son asociación, no efecto. Es un efecto de nivel entre países: aplicarlo a Colombia es un supuesto del motor (validez externa). El cálculo de T08 de cerrar un tercio de la brecha con Chile en 25-30 años (+18 % a +36 % del PIB por habitante) se rehízo el 9-dic con la lectura del banco: exp(β × 0,437), con 0,437 desviaciones estándar = un tercio de la brecha de 1,31 con Chile, da +35 % a +42 % con los MCO (β = 0,69 a 0,80, asociación) y +140 % con el 2,0 de variables instrumentales (el preferido del artículo; con el rango del banco de −0,208 a 4,21 iría de −9 % a +529 %); el 0,38 de T08 era un cálculo propio (regresión de 18 países), no de Rodrik, Subramanian y Trebbi, y ya no se usa. Fuente: Fiscalía, vía T05 [10] (pp. 70-72); Rodrik, Subramanian y Trebbi (2004), Tabla 2, panel B (banco de efectos `rodrik-2004-estado-de-derecho`); cálculo de T08 (A7). Fichas T05 P4, T08 P6.1 y P7. Rol en el banco: efecto de otro país.
- **Costo fiscal y rezago.** Sin costo de la medida; gasto base de 0,957 % del PIB en 2025 (cada +10 % real, 0,10 % del PIB; brecha 02). Rezago hasta el efecto: ≈ 20 años (rango 10-30).
- **Integración de brechas (5-dic).** Gasto base (brecha 02): Fiscalía 0,354 %, Medicina Legal 0,026 % y Rama Judicial 0,577 % del PIB = 0,957 % en 2025 (0,806 en 2019); cada +10 % real cuesta 0,10 % del PIB. No es el costo de la medida.
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: quien se beneficia de la impunidad. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, media. Por qué: requiere coordinación entre Fiscalía, jueces y policía y relación estable con las cortes.
- **Riesgos de captura o de incumplimiento.** Populismo punitivo; congestión carcelaria; politización de la Fiscalía.
- **Secuencia.** Fase 2. Continua (fases 2-3).
- **Clase de hipótesis.** Solo con G alta.

**MED-34 · Seguridad urbana focalizada (urbanismo social con transporte y veda intermitente del porte de armas)**

- **Mecanismo.** Obras de barrio con transporte y restricción del porte de armas en días de riesgo bajan los homicidios locales.
- **En el modelo.** Palancas: security (local); infra (local). Mecanismos: conflicto urbano en M4 (municipal); confianza local. Módulos: M4. Canal único del banco: violencia urbana.
- **Evidencia.** Calidad: cuasiexperimental en Colombia (local); peldaño 2; etiqueta: efecto (local). Medellín: la caída de homicidios fue 66 % mayor en los barrios intervenidos (razón de tasas 0,33; IC 95 % 0,18-0,61). Veda al porte de armas: razón de tasas 0,87 (0,77-0,98) en Bogotá y 0,86 (0,76-0,97) en Cali. La policía comunitaria no mostró efecto en seis experimentos de otros países. Fuente: Cerdá y otros (2012), Am J Epidemiol 175(10); Villaveces y otros (2000). Fichas T10 P3, T09 P5 y P10. Rol en el banco: efecto medido en Colombia, local.
- **Costo fiscal y rezago.** Costo marginal ≈ 0 en el patrullaje con servicios de Bogotá (reasignación; brecha 02); el costo del urbanismo social no está medido (Cerdá y otros no lo reportan). Rezago hasta el efecto: ≈ 2 años (rango 1-4).
- **Integración de brechas (5-dic).** El experimento de Bogotá (Blattman, Green, Ortega y Tobón 2021; 1.919 calles al azar) muestra que el patrullaje duplicado y los servicios, solos, no reducen el delito; donde coinciden, el delito reportado cae 57 %, pero se desplaza a calles a menos de 250 m (delitos contra la propiedad +1.384, 5 %) y la reducción total queda por debajo de 2 %. La medida reúne dos intervenciones con evidencia opuesta: urbanismo social y veda de armas (efecto local medido) y patrullaje focalizado (efecto agregado nulo). Propuesta: separarlas (MED-34a y MED-34b); las candidatas plenas a robustas bajan de 9 a 8. T09 decía «5 %» de baja en homicidios y delitos sexuales sin verificar: el texto da 7 % (86 casos, no significativo).
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: nadie en concreto. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, media. Por qué: lo ejecutan las alcaldías; validez externa por probar.
- **Riesgos de captura o de incumplimiento.** Desplazamiento del delito; validez externa (una ciudad y 48 barrios).
- **Secuencia.** Fase 0. En ciudades (fases 0-1).
- **Clase de hipótesis.** Robusta (candidata) con condiciones: solo la parte de urbanismo social y veda de armas (brecha 02).

#### Familia H · Productividad, infraestructura y cooperación

**MED-35 · Competencia y menos trámites (menos mala asignación entre empresas)**

- **Mecanismo.** Las empresas más productivas crecen y los recursos se reasignan; más inversión en sectores trabados.
- **En el modelo.** Palancas: regulation (trámites 0-1); competition (% del PIB); tariff. Mecanismos: PTF en M2 (selección por apertura). Módulos: M2. Canal único del banco: asignación de recursos entre empresas.
- **Evidencia.** Calidad: observacional con supuestos; peldaño 3; etiqueta: techo; efecto con supuestos. Bajar la dispersión de la productividad de 0,70 a 0,60 en 20 años: PTF +20 %; al nivel de EE. UU.: +43 % (no verificado). La apertura de los noventa subió la PTF 3,3 log-puntos por selección en 1992-1998 (microdatos de plantas). Respuesta a solicitudes de concesión minera: 403 días frente a una meta de 180 (ficha 2010); exploración de hidrocarburos de USD 1.290 millones (2022) a ≈ 740 millones (2025) (ficha 2026). Fuente: T08 (A11 y medidas); Eslava y otros (vía F01); fichas 1990, 2010 y 2026 §12. Rol en el banco: Eslava y otros alimenta un canal de PTF de M2.
- **Costo fiscal y rezago.** Sin costo directo. Rezago hasta el efecto: ≈ 10 años (rango 5-20).
- **Factibilidad por escenario.** Instrumento: decreto; quién pierde: sectores protegidos. Adopción viable en 12 de 18 celdas (12 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-alta-media | F media: media-media-media | F baja: baja-baja-baja. Dependencia de la eficacia: de la gobernabilidad, media; de la confianza, baja. Por qué: depende de la autoridad de competencia y de no capturar al regulador.
- **Riesgos de captura o de incumplimiento.** Captura del regulador; costos ambientales y sociales si se destraba sin consulta; conflicto en zonas mineras.
- **Secuencia.** Fase 1. Fases 1-2.
- **Clase de hipótesis.** Robusta en adopción; eficacia sin efecto identificado.

**MED-36 · Infraestructura estructurada (vías, energía y vías terciarias) con ejecución medida**

- **Mecanismo.** Capital público efectivo = inversión × ejecución × (1 − fuga) (ARQUITECTURA-MOTOR §2.3, M2).
- **En el modelo.** Palancas: infra. Mecanismos: ejecucion; fuga (rango). Módulos: M2, M3. Canal único del banco: capital público efectivo.
- **Evidencia.** Calidad: elasticidad de otros países; observacional en Colombia; peldaño 3; etiqueta: efecto de otro país × ejecución observada. Elasticidad del producto al capital público de 0,083 (corto plazo) a 0,122 (largo plazo); con Calderón, Moral-Benito y Servén (2015), que incluyen a Colombia, el rango propuesto es 0,07 / 0,09 / 0,12 (brecha 08). 4G: 93,32 % de avance y COP 67,23 billones de inversión a dic-2025 (autoinforme de la ANI). El costo del racionamiento eléctrico de 1992-1993 no tiene cifra verificada: la de «cerca de 1 % del PIB» no aparece en las fuentes de la ficha 1990 [no verificado]. Fuente: Bom y Ligthart (vía F13); ANI (14-sep-2026). Fichas T10 P6, T13, ficha 1990 §8 y §12. Rol en el banco: efecto de otro país.
- **Costo fiscal y rezago.** Costo de 0,35 % del PIB por año. 4G ≈ 3,6 % del PIB de 2025 acumulado en unos diez años (≈ 0,35 % por año; cálculo propio); la mayor parte con financiación privada y vigencias futuras. Rezago hasta el efecto: ≈ 7 años (rango 5-10).
- **Integración de brechas (5-dic).** El canal de capital da +0,04 a +0,37 puntos del PIB por año de flujo con los Δ de TX-1 y un capital público/PIB supuesto de 0,4-0,7; un multiplicador de demanda daría hasta 20 veces más y movería el efecto de ≈ 7 años a los dos primeros (brecha 08 §1.6). No hay serie oficial de capital público. Colombia saca 3,07 de 4 en el índice de gestión de la inversión pública (tercera de 71 países), con la ejecución como el eslabón débil (2,13).
- **Factibilidad por escenario.** Instrumento: presupuesto; quién pierde: nadie en concreto (compite por espacio fiscal). Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-media-media | F media: media-media-media | F baja: media-media-media. Dependencia de la eficacia: de la gobernabilidad, alta; de la confianza, baja. Por qué: predios, licencias y contratos: la ejecución observada va de 0,56 a 0,89.
- **Riesgos de captura o de incumplimiento.** Renegociaciones (280 % del costo inicial en 25 concesiones); predios; obras inconclusas (1.795 proyectos por COP 21,1 billones a ene-2024); corrupción (casos con fallo, como Ruta del Sol II).
- **Secuencia.** Fase 2. Con MED-11 y MED-12.
- **Clase de hipótesis.** Solo con G alta.

**MED-37 · Cooperación local: reglas diseñadas con los usuarios y comunicación en el manejo de recursos comunes**

- **Mecanismo.** La comunicación cara a cara repetida sostiene la cooperación; una regla externa débil la sube al principio y luego la erosiona.
- **En el modelo.** Mecanismos: cumplimiento: sanción social y reciprocidad (ρ_r = 0,25-0,39); confianza local. Módulos: M6. Canal único del banco: cooperación en bienes comunes.
- **Evidencia.** Calidad: experimental en Colombia (juegos de campo); peldaño 2; etiqueta: efecto (validez externa por probar). 1.095 participantes en diez veredas: una regla externa con monitoreo imperfecto sube la fracción de decisiones en el óptimo social de 14 % a 40-50 % y, en otro diseño, la cooperación se erosiona 0,42 meses por ronda; con comunicación cara a cara se sostiene. Fuente: Cárdenas (2009); Cárdenas y Ostrom (2004), Tabla 1. Ficha T09 P2, P5 y P10. Rol en el banco: ancla de la reciprocidad de M6.
- **Costo fiscal y rezago.** Sin costo directo. Bajo. Rezago hasta el efecto: ≈ 1 año (rango 0,5-3).
- **Factibilidad por escenario.** Instrumento: gestión administrativa; quién pierde: nadie en concreto. Adopción viable en 18 de 18 celdas (18 en la primera legislatura). Adopción por celda, con confianza alta (gobernabilidad alta-media-baja): F alta: alta-alta-media | F media: alta-alta-media | F baja: alta-alta-media. Dependencia de la eficacia: de la gobernabilidad, baja; de la confianza, alta. Por qué: funciona donde hay un grupo definido y un foro; a escala nacional pierde fuerza.
- **Riesgos de captura o de incumplimiento.** Validez externa (grupos de ocho personas); captura por líderes locales.
- **Secuencia.** Fase 0. Como acompañamiento de MED-16, MED-28 y MED-32 en bienes comunes rurales (fases 0-2).
- **Clase de hipótesis.** Solo con C alta.

### 3.5 Las medidas sin evidencia de impacto

Tras la brecha 02, MED-20 (analogía con las leyes 50 y 789, signo negativo), la parte de atención primaria de MED-24 y MED-28 (baldíos, signo condicionado al latifundio) pasan a intervalo asimétrico de peldaño 3, y MED-03 lleva un sesgo a la baja en el recaudo retenido; las demás siguen simétricas y ninguna sube a peldaño 2. El orden de Q7 debe publicarse con y sin esas asimetrías. La lista original, que entra con un intervalo ancho y simétrico alrededor de cero tan ancho como el mayor efecto medido de su clase de canal (regla 5 de la arquitectura), con calidad baja y la marca «sin evidencia», era: MED-03 (Tributaria progresiva de la renta de las personas); MED-04 (Revisión de los gastos tributarios); MED-05 (Estabilidad de las reglas tributarias); MED-08 (Flexibilizar la rigidez del gasto); MED-09 (Atar el plan al presupuesto); MED-16 (Catastro multipropósito y predial); MED-17 (Descentralización con competencias); MED-20 (Reforma laboral de protección); MED-23 (Reforma pensional contributiva); MED-24 (Reforma a la salud); MED-28 (Reforma agraria y formalización); MED-33 (Justicia y Estado de derecho). Además, MED-06, MED-07, MED-10, MED-11, MED-19, MED-22, MED-35 y MED-36 tienen evidencia observacional (de panel, de casos, de contabilidad o entre países), sin un diseño experimental o cuasiexperimental, y MED-14 y MED-18 tienen un efecto medido, pero su adopción es la parte frágil.

### 3.6 Huecos del catálogo

- **Costos.** Tras la brecha 02 siguen sin costo MED-11 (preinversión), MED-15 (capacidad local), MED-18 (rebaja de aportes) y MED-30 (desminado); MED-33 tiene el gasto base (0,957 % del PIB) y MED-34 un costo marginal ≈ 0; MED-13 y MED-14 tienen una cota; las demás, un rango. Con eso H09 se puede correr para casi todas.
- **Fuga.** Ninguna medida de control (MED-12, MED-13) puede mostrar un efecto en riqueza que no sea una cota, porque la fuga sigue sin medirse; la única medición independiente es un canal (estudiantes fantasma, 1,8 %; T04).
- **Medidas que las fichas mencionan y no entraron como medida aparte:** el retorno de regalías al municipio minero (Saavedra y Romero 2021: recortarlo subió la minería ilegal; magnitud no verificada; T12 y T14), la regularización de migrantes (T07, sin coeficientes), la mejora normativa (CONPES 4208, opinión; T02), la independencia del banco central (ya existe) y el filtro de unidad de materia de la ley del plan (T01). Se pueden sumar si Edwin las quiere comparar.
- **Conteo legislativo.** Hay conteo desde 2010 con los registros abiertos de la Cámara y el Senado (brecha 07): 52-69 % de los proyectos del Ejecutivo y 42-57 % de las reformas sustantivas se aprueban, sin gradiente por favorabilidad; las probabilidades indicativas de la regla de factibilidad (0,80 / 0,55 / 0,30) no se reproducen. Falta el tiempo hasta aprobar (el registro no trae la fecha) y el periodo 1998-2010 (Congreso Visible no tiene descarga masiva).

## 4. Secuencia recomendada

- **Fase 0 · Año 1, sin pasar por el Congreso:** MED-01 (Fiscalización personalizada de la DIAN); MED-02 (Factura y nómina electrónicas con cruces); MED-10 (Ejecutor único con meta y caja); MED-11 (Estructuración previa de proyectos); MED-12 (Contratación competitiva); MED-13 (Auditorías aleatorias); MED-21 (Transferencias focalizadas con pago digital); MED-30 (Desminado humanitario); MED-31 (Interdicción en vez de erradicación); MED-34 (Seguridad urbana focalizada); MED-37 (Cooperación local en recursos comunes).
- **Fase 1 · Primera legislatura:** MED-03 (Tributaria progresiva de la renta de las personas); MED-04 (Revisión de los gastos tributarios); MED-05 (Estabilidad de las reglas tributarias); MED-06 (Ahorro de bonanzas con regla); MED-07 (Regla fiscal con consejo vinculante y aforo realista); MED-09 (Atar el plan al presupuesto); MED-14 (Mérito en la dirección pública); MED-18 (Rebaja de aportes a la nómina); MED-22 (Pensión no contributiva); MED-23 (Reforma pensional contributiva); MED-25 (Primera infancia integral); MED-27 (Educación superior de calidad para estudiantes pobres); MED-29 (Llegada integral del Estado); MED-35 (Competencia y menos trámites).
- **Fase 2 · Años 2 y 3, con capacidad instalada:** MED-15 (Capacidad estatal local); MED-16 (Catastro multipropósito y predial); MED-17 (Descentralización con competencias); MED-26 (Jornada completa); MED-28 (Reforma agraria y formalización); MED-32 (Sustitución sin anuncio previo); MED-33 (Justicia y Estado de derecho); MED-36 (Infraestructura estructurada).
- **Fase 3 · Reformas que necesitan ejecución y confianza previas:** MED-08 (Flexibilizar la rigidez del gasto); MED-19 (Regla del salario mínimo); MED-20 (Reforma laboral de protección); MED-24 (Reforma a la salud).

**Por qué este orden (cada razón con su evidencia):**

1. **La favorabilidad se gasta rápido.** En 2022-2026 la tributaria y la ley del plan salieron en unos tres meses, y después la coalición pasó de 55-71 % a 19-35 % en 2,4 años; la pensional tardó ≈ 16 meses y la laboral ≈ 27 (T06 P2 y P5). Con el conteo por año de la brecha 07 la caída continua es de ese gobierno; en 2010-2018 la tasa cae en el año 4 (de 79-81 % a 44-46 %) y en 2018-2022 no cae. Los siete gobiernos desde 1998 sacaron una ley tributaria en diciembre del primer año, también los de favorabilidad baja. Lo que necesita votos va en la primera legislatura; lo que no, no debe gastar ese capital.
2. **Primero la capacidad de cobrar y de ejecutar, después la plata nueva.** Una reforma tributaria sin fiscalización retiene menos (H07), y el espacio que libera flexibilizar la rigidez se pierde si la ejecución sigue en 0,64 de obligación sobre apropiación (H06; T13 P3).
3. **Anunciar solo lo que se puede entregar.** El anuncio de la sustitución subió la coca en las celdas vecinas y los pagos llegaron a tiempo a 10-15 % de los hogares (T10 P3): la presencia del Estado (MED-29) va antes que los beneficios (MED-32).
4. **Capacidad antes que competencias.** El SGR de 2012 entregó recursos sin reconocer la capacidad municipal (29,8 días de verificación; T14); el AL 03 de 2024 sube el SGP desde 2027. MED-15 y MED-16 van antes que MED-17 (H10).
5. **Reglas de ahorro cuando no hay bonanza.** El ahorro se legisla mejor cuando no hay qué ahorrar todavía, y los choques de precios duran 4-5 años (T07): MED-06 y MED-07 en la primera legislatura.
6. **El calendario electoral cuenta.** La Ley de Garantías reduce la contratación de febrero a junio de los años de elección presidencial a 16-24 % de lo normal y la adelanta a enero (T06 P9): la cartera estructurada (MED-11) y el plan escalonado de contratación (MED-12) se arman en el año 1.

## 5. Hipótesis a probar en el modelo

Son hipótesis que salen de la evidencia y de la regla de la sección 3.2, no resultados. Cada una dice cómo se prueba y qué la rechazaría. Las clases de las primeras cinco se calculan con la regla, así que cambian si cambia la regla.

**H01 · robusta.** Las medidas que se adoptan sin el Congreso (gestión o presupuesto), con un ejecutor claro y con efecto medido de peldaño 2 o 3, mejoran la distribución, y algunas la riqueza, en al menos 80 % de los casos de las 18 celdas sin subir la violencia ni la protesta.

- Medidas: MED-01, MED-02, MED-12, MED-13, MED-21, MED-27, MED-30, MED-31, MED-34.
- Condición: todas las celdas. Mecanismo: su adopción no depende de la favorabilidad y su eficacia depende poco de la gobernabilidad y de la confianza (regla de la sección 3.2).
- Prueba: 18 celdas × ensamble de 50 conjuntos × 5 semillas, con el criterio de robustez de ARQUITECTURA-MOTOR §3 (Q7). Rechazo: alguna falla en más de 20 % de los casos de las celdas con gobernabilidad baja, o sube la violencia o la protesta.
- Insumo más débil: peldaño 3 en MED-02 y MED-13; la fuga de MED-13 es un rango de sensibilidad, así que su efecto sale como cota.
- Nota: el efecto macro de MED-01 es pequeño y el de MED-30 y MED-34 es local; MED-21 tiene costo permanente y su robustez depende de H09. Brecha 02: MED-34 queda «con condiciones» (solo urbanismo social y veda de armas), porque el patrullaje focalizado de Bogotá no redujo el delito total (cota de −2 %) y lo desplazó: candidatas plenas, 8. MED-27 cuesta 0,06-0,08 % del PIB y MED-13 a lo sumo 0,09: sus costos ya no dependen de una fuente.

**H02 · condicionada a la gobernabilidad.** El efecto de estas medidas escala con la ejecución observada (0,64 frente a 0,85 de obligación sobre apropiación) y con la capacidad territorial (0,78 frente a 0,90 de compromiso municipal, brecha 06; antes 0,556 frente a 0,876); con gobernabilidad baja cae a menos de la mitad, y en la sustitución de cultivos cambia de signo.

- Medidas: MED-08, MED-09, MED-11, MED-15, MED-16, MED-17, MED-24, MED-25, MED-26, MED-28, MED-29, MED-32, MED-33, MED-36.
- Condición: celdas con G alta frente a G baja; en el modo emergente, condicionar por la G de insumos (G1, G4 y G5) y publicar G2 y G3 como resultados (brecha 07). Mecanismo: embudo de M3: capital público efectivo = inversión × ejecución × (1 − fuga); vacíos de M4.
- Prueba: comparar el efecto de cada medida entre G alta y G baja en los modos condicionado y emergente. Rechazo: el efecto con G baja es al menos 80 % del efecto con G alta.
- Insumo más débil: la fuga no se mide (rango de sensibilidad) y el efecto del control armado sobre la ejecución territorial es un intervalo de ±10,3 %.
- Circularidad (brecha 07): con la G de la síntesis, 11 de las 14 medidas empujan una subdimensión de su propia condición (G2: MED-08, 09, 11 y 36; G3: MED-28, 29, 32 y 33; G5: MED-15, 16 y 17); con la G de insumos (G1, G4 y G5), solo 3. En el modo emergente, condicionar por la G de insumos y publicar G2 y G3 como resultados; MED-15 a MED-17 se corren también con la variante «Congreso y cortes». Además, el gradiente de capacidad municipal es plano en compromiso/apropiación (brecha 06): la parte territorial puede no aparecer.

**H03 · condicionada a la confianza.** El efecto de estas medidas pasa por el cumplimiento voluntario (evasión, elusión, aceptación del avalúo, cotización, cooperación); con confianza baja el recaudo retenido o la cooperación caen y el orden de las medidas cambia.

- Medidas: MED-03, MED-05, MED-16, MED-23, MED-24, MED-32, MED-37.
- Condición: celdas con C baja frente a C alta. Mecanismo: regla de decisión de M6: el costo moral crece con Ti y con el intercambio fiscal; la sanción social, con la reciprocidad (0,25-0,39).
- Prueba: tau de Kendall del orden de estas medidas entre C baja y C alta; recaudo retenido de MED-03 en cada nivel. Rechazo: el orden casi no cambia (tau ≥ 0,9) y el recaudo retenido no difiere más que el error Monte Carlo.
- Insumo más débil: peldaño 5: hay una asociación colombiana de conducta, no un efecto (brecha 07: Encuesta de Cultura Ciudadana de 2009-2019, −4,4 puntos de aceptar una compra sin factura por 1 DE de confianza institucional, con signo que se invierte entre ciudades y en el tiempo); prior de μ de −1,0 logit por unidad (0 a −2,4); el ítem declarado de Latinobarómetro da el signo contrario (T09 P4.3); el canal moral por mensaje vale a lo sumo 1,4 puntos de cumplimiento frente a 3,2 de la disuasión (metaanálisis).

**H04 · condicionada a la favorabilidad.** Estas medidas se adoptan con probabilidad baja (≈ 0,30) fuera de la favorabilidad alta: requieren ley o acto legislativo y tienen perdedores organizados.

- Medidas: MED-03, MED-04, MED-06, MED-08, MED-14, MED-17, MED-18, MED-20, MED-23, MED-24, MED-28.
- Condición: celdas con F alta frente a F media y baja. Mecanismo: M5: probabilidad de aprobar por tipo de norma, con la cuota de coalición y la aprobación.
- Prueba: probabilidad de aprobación en M5 por celda. Rechazo: con F media la probabilidad de aprobación supera 0,55.
- Insumo más débil: las probabilidades de T06 P12 tienen n < 10, y el conteo legislativo de la brecha 07 no reproduce el gradiente: los proyectos del Ejecutivo se aprueban 52-69 % sin diferencia por la favorabilidad al posesionarse; 2018-2022, con F baja por la regla del gabinete, aprobó 66 % de sus proyectos y 57 % de sus reformas sustantivas (un gobierno: evidencia en contra, no un rechazo).

**H05 · secuencia.** La adopción de las reformas grandes depende de la favorabilidad en la primera legislatura y de la gobernabilidad después: con una pérdida de coalición de −0,15 por año, la probabilidad de aprobar cae a cerca de la mitad hacia el tercer año.

- Medidas: MED-03, MED-04, MED-05, MED-06, MED-07, MED-08, MED-09, MED-14, MED-17, MED-18, MED-20, MED-23, MED-24, MED-28.
- Condición: modo emergente; F alta con G media o baja. Mecanismo: M5: luna de miel y desgaste de la aprobación; pérdida de coalición.
- Prueba: probabilidad de aprobación por año de gobierno en el modo emergente. Rechazo: la probabilidad de aprobación no cae con la pérdida de coalición.
- Insumo más débil: un solo gobierno con conteo por año (2022-2026: tributaria y plan en ≈ 3 meses; pensional en ≈ 16 y laboral en ≈ 27); contraejemplo: la Ley 1607 se aprobó en el tercer año con una coalición estable de ≈ 75 % (T06 P5; ficha 2010). Brecha 07, con conteo por año en cuatro gobiernos: la caída es de 2022-2026 (79 %, 56 %, 40 % y 21 %; r = 0,94 con la coalición); en 2010-2018 la tasa sube en los años 1 a 3 y cae a 44-46 % en el año 4, y en 2018-2022 el año 4 es el más alto (80 %). El efecto de «último año» medido para 1982-2003 es −16,6 puntos. La deriva de coalición va de −0,15 a +0,09 por año.
- Nota: Las medidas presupuestales no dependen de esta ventana: entran por la ley anual de presupuesto, pero dentro de un gasto que ya es 87-94 % inflexible (T03 P2; ficha 2026 §2).

**H06 · combinación.** Flexibilizar la rigidez solo rinde si mejora la ejecución: el espacio liberado sin mejor ejecución se va a cupos y a fuga, y el efecto conjunto es mayor que la suma de los efectos por separado.

- Medidas: MED-08, MED-10, MED-11, MED-12.
- Condición: todas las celdas; más fuerte con G media. Mecanismo: M3: el espacio discrecional pasa por el embudo y por las cuotas, que se ejecutan con menor eficiencia (supuesto de la arquitectura).
- Prueba: diseño factorial 2 × 2 (MED-08 sí o no × paquete de ejecución sí o no) en las 18 celdas. Rechazo: la interacción es nula o negativa en la mayoría de las celdas.
- Insumo más débil: la pérdida de eficiencia de las cuotas no tiene estimación causal (supuesto con rango).

**H07 · combinación.** Una reforma progresiva con fiscalización y con un destino visible del recaudo retiene más recaudo y genera menos rechazo que la reforma sola, y con el tiempo sube la confianza institucional por el intercambio fiscal.

- Medidas: MED-03, MED-01, MED-02, MED-21.
- Condición: más fuerte con C baja. Mecanismo: M6: la legitimidad sube con el intercambio fiscal (bien público efectivo frente a impuestos pagados) y con ella el costo moral de evadir; Ti se ajusta despacio (λi de 0 a 0,10).
- Prueba: factorial; recaudo retenido, evasión y Ti a 10 años. Rechazo: el recaudo retenido del paquete no supera la suma de las partes con C baja.
- Insumo más débil: λi: el dato es cero recuperación en diez años; el central y el alto son supuestos (T09 P7).

**H08 · combinación.** Con trayectorias de precios con bonanza y caída, el ahorro de bonanzas con una regla creíble evita el recorte procíclico de la inversión en la caída.

- Medidas: MED-06, MED-07, MED-11.
- Condición: trayectorias exógenas de precios de M1 (AR(1) de 0,84-0,88). Mecanismo: M2: ahorroBonanza y regla de reacción fiscal; la inversión es lo que se ajusta (inflexibilidad de 66 %; MFMP 2019).
- Prueba: corridas con choques exógenos de precios; inversión pública ejecutada en los años de caída frente al statu quo. Rechazo: no hay diferencia en la inversión de los años de caída.
- Insumo más débil: contrafactuales «techo» de las fichas; la fracción fiscal del exceso de renta petrolera no tiene dato.

**H09 · prueba de estrés.** Las medidas con costo permanente solo son robustas si van con una fuente: solas suben el riesgo de default del zoom frente al statu quo pareado en las celdas de favorabilidad y gobernabilidad bajas.

- Medidas: MED-17, MED-21, MED-22, MED-27, MED-36, MED-01, MED-02, MED-03, MED-04, MED-08, MED-23, MED-24, MED-20, MED-25 (las cuatro últimas, por los costos de la brecha 02).
- Condición: celdas de F baja y G baja, desde el estado fiscal que deja M2. Mecanismo: M9 en diferencias pareadas con las mismas semillas (no da probabilidades absolutas).
- Prueba: zoom de 40 trimestres desde el estado fiscal de cada combinación (medida sola frente a medida con fuente). Rechazo: solas no suben el riesgo más que el error Monte Carlo.
- Insumo más débil: la deriva del zoom: hoy cae en default en 36 % de las partidas a 40 trimestres sin hacer nada; la prueba vale solo después de corregirla (ARQUITECTURA-MOTOR §2.3, M9). Además, `P.cap.policyVol` entra en el logit del default con un coeficiente de 6 sin fuente (brecha 08).
- Costos (brecha 02): 12 de las 16 medidas que no tenían costo tienen ahora rango, cota o dato parcial; siguen sin dato MED-11, 15, 18 y 30. Las reformas cuestan hasta 0,8 % del PIB al año (MED-23: 0,2-0,8; MED-24: 0,0-0,7; MED-17: 0,4-0,5; MED-20: 0,2-0,3) sobre un gasto que ya es 88-92 % inflexible; las candidatas sin costo cuestan menos de 0,1 % y no moverán el default.

**H10 · combinación.** En el territorio el orden importa: capacidad primero, luego ingreso propio y después competencias; en el orden inverso, el SGP más alto sube la rigidez sin resultados.

- Medidas: MED-15, MED-16, MED-17.
- Condición: todas las celdas; más fuerte con G media o baja. Mecanismo: red de capacidad de AGJR (ancla) y embudo territorial de M3.
- Prueba: secuencias alternativas en M3 y M4. Rechazo: el orden no cambia el resultado.
- Insumo más débil: MED-16 y MED-17 no tienen efecto medido (peldaño 5).

**H11 · combinación.** La informalidad cae más con menor costo y más control juntos; una reforma laboral que sube el costo efectivo compensa parte de la rebaja de aportes.

- Medidas: MED-18, MED-19, MED-20.
- Condición: todas las celdas. Mecanismo: M6 (chooseInformality) con el ancla de Kugler y Kugler (2009).
- Prueba: factorial; antes, prueba de Δ: el modelo debe reproducir el patrón reservado 11 (rebaja de 2012) con el ancla de otra reforma. Rechazo: la prueba de Δ no reproduce el patrón 11 dentro del intervalo del metaanálisis.
- Insumo más débil: el costo efectivo de la reforma laboral no está medido; desde la brecha 02, MED-18 y MED-20 tienen ancla colombiana con signo contrario (Kugler y Kugler 2009 para aportes; leyes 50 y 789, por analogía, para el despido).

**H12 · combinación.** En la paz territorial, la presencia del Estado va antes que los beneficios: anunciar la sustitución antes de llegar sube la coca y la deforestación.

- Medidas: MED-29, MED-30, MED-31, MED-32.
- Condición: zonas de vacío armado; más fuerte con G baja. Mecanismo: M4: vacíos, submódulo de coca y credibilidad (M6).
- Prueba: orden invertido en M4; validación con el patrón reservado 23 (anuncio de 2014). Rechazo: el anuncio sin presencia no sube la coca en el modelo.
- Insumo más débil: la evaluación del PNIS no aclara si «8,87 veces» es ×8,87 o ×9,87.

**H13 · método.** Subir la confianza de baja a alta cambia el orden solo de las medidas de H03; su efecto en la riqueza por la PTF es de peldaño 3, pasa por la calidad jurídica y no se suma con el de MED-33.

- Medidas: MED-33, MED-03, MED-05, MED-16, MED-23, MED-24, MED-32, MED-37.
- Condición: C baja frente a C alta. Mecanismo: κT (0 / 0,007 / 0,035) aplicado solo a la parte de la PTF que no explica justicia → PTF.
- Prueba: tau de Kendall del orden completo y del orden sin las medidas de H03. Rechazo: el orden cambia mucho también sin las medidas de H03, lo que indicaría que el canal confianza → PTF domina.
- Insumo más débil: Björnskov y Méon: el efecto directo de la confianza en la PTF se anula al controlar por calidad jurídica.

**H14 · método.** En las celdas sin gobierno análogo los resultados son extrapolación y bajan un nivel de calidad.

- Condición: celdas sin análogo (sección 2.5). Mecanismo: fuera de soporte histórico (ARQUITECTURA-MOTOR §3).
- Prueba: marcar el soporte de cada celda y comparar la dispersión del ensamble dentro y fuera de él. Rechazo: no aplica: es una regla de reporte.
- Insumo más débil: pocos gobiernos por celda (cero a dos).

**H15 · método.** La favorabilidad no determina la gobernabilidad: la historia tiene F alta con G baja y F media con G alta, así que en el modo emergente G no debe salir como una función casi determinista de la cuota de coalición.

- Condición: modo emergente. Mecanismo: M5; ancla de Carroll y Pachón (2016): sin relación entre tamaño de coalición y gobernabilidad en 1998-2014.
- Prueba: proporción de corridas con G alta entre las de F alta. Rechazo: más de 80 % de las corridas con F alta salen con G alta.
- Insumo más débil: clasificación histórica con juicio ordinal y pocos gobiernos.

**H16 · choque entre medidas.** Algunas medidas se estorban: atar el plan al presupuesto quita la flexibilidad que piden la regla fiscal y la flexibilización; más SGP sube la rigidez que otra medida quiere bajar; la reforma laboral de protección sube el costo que la rebaja de aportes quiere bajar; prometer estabilidad tributaria antes de la reforma la vuelve imposible.

- Medidas: MED-09, MED-07, MED-08, MED-17, MED-20, MED-18, MED-05, MED-03.
- Condición: todas las celdas. Mecanismo: interacciones entre palancas de rigidez, costo laboral y estabilidad de reglas.
- Prueba: términos de interacción por pares en el diseño fraccionado. Rechazo: las interacciones son nulas.
- Insumo más débil: MED-05, MED-09 y MED-17 no tienen efecto medido; MED-20 tiene evidencia por analogía, con signo (brecha 02).

**H17 · riesgo.** Anunciar una meta y no cumplirla baja la confianza institucional y la credibilidad de la medida siguiente.

- Medidas: MED-28, MED-32, MED-23, MED-24.
- Condición: G baja; más fuerte con C baja. Mecanismo: M6: escándalos e incumplimientos bajan Ti; credibilidad de los anuncios (caso PNIS).
- Prueba: sensibilidad con un intervalo ancho y simétrico (no hay elasticidad medida). Rechazo: no aplica: sin efecto medido, se publica como exploración.
- Insumo más débil: peldaño 5.

## 6. Lo que decide Edwin

**D10 · Qué medidas se comparan.** Propuesta de 23, con al menos una por familia, las candidatas a robustas y todas las reformas grandes que pidió, aunque no tengan evidencia: MED-01 (Fiscalización personalizada de la DIAN), MED-03 (Tributaria progresiva de la renta de las personas), MED-06 (Ahorro de bonanzas con regla), MED-07 (Regla fiscal con consejo vinculante y aforo realista), MED-08 (Flexibilizar la rigidez del gasto), MED-10 (Ejecutor único con meta y caja), MED-11 (Estructuración previa de proyectos), MED-12 (Contratación competitiva), MED-13 (Auditorías aleatorias), MED-15 (Capacidad estatal local), MED-16 (Catastro multipropósito y predial), MED-17 (Descentralización con competencias), MED-18 (Rebaja de aportes a la nómina), MED-19 (Regla del salario mínimo), MED-20 (Reforma laboral de protección), MED-21 (Transferencias focalizadas con pago digital), MED-23 (Reforma pensional contributiva), MED-24 (Reforma a la salud), MED-27 (Educación superior de calidad para estudiantes pobres), MED-28 (Reforma agraria y formalización), MED-29 (Llegada integral del Estado), MED-32 (Sustitución sin anuncio previo), MED-33 (Justicia y Estado de derecho). Las otras 14 quedan como reserva (MED-02, MED-04, MED-05, MED-09, MED-14, MED-22, MED-25, MED-26, MED-30, MED-31, MED-34, MED-35, MED-36, MED-37). La lista es una propuesta: la arquitectura recomienda que Edwin la defina antes de buscar más evidencia.

**Decisiones de método que salen de esta síntesis** (las 4 a 6 vienen de la integración de las brechas):

1. **¿Qué gobernabilidad define la celda observada?** (a) La compuesta de cinco subdimensiones de esta síntesis, que sigue la definición del encargo (ejecutar y coordinar, coalición, orden público, cortes y territorios); (b) la legislativa de T06. *Ejemplo:* 2022-2026 sale baja con (a) y media con (b); 1990-1994, media con (a) y alta con (b). **Recomendación: (a) para la celda de Q6, y (b) como salida legislativa de M5 (G1).** Ambas se publican.
2. **¿Qué son los dos niveles de confianza de la malla?** (a) El piso y el techo observados en Colombia (2017-2024 frente a 2004-2011), con la variante de estrés de T09 como sensibilidad; (b) el piso colombiano frente al nivel de Chile o Uruguay. *Ejemplo:* con (b), el canal confianza → PTF se extrapola con un efecto de peldaño 3 fuera de soporte. **Recomendación: (a)**, y (b) solo como exploración aparte.
3. **¿Entra la aprobación a la favorabilidad?** (a) Solo como sensibilidad; (b) en la regla. *Ejemplo:* con (b), 2014-2018 baja a favorabilidad baja y 2018-2022 a media. **Recomendación: (a)** mientras no haya una serie de aprobación anterior a 1993 ni posterior a 2021 con el mismo instrumento.
4. **¿Qué regla de coalición define F1?** (a) La de esta síntesis (coalición documentada en D5, partido propio como piso); (b) R2, partidos con ministro en los 90 primeros días; (c) correr la celda en los dos extremos, R2 y R3. *Ejemplo:* 1998-2002 es F baja con (a) y alta con (b); 2018-2022 es alta con (a) y baja con (b). **Propuesta de la brecha 07: (c)**, y publicar el rango.
5. **¿Qué gobernabilidad condiciona H02?** (a) La compuesta de esta síntesis; (b) la de insumos (G1, G4 y G5). *Ejemplo:* con (a), 11 de las 14 medidas de H02 empujan su propia condición; con (b), 3. **Propuesta de la brecha 07: (b) en el modo emergente**, con G2 y G3 publicadas como resultados.
6. **¿Se parten MED-24 y MED-34?** MED-24 en atención primaria y reorganización del aseguramiento; MED-34 en urbanismo social con veda de armas y patrullaje focalizado. *Ejemplo:* sin partirla, MED-34 sigue entre las candidatas a robustas con un componente que no redujo el delito total. **Propuesta de la brecha 02: partirlas** (no se aplicó en los conteos de esta síntesis).

## 7. Limitaciones

- La clasificación de los gobiernos es juicio ordinal con reglas fijas, no medición: antes de 1994 descansa en lo que documentan las fichas, y la confianza no tiene dato antes de 1996.
- La regla de factibilidad es una hipótesis de trabajo con anclas de n < 10; el conteo de la brecha 07 (registros abiertos de 2010-2026) no reproduce su gradiente por favorabilidad y debe recalibrarla en la fase de modelo.
- Las magnitudes de las medidas no se suman entre sí: cada una entra al modelo por un solo canal del banco (regla «un efecto, un canal»), y las combinaciones se prueban con diseños factoriales, no con aritmética.
- Las cifras de las fichas que estaban marcadas «[no verificado]» siguen así aquí (por ejemplo, el efecto de la factura electrónica en Perú, el de los equipos de salud de Costa Rica, la mala asignación y el rendimiento del impuesto propio frente a las regalías).
- Esta síntesis no corrió el modelo: todo lo de la sección 5 está por probar.
- Los cálculos propios de esta síntesis (compuesto de confianza, tendencias de orden público, costos en % del PIB con el PIB corriente de D3, conteo de palancas de las fichas y la regla de factibilidad) se rehacen con los guiones `confianza.py`, `orden.py`, `palancas.py` y `build04.py` de la carpeta de trabajo de la sesión, fuera del repositorio; el JSON trae todos los insumos para repetirlos.

## Fuentes

**Notas de brecha integradas el 5-dic-2026.** `investigacion/brechas/01-canal-hacia-la-distribucion.md` (CEQ, ILOSTAT, WIID), `02-evidencia-y-costo-de-las-medidas.md` (Kugler 2004; Gaviria 2004; Núñez 2005; Miller, Pinto y Vera-Hernández 2013; Faguet, Sánchez y Villaveces 2020; Londoño-Vélez y Ávila-Mahecha 2021; Blattman, Green, Ortega y Tobón 2021; CARF 2025-2026; MinHacienda en datos.gov.co; CONPES 3831 y 3932), `06-series-del-estado-por-dentro.md` (CHIP histórico y CUIPO de la Contraloría; SGR), `07-calibracion-de-los-ejes-de-escenario.md` (PresCab; WhoGov 4.0; Freudenreich 2016; registros de proyectos de la Cámara y del Senado; Cárdenas, Junguito y Pachón 2006; Encuesta de Cultura Ciudadana; Daude, Gutiérrez y Melguizo 2013) y `08-canales-fiscales-de-m2.md` (Bom y Ligthart 2014; Calderón, Moral-Benito y Servén 2015; Sugawara 2014; Fernández-Villaverde y otros 2015).

**Documentos y datos del repositorio.** `docs/ARQUITECTURA-MOTOR.md` (§1, §2.1-2.3, §2.7, §2.8, §3, §4.1 y §9); `investigacion/ENCARGO.md`; fichas de plan `investigacion/pnd/1970-…` a `2026-…` (secciones 4 a 12); fichas temáticas `investigacion/temas/T01` a `T14`; `datos/politica_gobernabilidad.json` (coaliciones, Executive Approval Database 3.0, Latinobarómetro, LAPOP, reformas tributarias, inexequibles de las leyes del plan); `datos/colombia_historico.json` (homicidios, desplazamiento, secuestros, PIB corriente, agregados por gobierno); `datos/choques_exogenos.json` (vía T07).

**Estudios y documentos originales citados** (la ficha donde se verificó va entre paréntesis):

- Acemoglu, García-Jimeno y Robinson (2015). «State Capacity and Economic Development: A Network Approach». *American Economic Review* 105(8): 2364-2409; NBER WP 19813, Tabla 5 (T02, T12).
- Alvaredo y Londoño-Vélez (2013). CEQ Working Paper 12, sección 5 y tabla 4 (T11).
- Attanasio y otros (2005). «How effective are conditional cash transfers? Evidence from Colombia». IFS Briefing Note 54, Tablas 1, 2, 4 y 5 (T10).
- Attanasio, Cardona Sosa, Medina, Meghir y Posso-Suárez (2021). «Long Term Effects of Cash Transfer Programs in Colombia». NBER WP 29056 (T10).
- Bellon y otros (2019, 2022). IMF WP/19/231 y WP/22/57, factura electrónica en Perú (T10).
- Bernal, Meléndez, Eslava y Pinzón (2017). *Economía* 18(1): 41-74; patrón reservado 11 (T05, T10).
- Björnskov y Méon (2015). *World Development*, pp. 17-18 (T09).
- Brutti (2016), autonomía educativa municipal (T14).
- Cárdenas (2009) y Cárdenas y Ostrom (2004), experimentos de campo de bienes comunes, Tabla 1 (T09).
- Carroll y Pachón (2016), coaliciones y gobernabilidad en 1998-2014; ancla de M5 (ARQUITECTURA-MOTOR §2.3).
- Cerdá y otros (2012). *American Journal of Epidemiology* 175(10), urbanismo social en Medellín (T10).
- CESED-Uniandes (2024), comentario de política sobre la evaluación del PNIS hecha por Ipsos-Uniandes para el DNP (2023), pp. 12-21 (T10).
- Comité Autónomo de la Regla Fiscal (2023, pp. 54-57; 2026, láminas 28-29) (T10, T01, T03).
- Comisión de Expertos en Beneficios Tributarios (2021) (T03).
- Evans y Rauch (1999). *American Sociological Review* 64(5): 748-765; Rauch y Evans (2000). *Journal of Public Economics* 75 (T04).
- Faguet y Sánchez (2008, 2014), descentralización y matrícula (T14, T02).
- Fergusson, Harker, Molina y Yamín (2023). «Political Incentives and Corruption: Evidence from Ghost Students», documento de trabajo, Tabla 3 y pp. 15-18 (T04).
- Fernández y Villar (2017). *Economía* 18(1): 125-155; patrón reservado 11 (T05, T10).
- Ferraz y Finan (2009), auditorías sorteadas en Brasil, pp. 4 y 11 (T08).
- Frankel (2011). NBER WP 16945, regla estructural de Chile (T10).
- Hincapié (2016). «Do Longer School Days Improve Student Achievement? Evidence from Colombia». BID IDB-WP-679 (T10).
- Jaramillo (1979). *Revista del Banco de la República*, pp. 349-350, bonanza cafetera (T07).
- Kugler y Kugler (2009; documento de marzo de 2008). NBER WP 13855, Tabla 3 (p. 29); ancla de M6 (T05, T10).
- Lewis-Faupel y otros. *AEJ: Policy* 8(3), contratación electrónica en India e Indonesia (T10).
- Londoño-Vélez, Rodríguez, Sánchez y Álvarez (2022). «Financial Aid and Social Mobility: Evidence From Colombia’s Ser Pilo Paga», documento de trabajo, pp. 2-4 (T10).
- Martínez (2016), impuesto propio frente a regalías, solo resumen (T14).
- Mejía y Restrepo (2016). *Journal of Economic Behavior and Organization*, Plan Colombia; ancla del submódulo de coca (T12, T10).
- Mejía, Restrepo y Rozo (2014). «On the Effects of Enforcement on Illegal Markets: Evidence from a Quasi-experiment in Colombia» (T12).
- Mejía, Prem y Vargas (2019). «The Rise and Persistence of Illegal Crops: Evidence from a Naive Policy Announcement»; patrón reservado 23 (T12).
- Mondragón-Vélez, Peña y Wills (2010), costos no salariales, salario mínimo e informalidad, Tablas 1, 2 y 4 (T05).
- Muñoz y Otero (2022). «Managers and Public Hospital Performance», documento de trabajo; publicado en *American Economic Review* 115(11) en 2025, versión publicada sin verificar (T04).
- Olken (2007). *Journal of Political Economy*, auditorías en Indonesia (T08, T09).
- Ortega y Scartascini (2015, 2020). IDB-WP-627, Tabla 2 (p. 15) y p. 20; ancla de M6 (T05, T09).
- Prem, Purroy y Vargas (2022). «Landmines: The Local Effects of Demining». TSE WP 22-1305, pp. 3-4 (T12).
- Prem, Saavedra y Vargas (2019). «End-of-Conflict Deforestation: Evidence from Colombia’s Peace Agreement». HiCN WP 288, Tabla 2 (T12).
- Prem, Rivera, Romero y Vargas (2022). «Selective Civilian Targeting: The Unintended Consequences of Partial Peace». *Quarterly Journal of Political Science* 17(3); patrón reservado 22 (T12).
- Rodrik, Subramanian y Trebbi (2004), instituciones e ingreso, Tabla 2 (T08).
- Rosero-Bixby (2004), equipos básicos de salud de Costa Rica, solo resumen (T10).
- Saavedra y Romero (2021). *European Economic Review* 138, regalías y minería ilegal, solo resumen (T12, T14).
- Smith (2022). «Impactos del Programa Ingreso Solidario ante la Crisis del COVID-19 en Colombia», nota de política de IPA, pp. 2-4 (T10).
- Uniandes-ICBF (2017), evaluación de De Cero a Siempre, pp. 41-43 (T10).
- Villaveces y otros (2000). *JAMA* 283(9), veda al porte de armas en Bogotá y Cali (T09).

