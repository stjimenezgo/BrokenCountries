# Investigación, fase 1: los planes de desarrollo de Colombia (1970-2026)

> Índice de la fase de investigación · Rama `contrafactuales-pnd` · Corte: 5-dic-2026 · Lo escribió el integrador final, después de integrar las ocho notas de brecha en las síntesis y en `datos/`.


> **Sobre `trabajo-local/`.** Varias fichas citan descargas y guiones en `trabajo-local/...`. Esa carpeta es la de trabajo de quien hizo la investigación y no está en el repositorio: las descargas no se redistribuyen (cada una tiene su URL original en `datos/catalogo_fuentes.json`), salvo los extractos de datos abiertos de `tools/q14/datos/`, que se incluyen porque su licencia (CC BY-SA 4.0) lo permite con atribución y los guiones de cálculo propio quedaron en una copia aparte, que se puede pedir para rehacer una cifra.

## Cómo leerlo

- **La pregunta** está en `ENCARGO.md`: por qué los planes, la plata y los funcionarios no lograron que funcionaran; las fuerzas externas y los grupos de presión; la institucionalidad y el marco de juego; por qué la gente se salta las reglas; y qué medidas suben la riqueza y la reparten mejor en escenarios de favorabilidad, gobernabilidad y confianza.
- **Orden de lectura sugerido.** (1) Las tres síntesis: `sintesis/01` responde por qué no funcionaron; `sintesis/03` traduce cada plan a contrafactuales que el modelo puede correr; `sintesis/04` arma los ejes de escenario, el catálogo de medidas y las hipótesis. (2) Las brechas, que corrigen y completan las síntesis. (3) Las fichas de plan y de tema para el detalle y las fuentes. (4) Los datos, que son la versión de máquina de lo anterior.
- **No hay síntesis 02.** La de mecanismos se quitó del flujo: la hace el diseño de ecuaciones (`docs/motores/` y `datos/motores/`, fuera de esta fase).
- **Qué manda cuando dos archivos no coinciden.** La brecha manda sobre la síntesis, y la síntesis sobre la ficha; dentro de una ficha, su sección «Verificación» manda sobre el cuerpo. Las síntesis y los JSON ya traen lo de las brechas, marcado con «brecha 0X» en el texto y con `correcciones_brechas`, `*_anterior` o `*_brecha0X` en los JSON. Las fichas de plan y de tema **no se tocaron**: lo que les falta corregir está en la sección 4.
- **Convenciones.** Cada contrafactual o magnitud lleva etiqueta «efecto» (hay un estudio con efecto identificado) o «techo» (la magnitud es una brecha entre dos casos). Peldaño de evidencia: 1, dato o contabilidad; 2, efecto medido en Colombia; 3, efecto de otro país o de un modelo ajeno (rango duplicado); 4, dinámica calibrada; 5, sin efecto medido (intervalo ancho y simétrico). Los choques van en tres clases: exógenos, semiendógenos y propios; solo los exógenos cuentan como fuerza externa. «s. d.» es «sin dato», que no es cero. Las causas de los planes son juicio ordinal: no se suman.
- **Personas y gobiernos.** Los planes se nombran por su periodo y su título. Las filas de 2022-2026 y 2026-2030 son del laboratorio local (decisión D11 de `docs/ARQUITECTURA-MOTOR.md`). (8-dic: Edwin respondió D11 «todo»: todos los gobiernos son públicos, también 2022-2026 y 2026-2030; ya no son solo del laboratorio local. La capa pública llega a todos los gobiernos y sigue la regla de no afirmar un delito sin fallo o informe oficial; cada gobierno se cita por su periodo y no por su nombre; 2022-2026 va con «datos hasta» el último corte de cada serie y 2026-2030 solo con lo observado de 2026; de 2027 en adelante es escenario, con banda y sin valor central; y nada atribuye causalidad: lo observado y la cuña van aparte, y una atribución causal solo sale de un contrafactual con su intervalo y su peldaño. Los escándalos entran solo con fallo o informe oficial. Detalle en `docs/DECISIONES-EDWIN.md`, `docs/motores/M4-territorio.md` y `docs/motores/M5-politica.md`. El texto de arriba y de la sección 1.4 es el del 5-dic y se deja como historia.)
- **Formato.** Todo en UTF-8 sin BOM y con saltos LF; todos los `.json` de `datos/` parsean (sección 7).

## 1. Índice de archivos

### 1.1 Encargos

- `ENCARGO.md`: la pregunta de Edwin, las palancas y mecanismos del motor, la taxonomía de causas, las reglas de evidencia y el formato de las fichas; con el agregado del 5-dic sobre choques de tecnología, terceros e ideas.
- `fuentes/ENCARGO-FUENTES.md`: encargo del barrido de fuentes por módulo (F01-F20) y de los huecos (H1-H8).

### 1.2 Síntesis

- `sintesis/01-por-que-no-funcionaron.md`: matriz de causas por plan, balance interno/externo, 11 patrones que se repiten, la cadena plan → presupuesto → contrato → obra, las fuerzas que exigen, el marco de juego, por qué se saltan las reglas, lo que sí funcionó y el valor de la institucionalidad. Con la sección 2.1 bis (rasero común de la brecha 04).
- `sintesis/03-contrafactuales.md`: línea base por plan, palancas efectivas, 69 contrafactuales de plan y 10 transversales (3 y 5 «efecto»), más 5 propuestos para M7 fuera de los conteos. Versión de máquina: `datos/contrafactuales_pnd.json`.
- `sintesis/04-medidas-y-escenarios.md`: ejes de favorabilidad, gobernabilidad y confianza; los 15 gobiernos en la malla de 18 celdas, con reglas únicas de coalición; 37 medidas en 8 familias con costo, evidencia y factibilidad; 17 hipótesis y 6 decisiones de método. Versión de máquina: `datos/medidas_escenarios.json`.

