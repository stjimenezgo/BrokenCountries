# Síntesis 01 · Por qué no funcionaron los planes de desarrollo (1970-2026)

> Síntesis de investigación · Rama `contrafactuales-pnd` · Corte: 5-dic-2026 · Base: 15 fichas de plan, 14 fichas temáticas y 5 bases de datos, todas ya verificadas · Confianza: media (alta en las cifras oficiales recalculadas por los verificadores; baja en la jerarquía de causas, que es juicio del analista).

## Cómo leer esta síntesis

- **Qué es.** Una lectura transversal de las fichas verificadas. No es un resultado del modelo ni una medición nueva. Donde el resumen compacto de una ficha difiere de su archivo `.md`, mandan el `.md` y su sección «Verificación» (por ejemplo, los verificadores bajaron pesos de causas en los planes de 1970, 1990, 1994, 1998 y 2006, y aquí se usan los pesos corregidos).
- **Integración de las brechas (5-dic-2026).** Las ocho notas de `investigacion/brechas/` corrigieron o completaron esta síntesis; cada cambio lleva «brecha 0X» en el texto: el costo del conflicto (brecha 03), el rasero común de la matriz de causas y del balance interno/externo (brecha 04), la atribución de los choques fuera de 1986-2011 y El Niño por episodio (brecha 05), la ejecución territorial y nacional, la rigidez y la fuga (brecha 06), la confianza y el cumplimiento (brecha 07), el ahorro de bonanzas (brecha 08) y la distribución (brechas 01 y 02). Las fichas de plan y de tema no se tocaron: las correcciones que les tocan están listadas en `investigacion/README.md`.
- **Tres reglas de la arquitectura que mandan** (`docs/ARQUITECTURA-MOTOR.md`, §2.3 M10 y §2.7):
  1. Las causas son un **juicio ordinal** del analista. No se suman pesos ni se sacan porcentajes de atribución.
  2. Cada contrafactual lleva etiqueta: **«efecto»** si hay un estudio con efecto identificado; **«techo»** si su magnitud es la brecha entre dos casos.
  3. Los choques van en tres clases: **exógenos** (precios del café, el petróleo, el carbón y el oro; tasa de la Reserva Federal; actividad mundial; clima; sismos; COVID; empuje migratorio desde Venezuela), **semiendógenos** (EMBI y calificaciones; certificación, ayuda, extradición y preferencias de EE. UU.; comercio con Venezuela; coca; FMI y banca multilateral; crédito externo que se cierra por riesgo país) y **propios** (decisiones de política). Solo los exógenos cuentan como fuerza externa; los semiendógenos se tratan como canal de la política interna.
- **Citas.** `pnd/1978 §11` es la sección 11 de `investigacion/pnd/1978-plan-de-integracion-nacional.md`; `T13 P3` es la sección P3 de `investigacion/temas/T13-del-plan-a-la-obra.md`; D1 a D5 son las bases de `datos/`. Junto a cada cita va la fuente original tal como la nombra la ficha; la referencia completa y la URL están en la sección «Fuentes» de cada ficha. La lista de archivos está al final.
- **Dinero.** Pesos corrientes del año citado salvo que se diga «de 1987», «de 2002», etc.; «billón» = 10¹².
- **Neutralidad y personas.** Los gobiernos se nombran por periodo y por el nombre del plan, no por personas. No se acusa a nadie; los casos ilegales van solo con fallo o informe oficial. Las filas de 2022-2026 y 2026-2030 son del laboratorio local y no pasan a una capa pública sin la revisión que pide la decisión D11 de la arquitectura.

---

## 1. La respuesta corta

**La pregunta de Edwin:** por qué los planes, la plata pública que los respaldó y los funcionarios que la ejecutaron no lograron que funcionaran.

**El resultado de 55 años, en una línea.** El PIB por habitante se multiplicó por 2,9 (1,9 % al año entre 1970 y 2025) y la pobreza cayó mucho desde 2002; pero Colombia ocupaba el puesto 9 de 18 países latinoamericanos tanto en 1970 como en 2022, se rezagó frente a los que sí convergieron y su Gini no muestra tendencia desde 1992 (T08, Resumen 1; T11, Resumen 1 a 3). La excepción es 2025: el Gini bajó de 0,551 a 0,531 y explica ≈ 63 % de la caída de la pobreza de ese año (−3,8 puntos; descomposición lognormal de la brecha 01).

**1. No fallaron por una sola causa, y casi nunca por el mundo de afuera.** En el juicio ordinal de la sección 2, de los 14 planes con balance (1970-2022) en **8 predomina lo interno, en 5 la mezcla y en 1 (2006-2010) lo externo**. El conteo exacto depende de cómo se bajen los pesos de las causas sin nexo medido: con una misma regla para todos los planes, lo externo va de 0 a 2 planes y lo interno de 8 a 9 (brecha 04); que lo interno es mayoría se sostiene con todas las reglas. Los choques exógenos fueron grandes: explican del orden de la mitad del ciclo económico de 1986-2011, y tres cuartas partes en 2008-2009 (FAVAR del Banco de la República; T07 P2); en 2000-2014, los precios de las materias primas explican 43-47 % de la varianza del ingreso real (brecha 05). Pero explican el ciclo, no por qué el aparato promete más de lo que puede pagar y entregar. Dos veces el viento externo sopló sobre todo a favor (2002 y 2010) y tapó fallas propias. Y varios «choques externos» de las fichas (el cierre del crédito, el FMI, las calificadoras, la certificación de EE. UU., el comercio con Venezuela) dependían en parte de lo que hizo el país.

**2. Lo que se repite en 55 años es un sistema que promete sin amarrar.** Cinco eslabones se rompen plan tras plan (sección 3):

- **El plan no manda.** Hasta 1990 no fue ley: la Comisión del Plan creada en 1968 nunca se constituyó. Con la Constitución de 1991 lo es (el primero aprobado por ley fue el de 1994), pero la ley anual de presupuesto puede subir o bajar sus partidas (art. 341) y apartarse del plan no tiene consecuencia. Los planes de inversiones suman plata que el Gobierno no decide (SGP por fórmula, territorios, entre 17 % y 45 % de inversión privada), y ninguno tiene un consolidado oficial de ejecución.
- **La plata no llega, o llega atada.** La financiación aparece entre las causas mayores en 10 de los 14 planes: crédito externo, privatizaciones, un referendo o un aforo de ingresos que no se cumplieron. A eso se suma un gasto rígido (≈ 88 % del gasto del gobierno central desde 2019, frente a menos de 70 % en América Latina) que deja la inversión como la variable de ajuste.
- **Las bonanzas se gastan.** Las del café (1975-1977 y 1986), las del petróleo (2003-2014) y la de los ingresos de 2023 llegaron sin una regla de ahorro de tamaño suficiente. El ajuste vino después, y cayó sobre la inversión.
- **Se firma, pero no se entrega.** De cada peso apropiado para inversión de la Nación se comprometen 94 centavos y se obligan 77 dentro del año (2000-2024; 85 en 2007-2017 y 66 en 2000-2006, que son tramos de la misma serie; brecha 06). Una de cada tres obras tiene adiciones de valor o plazo. Las concesiones viales de 1993-2010 se renegociaron por 280 % de su costo inicial, y hay unas 1.800 obras inconclusas o críticas por unos $21 billones (corte de enero de 2024). Al territorio se le dieron funciones y regalías sin medir su capacidad (86 % de los municipios está en categoría 6). En el territorio también se firma: los municipios comprometen 80-93 % de lo apropiado para inversión (2009-2019 y 2023-2025), y en 2023-2025 obligan más que la Nación (0,82-0,86 frente a 0,57-0,71); lo que nadie mide es la entrega (brecha 06).
- **Lo que tiene perdedores concentrados se hunde o se diluye; lo que reparte pasa.** Las reformas tributaria, agraria, de transferencias y pensional llegaron tarde, a medias o se cayeron. Los gremios sectoriales obtuvieron algo en sus 6 casos documentados (muestra con sesgo de selección). El conflicto y las economías ilegales pesan en 11 de los 14 planes.

**3. Los funcionarios no son el cuello de botella por el sueldo, sino por cómo se nombran y cuánto duran.** Hay islas de excelencia (Banco de la República, Hacienda, DNP) y un resto débil: entre 22 % y 27 % de los empleos de carrera están en provisionalidad; 70 % de quienes entraron al sector público en 2017 lo hicieron por contrato de prestación de servicios; la gerencia pública es de libre nombramiento. Donde alcalde y gobernador son del mismo partido sube el desvío medido en un canal (estudiantes inexistentes). El «miedo a firmar» no está medido (sección 4).

**4. La gente se salta las reglas, sobre todo, porque cumplir es caro y la sanción es improbable.** Los aportes y prestaciones sobre la nómina pasaron de 36-44 % a 52-61 % del salario entre 1980 y 1996. De los homicidios dolosos que entraron al sistema penal en 2005-2011, solo 5 % terminó en condena; de los delitos contra la administración pública, 0,6 %. La confianza importa para cooperar; en Colombia hay una asociación pequeña entre la confianza institucional y la conducta (no con la moral declarada), y su signo cambia entre ciudades: no es un efecto (sección 7; brecha 07).

**5. Lo que sí funcionó tuvo dueño, regla, plata asegurada y datos.** Ejemplos: el Banco de la República autónomo (inflación de 22 % en 1970-1989 a 4 % en 2009-2019); el ajuste externo de 1983-1985, que se hizo sin reestructurar la deuda; Familias en Acción e Ingreso Solidario, con efectos medidos; la rebaja de aportes compensada de 2012; el FOREC; la vivienda gratuita. Falló lo que dependía de muchas entidades, de un territorio sin capacidad y de pagos en secuencia: el DRI, el PNR, el Fondo Adaptación, el PNIS (sección 8).

**6. Lo que no sabemos.** Cuánto se pierde por corrupción no está medido: hay pisos, no tasas. La jerarquía de causas es juicio. Casi todos los contrafactuales disponibles son **techos**, no **efectos**. Ni siquiera el costo del conflicto tiene un ancla identificada: lo que respalda la evidencia de plantas manufactureras es del orden de 0 a 1-2 % del producto, frente a techos de +8 a +41 % del PIB por habitante (brecha 03). El valor de la institucionalidad está bien medido entre países y para la capacidad municipal, pero las elasticidades entre países sobrepredicen lo que cambia dentro de Colombia en 25 años (sección 9).

*Las cifras de esta página llevan su ficha, su sección y su fuente original en las secciones 2 a 9.*

---

## 2. Matriz de causas por plan y balance interno/externo

> **Esto es un juicio, no una medición.** Cada peso (0-5) lo asignó el autor de la ficha de cada plan en su sección 11, y en varios casos lo corrigió el verificador. Los autores son distintos y no compartieron una escala calibrada: la matriz sirve para ver qué se repite, no para sumar ni para repartir porcentajes de culpa. La brecha 04 midió cuánto se aleja de un rasero común (sección 2.1 bis).

### 2.1 Pesos por plan (0 = la ficha no la lista como causa; no significa que no influyera)

Claves de la taxonomía común (`investigacion/ENCARGO.md`): **Dis** diseño · **Fin** financiación · **Eje** ejecución · **Coo** coordinación · **Ins** institucional y legal · **Pol** político y gobernabilidad · **Inc** incumplimiento de reglas · **Con** conflicto e ilegalidad · **Cho** choque externo (en la ficha; mezcla exógenos y semiendógenos) · **Gru** grupo de presión. «+» = el choque jugó a favor; «±» = signo mixto.

| Plan (ficha) | Dis | Fin | Eje | Coo | Ins | Pol | Inc | Con | Cho | Gru | Causa dominante (peso mayor) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1970-74 · Las Cuatro Estrategias (`pnd/1970 §11`) | 4 | 3 | 3 | 2 | 3 | **5** | 2 | 1 | 3 | 3 | Político: reformas redistributivas sin votos en el Congreso |
| 1974-78 · Para Cerrar la Brecha (`pnd/1974 §11`) | 3 | **5** | 0¹ | 4 | 3 | 3 | 3 | 0 | 4 | 3 | Financiación: prioridad a estabilizar sobre el gasto social |
| 1978-82 · Integración Nacional (`pnd/1978 §11`) | 4 | **5** | 3 | 3 | 4 | 3 | 2 | 3 | **5** | 0² | Empate: financiación con crédito externo y choque de 1980-82 |
| 1982-86 · Cambio con Equidad (`pnd/1982 §11`) | 4 | 4 | 3 | 3 | 4 | 3 | 3 | 3 | **5** | 3 | Choque externo (que la ficha mezcla con el atraso cambiario heredado) |
| 1986-90 · Economía Social (`pnd/1986 §11`) | 3 | **5** | 4 | 4 | 3 | 4 | 2 | 4 | 3 | 3 | Financiación: plan social sin recaudo propio |
| 1990-94 · Revolución Pacífica (`pnd/1990 §11`) | 3 | 3 | 3 | 0 | 3 | 3 | 2 | 2 | 2 | 2 | Empate en 3 (rigidez por transferencias, ejecución, diseño, gobernabilidad y financiación) |
| 1994-98 · El Salto Social (`pnd/1994 §11`) | 4 | **5** | 3 | 4 | 4 | 3 | 2 | 3 | 3 | 2 | Financiación: ingresos que crecieron menos que un gasto por mandato |
| 1998-02 · Construir la Paz (`pnd/1998 §11`) | 4 | 4 | 0 | 3 | 3 | 3 | 3 | 3 | **5** | 3 | Choque macrofinanciero y terremoto («externo en lo principal, con componente interno») |
| 2002-06 · Estado Comunitario (`pnd/2002 §11`) | 3 | 4 | 4 | 3 | 4 | 4 | 4 | **5** | 5+ | 3 | Conflicto (logro y costo a la vez); el choque externo jugó a favor |
| 2006-10 · Desarrollo para Todos (`pnd/2006 §11`) | 3 | 3 | 2 | 3 | 3 | 2 | 3 | 3 | **5** | 3 | Choque externo: crisis financiera global de 2008-09 |
| 2010-14 · Prosperidad para Todos (`pnd/2010 §11`) | 3 | 2 | 4 | 4 | 3 | 3 | 3 | 3 | 5± | 3³ | Choque de signo mixto; entre las fallas, ejecución y coordinación (4) |
| 2014-18 · Nuevo País (`pnd/2014 §11`) | 4 | 4 | 4 | 3 | 3 | 3 | 3 | 3 | **5** | 2 | Choque externo: caída del petróleo de 2014-16 |
| 2018-22 · Pacto por la Equidad (`pnd/2018 §11`) | 4 | 4 | 3 | 3 | 3 | 4 | 2 | 3 | **5** | 3 | Choque externo: COVID-19 (con metas que ya se alejaban en 2019) |
| 2022-26 · Potencia Mundial de la Vida (`pnd/2022 §11`) | 3 | **5** | 4 | 3 | 4 | **5** | 3 | 4 | 3± | 2³ | Empate: reformas sin votos y financiación sobreestimada |
| *2026-30 · en preparación (`pnd/2026 §11`)* | *4* | ***5*** | *3* | *4* | *3* | *4* | *3* | *4* | *4* | *3*³ | *Prospectivo: restricción fiscal y rigidez* |
| **Planes con peso 4 o 5 (de 14, sin 2026)** | 7 | 10 | 5 | 4 | 5 | 5 | 1 | 3 | 9 (2 a favor o mixtos) | 0 | — |
| **Planes con peso 3 o más (de 14)** | 14 | 13 | 11 | 12 | 14 | 13 | 8 | 11 | 13 | 9 | — |

Notas. ¹ En 1974 la ejecución va dentro de la causa de coordinación («coordinación y capacidad de ejecución» del DRI y el PAN). ² En 1978 el verificador refutó la causa «los acreedores fijaron la mezcla del programa» y la reclasificó como financiación de origen externo (peso 2); también refutó la fila de la ANDI. ³ En 2010 y 2026 las fichas marcan como «externo» a grupos internos (paros, gremios, sindicatos, gobernadores); aquí se leen como internos, como manda T07 P5. En 2022 la fila mezcla actores internos y la presión de EE. UU. Cuando una ficha lista dos causas del mismo tipo, la matriz toma el peso mayor. Las dos filas de conteo al pie de la tabla cuentan juicios; no son pesos sumados.

