# Propuestas para Edwin

> 8-dic-2026 · Rama `contrafactuales-pnd` · Borrador para su aprobación · Responde la decisión D10 («que Claude proponga») y aplica las respuestas 5, 6 y 7 y la decisión D8 de `docs/DECISIONES-EDWIN.md`. Tiene tres secciones: la de medidas está llena; las de tecnologías (pregunta 10) y agendas (pregunta 12) las llena la integración con lo que propongan M1 y M7 (llenadas el 8-dic, noche).

## Medidas para comparar (D10)

### 1. En una página

- **Lista corta de 14 para empezar.** 13 del catálogo de 37 y una financiera nueva (el techo de las tasas de interés). Las 13 del catálogo: MED-01, 02, 12, 13, 15, 18, 19, 21, 25, 27, 30, 31 y 36. Doce tienen puesto en al menos uno de los dos órdenes; MED-31 se corre como control de violencia, sin puesto, y la financiera entra a los órdenes cuando M11 pase su bóveda.
- **Seis reformas grandes, siempre en la tabla y sin puesto:** pensional (MED-23), laboral (MED-20), tributaria progresiva (MED-03), salud (MED-24), tierras (MED-28) y descentralización (MED-17). Ninguna tiene un estudio que mida el efecto de la reforma misma. Cada una trae el estudio que haría falta.
- **21 candidatas** (18 del catálogo y 3 financieras). Ninguna tiene puesto hoy: o no tienen estudio de efecto, o su efecto medido no llega a la riqueza ni a la distribución. Se suman por tandas si usted las aprueba; MED-26 (jornada completa) sería la primera en subir, con solo leer su estudio completo.
- **Dos órdenes, uno por objetivo** (respuesta 5): riqueza y distribución, lado a lado, sin pesos entre ellos. En la lista corta quedan 11 medidas con puesto en el orden de riqueza y 6 en el de distribución, más la financiera cuando M11 pase su bóveda. El de distribución es corto porque la evidencia colombiana de distribución es de transferencias, educación y empleo formal; las reformas que más redistribuyen están sin puesto. Es un límite de la evidencia, no un juicio sobre esas reformas.
- **Medidas financieras (M11):** cinco con sustento de peso distinto. El pago digital y el techo de las tasas de interés tienen efecto medido en Colombia (peldaño 2, este último solo de resúmenes que no leí completos); el impuesto a los movimientos financieros tiene un panel de bancos; las otras dos son datos o resúmenes sin efecto medido. Se dice cuál es cuál en la sección 6.
- **Cuatro preguntas para usted** en la sección 10.

### 2. Reglas que se aplicaron

- **D10, «que Claude proponga».** La lista sale de las 37 medidas del catálogo (`datos/medidas_escenarios.json`), de las brechas 02 y 08 y de lo nuevo para M11. Usted la aprueba o la cambia.
- **Respuesta 5, objetivo por objetivo.** Riqueza (PIB por habitante) y distribución (Gini y pobreza) se ordenan por separado, cada una por arrepentimiento máximo, con la regla de robustez de Q7: mejora ese objetivo en al menos 80 % de los casos sin subir la violencia (M4) ni la protesta (M5), y no sube el default de la prueba de estrés más que el error Monte Carlo. La escala del Gini (2,0 o 3,1 puntos) sigue abierta: se publican las dos.
- **Respuesta 6, sin estudio, sin puesto.** Una medida **tiene puesto** en un orden si cumple las tres condiciones siguientes. Si no las cumple, va en la misma tabla, con su intervalo, sin puesto y con el estudio que le daría cifra.
  1. Hay un estudio con efecto medido (peldaño 2 en Colombia, o peldaño 3 en otro país, con el rango duplicado).
  2. Ese efecto llega a PIB por habitante, pobreza o Gini por un canal que un motor ya tiene.
  3. El costo se conoce o se acota. Si no se conoce, entra con costo como intervalo ancho, marcado, y no puede salir «robusta» en la prueba de estrés hasta tener el dato.
- **Respuesta 7, de cero al techo.** Si la contabilidad o la definición fijan el signo, el intervalo de una medida sin puesto va de cero a su techo y no es simétrico (ejemplo: la pensión no contributiva sube el ingreso de quien la recibe). Si no lo fijan, es simétrico y ancho, marcado «sin evidencia».
- **D8, M11.** Se incluyeron medidas financieras solo cuando el repositorio o una fuente que pude abrir da sustento. Las que son pura hipótesis de las fichas no entran (sección 6.3).
- **Un estudio, un rol (D13).** Donde un estudio fija un parámetro, otro episodio lo valida; se marca donde importa (MED-01, MED-18, MED-31 y FIN-02).

### 3. Cómo leer las fichas

- **Peldaño.** 1, dato o contabilidad; 2, efecto medido en Colombia; 3, efecto medido en otro país (rango duplicado); 4, dinámica calibrada; 5, sin efecto medido.
- **Costo fiscal.** Puntos del PIB por año; entre paréntesis, miles de millones de pesos de 2025 (PIB de 2025 preliminar: 1.852.670 mil millones, así que 1 % del PIB son unos 18.500 mil millones). Costo es positivo; «ingreso» es recaudo. Cifras de la brecha 02 y del catálogo, redondeadas.
- **Escenario.** F, favorabilidad: cuánto del Senado respalda al gobierno al posesionarse (alta si es 50 % o más; media entre 35 % y 50 %; baja por debajo de 35 %). G, gobernabilidad: cuánto de lo que se propone se aprueba y se ejecuta (alta, media o baja). C, confianza institucional en dos niveles: baja (2017-2024) y alta (2004-2011). Son 18 celdas.
- **Viable y rinde.** «Viable» es que se adopte (probabilidad media o alta). «Rinde» es que funcione una vez adoptada. Lo que no pasa por el Congreso (gestión, decreto, presupuesto) es viable en casi todas las celdas. Lo que pasa por ley o acto legislativo depende de F en la primera legislatura, y de F y G después.
- **Secuencia.** Fase 0, año 1, sin Congreso. Fase 1, primera legislatura. Fase 2, años 2 y 3, con capacidad instalada. Fase 3, reformas que necesitan ejecución y confianza previas.
- **Celdas sin gobierno análogo.** Lo que el modelo diga de ellas es extrapolación y baja un nivel de calidad (H14).

### 4. La lista corta de 14

| # | ID | Medida | Familia | Orden en que entra | Peldaño | Costo (% del PIB por año) | Viable en (de 18) | Fase |
|---|---|---|---|---|---|---|---|---|
| 1 | MED-01 | Fiscalización personalizada de la DIAN | A | Riqueza (por el recaudo) | 2 | ≈ 0 | 18 | 0 |
| 2 | MED-02 | Factura y nómina electrónicas con cruces | A | Riqueza (por el recaudo) | 3 | ingreso de 0,2 a 1,1 (3.700 a 20.400 mil millones) | 18 | 0 |
| 3 | MED-12 | Contratación competitiva | C | Riqueza | 3 (más autoinforme) | ≈ 0 | 12 | 0 |
| 4 | MED-13 | Auditorías aleatorias | C | Riqueza, como cota | 3 | cota de 0,09 (1.700) | 18 | 0 |
| 5 | MED-15 | Capacidad estatal local | D | Los dos | 2 | sin dato | 18 | 2 |
| 6 | MED-18 | Rebaja de aportes a la nómina | E | Los dos | 2 | sin dato | 4 (6 en la primera legislatura) | 1 |
| 7 | MED-19 | Regla del salario mínimo | E | Los dos, con signos que pueden ser opuestos | 2 (panel) | ≈ 0 | 8 (9 en la primera legislatura) | 3 |
| 8 | MED-21 | Transferencias focalizadas con pago digital | E | Distribución | 2 | de 0,24 a 1,8; central 0,5 (4.400 a 33.300; central 9.300) | 18 | 0 |
| 9 | MED-25 | Primera infancia integral | F | Los dos, a 15-20 años, calidad baja | 2 | de 0,33 a 0,44 (6.100 a 8.200) | 18 | 1 |
| 10 | MED-27 | Educación superior de calidad para estudiantes pobres | F | Los dos | 2 | de 0,06 a 0,08 (1.100 a 1.500) | 18 | 1 |
| 11 | MED-30 | Desminado humanitario | G | Riqueza, local | 2 | sin dato | 18 | 0 |
| 12 | MED-31 | Interdicción en vez de erradicación | G | Ninguno: control de violencia | 2 | 0 (reasignación) | 18 | 0 |
| 13 | MED-36 | Infraestructura estructurada | H | Riqueza | 3 | 0,35 (6.500) | 18 | 2 |
| 14 | FIN-02 (ID provisional) | Techo de las tasas de interés (tasa de usura) | M11 | Los dos, cuando M11 pase su bóveda | 2 (resúmenes) | 0 directo | por clasificar | 0-1 |

**Por qué estas.** Cada una tiene un estudio con efecto medido. Juntas cubren siete de las ocho familias del catálogo (falta la B, reglas fiscales y presupuesto, cuyas medidas no tienen estudio de su efecto sobre riqueza ni distribución) y los motores M2, M3, M4, M6, M7 y M11. Mezclan medidas baratas de gestión (fase 0) con otras que dependen de la ley (MED-18 y MED-19) o de la gobernabilidad (MED-15, 25 y 36). Dan a cada orden al menos una medida cuyo resultado depende de G (MED-15, 25 y 36) y una que depende de C (MED-19). Las que más suenan quedan fuera porque no hay estudio de su efecto (secciones 7 y 8), no por mérito.

**Frente a la propuesta de 23 de la síntesis 04 (§6).** Se mantienen en la lista corta 8 (MED-01, 12, 13, 15, 18, 19, 21 y 27). Las 6 reformas grandes siguen en la tabla, sin puesto. Pasan a candidatas 9 (MED-06, 07, 08, 10, 11, 16, 29, 32 y 33). Entran 5 que no estaban (MED-02, 25, 30, 31 y 36).

**Combinaciones que la lista permite probar** (hipótesis de la síntesis 04): MED-01, MED-02 y MED-21 con la reforma tributaria sin puesto (H07); MED-18 con MED-19 y, sin puesto, MED-20 (H11); MED-36 con MED-12 y MED-13 (H02, H06).

### 5. Las fichas de la lista corta

Cada ficha dice: qué es; motor y palanca; evidencia; costo; objetivo y puesto; escenario y secuencia; qué falta. Las fuentes están en el catálogo (`datos/medidas_escenarios.json`, mismo ID) y en la brecha 02; las nuevas, en la sección 11.

#### 5.1 MED-01 · Fiscalización personalizada de la DIAN

- **Qué es.** A quien debe impuestos ya declarados, la DIAN le escribe por correo electrónico o lo visita, en vez de mandarle una carta. Más deudores pagan.
- **Motor y palanca.** M6 (el pago responde al contacto: «cumplimiento») y M2 (recaudo de deuda en mora). Palanca `enforcement`, reasignada de la carta al correo y a la visita.
- **Evidencia.** Peldaño 2, experimento de campo (Ortega y Scartascini, BID WP-627). La probabilidad de «pagó algo» sube 4,2 puntos con carta, 15,3 con correo y 13,6 con visita, sobre una base de 5 %; solo llegaron 38 % de las cartas y 25 % de las visitas. Ancla de M6: fija el parámetro y no se usa para validar.
- **Costo.** Cerca de cero (costo variable de USD 0 a 8 por intento). Ingreso agregado sin dato causal; los 0,4 % del PIB del plan de choque de la DIAN de 2025 no son un efecto medido.
- **Objetivo y puesto.** Riqueza, por el espacio fiscal que libera; con puesto en el orden de riqueza. Distribución solo si el recaudo se gasta en MED-21 (combinación H07); sin puesto propio en ese orden.
- **Escenario y secuencia.** Viable en las 18 celdas (gestión, sin Congreso); rinde con capacidad y confianza medias. Fase 0, con la actualización del RUT y de los datos de contacto, antes de cualquier reforma de tarifas.
- **Qué falta.** El efecto puede bajar si la visita se universaliza (lo advierten los autores). Solo alcanza la deuda declarada, no la evasión de lo no declarado (IVA de 23,6 % en 2017).

#### 5.2 MED-02 · Factura y nómina electrónicas con cruces

