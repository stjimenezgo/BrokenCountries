# Arquitectura del motor: modelos acoplados sobre una escalera de evidencia


> **Cifras vigentes (9-dic-2026).** Tras las respuestas de Edwin del 9-dic, el diseño tiene 12 motores, 371 ecuaciones y 960 parámetros (`datos/ecuaciones_motores.json`, campo `conteo`); donde este documento diga 369 y 950, son las del 8-dic.

> 5-dic-2026 · Rama `contrafactuales-pnd`. Lo escribe el arquitecto jefe a partir de cuatro propuestas (A refinar, B rehacer como multiactor, C modelos acoplados, D evidencia primero) y tres juicios (validez, utilidad para Edwin, factibilidad). **Versión corregida tras la revisión del equipo rojo:** 26 problemas, 24 de ellos de gravedad 3 o más. La sección final dice cómo quedó cada uno y qué sigue abierto. Antecedente: `docs/DIAGNOSTICO-MOTOR.md`. Este documento no cambia código ni toca `main`.

> **Actualizado el 8-dic-2026.** Edwin respondió las decisiones D1 a D11, D12 y D13 y las preguntas de ecuaciones que tocan este documento (`docs/DECISIONES-EDWIN.md`; aquí «pregunta N» es la pregunta N de la sección 9 de `docs/ECUACIONES-MOTORES.md`). Pidió además dos cosas nuevas: el acople con peso aleatorio entre motores (A1) y la copia de conductas con modelos fractales (F1 a F3). Entra un motor nuevo, M11 (sistema financiero, decisión D8): el conjunto pasa de 11 a 12 motores, de 313 a 369 ecuaciones y de 748 a 950 parámetros, y el paso anual de 10 a 11 pasos. Cada cambio de este documento lleva la marca «8-dic» y la historia del 5-dic se conserva; el resumen está en la última sección, «Cambios del 8-dic». Las ecuaciones y el contrato completos están en `docs/ECUACIONES-MOTORES.md` y en `datos/ecuaciones_motores.json`.

## 1. La recomendación en una página

**Veredicto: híbrido, y más modesto que en la primera versión.** No se refina el motor de Steven hasta que recorra 1970-2026, y tampoco se rehace todo como un gran modelo de actores. Alrededor del motor se construye un conjunto de modelos acoplados, anclados en la historia observada. El motor de Steven queda entero, como un zoom de 10 años que sirve para comparar contra su propio statu quo, no para dar probabilidades.

**A la duda de Edwin, «¿tiene el motor la potencia?»: como está, no.** Es un buen laboratorio de mecanismos, pero no da buenas respuestas de largo plazo, y tampoco probabilidades de crisis confiables a 10 años. Lo medí hoy sobre `main` 03de00f, con la política de hoy y sin reacción del gobierno:

- **A 56 años** (224 trimestres) quiebra en 20 de 20 partidas. El primer default llega en el trimestre 41 de mediana, y la partida termina con desempleo de 18 % y deuda de 141 % del PIB, también de mediana. Colombia no quebró en esos años.
- **A 10 años** (40 trimestres, el horizonte del zoom), con 800 semillas, cae en default en 36 % de las partidas y en estallido en 51 %. Un tercio de las partidas quiebra sin que nadie haga nada.

Además, el motor no mide la riqueza a precios constantes y no tiene historia, actores políticos, territorio ni la plata por dentro (limitaciones L1 a L8 del diagnóstico). Su cómputo no es problema: 41 milisegundos por partida de 56 años. El de la cadena completa que se propone aquí no está medido, y se mide antes de prometer mallas y ensambles grandes (sección 2.8).

**¿Un conjunto de modelos que interactúen según las tendencias de la sociedad y la disputa por el territorio, con alianzas? Sí, con cuatro condiciones:**

1. **Acoplados por contrato, en un mismo reloj anual.** No son modelos sueltos que se pasan resultados una vez. Cada variable compartida tiene un solo módulo dueño, con su unidad, su rango y su valor neutro.
2. **Cada modelo se valida solo antes de acoplarse**, con datos reales como entrada y con pruebas que un modelo trivial no pase.
3. **Un estudio, un rol.** Un estudio fija un parámetro, o calibra, o valida; nunca dos de esas cosas. Una prueba automática lo vigila. En la primera versión, siete estudios tenían doble rol, y varias pruebas habrían dado verde por construcción.
4. **Las alianzas entran de últimas, y prometen menos.** El catálogo de la fase 1 trae 105 registros de alianza o ruptura (1956-2026), pero sus dos archivos se solapan: al menos 21 pares son el mismo hecho, así que quedan a lo sumo unos 83 hechos distintos, y menos familias. Para medios hay 2 episodios, ambos antes de 2013, y para iglesias 4, con uno solo admisible para validar. Y solo un tipo de alianza tiene un efecto medido en Colombia: el político–armado contrainsurgente (sección 2.5). Por eso Q8b entrega un **semáforo** de quién se alía, cuándo y con qué riesgo, con cifras de impacto solo para ese tipo.

**Cómo funciona, en cuatro ideas:**

- **La línea base es lo que pasó.** El modelo no reinventa 56 años: parte de la historia observada y calcula solo la diferencia que haría un cambio (historia + Δ). Como el Δ es lo que se responde, el Δ también se valida, contra cambios de política que sí ocurrieron y tienen una estimación independiente (sección 2.1).
- **Cada cifra sube por una escalera de evidencia** (dato, efecto medido en Colombia, efecto medido en otro país, dinámica calibrada, agentes) y se publica partida en tres: lo que es **contabilidad**, lo que es **efecto medido** y lo que agrega la **dinámica del modelo**. Solo esta última lleva calidad (sección 2.2).
- **Los agentes deciden «si»; la evidencia dice «cuánto».** Sin estudio no hay cifra: el efecto se muestra como un intervalo ancho y marcado, no como cero.
- **Las pruebas las sella un tercero.** Los patrones y las predicciones se entregan con su huella a alguien distinto de quien construye. La única prueba de verdad ciega, la prospectiva de 2027-2028, se publica con fecha (decisión D9).

**Orden de los jueces.** Cada juez usó sus propios pesos, y los tres son agentes del mismo modelo que escribió las propuestas, así que sus errores pueden ir juntos. La diferencia entre D y C cabe en lo que cambiarían otros pesos. Por eso se muestra solo el orden:

| Propuesta | Juez 1 · validez | Juez 2 · utilidad para Edwin | Juez 3 · factibilidad |
|---|---|---|---|
| D · Escalera de evidencia | 1.° | 2.° | 1.° |
| C · Archipiélago (modelos acoplados) | 3.° | 1.° | 2.° |
| A · Refinar el motor de Steven | 2.° | 3.° | 3.° |
| B · Rehacer como modelo multiactor | 4.° | 4.° | 4.° |

Dos jueces pusieron primera a D y uno a C. Los tres pusieron última a B, y los tres recomendaron injertos en vez de una propuesta entera.

**La ganadora y sus injertos.**

- **D es la columna:** decide cómo se produce y se reporta cada cifra.
- **C pone la ingeniería:** contrato por variable y validación por partes.
- **A pone el trato al motor de Steven** (enganches en neutro y huella) y la vista por dentro de la plata: el embudo de cada peso, con la fuga como cota y no como hallazgo.
- **B pone el territorio y la disciplina de validación:** vector de control, bóveda, modelos nulos y poda de lo que no aporta.

El detalle está en el anexo A.

**Por qué no las otras enteras:**

- **Refinar (A)** pone en el camino crítico un cierre de crecimiento que aún no funciona. Con cierre y regla fiscal juntos, A midió 13 de 20 defaults y 0,37 % de crecimiento al año, frente a 1,94 % observado; con φ = 1, el cierre explota.
- **Rehacer (B)** tiene 74 parámetros libres para 31 patrones, y sin otra capa no responde cuánto más rica sería Colombia.
- **C sola** deja sin especificar cómo correr el motor de Steven en épocas viejas («presets por época»). Además apuesta por una negociación de tipo KTAB con 14 actores y por 20.000 agentes de opinión, ambos con poca validación.

**Qué se puede responder y cuándo** (sección 7; las duraciones son estimaciones):

- **En 2 a 4 semanas:** Q1 y Q2 descriptivas, con fuentes, y un **atlas descriptivo**, sin modelo, de quién controló qué territorio y qué alianzas hubo (paquetes de replicación de 1988-2005, SIMCI, UCDP y el catálogo depurado).
- **A las 12 semanas, como tope:** la primera versión de Q1 (contabilidad y embudo con la ejecución y la rigidez observadas; la fuga como cota), de Q2a (choques exógenos con rango) y de Q8a (un modelo mínimo de control por departamento). Si algo no está listo, se corta en el orden que fija la sección 7 y se entrega lo demás.
- **Entre las semanas 13 y 30:** Q1 por dentro, Q3 a Q7, y Q8a por municipio si llegan los datos.
- **Entre las semanas 29 y 35:** Q8b, el semáforo de alianzas.

**Actualizado el 8-dic.** La recomendación sigue en pie: Edwin aceptó el híbrido (D1: el motor actual queda solo como prueba de estrés) y que las alianzas sean un semáforo (D5). Cambian cuatro cosas. (1) Hay un motor más, M11, para bancos, vivienda indexada y crisis (D8, que el panel había recomendado dejar para después). (2) Los enlaces entre motores pueden llevar un peso aleatorio (A1) y las conductas de imitación una copia autosimilar, con memoria larga y cascadas de cola pesada (F1 a F3); en neutro devuelven exactamente lo de hoy, y mientras no haya datos municipales entran como intervalos sin evidencia (sección 2.1, «Operadores comunes»). (3) Los mapas públicos van por municipio y la capa pública llega a todos los gobiernos (D7 y D11, que apartan a Edwin de la recomendación del panel); la regla de no afirmar delitos sin fallo o informe oficial sigue. (4) Los escenarios llevan un clima que se acrecienta y la IA generativa como tecnología central (preguntas 10 y 11). Los plazos de este apartado no se recalcularon: la estimación de M11 (4 a 6 semanas más) se cuenta en la sección 7.

## 2. La arquitectura

### 2.1 Ocho reglas de diseño

1. **La línea base es lo que pasó, y el Δ también se valida.** Cada módulo anual corre con las entradas observadas y con unas *cuñas*: la parte de cada serie que el modelo no explica, como en la contabilidad de ciclos de Chari, Kehoe y McGrattan (2007). Con las cuñas año a año, la corrida base reproduce la historia. Un contrafactual conserva las mismas cuñas y cambia una palanca, y su efecto es la diferencia entre las dos corridas, con los mismos parámetros: **historia + Δ**.
   - **Trampa 1: con cuñas, cualquier modelo «reproduce» la historia.** Por eso hay dos pruebas, y una respuesta sale como cifra solo si pasa las dos:
     - **prueba de estructura**, sin las cuñas año a año, solo con su promedio del periodo de calibración. Mide si el modelo explica la historia por sí mismo. Si la cuña de una serie explica más de la mitad de su variación, o tiene tendencia, el módulo no explica esa serie y sus contrafactuales bajan de calidad;
     - **prueba de Δ**, con exactamente la configuración de cuñas con que se responde (año a año). El modelo reproduce hacia atrás el efecto de cambios de política que sí ocurrieron (la rebaja de parafiscales de 2012, la regla fiscal de 2011, las reformas tributarias de 2012 y 2016), y se compara con estimaciones cuasiexperimentales que no se usaron en el banco.
   - **Trampa 2: la resta no siempre cancela el error.** Eso supone un error aditivo que no depende del estado, y hay umbrales que lo amplifican (el grado de inversión, la regla fiscal, el default). Por eso cada Δ se publica con su sensibilidad a la forma de la cuña: aditiva o proporcional, y congelada en su promedio o año a año. Si el Δ cambia de signo entre esas formas, no se publica como cifra.
   - **Trampa 3: la cuña puede cambiar con la política** (la crítica de Lucas). No hay prueba de que no cambie, y en cada respuesta se declara como supuesto. Una crítica metodológica a la contabilidad de ciclos (Christiano y Davis 2006) queda por verificar.
2. **Cada cifra sube por la escalera de evidencia** (sección 2.2) y se queda en el peldaño más bajo que alcance para responder.
3. **Un dueño por variable.** Cada variable compartida la escribe un solo módulo; los demás solo la leen. El contrato dice su unidad, su rango, su valor neutro y su peldaño. (8-dic: M11 y los operadores comunes suman variables al contrato; las de M0 y M10 que van fuera del paso son `m0.red`, `m0.parametros_a1_f` y `m10.pesos`. La lista completa, con dueño y lectores, está en `datos/ecuaciones_motores.json` y en `docs/ECUACIONES-MOTORES.md`, sección 5.)
4. **Validar por partes antes de juntar.** Cada módulo corre primero *forzado*: con entradas observadas, no con lo que calculan los otros. Solo si reproduce sus patrones se acopla, y entonces se mide cuánto cambia al acoplarlo. Un módulo que no pase su prueba forzada en dos intentos se degrada a escenario exógeno.
5. **Los agentes deciden «si»; la evidencia dice «cuánto».** Un efecto sin estudio no es cero. En las respuestas entra como un intervalo ancho y simétrico, con calidad baja y la marca «sin evidencia». El valor neutro, que apaga el mecanismo, solo se usa para la huella y para la prueba de neutralidad. (8-dic, pregunta 7, M0.6: cuando la contabilidad o la definición fijan el signo del efecto, el intervalo «sin dato» va de cero al techo y no es simétrico, con la misma marca «sin evidencia». Es el caso del gasto fiscal por la migración venezolana, de 0 a 0,5 % del PIB; no lo es la plata que se reparte por cuota, cuyo signo no lo fija la contabilidad. Un signo que sale de una teoría o de un juicio político no cuenta.)
6. **Un estudio, un rol.** Cada estudio tiene un solo rol en todo el sistema:
   - **ancla:** fija un parámetro con su rango, y no se usa para probar nada;
   - **patrón de calibración:** el modelo ajusta sus libres para reproducirlo;
   - **patrón reservado:** solo valida, y nunca fija ni ajusta nada.

   El registro va en `datos/procedencia.json`, y una prueba automática (`tools/procedencia.js`), que corre junto con la huella, falla si un estudio aparece con dos roles.
7. **Las pruebas no las sella ni las corre quien construye.** La huella de `patrones.json` y de las predicciones de cada bóveda se entrega a un tercero antes de abrirla, y la abre y la corre alguien distinto del constructor (decisión D9). Aun así, las bóvedas de 2006-2026 no son ciegas, porque quien diseña ya conoce esos años: se llaman «fuera de la muestra de calibración», no «fuera de muestra ciega». La única prueba ciega es la prospectiva de 2027-2028, que se publica con fecha (sección 4.2). (8-dic, D9: el sello lo guarda Edwin o Steven, siempre alguien que no construye.)
8. **El trabajo de Steven queda intacto:** enganches con valor neutro, un generador de azar por módulo, la huella de `tools/regresion.js` en cada cambio, y rama con pull request (sección 6).

**Operadores comunes (8-dic).** Por el pedido nuevo de Edwin, M10 define una sola vez cuatro operadores (M10.A1, M10.F1, M10.F2 y M10.F3, sección G de `docs/motores/M10-coordinador.md`) y los demás motores los usan con las mismas letras. No cambian la numeración de las ocho reglas: son maneras de acoplar y de copiar que cumplen las reglas 3, 5 y 7 y la regla 4.5. Todos tienen un valor neutro que devuelve exactamente las ecuaciones del 5-dic (se prueba con la huella).

- **A1 · peso aleatorio de un enlace de conducta.** Hasta el 5-dic, cada enlace entre motores era «hidráulico»: el receptor usaba lo que el emisor entregaba. Con A1, si el receptor *reacciona* a la variable como señal (enlace de conducta), usa v_rec = v⁰ + ω · (v − v⁰), donde v⁰ es el valor neutro o de referencia de esa entrada y ω es un peso de media 1 que cambia cada año con memoria (φ), con un factor común por motor emisor (ρ_c) y con cortes ocasionales: con probabilidad π el enlace no pasa ese año y llega v⁰. ω nunca cambia el signo del efecto: lo escala y, en un corte, lo anula. Si el receptor *suma* la variable en una identidad que comparte con el emisor (plata, presupuesto, población) o la recibe como dato, regla o configuración, el enlace es **contable** y queda con σ = 0 siempre: la plata debe cuadrar. M10 clasificó así las 92 aristas del 5-dic: 40 de conducta y 52 contables (`datos/acople_aleatorio.json`); las de M11 se clasifican con el mismo criterio. Base y contrafactual comparten los sorteos (semillas pareadas), así que el Δ de cada semilla es la respuesta de la medida a ese acople.
  - **Neutro:** σ = 0 y π = 0, que es el acople de hoy y no consume sorteos.
  - **Evidencia:** σ se estima por clase de enlaces con la dispersión del efecto entre episodios observados (al menos 10 por clase). Sin episodios es un rango de sensibilidad de peldaño 5 (σ de 0 a 0,5, φ de 0 a 0,9, π de 0 a 0,3 y ρ_c de 0 a 0,5) que ensancha las bandas y no decide el orden de las medidas.
  - **Prueba de rechazo:** si la cobertura de las bandas fuera de muestra (bóveda 2013-2024) no mejora frente a σ = 0, σ vuelve a 0.
  - **Hacia el zoom (resolución de la integración, 8-dic):** M10 dejó todas las flechas hacia M9 con σ = 0, «para no mezclar dos azares», y el diseño de M9 aplicó A1 a ocho enlaces de conducta. Regla: A1 hacia M9 corre solo en el mapa de exploración; en todas las demás respuestas, σ = 0 hacia M9, y el azar del zoom son sus semillas pareadas. En neutro las dos lecturas coinciden, y la tabla de M9.41 queda como la clasificación de conducta para cuando se prenda.
- **F1 · red autosimilar: a quién se copia.** Lo que una unidad copia es un promedio de lo que hicieron las demás el año anterior, con pesos que suman 1 y caen como una potencia de la distancia, w_ij ∝ (d_ij + d_0)^(−α), anidados en municipio ⊂ subregión ⊂ departamento ⊂ nación con la misma regla en cada nivel. Con α grande solo cuentan los vecinos (el caso de hoy); con α chico, el contagio es nacional. La distancia puede ser geográfica, de red (vías, comercio, migración) o social (cohorte, grupo). **Neutro:** α = ∞, la vecindad de hoy exacta.
- **F2 · memoria larga.** Lo que se copia depende de toda la historia, con pesos que caen como una potencia: diferencia fraccional (1 − L)^δ con δ = H − 1/2, truncada a K años; para la adopción, un Bass de orden fraccional. **Neutro:** δ = 0 (H = 1/2), que devuelve el AR o el Bass de hoy.
- **F3 · cascadas de cola pesada.** Umbrales heterogéneos sobre la red de F1: el tamaño de las cascadas sigue una potencia, P(S > s) ∝ s^(−(τ−1)), dentro de un rango, y τ se contrasta con los tamaños observados (protestas, olas de violencia, conversiones, retiros de depósitos). **Neutro:** los umbrales de hoy (una fracción η = 0 de umbral uniforme).
- **Evidencia y rechazo de F1 a F3.** No hay α, H ni τ medidos en Colombia. Mientras no lleguen los datos municipales (microdatos del CINEP, MinTIC, SIMCI, CNMH y HRDAG, Superfinanciera), entran como intervalos sin evidencia (peldaño 5) o, con estudios de otros países, como peldaño 3 con el rango doble. M0.22 dice de dónde sale cada valor, cuántos episodios hacen falta y cómo se evita contar dos veces la dispersión entre contextos (el intervalo de la media con σ, o el de predicción con σ = 0). Prueba de rechazo común: si la versión fractal no le gana a la de hoy fuera de muestra, queda solo como prueba de sensibilidad. Ningún parámetro de estos operadores es libre (sección 4.5).
- **Quién los usa.** F1 y F2 en M1 (Bass en red y con memoria, M1.19 y M1.20); F1 y F3 en M4 (contagio y olas de violencia; F2 no se agrega, porque su cadena es de estados categóricos), F1, F2 y F3 en M5 (protesta y paro nacional), M6 (reproche de los pares: F1 y F2), M7 (adopción, ideas, conversión religiosa y umbrales), M8 (arrastre entre actores: F1 y F3), M9 (norma social del zoom: F1 y F2) y M11 (corridas de depósitos, si la capa de entidades está prendida: F1 y F3). A1 llega a M2, M4, M5, M6, M7, M8, M9 (solo en exploración) y M11.
- **Costo.** A1 pide más semillas (de 5 a 20 por juego de parámetros) y cuadruplica las corridas de la malla de medidas de M10 (sección 2.8).

**Neutralidad.** Los actores son funciones (gobierno, oposición, armado contrainsurgente…), no partidos ni personas, y todos siguen las mismas reglas. Antes de que un dato entre al modelo, una capa de anonimización cambia nombres por rol y periodo. Un hecho ilegal entra solo con un fallo **sobre el hecho**, no sobre una norma, o con un informe oficial. Pero lo que llega a fallo depende de lo que las cortes investigaron: la falta de fallo no prueba que el hecho no ocurrió, y las cortes y los órganos de control no son árbitros perfectos. Detectan con error y tienen sus propios incentivos (secciones 2.4 y 2.5).

### 2.2 La escalera de evidencia

| Peldaño | Qué es | Ejemplo | Cómo se publica |
|---|---|---|---|
| 1 · Dato y contabilidad | Series oficiales e identidades contables | La deuda por la identidad fiscal; lo prometido frente a lo logrado en una ficha | Cifra con fuente |
| 2 · Efecto medido en Colombia | Experimentos, cuasiexperimentos y paneles municipales | Alzas de aportes de nómina y empleo formal (Kugler y Kugler 2009); forma de entregar los avisos de la DIAN y pago (Ortega y Scartascini 2020) | Rango del estudio |
| 3 · Efecto medido en otro país | Se usa con el rango duplicado | Confianza e ingreso (Algan y Cahuc 2010); redes sociales y protesta (Enikolopov y otros 2020) | Rango ancho |
| 4 · Dinámica calibrada | Suma los efectos y los propaga en el tiempo | Nación (M2); Estado por dentro (M3) | Rango del ensamble y de las variantes |
| 5 · Agentes sin efecto medido | Decisiones estratégicas sin precedente | Una alianza que nunca se ha visto | «Exploración», sin cifra para decidir |

Un resultado vale lo que su insumo más débil: si usa un efecto de peldaño 3, se publica como peldaño 3 o peor. Cada orden de medidas dice qué parte depende de efectos de peldaño 3 o 5.

**Tres partes por cifra, no una etiqueta.** La primera versión calificaba cada respuesta como alta, media o baja según el acuerdo del ensamble y de las variantes de estructura. Eso mide consistencia interna, no verdad: las variantes son todas de la misma familia y comparten datos y cuñas, así que un error compartido da 100 % de acuerdo. Ahora cada cifra se parte en tres:

- **Contabilidad:** lo que sale de datos e identidades. No tiene incertidumbre de modelo, solo la de los datos. Ejemplo: cuánto de la deuda de 2020 se explica por el déficit observado.
- **Efecto medido:** lo que viene de un estudio, con el rango del estudio y su peldaño.
- **Dinámica del modelo:** lo que agrega la propagación del modelo. Solo esta parte lleva calidad:
  - **alta:** pasó su bóveda **y** coincide, en dirección y orden de magnitud, con un modelo de otra familia que use los mismos choques (proyecciones locales o un VAR);
  - **media:** la dirección se sostiene en el ensamble y en todas las variantes, pero sin ese contraste o con un rango ancho;
  - **baja:** muestra mecanismos posibles y no da cifras para decidir.

A Edwin se le muestra el rango entre variantes, no un porcentaje de acuerdo. La calidad se declara por pregunta y se vuelve a calificar después de validar.

### 2.3 Los módulos

| Módulo | Qué representa | Escala · paso | Origen | Libres (tope) | Etapa |
|---|---|---|---|---|---|
| M0 · Banco de evidencia | Series, efectos con rango, procedencia y patrones preregistrados. No simula (8-dic: suma M0.22, la regla de los parámetros de A1 y F1 a F3) | — | nuevo | 0 | E0 |
| M1 · Reloj | Choques en tres clases, eventos con fecha, reglas de juego y tecnología | Nacional, con exposición municipal · anual | adapta `exogenous` de Steven | 0 | E1 |
| M2 · Nación | Crecimiento a precios constantes, fisco, deuda, sector externo y distribución | Nacional · anual | nuevo | 8 | E1 |
| M3 · Estado por dentro | Del plan a la obra: rigidez y ejecución observadas, asignación y la fuga como cota | Nación y grupos de municipios · anual | nuevo (embudo contable en E1; PPI en E2) | 3, ninguno es la fuga | E1 y E2 |
| M4 · Territorio | Control y favorabilidad; violencia, coca y rentas | 33 departamentos en E1; ~1.100 municipios en E3, si hay datos · anual | nuevo | 5 | E1 y E3 |
| M5 · Política | Aprobación, reformas, cortes, elecciones y protesta | Nacional y departamental · anual | adapta aprobación, elecciones y paros de Steven | 2 | E4 |
| M6 · Normas y confianza | Por qué se cumple o no; legitimidad y confianza | Regional · anual | nuevo | 2 | E2 |
| M7 · Tendencias | Urbanización, educación, religión, medios, digitalización, migración y movimientos | Nacional y departamental · anual | nuevo | 0 | E5 |
| M8 · Actores y alianzas | Quién se alía con quién, cuándo y con qué riesgo | Nacional y ~20 subregiones · anual | nuevo | 1: el multiplicador político–armado | E5 |
| M9 · Zoom de Steven | El motor actual como prueba de estrés fiscal a 10 años, en diferencias pareadas (8-dic, D1: solo como prueba, siempre pareado con su statu quo) | 6 regiones, ~124 empresas · trimestral | reusa | 0 nuevos | E1 y E4 |
| M10 · Coordinador | Contrato, modos, experimentos, escenarios y tablero de calidad (8-dic: define A1 y F1 a F3 y clasifica las aristas) | Todo · fuera del paso | adapta `experiments.js` | — | E0 a E6 |
| M11 · Sistema financiero (8-dic, D8) | Bancos, vivienda indexada (UPAC y UVR), crisis, rescates y bancarización | Nacional, por tipo de entidad (con una capa opcional de entidades) · anual | nuevo | 1: θ_H (tope 2) | E1 y E4 (por fijar) |

**21 libres nominales, y esa no es la cuenta que importa.** Frente a ellos hay 18 patrones de calibración (unos 60 criterios, por recontar al fijar `patrones.json`) y 11 reservados solo para validar (sección 4). Pero el modelo tiene muchas más perillas que sus libres: unos 200 a 300 coeficientes de la cadena oculta, cientos de factores de PPI, las ecuaciones estimadas de M5, unos 25 anclados y unos 120 efectos con rango, las variantes de estructura, las tolerancias y las decisiones de qué se publica y cómo se llama. La sección 4.5 dice cómo se cuentan los parámetros efectivos y cómo se fijan de antemano las decisiones de reporte. (8-dic: con el libre de M11 los nominales pasan a 22 y los patrones a 39: 20 de calibración y 18 reservados; sección 4.5.)

**M0 · Banco de evidencia, procedencia y patrones.**

- `datos/series/`: unas 60 series nacionales de 1970 a 2025, con fuente y cortes marcados: bases de las cuentas nacionales, pobreza en 2002 y 2018, y el salto del peso del agro en el WDI entre 1999 y 2000 (de 13,0 % a 8,3 %), que es un cambio de base y no de estructura.
- `datos/efectos.json`: cada efecto lleva variable, unidad, rango bajo-central-alto, diseño (experimental, cuasiexperimental, observacional u opinión), lugar y periodo, fuente con **cita literal de la página y la tabla**, peldaño y **un solo canal del modelo**. Un efecto, un canal: así no se cuenta dos veces el mismo mecanismo.
  - Si varios estudios miden lo mismo, se combinan con un metaanálisis de efectos aleatorios.
  - Si el efecto viene de otro país, su rango se duplica.
  - «Sin dato» no es cero: es un intervalo simétrico alrededor de cero, tan ancho como el mayor efecto medido de su misma clase de canal, con calidad baja. (8-dic, pregunta 7: de cero al techo cuando la contabilidad o la definición fijan el signo; regla 5 de 2.1.)
- **Verificación por una persona.** Cada efecto y cada patrón se coteja con el documento primario, con cita literal. Una persona, no un agente, audita al azar 10 % de ellos, y se publica la tasa de error. (8-dic, pregunta 2: 30 cotejos al azar, hechos por cualquier persona que lo declare y no por el agente que escribió la cifra, con la cota exacta de Clopper y Pearson: si no hay errores, el error real puede llegar a 9,5 %; con uno, a 14,9 %; con dos, a 19,5 %. La muestra es al azar simple, no repartida por peldaño.) Otro agente del mismo modelo no basta: sus errores van juntos con los del que escribió.
- `datos/procedencia.json`: cada estudio con su único rol (ancla, patrón de calibración o patrón reservado) y el módulo que lo usa. La regla 6 se prueba en cada commit.
- `datos/patrones.json`: los patrones con su métrica, su tolerancia, su modelo nulo y el resultado que haría rechazar el módulo, todo fijado antes de calibrar.
  - **Solo entran patrones con la cifra verificada en la fuente primaria.** Hoy 8 de los 30 (3, 6, 8, 12, 16, 17, 19 y 29) llevan cifras por verificar, y quedan fuera hasta verificarse.
  - El preregistro es la huella del archivo entregada a un tercero, no un commit en una rama local que el mismo constructor puede reescribir (regla 7).
- Lector de las fichas de plan: secciones 4 (metas), 11 (causas con peso ordinal), 12 (contrafactuales, cada uno etiquetado «efecto» o «techo») y 13 (indicadores).
- **8-dic, M0.22:** regla para los parámetros de A1 y F1 a F3. Dice de dónde sale cada valor (datos colombianos, otro país, sin evidencia con techo o exploración), el mínimo de episodios (10 por clase para σ) y de observaciones en la cola, y cómo se evita contar dos veces la dispersión entre contextos. Hoy todos están en exploración. M0.6 y M0.18 cambian como dice la regla 5 y el punto de la auditoría de arriba. Con esto M0 pasa a 22 ecuaciones y 24 parámetros.

**M1 · Reloj: choques, eventos y reglas.**

- **Modo histórico:** series observadas. **Modo escenario:** AR(1) o remuestreo por regímenes.
- **Choques, en tres clases** (sección 2.7):
  - **exógenos:** precios del café, el petróleo, el carbón y el oro; tasa de la Reserva Federal; El Niño y La Niña; terremotos; COVID; la migración venezolana desde 2015;
  - **semiendógenos,** que dependen en parte de lo que hace el país: EMBI y calificaciones; certificación, ayuda y preferencias comerciales de EE. UU.; el comercio con Venezuela y su cierre de 2009; el precio de la coca y la cocaína; la condicionalidad del FMI;
  - **propios:** las decisiones de política.
- **Eventos con fecha:** fin del Frente Nacional, Constitución de 1991, independencia del Banco de la República, programa con el FMI de 1999, Plan Colombia, desmovilización de las AUC, acuerdo de 2016, terremotos y avalanchas, y la ola invernal de 2010-2011.
- **Registro de reglas en gramática ADICO** (Crawford y Ostrom 1995). Cada regla dice a quién aplica, qué debe, puede o no puede hacer, en qué condición y con qué sanción. Va en uno de tres niveles (Constitución, ley, o decreto y regulación), con fecha, fuente y los parámetros que mueve.
- **Tecnología:** curvas de Bass (1969) ajustadas a cada serie de adopción (celular, internet, pagos digitales, factura electrónica). La curva dice *cuándo* llega cada tecnología; *qué hace* lo dice un efecto del banco.
- **Exposición municipal fija tomada de datos** (área cafetera, campos petroleros, oro, frontera), para que un mismo precio mundial pegue distinto en cada lugar.
- **Neutro:** el `exogenous` de Steven con su AR(1).
- **Actualizado el 8-dic.**
  - **Clima que se acrecienta (M1.37, M1.8, M1.9 y M1.10; pregunta 11):** en los escenarios de 2027 a 2040 la pérdida esperada por desastres se multiplica por χ_t, de +8 % a +39 % al llegar al horizonte de referencia (Gobierno de Colombia 2021 vía Banco Mundial 2022, CCDR 2023 e IPCC AR6), repartido en frecuencia y severidad; el pico de ENSO se corre hasta 0,30 °C por década, el límite superior de la pendiente observada. La cifra no trae horizonte: a 2050 en línea recta el aumento de 2040 sería de 5 % a 23 %, y a 2040 sería de 8 % a 39 %; M1 deja la pregunta abierta. Con χ_t = 1 se devuelve el clima de 1970-2026.
  - **Cartera de tecnologías 2027-2040 (M1.38 y M1.39; pregunta 10):** la IA generativa como eje y cuatro más (pagos inmediatos Bre-B, internet satelital, gobierno e identidad digital, biotecnología y variedades adaptadas), cada una con su unidad de adopción y su canal por dueño; la IA llega a M2, M3, M4, M5, M6, M7 y M11. La cobertura efectiva suma el satélite a la terrestre.
  - **Bass en red y con memoria (M1.19 y M1.20):** F1 (a quién se copia, entre 33 departamentos) y F2 (diferencia fraccional del impulso); con los parámetros fractales en 0 devuelven la ecuación de hoy.
  - **Registro de reglas y eventos:** suma las reglas financieras (encajes, topes de tasa, indexación del UPAC y la UVR, alivios) y cuatro eventos financieros propuestos, que lee M11. M1 pasa a 39 ecuaciones y 141 parámetros.