### 1.3 Brechas (notas que llenaron los huecos de las síntesis)

- `brechas/01-canal-hacia-la-distribucion.md`: incidencia fiscal por instrumento y por decil (CEQ 2010 y 2014), conversión de transferencias a pobreza, pensiones por universo, salario mínimo, caída de la pobreza de 2025, Gini antes de 1992 y Gini de tierras.
- `brechas/02-evidencia-y-costo-de-las-medidas.md`: evidencia colombiana por analogía para las reformas laboral, de salud y agraria; costo fiscal de 12 de las 16 medidas sin costo; hallazgo adverso a la seguridad urbana focalizada.
- `brechas/03-ancla-identificada-del-conflicto.md`: no hay ancla identificada del efecto agregado del conflicto; tres contrafactuales pasan a «techo»; regla para llevar los estudios de planta a la PTF.
- `brechas/04-rasero-comun-de-causas-y-metas.md`: rúbrica de exposición, nexo y signo para la matriz de causas; balance interno/externo según la regla; metas prometidas frente a logradas; línea base de 2022-2026.
- `brechas/05-separacion-de-choques-exogenos.md`: atribución de los choques fuera de 1986-2011, El Niño contado por episodio, cota del choque petrolero de 2014-16, artefacto del rendimiento de la coca y choques del 5-dic.
- `brechas/06-series-del-estado-por-dentro.md`: series de ejecución territorial (2009-2019 y 2023-2025), ejecución nacional del PTE, SGR bienal, rigidez con una definición y estimaciones de fuga.
- `brechas/07-calibracion-de-los-ejes-de-escenario.md`: coaliciones con una sola regla, conteo legislativo con registros abiertos, gobernabilidad sin circularidad, confianza y cumplimiento, aprobación de 2022-2026.
- `brechas/08-canales-fiscales-de-m2.md`: elasticidad del capital público, multiplicadores colombianos, ahorro de bonanzas (FAEP) y estabilidad tributaria (`P.cap.policyVol`).

### 1.4 Fichas de plan (`pnd/`)

- `pnd/1970-las-cuatro-estrategias.md`: 1970-1974, «Las Cuatro Estrategias».
- `pnd/1974-para-cerrar-la-brecha.md`: 1974-1978, «Para Cerrar la Brecha».
- `pnd/1978-plan-de-integracion-nacional.md`: 1978-1982, «Plan de Integración Nacional».
- `pnd/1982-cambio-con-equidad.md`: 1982-1986, «Cambio con Equidad».
- `pnd/1986-plan-de-economia-social.md`: 1986-1990, «Plan de Economía Social».
- `pnd/1990-la-revolucion-pacifica.md`: 1990-1994, «La Revolución Pacífica».
- `pnd/1994-el-salto-social.md`: 1994-1998, «El Salto Social».
- `pnd/1998-cambio-para-construir-la-paz.md`: 1998-2002, «Cambio para Construir la Paz».
- `pnd/2002-hacia-un-estado-comunitario.md`: 2002-2006, «Hacia un Estado Comunitario».
- `pnd/2006-estado-comunitario-desarrollo-para-todos.md`: 2006-2010, «Estado Comunitario: Desarrollo para Todos».
- `pnd/2010-prosperidad-para-todos.md`: 2010-2014, «Prosperidad para Todos».
- `pnd/2014-todos-por-un-nuevo-pais.md`: 2014-2018, «Todos por un Nuevo País».
- `pnd/2018-pacto-por-colombia-pacto-por-la-equidad.md`: 2018-2022, «Pacto por Colombia, Pacto por la Equidad».
- `pnd/2022-colombia-potencia-mundial-de-la-vida.md`: 2022-2026, «Colombia, Potencia Mundial de la Vida» (laboratorio local; 8-dic: público por D11).
- `pnd/2026-gobierno-2026-2030.md`: 2026-2030, plan en preparación con corte al 5-dic-2026 (laboratorio local; prospectivo; 8-dic: público por D11, con lo observado de 2026 y escenario desde 2027).

Cada ficha sigue el formato del encargo: el plan en una página, lo heredado, metas prometidas frente a logradas, la plata, por dentro, fuerzas internas y externas, marco de juego, quién se saltó las reglas, causas jerarquizadas, contrafactuales, indicadores, fuentes y verificación.

### 1.5 Fichas temáticas (`temas/`)

- `temas/T01-marco-de-juego.md`: Constitución, leyes orgánicas, leyes del plan e inexequibilidades.
- `temas/T02-instituciones-y-coordinacion.md`: institucionalidad, coordinación nación-territorio y valor de las instituciones entre países y en red municipal.
- `temas/T03-la-plata-publica.md`: tamaño, composición, rigidez, ejecución y eficiencia del gasto.
- `temas/T04-los-funcionarios.md`: carrera, provisionalidad, contratistas, rotación, politización y gerencia pública.
- `temas/T05-saltarse-las-reglas.md`: informalidad, evasión, contrabando, corrupción e impunidad, con sus motivos.
- `temas/T06-economia-politica-y-gobernabilidad.md`: coaliciones, favorabilidad, gobernabilidad, reformas y cortes.
- `temas/T07-fuerzas-exogenas-y-grupos-de-presion.md`: choques externos en tres clases, terceros, gremios, sindicatos, armados y cortes.
- `temas/T08-comparacion-y-contrafactuales-cuantitativos.md`: comparación con pares, PTF y contrafactuales cuantitativos.
- `temas/T09-confianza-y-cooperacion.md`: confianza interpersonal e institucional, cooperación y su efecto.
- `temas/T10-medidas-que-funcionaron.md`: medidas con evidencia de impacto en Colombia y fuera.
- `temas/T11-riqueza-y-distribucion.md`: pobreza, Gini, pensiones, tierra y elasticidades de pobreza.
- `temas/T12-conflicto-y-economias-ilegales.md`: conflicto, coca, minería ilegal, captura y su costo.
- `temas/T13-del-plan-a-la-obra.md`: la cadena de ejecución del PGN, contratos, obras inconclusas y regalías.
- `temas/T14-descentralizacion-y-territorio.md`: transferencias, capacidad municipal y reglas fiscales territoriales.