- **Qué es.** Cada venta y cada pago de nómina deja rastro electrónico y la DIAN lo cruza con renta y nómina. Sube la detección de la evasión.
- **Motor y palanca.** M6 (evasión), M2 (recaudo igual a tasa por base por uno menos la evasión) y M1 (la tecnología entra como adopción tipo Bass). Palanca `enforcement`.
- **Evidencia.** Peldaño 3 (otro país, rango duplicado). Perú: ventas declaradas de 5 % a 7,4 % más por la obligación y más de 12 % por la adopción (Bellon y otros, FMI WP/19/231 y WP/22/57). Colombia: las facturas pasaron de 820 millones (2020) a 2.327 millones (2023), pero la DIAN dice que el aumento no se ve en el recaudo de enero de 2024. La proyección del Comité de la Regla Fiscal (CARF) de +0,2 a +1,1 % del PIB no está medida en Colombia.
- **Costo.** Ingreso de 0,2 a 1,1 % del PIB (de 3.700 a 20.400 mil millones): es el techo de la proyección, no un efecto medido. El costo para el Estado es bajo porque los sistemas ya existen.
- **Objetivo y puesto.** Riqueza, por el recaudo; con puesto en el orden de riqueza y rango duplicado. Distribución, solo con MED-21.
- **Escenario y secuencia.** Viable en las 18 (gestión); rinde con capacidad y confianza medias; sin cruce con renta y fiscalización, más facturas no suben el recaudo. Fase 0 (ya en curso): profundizar los cruces con nómina y renta.
- **Qué falta (para subir a peldaño 2).** Una evaluación colombiana: diferencias en diferencias escalonadas por la fecha en que cada grupo de contribuyentes quedó obligado a facturar (Resolución DIAN 000042 de 2020), con las declaraciones de IVA.

#### 5.3 MED-12 · Contratación competitiva

- **Qué es.** Pliegos tipo, menos contratación directa, alertas en SECOP II y un calendario escalonado para que los contratos no se amontonen en enero de los años de elección (Ley de Garantías).
- **Motor y palanca.** M3 (tramo contrato a obra). Mecanismos `fuga` (sobrecostos, como cota) y `ejecucion` (calendario); no hay palanca nueva.
- **Evidencia.** Peldaño 3 en calidad de obra (India e Indonesia: la contratación electrónica no bajó precios, pero mejoró la calidad y redujo atrasos; Lewis-Faupel y otros, AEJ: Policy 8(3)). En Colombia, solo autoinforme: Colombia Compra Eficiente reporta ahorros de 9 % a 10 % sin método ni grupo de control. La contratación directa es 61 % a 82 % de los contratos de SECOP II. Entra con intervalo ancho.
- **Costo.** Cerca de cero.
- **Objetivo y puesto.** Riqueza (menos sobrecosto y mejor obra); con puesto en el orden de riqueza, con intervalo ancho. Sin efecto medido en distribución.
- **Escenario y secuencia.** Decreto; viable en 12 de 18 (favorabilidad alta o media); rinde con gobernabilidad y confianza medias. Fase 0, año 1. Riesgo: desplazamiento a convenios con entidades sin ánimo de lucro (42.132 contratos en 2025).
- **Qué falta.** La fuga no se mide, así que el efecto en riqueza sale como cota.

#### 5.4 MED-13 · Auditorías aleatorias

- **Qué es.** Auditorías al azar con probabilidad alta, resultados publicados por municipio y verificación física de la obra.
- **Motor y palanca.** M3 (monitoreo y detección; `fuga` como rango de sensibilidad) y M5 (la publicación se castiga en las urnas). El efecto se publica como cota: −30 % de la fuga.
- **Evidencia.** Peldaño 3. Indonesia: las auditorías bajaron 8,5 puntos un faltante de 28, cerca de 30 % (Olken 2007, JPE). Brasil: 27 % menos de recursos desviados (Ferraz y Finan 2009). Colombia: la auditoría censal de 2012 halló 148.410 estudiantes inexistentes de 8.167.051 (1,8 %; cerca de USD 110 millones; Fergusson y otros 2023).
- **Costo.** Cota de 0,09 % del PIB (1.700 mil millones): es lo que cuesta toda la Contraloría; el costo marginal de auditar al azar es una fracción no medida. Olken: beneficios netos por encima de 150 % del costo de auditar.
- **Objetivo y puesto.** Riqueza (menos desvío), como cota. Con puesto en el orden de riqueza, marcado «cota».
- **Escenario y secuencia.** Gestión; viable en las 18; rinde si el auditor es independiente y la publicación tiene consecuencia. Fase 0, con publicación por municipio desde el año 1. Riesgos: auditorías politizadas; el «miedo a firmar» no está medido.
- **Qué falta.** Medir la fuga: una auditoría física al azar sobre una muestra de obras (por ejemplo, del Sistema General de Regalías) daría la cifra.

#### 5.5 MED-15 · Capacidad estatal local

- **Qué es.** Llevar a la mediana a los municipios que están abajo en capacidad (más agencias y empleados), con asistencia técnica diferenciada y ejecutor nacional o proyectos tipo para los más débiles. La capacidad de un municipio sube la de sus vecinos.
- **Motor y palanca.** M3 (`capacidadTerritorial`: agencias y empleados municipales bajo la mediana pasan a la mediana; ejecución territorial) y M4 (red de capacidad entre vecinos). En el experimento de Q3 la palanca es la fracción f^AG de M10.
- **Evidencia.** Peldaño 2, cuasiexperimental (Acemoglu, García-Jimeno y Robinson 2015, AER 105(8)). La población fuera de pobreza pasa de 57,1 % a 60,0 % con el efecto parcial lineal y a 68,3 %-70,0 % con la red; servicios públicos de +20,4 a +21,1 puntos; matrícula secundaria de +19,8 a +25,8 puntos. Ancla del banco. Advertencia (brecha 06): por grupo de capacidad, el compromiso sobre apropiación municipal no sube con la capacidad; con esa medida el efecto puede salir nulo.
- **Costo.** Sin dato: no se conoce el costo por agencia.
- **Objetivo y puesto.** Los dos (pobreza, servicios, escolaridad). Con puesto en los dos órdenes; el costo entra como intervalo de cero a un techo, marcado.
- **Escenario y secuencia.** Presupuesto; viable en las 18; rinde solo con gobernabilidad alta (orden público y coordinación nación-territorio). Fase 2, antes de MED-17 y junto con el catastro. Rezago de 5 años (de 3 a 10).
- **Qué falta.** El costo por agencia.

#### 5.6 MED-18 · Rebaja de aportes a la nómina

- **Qué es.** Bajar los aportes de nómina (parafiscales y salud) y pagarlos con impuestos generales, para que contratar formalmente cueste menos.
- **Motor y palanca.** M2, M6 (`chooseInformality`) y M9. Palanca `payrollTax`, en puntos de la tasa de aportes.
- **Evidencia.** Peldaño 2 (Kugler y Kugler 2009, NBER w13855). Por cada punto de la tasa de aportes, el empleo formal cae 0,16 %, 0,27 % o 0,50 % y el salario 0,14 %, 0,17 % o 0,23 %. Con una rebaja de 13,5 puntos, el ancla predice +2,2 %, +3,7 % o +6,8 % de empleo formal en las firmas tratadas. La Ley 1607 de 2012 solo valida: la informalidad de los afectados cayó 4,8 puntos y el empleo de micro y pequeñas empresas subió 4,3 %.
- **Costo.** Sin dato verificado. La rebaja de 2012 se compensó con el CREE (9 % sobre utilidades), derogado en 2016. Para dar escala: los presupuestos de las entidades que perdieron esa renta son SENA 0,34 % e ICBF 0,58 % del PIB en 2025; no son el costo.
- **Objetivo y puesto.** Los dos (empleo formal e informalidad). Con puesto en los dos órdenes; el costo entra como intervalo ancho, marcado.
- **Escenario y secuencia.** Ley; viable con favorabilidad alta y gobernabilidad alta o media (4 de 18); en la primera legislatura basta la favorabilidad alta (6 de 18). Rinde con gobernabilidad y confianza medias: depende de fiscalizar los aportes (UGPP). Fase 1, con la fiscalización de aportes y con MED-19. Pareja de MED-20 (sin puesto), que mueve el mismo costo en sentido contrario.
- **Qué falta.** El costo: el concepto de impacto fiscal de la Ley 1607 y la compensación del CREE.

#### 5.7 MED-19 · Regla del salario mínimo

- **Qué es.** Fijar el salario mínimo con una regla (inflación más productividad) y separar el umbral de acceso a la protección social del piso salarial.
- **Motor y palanca.** M2 y M6. Palanca `minWage`; mecanismo de cumplimiento: +0,117 puntos de informalidad por punto del cociente mínimo sobre mediana (0,257 en baja educación).
- **Evidencia.** Peldaño 2, observacional (panel de hogares). Mondragón-Vélez, Peña y Wills (2010): 20 puntos más en el cociente mínimo sobre mediana suben 2 puntos la informalidad y 6 la transición al cambiar de empleo; el cociente estuvo entre 0,91 y 1,00 en 2022-2025 (ILOSTAT). Arango y Pachón (2004): el mínimo sube el ingreso de los hogares por encima del percentil 20-25 y es nulo o negativo debajo. Maloney y Núñez (2004): elasticidad del empleo de 0,15 (de 0,03 a 0,33). La lectura está en disputa (T05 P3) y el efecto de 2026 queda fuera de muestra.
- **Costo.** Cerca de cero directo. Las pensiones mínimas atadas al salario mínimo mueven el gasto pensional (sin dato).
- **Objetivo y puesto.** Los dos, con signos que pueden ser opuestos: más informalidad abajo y más ingreso arriba. Es la medida que justifica tener dos órdenes. Con puesto en los dos, con rango ancho.
- **Escenario y secuencia.** Decreto; viable en 8 de 18 celdas (9 en la primera legislatura). Con confianza baja solo es viable con favorabilidad alta y gobernabilidad alta o media, porque su costo es visible para la mayoría. La separación del umbral necesita ley. Fase 3, con MED-18 y MED-21 para compensar a los hogares.
- **Qué falta.** Releer con la serie de 2023-2026 cuando tenga trimestres suficientes.

#### 5.8 MED-21 · Transferencias focalizadas con pago digital

- **Qué es.** Giro de plata a hogares pobres identificados en el registro social (Sisbén IV), por cuenta o billetera digital, con o sin condiciones.
- **Motor y palanca.** M2 (palanca `transfers`, % del PIB; pobreza de 2,5 puntos por punto del PIB, con cota de 15,6 con focalización perfecta) y M7 (asistencia escolar).
- **Evidencia.** Peldaño 2, cuasiexperimental. Familias en Acción (Attanasio y otros 2005 y 2021): asistencia de 12 a 17 años +10,1 puntos en lo rural y +5,2 en lo urbano; consumo +19,5 % y +9,3 %; a más de diez años, deserción de la media −5,8 puntos. Ingreso Solidario (Smith, IPA 2022; BID TN-2162): probabilidad de reportar ingresos de +5,5 a +5,9 puntos; abrir una cuenta, +14 puntos; sin efecto en el empleo. Contabilidad (CEQ): −2,3 puntos de pobreza por 0,87 % del PIB en 2020; en 2014 cerca de 48 % de lo transferido llegó a hogares por encima de la línea de USD 4 al día. Respalda el 2,5 del modelo; nada respalda un 5.
- **Costo.** De 0,24 a 1,8 % del PIB, central 0,5 (de 4.400 a 33.300 mil millones; central 9.300). Familias en Acción, 0,24 %; Ingreso Solidario, 0,56 % en un año; cerrar la brecha de pobreza con focalización perfecta, 1,8 %.
- **Objetivo y puesto.** Distribución (principal): con puesto en ese orden. Riqueza: solo consumo, sin efecto agregado medido; sin puesto en ese orden.
- **Escenario y secuencia.** Presupuesto; viable en las 18; rinde igual con gobernabilidad y confianza bajas (ejecutor único, lista previa y pago directo). Fase 0, año 1; la escala depende de la fuente (MED-01 a MED-04). Su costo es permanente: la prueba de estrés (H09) pide una fuente.
- **Variante financiera.** FIN-01, con y sin cuenta digital (sección 6.1).
- **Qué falta.** Nada para la cifra de distribución; para riqueza, un estudio de consumo e inversión de los hogares receptores.

#### 5.9 MED-25 · Primera infancia integral