**M2 · Nación: crecimiento, fisco, deuda y distribución.** Es el corazón de Q2 y Q7.

- **Producción:** Y = A·K^α·(hL)^(1−α), con α y el capital tomados de la Penn World Table 11.0.
- **Capital público efectivo:** inversión × ejecución observada × (1 − fuga), con la fuga en su rango de sensibilidad (M3). Lo gastado no es lo construido (Pritchett 2000; Gupta y otros 2014).
- **Inversión privada:** responde al costo del capital, a la inestabilidad de las reglas, al conflicto y a los términos de intercambio.
- **Productividad (PTF):** cuña más canales con efecto en el banco:
  - violencia (Cárdenas 2007, que es correlacional, así que entra con rango ancho);
  - selección de empresas por la apertura (Eslava y otros 2013);
  - capital público efectivo;
  - capacidad estatal (de M4);
  - confianza (Algan y Cahuc 2010, peldaño 3).

  La cuña se calcula después de los canales y absorbe lo que ellos no explican, así que puede contar dos veces o tapar un canal. Por eso se publica qué parte de la PTF explican los canales y qué parte la cuña, y se prueba canal por canal si, al apagarlo, la cuña lo absorbe. Si lo absorbe entero, M2 no identifica ese canal y su efecto vale solo lo que diga su estudio.
- **Fisco por identidad:**
  - recaudo = tasa × base × (1 − evasión), con la evasión de M6;
  - gasto rígido por componente (pensiones, SGP, intereses, rentas atadas y mandatos de la Corte), según las reglas de M1;
  - gasto flexible;
  - deuda por la identidad.
- **Reacción fiscal estimada con los datos** (Bohn 1998): el balance primario sube cuando sube la deuda, con un coeficiente que puede cambiar bajo estrés (1999 y 2020-2021). Desde 2011 y 2021 es la regla fiscal legal.
  - «Sin default 1970-2026» ya no es una restricción de la calibración: es el patrón reservado 6, que se mide y se reporta. Usarlo para descartar parámetros y luego como prueba era pedir dos veces lo mismo.
  - **M2 no mide el riesgo de default.** Con una regla de reacción estimada en un país que nunca quebró, el ajuste está casi garantizado, y sus respuestas sobre riesgo fiscal saldrían optimistas. Ese riesgo se da solo con el zoom (M9), y solo después de corregir su deriva.
- **Sector externo en forma reducida:** el tipo de cambio real responde a los términos de intercambio y a los flujos. Es el canal de las bonanzas.
- **Cambio estructural:** demanda no homotética (Comin, Lashkari y Mestieri 2021).
- **Distribución:** 20 grupos (decil × urbano o rural) con ingreso laboral por sector y formalidad y transferencias con su incidencia. De ahí salen el Gini y la pobreza, respetando los cortes de 2002 y 2018.
- **Actualizado el 8-dic.**
  - **IA (pregunta 10):** llega a M2 por la sustitución y la productividad (M2.3 y M2.4) y M2.27 reparte el desempleo atribuible a la IA entre los 20 grupos con la exposición de Colombia (3,9 % urbano, 0,8 % rural) y un gradiente por decil.
  - **A1 (M2.28):** pesa las 21 relaciones de conducta que entran a M2; las 13 entradas contables (y la parte contable de las 7 mixtas) quedan con σ = 0.
  - **Con M11:** el crédito (brecha de crédito y precio de la vivienda) y la tasa de política llegan a M2 con coeficientes neutros en 0; el costo neto de los rescates se separa de la cuña de la identidad de la deuda (M2.20) y, en escenarios, la tasa interna de los TES sale de la tasa de política más una prima (M2.21). Sin M11 no cambia nada. Los documentos de M2 y M11 describen la puerta del crédito con nombres distintos (M2: un índice Ψ del año anterior; M11: la brecha de crédito del mismo año): es el mismo canal y no se suma dos veces (un efecto, un canal: M0.1).
  - **Clima (pregunta 11):** sin cambio de ecuaciones; los daños y las categorías de El Niño de M1 crecen con el tiempo y llegan por las mismas ecuaciones. Los coeficientes se estimaron con el clima de 1970-2026 y se suponen constantes. M2 pasa a 29 ecuaciones y 86 parámetros.

**M3 · Estado por dentro: del plan a la obra.** Es el corazón de Q1, Q3 y Q4, y el módulo con el hueco más grande: **hoy no hay cómo medir la fuga.** La fase 1 no encontró ningún estudio colombiano con una tasa de fuga ni de ejecución (`F13`), ni un panel de desvío de fondos (`F02` y `F03`). PPI infiere la ineficiencia y la corrupción de que los indicadores no mejoran; calibrado así, cualquier fracaso de un plan cabe en la fuga, y una atribución a la corrupción o a la rigidez sería un residuo presentado como hallazgo. Por eso M3 se construye en dos pasos.

- **Paso 1, en E1: un embudo contable.** Apropiación → compromiso → obligación → pago → contrato → obra → bien público efectivo, con las obras inconclusas como acervo. Lleva solo lo que tiene datos:
  - la rigidez por componente y el piso legal de gasto rígido;
  - la ejecución observada por nivel y por fuente (SIIF, FUT y CUIPO, SGR, Mapa de Inversiones);
  - los rezagos observados entre compromiso, obligación y pago;
  - la brecha entre nación y territorio, con la capacidad municipal en red (Acemoglu, García-Jimeno y Robinson 2015).
- **La fuga es un rango de sensibilidad, no un parámetro calibrado.** Su rango previo se publica y se recorre, y nunca se ajusta para reproducir indicadores. Q1 se responde con la rigidez y la ejecución observadas, y la fuga sale como **cota**: «si la fuga estuviera entre tanto y tanto, el bien público efectivo sería este». Pasa a ser un parámetro solo si aparece una medición independiente: hallazgos fiscales de la Auditoría General y las contralorías (2018-2022), adiciones y suspensiones de contratos en SECOP II (sobrecostos y atrasos), u obras inconclusas con fuente oficial.
- **Paso 2, en E2: PPI.** Policy Priority Inference (Guerrero y Castañeda 2020; Castañeda, Chávez-Juárez y Guerrero 2018). Su código es abierto, con licencia MIT (verificada el 5-dic). Según la nota `F03`, el PNUD lo aplicó a Colombia con datos de 2000 a 2022 (Castañeda, Guerrero y Ruiz 2024), sin publicar datos replicables. Antes de calibrar:
  - se leen sus ecuaciones, que la fase 1 no leyó, y se porta a JavaScript;
  - se corre una **prueba de recuperación**: datos sintéticos hechos con parámetros conocidos, para ver si se recuperan con unos 16 puntos por serie (2000-2015). Los factores que no se recuperen quedan fijos en el valor del PNUD;
  - la bóveda (2016-2025) usa solo indicadores o años que el PNUD no usó.
- **La autoridad central** asigna según la brecha frente a la meta del PND y castiga las áreas donde detectó ineficiencia.
- **Cada programa es un funcionario** que reparte lo recibido entre contribuir y desviar. Lo detectan con una probabilidad que sube con el monitoreo, y lo castiga el estado de derecho. Ambos salen de los indicadores de gobernanza del Banco Mundial (WGI, desde 1996) y de V-Dem antes. La detección tiene error (sección 2.4).
- **Lo desviado tiene tres destinos:** fuga privada; fuga política, que financia maquinarias (M5); y fuga armada, que da rentas al grupo que domina el municipio (M4). No hay dato que los separe: son solo contabilidad y no se reportan como hallazgo.
- **Las cuotas** con que se compra la coalición pasan por el embudo con menor eficiencia. No hay estimación causal de esa pérdida: entra como supuesto con rango y queda marcada.
- **Parámetros:** a lo sumo 3 libres, ninguno de ellos la fuga, más los factores de crecimiento de cada indicador que pasen la prueba de recuperación.
- **Neutro hacia el zoom:** ejecución 1 y fuga 0. Es solo el valor de la huella, no un supuesto de las respuestas.
- **8-dic:** M3 no se tocó en esta ronda. Pendiente: que declare como entradas la adopción de IA, de gobierno digital y de pagos inmediatos por departamento que le entrega M1 (M1.38), que aplique A1 a lo que recibe de otros motores y que diga qué efecto tienen la IA y el gobierno digital en su capacidad propia (hoy sin cifra).

**M4 · Territorio: control y favorabilidad, por departamento y por municipio.** Es el corazón de Q8a. El detalle está en la sección 2.6.

- **Actualizado el 8-dic.**
  - **D6:** M4 parte de 1993 y no reconstruye 1970-1992; el estado inicial sale del filtro de 1993.
  - **D7 y pregunta 15:** la salida pública es el municipio, con el índice de favorabilidad de los armados publicado municipio a municipio, con intervalo de 90 %, cinco clases con su probabilidad y calidad alta, media o baja (M4.34; sección 2.6).
  - **Pregunta 14 (M4.35):** con 2015-2020, la llegada del 4G a la cabecera no cambia la violencia de forma distinguible de cero (homicidios +5,1 %, de −6,5 a +18,1; asesinatos selectivos −4,4 %, de −12,5 a +4,4), peldaño 2 con identificación débil; se valida con 2021-2024.
  - **F1 y F3:** el contagio usa la red autosimilar (M4.10, con la vecindad de hoy como parte cercana) y las olas de violencia son una cascada con umbrales heterogéneos (M4.33, solo en escenarios y en el modo de olas; con el CNMH de 1993-2012, τ̂ de 2,50 en asesinatos selectivos y de 3,69 en masacres, un contraste y no una prueba de potencia). F2 no se agrega: la cadena es de estados categóricos.
  - **A1 (M4.32):** pesa siete enlaces de conducta. M4 pasa a 35 ecuaciones y 95 parámetros.

**M5 · Política y gobernabilidad.**

- **Aprobación:** una ecuación estimada con la serie de Invamer hasta 2014 (economía, seguridad, escándalos, luna de miel y desgaste), que se prueba en 2015-2026. En el zoom reemplaza la fórmula 0,45 + 0,33·tanh(x) solo cuando se pide.
- **Favorabilidad y gobernabilidad**, con la definición operativa de la ficha T06:
  - **favorabilidad:** las condiciones al posesionarse: cuota de curules de la coalición, legitimidad de origen y fragmentación. Es una entrada;
  - **gobernabilidad:** la capacidad realizada: reformas aprobadas sobre presentadas, recaudo que retiene una reforma tributaria, años hasta aprobarla. Es una salida, estimada con datos de Congreso Visible. T06 trae rangos de anclaje; por ejemplo, la probabilidad de aprobar una reforma tributaria en la legislatura va de 0,50 a 0,75, con 0,65 central.
  - **La celda de cada gobierno se calcula con código**, a partir de datos (curules, reformas aprobadas sobre presentadas, años hasta aprobar) y con umbrales fijados en `patrones.json`. T06 propone una regla clara: favorabilidad alta si los partidos del gobierno tienen al menos 50 % del Senado, y un nivel menos si el margen de la segunda vuelta es menor de 2 puntos. Pero su tabla usa categorías que no están en la regla («alta con costo», «media-baja», «media (alta formal −1)»), y esas no se usan. Se publica cuánto cambia la celda de cada gobierno si se mueven los umbrales.
  - **La capa pública llega hasta el gobierno 2018-2022** y no nombra personas ni partidos. Los gobiernos de 2022-2026 y 2026-2030 quedan solo en el laboratorio local, salvo revisión de un tercero (decisión D11). Una celda de «favorabilidad baja» para un gobierno de cuatro meses es una afirmación política, no un dato. **Actualizado el 8-dic (D11):** Edwin decidió que la capa pública incluye todos los gobiernos, también 2022-2026 y 2026-2030, citados por su periodo. 2022-2026 va con la celda de entrada y la de gobernabilidad marcada como provisional; 2026-2030, con la celda de entrada y la gobernabilidad «sin dato»; la celda de legitimidad de esos dos queda «sin dato» porque no hay una serie de aprobación comparable después de 2021. Sigue la regla de no afirmar delitos sin fallo o informe oficial: los escándalos solo entran con fallo o informe oficial.
  - No se supone que la gobernabilidad crezca con el tamaño de la coalición: Carroll y Pachón (2016) no encuentran esa relación en 1998-2014. Ese estudio es un ancla, así que ya no figura también en el patrón 29.
  - T06 no tiene todavía evidencia cuantitativa de los cupos indicativos ni de la «mermelada»; por eso su efecto en la ejecución (M3) entra como supuesto.
- **Cortes:** el riesgo de que una norma caiga, estimado por tipo de norma. Las órdenes estructurales de gasto (T-025 de 2004 y T-760 de 2008) son eventos de M1.
- **Protesta:** conteo por departamento (CINEP) y umbrales de Granovetter (1978) para los paros grandes. Lo digital baja los umbrales, con un efecto de peldaño 3 (Enikolopov, Makarin y Petrova 2020). De aquí, y no de la fórmula del zoom, sale el estallido de Q6 y Q7.
- **Elecciones:** en modo histórico ocurren en sus fechas reales.
- **Parámetros:** a lo sumo 2 libres, más las ecuaciones estimadas.
- **Actualizado el 8-dic.** M5.14 pasa a memoria larga (F2, neutro δ_I = 0); M5.16 usa los pesos de F1 y una cascada de cola pesada para el paro nacional (F3, neutro η_P = 0, solo en exploración: el paro sigue siendo el de M5.15, con un solo dueño); M5.17 lleva las ocho agendas de M7 a los votos de los partidos nuevos y, en una consulta, al resultado directo; M5.18 aplica A1 a diez enlaces de conducta. Con los neutros se devuelven las ecuaciones de hoy. Los libres siguen siendo b y z*. M5 pasa a 19 ecuaciones y 96 parámetros.

**M6 · Normas, cumplimiento y confianza.** Es el corazón de Q5.

- **Regla de decisión:** se incumple si la ganancia supera la suma de tres frenos:
  - la sanción esperada (Becker 1968);
  - el costo moral, que crece con la legitimidad y la confianza (Kirchler, Hoelzl y Wahl 2008);
  - la sanción social, que cae cuando muchos incumplen (Acemoglu y Jackson 2017).
- **Tipos:** el vivo, el rebelde y el arrogante de García Villegas (2009), más el cumplidor y el que incumple por necesidad. Sus proporciones cambian despacio, por imitación de quien le va mejor.
- **Legitimidad:** sube con el intercambio fiscal, es decir, el bien público efectivo frente a los impuestos pagados (Levi 1988). Baja con los escándalos revelados, la violencia y la sanción desigual.
- **Efectos en otros módulos:**
  - informalidad, con un enganche neutro en `chooseInformality`;
  - evasión (M2);
  - desvío de fondos (M3);
  - cultivo de coca (M4).

  En las zonas de dominio armado se incumple porque cumplir es peligroso.
- **Motivos:** cada incumplimiento se reparte por motivo con valores de Shapley.
- **Anclas de peldaño 2:**
  - Kugler y Kugler (2009), que miden las alzas de aportes de nómina de los noventa, para empresas y nómina;
  - Ortega y Scartascini (2020), un experimento con la DIAN, para la respuesta a la fiscalización.

  Los estudios de la rebaja de 2012 (Kugler, Kugler y Herrera-Prada 2017; Fernández y Villar 2017; y los demás de esa reforma que trae la nota `F13`) ya no fijan nada: son el patrón reservado 11. Así, el parámetro que sale de una reforma predice el efecto de otra.
- **Parámetros:** a lo sumo 2 libres.
- **Actualizado el 8-dic.**
  - **F1 y F2 (M6.24 y M6.25):** el reproche de los pares pasa a varias escalas (vecindario, municipio, sector, región y nación) y recuerda varios años; un multiplicador social χ_ρ separa si el experimento de ρ_rec mide a todos los pares o solo al vecindario, y es la única vía por la que F1 puede crear una trampa.
  - **A1 (M6.26):** pesa los enlaces de conducta que llegan a M6 (con la tabla de contables y de conducta de M10, sección H).
  - **Tolerancia (pregunta 13, M6.27):** la tolerancia de M7 mueve el cumplimiento de los tipos en escenarios, solo con los tipos prendidos.
  - **Trampas (pregunta 8):** las trampas de baja confianza son un mapa de exploración sin cifras (salida `m6.mapa_trampas`), no un escenario.
  - **Confianza y legitimidad:** son de M6, no de M7 (sección 2.7). Los libres siguen siendo dos (μ y λ_L), que en la práctica son rangos hasta pasar la prueba de identificación. M6 pasa a 27 ecuaciones y 73 parámetros.

**M7 · Tendencias de la sociedad.** Está en la sección 2.7. **Actualizado el 8-dic:** la capa de creencias entra como experimental con su prueba de rechazo (D12); ocho agendas con su contraagenda (M7.31; la lista es una propuesta que Edwin debe aprobar, pregunta 12); F1, F2 y F3 en la adopción, las ideas por cohorte, la conversión religiosa y los umbrales (M7.26 a M7.29); A1 en los seis enlaces de conducta que entran a M7 (M7.30). M7 pasa a 31 ecuaciones y 110 parámetros; sigue sin libres.

**M8 · Actores y alianzas.** Está en las secciones 2.4 y 2.5. **Actualizado el 8-dic:** el efecto de arrastre (M8.24 a M8.26, con F1 y F3) es exploración y no cambia el semáforo (D5); A1 pesa once enlaces de conducta (M8.27). M8 pasa a 29 ecuaciones y 46 parámetros, con el mismo libre (μ).

**M9 · Zoom de Steven.**

- **Qué es:** el motor actual, sin tocar sus reglas: mercados, informalidad, deuda soberana, default, buitres, paros y estallido.
- **Deriva medida el 5-dic.** Desde la base de hoy, en el statu quo y con 800 semillas, el zoom cae en default en 17 % de las partidas a 32 trimestres, en 36 % a 40 trimestres y en 73 % a 60. El estallido llega en 32 %, 51 % y 86 %. El error Monte Carlo es de unos ±3 puntos. La línea base del zoom ya trae un tercio de quiebras y la mitad de estallidos a 10 años sin que nadie haga nada, así que una medida podría «reducir» el default solo porque cambia esa deriva.
- **Qué se hace con eso:**
  - el zoom **no da probabilidades absolutas de crisis**. Solo da diferencias pareadas contra su propio statu quo, con las mismas semillas, y solo se publican las diferencias mayores que dos errores estándar de la diferencia;
  - en E1 se mide la deriva desde varias anclas (2010, 2014 y 2026), con 200 semillas por ancla;
  - si el statu quo pasa de 20 % de default a 40 trimestres, como ya pasa desde la base, se corrige el sesgo (spread, `gM`, colchón del mercado) en el juego de parámetros aparte antes de cualquier uso en Q6 o Q7. Los valores de `config.js` no cambian.
- **Para qué se usa: prueba de estrés fiscal, no comparación de medidas.** El acople con M2 es de una sola vía: el zoom recibe condiciones iniciales y nada más durante sus 10 años. Su crecimiento sigue siendo `gM` fijo, y con empresas 10 % más productivas el desempleo sube de 10,2 % a 11,3 % (L1). Una medida que sube el crecimiento en M2 no cambia el riesgo en el zoom, y una que mejora la riqueza puede subirle el desempleo. Por eso:
  - el zoom arranca desde el estado fiscal que deja cada medida en M2 (deuda, recaudo, déficit y rigidez) y lo somete a choques estándar, pareado contra el mismo ejercicio desde el statu quo;
  - **no ordena medidas**, y su productividad y su empleo no se usan para compararlas. L1 queda como límite explícito;
  - el estallido de Q6 y Q7 sale de M5 (protesta), no de la fórmula de aprobación y pobreza del zoom (L6).
- **Cómo corre:** 40 trimestres desde 2010 o después. Toma las condiciones iniciales re-ancladas desde M2 (deuda, recaudo, desempleo, informalidad), las regiones desde M4, la ejecución desde M3, y la aprobación y las reformas desde M5.
- **Antes de 2010 no se usa:** su estructura de empresas y su régimen monetario son de hoy.
- **Prueba de re-anclaje** (en E4), con la deriva ya corregida: arrancar en 2014 con las anclas de ese año y los precios y tasas observados hasta 2024. Debe cumplir tres cosas:
  - no quebrar en al menos 80 % de las semillas;
  - acertar la dirección del déficit y de la deuda en 2015-2017 y en 2020;
  - acercarse a la pérdida del grado de inversión de 2021.

  Si falla, el zoom queda solo para pruebas de estrés desde 2026, con calidad baja.
- **Observador nuevo:** un PIB a precios constantes, que agrega claves a `record()` sin cambiar la huella.
- **Recalibraciones con evidencia** (θ de informalidad con Kugler y Kugler 2009; sensibilidad del spread con el EMBI; rigidez con el Marco Fiscal de Mediano Plazo, MFMP) y **corrección de la deriva**: van en un juego de parámetros aparte. Los valores por defecto de `config.js` no cambian.
- **Actualizado el 8-dic.**
  - **D1:** el zoom queda como prueba de estrés aparte, siempre en pareja con su statu quo, y no como base de ninguna respuesta. No cambia ninguna regla de Steven.
  - **Pregunta 3, la regla fiscal es solo una referencia:** desde 2026 la lectura principal va sin ajuste y compara el trimestre del primer default (M9.38, salida `zoom.trimestre_default`); la regla fiscal corre en una línea de referencia (`zoom.referencia_regla`) al lado, nunca en su lugar. Sin ajuste, el statu quo quiebra en 100 % de las semillas (mediana del primer default: trimestre 7), y con la regla ilustrativa también (trimestre 8), así que la diferencia pareada del porcentaje de default da 0 y solo mide el trimestre del primer default (+1,63 trimestres por un punto más de recaudo, error estándar 0,13; exploración del 8-dic con 400 semillas).
  - **Pregunta 4:** la compuerta de la deriva se juzga con el límite superior del intervalo de 95 % (sección 4.4).
  - **F1 y F2 (M9.39 y M9.40):** la norma social con pares en varias escalas y memoria larga; con 1/α = 0, λ = 0 y δ = 0 devuelve la fórmula de hoy bit a bit.
  - **A1 (M9.41):** la tabla de ocho enlaces de conducta queda como clasificación; por la regla de 2.1 corre solo en el mapa de exploración. M9 pasa a 41 ecuaciones y 71 parámetros; siguen los cinco libres del juego aparte.

**M10 · Coordinador, experimentos y tablero de calidad.**

- **Base común:** reloj anual, contrato (`src/acople/contrato.js`), modos por módulo y verificación de identidades: lo ejecutado no supera lo asignado, la población se conserva y los controles suman 1.
- **Experimentos** (generaliza `experiments.js`):
  - contrafactuales por plan, cada uno etiquetado **«efecto»**, si hay un estudio con efecto identificado, o **«techo»**, si su magnitud es la brecha entre dos casos (por ejemplo, llevar la ejecución del SGR a la de la nación);
  - atribución por plan con valores de Shapley (Shorrocks 2013), **solo sobre las causas que tengan un contrafactual propio con efecto en el banco**, con las interacciones y varios puntos de referencia a la vista. Mientras tanto, la matriz de causas por plan se publica como juicio del analista, en escala ordinal, sin sumar ni sacar porcentajes;
  - separación de factores de Stein y Alpert (1993), solo con los choques exógenos;
  - escenarios en una malla de 3 × 3 con la confianza en dos niveles (18 celdas), en diseño fraccionado;
  - medidas robustas (Lempert, Popper y Bankes 2003).
- **Bitácora causal:** cada módulo anota qué movió cada cambio, y el coordinador arma con eso un relato año por año.
- **Tablero:** cada cifra con su peldaño, su rango, sus tres partes (contabilidad, efecto medido y dinámica) y la calidad de la dinámica.
- **Actualizado el 8-dic.**
  - **Operadores comunes:** M10.A1, M10.F1, M10.F2 y M10.F3 (sección G de su documento) definen una sola vez los operadores de 2.1; la sección H clasifica las 92 aristas del 5-dic en 40 de conducta y 52 contables, y las de M11 se clasifican con el mismo criterio. M10 pasa a 46 ecuaciones y 53 parámetros.
  - **Pregunta 5:** Q7 tiene dos órdenes, uno de riqueza y otro de distribución, sin pesos entre ellos, y la estabilidad de cada orden se mide por separado (M10.29, M10.30 y M10.35).
  - **Pregunta 6:** las medidas sin estudio van en la misma tabla, sin puesto, con el estudio que haría falta.
  - **D9:** el sello de las huellas lo guarda Edwin o Steven.
  - **Abierto:** si los choques externos de M1 también llevan A1. Hoy no: las 11 flechas de M1 pasan con σ = 0 y su variación entre episodios queda en el ancho del banco.

**M11 · Sistema financiero: bancos, vivienda indexada, crisis y bancarización (nuevo, 8-dic; decisión D8).** Documento: [`docs/motores/M11-financiero.md`](motores/M11-financiero.md); datos: `datos/motores/M11.json`.

- **Qué es:** lleva el sistema financiero colombiano año por año desde 1970, por tipo de entidad (bancos y demás comerciales; vivienda, con las corporaciones de ahorro y vivienda; cooperativas) y con la cartera por modalidad. Le entrega a M2 lo que hoy M2 recibe como dato suelto o no recibe: las tasas, las condiciones del crédito y el costo fiscal de los rescates. 22 ecuaciones (M11.0 a M11.21) y 80 parámetros. Trabaja como historia + Δ. No mide el riesgo de default soberano (es de M9) ni da la probabilidad absoluta de una crisis bancaria: da tasas, crédito y costos en diferencias contra la historia.
- **Qué resuelve:** la represión financiera y el crédito de fomento (encajes, inversiones forzosas, tasas topadas, impuesto a las transacciones); el UPAC de 1972 a 1999 y la UVR que lo reemplazó; las crisis de 1982-1986 y 1998-1999 (mora, solvencia, corridas, quiebras y costo para el Estado); las sentencias C-383, C-700 y C-747 de 1999 como regla y como reliquidación; FOGAFIN y la resistencia de 2008-2009 como prueba negativa; y la bancarización de 2006 a hoy.
- **Qué hace correr:** los tres contrafactuales que la síntesis marcaba «no se puede correr hoy»: CF-1970-4 (el UPAC), CF-1978-4 (la exclusión del crédito privado) y la parte financiera de CF-1998-2 (la tasa real interna y la regla de inflación objetivo; el tipo de cambio real sigue siendo de M2 y M1). La crisis de 1999 deja de ser solo «choques y cuñas», pero no es una prueba ciega: sus anclas son de 1997-2004, y sirve de prueba de estructura, de cierre contable y de orden de magnitud.
- **Entradas:** M1, del mismo año (tasa de la Reserva Federal, crisis global, términos de intercambio, spread y TES observados, reglas financieras en ADICO, eventos con fecha, desastres, pandemia, adopción de pagos digitales y de fintech, regularización y migrantes); M2, del año anterior (PIB y brecha del producto, desempleo, inflación y su expectativa, deuda y tasa interna, monetización del déficit); M5 y M6, del mismo año (reformas financieras y normas caídas; pago de cartera, informalidad y, propuesta, la propensión a no pagar deudas privadas); M7 (población adulta); M10 (modos, palancas y semillas).
- **Salidas:** a M2, del mismo año (tasa de política, brecha de crédito, precio de la vivienda y crédito hipotecario nuevo, y el costo neto de los rescates para la identidad de la deuda); a M5, del año siguiente (agravio de los deudores, octavo motivo del agravio); a M9, del mismo año (tenencia de TES de la banca, capitalización, margen e indicador de crisis: cierra el lazo banca–soberano que M9 declaraba ausente); a M10 (cierre) y a M1 (año siguiente: indicador de crisis y registro de la tasa observada).
- **Operadores:** A1 en los enlaces de conducta M2 → M11, M6 → M11, M11 → M2 y M11 → M5 (los de M1 son datos externos con σ = 0); F1 y F3 en la capa opcional de entidades (corridas y contagio), apagada mientras no haya balances por entidad; F2 queda en M1.
- **Libres y patrones:** un libre, θ_H (el precio de la vivienda frente al flujo de crédito hipotecario; peldaño 4), con el patrón 31; el patrón 32 (mora de 1997-1999) se espera que falle y no se arregla con un parámetro (regla 4.5.6); reservados 33 a 39. Bóveda de 2006-2026.
- **Estado honesto:** en la revisión propia de M11, el canal con estudio colombiano (el saldo indexado frente al precio de la vivienda) explica menos de medio punto de los 13,4 puntos que subió la mora de las CAV entre 1997 y 1999, y la prueba de estructura no se pasa hoy en 1999: la cuña se queda con entre 78 % y casi 99 % de esa alza. Se reporta así, sin agregar parámetros. M11 es nuevo y no ha pasado la verificación de tres lentes que revisó a los demás motores: queda pendiente al integrarlo.

### 2.4 Actores

Los actores son tipos, con las mismas reglas para todos. La columna «Vive en» dice qué módulo los representa.