### 1.6 Fuentes por módulo y huecos (`fuentes/` y su catálogo en `datos/catalogo/`)

| Nota | Catálogo de máquina | Qué cubre |
| --- | --- | --- |
| `fuentes/F01-economia-crecimiento.md` | `datos/catalogo/F01.json` | empresas, productividad, informalidad, empleo y crecimiento |
| `fuentes/F02-fiscal-y-plata-publica.md` | `datos/catalogo/F02.json` | fisco y plata pública |
| `fuentes/F03-estado-por-dentro.md` | `datos/catalogo/F03.json` | ejecución, funcionarios y control |
| `fuentes/F04-territorio-y-conflicto.md` | `datos/catalogo/F04.json` | municipios, presencia del Estado y conflicto |
| `fuentes/F05-economias-ilegales.md` | `datos/catalogo/F05.json` | coca, minería ilegal, contrabando y narcotráfico |
| `fuentes/F06-tierra-y-campo.md` | `datos/catalogo/F06.json` | propiedad rural, restitución y reforma agraria |
| `fuentes/F07-politica-y-elecciones.md` | `datos/catalogo/F07.json` | elecciones, partidos, Congreso, aprobación y cortes |
| `fuentes/F08-sociedad-civil-y-protesta.md` | `datos/catalogo/F08.json` | protesta, sindicatos, gremios y movimientos |
| `fuentes/F09-medios-y-comunicacion.md` | `datos/catalogo/F09.json` | medios |
| `fuentes/F10-religion-e-iglesias.md` | `datos/catalogo/F10.json` | religión e iglesias |
| `fuentes/F11-opinion-confianza-tendencias.md` | `datos/catalogo/F11.json` | confianza, normas, cultura ciudadana y polarización |
| `fuentes/F12A-alianzas-armadas-y-criminales.md` | `datos/catalogo/F12A.json` | alianzas de armados y criminales |
| `fuentes/F12B-alianzas-politicas-sociales-economicas-religiosas.md` | `datos/catalogo/F12B.json` | pactos entre partidos, gremios, movimientos e iglesias |
| `fuentes/F13-estudios-con-parametros.md` | `datos/catalogo/F13.json` | estudios con parámetros |
| `fuentes/F14-paquetes-de-replicacion.md` | `datos/catalogo/F14.json` | paquetes de replicación con datos de Colombia |
| `fuentes/F15-portales-colombianos.md` | `datos/catalogo/F15.json` | portales colombianos de datos |
| `fuentes/F16-profundidad-historica-1970-1990.md` | `datos/catalogo/F16.json` | fuentes de 1970-1990 |
| `fuentes/F17-tecnologia-y-difusion.md` | `datos/catalogo/F17.json` | choque de tecnología y difusión |
| `fuentes/F18-influencia-de-terceros.md` | `datos/catalogo/F18.json` | influencia de terceros |
| `fuentes/F19-movimientos-e-ideas.md` | `datos/catalogo/F19.json` | movimientos e ideas |
| `fuentes/F20-choques-naturales-sanitarios-migratorios.md` | `datos/catalogo/F20.json` | choques naturales, sanitarios y migratorios |
| `fuentes/H1-hueco.md` | `datos/catalogo/H1.json` | rigidez por componente y evasión de IVA y renta |
| `fuentes/H2-hueco.md` | `datos/catalogo/H2.json` | coaliciones y gabinetes por partido; aprobación después de 2018 |
| `fuentes/H3-hueco.md` | `datos/catalogo/H3.json` | del hecho a la condena (corrupción, delitos electorales, homicidio) |
| `fuentes/H4-hueco.md` | `datos/catalogo/H4.json` | base municipal de M4 (población, luces, actividad, clima) |
| `fuentes/H5-hueco.md` | `datos/catalogo/H5.json` | ayuda de EE. UU. a Colombia, 1970-2026 |
| `fuentes/H6-hueco.md` | `datos/catalogo/H6.json` | combatientes por grupo y pares armado-armado |
| `fuentes/H7-hueco.md` | `datos/catalogo/H7.json` | EMBI de Colombia y tasa de la Reserva Federal |
| `fuentes/H8-hueco.md` | `datos/catalogo/H8.json` | presencia de la Iglesia católica por diócesis |

### 1.7 Datos (`datos/`)

