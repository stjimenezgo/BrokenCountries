# Brecha 04 · Un rasero común para las causas, las metas y la línea base de cada plan

> Etiqueta `hueco-4` · Corte: 5-dic-2026 · Rama `contrafactuales-pnd` · Corrige o completa `investigacion/sintesis/01-por-que-no-funcionaron.md` §2 y las fichas de plan de 1974, 1990, 1998, 2002, 2006 y 2022 · Confianza: **alta** en las cifras recalculadas con datos abiertos; **media-baja** en la rúbrica (es una propuesta que todavía no pasó por dos codificadores ciegos).

## Resumen

1. **Cada peso de la matriz mezcla tres cosas:** cuánto del factor había (exposición), cuánta evidencia hay de que afectó las metas de *ese* plan (nexo) y hacia dónde empujó (a favor o en contra). Los autores y los verificadores las fundieron en un solo número de 0 a 5, con umbrales distintos por ficha. Con datos comunes (D3, T13) el acuerdo entre el peso de la ficha y un puntaje de exposición es bajo: alfa de Krippendorff ordinal **0,58** para conflicto en 14 planes (**0,23** de 1986 en adelante) y **−0,19** para ejecución en 7 planes. Ninguna variante probada llega a 0,667 (§2, §3, §4).
2. **Los verificadores no aplicaron la misma regla.** Con el mismo veredicto «no verificable» sobre una causa, el peso **bajó** en 4 casos (1994, 1998, 2006 ×2) y **se mantuvo** en 8 (1986, 2002, 2006, 2010, 2018, 2022 ×3). En total bajaron 13 pesos en 5 planes (1970, 1990, 1994, 1998, 2006) y no bajaron ninguno en las otras diez fichas (§1.2).
3. **Conflicto (caso 1).** Con cuatro indicadores comunes, 1999-2002 es el periodo con más secuestro (3.828 víctimas por año) y más desplazamiento (612.018 personas por año), el segundo en homicidios (67,9 por 100.000) y está en el 4º quintil de coca; la ficha le da 3. 2003-2006 tiene menos de todo (secuestro 1.508, desplazamiento 481.933) y la ficha le da 5. 1991-1994 tiene el máximo de homicidios (82,3) y la ficha le da 2; el puntaje de exposición sube a 3 (§3).
4. **Ejecución (caso 2).** En 2000-2002 se obligó 65,1 % de lo apropiado y quedó sin comprometer 14,2 %, el peor valor de los siete periodos; en 2003-2006 fue 66,0 % y 5,0 %. La ficha de 1998 pone 0 y la de 2002 pone 4. Una parte del 14,2 % es recorte de caja (financiación), así que el rango defendible para 1998 es **3 a 4**, no 0 (§4).
5. **La ficha de 1998 tiene un hueco de evidencia que ya se puede llenar con datos del repositorio** (AUC contra FARC: de 46 a 816 muertos al año entre 1997 y 2002; ELN de 4.000-5.000 a 3.500 hombres; coca de 101.800 a 163.300 ha; FECODE perdió el Acto Legislativo 01 de 2001). Quedan sin dato los sindicatos del ISS y los caficultores (§4.3).
6. **2006 (caso 3).** Una segunda fuente primaria (Banco de la República, Borrador 728, Cuadro 1) confirma que lo externo pesó 74,2 % de la actividad ampliada en 2008-2009 y solo 30,4 % en 1998-2000 (16 % si se cuentan solo los choques que restaron). El factor doméstico (lo propio más lo que el modelo no explica) pesó **25,8 %** en 2008-2009, y la tasa de política subió de 6,0 % a 10,0 % entre enero de 2006 y julio de 2008, una decisión del Banco de la República que empezó antes de la ventana de crisis del FAVAR. Los Informes de la Junta no se pudieron abrir (§5).
7. **Balance interno/externo (§6).** El conteo de 01 §2.2 (8 internos, 5 mixtos, 1 externo) no es estable. Según la regla de tope que se aplique a todos, **externo va de 0 a 2 planes**, interno de 8 a 9 y mixto de 4 a 6. «2006 es el único externo» es un resultado de aplicar una regla solo a 5 planes.
8. **Prometido frente a logrado (caso 4).** Las fichas tienen entre 12 y 38 metas, entre 7 % y 37 % «cumplidas», y entre 4 % y 69 % «sin dato». Solo 10 de 14 planes traen una meta numérica de crecimiento, 7 de inflación, 7 de desempleo, 6 de pobreza y 5 de homicidios. Hay que usar un panel por indicador y no la fracción por ficha para el patrón reservado 13 (§7).
9. **Línea base 2022-2026 (caso 5).** El 0,06 % anual por habitante sale de promediar solo 2023 y 2024. Con 2025 cerrado queda **0,55 % a 0,58 %** según la fuente (DANE 2,57 %, WDI 2,64 %, FMI 2,6 %). Dentro de la misma fila, la pobreza usa 2023-2025 y el PIB por habitante usa 2023-2024 (§8).
10. **No se hizo** la doble codificación ciega con auditoría humana (§2.4 deja el protocolo), ni se leyeron los Informes de la Junta del Banco de la República de 2006-2009 ni las evaluaciones comparables de la Contraloría (§10).

---

## 0. Límites de esta ronda

- **Búsqueda web agotada.** `WebSearch` rechazó las búsquedas (límite de 200 por turno, compartido). Todo lo de abajo viene de los archivos del repositorio, de descargas directas de URL conocidas (API del Banco Mundial, DataMapper del FMI, SUAMECA del Banco de la República, datos.gov.co, Borrador 728 del Banco de la República) y de cálculo propio. No se intentó otro buscador.
- **Banco de la República.** `banrep.gov.co/.../historico-informes` redirige a una verificación anti-bots (`validate.perfdrive.com`); no se eludió. Dos URL de PDF adivinadas dieron 404. Los Informes sobre Inflación y los Informes de la Junta Directiva de 2006 a 2009 quedan **pendientes**.
- **Dos codificadores.** Lo que se hizo es un codificador mecánico (la rúbrica aplicada con código a D3 y T13) frente al peso de la ficha. No es una doble codificación ciega ni hay auditoría humana. El alfa que se publica mide el desacuerdo entre «ficha» y «rúbrica de datos», no la fiabilidad entre dos personas.
- Los scripts de cálculo están en `trabajo-local/hueco4-scripts/` (fuera del repositorio). Todo lo necesario para repetirlos está descrito aquí.

---

## 1. Diagnóstico: por qué la matriz de 01 §2.1 mezcla escalas

### 1.1 Tres cosas bajo un número

| Lo que el peso mezcla | Ejemplo en las fichas | Consecuencia |
|---|---|---|
| **Exposición**: cuánto había del factor | Homicidios de 75 a 86 por 100.000 en 1990-1994 (máximo de la serie D3) | La ficha de 1990 no lo cuenta como alto porque pesó **el efecto sobre sus metas** |
| **Nexo**: evidencia de que afectó las metas del plan | 1990: «el PIB creció igual o por encima de la meta»; 1998: «el canal no se cuantificó»; 2022: «lectura mía no demostrada» | El mismo nivel de evidencia recibe topes distintos según el verificador (§1.2) |
| **Dirección**: ayudó o estorbó | 2002: conflicto 5 porque «logro y costo a la vez» (homicidios −30 %, secuestros −61 % frente a 1999-2002) | Un 5 que mezcla un logro con un costo no se puede comparar con un 5 de 1998, donde todo empeoró |

Otra fuente de escala distinta: cada peso mide **la distancia a las metas de su propio plan**. Si un plan puso metas bajas en un frente (1990-1994 no tuvo meta de homicidios), ese frente pesa menos aunque el dato sea peor.

### 1.2 La regla de los verificadores cambió de plan en plan

Pesos bajados por los verificadores (leídos en la sección «Verificación» de cada ficha):