| Actor | Recursos | Busca | Hace | Se alía con | Vive en |
|---|---|---|---|---|---|
| Gobierno nacional (Presidencia, Hacienda, DNP) | Presupuesto (en su mayoría inflexible), cargos, decretos, iniciativa legislativa, mando de la fuerza pública | Sus metas, aprobación y continuidad, sin quebrar | Asigna, propone reformas, arma coalición, despliega la fuerza, negocia la paz | Partidos (cuotas), gremios, iglesias como mediadoras. La tolerancia local con armados solo como escenario | M3, M5, M8 |
| Fuerza pública | Efectivos, inteligencia, ayuda de EE. UU. | Control y resultados medibles | Despliegue y ofensivas. Con incentivos de alta potencia y control débil aparecen abusos (Acemoglu y otros 2020) | El gobierno. La colusión local solo donde hay fallo sobre el hecho; la falta de fallo no prueba que no la hubo | M4 |
| Cortes y órganos de control | Fallos, investigaciones, sanciones | Hacer cumplir la ley, con incentivos propios: carrera, presión política, riesgo de captura | Tumban normas, ordenan gasto, procesan. Detectan con error | En el modelo base no forman alianzas. Encarecen las alianzas ilegales y suben la detección, con tasas de falso positivo y falso negativo | M1, M3, M5, M6 |
| Coalición de gobierno | Votos en el Congreso, maquinarias | Cuotas, reelección | Aprueba, diluye o hunde reformas | El gobierno (votos por cuotas); élites, iglesias o armados donde la coerción es barata (Acemoglu, Robinson y Santos 2013) | M5, M8 |
| Oposición (un rol, no una ideología) | Escaños, alcaldías, denuncia, calle | Ganar la siguiente elección | Vota en contra, demanda, denuncia, moviliza | Movimientos y medios. Es blanco de violencia cuando gana donde antes estaba excluida (Fergusson y otros 2021) | M5, M8 |
| Gobiernos locales y élites regionales | SGP, SGR, regalías, contratos, tierra, votos | Rentas y poder local | Ejecutan o desvían; entregan votos | La nación (cofinanciación); armados contrainsurgentes, en episodios con fallo | M3, M4, M8 |
| Gremios | Inversión, financiación de campañas, cabildeo | Rentas, impuestos bajos, estabilidad | Captura regulatoria (ya en Steven) y dilución de reformas | El gobierno o la oposición, según la reforma | M5, M9 |
| Sindicatos y movimientos (campesinos, étnicos, estudiantes) | Movilización, consulta previa, tutela | Salarios, tierra, derechos | Paros por umbrales | La oposición y las iglesias | M5, M7 |
| Organizaciones civiles locales (juntas de acción comunal, cabildos, consejos comunitarios) | Legitimidad local, acción colectiva | Seguridad, servicios, autonomía | Resisten o negocian con el armado (Arjona 2016) | El Estado, si es creíble; si no, se acomodan al armado | M4, M8 |
| Medios (nacionales, locales, redes) | Audiencia, agenda | Audiencia e influencia | Revelan escándalos, lo que sube la detección | Sus dueños, el gobierno o la oposición. Callan bajo amenaza (Fergusson, Vargas y Vela 2013) | M5, M6, M8 |
| Iglesias (católica; evangélicas y pentecostales) | Fieles, redes, legitimidad | Valores, presencia | Median y movilizan votos | El Estado en procesos de paz; partidos en debates morales (Beltrán y Creely 2018) | M7, M8 |
| Armados insurgentes (guerrillas, disidencias) | Combatientes, rentas, territorio | Sobrevivir, territorio, rentas, influencia | Reclutan, combaten, gobiernan civiles, negocian | Otros armados, por rentas; treguas o guerras. Con políticos, el tipo simétrico de la parapolítica, que casi no llega a fallo (sección 2.5) | M4, M8 |
| Armados contrainsurgentes y sucesores | Combatientes, narcotráfico, aportes de élites | Contrainsurgencia, tierra, rentas, impunidad | Violencia selectiva, captura de presupuestos, votos | Élites y políticos (parapolítica) | M4, M8 |
| Crimen organizado y narcotráfico | Rentas, capacidad de corromper | Utilidades, evitar la extradición | Rutas y sobornos | Quien controle la ruta | M4, M8 |
| Externos (EE. UU., FMI y acreedores, Venezuela, mercados) | Ayuda, crédito, precios, frontera | Los suyos, fuera del modelo | Entran como series y eventos | No deciden dentro del modelo; condicionan | M1, M9 |
| Hogares | Trabajo, voto, cumplimiento, migración | Ingreso y seguridad | Trabajan formal o informal, migran, votan, cumplen o no, protestan | No se alían. Su apoyo cambia la fuerza efectiva del Estado o del armado | M2, M4, M6 |
| Sistema financiero y autoridades monetarias (8-dic) | Crédito, depósitos, capital, tasa de política, fondo de rescate | Rentabilidad, solvencia y estabilidad | Prestan, captan, quiebran o son rescatados; el Banco de la República fija la tasa de política y FOGAFIN resuelve entidades | No se alían en el modelo; condicionan el crédito y el costo de la deuda | M11 |

**La detección judicial es un supuesto, no un dato.** La primera versión trataba a las cortes y los órganos de control como árbitros neutros y a los demás actores como estratégicos. Suponer jueces imparciales y una detección sin sesgo favorece a quien no es investigado, y eso es un supuesto político. Ahora:

- la detección de un hecho ilegal (capacidad de los medios × capacidad judicial × pena) lleva tasas de falso positivo y de falso negativo, que se recorren en la sensibilidad y se publican junto a cada resultado que dependa de ellas;
- las cortes y los órganos de control tienen incentivos propios, aunque en el modelo base no formen alianzas;
- dos casos ilustran el punto, y quedan por verificar antes de usarlos: el llamado «Cartel de la Toga» (magistrados de altas cortes procesados por venta de fallos) y el fallo de la Corte Interamericana de 2020 sobre las facultades sancionatorias de la Procuraduría (caso Petro Urrego).

### 2.5 Alianzas

**Fundamento.** En Colombia las alianzas son la regla, no la excepción:

- hasta un tercio del Congreso elegido en 2002 y 2006 llegó con fuerte influencia paramilitar (Acemoglu, Robinson y Santos 2013);
- donde domina un armado contrainsurgente suben el predial y la formalización de tierras, y donde domina uno insurgente bajan (Ch, Shapiro, Steele y Vargas 2018). Sugiere acomodos con las élites locales, aunque el estudio no mide la alianza;
- hubo limpieza política según los resultados electorales (Steele 2017);
- los armados negocian con las comunidades un gobierno local (Arjona 2016);
- los gobiernos tienen «necesidad de enemigos» (Fergusson, Robinson, Torvik y Vargas 2016);
- el centro gobierna la periferia de forma indirecta, a través de élites locales (Robinson 2016);
- Colombia es un «Leviatán de papel»: un Estado con forma de Estado y poca capacidad en la periferia, en una carrera con la sociedad que Acemoglu y Robinson llaman de la Reina Roja (2019; su modelo formal, 2023).

La teoría para modelarlas sin decidir de antemano quién se alía es esta:

- la coalición mínima ganadora (Riker 1962);
- la estabilidad por pares (Jackson y Wolinsky 1996) y la de los juegos hedónicos (Bogomolnaia y Jackson 2002);
- las alianzas por poder relativo en guerras civiles (Christia 2012);
- la coalición dominante que reparte rentas (North, Wallis y Weingast 2009);
- la ruptura por el problema de compromiso (Fearon 1995).

**Cuatro clases de alianza, que no se mezclan.** La primera versión metía en una sola etiqueta (`armada_politica`) la colusión penal, como la parapolítica, los acuerdos legales de paz, como el de 2016 o la Ley 2272 de 2022, y las coaliciones. Son cosas opuestas, y un mapa que las mezcle se leería como una acusación al gobierno de turno o a la oposición. Ahora el esquema las separa por legalidad y naturaleza, cada una con su utilidad y sus salidas:

| Clase | Ejemplos | Qué se publica |
|---|---|---|
| Colusión ilícita, con fallo en firme sobre el hecho | Parapolítica; pactos regionales con fallo | Solo patrones históricos agregados, por década y región. Nunca un «riesgo de alianza» hacia adelante por subregión |
| Negociación legal de paz | Acuerdos con el M-19, las AUC y las FARC; mesas desde 2022 | Episodios y efectos, con la misma regla para todos los gobiernos |
| Coalición electoral o de gobierno | Frente Nacional; coaliciones en el Congreso; alianzas de segunda vuelta | Patrones agregados, sin nombres en la capa pública |
| Concertación social | Pactos con gremios y sindicatos; cumbres agrarias | Episodios y efectos |

**Cada tipo con su simétrico.** Si existe el tipo político–armado contrainsurgente, existe el político–armado insurgente, aunque tenga pocos datos. En el catálogo, los episodios con fallo que involucran paramilitares son 33, y los que involucran guerrillas, 5: lo que llega a fallo depende de lo que procesaron las cortes, y el criterio «hechos ilegales solo con fallo» refuerza esa asimetría. El hueco se muestra como hueco, para que el modelo no «aprenda» que la única alianza político–armada relevante es la contrainsurgente.

**Mecanismo, en una forma que siempre tiene equilibrio.**

- **Escalas:** nacional (Congreso y pactos nacionales) y unas 20 subregiones (las 16 PDET y el resto agrupado). No se forman alianzas por municipio, porque no habría datos para identificarlas y el cómputo se dispararía.
- **Utilidad por pares, simétrica y aditiva.** Cada año, lo que dos actores sacan de estar juntos es igual para los dos, y la utilidad de un grupo es la suma de sus pares:
  - suma la complementariedad de recursos (votos ↔ protección, renta ↔ seguridad, legitimidad ↔ acceso);
  - suma la amenaza común;
  - resta la distancia de objetivos;
  - resta el costo esperado de exposición: capacidad de los medios × capacidad judicial × pena, con la detección imperfecta de la sección 2.4;
  - suma la confianza acumulada entre los dos;
  - suma una inercia, igual para los dos, si ya estaban juntos el año anterior. Como depende de la partición del año anterior, dentro del año es fija.
- **Por qué así.** En un juego hedónico general puede no existir ninguna partición estable: hay ejemplos pequeños sin ninguna, y decidir si existe es NP-completo (Ballester 2004). Entonces el resultado dependería del orden de cálculo y de la semilla, y «el actor X se alía con Y» saldría o no según cómo se escojan. Con utilidades simétricas y aditivas por pares, el juego es potencial (Monderer y Shapley 1996): siempre existe una partición estable de Nash (Bogomolnaia y Jackson 2002), y las mejores respuestas llegan a ella. La complementariedad entre tres y el costo asimétrico de cambiar de socio, que traía la primera versión, quedan como variante de exploración, sin cifras.
- **Pruebas numéricas en cada corrida:**
  - convergencia: se publica el porcentaje de corridas que no convergen, que debe ser menor de 5 %;
  - unicidad: con distintos órdenes de actualización y distintas semillas, la partición no cambia; si cambia, se publica cuánto;
  - estabilidad por pares (Jackson y Wolinsky 1996).
- **Pesos fijados por regla.** Los seis pesos de la utilidad se fijan con una regla general antes de calibrar (por ejemplo, todos iguales después de normalizar cada término) y no se ajustan para que salga el catálogo. Después se comparan con los modelos nulos. Las posiciones de los actores se usan solo donde hay datos.
- **En el Congreso:** el gobierno arma la coalición mínima ganadora con cuotas, y se verifica que ningún bloque quiera cambiarse.
- **Efectos:** una alianza multiplica los riesgos de transición de M4 o los votos de M5 solo donde un estudio midió el efecto de esa alianza. Hoy eso es un solo tipo (tabla de abajo). Donde no hay estudio no se muestra ningún multiplicador, porque un multiplicador de 1 haría que aliarse dé exactamente lo mismo que no aliarse.
- **Neutralidad:** cualquier par de actores puede aliarse si los pagos lo permiten. Nadie está predestinado por su ideología.

**Qué tiene evidencia, de verdad.** La primera versión decía que cuatro tipos de alianza tenían un efecto medido. No es así: solo uno lo tiene, y los otros estudios miden otra cosa.

| Tipo | Qué se intercambia | Estudio o fuente | Qué mide de verdad | Uso en el modelo |
|---|---|---|---|---|
| Político–armado contrainsurgente | Votos coaccionados ↔ contratos, leyes, protección | Acemoglu, Robinson y Santos 2013 | Más votos para terceros partidos y apoyo legislativo afín donde la presencia paramilitar era alta. Mide presencia y voto, no el pacto, pero es lo más cercano | **Efecto de la alianza medido.** Patrón de calibración 25 del único multiplicador libre de M8. No fija su rango |
| Élite local–armado contrainsurgente | Financiación ↔ seguridad | Ch y otros 2018 | El efecto del armado que domina sobre el predial y la formalización | **Otra cosa, usada como prueba de M4** (patrón reservado 26). Sin multiplicador |
| Estado–organizaciones civiles | Información y legitimidad ↔ programas | Prem y otros 2022 | La capacidad estatal frente al asesinato de líderes en las zonas que dejaron las FARC | **Otra cosa, usada como prueba de M4** (patrón reservado 22). Sin multiplicador |
| Oposición–movimientos | Votos y calle ↔ agenda | Fergusson y otros 2021 | La violencia tras victorias estrechas de la izquierda antes excluida | **Otra cosa, usada como prueba de M4** (patrón reservado 28). Sin multiplicador |
| Armado–armado | Treguas, rentas y corredores | Solo episodios (por ejemplo, la guerra entre guerrillas en Arauca hacia 2006-2010, por verificar) | — | **Solo episodios.** Semáforo, sin cifras |
| Iglesias–partidos | Votos ↔ agenda moral | Beltrán y Creely 2018, descriptivo; 4 episodios con iglesias, uno solo admisible para validar | — | **Solo episodios.** No se valida ni se muestra hasta que la ola 2c traiga más |
| Medios–partidos o gobierno | Agenda ↔ pauta o acceso | 2 episodios, de 1996 y 2010 | — | **Solo episodios.** No se valida ni se muestra |
| Sociedad civil–partidos | Movilización ↔ agenda | 4 episodios, 2 de ellos de prensa, que no cuentan | — | **Solo episodios.** No se valida ni se muestra |

**Actualizado el 8-dic (D5 y M8.24 a M8.26).** El semáforo no cambia: sigue con cifra solo para el tipo político–armado contrainsurgente. El efecto de arrastre (una red entre actores, con pesos que caen como potencia de una distancia de árbol de tipo, bloque y arena, y umbrales heterogéneos por actor) suma una utilidad a un par que ya era positivo cuando la red de cada uno está con el otro; la utilidad sigue siendo simétrica y fija dentro del año, así que el juego sigue siendo potencial y siempre hay partición estable. El arrastre es exploración: no agrega ninguna cifra, solo una marca de qué celdas del semáforo cambiarían de banda. Con una «puerta de signo» el signo de ningún par cambia (sin ella, los dos armados rivales quedaban aliados efectivos en 15 % y 52 % de los años con un peso de 1 y de 2 en la prueba de escritorio). Falta la respuesta de Edwin sobre si el arrastre entra al semáforo que se publica o solo a un mapa aparte «con y sin arrastre» (recomendación: el mapa aparte).

Por eso **Q8b es un semáforo:** quién se alía, cuándo y con qué riesgo, sin cifras de impacto salvo en el tipo político–armado contrainsurgente.

**El catálogo, depurado antes de contar.** Los dos archivos de la fase 1, `datos/alianzas_armadas_politicas.json` (48 registros) y `datos/alianzas_sociales_politicas.json` (57), se solapan. Al revisarlos el 5-dic:

- hay dos `id` repetidos: `convivir-1994-1997` y `paz-total-ley-2272-2022`, este con dos evidencias distintas;
- al menos 21 pares son el mismo hecho con otro nombre (anexo B). El Pacto de Ralito y el acuerdo de Santa Fe de Ralito suman cuatro registros, y el acuerdo de 2016 con las FARC aparece tres veces, a los dos lados del corte entre calibración y validación;
- quedan a lo sumo unos 83 hechos distintos, que al agruparse en familias serán bastantes menos (la parapolítica región por región es una sola familia);
- de los 7 municipales, uno es duplicado;
- desde 2013 hay 22 registros, no unos 25: 3 son elecciones de 2026 y 5 son de la «paz total», una sola política;
- paramilitares aparecen en 53 registros y guerrillas en 20; iglesias en 4 y medios en 2;
- unos 35 registros nombran a un gobierno o a una persona, y unos 15 a 17 dicen «pendiente» o «no verificado».

**Validación.**

1. **Neutralidad:** con M8 apagado, M4 y M5 dan idéntico.
2. **Qué entra.** Solo episodios con fallo sobre el hecho, informe oficial o estudio; la prensa verificada sirve para explorar. Se revisa el campo `evidencia`: «fallo» tiene que ser un fallo sobre el hecho, no la sentencia que declara exequible una ley ni el texto de la ley. Se excluyen los episodios con proceso abierto y los del año en curso: las elecciones de 2026 no validan nada. Los nombres pasan por la capa de anonimización (rol y periodo) antes de entrar al modelo; el detalle con nombres queda solo en el laboratorio local (decisión D11).
3. **Retroprueba contra modelos nulos fijados de antemano.** Es la prueba de la ciencia social generativa (Epstein y Axtell 1996): ver si reglas simples generan lo que pasó. Las familias de 1956-2012 calibran y las de 2013-2025 validan. El modelo tiene que ganarles a tres nulos:
   - la frecuencia histórica de cada par de actores;
   - «todos con el gobierno», que con 14 tipos de actor en el catálogo (91 pares posibles) ya puntúa alto;
   - las mismas alianzas con las fechas permutadas.

   Con unas 10 familias para validar, «60 % de las familias» serían 6, así que el criterio se da con su intervalo de confianza, y solo se aprueba si el modelo supera a los tres nulos por fuera de ese intervalo. Si después de depurar quedan menos de 8 familias en 2013-2025, la prueba en el tiempo no se puede hacer: se usa validación cruzada dejando una familia fuera en todo el periodo, y M8 queda en calidad baja.
4. **Ablación, sin eco.** Se mide solo con lo que no fija nada de M8: la parte de validación del catálogo (patrón 27), contra los mismos nulos. El patrón 25 calibra el multiplicador, así que no cuenta para la ablación.
5. **Puntaje de Brier:** con M8 prendido, la predicción de las transiciones de control de 2013-2024 no puede empeorar.

Si fallan la 3, la 4 o la 5, M8 queda como explorador de escenarios y sus números no salen en las respuestas. Para medios, iglesias y sociedad civil, M8 no se valida ni se muestra mientras no haya más episodios (ola 2c).

### 2.6 Territorio

**Unidad.**

- **El municipio con los límites de 1993 fijos.** Hoy hay unos 1.100 municipios, más unas 18 áreas no municipalizadas. Con los límites de 1993 son algo menos, porque varios se crearon después (entre otros, Guachené en 2006; Tuchín, San José de Uré y Norosí en 2007; Barrancominas en 2019; Nuevo Belén de Bajirá en 2022). Los creados después se suman a su municipio de origen con la tabla de equivalencias de la DIVIPOLA. Con esa tabla se recalculan el número exacto, los municipio-años (algo menos de 35.000) y cuántos coeficientes se pueden identificar, antes de fijar la cadena oculta.
- Forman una red de vecindad (DIVIPOLA y Marco Geoestadístico Nacional del DANE), más corredores: ríos, vías, fronteras y costas.
- Se agregan a tres escalas: 16 subregiones PDET y el resto, para la salida pública; departamentos, para la validación espacial; y las 6 regiones del zoom, para el acople. (8-dic: la salida pública pasa a ser el municipio, D7).
- **Se empieza por departamento.** En E1 corre un M4 mínimo con los 33 departamentos y 2 o 3 estados. El municipal llega en E3, y solo si pasa el control de datos de la semana 4.
- Se estima con 1993-2012 y se valida con 2013-2024, si los datos alcanzan. Para 1970-1992 hay solo análisis nacional y departamental, y validan los eventos del CNMH y los homicidios municipales del DANE desde 1979 (decisión D6). (8-dic, D6: decidido desde 1993, sin reconstruir 1970-1992.)

**Control de datos en la semana 4.** Hoy la bóveda del territorio (2013-2024) no tiene sus datos. El panel del CEDE solo sale por solicitud, los paquetes de replicación abiertos llegan hasta 2005, y 2006-2024 habría que armarlo con 6 a 8 fuentes que registran distinto según el periodo. No está confirmado hasta qué año llega el CNMH, la fuente central para inferir zonas, y el RUV tiene rezago de registro. Por eso:

- la solicitud del CEDE se hace ya (decisión D2), y en las primeras semanas se confirma la cobertura real del CNMH y el rezago del RUV;
- en la semana 4 se decide: si el panel, o uno equivalente para 2006-2024, no está en mano, M4 se queda en 33 departamentos con 2 o 3 estados y menos coeficientes, y el mapa municipal sale de la promesa.

**Estado de control.** Es el vector de cinco dimensiones de B, reducido a tres dimensiones y unas banderas, porque solo para esas tres hay datos:

- **Coercitiva** (latente). Se empieza con **3 estados**: Estado dominante, disputa y armado dominante. En los dos últimos se indica el tipo de armado: insurgente, contrainsurgente o sucesor, o criminal. Las cinco zonas de Kalyvas (2006) son una variante, que se prueba solo si los 3 estados pasan sus pruebas y los datos alcanzan.
- **Administrativa** (observada): la capacidad local, con la medición de desempeño municipal (desde 2016), el índice de desempeño fiscal (desde 2000), el predial y la ejecución.
- **Electoral** (observada, con captura latente): quién gobierna (alineado con la coalición nacional, con la oposición o con una maquinaria local) y las señales de captura.
- **Banderas:**
  - autoridad étnica (resguardo o consejo comunitario);
  - zona de silencio (sin medio local);
  - donde domina el armado, el tipo de orden de Arjona (rebelocracia, aliocracia o desorden), que solo usa M8.

**La favorabilidad de controlar, por actor.** Es lo que Edwin pidió. Sus componentes son datos (peldaño 1). Cuánto mueve cada componente las transiciones se estima (peldaño 2). La favorabilidad sirve como salida descriptiva (un mapa por actor) y como la utilidad que usan los agentes de M8.

| Actor | Qué le da controlar el municipio | Qué le cuesta | Qué la mueve | Datos |
|---|---|---|---|---|
| Estado | Recaudo, votos de la coalición, seguridad de la infraestructura, legitimidad | Despliegue y presencia civil | Descentralización, ayuda de EE. UU., urbanización | MinDefensa, DNP, FUT |
| Gobierno local y maquinarias | Presupuesto capturable (SGP, SGR, regalías), contratos, votos | Competencia electoral y control fiscal | Descentralización de 1986-2001; SGR de 2012 | FUT, CHIP, Registraduría |
| Oposición | Votos, alcaldías | Riesgo de violencia política | Urbanización, educación, redes | Registraduría, MOE |
| Organizaciones civiles y étnicas | Tierra, autonomía, servicios | Violencia selectiva, cooptación | Movimientos sociales; consulta previa | CINEP, ANT, Somos Defensores |
| Medios | Audiencia | Amenaza armada; mercado | Digitalización | FLIP, Media Ownership Monitor |
| Iglesias | Fieles, votos, mediación | Competencia religiosa | Auge evangélico, secularización | Latinobarómetro, Pew |
| Armados | Rentas (coca, oro, extorsión, presupuesto), corredores, votos coaccionables | Fuerza pública, rivales, terreno, resistencia civil | Precios de coca, oro, café y petróleo; acuerdos de paz | CNMH, SIMCI, EVOA, CEDE |

**Dinámica, cada año.**

1. **Favorabilidad neta** por actor y municipio (o departamento, en la versión mínima).
2. **Transiciones entre estados.** Son un logit multinomial con covariables (favorabilidad, costos, calendario electoral, procesos de paz, ayuda externa) y el rezago espacial de los vecinos. Se estiman como una cadena de Markov oculta, con el algoritmo EM. Con 3 estados, solo transiciones entre estados vecinos y efectos compartidos, los coeficientes quedan por debajo de los 200 a 300 de la primera versión; el número final sale del n efectivo recalculado.
3. **Vacíos.** Cuando un actor sale, sube el riesgo de que entren sus rivales vecinos, salvo que llegue el Estado. La magnitud se estima dentro de la cadena con los vacíos de 1993-2012, sobre todo la desmovilización de las AUC en 2003-2006. Prem y otros (2022), sobre el vacío que dejaron las FARC desde 2014, ya no construye el mecanismo: solo lo prueba (patrón reservado 22).
4. **Ayuda externa.** Su coeficiente se estima en la cadena. Dube y Naidu (2015) ya no lo fija: solo lo prueba (patrón reservado 24).
5. **Resultados:** violencia por tipo, coca, desplazamiento, recaudo local y votos coaccionables.
6. **Dos submódulos ya estimados con datos colombianos:** la red de capacidad estatal (Acemoglu, García-Jimeno y Robinson 2015) y el mercado de coca con erradicación e interdicción (Mejía y Restrepo 2016).
7. **Alianzas.** Si M8 está prendido, multiplica los riesgos de transición solo para el tipo con efecto medido (sección 2.5). La contienda de Tullock o Hirshleifer es la forma de ese multiplicador.

**Observación.** El control es latente: no se lee como presencia permanente. Los conteos de cada fuente se modelan como Poisson, con una tasa de registro propia de cada fuente y de cada periodo. Esa tasa hace falta: la fase 1 confirma (nota `F04`) que las siete bases públicas de presencia armada no coinciden. En 2002, la fracción de municipios con guerrilla va de 18 % (UCDP) a 61 % (CEDE), y con paramilitares, de 6 % a 48 %. Hay además una trampa de datos: en la copia del CEDE que trae el paquete de Osorio, la columna de paramilitares vale 1 en todos los municipios de 1996 a 2002. Pero la tasa también es peligrosa: con una tasa libre por fuente y periodo (7 bases por unos 30 años), la cadena puede reproducir casi cualquier mapa, y se confunde con la presencia real. Por eso las tasas de registro llevan un **previo fuerte**, fijado antes de estimar con lo que se sabe de cada fuente, y no son libres.

**No hay verdad externa, y se dice.** Ningún dato etiqueta zonas: el nombre de cada estado lo pone el investigador según su perfil de emisión. Partir los observables en dos grupos que no se cruzan evita la circularidad directa, no la indirecta, porque los dos grupos salen del mismo proceso y de los mismos sesgos de registro (por ejemplo, las zonas de silencio). Los grupos son estos:

- **Para inferir la zona:**
  - acciones bélicas y combates (CNMH);
  - alertas tempranas de la Defensoría;
  - reportes de presencia;
  - anomalías electorales (MOE).
- **Para probar:**
  - asesinatos selectivos y masacres (CNMH);
  - homicidios (Medicina Legal);
  - desplazamiento (RUV);
  - predial y formalización (CEDE, IGAC);
  - coca (SIMCI).

Y además:

- **Fuente dejada fuera.** Cada prueba de presencia armada se hace contra una fuente que no entró como observación: se estima sin ella y se predice. Nunca se mide el AUC contra una fuente que también es entrada.
- **Verdad de campo en dos departamentos.** El mapa se contrasta con eventos verificables, partes de la Fuerza Pública o datos de campo de informes regionales (Comisión de la Verdad, JEP, CNMH), usando en esos departamentos fuentes que no entraron a la estimación.
- **Contra la persistencia.** El modelo tiene que ganarle a la regla «el control de este año es el del año pasado».
- **Sensibilidad publicada:** cuánto cambian los mapas con el etiquetado de los estados y con la fuente escogida.
- **El patrón 21 ya no cuenta como prueba.** «La violencia selectiva se concentra donde el dominio es incompleto» es lo que predice Kalyvas, y con esa misma teoría se etiquetan las zonas; además, con 3 estados no se puede medir. Queda como chequeo de coherencia, sin peso en las compuertas.

Así, el predial según el armado (patrón 26) y los vacíos tras la salida de las FARC (patrón 22) son pruebas que no se usaron para inferir las zonas ni para fijar nada.

**Límite honesto.** Bazzi y otros (2022), con datos municipales colombianos muy ricos, predicen bien dónde persiste la violencia y mal dónde empieza. El modelo da riesgos y escenarios, no fechas. La salida pública va por subregión (decisión D7), y las alianzas ilícitas nunca se muestran como riesgo hacia adelante por subregión (sección 2.5). (8-dic: con D7 la salida pública es el municipio; ver abajo cómo se muestra.)

**Actualizado el 8-dic (D2, D6, D7 y preguntas 14 y 15).**

- **D2:** se pide el panel municipal del CEDE (solicitud a nombre de Edwin; en paralelo se arma la versión con fuentes abiertas). El control de datos de la semana 4 sigue siendo la salida si no llega.
- **D6:** el territorio empieza en 1993; el estado inicial sale del filtro de 1993 y se retiran la versión departamental desde 1970 y la prueba de estructura de 1974-1992 (patrón 16).
- **D7 y pregunta 15:** la salida pública es el municipio, y el índice de favorabilidad de los armados se publica municipio a municipio. Cómo se muestra (M4.34 y la sección «Qué se publica del mapa municipal» de `docs/motores/M4-territorio.md`): nunca un número solo (cada cifra con intervalo de 90 % y calidad alta, media o baja); clases y no decimales; gris con la leyenda «sin cifra» donde la calidad es baja; el mapa de calidad siempre al lado; sin rankings; el par Estado y armado en el mismo cuadro; lo observado, lo estimado y lo proyectado se ven distintos. El nombre propuesto es «condiciones favorables al control armado», pendiente de que Edwin lo apruebe (él dijo «favorabilidad de los armados»). Si E3 no pasa su compuerta (la 3), el mapa público vuelve a departamentos y todo lo anterior se aplica por departamento. Sigue sin publicarse un riesgo de alianza ilícita hacia adelante.
- **Pregunta 14:** la cobertura celular se mide ya, con 2015-2020 para estimar y 2021-2024 para validar (sección 4.2).

### 2.7 Tendencias de la sociedad y choques externos

**M7 · Tendencias.** Son sobre todo series con escenarios hacia adelante. Mueven los recursos de los actores y algunos parámetros de otros módulos.

| Tendencia | Serie | Cómo se modela | Qué mueve |
|---|---|---|---|
| Urbanización y demografía | Censos de 1973 a 2018; WDI (58 % urbano en 1970 y 78,5 % en 2024) | Serie | Dónde están los votos y la protesta; fuerza laboral (M2) |
| Educación | Matrícula y escolaridad (WDI, MinEducación) | Serie | Costo de oportunidad del reclutamiento (M4); rendimiento del clientelismo (M5) |
| Religión | Latinobarómetro; Pew (2014) | Serie | Peso electoral y de mediación de las iglesias (M8) |
| Medios y digitalización | MinTIC, UIT, FLIP, Media Ownership Monitor | Curvas de Bass para internet y celular | Umbrales de protesta (M5); detección de escándalos (M3, M6) |
| Movimientos nuevos: estudiantes, feminismos, ambientalismo y consultas populares, étnicos y víctimas, anticorrupción, estallido de 2019-2021 | CINEP por tipo de actor; consultas populares | Umbrales de Granovetter y contagio complejo (Centola y Macy 2007), solo donde hay serie; si no, serie exógena | Movilización (M5); recursos de las organizaciones (M8) |
| Migración venezolana | Migración Colombia | Serie | Fuerza laboral (M2); frontera (M4) |
| Confianza interpersonal e institucional (8-dic: la produce M6, no M7) | LAPOP, Latinobarómetro, WVS | Serie; en escenarios, eje de la malla | Cumplimiento (M6); alianzas (M8) |

La dinámica de opinión (Hegselmann y Krause 2002; Deffuant y otros 2000) queda solo como experimento opcional, con calidad baja: esa familia de modelos tiene poca validación empírica (Flache y otros 2017).

**Actualizado el 8-dic.**

- **Confianza y legitimidad: son de M6, no de M7.** M6 decide con ellas si se cumple, y así un mismo choque no se cuenta dos veces. M6 entrega la legitimidad (año siguiente) a M4 y M8 y la confianza interpersonal a M2 y M8; M7 conserva la serie de tolerancia a saltarse la ley, que M6 lee en escenarios y que mueve el cumplimiento de los tipos (M6.27; pregunta 13).
- **Creencias (D12):** la capa de M7 entra como experimental, con su prueba de rechazo (V7); la dinámica de opinión (M7.23 y M7.24) va sin cifras, y los términos sin ningún efecto medido quedan sin cifra (pregunta 9). El apoyo a la democracia, la percepción de corrupción, la polarización, el rechazo a los migrantes y la curva de disposición a movilizarse siguen como reporte o exploración hasta que pasen su validación.
- **Agendas (pregunta 12):** M7.31 sigue ocho agendas, cada una con su contraagenda. La lista es una propuesta que Edwin debe aprobar (`docs/PROPUESTAS-PARA-EDWIN.md`).
- **Operadores de copia:** la adopción de tecnologías, las ideas por cohorte, la conversión religiosa y los umbrales de movilización usan F1, F2 y F3 (M7.26 a M7.29); con sus neutros devuelven lo de hoy.

**Choques externos.** Edwin pidió el 5-dic que las ecuaciones reaccionen a choques externos, no solo a precios y tasas. Cada choque entra por M1 y mueve su canal solo si el banco tiene el efecto. Si no lo tiene, el choque mueve su serie y su efecto entra como intervalo ancho y marcado (regla 5).

**No todos los choques «externos» son exógenos.** La primera versión trataba como externos el EMBI, las calificaciones, la certificación y la ayuda de EE. UU. Pero esas series dependen en parte de lo que hace el país: la descertificación de 1996-1997, por ejemplo, fue consecuencia de la política interna. Como las fichas ya dan al choque externo el mayor peso en 7 de 14 planes, tratarlas como exógenas inclina la atribución a favor de quien gobierna; parece neutral porque se aplica a todos los gobiernos, pero el sesgo siempre exculpa. Por eso hay tres clases:

- **exógenos:** precios del café, el petróleo, el carbón y el oro; tasa de la Reserva Federal; clima; terremotos; COVID; la migración venezolana desde 2015;
- **semiendógenos:** EMBI y calificaciones; certificación, ayuda y preferencias comerciales de EE. UU.; el comercio con Venezuela; el precio de la coca y la cocaína; la condicionalidad del FMI;
- **propios:** las decisiones de política.

La separación de factores de Q2a se hace solo con los exógenos. Los semiendógenos se reportan como canal de transmisión de la política interna, no como fuerza externa.