**Lo que dice la matriz (lectura, no medición).**

- **Diseño y marco institucional aparecen siempre** (peso 3 o más en los 14 planes); la **financiación**, en 13, y entre las mayores en 10. Es la causa interna más repetida.
- **El choque externo tiene peso 4-5 en 9 planes**, pero en 2002 jugó a favor y en 2010 tuvo signo mixto, y en varios mezcla componentes semiendógenos (sección 2.2).
- **La ejecución y la coordinación pesan más desde 1986**, y sobre todo desde 2002. Es en parte un efecto de los datos: antes de 2000 no hay series de ejecución (T13 P3), así que los planes viejos pudieron fallar igual sin que su ficha lo pudiera medir.
- **Con el rasero común de la brecha 04** (sección 2.1 bis), la ejecución pesa 3 o más en 12 planes (no 11) y el conflicto pesa 4-5 en 1986 y 1998 (no en 1986, 2002 y 2022): los conteos casi no cambian; cambia qué plan está en cada fila.
- **El incumplimiento de reglas casi nunca llega a 4** y **los grupos de presión nunca**: no porque no pesen, sino porque las fichas no tienen cómo medirlos (no hay registro de cabildeo, T07; la fuga no está medida, T03 y T13).

### 2.1 bis Con un rasero común (brecha 04)

**Qué mezcla cada peso.** Tres cosas bajo un número: cuánto había del factor en la ventana del plan (**exposición**, E), cuánta evidencia hay de que afectó una meta incumplida de *ese* plan (**nexo**, N) y hacia dónde empujó (**signo**, S). Los verificadores bajaron 13 pesos en 5 planes (1970, 1990, 1994, 1998 y 2006) y ninguno en los otros diez; con el mismo veredicto, «no verificable», el peso bajó en 4 casos y se mantuvo en 8. Con datos comunes (D3 y T13), el acuerdo entre el peso de la ficha y la exposición es bajo: alfa de Krippendorff ordinal de 0,58 en conflicto (14 planes; 0,23 de 1986 en adelante) y −0,19 en ejecución (7 planes); ninguna variante llega a 0,667.

**Regla propuesta** (brecha 04 §2): peso común = el menor entre E (quintil de la ventana en toda la serie, de 1 a 5) y el tope del nexo (N3, efecto identificado o atribución cuantificada: sin tope; N2, estimación observacional o informe oficial con cifras: 4; N1, hechos verificados con nexo no medido: 3; N0: 2). Además, distinguir **0** (se evaluó y no pesó) de **sd** (no se evaluó o no hay dato común). Es juicio con regla escrita, no medición, y no pasó por la doble codificación ciega que la brecha deja como protocolo.

| Plan · causa | Ficha | E | N | Peso común | Por qué |
| --- | --- | --- | --- | --- | --- |
| 1974 · conflicto | 0 | 1 | 1 | **1** | homicidios de 20,2 por 100.000 en la ventana, el quintil más bajo |
| 1974 · ejecución | 0 | sd | — | **sd** | sin dato común antes de 2000; la ficha la incluye en coordinación |
| 1990 · coordinación | 0 | — | 1 | **2** (2-3) | pugna entre ministerios por el ritmo de la apertura; racionamiento eléctrico; Ley 60 sin capacidad medida |
| 1990 · conflicto | 2 | 3 | 0 | **2** (2-3) | máximo de homicidios (82,3 por 100.000), pero la meta de crecimiento se cumplió (5,07 % frente a 4,57 %) |
| 1998 · conflicto | 3 | 5 | 2 | **4** (3-4) | 1999-2002 tiene el máximo de secuestro (3.828 víctimas por año) y de desplazamiento (612.018 personas); ≈ 1 punto de crecimiento por año (Vargas 2003, vía T12) es 35 % de la brecha de crecimiento del plan |
| 1998 · ejecución | 0 | 5 | 2 | **3** (3-4) | obligado 65,1 % y 14,2 % sin comprometer en 2000-2002, el peor de siete periodos; parte es recorte de caja (financiación) |
| 2002 · conflicto | 5 | 4 | 1 | **3** (3-4), signo «+» | en 2003-2006 cayeron los cuatro indicadores; el costo en fallos y autos está documentado, su efecto sobre las metas no |
| 2022 · conflicto | 4 | 3 | 1 | **3** | homicidios y secuestro en el 2.º quintil, desplazamiento en el 4.º y coca en el 5.º; nexo «no verificable» |

**2006.** La segunda lectura del Borrador 728 del Banco de la República confirma el 74,2 % externo de 2008-2009 y un factor doméstico de 25,8 %; la tasa de política subió de 6,0 % (enero de 2006) a 10,0 % (julio de 2008) y el primer recorte fue el 22-dic-2008. A 1998 se le revisó la parte propia de su choque (la defensa de la banda) y a 2006 no: esa es la asimetría que la regla común corrige. Las bajas de diseño, financiación y político de 2006 no tienen un dato común que las sostenga.

**Ficha de 1998, completada con datos del repositorio** (hechos, no causalidad): muertos en choques AUC-FARC de 46 (1997) a 816 (2002); ELN de 4.000-5.000 hombres (1998) a 3.500 (2001); coca de 101.800 a 163.300 ha (1998-2000); secuestro +38 % y desplazamiento ×3,0 hasta los máximos de 2002; sindicalistas asesinados con pico de 114 en 2001; FECODE perdió el Acto Legislativo 01 de 2001. Sin dato: sindicatos del ISS y caficultores.

### 2.2 Balance interno/externo por plan

**Criterio (fijado aquí, aplicado igual a todos).** «Predomina lo externo» exige que un choque **exógeno y adverso** tenga más peso que toda causa interna y que la evidencia de la ficha le atribuya el grueso de la brecha. «Mixto» cubre el empate, el caso en que causas internas de peso 4 explican partes distintas de la brecha, o una atribución en disputa. «Predomina lo interno» cubre los planes cuyas causas mayores son internas o cuyo choque externo fue de peso 3 o menos o a favor. Los semiendógenos se leen como canal de la política interna.

| Plan | Choques exógenos (cuentan como externos) | Semiendógenos (canal de la política interna) | Balance | Razonamiento |
| --- | --- | --- | --- | --- |
| 1970-74 | Alza del café de 1973-74 (+27 % nominal; casi 0 real frente a 1970), primer choque petrolero, inflación de EE. UU. | Acceso al crédito externo | **Predomina lo interno** | Pesan más el bloqueo de las reformas en el Congreso (5) y un plan sin cuantificar (4). La inflación subió con una base monetaria que creció 33,4 % en 1973 sin esterilizar; que el canal fueran las divisas del café no está verificado, y esterilizar o no es una decisión propia (`pnd/1970 §11` y Verificación C4; Junguito y Rincón 2004). |
| 1974-78 | Bonanza cafetera de 1975-77 (arábica ×3,6), recesión mundial de 1974-75, fin de la bonanza en 1978 | Divisas de la marihuana y la cocaína | **Predomina lo interno** | La bonanza fue ingreso, no pérdida; lo que pesó fue su manejo: 11 % para el Gobierno, ajuste «vía reservas y no vía tipo de cambio» (T07 P1.2 lo clasifica como decisión propia) y prioridad a estabilizar sobre lo social (financiación 5). |
| 1978-82 | Caída del café en 1980-82, tasa de la Reserva Federal de 11,2 % a 16,4 % (1979-81), recesión mundial, segundo choque petrolero | Cierre del crédito tras la moratoria mexicana (agosto de 1982, al final del periodo); economía ilegal | **Mixto** | Choque grande (5) frente a un plan financiado con crédito externo y utilidades cambiarias, con un recaudo que caía (5). T07 resume: «exógeno el choque; propia la vulnerabilidad». Las lecturas están en disputa (`pnd/1978 §11`: Ramírez y Saldarriaga frente a Clavijo y Fedesarrollo). Para 1970-1985 no hay atribución cuantitativa abierta (Edwards 1984, Kamas 1986 y Ocampo 1989 quedaron sin leer): sigue siendo juicio (brecha 05). |
| 1982-86 | Recesión mundial y tasas altas; caída del café y de los términos de intercambio; devaluación venezolana | Cierre del crédito voluntario; condicionalidad de acreedores, FMI, Banco Mundial y EE. UU. | **Mixto** | Al pasar el crédito y la condicionalidad a canal interno, lo exógeno sigue siendo grande pero no domina. Pesan el diagnóstico de demanda y vivienda (diseño 4), la financiación (4), las reglas (4) y el atraso cambiario heredado (propio). Colombia creció 0,9 % y 1,6 % en 1982-83, frente a −0,1 % y −2,5 % en América Latina (T07 P1.2). Para 1970-1985 no hay atribución cuantitativa abierta (Edwards 1984, Kamas 1986 y Ocampo 1989 quedaron sin leer): sigue siendo juicio (brecha 05). |
| 1986-90 | Bonanza de 1986 (a favor), ruptura del pacto de cuotas del café en 1989 (−36 %), caída del crudo en 1986 | Crédito privado cerrado; presión de EE. UU. contra el narcotráfico | **Predomina lo interno** | Financiación (5) y ejecución, coordinación, conflicto y gobernabilidad (4). El golpe cafetero (3) se amortiguó con el patrimonio del Fondo Nacional del Café: los reintegros cayeron solo 4,3 % (`pnd/1986 §11`; Lanzetta). |
| 1990-94 | Crudo por debajo del supuesto del plan; sequía de El Niño de 1992 | Entrada de capitales y revaluación | **Predomina lo interno** | El plan cumplió la meta de crecimiento; sus brechas (inversión, inflación, composición del gasto) son internas y de peso 3. La ficha codifica el racionamiento eléctrico como falla de planeación del sector, no como choque (`pnd/1990 §11`). |
| 1994-98 | Crisis de Asia y Rusia (1997-98); café y crudo a la baja en 1998 | Descertificación de EE. UU.; entrada de capitales | **Predomina lo interno** | Financiación (5), rigidez y descoordinación fiscal-monetaria (4). El DNP de diciembre de 1998 pone el desequilibrio interno antes que el choque (3) (`pnd/1994 §11`; CONPES 3020). |
| 1998-02 | Café −67 % (1997-2001), crudo −32 % (1998), contagio y reversión de flujos (en su mayor parte), terremoto del Eje Cafetero (daño de ≈ 2,2 % del PIB; reconstrucción del FOREC por ≈ 0,9 %) | Acuerdo con el FMI; Plan Colombia | **Mixto (en disputa)** | La ficha da 5 al choque, pero el FAVAR del Banco de la República atribuye a lo externo 30,4 % de la actividad de 1998-2000, y el residuo de 1999 frente al ciclo mundial es de −8,3 puntos (T07 P2; Echavarría y otros 2012). La carta del Gobierno al FMI dice «principalmente» externo y a la vez lista factores internos. Financiación y diseño, 4. Con la misma regla, el FAVAR da 16 % si solo se cuentan los choques que restaron, y la estimación anual de la brecha 05 deja casi toda la caída de 1999-2002 (−3,3 puntos frente a la media de 1972-2025) en el residuo; si el peso del choque sigue al FAVAR (2-3) y el conflicto y la ejecución suben a 4 y 3-4 (sección 2.1 bis), el balance pasa a «interno» (brecha 04, regla D). |
| 2002-06 | Crudo de USD 26 a 56 por barril; auge de los socios (a favor) | ATPDEA, Plan Colombia, FMI | **Predomina lo interno** | El viento externo fue a favor (5+). Lo que falló (obras, déficit del GNC, referendo, reglas, captura) es interno y tiene pesos de 4 a 5 (`pnd/2002 §11`). |
| 2006-10 | Crisis financiera global de 2008-09; términos de intercambio a favor en 2006-08 | Ruptura comercial con Venezuela (3); TLC y ATPDEA (2) | **Predomina lo externo** | La brecha de crecimiento (5,6 de 6,1 puntos bajo la meta) cae en 2008-09, cuando el FAVAR atribuye 74,2 % a lo externo. Todas las causas internas quedaron en 3 o menos tras la verificación. Salvedad: las metas de distribución y seguridad (Gini, homicidios) no dependen del choque (`pnd/2006 §11`; T07 P2). La relectura del Borrador 728 confirma el 74,2 % externo y un factor doméstico de 25,8 %; la tasa de política subió de 6,0 % a 10,0 % entre enero de 2006 y julio de 2008, antes de la ventana de crisis, y esa parte propia no se evaluó. Si no se bajan los pesos internos por «nexo no medido», 2006 pasa a «mixto» (brecha 04, regla B). |
| 2010-14 | Bonanza del crudo de 2011-13 (a favor), ola invernal de 2010-11, desaceleración global de 2012 | Entrada de capitales, grado de inversión, Venezuela | **Predomina lo interno** | Lo macro y lo social salieron bien con viento a favor; lo que falló (obras físicas, territorio) es ejecución y coordinación (4) (`pnd/2010 §11`). |
| 2014-18 | Caída del petróleo (−59 % en 2013-16; términos de intercambio −40,6 %); El Niño de 2015-16; migración venezolana | Cierre de la frontera con Venezuela | **Mixto** | Choque exógeno puro y grande (5), con una pérdida de ingresos del GNC de 2,2 % a 3 % del PIB. Pero el plan mantuvo 4,6 % de crecimiento con la caída del crudo ya a la vista y se financió en 63 % con fuentes ajenas al presupuesto central (diseño 4); el ajuste procíclico y la ejecución de las 4G (4) son internos (`pnd/2014 §11`). Cota de la brecha 05: el pronóstico condicional del FMI de febrero de 2014 (Gruss) anticipaba 1,55-1,75 puntos de desaceleración frente a 1,74 observados (ex ante, exportador promedio de la región); El Niño de 2015-16 pesa 0,9 puntos en el plan, no 2,3, contado por episodio. Queda en la frontera de «predomina lo externo», sin bastar para cambiarlo; con un tope de nexo para todos, podría pasar a «externo» (brecha 04, regla C). |
| 2018-22 | COVID-19; inflación mundial y crudo de 2021-22; migración | Pérdida del grado de inversión (2021) | **Mixto** | COVID (5), pero en 2019, antes de la pandemia, el desempleo (9,4 % a 10,3 %), la pobreza (34,7 % a 35,7 %) y el Gini (0,517 a 0,526) ya se alejaban de las metas. Inestabilidad política, plan indicativo y financiación, 4 (`pnd/2018 §11`). El PIB de 2019-2022 creció 3,53 % al año, cerca de la media de 1972-2025: el «mixto» depende de pobreza, desempleo y desigualdad, no del crecimiento (brecha 05). |
| 2022-26 | Crudo de 2022-23 (a favor); inflación y tasas mundiales | Calificadoras; presión de EE. UU. | **Predomina lo interno** | Gobernabilidad y financiación (5); el choque externo (3) tuvo signo mixto (`pnd/2022 §11`). El Niño de 2023-24 pesa 0,6 puntos contado por episodio, no 2,1; el de 2026 corresponde al plan siguiente (brecha 05). La caída de la pobreza de 2025 fue ≈ 63 % distributiva (brecha 01). |
| 2026-30 | Sismo de Chocó (daños y pérdidas ≈ 2,3 % del PIB, PNUD vía prensa); El Niño | — | **No aplica (en preparación)** | La restricción de partida es interna: 93,7 % del PGN es inflexible y el déficit total previsto es 7,2 % del PIB (financiación 5). A eso se suma un choque exógeno (4) (`pnd/2026 §11`). |

**Conteo (1970-2022):** predomina lo interno en 8 planes (1970, 1974, 1986, 1990, 1994, 2002, 2010, 2022); mixto en 5 (1978, 1982, 1998, 2014, 2018); predomina lo externo en 1 (2006).

**El conteo depende de la regla de tope (brecha 04 §6).**

