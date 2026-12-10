# Decisiones de Edwin sobre el diseño de los motores

> 8-dic-2026 · Rama `contrafactuales-pnd`. Las preguntas salen de `docs/ARQUITECTURA-MOTOR.md` (sección 9, D1 a D11), de `docs/CHOQUES-MOTOR.md` (D12 y D13) y de `docs/ECUACIONES-MOTORES.md` (sección 9, preguntas 1 a 15; la 13 sigue a D12). Cada pregunta trae su ejemplo y sus opciones en el documento de origen. Donde la respuesta deja lugar a lectura, la columna «Cómo se aplica» dice cuál se tomó.

## Diseño (D1 a D13)

| # | Pregunta | Respuesta | Cómo se aplica |
|---|---|---|---|
| D1 | ¿El modelo parte de lo que pasó (historia + Δ) y el motor actual queda como prueba de estrés? | Sí: el motor actual, solo como prueba | Híbrido, como recomendó el panel. |
| D2 | ¿Se pide ya el panel municipal del CEDE? | Sí | Se pide; en paralelo se arma la versión con fuentes abiertas. |
| D3 | ¿Segunda búsqueda corta de estudios y datos para los huecos? | Sí | Reducida. |
| D4 | ¿Cuándo se muestra el trabajo al autor del motor actual? | Publicar | Ya: rama y pull request hacia `main`. Nada entra a `main` sin el sí del autor. |
| D5 | ¿Las alianzas dan solo un semáforo, con cifra solo para el tipo político–armado contrainsurgente? | Sí | Semáforo al final (etapa E5). |
| D6 | ¿El territorio desde 1993 o se reconstruye 1970-1992? | Desde 1993 | — |
| D7 | ¿Mapas públicos por municipio o por subregión? | Por municipio | Cambia la recomendación del panel (subregión). |
| D8 | ¿Se agrega un motor financiero (bancos, UPAC, crisis de 1999)? | Sí | Motor nuevo, M11; cambia la recomendación del panel (no por ahora). |
| D9 | ¿Quién guarda el sello de las pruebas? | Edwin o el autor del motor actual | Cualquiera de los dos, siempre alguien que no construye. |
| D10 | ¿Quién define las medidas que se comparan en Q7? | Que Claude proponga | Propuesta en `docs/PROPUESTAS-PARA-EDWIN.md`, pendiente del sí (lista corta de 14, seis reformas sin puesto y 21 candidatas; sus cuatro preguntas siguen abiertas). |
| D11 | ¿Qué muestra la página pública sobre gobiernos? | Todo | Todos los gobiernos, también 2022-2026 y 2026-2030; sigue la regla de no afirmar delitos sin fallo o informe oficial. |
| D12 | ¿Se acepta la capa de creencias de M7? | Sí | Experimental, con su prueba de rechazo; la dinámica de opinión sin cifras. |
| D13 | ¿Un rol por estudio, y el episodio que fija un parámetro no lo valida? | Sí | — |

## Ecuaciones (preguntas 1 a 15)