| Plan | Causa | De → a | Razón dada por el verificador |
|---|---|---|---|
| 1970 | Grupos de presión agrarios | 4 → 3 | «El nexo causal es la tesis de la autora» |
| 1970 | Bonanza y expansión monetaria → inflación | 4 → 3 | La cadena «divisas → base → inflación» es «[no verificado]» |
| 1990 | Gasto rígido con piso constitucional | 4 → 3 | La parte atribuible a los arts. 356-357 no se separó |
| 1990 | Ejecución presupuestal débil | 4 → 3 | Solo hay el diagnóstico del propio plan, anterior al periodo |
| 1990 | **Conflicto armado y narcotráfico** | **4 → 2** | «El mecanismo hacia las metas del plan no está medido» |
| 1990 | Racionamiento eléctrico | 3 → 2 | El PIB superó la meta en 1992-1993 |
| 1994 | Crisis de legitimidad del Ejecutivo | 4 → 3 | «No verificable» |
| 1998 | Marco legal frágil y rígido | 4 → 3 | Mezclaba dos cosas; la anulación no tenía efecto medido |
| 1998 | **Conflicto armado en escalada** | **4 → 3** | «No verificable»; «el canal no se cuantificó» |
| 2006 | Diseño (seguimiento de gestión) | 4 → 3 | Hipótesis sin evaluación independiente |
| 2006 | Financiación (bonanza sin ahorro) | 4 → 3 | «Parcialmente refutada»: la deuda neta bajó de 31,0 % a 24,9 % del PIB |
| 2006 | **Ejecución** | **4 → 2** | «No verificable»; los mecanismos no están en las fuentes |
| 2006 | Político (reforma tributaria) | 3 → 2 | «No verificable»; el costo fiscal no existe en las fuentes |

El verificador de 1990 resume «se bajó el peso de seis causas y se subió el de una»; la tabla trae las cuatro con fila explícita. Total explícito: **13 bajas en 5 planes**.

Casos con el mismo veredicto, «no verificable» sobre una causa, y su resultado:

| Resultado | Casos |
|---|---|
| **Peso bajó (4)** | 1994 (política 4 → 3); 1998 (conflicto 4 → 3); 2006 (ejecución 4 → 2 y político 3 → 2) |
| **Peso se mantuvo (8)** | 1986 causa 1 (financiación, 5); 2002 causa 2 (conflicto/seguridad, 5); 2006 causal 5 (incumplimiento, 3); 2010 causa 1 (bonanza, 5); 2018 C5 (conflicto, 3); 2022 C1 (política, 5), C3 (ejecución, 4) y C5 (conflicto, 4) |

Dentro de la ficha de 2006 hay incluso un «no verificable» que bajó el peso (ejecución, político) y otro que no (incumplimiento de reglas). La causa 5 de 2022 (peso 4) conserva el peso con el veredicto «coincidencia verificada; causalidad no verificable» y una frase que la propia ficha llama «lectura mía no demostrada aquí» (que la coca y la extorsión «bloquean la reforma rural», que contradice su sección 6).

---

## 2. La rúbrica propuesta

### 2.1 Dos ejes y un tope

Cada celda causa × plan se codifica con **tres campos**, no con uno:

| Campo | Qué es | Escala | Se calcula con |
|---|---|---|---|
| **E (exposición)** | Cuánto había del factor en la ventana del plan, frente a toda la serie | 1 a 5 | Quintil del promedio de la ventana dentro de la distribución de **todos los años** de la serie (1 = quintil más favorable; 5 = más desfavorable). Con varios indicadores, el promedio de sus puntajes, redondeado hacia arriba en .5 |
| **N (nexo)** | Evidencia de que el factor afectó **una meta que el plan no cumplió** | 0 a 3 | 3 = efecto identificado o atribución cuantificada del ejecutor; 2 = estimación observacional o mecanismo documentado por un informe oficial con cifras; 1 = hechos verificados y mecanismo plausible, nexo no medido; 0 = la meta que afectaría se cumplió, o no hay evidencia |
| **S (signo)** | Dirección en el periodo | +, −, ± | Cambio del promedio frente a la ventana anterior |

**Peso común = mínimo entre E y el tope de N** (N3: sin tope; N2: tope 4; N1: tope 3; N0: tope 2). Es la regla que los verificadores de 1970, 1990, 1994, 1998 y 2006 aplicaron caso por caso (13 bajas) sin escribirla como regla; aquí se escribe y se aplica a todos. El tope es una propuesta de esta brecha, no un resultado.

Ventanas: años S+1 a E, como en 03 §2.3, salvo ejecución, que usa las ventanas de T13 P3 (que empiezan en 2000).

### 2.2 Indicadores por tipo de causa

| Causa | Indicadores comunes (E) | Datos | Años con dato | Nexo (N) |
|---|---|---|---|---|
| `conflicto_ilegalidad` | Homicidios por 100.000; víctimas de secuestro por año; personas desplazadas por año; hectáreas de coca | D3 (`homicidios_tasa_100mil_compuesta`, `secuestros_victimas_cnmh`, `desplazamiento_forzado_personas_ruv`, `coca_hectareas_historica`) | Homicidios 1972-2025; secuestro y desplazamiento 1985-2025; coca 1994-2024 | Costo en crecimiento por año: T12 P6 (Rubio 1995: ≈2 puntos en los ochenta; Vargas 2003: 0,3 en los noventa y ≈1 por la escalada de fines de los noventa; observacional, sin identificación convincente) |
| `ejecucion` | Obligado sobre apropiado de la inversión del PGN; apropiación sin comprometer; rezago (reservas más cuentas por pagar) | T13 P3 (Portal de Transparencia Económica) | 2000-2025 (rezago hasta 2024) | Informes oficiales del ejecutor y metas físicas (solo parciales) |
| `financiacion` | Balance del GNC frente al del plan; recaudo observado frente al supuesto del plan; tope de caja (recortes y aplazamientos) | Fichas §4-5 (cifras del plan) y D3 | Según plan | Documento del plan frente a Confis |
| `choque_externo` | Peso de los choques externos en la actividad ampliada (FAVAR del Banco de la República), con tramos propuestos aquí: menos de 20 % → 1; 20-32 % → 2; 33-49 % → 3; 50-65 % → 4; 66 % o más → 5. Términos de intercambio (D4) como segundo indicador | Echavarría y otros (2012), Cuadro 1; D4 | FAVAR 1986-2011 | Observacional (peldaño 3): tope 4 |

Puntos de corte (quintiles de la serie anual completa, datos de esta ronda):

| Indicador | Años | Cortes q20 / q40 / q60 / q80 |
|---|---|---|
| Homicidios por 100.000 | 49 años (1972-2025) | 25,3 / 33,6 / 42,7 / 63,6 |
| Secuestro, víctimas por año | 41 (1985-2025) | 215 / 327 / 480 / 1.030 |
| Desplazamiento, personas por año | 41 (1985-2025) | 58.353 / 184.108 / 291.101 / 445.721 |
| Coca, hectáreas | 31 (1994-2024) | 67.200 / 80.953 / 102.071 / 163.300 |
| Obligado / apropiado (inversión PGN), % | 26 (2000-2025), mayor es mejor | 65,9 / 77,0 / 79,7 / 86,5 |
| Apropiación sin comprometer, % | 26 (2000-2025) | 3,1 / 4,0 / 5,3 / 7,3 |
| Rezago de inversión, % | 25 (2000-2024) | 19,2 / 22,8 / 25,7 / 29,0 |

### 2.3 Lo que la rúbrica no resuelve

- **La exposición no es culpa.** Es una cota de cuánto pudo pesar. El tope N la baja cuando no hay evidencia del nexo.
- **Dos series con ruptura.** Homicidios es compuesta (OMS-DANE 1970-1989, UNODC 1990-2023, Policía sobre población del WDI 2024-2025). La coca cambia de fuente en 1998-1999 (INCSR hasta 1998, SIMCI desde 1999). El puntaje de 1990 usa solo 1994 para coca.
- **Armados.** No hay serie homogénea de integrantes ni de municipios con presencia antes de 2022 (T12, «Lo que no se sabe», 10). Por eso el 4 de 2022 por «expansión armada» no entra en E.

### 2.4 Protocolo que falta para la doble codificación

1. **Material ciego.** Dos codificadores reciben, por plan con nombre enmascarado, (i) la tabla de exposición de la ventana, sin pesos de ficha; (ii) las frases de las secciones 5 a 8 y 11 de la ficha, sin los números del peso; (iii) la rúbrica.
2. **Cada uno asigna** E (0-5), N (0-3) y S por celda para las 10 causas × 14 planes (140 celdas).
3. **Se calcula** el alfa de Krippendorff ordinal por tipo de causa, con intervalo por remuestreo de planes. Los umbrales de Krippendorff son 0,667 (provisional) y 0,800 (confiable) (de memoria, no se verificaron aquí). Si queda por debajo de 0,667 se reescribe la rúbrica.
4. **Auditoría humana** de 20 % de las celdas (unas 28), con discrepancia publicada.
5. **Se publica** el alfa y cuánto cambia el conteo de 01 §2.2.