| Regla aplicada a los 14 planes | 1998 | 2006 | Otros | Interno / mixto / externo |
| --- | --- | --- | --- | --- |
| A. Como está (los verificadores de 5 planes bajaron pesos) | mixto | externo | — | 8 / 5 / 1 |
| B. Sin bajar por «nexo no medido» | mixto | mixto | — | 8 / 6 / 0 |
| C. Tope por nexo para todos (lo interno sin nexo medido, tope 3; el choque observacional, tope 4) | mixto | externo | 2014 podría pasar a externo | 8 / 4 / 2 (8 / 5 / 1 si 2014 no pasa) |
| D. Datos comunes (rúbrica de 2.1 bis y FAVAR) | interno | externo | — | 9 / 4 / 1 |

«2006 es el único plan externo» es un resultado de la regla A, no un hallazgo estable. Lo que sí se sostiene con las cuatro reglas: lo interno es mayoría (8 o 9 de 14).

**Sensibilidad del juicio.** Con los pesos brutos de las fichas (choques semiendógenos contados como externos y choques a favor contados como causa), el choque externo sería el peso mayor, sin empate, en 6 planes (1982, 1998, 2006, 2010, 2014, 2018) y empataría en 2 (1978, 2002). Tres correcciones mueven el resultado: (a) un choque a favor no explica una falla (2002, 2010); (b) el crédito que se cierra, el FMI y las calificadoras son canal interno (1982 y, en parte, 1998); (c) cuando causas internas de peso 4 explican partes distintas de la brecha, o la brecha ya existía antes del choque, el balance es mixto (2014, 2018). La arquitectura advierte el riesgo contrario: tratar los semiendógenos como exógenos «exculpa» siempre a quien gobierna (ARQUITECTURA §2.7). Mover el criterio dentro de lo razonable (por ejemplo, aceptar la lectura del Gobierno sobre 1999 o contar como externo el cierre del crédito de 1982) llevaría lo externo a 2 o 3 planes de 14; solo con los pesos brutos llegaría a 6. **En todas las variantes, lo interno predomina o empata en la mayoría de los planes (8 de 14 incluso con los pesos brutos).**

---

## 3. Los patrones que se repiten en 55 años

Cada patrón lleva los planes donde aparece, la evidencia (con ficha, sección y fuente original) y, en una línea, el mecanismo del modelo que lo recoge.

### P1. El plan no manda sobre el presupuesto

**Dónde:** los 14 planes. Entre 1970 y 1990, por falta de ley; desde 1994, por diseño. Es más agudo en 1978, 1998, 2014, 2018 y 2022.

- 1970-1990: la Comisión del Plan de la reforma de 1968 nunca se constituyó, y en casi veinte años ningún plan pasó por el Congreso (`pnd/1970 §1`; T01 P1; Caballero Argáez 1986).
- 1978: el Congreso aprobó $23.285 millones de inversión del GNC para 1979 y las adiciones la llevaron a $49.901 millones (pesos corrientes de 1979), es decir, 114 % más de lo aprobado (`pnd/1978` Verificación, fila 6; DNP, *Plan de Integración Nacional*, parte II).
- 1982: la política económica real la dictaron los programas macro de 1983, 1985 y 1986, no el plan (`pnd/1982 §1`; Ocampo y Lora; Perry 1984).
- 1998: la Corte tumbó la ley del plan (C-557/00) y el decreto que la reemplazó (C-1403/00); el plan sobrevivió como guía de seguimiento (`pnd/1998 §1`; CONPES 3100).
- 2002-2022: ningún plan de inversiones tiene consolidado oficial de ejecución. El PPI mezcla el SGP por fórmula (46 % en 2003-2006), la inversión privada (entre 17 % y 45 %) y presupuestos sectoriales completos que, en palabras del DNP en 2018, «no es dinero adicional ni una apropiación» (T13 P2; T01 P2; leyes del plan).
- La norma: el art. 341 de la Constitución permite que las leyes anuales «aumenten o disminuyan las partidas» del plan, y el art. 346 pide que el presupuesto «corresponda» al plan sin prever una consecuencia si no lo hace (T01 P2; T13 P1).
- *Para el modelo:* amarre plan-presupuesto en M3 y `estabilidadReglas`.

### P2. La financiación descansa en supuestos que no se cumplen

**Dónde:** peso 4-5 en 10 de 14 planes (1974, 1978, 1982, 1986, 1994, 1998, 2002, 2014, 2018, 2022) y en el de 2026.

- 1970: la carga tributaria del GNC cayó de 9,0 % (1971) a 7,4 % del PIB (1974) (`pnd/1970 §1`; Junguito y Rincón 2004).
- 1974: escrito en pesos corrientes, el plan llevaba los ingresos del GNC de 10,1 % a 7,2 % del PIB y la inversión de 2,75 % a 2,14 % (`pnd/1974 §11`, causa 5; DNP, Cuadro 1 del plan).
- 1978: un programa de USD 13.966 millones corrientes, 42,5 % con crédito externo y sin recaudo nuevo; el déficit del SPNF pasó de 1,1 % a 6,8 % del PIB y el servicio de la deuda externa, de 12,1 % a 30,5 % de las exportaciones (`pnd/1978 §1 y §11`; Wiesner 1979; Berry, Thoumi y Zerda; Banco Mundial).
- 1986: 35 % del plan de pobreza ($739 mil millones de 1987) dependía de «arbitrar recursos», y la inversión pública real cayó 19 % entre 1986 y 1990 (`pnd/1986 §11`; Sarmiento 1988; Junguito y Rincón).
- 1994: el plan supuso una reforma tributaria de 1,4 % del PIB y privatizaciones de 0,7 % por año; entre 1990 y 1996 los ingresos corrientes subieron 2 puntos del PIB y el gasto, 5,5 (`pnd/1994 §11`; Junguito y Rincón).
- 1998: 73 % de la inversión propia del gobierno central del plan dependía de deuda; en 1999 se pagó 48 % de la apropiación de inversión (`pnd/1998 §11`; Decreto 955/2000; CONPES 3100).
- 2002: la senda fiscal dependía de un referendo que no superó el umbral (pasó 1 de 15 preguntas); el GNC cerró 2005 con un déficit de 4,9 % del PIB frente a 3,4 % planeado (`pnd/2002 §11`).
- 2014: 63,3 % del plan se financiaba con fuentes que el presupuesto nacional central no decide (`pnd/2014 §1`).
- 2022: desde 2022 el recaudo efectivo quedó en promedio 0,6 % del PIB por debajo del aforo; entre 2000 y 2019 había quedado 0,2 % por encima (`pnd/2022 §11`; T01 P5; CARF 2026).
- El PGN se ha presentado con ingresos sujetos a una ley de financiamiento (0,8 % del PIB en promedio en 2012-2024; el proyecto de 2027 es el tercero seguido) (T03, Resumen 10; CARF).
- *Para el modelo:* `P.targetRevenue`, `financiacion` y la brecha entre aforo y recaudo.

### P3. Bonanzas sin regla de ahorro, y ajuste después

**Dónde:** 1974, 1978, 1986, 2002, 2006, 2010, 2014 (la reversión), 2018 (combustibles) y 2022. En 1970 el alza del café fue pequeña en términos reales; lo que pesó fue no esterilizar la expansión monetaria.

- 1975-77: la bonanza cafetera fue de unos USD 1.200 millones de 1975; 89 % quedó en el sector cafetero y 11 % en el Gobierno; la base monetaria creció 40,5 % y 49,4 % en 1976 y 1977 (`pnd/1974 §11`; T07 P1.2; Jaramillo 1979).
- 1976-82: la bonanza se gastó como ingreso permanente y el plan de 1978 quedó expuesto al cierre del crédito (`pnd/1978`, lecciones).
- 1986-91: un tercio del excedente cafetero de 1986 fue al Tesoro; tras la ruptura del pacto de cuotas, el Fondo Nacional del Café gastó cerca de $110.000 millones corrientes de su patrimonio (`pnd/1986 §11`; T07 P5.1).
- 2003-2006: el Fondo de Ahorro y Estabilización Petrolera, que ya existía, recibió entre 0,0 % y 0,3 % del PIB al año, mientras los subsidios a los combustibles costaban entre 1,2 % y 1,8 % (`pnd/2002`, Verificación C1; FMI). Eso es ≈ 25-33 % del aumento del excedente de Ecopetrol sobre 2003; el fondo existe desde 1995 (brecha 08). En la bonanza de 2000-2009 el gasto fue algo procíclico: correlación de los ciclos del gasto y del PIB de +0,17 (Frankel, Végh y Vuletin 2013, vía brecha 08).
- 2006-2010: la evidencia es mixta. La deuda neta del SPNF bajó de 31,0 % a 24,9 % del PIB (2006-2008), pero el gasto del GNC subió 23 % en el mismo lapso (`pnd/2006 §11`, causa 3).
- 2010-2014: la renta petrolera del GNC llegó a 6,9 % del PIB en 2011; la regla fiscal de 2011 frenó el gasto, pero no obligó a ahorrar el exceso, y lo ahorrado no tiene cifra (`pnd/2010`, lecciones; T07 P1.2).
- 2014-2016: el crudo cayó 59 % y el ajuste fue procíclico (`pnd/2014 §11`; MFMP 2019).
- 2023: los ingresos tributarios superaron en cerca de 2,3 puntos del PIB los de 2022; que se trataran como permanentes es una interpretación no verificada de la ficha (`pnd/2022 §11`).
- Ninguno de estos ahorros tiene un estudio con efecto identificado: los contrafactuales de ahorro de bonanza de las fichas son **techos**. Y ahorrar en el auge no es gratis: el multiplicador del gasto en Colombia es ≈ 1 en expansión y mayor que 1 en contracción (Restrepo-Ángel, Rincón-Castro y Ospina-Tejeiro 2020, solo resumen; brecha 08).
- *Para el modelo:* `ahorroBonanza`.

### P4. Gasto rígido que crece por mandato; la inversión paga el ajuste

**Dónde:** 1970, 1974, 1978, 1982, 1990, 1994, 1998, 2002, 2014, 2018, 2022 y 2026.

- 1970: el Senado aprobó el situado fiscal con más recursos de los propuestos (13-15 % de los ingresos ordinarios frente a 8,6-11,6 % en el proyecto) (`pnd/1970 §12`; Junguito y Rincón).
- 1981: las rentas de destinación específica cubrían cerca de la mitad de los impuestos nacionales (Misión Bird-Wiesner, vía T01 P1).
- 1990-1994: el gasto del GNC subió 3,4 puntos del PIB, y las transferencias explican unos 2,3 (`pnd/1990 §11`, cálculo de la ficha).
- 1990-1996: 2,2 de los 5,5 puntos que subió el gasto vienen de mandatos constitucionales (`pnd/1994 §11`; Comisión de Racionalización del Gasto, 1997).
- 1998-2002: las transferencias subieron 2,6 puntos del PIB y los intereses 1,4, mientras la inversión directa quedó plana (`pnd/1998`, lecciones; Confis).
- Hoy: entre 86,6 % y 90,7 % del gasto del GNC es inflexible (2019-2027); la inversión que no tiene vigencias futuras pesa 0,9 % del PIB (T03, Resumen 2; DT-CARF). La inversión es el gasto más procíclico: 92 % de probabilidad de ir en sincronía con el PIB (T13 P3; MFMP 2019).
- 2026: las Bases del plan calculan que 93,7 % del PGN es inflexible (`pnd/2026 §11`).
- Una sola definición (brecha 06): la del CARF, inflexibilidad del gasto total del GNC con intereses (90,6 % en 2024; 87,3-90,6 % en 2019-2025). Las cifras de 83 % a 94 % difieren por qué se cuenta como rígido (vigencias futuras, FEPC, bonos, deuda de entidades) y por la base (PGN o GNC), no por error. Un proxy del PTE (personal, transferencias e intereses sobre funcionamiento, intereses e inversión) da la forma de 2000-2025: máximo en 2003-2005 (≈ 78 %), mínimo en 2012-2013 (≈ 68 %) y repunte desde 2016; queda 13 puntos por debajo del CARF y no sirve para el nivel.
- *Para el modelo:* `rigidez` (`P.inflexibleSpending` debe pasar del 2,3 % fijo a una definición con componentes; T01 P3).

### P5. Se firma, pero no se entrega

**Dónde:** 1978, 1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018 y 2022.

- La serie del PGN (2000-2024) y los datos aislados de antes de 2000 están en la sección 4: 42,7 % de los gastos más reservas de inversión de 1979 quedó en reservas; en los ochenta se pagaban 49,4 centavos por peso apropiado; en 1996 los pagos fueron 48 % de lo apropiado y en 1999 también 48 % (`pnd/1978`, `pnd/1990`, `pnd/1994`, `pnd/1998`; T13 P3).
- Las metas físicas se quedan cortas incluso con la plata comprometida: pavimentación en 66 %, transporte masivo en 43 % y tierras en 36 % (2002-2006); 0 km de red férrea nueva y 48,6 % de la capacidad eléctrica nueva (2010-2014); 46,8 % de los kilómetros de las 4G (2014-2018); obligaciones de inversión de 57 % (2024) y 64 % (2025) frente a 76,8 % de promedio histórico (`pnd/2002`, `pnd/2010`, `pnd/2014`, `pnd/2022`).
- **Territorio (brecha 06).** Los municipios comprometen 80-90 % de lo apropiado para inversión en 2009-2019 (media 0,854; CHIP histórico de la Contraloría) y 89-93 % en 2023-2025 (CUIPO, que sí trae la apropiación). En obligación, el territorio ejecutó 0,82-0,86 en 2023-2025, más que la Nación (0,57-0,71): «la Nación ejecuta más que el territorio» vale en compromiso hasta 2017, no en obligación desde 2023. El compromiso sobre apropiación cae en el primer año de cada periodo local (−5,9 puntos en 2012; −2,4 en 2016) y toca máximos al final (2015 y 2019). El tramo «se firma» ya tiene evidencia territorial; el tramo «se entrega» sigue sin medida fuera del avance físico del SGR.
- **Conciliación de cifras (brecha 06).** El «85-90 %» de la Nación es obligación sobre apropiación de inversión del PGN en 2007-2017 (0,854); el 76,8 % es la media de 2000-2024, que arrastra 2000-2006 (0,656) y 2023-2025. El 55,6 % del SGR es una lectura de mitad de bienio (0,56 al cerrar el primer año; 0,78-0,84 al cerrar el bienio). No se contradicen: miden tramos o momentos distintos.
- *Para el modelo:* `ejecucion` nacional y territorial, con el acervo de obras inconclusas en M3.

### P6. Funciones y plata al territorio sin capacidad para usarlas

**Dónde:** 1974, 1982, 1986, 1994, 2006, 2010, 2014, 2018, 2022 y 2026.

- 1974-78: el DRI llegó a 18.833 beneficiarios directos frente a una meta de 83.000 (sin horizonte precisado), con ocho entidades sin unidad de objetivos (`pnd/1974 §11`; DNP; estudio de 89 veredas).
- 1986: la Ley 12 cedió IVA a los municipios sin reasignar funciones; 89 % de la inversión pública estaba en entes con autonomía; en 1988 el presupuesto básico del PNR incluyó 20 % de su cuota (`pnd/1982 §11`; `pnd/1986 §11`).
- 1986-1999: las transferencias territoriales pasaron de cerca de 1,7 % a 4,4 % del PIB (T14 P2, con empalme aproximado).
- 2012-2014: la evaluación de Fedesarrollo al SGR identificó como «cuello de botella central» no haber reconocido los distintos niveles de capacidad municipal; verificar los requisitos de un proyecto tomaba 29,8 días en promedio (T13 P7; DNP, *Balance de Resultados 2014*).
- Desde 2002, por diseño de los calendarios: el plan nacional corre cerca de 17 de sus 48 meses con el plan territorial del gobierno anterior; las fichas de 2014 y 2022 lo señalan como problema (T02, Resumen 4).
- 2018-2026: 19,4 % de las 33.007 iniciativas de los PDET figura en los planes territoriales; 86,3 % de los municipios está en categoría 6; 68,8 % está en riesgo fiscal según el índice de desempeño fiscal de 2024; el índice institucional (FURAG) del territorio va unos 23 puntos por debajo del nacional (T14, Resumen 4 y 10; T04, Resumen 7; DNP).
- *Para el modelo:* `capacidadTerritorial`, con la red de Acemoglu, García-Jimeno y Robinson (sección 9).