| # | Pregunta | Respuesta | Cómo se aplica |
|---|---|---|---|
| 1 | ¿Se piden los datos que frenan tres motores (CINEP, Encuesta Nacional de Diversidad Religiosa, ACLED, base de alcaldes de Daly, V-Party)? | Todos | A nombre de Edwin. El 8-dic se enviaron desde su correo los pedidos al CINEP (luchas sociales), al profesor Beltrán (ENDR 2019) y a Sarah Daly (permiso para su base, que ya está bajada). ACLED, V-Party y el panel del CEDE piden un registro con sus datos: lo hace Edwin. |
| 2 | ¿Quién coteja a mano cifras del banco, y cuántas? | Al azar, cualquiera | 30 cotejos al azar. |
| 3 | En la prueba de estrés desde 2026, ¿el statu quo lleva la regla fiscal o va sin ajuste? | La regla fiscal es solo una referencia | Lectura principal sin ajuste (comparando también el trimestre del primer default); la regla fiscal se muestra como referencia. |
| 4 | ¿La compuerta del zoom se juzga con el valor medido o con el límite superior del intervalo? | Límite superior | — |
| 5 | ¿Cómo se comparan riqueza y distribución en Q7? | Objetivo por objetivo | Dos órdenes separados, uno por objetivo. |
| 6 | ¿Las medidas sin estudio entran al orden? | Como se recomendó | En la tabla, sin puesto, con el estudio que haría falta. |
| 7 | Sin estudio pero con el signo fijado por la contabilidad, ¿de cero al techo? | Sí | Solo cuando la contabilidad o la definición fijan el signo. |
| 8 | ¿Las trampas de baja confianza como escenario o como mapa? | Mapa | Mapa de exploración, sin cifras. |
| 9 | ¿Los términos de M7 sin ningún efecto medido? | Sin cifra | Exploración. |
| 10 | ¿Qué tecnologías nuevas llegan en los escenarios 2027-2040? | Las que se propongan, con la IA como eje | Lista propuesta, con la IA generativa como tecnología central. |
| 11 | ¿El clima hasta 2040 como en 1970-2026 o con más daño? | Con más daño: el cambio climático se acrecienta | La pérdida esperada crece con el tiempo en todos los escenarios. |
| 12 | ¿Qué agendas sociales sigue el modelo? | Las que se propongan | Lista propuesta de 5 a 8, cada una con su contraagenda. |
| 13 | ¿Las creencias mueven protesta, votos y cumplimiento? | (sigue a D12) | Como se recomendó: la tolerancia mueve el cumplimiento; lo demás, reporte hasta validarse. |
| 14 | ¿Se mide ya el efecto de la cobertura celular en la violencia? | Sí | Se estima con 2015-2020 y se valida con 2021-2024. |
| 15 | ¿El mapa de favorabilidad de los armados se publica? | Sí, municipio a municipio | Se publica el índice por municipio. |

## Pedidos nuevos del 8-dic

- **Acople con peso aleatorio.** Los enlaces entre motores dejan de ser hidráulicos: cada enlace lleva un peso que cambia al azar cada año alrededor de 1, con memoria y con cortes ocasionales; con dispersión cero vuelve el acople de hoy.
- **Copia de conductas con modelos fractales.** Los modelos de imitación (adopción de tecnologías e ideas, umbrales de protesta, reproche de los pares, norma de la informalidad, contagio de la violencia, conversión religiosa) pasan a tener influencia autosimilar entre escalas, memoria larga y cascadas de cola pesada; la versión de hoy queda como caso particular.

## Cómo cambió la lectura (integración del 8-dic)

Lo que cada respuesta cambió en el diseño, según los documentos de los motores del 8-dic. Las respuestas de arriba no se tocan; esta tabla solo dice dónde se aplicaron. «Pendiente» quiere decir que Edwin todavía tiene que decidir algo que nació de su respuesta.