- **Qué es.** Atención integral a niños pequeños (nutrición, cuidado, estimulación), con una transición de calidad al preescolar.
- **Motor y palanca.** M2 y M7. Palanca `education` (primera infancia) que pasa al capital humano con rezago.
- **Evidencia.** Peldaño 2 (Uniandes-ICBF 2017, De Cero a Siempre): +0,25 desviaciones estándar en lenguaje receptivo en 2013 (cerca de una para los tratados); sin efecto significativo en 2016. Los autores conjeturan, sin datos, que el preescolar siguiente, de baja calidad, borró el efecto. El paso hacia el ingreso es dinámica del modelo (peldaño 4), así que el resultado final tiene calidad baja.
- **Costo.** De 0,33 a 0,44 % del PIB (de 6.100 a 8.200 mil millones): es el gasto del programa existente (línea de primera infancia del ICBF), no el costo adicional de una transición de calidad.
- **Objetivo y puesto.** Los dos, a 15-20 años y con calidad baja. Con puesto en los dos órdenes, marcado.
- **Escenario y secuencia.** Presupuesto; viable en las 18; rinde solo con gobernabilidad alta (calidad de la oferta y eslabón siguiente). Fase 1, con la jornada completa (MED-26) como eslabón siguiente.
- **Qué falta.** El costo adicional y una medición del eslabón siguiente.

#### 5.10 MED-27 · Educación superior de calidad para estudiantes pobres

- **Qué es.** Crédito condonable o beca condicionada a graduarse para jóvenes pobres con buen puntaje que entran a universidades de alta calidad (como Ser Pilo Paga). La gratuidad en universidades públicas queda aparte: no tiene evaluación.
- **Motor y palanca.** M2 y M7. Palanca `education` (superior), que pasa al capital humano y a la movilidad.
- **Evidencia.** Peldaño 2 (Londoño-Vélez, Rodríguez, Sánchez y Álvarez-Arango; NBER WP 31737; JPE 134(7), 2026). Acceso a una universidad de alta calidad, +36,3 puntos (101 %); título a siete años, +6,2 puntos; ingreso formal de +USD 55,55 a +USD 59,77 al mes a siete años, cerca de un tercio de la media de control; +18 puntos logarítmicos de ingreso a nueve años; sin pérdidas para los no elegibles. Es la única medida de la lista con efecto medido sobre el ingreso.
- **Costo.** De 0,06 a 0,08 % del PIB (de 1.100 a 1.500 mil millones): COP 58,1 a 76,1 millones por beneficiario y unos 10.000 beneficiarios por cohorte, en estado estable.
- **Objetivo y puesto.** Los dos. Con puesto en los dos órdenes.
- **Escenario y secuencia.** Presupuesto; viable en las 18; rinde con gobernabilidad media (hay que tener cupos de calidad). Fase 1 o 2; rezago de 6 años (de 4 a 7). Riesgos: costo por estudiante; captura por universidades privadas; el programa terminó en 2018 y la causa no está establecida en las fuentes.

#### 5.11 MED-30 · Desminado humanitario

- **Qué es.** Despejar por completo de minas las zonas del posconflicto.
- **Motor y palanca.** M4 y M2 (capital y productividad local). Sin palanca de `src/config.js`.
- **Evidencia.** Peldaño 2 (Prem, Purroy y Vargas 2022, TSE WP 22-1305). Tras cada evento de despeje, la luminosidad nocturna sube 12,4 % y la población 2,7 %; la probabilidad de desempeño satisfactorio en las pruebas sube de 6,7 a 8,1 puntos; el crecimiento local es de unos 0,7 puntos por año en 2013-2019 (5,1 % acumulado). Beneficio de USD 7 por dólar, cálculo aproximado de los autores. El desminado durante operaciones no tiene efecto o es negativo. El efecto es local, no nacional.
- **Costo.** Sin dato. La línea de Presidencia (de 0,0001 % a 0,0004 % del PIB) no sirve: la operación está en otras entidades y en cooperación. El costo por metro cuadrado de los autores (COP 66.700) no está verificado.
- **Objetivo y puesto.** Riqueza, local; con puesto en el orden de riqueza, con escala nacional pequeña. Distribución: no medida.
- **Escenario y secuencia.** Gestión; viable en las 18; rinde igual con gobernabilidad y confianza bajas, pero solo donde no hay conflicto activo. Fase 0.
- **Qué falta.** El costo agregado: es el dato más barato de conseguir de toda la lista.

#### 5.12 MED-31 · Interdicción en vez de erradicación

- **Qué es.** Gastar más en destruir laboratorios e interceptar cargamentos y menos en erradicación forzosa y aspersión.
- **Motor y palanca.** M4 (submódulo de coca). Palanca `security`, que es la asignación del gasto.
- **Evidencia.** Peldaño 2 (Mejía y Restrepo 2016, JEBO; modelo calibrado, y aspersión cuasiexperimental). Un 1 % más de gasto en interdicción baja 0,296 % la cocaína que llega al consumidor, frente a 0,007 % en erradicación; el costo por kilo es de USD 175.000 frente a USD 940.000; reasignar daría una ganancia de eficiencia de 14,4 % (11,6 ± 8,6). La aspersión reduce de 0,02 a 0,065 hectáreas de coca por hectárea asperjada. Es el ancla del submódulo de coca.
- **Costo.** Cero (reasignación del gasto en seguridad).
- **Objetivo y puesto.** Ninguno por ahora. Su efecto sobre el PIB pasa por la renta de la coca y por la elasticidad de la productividad a los homicidios, que es peldaño 5 (el estudio que la fijaba es una asociación; brecha 03). Se corre como control de violencia y de rentas armadas, que es la condición de Q7; sin puesto en los dos órdenes hasta que el paso violencia a PIB tenga ancla.
- **Escenario y secuencia.** Gestión; viable en las 18; rinde con gobernabilidad media y depende del apoyo de EE. UU. (canal semiendógeno). Fase 0.
- **Qué falta.** El ancla identificada del efecto del conflicto en el PIB.

#### 5.13 MED-36 · Infraestructura estructurada

- **Qué es.** Vías, energía y vías terciarias con proyectos estructurados y con ejecución medida. El capital público que sirve es lo invertido, por lo ejecutado, por uno menos lo desviado.
- **Motor y palanca.** M2 y M3. Palanca `infra`; mecanismos `ejecucion` y `fuga` (rango).
- **Evidencia.** Peldaño 3. Elasticidad del producto al capital público de 0,07, 0,09 o 0,12 (Bom y Ligthart 2014; Calderón, Moral-Benito y Servén 2015, que incluye a Colombia en un panel de 88 países, dan de 0,07 a 0,10), multiplicada por la ejecución observada (de 0,56 a 0,89). Las 4G llevaban 93,32 % de avance y COP 67,23 billones de inversión a diciembre de 2025 (autoinforme de la ANI). Rango duplicado.
- **Costo.** 0,35 % del PIB (6.500 mil millones): las 4G suman cerca de 3,6 % del PIB de 2025 en unos diez años; la mayor parte con financiación privada y vigencias futuras.
- **Objetivo y puesto.** Riqueza. Con puesto en el orden de riqueza, con rango duplicado. Muestra cuánto pesa la gobernabilidad: sin ejecución, el efecto casi desaparece.
- **Escenario y secuencia.** Presupuesto; viable en las 18; rinde solo con gobernabilidad alta. Fase 2, con MED-11 y MED-12. Rezago de 7 años (de 5 a 10). Riesgos: renegociaciones (280 % del costo inicial en 25 concesiones); predios; obras inconclusas (1.795 proyectos por COP 21,1 billones a enero de 2024).
- **Qué falta (para subir a peldaño 2).** Una elasticidad con datos colombianos (por ejemplo, un panel departamental de inversión en vías con el Mapa de Inversiones del DNP).

#### 5.14 FIN-02 · Techo de las tasas de interés (tasa de usura)

La ficha está en la sección 6.1.

### 6. Medidas financieras (M11)

M11 todavía no tiene documento propio. Estas medidas se proponen con IDs provisionales (`FIN-0x`) y nombres de palanca provisionales; los fija la integración con el documento de M11.

#### 6.1 Las que tienen sustento

**FIN-01 · Pago digital con cada transferencia (variante de MED-21)**
- **Qué es.** Que toda transferencia a hogares pobres llegue a una cuenta o billetera, en vez de en efectivo o giro. Se corre como variante de MED-21, con y sin cuenta.
- **Motor y palanca.** M11 (acceso a cuenta) y M3 (la cadena de pago es más corta). Palanca provisional `cuentaDigital`.
- **Evidencia.** Peldaño 2 en el acceso: ser elegible a Ingreso Solidario subió 14 puntos (50 %) la probabilidad de abrir una cuenta (regresión discontinua con 3.563 hogares; Smith, IPA 2022), sin efecto en el empleo. La cuenta de dinero móvil pasó de 4,7 % (2017) a 21,8 % (2021) y 39,2 % (2024) (F17). Peldaño 5 en lo demás: no hay estimación de cuánto baja la fuga, ni evaluación del efecto en ahorro o crédito (no encontré el estudio de la estrategia de bancarización de Familias en Acción).
- **Costo.** Sin costo propio; va dentro de MED-21.
- **Puesto.** No tiene fila propia en los órdenes: es una variante de MED-21. Con puesto solo el efecto sobre el acceso, sin cifra en riqueza ni distribución.
- **Escenario y secuencia.** Presupuesto; viable en las 18. Fase 0, con MED-21.

**FIN-02 · Techo de las tasas de interés (tasa de usura)** (lista corta)
- **Qué es.** Mover el techo de las tasas de interés, que hoy es 1,5 veces el interés bancario corriente. Se corre en los dos sentidos (subirlo y bajarlo), porque la evidencia colombiana es del efecto de moverlo.
- **Motor y palanca.** M11 (crédito formal por segmento), M2 (inversión y consumo) y M6 (crédito informal). Palanca provisional `techoTasa`: el múltiplo del interés bancario corriente, por tipo de crédito.
- **Evidencia.** Peldaño 2, de resúmenes (no leí los textos completos).
  - Liberalización del techo del microcrédito a comienzos de 2007, como experimento natural: Cubillos-Rocha y otros (Banco de la República, Borradores de Economía 1060, 2018) y Capera Romero (Tinbergen Institute, TI 2021-055), que según el resumen halla más excedente del consumidor, más crédito a prestatarios más riesgosos y más sucursales en zonas desatendidas.
  - Cambios de metodología de 2023 y 2024: Cadena, Forero, Becerra y Muñoz (Fedesarrollo, 2025). Las tasas bajaron unos 5 puntos en crédito de consumo y comercial; cada punto menos de tasa de usura se asocia con una cartera de consumo entre 1,9 % y 3,5 % menor; entre septiembre de 2023 y noviembre de 2024 la contracción fue de 9 % (cerca de COP 18 billones) y el crédito formal bajó entre 1,23 y 2,22 millones de operaciones; en el mercado informal las tasas pueden ser hasta nueve veces las formales. El mismo resumen dice que los cambios mejoraron la diferenciación por riesgo y el acceso a algún crédito productivo.
  - Roles (D13): el episodio de 2007 fija el parámetro; el de 2023-2024 lo valida.
  - Límite: es un informe de un centro de estudios, sin revisión de pares; mide crédito, no PIB ni pobreza.
- **Costo.** Cero directo; el efecto fiscal indirecto no tiene dato.
- **Objetivo y puesto.** Los dos: riqueza (crédito productivo e inversión) y distribución (acceso de los hogares al crédito formal frente al informal). **Sin puesto hasta que M11 pase su bóveda** y conecte crédito formal con inversión (M2) y con pobreza; mientras tanto se muestra su efecto sobre el crédito.
- **Escenario y secuencia.** Por clasificar: si el cambio es de metodología del cálculo, no pasa por el Congreso; si es del múltiplo de 1,5, es ley. Fase 0 o 1.
- **Qué falta.** Leer los tres estudios completos y estimar la elasticidad de la inversión al crédito formal, que es el eslabón que cierra la cadena.

#### 6.2 Las que tienen sustento débil (candidatas, sin puesto)

**FIN-03 · Reducir o eliminar el gravamen a los movimientos financieros (4 por mil)**
- **Qué es.** Bajar la tarifa o eliminar el impuesto que se paga por cada movimiento de plata en el sistema financiero.
- **Motor y palanca.** M11 (márgenes de intermediación) y M2 (recaudo). Palanca provisional `tarifaGMF`.
- **Evidencia.** Peldaño 2, panel de bancos: Lozano-Espitia, Vargas-Herrera y Rodríguez-Niño (Banco de la República, *Ensayos sobre Política Económica* 35(83), 2017), con datos mensuales de 13 bancos de 1996 a 2014: eliminar el impuesto bajaría los márgenes unos 60 puntos básicos (de cerca de 7,7 % a cerca de 7,1 %), sin diferencia clara por tamaño de banco. No encontré un estudio causal del efecto en la bancarización o en la formalidad.
- **Costo.** Ingreso que se pierde: del orden de 0,8 a 0,9 % del PIB (15.000 a 16.700 mil millones). La cifra sale de prensa (más de COP 14 billones en 2023; COP 11,95 billones entre enero y octubre de 2024), sin segunda fuente; el dato exacto lo da la DIAN.
- **Puesto.** Sin puesto: el efecto medido es sobre márgenes, y el paso del margen a la inversión no está medido.
- **Estudio que le daría cifra.** La serie oficial del recaudo y la elasticidad crédito-margen de M11.
- **Escenario y secuencia.** Ley; la viabilidad se calcula con la regla de la síntesis 04 (§3.2). Fase 1. Necesita una fuente de reemplazo (ingreso perdido de cerca de 0,9 % del PIB).