- `datos/wdi_wgi.json` (D1): 67 series del WDI y el WGI para Colombia y 13 pares, 1960-2024, con promedios por gobierno.
- `datos/wdi_wgi.md`: nota de D1 (fuentes, cortes y verificación).
- `datos/pwt_maddison.json` (D2): 54 series de la Penn World Table 11.0 y Maddison 2023, con contabilidad del crecimiento por década y por gobierno.
- `datos/pwt_maddison.md`: nota de D2.
- `datos/colombia_historico.json` (D3): 106 series oficiales de Colombia 1970-2025 (15 agregadas en la integración: Gini de 1970-1978, Gini de tierras, mínimo/mediana, ejecución nacional y territorial, SGR y rigidez).
- `datos/colombia_historico.md`: nota de D3 (anterior a la integración: las series nuevas se documentan en sus campos `fuente` y `notas`).
- `datos/choques_exogenos.json` (D4): 80 series de precios de materias primas, tasas de EE. UU., ONI y episodios ENSO, términos de intercambio, remesas, IED, migración y ayuda de EE. UU.
- `datos/choques_exogenos.md`: nota de D4.
- `datos/politica_gobernabilidad.json` (D5): 41 series de coaliciones, gabinetes, conteo legislativo, aprobación, confianza, corrupción, reformas tributarias, emergencias y leyes del plan (9 agregadas en la integración).
- `datos/politica_gobernabilidad.md`: nota de D5 (anterior a la integración).
- `datos/contrafactuales_pnd.json`: versión de máquina de la síntesis 03 (base por plan, 69 + 10 contrafactuales y 5 propuestos).
- `datos/medidas_escenarios.json`: versión de máquina de la síntesis 04 (ejes, 15 gobiernos, 37 medidas y 17 hipótesis).
- `datos/matriz_choques.json`: 73 celdas choque × motor con canal, forma funcional, parámetros, eventos de calibración y validación, y solidez.
- `datos/choques_historicos.json`: 222 eventos de choque de 1970 a 2026 con tipo, subtipo, magnitud, clase y motores afectados.
- `datos/alianzas_armadas_politicas.json`: 48 registros de alianzas de armados y criminales con actores políticos, económicos o estatales (F12A).
- `datos/alianzas_sociales_politicas.json`: 57 registros de pactos entre partidos, gobierno, gremios, sindicatos, movimientos, iglesias y medios (F12B).
- `datos/alianzas_documentadas.json`: base unida de 80 hechos distintos de alianza o ruptura (1956-2026), que funde los 105 registros anteriores (23 grupos eran el mismo hecho).
- `datos/catalogo_fuentes.json`: catálogo unido de 873 fuentes (872 del barrido y 1 agregada por la integración), con acceso, verificación y parámetros.

### 1.8 Fuera de la fase 1 (referencia)

- `docs/MODELO.md` y `docs/DIAGNOSTICO-MOTOR.md`: el modelo de Steven y por qué no alcanza.
- `docs/ARQUITECTURA-MOTOR.md`: el diseño híbrido (M0-M10), la escalera de evidencia, los patrones reservados y las decisiones D1-D11.
- `docs/FUENTES-MOTOR.md` y `docs/CHOQUES-MOTOR.md`: semáforo de fuentes por módulo y reacción de cada motor a los choques.
- `docs/motores/M0` a `M10`, `datos/motores/M0.json` a `M10.json` y `datos/ecuaciones_motores.json`: ecuaciones por motor, de otro flujo que seguía escribiendo durante esta integración; no se tocaron.

## 2. Confianza de cada parte

| Parte | Confianza | Por qué |
| --- | --- | --- |
| Datos D1, D2, D4 | alta | Verificación adversarial con nueva descarga: D1 reproduce el API celda por celda (anuló 7 errores de la propia fuente), D2 fiel sin correcciones, D4 fiable (1 error de unidad corregido). |
| Datos D3 y D5 | alta en lo original; media en lo agregado | D3: 76 de 80 series anuales recomparadas año por año. D5: re-descargado. Las 24 series agregadas por la integración vienen de las brechas, verificadas por el mismo agente que las calculó. |
| Fichas de plan | media (las 15) | Alta en las cifras oficiales que recalculó el verificador; baja en la jerarquía de causas, que es juicio, y en lo anterior a 1990. Los pesos no comparten escala (alfa ordinal de 0,58 en conflicto y −0,19 en ejecución frente a un rasero común). |
| Fichas temáticas | media (las 14) | Cada una gradúa por dentro: alta en normas, series oficiales y estudios releídos; baja en tamaño de coaliciones antes de 1994, en el costo del conflicto, en la fuga y en todo lo anterior a 1990. |
| Síntesis 01 | media | Lectura transversal de fichas verificadas; las causas son juicio ordinal y el balance interno/externo depende de la regla de tope (externo de 0 a 2 planes). |
| Síntesis 03 y `contrafactuales_pnd.json` | media en la línea base; baja en las magnitudes | Solo 3 de 69 contrafactuales de plan y 5 de 10 transversales son «efecto»; el resto son techos. |
| Síntesis 04 y `medidas_escenarios.json` | media | Clasificación de gobiernos con certeza baja antes de 1994 y sensible a la regla de coalición; 8 candidatas plenas a robustas, ninguna reforma grande con efecto de peldaño 2. |
| Brechas | media | Todas se hicieron con la búsqueda web agotada (URL directas, API y repositorios) y las verificó el mismo agente que las escribió. Alta en lo recalculado con datos abiertos (El Niño por episodio, ejecución del PTE y del CHIP, conteo legislativo, incidencia del CEQ); baja en lo que solo salió de un resumen y en las propuestas (rúbrica de la brecha 04, regla micro de la brecha 03). |
| `matriz_choques.json` y `choques_historicos.json` | media | Solidez declarada por celda; una celda bajó de «alta» a «baja» en la integración (rendimiento de la coca). |
| Alianzas | baja a media | Eventos con fuente; el semáforo de fuentes de M8 estaba en rojo (`docs/FUENTES-MOTOR.md`). |
| Catálogo de fuentes | media | Verificación por muestra de descarga en cada entrada; el estado de cada una está en `verificado`. |

## 3. Qué cambió con la integración de las brechas (5-dic-2026)