La implementación del alfa usada aquí se probó con el ejemplo clásico de Krippendorff (12 unidades, 4 observadores) y reproduce 0,743 (nominal), 0,849 (intervalo) y 0,815 (ordinal), los valores publicados que conozco (de memoria).

---

## 3. Conflicto: cuatro indicadores comunes frente a la ficha (caso 1)

Promedios de la ventana S+1 a E. «Ficha» es el peso de 01 §2.1 (ya corregido por los verificadores). Puntajes entre paréntesis: quintil de la serie completa.

| Plan | Homicidios /100.000 | Secuestro, víctimas/año | Desplazamiento, personas/año | Coca, ha | E (promedio de los puntajes disponibles, redondeado) | Ficha |
|---|---|---|---|---|---|---|
| 1970-74 | 18,4 (1) | 34 (sd) | sd | sd | 1 | 1 |
| 1974-78 | 20,2 (1) | 34 (sd) | sd | sd | 1 | **0** |
| 1978-82 | 35,2 (3) | 120 (sd) | sd | sd | 3 | 3 |
| 1982-86 | 40,6 (3) | 268 (sd) | 25.337 (sd) | sd | 3 | 3 |
| 1986-90 | 63,7 (5) | 520 (4) | 35.443 (1) | sd | 3 | 4 |
| 1990-94 | 82,3 (5) | 481 (4) | 53.438 (1) | 44.700 (1) | **3** (2,75) | **2** |
| 1994-98 | 62,5 (4) | 1.528 (5) | 203.361 (3) | 74.825 (2) | 4 (3,50) | 3 |
| 1998-02 | 67,9 (5) | 3.828 (5) | 612.018 (5) | 140.597 (4) | **5** (4,75) | **3** |
| 2002-06 | 47,5 (4) | 1.508 (5) | 481.933 (5) | 82.575 (3) | **4** (4,25) | **5** |
| 2006-10 | 36,7 (3) | 456 (3) | 371.097 (4) | 77.422 (2) | 3 | 3 |
| 2010-14 | 33,4 (2) | 381 (3) | 307.286 (4) | 57.218 (1) | 3 (2,50) | 3 |
| 2014-18 | 25,7 (2) | 150 (1) | 174.047 (2) | 145.684 (4) | 2 | 3 |
| 2018-22 | 24,1 (1) | 114 (1) | 203.377 (3) | 182.886 (5) | 3 (2,50) | 3 |
| 2022-26 (2023-2025) | 25,6 (2) | 222 (2) | 294.688 (4) | 256.979 (5) | **3** (3,25) | **4** |

Los valores de 2022-2026 coinciden con 03 §2.1 y §3.14 (homicidios 25,6; secuestro 222; desplazamiento 294.688; coca 256.979). «sd» = ventana anterior a 1985 (no se puntúa) o sin serie.

**Lecturas:**

1. **1998 y 2002 están al revés.** En los cuatro indicadores 1999-2002 supera a 2003-2006: homicidios 67,9 frente a 47,5; secuestro 3.828 frente a 1.508; desplazamiento 612.018 frente a 481.933; coca 140.597 frente a 82.575. Entre los dos periodos los cuatro cayeron (homicidios ×0,70; secuestro ×0,39; desplazamiento ×0,79; coca ×0,59). La ficha de 2002 pone 5 porque el conflicto es a la vez su logro y su costo (parapolítica, ejecuciones extrajudiciales); la de 1998 pone 3 después de que el verificador la bajara de 4 porque «el canal no se cuantificó».
2. **El nexo de 1998 sí se puede acotar.** T12 P6 trae a Vargas (2003): ≈1 punto de crecimiento por año por la escalada de fines de los noventa (observacional, sin identificación). La brecha de crecimiento de 1998 frente a su meta fue de 2,87 puntos (meta 3,6 %, logro 0,73 %, serie publicada de D3). Un punto es **35 %** de esa brecha, y la meta de crecimiento es una de las que el plan no cumplió. Eso es N2 (tope 4), no N1 (tope 3) como lo trató el verificador. Si el nexo se mide en puntos de crecimiento por año (propuesta: menos de 0,25 → 1; 0,25-0,5 → 2; 0,5-1 → 3; 1-2 → 4; 2 o más → 5), 1 punto queda en el borde de 3 y 4: **4** (rango 3-4). La misma escala da 2 para los 0,3 puntos de los noventa (1990) y 4 o 5 para los ≈2 puntos de los ochenta (Rubio 1995; 1986 tiene 4 en la ficha).
3. **1990-1994.** Los homicidios llegan al máximo de la serie (82,3; 85,9 en 1991 según WDI/UNODC), pero el nexo medido es 0,3 puntos de crecimiento por año (Vargas 2003) y el crecimiento superó la meta (5,07 % frente a 4,57 %). El peso causal **se mantiene en 2**, y la exposición es **3**, que la matriz no puede mostrar porque no tiene columna para ella. Cuando se habla de «1990 sube en conflicto» es por exposición. T12, al listar el peso que cada ficha daba al conflicto, anota 4 para 1990 y para 1998, es decir, antes de la verificación.
4. **2022-2026.** Homicidios (25,6) y secuestro (222) están en el 2º quintil; el desplazamiento (294.688) en el 4º y la coca (256.979 ha) en el 5º. E = 3. La ficha pone 4 apoyada en que los armados pasaron de 15.120 a unos 29.000 y los municipios con presencia de 195 a 518 (FIP, Contraloría, vía prensa), cifras sin serie común, y su verificador dejó el nexo en «coincidencia verificada; causalidad no verificable» (N1, tope 3). Con la regla común queda **3**.

**Acuerdo ficha-rúbrica (conflicto):**

| Agregación del puntaje E | Spearman, 14 planes | Alfa ordinal, 14 planes | Alfa ordinal, 10 planes de 1986-2022 |
|---|---|---|---|
| Solo homicidios | 0,38 | 0,40 | 0,05 |
| Homicidios, secuestro y desplazamiento | 0,59 | 0,60 | 0,32 |
| **Los cuatro (tabla de arriba)** | **0,57** | **0,58** | **0,23** |
| Máximo de los cuatro | 0,60 | 0,30 | −0,35 |

Ninguna variante llega a 0,667. El acuerdo es peor justo donde hay más datos (1986-2022). El peso de la ficha no es una función monótona de la exposición.

**Propuesta para conflicto (E con tope por nexo):**

| Plan | Ficha | E | N | Peso propuesto | Cambio |
|---|---|---|---|---|---|
| 1974-78 | 0 | 1 | 1 | **1** | de «sin dato» a 1 |
| 1990-94 | 2 | 3 | 0 (el único frente con estimación, el crecimiento, se cumplió; el resto de metas fallidas no tiene nexo medido con el conflicto) | **2** (rango 2-3) y E = 3 en la columna de exposición | sin cambio; se agrega exposición |
| 1998-02 | 3 | 5 | 2 (≈1 pp = 35 % de la brecha de crecimiento) | **4** (rango 3-4) | +1 |
| 2002-06 | 5 | 4 | 1 (el costo en fallos y autos está documentado; su efecto sobre las metas no está medido) | **3** (rango 3-4), signo «+» (mejoró) | −2 |
| 2022-26 | 4 | 3 | 1 (la FIP afirma coincidencia; no hay contrafactual) | **3** | −1 |

La diferencia entre N0 y N1 en 1990 y 2002 es justo lo que debe fijar la doble codificación: aquí es lectura mía de las fichas.

---

## 4. Ejecución y la ficha de 1998 (caso 2)

### 4.1 El embudo del PGN con la misma regla

Fuente: T13 P3 (Portal de Transparencia Económica, MinHacienda). Los promedios por ventana se recalcularon desde la tabla anual y coinciden con T13 (65,1; 66,0; 82,8; 86,7; 84,9; 78,4; 64,2).