| Choque | Clase | Entra a | Canal | Evidencia |
|---|---|---|---|---|
| Precios del café, el petróleo y el oro | Exógeno | M2, M4 | Renta, fisco y tipo de cambio; costo de oportunidad y rapacidad en el conflicto | Dube y Vargas 2013, como patrón de calibración 18: el canal se ajusta para reproducirlo |
| Precio de la coca y la cocaína | Semiendógeno | M4 | Rentas armadas | Submódulo de Mejía y Restrepo 2016 (ancla) |
| Tasa de la Reserva Federal | Exógeno | M2, M9 | Costo de la deuda | Series (1) |
| EMBI y calificadoras | Semiendógeno | M2, M9 | Spread | Series (1); mercado de deuda de Steven |
| Ayuda militar y antidrogas de EE. UU., certificación, extradición, preferencias comerciales y TLC | Semiendógeno | M4, M2 | Fuerza pública; ataques paramilitares cerca de las bases; comercio | Coeficiente estimado en la cadena de M4; Dube y Naidu 2015 solo lo prueba (patrón reservado 24) |
| Venezuela: migración desde 2015 | Exógeno | M2, M4 | Fuerza laboral; frontera | Series (1); efecto por medir |
| Venezuela: refugio de armados y comercio | Semiendógeno | M4, M2 | Santuario; comercio | Series (1); efecto por medir |
| FMI, OCDE, banca multilateral | Semiendógeno | M2, M9 | Condicionalidad; puente de financiamiento | Eventos (1) |
| Tecnología: celular, internet, redes, pagos digitales, factura electrónica, drones, semillas, técnicas petroleras, rendimiento de la coca, IA | Exógena su llegada; su adopción depende del país | M2, M4, M5, M6 | PTF; detección de la evasión; umbrales de protesta; rendimiento de la coca | Efectos por construir en el banco (2 y 3) |
| Cartera de tecnologías 2027-2040 (8-dic, pregunta 10): la IA generativa como eje, pagos inmediatos Bre-B, internet satelital, gobierno e identidad digital, biotecnología y variedades adaptadas | Exógena su llegada; su adopción es un Bass en red con memoria larga (F1 y F2) | M2, M3, M4, M5, M6, M7 y M11 | La IA: productividad, empleo y su reparto entre los 20 grupos (M2); capacidad propia (M3, sin cifra); detección, umbrales e ideas (M5, M6 y M7, sin cifra o con intervalo sin evidencia); pagos y crédito (M11); el satélite suma a la cobertura terrestre (M1.39) | Efectos por construir; la IA arranca de 0 en 2024 o del 18 % de uso que mide el DANE (pregunta abierta en M1); sin efecto medido es un intervalo, no cero |
| Choques naturales y sanitarios: El Niño y La Niña, terremotos, avalanchas, pandemias | Exógeno | M2, M3 | Producción agrícola y energía; capital destruido; ejecución de la reconstrucción | Series (1); fichas (ola invernal de 2010-2011) |
| Clima que se acrecienta (8-dic, pregunta 11): la pérdida esperada crece con el tiempo en todos los escenarios | Exógeno | M2, M3, M4 y M11 | Más daño de los desastres (M1.37, M1.9 y M1.10) y más categorías extremas de El Niño (M1.8); cada receptor aplica sus mismas ecuaciones | Gobierno de Colombia 2021 vía Banco Mundial 2022; CCDR 2023; IPCC AR6. El multiplicador (de +8 % a +39 %) no trae horizonte |
| Redes religiosas, ONG y plataformas globales | Semiendógeno | M7 | Recursos de iglesias, organizaciones y medios | Series (1); efecto por medir |
| Familia financiera (8-dic, D8): tasa de la Reserva Federal, crisis global, términos de intercambio, reglas financieras, spread y TES, alivios de la pandemia y migrantes que se bancarizan | Exógena en lo externo (Reserva Federal, crisis global, términos de intercambio, pandemia, migración); semiendógena en el spread; propia en las reglas financieras y los alivios | M11, y por M11 a M2, M5 y M9 | Fondeo externo, tasas, crédito, mora, capital, rescates y bancarización; siete cruces «familia × financiero» en `datos/matriz_choques.json` | Anclas colombianas en el fondeo y en la crisis de 1999 (FOGAFIN 2009; Villar, Salamanca y Murcia 2005); la mayoría de los términos, sin efecto medido: intervalo con techo contable o exploración |

**Actualizado el 8-dic.** Las tres clases siguen igual. Lo que cambia: (a) el clima deja de ser estacionario en los escenarios; (b) la IA generativa pasa a ser la tecnología central, con cuatro más; (c) la familia financiera suma siete cruces, uno por familia de choque, que recibe M11; (d) los choques de M1 no llevan el peso aleatorio de A1: sus 11 flechas pasan con σ = 0 mientras Edwin no responda la pregunta nueva de M10, porque un efecto lleva una sola incertidumbre y la variación del efecto entre episodios ya está en el ancho del banco (M0.5 y M0.6).

### 2.8 Acople y paso del tiempo

**Contrato.** Cada variable compartida se declara en `src/acople/contrato.js` con estos campos: `{ nombre, unidad, dueño, lectores, rango, neutro, peldaño, fuente }`. Cada módulo expone `crear(ctx)`, `paso(estado, entradas, t)` y `neutro()`, y usa su propio generador de azar. (8-dic: cada enlace entre dueño y lector lleva además su tipo, contable o de conducta, que fija si A1 lo pesa; la clasificación vive en `datos/acople_aleatorio.json`.)

**Modos de cada módulo:**

- **forzado:** sus entradas vienen de los datos;
- **acoplado:** sus entradas vienen de otros módulos;
- **neutro:** sus entradas reproducen el modelo original o la historia.

**Escalas:**

- nación;
- unas 20 subregiones (alianzas y salida pública); (8-dic: la salida pública pasa a municipio, D7)
- 33 departamentos (validación espacial, protesta y la versión mínima del territorio);
- unos 1.100 municipios con los límites de 1993 (territorio, capacidad y elecciones locales), desde E3 y solo si hay datos; (8-dic: D6 y D7: es también la escala de la salida pública)
- las 6 regiones del zoom.

Los municipios se agregan con pesos de población y las regiones se reparten con participaciones del censo.

**Ritmos.** M1 a M8 (8-dic: y M11) corren por año, de 1970 a 2026, y en escenarios hasta 2040. El paso trimestral solo existe dentro del zoom. Los planes de cuatro años y las elecciones ocurren en sus fechas.

**Lazos dentro del año.** Es una co-simulación de paso fijo (Gomes y otros 2018). Los lazos pasan con un año de rezago: cada módulo usa lo que los anteriores decidieron ese año y lo del año pasado para el resto. Por ejemplo, el lazo violencia → aprobación → presupuesto de seguridad → violencia se cierra en dos años. Es realista, porque el presupuesto se aprueba el año anterior.

**Identidades que se verifican cada año:** lo ejecutado no supera lo asignado, la población se conserva, los controles suman 1 y la deuda cumple su identidad. (8-dic: y, con M11, el balance de cada tipo de entidad cierra y el costo neto de los rescates entra a la identidad de la deuda como ajuste de flujos.)

**Cómputo.**

- La estimación pesada corre en Node, en `tools/`, con `worker_threads`.
- El navegador carga resultados precalculados en JSON y corre escenarios sueltos en un Web Worker, sin compilación.
- **Medido:** el motor de Steven tarda 41 ms por partida de 56 años; la huella completa, unos 5 segundos; 800 partidas de 60 trimestres, unos 9 segundos.
- **No medido: la cadena completa.** La promesa de la primera versión no se podía pagar. Por cada medida, 27 escenarios × 200-300 conjuntos de parámetros × 20 semillas son de 108.000 a 162.000 corridas. Con las variantes de estructura y decenas de medidas se llega a entre 10^7 y 10^9 corridas de una cadena con municipios, un logit con rezago espacial, un juego por año y una cadena oculta estimada con EM, todo en JavaScript sin librerías, en un PC que tiende a mandar Node a sus núcleos de eficiencia. El recorte se habría hecho al llegar a E3 o E4, sin avisar, y las bandas habrían quedado cortas por falta de cómputo, no por estadística.
- **Lo que se hace:**
  - en E0 se mide el costo por corrida de un prototipo mínimo (M2, el embudo de M3 y M4 con 33 departamentos), en el PC donde se va a correr, y se fija un **presupuesto de corridas** por etapa;
  - para decidir: malla de 3 × 3 con la confianza en dos niveles (18 celdas), ensambles de 50 conjuntos × 5 semillas y diseño fraccionado, con emuladores desde el principio y no «si resulta cara»;
  - el ensamble grande (200-300 × 20) se reserva para las 3 o 4 conclusiones finales;
  - si el presupuesto no alcanza, se dice qué se recortó y cuánto se ensanchan las bandas. Un recorte de cómputo no se presenta como incertidumbre estadística.
- **Actualizado el 8-dic:** el peso aleatorio de A1 pide más semillas (de 5 a 20 por juego de parámetros) y cuadruplica las corridas de la malla de medidas de M10 (de unas 306.000 a unas 1.224.000 en el ejemplo de M10.27: 20 medidas, 24 celdas y 50 juegos de parámetros; 14 horas a 0,041 s por corrida y 340 horas a 1 s, cálculo propio de M10). F1 anidado cuesta del orden de N·L operaciones por variable y año (unas 4.400 con 1.100 municipios y 3 niveles; la matriz completa serían 1,2 millones). M11 suma sus corridas a la cadena y todavía no tiene costo medido.

**Orden del paso anual:**

1. **M1, reloj:** series del año, reglas que entran en vigor, eventos y calendario (si hay elección o presupuesto).
2. **M7, tendencias:** series y difusión; recursos de los actores.
3. **M5, política:** si hay elección, resultados con la aprobación del año anterior. Luego, probabilidad de aprobar las reformas de la agenda, y vetos de las cortes.
4. **M8, alianzas** (si está prendido): partición estable con el estado del año anterior, y multiplicador para M4 y M5 solo en el tipo con efecto medido.
5. **M3, Estado por dentro:** presupuesto con rigidez → asignación → ejecución observada en la nación y en el territorio → bien público efectivo, con la fuga en su rango, su destino contable y los hallazgos.
6. **M6, normas:** cumplimiento y evasión, con la legitimidad del año anterior y la detección de este año.
7. **M4, territorio:** transiciones de control con la favorabilidad, la presencia estatal efectiva y las alianzas. Salen violencia, coca, desplazamiento y recaudo local.
8. **M11, sistema financiero** (8-dic, nuevo): regla del Banco de la República y tasas, cuña regulatoria, crédito, vivienda indexada, mora, capital, depósitos y corridas (con F1 y F3 si la capa de entidades está prendida), rescate e indicador de crisis. Lee de M1, M5, M6 y M7 del mismo año y de M2 del año anterior, y le entrega a M2 en el mismo año.
9. **M2, nación** (8-dic: antes el paso 8): PTF, capital, producción, fisco, deuda, sector externo y deciles.
10. **Retroalimentación y registro** (8-dic: antes el paso 9): aprobación, confianza y legitimidad para el año siguiente; fila del año con el peldaño y las tres partes de cada cifra, y la bitácora causal.
11. **M9, zoom** (cuando se pide; 8-dic: antes el paso 10): prueba de estrés fiscal de 40 trimestres desde el estado que deja M2, pareada contra el statu quo con las mismas semillas. Devuelve diferencias en el riesgo de default y en los deltas fiscales, no probabilidades absolutas.

**Actualizado el 8-dic.**

- **Renumeración.** Los documentos de motor escritos antes de M11 dicen «cierre, paso 9» y «paso 10»; con M11 son el 10 y el 11.
- **Sin lazos nuevos dentro del año.** M11 lee de M2 solo el año anterior y le entrega a M2 en el mismo año (corre antes); usa el PIB real esperado (el de tendencia que M2 entrega) y no el observado del mismo año, y la diferencia va a la cuña. Sus entregas a M5 y a M1 son del año siguiente. M9 recibe la banca de M11 en el mismo año.
- **Operadores en el paso.** M10 sortea los pesos ω de A1 antes de correr, para todos los años y con semillas pareadas entre la base y cada contrafactual; el receptor aplica el peso de su enlace en el mismo año o en el anterior, según la arista (el peso del año en que lee la variable). F1 y F2 usan lo del año anterior de cada unidad, así que no crean lazos. F3 corre dentro del año solo como cascada interna de un motor (las olas de M4 y la cascada por unidades de M7, en exploración) y no cambia el orden de los motores; en M8 corre entre años, para conservar el juego potencial.
- **Contrato.** Las 92 aristas del 5-dic son 40 de conducta y 52 contables; las de M11 se suman y se clasifican con el mismo criterio. Las variables nuevas (entre otras `m0.red`, `m0.parametros_a1_f`, `m10.pesos` y las de M11) están en `datos/ecuaciones_motores.json` y en `docs/ECUACIONES-MOTORES.md`.

### 2.9 Diagrama

```text
M0 Banco de evidencia ──(magnitudes, rangos, peldaño, procedencia)──► todos los módulos

M1 Reloj anual 1970 → 2026 → 2040 (choques en tres clases, eventos, reglas, tecnología)
  │
  ├─► M7 Tendencias ──────── recursos de los actores ─────────► M5, M8
  ├─► M5 Política ────────── reformas, cuotas, aprobación ────► M3, M2, M9
  ├─► M3 Estado por dentro ─ ejecución y fuga (cota) ─────────► M2, M4, M5
  ├─► M6 Normas ──────────── cumplimiento y evasión ──────────► M2, M3, M4
  └─► M4 Territorio ──────── violencia, rentas, captura ──────► M2, M3, M5
                                     │
                                     ▼
          M11 Sistema financiero (8-dic): tasas, crédito, vivienda, mora,
          capital, rescates; lee M1, M5, M6 y M7 (mismo año) y M2 (año anterior)
                                     │
                                     ▼
          M2 Nación: crecimiento, fisco, deuda y distribución
          línea base = historia observada · contrafactual = historia + Δ
                                     │
        ┌────────────────────────────┴───────────────────────────┐
        ▼                                                        ▼
M8 Actores y alianzas (al final, apagable)       M9 Zoom de Steven (40 trimestres,
deciden «si»; cifra solo donde se midió          desde 2010 o después): prueba de
(un tipo); semáforo para el resto                estrés fiscal pareada; no ordena
                                                 medidas
        └────────────────────────────┬───────────────────────────┘
                                     ▼
M10 Coordinador: contrato · modos · Shapley solo con efecto · malla 3×3×2 ·
    medidas robustas · tablero (contabilidad, efecto medido y dinámica de cada cifra)
```

**Actualizado el 8-dic.** El diagrama de texto no puede dibujar cada flecha; las que faltan, con su momento, están en `aristas` de `datos/ecuaciones_motores.json` (y su clasificación en `datos/acople_aleatorio.json`). Lo que M11 y M6 agregan, según sus documentos:

- **M11 → M2** (mismo año): tasa de política, brecha de crédito, precio de la vivienda y crédito hipotecario nuevo, y costo neto de los rescates. **M11 → M5** (año siguiente): agravio de los deudores. **M11 → M9** (mismo año, paso 11): la banca para el zoom. **M11 → M10** (cierre) y **M11 → M1** (año siguiente: indicador de crisis y registro de la tasa observada). Opcional, **M11 → M6** (año siguiente): bancarización.
- **Hacia M11:** M1 (mismo año: Reserva Federal, crisis global, términos de intercambio, spread y TES observados, reglas financieras, eventos, desastres, pandemia, pagos digitales y fintech, regularización y migrantes); M2 (año anterior: PIB y brecha, desempleo, inflación y su expectativa, deuda y tasa interna, monetización); M5 (mismo año: reformas financieras y normas caídas); M6 (mismo año: pago de cartera e informalidad; legitimidad del año anterior); M7 (población adulta); M10 (configuración).
- **Confianza y legitimidad salen de M6** (no de M7): M5 → M6 (paro, mismo año), M6 → M2 (confianza interpersonal, año anterior), M6 → M4 (legitimidad, año anterior) y M6 → M8 (legitimidad, confianza y sanción desigual, año anterior).
- **Pesos de A1:** M10 → los receptores de las 40 aristas de conducta, antes de correr y fuera del paso; M0 → M4, M5, M6, M7 y M8 (distancias y jerarquía territorial para F1) y M0 → M10 (parámetros de A1 y F1 a F3).

## 3. Cómo responde cada pregunta

En la columna de calidad, «contabilidad» y «efecto medido» son las partes de la cifra que no dependen del modelo; «alta», «media» y «baja» califican solo la parte de dinámica del modelo (sección 2.2).

| Pregunta | Cómo la responde | Calidad esperada | Primera respuesta |
|---|---|---|---|
| **Q1 · Por qué no funcionaron los PND, la plata y los funcionarios, por dentro (planes de 1998 a 2026)** | Tres capas. (1) Contabilidad de la brecha entre lo prometido y lo logrado, con las causas de cada ficha en escala ordinal, como juicio del analista. (2) El embudo de cada peso en M3: rigidez y ejecución observadas, la fuga como cota con su rango y, con PPI (E2), monitoreo y efectos cruzados entre indicadores. (3) Los contrafactuales de cada ficha como historia + Δ, etiquetados «efecto» o «techo», y la atribución con valores de Shapley solo sobre las causas que tengan contrafactual con efecto. Hipótesis rival que se prueba: planes que imitan la forma sin tener la capacidad (Pritchett, Woolcock y Andrews 2013) | Contabilidad para la brecha y la ejecución; efecto medido donde haya estudio; dinámica media. La atribución a la corrupción queda en baja, porque la fuga no se mide | Semanas 2-4, descriptiva; semana 12, contable con el embudo; E2, por dentro; E4, completa |
| **Q1 · Los planes de 1970 a 1997** | M2 a escala nacional y la evidencia documental de las fichas. No hay series de ejecución ni panel municipal | Baja | E0 y E1 |
| **Q2a · Fuerzas exógenas** (commodities, tasas, EE. UU., Venezuela, clima, pandemia, tecnología) | Separación de factores con 2^n corridas en M2, **solo con los choques exógenos**; los semiendógenos (EMBI, calificaciones, certificación, ayuda) se reportan como canal de la política interna. Respuestas estimadas con proyecciones locales (Jordà 2005), que son además el contraste de otra familia. En el territorio, el canal de los precios calibrado con Dube y Vargas, y la ayuda de EE. UU. estimada en la cadena y probada con Dube y Naidu | Contabilidad en lo fiscal y la deuda (identidades); dinámica media en el crecimiento de largo plazo, alta solo si coincide con las proyecciones locales | Semana 12 |
| **Q2b · Grupos que presionan** (armados, gremios, sindicatos y movimientos, cortes, acreedores y FMI) | Armados: efectos cuasiexperimentales en M4 y el semáforo de M8. Protestas y reformas retiradas en M5. Riesgo de inexequibilidad estimado. Acreedores: el mercado de deuda de Steven, en diferencias pareadas. Gremios: la captura de Steven, y su efecto en las reformas solo si los datos de Congreso Visible lo muestran | Media; baja para los gremios y la presión informal | E3 a E5 |
| **Q3 · Valor de la institucionalidad y su eficacia para coordinar** | Marco: la capacidad estatal como inversión que depende de la cohesión y del horizonte del gobierno (Besley y Persson 2011). El valor se expresa en PIB por habitante, pobreza y violencia, por tres vías. (1) La red de capacidad municipal: llevar a la mediana a los municipios de abajo. (2) Más monitoreo y estado de derecho en M3. (3) Reformas con variación territorial, evaluadas con diferencias en diferencias (reforma del SGR; regalías frente a predial). La coordinación se ve como brecha nación-territorio y como derrames entre vecinos y entre indicadores | Efecto medido en la red de capacidad; dinámica media | E2 y E3 |
| **Q4 · Carencias del marco de juego** | Registro de reglas en ADICO, con fecha y tres niveles, cada regla mapeada a parámetros. Cada carencia se prueba prendiendo, apagando o cambiando la fecha de una regla. M6 señala las «normas de papel»: reglas que el modelo predice que no se cumplirán | Media para las grandes reglas; baja para el texto de una norma o su interpretación judicial | E2 |
| **Q5 · Motivos para saltarse las reglas** | La regla de decisión de M6, con descomposición por motivo (ganancia, detección baja, sanción débil, ilegitimidad, norma de los pares, necesidad, coerción armada, impunidad), por actor, territorio y época. La detección lleva su error (sección 2.4) | Media para empresas, funcionarios, cultivadores y uniformados; baja para ciudadanos, políticos y montos de corrupción | E2; armados y políticos en E3 a E5 |
| **Q6 · Escenarios de favorabilidad y gobernabilidad** | Malla de 3 × 3 con la confianza en dos niveles (18 celdas), con las definiciones de la ficha T06: favorabilidad al posesionarse, gobernabilidad (capacidad realizada de aprobar y ejecutar) y confianza. La celda observada de cada plan se calcula con código, con umbrales fijados de antemano, y se publica su sensibilidad a esos umbrales. Se corre en modo emergente (la gobernabilidad sale del modelo) y condicionado (se fija, como una intervención). Salidas: reformas que pasan, costo en cuotas y su pérdida de eficiencia, protesta (M5), ejecución de lo aprobado y, en el zoom, la diferencia pareada en el riesgo de crisis fiscal frente al statu quo | Media; los intervalos son anchos porque hay pocas presidencias. El zoom no da probabilidades absolutas. La capa pública llega hasta 2022 y no nombra gobiernos (8-dic, D11: Edwin decidió que llegue a todos los gobiernos, también 2022-2026 y 2026-2030, citados por su periodo, sin nombres y con la marca de provisional donde corresponda; el zoom desde 2026 se lee con el trimestre del primer default, preguntas 3 y 4) | E4 |
| **Q7 · Medidas para más riqueza y mejor distribución, con cooperación y confianza** | Un catálogo de medidas que define Edwin primero; la evidencia se busca después (decisión D10). Cada medida lleva el rango de su estudio o, si no lo tiene, un intervalo ancho y simétrico, y las medidas sin evidencia aparecen en la misma tabla. Se corre en las 18 celdas × el ensamble × las variantes con M2 a M6. Una medida es robusta si mejora la riqueza y la distribución en al menos 80 % de los casos sin subir la violencia (M4) ni la protesta (M5), y si en la prueba de estrés del zoom, desde el estado fiscal que deja, no sube el default frente al statu quo pareado más que el error Monte Carlo. Se ordenan por arrepentimiento máximo, y cada orden dice qué parte depende de efectos de peldaño 3 o 5 (8-dic, preguntas 5 y 6 y D10: hay dos órdenes separados, uno de riqueza y otro de distribución, sin pesos entre ellos, y una tabla con las medidas sin puesto. El catálogo lo propone Claude y falta el sí de Edwin (`docs/PROPUESTAS-PARA-EDWIN.md`): lista corta de 14 medidas, seis reformas grandes siempre en la tabla y sin puesto, y 21 candidatas; en la lista corta, 11 tienen puesto en el orden de riqueza y 6 en el de distribución. Una medida tiene puesto en un orden solo si hay un estudio con efecto medido, ese efecto llega al objetivo por un canal que un motor ya tiene y su costo se conoce o se acota; si no, va en la misma tabla, sin puesto, con el estudio que haría falta. Sin estudio pero con el signo fijado por la contabilidad, el intervalo va de cero al techo. La prueba de estrés del zoom desde 2026 se lee con el trimestre del primer default, con la compuerta del límite superior: preguntas 3 y 4) | Efecto medido para las medidas con estudio colombiano; dinámica media a 15-20 años; baja para el efecto de subir la confianza y para las medidas sin estudio | E4 |
| **Q8a · Disputa por el control del territorio según las tendencias** | M4: favorabilidad por actor, cadena oculta de 3 estados, vacíos y red de capacidad. Primero por departamento (E1) y por municipio desde E3, si pasan los datos. M7 mueve los recursos. Salen mapas de probabilidad por subregión, el efecto de los vacíos y de la consolidación estatal, y la sensibilidad de los mapas al etiquetado y a la fuente (8-dic, D7: el mapa público es por municipio, con intervalo, clase y calidad; sección 2.6) | Baja a media: no hay verdad externa del control. Media solo si gana a la persistencia y acierta contra una fuente dejada fuera y contra la verdad de campo en dos departamentos | Semanas 2-4, atlas; semana 12, por departamento; E3, por municipio |
| **Q8b · Alianzas entre Estado, oposición, civiles, medios, iglesias y armados** | M8: juego por pares con equilibrio garantizado, en cuatro clases de alianza separadas por legalidad. Entrega un **semáforo**: quién se alía, cuándo y con qué riesgo, probado contra el catálogo depurado y tres modelos nulos. Cifras de impacto solo para el tipo político–armado contrainsurgente. Lo ilícito, solo como patrón histórico agregado | El «si»: media solo si gana a los nulos fuera de su intervalo; si no, baja. El «cuánto»: solo un tipo. Medios, iglesias y sociedad civil: hoy sin validación posible, y no se muestran hasta tener más episodios | Semanas 2-4, atlas; E5, el semáforo |

**Lo que no podrá responder:**

- Pronósticos puntuales: el PIB de un año, quién gana una elección, dónde empieza la próxima violencia.
- Probabilidades absolutas de crisis a 10 años: el zoom solo da diferencias pareadas contra su statu quo. (8-dic, pregunta 3: desde 2026 el statu quo sin ajuste quiebra en 100 % de las semillas; la lectura es el trimestre del primer default, con la regla fiscal como referencia al lado.)
- El riesgo de default desde M2: con una reacción fiscal estimada en un país que nunca quebró, el ajuste está casi garantizado.
- Responsabilidades de personas: el modelo no nombra ni acusa a nadie, y trabaja con funciones e instituciones.
- El monto real de la corrupción y su reparto entre fuga privada, política y armada: la fuga no se mide, sale como cota, y los hallazgos fiscales son solo un piso.
- El efecto de cualquier alianza distinta de la político–armada contrainsurgente, y nada sobre las alianzas de medios, iglesias o sociedad civil mientras no haya episodios.
- Un «riesgo de alianza ilícita» por subregión hacia adelante: no se calcula ni se publica.
- Contrafactuales municipales antes de 1993: allí solo hay nación y departamentos.
- Mundos fuera de lo observado (otro régimen político, legalizar la cocaína, una renta básica grande): se pueden explorar, pero quedan marcados como supuesto y fuera de soporte.
- Todos los contrafactuales a la vez («todos los planes ejecutados al 100 %»): muchas palancas grandes juntas se salen de lo observado y se reportan con calidad baja.
- El texto exacto de una norma o su interpretación judicial en un caso.
- La vida interna de cada grupo armado y los hechos únicos (un magnicidio, una toma): entran como eventos dados.
- Las decisiones de EE. UU., Venezuela, el FMI o los mercados: son entradas, no decisiones del modelo.
- Por qué la gente cree lo que cree: solo se miden los efectos de las creencias, como el voto.
- El sistema financiero (bancos, UPAC, la crisis de 1999 como fenómeno propio), salvo que se agregue un módulo (decisión D8). **Actualizado el 8-dic:** D8 se decidió que sí, y M11 lo cubre: el modelo mide la parte financiera de CF-1970-4 (el UPAC), CF-1978-4 (la exclusión del crédito privado) y CF-1998-2 (la tasa real interna), y la crisis de 1999 como prueba de estructura, de cierre contable y de orden de magnitud. Sigue sin poder dar la probabilidad absoluta de una crisis bancaria (da tasas, crédito y costos en diferencias contra la historia), ni un sistema financiero con mercado interbancario, ni un riesgo de default soberano desde M11 (es de M9).
- Fechas de inicio de la violencia: ni con datos ricos se predicen (Bazzi y otros 2022).
- (8-dic) Con qué fuerza se copian las conductas: α, H y τ no están medidos en Colombia, y la versión fractal entra como intervalo sin evidencia o como exploración hasta que lleguen los datos municipales; tampoco cuánto de una banda es acople aleatorio (σ de A1 sin evidencia), que solo corre en el mapa de exploración.

## 4. Validación

### 4.1 Patrones de 1970-2026 a reproducir

Son 30, de escalas distintas (nación, Estado, municipio, actores), como pide el modelado orientado a patrones (Grimm y otros 2005). Dieciocho calibran (C). Once quedan reservados (R): esos nunca se usan para ajustar ni para fijar nada. Uno, el 21, ya no cuenta como prueba (sección 2.6). Un criterio con fecha posterior al corte de su módulo es de validación aunque su patrón sea de calibración. Los cortes son 2005 para la nación, 2015 para el Estado por dentro, 2012 para el territorio y 2014 para la política. **Actualizado el 8-dic:** con los patrones 31 a 39 de M11 son 39: 20 calibran (los 18 de antes y el 31 y el 32), 18 quedan reservados (los 11 de antes y del 33 al 39) y el 21 no cuenta.

**Tolerancias que un modelo trivial no pase.** Cada patrón lleva en `datos/patrones.json` su tolerancia, su modelo nulo y el resultado que haría rechazar el módulo, fijados antes de calibrar. Las tolerancias se fijan como fracción de la variación observada de cada serie, no en puntos fijos, y para cada criterio se calcula con qué probabilidad lo pasaría un modelo nulo (la media del periodo, la tendencia lineal o la persistencia). **Un criterio que el nulo pasa no cuenta.** Por ejemplo, ±0,5 puntos por década en el PIB por habitante es poco exigente cuando las décadas van de 0,8 % a 3,2 %. Las tolerancias de la tabla son las de la primera versión y se vuelven a fijar con esta regla.

**Solo cifras verificadas.** Un patrón con cifras «por verificar» no entra a `patrones.json` hasta verificarse en la fuente primaria.