**FIN-04 · Seguro de depósitos y resolución bancaria con capitalización oportuna (tipo Fogafín)**
- **Qué es.** Una regla para las crisis: cuándo y cómo el Estado capitaliza o liquida bancos que se hunden, y quién paga.
- **Motor y palanca.** M11 y M9 (prueba de estrés). Palanca provisional `reglaResolucion`.
- **Evidencia.** Datos (peldaño 1) y ningún efecto medido. La cartera vencida pasó de 8 % (diciembre de 1997) a 16,1 % (noviembre de 1999), y la de vivienda de 6 % a 19,8 % (enero de 2000); el PIB cayó 4,2 % en 1999 (León Hoyos 2021, *Journal of Financial Crises* 3(3)). Fogafín prestó a los accionistas para capitalizar (Resolución 006 de 1999). La ficha del plan de 1998 trae que el saneamiento de la banca pública costó $5,7 billones frente a $3,6 estimados, y no reparte cuánto fue presión y cuánto decisión de política. La variación del crédito fue de −2,0 % en 1999 y −7,6 % en 2000. El libro de Fogafín y la Universidad Externado (2009) tiene un capítulo del costo fiscal; no lo leí, y no hay una cifra del costo como porcentaje del PIB en lo que revisé.
- **Costo.** Sin cifra comparable.
- **Puesto.** Sin puesto: no hay contrafactual medido.
- **Estudio que le daría cifra.** Leer el capítulo del costo fiscal del libro de Fogafín; armar un panel de balances de bancos de 1990 a 2002 y comparar las entidades que recibieron la capitalización a tiempo con las que la recibieron tarde.
- **Escenario y secuencia.** Reglas existentes: se trata como prueba de estrés de M9 y como bóveda de M11 (la crisis de 1999), no como medida de escenario.

**FIN-05 · Memoria del buró de crédito (hábeas data financiero)**
- **Qué es.** Cuánto tiempo siguen visibles los reportes negativos de un deudor (Ley 1266 de 2008) y cuándo se borran (Ley 2157 de 2021, «borrón y cuenta nueva»).
- **Motor y palanca.** M11 y M2. Palanca provisional `memoriaBuro`, en años.
- **Evidencia.** Débil. El Seminario 490 del Banco de la República estudia el efecto de acortar la memoria del buró; según el resumen del buscador (no leí el documento), la morosidad dura más, las empresas esperan para cambiar de banco, y los bancos suben la tasa y piden menos garantías. DataCrédito Experian corrigió cerca de 2,5 millones de obligaciones con registros negativos después de la Ley 2157 (prensa). No hay evaluación de la Ley 2157.
- **Costo.** Cero directo.
- **Puesto.** Sin puesto: el signo cambia según a quién se mire (deudores con reporte frente a deudores que pagan).
- **Estudio que le daría cifra.** Leer el Seminario 490 completo y evaluar la Ley 2157 con diferencias en diferencias del acceso al crédito entre deudores con registros viejos y con registros recientes, en la central de riesgo.
- **Escenario y secuencia.** Ley; la viabilidad se calcula con la regla de la síntesis 04 (§3.2). Fase 1.

#### 6.3 Las que se miraron y no entran

- **Sistema de valor constante (UPAC) y vivienda** (CF-1970-4): solo «techo»; el efecto sobre el crecimiento va de 0 a −1,6 puntos por año, y el extremo alto no está verificado. Sin estudio de efecto; los subsidios de vivienda llegan en 12 % a 30 % al grupo de menos de USD 4 al día (CEQ).
- **Exclusión del crédito privado por el déficit** (CF-1978-4): la elasticidad es un supuesto sin fuente.
- **Flotación cambiaria antes de 1999** (CF-1998-2): ya está vigente; sirve como prueba histórica de M11, no como medida hacia adelante.

### 7. Las seis reformas grandes: en la tabla, sin puesto

Ninguna tiene un estudio que mida el efecto de la reforma misma, así que no se ordenan. Se corren desde el primer día, con su costo y su intervalo, para que se vea qué dice el modelo y qué no. El intervalo es simétrico y ancho, salvo donde se indica.

#### 7.1 MED-03 · Reforma tributaria progresiva de la renta de las personas

- **Qué es.** Dividendos y rentas de capital gravados como renta ordinaria, menos rentas exentas e impuesto al patrimonio. Sube la tarifa efectiva en la cima.
- **Motor y palanca.** M2 (palanca nueva de renta de personas por decil; `P.targetRevenue` de +0,5 a +1,25 % del PIB) y M6 (elusión y evasión).
- **Evidencia.** Peldaño 5 para crecimiento e inversión; contabilidad (peldaño 1) para el recaudo estático. En 2010 el 1 % más rico recibía 20,4 % del ingreso y pagaba una tarifa efectiva de renta de 7 % a 8 % (Alvaredo y Londoño-Vélez 2013). Con datos administrativos, dos quintos del 0,01 % más rico evadían el impuesto al patrimonio y ocultaban un tercio de su riqueza en el exterior; más fiscalización subió cumplimiento, recaudo y progresividad (Londoño-Vélez y Ávila-Mahecha 2021, *AER: Insights*, cuasiexperimental; solo resumen). El CARF (abril de 2026, p. 23) observa que con tres reformas tributarias en 2019-2025 el recaudo siguió su tendencia previa, sin escalones.
- **Costo.** Ingreso de 1,25 % del PIB (23.200 mil millones) en la meta de la Ley 2277, que es un techo estático: el recaudo retenido lleva un sesgo a la baja, sin magnitud.
- **Objetivo.** Distribución (hoy el sistema fiscal baja el Gini de 1 a 3 puntos, frente a 10 en la mediana de la OCDE); riqueza con intervalo ancho (inversión, por la inestabilidad de las reglas).
- **Estudio que haría falta.** (1) Leer completo a Londoño-Vélez y Ávila-Mahecha y sacar la magnitud de la fiscalización sobre el recaudo. (2) Diferencias en diferencias con las declaraciones de renta de personas naturales por tramo de ingreso, con el cambio de tarifas de la reforma de 2022 frente a 2016-2019, para medir cuánta base se pierde por elusión. (3) Microsimulación de la incidencia por decil con la encuesta de hogares y los microdatos de renta.
- **Escenario y secuencia.** Ley, con perdedores concentrados (la cima y sus gremios); viable con favorabilidad alta y gobernabilidad alta o media (4 de 18; 6 en la primera legislatura); rinde con confianza alta, porque con confianza baja hay más elusión. Fase 1, después de MED-01 y MED-02, con un destino visible del recaudo (MED-21) y con el compromiso de estabilidad de MED-05 (H07, H16).

#### 7.2 MED-23 · Reforma pensional contributiva

- **Qué es.** Cambia los pilares (solidario, semicontributivo y contributivo), el umbral y los parámetros del régimen de prima media. Reparte de otro modo el subsidio pensional.
- **Motor y palanca.** M2 y M3. Palanca `transfers` (pilar solidario); mecanismos de rigidez (pensiones de 2,6 % a 4,2 % del PIB del Gobierno central en 2019-2026), distribución por decil y ahorro.
- **Evidencia.** Peldaño 5 para el efecto; peldaño 1 para el costo. Los quintiles 4 y 5 reciben 74,2 % de los subsidios pensionales (DNP, datos de 2015, vía Farné) y hasta 86 % según la Comisión del Gasto (vía prensa); miden universos distintos. Con la incidencia por decil del CEQ, el quintil superior recibe cerca de 76 % del flujo, y los deciles 1 y 2, cerca de 0,3 %; el efecto de las pensiones sobre el Gini tiene signo no identificado (±0,5). Según la prensa, la Ley 2381 de 2024 entra en vigor el 1-abr-2027 tras la revisión de la Corte.
- **Costo.** De 0,2 a 0,8 % del PIB, central 0,4 (de 3.700 a 14.800 mil millones; central 7.400): CARF, 0,2 en abril de 2026 (solo el semicontributivo), 0,4 de promedio en 2027-2036 (septiembre de 2025) y 0,8 sumando los tres pilares (abril de 2025). El valor presente del contributivo y el semicontributivo ronda 100 % del PIB a 2100.
- **Objetivo.** Distribución (a quién llega el subsidio) y sostenibilidad de largo plazo. Riqueza: sin efecto medido.
- **Estudio que haría falta.** (1) Incidencia por decil con la historia de cotizaciones (PILA) y los registros de pensionados, para fijar el signo sobre el Gini. (2) Efecto de las alzas de cotización pensional de reformas anteriores (la Ley 797 de 2003 subió 2 puntos la cotización) sobre cotización e informalidad, con encuesta de hogares y PILA.
- **Escenario y secuencia.** Ley; viable en 3 de 18 (favorabilidad alta con gobernabilidad alta, o con gobernabilidad media y confianza alta; 6 en la primera legislatura); rinde con confianza alta, porque la gente cotiza si cree que el sistema cumplirá. Fase 1 si la favorabilidad es alta; si no, fase 3.

#### 7.3 MED-20 · Reforma laboral de protección

- **Qué es.** Más protección y menos precariedad para los formales (recargos, contratos y estabilidad; tipo Ley 2466 de 2025). Está en disputa: puede también subir el costo laboral en el margen y bajar el empleo formal.
- **Motor y palanca.** M2 y M6. Palanca `payrollTax`: costo no salarial efectivo más Δ (las fichas no traen esa cifra).
- **Evidencia.** Peldaño 3, por analogía y con signo declarado (brecha 02). Las reformas colombianas medidas bajaron el costo de despedir. Ley 50 de 1990 (Kugler 2004): la salida del empleo subió 6,17 % y la salida del desempleo 5,75 %, cerca de 10 % de la baja del desempleo de 1988-1992. Ley 789 de 2002: sin efecto (Gaviria 2004) frente a +6 % en la probabilidad de hallar empleo formal (Núñez 2005). La inversión del signo es un supuesto: si el costo esperado de despedir sube de 1 a 3 puntos del salario mensual, la probabilidad de hallar empleo formal baja entre 0 y 6 %. El CARF (abril de 2026, p. 20) dice que el mayor precio relativo del trabajo formal «indicaría aumentos de la NAIRU». La Ley 2466 no tiene evaluación.
- **Costo.** De 0,2 a 0,3 % del PIB (de 3.700 a 5.600 mil millones): efectos directos sobre las erogaciones del Gobierno central según el CARF (0,2 en 2026; 0,3 en 2027). Los efectos indirectos no están cuantificados.
- **Objetivo.** Los dos (formalidad e ingreso de los formales). Intervalo asimétrico con signo negativo, marcado peldaño 3.
- **Estudio que haría falta.** Evaluar la Ley 2466 con la encuesta de hogares y la PILA de 2025-2027: diferencias en diferencias entre sectores y firmas con más y con menos horas nocturnas y dominicales. Y leer completos a Kugler (1999) y a Núñez (2005), que hoy solo se conocen por resumen.
- **Escenario y secuencia.** Ley; viable en 4 de 18 (6 en la primera legislatura); rinde con gobernabilidad media y confianza baja. Fase 3, a probar con MED-18, que mueve el mismo costo en sentido contrario (H11).

#### 7.4 MED-24 · Reforma a la salud (partida en MED-24a y MED-24b: respuesta 3 de Edwin, 9-dic)