| Plan | Años | Obligado / apropiado, % | Sin comprometer, % | Rezago, % | E (puntajes) | Ficha |
|---|---|---|---|---|---|---|
| 1998-02 | 2000-2002 | **65,1** (5) | **14,2** (5) | 29,2 (5) | **5** | **0** |
| 2002-06 | 2003-2006 | 66,0 (4) | 5,0 (3) | 31,3 (5) | 4 | 4 |
| 2006-10 | 2007-2010 | 82,8 (2) | 6,8 (4) | 20,1 (2) | 3 (2,67) | 2 |
| 2010-14 | 2011-2014 | 86,7 (1) | 5,0 (3) | 24,5 (3) | 2 | 4 |
| 2014-18 | 2015-2018 | 84,9 (2) | 2,8 (1) | 23,4 (3) | 2 | 4 |
| 2018-22 | 2019-2022 | 78,4 (3) | 4,5 (3) | 17,5 (1) | 2 | 3 |
| 2022-26 | 2023-2025 | 64,2 (5) | 5,4 (4) | sd | 5 (4,50) | 4 |

- La media simple anual del obligado en 2000-2024 es 76,8 %, con desviación estándar de 10,0 puntos (T13: 76,8 % «Todo»).
- **Spearman ficha-rúbrica −0,26; alfa ordinal −0,19** (7 planes). Por indicador, y con el signo que se esperaría al revés: frente al obligado, +0,22 (debería ser negativo: a más obligado, menos problema de ejecución; sin 1998, −0,03); frente a «sin comprometer», −0,61 (debería ser positivo).
- Sobre 2010 y 2014: sus pesos 4 se apoyan en obras físicas y territorio (4G, Plan 2.500, SGR), que el embudo no mide. Hace falta el segundo indicador (metas físicas) antes de decir que están altos o bajos con rasero común. Mientras tanto quedan «sin ancla común».

### 4.2 Qué separa ejecución de financiación en 1998

El CONPES 3100 (fuente de la ficha) reporta que en 1999 se recortó o aplazó 23 % de la inversión (Decreto 001 de 1999) y que se pagó 48 % de la apropiación final, y atribuye los recortes a la necesidad de revertir la expansión del gasto y a la caída del recaudo por la recesión. Es decir, una parte del 14,2 % «sin comprometer» y del 65,1 % obligado es **recorte de caja** (la causa 2 de la ficha, financiación 4), no falta de capacidad. T13 P3 trae además el decreto de reducción o aplazamiento de 2002, año electoral dentro de la ventana: $2,8 billones netos, 6,4 % del presupuesto sin deuda (T13 no declara el año base de los pesos). Ninguna de las fuentes separa la pérdida de apropiación por caja de la que se debe a capacidad; por eso el rango es 3 a 4 y no 5.

Propuesta para la celda: **ejecución 1998 = 3, rango 3 a 4** (E = 5, nexo N2 = informe oficial del ejecutor con cifras de 1999, tope 4; menos la parte que ya está en financiación). Se deja de contar como 0, que significa «la ficha no la lista como causa» y no «no pesó». Con la regla común:

| Fila de conteo de 01 §2.1 | Antes | Con 1998 ejecución = 3 | Además, con las propuestas de conflicto de §3 (1974 → 1; 1998 → 4; 2002 → 3; 2022 → 3) |
|---|---|---|---|
| Ejecución, peso ≥ 3 (de 14) | 11 | 12 | 12 |
| Ejecución, peso 4-5 | 5 | 5 | 5 |
| Conflicto, peso ≥ 3 | 11 | 11 | 11 |
| Conflicto, peso 4-5 | 3 (1986, 2002, 2022) | 3 | 2 (1986, 1998) |

Los conteos casi no cambian; lo que cambia es **qué plan** está en cada fila (1998 entra y 2002 y 2022 salen de «conflicto 4-5»).

### 4.3 Completar la ficha de 1998 (§7, filas «sin evidencia revisada»)

La ficha lista AUC, ELN, coca, gremios y sindicatos como «sin evidencia revisada». Con lo que ya tiene el repositorio se puede llenar así:

| Actor o factor | Dato con unidad | Fuente |
|---|---|---|
| **AUC** | Muertos en choques AUC-FARC (UCDP-GED, por año): 46 (1997), 136 (1998), 173 (1999), 367 (2000), 597 (2001), 816 (2002); ×17,7 entre 1997 y 2002. Tamaño estimado: «30.000+» en 2000 (Mapping Militants; el perfil es de 2015). Al desmovilizarse (2003-2006): 33.354 según ARN y 37.877 según MinJusticia, más sólidos que las cifras de prensa | `fuentes/H6-hueco.md` §1-3 |
| **ELN** | 4.000-5.000 hombres (1998), 3.500 (2001). Muertos en choques AUC-ELN: 53 (1998), 38 (2000), 63 (2001) | `fuentes/H6-hueco.md` |
| **FARC** | 16.000 hombres (2001). T12 trae 6.700 (1998) con otra definición; no se concilian | `fuentes/H6-hueco.md`; T12 |
| **Coca** | Hectáreas: 101.800 (1998, INCSR), 160.100 (1999), 163.300 (2000), 136.918 (2001), 102.071 (2002) (SIMCI desde 1999: parte del salto de 1998 a 1999 puede ser el cambio de fuente) | D3 `coca_hectareas_historica` |
| **Secuestro** | Víctimas: 3.024 (1998) → 4.162 (2002, máximo de la serie); +38 % | D3; consulta directa al CNMH en datos.gov.co (§Verificación) |
| **Desplazamiento** | Personas por año del hecho: 266.228 (1998) → 810.350 (2002, máximo), ×3,0 | D3 (RUV, corte 31-oct-2026); T12 da 817.803 |
| **Asesinatos selectivos** | 16.159 en 2002 (6.693 en 1995); sindicalistas, pico de 114 en 2001 (CNMH-SIEVCAC) | `fuentes/F08-sociedad-civil-y-protesta.md` §4.3 |
| **Protesta** | Luchas gremiales: pico de 162 en 1996-2000; con un grupo armado como adversario: 664 en 2001-2005 (BDLS del Cinep) | `fuentes/F08-sociedad-civil-y-protesta.md` §4.1 |
| **FECODE** | Perdió: Acto Legislativo 01 de 2001 (el SGP sustituye al situado fiscal; crece inflación + 2 % en 2002-2005) y Ley 715 de 2001. Codificado «0 concesiones» en la casuística de T07 P5.4 | `temas/T07-...md` P5.2 y P5.4 |
| **Sindicatos del ISS** | **Sin dato** en el repositorio; no se pudo buscar | — |
| **Caficultores** | Café de 188,9 a 62,3 US¢/lb entre 1997 y 2001 (−67 %), según la ficha. Sin dato de presión o paros de 1999-2002; F08 sugiere buscarlos en la BDLS (convocante gremial 1996-2000) | Ficha 1998 §8; F08 |

**Neutralidad.** Estas filas son hechos medidos, no causalidad. Lo que sí cambia la lectura de la causa 5 de 1998 es que el nexo con el crecimiento (≈1 punto por año, observacional) existe en T12 P6 y la ficha no cita ese estudio.

### 4.4 Los ceros de 1974 y 1990

| Celda | Valor en 01 | Qué dicen las fichas | Propuesta |
|---|---|---|---|
| 1990 · coordinación | 0 | La ficha trae sin llamarlo así: pugna entre ministerios por el ritmo de la apertura (CONPES 2494, codificada como `grupo_de_presion` 2); falla de coordinación entre planeación, ejecución (Guavio), mantenimiento térmico y gobierno de ISA en el racionamiento (`ejecucion` 2); Ley 60 de 1993 que reparte recursos a municipios sin capacidad probada y sin dato de ejecución territorial | **2** (rango 2-3), nexo N1: los hechos están verificados, el efecto sobre las metas no está medido |
| 1974 · ejecución | 0 («va dentro de la causa de coordinación») | Evidencia: DRI con 18.833 beneficiarios en 1978 frente a una meta de 83.000 cuyo horizonte no está precisado (no es un 23 % verificado); «dificultades de competencia» entre el DNP y la Caja Agraria; el plan declara 93 % de ejecución en 1976 | **sd** (sin dato común antes de 2000). Si se separa de coordinación: ejecución 2-3 y coordinación 3 |
| 1974 · conflicto | 0 | Homicidios 20,2 por 100.000 en la ventana, el quintil más bajo | **1** (E = 1) |
| 1978 · grupos de presión | 0 | El verificador refutó la fila de la ANDI | Se mantiene 0 solo si se escribe «refutado» y no «no es causa» |