| Respuesta | Qué cambió en la lectura | Dónde | Pendiente |
|---|---|---|---|
| D1 | El motor actual (el zoom, M9) queda solo como prueba de estrés, aparte y siempre en pareja con su statu quo; no es la base de ninguna respuesta | M9, M10.1 a M10.4 y M10.31 | El sí de Steven a los enganches |
| D6 | M4 parte de 1993 y no reconstruye 1970-1992; las ventanas de los patrones 15, 16, 17, 18, 24 y 26 empiezan en 1993 | M4 | Rehacer el conteo de libres de M4 al sellar |
| D7 y 15 | El mapa público es por municipio, con intervalo de 90 %, cinco clases con su probabilidad y calidad alta, media o baja; gris donde la calidad es baja, sin rankings y con el mapa de calidad al lado. Si E3 no pasa su compuerta, el mapa vuelve a departamentos | M4.34 y «Qué se publica del mapa municipal» | El nombre del mapa (recomendación de M4: «Condiciones favorables al control armado») y qué se muestra donde la calidad es baja |
| D8 | Motor financiero nuevo, M11: 22 ecuaciones (M11.0 a M11.21), los siete cruces `<familia>.financiero` y un parámetro libre. Corre entre M4 y M2. Tres contrafactuales que «no se podían correr» (UPAC, exclusión del crédito privado y la parte financiera de la flotación de 1998) pasan a tener motor. La crisis de 1999 es prueba de estructura, de cierre contable y de orden de magnitud, no prueba ciega | M11 | Las tres preguntas de M11 (UPAC atado al IPC o también la conducta de la Corte; balances por entidad; qué costo de la crisis se muestra primero) |
| D9 | El sello de las huellas lo guarda Edwin o Steven, siempre alguien que no construye | M0.20, M10, M4 (Q14) | Cuál de los dos lo guarda |
| D10 | Hay propuesta: lista corta de 14, seis reformas sin puesto, 21 candidatas y cinco medidas financieras | `docs/PROPUESTAS-PARA-EDWIN.md` | Aprobarla |
| D11 | Todos los gobiernos son públicos, también 2022-2026 (con la marca «provisional» en la gobernabilidad) y 2026-2030 (celda de entrada y gobernabilidad «sin dato»); citados por periodo, sin atribución causal y sin afirmar delitos sin fallo o informe oficial | M4 y M5 | — |
| D12 | La capa de creencias de M7 es experimental, con su prueba de rechazo; la dinámica de opinión sigue sin cifras | M7 | — |
| D13 | Sin cambio: un rol por estudio, y el evento que fija un parámetro no lo valida | M0.12 | — |
| Pregunta 1 | Se piden todas las bases a nombre de Edwin (CINEP, ENDR, ACLED, base de alcaldes de Daly y V-Party): destraban A1, F1, F2 y F3 | M0, M5, M7 | Que lleguen |
| Pregunta 2 | 30 cotejos al azar con la cota exacta de Clopper y Pearson (con 0, 1 y 2 errores en 30, el error real puede llegar a 9,5 %, 14,9 % y 19,5 %) | M0.18 | — |
| Pregunta 3 | La lectura principal desde 2026 va sin ajuste y compara el trimestre del primer default; la regla fiscal corre en una línea de referencia. Sin ajuste, el statu quo quiebra en todas las semillas (mediana del primer default: trimestre 7; con la regla ilustrativa, 8) | M9.37 y M9.38 | — |
| Pregunta 4 | La compuerta 4 del zoom se juzga con el límite superior del intervalo de 95 %: pide un default medido de 15 % o menos con 200 semillas, 16,25 % con 400 y 17,6 % con 1.000; se corre con 1.000 semillas por ancla | M9, arquitectura 4.4 | — |
| Pregunta 5 | Riqueza y distribución tienen dos órdenes separados (M10.29, M10.30 y M10.35) | M10 | La escala del Gini (2,0 o 3,1) |
| Pregunta 6 | Las medidas sin estudio van en la tabla, sin puesto, con el estudio que haría falta | M10.29, M10.30 | — |
| Pregunta 7 | De cero al techo solo cuando la contabilidad o la definición fijan el signo; si no, intervalo simétrico, siempre con la marca «sin evidencia» | M0.6 | — |
| Pregunta 8 | Las trampas de baja confianza son un mapa de exploración, sin cifras | M6, salida `m6.mapa_trampas` | — |
| Pregunta 9 | Los términos de M7 sin ningún efecto medido quedan en exploración, sin cifra | M7 | — |
| Pregunta 10 | La IA generativa es la tecnología central; con ella, cuatro más (pagos inmediatos, internet satelital, gobierno e identidad digital, biotecnología y variedades adaptadas) | M1.38 y M1.39; `docs/PROPUESTAS-PARA-EDWIN.md` | Aprobar la cartera y decidir si la IA arranca de cero en 2024 o del uso que mide el DANE |
| Pregunta 11 | La pérdida esperada crece con el tiempo en todos los escenarios (de +8 % a +39 % al llegar al horizonte de referencia), repartida en frecuencia y severidad, y el pico de El Niño se corre hasta 0,30 °C por década; la versión estacionaria queda como neutro y sensibilidad | M1.37, M1.8 a M1.10 | A qué año se refiere el aumento (a 2050 en línea recta, a 2040, o las dos lecturas lado a lado) |
| Pregunta 12 | Ocho agendas, cada una con su contraagenda; la 7 (migrantes) y la 8 (autonomía territorial y étnica) quedan en exploración | M7.31; `docs/PROPUESTAS-PARA-EDWIN.md` | Aprobar la lista |
| Pregunta 13 | La tolerancia a saltarse la ley mueve el cumplimiento (M6, solo con los tipos prendidos); lo demás queda como reporte o exploración hasta validarse | M6.27, M7 | Si la tolerancia debe mover el cumplimiento también con los tipos apagados |
| Pregunta 14 | Se midió con 2015-2020: la llegada del 4G a la cabecera no cambia la violencia de forma distinguible de cero (homicidios +5,1 %, de −6,5 a +18,1; asesinatos selectivos −4,4 %, de −12,5 a +4,4), peldaño 2 con identificación débil. La validación de 2021-2024 está sellada y sin abrir | M4.35; `tools/q14/` | Que quien guarda el sello la abra |
| Pregunta 15 | El índice de favorabilidad de los armados se publica por municipio, con intervalo, clase y calidad; no hay números sueltos | M4.34 | Ver D7 |
| Acople con peso aleatorio (A1) | Los enlaces de conducta llevan un peso aleatorio de media 1; los contables, siempre σ = 0. De 92 aristas, 40 son de conducta y 52 contables. Con σ = 0 y π = 0 vuelve el acople de hoy | M10.A1 y `datos/acople_aleatorio.json` | Si los choques externos de M1 también llevan el peso (recomendación: no por ahora) |
| Copia de conductas fractal (F1 a F3) | La imitación (tecnologías e ideas, umbrales de protesta, reproche de los pares, contagio de la violencia, conversión religiosa, retiros de depósitos) pasa a red autosimilar, memoria larga y cascadas de cola pesada; el caso de hoy es el neutro. Ningún exponente está medido en Colombia: entran como intervalo sin evidencia o en exploración | M10.F1 a M10.F3 y los motores que copian | Los microdatos municipales que los estimarían |