- **Qué es.** Dos piezas: (a) más atención primaria y prevención; (b) cambiar quién administra el riesgo y los pagos.
- **Motor y palanca.** M2 y M3. Palanca `health` (% del PIB); mecanismos de capacidad territorial, rigidez (el aseguramiento en salud pesa $46,5 billones del Presupuesto de 2026) y ejecución territorial.
- **Evidencia.** (a) Peldaño 3: Brasil (Rocha y Soares 2010; el programa de salud de la familia bajó la mortalidad, sobre todo la de menores; resumen). Peldaño 2 solo para el aseguramiento subsidiado actual (Miller, Pinto y Vera-Hernández 2013, regresión discontinua sobre el puntaje del Sisbén): +0,29 en la probabilidad anual de al menos una visita preventiva (+75 % sobre 0,39), +1,50 controles de crecimiento al año, gasto hospitalario de bolsillo −58.870 COP; sin efecto en el peso al nacer. Evalúa el sistema que la reforma cambia, no la reforma. (b) Sin evidencia (peldaño 5).
- **Costo.** De 0 a 0,7 % del PIB, central 0,6 (de 0 a 13.000 mil millones; central 11.100): según el CARF (septiembre de 2025), 0,6 más que el esquema vigente y 0,7 más que el escenario oficial. El aval fiscal del Ministerio de Hacienda da un superávit medio de 0,2 con los impuestos saludables; las dos lecturas están en disputa.
- **Objetivo.** Los dos (riesgo financiero de los hogares y salud). Intervalo asimétrico en (a) y ancho y simétrico en (b).
- **Estudio que haría falta.** Para (b): aprovechar los traslados de afiliados y las intervenciones de EPS como variación de quién administra el riesgo; diferencias en diferencias del uso de servicios y del gasto de bolsillo con los registros de prestación de servicios (RIPS) y la base de afiliados (BDUA). Para (a): leer completo a Rocha y Soares y buscar un estudio de atención primaria en Colombia; el dato de Costa Rica sigue sin verificar.
- **Escenario y secuencia.** Ley; viable en 3 de 18 (6 en la primera legislatura); rinde con gobernabilidad alta y confianza alta (la parte territorial depende de la capacidad municipal y la transición, de la confianza de usuarios y prestadores). Fase 3, después de MED-15.

#### 7.5 MED-28 · Reforma agraria y formalización

- **Qué es.** Compra y adjudicación de tierra, restitución y jurisdicción agraria. La hipótesis es más seguridad jurídica, más inversión rural y menos conflicto por la tierra.
- **Motor y palanca.** M4 y M2. Mecanismos de tierra (formalización y catastro; palanca nueva), conflicto y justicia.
- **Evidencia.** Peldaño 3, por analogía con la adjudicación de baldíos (Faguet, Sánchez y Villaveces 2020, *World Development* 136; manuscrito aceptado). Una unidad logarítmica más de hectáreas distribuidas por habitante baja el indicador de necesidades básicas insatisfechas entre 1,9 y 2,9 puntos, pero el latifundio anula de 66 % a 79 % del beneficio (100 % en el noveno decil de latifundio y 161 %, de signo contrario, en el décimo). Son baldíos, no compra de predios privados: validez externa limitada. Albertus y Kaplan (2013; resumen): la reforma solo se aplicó donde había amenaza de violencia, y allí bajó la actividad guerrillera. Restitución (Crowther y Klymak 2022, vía F13): +26 % a +27 % de pertenencia a asociaciones, +9 % de solicitud de crédito, +15,2 % de venta de cosechas. En 2022-2026 se compraron 254.103 hectáreas (25,4 % de la meta) y se entregaron 90.608 (6 % de 1,5 millones).
- **Costo.** De 0,05 a 0,27 % del PIB, central 0,12 (de 900 a 5.000 mil millones; central 2.200): apropiación vigente de la Agencia Nacional de Tierras y la Unidad de Restitución, con funcionamiento incluido.
- **Objetivo.** Distribución (tierra) y riqueza rural. Intervalo asimétrico, con el signo condicionado al latifundio local.
- **Estudio que haría falta.** Leer la corrección de 2022 de Faguet y otros (*World Development* 154: 105886) y la versión publicada. Evaluar las compras de 2022-2026 con diferencias en diferencias por municipio, con la concentración inicial del Censo Agropecuario de 2014 (0,4 % de las unidades tenía 77,3 % del área) y los datos de la UPRA. Leer completo a Crowther y Klymak.
- **Escenario y secuencia.** Ley; viable en 4 de 18 (6 en la primera legislatura); rinde con gobernabilidad alta (orden público, agencia y registro: comprar no es entregar sin acto y registro). Fase 2, después del catastro (MED-16) y de la llegada del Estado (MED-29).

#### 7.6 MED-17 · Descentralización con competencias

- **Qué es.** Trasladar funciones a los territorios antes que recursos, con topes de funcionamiento y de endeudamiento (ley de competencias del Acto Legislativo 03 de 2024). El Sistema General de Participaciones sube hacia 39,5 % de los ingresos corrientes de la Nación en 12 años, solo si se asignan funciones.
- **Motor y palanca.** M3, M4 y M2. Palanca `transfers` (SGP de +0,4 a +0,5 % del PIB hacia 2030); rigidez y `capacidadTerritorial`.
- **Evidencia.** Peldaño 5 para la reforma. Piezas observacionales: el gasto social con recursos propios sube la matrícula pública (coeficiente de 0,097 por mínimos cuadrados y de 0,498 a 0,687 por variables instrumentales; Faguet y Sánchez); con autonomía educativa municipal, la brecha entre municipios crece (sin magnitud); las reglas de la Ley 617 coinciden con superávit territorial desde 2004 (0,9 % del PIB en 2006), sin estimación causal.
- **Costo.** De 0,4 a 0,5 % del PIB (de 7.400 a 9.300 mil millones): el CARF (septiembre de 2025, p. 54) dice que si la ley de competencias no traslada gasto, el impacto adicional podría ser de hasta 0,5 puntos del PIB por año en 2027-2036.
- **Objetivo.** Los dos.
- **Estudio que haría falta.** Diferencias en diferencias de las reformas anteriores con variación territorial (la del SGP de 2001 y 2007 y la del SGR de 2012), por categoría de municipio, sobre matrícula, servicios y necesidades básicas insatisfechas, con el CHIP de 2008-2020 y el CUIPO de 2023-2026. El Acto Legislativo 03 de 2024 todavía no tiene datos.
- **Escenario y secuencia.** Ley; viable en 4 de 18 (6 en la primera legislatura); rinde con gobernabilidad alta: sin capacidad municipal, más transferencias son más rigidez sin resultados. Fase 2, después de MED-15 y MED-16 (H10).

### 8. Las candidatas

**Reglas.** Se suman por tandas si usted las aprueba. Ninguna tiene puesto hoy; la columna «Qué le falta» dice el estudio que le daría cifra. Entre paréntesis, miles de millones de pesos de 2025.

| ID | Medida | Peldaño y costo | Por qué va sin puesto | Qué le falta (estudio que le daría cifra) | Escenario y fase |
|---|---|---|---|---|---|
| MED-04 | Revisión de los gastos tributarios | 5 (opinión de expertos); ingreso de 0,65 a 0,78 % (12.000 a 14.500), techo aritmético | Sin respuesta de comportamiento medida | Leer el informe de la Comisión de Expertos en Beneficios Tributarios (2021, que no abrió); medir cuánta base se pierde al eliminar un beneficio con las declaraciones de renta de las reformas de 2016 y 2022 | Ley; 4 de 18 (6); fase 1, en el paquete de MED-03 |
| MED-05 | Estabilidad de las reglas tributarias | 5; ≈ 0 | Sin magnitud colombiana | Leer Delgado-Rojas y Rincón-Castro (2017, BE 1008); contrastar la inversión privada tras cada una de las 30 reformas de 1973-2026 | Ley; 8 de 18 (12); rinde con confianza alta; fase 1 |
| MED-06 | Ahorro de bonanzas con regla | 3 (Chile y casos colombianos; «techo»); ≈ 0 | Brecha entre casos, sin efecto identificado | Contrastar el fondo de ahorro de 1995 y el ahorro del SGR de 2012 con la caída de precios de 2014-2016: volatilidad del gasto con y sin fondo | Ley; 4 de 18 (6); fase 1, en año sin bonanza |
| MED-07 | Regla fiscal con consejo vinculante y aforo realista | 1 (contabilidad del CARF); ≈ 0 | Sin efecto causal sobre el costo de la deuda; se corre en la prueba de estrés de M9 | Estudio de eventos del efecto de cumplir o suspender la regla sobre el EMBI y la calificación | Ley; 8 de 18 (12); fase 1, con MED-06 |
| MED-08 | Flexibilizar la rigidez del gasto | 1 (contabilidad); libera ≈ 1,0 % (18.500) | Techo contable; el espacio solo vale con ejecución (H06) | Contrastar el tope al SGP de 2001-2002 (la ficha da 1,2 a 1,4 puntos del PIB de espacio en 2005, sin contraste externo) con la ejecución posterior | Acto legislativo; 1 de 18 (3); fase 3 |
| MED-09 | Atar el plan al presupuesto | 5; 0 | Sin efecto medido | Armar el consolidado oficial de ejecución del plan, que no existe, y comparar el cumplimiento de metas con apropiación y sin ella | Ley; 8 de 18 (12); fase 1 |
| MED-10 | Ejecutor único con meta y caja | 1 (comparación de casos con contraejemplos); reasignación | «Techo»: casos de éxito (vivienda gratuita, 80,3 % de la meta; FOREC) y de fracaso | Comparación apareada de programas físicos con ejecutor único y con varios, con el Mapa de Inversiones del DNP (2008-2026) y control de complejidad | Decreto; 18 de 18; fase 0 |
| MED-11 | Estructuración previa de proyectos | 1; sin dato | «Techo»: pisos de costo y atraso | El costo de preinversión (DNP, ANI y FDN, no localizado) y la diferencia en adiciones entre obras con y sin gestión predial previa (33 % con adición en SECOP II 2019-2024) | Gestión; 18 de 18; rinde con gobernabilidad alta; fase 0 |
| MED-14 | Mérito en la dirección pública | 3 (Chile: mortalidad hospitalaria −8 %, rango duplicado); cota de 0,008 % (150) | El efecto medido es en mortalidad, no en riqueza; el paso a ejecución y fuga no está medido | Evaluar los concursos de la CNSC frente al libre nombramiento en Colombia (ejecución y estudiantes fantasma; Fergusson y otros 2023 ya miden el costo de las cuotas) | Ley; 4 de 18 (6); ley en fase 1, concursos en fase 2 |
| MED-16 | Catastro multipropósito y predial | 5; 0,06 % (1.100) | Sin efecto medido en Colombia | Efecto de actualizar el catastro sobre el recaudo predial: municipios actualizados en 2022-2026 frente a los demás, con el CUIPO y el CHIP; leer completo a Martínez (2016) | Presupuesto; 18 de 18; rinde con gobernabilidad y confianza altas; fase 2 |
| MED-22 | Pensión no contributiva ampliada | 1 (contabilidad del ingreso); 0,16 a 0,46 % (3.000 a 8.500) | Sin evaluación del efecto en pobreza. Intervalo de cero a su techo (respuesta 7) | Regresión discontinua en el corte del puntaje del Sisbén sobre la pobreza de los mayores | Presupuesto; 18 de 18; fase 1 |
| MED-26 | Jornada completa | 2 (Hincapié 2016; resumen): +0,1 desviación estándar en pruebas; 0,06 a 0,12 % (1.100 a 2.200), solo aulas | El paso de aprendizaje a ingreso es dinámica del modelo (calidad baja); solo hay resumen del estudio | Leer el estudio completo; con eso puede subir a la lista corta | Presupuesto; 18 de 18; rinde con gobernabilidad alta; fase 2 |
| MED-29 | Llegada integral del Estado | 2 en deforestación (Prem, Saavedra y Vargas 2019: +0,12 puntos donde se retiró un grupo armado, menos donde había capacidad estatal); referencia de 0,34 a 0,94 % (6.300 a 17.400) | El efecto medido no es en riqueza ni distribución; el costo es el del Acuerdo, no el de la medida | El ancla del efecto del conflicto en el PIB (brecha 03) y el costo propio | Presupuesto; 18 de 18; rinde con gobernabilidad alta; fase 1 |
| MED-32 | Sustitución sin anuncio previo | 2 (evaluación del PNIS; con signo contrario si se anuncia sin entregar); 0,08 a 0,10 % (1.500 a 1.900) | El signo cambia con gobernabilidad y confianza: se corre como mapa de exploración | Aclarar si «8,87 veces» es ×8,87 o ×9,87; el costo propio | Presupuesto; 18 de 18; solo con gobernabilidad y confianza altas; fase 2, después de MED-29 |
| MED-33 | Justicia y Estado de derecho | 3 como cota (Rodrik, Subramanian y Trebbi 2004: 2,0 log-puntos por desviación estándar con variables instrumentales, la especificación preferida, con rango de −0,208 a 4,21; los MCO, de 0,69 a 0,80, son asociación; aplicarlo a Colombia es un supuesto del motor); gasto base de 0,957 % (17.700); cada +10 % real cuesta 0,10 % | Sin estudio en Colombia; rezago de 20 años | Efecto de la capacidad de sanción sobre el cumplimiento, con microdatos de la Fiscalía | Presupuesto; 18 de 18; rinde con gobernabilidad alta; fase 2-3 |
| MED-34 | Seguridad urbana focalizada (partida en MED-34a y MED-34b: respuesta 3 de Edwin, 9-dic) | 2, local. (a) Urbanismo social y veda de armas: la caída de homicidios fue 66 % mayor en los barrios intervenidos de Medellín (razón de tasas 0,33); veda 0,87 en Bogotá y 0,86 en Cali. (b) Patrullaje focalizado: −57 % de delito reportado donde coinciden patrullaje y servicios (Blattman y otros 2021), con desplazamiento y una cota de menos de 2 % de reducción total; costo ≈ 0 | Control de violencia, no de riqueza; (a) y (b) tienen evidencia opuesta | Medir el efecto en riqueza local, y probar (a) y (b) por separado | Presupuesto; 18 de 18; fase 0, en ciudades |
| MED-35 | Competencia y menos trámites | 3 («techo»: bajar la dispersión de la productividad de 0,70 a 0,60 da +20 % de PTF; la apertura de los noventa dio +3,3 log-puntos por selección); 0 | Efecto con supuestos | Evaluar la mejora de trámites con microdatos de plantas, por sector | Decreto; 12 de 18; fase 1-2; rezago de 10 años |
| MED-37 | Cooperación local en recursos comunes | 2, de laboratorio (Cárdenas 2009; Cárdenas y Ostrom 2004: 1.095 participantes en diez veredas; una regla externa sube de 14 % a 40-50 % las decisiones óptimas); 0 | Sin eslabón medido a riqueza o distribución; es el ancla de la reciprocidad de M6 | Probar a escala: la validez externa de grupos de ocho personas | Gestión; 18 de 18; rinde con confianza alta; fase 0, junto a MED-16, 28 y 32 |
| FIN-03 | Reducir el gravamen a los movimientos financieros (4 por mil) | 2 (panel de bancos); ingreso perdido de 0,8 a 0,9 % (15.000 a 16.700) | El margen no está conectado a inversión | Ver sección 6.2 | Ley; fase 1 |
| FIN-04 | Seguro de depósitos y resolución bancaria | 1 y ningún efecto medido | Sin contrafactual | Ver sección 6.2 | Prueba de estrés de M9 |
| FIN-05 | Memoria del buró de crédito | Débil | El signo cambia según a quién se mire | Ver sección 6.2 | Ley; fase 1 |