### P7. Lo que tiene perdedores concentrados se hunde o se diluye; lo que reparte pasa

**Dónde:** 1970, 1974, 1978, 1982, 1986, 1994, 2002, 2006, 2018 y 2022.

- 1970: de las 3 reformas con perdedores claros, la urbana y la tasa educativa no se aprobaron, y de la reforma a la renta de sociedades solo consta que esa administración «poco hizo»; las otras dos (impuesto presuntivo agrícola y reforma agraria) pasaron diluidas tras el Acuerdo de Chicoral; el situado fiscal se aprobó con más recursos de los pedidos (`pnd/1970 §12`; Junguito y Rincón; Morales Castro 2023).
- 1974: la reforma tributaria por emergencia subió el recaudo de 7,4 % a 8,7 % del PIB en 1975 y lo dejó en 8,0 % en 1977; entre los factores están la inflación sin indexación y la Ley 49 de 1975, que revirtió parte de la reforma (el peso de cada uno no está medido) (`pnd/1974 §11`).
- 1986: el Consejo de Estado suspendió el acuerdo de reforma institucional (abril de 1988) y el Congreso enterró la reforma constitucional (diciembre de 1989) (`pnd/1986 §11`).
- 2002: el referendo (congelamiento del gasto, supresión de contralorías territoriales) murió por quórum: 14 de 15 preguntas, todas con más de 80 % de votos a favor, no alcanzaron la cuarta parte del censo (`pnd/2002 §11`; T06, Resumen 10).
- 2018-2022: la Ley 1943 cayó por vicio de trámite (C-481/19); la reforma de 2021 se retiró en cinco días y volvió reducida (Ley 2155) (`pnd/2018 §11`; T06, Resumen 6).
- 2022-2026: la reforma de salud se archivó y las leyes de financiamiento no se aprobaron (`pnd/2022 §11`).
- En los casos codificados de grupos de presión, los gremios y empresas obtuvieron algo en 6 de 6; los sindicatos y paros generales, en 1 o 2 de 5 o 6 (T07 P5.4; n = 18-19, codificación del autor con sesgo de selección: sirve de ancla, no de probabilidad).
- 30 reformas tributarias entre 1973 y 2026, 24 de ellas desde 1990 (D5, `reformas_tributarias_1970_2026`; la cobertura anterior a 1992 es incompleta).
- *Para el modelo:* `gobernabilidad` (probabilidad de aprobar una reforma tributaria en la legislatura: 0,50-0,75, central 0,65; T06) y `presion` por actor.

### P8. El seguimiento mide gestión, no resultados

**Dónde:** 1994, 2002, 2006, 2014, 2018 y 2022.

- 2006-2010: el avance promedio de metas anuales fue de 90,2 %, 94,2 % y 90,8 % (2007-2009) mientras el crecimiento, la inversión, el empleo, el Gini y la pobreza quedaban por debajo de lo prometido (`pnd/2006 §1`).
- 2014-2018: 79,3 % de avance sobre 991 indicadores (`pnd/2014 §1`). 2018-2022: 80,3 % al 30-jun-2022, con la inversión en 21,0 % del PIB frente a una meta de 26,1 % (`pnd/2018 §1`).
- En SINERGIA, la parte de indicadores con avance de 100 % o más sube de 55,3 % (2002-06) a 67,6 % (2018-22); es autorreporte (T02, Resumen 3).
- El único consolidado de ejecución de un plan de inversiones, 87,3 % para 2003-2006, es un autoinforme del DNP sin moneda ni año base declarados (T13 P2).
- **Tres estadísticos que no se comparan (brecha 04).** En el mismo plan, la fracción de metas «cumplidas» de la ficha y el avance oficial difieren de 43 a 79 puntos: 2002-2006, 27 % frente a 91,6 % (autoinforme del DNP); 2006-2010, 15 % frente a 90-94 %; 2014-2018, 16 % frente a 79,3 % (SINERGIA, 991 indicadores); 2018-2022, 29 % frente a 80,3 %; 2022-2026, 30 % frente a 72,5 % (Contraloría, vía prensa, sin método comparable con los gobiernos anteriores). Son universos distintos. Las fichas tienen de 12 a 38 metas, con 7-37 % «cumplidas» y 4-69 % «sin dato»; solo 10 de 14 planes traen meta numérica de crecimiento, 7 de inflación, 7 de desempleo, 6 de pobreza y 5 de homicidios. La serie también decide: la meta de homicidios de 2010 (28) se cumple con la serie de la Policía (27,8) y no con la de D3 (28,7).
- *Para el modelo:* el patrón reservado 13 de la arquitectura (metas por plan) debe usar resultados, no avance de gestión, y como un panel por resultado (meta del documento del plan, logro en una sola serie, regla de brecha cerrada), no como una fracción por ficha (brecha 04).

### P9. Los choques llegan sobre vulnerabilidades propias

**Dónde:** 1978-82, 1982-86, 1998, 2014, 2018 y 2026.

- 1979-83: «exógeno el choque; propia la vulnerabilidad (atraso cambiario, déficit creciente)» (T07 P1.2).
- 1998-99: el PIB cayó 4,2 % mientras América Latina creció 0,5 %; el FAVAR atribuye a lo externo 30,4 % de la actividad de 1998-2000 (T07 P2; Echavarría y otros 2012). La atribución sigue en disputa.
- 2014-16: la caída del crudo llegó sin una bonanza ahorrada (pérdida de ingresos de 2,2 % a 2,6 % del PIB según la ficha y cerca de 3 % según el FMI) (`pnd/2014 §11`).
- 2019: antes del COVID ya se alejaban el desempleo, la pobreza y el Gini (`pnd/2018 §11`).
- 2026: un sismo de ≈ 2,3 % del PIB cae sobre un PGN inflexible en 93,7 % (`pnd/2026 §11`).
- Contraejemplo útil: en 2008-09 lo externo pesó 74,2 % del ciclo y aun así el PIB creció 1,1 % (T07, Resumen 3).
- *Para el modelo:* separación de factores solo con choques exógenos (M10) y prueba de estrés desde el estado fiscal de cada plan (M9).

### P10. Conflicto, economías ilegales y captura como telón de fondo

**Dónde:** peso 3 o más en 11 de 14 planes (todos menos 1970, 1974 y 1990).

- Homicidios: de 17-22 por 100.000 (1970) a un pico de 79-89 (1991), 70 (2002), 22,6 (2020) y 25-27 (2023-2025) (T12, Resumen 2; Policía, DANE, OMS y UNODC, con diferencias de 7 % a 14 % entre fuentes).
- Coca: 47.788 ha (2012) y 261.386 ha (2024) (T12, Resumen 4; UNODC-SIMCI).
- Captura: 88 sentencias contra aforados entre 2006 y 2022, de 12 partidos y 18 departamentos (T12, Resumen 7; Comisión de la Verdad).
- Precios y violencia: la caída del café de 1997-2003 subió entre 4 % y 9 % la violencia en el municipio cafetero medio; el alza del crudo de 1998-2005 subió los ataques paramilitares 13 % en los municipios productores y 27 % en los que tienen oleoducto (Dube y Vargas, borrador de 2008; T07 P6). **Efecto.**
- Costo: entre 0,3 y 2,0 puntos de crecimiento al año según el estudio, sin una identificación causal convincente (T08, Resumen 5; T12, Resumen 8). La brecha 03 lo confirma y lo acota: la regresión de la PTF sobre los homicidios es del documento de trabajo de Cárdenas de 2001 (series I(1) en niveles) y no está en la versión publicada de 2007; el mejor estudio de plantas (Rozo 2018) se corrigió en mayo de 2026 (elasticidad de −0,08 a −0,13, instrumento débil); lo identificado, llevado al agregado con una regla explícita, vale de 0 a 1-2 % del producto. Los contrafactuales de conflicto quedan como techos y el conflicto entra a la atribución como «sin ancla identificada».
- No hay estudio colombiano que mida cuánto baja la ejecución del gasto en territorios con control armado (T12, Resumen 12).
- *Para el modelo:* `conflicto` e `ilegal` en M4.

### P11. Reglas que cambian y normas que caen

**Dónde:** 1974, 1982, 1998, 2002, 2014, 2018 y 2022.

- Entre 37 y 42 de los 1.548 artículos de seis leyes del plan (2003-2023) se declararon inexequibles por unidad de materia, con 8 a 47 meses entre la ley y el fallo (T01 P4).
- Siete cambios de régimen de transferencias y regalías entre 1986 y 2024, cerca de 1,8 por década (T01 P6).
- Leyes y decretos tumbados por forma: la emergencia tributaria de 1982-83, la Ley 508 de 1999, el Decreto 955 de 2000 y la Ley 1943 de 2018 (`pnd/1982`, `pnd/1998`, `pnd/2018`).
- *Para el modelo:* `estabilidadReglas` (costo del capital) y riesgo de inexequibilidad por tipo de norma (M5).

---

## 4. Por dentro: dónde se rompe la cadena plan → presupuesto → contrato → obra

### 4.1 La cadena, eslabón por eslabón (T13, T03, T04)

| Eslabón | Regla y dueño | Lo medido | Dónde se rompe | Fuente |
| --- | --- | --- | --- | --- |
| 1. Plan → plan de inversiones | CP arts. 339-341; Ley 152/1994 (DNP) | PPI de $65,56 billones de 1998 (plan 1999-2002) a $1.154,8 billones de 2022 (plan 2023-2026); privados entre 17 % y 45 % | Es un menú indicativo: suma fuentes que el Gobierno no decide; no hay consolidado de ejecución | T13 P1-P2 (leyes del plan) |
| 2. Plan → presupuesto | CP arts. 341 y 346; Decreto 111/1996, art. 13 (MinHacienda, DNP) | Concordancia sin sanción; techos del Marco de Gasto de Mediano Plazo revisados de +6 % a +24 % (2013-2016) | La ley anual sube o baja partidas; los techos a tres años no son creíbles | T13 P1 y P3 (FMI 2018, CR 18/250, Tabla 11) |
| 3. Presupuesto → apropiación | Normas de rigidez (CP arts. 48, 351, 356-357, 359) | Entre 86,6 % y 90,7 % del gasto del GNC inflexible; recortes en años de elección presidencial de 0 % (2006) a 6,4 % (2002) del PGN sin deuda | La inversión es lo que se recorta | T03 P2 (DT-CARF); T13 P3 (PTE) |
| 4. Apropiación → compromiso | Decreto 111, arts. 76-77 | 93,9 % (promedio 2000-2024); 6,1 % nunca se compromete | Funciona: el contrato se firma | T13 P3 (PTE, MinHacienda) |
| 5. Compromiso → obligación | Decreto 111, arts. 78 y 89 | 76,8 % (2000-2024); 57,0 % en 2024 y 64,2 % en 2025; reservas por encima del tope legal de 15 % en 2001-2006 y en 2018-2024 (salvo 2020) | **Aquí está la brecha**: la entrega se atrasa | T13 P3 |
| 6. Obligación → pago | Programa anual de caja (PAC) | 68,6 %; el rezago de inversión se paga entre 91 % y 98 % al año siguiente en 23 de 25 cohortes | Sobre todo demora, no pérdida (excepciones: 2010, 80 %; 2023, 64 %) | T13 P3 |
| 7. Contrato | Ley 80/1993; Ley 1150/2007; Ley 1508/2012 | Licitación de obra: mediana de 45 días; un solo oferente en 18,2 %; contratación directa en 78 % de los procesos (2021) | Poca competencia; el proceso no es el cuello | T13 P4 (SECOP II; Banco Mundial 2022) |
| 8. Contrato → obra | ANI, IGAC, ANLA, Ministerio del Interior | 33,2 % de las obras firmadas en 2019-2024 con adición en valor o plazo y 44,2 % con suspensiones; concesiones viales de 1993-2010: renegociaciones de 280 % del costo inicial y 5,2 años de retraso por concesión; 4G: 44,8 % de los proyectos sin cierre financiero completo y predios rezagados en 76 % de los más avanzados | Predios, estructuración y cierres financieros; licencias y consulta previa sin medición | T13 P4-P5 (SECOP II; FMI 2018, ¶112; Contraloría, CGR-CDSI-012, 2020) |
| 9. Obra → bien público | Contraloría | 1.795 obras inconclusas o críticas por $21,1 billones corrientes (corte 22-ene-2024); 6,5 % de los proyectos de regalías de 2012-2019 (24 % del valor) siguen «en ejecución» | Acervo de capital público que no sirve | T13 P6 (Contraloría vía prensa; DNP) |
| 10. Liquidación | Ley 1150, art. 11 | Entre 39 % y 61 % de las obras vencidas hace un año o más no tiene fecha de liquidación | Cierre atrasado o registro incompleto (no se distingue) | T13 P4 |
| 11. Territorio, fondos por proyecto | Ley 1530/2012 y Ley 2056/2020; OCAD | 29,8 días de verificación; los proyectos nuevos de regalías caen 54 %, 21 % y 49 % en el primer año de cada periodo local (2016, 2020, 2024) | Capacidad para formular y ejecutar; ciclo político local | T13 P7 (Fedesarrollo para el DNP, 2014; datos.gov.co) |
| 12. Control | Ley 610/2000; Acto Legislativo 04/2019 | Hallazgos fiscales de contralorías territoriales: $0,03 a $0,38 billones corrientes al año (2018-2022); 1,4 % de las auditorías con hallazgo fiscal | Lento y de poca cobertura; el efecto sobre la conducta no está medido | T13 P8; T03 P4 (AGR, datos.gov.co) |

### 4.2 Qué pasa con cada $100 apropiados para inversión de la Nación (promedio 2000-2024)

Se comprometen $94 y $6 nunca se contratan. Dentro del año se obligan $77: la obligación es la entrega a satisfacción, aunque puede incluir anticipos. Se pagan $69. Lo comprometido y no obligado (unos $16,5) queda en reservas; con las cuentas por pagar de lo obligado y no pagado, el rezago que pasa al año siguiente suma $24,5, y casi todo se paga después (T13 P3 y P11, con datos del PTE de MinHacienda). La lectura del verificador de T13: **la inercia es más de calendario que de pérdida**. Pero pagar el rezago no prueba que la obra quede terminada ni que sirva. Por eso la obligación observada (0,77; rango 0,56-0,89) es una **cota superior** del bien público entregado, a la que habría que restarle las obras que quedan a mitad de camino, un flujo que nadie ha medido (T13, Resumen 11).

Antes de 2000 solo hay datos sueltos, no comparables con la serie: 42,7 % de los gastos más reservas de inversión de 1979 quedó en reservas; en los ochenta se pagaban 49,4 centavos por peso; el rezago de 1990 fue 1,1 % del PIB; en 1999 se pagó 48 % de lo apropiado (T13 P3, vía fichas). La brecha 06 los pone en línea con la serie del PTE: pagos sobre apropiación de inversión de ≈ 0,49 en los ochenta y 0,48 en 1999, frente a 0,548 en 2000, 0,601 en 2000-2006 y 0,712 en 2007-2017. Es una tendencia creciente con tres anclas: respalda, sin probar, que la ejecución de 1970-1999 fue más baja y no está medida. La serie está en papel (*Informe Financiero* de la Contraloría).

### 4.3 Los funcionarios (T04)