| # | Patrón | Uso | Tolerancia | Fuente |
|---|---|---|---|---|
| 1 | PIB por habitante: +1,9 % al año en 1970-2025; 3,2 % en los setenta, 1,2 % en los ochenta, 0,8 % en los noventa, 2,6 % en los dos mil, 2,4 % en 2010-2019 y 1,3 % en 2019-2025 | C | ±0,5 puntos por década, por refijar contra el nulo | WDI, USD de 2015 (cálculo de la propuesta A) |
| 2 | Caídas del PIB por habitante: pequeñas en 1982-83 (−1,4 % y −0,8 %), grandes en 1999 (−5,9 %) y 2020 (−8,5 %); el PIB total solo cae en 1999 y 2020 | C | Año exacto; magnitud ±40 % | WDI |
| 3 | PTF casi plana: −0,15 % al año en 1970-2019; +0,8 % en los setenta y −1,25 % en los noventa (verificado con la PWT 11.0) | C | Signo por década; ±0,5 puntos | PWT 11.0 |
| 4 | Cambio estructural: el agro baja de ~25 % del PIB en 1970 a ~13 % en 1999 dentro de la serie vieja (el salto a 8,3 % en 2000 es un corte); la población urbana pasa de 58 % a 78,5 % | C | Cambio dentro de cada serie ±3 puntos | WDI |
| 5 | Deuda del GNC: baja hasta mediados de los noventa, salta en 1996-2002, se estabiliza en 2003-2019 y salta en 2020 (cerca de 60-65 % del PIB en 2020-2021) | C | ±8 puntos del PIB | MinHacienda, Banco de la República |
| 6 | Ningún default explícito en 1970-2026; pérdida del grado de inversión en 2021 (S&P y Fitch) y rebaja de S&P a BB- el 8-abr-2026; pérdida en 1999 (Moody's y S&P; Fitch en mar-2000) y recuperación en 2011; en los ochenta no hubo reprogramación formal sino cuatro refinanciaciones con dinero nuevo (cotejado el 9-dic) | R | Se mide y se reporta la fracción del ensamble con deuda explosiva; ya no es restricción. Fechas ±1 año | Calificadoras; datos/ |
| 7 | Inflación de 20-30 % hasta mediados de los noventa, de un dígito desde 1999-2000, y repunte en 2022-2023 | C | ±5 puntos por década | Banco de la República, DANE |
| 8 | Rigidez y recaudo: transferencias territoriales obligatorias de ~45 % de los ingresos corrientes de la Nación en 1999-2001 (no es la rigidez total) e inflexibilidad de 86,4 % del gasto primario del GNC en 2024 (cotejadas el 9-dic); recaudo en escalones tras cada reforma tributaria | C | ±10 puntos; año del escalón ±1 | Banco de la República, MFMP 2025, DIAN |
| 9 | Desempleo cercano a 10 %, con picos de ~20 % en 2000 y ~16 % en 2020; informalidad persistente de 55-60 % según la definición | C | Pico ±2 puntos | DANE |
| 10 | Gini de 55,1 (1980), 58,5 (1999), 50,9 (2017) y 54,4 (2020 y 2024); pobreza monetaria que cae en 2002-2018 y salta en 2020, respetando los cortes de 2002 y 2018 | C | Gini ±3 puntos (solo hay 9 datos antes de 2002); dirección de la pobreza | Banco Mundial, DANE |
| 11 | La rebaja de parafiscales de la Ley 1607 de 2012 bajó la informalidad en los grupos afectados: 4,8 puntos según Fernández y Villar; los demás estudios de la reforma dan magnitudes distintas, y el rango entre ellos es incertidumbre | R | Dentro del intervalo de 95 % del metaanálisis. El parámetro sale de las alzas de los noventa (Kugler y Kugler 2009), así que es una prueba de verdad | Kugler, Kugler y Herrera-Prada 2017; Fernández y Villar 2017; demás estudios de la reforma (nota `F13`) |
| 12 | Ejecución y pérdidas: la nación ejecuta cerca de 85-90 % y el territorio mucho menos (SGR 55,6 % comprometido frente a 87 % nacional en 2012-2014); ineficiencia del gasto de ~4,8 % del PIB; ~1.750-1.800 obras inconclusas o críticas por ~$15-20 billones (todo por verificar) | C | ±10 puntos; obras en orden de magnitud | Ficha 2010; BID 2018; Contraloría 2023-2024 |
| 13 | Indicadores del PND y de los ODS en 2016-2025 con PPI calibrado en 2000-2015, solo los indicadores o años que el PNUD no usó; y fracción de metas cumplidas por plan según las fichas | R | 2 de cada 3 indicadores dentro de su banda; metas ±15 puntos (planes desde 1990) | DNP (Sinergia); fichas |
| 14 | Ciclo político del gasto municipal: más gasto visible antes de las elecciones | R | Signo y orden de magnitud | Drazen y Eslava 2010 |
| 15 | Homicidios: 85,9 por 100.000 en 1991 y 70,4 en 2002; alrededor de 25 desde 2017 | C | Picos ±2 años; niveles ±20 % | Banco Mundial con UNODC |
| 16 | Expansión armada: actividad en ~8 % de los municipios en 1974-1978 (91 municipios; verificado el 10-dic); actividad armada de las FARC en 10 % (1988-1990) y 29 % (1998-2000) según Sánchez y Chacón, que el CNMH no reproduce (de 22,5 % a 46,1 % según la definición); relocalización hacia zonas de renta; expansión paramilitar en 1997-2002; desmovilización de las AUC en 2003-2006 (cotejado el 9-dic) | C | ±5 puntos de municipios | Recalculado con el CNMH y los paquetes de replicación; las cifras de Sánchez y Chacón (2005) solo como referencia, porque ese estudio ya es el patrón 17 |
| 17 | Persistencia y contagio: rezago espacial ≈0,39 y temporal ≈0,19 en la actividad de las FARC de 1985-2002 (en la ecuación del ELN, 0,31 y 0,13; el rezago espacial de las tres columnas está rotulado «FARC»), con el mismo diseño sobre datos simulados (cotejado el 9-dic; el cuadro no publica errores estándar) | R | Mismo signo y significancia al 1 % (decisión del 10-dic) | Sánchez y Chacón 2005 |
| 18 | La caída del café sube la violencia en los municipios cafeteros (las cuatro medidas); el alza del petróleo sube los ataques paramilitares en los petroleros (Tabla 2 de la versión publicada; cotejado el 9-dic) | C | Signo y orden de magnitud con la misma regresión sobre datos simulados | Dube y Vargas 2013 (versión de revista) |
| 19 | Coca: pico de 163 mil ha en 2000, mínimo de ~48 mil ha en 2012-2013; 204, 230 y 253 mil ha en 2021-2023 y 261 mil en 2024 (pico y 2024 cotejados el 9-dic) | C | Giros ±1 año; niveles ±25 % | SIMCI/UNODC |
| 20 | Desplazamiento con pico en 2000-2002, concentrado en las zonas de expansión paramilitar | C | Pico ±2 años | RUV, CNMH |
| 21 | La violencia selectiva se concentra donde el dominio es incompleto | No cuenta | Chequeo de coherencia: la misma teoría etiqueta las zonas | Kalyvas 2006; CNMH |
| 22 | Tras el cese al fuego de 2014, más asesinatos de líderes sociales en las zonas que dejaron las FARC (0,14 por 100.000 por desviación de exposición); menos donde hay capacidad judicial y electoral, y más cerca de las bases militares (cotejado el 9-dic) | R | Signo y orden de magnitud | Prem, Rivera, Romero y Vargas 2022, Quarterly Journal of Political Science (ya no construye el mecanismo de vacíos) |
| 23 | El anuncio de 2014 subió la coca más donde había grupos armados | R | Signo y orden de magnitud | Prem, Vargas y Mejía 2023 |
| 24 | La ayuda militar de EE. UU. aumentó los ataques paramilitares en los municipios con bases, sin efecto en los ataques guerrilleros | R | Signo | Dube y Naidu 2015 (ya no fija el canal de la ayuda) |
| 25 | Parapolítica: donde la presencia paramilitar era alta, los terceros partidos ganan unos 16 puntos en el Senado (2002 y 2006) y el ganador presidencial 10,9; cambia el voto nominal; hasta un tercio del Congreso de 2002 y 2006 llegó bajo fuerte influencia paramilitar | C | Signo y orden de magnitud con la misma regresión sobre datos simulados. Calibra el único multiplicador de M8 y no fija su rango | Acemoglu, Robinson y Santos 2013, tablas 3 y 4 (valores de la nota `F13`) |
| 26 | La violencia contrainsurgente se asocia con más predial y formalización de tierras; la insurgente, con menos | R | Signo | Ch, Shapiro, Steele y Vargas 2018 (prueba de M4; ya no calibra alianzas) |
| 27 | Catálogo fechado de alianzas y rupturas, depurado: a lo sumo unos 83 hechos distintos de 1956-2026 (80 tras unir los dos archivos; verificado el 10-dic), agrupados en familias, sin procesos abiertos ni el año en curso | C hasta 2012; V después | Gana a tres nulos fijados de antemano (frecuencia histórica de pares, «todos con el gobierno», fechas permutadas) por fuera de su intervalo de confianza | `datos/alianzas_*.json` (fallos sobre el hecho, informes oficiales y estudios) |
| 28 | Cuando un candidato de izquierda antes excluido gana por poco una alcaldía, la violencia paramilitar sube cerca de una desviación estándar | R | Signo y orden de magnitud | Fergusson, Querubín, Ruiz y Vargas 2021 (prueba de M4, no de alianzas) |
| 29 | Aprobación presidencial con luna de miel y desgaste en cinco de los siete mandatos de 1994-2021 (no en los dos de Uribe; Invamer Poll) y mínimo de 18 % en mayo de 2021, en el paro (cotejados el 9-dic); paros nacionales de 1977, 2013, 2019 y 2021 sin falsas alarmas; confianza interpersonal muy baja y confianza institucional en caída en la década de 2010 | C | Correlación ≥ 0,5 con la aprobación, medida solo en 2015-2026, porque la ecuación se estima con la serie hasta 2014; año del paro ±1 | Invamer; CINEP; LAPOP; Latinobarómetro |
| 30 | Plebiscito de 2016: «No» con 50,2 % y su geografía municipal | R | Correlación ≥ 0,5 por municipio | Registraduría |
| 31 (8-dic, M11) | Precio real de la vivienda en tres fases: −12,6 % (1989-1992), +16,6 % (1992-1995), −23,4 % (1995-2000) y +1,3 % (2000-2004); por ciudad: Cali −39,5 % (1994-2001), Medellín −45,9 % (1995-2003), Bogotá −25,6 % (1996-2000). Calibra el libre θ_H | C | Por fijar en `patrones.json`; el libre se identifica con las tres fases (si no, vuelve a su previo y el mecanismo queda en neutro) | IPVU real de tres ciudades, base 1990 = 100 (Banco de la República; Escobar y otros 2006) |
| 32 (8-dic, M11) | Mora y solvencia de 1997-1999: mora de las CAV de 8,7 %, 13,3 % y 22,1 %; del sistema, 7,1 %, 10,7 % y 13,8 %; solvencia de las CAV de 10,6 %, 8,7 % y 8,7 % y del sistema de 12,4 %, 10,6 % y 11 % | C (se espera que falle) | Se reporta como fallido de estructura y no se le agrega un parámetro (regla 4.5.6) | Uribe y Vargas 2002, p. 15 |
| 33 (8-dic, M11) | Costo fiscal de la crisis de 1998-2008: bruto de 15,4 % del PIB de 1999, recuperado 11,3 % y neto 4,1 % | R | Bruto y neto dentro de ×0,5 y ×2 de esas cifras y el reparto en el orden de FOGAFIN; si no, M11 no publica costos de una crisis | FOGAFIN 2009, cuadros 17 y 18 |
| 34 (8-dic, M11) | Costo de la crisis de 1982-1986: 5,0 % del PIB en las tres medidas disponibles (corregido el 9-dic) | R | Costo bruto del modelo entre ×0,5 y ×2 de esa cifra | Honohan y Klingebiel; Laeven y Valencia (2008 y 2018) |
| 35 (8-dic, M11) | Resistencia de 2008-2009, prueba negativa: solvencia de 14,9 % y mora de 4,6 % a dic-2009 | R | Sin crisis bancaria, costo neto menor que 0,1 % del PIB, solvencia sobre 13 % y mora entre 3 % y 7 % | Banco de la República, Reporte de Estabilidad Financiera de marzo de 2010 |
| 36 (8-dic, M11) | Bancarización: 62 % en 2010, 82,5 % en 2019, 87,8 % en 2020, 92,3 % en 2022 y 94,6 % en 2023 | R | Acceso dentro de ±3 puntos por año; el uso se reporta | Banca de las Oportunidades y Superfinanciera |
| 37 (8-dic, M11) | Crédito sobre el PIB de 2004-2026: signo y momento de las caídas de la razón (2009, 2018 y 2021-2024) y de los frenazos del crédito real (2016-2017; negativo en 2023-2024); en 2020 la razón sube porque cae el PIB (corregido el 9-dic) | R | Signo y momento; error de nivel menor que el de la persistencia | Superfinanciera; Banco de la República |
| 38 (8-dic, M11) | Mora de consumo y total de 2022-2024: sube con la tasa de política de 2022-2023, toca techo en el primer semestre de 2024 y baja en el segundo (corregido el 9-dic) | R | Signo y orden de magnitud | Superfinanciera (la mora de consumo, vía La República: fuente secundaria) |
| 39 (8-dic, M11) | Pandemia, alivios y mora de 2020-2022: sin crisis bancaria; la mora no pasa de la de 1999; al terminar los alivios sube y vuelve a bajar | R | Signo y orden de magnitud | Superfinanciera (programa de acompañamiento a deudores: 9,8 billones de pesos y 695.768 deudores a sep-2020) |

Algunas cosas no son patrones sino anclas del banco de evidencia, y por eso no cuentan como prueba: la red de capacidad estatal (Acemoglu, García-Jimeno y Robinson 2015: de 57 % a 68 % de la población sobre la línea de pobreza con efectos de equilibrio, y ≈43 % del efecto por derrames), el modelo de la coca de Mejía y Restrepo, la calibración de PPI del PNUD, Kugler y Kugler (2009), Ortega y Scartascini (2020) y Carroll y Pachón (2016). Se usan como submódulos o como parámetros, y reproducirlos sería un eco.

La crisis de 1999 no sirve de prueba fuera de muestra: sin sector financiero, el modelo la recibe por los choques y las cuñas. **Actualizado el 8-dic (D8):** con M11 la crisis de 1999 deja de ser solo «choques y cuñas», pero tampoco es una prueba ciega: sus anclas son de 1997-2004, así que M11 la usa como prueba de estructura, de cierre contable y de orden de magnitud (patrones 32 y 33). Hoy M11 no pasaría su prueba de estructura en 1999: la cuña se quedaría con entre 78 % y casi 99 % del alza de la mora hipotecaria, y se reporta así.

**Actualizado el 8-dic (D6).** Los patrones 15, 16, 17, 18, 24 y 26 se leen desde 1993: las ventanas de homicidios (HRDAG, patrón 15), de Sánchez y Chacón (17), de Dube y Naidu (24) y de Ch y otros (26) empiezan en 1993; el pico de homicidios de 1991 deja de probar la cuña, y la prueba de estructura de 1974-1992 del patrón 16 se retira. El patrón 18 queda recortado: el café se compara con la Tabla II (1994-2005), el petróleo pide reestimar la regresión con 1994-2005 y el criterio del pacto cafetero de 1989 sale. El conteo de criterios del libre que usa el patrón 18 se rehace al sellar, y β_p (y quizá β_c) pasarían a rango de sensibilidad si el recuento lo pide (sección 4.5).

**Procedencia: cómo quedó cada doble rol.** La primera versión ya decía que un estudio no puede fijar un parámetro y validarlo a la vez, pero no lo cumplía. Estos son los casos y su arreglo:

| Estudio | Doble rol en la primera versión | Rol único ahora |
|---|---|---|
| Prem y otros 2022 | Patrón reservado 22 y fuente del mecanismo de vacíos de M4 | Solo patrón 22. Los vacíos se estiman en la cadena con 1993-2012 |
| Dube y Naidu 2015 | Patrón reservado 24 y canal de la ayuda de EE. UU. | Solo patrón 24. El coeficiente de la ayuda se estima en la cadena |
| Kugler, Kugler y Herrera-Prada 2017 | Patrón reservado 11, ancla de M6 y θ de informalidad de M9 | Solo patrón 11. Las anclas pasan a Kugler y Kugler 2009 (otra reforma) |
| Acemoglu, Robinson y Santos 2013 | Calibraba M8 y fijaba el rango de su multiplicador | Solo calibra (patrón 25), con un rango previo amplio fijado por regla |
| Ch y otros 2018 | Calibraba M8 y fijaba el rango de su multiplicador | Patrón reservado 26 de M4 |
| Carroll y Pachón 2016 (hallado al corregir) | Supuesto estructural de M5 y parte del patrón 29 | Solo ancla; sale del patrón 29 |
| Sánchez y Chacón 2005 (hallado al corregir) | Fuente de los patrones 16 y 17 | Solo patrón 17; el 16 se recalcula con los datos |
| Calibración de PPI del PNUD (2000-2022) | Ancla de M3 que se solapaba con su bóveda (2016-2025) | La bóveda usa solo indicadores o años que el PNUD no usó |

### 4.2 Prueba fuera de muestra

1. **Bóvedas por módulo.** Cada una se sella antes de calibrar: la huella de las predicciones y de `patrones.json` se entrega a un tercero (decisión D9), y la abre y la corre alguien distinto del constructor, una sola vez. **No son ciegas:** quien diseña ya conoce esos años, y este documento ya cita sus cifras. Prueban el modelo fuera de su muestra de calibración, no frente a lo desconocido.

   | Módulo | Calibra con | Bóveda | Qué trae la bóveda |
   |---|---|---|---|
   | M2 · Nación | 1970-2005 | 2006-2026 | Bonanza y caída del petróleo, pérdida del grado de inversión, COVID, migración |
   | M3 · Estado por dentro | 2000-2015 | 2016-2025, solo con indicadores o años que el PNUD no usó | Indicadores de los planes de 2014, 2018 y 2022; COVID |
   | M4 · Territorio | 1993-2012 | 2013-2024, si pasa el control de datos de la semana 4 | Cese al fuego, acuerdo, vacío y reconfiguración, auge de la coca |
   | M5 · Política | 1994-2014 | 2015-2026 | Plebiscito y paros de 2019-2021 |
   | M11 · Sistema financiero (8-dic) | 1970-2005, con las cuñas congeladas en su promedio | 2006-2026 | Resistencia de 2008-2009, caída del petróleo y devaluación de 2014-2016, pandemia y alivios, subida de tasas de 2022-2024 y bancarización |

   Los choques de la bóveda entran como datos; el comportamiento no se recalibra. En la prueba de estructura, las cuñas quedan congeladas en su promedio del periodo de calibración; en la prueba de Δ, se usan como se responde (sección 2.1). Recaudo y deuda solo cuentan como prueba si el balance es una salida del modelo en la bóveda y no una entrada; si no, son casi identidades.

   **Actualizado el 8-dic (pregunta 14, D9 y M11).** La estimación del efecto de la cobertura celular en la violencia abre 2015-2020 (y 2013-2014, para la prueba de selección) de dos series que M4 tenía como prueba, los homicidios municipales de la Policía y los asesinatos selectivos del CNMH, y además la coca municipal como control. Esas series quedan «vistas» para las demás pruebas de M4 en esos años; solo 2021-2024 sigue ciega para ese canal, con su especificación y su huella registradas antes de bajar un solo dato, y quien guarda el sello (Edwin o Steven, D9) corre la validación una sola vez. La presencia armada, el desplazamiento y la coca nacional de 2021-2023 no se abrieron. M11 trae su propia bóveda (2006-2026), que abre y corre alguien distinto de quien construye.
2. **Espacial.** En M4, y en la parte municipal de M5, se calibra con unos departamentos y se predice el resto. Son bloques de departamentos estratificados por región, en 5 pliegues.
3. **Patrones reservados:** los 11 marcados R en la tabla de 4.1, con un umbral fijado contra el azar (sección 4.4).
4. **Prueba de Δ.** Reproducir hacia atrás cambios de política observados (la rebaja de parafiscales de 2012, la regla fiscal de 2011, las reformas tributarias de 2012 y 2016) y comparar el Δ del modelo con estimaciones cuasiexperimentales que no se usaron en el banco. Es la única prueba de lo que de verdad se responde, porque ningún patrón mide un Δ.
5. **Rivales que el modelo debe ganar:**
   - nación: un **pronóstico condicional con la misma información**, un VAR o proyecciones locales con los mismos choques y la cuña media, comparado con la prueba de Diebold y Mariano (1995) o con bootstrap, porque la muestra es pequeña. La caminata aleatoria con deriva y el AR(2) quedan como piso, no como rival: un modelo que ve los choques realizados les gana casi siempre;
   - territorio: persistencia, difusión espacial pura, una regresión espacial como la de Sánchez y Chacón, y un bosque aleatorio como el de Bazzi y otros (2022);
   - aprobación: caminata aleatoria;
   - alianzas: los tres nulos de la sección 2.5.
6. **Prospectiva 2027-2028, obligatoria y pública.** Es la única prueba de verdad ciega. Las predicciones se registran con fecha y huella antes de que pase el año: las de la nación (crecimiento, déficit y deuda) al cerrar E1, y las de las zonas en disputa, por subregión, al cerrar E3. Se comparan después con los datos oficiales, las alertas de la Defensoría y los mapas de la MOE. Nada se publica por municipio. (8-dic: D7 hace públicos los mapas por municipio con las reglas de la sección 2.6; la prospectiva de 2027-2028 sigue registrándose por subregión mientras Edwin no decida otra cosa. M11 registra con fecha y huella, al cerrar E1, crédito, mora, margen y tasas de 2027-2028.)

### 4.3 Sensibilidad global

1. **Cribado de Morris** (1991) con 20 trayectorias, sobre los libres, los anclados y los rangos de sensibilidad (unos 130 parámetros): unas 2.600 corridas. Sirve para podar lo que no mueve nada. La combinación de métodos sigue a ten Broeke y otros (2016).
2. **Índices de Sobol** (estimador de Saltelli) de primer orden y totales, para los 15 a 20 parámetros más influyentes. Se calculan sobre el PIB por habitante contrafactual, el Gini, la violencia, el control territorial y el orden de las medidas. Con N = 1.024 son entre 20.000 y 45.000 corridas, así que se hacen sobre emuladores gaussianos escritos en JavaScript desde el principio, dentro del presupuesto de corridas fijado en E0.
3. **Ajuste histórico por olas** (*history matching*; Vernon, Goldstein y Bower 2010; Andrianakis y otros 2015). Se descarta la región de parámetros con implausibilidad mayor que 3 en cualquier patrón. Después, estimación bayesiana (ABC, o verosimilitud donde exista; Platt 2020), con la discrepancia del modelo escrita de forma explícita (Kennedy y O'Hagan 2001). **La discrepancia lleva un previo estrecho, fijado antes de calibrar:** si es ancha, cualquier cosa pasa. Queda un ensamble posterior de 200 a 300 juegos de parámetros × 20 semillas, que se usa solo para las conclusiones finales; para decidir bastan 50 × 5.
4. **Variantes de estructura, todas publicadas.** La lista completa se fija en `patrones.json` antes de calibrar, y se publican todas las variantes, no solo las conclusiones que sobreviven. Cada respuesta dice cuántas variantes razonables la contradicen:
   - Cobb-Douglas o CES;
   - Tullock o Hirshleifer;
   - PPI con o sin red de derrames;
   - 2, 3 o 5 estados de control;
   - alianzas prendidas o apagadas, y juego por pares o con ternas;
   - opinión sin dinámica, con Hegselmann y Krause, o con Deffuant;
   - cuña aditiva o proporcional, y congelada o año a año.

   Todas son de la misma familia y comparten datos y cuñas: que una conclusión sobreviva a todas no prueba que sea cierta (sección 2.2).
5. **Variantes de datos:**
   - pobreza empalmada o no;
   - CNMH, CERAC o UCDP, y cada fuente de presencia armada dejada fuera;
   - cuentas del WDI o del DANE.
6. **Prueba del paso:** correr M4 y M5 por trimestre no debe cambiar las conclusiones.

Toda respuesta se publica como distribución sobre el ensamble y las semillas, junto con los índices de Sobol de los parámetros que la cargan y el rango entre variantes.

### 4.4 Criterio de éxito y compuertas

Se registra en `datos/patrones.json` antes de calibrar, y su huella la guarda un tercero. Antes de empezar, para cada módulo se escribe qué resultado lo haría rechazar; por ejemplo, para M4: «si no le gana a la persistencia en el puntaje de Brier, M4 no se usa para Q8a».

1. **Huella y procedencia:** con todo en neutro, `node tools/regresion.js` da idéntico en cada commit, y la prueba de procedencia no encuentra ningún estudio con dos roles.
2. **Dentro de muestra:** al menos 15 de los 18 patrones de calibración quedan dentro de su tolerancia en al menos la mitad del ensamble, y ninguno con el signo equivocado. Se miden sin las cuñas año a año, y solo cuentan los criterios que el nulo no pasa.
3. **Fuera de muestra:**
   - **nación:** le gana al pronóstico condicional con la misma información, con una diferencia significativa (Diebold-Mariano o bootstrap; el umbral se fija en `patrones.json`), en al menos 2 de 3 series: PIB por habitante, recaudo y deuda, estas dos solo si el balance es una salida;
   - **territorio:** mejor puntaje de Brier que la persistencia y la difusión en las transiciones de la bóveda; AUC de al menos 0,75 contra una fuente dejada fuera, y al menos 0,05 sobre el mejor nulo; acierto contra la verdad de campo en dos departamentos;
   - **aprobación:** mejor que la caminata aleatoria;
   - **indicadores de PPI:** 2 de cada 3 dentro de su banda, solo con los que el PNUD no usó.
4. **Reservados, contra el azar.** El número de aciertos se fija contra un nulo binomial con p < 0,05: con 11 reservados, al menos 9; con 10, 9; con 8, 7; con 6, los 6. El criterio de la primera versión, «7 de 10 con el signo correcto», lo pasa el puro azar 17 % de las veces. Donde el estudio da magnitud, se exige la magnitud (dentro de su intervalo de 95 %), no solo el signo.
5. **Deriva del zoom.** Con la corrección en el juego aparte, el statu quo del zoom cae en default en menos de 20 % de las semillas a 40 trimestres, desde cada ancla (2010, 2014 y 2026; 200 semillas). Si no, el zoom no se usa en Q6 ni en Q7. Hoy, desde la base y sin corregir, da 36 %. **Actualizado el 8-dic (pregunta 4, compuerta con el límite superior):** se juzga con el límite superior del intervalo de 95 % y no con el valor medido: pasa si p̂ + 1,96·√(p̂(1 − p̂)/N) < 0,20, con N las semillas de cada ancla. Con 200 semillas eso pide un medido de 15 % o menos; con 400, de 16,25 %; con 1.000, de 17,6 % (Wilson y Clopper-Pearson, de 1 a 2 puntos más estrictos con 200). Con el valor medido, un zoom cuyo default real fuera de 20 % pasaría casi la mitad de las veces; con el límite superior, de 3 a 4 de cada 100. Se corre con 1.000 semillas por ancla y con A1 apagado. Desde las anclas donde el statu quo quiebra siempre (2026 sin ajuste, pregunta 3), la diferencia pareada del porcentaje de default es 0 y solo mide el trimestre del primer default (M9.38).
6. **Identificación:** al menos 70 % de los libres con un intervalo posterior de 90 % menor que la mitad de su rango previo, después de pasar la prueba de recuperación con datos sintéticos.
7. **Estabilidad:** el orden de las medidas de Q7 tiene una tau de Kendall de 0,7 o más entre mitades del ensamble y entre variantes de estructura. Un orden estable no prueba que sea correcto, así que se publica junto con el rango entre variantes.
8. **Cuñas y Δ:** las cuñas se publican, y si una explica más de la mitad de la variación o tiene tendencia, la calidad baja un nivel; la prueba de Δ pasa en al menos un cambio de política observado; el Δ no cambia de signo entre las formas de la cuña.
9. **Lo que falla se publica así:** baja de peldaño y de calidad, y no se reajusta contra los patrones de validación.

El criterio de la primera versión «sin default explícito en 1970-2026 en al menos 80 % del ensamble» sale de la lista: era la misma restricción usada para calibrar (sección 2.3, M2).

**Compuertas.** Cada una tiene una salida pactada de antemano y algo que se entrega aunque falle.

| Compuerta | Al final de | Qué exige | Si falla | Se entrega igual |
|---|---|---|---|---|
| 0 | E0 | 30 efectos verificados con cita literal, 10 % auditado por una persona y la tasa de error publicada (8-dic, pregunta 2: 30 cotejos al azar, hechos por cualquiera que lo declare, con la cota exacta de Clopper y Pearson: 9,5 % si no hay errores, 14,9 % con uno y 19,5 % con dos); patrones verificados y sellados por un tercero; procedencia sin dobles roles; deriva del zoom y costo del prototipo medidos; control de datos de M4 en la semana 4 | E1 arranca solo con contabilidad (peldaño 1) y se avisa. Si falla el control de datos, M4 se queda por departamento | El atlas descriptivo; Q1 y Q2 descriptivas |
| 1 | E1 | Bóveda de M2 frente al pronóstico condicional; prueba de Δ en al menos un cambio de política; M4 por departamento le gana a la persistencia | Una sola revisión de estructura (por ejemplo, CES o un sector financiero mínimo). Si vuelve a fallar, «cuánto más rico» se responde solo con contabilidad y efectos medidos, con calidad baja | Q1 contable con el embudo; Q2a con contabilidad y separación de factores; Q8a en el atlas |
| 2 | E2 | Prueba de recuperación de PPI; bóveda de M3 con indicadores que el PNUD no usó | M3 queda como embudo contable con ejecución y rigidez observadas, sin funcionarios que deciden. Q1 por dentro queda en calidad baja en su parte de dinámica | Q1 por dentro en la versión del embudo, con la fuga como cota |
| 3 | E3 | M4 municipal gana a los nulos fuera de muestra, acierta contra una fuente dejada fuera y contra la verdad de campo en dos departamentos, y recupera los reservados de M4 (17, 22, 23, 24, 26 y 28) con el umbral binomial (8-dic, D6: las ventanas de los reservados 17, 24 y 26 empiezan en 1993) | El territorio se queda en la versión por departamento de E1, y Q8a en calidad baja (8-dic, D7: y el mapa público vuelve a departamentos, con las mismas reglas de publicación) | Mapas observados, favorabilidad y el M4 por departamento |
| 4 | E4 | Aprobación y reformas les ganan a la caminata; el orden de las medidas es estable; el zoom pasa la deriva corregida (8-dic: con el límite superior del intervalo de 95 %) y el re-anclaje de 2014-2024; los órdenes de las medidas son dos, uno por objetivo (8-dic) | Los escenarios se reportan en forma cualitativa; el zoom queda solo para pruebas de estrés desde 2026 | La tabla de medidas con sus rangos, sin orden |
| 5 | E5 | M8 converge en al menos 95 % de las corridas, sin depender del orden ni de la semilla; la retroprueba les gana a los tres nulos por fuera de su intervalo; la ablación y el puntaje de Brier no empeoran | Las alianzas quedan como explorador, sin cifras | El semáforo descriptivo del catálogo depurado |

### 4.5 Regla de parámetros libres frente a patrones

**Definiciones:**

- **Libre:** se ajusta para que el modelo reproduzca los patrones de calibración.
- **Anclado:** su valor y su rango vienen del banco de evidencia. No se ajusta, pero se recorre en la sensibilidad.
- **Estimado:** sale de una estimación estadística con su propia muestra; por ejemplo, la cadena oculta del territorio, la ecuación de aprobación o los factores de PPI de cada indicador. Se juzga por su desempeño fuera de muestra, no por los patrones.
- **Rango de sensibilidad:** ni se ajusta ni se estima, porque no hay con qué. Se recorre en un rango previo publicado y su efecto se reporta aparte; por ejemplo, la fuga de M3 o las tasas de error de la detección judicial.

**Reglas:**

1. **Tope por módulo:** a lo sumo un parámetro libre por cada tres criterios independientes de calibración que lo mueven, según el cribado de Morris. Dos criterios de la misma serie en años vecinos cuentan como uno. Un estudio cuenta como un patrón aunque traiga varios coeficientes.
2. **Reserva:** al menos un tercio de los patrones nunca calibra (hoy 11 de 30; 8-dic: 18 de 39 con M11), y cada módulo con libres tiene al menos un patrón reservado o un tramo de validación.
3. **Identificación:** si más de un tercio de los libres de un módulo no se identifica (criterio 6 de 4.4), esos libres vuelven al valor de la literatura o el mecanismo queda en neutro.
4. **Parsimonia:** cada módulo, actor o mecanismo debe empeorar al menos dos patrones cuando se quita, medidos con patrones que ese módulo no usa para calibrar. Si no, se quita.
5. **Procedencia:** un estudio, un rol (regla 6 de la sección 2.1), con prueba automática.
6. **Nunca se agrega un parámetro para «arreglar» un patrón que falló.** El patrón se reporta como fallido.
7. **Se cuentan los grados de libertad efectivos, no los nominales.** Los 21 libres no son la cuenta que importa: con tantas perillas, y con la decisión final de qué se publica y cómo se llama, el modelo podría acomodarse a casi cualquier resultado, y la regla de parsimonia se evaluaría con esas mismas perillas. Por eso se publican además:
   - los **parámetros efectivos**: cuántos se identifican de verdad en todo el modelo, no solo entre los libres, medidos por cuánto se encoge la varianza del previo al posterior;
   - los coeficientes estimados (cadena oculta, PPI, M5) y su número efectivo con el n recalculado;
   - las **decisiones de análisis** (variantes, tolerancias, la regla de la cuña grande, el previo de la discrepancia), fijadas todas antes de calibrar. Se publica cada variante, no solo las que sobreviven;
   - en cada respuesta, cuántas configuraciones razonables la contradirían.

| Módulo | Libres (tope) | Patrones de calibración | Reservados | Además |
|---|---|---|---|---|
| M2 · Nación | 8 | 1 a 5 y 7 a 10 | 6 | ~25 anclados; reacción fiscal estimada, con coeficiente que puede cambiar bajo estrés |
| M3 · Estado por dentro | 3 | 12 | 13, 14 | La fuga como rango de sensibilidad; factores de PPI (2 por indicador) solo si pasan la prueba de recuperación |
| M4 · Territorio | 5 | 15, 16, 18, 19, 20 | 17, 22, 23, 24, 26, 28 | Coeficientes de la cadena oculta (con 3 estados, menos de los 200-300 de la primera versión), estimados con algo menos de 35.000 municipio-años o con los departamento-años; tasas de registro con previo fuerte; el 21 no cuenta |
| M5 · Política | 2 | 29 | 30 | Ecuaciones de aprobación y de reformas, estimadas; celdas de T06 calculadas con código |
| M6 · Normas | 2 | 8, 9 (evasión e informalidad) | 11 | Anclas de Kugler y Kugler (2009) y de Ortega y Scartascini (2020) |
| M7 · Tendencias | 0 | — | — | Parámetros de Bass estimados con cada serie |
| M8 · Alianzas | 1: el multiplicador político–armado | 25; 27 hasta 2012 | 27 desde 2013, contra los nulos | Pesos de la utilidad fijados por regla; sin cifras si no cumple; para explorar puede usar más |
| M9 · Zoom | 0 nuevos | — | 11 | 3 recalibrados con evidencia y la corrección de la deriva, en un juego aparte |
| M11 · Sistema financiero (8-dic) | 2: θ_H es el único declarado | 31 y 32 (el 32 se espera que falle) | 33 a 39 | Estimados: suavizamiento de la mora, persistencia y reversión del precio de la vivienda y tendencias; anclados: los de Villar, Salamanca y Murcia (2005), Gómez-González y Kiefer (2006), Carranza y Estrada (2007) y Julio (2006); rango de sensibilidad: la cobertura del rescate; el costo fiscal es patrón reservado |
| **Total** | **21 nominales** (8-dic: 22 con M11) | **18 patrones, unos 60 criterios** (8-dic: 20 con los patrones 31 y 32) | **11** (8-dic: 18 con los patrones 33 a 39) | Los parámetros efectivos y las decisiones de reporte se cuentan aparte (regla 7) |

**Actualizado el 8-dic.**

- **Conteo.** Con M11, los libres nominales pasan de 21 a 22 (el libre declarado de M11; si se cuenta por tope, serían 23) y los declarados de la cadena anual, de 17 a 18; con los 5 del juego aparte del zoom son 23 en total. La reserva (regla 2) sube a 18 de 39. M4 puede bajar de 5 a 3 o 4 libres: al rehacer el conteo de criterios del patrón 18 con la ventana de 1993 (D6), β_p, y quizá β_c, pasarían a rango de sensibilidad; se decide al sellar. Recuento del 10-dic: bajó a 3, porque ni β_c ni β_p llegan a tres criterios independientes.
- **Operadores nuevos.** Ningún parámetro de A1, F1, F2 y F3 es libre: σ, φ, π, ρ_c, α, d_0, δ, η y τ̂ son rangos de sensibilidad o intervalos sin evidencia (peldaño 5), o se estiman con su propia muestra por clase cuando haya episodios (M0.22); no deciden el orden de las medidas, y su prueba de rechazo los devuelve a su neutro.
- **M11.** θ_H se identifica con las tres fases del patrón 31; si no se identifica, vuelve a su previo y el canal del precio de la vivienda queda en neutro.

## 5. Los datos

### 5.1 Lo que trae la fase 1 (corte del 5-dic a las 9:10; sigue llegando)

- **Fichas de plan:** 14 de 15 (1970, 1974, 1978, 1982, 1986, 1990, 1998, 2002, 2006, 2010, 2014, 2018, 2022 y 2026).
  - Falta la de 1994-1998, «El Salto Social».
  - Las 14 declaran confianza media y tienen la verificación pendiente. Su verificador es otro agente del mismo modelo, así que hace falta una revisión por una persona (sección 2.3, M0).
  - Traen unas 148 causas con un peso ordinal de 1 a 5 y 69 contrafactuales con magnitud y fuente.
- **Lo que dicen las causas** (conteo hecho hoy):
  - el choque externo es la causa de mayor peso en 7 de 14 planes;
  - las otras nueve tienen pesos parecidos entre sí;
  - por eso Q1 pide casi todas las piezas a la vez.
  - **Cuidado:** los pesos son juicios ordinales de un agente, no medidas. La primera versión los sumaba («el choque externo pesa 14 % del total») y planeaba un Shapley sobre ellos, y eso no se puede hacer con una escala ordinal. Además, parte de lo que las fichas llaman choque externo es semiendógeno (sección 2.7), y la ficha 2010 dice que no encontró una descomposición causal entre la bonanza y el plan.
- **Lo que piden los contrafactuales:** sobre todo rigidez (14 menciones), estabilidad de reglas (13), ejecución (13), capacidad territorial (12), ahorro de bonanzas (10), fiscalización (9), gobernabilidad (9) y cumplimiento (8). Conflicto e ilegalidad aparecen en 9.
  - **Muchos son techos, no efectos.** Llevar la ejecución del SGR de 55,6 % a 87 % es la brecha entre dos ejecutores distintos, y comparar el Fondo Adaptación con la vivienda gratuita «con igual desempeño por unidad» compara casos que no son comparables. En E0 cada contrafactual se etiqueta «efecto» o «techo», y se cuenta cuántos hay de cada uno.
  - Los conteos de la primera versión (25 de 69 al cerrar E1, 47 al cerrar E2, 55 al cerrar E3 y 67 al cerrar E4) eran de mecanismos disponibles, no de efectos identificados.
  - Dos (el UPAC en 1970 y la exclusión del crédito privado en 1978-1982) piden un sector financiero (decisión D8).
- **Fichas temáticas:** 2 de 14, ambas sin verificar.
  - T06, economía política y gobernabilidad: trae una definición operativa de favorabilidad y gobernabilidad, la clasificación de cada gobierno y rangos para M5. Su clasificación usa categorías fuera de su propia regla, así que las celdas se recalculan con código (sección 2.3, M5). No trae serie de aprobación, ni la composición verificada de las coaliciones de 1974-2018, ni evidencia cuantitativa de los cupos o la «mermelada».
  - T11, riqueza y distribución: crecimiento, Gini y pobreza con sus cortes de método, redistribución fiscal, tierra, brechas regionales y una tabla de mecanismos con rangos para M2. Su confianza es alta para 2002-2025 y baja para 1970-1990.
- **Catálogo de fuentes:** a las 9:10 eran 14 archivos en `datos/catalogo/` con unas 617 fuentes, y siguen llegando notas.
  - **Acceso:** 539 abiertas, 22 con registro gratuito, 16 por solicitud y 19 de pago.
  - **Verificación:** 408 verificadas como accesibles y 168 vistas solo en su página.
  - **Parámetros:** 312 fuentes traen en total 918 valores de parámetros.
  - **Notas por módulo:** de `F01` a `F20`; las que más pesan aquí son `F02` (fisco), `F03` (Estado por dentro), `F04` (territorio) y `F13` (estudios con parámetros).
- **Alianzas:** 105 registros en dos archivos de `datos/` que se solapan: a lo sumo unos 83 hechos distintos (sección 2.5).
- **Bloques de series de 1970-2025:** todavía no hay archivos de series en `datos/`.

**Siete hallazgos de la fase 1 que cambian el diseño:**

1. **El hueco más grave es el de M3: no hay cómo medir la fuga.** No apareció ningún estudio colombiano con una tasa de fuga o de ejecución del gasto (nota `F13`), ni un panel de desvío de fondos (`F02` y `F03`): solo medidas de riesgo, de percepción y de sanción. La nota `F03` sí documenta *Policy Priority Inference* aplicada a Colombia por el PNUD (2024), pero no leyó sus ecuaciones ni encontró datos replicables; `F13` había tomado «PPI» por *Private Participation in Infrastructure*. Por eso la fuga queda como cota.
2. **La presencia armada no se puede leer directa:** las siete bases públicas difieren mucho entre sí (sección 2.6).
3. **El panel municipal del CEDE solo se obtiene por solicitud** (nota `F04`). Los paquetes de replicación abiertos (Osorio; Acemoglu y otros, 2013 y 2015) cubren casi todo el conflicto de 1988-2005, pero no 2006-2024, que es justo la bóveda del territorio. Por eso el control de datos de la semana 4.
4. **Lo municipal de 1970-1990 está casi vacío.** El CNMH registra apenas 54 masacres en toda la década de 1970, los certificados de defunción del DANE empiezan en 1979, y en los paquetes la violencia por municipio empieza en 1988 y los votos en 1991.
5. **Faltan efectos con magnitud** para el ahorro de bonanzas, la justicia, la tierra y los choques externos que Edwin agregó el 5-dic (tecnología, migración venezolana, El Niño y La Niña, terremotos, COVID). También faltan los valores p y q de las curvas de Bass.
6. **Hay que bajar con navegador algunos documentos:** los PDF del Banco de la República devuelven un captcha a las descargas automáticas, y entre ellos está Cárdenas (2007). Tampoco aparecieron los paquetes de replicación de Dube y Vargas (versión de revista), Angrist y Kugler, Dube y Naidu, Prem y otros, y Fergusson y otros.
7. **Los dos archivos de alianzas se solapan** y mezclan clases opuestas de alianza; para medios, iglesias y sociedad civil casi no hay episodios (sección 2.5).

**Conclusión.** Ya hay materia prima: cientos de valores de parámetros y unos 80 hechos de alianza. Pero todavía no está en el formato del banco (un canal, un rango, un diseño, un peldaño y una cita literal por efecto), no la ha revisado una persona, y lo que más falta es justo la plata por dentro, que con lo que hay no se puede medir. Por eso la etapa 0 y la ola 2a van primero, y la ola 2a empieza por buscar una medición independiente de la fuga.

### 5.2 Lo que falta, por módulo

Las URL van al catálogo `datos/catalogo/` con su verificación; aquí solo van los nombres. Donde el acceso no está confirmado, dice «por confirmar».

| Módulo | Qué falta | Fuentes públicas | Acceso |
|---|---|---|---|
| M0 · Banco | Unos 120 efectos con rango, diseño, canal y cita literal; `procedencia.json`; patrones con tolerancias y nulos; la auditoría por una persona de 10 % de las cifras | Paquetes de replicación (openICPSR de la AEA, Harvard Dataverse de APSR, AJPS y JOP, sitios de REStud y REStat); fichas temáticas; fichas de plan verificadas | Abierto |
| M1 · Reloj | Series 1970-2025 y eventos fechados, con la clase de cada choque; reglas en ADICO; curvas de adopción | FRED; precios de commodities del FMI y el Banco Mundial; Federación Nacional de Cafeteros; UNODC (precios de la cocaína); Migración Colombia; NOAA (índice ONI); Diario Oficial; relatoría de la Corte Constitucional; MinTIC y UIT | Abierto |
| M2 · Nación | Series empalmadas: PIB por sectores, inversión pública y privada, capital, recaudo por impuesto, gasto por componente, deuda; distribución antes de 2002; estimaciones cuasiexperimentales para la prueba de Δ | Penn World Table 11.0 (1950-2023); API del WDI; cuentas nacionales del DANE y sus empalmes; series históricas del Banco de la República (GRECO); MinHacienda; Londoño (1995) para la distribución histórica; GEIH; SEDLAC | Abierto |
| M3 · Estado por dentro | Una medición independiente de la fuga (ningún estudio colombiano, `F13`); ejecución por partida y nivel; metas y avances del PND; ejecución territorial; hallazgos; las ecuaciones de PPI | SIIF y Portal de Transparencia Económica (MinHacienda); Sinergia, SUIFP y SPI (DNP); FUT, CUIPO y CHIP (Contaduría); SECOP, con las adiciones y suspensiones de SECOP II; hallazgos fiscales de la Auditoría General y las contralorías (2018-2022); índice de desempeño fiscal y medición de desempeño municipal (DNP); informes de la Contraloría; WGI; V-Dem; código de PPI y su aplicación del PNUD (2024) | Abierto; PPI con licencia MIT (verificada) |
| M4 · Territorio | Panel municipal armonizado a 1993 con la tabla de la DIVIPOLA; eventos separados por tipo (inferencia y prueba); coca municipal; red de vecindad; cobertura real del CNMH y rezago del RUV, antes de la semana 4; verdad de campo para dos departamentos | Panel municipal del CEDE (1993-2023); CNMH (Observatorio de Memoria y Conflicto, desde 1958); UCDP-GED (desde 1989); CERAC; SIMCI (coca por municipio desde 2001); RUV (desde 1985); Medicina Legal; alertas tempranas de la Defensoría; MOE; EVOA; DIVIPOLA y MGN; IGAC; luces nocturnas (DMSP y VIIRS); informes regionales de la Comisión de la Verdad y la JEP | CEDE por solicitud (`F04`; decisión D2); paquetes de replicación abiertos para 1988-2005; CERAC por confirmar; cobertura del CNMH por confirmar; el resto abierto |
| M5 · Política | Serie de aprobación (no está en T06); composición verificada de las coaliciones de 1974-2018; curules y reformas para calcular las celdas de T06 con código; cupos y «mermelada» con cifras; resultados electorales municipales; votaciones y proyectos; protesta; fallos | Registraduría (desde 1958) y base electoral del CEDE; Congreso Visible; Invamer; Base de Datos de Luchas Sociales del CINEP (desde 1975); ACLED; relatoría de la Corte Constitucional | Invamer y CINEP por confirmar |
| M6 · Normas | Evasión, informalidad, justificaciones para incumplir, sanciones | Estimaciones de evasión de la DIAN; GEIH; Encuesta de Cultura Ciudadana de Corpovisionarios; LAPOP (desde 2004); Latinobarómetro (desde 1995); WVS; Encuesta de Cultura Política del DANE; Procuraduría | LAPOP con registro gratuito; el resto abierto o por confirmar |
| M7 · Tendencias | Series de urbanización, educación, religión, medios, digitalización, migración y movimientos | Censos de 1973, 1985, 1993, 2005 y 2018; WDI; Pew (2014); Latinobarómetro; FLIP; Media Ownership Monitor; MinTIC | Abierto |
| M8 · Alianzas | Depurar el catálogo (al menos 21 pares duplicados), agruparlo en familias, separar las cuatro clases por legalidad, revisar el campo `evidencia`, anonimizar, marcar los procesos abiertos; sumar episodios municipales (hoy 6 distintos) y de medios, iglesias y sociedad civil; recursos de los actores por periodo | Procesos de la Corte Suprema (parapolítica); Corte IDH (Unión Patriótica, 2022); JEP; CNMH; Comisión de la Verdad (2022); datos de replicación de Acemoglu y otros (2013), Ch y otros (2018) y Fergusson y otros (2021) | Abierto |
| M9 · Zoom | θ de informalidad (Kugler y Kugler 2009); sensibilidad del spread; rigidez; anclas de 2010, 2014 y 2026 para medir y corregir la deriva | GEIH y PILA; EMBI; MFMP; Encuesta Anual Manufacturera | EMBI por confirmar |
| M11 · Sistema financiero (8-dic) | Series por tipo de entidad anteriores a 1998 (cartera, depósitos, mora, capital); tasa de política, DTF y valor del UPAC y la UVR; precio de la vivienda (IPVU); costo de los rescates; balances por entidad para la capa de contagio (por pedir) | Superintendencia Bancaria y Superfinanciera; Banco de la República (SUAMECA y Reporte de Estabilidad Financiera); FOGAFIN (2009); Banca de las Oportunidades | Abierto, salvo los balances por entidad (por solicitud, por confirmar) |

**Actualizado el 8-dic.** (D2) Edwin decidió pedir el panel del CEDE. (Pregunta 1) Pidió, a su nombre, todas las bases que frenaban tres motores: CINEP, la Encuesta Nacional de Diversidad Religiosa, ACLED, la base de alcaldes de Daly y V-Party; con los microdatos del CINEP, MinTIC, SIMCI, CNMH y HRDAG y los de la Superfinanciera se estimarían α, H y τ de los operadores fractales. (Pregunta 14) Los guiones y los resultados de 2015-2020 de la estimación de la cobertura celular van al repositorio en `tools/q14/`; la validación de 2021-2024 está escrita y sin correr. (M11) Los balances por entidad de la Superfinanciera y de FOGAFIN son una pregunta abierta de M11.

### 5.3 Segunda ola de investigación

Se hace por partes, en el orden en que la piden las etapas.

**Ola 2a, ahora, para E0 a E2 (decisión D3):**

1. **La plata por dentro, primero.** Buscar una **medición independiente de la fuga**: hallazgos fiscales de la Auditoría General y las contralorías, adiciones y suspensiones de contratos en SECOP II, obras inconclusas con fuente oficial y estudios de sobrecostos. Leer las ecuaciones de *Policy Priority Inference* y su aplicación del PNUD a Colombia, con sus datos si existen.
2. **Pasar al formato del banco** los valores de parámetros que ya trae el catálogo, más los «mecanismos para el modelo» de las fichas temáticas y la sección 12 de las fichas de plan. Cada uno va a `datos/efectos.json` con canal único, rango, diseño, peldaño y cita literal de su tabla o página, y a `datos/procedencia.json` con su único rol. Prioridad: rigidez, ejecución, capacidad territorial, ahorro de bonanzas, fiscalización, estabilidad de reglas, gobernabilidad y cumplimiento.
3. **Revisión por una persona:** una muestra al azar de 10 % de los efectos y los patrones, más los 30 efectos de la compuerta 0 y las 14 fichas, con la tasa de error publicada. (8-dic, pregunta 2: 30 cotejos al azar en vez del 10 %.)
4. **Fichas de plan:** verificar las 14, escribir la de 1994-1998 y etiquetar cada contrafactual «efecto» o «techo».
5. **Series nacionales empalmadas**, con los cortes marcados y la clase de cada choque.
6. **Rigidez:** sus componentes desde 1990, y la ejecución presupuestal por plan y por nivel (SIIF, Sinergia, FUT, CHIP).
7. **Estimaciones para la prueba de Δ:** cuasiexperimentos de la regla fiscal de 2011 y de las reformas tributarias de 2012 y 2016 que no estén en el banco.
8. **Documentos bloqueados:** bajar con navegador los PDF del Banco de la República que devuelven captcha, entre ellos Cárdenas (2007), y la versión de revista de Dube y Vargas.

**Ola 2b, que arranca ya por la demora del acceso, para E1 y E3:**

1. **El panel municipal.** Pedir el del CEDE ya y, en paralelo, armar la versión abierta. Para 1988-2005 ya están los paquetes de replicación. Para 2006-2024 hay que armarla con CNMH, SIMCI, UCDP, RUV, Registraduría, FUT y CHIP. **Antes de la semana 4,** confirmar hasta qué año llega el CNMH y cuánto rezago tiene el RUV, para el control de datos.
2. **Los eventos del CNMH, separados** en los dos grupos de la sección 2.6: los que sirven para inferir y los que sirven para probar.
3. **El resto de lo municipal:** coca, resultados electorales, MOE, desempeño municipal, red de vecindad y la tabla de equivalencias a 1993 de la DIVIPOLA, con la que se recuentan los municipios y los municipio-años.
4. **Verdad de campo para dos departamentos:** eventos verificables, partes de la Fuerza Pública e informes regionales que no entren a la estimación.
5. **Los paquetes de replicación que faltan:** Dube y Vargas (versión de revista), Angrist y Kugler, Dube y Naidu, Prem y otros (2022 y 2023), Fergusson y otros, y el documento de Sánchez y Chacón.

**Ola 2c, antes de E5:**

1. **Depurar el catálogo de alianzas.** Quitar los duplicados, agruparlos en familias, separar las cuatro clases (colusión ilícita, negociación legal de paz, coalición, concertación), añadir el estado de cada proceso, revisar que «fallo» sea un fallo sobre el hecho, anonimizar por rol y periodo, y sumar episodios municipales. Las alianzas que implican delitos entran solo con fallo sobre el hecho o informe oficial.
2. **Más episodios de medios, iglesias y sociedad civil**, antes de prometer nada de Q8b sobre ellos, y los del tipo simétrico político–armado insurgente.
3. **Los recursos de cada tipo de actor por periodo:** escaños, membresías, audiencias y estimaciones de combatientes.
4. **Series de religión, medios y opinión**, y la serie de aprobación presidencial.
5. **Parámetros de difusión:** p y q de Bass para las tecnologías, y umbrales para los movimientos. Además, efectos con magnitud de los choques del 5-dic: tecnología, migración venezolana, El Niño y La Niña, terremotos y COVID.
6. **Posiciones de los actores**, solo donde hay datos (votaciones nominales; encuestas a legisladores desde 1994). Donde no hay datos, no se inventan.

## 6. El trabajo de Steven: qué se reusa y cómo se respeta

**Qué se reusa:**

- **El motor entero, como zoom (M9):** mercados en Cournot, informalidad óptima, costo de uso del capital, traslado de utilidades, relocalización, captura regulatoria, mercado de deuda con prestamistas heterogéneos, default, buitres, cláusulas de acción colectiva y holdouts, y paros y estallido. Ninguna regla suya cambia. (8-dic, D1: solo como prueba de estrés, siempre en pareja con su statu quo.)
- **Su forma de ser transparente:** cada supuesto en un archivo, con su fuente. Cada módulo nuevo tiene su propio archivo de supuestos al estilo de `src/config.js`.
- **Su metodología:** Monte Carlo y ablación (`experiments.js`), generalizados en el coordinador. La «tasa de países quebrados» sigue siendo la medida de crisis del zoom, pero como diferencia pareada contra el statu quo, con las mismas semillas, porque el statu quo ya deriva hacia el default (sección 2.3, M9).
- **El corredor sin interfaz** (`tools/headless.js`) y el laboratorio (`lab.html`), que gana pestañas: evidencia, historia, territorio y escenarios. El juego sigue igual y puede mostrar después el mapa de control.

**Cómo se respeta.**

- **Rama.** Todo va en `contrafactuales-pnd`, que ya existe en local. El primer commit lleva solo `tools/regresion.js`, su huella, el diagnóstico, este documento y la investigación, sin ningún cambio del motor. Hoy esos archivos están sin seguimiento en git.
- **Huella.** `node tools/regresion.js` (5 partidas, Monte Carlo de 8 paquetes y Laffer del IVA) pasó hoy en unos 5 segundos. Debe pasar en cada commit con todo en neutro. Es un «atraque» en el sentido de Axtell y otros (1996): el modelo extendido, en neutro, da lo mismo que el original. Agregar claves nuevas a `record()` no la rompe. Un mecanismo nuevo que use azar lleva su propio generador: tocar `w.rng` cambia todas las partidas. Junto a la huella corre la prueba de procedencia (`tools/procedencia.js`).
- **A lo sumo siete enganches en `model.js`.** Cada uno tiene un valor neutro y una línea que dice cuál es:
  1. `createWorld({ anclas, parametros })` para re-anclar el año de arranque y para usar el juego de parámetros aparte (recalibraciones con evidencia y corrección de la deriva). Neutro: sin anclas y con los valores de `config.js`.
  2. Modo series en `exogenous`. Neutro: el AR(1). En modo series se siguen consumiendo los mismos sorteos, para que las demás fuentes de azar no cambien.
  3. Ejecución y fuga en `execSpending` y `reach()`. Neutro: 1 y 0.
  4. Seguridad y extorsión regional desde M4. Neutro: la dinámica propia de Steven y extorsión 0.
  5. Costo moral en `chooseInformality`. Neutro: 0. (8-dic: el costo moral usa como norma de los pares el promedio de las empresas de su región y, con λ > 0, de su sector, con pesos que caen como potencia de la distancia entre regiones (F1, M9.39) y una memoria de K trimestres (F2, M9.40); con 1/α = 0, λ = 0 y δ = 0 devuelve la fórmula de hoy bit a bit.)
  6. Aprobación intercambiable. Neutro: su fórmula.
  7. Regla de reacción fiscal en `government`. Neutro: apagada.

  **Actualizado el 8-dic (A1 y el zoom).** A1 no es un enganche nuevo en `model.js`: se llama desde el corredor, con un generador de azar propio de M10 (semillas pareadas entre la medida y el statu quo), y apagado devuelve la entrada sin sortear nada. Regla de la integración: A1 hacia el zoom corre solo en el mapa de exploración; en las demás respuestas, σ = 0 hacia M9 (M10 lo había dejado así y el diseño de M9 había aplicado A1 a ocho enlaces; en neutro las dos lecturas coinciden). Falta el sí de Steven para el enganche 5 con F1 y F2, para llamar A1 desde el corredor y para los puntos de lectura del 5-dic. Nada se tocó en `src/` y `node tools/regresion.js` da «Sin regresión».
- **Código nuevo en carpetas propias:** `src/acople/`, `src/historia/`, `src/estado/`, `src/territorio/`, `src/politica/`, `src/sociedad/` y `src/actores/`, más `tools/` y `datos/`. Si un módulo nuevo falla al cargar, el juego y el laboratorio corren como hoy.
- **Recalibraciones aparte.** Las recalibraciones con evidencia y la corrección de la deriva van en un juego de parámetros aparte. `src/config.js` y `docs/MODELO.md` no cambian sus valores ni sus resultados. La extensión se documenta en `docs/` con archivos propios y un enlace desde el `README`. Que el zoom se use solo en diferencias, y con la deriva corregida, se le consulta a Steven en el primer pull request.
- **Pull request.** Un pull request por etapa, para que Steven revise cambios pequeños. Nada sube a GitHub sin el sí de Edwin, y nada llega a `main` sin el sí de Steven, porque subir a `main` publica su página de inmediato (decisión D4). (8-dic, D4: la rama y el pull request #1 hacia `main` ya están publicados; nada entra a `main` sin el sí de Steven.)
- **Sello de las pruebas.** Las huellas de los patrones y de las predicciones las guarda alguien distinto del constructor, y esa misma persona corre cada bóveda con un comando (regla 7; decisión D9). Lo natural es Steven. (8-dic, D9: Edwin o el autor del motor actual, siempre alguien que no construye.)
- **Página pública.** Nada de gobiernos posteriores a 2022, nombres de personas o partidos, ni riesgos de alianza ilícita llega a la página de Steven sin revisión jurídica y sin su visto bueno (decisión D11). (8-dic, D11: Edwin decidió que la página muestra todos los gobiernos, también 2022-2026 y 2026-2030, citados por su periodo y con la regla de no afirmar delitos sin fallo o informe oficial. La decisión no dice nada de la revisión jurídica ni del visto bueno de Steven que pedía la recomendación del 5-dic, así que se conservan hasta que Edwin diga otra cosa. Los mapas por municipio (D7) siguen las reglas de la sección 2.6.)

## 7. Etapas

Las duraciones son estimaciones del propio arquitecto. Dependen de la ola 2, del cupo de búsquedas (ya se agotó una vez en esta sesión) y de datos que llegan por solicitud, como el panel del CEDE. Las etapas van en orden de valor, y cada una entrega algo útil aunque falle su compuerta.

**Tope de calendario.** La primera versión de Q1, Q2 y Q8a sale a las 12 semanas. Si en la semana 12 algo no está listo, se corta en este orden y se entrega lo demás:

1. la bóveda de M2: Q2a sale con contabilidad y separación de factores, marcada «sin bóveda»;
2. el M4 por departamento: Q8a se queda en el atlas descriptivo;
3. el zoom: sale del todo hasta E4.

Q1 contable, con el embudo observado, no se corta.

| Etapa | Semanas | Entrega | Qué se puede responder al final | Si falla su compuerta, entrega igual |
|---|---|---|---|---|
| E0 · Suelo común, banco y atlas | 1-4 | Primer commit (huella, diagnóstico, investigación y este documento); `procedencia.json` y su prueba; `contrato.js` y un generador de azar por módulo; `patrones.json` con solo cifras verificadas, sellado por un tercero; `efectos.json` inicial con cita literal y la revisión por una persona; series nacionales; lector de las fichas, con cada contrafactual «efecto» o «techo»; deriva del zoom publicada; prototipo mínimo para medir el costo por corrida; **atlas descriptivo** de control territorial y alianzas (semanas 2 a 4); control de datos de M4 (semana 4) | Q1 y Q2 descriptivas: prometido frente a logrado, causas en escala ordinal y choques por plan, con fuentes. Quién controló qué territorio y qué alianzas hubo, sin modelo. Un mapa de qué preguntas tienen evidencia causal y cuáles no | El atlas y las respuestas descriptivas |
| E1 · Primera versión de Q1, Q2 y Q8a | 5-12 | M1, con los choques en tres clases, y M2, forzados; bóveda de M2 frente al pronóstico condicional; prueba de Δ; separación de factores con los exógenos; M3 como embudo contable (ejecución y rigidez observadas, fuga como cota); M4 mínimo por departamento, con 2 o 3 estados; zoom conectado en neutro, con el observador de PIB constante y la deriva medida desde 2010, 2014 y 2026; prospectiva nacional de 2027-2028 registrada | Q1 contable con el embudo; Q2a con rango (contabilidad en lo fiscal y la deuda); Q8a por departamento; un primer «cuánto más rico» con rango, solo si pasa la compuerta 1 | Q1 contable, Q2a sin bóveda y el atlas |
| E2 · El Estado por dentro y las reglas | 13-18 | PPI leído y portado, con prueba de recuperación; calibrado en 2000-2015 y con bóveda en indicadores que el PNUD no usó; M6 básico; registro ADICO de unas 40 reglas | Q1 por dentro para 1998-2026, con la fuga como cota; Q3 (monitoreo y coordinación); Q4 (reglas fiscales y territoriales); Q5 para empresas y funcionarios | El embudo contable de E1 |
| E3 · Territorio municipal | 17-24 | Si pasó el control de datos: M4 municipal con 3 estados (5 como variante), vacíos estimados con 1993-2012, submódulo de coca, validación espacial, fuente dejada fuera, verdad de campo en dos departamentos, bóveda de 2013-2024, mapas por subregión y prospectiva por subregión registrada. Si no pasó: mejora del M4 por departamento, en unas 3 semanas | Q8a por municipio, agregada a subregión; Q2 para armados y rentas; Q3 para la capacidad local con efectos de red | El M4 por departamento de E1 |
| E4 · Política, escenarios y medidas | 23-30 | M5 estimado; celdas de T06 calculadas con código; el catálogo de medidas de Edwin con sus rangos; malla de 18 celdas en diseño fraccionado; medidas robustas; zoom con la deriva corregida, como prueba de estrés pareada, y su prueba de re-anclaje; Shapley solo donde haya efecto | Q6; Q7 con el orden de las medidas y lo que depende de peldaños 3 y 5; Q1 completa; Q2b en parte | La tabla de medidas con sus rangos, sin orden |
| E5 · Tendencias, actores y alianzas | 29-35 | M7 (series, Bass, umbrales); M8 por pares, con pruebas de convergencia, orden y semilla; retroprueba con el catálogo depurado contra tres nulos; ablación y Brier | Q8b como semáforo: quién se alía, cuándo y con qué riesgo, con cifras solo para el tipo político–armado; Q5 para armados y políticos; Q2b en escenarios | El semáforo descriptivo del catálogo |
| E6 · Validación global y entrega | 34-38 | Morris y Sobol con emuladores; el ensamble grande, solo para las 3 o 4 conclusiones finales; todas las variantes publicadas; bóvedas que falten; `docs/VALIDACION.md`; tablero con las tres partes de cada cifra; pestañas del laboratorio con resultados precalculados; pull request final | Q1 a Q8 con bandas de incertidumbre, sus tres partes y su calidad recalificada tras validar | Lo validado hasta E5, con su calidad |

**Actualizado el 8-dic.**

- **M11 (D8):** la estimación del 5-dic era de 4 a 6 semanas más. Esas semanas se cuentan en E1 (M11 forzado, junto a M2, con su calibración de 1970-2005 y el libre θ_H) y en E4 (su bóveda de 2006-2026 y las medidas financieras de Q7). El total de 34 a 38 semanas no se recalculó: se fija al medir el costo por corrida del prototipo de E0. La prospectiva de crédito, mora, margen y tasas de 2027-2028 se registra al cerrar E1.
- **E3 (D7):** los mapas por municipio son públicos, con las reglas de la sección 2.6; si la compuerta 3 no pasa, vuelven a departamentos.
- **E0:** se piden las bases (D2 y pregunta 1) y la auditoría pasa a 30 cotejos al azar (pregunta 2). **D6:** no hay etapa de reconstrucción de 1970-1992.
- **A1 y F1 a F3:** sus pruebas de rechazo (fuera de muestra, contra σ = 0 y contra la versión de hoy) van en la validación de cada motor y en la de E6; mientras no pasen, solo corren en el mapa de exploración.

En total son unas 34 a 38 semanas, con etapas que se solapan. La ola 2b corre en paralelo a E1 y E2, para que E3 no espere los datos municipales. La prospectiva de 2027-2028 se juzga cuando salgan los datos de esos años, después de E6.

## 8. Riesgos y mitigación

| Riesgo | Mitigación |
|---|---|
| El banco de evidencia no se arma o queda sin verificar. Hay materia prima (918 valores de parámetros en el catálogo), pero ninguno en el formato del banco | Ola 2a ya; compuerta 0 con cita literal y la revisión por una persona de 10 % de las cifras; «sin dato» como intervalo ancho; E1 puede arrancar solo con contabilidad |
| No hay cómo medir la fuga, y la atribución a la corrupción sería un residuo calibrado | La fuga como rango de sensibilidad y cota, nunca calibrada; Q1 con la ejecución y la rigidez observadas; búsqueda de una medición independiente (Auditoría General, SECOP II); prueba de recuperación de PPI antes de calibrar |
| Validación por eco: un estudio fija un parámetro y además lo valida | Un estudio, un rol; `procedencia.json` con prueba automática; la ablación de M8 solo con el catálogo y contra nulos |
| Las cuñas dan falsa validez, y el Δ que se responde no se valida | Prueba de estructura sin cuñas año a año y prueba de Δ con la configuración de respuesta; sensibilidad a la forma de la cuña; la crítica de Lucas como supuesto declarado |
| Bóvedas que no son ciegas | Sello con un tercero; la prueba la corre alguien distinto del constructor; solo patrones verificados; prospectiva de 2027-2028 pública y con fecha |
| Sobreajuste: muchas más perillas que los 21 libres | Parámetros efectivos y decisiones de reporte contados y fijados antes; todas las variantes publicadas; previo estrecho de la discrepancia; cuántas configuraciones contradicen cada respuesta |
| Pruebas que se pasan por azar o contra un rival débil | Un nulo por criterio; umbral binomial para los reservados; pronóstico condicional como rival de la nación; magnitud y no solo signo |
| «Alta» leída como «confiable» | Tres partes por cifra (contabilidad, efecto medido y dinámica); «alta» solo con bóveda y coincidencia con otra familia de modelos; el rango entre variantes a la vista |
| El zoom de Steven deriva hacia el default también a 10 años (36 % en el statu quo) | (8-dic: la compuerta se juzga con el límite superior del intervalo de 95 %, con 1.000 semillas y A1 apagado; desde 2026 sin ajuste el statu quo quiebra en 100 % y se lee el trimestre del primer default) Solo diferencias pareadas con las mismas semillas; deriva medida desde 2010, 2014 y 2026; corrección en el juego aparte antes de Q6 y Q7; prueba de estrés fiscal, no orden de medidas |
| M2 no ve el riesgo de default (sesgo de supervivencia) | «Sin default» como patrón reservado y no como restricción; reacción fiscal con coeficiente variable bajo estrés; el riesgo de default se da solo con el zoom corregido |
| Q7 favorece lo que ya se ha estudiado | «Sin dato» como intervalo ancho y no como cero; las medidas sin evidencia en la misma tabla; peso de los peldaños 3 y 5 en cada orden; catálogo de medidas definido primero por Edwin (D10) |
| Circularidad y falta de verdad del control latente | Observables en dos grupos; 3 estados con previo fuerte en las tasas de registro; fuente dejada fuera; verdad de campo en dos departamentos; contra la persistencia; sensibilidad al etiquetado; el patrón 21 no cuenta |
| La bóveda del territorio no tiene sus datos | Solicitud del CEDE ya (D2); cobertura del CNMH y rezago del RUV confirmados antes de la semana 4; control de datos con salida por departamento |
| Q8 se queda corta frente a lo que Edwin espera | Decirlo desde ahora: Q8b es un semáforo, con cifras de un solo tipo de alianza (D5); el atlas descriptivo en las semanas 2 a 4; nada sobre medios, iglesias y sociedad civil sin más episodios |
| El catálogo de alianzas parece más grande de lo que es | Depurar duplicados y agrupar en familias antes de contar; nulos fijados de antemano; intervalo de confianza para n pequeño; validación cruzada por familias si quedan menos de 8 |
| El juego de alianzas no tiene equilibrio y depende del orden de cálculo | Forma por pares simétrica y aditiva (juego potencial); pruebas de convergencia, orden y semilla; pesos fijados por regla |
| Sesgo político por lo que procesaron las cortes, y alianzas opuestas mezcladas | Cuatro clases por legalidad; el tipo simétrico con su hueco a la vista; «fallo» sobre el hecho; detección judicial con error; lo ilícito solo agregado e histórico |
| Nombres propios y política en curso en una página pública | Capa de anonimización antes del modelo; sin procesos abiertos ni el año en curso en la validación; capa pública hasta 2022, sin nombres de personas ni partidos; revisión jurídica y de Steven (D11). 8-dic: Edwin decidió que la capa llegue a todos los gobiernos (D11), con la regla de no afirmar delitos sin fallo o informe oficial; si se mantiene la revisión jurídica, queda por confirmar |
| Choques «externos» que no lo son, con una atribución que exculpa a quien gobierna | Tres clases de choque; separación de factores solo con los exógenos |
| Efectos medidos en otra época o país que no viajan (crítica de Lucas) | Rangos anchos y duplicados para otro país; bandera de fuera de soporte; las respuestas estratégicas nuevas solo como escenario de M8 |
| Doble conteo al sumar efectos micro en lo macro (Buera, Kaboski y Townsend 2023) | Un efecto, un canal; identidades contables; comparar la suma de efectos parciales con el efecto en M2 y publicar la diferencia; probar si la cuña de PTF absorbe cada canal |
| Datos escasos o con cortes: nada municipal antes de 1993; Gini con 9 datos antes de 2002; agro de 1999 a 2000; pobreza en 2002 y 2018 | Calidad por periodo; nación y departamentos antes de 1993; cortes marcados en M0; tolerancias según la variación de cada serie |
| Acceso a datos y licencias (panel del CEDE, CINEP, Invamer) | Pedir ya (decisión D2); versión abierta en paralelo; publicar solo agregados y coeficientes derivados |
| El zoom de Steven no viaja al pasado | Zoom solo desde 2010; prueba de re-anclaje con 2014-2024; si falla, zoom solo hacia adelante y con calidad baja |
| El acople produce algo válido como programa y no como modelo: un «integronstruo» (Voinov y Shugart 2013) | Cada módulo pasa su prueba forzada antes de acoplarse; se acopla de a pares; el contrato fija unidades y neutros; se mide la deriva entre forzado y acoplado; regla de corte |
| Estigmatización por mapas municipales | Salida pública por subregión; detalle municipal solo en el laboratorio local (decisión D7). 8-dic: Edwin decidió mapas por municipio (D7), así que el riesgo sube; la mitigación pasa a ser nunca un número solo (intervalo de 90 % y calidad), clases y no decimales, gris donde la calidad es baja, el mapa de calidad al lado, sin rankings, el par con el Estado y el nombre «condiciones favorables al control armado» (pendiente de aprobación); falta decidir quién atiende el derecho de réplica de los municipios |
| Falsa precisión: leer las salidas como pronóstico | Cada cifra con peldaño, rango y sus tres partes; sin fechas de crisis; puntajes de jueces solo como orden; lista de «no responde» visible en la página |
| Romper el trabajo de Steven | Enganches neutros, huella en cada commit, generador de azar propio, juego de parámetros aparte, rama y pull request |
| Estimación escrita en JavaScript sin librerías (EM, emulador gaussiano, Sobol) y sin instalar nada | Rutinas pequeñas con pruebas; prueba de recuperación de parámetros con datos sintéticos de valor conocido; replicar primero un resultado publicado |
| Cómputo: la cadena completa no está medida | Costo por corrida de un prototipo, medido en E0; presupuesto fijo de corridas; malla de 18 celdas, ensambles de 50 × 5 y emuladores desde el principio; todo recorte se declara |
| Calendario: lo que Edwin pidió llega tarde | Atlas en las semanas 2 a 4; tope de 12 semanas con orden de corte; una entrega por etapa aunque falle la compuerta |
| Alcance: once módulos (8-dic: doce, con M11, y cuatro operadores comunes) | Etapas que responden desde la primera; regla de corte; M7 y M8 al final; la ablación quita lo que no aporta |
| Dependencia de la investigación en curso (fichas en confianza media y sin verificar) | Solo entran a M0 cifras verificadas con cita literal; la confianza de cada ficha viaja con su cifra |
| Errores correlacionados entre agentes del mismo modelo (verificadores y jueces) | Cita literal; revisión por una persona de 10 % de las cifras, con su tasa de error (8-dic: 30 cotejos al azar); puntajes de los jueces solo como orden |
| (8-dic) Motor nuevo sin la verificación de tres lentes: M11 no ha pasado la que revisó a los demás motores, y su prueba de estructura no se pasa hoy en 1999 | Compuerta de tres lentes al integrarlo, antes de usar sus cifras; el patrón 32 se reporta como fallido y no se arregla con un parámetro; sus cifras de costo fiscal solo se publican si cumplen el patrón 33 |
| (8-dic) Acople aleatorio y copia fractal sin evidencia: α, H, τ y σ no están medidos en Colombia, y las bandas podrían ensancharse sin información | Intervalos sin evidencia (peldaño 5) o exploración; neutros exactos; no deciden el orden de las medidas; pruebas de rechazo fuera de muestra que los devuelven a su neutro; se piden los microdatos municipales |

## 9. Decisiones para Edwin

**Actualizado el 8-dic.** Edwin respondió las once. Cada decisión conserva su texto del 5-dic y lleva debajo su respuesta («Decidido el 8-dic»). Se apartan de la recomendación del panel D7, D8 y D11; D9 y D10 la completan de otra manera. Las respuestas completas, con las de D12, D13 y las preguntas 1 a 15 de ecuaciones y choques, están en `docs/DECISIONES-EDWIN.md`.

**D1. ¿Se adopta el híbrido: la historia como línea base y el motor de Steven como zoom de 10 años, usado solo en diferencias?**

- **Ejemplo.** La ficha 2010 pregunta: «¿y si se hubiera ahorrado la mitad del exceso de renta petrolera de 2011-2014?». Ese exceso suma 6,7 puntos del PIB acumulados; la parte fiscal no tiene dato.
  - En el híbrido, la respuesta es la deuda observada de 2016 más una diferencia con rango, del tipo «entre −2 y −4 puntos del PIB». Es una cifra ilustrativa: la real sale en E1, y solo como cifra si pasa la prueba de Δ.
  - Para refinar, el motor de Steven tendría que llegar a 2016 sin quebrar, y hoy quiebra en 20 de 20 partidas de 56 años. Aun a 10 años quiebra en 36 % de las partidas sin que nadie haga nada.
- **Opciones:**
  - **(a) Híbrido:** un atlas descriptivo en 2 a 4 semanas, la primera versión de Q1, Q2 y Q8a a las 12 semanas como tope, Steven intacto, y las alianzas al final como semáforo.
  - **(b) Refinar:** todo depende de que funcione un cierre de crecimiento aún no probado; si falla en E1, hay que rehacer.
  - **(c) Rehacer como multiactor:** 74 parámetros, sin respuesta de riqueza sin otra capa, y 24 a 35 semanas antes de medir Q7.
- **Recomendación: (a).**

**Decidido el 8-dic (D1): sí, el motor actual solo como prueba.** Es el híbrido de la opción (a), como recomendó el panel: la historia es la base y el motor de Steven queda como prueba de estrés, siempre en pareja con su statu quo.

**D2. ¿Se pide ya el acceso al panel municipal del CEDE?**

- **Ejemplo.** El panel reúne unos 35.000 municipio-años (1993-2023; algo menos con los límites de 1993) con conflicto, buen gobierno, finanzas, educación y salud en un solo formato, y solo se obtiene por solicitud (nota `F04`). Sin él, los paquetes de replicación abiertos cubren casi todo el conflicto de 1988-2005. Pero 2006-2024, justo la bóveda con la que se valida el territorio, habría que armarlo con 6 a 8 fuentes abiertas (CNMH, SIMCI, UCDP, RUV, Registraduría, FUT…), con más trabajo y menos covariables.
- **Opciones:**
  - **(a) Pedirlo ya**, con una solicitud firmada por Edwin; la respuesta puede tardar semanas.
  - **(b) Usar solo fuentes abiertas.**
- **Qué pasa.** En la semana 4 se decide con lo que haya. Si no está el panel ni uno equivalente para 2006-2024, el territorio se queda por departamento, y el mapa municipal sale de la promesa.
- **Recomendación: (a),** y que la ola 2b arme en paralelo la versión abierta y confirme la cobertura del CNMH, por si el acceso no llega.

**Decidido el 8-dic (D2): sí, se pide ya el panel del CEDE.** Opción (a), como recomendó el panel; en paralelo se arma la versión con fuentes abiertas.

**D3. ¿Se lanza ya una segunda ola de investigación, reducida?**

- **Ejemplo.** E0 necesita al menos 30 efectos verificados con cita literal, y 10 % de las cifras revisado por una persona. El catálogo ya trae 918 valores de parámetros, pero ninguno en el formato del banco y ninguno para la fuga, que es el corazón de Q1 «por dentro» y que hoy no se puede medir. Las 14 fichas de plan siguen sin verificar y solo hay 2 de 14 fichas temáticas. Con la ola 2a ahora, E1 empieza en unas 4 semanas. Si se espera a que cierre la fase 1, todo se corre lo que esa fase tarde.
- **Opciones:**
  - **(a) Ya, reducida:** la ola 2a (que empieza por buscar una medición independiente de la fuga) más la solicitud de datos y la confirmación de cobertura de la 2b.
  - **(b) Después de la fase 1.**
  - **(c) Toda la ola 2 ya, incluida la 2c.**
- **Qué pasa.** La opción (c) gasta más cupo de Claude en algo que no se usa antes de E5.
- **Recomendación: (a).**

**Decidido el 8-dic (D3): sí, la segunda búsqueda, reducida.** Opción (a), como recomendó el panel.

**D4. ¿Cuándo se sube la rama a GitHub y se le muestra a Steven?**

- **Ejemplo.**
  - Al cerrar E0, la rama tendría entre 8 y 12 archivos nuevos (huella, procedencia, contrato, patrones, banco de efectos, atlas y documentos) y ningún cambio en el motor.
  - Al cerrar E1, tendría entre 1.500 y 2.500 líneas nuevas en `src/historia/` y `src/acople/`, más los enganches en `model.js`.
- **Opciones:**
  - **(a) Borrador de pull request al cerrar E0:** Steven opina sobre los enganches, el juego de parámetros aparte y el uso del zoom en diferencias antes de que existan, y puede guardar el sello de las bóvedas (D9).
  - **(b) Al cerrar E1, con las primeras cifras:** convence más, pero si Steven objeta los enganches hay que rehacerlos.
  - **(c) Todo al final:** mayor riesgo de rechazo.
- **Recomendación: (a),** con un pull request por etapa después. Nunca a `main` sin el sí de Steven.

**Decidido el 8-dic (D4): publicar.** La rama y el pull request #1 hacia `main` ya están, con la opción (a) pero ya y no al cerrar E0. Nada entra a `main` sin el sí del autor del motor actual.

**D5. ¿Se acepta que las alianzas entreguen un semáforo (quién se alía, cuándo y con qué riesgo) y cifras de impacto solo para el tipo político–armado contrainsurgente?**

- **Ejemplo.**
  - Los 105 registros del catálogo son a lo sumo unos 83 hechos distintos: hay al menos 21 pares duplicados entre los dos archivos. Desde 2013 quedan 22 registros, de los que 3 son elecciones de 2026 y 5 son de la «paz total».
  - Para medios hay 2 episodios, ambos antes de 2013; para iglesias, 4, con uno solo admisible para validar; para sociedad civil, 4, dos de ellos de prensa.
  - Solo un tipo tiene un efecto medido: donde la presencia paramilitar era alta, los terceros partidos ganaron unos 16 puntos en el Senado (Acemoglu, Robinson y Santos 2013). Los otros estudios que la primera versión contaba como alianzas miden otra cosa.
  - Un pacto entre iglesias y oposición quedaría sin cifra y, por ahora, también sin semáforo.
- **Opciones:**
  - **(a) Semáforo al final (E5),** con cifras de un solo tipo y nada sobre medios, iglesias y sociedad civil hasta que la ola 2c traiga más episodios. Las alianzas documentadas se ven desde el atlas de las semanas 2 a 4, sin modelo.
  - **(b) Alianzas en el centro desde el inicio,** como en la propuesta B: más vistoso, pero con más parámetros que datos y sin validación posible para la mitad de los actores.
  - **(c) Dejarlas por fuera.**
- **Recomendación: (a).** Si el «si» les gana a los tres nulos, Q8b sube a calidad media en esa parte.

**Decidido el 8-dic (D5): sí.** Opción (a), como recomendó el panel: semáforo al final (E5), con cifra solo para el tipo político–armado contrainsurgente.

**D6. ¿La capa territorial empieza en 1993, o se reconstruye 1970-1992 municipio por municipio?**

- **Ejemplo.** Desde 1993 hay algo menos de 35.000 municipio-años con covariables. Para antes, la nota `F04` encontró poco:
  - el CNMH registra apenas 54 masacres en toda la década de 1970;
  - los certificados de defunción del DANE, que dan homicidios por municipio, empiezan en 1979;
  - en los paquetes de replicación, la violencia por municipio empieza en 1988 y los votos en 1991.

  Reconstruir 1970-1992 sería otra ola de investigación, de unas 3 a 5 semanas más, y daría solo patrones gruesos, como el 8 % de municipios con actividad armada en 1974-1978.
- **Opciones:**
  - **(a) Desde 1993,** con 1970-1992 nacional y departamental. Los eventos del CNMH y los homicidios municipales del DANE desde 1979 sirven como validación.
  - **(b) Reconstrucción municipal completa.**
- **Recomendación: (a).** Los planes de 1970-1990 se responden en lo nacional y con la evidencia documental de las fichas.

**Decidido el 8-dic (D6): desde 1993.** Opción (a), como recomendó el panel.

**D7. ¿La página pública muestra mapas por municipio o solo por subregión?**

- **Ejemplo.** Un mapa municipal diría «municipio X: 70 % de probabilidad de dominio armado en 2024». Como los inicios de violencia no se predicen bien (Bazzi y otros 2022), varios municipios quedarían marcados sin razón, y la etiqueta puede estigmatizar a su gente. Por subregión (16 PDET más el resto), el error se promedia.
- **Opciones:**
  - **(a) Público por subregión,** con el detalle municipal solo en el laboratorio local, y nunca un riesgo de alianza ilícita hacia adelante.
  - **(b) Municipal público,** con advertencias.
- **Recomendación: (a).**

**Decidido el 8-dic (D7): por municipio** (opción (b)). **Cambia la recomendación del panel,** que era por subregión. Cómo se aplica: sección 2.6, «Actualizado el 8-dic» (intervalo, clase y calidad, gris donde la calidad es baja, sin rankings, el mapa de calidad al lado y el par con el Estado); el índice de favorabilidad de los armados también se publica por municipio (pregunta 15).

**D8. ¿Se agrega un módulo financiero (bancos, UPAC, crisis de 1999)?**

- **Ejemplo.** Dos de los 69 contrafactuales de las fichas lo piden: el UPAC (1970) y la exclusión del crédito privado (1978-1982). La crisis de 1999, con un PIB por habitante de −5,9 %, tampoco se explica sin bancos: hoy entraría por los choques y las cuñas. El módulo costaría unas 4 a 6 semanas más.
- **Opciones:**
  - **(a) No por ahora,** y revisarlo al cerrar E1: si la cuña de 1998-2000 sale grande, se agrega.
  - **(b) Sí, desde E1.**
- **Recomendación: (a).**

**Decidido el 8-dic (D8): sí** (opción (b), desde E1). **Cambia la recomendación del panel,** que era «no por ahora». Motor nuevo, M11 (sección 2.3); el sistema financiero ya no está entre lo que el modelo no podrá responder.

**D9. ¿Quién guarda el sello de las pruebas y las corre?**

- **Ejemplo.** Antes de calibrar M2, se le entrega a un tercero la huella (un código de 64 caracteres) de `patrones.json` y de las predicciones para 2006-2026. Cuando M2 esté listo, esa persona abre la bóveda una sola vez, corre la prueba con un comando y dice si pasó. Si lo hace el mismo agente que construye, el sello no vale: es un commit en una rama local que ese agente puede reescribir.
- **Opciones:**
  - **(a) Steven:** recibe las huellas por un mensaje de Edwin y corre cada prueba. Son cuatro bóvedas, la retroprueba de alianzas y la prospectiva.
  - **(b) Un registro público con fecha** (OSF, o una etiqueta firmada en GitHub, lo que exige subir la rama).
  - **(c) Edwin mismo.**
  - **(d) Sin tercero,** como estaba.
- **Qué pasa.** (a) le pide a Steven unos minutos por prueba. (b) es más fuerte, pero publica antes de tiempo. (c) es mejor que nada, aunque Edwin no es independiente del proyecto. (d) deja las bóvedas como un procedimiento sin ceguera.
- **Recomendación: (a),** y (b) para la prospectiva de 2027-2028, que tiene que ser pública.

**Decidido el 8-dic (D9): Edwin o el autor del motor actual,** siempre alguien que no construye (reúne las opciones (a) y (c); la recomendación del panel era Steven, y (b) para la prospectiva).

**D10. ¿Quién define el catálogo de medidas de Q7?**

- **Ejemplo.** Si se parte de la evidencia, entran sobre todo medidas con estudio colombiano: rebaja de nómina, avisos de la DIAN, becas, formación para el trabajo. Las reformas grandes y polémicas (pensional, laboral, salud, tierras, tributaria progresiva, descentralización) quedarían en cero o como «exploración», y el orden «robusto» diría qué se ha estudiado, no qué conviene.
- **Opciones:**
  - **(a) Edwin lista primero las medidas que quiere comparar** (unas 15 a 25), y la evidencia se busca después. Las que no tengan estudio entran con un intervalo ancho, marcadas, en la misma tabla.
  - **(b) El catálogo sale de la evidencia disponible.**
- **Recomendación: (a).**

**Decidido el 8-dic (D10): «que Claude proponga».** No es ni (a) ni (b): la lista la propone Claude para que Edwin la apruebe. La propuesta está en `docs/PROPUESTAS-PARA-EDWIN.md` (lista corta de 14, seis reformas sin puesto y 21 candidatas), pendiente del sí de Edwin.

**D11. ¿Qué muestra la página pública sobre gobiernos y personas?**

- **Ejemplo.** La ficha T06 le pone «favorabilidad baja» al gobierno que lleva cuatro meses, por un margen de 0,96 puntos en la segunda vuelta. Unos 35 de los 105 registros de alianzas nombran a un gobierno o a una persona, y 3 son de las elecciones de 2026. En la página de Steven, eso sería una afirmación política con su nombre, con riesgo de injuria o calumnia.
- **Opciones:**
  - **(a) La capa pública llega hasta el gobierno 2018-2022,** sin nombres de personas ni partidos, y con revisión jurídica y de Steven antes de publicar. Lo demás queda solo en el laboratorio local.
  - **(b) Todo público, con advertencias.**
  - **(c) Nada público hasta el final.**
- **Recomendación: (a).**

**Decidido el 8-dic (D11): todo** (opción (b)). **Cambia la recomendación del panel,** que era (a), hasta el gobierno 2018-2022. La página muestra todos los gobiernos, también 2022-2026 y 2026-2030, citados por su periodo; sigue la regla de no afirmar delitos sin fallo o informe oficial. La decisión no dice si se mantiene la revisión jurídica y de Steven que pedía la opción (a): queda abierta.

## Anexo A. Qué se tomó de cada propuesta y qué se dejó

| Propuesta | Se toma | Se deja, y por qué |
|---|---|---|
| D · Escalera de evidencia (columna) | Escalera de cinco peldaños y regla de reporte; historia + Δ con cuñas y su advertencia, ahora con la prueba de Δ; un efecto, un canal; rango duplicado para otro país; bandera de fuera de soporte; cadena oculta para el territorio; PPI; red de capacidad y modelo de coca ya estimados; referencias ingenuas, ahora como piso y no como rival; el límite de Bazzi y otros; cuasiexperimentos reservados; los agentes al final | Su conteo de 32 libres, que subestimaba los grados de libertad (aquí hay 21 libres nominales y la cuenta de parámetros efectivos); calidad «alta» para Q7 en confianza, que pasa a baja; la etiqueta única de calidad, que pasa a tres partes |
| C · Archipiélago (ingeniería) | Contrato por variable con un solo dueño; modos forzado, acoplado y neutro; validar forzado antes de acoplar y medir la deriva; regla de corte; registro de procedencia, ahora con prueba automática; separación de factores, ahora solo con choques exógenos; lazos con un año de rezago; las cuotas que pasan a la ejecución con menor eficiencia; prueba del paso | Negociación tipo KTAB con 14 actores (no hay posiciones con datos para la mayoría y su récord predictivo es disputado); 20.000 agentes de opinión (poca validación); «modo delta» del motor de Steven con presets por época (sin especificar; se reemplaza por el zoom desde 2010) |
| A · Refinar (trato a Steven y vista por dentro) | Enganches con valor neutro y la huella; generador de azar por módulo; observador de PIB constante; el embudo de cada peso, con la fuga como cota y sus tres destinos solo como contabilidad; obras inconclusas como acervo; reacción fiscal de Bohn, con coeficiente que cambia bajo estrés; compuertas con salida pactada; rigidez por componente | El cierre de crecimiento dentro del motor de Steven (inestable: con φ = 1 explota, y con regla fiscal quedan 13 de 20 defaults); los 1.120 municipios en el mismo reloj trimestral; el núcleo como tronco de todo; «sin default 1970-2025» como restricción dura (pasa a patrón reservado); los «seis tipos de alianza con evidencia» (solo uno tiene un efecto medido); Shapley por plan sobre pesos ordinales (solo sobre causas con contrafactual y efecto) |
| B · Actores y territorio (territorio y disciplina) | Vector de control, reducido a tres dimensiones y banderas; lectura con las zonas de Kalyvas (como variante, después de 3 estados) y los órdenes de Arjona; modelo de observación por fuente, con previo fuerte; bóveda que se abre una vez, ahora sellada por un tercero; modelos nulos territoriales y AUC, contra una fuente dejada fuera; validación espacial; inferencia indirecta con coeficientes cuasiexperimentales; criterio de identificación; ablación y parsimonia; registro de reglas en ADICO; catálogo fechado de alianzas, depurado; ética de los mapas | 15 submodelos, 74 libres y 5 arenas de alianzas; las dimensiones normativa e informativa como estados continuos, sin datos; calidad «alta» para Q6 y Q8 |

## Anexo B. Verificaciones

**Hechas el 5-dic, para la primera versión:**

- `node tools/regresion.js` pasa: 5 partidas, Monte Carlo de 8 paquetes y Laffer idénticos a la huella, en unos 5 segundos.
- Deriva del motor con 20 semillas de 224 trimestres, en el statu quo:
  - default en 20 de 20; primer default en el trimestre 28 como mínimo, 41 de mediana y 102 como máximo;
  - desempleo final entre 15,0 % y 22,3 % (mediana 18,1 %);
  - deuda final entre 109 % y 165 % del PIB (mediana 141 %);
  - 41 ms por partida.
- Fichas de plan: 14 archivos (falta 1994-1998), todos con confianza media y la verificación pendiente; 69 contrafactuales y unas 148 causas. Los pesos y las menciones de cada mecanismo salen de un conteo automático de las secciones 11 y 12.
- El código de PPI (repositorio `oguerrer/ppi`) tiene licencia MIT. La página no menciona datos de Colombia.
- Bazzi y otros, «The Promise and Pitfalls of Conflict Prediction», salió en Review of Economics and Statistics 104(4): 764-779 (2022). Predice bien los focos persistentes y mal los brotes nuevos.
- Datos del CEDE: tres niveles de acceso (público; restringido a Uniandes, que los externos piden por correo; sala con autorización). La página no dice en cuál está el panel municipal; la nota `F04` de la fase 1 dice que va por solicitud.
- Lectura de lo que la fase 1 había dejado a las 9:10:
  - conteo automático del catálogo: 617 fuentes y 918 valores de parámetros;
  - conteo de los dos archivos de alianzas: 105 registros, con su soporte, década y nivel;
  - notas `F04` y `F13`;
  - ficha T06.

  Las cifras de esas notas (bases de presencia que no coinciden, coeficientes de Acemoglu y otros, ausencia de estudios de fuga) son de la fase 1 y aún no pasan por su verificador.

**Hechas el 5-dic, al corregir tras el equipo rojo:**

- **Deriva del zoom a 10 años.** 800 semillas en tres lotes (1000-1199, 1-200 y 5000-5399), statu quo desde `createWorld` sin tocar nada:
  - default en 17,0 % de las partidas a 32 trimestres, 36,4 % a 40 y 72,5 % a 60, con un intervalo de 95 % de unos ±3 puntos;
  - estallido en 32,1 %, 51,5 % y 85,9 %;
  - entre las que quiebran antes del trimestre 60, el primer default llega en el 40 de mediana y en el 11 como mínimo;
  - por lote, el default a 40 trimestres va de 34 % a 40 %. El equipo rojo había medido 32 % con 60 semillas. A 32 trimestres la cifra coincide con el 17,5 % del Monte Carlo de Steven.
- **Los dos archivos de alianzas.** 105 registros: 48 y 57.
  - Dos `id` repetidos: `convivir-1994-1997` y `paz-total-ley-2272-2022` (uno con «fallo» y otro con «informe oficial»).
  - Al menos 21 pares son el mismo hecho con otro nombre: Pacto de Ralito (2001) y acuerdo de Santa Fe de Ralito (2002-2003), dos pares; Granada; Caramelo; Chivolo; El Canito; Urabá Grande; Caguán; La Uribe; Chiquita; Proceso 8000; Las Tangas; Acdegam; Casanare; El Difícil; Barranco de Loba; autodefensas legales de 1965; parapolítica agregada; Convivir; Ley 2272; y el acuerdo de 2016 con las FARC, que aparece tres veces (con inicio en 2012 en un registro y en 2016 y 2017 en los otros dos, a los dos lados del corte).
  - Evidencia: 42 fallos, 29 informes oficiales, 25 estudios y 9 de prensa. Nivel: 68 nacionales, 30 regionales y 7 municipales (6 distintos).
  - Desde 2013: 22 registros, 3 de las elecciones de 2026 y 5 de la «paz total».
  - Tipos de actor por registro: gobierno 77, paramilitares 53, partido 38, Congreso 33, fuerza pública 21, guerrillas 20, gremios 17, movimientos 15, narcotráfico 11, empresas 9, sindicatos 6, externos 5, iglesias 4 y medios 2.
  - Con fallo: 33 registros con paramilitares y 5 con guerrillas.
  - 15 registros dicen «pendiente», «no verificado» o «por verificar» (el equipo rojo contó 17 con otro criterio).
- **Ficha T06:** su tabla usa «alta con costo» (Uribe I y II), «media-baja» (2018-2022) y «media (alta formal −1)» (1970-1974), y al gobierno de 2026-2030 le resta un nivel por un margen de 0,96 puntos.
- **Notas `F02` y `F03`:** no hay una medida directa de la fuga. Hay medidas de riesgo, de percepción y de sanción (la Auditoría General registra de 160 a 280 hallazgos fiscales al año en 2018-2022; SECOP I trae 1.718 multas), y SECOP II trae adiciones y suspensiones de contratos. `F03` documenta PPI aplicado a Colombia por el PNUD (Castañeda, Guerrero y Ruiz 2024) y un informe de 2022, sin datos replicables, y no leyó las ecuaciones.
- **Nota `F13`:** asigna dobles roles a varios estudios: Acemoglu, Robinson y Santos, «parámetro, calibración y validación»; Dube y Vargas, «parámetro y validación»; Dube y Naidu, «parámetro y calibración».

**Verificadas por los jueces:**

- Penn World Table 11.0 (7-oct-2025; 1950-2023).
- Gini del Banco Mundial.
- El corte del agro en el WDI entre 1999 y 2000.
- Homicidios de 85,9 (1991) y 70,4 (2002) por 100.000.
- Las cifras de Acemoglu, García-Jimeno y Robinson (2015).
- La rebaja de S&P a BB- el 8-abr-2026.

**Cotejados el 9-dic** (`docs/E0-cotejo.md`): la coca de 2000 y de 2024; la serie de Invamer y su año de inicio; el mínimo de 18 % de aprobación en 2021; la inflexibilidad de 86,4 % y el ~45 % de fines de los noventa (que resultó ser la parte de los ingresos corrientes que se transfería a las regiones); la pérdida del grado de inversión en 1999 y su recuperación en 2011; los arreglos de deuda de los ochenta (no hubo reprogramación formal); las cifras de Sánchez y Chacón (2005), salvo el 8 % de 1974-1978.

**Sin verificar.** Quedan para la ola 2a, y hasta entonces no entran como tolerancia:

- la aplicación de PPI a Colombia por el PNUD (datos de 2000 a 2022) y su referencia completa;
- la guerra entre guerrillas en Arauca hacia 2006-2010;
- los 4,8 % del PIB de ineficiencia (BID 2018);
- las obras inconclusas de la Contraloría;
- el 55,6 % del SGR;
- el 8 % de municipios con actividad armada en 1974-1978 (Sánchez y Chacón 2005);
- los conteos del CINEP;
- la confianza interpersonal de 4-5 % en la WVS;
- el tamaño del panel del CEDE y el número de municipios con los límites de 1993 (los 35.000 municipio-años eran una cuenta propia: unos 1.120 municipios × 31 años, y el número de municipios estaba alto);
- las fechas de creación de los municipios posteriores a 1993;
- la cobertura del CNMH por año y el rezago del RUV;
- las cifras de Dube y Vargas en el catálogo, que vienen del borrador de 2008 y no de la versión de revista;
- la crítica de Christiano y Davis (2006) a la contabilidad de ciclos;
- el «Cartel de la Toga» y el fallo de la Corte Interamericana de 2020 sobre la Procuraduría;
- los unos 35 registros de alianzas que nombran a un gobierno o a una persona (conteo del equipo rojo);
- el acceso a CINEP, Invamer, CERAC y EMBI.

El cupo de búsquedas web de esta sesión se agotó, así que lo demás se confirmó solo con páginas abiertas directamente y con los archivos del repositorio.

## Referencias

**Método y validación:**

- Andrianakis, I., y otros (2015). PLoS Computational Biology 11(1): e1003968.
- Axtell, R., Axelrod, R., Epstein, J. y Cohen, M. (1996). Computational and Mathematical Organization Theory 1(2): 123-141.
- Bazzi, S., y otros (2022). Review of Economics and Statistics 104(4): 764-779.
- Buera, F., Kaboski, J. y Townsend, R. (2023). Journal of Economic Literature 61(2): 471-503.
- Chari, V. V., Kehoe, P. y McGrattan, E. (2007). Econometrica 75(3): 781-836.
- Epstein, J. y Axtell, R. (1996). Growing Artificial Societies. Brookings y MIT Press.
- Flache, A., y otros (2017). JASSS 20(4): 2.
- Gomes, C., y otros (2018). «Co-simulation: A Survey». ACM Computing Surveys 51(3).
- Grimm, V., y otros (2005). Science 310: 987-991.
- Jordà, Ò. (2005). American Economic Review 95(1): 161-182.
- Kennedy, M. y O'Hagan, A. (2001). Journal of the Royal Statistical Society B 63(3): 425-464.
- Lempert, R., Popper, S. y Bankes, S. (2003). Shaping the Next One Hundred Years. RAND MR-1626.
- Morris, M. (1991). Technometrics 33(2): 161-174.
- Platt, D. (2020). Journal of Economic Dynamics and Control 113: 103859.
- Saltelli, A., y otros (2008). Global Sensitivity Analysis: The Primer. Wiley.
- Shorrocks, A. (2013). Journal of Economic Inequality 11: 99-126.
- Stein, U. y Alpert, P. (1993). Journal of the Atmospheric Sciences 50(14): 2107-2115.
- ten Broeke, G., van Voorn, G. y Ligtenberg, A. (2016). JASSS 19(1): 5.
- Vernon, I., Goldstein, M. y Bower, R. (2010). Bayesian Analysis 5(4).
- Voinov, A. y Shugart, H. (2013). Environmental Modelling & Software.

**Estado, plata y crecimiento:**

- Acemoglu, D., García-Jimeno, C. y Robinson, J. (2015). American Economic Review 105(8): 2364-2409.
- Algan, Y. y Cahuc, P. (2010). American Economic Review 100(5): 2060-2092.
- Bohn, H. (1998). Quarterly Journal of Economics 113(3): 949-963.
- Cárdenas, M. (2007). Ensayos sobre Política Económica 25(53): 220-259.
- Carroll, R. y Pachón, M. (2016). En Legislative Institutions and Lawmaking in Latin America. Oxford University Press.
- Castañeda, G., Chávez-Juárez, F. y Guerrero, O. (2018). Journal of Economic Behavior and Organization 154: 335-361.
- Comin, D., Lashkari, D. y Mestieri, M. (2021). Econometrica 89(1): 311-374.
- Eslava, M., Haltiwanger, J., Kugler, A. y Kugler, M. (2013). Review of Economic Dynamics 16(1): 135-158.
- Feenstra, R., Inklaar, R. y Timmer, M. (2015). American Economic Review 105(10): 3150-3182; Penn World Table 11.0 (2025).
- Gallego, J., Maldonado, S. y Trujillo, L. (2020). Journal of Economic Behavior and Organization 178: 174-193.
- Guerrero, O. y Castañeda, G. (2020). «Policy Priority Inference». Data & Policy 2: e17; código en github.com/oguerrer/ppi (MIT).
- Gupta, S., Kangur, A., Papageorgiou, C. y Wane, A. (2014). World Development 57: 164-178.
- Izquierdo, A., Pessino, C. y Vuletin, G. (eds.) (2018). Mejor gasto para mejores vidas. BID.
- Kugler, A., Kugler, M. y Herrera-Prada, L. (2017). Economía 18(1): 3-40.
- Martínez, L. R. (2016). «Sources of Revenue and Government Performance: Evidence from Colombia». Documento de trabajo (versión publicada por verificar).
- Ortega, D. y Scartascini, C. (2020). Journal of Economic Behavior and Organization 170: 286-300.
- Pritchett, L. (2000). Journal of Economic Growth 5(4): 361-384.
- Pritchett, L., Woolcock, M. y Andrews, M. (2013). Journal of Development Studies 49(1).

**Territorio, conflicto y alianzas:**

- Acemoglu, D., Fergusson, L., Robinson, J., Romero, D. y Vargas, J. F. (2020). AEJ: Economic Policy 12(3): 1-43.
- Acemoglu, D., Robinson, J. y Santos, R. (2013). Journal of the European Economic Association 11(S1): 5-44.
- Angrist, J. y Kugler, A. (2008). Review of Economics and Statistics 90(2): 191-215.
- Arjona, A. (2016). Rebelocracy. Cambridge University Press.
- Bogomolnaia, A. y Jackson, M. (2002). Games and Economic Behavior 38(2): 201-230.
- Ch, R., Shapiro, J., Steele, A. y Vargas, J. F. (2018). American Political Science Review 112(4): 996-1015.
- Christia, F. (2012). Alliance Formation in Civil Wars. Cambridge University Press.
- Dube, O. y Naidu, S. (2015). Journal of Politics 77(1): 249-267.
- Dube, O. y Vargas, J. F. (2013). Review of Economic Studies 80(4): 1384-1421.
- Fearon, J. (1995). International Organization 49(3): 379-414.
- Fergusson, L., Querubín, P., Ruiz, N. y Vargas, J. F. (2021). American Journal of Political Science 65(1): 52-68.
- Fergusson, L., Robinson, J., Torvik, R. y Vargas, J. F. (2016). Economic Journal 126(593): 1018-1054.
- Fergusson, L., Vargas, J. F. y Vela, M. (2013). «Sunlight Disinfects? Free Media in Weak Democracies». Documento CEDE.
- Hirshleifer, J. (1989). Public Choice 63(2): 101-112; Tullock, G. (1980). «Efficient Rent Seeking».
- Jackson, M. y Wolinsky, A. (1996). Journal of Economic Theory 71(1): 44-74.
- Kalyvas, S. (2006). The Logic of Violence in Civil War. Cambridge University Press.
- Mejía, D. y Restrepo, P. (2016). Journal of Economic Behavior and Organization 126: 255-275.
- Prem, M., Rivera, A., Romero, D. y Vargas, J. F. (2022). Quarterly Journal of Political Science 17(3): 317-354.
- Prem, M., Vargas, J. F. y Mejía, D. (2023). Review of Economics and Statistics 105(2): 344-358.
- Riker, W. (1962). The Theory of Political Coalitions. Yale University Press.
- Sánchez, F. y Chacón, M. (2005). «Conflict, State and Decentralisation». Crisis States Working Paper 70, LSE.
- Steele, A. (2017). Democracy and Displacement in Colombia's Civil War. Cornell University Press.
- Comisión de la Verdad (2022); Corte IDH (2022), caso Unión Patriótica; JEP, Auto 033 de 2021.

**Instituciones, normas y sociedad:**

- Acemoglu, D. y Jackson, M. (2017). Journal of the European Economic Association 15(2): 245-295.
- Acemoglu, D. y Robinson, J. (2019). The Narrow Corridor. Penguin Press; (2023) American Political Science Review 117(2): 407-420.
- Bass, F. (1969). Management Science 15(5): 215-227.
- Becker, G. (1968). Journal of Political Economy 76(2): 169-217.
- Beltrán, W. M. y Creely, S. (2018). Religions 9(12): 418.
- Besley, T. y Persson, T. (2011). Pillars of Prosperity. Princeton University Press.
- Centola, D. y Macy, M. (2007). American Journal of Sociology 113(3): 702-734.
- Crawford, S. y Ostrom, E. (1995). American Political Science Review 89(3): 582-600.
- Deffuant, G., y otros (2000). Advances in Complex Systems 3: 87-98; Hegselmann, R. y Krause, U. (2002). JASSS 5(3).
- Enikolopov, R., Makarin, A. y Petrova, M. (2020). Econometrica 88(4): 1479-1514.
- García Villegas, M. (2009). Normas de papel. Siglo del Hombre y Dejusticia.
- Granovetter, M. (1978). American Journal of Sociology 83(6): 1420-1443.
- Kirchler, E., Hoelzl, E. y Wahl, I. (2008). Journal of Economic Psychology 29(2): 210-225.
- Levi, M. (1988). Of Rule and Revenue. University of California Press.
- North, D., Wallis, J. y Weingast, B. (2009). Violence and Social Orders. Cambridge University Press.
- Robinson, J. (2016). «La miseria en Colombia». Desarrollo y Sociedad 76.

**Medidas candidatas para Q7** (lista provisional: el catálogo lo define Edwin primero, decisión D10; efectos por llevar al banco, con verificación en la ola 2a):

- Attanasio, O., Kugler, A. y Meghir, C. (2011). AEJ: Applied Economics 3(3): 188-220 (formación para el trabajo).
- Londoño-Vélez, J., Rodríguez, C. y Sánchez, F. (2020). AEJ: Economic Policy 12(2): 193-227 (becas para la universidad).
- Kugler y Kugler (2009) (nómina; los estudios de la rebaja de 2012 son el patrón reservado 11); Ortega y Scartascini (2020) (fiscalización); Eslava y otros (2013) (apertura); Martínez (2016) y Gallego y otros (2020) (predial y regalías).

**Agregadas en la corrección del 5-dic:**

- Ballester, C. (2004). «NP-completeness in hedonic games». Games and Economic Behavior 49(1): 1-30.
- Castañeda, G., Guerrero, O. y Ruiz, I. (2024). Aplicación de PPI a Colombia con el PNUD, según la nota `F03` (referencia completa por verificar).
- Christiano, L. y Davis, J. (2006). «Two Flaws in Business Cycle Accounting». NBER Working Paper 12647 (por verificar).
- Diebold, F. y Mariano, R. (1995). Journal of Business and Economic Statistics 13(3): 253-263.
- Fernández, C. y Villar, L. (2017). Economía 18(1) (páginas por verificar).
- Kugler, A. y Kugler, M. (2009). Economic Development and Cultural Change 57(2): 335-358.
- Monderer, D. y Shapley, L. (1996). «Potential Games». Games and Economic Behavior 14(1): 124-143.

**Agregadas el 8-dic** (método y fuentes de M11 que cita la arquitectura; el detalle y la verificación de cada una están en `datos/catalogo_fuentes.json` y `docs/FUENTES-MOTOR.md`; las marcadas «por verificar» son citas de método que los documentos de motor no verificaron):

- Callaway, B. y Sant'Anna, P. (2021) y Sun, L. y Abraham, S. (2021): estimadores del estudio de evento de la cobertura celular (M4.35). Referencias completas por verificar.
- Clauset, A., Shalizi, C. y Newman, M. (2009): ajuste de leyes de potencia para la cola de las cascadas (M7, M8 y M10.F3). Por verificar.
- Granger, C. y Joyeux, R. (1980), Hosking, J. (1981) y Podlubny, I. (1999): diferenciación y cálculo fraccionales de la memoria larga (M7 y M10.F2). Por verificar.
- Kleinberg, J. (2000): el exponente de la red autosimilar, igual a la dimensión de la jerarquía (M10.F1).
- Laeven, L. y Valencia, F. (2018). IMF Working Paper WP/18/206; Villar, L., Salamanca, D. y Murcia, A. (2005); Uribe, J. y Vargas, H. (2002); Gómez-González, J. y Kiefer, N. (2006); Carranza, J. y Estrada, D. (2007); Escobar, A. y otros (2006), Borradores de Economía 368; FOGAFIN y Universidad Externado (2009), *Crisis financiera colombiana en los años noventa*: fuentes de M11 (la mayoría leídas en el original; los detalles en el documento de M11).

## Lo que el equipo rojo encontró y cómo quedó resuelto

El equipo rojo revisó la primera versión de este documento el 5-dic y encontró 26 problemas: 3 de gravedad 5, 14 de gravedad 4, 7 de gravedad 3, uno de gravedad 2 y uno de gravedad 1. Se corrigieron los 24 de gravedad 3 o más, y también los dos menores, porque eran baratos.

Antes de corregir se volvió a medir lo que se podía medir:

- **La deriva del zoom** salió más grave de lo reportado: con 800 semillas, 36 % de default y 51 % de estallido a 10 años en el statu quo.
- **El catálogo de alianzas** tiene más duplicados de los reportados: al menos 21 pares entre los dos archivos.
- **La tabla de T06** usa, en efecto, categorías fuera de su propia regla.
- Al revisar la procedencia aparecieron dos dobles roles más: Carroll y Pachón (2016) y Sánchez y Chacón (2005).

| # | Problema | Gravedad | Resolución |
|---|---|---|---|
| 1 | La regla «un estudio no fija un parámetro y lo valida a la vez» se violaba en el propio documento (Prem 2022, Dube y Naidu, Kugler 2017, Acemoglu-Robinson-Santos, Ch y otros), y varias compuertas pasaban por construcción | 5 | Regla 6, «un estudio, un rol», con `procedencia.json` y una prueba automática junto a la huella. Prem 2022 y Dube y Naidu solo validan: los vacíos y la ayuda se estiman en la cadena. Kugler 2017 y los demás estudios de la reforma de 2012 solo validan, y las anclas pasan a Kugler y Kugler (2009). Acemoglu-Robinson-Santos solo calibra el único multiplicador, sin fijar su rango. Ch y otros pasa a reservado de M4. La ablación de M8 se mide solo con el catálogo y contra nulos. Se corrigieron además Carroll y Pachón, Sánchez y Chacón y el solapamiento de PPI con su bóveda (secciones 2.1, 2.5, 2.6 y 4.1) |
| 2 | M3 no tiene cómo identificar la fuga: sería el cajón de todo el fracaso de los planes | 5 | La fuga es un rango de sensibilidad publicado, nunca calibrado. Q1 se responde con la rigidez y la ejecución observadas, y la fuga sale como cota. M3 empieza como embudo contable (E1). PPI se lee y se porta con una prueba de recuperación antes de calibrar, y su bóveda usa indicadores o años que el PNUD no usó. Los tres destinos de la fuga son solo contabilidad. **Queda abierto:** cuánta plata se desvía; la ola 2a busca una medición independiente (secciones 2.3 y 5.3) |
| 3 | El zoom de Steven deriva hacia el default también a 10 años, y el documento no lo decía | 5 | Medido y publicado: 36 % de default y 51 % de estallido a 40 trimestres (800 semillas). El zoom solo da diferencias pareadas con las mismas semillas, y solo se publican las mayores que el error Monte Carlo. En E1 la deriva se mide desde 2010, 2014 y 2026, y se corrige en el juego aparte antes de cualquier uso en Q6 o Q7 (criterio 5 de 4.4). **Queda abierto:** la corrección misma, que se hace en E1 |
| 4 | El acople M2 → M9 es de una sola vía y deja incoherente el criterio de Q7 | 4 | El zoom ya no ordena medidas: es una prueba de estrés fiscal que arranca desde el estado que deja cada medida en M2, pareada contra el statu quo. L1 queda como límite explícito: su productividad y su empleo no se usan para comparar medidas. El estallido de Q6 y Q7 sale de M5 (secciones 2.3, M9, y 3) |
| 5 | Cuñas: se validaba con una configuración y se respondía con otra, y el Δ nunca se validaba | 4 | Dos pruebas: de estructura, sin cuñas año a año, y de Δ, con la configuración con que se responde, contra cambios de política observados que tienen estimación independiente. Sensibilidad del Δ a la cuña aditiva o proporcional y congelada o año a año. La cuña de PTF se calcula después de los canales, y se prueba si los absorbe. **Queda abierto:** la crítica de Lucas, que se declara como supuesto, y verificar a Christiano y Davis (2006) (secciones 2.1, 2.3 y 4.2) |
| 6 | Preregistro y bóveda «sellada» eran procedimientos sin ceguera | 4 | Sello con un tercero, y la prueba la corre alguien distinto del constructor (decisión D9). Solo entran a `patrones.json` cifras verificadas (hoy quedan fuera 8 de 30). Las bóvedas se llaman «fuera de la muestra de calibración». La prospectiva de 2027-2028 es obligatoria y pública, con fecha. **Queda abierto:** las bóvedas de 2006-2026 no pueden ser ciegas, y la única prueba ciega se juzga en 2028 (secciones 2.1 y 4.2) |
| 7 | El tope de 23 libres no cuenta los grados de libertad que de verdad permiten ajustar el modelo | 4 | Se habla de 21 libres «nominales». Se cuentan los parámetros efectivos y las decisiones de análisis; la lista completa de variantes se fija antes y se publican todas; la discrepancia lleva un previo estrecho; cada respuesta dice cuántas configuraciones razonables la contradicen (secciones 2.3, 4.3 y 4.5) |
| 8 | La etiqueta «alta, media, baja» medía consistencia interna, no verdad | 4 | Cada cifra se parte en contabilidad, efecto medido y dinámica del modelo; solo la dinámica lleva calidad, y «alta» exige bóveda y coincidencia con otra familia de modelos (proyecciones locales o VAR). Lo fiscal de Q2a pasa a «contabilidad». Se muestra el rango entre variantes, no un porcentaje de acuerdo (secciones 2.2 y 3) |
| 9 | «Sin default 1970-2026» como restricción, más la reacción fiscal estimada, creaban sesgo de supervivencia | 4 | «Sin default» pasa a patrón reservado (6) y sale de la compuerta 1. La reacción fiscal lleva un coeficiente que puede cambiar bajo estrés. Se declara que M2 no mide el riesgo de default, que solo se da con el zoom corregido (secciones 2.3, M2, 4.1 y 4.4) |
| 10 | «Sin dato = neutro» sesgaba el catálogo de Q7 a favor de lo ya estudiado | 4 | «Sin dato» es un intervalo ancho y simétrico, con calidad baja; el neutro queda solo para la huella. Las medidas sin evidencia van en la misma tabla, cada orden dice cuánto depende de peldaños 3 y 5, y Edwin define el catálogo primero (decisión D10) (secciones 2.1, 2.3, M0, y 3) |
| 11 | Los «cuatro tipos de alianza con efecto medido» no miden alianzas | 4 | La tabla separa el efecto de la alianza medido (un solo tipo: político–armado contrainsurgente), otra cosa usada como prueba (Ch, Prem y Fergusson, ahora pruebas de M4) y solo episodios. No se muestra un multiplicador donde no hay estudio. Q8b es un semáforo desde ahora (sección 2.5 y decisión D5) |
| 12 | El catálogo de 105 episodios vale mucho menos como validación | 4 | Auditado: al menos 21 pares duplicados, así que hay a lo sumo unos 83 hechos. Se depura y se agrupa en familias antes de contar; tres nulos fijados de antemano; criterio con intervalo para n ≈ 10; si quedan menos de 8 familias para validar, validación cruzada por familias y calidad baja. M8 no se valida ni se muestra para medios, iglesias y sociedad civil. **Queda abierto:** más episodios de esos actores (ola 2c), que quizá no alcancen nunca (secciones 2.5 y 5.3) |
| 13 | El juego hedónico podía no tener equilibrio, y la alianza dependería del orden de cálculo | 4 | Utilidades por pares, simétricas y aditivas: el juego es potencial y siempre hay una partición estable. Las ternas y el costo asimétrico de cambiar de socio quedan como variante de exploración. Se reportan convergencia (al menos 95 %), sensibilidad al orden y a la semilla, y los pesos se fijan por regla antes de calibrar (sección 2.5) |
| 14 | El control territorial es una variable latente sin verdad externa | 4 | Se empieza con 3 estados (las 5 zonas, como variante); tasas de registro con previo fuerte; el AUC contra una fuente dejada fuera; verdad de campo en dos departamentos; contra la persistencia; sensibilidad de los mapas al etiquetado y a la fuente. El patrón 21 deja de contar como prueba (secciones 2.6 y 4.4) |
| 15 | El cómputo se asumía manejable sin medir la cadena completa | 4 | En E0 se mide el costo por corrida de un prototipo y se fija un presupuesto. Malla de 18 celdas (3 × 3 con la confianza en dos niveles), ensambles de 50 × 5 para decidir, diseño fraccionado y emuladores desde el principio; el ensamble grande solo para 3 o 4 conclusiones. Todo recorte se declara (secciones 2.8 y 4.3) |
| 16 | Las etapas dejaban para muy tarde lo que Edwin pidió el 5-dic | 4 | Atlas descriptivo de control territorial y alianzas en las semanas 2 a 4; M4 mínimo por departamento en E1; tope de 12 semanas para la primera versión de Q1, Q2 y Q8a, con un orden de corte escrito; cada etapa entrega algo aunque falle su compuerta. **Queda abierto:** las duraciones siguen siendo estimaciones del propio arquitecto (secciones 1 y 7) |
| 17 | M4 no tiene los datos de su propia bóveda | 3 | Control de datos en la semana 4: sin el panel de 2006-2024 o uno equivalente, M4 se queda en 33 departamentos con 2 o 3 estados. La solicitud del CEDE va ya, y antes se confirman la cobertura del CNMH y el rezago del RUV. **Queda abierto:** la cobertura del CNMH no está verificada (secciones 2.6 y 5.3; decisión D2) |
| 18 | Las fichas convertían pesos ordinales en cifras, y los contrafactuales comparaban casos distintos | 3 | No hay Shapley hasta que cada causa tenga un contrafactual propio con efecto en el banco; la matriz de causas se publica como juicio ordinal; cada contrafactual se etiqueta «efecto» o «techo»; las 14 fichas y los 30 efectos de la compuerta 0 se revisan con cita literal y tasa de error. Sale el «14 % del total» (secciones 2.3, M10, y 5.1) |
| 19 | La clasificación de gobiernos de T06 era manual y tocaba gobiernos recientes y en ejercicio | 3 | Las celdas se calculan con código y umbrales fijados de antemano, sin las categorías fuera de la regla, y se publica su sensibilidad a los umbrales. La capa pública llega hasta 2018-2022 y no nombra personas ni partidos (sección 2.3, M5; decisión D11) |
| 20 | La evidencia de alianzas está sesgada por lo que procesaron las cortes, y «alianza» mezclaba cosas opuestas | 4 | Cuatro clases por legalidad y naturaleza; el tipo simétrico insurgente–político, con su hueco a la vista (33 fallos con paramilitares frente a 5 con guerrillas); «fallo» quiere decir fallo sobre el hecho; lo ilícito solo como patrón histórico agregado, nunca como riesgo hacia adelante por subregión (secciones 2.1 y 2.5) |
| 21 | Los nombres propios del catálogo contradecían la neutralidad de «actores como funciones» | 3 | Capa de anonimización por rol y periodo antes del modelo; fuera de la validación los procesos abiertos y el año en curso (las elecciones de 2026); revisión jurídica y de Steven antes de publicar; nombres solo en el laboratorio local (secciones 2.1 y 2.5; decisión D11) |
| 22 | Las cortes y los órganos de control eran árbitros neutros, y los demás actores, estratégicos | 3 | La detección lleva tasas de falso positivo y falso negativo, que se recorren en la sensibilidad, y las cortes tienen incentivos propios. Se declara que «la detección judicial es un supuesto». **Queda abierto:** verificar el «Cartel de la Toga» y el fallo de la Corte Interamericana de 2020 antes de usarlos (sección 2.4) |
| 23 | No todos los choques «externos» son exógenos, y eso exculpaba a quien gobierna | 3 | Tres clases: exógenos, semiendógenos y propios. La separación de factores se hace solo con los exógenos, y los semiendógenos se reportan como canal de la política interna (secciones 2.3, M1, 2.7 y 3) |
| 24 | Pruebas fuera de muestra débiles, que se pasan con facilidad | 3 | El rival de la nación es un pronóstico condicional con la misma información, con Diebold-Mariano o bootstrap; recaudo y deuda solo cuentan si el balance es salida; umbral binomial para los reservados (con 11, al menos 9); magnitud y no solo signo; un nulo por criterio; para cada módulo se escribe antes qué lo haría rechazar (secciones 4.1, 4.2 y 4.4) |
| 25 | La verificación adversarial y los puntajes de los jueces son del mismo modelo que escribe | 2 | Cita literal de página y tabla; revisión por una persona de 10 % de las cifras, con la tasa de error publicada; los puntajes de los jueces se muestran solo como orden. Se corrigió además la afirmación de que PPI no estaba en el catálogo (secciones 1, 2.3, M0, y 5.1) |
| 26 | «~1.120 municipios con los límites de 1993» no cuadraba | 1 | Corregido: unos 1.100 municipios hoy, y algo menos con los límites de 1993. El número exacto, los municipio-años y el n efectivo de la cadena se recalculan con la DIVIPOLA antes de fijarla (sección 2.6) |

**Lo que queda abierto:**

- **La fuga.** Sin una medición independiente, el modelo no puede decir cuánta plata se desvía. Q1 «por dentro» dirá cuánto se ejecutó y qué habría pasado con distintas fugas, no cuánta hubo.
- **La ceguera.** Las bóvedas de 2006-2026 no son ciegas ni pueden serlo. La única prueba ciega, la prospectiva de 2027-2028, se podrá juzgar en 2028.
- **La deriva del zoom** está medida pero no corregida. Hasta que se corrija, en E1, el zoom no entra a Q6 ni a Q7, y la corrección necesita el visto bueno de Steven.
- **Medios, iglesias y sociedad civil.** Hoy no hay episodios para validar sus alianzas. Depende de la ola 2c, y puede que nunca alcancen.
- **La crítica de Lucas a las cuñas.** Se declara y se mide su sensibilidad, pero no se resuelve.
- **Lo no verificado:** Christiano y Davis (2006), el «Cartel de la Toga», el fallo de la Corte Interamericana de 2020, la cobertura del CNMH y las fechas de creación de los municipios.
- **Decisiones que esperan:** de Edwin, quién guarda el sello de las pruebas (D9), quién define el catálogo de medidas (D10) y qué muestra la página pública sobre gobiernos y personas (D11), que además pide una revisión jurídica; de Steven, si acepta el juego de parámetros aparte y el uso del zoom solo en diferencias. (8-dic: Edwin respondió D1 a D11; queda su sí a la lista de medidas de D10 y el de Steven al enganche 5, a llamar A1 desde el corredor y a lo del 5-dic.)
- **Los conteos del catálogo** son de una revisión rápida; la depuración de la ola 2c dará los números finales.
- **El calendario** sigue siendo una estimación del propio arquitecto.

## Cambios del 8-dic

### Qué cambió, por qué y con qué decisión

- **Encabezado y sección 1:** nota de actualización con las cifras nuevas (12 motores, 369 ecuaciones, 950 parámetros, 11 pasos). Por las decisiones D1 a D11 y los dos pedidos nuevos del 8-dic.
- **2.1, reglas 3, 5 y 7 y «Operadores comunes (8-dic)»:** el contrato suma `m0.red`, `m0.parametros_a1_f` y `m10.pesos` fuera del paso; la regla 5 admite el intervalo de cero al techo cuando la contabilidad o la definición fijan el signo (pregunta 7); el sello lo guarda Edwin o Steven (D9). Nueva nota con A1, F1, F2 y F3 en palabras, con su neutro, su evidencia, su prueba de rechazo y quién los usa, y la regla de A1 hacia el zoom (solo en el mapa de exploración).
- **2.3, módulos:** nota de cada motor con sus ecuaciones nuevas y sus conteos; M9 como prueba de estrés, con la regla fiscal solo de referencia (D1 y pregunta 3); ficha nueva de M11 (D8); M0.22 y los 30 cotejos al azar (pregunta 2); M4 desde 1993, con mapa municipal y cobertura celular (D6, D7 y preguntas 14 y 15); M5 con D11; M6 con F1, F2, A1, tolerancia y mapa de trampas (preguntas 8 y 13); M3 sin tocar.
- **2.4 y 2.5:** fila nueva de actores (sistema financiero); el arrastre de M8 es exploración y no cambia el semáforo (D5).
- **2.6, territorio:** D2, D6, D7, preguntas 14 y 15, y las reglas de cómo se muestra el mapa municipal.
- **2.7, tendencias y choques:** la confianza y la legitimidad son de M6; creencias experimentales (D12); tres filas nuevas de choques (la cartera de tecnologías con la IA como eje, el clima que se acrecienta y la familia financiera); A1 no pesa los choques de M1.
- **2.8 y 2.9, acople y diagrama:** el paso anual con M11 en el lugar 8 (M2 pasa al 9, el registro al 10 y M9 al 11); operadores en el paso; costo en corridas de A1; las flechas de M11 y de M6.
- **3, preguntas:** Q7 con dos órdenes y la tabla de medidas sin puesto (preguntas 5 y 6, D10); Q6 con D11; el sistema financiero sale de lo que no se podía responder (D8) y entran dos límites nuevos.
- **4, validación:** patrones 31 a 39 de M11 (39 en total); D6 en los patrones 15, 16, 17, 18, 24 y 26; la crisis de 1999 como prueba de estructura y no ciega; las series que abre la cobertura celular; la bóveda de M11; la compuerta 4 con el límite superior (pregunta 4); los 30 cotejos; libres: 22 nominales y 23 declarados.
- **5, 6, 7 y 8:** datos (D2, pregunta 1, M11, Q14); enganche 5 con F1 y F2 y A1 desde el corredor, y lo que falta del sí de Steven (D4, D9 y D11); la estimación de M11 en las etapas; riesgos nuevos (mapa municipal, M11 sin verificar, operadores sin evidencia).
- **9, decisiones:** cada una de D1 a D11 con su respuesta; D7, D8 y D11 se apartan de la recomendación del panel.

### Pendientes y contradicciones detectadas al integrar

- **Crédito de M11 a M2:** M2 describe su puerta como un índice Ψ del año anterior (con ν_Ψ en M2.9 y ζ_Ψ en M2.4) y M11 como la brecha de crédito del mismo año (con ν_L y ν_c en M2.9 y M2.6). Es el mismo canal: no se suma dos veces; falta que los documentos de M2 y M11 acuerden una sola definición.
- **D11:** la decisión de Edwin no dice si se mantiene la revisión jurídica y de Steven; este documento la conserva hasta que él diga otra cosa.
- **Prospectiva de 2027-2028 por subregión frente a mapas por municipio (D7):** se dejó la prospectiva por subregión y se anotó; no hay decisión sobre si se registra por municipio.
- **Libres nominales:** M11 declara un libre y tiene tope 2; el 21 del 5-dic era la suma de topes. Se cuentan 22 (por libre declarado) y se anota que por tope serían 23.
- **M3:** no se tocó el 8-dic; faltan sus entradas de la IA y del gobierno digital, A1 y el efecto en su capacidad propia.
- **M11:** sin la verificación de tres lentes; su prueba de estructura de 1999 no se pasa hoy.
- **Contrato:** el número de variables de M0 y M10 fuera del paso se cita sin cifra: las tres variables nombradas son las que piden los documentos; el recuento final lo fija `docs/ECUACIONES-MOTORES.md`.

### Preguntas para Edwin

Ninguna nueva. Las que quedan abiertas (la lista de medidas de D10, el nombre del mapa municipal, si el arrastre entra al semáforo, los choques de M1 con A1 y las de cada motor) están consolidadas en la sección 9 de `docs/ECUACIONES-MOTORES.md`.