### 9. Qué estudios abren puestos

Son los estudios que más cambiarían los órdenes. La disponibilidad de los datos está por confirmar en cada caso.

| Orden de prioridad | Estudio | Abre un puesto a | En el orden de |
|---|---|---|---|
| 1 | Diferencias en diferencias con declaraciones de renta de personas naturales (reforma de 2022) | MED-03 | Distribución |
| 2 | Evaluación de la Ley 2466 con encuesta de hogares y PILA de 2025-2027 | MED-20 | Riqueza y distribución |
| 3 | Incidencia pensional por decil con PILA y registros de pensionados | MED-23 | Distribución |
| 4 | Compras de tierra de 2022-2026 por municipio, con la concentración inicial | MED-28 | Distribución |
| 5 | Traslados de afiliados y EPS intervenidas, con RIPS y BDUA | MED-24 | Los dos |
| 6 | Costo por agencia (MED-15), costo de la compensación del CREE (MED-18) y costo del desminado (MED-30) | Tres de la lista corta | Quita el «sin dato» de la prueba de estrés |
| 7 | Elasticidad inversión-crédito formal | FIN-02 y FIN-03 | Riqueza y distribución |

El orden de distribución es hoy el más corto: los estudios 1, 3 y 4 son los que más lo ensanchan.

### 10. Preguntas para Edwin

**1. ¿Aprueba la lista corta de 14?**

*Ejemplo.* Quedan fuera de los órdenes la reforma pensional, la laboral, la tributaria, la de salud, la de tierras y la descentralización, porque ninguna tiene un estudio de su efecto: aparecen en la tabla con costo e intervalo. Entran cinco medidas que no estaban en la propuesta de 23 (MED-02, 25, 30, 31 y 36).
- (a) Aprobar la lista como está.
- (b) Aprobarla y sumar las candidatas que usted nombre, hasta 15.
- (c) Cambiar la regla para que las reformas entren con puesto y su intervalo ancho. Contradice la respuesta 6.

*Recomendación:* (a), y pedir los estudios de la sección 9 antes de sumar candidatas.

**2. ¿Se parten MED-24 (salud) y MED-34 (seguridad urbana) en dos filas cada una?**

*Ejemplo.* MED-34 junta el urbanismo social con veda de armas (efecto medido y local) y el patrullaje focalizado (sin efecto agregado y con desplazamiento). Sin partirla, la fila entera parece tan sólida como su mitad mejor.
- (a) Partir las dos, como propuso la brecha 02.
- (b) Dejarlas enteras.

*Recomendación:* (a).

**3. ¿Qué hacemos con las medidas financieras, de las que solo el techo de las tasas de interés tiene varios estudios colombianos y todos de resumen?**

*Ejemplo.* La evidencia dice que un techo que aprieta reduce el crédito formal (9 % menos entre septiembre de 2023 y noviembre de 2024, según un informe), pero no mide cuánto sube o baja la inversión.
- (a) FIN-02 en la lista corta, y FIN-03, 04 y 05 como candidatas.
- (b) Todas como candidatas hasta que M11 pase su bóveda.
- (c) Ninguna.

*Recomendación:* (a): entra a los órdenes solo cuando M11 pase su bóveda, y mientras tanto se corre para ver su efecto sobre el crédito.

**4. Las medidas sin costo (MED-15, MED-18 y MED-30), ¿entran a la lista corta o esperan el dato?**

*Ejemplo.* La capacidad local tiene el mejor estudio colombiano de territorio, pero no se conoce cuánto cuesta cada agencia. Con el costo en blanco, la prueba de estrés no puede decir si sube el default.
- (a) Entran con el costo como intervalo de cero a un techo, marcado, y no pueden salir «robustas» hasta tener el dato.
- (b) Esperan el dato.

*Recomendación:* (a): su evidencia es la más sólida, y el dato falta por conseguir, no por falta de efecto.

### 11. Fuentes nuevas de esta sección

Todas por búsqueda en la web del 8-dic-2026. Solo leí el resumen de cada una, salvo donde dice otra cosa. Peldaño honesto: ninguna sube sola a peldaño 2 sin leer el texto completo.

- Lozano-Espitia, I., Vargas-Herrera, H. y Rodríguez-Niño, N. (2017). «Gravamen a los movimientos financieros y márgenes bancarios: una nota empírica para Colombia». *Ensayos sobre Política Económica* 35(83). https://www.elsevier.es/es-revista-ensayos-sobre-politica-economica-387-articulo-financial-transaction-tax-banking-margins-S0120448317300337 (resumen leído).
- Cadena, X., Forero, D., Becerra, A. y Muñoz, S. (2025). «Política de la tasa de usura en el mercado financiero en Colombia: implicaciones, efectos y recomendaciones». Fedesarrollo, Informes de Investigación n.º 21059. https://ideas.repec.org/p/col/000124/021059.html (resumen leído).
- Cubillos-Rocha, J. S. y otros (2018). «Effects of Interest Rate Caps on Financial Inclusion». Banco de la República, Borradores de Economía n.º 1060, doi 10.32468/be.1060. https://investiga.banrep.gov.co/node/24754/pdf (solo ficha del buscador; el sitio del Banco pide verificación y no abrió).
- Capera Romero, L. (2021). Tinbergen Institute, TI 2021-055. https://econpapers.repec.org/paper/tinwpaper/20210055.htm (solo resumen del buscador).
- León Hoyos, M. (2021). «Colombia: FOGAFIN Capitalizations of 1999 and 2001». *Journal of Financial Crises* 3(3): 16-35. https://ideas.repec.org/a/ysm/ypfsfc/3322.html (resumen leído).
- Fogafín y Universidad Externado (2009). *Crisis financiera colombiana en los años noventa*. https://www.fogafin.gov.co/sites/default/files/2025-11/Crisis%20financiera%20colombiana%20en%20los%20an%CC%83os%2090.pdf (solo tabla de contenido del buscador; no lo abrí).
- Seminario 490 del Banco de la República: «Impact of a Decrease on Credit Bureaus' Memory on the Behavior of Borrowers and Lenders». https://www.banrep.gov.co/es/node/45101 (solo resumen del buscador; el sitio no abrió; los autores y los hallazgos están por confirmar).
- La República, sobre la Ley 2157 de 2021: https://www.larepublica.co/finanzas/datacredito-experian-corrigio-cerca-de-2-5-millones-obligaciones-con-registros-negativos-3257793 (prensa; solo el título).
- Recaudo del GMF: prensa (resultados de búsqueda), sin segunda fuente.

## Tecnologías (pregunta 10)

> Propuesta de M1 (ecuación M1.38 y M1.39, `docs/motores/M1-reloj-y-choques.md`) a la respuesta de Edwin del 8-dic: «Las que propongas, con la IA como eje.» Llenada por la integración. La lista espera su aprobación; las cifras son las del documento de M1.

### 1. En una página

- **Cinco tecnologías, con la IA generativa como eje.** IA generativa, pagos inmediatos (Bre-B), internet satelital, gobierno e identidad digital, y biotecnología y variedades adaptadas al clima. Cada una tiene sus datos, su unidad de adopción y un canal claro hacia al menos un motor; las que no tenían canal quedaron fuera (sección 4).
- **La IA es la que más mueve.** Llega a siete motores: M2 (empleo, productividad y los 20 grupos), M3 (capacidad del Estado), M4 (armados con drones y cobertura), M5, M6 y M7 (opinión, protesta y confianza) y M11 (crédito). Solo el canal del empleo tiene un efecto medido, y es de otra región (OIT y Banco Mundial 2024, peldaño 3, rango duplicado). El resto entra sin cifra o como intervalo «sin evidencia».
- **La adopción hacia 2040 no está medida en ninguna.** La forma (Bass en red y con memoria larga, M1.19 y M1.20) y los ajustes colombianos del celular, el internet y la banda ancha dan una banda, no una cifra. Los parámetros de red y memoria (α_k, H_k y ς, el índice mezclado) entran como intervalo sin evidencia, peldaño 5.
- **Una pregunta pesa más que todas las demás:** si la IA arranca de cero en 2024 o del uso que ya mide el DANE (18,0 % de los usuarios de internet). Cambia el resultado de M2 por un factor de varios (sección 5, pregunta 2).
- **Dos preguntas para usted** en la sección 5.

### 2. Reglas que se aplicaron

- **Decisión 10, «las que se propongan».** Entra una tecnología si tiene un canal claro hacia al menos un motor; las que no lo tienen quedan fuera (sección 4).
- **Regla 5, sin estudio no es cero.** Una tecnología sin efecto medido en su canal entra como intervalo ancho, marcado «sin evidencia», o queda en exploración si su clase no tiene ningún efecto medido (regla 5.1 de `docs/CHOQUES-MOTOR.md`).
- **Un efecto, una vez.** Los pagos inmediatos y el gobierno digital comparten el canal de M3 y del pulso de los programas que pagan en cuenta (M1.19): se declara una sola vez. El efecto de la factura electrónica ya está en M6.8 y no se suma aquí.
- **Cuando la oferta fija el ritmo, no hay Bass.** El registro de Bre-B lo fijó la regulación; lo que se simula es su uso.
- **Neutro.** Con la adopción en 0 en todas, los escenarios son los de hoy.

### 3. La cartera

«Peldaño del canal» es el del efecto que aplica el receptor, no el de la adopción: la adopción de toda la cartera es de peldaño 5, salvo la forma y los ajustes colombianos del Bass y el dato de arranque de la IA y de las cuentas de pago.