- **Planta débil y en provisionalidad.** En 2024, 45,2 % de los 114.064 empleos de carrera nacionales tenía vacancia definitiva (22,05 % en provisionalidad) y en el territorio, 41,3 % de 128.278 (26,8 % en provisionalidad). La CNSC ofertó 346.168 vacantes entre 2006 y junio de 2025, a un ritmo muy irregular. Inscribir en carrera sin concurso (Acto Legislativo 01 de 2008) cayó por inexequible (T04, Resumen 2; Función Pública, *Plan Anual de Vacantes 2025*).
- **Contratistas en lugar de planta.** 20 % de quienes entraron al sector público en 2007 lo hizo por orden de prestación de servicios; en 2017, 70 % (T04, Resumen 3; GEIH). No hay un consolidado oficial que sume planta y contratistas.
- **Rotación.** Los ministros de Hacienda duraron 22,4 meses en promedio entre 1970 y 2026 (mediana de 19; fuente secundaria), con 38,4 meses en 2002-2017 y 15,9 en 2018-2026 (T04, Resumen 4). En 13 periodos de gobierno hubo 2,15 ministros de Hacienda titulares por periodo, y 4 en 2022-2026 (D5, `ministros_hacienda_titulares_por_gobierno`).
- **Politización, con una medición causal en Colombia.** Cuando alcalde y gobernador son del mismo partido, los estudiantes inexistentes suben entre 1,2 y 1,5 puntos porcentuales; también suben los nuevos directivos escolares (+3 puntos) y la contratación discrecional (+11,7 puntos en número y +17,4 en valor) (Fergusson, Harker, Molina y Yamín 2023, regresión discontinua; T04, Resumen 5). **Efecto**, peldaño 2.
- **Primera medición independiente de desvío en un canal.** La auditoría censal de 2012 halló 148.410 estudiantes inexistentes entre 8.167.051 auditados (1,8 %): unos USD 110 millones, 3,5 % de la cuenta de nómina de las transferencias (T04, Resumen 6).
- **El sueldo no parece ser el cuello.** La prima salarial pública subió de 0,32 (2006) a 0,64 (2020) y la proporción de empleados públicos con estudios terciarios, de 56 % a 84 % (T04, Resumen 8).
- **Islas de excelencia en un Estado dual.** En la escala weberiana de Evans y Rauch para las agencias económicas centrales (1970-1990), Colombia puntúa 8,5: puesto 11 de 34 países y segunda de 12 en América Latina (empatada con México); Corea puntúa 13,0. Esa escala no mide al resto del Estado (T04 P9).
- **Gerencia pública.** En Colombia es de libre nombramiento y el concurso es opcional (Ley 909/2004, arts. 47-49). En Chile, la selección por concurso de los directores de hospital bajó la mortalidad cerca de 8 % (Muñoz y Otero 2025; peldaño 3, otro país) (T04 P10).
- **Control y miedo a firmar.** Los órganos de control sumaron cerca de 0,77 % del PIB en 2020. El Consejo de Estado confirmó 90,3 % de las sanciones disciplinarias por corrupción que revisó y revocó cerca de un tercio de las decisiones fiscales revisadas. Ningún estudio mide si el temor a firmar frena la ejecución (T04, Resumen 9).

### 4.4 La fuga: lo que se sabe y lo que no (T03 P4, T13 P10)

No hay una tasa de desvío. Hay pisos y señales que no se suman:

- hallazgos fiscales de las contralorías (2018-2022): 439 de 31.103 auditorías con hallazgo, por $0,79 billones corrientes en cinco años;
- SECOP II: el valor final de las obras supera al adjudicado en 12,3 % (5,6 % en la Nación, 16,2 % en el territorio), lo cual incluye ajustes legítimos;
- obras inconclusas: $21,1 billones corrientes (enero de 2024);
- estudiantes inexistentes: 1,8 % de la matrícula auditada en 2012;
- ineficiencia del gasto estimada por el BID en 4,8 % del PIB (2018; fuente secundaria, informe sin abrir; la brecha 06 tampoco pudo abrirlo);
- desperdicio pasivo frente a activo: en las compras de bienes estandarizados de Italia, 83 % del desperdicio es pasivo (Bandiera, Prat y Valletti 2009; peldaño 3); la Tienda Virtual del Estado no trae precio unitario ni cantidad y no permite replicarlo en Colombia (brecha 06);
- riesgo de sobrecosto por municipio: una desviación estándar más de riesgo de corrupción sube 1,2 puntos la probabilidad de un contrato directo con sobrecosto y 2,4 la de una prórroga (Gallego, Prem y Vargas 2020, preprint); los límites de aportes de campaña más laxos llevan a más contratos con donantes y más sobrecostos (Gulzar, Rueda y Ruiz 2021, magnitudes sin leer). Son probabilidades, no pesos desviados (brecha 06).

Para el modelo, la fuga entra solo como rango de sensibilidad (0,02-0,14 del gasto de inversión y compras; central 0,06; T03, Resumen 11), nunca como parámetro calibrado: con ella, cualquier fracaso cabría en la corrupción (ARQUITECTURA §2.3, M3).

---

## 5. Las fuerzas que exigen: qué cambiaron los choques externos y los grupos de presión (T07)

### 5.1 Los choques externos: cuánto pesan

- **Del ciclo, no de la tendencia.** Los choques externos explican entre 5 % y 74 % del ciclo según el estudio, el choque y el periodo. El FAVAR del Banco de la República (riesgo, tasa externa, materias primas y actividad mundial) da 50,4 % de la actividad de 1986-2011, 59,3 % en 1986-1995, 30,4 % en 1998-2000 y 74,2 % en 2008-2009 (Echavarría, González, López y Rodríguez 2012, Borrador 728, Cuadro 1). Ningún estudio descompone el crecimiento tendencial entre lo externo y lo interno (T07 P2.4). Fuera de 1986-2011 (brecha 05): en 2000-2014, los precios de las materias primas explican 43,5 % (DSGE) o 47 % (SVAR) de la varianza del ingreso real de Colombia (Fernández, González y Rodríguez 2015); en 138 países, 33 % de las fluctuaciones del producto en 1960-2015 y 79 % desde 2000 (Fernández, Schmitt-Grohé y Uribe 2017). Para 1970-1985 y 2017-2025 no hay estudio abierto. Con series anuales de 1972-2025 (descriptivo), los factores externos medidos explican a lo sumo 1,4 puntos de la brecha de crecimiento de un plan, y las brechas grandes (1999-2002, 2015-18 y 2023-25) quedan en el residuo.
- **La correlación con el mundo se debilitó.** En el cálculo descriptivo de T07, el crecimiento mundial explica 43 % de la varianza del crecimiento anual de Colombia en 1971-2024, pero solo 20 % sin 2020-2021 y 9 % en 1990-2019 (T07 P2.2).
- **Colombia se separó de su región en las dos direcciones.** Le fue mejor que a América Latina en 1982-83 (0,9 % y 1,6 % frente a −0,1 % y −2,5 %) y peor en 1999 (−4,2 % frente a +0,5 %) (T07 P1.2).
- **La clasificación importa.** De 27 choques catalogados, 10 son exógenos, 15 semiendógenos y 2 decisiones propias (T07 P3).
- **El Niño se cuenta por episodio (brecha 05).** Un episodio entra una vez, en el gobierno de su pico, con −0,5 / −0,6 / −0,9 puntos de crecimiento según la intensidad (un escenario de un año de Andrian y otros 2024, no un efecto por cada año); el rango por episodio extremo es 0,6-1,8 y la medición colombiana del episodio de 2015 es −0,6 % del PIB (Melo León y otros 2020). Contado así, 2014-18 pierde 0,9 puntos (no 2,3) y 2022-26, 0,6 (no 2,1).
- **Los choques del 5-dic (tecnología, terceros, ideas).** Casi no hay efecto medido en Colombia: solo la apertura de cuentas de Ingreso Solidario (+14 puntos). La factura electrónica, el régimen de exploración de la ANH de 2003-04, las redes en la protesta de 2019-2021 y los terceros no estatales no tienen estimación causal colombiana; el salto del rendimiento de la coca de 2022-23 (+33 %) es un artefacto de medición que UNODC y el Gobierno reconocieron (brecha 05).

| Episodio | Clase | Magnitud | Qué cambió en los planes | Planes |
| --- | --- | --- | --- | --- |
| Bonanza cafetera, 1975-77 | Exógeno el precio; propio el manejo | Arábica ×3,6; ≈ USD 1.200 millones de 1975; 11 % para el Gobierno | Inflación (base monetaria +40-49 %); se priorizó estabilizar sobre lo social | 1974, 1978 |
| Café, tasas de EE. UU., recesión y petróleo, 1979-83 | Exógeno | Tasa de la Reserva Federal de 11,2 % a 16,4 %; exportaciones de bienes −23 % (1980-82); servicio de la deuda externa de 16,6 % a 39,5 % de las exportaciones (1980-83) | Se cerró el financiamiento del PIN; ajuste de 1983-85 | 1978, 1982 |
| Crisis de la deuda, desde agosto de 1982 | Semiendógeno | Cuenta de capital de USD 2.235 millones (1982) a 944 (1984) | Ajuste sin reestructuración; monitoría del FMI en lugar de un acuerdo *stand-by* | 1982, 1986 |
| Ruptura del pacto de cuotas del café, 1989 | Exógeno (con negociación en la que Colombia participó) | Cafés suaves −36 % | El Fondo Nacional del Café gastó ≈ $110.000 millones corrientes de su patrimonio | 1986, 1990 |
| Entrada de capitales, 1991-94 | Semiendógeno | Cuenta corriente de +4,8 % a −4,5 % del PIB | Revaluación y déficit externo | 1990, 1994 |
| Contagio y colapso del café, 1997-2001 | Mixto | Café −67 %; PIB −4,2 % en 1999 | Crisis, rescate bancario y acuerdo con el FMI | 1998 |
| Superciclo, 2002-08 | Exógeno (a favor) | Crudo ×3,9 | Recaudo y deuda a favor, sin ahorro relevante | 2002, 2006 |
| Crisis financiera global, 2008-09 | Exógeno | PIB de 6,7 % a 1,1 %; externo 74,2 % del ciclo | Brecha de crecimiento del plan de 2006 | 2006 |
| Cierre comercial con Venezuela, 2008-10 | Semiendógeno | Exportaciones −77 % (≈ 1,9 % del PIB en tres años); −97 % hasta 2019 | Golpe a manufacturas, confecciones y alimentos | 2006, 2010 |
| La Niña, 2010-11 | Exógeno | Daños de $11,2 billones corrientes (≈ 1,8 % del PIB de 2011; CEPAL-BID) | Fondo Adaptación: 11,7 % de las viviendas a cuatro años | 2010 |
| Caída del petróleo, 2014-16 | Exógeno | Crudo −59 %; términos de intercambio −40,6 % | Ajuste procíclico; crecimiento de 2,2 % frente a 4,6 % supuesto | 2014, 2018 |
| COVID-19, 2020 | Exógeno | PIB −7,2 %; déficit del GNC de 7,8 % del PIB | Regla fiscal suspendida; pobreza +6,8 puntos | 2018 |
| Calificadoras, 2021 y 2025-26 | Semiendógeno | Pérdida del grado de inversión (S&P y Fitch, 2021) | Prima de riesgo; las agencias lo ligan al incumplimiento de las metas fiscales | 2018, 2022 |

### 5.2 Terceros externos (semiendógenos: canal de la política interna)

- **EE. UU.** Plan Colombia: más de USD 6.000 millones apropiados en los años fiscales 2000-2008, 80 % del paquete inicial para seguridad; la meta de reducir a la mitad la producción de drogas en seis años no se cumplió (coca +15 % y cocaína +4 % en 2000-2006) (GAO-09-71; T07 P4). Cada 1 % más de ayuda se asocia con 1,5 % (MCO) a 3 % (variables instrumentales) más ataques paramilitares en municipios con base militar, frente a los que no la tienen, sin efecto significativo en los guerrilleros (Dube y Naidu 2015). **Efecto** de un solo estudio; en la arquitectura solo valida (patrón reservado 24). La certificación se negó con exención en 1996 y 1997 (y, según prensa no verificada, en 2025 y 2026): el costo va por la señal (visas, sanciones, financiamiento), no por la ayuda antinarcóticos.
- **FMI y banca.** En 1984 el Gobierno rechazó un acuerdo con el FMI. En 1999 firmó uno por 1.957 millones de DEG (unos USD 2.700 millones); los recortes de 1999 fueron anteriores al acuerdo, y que sus metas «prevalecieran» sobre el plan es una lectura no verificada (`pnd/1998 §11`). La participación privada en los nuevos créditos externos cayó de 73,4 % (1979) a 14,2 % (1985) (T07 P4).
- **Venezuela.** El cierre comercial (2008-2010) y el de la frontera (2015-2022, 2.595 días) restaron exportaciones; su efecto en el PIB no tiene estudio.

### 5.3 Grupos de presión internos

| Actor | Qué exigió | Qué obtuvo | Qué cambió en el plan | Fuente |
| --- | --- | --- | --- | --- |
| Sociedad de Agricultores (SAC), 1971-74 | Cambiar la conducción del INCORA; redactar los decretos; aplazar la renta presuntiva | Acuerdo de Chicoral (enero de 1972), Leyes 4 y 5 de 1973, aplazamiento del impuesto presuntivo | La reforma agraria quedó frenada; el nexo gremio → Chicoral es la tesis de una autora que usa la revista del gremio, y la reforma ya era marginal antes | `pnd/1970 §7` y Verificación C2; T07 P5.1 |
| Federación Nacional de Cafeteros | Repartir las bonanzas y sostener el precio interno | 89 % de la bonanza de 1975-77; precio interno real +35 % en 1986; en 2013, un subsidio de $0,8 a $1,18 billones (0,11-0,17 % del PIB) tras un paro de 11 días | Menos ahorro público de las bonanzas; más gasto | T07 P5.1 |
| Industriales, 1982-85 | Protección, crédito de fomento, no transferir las utilidades cambiarias | Arancel +20 %, licencia previa, redescuento | Que esas medidas respondieran a la presión es hipótesis (`pnd/1982`, Verificación, fila 25) | T07 P5.1 |
| Sindicatos | Salarios, régimen prestacional, transferencias | FECODE logró la Ley 91 de 1989 y perdió el Acto Legislativo 01 de 2001; la USO perdió en 2003-04 | La violencia antisindical (3.166 homicidios entre 1973 y 2018, con subregistro) y la informalidad redujeron su capacidad de presión | T07 P5.2 |
| Movimientos sectoriales | Estudiantes (2011, 2018), mineros y paro agrario (2013), pueblos étnicos | Retiro de la reforma a la educación superior (2011); acuerdos fuera del plan; $29 billones indicativos para acuerdos étnicos en 2018, de los que se asignó 4,83 % en 2019-2020 | Compromisos sin fuente en el plan | T07 P5.3; `pnd/2018 §11` |
| Paro de 2021 | Retiro de la reforma tributaria | Retiro en cinco días; volvió reducida (Ley 2155) | Ingresos permanentes un año después; según prensa, el comercio formal perdió unos $19,3 billones (no verificado) | T07 P5.3; T06 P6 |

**Lectura.** Las exigencias sectoriales y concentradas, sobre todo las que se pagan con un fondo o un contrato fuera del presupuesto general, casi siempre obtuvieron algo; las generales casi nunca. No hay registro público de cabildeo, así que no se puede medir la influencia, solo contar casos (T07 P5.4 y Carencias).

### 5.4 Armados y carteles

- **Extradición.** La Asamblea Constituyente la prohibió para nacionales el 19-jun-1991 (51 votos a favor, 13 en contra y 5 abstenciones), en un contexto de amenazas documentado por testimonios. Ninguna fuente prueba que ese fuera el motivo de cada voto. El Acto Legislativo 01 de 1997 la restableció (T07 P6).
- **Zona de distensión.** Unos 42.000 km² durante cerca de 40 meses (1998-2002), sin acuerdo (`pnd/1998 §11`).
- **AUC.** Más de 30.000 desmovilizados; la Ley 975 de 2005, ajustada por la Corte (C-370/06); captura de la representación política documentada en 88 sentencias (T07 P6; T12).
- **2022-2026.** Según la FIP vía prensa, los integrantes de los grupos armados pasaron de unos 15.120 a unos 29.000 y los municipios con presencia, de 195 (2019) a 518 (2025). Es una coincidencia con la política de paz, no un efecto medido (`pnd/2022`, Verificación C5).

### 5.5 Las cortes