Propuesta para la matriz: distinguir **0 = se evaluó y no pesó** de **sd = no se evaluó o no hay dato común**. Hoy hay cinco ceros en las 140 celdas (1974 ejecución y conflicto, 1978 grupos, 1990 coordinación, 1998 ejecución) y los conteos al pie los tratan como pesos menores a 3.

---

## 5. 2006-2010: qué parte del frenazo de 2008-2009 fue propia (caso 3)

### 5.1 Lo que sí está medido y se reconfirmó

| Periodo | Peso de los choques externos en la actividad ampliada | Factor doméstico | Fuente |
|---|---|---|---|
| 1998:1-2000:1 | **30,4 %** (VIX 8,8; actividad externa 4,4; materias primas 7,2; tasa externa 10,0) | 69,6 % | BE 728, Cuadro 1, p. 27 |
| 2008:1-2009:4 | **74,2 %** (VIX 30,5; actividad externa 21,0; materias primas 17,1; tasa externa 5,6) | **25,8 %** | BE 728, Cuadro 1, p. 27 |
| 1998:1-2000:1, solo choques que restaron | **16 %** | — | BE 728, p. 26 |
| 2003:2-2007:4 | 48,8 % | 51,2 % | BE 728 |

El Banco de la República escribe que el peso de los choques locales es alto «en la crisis de fin de siglo» y mínimo «en la crisis reciente de 2008-2009». Aclara que las cifras usan el valor absoluto de las barras: son **pesos relativos, no puntos de crecimiento**. Sobre el factor local dice que la política monetaria y la fiscal «jugaron un papel importante» y que su patrón sugeriría políticas procíclicas, pero que «investigaciones posteriores deberán determinar» si lo fueron.

**Consecuencia con el mismo rasero.** El estudio que respalda «externo» en 2006 (T07 P2 y 01 §2.2) es el mismo que dice «poco externo» en 1998-2000: 74,2 % en 2008-2009 frente a 30,4 % (16 % si se cuentan solo los choques que restaron). Con los tramos de §2.2 (menos de 20 % → 1; 20-32 % → 2; 33-49 % → 3; 50-65 % → 4; 66 % o más → 5; propuesta de esta brecha) el choque de 1998 queda en **2** (3 si se suma el terremoto del Eje Cafetero, que no está en el FAVAR: daño de ≈2,2 % del PIB y FOREC de ≈0,9 %) frente al **5** de la ficha, y el de 2006 queda en **5**, que coincide con la ficha (4 con el tope por nexo observacional).

### 5.2 Lo propio en 2008-2009: lo que se puede acotar y lo que no

| Componente | Dato | Estado |
|---|---|---|
| Factor doméstico del FAVAR | 25,8 % del peso relativo (no de los puntos). Ilustración con la brecha de 5,6 puntos de la ficha: 1,4 puntos propios y 4,2 externos; es un orden de magnitud, porque el reparto es por barras y no por puntos | Medido, con la advertencia |
| **Tasa de política monetaria** (decisión del Banco de la República) | 6,0 % (ene-2006) → 7,5 % (dic-2006) → 9,5 % (nov-2007) → **10,0 % el 28-jul-2008** → primer recorte el **22-dic-2008** (9,5 %) → 3,5 % (24-nov-2009). Serie SUAMECA 59. Corroborada por las tasas de depósito (6,3 % en 2006; 9,7 % en 2008; 6,2 % en 2009) y de crédito (12,9 %; 17,2 %; 13,0 %) del WDI | Medido: el endurecimiento fue de **400 puntos básicos** en 2006-2008 y se revirtió solo desde diciembre de 2008 |
| Inflación | 7,68 % diciembre-diciembre en 2008 (D3), 7,0 % promedio (WDI) | Medido. Cuánto del alza fue de precios externos (alimentos, petróleo) y cuánto interno: **sin dato** |
| Ruptura comercial con Venezuela | Exportaciones −33,5 % (2009) y −64,9 % (2010); ≈ USD 4.700 millones, 1,9 % del PIB en tres años (ficha de 2006) | Semiendógeno: 01 §2.2 lo cuenta como canal de política |
| Pirámides, paros y otros | Pirámides ≈ $2 billones de 2008 (fuente académica de la ficha) | Sin efecto medido sobre el PIB |
| Informes sobre Inflación e Informes de la Junta Directiva 2006-2009 | **No se pudieron abrir** | Pendiente |

**Qué se puede decir.** El tramo 2008-2009 fue en su mayor parte externo según el Banco de la República, y eso respalda el 5 del choque. Lo que **no** respalda la evidencia hallada es que las causas internas de 2006 hayan quedado en 3 o menos por una razón que se haya aplicado igual en otros planes. El verificador de 2006 sí revisó la parte propia de **ejecución** y encontró que las obras avanzaban (Plan 2.500 al 78,7 %, pavimentación duplicada). Los datos comunes dan para esa celda E = 3 (2,67: obligado 82,8 % con puntaje 2, sin comprometer 6,8 % con 4, rezago 20,1 % con 2), de modo que el 2 del verificador queda un punto por debajo de lo que la rúbrica permite con N1, pero cerca. Para diseño (4 → 3), financiación (4 → 3) y político (3 → 2) no hay un dato común que sostenga la baja, solo el veredicto «hipótesis» o «no verificable».

**La asimetría con 1998.** A 1998 sí se le revisó la parte propia de un choque (la defensa de la banda cambiaria, contrafactual 2 de su ficha) y se concluyó «no verificable». A 2006 no se le hizo lo equivalente para su único choque central. Falta responder si el ciclo de alza de tasas, que empezó en 2006 (antes de la ventana de crisis del FAVAR, que arranca en 2008:1) y siguió hasta julio de 2008, explica parte de la desaceleración de 2008. La serie trimestral del PIB no se pudo bajar (los códigos de FRED probados no existen) y los Informes quedan pendientes.

---

## 6. Efecto sobre el balance interno/externo de 01 §2.2

Criterio de 01 §2.2 (se mantiene tal cual): «predomina lo externo» exige un choque exógeno y adverso con más peso que toda causa interna y evidencia que le atribuya el grueso de la brecha; «mixto» cubre el empate o causas internas de peso 4 que explican partes distintas.

| Regla aplicada a los 14 planes | 1998 | 2006 | Otros que se mueven | Conteo interno / mixto / externo |
|---|---|---|---|---|
| **A. Como está** (verificadores de 5 planes bajaron pesos) | mixto | externo | — | 8 / 5 / 1 |
| **B. Sin bajar por «nexo no medido»** (restablecer los pesos antes de la verificación: 2006 diseño 4, financiación 4, ejecución 4) | mixto | **mixto** (tres internos de 4 explican partes distintas; igual que 2014 en 01 §2.2) | — | 8 / 6 / 0 |
| **C. Tope por nexo para todos** (§2.1: nexo «no medido» o «interpretación» → tope 3 para lo interno; observacional → tope 4 para el choque, que baja de 5 a 4 en 2006 y 2014) | mixto | externo | **2014 → externo posible**: sus tres 4 internos (diseño, financiación, ejecución) tienen nexo «no verificado» o «explican poco» (la ficha da 0,2 pp para las 4G), y el choque petrolero tiene magnitud verificada (≈3 % del PIB, FMI). 2018 se queda mixto porque la brecha ya existía en 2019. Solo se revisaron los planes con choque de peso 5 (1978, 1982, 1998, 2006, 2010, 2014, 2018); no se recalcularon los 14 | 8 / 4 / 2 (si 2014 no pasa: 8 / 5 / 1) |
| **D. Datos comunes (rúbrica de §2 y FAVAR)** | **interno** (conflicto 4, ejecución 3-4, financiación 4 frente a un choque de 2-3) | externo | — | 9 / 4 / 1 |

**Lectura.** «Predomina lo externo» en 2006 y solo en 2006 es un resultado de la regla A. Si el tope de nexo se aplica a todos (C), 2014 podría acompañarlo. Si no se baja nada (B), 2006 pasa a «mixto». **1998 pasa de «mixto» a «interno» solo con la regla D**, es decir, si el peso del choque sigue al FAVAR del Banco de la República (30,4 %; 16 % si se cuentan solo los que restaron) y no al juicio de la ficha. La conclusión de 01 («en todas las variantes lo interno predomina o empata en la mayoría de los planes») **sigue en pie** en las cuatro reglas (8 o 9 de 14 internos).