| Tecnología | Por qué entra | Datos | Unidad de adopción (M1) | Canal, por dueño | Peldaño del canal |
|---|---|---|---|---|---|
| **IA generativa (eje)** | Tecnología de uso general, con la llegada más reciente y la exposición medida en Colombia | Exposición de 26 % a 38 % del empleo en América Latina, 2 % a 5 % sustituible del todo y 8 % a 14 % con potencial de aumento (OIT y Banco Mundial 2024); en Colombia, 3,9 % del empleo urbano y 0,8 % del rural con alto potencial de automatización (5,5 % de las mujeres y 1,6 % de los hombres). Uso: 18,0 % de los usuarios de internet de 5 años y más usó herramientas de IA en 2024 (20,4 % en cabeceras y 8,1 % en centros poblados y rural disperso) | Fracción de los empleos expuestos; arranque en 2024 con adopción inicial 0 (el dato de uso es de personas, otra unidad) | M2: desempleo, productividad e incidencia por grupo (M2.3, M2.4 y M2.27). M3: capacidad propia (sin cifra). M4: drones y cobertura. M5, M6 y M7: umbrales de protesta, confianza y capacidad de los medios. M11: crédito (salida, propuesta) | 3 (empleo, rango duplicado); 5 (productividad, Estado, guerra, opinión, crédito) |
| **Pagos inmediatos (Bre-B)** | Cambia el costo de pagar, de entregar plata del Estado y de abrirle el crédito a quien no tiene historial | En operación desde el 6-oct-2025; 64,4 millones de operaciones entre el 6 y el 31 de octubre de 2025; a los seis meses, más de 670 millones de transacciones por más de 105 billones de pesos y más de 103 millones de llaves; 62 % de las operaciones, de menos de 50.000 pesos; 218 entidades en enero de 2026. Antes: cuentas de dinero móvil en 39,2 % de los adultos en 2024 | Fracción de los pagos minoristas hechos por pagos inmediatos; arranque en octubre de 2025 con adopción inicial 0 (sin serie de uso) | M3: costo de entregar transferencias (+14 puntos de cuentas por ser elegible a Ingreso Solidario; se aplica una sola vez). M6: evasión (sin cifra). M11: inclusión y crédito (salida) | 2 (M3); 5 (M6, M11) |
| **Internet satelital (órbita baja)** | Cierra la brecha de conexión donde la red terrestre no llega; M1 ya entrega la cobertura a M4, M6 y M7 | Servicio desde febrero de 2023 con permisos de MinTIC; en 2026, primer «sandbox» regulatorio sectorial. Hogares con internet en 2024: 72,5 % en cabeceras y 41,9 % en centros poblados y rural disperso. Sin cifra de suscriptores satelitales | Fracción de los hogares sin banda ancha fija que se suscriben; arranque en 2023 con adopción inicial 0; entra a la cobertura efectiva (M1.39) | M7: adopción. M5: +4,6 % de probabilidad de protesta por +10 % de penetración de redes (Rusia). M6: −6,3 puntos de confianza por cobertura 3G plena (otros países). M4: efecto de la cobertura celular en la violencia (se mide con 2015-2020; sin efecto distinguible de cero) | 3 (M5 y M6, rango duplicado); 2 (M4); 5 (el paso de móvil a satelital) |
| **Gobierno e identidad digital** | Baja el costo de cumplir y de que el Estado ejecute; es el camino por el que la IA llega a la capacidad estatal | Índice de gobierno digital de la ONU: Colombia 0,752 y puesto 68 en 2024 (promedio mundial 0,638; participación electrónica, puesto 46). La cédula digital no es obligatoria; no hay cifra pública de expedición en lo leído | Fracción de los trámites nacionales hechos en línea; sin serie: arranque y techo sin evidencia; arranque en 2024 | M3: capacidad (sin cifra). M6: evasión (el efecto de la factura electrónica ya está en M6.8). M2 por M6 | 5 (M3); 3 (M6, ya contado) |
| **Biotecnología y variedades adaptadas al clima** | Es la respuesta técnica al clima que se acrecienta (M1.37): variedades tolerantes al calor, la sequía o el encharcamiento | Cultivos transgénicos: 154.677 ha en 2023 (ICA, vía prensa económica); maíz transgénico de 131.000 a 164.000 ha en 2024-2025 (AgroBio). Variedades resistentes a la roya: de 35 % (2010) a 87 % (2024) del área cafetera | Salto técnico con meseta (M1.21), lineal en una ventana de 5 a 8 años; llegada de las variedades adaptadas en 2030, fecha de escenario | M2: PTF del agro (salto análogo de 0,074 log, de 0,037 a 0,148). No mitiga el daño climático en M2: sin estudio, exploración | 3 (el salto); 5 (la mitigación del clima) |

**Qué queda sin cifra.** La adopción de las cinco; el efecto de la IA en el Estado, la guerra, la opinión y el crédito; el efecto de Bre-B en evasión y crédito; el paso de cobertura móvil a satelital; el efecto de la IA y del gobierno digital en la capacidad de M3; la mitigación del clima por las variedades adaptadas.

**Lo que ya está escrito en cada motor y lo que falta.** M2 ya lee la IA (exposición de 26 % a 38 %, duplicada a 20 % a 44 %; sustitución de 2 % a 5 %, duplicada a 0,5 % a 6,5 %; productividad sin evidencia) y escribió la incidencia por grupo. M5, M6 y M7 declaran la IA como entrada y aplican su término con intervalo sin evidencia o sin cifra. M11 la declara como entrada junto con los pagos inmediatos; el cruce `tecnologia.financiero` entra a `datos/matriz_choques.json`. Falta que M3 declare la IA y el gobierno digital como entradas y escriba su efecto en la capacidad propia (sin cifra): su documento no cambió el 8-dic.

### 4. Lo que se consideró y quedó fuera

- **Energía solar distribuida.** La autogeneración a pequeña escala suma unos 741 MW en 28.491 registros, según una nota de prensa sin fecha de corte. Ningún motor tiene precio de la energía, así que no tiene término; entra cuando M2 lo tenga.
- **Vehículos eléctricos, cadenas de bloques y robótica.** Sin canal claro hacia un motor; la sustitución de empleo por robótica ya está en la IA.
- **Los drones armados** no son parte de esta cartera: van como flujo aparte en M1.33 (con un término nuevo de la IA, de neutro 0 y sin afirmar que un grupo use IA).

### 5. Preguntas para Edwin

**1. ¿Aprueba la cartera de cinco tecnologías, con la IA como eje?**

*Ejemplo.* Los pagos inmediatos ya existen y tienen cifras de uso; el internet satelital apenas empieza y no tiene una sola cifra de suscriptores. Las dos entran con el mismo trato: adopción sin medir y efectos como intervalo «sin evidencia».
- (a) Aprobar las cinco.
- (b) Aprobar la IA, los pagos inmediatos y la biotecnología (las tres con una serie colombiana), y dejar el internet satelital y el gobierno digital para cuando haya datos.
- (c) Cambiar la lista (por ejemplo, sumar la energía solar en los techos cuando M2 tenga precio de la energía).

*Recomendación:* (a): cada una tiene su canal claro y su neutro de 0, y quitar una no ahorra nada.

**2. ¿La IA generativa arranca de cero en 2024 o del uso que ya mide el DANE?**

*Ejemplo.* El DANE midió en 2024 que el 18,0 % de los usuarios de internet de 5 años y más usó herramientas de IA (20,4 % en cabeceras y 8,1 % en el rural), pero eso es de personas y de cualquier herramienta, no de empleos expuestos. Con los ocho pares (p, q) de Colombia, arrancando de 0 la adopción en los empleos expuestos va de 1,5 % a 9 % en 2030 y de 37 % a 96 % en 2040; arrancando de 0,18, de 50 % a 93 % en 2030 y de 92 % a 100 % en 2040. El resultado de M2 sobre empleo cambia por un factor de varios según la elección.
- (a) De 0 en 2024: lo que no se midió en trabajadores no se supone.
- (b) De 0,18: el uso de personas como aproximación del laboral.
- (c) Pedir al DANE un módulo de uso de IA en el trabajo (GEIH o ENTIC Empresas) y, mientras tanto, (a) como principal y (b) como sensibilidad.

*Recomendación:* (c): la única medida es de otra unidad; arrancar de ella sin decirlo sería elegir el resultado.

### 6. Fuentes de esta sección

Las de M1 (8-dic). Sin estudio colombiano de la IA en el trabajo: el peldaño 3 del canal de empleo es de otra región y el resto está en peldaño 5.

| Fuente (id propuesto) | Qué se leyó |
|---|---|
| DANE, ENTIC Hogares 2024, boletín técnico del 1-ago-2025 (`dane-entic-hogares-2024`) | Resumen |
| DANE, Encuesta de Calidad de Vida 2024 (`dane-ecv-2024`) | Comunicado, resumen |
| Banco de la República, pagos inmediatos Bre-B (`banrep-bre-b`) | Resumen |
| MinTIC, sandbox regulatorio sectorial satelital (`mintic-satelital-2026`) | Resumen |
| ONU DAES, Encuesta de Gobierno Electrónico 2024 (`un-desa-egov-2024`) | Resumen |
| ICA y AgroBio, vía prensa económica y ganadera (`ica-agrobio-transgenicos`) | Prensa |
| Nota de prensa sin fecha de corte sobre autogeneración a pequeña escala (`energiaestrategica-agpe-sin-fecha`) | Solo para la lista de lo descartado |
| OIT y Banco Mundial 2024, IA generativa en América Latina (`ilo-wb-wp121-genai-latam`), Findex Colombia (`worldbank-findex-colombia`), Smith (IPA 2022) sobre Ingreso Solidario (`ipa-ingreso-solidario-2022`) y la serie de la roya del café (`wcr-colombia-cafe`) | Ya estaban en el catálogo |

## Agendas (pregunta 12)

> Propuesta de M7 (ecuación M7.31 y sección «Agendas y contraagendas», `docs/motores/M7-tendencias-y-creencias.md`) a la respuesta de Edwin del 8-dic: «las que se propongan», de 5 a 8, cada una con su contraagenda. Llenada por la integración. La lista espera su aprobación; las series y los años son los del documento de M7.

### 1. En una página

- **Ocho agendas, cada una con su contraagenda.** Siete eran las de hoy; el aborto se une a los derechos de las mujeres (dos indicadores de una sola agenda) y entran la acogida de migrantes y la autonomía territorial y étnica.
- **Las mismas ecuaciones para todas.** Cada agenda y su contraagenda usan las mismas ecuaciones de difusión de ideas (M7.16 a M7.20, M7.26 y M7.27) y los mismos parámetros genéricos. Ninguna idea colombiana tiene p y q medidos: la dinámica de cada agenda es peldaño 5 en las ocho; lo que cambia con la agenda es la serie de su nivel (peldaño 1: dato de encuesta o resultado electoral).
- **Redacción sin bando.** Cada agenda se escribe como lo que cada lado apoya, sin nombrar partidos ni personas y sin llamar «progreso» o «atraso» a ninguno. El apoyo A y la oposición O salen de los dos extremos de la misma pregunta; lo que queda en el medio son los indiferentes (A + O ≤ 1).
- **Dos quedan en exploración, sin cifra:** la 7 (migrantes) y la 8 (autonomía territorial y étnica). La 7 y la 5 no agregan una segunda serie: su contraagenda es una creencia que M7 ya lleva (el rechazo a los migrantes y la tolerancia a saltarse la ley), para no contar dos veces. La 8 solo tiene resultados de consultas populares, no una encuesta de actitudes.
- **Varias series están «por verificar».** No se descargó ni se leyó el cuestionario de la ronda en esta sesión; el ítem y la ronda de Colombia se confirman en la ola 2c antes de calibrar.
- **Una pregunta para usted** en la sección 5.

### 2. Qué hace el modelo con las agendas

- **M7** lleva el apoyo y la oposición a cada agenda por departamento y año.
- **M5 (M5.17)** las vuelve votos: mueven el voto de los partidos nuevos y, en una consulta sobre la agenda, el resultado directo. La contraagenda no tiene bloque propio (los bloques son funcionales, no tienen ideología) y solo cuenta en la consulta. Se prueba contra el plebiscito de 2016 (patrón reservado 30), la consulta anticorrupción de 2018 y las consultas mineras de 2013-2018.
- **M6** lee la tolerancia a saltarse la ley (decisión 13): mueve el cumplimiento en escenarios.
- **M8** usa la lista en el término de ideas de su reacción a choques.
- **Sin cifra.** Con los términos sin efecto medido, el modelo no pone una cifra (pregunta 9): quedan en exploración.

### 3. Las ocho