| Decisión | Qué hizo | Qué cambió | Fuente |
| --- | --- | --- | --- |
| Corte Suprema, febrero de 1983 | Declaró inexequibles los artículos centrales del decreto de emergencia tributaria | El IVA minorista rigió desde abril de 1984; que eso «costara un año» es interpretación de la ficha | `pnd/1982 §11` |
| C-557/00 y C-1403/00 | Tumbaron la ley del plan 1999-2002 y su decreto | El plan quedó como guía; costo en estabilidad de reglas | `pnd/1998` |
| T-025/04 y T-760/08 | Desplazamiento y salud: gasto y coordinación exigibles | Gasto sin fuente previa | T07 P7; T01 P3 |
| C-461/08 y C-366/11 | Consulta previa: suspendieron proyectos del plan y tumbaron el Código de Minas, con efectos diferidos | Tiempo perdido, sin medir | T01 P8 |
| C-481/19, C-026/20 y C-068/20 | Ley 1943 por vicio de trámite; artículos del plan sin conexidad | Un año fiscal de incertidumbre; normas ajenas al plan que operaron entre 1 y 4 años antes de caer | T06 P8; T01 P4 |

### 5.6 En resumen: qué cambiaron las fuerzas que exigen

1. **Los choques exógenos movieron el ciclo y el fisco, y castigaron más donde había vulnerabilidad propia.** La lección de 55 años no es que el mundo hundiera los planes, sino que las bonanzas no se ahorraron y las caídas llegaron sobre gasto rígido y deuda.
2. **Los gremios sectoriales obtuvieron cambios de reglas y de reparto** (Chicoral, el reparto de las bonanzas cafeteras, las compensaciones del TLC con Agro Ingreso Seguro y desgravaciones de 18 y 19 años para pollo y arroz) con más éxito que los actores generales.
3. **Las exigencias de los armados coincidieron con cambios de reglas mayores** (extradición en 1991, despeje en 1998, alternatividad penal en 2005), sin que la causalidad esté probada; la captura de la representación política sí está documentada en fallos, y el narcotráfico financió la violencia.
4. **Los terceros (EE. UU., FMI, calificadoras) condicionaron**, pero su efecto en la tasa de interés y en el crecimiento casi no está medido; donde sí lo está (la ayuda militar), el resultado va contra la intuición.
5. **Las cortes fueron veto y coordinador a la vez**: tumbaron atajos de forma y ordenaron gasto exigible.

---

## 6. El marco de juego: catálogo de carencias normativas (T01, T14)

Tipo: **C** = carencia (falta la norma o la institución); **E** = norma que estorba; **P** = norma «de papel» (existe, casi no se cumple o no tiene consecuencia).

| # | Nivel | Tipo | Carencia o norma | Norma o institución | Efecto | Evidencia | Planes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Constitución | E | La ley anual de presupuesto puede subir o bajar las partidas del plan; la concordancia no tiene sanción | CP arts. 341 y 346; Decreto 111/1996, art. 13 | Plan indicativo; PPI sin consolidado de ejecución | T01 P2; T13 P1 | 1994-2026 |
| 2 | Constitución de 1886 | P | Comisión del Plan (reforma de 1968) nunca constituida | Acto Legislativo 01 de 1968 | Planes de 1970-1990 sin fuerza de ley | T01 P1 y P10; `pnd/1970 §1` (Caballero Argáez 1986) | 1970-1986 |
| 3 | Constitución y ley | E | Transferencias con piso porcentual de los ingresos corrientes, sin cláusula de capacidad ni de desempeño | CP arts. 356-357; Ley 60/1993 | Transferencias de ≈ 1,7 % (1986) a ≈ 4,4 % del PIB (1999); gasto del GNC +5,5 puntos frente a ingresos +2 (1990-96) | T14 P2 y Fallas; `pnd/1994 §11` | 1990, 1994, 1998 |
| 4 | Constitución | E | Rentas y gasto protegidos (pensiones, deuda y contratos, destinación específica, gasto social prioritario, mandatos de la Corte) | CP arts. 48, 334, 351 y 359 | ≈ 88 % del gasto del GNC inflexible desde 2019 | T01 P3; T03 P2 (CARF) | todos; más desde 2014 |
| 5 | Constitución | E/C | SGP hasta 39,5 % de los ingresos corrientes en 12 años, condicionado a una ley de competencias que, según lo leído, no se ha expedido [no verificado] | Acto Legislativo 03 de 2024 | Más rigidez a la vista: el CARF calculó en 2023 que el espacio para inversión y gasto discrecional pasaría de 2,0 % a 0,7 % del PIB (2024-2030), un cálculo condicionado | T01, Resumen 3; T14, Resumen 11 | 2022, 2026 |
| 6 | Constitución | E | Emergencia económica como vía para legislar en lo fiscal | Art. 122 (Constitución de 1886 reformada); art. 215 (1991) | Reformas frágiles; la reforma por emergencia de 1982-83 cayó en la Corte Suprema; decretos de 2025-26 frenados; 17 gobernadores anunciaron que no acatarían los de diciembre de 2025 | `pnd/1974 §9`; `pnd/1982 §11`; T06 P10 | 1974, 1982, 1998, 2022 |
| 7 | Ley orgánica | E | El banco de proyectos filtra viabilidad, no capacidad del ejecutor; las evaluaciones no se publican | Ley 152/1994, art. 27; Decreto 111, art. 68 (DNP) | Se aprueban proyectos que el ejecutor no puede sacar adelante | T13 P1 y P12 (FMI 2018, ¶60) | 1994-2026 |
| 8 | Ley orgánica | P | Tope de 15 % para las reservas de inversión, superado en 2001-2006 y en 2018-2024 (salvo 2020) | Decreto 111, art. 78 (MinHacienda) | Compromisos sin obligación; arrastre de un año | T13 P3 (PTE) | 2002, 2018, 2022 |
| 9 | Ley orgánica y práctica | E | Reducciones y aplazamientos sin orden de prioridad, y un marco de gasto de mediano plazo que no ata | Decreto 111, arts. 76-77; MGMP | El ajuste recae en la inversión; techos revisados de +6 % a +24 % | T13 P1 y P3; T03 | 1998, 2002, 2010-2022 |
| 10 | Ley | C y E | Sin regla de ahorro de bonanzas antes de 2011 (el Fondo de Ahorro y Estabilización Petrolera existía, pero recibió entre 0,0 % y 0,3 % del PIB al año en 2003-2006); después, una regla fiscal con cláusula de escape discrecional y un concepto no vinculante del CARF | Ley 1473/2011; Ley 2155/2021 | Bonanzas gastadas; suspensiones en 2020-21 y 2025-27; volver a la regla exige 4,1 % del PIB, frente a 1,4 % si se hubieran cumplido las metas (cálculo del CARF) | T01 P5; T07 Carencias; `pnd/2002`, Verificación C1 | 1974-2010; 2018-2026 |
| 11 | Ley orgánica | P | El impacto fiscal explícito de las leyes no es requisito de trámite | Ley 819/2003, art. 7; C-315/08 | Leyes con gasto sin costo explícito | T01 P5 | 2002-2026 |
| 12 | Ley orgánica | C | No hay ley de competencias; funciones traslapadas en educación, salud, agua, licencias, regalías y ordenamiento; recursos sin funciones (1986) o funciones sin recursos | LOOT (Ley 1454/2011); Ley 12/1986; Acto Legislativo 03 de 2024 | Coordinación sin mando; riesgo fiscal | T01 P9 y P11; T14 Fallas | 1982-2026 |
| 13 | Ley estatutaria | C | Consulta previa sin ley estatutaria (según lo leído) y plazos de licencias sin medición pública | Ministerio del Interior; ANLA y CAR | Normas y proyectos tumbados o demorados; 403 días para responder una solicitud de concesión minera en 2014 frente a una meta de 180 | T01 P8 y P11; T13 P5; `pnd/2010 §9` | 2006-2026 |
| 14 | Ley | E | Adiciones de hasta 50 % del valor y sin tope de plazo (Ley 80; las APP sí tienen tope de 20 % que incluye prórrogas); contratación directa como excepción que en la práctica es mayoría | Ley 80/1993, art. 40; Ley 1150/2007; Ley 1508/2012 | 33 % de las obras con adición en valor o plazo; directa en 78 % de los procesos (2021), 80-89 % por prestación de servicios, que es causal legal | T13 P1 y P4; T01 P7 | 2010-2026 |
| 15 | Ley | E/P | Gerencia pública de libre nombramiento; mérito en la ley y provisionalidad en la práctica | Ley 909/2004, arts. 27 y 47-49; CNSC | Rotación y poca memoria institucional (sin efecto medido) | T04 P2 y P10; T01 P7 | 1998-2026 |
| 16 | Ley | E | Quien aprueba un proyecto de regalías no responde por su ejecución; el sistema de 2012 no reconoció la capacidad municipal; la «región» quedó mal definida | Ley 1530/2012; Ley 2056/2020, art. 6, par. 5; OCAD | 29,8 días de verificación; aprobación más baja en municipios pobres; 6,5 % de los proyectos de 2012-2019 aún en ejecución | T13 P1, P6 y P7; T14 Fallas | 2010-2026 |
| 17 | Ley | E | Categorías municipales por población e ingresos que no miden capacidad; monitoreo del SGP que casi no discrimina (89 % de municipios «aceptables» frente a 69 % en riesgo fiscal) | Ley 617/2000; Decreto-ley 028 de 2008 | No se diferencia la asistencia ni el control | T14 Fallas; T04 P6 | 2002-2026 |
| 18 | Ley | E | Control fiscal posterior lento y de poca cobertura | Ley 610/2000; Acto Legislativo 04/2019 | Un caso grande (Reficar) llevaba 17 años sin decisión definitiva en diciembre de 2024, desde la aprobación del contrato (no se verificó si hubo decisión después); hallazgos territoriales de $0,03 a $0,38 billones al año | T13 P8; T03 P4 | 2010-2026 |
| 19 | Ley | C | La ventana electoral llega sin un plan anual de contratación escalonado | Ley 996/2005 (Garantías); C-1153/05 | Contratos ×0,16-0,24 en la ventana; adelanto a enero ×2,5-3,1; efecto neto en el semestre ≈ 0 | T06 P9 (SECOP II) | 2006-2026 |
| 20 | Ley | C | Sin registro público de cabildeo; las reglas de conflicto de intereses cumplen 22 % de los criterios de aplicación de la OCDE, frente a 100 % de los normativos | Congreso; entidades de integridad | No se puede medir la influencia de gremios ni de sindicatos | T07 Carencias | todos |
| 21 | Ley y gestión | C | Catastro y predial desactualizados | Ley 44/1990; IGAC y catastros | 5,68 % del área al día en 2019; 41,34 % en julio de 2026; predial de 0,79 % del PIB | T11; T14 Fallas; T10 P4 | 1970 (tierra), 2018-2026 |
| 22 | Ley del plan | E | La ley del plan como vehículo «ómnibus», con control de unidad de materia solo posterior | Leyes 812/2003 a 2294/2023; Corte | 37-42 de 1.548 artículos inexequibles, con 8 a 47 meses de rezago | T01 P4 | 2002-2022 |
| 23 | Decreto | E | El precio interno de los combustibles traslada el precio del crudo al presupuesto | Decretos de precios; FEPC | Subsidios de 1,2-1,8 % del PIB (2003-05); déficit del FEPC de $31-38 billones a fines de 2022 | T07 Carencias; `pnd/2002`; `pnd/2018 §11` | 2002, 2018, 2022 |
| 24 | Regulación | C | Producción normativa sin análisis de impacto | Política de mejora normativa; CONPES 4208 | 7.273 normas en 2023; 20 de 82.297 actos obligados a análisis de impacto | T02, Resumen 11 | 2022-2026 |
| 25 | Sistema de información | C | Ejecución por autorreporte (FUT, CUIPO, SINERGIA) y sin consolidado del PPI | DNP, MinHacienda, Contraloría | No se pueden evaluar los contrafactuales por plan con datos de ejecución | T02, Resumen 3; T13 P2; T14 Fallas | todos |

**Normas que sí ayudaron** (para el mismo rasero): el Decreto-Ley 444 de 1967 y la Junta Monetaria, en el ajuste ordenado de 1983-85 (`pnd/1982 §11`); la autonomía constitucional del Banco de la República (CP arts. 371-373 y Ley 31/1992; T10 P5); el tope al crecimiento del SGP (Acto Legislativo 01 de 2001), que según el cálculo de la ficha de 2002 le dio al plan cerca de 1 punto del PIB de espacio fiscal; las Leyes 358/1997 y 617/2000, que coinciden con el superávit territorial desde 2004 sin que se haya medido su efecto (T14, Resumen 8); la regla fiscal, cumplida en 2012-2019 (T01 P5); y la Ley 1607 de 2012 (sección 8).

---

## 7. Por qué la gente se salta las reglas (T05, T09)

### 7.1 Quién incumple

García Villegas distingue al **vivo** (calcula costo y beneficio; es el incumplidor más frecuente), al **rebelde** (rechaza la autoridad en nombre de una justicia superior) y al **arrogante** (cree que la ley es para la gente común). La hipótesis útil: la sanción esperada mueve al vivo; la legitimidad de la autoridad mueve al rebelde; al arrogante, una ley compatible con sus valores. No hay frecuencias de cada tipo, y el propio autor recuerda que la mayoría cumple (T05 P1; García Villegas 2009 y 2015). La arquitectura agrega dos tipos: el que **incumple por necesidad** y el que lo hace por **coerción armada** (ARQUITECTURA §2.3, M6).

### 7.2 Cuánto se incumple

| Regla | Magnitud | Fuente |
| --- | --- | --- |
| Formalidad laboral | Informalidad de ≈ 52 % (1984-1996, 11-13 ciudades); 59,2 % → 54,5 % (total nacional, 2021-2026, medición nueva). Ocupados que cotizan a pensión: de 29,7 % (2007) a 44,4 % (2026) | T05 P2.1 (DANE, GEIH) |
| Formalidad empresarial | 77,6 % de 5,30 millones de micronegocios sin RUT (2024) | T05 P2.2 (DANE, EMICRON) |
| Tierra | 52,7 % de los predios rurales presuntamente informales (2019) | T05 P2.3 (UPRA) |
| Impuestos | Evasión de IVA de 23,6 % de la recaudación teórica (2017; 1,7 % del PIB); de renta de sociedades, ≈ 39 % (2007-2012) y 31,6 % (2019) | T05 P2.4 (CEPAL 2020 con datos de la DIAN; prensa con cifras de la DIAN) |
| Aportes | Evasión de 28 % (2012) a 9 % (2017) según los «indicios» de la UGPP; la caída coincide con la rebaja de aportes de 2012 y no está aislada | T05 P2.4 (CEPAL 2020) |
| Corrupción | Índice de Percepción de 36 a 40 desde 2012; en 2018, a 13,4 % de los adultos les pidieron un soborno; en 2023, a 6,7 % de quienes hicieron un trámite les pidieron un incentivo | T05 P2.6 (Transparencia Internacional; LAPOP; DANE, ECP) |

### 7.3 Los motivos y sus magnitudes