- **Conflicto (brecha 03).** CF-1982-4, CF-2002-4 y TX-3 pasan de «efecto», peldaño 2, a «techo», peldaño 5; Cárdenas (2001) pasa de ancla a cota; TX-3 trae un piso micro por plan (0 a 1,7 % del producto). Conteos: 3 «efecto» y 66 «techo» por plan; 5 y 5 transversales.
- **El Niño (brecha 05).** TX-9 por episodio: 2014-18 de 2,3 a 0,9 puntos; 2022-26 de 2,1 a 0,6; 2002-06, 2018-22 y 2026-30 de 0 a 0,5, 0,5 y 0,9. Notas de uso en D4 y en la matriz.
- **Distribución (brechas 01 y 02).** Canal contable del CEQ en los contrafactuales que mueven `transfers`, `vat` o `health`; transferencias → pobreza de 1,3-2,3-2,6 puntos por punto del PIB (sin respaldo para el 5); `minWage` de 2018, 2022 y 2026 con ILOSTAT (0,94, 0,97 y 0,95); Gini de trabajo de 1970-1978; caída de la pobreza de 2025 ≈ 63 % distributiva.
- **Línea base (brecha 04).** 2022-2026: de 0,06 % a 0,55 % de crecimiento anual del PIB por habitante; 2026-2030 sin dato como línea base.
- **Favorabilidad y gobernabilidad (brecha 07).** Reglas únicas R1, R2 y R3 por gobierno en las síntesis 03 y 04 y en D5; G de insumos; conteo legislativo; prior de confianza para M6.
- **Ejecución y rigidez (brecha 06).** Ejecución territorial por nivel de 0,90 / 0,85 / 0,78 (antes 0,876 / 0,72 / 0,556); SGR bienal aparte; series del PTE, del CHIP y del CUIPO en D3; rigidez con la definición del CARF.
- **Medidas (brecha 02).** Costos de 12 de las 16 medidas sin costo; MED-20, MED-24 y MED-28 con evidencia por analogía o parcial; MED-34 «con condiciones»; particiones propuestas de MED-24 y MED-34 sin aplicar.
- **Canales fiscales (brecha 08).** TX-1 con elasticidad 0,07 / 0,09 / 0,12 y conversión a PIB por canal; TX-2 con el ahorro observado de 2003-2006 (FAEP desde 1995); TX-5 y MED-05 con el segundo uso de `P.cap.policyVol`.
- **Choques del 5-dic (brecha 05).** Cinco contrafactuales propuestos para M7 (`propuestos_choques_5dic`); solidez de `tecnologia.ilegal` de «alta» a «baja».
- **Catálogo.** Correcciones en las entradas de Rozo (2018), Cárdenas (2001/2007), Fajardo-Steinhäuser y Miller, Pinto y Vera-Hernández; nueva entrada de Faguet, Sánchez y Villaveces (2020).

## 4. Correcciones pendientes en archivos que la integración no tocó

| Archivo | Dónde | Qué corregir | Origen |
| --- | --- | --- | --- |
| `temas/T11` | P2, P5, P7, P8, P12, P13 y Carencias | La WIID trae 77 observaciones de 1960-1995, no un solo dato; el Gini de tierras sí está verificado (D3); incidencia por decil del CEQ; pensiones por universo; descomposición de 2025; salario mínimo | brecha 01 §1 |
| `temas/T03` | P6.b | 74,2 % y 86 % miden universos distintos (quintil superior ≈ 76 %) | brecha 01 §2.6 |
| `temas/T08` | P4, P8, P9 (O4), A6, verificación 6 y C2 | La regresión es del WP de 2001, no de 2007; O4 pasa a previo descriptivo; ×0,5 y ×2 es convención; A6 pasa a techo; 0,083 / 0,106 / 0,122 son horizontes | brechas 03 §6 y 08 §5 |
| `temas/T12` | P6 y C6 | Pshisva y Suárez: 1,7 (2010), no 0,57; Camacho y Rodríguez: 5,5 (revista), no 8,1; Rozo: fe de erratas de 2026 | brecha 03 §6 |
| `temas/T09` | línea 165 (Bogotá, 1.919 calles) | El texto da −7 % (86 casos, no significativo) y −3 % de delitos violentos, no «5 %» | brecha 02 §7 |
| `temas/T07` | resumen 11, P2.1, P2.4, P8, P11-P12 y fila C6 | El Niño por episodio y «escenario para 2024»; atribución 2000-2014; coca como artefacto; el FAEP existe desde 1995 | brechas 05 §4 y 08 §5 |
| `temas/T06` | P2, P3, P12 y pendiente 5 | Coaliciones R2 (1982, 1998); probabilidades de aprobar, pérdida de coalición y año 4 con el conteo legislativo | brecha 07 §7 |
| `temas/T05` y `temas/T09` | T05-12 y P6.3 | Microdatos de la Encuesta de Cultura Ciudadana; tope del canal moral; el experimento de la DIAN no tiene brazo moral | brecha 07 §7 |
| `temas/T10` | P7 y tabla de mecanismos | Rocha y Soares (2010) como analogía de atención primaria; elasticidad del capital por horizonte | brechas 02 y 08 |
| `pnd/1998` | §7 y §11 | Llenar AUC, ELN, coca, FECODE y protesta; conflicto 4 (3-4) con el nexo de T12 P6; ejecución 3 (3-4) con la advertencia de caja | brecha 04 §4.3 |
| `pnd/1990`, `pnd/1974`, `pnd/2002`, `pnd/2006`, `pnd/2022` | §11 | Coordinación 1990 → 2; ejecución 1974 → «sd»; conflicto 2002 → 3 (+); FAVAR y tasa de política en 2006; conflicto 2022 → 3 | brecha 04 §9 |
| `pnd/2022` y otras fichas | alza del mínimo de 2025 | 9,50 %, no 9,54 % | brecha 01 §3.1 |
| `pnd/2006`, `pnd/2010`, `pnd/2022` | §12 (multiplicador) | Rango de estudios 0,12-1,2 (gasto total) y 0,3-2,5 (inversión) | brecha 08 §5 |
| `fuentes/F05`, `F06`, `F13`, `F14` | líneas citadas por las brechas | Rozo de acceso abierto con erratas; Faguet 2020 sin catalogar (ya en el catálogo JSON); Cárdenas 2001 frente a 2007; umbral de Miller (ya en el catálogo JSON) | brechas 02 y 03 |
| `fuentes/H2`, `fuentes/F07` | aprobación y registros | La aprobación de 2022-2026 deja de ser «dos puntos de LAPOP»; los registros de proyectos están en datos abiertos | brecha 07 §7 |
| `docs/ARQUITECTURA-MOTOR.md` | §2.3 M2 (línea 162), patrones 8, 12, 13 y 14, M5 y Q6 | Cárdenas 2001, no 2007; patrón 8 con la definición del CARF; patrón 12 en cuatro partes; patrón 13 como panel por resultado; ν con datos de 2009-2019; G con insumos | brechas 03, 04, 06 y 07 |
| `docs/motores/M2-nacion.md` | línea 85 y fila `β_V` | «publicado en 2007» es incorrecto; «ancla» pasa a «cota»; regla micro de la brecha 03 | brecha 03 §6 |
| `docs/motores/M3-estado-por-dentro.md` | debilidad 5, θ_cap y ν | El CUIPO sí trae apropiación; la ventana empieza en 2009; θ_cap puede salir nulo; obligaciones del CHIP subreportadas | brecha 06 §7 |
| `docs/motores/M0-banco-de-evidencia.md` | línea 322 | `κ_diseño` ×0,5 y ×2 atribuido a Cárdenas 2007 | brecha 03 §6 |
| `docs/motores/M5` y `M6` | parámetros | Probabilidades de aprobar, año 4 y prior de `mu` | brecha 07 §7 |
| `docs/CHOQUES-MOTOR.md` | 2.1 y 4.1 | Celda tecnología × ilegal; El Niño por episodio | brecha 05 §4 |
| `datos/motores/*.json` | β_V (M2) y CUIPO (M3) | Las mismas correcciones que sus `.md`; no se tocaron porque otro flujo los escribía | brechas 03 y 06 |
| `datos/colombia_historico.md` y `datos/politica_gobernabilidad.md` | listas de series | Agregar las series nuevas (están documentadas en el JSON) | integración |
| `ENCARGO.md` | taxonomía de causas | Propuesta de atributos `subtipo` y `clase` para las causas externas | brecha 05 §3.2 |