Qué dejan de afirmar estos resultados: el conteo exacto (8/5/1). Qué sigue afirmando: que lo interno es mayoría.

---

## 7. Prometido frente a logrado (caso 4)

### 7.1 Las fichas no cuentan lo mismo

Conteo de la sección 4 de cada ficha (filas con etiqueta de cumplimiento; se excluye la fila «Cumplimiento global» de 2002):

| Plan | Metas | Cumplida | Parcial | Incumplida | Sin dato | % cumplida sobre todas | % cumplida sobre las con dato | % con dato |
|---|---|---|---|---|---|---|---|---|
| 1970 | 12 | 1 | 2 | 4 | 5 | 8 | 14 | 58 |
| 1974 | 13 | 1 | 3 | 0 | 9 | 8 | **25** (1 de 4) | **31** |
| 1978 | 15 | 2 | 2 | 4 | 7 | 13 | 25 | 53 |
| 1982 | 18 | 5 | 3 | 4 | 6 | 28 | 42 | 67 |
| 1986 | 20 | 6 | 5 | 4 | 5 | 30 | 40 | 75 |
| 1990 | 17 | 2 | 5 | 1 | 9 | 12 | 25 | 47 |
| 1994 | **27** | 2 | 14 | 10 | 1 | 7 | 8 | 96 |
| 1998 | **18** | 2 | 4 | 9 | 3 | 11 | 13 | 83 |
| 2002 | 30 | 8 | 9 | 6 | 7 | 27 | 35 | 77 |
| 2006 | 20 | 3 | 7 | 7 | 3 | 15 | 18 | 85 |
| 2010 | **38** | 14 | 12 | 10 | 2 | **37** | 39 | 95 |
| 2014 | 25 | 4 | 9 | 11 | 1 | 16 | 17 | 96 |
| 2018 | 21 | 6 | 5 | 7 | 3 | 29 | 33 | 86 |
| 2022 | 33 | 10 | 4 | 15 | 4 | 30 | 34 | 88 |

- Tienen entre **12 y 38** metas, y la parte «sin dato» va de **4 % a 69 %**. En 1974 la fracción «cumplida o parcial» sobre las que tienen dato es 100 % porque solo hay 4 con dato.
- El patrón reservado 13 pide «metas cumplidas por plan ±15 puntos». La fracción cumplida va de 7 % a 37 %, un rango del orden de dos veces la tolerancia, y el orden de los planes cambia según el denominador (Spearman entre «sobre todas» y «sobre las con dato»: 0,80, no 1).
- El conteo mezcla universos: 1990 tiene 9 filas «sin dato» (las físicas y sociales) y 2010 tiene 38 filas, más del doble que 1998. Un plan con más metas sectoriales no es un plan con más metas macro.

### 7.2 Tres estadísticos distintos para «cuánto se cumplió»

| Plan | Fracción «cumplida» en la ficha §4 | Otro estadístico oficial citado en la ficha | Naturaleza |
|---|---|---|---|
| 2002-2006 | 27 % (8 de 30) | **91,6 %** de cumplimiento promedio; 87,3 % de ejecución del PPI | Autoinforme del DNP; sin moneda ni año base declarados |
| 2006-2010 | 15 % (3 de 20) | **90,2 %, 94,2 %, 90,8 %** de avance de metas anuales (2007-2009) | Promedio simple de indicadores, con tope de 150 % por indicador en 2009; mayormente de gestión |
| 2014-2018 | 16 % (4 de 25) | **79,3 %** de avance sobre 991 indicadores | SINERGIA, autorreporte |
| 2018-2022 | 29 % (6 de 21) | **80,3 %** al 30-jun-2022 | SINERGIA, autorreporte |
| 2022-2026 | 30 % (10 de 33) | **72,5 %** de cumplimiento, 44 % de metas incumplidas, 10 indicadores en 0 % (Contraloría General de la República, vía prensa, cortes de 31-may y 7-ago de 2026) | Contraloría; según la nota, «sin método comparable» con los dos gobiernos anteriores, de los que no da cifras |

La diferencia entre columnas es de **43 a 79 puntos** en el mismo plan. No es error: son universos distintos (hasta 991 indicadores de gestión frente a 15-38 metas macro y sociales escogidas por el autor de la ficha) y estadísticos distintos (avance medio de gestión, porcentaje de metas cumplidas). Ninguno sirve para comparar planes.

### 7.3 Un panel común: qué se puede armar hoy

Metas numéricas que traen las fichas (sección 4), por resultado:

| Resultado | Planes con meta numérica | De 14 | Planes sin ella |
|---|---|---|---|
| Crecimiento del PIB | 1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022 | **10** | 1970, 1974, 1978, 1982 |
| Inflación | 1986, 1990, 1994 (metas de la Junta), 1998 (6 %, programa con el FMI), 2002, 2006, 2010 | **7** | los demás |
| Desempleo | 1986, 2002, 2006, 2010, 2014, 2018, 2022 | **7** | los demás |
| Pobreza monetaria | 2006, 2010, 2014, 2018, 2022 (1990: NBI) | **6** | los demás; la serie tiene cortes (MESEP, vigente, marco 2018) |
| Homicidios | 2006 (25), 2010 (28), 2014 (23,0), 2018 (23,2), 2022 (24,4) | **5** | los demás |

Lectura automática de las tablas con revisión; puede subestimar filas de nombre inusual. **El encargo pide los mismos 8 a 10 resultados para todos los planes; con las metas que traen los documentos de plan eso no es posible antes de 1986.** Hay que declarar el panel por resultado y no por plan, y el patrón reservado 13 debe puntuar «metas cumplidas» solo dentro del resultado y la ventana donde hay meta.

### 7.4 Dos pruebas de que el estadístico y la serie cambian el veredicto

**Crecimiento: media del plan frente a meta** (serie publicada de D3, la que vieron los gobiernos; entre paréntesis la retropolada de base 2015). Nueve planes fijan la meta como promedio o como senda anual; 2018 fija solo un valor final.

| Plan | Meta media | Logro medio | Diferencia | Ficha |
|---|---|---|---|---|
| 1986 | 5,00 | 4,28 (4,03) | −0,72 | parcial |
| 1990 | 4,57 | 5,07 (4,77) | +0,50 | cumplida |
| 1994 | 5,70 | 2,81 (3,14) | −2,89 | incumplida |
| 1998 | 3,60 | 0,73 (0,36) | −2,87 | incumplida |
| 2002 | 3,23 | 5,17 (5,08) | +1,94 | cumplida |
| 2006 | 5,00 | 3,91 | −1,09 | incumplida |
| 2010 | 6,20 | 5,12 | −1,08 | incumplida |
| 2014 | 4,60 | 2,24 | −2,36 | incumplida |
| 2018 | 4,5 en 2022 (final) | 7,33 en 2022; media 2019-2022: 3,53 | +2,83 frente a la meta final | «superada por rebote; por debajo en el promedio» |
| 2022 | 2,57 (2023-2025) | 1,63 | −0,93 | parcial |

Los signos coinciden con las etiquetas, pero el estadístico no: 2018 compara un valor final con una meta final, y los demás un promedio con un promedio. Con la serie retropolada, 1990 baja de +0,50 a +0,20.

**Inflación y homicidios.** Con el criterio de 2010 (rango meta de 2 a 4 %, o ±1 punto de una meta puntual) la inflación de 1998 (7,0 % frente a 6 %, diferencia +1,0, en el límite de la banda) y la de 2006 (3,18 % frente a 3,0 %, +0,18) quedarían «cumplida» y la ficha las deja «parcial»; 1990 (22,6 % frente a 18 %) y 2002 (4,48 % frente a 3 %) siguen «incumplida». En homicidios, la **serie** decide el caso de 2010: la meta de 28 se cumple con la serie del plan (27,8 en 2014, Policía) y no con la de D3 (28,7, UNODC), y la brecha frente a la meta de 2018 es 3,4 con la serie de la ficha de 2018 (26,6) y 1,7 con la de D3 (24,9).