| Motivo | Evidencia y magnitud | Peldaño | Fuente |
| --- | --- | --- | --- |
| **Cumplir es caro** | Los aportes y prestaciones sobre la nómina pasaron de 35,5-43,8 % (1980) a 51,5-60,8 % del salario (1996). Cada punto más de aportes baja el empleo formal manufacturero entre 0,16 % y 0,50 % (central 0,27 %). Diez puntos más de costo no salarial suben entre 4,5 y 8,4 puntos la probabilidad de ser informal. La rebaja de 13,5 puntos de 2012 bajó 4,8 puntos la informalidad de los afectados | 2 (**efecto**) | T05 P3, P6 y P7; Kugler y Kugler (2008); Mondragón-Vélez, Peña y Wills (2010); Fernández y Villar (2017) |
| **Necesidad** | El salario mínimo es a la vez piso y umbral de acceso a la protección social; se estima en 85-90 % del salario mediano [no verificado]; 20 puntos más de esa razón se asocian con 2 puntos más de informalidad | 2 (asociación) | T05, Resumen 9; Mondragón-Vélez y otros (2010) |
| **La sanción es improbable** | De los homicidios dolosos que entraron al sistema penal en 2005-2011, 5,1 % terminó en condena; en los delitos contra la administración pública, 0,6 %. En 2023, 69,2 % de las víctimas no denunció. En el experimento de la DIAN no se pudo ubicar a cerca de la mitad de los deudores; asignar un aviso personalizado subió la probabilidad de pagar 4 puntos (carta), 15 (correo) y 14 (visita) sobre una base de 5 % | 1 y 2 (experimento: **efecto**) | T05 P4 y P6.1; García Villegas y Espinosa (2013, con datos de la Fiscalía); DANE, ECSC 2024; Ortega y Scartascini (2015) |
| **Ilegitimidad de quien sanciona** | Confianza «mucha» en la Fiscalía: 23,7 % (2019), 16,0 % (2021), 17,1 % (2023); en jueces: 16,3 %, 11,2 % y 12,8 %. Solo 31-32 % cree que la justicia castigará a los culpables (2016 y 2018) | 1 (sin efecto medido) | T05 P5; DANE, ECP; LAPOP |
| **Lo que hacen los demás** | La cooperación es condicional: la desviación de cada jugador respecto de su mejor respuesta egoísta aumenta entre 0,25 y 0,39 unidades por cada unidad que los otros reducen su extracción (1.095 campesinos y estudiantes, 2001-2002). Una regla externa con monitoreo imperfecto llevó entre 40 % y 50 % de las decisiones al óptimo social, frente a 14,1 % en una ronda previa (referencia no equivalente), y en otro diseño la cooperación regulada se erosionó; la comunicación cara a cara la sostuvo. La sanción social no tiene estimación colombiana | 2 | T09 P2; Cárdenas y coautores; Cárdenas y Ostrom |
| **Coerción armada** | Donde un armado domina, cumplir la ley del Estado es peligroso. La violencia se asocia con un recaudo tributario municipal cerca de 10 % menor (coeficiente −0,103 sobre el logaritmo del recaudo, error estándar 0,052); las Bases del plan de 2026 cuentan presencia armada en 643 municipios | 2 (observacional) y 1 | T12, mecanismo M-06 (Ricciulli 2020); `pnd/2026 §11` |
| **Arrogancia y captura** | Sin medición de frecuencia; casos con fallo: parapolítica (88 sentencias), condenas por cohecho ligadas al trámite de la reelección (Corte Suprema, 2008-2015), Agro Ingreso Seguro; Reficar con fallo fiscal anulado en primera instancia | 1 (casos) | T06 P7; T12; `pnd/2002`; `pnd/2006` |

### 7.4 Cómo cambian con la confianza y la legitimidad

1. **La dirección está documentada fuera de Colombia, no la magnitud aquí.** Más confianza en el gobierno, más satisfacción con la democracia y con los servicios públicos elevan la moral tributaria (Daude, Gutiérrez y Melguizo 2012; Torgler). Es peldaño 3 (T05 P5; T09, Resumen 7). La brecha 07 leyó el estudio: de «ninguna» a «mucha» confianza en el gobierno, +5,5 puntos de moral tributaria declarada (Encuesta Mundial de Valores de 2005, 55 países). En ensayos de campo, el mensaje moral suma a lo sumo 1,4 puntos de cumplimiento y el disuasorio 3,2 (metaanálisis); el experimento de la DIAN compara medios de entrega y no tiene brazo moral.
2. **En Colombia, la tolerancia a evadir no se mueve con la confianza.** En Latinobarómetro 2023, 36,8 % dice que evadir no es «nada justificable» (42,1 % en 17 países) y 26,4 % lo ve algo o muy justificable. La diferencia de tolerancia entre quienes confían y quienes no confían en la justicia, el gobierno o las personas va de −0,05 a +0,18 puntos, con errores estándar de 0,21 a 0,26: indistinguible de cero. Y quienes ven justa la distribución del ingreso toleran *más* la evasión (+0,85), lo contrario de lo que predice el intercambio fiscal (T05 P5). La regresión de T09 con 17 países da incluso el signo contrario, probablemente por el estilo de respuesta: **no usar ese ítem como elasticidad** (T09, Resumen 7). Con la **conducta** sí hay asociación (brecha 07): en la Encuesta de Cultura Ciudadana (seis olas de 2009-2019, 13.358 personas en 9 ciudades), una desviación estándar más de confianza institucional va con 4,4 puntos menos de aceptar una compra sin factura (error 1,1) y 3,6 menos de decir que casi nunca se actúa conforme a la ley; con controles de estilo de respuesta, lo segundo se reduce a la mitad y el «deber ciudadano» queda en cero. El signo se invierte entre ciudades y olas (+0,64) y en Medellín la confianza cayó mientras la aceptación de comprar sin factura también caía: es asociación, no efecto.
3. **La confianza institucional cae en saltos y no se recupera; el apoyo a la democracia oscila.** El índice de LAPOP pasó de 44,6 % (2012) a 32,2 % (2013) y estaba en 30,8 % en 2023. La media de 15 instituciones de la ECP cayó de 22,7 % (2019) a 15,5 % (2021) y no se recuperó en 2023. El apoyo a la democracia va y viene en uno o dos años: 69,0 % (2014), 47,1 % (2016), 59,8 % (2018), 51,3 % (2023) (T09, Resumen 1).
4. **La tolerancia al soborno bajó mientras caía la confianza:** de 21,1 % (2008) a 8,3 % (2021) en LAPOP (T09, Resumen 9). Las dos variables no se mueven juntas.
5. **Lo que mueve la confianza está medido en otros países.** En otros países la desigualdad la baja (−0,76 puntos por punto de Gini) y las libertades civiles la suben (+6 puntos por punto del índice) (T09, Resumen 8; peldaño 3). En Colombia ningún instrumento tiene un efecto medido sobre la confianza. Anunciar sin cumplir la destruye: la evaluación del PNIS asocia el anuncio con más coca en las celdas vecinas, y los pagos llegaron a tiempo a entre 10 % y 15 % de los hogares (T10, Resumen 5).
6. **Implicación.** Las palancas con efecto medido en Colombia son de **costo** (aportes) y de **sanción** (canal del aviso, probabilidad de ser ubicado). La legitimidad y la confianza entran a M6 como intervalo ancho y marcado (peldaño 5), con un prior de −1,0 logit de incumplir por unidad de confianza institucional (rango de 0 a −2,4; brecha 07). La cooperación condicional sugiere umbrales: cuando muchos incumplen, la sanción social cae y cumplir se vuelve más caro (ARQUITECTURA §2.3, M6).

---

## 8. Lo que sí funcionó y por qué

| Medida o institución | Periodo y plan | Qué logró | Calidad de la evidencia | Rasgo que explica el resultado | Fuente |
| --- | --- | --- | --- | --- | --- |
| Banco de la República autónomo e inflación objetivo | Desde 1991 (y desde 1999-2000) | Inflación de 21,6 % (1970-89) y 23,4 % (1990-98) a 6,9 % (1999-2008) y 3,8 % (2009-19); repunte a 10,2 % y 11,7 % en 2022-23 | Observacional: no separa la independencia, la meta y el choque de 1999 | Regla clara, junta técnica, aislamiento del ciclo político | T10 P5; T04 P9 |
| Régimen cambiario (Decreto-Ley 444 de 1967), Junta Monetaria y deuda moderada | Ajuste de 1983-85 | Ajuste externo sin reestructurar la deuda; Colombia creció más que la región en 1982-83 | Observacional; que fuera «el único país» sin reestructuración forzosa es afirmación de Junguito y Rincón, sin comparación propia | Instituciones heredadas y capacidad técnica | `pnd/1982 §1 y §11` |
| Regla fiscal (2011) | 2012-2019 | Cumplida en esos años; coincidió con el grado de inversión de 2011 | Observacional; no obligó a ahorrar y la deuda subió | Regla escrita y, desde 2021, un comité | T10 P5; T01 P5 |
| Tope al SGP (2001) y Ley 617 (2000) | 2002-2008 | Espacio fiscal de cerca de 1 punto del PIB (cálculo de la ficha); superávit territorial | Observacional, sin efecto causal | Regla que se aplica sola | `pnd/2002`, lecciones; T14, Resumen 8 |
| Familias en Acción | Desde 2001 | Asistencia escolar de 12 a 17 años: +10,1 puntos (rural) y +5,2 (urbano); consumo +19,5 % y +9,3 %; a más de diez años: deserción −5,8 puntos, arrestos −2,7 (hombres) y embarazo adolescente −2,3 (mujeres) | Cuasiexperimental (**efecto**) | Registro previo, pago directo, un ejecutor | T10 P1 (Attanasio y otros 2005 y 2021) |
| Ingreso Solidario | 2020-2021 | Ingresos +5,5 a +5,9 puntos; apertura de cuentas +14 puntos; 3,08 millones de hogares y $5,6 billones corrientes; montado en menos de un mes | Cuasiexperimental (**efecto**) | Bases previas y billeteras digitales | T10 P1 (Smith, IPA 2022) |
| Rebaja de aportes compensada con el CREE (Ley 1607 de 2012) | 2013-2014 | Informalidad −4,8 puntos en los afectados; empleo +4,3 % en micro y pequeñas empresas | Cuasiexperimental, con matices (**efecto**) | Norma que se aplica sola y compensación fiscal | T05 P7; T10 P2 |
| Ser Pilo Paga | 2014-2018 | Acceso a universidades de alta calidad +36,3 puntos; título +6,2; ingreso formal +USD 55-60 al mes a siete años | Cuasiexperimental (**efecto**) | Regla clara; terminó en 2018 (la ministra de entonces citó un faltante de $2 billones de 2018; la causa no está establecida) | T10 P1 (Londoño-Vélez y otros 2022) |
| FOREC (Eje Cafetero) | 1999-2001 | 87 % de la vivienda urbana afectada atendida en el segundo año; gastos administrativos de 4,6 % | Autoevaluación oficial (hipótesis) | Entidad temporal, ONG como gerentes zonales, plata asegurada | `pnd/1998 §11`; T07 Medidas |
| Vivienda gratuita (100.000 viviendas) | 2012-2014 | 80 % terminadas a diciembre de 2014 | Observacional, con contraejemplos | Ejecutor único, meta anual, fiducia | `pnd/2010 §6`; T13 P13 |
| Urbanismo social de Medellín (Metrocable) | Desde 2004 | Homicidios 66 % más bajos que en los barrios de control (razón de tasas 0,33) | Experimento natural (**efecto**) | Varias entidades con un dueño local | T10, Resumen 7 (Cerdá y otros 2012) |
| Seguridad, 2002-2010 | 2002, 2006 | Homicidios de 70,4 a 34,5 por 100.000 (−51 %) | Observacional; atribución incierta: la caída siguió (−4,2 % anual en 2010-2019). En 2002-2008 la JEP cuenta un universo provisional de 6.402 víctimas de muertes presentadas como bajas en combate, sin nexo causal establecido aquí | Control territorial y gasto militar de 3,5 % del PIB | T10, Resumen 6; `pnd/2002 §11` |
| Acuerdo con las FARC (2016) | 2014 | Acciones de grupos armados: de 121 (2015) a 16 (2017) | Observacional (DNP) | — | `pnd/2014 §11` |
| Desminado humanitario | Después de 2016 | +12,4 % de luminosidad nocturna tras cada evento | Cuasiexperimental (**efecto**) | — | T12, Resumen 11 |
| Plan de choque de regalías (proyectos tipo y mesas técnicas) | 2017 | Aprobaciones mensuales ×4,2 | Autoinforme; mide aprobación, no ejecución | Asistencia técnica al ejecutor | `pnd/2014 §1` |
| Sistema de valor constante (UPAC) y exportaciones menores | 1970-1974 | Captaciones de 3.412 a 9.513 millones de pesos de diciembre de 1972 (1973-75); las exportaciones menores superaron al café en 1974 | Observacional; la atribución al plan está en disputa | Bastaban un decreto y el mercado | `pnd/1970 §11` |
| Aseguramiento en salud | 1994-1998 | De 21 % a 57,2 % de la población; el régimen subsidiado sube la visita preventiva 29 puntos (+75 %) y baja el gasto hospitalario de bolsillo (Miller, Pinto y Vera-Hernández 2013) | Autoevaluación del DNP; regresión discontinua (**efecto**) para el régimen subsidiado | Ley 100 y aseguramiento | `pnd/1994 §11`; brecha 02 |
| Redistribución fiscal | 2010 y 2014 | El sistema fiscal baja el Gini ≈ 1 punto con dinero e impuestos directos y otros 6-8 con salud y educación en especie (valoradas a costo); el decil 10 aporta neto 7,7-9,5 % de su ingreso; ≈ 48 % de las transferencias directas llega a hogares que no son pobres de USD 4 al día | Contable (CEQ), sin conducta | Transferencias focalizadas y gasto social en especie; los impuestos directos casi no redistribuyen | brecha 01 (CEQ WP 107) |

**Qué tienen en común (interpretación).**

1. **Un dueño con mando y una meta verificable**: el Banco de la República, el DPS con Sisbén, una fiducia de vivienda, una entidad temporal.
2. **Una regla que se aplica sola** (el tope al SGP, la rebaja de aportes) o que se cumple por credibilidad, que se gasta cuando se suspende (la regla fiscal en 2020-21 y 2025-27).
3. **La plata asegurada o compensada antes de prometer** (CREE frente a aportes; crédito externo del FOREC).
4. **Datos previos**: un registro de beneficiarios y un canal de pago (Familias en Acción, Ingreso Solidario).
5. **Aislamiento del ciclo político y de las cuotas** (las islas de la sección 4.3).

**Contraejemplos honestos.** Un ejecutor único tampoco bastó en la refinería de Cartagena, en la red férrea concesionada ni en el Fondo Adaptación (11,7 % de las viviendas a cuatro años). Ser Pilo Paga, con regla y ejecutor claros, terminó. El urbanismo de Medellín funcionó con varias entidades (`pnd/2010`, Verificación; T10 P8). Lo que falló tenía los rasgos opuestos: el DRI (18.833 de 83.000 beneficiarios, ocho entidades), el PNR (20 % de su cuota en el presupuesto básico de 1988), los Contratos Plan (47 % de ejecución a los dos años y medio), el PNIS (pagos tarde, y un anuncio que se asocia con más coca). **Límite:** solo 8 de 22 medidas colombianas revisadas tienen un efecto medido con diseño cuasiexperimental o experimental, y el patrón «dueño único, lista previa, pago directo» es una lectura del analista con contraejemplos (T10, Resumen 1 y 12).

---

## 9. El valor de la institucionalidad según las cifras (T02, T08)