## 5. Preguntas abiertas para la fase de modelo

1. **Conflicto sin ancla.** ¿Cómo entra el canal M4 → M2 con una banda que incluye el cero (0 a 1-2 % del producto) y cómo se muestra «sin ancla identificada» en la atribución con Shapley? ¿Se separan el homicidio común y el conflicto armado como variables de M4? (brecha 03; `contrafactuales_pnd.json`, TX-3)
2. **Regla de coalición para F.** ¿R2 (gabinete a 90 días), R3 (techo) o correr la celda en ambos extremos, como propone la brecha 07? Cambia el nivel de 6 gobiernos y deja vacía la única celda con análogo de favorabilidad baja. (síntesis 04 §2.1, §2.5 y §6; D5)
3. **Gobernabilidad en el modo emergente.** ¿Se condiciona H02 por la G de insumos (G1, G4, G5) y se publican G2 y G3 como resultados? (brecha 07 §4)
4. **Probabilidad de aprobar reformas.** El conteo legislativo (52-69 % sin gradiente por favorabilidad) contradice las anclas de 0,80 / 0,55 / 0,30. ¿Con qué se recalibra M5, y cómo se modela el año 4 y la deriva de coalición (−0,15 a +0,09)? (D5 `proyectos_ejecutivo_*`)
5. **Confianza y cumplimiento.** El prior de `M6.mu` (−1,0 logit; 0 a −2,4) es asociación de una ciudad por ola, con signo que se invierte entre ciudades. ¿Basta como intervalo, o se espera un diseño con efecto? (brecha 07 §5)
6. **Canal del capital público.** Canal de capital (elasticidad 0,07-0,12, lento) o de demanda (multiplicador 0,15-2,5, inmediato): la escala de TX-1 y de MED-10, 11 y 36 cambia hasta 20 veces. Falta el acervo de capital público/PIB (supuesto de 0,4-0,7). No usar a la vez el multiplicador condicional a la eficiencia y ejecución × (1 − fuga). (brecha 08 §1)
7. **Ahorro de bonanzas.** ¿Cómo se modela su efecto en el crecimiento si el multiplicador es ≈ 1 en el auge y mayor que 1 en la caída? (brecha 08 §2)
8. **`P.cap.policyVol`.** ¿Se mantiene el coeficiente de 6 en el logit del default, que no tiene fuente? ¿Se calibra el 0,4 con la prueba de equivalencia de Fernández-Villaverde y otros? (brecha 08 §3)
9. **El Niño.** ¿Persistencia (CEPAL: −2 % en tres años) o reversión (FMI: ≈ 0 en dos años)? El episodio de 2026 sigue abierto y debe recontarse al cerrar. (brecha 05 §2)
10. **Distribución.** Los canales al Gini y a la pobreza son contables (techo, sin conducta). ¿Cómo se trata el +17 % real del mínimo de 2026, fuera de toda muestra? ¿Y el signo no identificado del Gini de 1970-1982 (WIID casi plana frente a −20 % de Astorga)? (brecha 01; D3)
11. **Ejecución territorial y capacidad.** Con compromiso/apropiación, el gradiente por grupo de la MDM es plano o negativo: θ_cap puede salir nulo. ¿Se estima con pagos, obligación o la cola baja? ¿El SGR va como parámetro bienal aparte? (brecha 06 §2; D3)
12. **Fuga.** Sigue como rango de sensibilidad (0,02-0,06-0,14) sin tasa colombiana; la Tienda Virtual no permite replicar el método de precios unitarios. (brecha 06 §6)
13. **Patrón reservado 13.** Hay que armar un panel por resultado con la meta del documento del plan; solo hay meta numérica para 5 a 10 de los 14 planes según el resultado. (brecha 04 §7)
14. **Matriz de causas.** Falta la doble codificación ciega de las 140 celdas con auditoría humana (protocolo en la brecha 04 §2.4) antes de usar los pesos en cualquier cálculo.
15. **Catálogo de medidas.** ¿Se parten MED-24 y MED-34? ¿Se publica el orden de Q7 con y sin las asimetrías de peldaño 3 de MED-20, MED-24 y MED-28? Siguen sin costo MED-11, 15, 18 y 30. (síntesis 04 §6)
16. **Choques del 5-dic.** Ningún contrafactual mueve M7 ni M8. ¿Se adoptan MT-1 a MT-5 y la codificación `subtipo` / `clase`? El rendimiento de la coca no sirve como choque hasta que UNODC publique la serie revisada. (brecha 05 §3; `contrafactuales_pnd.json`)
17. **Ejecución antes de 2000.** Solo hay tres anclas (≈ 0,49, 0,48 y 0,548): ¿se fija una senda supuesta o se deja 1970-1999 fuera de TX-1? (brecha 06 §4)
18. **Aprobación de 2022-2026.** Es una banda, no una serie: ¿se valida M5 con ella o la ventana se queda en 2015-2021? (brecha 07 §6)
19. **Zoom de Steven.** La prueba de estrés H09 exige corregir antes la deriva (36 % de default a 40 trimestres sin hacer nada). (síntesis 04, H09)
20. **Sector financiero (D8).** Tres contrafactuales no corren sin él (CF-1970-4, CF-1978-4 y la parte financiera de CF-1998-2). (síntesis 03 §7)