| # | Agenda | Contraagenda | Serie y datos (peldaño del nivel: 1) | Desde | Quién la lee | Estado |
|---|---|---|---|---|---|---|
| 1 | Resolver el conflicto armado por la negociación | Resolverlo por la fuerza | Ítems de LAPOP y del Observatorio de la Democracia (Uniandes), por calcular con los microdatos; voto del plebiscito del 2-oct-2016 por municipio (Sí 49,8 %, No 50,2 %); evento: Mandato por la Paz de 1997 | 2004 (LAPOP); 2016 (voto) | M5 (voto y adherentes de movimientos); M8 | Con serie; los ítems, por calcular |
| 2 | Priorizar la protección del ambiente frente a la actividad extractiva | Priorizar la actividad extractiva frente a la protección del ambiente | Encuesta Mundial de Valores: prioridad entre proteger el ambiente y el crecimiento (ítem y olas de Colombia por verificar: 1998, 2005, 2012 y 2018); resultados de las consultas populares municipales sobre minería de 2013 a 2018; los motivos ambientales del CINEP solo para una prueba (V8) | 1998 (WVS, por verificar); 2013 (consultas) | M5 (adherentes de movimientos); M8 | Con serie; el ítem, por verificar |
| 3 | Ampliar los derechos de las mujeres y la decisión reproductiva | Mantener los papeles de género tradicionales y restringir el aborto | Dos indicadores de la misma agenda: igualdad (LAPOP 2023: derechos de las mujeres, 71 % de 18 a 29 años frente a 61 % de 30 o más; otras rondas por verificar) y aborto (WVS: lo justifican al menos algo 27,7 % en 1998 y 26,2 % en 2012; 2005 y 2018 por verificar); eventos: sentencias C-355 de 2006 y C-055 de 2022 | 1998 (WVS); 2023 (LAPOP) | M5; M8 | Con serie; rondas por verificar |
| 4 | Reconocimiento legal de las parejas y familias diversas | Mantener el modelo tradicional de familia | WVS: la homosexualidad se justifica al menos algo (37,4 % en 1998, 54,4 % en 2005, 54,5 % en 2012; 2018 por verificar); LAPOP: aprobación del matrimonio entre personas del mismo sexo (rondas de Colombia por verificar); eventos: sentencias C-577 de 2011 y SU-214 de 2016 | 1998 (WVS) | M5; M8 | Con serie; rondas por verificar |
| 5 | Más sanción y transparencia frente a la corrupción | Tolerar el incumplimiento de las reglas cuando trae resultados (se mide con la tolerancia a saltarse la ley de M7: no hay segunda serie) | Consulta anticorrupción del 26-ago-2018 (participación 32,06 %; fuente secundaria, el escrutinio oficial está por bajar); percepción de corrupción de la Encuesta de Cultura Política del DANE 2017-2023; la contraagenda, con justificar pagar un soborno (LAPOP, 2008-2023) y evadir impuestos (Latinobarómetro, 0,264 en 2023) | 2008 (tolerancia); 2017 (percepción); 2018 (consulta) | M6 (la idea y la tolerancia para el cumplimiento); M5 (reporte); M8 | Con serie; la percepción no tiene dato antes de 2017: solo signos |
| 6 | Ampliar el derecho a la protesta | Priorizar el orden público sobre la protesta | LAPOP: aprobación de la protesta legal (2023: 53 % de 18 a 29 años frente a 44 % de 30 o más; el ítem de manifestaciones en las rondas 2004-2023, por verificar) | 2023 (verificado); 2004 (por verificar) | M5 (movilización, en exploración); M8 (ola de protesta) | Con serie; el ítem, por verificar |
| 7 | Acoger a los migrantes | Limitar su llegada y su permanencia (se mide con el rechazo a los migrantes de M7: no hay segunda serie) | LAPOP: le molesta mucho o algo tener un vecino venezolano = rechazo (0,148 en 2018, 0,246 en 2021, 0,210 en 2023; pregunta de media muestra); la acogida, «no le molesta nada» de la misma pregunta (categorías por verificar) | 2018 | M8; reporte (M5 no la lee, pregunta 13) | **Exploración**; sin dato antes de 2018: solo signos |
| 8 | Más autonomía territorial y étnica | Decisiones desde el nivel nacional | Resultados de las consultas populares municipales 1995-2018; registro de consultas previas desde 2019 y de títulos colectivos; sin serie de actitudes verificada (un ítem de descentralización de LAPOP, por verificar) | 1995 (consultas) | M4 (autonomías étnicas, hoy variable huérfana: la entregaría M1 como serie de contexto); M5; M8 | **Exploración**; sin serie de actitudes |

**Por verificar.** Rondas de LAPOP (2004-2023), olas de la Encuesta Mundial de Valores de 2005 y 2018 y rondas del Latinobarómetro que aparecen arriba como «por verificar». Las cifras que sí aparecen (WVS en frecuencias sin ponderar; LAPOP 2023 del informe) ya estaban en el repositorio.

### 4. Qué cambia frente a las siete de hoy

- El aborto deja de ser una agenda aparte y se une a los derechos de las mujeres, como pide el ejemplo de la pregunta 12.
- Entran dos: acoger a los migrantes y la autonomía territorial y étnica.
- Las agendas 5 y 7 no traen una segunda serie para su contraagenda; la 8 no tiene encuesta de actitudes.
- Los términos nuevos (red, memoria larga y cascadas: M7.26, M7.27 y M7.29) usan estas mismas ocho agendas y entran como intervalos de peldaño 5, sin valor central.

### 5. Preguntas para Edwin

**1. ¿Aprueba esta lista de ocho agendas, cada una con su contraagenda, y la forma de nombrarlas?**

*Ejemplo.* La agenda 3 junta los derechos de las mujeres y la decisión reproductiva, y su contraagenda dice «mantener los papeles de género tradicionales y restringir el aborto». La 5 y la 7 no traen una segunda serie para su contraagenda: esa contraagenda es la tolerancia a saltarse la ley y el rechazo a los migrantes, que M7 ya mide; la 8 (autonomía territorial y étnica) solo tiene resultados de consultas populares, no una encuesta de actitudes. Las series de las agendas 1, 2, 4 y 6 están en parte «por verificar» en las rondas de LAPOP y WVS.
- (a) Aprobar las ocho, con la 7 y la 8 marcadas como exploración.
- (b) Aprobar las seis primeras y dejar migrantes y autonomía para cuando haya datos.
- (c) Cambiar la lista o los nombres (por ejemplo, separar el aborto de los derechos de las mujeres, que son dos series distintas).

*Recomendación:* (a): cada agenda lleva su contraagenda y las mismas ecuaciones, y la 7 y la 8 quedan en exploración sin cifra, como las demás de peldaño 5.

*Pregunta relacionada, en M5:* ¿adónde van los votos de quien se opone a una agenda? Recomendación de M5: sin bloque propio (la contraagenda solo cuenta en el voto de las consultas), porque cualquier otra opción escribiría en el modelo una afirmación política que ningún dato respalda.

### 6. Fuentes de esta sección

Las de M7 (8-dic); ninguna se descargó en esta sesión. Ids del catálogo propuestos por M7: `lapop-americasbarometer-colombia`, `observatorio-democracia-uniandes`, `hdx-plebiscito-2016-municipal`, `ide-mandato-por-la-paz-1997`, `registraduria-historico-consultas-populares`, `dietz-2018-consultas-mineras`, `corte-c055-2022-causa-justa`, `corte-su214-2016-matrimonio-igualitario`, `consulta-anticorrupcion-2018-resultados`, `dane-ecp-microdatos`, `lapop-colombia-2023-pulso-democracia`, `mininterior-dancp-consulta-previa` y `ant-datos-abiertos-territorios-etnicos`. Citas de método sin verificar: ninguna agregada al catálogo.

## Cambios del 8-dic

### Qué cambió, por qué y con qué decisión

- **Archivo nuevo, `docs/PROPUESTAS-PARA-EDWIN.md`, sección «Medidas para comparar (D10)».** Responde la decisión D10 («que Claude proponga»). Reemplaza la propuesta de 23 de la síntesis 04 (§6) por: lista corta de 14, seis reformas sin puesto, 21 candidatas.
- **Respuesta 5, dos órdenes.** Cada medida dice en qué orden entra (riqueza, distribución, los dos o ninguno) y por qué.
- **Respuesta 6, sin estudio, sin puesto.** Se fijó cuándo una medida tiene puesto (estudio con efecto medido, que llega al objetivo por un canal que ya existe, y costo conocido o acotado). Las que no lo cumplen van en la tabla, con el estudio que les daría cifra (secciones 7 a 9).
- **Respuesta 7, de cero al techo.** Se aplica a MED-22 (pensión no contributiva) y a lo que fije la contabilidad.
- **D8, M11.** Cinco medidas financieras con IDs provisionales. Una (el techo de las tasas de interés) entra a la lista corta; una es variante de MED-21 (pago digital); tres son candidatas. Tres hipótesis de las fichas (UPAC, exclusión del crédito privado, flotación) no entran porque no tienen sustento (sección 6.3).
- **Cambios de clasificación respecto de la síntesis 04.** MED-31 pasa a control de violencia, sin puesto, porque su efecto en el PIB descansa en un parámetro de peldaño 5. MED-34 se parte (urbanismo social y patrullaje) y MED-24 se parte (atención primaria y aseguramiento), como propuso la brecha 02, a la espera de su respuesta (pregunta 2).
- **Web.** Nueve búsquedas para las medidas financieras y tres resúmenes leídos; el resto, solo fichas del buscador. Cada fuente dice qué se leyó y qué no (sección 11).
- **Comprobaciones.** El documento no tiene ecuaciones nuevas (no hay nada que pasar por KaTeX), no toca `src/` ni ningún archivo de datos o de otros documentos, y `node tools/regresion.js` sigue dando «Sin regresión». Archivo en UTF-8 sin BOM y con saltos LF.

### Para la integración

- **`datos/medidas_escenarios.json`.** Agregar a cada medida los campos `lista` (`corta`, `reforma_sin_puesto` o `candidata`), `orden_riqueza` y `orden_distribucion` (`con_puesto`, `sin_puesto` o `no_aplica`) y `estudio_que_falta`. Agregar `FIN-02`, `FIN-03`, `FIN-04` y `FIN-05` como medidas nuevas (IDs provisionales), y `FIN-01` como variante de MED-21. Si Edwin aprueba la pregunta 2, partir MED-24 y MED-34 en dos filas.
- **`investigacion/sintesis/04-medidas-y-escenarios.md`.** El resumen (punto 9) y la sección 6 (D10) quedan superados por este documento. Las hipótesis H01 y H02 listan a MED-31, MED-34 y otras como candidatas a robustas: con la regla de puesto de este documento, MED-31 y MED-34 no tienen puesto en los órdenes.
- **`docs/DECISIONES-EDWIN.md`.** La fila D10 pasa de «Lista propuesta, para que Edwin la apruebe» a «Propuesta en `docs/PROPUESTAS-PARA-EDWIN.md`, pendiente del sí».
- **`docs/ARQUITECTURA-MOTOR.md`.** La sección 3 (Q7) y la decisión D10 pueden remitir a este documento; la fila de Q7 debe decir que hay dos órdenes y una tabla con las medidas sin puesto.
- **`datos/catalogo_fuentes.json`.** Agregar las nueve fuentes de la sección 11 con su peldaño y la marca «solo resumen».
- **M11, variables y flechas propuestas** (la fija la integración con el documento de M11): `techoTasa`, `tarifaGMF`, `cuentaDigital`, `reglaResolucion` y `memoriaBuro` como palancas; crédito formal por segmento, margen de intermediación y cartera vencida como variables de M11. M11 lee de M2 y M6 del año anterior; entrega a M2 (inversión y crédito) en el mismo año, si corre antes de M2 en el orden anual, y a M6 al año siguiente (crédito informal).
- **Un estudio, un rol.** FIN-02: el episodio de 2007 (Cubillos-Rocha y Capera Romero estudian el mismo) fija el parámetro, y el de 2023-2024 (Fedesarrollo) lo valida. Hay que decidir cuál de los dos primeros es el ancla y cuál queda como contraste.
- **Conteos nuevos.** 42 filas (37 más 5 financieras); lista corta de 14; reformas sin puesto, 6; candidatas, 21; FIN-01 como variante.

### Preguntas para Edwin

Las cuatro de la sección 10: la lista corta de 14, partir MED-24 y MED-34, el trato de las medidas financieras y las medidas sin costo.

**Nota de la integración (8-dic).** Las secciones «Tecnologías (pregunta 10)» (de M1.38 y M1.39) y «Agendas (pregunta 12)» (de M7.31) quedaron llenas con lo que propusieron M1 y M7, sin cambiar las de medidas. Cada una trae su pregunta para Edwin (la cartera de cinco y el arranque de la IA; las ocho agendas); no hay ecuaciones nuevas aquí y no se tocó `src/`.

### Respuestas de Edwin (9-dic)

- Lista corta de 14: aprobada (respuesta 2).
- MED-24 y MED-34: partidas en dos filas cada una (respuesta 3); el detalle de cada parte está en `datos/medidas_escenarios.json`.
- Medidas financieras: FIN-02 en la lista corta, a los órdenes solo cuando M11 pase su bóveda; FIN-03 a FIN-05, candidatas (respuesta 4).
- MED-15, MED-18 y MED-30: entran con su costo de cero al techo, marcado (respuesta 5).
- Tecnologías: las cinco, con la IA como eje, que arranca de cero en 2024 (respuestas 6 y 7).
- Agendas: las ocho, con la 7 y la 8 en exploración (respuesta 9).