| Qué se mide | Cifra | Etiqueta y peldaño | Fuente |
| --- | --- | --- | --- |
| Instituciones e ingreso entre países | +1 desviación estándar de gobernanza se asocia con 0,9 a 1,4 log-puntos más de ingreso por habitante (Kaufmann, Kraay y Zoido-Lobatón); Estado de derecho: 0,70 con MCO y 2,00 con variables instrumentales (Rodrik, Subramanian y Trebbi); +1 punto del índice de protección contra la expropiación: 0,94 log-puntos (Acemoglu, Johnson y Robinson) | **Efecto** de nivel a 25-30 años; peldaño 3, rango duplicado; el 2,00 implicaría para Colombia 13,7 veces el ingreso de Chile frente a 1,64 observado: no sirve como elasticidad de política | T02 P8; T08, Resumen 7 |
| Lo mismo, dentro de América Latina | En niveles de 2023, de 0,43 a 0,79 log-puntos por punto del WGI (17 países); en cambios 1996-2023, de −0,04 a 0,21, no distinto de cero | Cálculo propio, descriptivo | T02 P8.1 |
| Prueba de realidad para Colombia | El Estado de derecho subió 0,56 puntos entre 1996 y 2010: con la pendiente latinoamericana eso daría +0,31 log de ingreso; con Kaufmann y otros, +0,62 a +0,75; lo observado fue +0,22 (y ese +0,22 incluye precios, seguridad y política macro) | Descriptivo | T02 P8.1 |
| Rango propuesto para el modelo | 0,15 / 0,55 / 1,10 log-puntos por desviación estándar del WGI, en 25-30 años | Juicio del redactor de T02; peldaño 3 | T02 P8.2 |
| Cerrar un tercio de la brecha de Estado de derecho con Chile | +18 % a +36 % del PIB por habitante (nota del 9-dic: el banco de efectos, `rodrik-2004-estado-de-derecho`, lee el 0,69 a 0,80 de los MCO como asociación y el 2,0 de variables instrumentales como el preferido; rehecho, da +35 % a +42 % y +140 %; ver MED-33 de `datos/medidas_escenarios.json`) | **Techo** (alternativo, no se suma con otros) | T08, Resumen 10 |
| Capacidad municipal en red | Llevar a la mediana a los municipios con menos agencias estatales subiría la población fuera de pobreza de 57,1 % a 60,0 % sin la red y a 68,3 % con ella; servicios públicos de 53,3 % a ≈ 74 %; matrícula secundaria de 56,6 % a 76-82 %; entre 74,5 % y 90,2 % del efecto es de red (pendiente 0,02, error estándar 0,003) | **Efecto**; peldaño 2 (simulación de un modelo estructural con variables instrumentales coloniales, no un efecto observado) | T02 P6.1; Acemoglu, García-Jimeno y Robinson (2015) |
| Eficiencia burocrática | +1 desviación estándar: +4,75 puntos de inversión sobre PIB y de +0,5 a +1,3 puntos de crecimiento; con todos los controles el efecto en crecimiento se achica | **Efecto**; peldaño 3 | T02 P8; T08, Resumen 9 (Mauro 1995) |
| Auditorías | Las auditorías bajaron 8 puntos un faltante de 28 en el gasto en caminos (Indonesia) | **Efecto** (experimento); peldaño 3 | T08, Resumen 9 (Olken) |
| Confianza y crecimiento | ≈ 0,07 puntos de crecimiento anual por punto de confianza (×0,5 a ×2); el efecto directo se anula al controlar por la calidad jurídica | **Efecto**; peldaño 3 | T08, Resumen 8; T09, Resumen 6 |
| Mérito en la gerencia | Concurso de directores de hospital en Chile: mortalidad −8 % | **Efecto**; peldaño 3 | T04 P10 (Muñoz y Otero 2025) |
| Coordinación nación-territorio | Contratos Plan: 47 % de ejecución a los dos años y medio (entre 31 % y 69 %); Pactos Territoriales: 28 % ejecutado a los diez meses (autoinforme) | Sin efecto medido | T02, Resumen 5 (CONPES 3822 de 2014; DNP) |
| Gobernanza de Colombia | Efectividad del gobierno (WGI): −0,79 (2002), −0,03 (2010), −0,09 (2025), frente a una mediana latinoamericana de −0,16 (2023); Colombia entre los puestos 4 y 9 de 18 según el indicador | Dato (peldaño 1) | T02, Resumen 6 |
| Productividad | La PTF cae 0,15 % al año en 1970-2023 y 1,25 % al año en los noventa; explica entre 75 % y 92 % de la desaceleración del producto por ocupado tras 1979; su causa no está identificada (violencia y desigualdad reproducen cerca de la mitad en una regresión de series de tiempo en niveles de series I(1), del documento de trabajo de Cárdenas de 2001, ausente de su versión publicada de 2007 según la brecha 03, y la PTF también cayó en México, Brasil y Perú) | Dato y asociación | T08, Resumen 2 a 4 (PWT 11.0; Cárdenas 2001) |
| Conflicto | Entre 0,3 y 2,0 puntos de crecimiento al año (central de T08: 0,54); en niveles, −10 % (conflicto vasco) a −16 % (mafia en el sur de Italia) | Sin identificación causal en Colombia; los controles sintéticos son de otros países. **Techo** de peldaño 5 (brecha 03): lo identificado (plantas manufactureras) vale de 0 a 1-2 % del producto | T08, Resumen 5; brecha 03 |
| Cuánto más rica sería Colombia | Con la mediana de 10 pares latinoamericanos desde 1990: +30 % del PIB por habitante de 2025 (+24 % con Uruguay, +50 % con Chile); con Panamá, República Dominicana, Polonia o Corea: +78 % a +106 %; sin el colapso de la PTF de 1980-2000: +21 % a +48 % del producto por ocupado de 2000 | **Techos** alternativos, no se suman (cotas de coherencia: ×1,64 frente a Chile y ×2,0 frente a Panamá) | T08, Resumen 1 y 10 |

**Lectura.**

1. **La institucionalidad vale mucho en el largo plazo, pero las cifras entre países no son una promesa para un gobierno.** Entre países, una desviación estándar más de gobernanza se asocia con un ingreso entre 1,5 y 4 veces mayor (0,43 a 1,4 log-puntos según la muestra). Dentro de América Latina, mejorar el indicador entre 1996 y 2023 no se tradujo en un ingreso proporcionalmente mayor. El modelo debe usar el rango bajo-central-alto atenuado (0,15-0,55-1,10) con un horizonte de 25 a 30 años, y nunca aplicar el 2,00 de las variables instrumentales.
2. **La mejor evidencia colombiana del valor de las instituciones es local y de red.** La capacidad de un municipio depende de la de sus vecinos, y llevar a los rezagados a la mediana tiene un efecto de equilibrio entre 4 y 10 veces mayor que el directo (T02 P6.1). Es el contrafactual institucional con mejor respaldo del banco.
3. **Colombia sabe construir instituciones que funcionan cuando tienen mando, aislamiento y regla**: el Banco de la República, Hacienda y el DNP. Lo que falta es llevar esa calidad a la cadena de ejecución y al territorio, donde la eficacia del gobierno lleva quince años estancada.
4. **La coordinación no tiene precio medido.** Los instrumentos nación-territorio (Contratos Plan, Pactos Territoriales, CONPES, SINERGIA) muestran ejecución parcial y autorreportes, sin una sola evaluación de impacto (T02, Resumen 13). En el modelo, su valor entra como intervalo ancho y marcado.

---

## Límites de esta síntesis

- **Los pesos son juicios de 15 autores distintos**, ajustados por sus verificadores. Las comparaciones entre planes son gruesas; los conteos de la sección 2 cuentan juicios, no miden culpas.
- **Hay un sesgo de datos:** antes de 2000 no hay series de ejecución ni de confianza (la primera encuesta de opinión nacional abierta es de 1996), así que los planes viejos pueden subestimar la ejecución, la coordinación y el incumplimiento como causas.
- **La clasificación de los choques sigue el criterio de T07 P3**; el balance de la sección 2.2 cambia con ella, y su sensibilidad está dicha.
- **La fuga no está medida**: todo lo que se dice de corrupción es piso o señal.
- **La atribución de los logros sociales a los planes está abierta** (sobre todo en 2010-2014 y 2022-2026: ¿plan o ciclo?).
- **Varias cifras vienen de prensa que cita informes oficiales sin abrir** (obras inconclusas, algunas de la certificación y de la expansión armada de 2022-2026), y así se marcan en las fichas.
- **Las brechas tienen sus propios límites.** Las ocho notas del 5-dic se hicieron con la búsqueda web agotada (solo URL directas, API y repositorios), su verificación la hizo el mismo agente que las escribió y varias cifras vienen solo del resumen de un estudio; lo que no pudieron abrir está en `investigacion/README.md`. El rasero común de la brecha 04 es una propuesta sin doble codificación ciega.
- **El plan de 2026 es prospectivo.** Las filas de 2022-2026 y 2026-2030 quedan en el laboratorio local hasta la revisión de la decisión D11.

---

## Fichas y fuentes citadas

### Archivos del repositorio

- **Fichas de plan** (`investigacion/pnd/`): `1970-las-cuatro-estrategias.md`, `1974-para-cerrar-la-brecha.md`, `1978-plan-de-integracion-nacional.md`, `1982-cambio-con-equidad.md`, `1986-plan-de-economia-social.md`, `1990-la-revolucion-pacifica.md`, `1994-el-salto-social.md`, `1998-cambio-para-construir-la-paz.md`, `2002-hacia-un-estado-comunitario.md`, `2006-estado-comunitario-desarrollo-para-todos.md`, `2010-prosperidad-para-todos.md`, `2014-todos-por-un-nuevo-pais.md`, `2018-pacto-por-colombia-pacto-por-la-equidad.md`, `2022-colombia-potencia-mundial-de-la-vida.md`, `2026-gobierno-2026-2030.md`. Secciones usadas: 1, 4, 5, 11, 12, lecciones y «Verificación».
- **Fichas temáticas** (`investigacion/temas/`): `T01-marco-de-juego.md`, `T02-instituciones-y-coordinacion.md`, `T03-la-plata-publica.md`, `T04-los-funcionarios.md`, `T05-saltarse-las-reglas.md`, `T06-economia-politica-y-gobernabilidad.md`, `T07-fuerzas-exogenas-y-grupos-de-presion.md`, `T08-comparacion-y-contrafactuales-cuantitativos.md`, `T09-confianza-y-cooperacion.md`, `T10-medidas-que-funcionaron.md`, `T11-riqueza-y-distribucion.md`, `T12-conflicto-y-economias-ilegales.md`, `T13-del-plan-a-la-obra.md`, `T14-descentralizacion-y-territorio.md`.
- **Datos** (`datos/`): D1 `wdi_wgi.json`, D2 `pwt_maddison.json`, D3 `colombia_historico.json`, D4 `choques_exogenos.json`, D5 `politica_gobernabilidad.json` (series `reformas_tributarias_1970_2026` y `ministros_hacienda_titulares_por_gobierno`), con sus notas `.md`.
- **Arquitectura:** `docs/ARQUITECTURA-MOTOR.md`, §1, §2.1 a §2.3, §2.7 y §3.
- **Brechas** (`investigacion/brechas/`, integradas el 5-dic-2026): `01-canal-hacia-la-distribucion.md`, `02-evidencia-y-costo-de-las-medidas.md`, `03-ancla-identificada-del-conflicto.md`, `04-rasero-comun-de-causas-y-metas.md`, `05-separacion-de-choques-exogenos.md`, `06-series-del-estado-por-dentro.md`, `07-calibracion-de-los-ejes-de-escenario.md`, `08-canales-fiscales-de-m2.md`.

### Fuentes originales más usadas (la referencia completa y la URL están en la ficha indicada)

- **Historia fiscal y de los planes:** Junguito y Rincón (2004), *La política fiscal en el siglo XX en Colombia*, Banco de la República (`pnd/1970`, `1974`, `1978`, `1994`; T01); Caballero Argáez (1986) (`pnd/1970`; T01); Jaramillo (1979), *Revista del Banco de la República* (`pnd/1974`; T07); Berry y Thoumi, y Berry, Thoumi y Zerda (`pnd/1974`, `1978`); Clavijo (`pnd/1978`); Ocampo y Lora, y Perry (1984) (`pnd/1982`); Wiesner (1979) (`pnd/1978`); Morales Castro (2023) (`pnd/1970`); documentos de los planes del DNP y sus leyes (508/1999, 812/2003, 1151/2007, 1450/2011, 1753/2015, 1955/2019, 2294/2023); CONPES 3020, 3100, 3822 y 4208; Balances de Resultados e Informes al Congreso del DNP (fichas de plan; T02; T13).
- **Ejecución y plata:** MinHacienda, Portal de Transparencia Económica (ejecución del PGN 2000-2026, rezago presupuestal y pérdidas de apropiación) (T13; T03; T04); CARF, Informes al Congreso 2023-II y abril de 2026 (T01; T03; `pnd/2022`); Marco Fiscal de Mediano Plazo 2019 (T13); FMI (2018), *Country Report* 18/250 (T13); Contraloría, auditoría de desempeño al programa 4G (CGR-CDSI-012, 2020) y diagnóstico de obras inconclusas, vía prensa (T13); Auditoría General de la República, hallazgos fiscales, y SECOP II en datos.gov.co (T13; T03; T06); Banco Mundial (2022), sobre compras públicas (T13); DNP, *Balance de Resultados 2014* con la evaluación de Fedesarrollo al SGR (T13; T14; `pnd/2010`); BID (2018), *Mejor gasto para mejores vidas*, secundaria (T03).
- **Funcionarios:** Función Pública, *Plan Anual de Vacantes 2025* (T04; T01); Fergusson, Harker, Molina y Yamín (2023) (T04); Evans y Rauch (1999) y la base de Hanson y Sigman (T04); Muñoz y Otero (2025), *American Economic Review* (T04).
- **Choques y presiones:** Echavarría, González, López y Rodríguez (2012), Banco de la República, Borrador 728 (T07); Hernández (2013), *Revista CEPAL* 110 (T07); Dube y Vargas (borrador de 2008; 2013) y Dube y Naidu (2015) (T07; T12); GAO-09-71 (2008) (T07); Pink Sheet del Banco Mundial, FRED y WDI (T07; D1; D4); carta de intención al FMI del 3-dic-1999 (T07).
- **Cumplimiento y confianza:** Kugler y Kugler (2008), NBER WP 13855 (T05; T10); Ortega y Scartascini (2015), IDB-WP-627 (T05); Mondragón-Vélez, Peña y Wills (2010) (T05); García Villegas (2009, 2015) y García Villegas y Espinosa (2013) (T05); Fernández y Villar (2017), Bernal y otros (2017), Morales y Medina (2017) y Kugler, Kugler y Herrera-Prada (2017) (T05; T10); CEPAL (2020), Serie Macroeconomía del Desarrollo 215 (T05); DANE (GEIH, EMICRON, ECP 2019-2023, ECSC 2024) (T05; T09); Latinobarómetro 2023, LAPOP y Encuesta Mundial de Valores (T05; T09); Cárdenas y coautores, y Cárdenas y Ostrom (T09); Daude, Gutiérrez y Melguizo (2012) (T05).
- **Medidas que funcionaron:** Attanasio y otros (2005, 2021); Smith (IPA, 2022); Londoño-Vélez, Rodríguez, Sánchez y Álvarez (2022); Cerdá y otros (2012); CESED-Uniandes (2024) sobre la evaluación del PNIS (T10).
- **De las brechas:** Martínez Pabón, Meléndez y Peña-Tenjo (2021), CEQ WP 107; Rozo (2018) y su fe de erratas (REStat 108(3): 862, 2026); Cárdenas (2007), *Ensayos sobre Política Económica* 25(53); Echavarría y otros (2012), Borrador 728, relectura; Fernández, González y Rodríguez (2015), Borrador 915; Gruss (2014), FMI WP/14/154; Melo León y otros (2020), DNP; Contraloría, CHIP histórico (`i4a7-qxuj`) y CUIPO (`d9mu-h6ar`, `4f7r-epif`) en datos.gov.co; MinHacienda, PTE (ejecución del PGN 2000-2026); Bandiera, Prat y Valletti (2009); Gallego, Prem y Vargas (2020); Gulzar, Rueda y Ruiz (2021); Encuesta de Cultura Ciudadana 2009-2019 (MEData); Daude, Gutiérrez y Melguizo (2013); Sugawara (2014); Frankel, Végh y Vuletin (2013); Restrepo-Ángel, Rincón-Castro y Ospina-Tejeiro (2020).
- **Instituciones, productividad y conflicto:** Acemoglu, García-Jimeno y Robinson (2015), NBER WP 19813 (T02; T13); Kaufmann, Kraay y Zoido-Lobatón (1999); Rodrik, Subramanian y Trebbi (2004); Acemoglu, Johnson y Robinson (2001); Mauro (1995); Olken (2007); Knack y Keefer (1997); Algan y Cahuc (2010) (T02; T08); Cárdenas (2001), CID WP 83 (T08); Penn World Table 11.0 y Maddison 2023 (T08; D2); UCDP, UNODC-SIMCI, RUV y Comisión de la Verdad (T12); Alvaredo y Londoño-Vélez (2013) (T11).