## Preguntas de la integración del 8-dic (respondidas el 9-dic)

Vienen de la sección 9B de `docs/ECUACIONES-MOTORES.md`, cada una con su ejemplo y sus opciones.

| # | Pregunta | Respuesta | Cómo se aplica |
|---|---|---|---|
| 1 | ¿Se piden ya los balances por entidad de la Superfinanciera y de FOGAFIN, a nombre de Edwin, para medir cómo se contagian las corridas? | No | No se piden los balances por entidad. El contagio entre entidades de M11 (F1 y F3) queda en exploración, sin cifra. |
| 2 | ¿Aprueba la lista corta de 14 medidas para comparar en Q7? | Sí | La lista corta de 14 medidas queda aprobada para Q7. |
| 3 | ¿Se parten MED-24 (salud) y MED-34 (seguridad urbana) en dos filas cada una? | Sí | MED-24 pasa a MED-24a (atención primaria) y MED-24b (aseguramiento); MED-34 pasa a MED-34a (urbanismo social y veda de armas) y MED-34b (patrullaje focalizado con servicios). |
| 4 | ¿Qué hacemos con las medidas financieras, de las que solo el techo de las tasas de interés tiene varios estudios colombianos y todos de resumen? | Como se recomendó | FIN-02 (techo de las tasas) entra a la lista corta, y a los órdenes solo cuando M11 pase su bóveda; FIN-03 a FIN-05 quedan como candidatas. |
| 5 | Las medidas sin costo conocido (MED-15, MED-18 y MED-30), ¿entran a la lista corta o esperan el dato? | Sí | MED-15, MED-18 y MED-30 entran con su costo como intervalo de cero al techo, marcado; no pueden salir robustas hasta tener el dato. |
| 6 | ¿La IA generativa arranca de cero en 2024 o del uso que ya mide el DANE? | Desde cero | La adopción de la IA generativa arranca de cero en 2024 (M1.38). |
| 7 | ¿Aprueba la cartera de cinco tecnologías para 2027-2040, con la IA generativa como eje? | Sí | Las cinco tecnologías de M1.38, con la IA como eje, quedan aprobadas. |
| 8 | ¿Cómo leemos el horizonte del aumento de +8 % a +39 % en la pérdida esperada por el clima? | Como se recomendó | El aumento de +8 % a +39 % de la pérdida se lee a 2050 en línea recta (principal) y a 2040 como banda alta (M1.37). |
| 9 | ¿Aprueba esta lista de ocho agendas, cada una con su contraagenda, y la forma de nombrarlas? | Sí | Las ocho agendas de M7.31 quedan aprobadas, con la 7 (migrantes) y la 8 (autonomía) en exploración. |
| 10 | Cuando las fuentes dan costos distintos de una crisis, ¿cuál cifra se muestra primero: la neta de FOGAFIN o un rango entre todas? | Sí | Va primero la cifra neta de FOGAFIN; las otras, como variantes marcadas. |
| 11 | ¿Cómo entra M11 a M2: con un solo índice de crédito, o con ese índice y el costo fiscal de un rescate financiero? | Los dos | M11 entra a M2 con el crédito (puentes M11.17 y M11.18) y con el costo neto de los rescates (a^resc en M2.20). |
| 12 | Para el contrafactual de la crisis de 1999, ¿corremos «el UPAC atado al IPC desde 1994» (una regla distinta) o también «la Corte no hubiera fallado» (otra conducta de la Corte)? | Ambas | El contrafactual de 1999 se corre en dos variantes: (a) el UPAC atado al IPC desde 1994 (regla); (b) además, sin la decisión de la Corte de 1999 sobre el sistema (evento apagado en M1, con M1.28 para lo semiendógeno). |
| 13 | ¿Cómo se llama el mapa público del índice armado? | Sí | El mapa se llama «Condiciones favorables al control armado». |
| 14 | ¿Qué se muestra en el mapa municipal donde la calidad del índice es baja? | Gris | Donde la calidad del índice es baja, el municipio va en gris y «sin cifra». |
| 15 | Antes de publicar los mapas por municipio y los gobiernos de 2022-2026 y 2026-2030, ¿se mantiene la revisión jurídica y la de Steven que pedía la opción (a) de la arquitectura? | No | No se agrega la revisión jurídica ni la de Steven antes de publicar los mapas municipales y los gobiernos de 2022-2030. Sigue la regla de no afirmar delitos sin fallo o informe oficial. |
| 16 | La prueba ciega de 2027-2028, ¿se registra por municipio o por subregión? | Sí | La prueba ciega de 2027-2028 se registra por subregión; por municipio, solo si E3 pasa su compuerta. |
| 17 | ¿Agregamos «La Niña extrema» a las pruebas de estrés con fecha? | Sí | «La Niña extrema» entra a las pruebas de estrés con fecha. |
| 18 | ¿Los choques externos de M1 (precios, clima, pandemia, migración, ayuda) también llevan el peso aleatorio de A1, o solo la conducta de los motores? | Sí, llevan peso | Los choques externos de M1 también llevan A1 (10 flechas de M1 pasan a conducta). Lo que el receptor suma como plata, población o regla, lo que va al zoom y las lecturas de M10 siguen con σ = 0. El banco entrega en esos enlaces el intervalo de la media del efecto (M0.22). |
| 19 | ¿El arrastre entra al semáforo de alianzas que se publica o solo a un mapa aparte «con y sin arrastre»? | Aparte | El arrastre de M8 va en un mapa aparte «con y sin arrastre», marcado; el semáforo publicado no lo incluye. |
| 20 | ¿Adónde van los votos de quien se opone a una agenda? | Al predominante que no gobierna | Los adherentes de la contraagenda mueven el voto del partido o coalición con más curules que no está en el gobierno (M5.17, eficiencia e_opo). |
| 21 | ¿Debe la tolerancia a saltarse la ley mover el cumplimiento también cuando los tipos de persona están apagados, que es la configuración base? | Sí | La tolerancia de M7 mueve el cumplimiento también con los tipos apagados (M6.28, β_J de cero al techo por definición). |

## Decisiones de E0 (10-dic)

| # | Pregunta | Respuesta | Cómo se aplica |
|---|---|---|---|
| E0-1 | El cuadro 3 de Sánchez y Chacón (2005) no publica errores estándar. ¿Basta con que el modelo dé el mismo signo que el estudio, con significancia al 1 %, para el patrón 17? | Sí | Tolerancia del patrón 17: el mismo signo y significancia al 1 % en los cuatro rezagos, con la misma regresión sobre la presencia simulada. Cambió el sello. |
| E0-2 | ¿Se deja el patrón 34 (crisis de 1982-1986) en ×0,5 a ×2 de 5,0 % del PIB, la regla del 33? | Sí, así | El costo bruto del modelo debe caer entre 2,5 % y 10 % del PIB. |
| E0-3 | ¿Se suben los commits de E0 del 9 y 10-dic con un PR nuevo? | Sube, une y publica | PR #3 de `contrafactuales-pnd` a main, unido; GitHub Pages publica desde main. |