### 7.5 Qué hacer

1. Tomar la meta del **documento del plan** (biblioteca del DNP) y el logro de **D1-D5 con una sola serie** por resultado, con regla de brecha cerrada (como ya hace la ficha de 2010: «≈48 % de la brecha», «≈93 % de la brecha»). Declarar si la meta es promedio, valor final o rango.
2. No usar «avance de SINERGIA» ni el 72,5 % de la Contraloría como «metas cumplidas»: son otra cosa (01 P8 ya lo dice: el patrón reservado 13 debe usar resultados, no avance de gestión).
3. **Contraloría.** La nota que cita el 72,5 % dice que es el más bajo de los tres últimos gobiernos y no da las otras dos cifras. Pedir a la Contraloría General de la República las mediciones de cumplimiento de los planes 2014-2018 y 2018-2022 con la misma metodología. **Sin dato**: la búsqueda web estaba agotada y no se halló el documento.

---

## 8. Línea base de 2022-2026 con una sola regla (caso 5)

03 §2.3 da 0,06 % de crecimiento anual del PIB por habitante para 2022-2026. Es el promedio de **2023 y 2024** del WDI (−0,282 % y +0,409 % → 0,063 %), porque el D1 de ese corte no traía 2025.

| Regla para los años sin dato | 2023 | 2024 | 2025 | 2026 | Media anual |
|---|---|---|---|---|---|
| **R0** (la actual): solo años con WDI en D1 | −0,28 | 0,41 | — | — | **0,06** |
| **R1** años cerrados 2023-2025, WDI de hoy (PIB 2,64 %, población +1,02 %) | −0,28 | 0,41 | 1,61 | — | **0,58** |
| **R1b** años cerrados, PIB 2025 del DANE (2,57 %, D3) y población del WDI | −0,28 | 0,41 | 1,54 | — | **0,55** |
| **R1c** años cerrados, PIB del FMI (0,8; 1,5; 2,6 %) y población del WDI | −0,32 | 0,41 | 1,56 | — | **0,55** |
| **R2** ventana completa S+1..E con 2026 del FMI (2,2 %) y población de 2025 repetida | −0,28 | 0,41 | 1,54 | 1,17 | 0,71 (provisional) |

- **Recomendación: R1b.** Es la regla de las demás filas (promedio de los años cerrados de S+1 a E) con la fuente oficial del país (DANE) donde el WDI no llega; marcar «provisional» si hay menos de 4 años cerrados. Con ella 2022-2026 pasa de 0,06 a **0,55 % anual** (el «cerca de 0,5 %» del hueco se confirma, ahora con tres fuentes y sin aproximar). El PIB por habitante medio pasa de USD 6.851 a 6.893 de 2015.
- **La misma fila usa ventanas distintas.** La pobreza nacional «vigente 31,5 %» es el promedio de **2023-2025** (34,6; 31,8; 28,0 → 31,47), y el PIB por habitante, de 2023-2024. Hay que recalcular toda la fila con la misma ventana.
- **Control de la regla.** Con ella el plan 2018-2022 da 2,158 (media de 2019-2022), igual que el 2,16 de 03 §2.3.
- **2026-2030.** Su «0,41» es el dato aislado de 2024, no un promedio de ventana (la ventana 2027-2030 no existe). Con la misma regla sería «sin dato» como línea base y «1,5 a 1,6 % en 2025» como estado inicial.
- **Qué corrige.** `datos/contrafactuales_pnd.json` (plan `pnd-2022`, `base.metricas.pib_pc_crecimiento_pct` y `pib_pc_usd2015`) y 03 §2.3 y §3.14.

---

## 9. Qué corrige o completa esta brecha

| Documento | Sección | Qué cambia o se completa |
|---|---|---|
| `sintesis/01-por-que-no-funcionaron.md` | §2.1 | Agregar columnas de **exposición (E)**, **nexo (N)** y **signo (S)** y distinguir **0** de **sd**. Cinco ceros hoy. Notas ¹ y ² y la nota de escala (§1) quedan reemplazadas por el criterio de §2 |
| `sintesis/01-por-que-no-funcionaron.md` | §2.2 | El conteo 8 / 5 / 1 depende de la regla de tope (§6): rango externo 0-2, interno 8-9, mixto 4-6. «2006 es el único externo» no se sostiene como afirmación |
| `sintesis/01-por-que-no-funcionaron.md` | §3 P8 | Añadir la tabla de §7.2 (tres estadísticos de «cumplimiento») |
| `pnd/1998-...md` | §7 (tabla de actores) y §11 (causas 5 y ejecución) | Llenar las filas de AUC, ELN, coca, FECODE y protesta con §4.3; sustituir «el canal no se cuantificó» por la estimación de T12 P6; ejecución de 0 a 3 (3-4) con la advertencia de caja |
| `pnd/1990-...md` | §11 | Coordinación de 0 a 2; conflicto 2 con exposición 3 |
| `pnd/1974-...md` | §11 | Separar ejecución de coordinación o marcar «sd» |
| `pnd/2002-...md` | §11 | Conflicto 5 → 3 (rango 3-4) con signo «+»; la exposición (E = 4) queda en su propia columna |
| `pnd/2006-...md` | §11 y Verificación | Registrar el FAVAR (74,2 %) y la tasa de política (+400 pb); matizar las bajas de diseño, financiación y político como «sin dato común» |
| `pnd/2022-...md` | §11 causa 5 | 4 → 3 por regla (N1); anotar la parte «bloquean la reforma rural» como no demostrada |
| `sintesis/03-contrafactuales.md` y `datos/contrafactuales_pnd.json` | §2.3, §3.14 | Línea base 2022-2026 (§8) |
| `docs/ARQUITECTURA-MOTOR.md` | Patrón reservado 13 | Cambiar «fracción de metas cumplidas por plan según las fichas» por panel por resultado (§7.3 y §7.5) |

---

## 10. Pendientes

1. **Doble codificación ciega** de las 140 celdas con alfa publicado y auditoría humana (§2.4). Solo se hizo el codificador mecánico para conflicto (14 planes) y ejecución (7).
2. **Informes sobre Inflación e Informes de la Junta Directiva de 2006 a 2009**: el sitio exige verificación anti-bots. Hay que pedirlos por la vía del Banco de la República o por su repositorio.
3. **Serie trimestral del PIB 2007-2009** para ver si la desaceleración empezó antes de la crisis internacional.
4. **Contraloría**: mediciones comparables de 2014-2018 y 2018-2022.
5. **Financiación**: la rúbrica está definida (§2.2), pero solo se tienen a mano las brechas de balance de las fichas de 1990, 2002, 2010, 2014 y 2022 y salen de series distintas (por ejemplo, 2005: −4,9 % de la ficha frente a −4,0 % de la serie compuesta de D3). No se puntuó.
6. **Sindicatos del ISS y caficultores de 1999-2002**: sin dato.
7. **Metas físicas** para el segundo indicador de ejecución (2010 y 2014).

---

## Fuentes

Las citas del texto van por nombre de archivo. Referencias numeradas:

1. `investigacion/ENCARGO.md` (pregunta de Edwin, reglas de evidencia).
2. `investigacion/sintesis/01-por-que-no-funcionaron.md` §2.1, §2.2 y §3 P8 (matriz, balance, SINERGIA).
3. Fichas de plan `investigacion/pnd/`: 1970, 1974, 1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018 y 2022, secciones 4, 5, 7, 8, 11 y «Verificación».
4. `investigacion/temas/T13-del-plan-a-la-obra.md` P3: tabla anual de ejecución del PGN 2000-2025, tomada del Portal de Transparencia Económica del Ministerio de Hacienda.
5. `datos/colombia_historico.json` (D3): `homicidios_tasa_100mil_compuesta`, `secuestros_victimas_cnmh`, `desplazamiento_forzado_personas_ruv`, `coca_hectareas_historica`, `pib_crec_dane_bases_publicadas`, `pib_crec_dane_empalmado`, `inflacion_ipc_dic_dic`, `desempleo_nacional_geih_dane`, `pobreza_monetaria_dane_vigente`.
6. `datos/wdi_wgi.json` (D1): `NY.GDP.PCAP.KD.ZG`, `NY.GDP.MKTP.KD.ZG`, `SP.POP.TOTL`.
7. CNMH, SIEVCAC, datos.gov.co, conjunto `sg55-sszm` (víctimas de secuestro): `https://www.datos.gov.co/resource/sg55-sszm.json` con `$select=a_o,count(id_persona)&$group=a_o`, consultado el 5-dic-2026.
8. Banco Mundial, API WDI, `https://api.worldbank.org/v2/country/COL/indicator/<ID>?format=json`: `NY.GDP.PCAP.KD.ZG`, `NY.GDP.MKTP.KD.ZG`, `SP.POP.TOTL`, `SP.POP.GROW`, `NY.GDP.PCAP.KD`, `VC.IHR.PSRC.P5`, `FR.INR.DPST`, `FR.INR.LEND`, `FP.CPI.TOTL.ZG`; consultado el 5-dic-2026.
9. FMI, DataMapper, `https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH/COL` (crecimiento del PIB real: 0,8; 1,5; 2,6 y 2,2 % para 2023-2026), consultado el 5-dic-2026.
10. Echavarría, J. J., González, A., López, E. y Rodríguez, N. (2012). «Choques internacionales reales y financieros y su impacto sobre la economía colombiana». Banco de la República, Borradores de Economía n.º 728, Cuadro 1 (p. 27) y texto de pp. 25-26. `https://www.banrep.gov.co/sites/default/files/publicaciones/archivos/be_728.pdf` (descargado y leído el 5-dic-2026; dato oficial del Banco de la República, estimación académica).
11. Banco de la República, SUAMECA, serie 59 «Tasa de política monetaria», `https://suameca.banrep.gov.co/estadisticas-economicas-back/rest/estadisticaEconomicaRestService/consultaInformacionSerie?idSerie=59` (diaria desde el 13-feb-1998; consultado el 5-dic-2026). Dato oficial.
12. `investigacion/temas/T12-conflicto-y-economias-ilegales.md` P6 (costo del conflicto en crecimiento: Rubio 1995, Vargas 2003, Collier 1999; estimación académica observacional) y tabla «En qué planes pesa».
13. `investigacion/temas/T07-fuerzas-exogenas-y-grupos-de-presion.md` P2 (FAVAR), P5.2 y P5.4 (FECODE, casuística).
14. `investigacion/fuentes/H6-hueco.md` §1-3 (Mapping Militants; UCDP-GED; ARN) y `investigacion/fuentes/F08-sociedad-civil-y-protesta.md` §4.1 y §4.3 (BDLS del Cinep; CNMH-SIEVCAC).
15. `docs/ARQUITECTURA-MOTOR.md`, tabla de patrones reservados (patrón 13).
16. Krippendorff, K. (2011). «Computing Krippendorff's Alpha-Reliability». Se usó solo el ejemplo de 12 unidades y 4 observadores para probar la implementación; los valores 0,743 / 0,849 / 0,815 son de memoria.

---

## Verificación

Las cinco cifras principales (filas 1 a 5) y el conteo de bajas de peso (fila 6), revisadas por quien escribe contra una segunda fuente (5-dic-2026). «Segunda fuente» significa una descarga o un documento distinto del que se usó para la cifra.

| N.º | Cifra | Fuente de la cifra | Segunda fuente | Resultado |
|---|---|---|---|---|
| 1 | **Escalada 1998-2002:** secuestro 3.024 (1998) → 4.162 (2002, +38 %); homicidios 61,1 → 70,4 (+15 %); desplazamiento ×3,0 | D3 | CNMH en datos.gov.co, consulta directa por año: 3.024; 3.229; 3.788; 4.135; 4.162. Banco Mundial/UNODC: 61,1 (1998) y 70,4 (2002); también 75,0; 85,9; 83,5; 82,6; 77,1 para 1990-1994. Desplazamiento: T12 da 817.803 en 2002 y D3 810.350 (−0,9 %, distinta versión del RUV) | **Confirmada**. Los conteos registrados dan otra tasa (88,9 en 1991 y 1992 con OMS-DANE; 26,2 en 2022 con Policía), así que el rango de 1990-1994 es 75-89 |
| 2 | **Obligado sobre apropiado:** 65,1 % (2000-2002) y 66,0 % (2003-2006); sin comprometer 14,2 % y 5,0 % | T13 P3 (PTE) | Recálculo desde los valores anuales de T13: (73,2 + 65,9 + 56,2) / 3 = 65,1; (66,7 + 65,1 + 67,2 + 65,1) / 4 = 66,0. Para 2022-2025 la bitácora del DNP que cita la ficha de 2022 da 78,8; 71,3; 57,0 y 64,2, idénticos a T13. Para 2000-2006 no se halló una segunda fuente independiente (el CONPES 3100 da 89 % comprometido y 48 % pagado en 1999, mismo orden) | **Confirmada la aritmética; una sola fuente primaria para 2000-2006** |
| 3 | **Peso externo del FAVAR:** 30,4 % (1998:1-2000:1), 16 % si solo se cuentan los que restaron; 74,2 % (2008:1-2009:4); factor doméstico 25,8 % | T07 P2 (resumen de BE 728) | Borrador 728 del Banco de la República descargado y leído: Cuadro 1 trae 30,4 / 69,6 y 74,2 / 25,8; la p. 26 trae el 11 % (1995:2-1997:3) y el 16 % (1998:1-2000:1) si solo se cuentan los choques externos que restaron | **Confirmada** (documento primario) |
| 4 | **Línea base 2022-2026:** 0,06 % → 0,55-0,58 % | D1 (WDI viejo) y D3 | WDI de hoy (2025: 1,606 %), DANE en D3 (PIB 2,57 %, población WDI: 1,535 %), FMI DataMapper (PIB 2,6 %: 1,564 %). Control: la misma regla da 2,158 % para 2018-2022 (03 dice 2,16) | **Confirmada**; el valor exacto es 0,55-0,58 y no «0,5». La pobreza 31,47 % (2023-2025) reproduce el 31,5 de 03 |
| 5 | **Tasa de política** 6,0 % (2006) → 10,0 % (28-jul-2008) → primer recorte el 22-dic-2008 | SUAMECA serie 59 | WDI: tasa de depósito 6,28 % (2006), 8,01 % (2007), 9,74 % (2008), 6,15 % (2009); tasa de crédito 12,89; 15,38; 17,18; 13,01 % | **Confirmada en la dirección y la fecha del giro**; la segunda fuente es anual y corrobora, no repite el dato diario |
| 6 | **Conteo de bajas de peso (13 en 5 planes) y de «no verificable» (4 bajaron, 8 se mantuvieron)** | Fichas, secciones «Verificación» y §11 | Segunda lectura con búsqueda de «peso» y de las filas causales en las secciones de verificación de las 15 fichas, y la frase de 01, «Cómo leer esta síntesis» («los verificadores bajaron pesos de causas en los planes de 1970, 1990, 1994, 1998 y 2006»). Las otras diez fichas (1974, 1978, 1982, 1986, 2002, 2010, 2014, 2018, 2022 y 2026) no traen bajas de peso | **Confirmada** con la salvedad de que 1990 declara seis bajas y solo cuatro tienen fila; la búsqueda por texto puede haber omitido alguna baja escrita de otra forma |

**Cosas que no se verificaron con segunda fuente:**

- La cifra de FARC de 2001 (16.000) y de AUC de 2000 (30.000+) vienen de perfiles de Mapping Militants (el de las AUC es de 2015). Solo el tamaño administrativo al desmovilizarse (33.354 según ARN) tiene cifra oficial.
- Los pesos «propuestos» de §3, §4 y §6 son juicio mío con regla escrita. No hay segundo codificador.
- «Un punto de crecimiento por año» (Vargas 2003) viene de T12 P6, no del artículo original.
- La reducción de 4 a 2 en 1990 (conflicto) y las demás bajas se leyeron en las tablas de verificación de cada ficha, no contra las fuentes originales de cada ficha.
- No se descartó que parte del «sin comprometer» de 2000 (19,7 %) sea efecto de recortes de caja y no de capacidad.

**Confianza final: media.** Alta en las cifras recalculadas con datos abiertos (§3 a §8: homicidios, secuestro, obligado, FAVAR, línea base, tasa de política). Media-baja en los pesos propuestos y en el efecto sobre el conteo de 01 §2.2, que depende de una rúbrica no validada por dos codificadores ciegos y de un tope de nexo que se propone aquí.