## 6. Series de calibración disponibles

| Para calibrar o validar | Serie (clave) | Archivo | Cobertura |
| --- | --- | --- | --- |
| Crecimiento del PIB | `pib_crec_dane_empalmado`, `pib_crec_dane_bases_publicadas`, `pib_crec_banco_mundial`, `pib_crec_fmi_weo`, `pib_crec_por_gobierno` | D3 `colombia_historico.json` | 1970-2025 |
| PIB por habitante y comparación con pares | `NY.GDP.PCAP.KD`, `NY.GDP.PCAP.KD.ZG`, `gob_NY.GDP.PCAP.KD.ZG_brecha_vs_pares` | D1 `wdi_wgi.json` | 1960-2024 |
| Contabilidad del crecimiento y PTF | `PWT_rtfpna`, `PWT_rkna`, `PWT_hc`, `CONTAB_COL_DECADA_*`, `CONTAB_COL_GOBIERNO_*` | D2 `pwt_maddison.json` | 1950-2023 (PTF desde 1954) |
| Ingreso de largo plazo | `MPD_gdppc_COL_largo`, `MPD_gdppc_rel_EEUU` | D2 | 1800-2022 |
| Inflación | `inflacion_ipc_dic_dic`, `inflacion_por_gobierno` | D3 | 1970-2025 |
| Desempleo e informalidad | `desempleo_nacional_geih_dane`, `informalidad_ilo_nacional`, `informalidad_dane_nacional_geih`, `informalidad_dane_13areas_t5_2001_2014` | D3 | 2001-2026 (OIT desde 2007) |
| Pobreza | `pobreza_monetaria_dane_vigente`, `pobreza_monetaria_dane_mesep`, `pobreza_internacional_830usd_pip`, `pobreza_cepal_nacional` | D3 | 2002-2025 (PIP urbana desde 1980) |
| Gini | `gini_dane_vigente`, `gini_pip_banco_mundial`, `gini_cepal_nacional`; antes de 1980, `gini_wiid_valor_de_trabajo` (calidad baja) | D3 | 1970-2025 |
| Reparto urbano/rural de los 20 grupos de M2 | `razon_ingreso_cabeceras_rural_dane` | D3 | 2012-2025 |
| Salario mínimo | `salario_minimo_mensual_nominal`, `salario_minimo_real_pesos_2025`, `salario_minimo_sobre_mediana_asalariados_ilo`, `gini_ingreso_hora_asalariados_ilo` | D3 | 1984-2026; razón ILOSTAT 2010-2025 |
| Fisco del GNC | `gnc_ingresos_tributarios_pib_compuesta`, `gnc_balance_global_pib_compuesta`, `gnc_deuda_bruta_pib_compuesta`, `gnc_gasto_total_pib_compuesta`, `gnc_intereses_pib_compuesta` | D3 | 1970-2025 |
| Inversión pública (proxy de `infra`) | `inversion_fbkf_gobierno_general_pib_dane_b1975`, `_b1994`, `_b2015` | D3 | 1970-2024 (tres bases que no empalman) |
| Ejecución del PGN (`ejecucion` nacional) | `ejecucion_inversion_pgn_compromiso_apropiacion_pte`, `_obligacion_`, `_pagos_` | D3 | 2000-2018 (2019-2025 en T13 P3) |
| Ejecución territorial (`capacidadTerritorial`, ν) | `ejecucion_inversion_municipal_compromiso_apropiacion_chip`, `_pagos_`, `ejecucion_inversion_territorial_cuipo`, `ejecucion_sgr_perfil_bienal` | D3 | 2009-2019 y 2023-2025 |
| Rigidez | `rigidez_gasto_gnc_carf` (nivel), `rigidez_proxy_pte` (forma) | D3 | 2019-2025; 2000-2025 |
| Tierra | `gini_tierras_colombia`, `gini_tierras_otros_universos` | D3 | 2000-2011; otros universos 1970-2025 |
| Violencia | `homicidios_tasa_100mil_compuesta`, `secuestros_victimas_cnmh`, `desplazamiento_forzado_personas_ruv`, `homicidios_tasa_por_gobierno` | D3 | 1972-2025; 1985-2025 |
| Economía ilegal | `coca_hectareas_historica`, `coca_hectareas_simci_municipal` (rendimiento: no usar el salto de 2022-23) | D3; `matriz_choques.json` | 1994-2024 |
| Comercio y materias primas en las exportaciones | `exportaciones_totales_comtrade_musd`, `cafe_participacion_exportaciones_pct_*`, `petroleo_participacion_exportaciones_pct_comtrade` | D3 | 1970-2024 |
| Precios de materias primas | `CAFE_ARABICA_REAL2000`, `PETROLEO_BRENT_REAL2000`, `CARBON_AUSTRALIA_REAL2000`, `ORO_REAL2000`, `GOB_*` | D4 `choques_exogenos.json` | 1960-2026 |
| Tasas de EE. UU. | `EEUU_FEDFUNDS_PROM`, `EEUU_FEDFUNDS_REAL`, `EEUU_GS10_PROM` | D4 | 1960-2026 |
| Clima | `ENSO_EPISODIOS` (contar por episodio), `ONI_MEDIA_ANUAL`, `ONI_PICO_ANUAL` (no sumar por año), `GOB_MESES_EL_NINO` | D4 | 1960-SON 2026 |
| Términos de intercambio, remesas, IED, migración y ayuda de EE. UU. | `TOT_*`, `REMESAS_*`, `IED_NETA_*`, `VENEZOLANOS_EN_COLOMBIA_*`, `AYUDA_EEUU_*` | D4 | 1970-2025 (venezolanos en Colombia desde 2018) |
| Gobernanza | `CC.EST`, `GE.EST`, `RL.EST`, `RQ.EST`, `VA.EST`, `PV.EST` | D1 | 1996-2024 |
| Coaliciones (F1) | `coalicion_gabinete_senado_inicio` (R2), `coalicion_techo_senado_inicio` (R3), `coalicion_senado_inicio` (regla mixta), `coalicion_freudenreich_camara_inicio`, `coalicion_gabinete_senado_anual_2018_2022` | D5 `politica_gobernabilidad.json` | 1970-2026 |
| Aprobación de reformas (M5) | `proyectos_ejecutivo_tasa_aprobacion`, `reformas_sustantivas_tasa_aprobacion`, `proyectos_ejecutivo_tasa_por_anio_de_gobierno`, `reformas_tributarias_1970_2026`, `emergencias_economicas_declaradas` | D5 | 1970-2026; conteo 2010-2026 |
| Aprobación presidencial (M5) | `ead_aprobacion_presidencial_anual`, `lb_aprobacion_gobierno`, `lapop_aprobacion_trabajo_presidente`, `aprobacion_presidencial_2022_2026_puntos` | D5 | 1993-2021; banda 2022-2026 |
| Confianza (M6) | `lb_confianza_interpersonal`, `lb_confianza_congreso`, `lb_confianza_partidos`, `lb_confianza_gobierno`; prior `M6_mu_prior_brecha07` | D5; `medidas_escenarios.json` | 1996-2024 |
| Corrupción percibida y vivida | `cpi_ti_empalme_indicativo_0_100`, `lapop_victimizacion_corrupcion_7items` | D5 | 1995-2025; 2004-2018 |
| Rotación y leyes del plan | `ministros_hacienda_lista`, `plan_ley_articulos`, `plan_ley_inexequibles_unidad_materia_*` | D5 | 1970-2026 |
| Línea base y palancas por plan | `planes[].base.contexto`, `base.palancas`, `base.metricas` | `contrafactuales_pnd.json` | 15 planes |
| Separación de factores | TX-9 `por_plan` (El Niño por episodio), TX-10 `por_plan.descomposicion_anual_brecha05` | `contrafactuales_pnd.json` | 1970-2026 |
| Parámetros por nivel de los ejes | `ejes.favorabilidad.niveles`, `ejes.gobernabilidad.niveles`, `ejes.confianza` | `medidas_escenarios.json` | — |
| Parámetros de choque por motor | celdas con `parametros`, `eventos_calibracion` y `eventos_validacion` | `matriz_choques.json` | 73 celdas |
| Eventos de choque | lista de eventos con magnitud y clase | `choques_historicos.json` | 222 eventos, 1970-2026 |
| Alianzas (M8) | eventos de alianza con actores, contraprestación y ruptura | `alianzas_documentadas.json` | 80 hechos |

## 7. Comprobaciones de formato (5-dic-2026)

- Los 54 archivos `.json` de `datos/` (14 en la raíz, incluido `ecuaciones_motores.json` del otro flujo; 29 en `catalogo/`; 11 en `motores/`) parsean con `json.loads`.
- Ningún archivo de `investigacion/`, `datos/`, `docs/`, `src/` ni `tools/` tiene CRLF, CR suelto ni BOM (162 archivos revisados al cerrar la integración, este índice incluido). Tampoco hay caracteres de control ni marcas de dirección invisibles en los `.md` de `investigacion/` ni en los `.json` de `datos/`.
- Las ediciones de la integración se hicieron con guiones fuera del repositorio que escriben con `newline=''`; antes de cambiar nada se guardó una copia de `datos/` y `sintesis/` en la carpeta de trabajo de la sesión.
