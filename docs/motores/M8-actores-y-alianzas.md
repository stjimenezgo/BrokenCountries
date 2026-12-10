# M8 · Actores y alianzas

> 5-dic-2026 · Rama `contrafactuales-pnd` · Especificación del motor M8 de `docs/ARQUITECTURA-MOTOR.md` (secciones 2.4, 2.5, 2.8, 4.1, 4.4 y 4.5), con la reacción a choques de `docs/CHOQUES-MOTOR.md` y `datos/matriz_choques.json`, y las fuentes de `docs/FUENTES-MOTOR.md`, `datos/catalogo_fuentes.json` y `datos/alianzas_documentadas.json`. Corregida el mismo día con los hallazgos de tres verificaciones independientes (matemática, evidencia, y choques y acople); qué se hizo con cada uno está en la sección final. No cambia código. Los mismos contenidos, para máquina, están en `datos/motores/M8.json`. Los actores son funciones (gobierno, bancada, armado contrainsurgente…), nunca partidos ni personas; los gobiernos se nombran por periodo. Actualizada el 8-dic-2026 con el efecto de arrastre en la formación de alianzas (F1 y F3), el peso aleatorio de los enlaces (A1) y las respuestas de Edwin a D5 y a las preguntas 1 y 2 de la sección «Preguntas para Edwin»: ver «Cambios del 8-dic», al final.

## Qué resuelve

Responde **Q8b** (quién se alía con quién, cuándo y con qué riesgo) con un semáforo por pares, en lo nacional y en unas 20 subregiones, separado en cuatro clases legales, y con una sola cifra de impacto: cuánto suben los momios del voto de un bloque político donde su brazo local se alía con un armado contrainsurgente que domina (multiplicador calibrado con el patrón 25). Aporta a **Q2b** (qué consiguen armados, gremios, sindicatos y movimientos al aliarse con el gobierno o la oposición, sin cifras), a **Q6** (el gabinete y el apoyo legislativo que M5 convierte en la coalición y sus cuotas cuando la gobernabilidad sale del modelo) y a **Q5** para armados y políticos (cada alianza se parte, sin residuo, en ganancia, distancia de fines, costo de exposición, historia y choques). A **Q8a** no le entrega nada en lo publicado: el efecto de la alianza en el control del territorio no está medido y solo se explora.

**Cambios del 8-dic (decisión D5 y pedidos nuevos).** Edwin confirmó que las alianzas dan solo un semáforo, con cifra solo para el tipo político–armado contrainsurgente (D5): el semáforo no cambia de naturaleza. Se agregan dos cosas, ambas con un valor neutro que devuelve las ecuaciones de hoy: el **arrastre** en la formación de alianzas y coaliciones (cascadas de F3 sobre una red entre actores de F1, con la forma de `M10.F1` y `M10.F3`; M8.24 a M8.26), que sigue siendo exploración sin cifra y no toca la existencia de una partición estable (es un término de pares, simétrico y fijo dentro del año), y el **peso aleatorio** de los enlaces de conducta que entran a M8 (A1, forma de `M10.A1`; M8.27). La utilidad $u_{ij,t}$ de M8.3 se escribe $\ddot u_{ij,t}$ cuando hay que distinguirla de la que incluye el arrastre; con $w_{Y} = 0$ son la misma.

## Estado

| Símbolo | Qué es | Unidad | Rango | Valor inicial y su fuente |
|---|---|---|---|---|
| $\Pi_{r,t}$ | Partición de los jugadores de la arena $r$ (0 = nacional; 1 a unas 20 = subregiones): quién está en el mismo grupo | partición de $\mathcal{N}_{r,t}$ | — | 1970, nacional: el gobierno y las dos bancadas del Frente Nacional en un mismo grupo (`frente-nacional-1958-1974` en `datos/alianzas_documentadas.json`); los demás, solos. Subregiones: arrancan en 1993 (o en 1970 con el M4 por departamento) con todos solos; una variante arranca con los hechos del catálogo vigentes ese año, que en esa variante solo validan por su fin. Antes del arranque, la historia es la partición inicial repetida |
| $A_{ij,t}$ | 1 si $i$ y $j$ están en el mismo grupo | indicador | {0, 1} | El de la partición inicial |
| $\hat A_{ij,t}$ | Aliados efectivos: mismo grupo y utilidad del par positiva, $A_{ij,t}\,\mathbf{1}[u_{ij,t} > 0]$ | indicador | {0, 1} | El de la partición inicial |
| $B_{ij,t}$ | 1 si la alianza efectiva de $i$ y $j$ se rompió ese año | indicador | {0, 1} | 0 |
| $C_{ij,t}$ | Confianza acumulada del par | adimensional | $[-1/L,\ 1 + \mathcal{L}]$; con $L = 4$, de −0,25 a 2 | 1 entre los socios del Frente Nacional (juntos todo 1958-1969, la ventana completa); 0 en los demás pares; más la legitimidad de M6 en los pares Estado–organización civil |
| $I_{ij,t}$ | Inercia: ya eran aliados efectivos | indicador | {0, 1} | $\hat A_{ij,1969}$: 1 entre los socios del Frente Nacional |
| $G^{*}_{t}$ | Gabinete: bancadas que reciben cuota | conjunto de bancadas | — | 1970-1974: las dos bancadas tradicionales (`h2-prescab-colombia-gabinetes-1958-2018`) |
| $L^{*}_{t}$ | Apoyo legislativo: el gabinete más las bancadas que apoyan sin cuota | conjunto de bancadas | — | Igual a $G^{*}_{1970}$ |
| $s^{G}_t$, $s^{L}_t$ | Cuota de curules del Senado del gabinete y del apoyo legislativo. No son la $s_t$ de M5, que es el dueño de la cuota que leen los demás motores | fracción | 0 a 1 | 0,678 las dos en 1970-1974 (`coalicion_senado_inicio` en `datos/politica_gobernabilidad.json`, supuesto documentado) |
| $\sigma_{b,t}$ | Participación de cada bancada en el gabinete | fracción | 0 a 1 | 1970-1974: 0,425 y 0,498 de los ministro-días, y 0,077 sin partido (`h2-prescab-colombia-gabinetes-1958-2018`, nota H2) |
| $\Phi_{r,t}$ | Potencial de la partición escogida | utilidad normalizada | real | Se calcula |
| $p_{ij,r,t}$ | Semáforo: frecuencia de alianza efectiva en el ensamble, bajo los rangos declarados (no es una probabilidad) | fracción | 0 a 1 | Se calcula |
| $h_{ij,r,t}$ | Riesgo de ruptura condicional: entre las corridas en que el par está aliado, la fracción en que se rompe al año siguiente | fracción | 0 a 1 | Se calcula |
| $m_{b,d,t}$ | Multiplicador de los momios del voto del bloque $b$ de M5 en el departamento $d$ | razón | 1/30 a 30 por el previo; 1 es neutro | 1 (en 1970 ningún actor político local está aliado con un armado contrainsurgente en el catálogo) |
| $w_{ik,t}$ | Peso de la red entre actores: cuánto mira $i$ a $k$ para saber con quién se alían los demás (F1, M8.24) | fracción | 0 a 1; las filas suman 1 | No actúa con $w_{Y} = 0$ |
| $Y_{ij,t}$ | Arrastre del par: lo que la red de cada uno tiene aliado con el otro, promediado entre los dos (M8.25) | fracción | 0 a 1 | 0: sin aliados previos no hay arrastre |
| $\chi^{\text{arr}}_{ij,t}$ | 1 si el arrastre del par supera el umbral medio de los dos (M8.25) | indicador | {0, 1} | 0 |
| $\theta_{i}$ | Umbral de arrastre de cada actor, fijo toda la corrida (F3) | fracción | 0 a 1 | Se sortea $\mathcal U[0, 1]$ al empezar la corrida, con el generador propio de M8 (como $\xi_{i}$ de M8.7) |
| $S^{\text{ola}}_{r,t}$ | Tamaño de la ola de arrastre: pares que pasan a ser aliados efectivos en el año (M8.26) | conteo | 0 a $N(N-1)/2$ | 0 |
| $\omega_{e,t}$ | Peso aleatorio del enlace de conducta $e$ que entra a M8 (A1, M8.27) | razón | ≥ 0; media 1 | 1 (neutro: $\sigma_{e} = 0$ y $\pi_{e} = 0$) |

## Ecuaciones

Cada año, en cada arena, M8 hace cuatro cosas: arma la lista de jugadores y la clase legal de cada par; calcula lo que cada par gana con estar junto; busca la partición estable y escoge la de mayor potencial; y, en lo nacional, arma antes el gabinete mínimo ganador. Después entrega el semáforo y el único multiplicador con cifra. Corre cuarto en el paso anual (después de M1, M7 y M5; antes de M3, M6, M4 y M2), con el estado del año anterior salvo lo que M1, M7 y M5 calculan ese mismo año.

### Jugadores y clases

**M8.1 · Jugadores de cada arena** · regla · peldaño 1

$$\mathcal{N}_{r,t} = \left\{\, i \in \mathcal{T}_{r} \;:\; z_{i,r,t-1} > 0 \,\right\}, \qquad r \in \{0, 1, \dots, R\}, \quad R \approx 20$$

En cada arena juegan los tipos de actor que tenían presencia el año anterior ($z$: curules en M5, presencia armada en M4, miembros o audiencia en M7). En lo nacional juegan el gobierno, las bancadas, gremios, centrales sindicales, movimientos, iglesias, medios y cada organización armada; en cada subregión, la presencia civil del Estado, la fuerza pública local, hasta tres actores políticos locales (alineado con la coalición nacional, con la oposición o maquinaria local), organizaciones civiles y étnicas, iglesias, medios locales (no hay donde es zona de silencio), empresas y los armados presentes. Cortes y órganos de control, externos y hogares no juegan: entran por la detección, los recursos y los votos. Las bancadas son, en modo histórico, las observadas, anónimas por tamaño; en modo escenario, los cuatro bloques de M5 (continuidad, oposición, partidos nuevos y confesionales). Entre periodos, una bancada conserva su identidad por su bloque de M5 y su orden de tamaño dentro del bloque, y así se le traslada la historia. Los actores políticos locales se asignan a bloques de M5 con una tabla fija antes de calibrar: alineado → continuidad; oposición → oposición; maquinaria local → partidos nuevos. Un jugador nuevo arranca con confianza e inercia en 0 con todos, y el que sale deja de contar.

**M8.2 · Clase legal de cada par** · regla · peldaño 1

$$c_{ij,t} = \begin{cases} 1 & \text{colusión ilícita} \\ 2 & \text{negociación legal de paz} \\ 3 & \text{coalición electoral o de gobierno} \\ 4 & \text{concertación social} \\ 0 & \text{otros pares: solo exploración} \end{cases}$$

Cada par cae en una sola clase según los tipos de actor y el marco legal que M1 tenga vigente ese año (registro ADICO). La clase decide si hay costo de exposición y qué se puede publicar; un mapa que mezcle clases se leería como una acusación.

| Clase | Pares | Costo de exposición | Qué se publica | Hechos que pueden validar (en total): empiezan hasta 2012 / 2013-2025 cerrados |
|---|---|---|---|---|
| 1 · Colusión ilícita | Armado con gobierno local, fuerza pública local, bancada o empresa; armado con armado | Sí | Solo patrones históricos agregados por década y región; nunca un riesgo hacia adelante por subregión | 31 (39) / 0 (1: un hecho de 2022-2026 cuya única prueba es el informe de una misión de observación de las elecciones de 2026, el año en curso) |
| 2 · Negociación legal de paz | Gobierno nacional con un armado bajo un marco legal vigente | No | Episodios y efectos, con la misma regla para todos los gobiernos | 6 (6) / 1 (1: el acuerdo de 2016 y sus curules; los cuatro de 2022-2024 siguen abiertos) |
| 3 · Coalición electoral o de gobierno | Gobierno, bancadas y partidos; iglesias con partidos | No | Patrones agregados, sin nombres | 5 (6) / 0 (4: tres de prensa y uno de iglesias con partidos) |
| 4 · Concertación social | Gobierno con gremios, sindicatos o movimientos | No | Episodios y efectos | 6 (6) / 2 (5: tres de prensa) |
| 0 · Otros | Acomodo de comunidades bajo coerción armada (Arjona 2016); medios con gobierno o partidos; pares con un actor que no juega | No | Nunca como alianza; solo exploración | 0 (3: dos de medios y uno del gobierno con un externo) / 0 (0) |

Los conteos son una clasificación preliminar propia hecha con los campos `actores`, `tipo_alianza`, `evidencia` y `respaldo_delito` de los 80 hechos; la regla, las excepciones y los conteos están en `datos/motores/M8.json` (`clasificacion_preliminar`) para que se puedan auditar mientras el catálogo no tenga una columna de clase, y la definitiva la fija la ola 2c. «Pueden validar» aplica las reglas de la sección 2.5 de la arquitectura (no cuentan los hechos de prensa verificada, que solo exploran, los ilícitos sin fallo ni informe oficial, ni las alianzas de iglesias o medios con partidos) y cinco más:

- los dos hechos que salen del estudio que calibra $\mu$ (patrón 25) no validan nada (un estudio, un rol); con ellos, un tercero que es solo una asociación estadística municipal, sin fallo ni informe oficial, tampoco. Los tres son pares de clase 1; la versión anterior los contaba como negociaciones;
- el modelo arranca en 1970: el hecho que terminó en 1957 no se puede comparar, y el Frente Nacional fija el estado inicial, así que de él solo cuenta su fin (1974); lo mismo vale, en la variante que arranca las subregiones con el catálogo, para los hechos vigentes en 1993;
- cada hecho va del lado del corte en que se formó la alianza: el acuerdo con la guerrilla más grande (las conversaciones empiezan en 2012, el acuerdo es de 2016 y las curules, de 2018) pasa a 2013-2025, y su fin, en 2026, no valida;
- el plan de ayuda entre el gobierno y un gobierno externo no es un par de M8 (los externos no juegan) y pasa a la clase 0;
- el hecho de 2022-2026 sostenido solo en el informe de 2026 no valida (el año en curso no valida).

Con eso, de los 60 hechos que empiezan hasta 2012 pueden validar 48, y de los 11 cerrados de 2013-2025, 3. **Par bloqueado en la base:** el gobierno nacional (o la presencia civil del Estado) con un armado fuera de un marco legal de negociación. La arquitectura deja esa «tolerancia local» solo como escenario (tabla 2.4); se prende con una bandera, nunca por defecto.

### Lo que gana cada par

**M8.3 · Utilidad por pares** · decisión · peldaño 5

$$u_{ij,t} = w_R\,\tilde R_{ij,t} + w_T\,\tilde T_{ij,t} - w_D\,\tilde D_{ij,t} - w_X\,\tilde X_{ij,t} + w_C\,C_{ij,t} + w_I\,I_{ij,t} + \sum_{k}\beta_k\, \tilde\chi_{k,ij,t}, \qquad u_{ij,t} = u_{ji,t}$$

Es lo que dos actores sacan de estar juntos, igual para los dos: suma complementariedad, amenaza común, confianza e inercia, y resta distancia de fines y costo de exposición; los choques suman su propio término escalado (sección de choques). $\bar u_{ij,t}$ es esta misma utilidad sin la suma de choques. Los seis pesos valen 1 por regla y no se ajustan para que salga el catálogo. Con los seis en 0 la utilidad vale 0 en todos los pares, todo empata y la regla «en un empate, se queda» congela la partición inicial: eso no es «sin alianzas»; el neutro del juego es M8 apagado. Desde el 8-dic, cuando hay que distinguirla de la que incluye el arrastre (M8.25), esta utilidad se escribe $\ddot u_{ij,t}$; con $w_{Y} = 0$ son la misma.

**M8.4 · Escala fija de cada término** · regla · peldaño 5

$$\tilde R = \operatorname{clip}_{[-3,\,3]}\!\left(\frac{R - m^{0}_{a}(R)}{s^{0}_{a}(R)}\right), \quad \tilde T = \operatorname{clip}_{[-3,\,3]}\!\left(\frac{T - m^{0}_{a}(T)}{s^{0}_{a}(T)}\right), \quad \tilde D = \operatorname{clip}_{[0,\,3]}\!\left(\frac{D}{s^{0}_{a}(D)}\right), \quad \tilde X = \operatorname{clip}_{[0,\,3]}\!\left(\frac{X}{s^{0}_{a}(X^{\text{ref}})}\right)$$

Cada término se lleva a una escala común con una mediana $m^{0}_{a}$ y una escala $s^{0}_{a}$ que se calculan **una sola vez**, con todos los pares y años de 1970-2012, por separado para la arena nacional y para las subregiones ($a$), y se guardan como constantes en `datos/`: nunca se recalculan en una corrida. $s^{0}_{a}$ es el cuantil 0,95 de la distancia a la mediana (de la distancia a cero para $D$ y $X$); si sale 0 (por ejemplo, si casi todos los pares tienen $T = 0$), se usa la desviación estándar de la ventana, y si también es 0, el término vale 0 y se reporta. La exposición se escala con $X^{\text{ref}}$, la misma $X$ calculada con valores de referencia fijos ($\bar\pi^{J}_{\text{ref}} = 0{,}070$, $\kappa^{J} = 1$, $f_{FP} = 0$, $\tilde P = 1$): así el rango de $\bar\pi^{J}$ sí mueve el término y no se cancela con la escala. Los recortes, a tres escalas, impiden que un valor fuera de la ventana (una renta tres veces mayor, una detección mucho más alta) domine la utilidad sin tope. La ganancia se mide contra la de un socio típico, que es el costo de oportunidad de aliarse; los costos se miden desde cero. La prueba de escritorio muestra las dos trampas que esto evita: si la escala se recalcula cada año, la detección deja de pesar, y si la ganancia se mide desde cero, la suma sobre muchos socios empuja a grupos enormes.

**M8.5a · Recursos en una escala común** · regla · peldaño 5

$$\hat x^{a}_{i,t} = \min\!\left(1,\ \frac{x^{a}_{i,t}}{Q^{0}_{0{,}95}(x^{a})}\right), \qquad a \in \mathcal{A} = \{\text{votos},\ \text{coerción},\ \text{renta},\ \text{legitimidad},\ \text{acceso},\ \text{movilización},\ \text{audiencia}\}$$

Antes de sumar, cada recurso se lleva a [0, 1] con su propio cuantil 0,95 de 1970-2012, congelado, porque vienen en unidades distintas: curules, probabilidades de dominio, pesos constantes, índices. Sin este paso la suma la dominaría el recurso de mayor magnitud, las rentas en pesos.

**M8.5 · Complementariedad de recursos** · identidad sobre datos · peldaño 1 (los recursos) y 5 (la regla de necesidades)

$$R_{ij,t} = \tfrac{1}{2}\left(\frac{\sum_{a \in \mathcal{A}} y^{a}_{i}\, \hat x^{a}_{j,t}}{\sum_{a \in \mathcal{A}} y^{a}_{i}} + \frac{\sum_{a \in \mathcal{A}} y^{a}_{j}\, \hat x^{a}_{i,t}}{\sum_{a \in \mathcal{A}} y^{a}_{j}}\right)$$

Es qué parte de lo que cada uno busca tiene el otro, promediado entre los dos: votos a cambio de protección, renta a cambio de seguridad, legitimidad a cambio de acceso. Dividir por las necesidades de cada uno evita premiar a los actores que buscan muchas cosas, y deja $R$ entre 0 y 1. Las necesidades $y$ valen 0 o 1, salen de la columna «Busca» de la tabla 2.4 de la arquitectura y se fijan antes de calibrar, con una regla única para llevar cada necesidad a un recurso: seguridad → coerción; agenda, cuotas, cargos, contratos, impunidad, protección frente al Estado, normas, información, servicios y negociación → acceso; pauta → renta. Las rentas se valoran al precio de referencia (la media de 1970-2012): el precio del año entra solo por el término de choque económico externo.

| Tipo de actor | Tiene ($x$, y de qué motor viene) | Busca ($y$) |
|---|---|---|
| Gobierno nacional | Acceso al Estado (1 por definición), coerción (probabilidad de dominio estatal, $\pi^{E}$ de M4), legitimidad ($L$ de M6) | Votos, legitimidad, coerción (seguridad) |
| Bancada o partido | Votos (curules, M5) | Acceso (cuotas, cargos, contratos), votos |
| Gobierno local y élite regional | Acceso local (SGP, SGR y regalías, M3), votos (M5), renta de la tierra (sin productor definido: «sin dato») | Renta, votos, coerción (seguridad) |
| Fuerza pública local | Coerción ($\pi^{E}$ de M4) | Legitimidad (resultados), coerción (seguridad) |
| Gremios y empresas | Renta (valor agregado del sector, M2) | Acceso (normas e impuestos), coerción (seguridad) |
| Sindicatos y movimientos | Movilización (protesta, M5; densidad organizativa, M7), votos | Acceso (agenda) |
| Organizaciones civiles y étnicas | Legitimidad local y movilización (densidad organizativa y recursos de cooperación, M7) | Coerción (seguridad), acceso (servicios) |
| Medios | Audiencia (M7) | Renta (pauta), acceso (información) |
| Iglesias | Legitimidad y fieles (afiliación, M7) | Acceso (agenda) |
| Armado insurgente | Coerción (probabilidad de disputar o dominar, $\pi^{D_k} + \pi^{A_k}$ de M4), renta (coca y oro de M4 en sus zonas de dominio) | Renta, legitimidad, acceso (negociación) |
| Armado contrainsurgente y sucesores | Coerción, renta y votos coaccionables (electores bajo su dominio, M4) | Acceso (contratos, impunidad), renta, legitimidad |
| Crimen organizado | Renta (M4), coerción ($\pi$ de M4) | Acceso (protección frente al Estado), coerción |

**M8.6 · Amenaza común** · identidad sobre datos · peldaño 1 (los insumos) y 5 (la forma)

$$T_{ij,t} = \frac{1}{\lvert\mathcal{N}_{r,t}\rvert - 2}\sum_{k \in \mathcal{N}_{r,t}\setminus\{i,j\}} \theta_{ik,t-1}\,\theta_{jk,t-1}, \qquad \theta_{ik,t} = \sum_{u \in r} w_{u}\, \pi^{i}_{u,t}\, \pi^{k}_{u,t}$$

Dos actores ganan con juntarse si un mismo tercero los amenaza a los dos. La amenaza $\theta_{ik}$ es el solapamiento territorial de $i$ y $k$ en la arena: con las probabilidades de cada estado de control que exporta M4, $\pi^{i}_{u}$ es la de que $i$ dispute o domine la unidad $u$ (para el Estado, $\pi^{E} + \sum_k \pi^{D_k}$; para un tipo armado $k$, $\pi^{D_k} + \pi^{A_k}$), y $w_u$ es el peso de población de la unidad. Es la única amenaza que hoy tiene productor: la violencia contra actores sin territorio en M4 (organizaciones, movimientos, bancadas) no la exporta ningún motor, y para ellos $\theta$ vale 0 con esa advertencia. $T$ es la media sobre los terceros, no la suma, para que no crezca con el tamaño de la arena (con la suma, la nacional, de 30 a 40 jugadores, tendría un $T$ de 3 a 4 veces mayor que una subregión de 11 con la misma densidad de amenazas); con menos de tres jugadores, $T = 0$. Un caso observado, de segunda mano: la cooperación entre dos guerrillas desde 2008 «por enemigos comunes» (perfil de `mapping-militants-stanford`, nota H6).

**M8.7 · Distancia de fines** · identidad sobre datos · peldaño 1 (con datos) y 5 (sin datos)

$$D_{ij,t} = \lvert \xi_{i,t-1} - \xi_{j,t-1}\rvert + e_{ij}\,\frac{1}{\lvert\mathcal{R}(r)\rvert}\sum_{r' \in \mathcal{R}(r)} \Lambda\!\left(F_{ir',t-1}\right)\Lambda\!\left(F_{jr',t-1}\right), \qquad \lvert \xi_i - \xi_j\rvert = 1 - \sqrt{1 - \hat P\!\left(d^{\text{med}}_{ij}\right)} \ \ \text{si hay posición medida}$$

Pesa contra la alianza lo lejos que están los fines: la posición política $\xi$ y el choque por el control exclusivo del mismo territorio. Sin posición medida, cada actor recibe una posición $\xi_i \sim \mathcal{U}[0, 1]$ al empezar la corrida, fija toda la corrida: la distancia entre dos posiciones así es una distancia de verdad (cumple la desigualdad triangular, que la versión anterior, con distancias sorteadas par por par, violaba en la mitad de las tríadas) y tiene media 1/3. Con posiciones medidas (las votaciones del Senado de 2017-2024, `datosgov-senado-votaciones-plenaria`), la distancia medida $d^{\text{med}}$ se pasa por su percentil $\hat P$ entre los pares medidos del año y por la inversa de la distribución de la distancia entre dos uniformes: así tiene la misma distribución antes y después de 2017 y el término no salta cuando llegan los datos. En el territorio, $F$ es la favorabilidad de controlar de M4, que viene en desviaciones estándar y se lleva a (0, 1) con la logística $\Lambda$; $e_{ij} = 1$ entre armados y entre armado y Estado, y 0 en los demás pares; y el término se promedia sobre las subregiones de la arena, $\mathcal{R}(r)$ (una en una subregión, todas en la nacional), para que no crezca con su número. La marca «sin evidencia» de la posición sorteada viaja con el resultado. V-Party (hasta 13 partidos colombianos con años codificados por verificar, solo la dimensión económica izquierda-derecha, 1970-2019) y PELA-USAL (1994-2021; las legislaturas de Colombia no se verificaron) piden registro (pregunta 2).

**M8.8 · Costo esperado de exposición** · decisión (sanción esperada) · peldaño 5 (las cotas son datos; el valor para una alianza no está medido)

$$X_{ij,t} = \mathbf{1}[c_{ij,t}=1]\;\bar\pi^{J}\,\kappa^{J}_{t-1}\,\nu^{M}_{r,t}\,\left(1 - f_{FP}\right)\tilde P_{ij}, \qquad f_{FP} = \frac{\Pr(\text{condena} \mid \text{sin alianza})}{\Pr(\text{condena} \mid \text{alianza})}$$

Es lo que se espera perder por una alianza ilícita: que los medios la revelen ($\nu^{M}$, capacidad de los medios de la subregión, de 0 a 1, de M7) y que la justicia condene ($\bar\pi^{J}$, la probabilidad de condena con la capacidad judicial de referencia, por la capacidad relativa $\kappa^{J}$ del año anterior), por la pena relativa $\tilde P$. $\kappa^{J}$ es la condena por procesado de la serie $c$ que M0 arma con `fgn-procesados-v3` desde 2010 (antes, con el WGI de estado de derecho como instrumento, como la lee M6), dividida por la de las cohortes de 2014-2017; vale 1 sin dato (antes de 1996), y las cohortes con menos de 9 años, que están truncadas, se reemplazan por la última que ya maduró. Así $\bar\pi^{J}$ y $\kappa^{J}$ no cuentan dos veces la etapa judicial. Los falsos positivos bajan el costo de forma multiplicativa: si a quien no se alía lo condenan con una fracción $f_{FP}$ de la probabilidad de quien sí se alía, aliarse cuesta $1 - f_{FP}$ veces lo que parece. La versión anterior restaba $f_{FP}$ de $\nu^{M}$, que es un índice y no una probabilidad: dejaba una zona en que $X = 0$ aunque hubiera detección. Las alianzas legales no llevan este costo. El rezago entre el pacto y la condena (de 7 a 11 años para congresistas y unos 20 para un alcalde, nota F12A) no se descuenta en el costo de la base (va como variante), pero sí en el registro (M8.23).

**M8.9 · Confianza acumulada** · dinámica · peldaño 5

$$C_{ij,t} = \omega_{ij}\,\mathcal{L}_{t-1} + \frac{1}{L}\sum_{n=1}^{L}\left(\hat A_{ij,t-n} - B_{ij,t-n}\right), \qquad B_{ij,t} = \hat A_{ij,t-1}\,(1 - \hat A_{ij,t})$$

La confianza sube con los años de alianza efectiva (mismo grupo y utilidad positiva) en los últimos $L$ y baja con cada ruptura. Entre el Estado y las organizaciones civiles ($\omega_{ij} = 1$) parte además de la legitimidad $\mathcal{L}$ que calcula M6 (su $L$, del año anterior; aquí $L$ es la memoria); en los demás pares, $\omega_{ij} = 0$. El rango que se puede alcanzar va de $-1/L$ (−0,25 con $L = 4$: cada ruptura exige un año de alianza antes, así que en la ventana solo una puede caer sin su año de alianza) a $1 + \mathcal{L} \le 2$. Antes del primer año de cada arena, la historia es la partición inicial repetida ($\hat A$ la inicial, $B = 0$).

**M8.10 · Inercia** · identidad · peldaño 5

$$I_{ij,t} = \hat A_{ij,t-1}$$

Si ya eran aliados efectivos, seguir juntos vale un punto más para los dos. Depende solo del año anterior, así que dentro del año es fija y no rompe la simetría. Con la confianza forma una banda de histéresis de $w_C\,C_{\max} + w_I$, de 2 a 3 términos con los pesos centrales: una alianza rota no se rehace hasta que sus fundamentos superen esa banda (debilidades). Con el arrastre (M8.25) la banda suma hasta $w_{Y}$ más.

### El equilibrio

**M8.11 · Lo que un actor saca de un grupo** · identidad · peldaño 5

$$U_{i}(S) = \sum_{j \in S \setminus \{i\}} u_{ij,t}, \qquad U_i(\{i\}) = 0$$

Lo que un actor saca del grupo $S$ al que pertenece es la suma de lo que saca con cada miembro; solo, saca cero.

**M8.12 · Potencial** · identidad · peldaño 5

$$\Phi(\Pi) = \sum_{S \in \Pi}\ \sum_{\{i,j\} \subseteq S} u_{ij,t}, \qquad U_i(S'\cup\{i\}) - U_i(S) = \Phi(\Pi') - \Phi(\Pi)$$

$S$ es el grupo actual de $i$, $S'$ el grupo al que se pasa (sin $i$) y $\Pi'$ la partición después del cambio. Como cada par gana lo mismo, lo que gana un actor al cambiarse de grupo es exactamente lo que sube el potencial. Por eso el juego es potencial (Monderer y Shapley 1996), siempre existe una partición estable de Nash (Bogomolnaia y Jackson 2002) y las mejores respuestas llegan a ella en un número finito de pasos. En un juego hedónico general puede no haber ninguna (Ballester 2004). El arrastre de M8.25 es un término de pares, simétrico y fijo dentro del año, así que esta identidad sigue valiendo (prueba de escritorio del 8-dic: diferencia máxima de $6 \times 10^{-15}$ en 3.000 movimientos con $w_{Y}$ de 0,5 a 2).

**M8.13 · Mejores respuestas** · decisión · peldaño 5

$$S_i \leftarrow \underset{S \in \Pi \cup \{\varnothing\}}{\arg\max}\; U_i\!\left(S \cup \{i\}\right) \qquad \text{hasta que} \qquad U_i(S_i) \ge U_i(S \cup \{i\}) - \varepsilon \ \ \forall i,\ \forall S \in \Pi \cup \{\varnothing\}$$

Por turnos, en un orden al azar que sale del generador propio de M8, cada actor se pasa al grupo (o a quedarse solo) que más le da, si gana más que la tolerancia $\varepsilon = 10^{-9}$; en un empate, se queda. Se para cuando nadie quiere moverse, con un tope de $V_{\max} = 1.000$ vueltas: esa partición es estable de Nash. En la prueba de escritorio bastaron de 2 a 6 vueltas.

**M8.14 · Escoger el equilibrio** · regla · peldaño 5

$$\Pi^{*}_{r,t} = \underset{k = 1,\dots,K_{r,t}}{\arg\max}\ \Phi\!\left(\Pi^{(k)}_{r,t}\right), \qquad K_{r,t} = \max\!\left(20,\ \lvert\mathcal{N}_{r,t}\rvert\right)$$

Puede haber varias particiones estables. Se hacen $K$ arranques, al menos 20 y al menos tantos como jugadores (la mitad desde la partición del año anterior con órdenes al azar y la mitad desde particiones al azar), se toma la de mayor potencial y se publica qué fracción de arranques llegó a ella. En los juegos potenciales con errores pequeños de tipo logit, los estados que sobreviven a la larga son los que maximizan el potencial (Blume 1993, cita de método que no está en el catálogo); los arranques solo buscan ese máximo, sin garantía de encontrarlo. Si en la arena nacional el máximo no se repite entre lotes de semillas, se añade un recocido simulado (aceptar un cambio que baja el potencial con probabilidad $e^{\Delta\Phi/T}$, con $T$ que baja hasta 0; Kirkpatrick y otros 1983).

**M8.15 · Pruebas de cada corrida** · regla · peldaño 5

$$\text{ARI}\!\left(\Pi^{*,(1)}_{r,t},\ \Pi^{*,(2)}_{r,t}\right) \ge 0{,}9 \ \ \lor\ \ \frac{\lvert \Phi^{(1)} - \Phi^{(2)}\rvert}{\lvert \Phi^{(1)}\rvert} \le 0{,}01, \qquad \delta_{\text{pares}} = \frac{\#\left\{(i,j) : S_i \ne S_j,\ u_{ij} > U_i(S_i),\ u_{ij} > U_j(S_j)\right\}}{\#\left\{(i,j) : S_i \ne S_j\right\}}, \qquad \eta^{-} = \frac{\#\left\{(i,j) : A_{ij} = 1,\ u_{ij} < 0\right\}}{\#\left\{(i,j) : A_{ij} = 1\right\}}$$

Se publican cuatro cosas. (1) Las vueltas máximas y la tolerancia: la convergencia la garantiza el teorema del potencial, así que una arena-año que no converja dentro del tope es un error de implementación, no un dato del modelo. (2) La unicidad: la partición escogida con dos lotes de semillas debe coincidir (índice de Rand ajustado, ARI, de 0,9 o más; Hubert y Arabie 1985) o diferir en potencial en 1 % o menos, en al menos 95 % de las arenas-año; exigir la misma partición exacta fallaría con 30 a 40 jugadores aunque las candidatas fueran casi igual de buenas. (3) $\delta_{\text{pares}}$, la fracción de pares en grupos distintos que querrían irse juntos: una prueba de bloqueo por pares al estilo de Jackson y Wolinsky (1996), no su teorema. (4) $\eta^{-}$, la fracción de pares del mismo grupo con utilidad negativa, que mide cuánto pesa la transitividad de los grupos. $\delta_{\text{pares}}$ y $\eta^{-}$ no se exigen; si su denominador es 0 (un solo grupo o un solo actor; nadie junto), valen «no aplica». Con el arrastre prendido las cuatro pruebas corren igual (la partición sigue siendo estable de Nash) y se agrega el tamaño de las olas (M8.26).

### El Congreso

**M8.16 · Gabinetes ganadores aceptables** · regla · peldaño 1 (curules) y 5 (la regla)

$$\mathcal{W}_t = \left\{ G \subseteq \mathcal{B}_t \;:\; g \in G,\ \ \sum_{b \in G} s_{b,t} > q_t,\ \ u_{gb,t} + \lambda\,\sigma_b(G) \ge 0\ \ \forall b \in G\setminus\{g\} \right\}, \qquad \sigma_b(G) = \frac{s_{b,t}}{\sum_{b' \in G} s_{b',t}}$$

Un gabinete sirve si suma estrictamente más que el umbral $q_t$ (más de la mitad de las curules para las leyes ordinarias; el registro de reglas de M1 lo sube para otras normas) y si cada bancada acepta: lo que gana con el gobierno, más su participación proporcional dentro del gabinete (Gamson) por $\lambda$, no es negativo. La versión anterior, con «al menos», dejaba pasar un gabinete de la mitad exacta, que no es mayoría. $g$ es la bancada del gobierno, $s_{b,t}$ la fracción de curules de cada bancada y $\lambda$ lo que valdría el gabinete entero para una bancada que fuera todo el gabinete. La aceptabilidad no es monótona (sumar una bancada baja la participación de las demás y puede volverlas inaceptables), así que se enumeran los $2^{B-1}$ gabinetes que incluyen al gobierno. La cuota proporcional es una regla; la razón de Gamson observada se valida, no se impone.

**M8.17 · Gabinete mínimo ganador, con banda** · decisión · peldaño 5

$$G^{*}_{t} = \underset{G \in \mathcal{W}^{\delta}_t}{\arg\max}\ \sum_{b \in G\setminus\{g\}} u_{gb,t}, \qquad \mathcal{W}^{\delta}_t = \left\{ G \in \mathcal{W}_t : \sum_{b \in G} s_{b,t} \le \min_{G' \in \mathcal{W}_t}\sum_{b \in G'} s_{b,t} + \delta_s \right\}$$

El gobierno reparte poco (Riker 1962), pero no al pie de la letra: entre los gabinetes aceptables que suman a lo sumo $\delta_s$ curules más que el más chico (3 curules, por regla), escoge el más afín. Con la regla de Riker pura, el gabinete es una función discontinua de las curules y cualquier diferencia pequeña de M5 cambia toda la composición y las cuotas: en la prueba de escritorio, mover una curul entre dos bancadas que no son del gobierno cambia el gabinete en 67 % de los casos con «al menos la mitad», en 29 % con mayoría estricta y en 5,5 % con la banda. Se publica cuánto cambia $G^{*}$ con ±2 curules.

**M8.18 · Apoyo legislativo** · identidad · peldaño 1 y 5

$$L^{*}_{t} = G^{*}_{t} \cup \left\{\, b \in \mathcal{B}_t : u_{gb,t} \ge 0 \,\right\}, \qquad s^{G}_t = \sum_{b \in G^{*}_{t}} s_{b,t}, \qquad s^{L}_t = \sum_{b \in L^{*}_{t}} s_{b,t}$$

Al gabinete se suman las bancadas que apoyan sin cuota porque les conviene. $s^{G}_t$ es la cuota de curules del gabinete (los partidos con ministro, la que M5.4 usa) y $s^{L}_t$ la del apoyo legislativo completo (la que mide `coalicion_senado_inicio`); M5, dueño de la cuota que leen los demás motores, escoge cuál usa. Si ningún gabinete es aceptable, el gobierno queda en minoría ($G^{*}_t = \{g\}$). Esto deja ver lo que muestran los datos: gabinetes pequeños con apoyos grandes y muchos ministros «sin partido», con dos medidas distintas: 64 % a 76 % de los ministro-días en los dos gobiernos de 2002-2010 y en el de 2018 (`h2-prescab-colombia-gabinetes-1958-2018`), y 52 % a 62 % de los ministros en la foto de julio de 2003-2010 y de 2019-2025 (`h2-whogov-4-0-gabinetes-1966-2025`). En la arena nacional, el gobierno y su apoyo juegan después como un solo actor, cuya utilidad con un tercero es la suma de las de sus miembros.

### Lo que entrega

**M8.19 · Multiplicador del voto (la única cifra)** · salida, efecto medido · peldaño 2

$$\ln m_{b,d,t+1} = \mu \sum_{r} w_{d,r}\, \hat A^{\text{contra}}_{b,r,t}\,\delta^{\text{contra}}_{r,t-1}, \qquad v^{\prime}_{b,d,t+1} = \frac{m_{b,d,t+1}\, v_{b,d,t+1}}{\sum_{b'} m_{b',d,t+1}\, v_{b',d,t+1}}$$

Donde el actor político local del bloque $b$ de M5 es aliado efectivo de un armado contrainsurgente ($\hat A^{\text{contra}} = 1$) que domina la subregión ($\delta^{\text{contra}}$, la probabilidad de dominio de M4 ponderada por población), los momios del voto de ese bloque se multiplican por $e^{\mu}$, en proporción a la población de esas subregiones dentro del departamento ($w_{d,r}$). Lo aplica M5 el año siguiente sobre el voto coaccionable que trae M4 (M5.3): $v_{b,d}$ es la parte del bloque $b$ en ese voto del departamento $d$, y M5 agrega después los departamentos a sus bloques nacionales. La forma multinomial conserva la suma en 1 y está definida aunque un bloque tenga 0 o 1; con un solo bloque afectado equivale a $v' = m v/(1 - v + m v)$. La versión anterior sumaba $\ln m$ a cada logit por separado: con dos bloques afectados la suma dejaba de ser 1, y en 0 o 1 el logit no existe. No toca el voto presidencial, porque M5 no lleva voto presidencial por departamento. Supuesto declarado: el bloque del brazo local recoge el voto de terceros partidos que mide el estudio del patrón 25. Con $\mu = 0$ no pasa nada.

**M8.19a · Lo que entrega en historia + Δ** · salida · peldaño 2 ($\mu$) y 1 (lo observado)

$$\ln m^{\Delta}_{b,d,t+1} = \mu \sum_{r} w_{d,r}\left(\hat A^{\text{contra,cf}}_{b,r,t}\,\delta^{\text{contra,cf}}_{r,t-1} - \hat A^{\text{contra,base}}_{b,r,t}\,\delta^{\text{contra,base}}_{r,t-1}\right), \qquad z^{\text{usado}}_{t} = z^{\text{obs}}_{t} + \left(z^{\text{cf}}_{t} - z^{\text{base}}_{t}\right), \quad z \in \{s^{G},\ s^{L},\ \sigma_{b}\}$$

Con M8 prendido no hay cuña que lleve la coalición simulada y el multiplicador a la historia, así que en historia + Δ M8 entrega diferencias: el multiplicador sale de la diferencia entre la corrida contrafactual y la base (con la misma semilla y los mismos parámetros), y la coalición es la observada más esa diferencia. En la corrida base las dos diferencias valen 0 y M5 reproduce la historia, que es una prueba de la validación. En modo estructura, el de la calibración de $\mu$, el multiplicador entra en nivel (M8.19).

**M8.20 · Multiplicador del control del territorio** · salida · peldaño 5

$$\ln m^{T}_{k,u,t} = \mu_{T}\, \hat A^{\text{pol},k}_{r(u),t}, \qquad k = \text{contrainsurgente}$$

La misma alianza (un actor político local aliado efectivo del armado contrainsurgente en la subregión $r(u)$) entraría a M4 restando $\ln m^{T}_{k,u,t}$ en el índice de pérdida del dominio de ese armado ($\eta_{A_k \to D_k}$ de M4.8), en cada unidad $u$: $\mu_T > 0$ favorece la permanencia del armado (integración del 5-dic: M4 lo aplicaba ahí con el signo contrario y esta ecuación lo ponía en M4.7; ahora las dos dicen lo mismo). La versión anterior hablaba de un «riesgo de perder el control» $h$ que M4 no tiene (su $h$ es la tasa de homicidios) y que, multiplicado, podía pasar de 1. Nadie ha medido este efecto: por la sección 2.5 de la arquitectura, en lo publicado M8 no le entrega ningún multiplicador a M4 (un multiplicador de 1 diría que aliarse da lo mismo que no aliarse), y por la regla 5 el efecto no es cero: en la exploración, $\mu_T$ se recorre en [−2,303; 2,303], marcado «sin evidencia» y con calidad baja. Daly (2021) da una dirección, sin cifra y en otra variable: menos inseguridad y crimen donde gana el alcalde ligado a un armado; el efecto en el control lo mediría su base de alcaldes (pregunta 1).

**M8.21 · Semáforo** · salida · peldaño 5

$$p_{ij,r,t} = \frac{1}{E}\sum_{e=1}^{E} \hat A^{(e)}_{ij,r,t}, \qquad h_{ij,r,t+1} = \frac{\sum_{e} B^{(e)}_{ij,r,t+1}}{\sum_{e} \hat A^{(e)}_{ij,r,t}}, \qquad \text{banda} = \begin{cases} \text{baja} & p < 1/3 \\ \text{media} & 1/3 \le p < 2/3 \\ \text{alta} & p \ge 2/3 \end{cases}$$

El semáforo es la frecuencia de alianza efectiva en el ensamble: la fracción de corridas (juegos de parámetros, semillas y sorteos de lo que no tiene dato) en que los dos están en el mismo grupo y con utilidad positiva. No es una probabilidad: casi todos los parámetros son rangos sin estimar, así que $p$ es una frecuencia bajo los rangos declarados, y una banda «alta» refleja en parte cómo se escogieron. La versión anterior contaba el mismo grupo ($A$), y como los grupos son transitivos marcaba como aliados a pares con utilidad negativa, incluso a enemigos armados; el grupo se publica aparte. Junto a cada celda va el riesgo de ruptura condicional $h$: entre las corridas en que el par está aliado este año, la fracción en que se rompe el siguiente (no se calcula si no está aliado en ninguna; la versión anterior daba una fracción incondicional, menor que $p$ por construcción). Se publica en tres bandas, con la clase legal, el peldaño y la regla de publicación de cada clase. El ensamble para decidir es un hipercubo latino de 50 puntos sobre los rangos [bajo, alto] (McKay y otros 1979), por 5 semillas y 4 sorteos de lo que no tiene dato; se publica la sensibilidad de la banda a cada rango y se marcan las celdas que cambian de banda al ensanchar uno. Los cortes (1/3 y 2/3) son una regla de reporte que se fija en `datos/patrones.json` antes de calibrar.

**M8.22 · Motivos de cada alianza (Q5)** · identidad · peldaño 5

$$u_{ij,t} = \underbrace{w_R\tilde R + w_T\tilde T}_{\text{ganancia}} \;-\; \underbrace{w_D\tilde D}_{\text{fines}} \;-\; \underbrace{w_X\tilde X}_{\text{exposición}} \;+\; \underbrace{w_C C + w_I I}_{\text{historia}} \;+\; \underbrace{\textstyle\sum_k \beta_k \tilde\chi_k}_{\text{choques}}$$

Como la utilidad es una suma, cada alianza se parte sin residuo en lo que la empuja y lo que la frena; no hace falta repartir con valores de Shapley.

### Lo que se observa

**M8.23 · Registro en el catálogo** · observación · peldaño 5

$$\Pr\!\left(\text{registro}_{ij,t} = 1 \mid \hat A_{ij,t} = 1\right) = \rho_{c_{ij}}(t), \qquad \Pr\!\left(\text{registro}_{ij,t} = 1 \mid \hat A_{ij,t} = 0\right) = f_{FP}\,\rho_{1}(t)\,\mathbf{1}[c_{ij} = 1], \qquad \rho_{1}(t) = \bar\rho_{1}\,\operatorname{clip}_{[0,\,1]}\!\left(\frac{2026 - t - 7}{20 - 7}\right)$$

El catálogo no ve todas las alianzas. Una ilícita entra solo con fallo o informe oficial (10 de los 38 hechos ilícitos del catálogo, 26 %, se sostienen en un informe oficial y no en un fallo), y llega tarde: entre el pacto y la condena pasan de 7 a 11 años en los congresistas y unos 20 en un alcalde (nota F12A, cinco casos). Por eso la tasa de registro de lo ilícito depende de la edad del hecho al corte de 2026: con un rezago repartido entre 7 y 20 años, un pacto de 2018 tiene 0,08 veces la tasa plena, uno de 2010, 0,69, y uno de 2006 o antes, la tasa plena $\bar\rho_{1}$. Sin ese factor el modelo «aprendería» que las alianzas ilícitas desaparecieron después de 2013, porque desde entonces no hay ninguna cerrada en el catálogo. Las tasas de las demás clases ($\rho_{2}$ a $\rho_{4}$) no dependen del tiempo. Las alianzas del modelo se pasan por esta tasa antes de compararlas con el catálogo. Así tampoco «aprende» que la única alianza político-armada es la contrainsurgente: de los hechos con respaldo de fallo, 20 involucran a paramilitares y 1 a guerrillas, y esa diferencia es en parte de lo que procesaron las cortes.

### El arrastre entre actores (8-dic)

Pedido del 8-dic: el efecto de arrastre en la formación de alianzas y coaliciones, con una red entre actores autosimilar (F1) y cascadas de umbrales heterogéneos (F3). Es un término más de la utilidad, simétrico y fijo dentro del año: el juego sigue siendo potencial y sigue habiendo partición estable. Sigue siendo un semáforo (D5): no hay cifras nuevas. Con $w_{Y} = 0$ es exactamente lo de hoy. M8.27 es el peso aleatorio (A1) de los enlaces de conducta que entran a M8.

**M8.24 · Red entre actores: a quién mira cada uno (F1)** · regla · peldaño 5

$$w_{ik,t}=\frac{\left(d_{ik}+d_{0}\right)^{-\alpha_{N}}}{\sum_{l\in\mathcal N_{r,t}\setminus\lbrace i\rbrace}\left(d_{il}+d_{0}\right)^{-\alpha_{N}}},\qquad d_{ik}=D_{\ell(i,k)}=D_{1}\,r^{\ell(i,k)-1},\qquad \ell(i,k)=\begin{cases}1&\text{mismo tipo}\\ 2&\text{otro tipo del mismo bloque}\\ 3&\text{otro bloque}\end{cases}$$

Cada actor mira a los demás de su arena con un peso que cae como una potencia de la distancia de árbol, con la misma regla en cada nivel (F1, `M10.F1`): el nivel 1 son los actores de su mismo tipo (dos bancadas, dos armados del mismo tipo), el 2 los de otro tipo del mismo bloque y el 3 los de otro bloque; $d_{ik} = D_{1} r^{\ell - 1}$ con $D_{1} = d_{0} = 1$ y $r = 2$ (regla). Los bloques son tres y salen de los tipos de M8.1: político-institucional (gobierno nacional y local, bancadas, actores políticos locales y fuerza pública local), armado (insurgentes, contrainsurgentes y sucesores, crimen organizado) y social y económico (gremios, empresas, sindicatos, movimientos, organizaciones civiles y étnicas, iglesias y medios). Hoy M8 no copia a nadie, así que no hay una vecindad de hoy ($W^{0} = 0$): en la forma de F1 queda solo la parte lejana ($\zeta_{i} = 1$) y el neutro no es $\alpha = \infty$ sino $w_{Y} = 0$ (M8.25), que apaga el uso de la red. Con $\alpha_{N}$ grande solo cuentan los de la distancia más corta (los del mismo tipo o, si no hay, los del bloque); con $\alpha_{N} = 0$ cada actor pesa igual. Las filas suman 1, nadie se mira a sí mismo y los pesos son no negativos. Ninguna distancia está medida en Colombia (peldaño 5). Variantes: pesar por los recursos de cada actor (M8.5a), la distancia entre las posiciones $\xi$ de M8.7 o la territorial entre las subregiones de presencia.

**M8.25 · Arrastre con umbrales heterogéneos (F3)** · decisión · peldaño 5

$$\begin{gathered} Y_{ij,t}=\tfrac{1}{2}\left(\frac{\sum_{k\neq i,j}w_{ik,t}\,\hat A_{jk,t-1}}{1-w_{ij,t}}+\frac{\sum_{k\neq i,j}w_{jk,t}\,\hat A_{ik,t-1}}{1-w_{ji,t}}\right),\qquad \chi^{\text{arr}}_{ij,t}=\mathbf{1}\left[Y_{ij,t}>0,\ Y_{ij,t}\ge\tfrac{1}{2}\left(\theta_{i}+\theta_{j}\right)\right],\qquad \theta_{i}\sim\mathcal U[0,1] \\ u_{ij,t}=\ddot u_{ij,t}+w_{Y}\,\chi^{\text{arr}}_{ij,t}\,\mathbf{1}\left[\ddot u_{ij,t}>0\right],\qquad \ddot u_{ij,t}=\text{la utilidad de M8.3},\qquad w_{Y}=0\ \Rightarrow\ u_{ij,t}=\ddot u_{ij,t} \end{gathered}$$

El efecto de arrastre: a un par le conviene más aliarse cuando los aliados de sus aliados ya están con el otro. $Y_{ij,t}$ es la fracción de la red de $i$ que el año anterior era aliada efectiva de $j$ (y al revés), promediada, así que es simétrica y está entre 0 y 1; se divide por $1 - w_{ij,t}$ para que el otro miembro del par no cuente en la red. Cada actor tiene un umbral $\theta_{i}$ y el arrastre se enciende cuando $Y$ pasa el umbral medio del par: son los umbrales heterogéneos de F3 (`M10.F3`) con la mezcla uniforme completa ($\eta = 1$, el caso crítico), porque M8 no tiene umbrales de hoy que mezclar; no hay umbrales medidos de élites ni de armados (los de González-Bailón y otros 2011 son de protesta en España). Entonces la utilidad del par sube $w_{Y}$, **solo si ya era positiva** (la puerta de signo). La cascada de F3 corre entre años y no dentro del año: la iteración monótona dentro del año de F3 rompería la simetría de pares, y con ella el juego potencial; con el año anterior, una alianza nueva sube el arrastre de los vecinos de red al año siguiente, que cruzan su umbral según $\theta$, y con umbrales heterogéneos las olas son de tamaño muy desigual. Cuatro propiedades, todas comprobadas en la prueba de escritorio del 8-dic: (1) $u$ sigue siendo simétrica y no cambia dentro del año (usa el año anterior, como la inercia de M8.10), así que el juego sigue siendo potencial exacto y M8.12 a M8.14 valen sin cambio; (2) el signo de ningún par cambia ($u > 0$ si y solo si $\ddot u > 0$), así que los aliados efectivos, el costo de exposición y la rivalidad armada no se alteran por la puerta; (3) $\lvert u - \ddot u \rvert \le w_{Y}$; (4) sin aliados previos $Y = 0$ y el arrastre no arranca solo. Sin la puerta de signo (arrastre aditivo en todos los pares), la prueba de escritorio dejaba a los dos armados rivales como aliados efectivos en 15 % de los años con $w_{Y} = 1$ y en 52 % con $w_{Y} = 2$, contra 0 % sin arrastre: la puerta es indispensable. Con el arrastre, la banda de histéresis de M8.10 suma hasta $w_{Y}$ más.

**M8.26 · Olas de arrastre y lo que le agregan al semáforo** · regla de reporte · peldaño 5

$$S^{\text{ola}}_{r,t}=\tfrac{1}{2}\sum_{i\neq j}\mathbf{1}\left[\hat A_{ij,r,t}=1,\ \hat A_{ij,r,t-1}=0\right],\qquad \hat\tau=1+n\Big/\sum_{m=1}^{n}\ln\frac{S^{\text{ola}}_{(m)}}{S^{\text{ola}}_{\min}},\qquad \Delta p_{ij,r,t}=p^{(w_{Y})}_{ij,r,t}-p^{(0)}_{ij,r,t}$$

Se publican con cada corrida tres cosas, sin exigirlas. (1) $S^{\text{ola}}$: cuántos pares pasan a ser aliados efectivos en el año; es el tamaño de la cascada. (2) $\hat\tau$: el exponente de la cola de esos tamaños, $P(S > s) \propto s^{-(\tau - 1)}$, con el estimador de Hill sobre los tamaños del ensamble por encima de $S^{\text{ola}}_{\min}$ ($n$ olas); $\tau$ no se pone, sale de la corrida, y describe al ensamble: con las 33 entradas y salidas de partidos de WhoGov no se puede ajustar una potencia (el protocolo de Clauset, Shalizi y Newman 2009 pide una cola de al menos 100 observaciones; cita de método no verificada). (3) $\Delta p$: la diferencia del semáforo con y sin arrastre, con las mismas semillas: dice qué celdas cambian de banda por el arrastre. El semáforo sigue siendo un semáforo (D5): tres bandas con la regla de M8.21, sin cifras nuevas; $\Delta p$ solo marca. Con $w_{Y} = 0$, $S^{\text{ola}}$ es el de hoy y $\Delta p = 0$.

**M8.27 · Peso aleatorio de los enlaces de conducta que entran a M8 (A1)** · regla · peldaño 5

$$\begin{gathered} h_{e}\left(v^{\text{rec}}_{e,t}\right)=h_{e}\left(v^{0}_{e,t}\right)+\omega_{e,t}\left[h_{e}\left(v_{e,t}\right)-h_{e}\left(v^{0}_{e,t}\right)\right],\qquad \omega_{e,t}=\kappa_{e,t}\,e^{\sigma_{e}z_{e,t}-\sigma_{e}^{2}/2},\qquad \kappa_{e,t}=\frac{B_{e,t}}{1-\pi_{e}},\quad B_{e,t}\sim\text{Bernoulli}(1-\pi_{e}) \\ z_{e,t}=\varphi_{e}\,z_{e,t-1}+\sqrt{1-\varphi_{e}^{2}}\left(\sqrt{\rho_{c}}\,\eta_{i,t}+\sqrt{1-\rho_{c}}\,\varepsilon_{e,t}\right),\qquad \sigma_{e}=0,\ \pi_{e}=0\ \Rightarrow\ \omega_{e,t}=1,\ v^{\text{rec}}_{e,t}\equiv v_{e,t} \end{gathered}$$

Cada enlace de conducta que entra a M8 (once, en la tabla «Peso aleatorio de los enlaces de conducta» de la sección «Entradas y salidas») llega con el peso $\omega_{e,t}$ de `M10.A1`: media 1, con memoria ($\varphi_{e}$), con cortes de probabilidad $\pi_{e}$ (si se corta un año, llega el neutro $v^{0}$; si pasa, pesa $1/(1-\pi_{e})$) y con un factor común $\eta_{i,t}$ para los enlaces que salen del mismo motor ($\rho_{c}$). $h_{e}$ es la escala del tipo de variable (identidad, logaritmo, logit o log-razón): con ella $v^{\text{rec}}$ no sale de su rango y las probabilidades de control, ponderadas en log-razón, siguen sumando 1. Son de conducta los que M8 usa como señal (la clasificación de `datos/acople_aleatorio.json`: M2 → M8, M3 → M8, M4 → M8, M5 → M8, M6 → M8 y M7 → M8). Quedan con $\sigma = 0$ los estados de choque y eventos de M1 (que ya llevan su intervalo de M0, un efecto, una incertidumbre), los datos de M0, y de M7 la población y los migrantes. Las escalas $m^{0}_{a}$, $s^{0}_{a}$ y $Q^{0}_{0{,}95}$ de M8.4 y M8.5a se calculan una vez con las entradas sin pesar y no se recalculan: con $\omega > 1$ un valor puede salir de la ventana, y los recortes a tres escalas hacen su trabajo. Base y contrafactual comparten los sorteos (semillas pareadas): en la historia, las cuñas se calculan por semilla; en los escenarios, el resultado sale como bandas. Con $\sigma_{e} = 0$ y $\pi_{e} = 0$, $\omega = 1$ y llega $v$ exacto (neutro: el acople de hoy). La letra $\varphi_{e}$ (persistencia) lleva el subíndice del enlace. Prueba de rechazo: si la cobertura de las bandas fuera de muestra (bóveda 2013-2024) no mejora frente a $\sigma = 0$, $\sigma$ vuelve a 0.

## Reacción a los choques

**Forma general.** Es la de `docs/CHOQUES-MOTOR.md` (sección 1.1), aplicada a la utilidad de cada par:

$$u_{ij,t} = \bar u_{ij,t} + \sum_{k} \beta_k\, \tilde\chi_{k,ij,t}, \qquad \tilde\chi_{k,ij,t} = \frac{\chi_{k}\!\left(Z_{k,t-\ell_k};\ i, j\right)}{\chi^{0}_{k}}$$

$\bar u$ es M8.3 sin la suma de choques; $Z_k$ es el estado del choque (lo traen M1, M5 o M7); el término depende de la exposición del par (sus tipos y su subregión); $\ell_k$ es el rezago; y $\chi^{0}_{k}$ es una escala de referencia que se fija una vez y se guarda en `datos/`: el mayor valor de $\lvert\chi_k\rvert$ observado en 1970-2026, o 1 si el término ya está entre 0 y 1 por construcción. Con eso, $\beta_k = 1$ quiere decir lo mismo en todos los choques: un término entero de la utilidad en el máximo histórico del choque (con los términos sin escalar, $\beta = 1$ valía 0,07 términos en un desastre y hasta 87 en el rigor sanitario). La escala no ajusta nada: solo fija la unidad de $\beta$. En historia + Δ cada término entra como $\chi(Z^{\text{cf}}) - \chi(Z^{\text{hist}})$, así que con los choques observados la corrida base no cambia; en modo estructura, el de la prueba del «si», entra en nivel. Cuatro reglas:

- **Un efecto, un canal.** Si un choque ya mueve un insumo que M8 lee (la capacidad de los medios en M7, la detección judicial en M0, los recursos de iglesias y organizaciones en M7, las rentas en M2 y M4, el control en M4), M8 no le pone un coeficiente propio: lo recibe por ese insumo. Donde M8 sí tiene un término propio para un choque que otro motor también lleva a un insumo que M8 lee (los desastres, que M7 lleva a los recursos de las organizaciones con $a^{\text{nat}}$; los drones, que M4 lleva al control), los dos canales no se prenden juntos en la exploración: uno a la vez, y la corrida con los dos solo como variante (M10 lo fija en el diseño del ensamble). El apoyo externo al Estado (la ayuda de EE. UU.) no entra en $\chi^{\text{ext}}$: llega solo por M4, que lo lleva al control y de ahí a la coerción del Estado.
- **Sin evidencia no es cero.** Ningún estudio del catálogo mide cómo un choque cambia la formación de una alianza. Por la regla 5.1 de CHOQUES-MOTOR, esos canales no dan cifra para decidir: cada $\beta_k$ se recorre en [−1, 1], un intervalo ancho y simétrico marcado «sin evidencia» que es una convención de esta especificación (no hay un efecto medido de la clase que fije su ancho), y su efecto sale solo como exploración. El neutro (0) se usa solo para la huella.
- **Simetría.** Cada término es simétrico en el par ($\{i, j\}$ sin orden), porque el juego potencial lo exige ($u_{ij} = u_{ji}$); una prueba de cada corrida lo comprueba con todos los $\beta$ distintos de 0.
- **Traducción de nombres.** La matriz usa los módulos del catálogo: economía y fiscal → M2 (y M9); estado → M3; territorio, ilegal y tierra → M4; política → M5; sociedad → M5 y M7; medios → M7 (y M6); religión → M7 (y M5 los votos confesionales); opinión → M6 y M7; alianzas → M8.

### Tecnología

$$\chi^{\text{tec}}_{ij,t} = \tfrac{1}{2}\left(y^{\text{tec}}_{i}\,x^{\text{tec}}_{j} + y^{\text{tec}}_{j}\,x^{\text{tec}}_{i}\right) \varphi^{\text{tec}}_{t}$$

- **Canal:** la tecnología que un socio transfiere es un recurso más de la complementariedad: drones con explosivos y expertos entre armados; entrega de pagos entre el Estado y operadores móviles. $\varphi^{\text{tec}}_t$ es la adopción que calcula M1 (drones y cuentas de pago digital; hoy M1 la exporta solo a M2, M3 y M4, y se le pide añadir a M8); $x^{\text{tec}}$ dice quién la tiene e $y^{\text{tec}}$ quién la necesita (tabla de vectores, abajo). $\chi^{0} = 1$.
- **Clase:** exógena la llegada; la adopción, semiendógena.
- **Rezago:** la matriz dice «sin dato»; en el paso entra el mismo año, porque M1 corre antes que M8.
- **Parámetro:** $\beta_{\text{tec}}$, sin evidencia (exploración en [−1, 1]); no se prende junto con el canal de drones de M4 (`tecnologia.territorio`).
- **Datos de contexto** (no entran a ninguna ecuación de M8): drones con explosivos en seis países de la región desde 2017 (nota F17, sobre el informe de UNMAS; no figura entre los parámetros de la ficha); ataques efectivos con drones, 61 en 2024 y 333 en 2025, y primer uso ofensivo documentado en 2019 (`unmas-colombia-drones-2026`). No hay atribución oficial de los ataques por grupo (pendiente de la matriz), así que $x^{\text{tec}}$ de cada armado se sortea, 0 o 1, en cada corrida, con la marca «sin evidencia».
- **Cruce:** `tecnologia.alianzas` (solidez baja; corte de calibración 2012).
- **Prueba dentro de muestra:** ninguna; no hay eventos de tecnología antes de 2012.
- **Se valida con:** `tec-ingreso-solidario-2020`, solo la dirección del «si» (es de clase propia, una decisión de política: no entra a la separación de factores de Q2a). `tec-drones-armados-2018-2025` no valida: sale de la misma fuente que los datos de drones (eco) y queda como contexto.
- **Lo que no hace M8:** el efecto de lo digital en la detección de escándalos es de M7 (capacidad de los medios) y en la protesta es de M5.

### Terceros

$$\chi^{\text{ext}}_{ij,t} = \tfrac{1}{2}\left(y^{\text{coer}}_{i}\,x^{\text{ext}}_{j,t} + y^{\text{coer}}_{j}\,x^{\text{ext}}_{i,t}\right), \qquad \chi^{\text{gar}}_{ij,t} = \mathbf{1}[c_{ij,t} = 2]\;\frac{\min\!\left(n^{\text{gar}}_{ij,t},\,3\right)}{3}, \qquad \chi^{\text{rev}}_{ij,t} = \mathbf{1}[c_{ij,t} = 1]\;\mathbf{1}\!\left[\tau_{ij} \in \mathcal{T}^{\text{rev}}_{t}\right]$$

- **Canal:** tres piezas. (a) El apoyo externo a un actor no estatal lo hace mejor socio de quien busca coerción: $x^{\text{ext}}_j = 1$ si UCDP-ESD codifica apoyo externo a $j$ ese año (`ucdp-esd-apoyo-externo`). Solo actores no estatales: el apoyo al Estado llega por M4 (un efecto, un canal). La base termina en 2017, va por díada y su fila no separa si el apoyo es al gobierno o a la guerrilla: la dirección se codifica a mano antes de calibrar, y en 2018-2026, sin dato, $x^{\text{ext}}$ se sortea entre 0 y 1 por actor y corrida, con la marca «sin dato». Como son años codificados, no llevan persistencia propia; la de la ayuda de EE. UU. es $\rho_A$ de M1 (M1.16) y no es un parámetro de M8. (b) Los países garantes de una negociación legal de paz suben lo que el par gana con seguir junto, porque atenúan el problema de compromiso (Fearon 1995). $n^{\text{gar}}$ cuenta países garantes, no acompañantes (PA-X: 2 en el acuerdo de 2016, que además tuvo 2 acompañantes, y 3 en la mesa de 2022); el tope de 3 es el máximo observado. La matriz escribe este efecto como $\operatorname{logit} P(\text{acuerdo sostenido}) = \alpha + \gamma\, n^{\text{gar}}$, con $\gamma$ en log de momios y sin estimar; $\beta_{\text{gar}}$ es un coeficiente de utilidad y no es ese $\gamma$. (c) Las revelaciones de la justicia de otro país (como los acuerdos de culpabilidad ante tribunales de EE. UU. de una multinacional en 2007 y de una constructora extranjera en 2016) suben el costo de las alianzas ilícitas del tipo que revelan: $\tau_{ij}$ es el tipo de par (empresa–armado, contratista–gobierno…) y $\mathcal{T}^{\text{rev}}_t$ los tipos revelados ese año, un evento de M1. Las empresas extranjeras que pagan a armados no llevan término propio: entran como un par de clase 1 con renta a cambio de seguridad.
- **Clase:** semiendógeno.
- **Rezago:** sin dato; en el paso, el mismo año (los años codificados y los eventos de M1).
- **Parámetros:** $\beta_{\text{ext}}$, $\beta_{\text{gar}}$ y $\beta_{\text{rev}}$, sin evidencia (exploración en [−1, 1]). Dato de contexto: más de 100 pagos de una multinacional a un armado contrainsurgente, por más de USD 1,7 millones (cota inferior) en 1997-2004, con acuerdo de culpabilidad ante un tribunal de EE. UU. en 2007 (`doj-chiquita-plea-2007`; el texto de la sentencia no se leyó).
- **Cruce:** `terceros.alianzas` (solidez media para el «si»: quién apoyó o garantizó y cuándo; el «cuánto» no está medido). La ayuda canalizada por ONG (`terceros.sociedad`) llega por los recursos de las organizaciones que calcula M7.
- **Prueba dentro de muestra** (hasta 2012; no se ajusta nada): `ter-cuba-apoyo-farc-1975-1984`, `ter-apoyo-externo-m19-1978-1988`, `ter-chiquita-auc-1997-2004` y `ter-ruptura-cuba-1981`. `ter-caguan-paises-amigos-1998-2002` y `ter-venezuela-relaciones-2010` salen de PA-X, la misma base que da $n^{\text{gar}}$ (eco): solo muestran la dirección.
- **Se valida con:** nada que no sea de prensa. `ter-eln-fin-dialogo-2019` y `ter-mesa-eln-2022` (proceso abierto) son de prensa y solo exploran. `ter-mesa-habana-2012-2016` cruza el corte (sus garantes constan en los acuerdos de 2016) y sale de PA-X: queda como contexto y es la misma familia que el acuerdo de 2016 del catálogo de alianzas. `ter-farc-lista-terrorista-2021` sale de la lista: ningún término ni regla lo traduce (sería un costo de exposición para quien trate con un grupo designado, que no se modela).

### Ideas y movimientos

$$\chi^{\text{idea}}_{ij,t} = \max_{k}\ \min\!\left(a_{i,k,t},\ a_{j,k,t}\right), \qquad \chi^{\text{ola}}_{ij,t} = \tfrac{1}{2}\left(y^{\text{mov}}_{i}\,\hat x^{\text{mov}}_{j,t} + y^{\text{mov}}_{j}\,\hat x^{\text{mov}}_{i,t}\right)\tilde I^{\text{prot}}_{t}$$

- **Canal:** (a) un marco compartido acerca los fines: $a_{i,k,t}$ es el apoyo a la agenda $k$ (las ocho agendas de M7, propuesta del 8-dic pendiente de la aprobación de Edwin: paz negociada, ambiente frente a extracción, derechos de las mujeres y decisión reproductiva, diversidad sexual, anticorrupción, derecho a protestar, acogida de migrantes y autonomía territorial y étnica; hasta el 7-dic eran siete) en la base de $i$, que se arma con el $a_{k,d,c,t}$ de M7 (agenda por departamento y cohorte) y una tabla fija, antes de calibrar y marcada «sin evidencia», de qué departamentos y cohortes forman la base de cada tipo de actor; el término toma la agenda que los dos comparten más. (b) En una ola de protesta la movilización vale más como recurso y suben las alianzas de movimientos con bancadas: $\tilde I^{\text{prot}}_t$ es la intensidad de la protesta de M5 (luchas por año) dividida por su máximo de 1970-2026; su persistencia anual es la $\rho_I$ de M5 (0,82, entre 0,37 y 0,86), no un parámetro de M8. (c) Los actores nuevos (una bancada con curules, un movimiento con miembros) entran a la arena por M8.1, sin parámetro.
- **Clase:** semiendógeno: la idea llega de fuera; su adopción depende del país.
- **Rezago:** la matriz dice «ciclo electoral». No es un parámetro de M8: la alianza se forma en el año y su efecto en el voto llega a M5 en la elección siguiente, porque M5 lee la partición con un año de rezago y solo la usa en años de elección.
- **Parámetros:** $\beta_{\text{idea}}$ y $\beta_{\text{ola}}$, sin evidencia (exploración en [−1, 1]). Datos de contexto: 11 episodios de alianza de movimientos, sindicatos o iglesias con partidos o gobierno, sin armados, en 1994-2026, 7 de ellos desde 2013 (conteo de la base de alianzas con el filtro de `tools/alianzas_conteo.js`); 512.572 votos de una coalición de identidad de tres partidos en el Senado de 2018 (`rel-registraduria-senado-2018-datosgov`, suma de la base, que parece preconteo: reconciliar antes de usarla). Ninguno entra a una ecuación de M8. Los votos confesionales (adherentes × participación × eficiencia de un tercio, Beltrán y Quiroga 2017) los calcula M5; M8 lee de M7 la afiliación y los fieles.
- **Cruce:** `ideas_movimientos.alianzas` (solidez media para el «si»; el «cuánto» no está medido).
- **Prueba dentro de muestra:** `ide-paro-civico-1977`, `ide-septima-papeleta-1990`, `ide-cric-fundacion-1971` e `ide-onic-congreso-1982`. `ide-eflac-bogota-1981` e `ide-minga-2008` son de prensa: solo exploran.
- **Se valida con:** `ide-plebiscito-2016`, `ide-senado-2018-partidos-nuevos`, `ide-elecciones-2022`, `ide-paros-2013`, `ide-paro-nacional-2021` e `ide-consulta-anticorrupcion-2018`, solo la dirección del «si». `ide-minga-2020` e `ide-ni-una-menos-colombia-2016` son de prensa (solo exploran), e `ide-contramovimientos-derechos-2015-2024` es el agregado de una década, no un evento con ventana de un año: queda como contexto. Varios son el mismo episodio que hechos del catálogo de alianzas (los paros de 2013 y 2021, la consulta de 2018, el plebiscito de 2016, la coalición de identidad de 2018): cuentan una sola vez.

### Natural

$$\chi^{\text{nat}}_{ij,t} = \mathbf{1}\!\left[\{i,j\} = \{\text{Estado},\ \text{org. civil}\}\right]\frac{\text{dam}_{r,t}}{\text{pob}_{r,t}}, \qquad \chi^{\text{nat,arm}}_{ij,t} = \mathbf{1}\!\left[\{i,j\} = \{\text{armado que regula},\ \text{org. civil}\}\right]\frac{\text{dam}_{r,t}}{\text{pob}_{r,t}}$$

- **Canal:** tras un desastre, el Estado necesita la capacidad local de las organizaciones para reconstruir, y sube la complementariedad entre los dos. Donde un armado regula la vida civil, puede ofrecerse como seguro a la comunidad: Ibáñez y otros (2019, `ibanez-2019-wider-choques-clima-conflicto`) dan la dirección sin coeficiente, y no hay ningún pacto con fallo. «Armado que regula la vida civil» es el tipo armado con $\delta^{k}_{r,t-1} \ge 1/2$ (probabilidad de dominio de M4 ponderada por población; regla). «dam» son los damnificados, no todo el Registro Único de Damnificados (en 2010-2011 registró 3.219.239 personas: 2.350.207 damnificados y 869.032 afectados; `cepal-bid-2012-ola-invernal`). $\chi^{0}$ es la mayor fracción de damnificados de una subregión en 1970-2026. M1 da los damnificados por departamento (hoy solo a M5 y M7: se le pide añadir a M8) y pasan a subregiones con los pesos del contrato.
- **Clase:** exógeno.
- **Rezago:** meses; en el paso, el mismo año.
- **Parámetros:** $\beta_{\text{nat}}$ y $\beta_{\text{nat,arm}}$, sin evidencia (exploración; un solo caso documentado); $\beta_{\text{nat}}$ no se prende junto con el $a^{\text{nat}}$ de M7. Dato de contexto: 31 gerencias zonales de la reconstrucción a cargo de ONG tras el sismo de 1999 (`conpes-3131-forec`; es un dato del cruce `natural.sociedad`).
- **Cruce:** `natural.alianzas` (solidez baja). `natural.sociedad` llega por los recursos de las organizaciones (M7); `natural.religion` sigue sin evidencia y llega, si llega, por M7.
- **Prueba dentro de muestra:** `nat-sismo-eje-cafetero-1999`. **Se valida con:** nada todavía; el sismo de 2026 es del año en curso y no valida.

### Sanitario

$$\chi^{\text{san}}_{ij,t} = \mathbf{1}\!\left[\{i,j\} = \{\text{armado que regula},\ \text{org. civil}\}\right] Q_{t}$$

- **Canal (hipótesis):** los armados que imponen la cuarentena negocian con las comunidades. $Q_t$ vale 1 en un año de pandemia (M1, exógeno). La versión anterior usaba el rigor de las medidas del gobierno, que es una decisión propia y no mide lo que hacen los armados.
- **Clase:** exógeno. **Rezago:** el mismo año.
- **Parámetro:** $\beta_{\text{san}}$, sin cifra: el cruce sanitario × alianzas está entre los 18 sin evidencia (tabla 5.2 de CHOQUES-MOTOR) y ninguna fuente mide un efecto de su clase; solo exploración.
- **Cruce:** ninguno en la matriz. **Lo cerraría:** hechos con fallo o informe oficial. **Se valida con:** nada.

### Migratorio

$$\chi^{\text{mig}}_{ij,t} = \mathbf{1}\!\left[r \in \text{frontera},\ \{i,j\} = \{\text{armado},\ \text{org. civil o étnica}\}\right]\frac{\text{mig}_{r,t}}{\text{pob}_{r,t}}$$

- **Canal (hipótesis):** redes binacionales entre armados y comunidades de frontera. Las comunidades son las organizaciones civiles y étnicas de la subregión de frontera (la versión anterior nombraba una «red binacional», que no es un jugador de M8). «mig» son los migrantes venezolanos que M7 reparte por departamento con el stock de M1 (se le pide a M7 añadir a M8 como lector); $\chi^{0}$ es su mayor fracción en una subregión en 1970-2026.
- **Clase:** exógeno (el éxodo venezolano desde 2015). El desplazamiento forzado interno es resultado de la violencia que simula M4 y no vuelve a entrar como choque; el refugio de armados al otro lado de la frontera es de la familia de terceros.
- **Rezago:** el mismo año.
- **Parámetro:** $\beta_{\text{mig}}$, sin cifra (también entre los 18 cruces sin evidencia); solo exploración.
- **Cruce:** ninguno en la matriz. **Lo cerraría:** hechos con fallo o informe oficial. **Se valida con:** nada.

### Económico externo

$$\chi^{\text{eco}}_{ij,t} = \mathbf{1}\!\left[\{i,j\} \in \mathcal{P}^{\text{renta}}\right]\tfrac{1}{2}\left(\psi_{i,t} + \psi_{j,t}\right), \qquad \psi_{i,t} = \left(\ln P_{k(i),t} - \ln \bar P_{k(i)}\right)\hat x^{\text{renta}}_{i,t-1}$$

- **Canal:** el valor de una alianza que administra una renta depende del precio de la renta. $\mathcal{P}^{\text{renta}}$ es el conjunto fijo de pares que administran o comparten una renta: el gremio con el gobierno nacional (fondos parafiscales como el del café) y el armado con el gobierno local, la élite o la empresa donde controla una renta. $\psi_i$ es la desviación del logaritmo del precio de la renta de $i$ (café, petróleo, oro o coca; de M1) respecto de su referencia (la media de 1970-2012), por la renta de $i$ a precio de referencia (M8.5a). El ejemplo documentado es el pacto internacional de cuotas del café (1962-1989), que sostenía la alianza del gremio con el gobierno: su colapso en julio de 1989 bajó el precio de los cafés suaves 36 % (de 1,39 a 0,89 USD por libra), y el precio al productor en Colombia solo 8,6 %, porque el Fondo amortiguó (Lanzetta, c. 1991, «Coyuntura cafetera: el colapso del régimen de cuotas del Acuerdo Internacional del Café», *Colombia Internacional*, Universidad de los Andes; evento `eco-ruptura-pacto-cafetero-1989`; no tiene ficha en el catálogo). La prueba de estrés de CHOQUES-MOTOR (tabla 4.3) lo repite con y sin el amortiguador; para eso se usa el precio al productor. El pacto entra como evento: los actores externos del pacto (la organización internacional y los consumidores) no juegan.
- **Clase:** exógeno.
- **Rezago:** inmediato; en el paso, el mismo año (el precio sale de M1).
- **Parámetro:** $\beta_{\text{eco}}$, sin evidencia (exploración en [−1, 1]): es uno de los seis cruces con eventos y sin parámetro de CHOQUES-MOTOR (5.3). $w_R$ ya solo gobierna la complementariedad base; antes el precio entraba solo por $w_R$, lo que le daba al choque siempre el mismo signo.
- **Cruce:** `economico_externo.alianzas` (solidez baja). El efecto de los precios en la violencia es de M4 (patrón de calibración 18, Dube y Vargas); M8 no lo usa.
- **Prueba dentro de muestra:** `eco-ruptura-pacto-cafetero-1989`. **Se valida con:** nada todavía. **Dirección esperada, como hipótesis sin evidencia:** la matriz dice que el colapso rompe esas alianzas; el contrato con el que el gremio siguió administrando el fondo sugiere que se debilitó sin romperse, pero el único hecho sobre ese contrato (`fnc-fondo-cafe-contrato-2016-2026`) es de prensa, de 2016-2026, y no mide 1989: solo sirve para explorar.

### Vectores de los términos de choque

Se fijan antes de calibrar; son reglas de esta especificación.

| Vector | Vale 1 para | Fuente |
|---|---|---|
| $y^{\text{tec}}$ (necesita la tecnología) | Armados (drones); gobierno nacional (pagos digitales) | Nota F17, descriptiva; sin evidencia |
| $x^{\text{tec}}$ (la tiene) | Gremios de operadores móviles (pagos digitales); armados: se sortea 0 o 1 por corrida (drones, sin atribución por grupo) | Nota F17; «pendiente» de la matriz |
| $y^{\text{coer}}$ (busca coerción) | Los que buscan seguridad o coerción en la tabla de M8.5: gobierno nacional y local, fuerza pública local, gremios y empresas, organizaciones civiles y étnicas, crimen organizado | Tabla 2.4 de la arquitectura |
| $y^{\text{mov}}$ (busca movilización) | Bancadas y partidos; actores políticos locales | Sin evidencia |
| $\mathcal{P}^{\text{renta}}$ (pares que administran una renta) | Gremio–gobierno nacional; armado–gobierno local, élite o empresa | Regla; el pacto del café es el único episodio |

### Lo que llega por otros motores, sin contarse dos veces

| Cruce o insumo | Motor dueño | Cómo llega a M8 |
|---|---|---|
| `terceros.sociedad` (ayuda vía ONG) | M7 | Recursos de las organizaciones |
| `ideas_movimientos.religion` (auge evangélico) | M7 (afiliación) y M5 (votos confesionales) | Afiliación, fieles y legitimidad de las iglesias |
| `natural.sociedad` (organizaciones que reconstruyen) | M7 ($a^{\text{nat}}$) | Recursos de las organizaciones; no se prende junto con $\beta_{\text{nat}}$ |
| `natural.religion` y `sanitario.religion` (sin evidencia) | M7 | Afiliación, si M7 la mueve |
| Tecnología en medios y detección | M7 | Capacidad de los medios $\nu^{M}$ |
| Detección judicial | M0 (la serie $c$ que también lee M6) | Capacidad judicial relativa $\kappa^{J}$ |
| `terceros.territorio` (ayuda de EE. UU. al Estado) | M4 | Coerción del Estado ($\pi^{E}$); no entra en $\chi^{\text{ext}}$ |
| `tecnologia.territorio` (drones en el control) | M4 | $\pi$ y $F$; no se prende junto con $\beta_{\text{tec}}$ |

## Parámetros

| Símbolo | Qué es | Neutro | Bajo | Central | Alto | Unidad | Fuente | Peldaño | Rol |
|---|---|---|---|---|---|---|---|---|---|
| $\mu$ | Logaritmo del multiplicador de momios del voto del bloque aliado con un armado contrainsurgente dominante | 0 | −3,401 | por calibrar | 3,401 | log de momios | Previo por regla, amplio: $m$ entre 1/30 y 30. La versión anterior usaba ±ln 10; se amplió porque lo que el patrón identifica es $\mu\,\bar e$ ($\bar e$, la exposición media a alianza y dominio) y con $\bar e$ bajo el valor necesario quedaba en el borde. Lo calibra el patrón 25 (`acemoglu-robinson-santos-2013-replicacion`, Tabla 3), que no fija su rango | 2 | libre (el único de M8) |
| $\mu_T$ | Logaritmo del multiplicador de los índices de entrada y de dominio del armado contrainsurgente en M4 (M8.20) | 0 | −2,303 | sin evidencia | 2,303 | log de momios | Sin evidencia: intervalo de exploración de un orden de magnitud; no se emite en lo publicado (arquitectura 2.5). Lo mediría la regresión discontinua de `daly-alcaldes-ligados-paramilitares-1988-2015` (515 elecciones reñidas, 358 ganadas por el aliado en 220 municipios; coeficientes sin extraer; licencia no declarada), cuyo artículo da la dirección en inseguridad y crimen, no en el control | 5 | exploración, calidad baja |
| $w_k$ | Peso de cada término ($k$ = R, T, D, X, C, I) | 0 apaga el término (los seis en 0 congelan la partición) | 0,5 | 1 | 2 | adimensional | Regla de la arquitectura (2.5): todos iguales tras normalizar; 0,5 y 2 solo como variantes, una a la vez; $w_C$ y $w_I$ fijan el ancho de la banda de histéresis | 5 | fijado por regla |
| $q_N$ | Cuantil que fija la escala de cada término (M8.4, M8.5a) | — | 0,90 | 0,95 | 0,99 | cuantil | Regla de esta especificación; se calcula una vez con 1970-2012, por tipo de arena | 5 | fijado por regla |
| recorte | Tope de los términos escalados (M8.4) | sin recorte | — | 3 | — | escalas | Regla de esta especificación | 5 | fijado por regla |
| $\bar\pi^{J}_{\text{ref}}$ | Referencia de la escala de la exposición | — | — | 0,070 | — | probabilidad | Media geométrica de 0,01 y 0,488 (la mediana del sorteo de $\bar\pi^{J}$); convención de escala, no un estimado | 5 | fijado por regla |
| $L$ | Años de memoria de la confianza | — | 2 | 4 | 8 | años | Regla: un cuatrienio de gobierno; 2 y 8 como variantes | 5 | fijado por regla |
| $\lambda$ | Lo que vale el gabinete entero para una bancada que fuera todo el gabinete | 0 | 0,5 | 1 | 2 | utilidad | Regla: el gabinete entero vale un término entero. La eficiencia que se pierde con las cuotas es de M3, como supuesto con rango | 5 | fijado por regla |
| $q_t$ | Umbral de mayoría del gabinete | — | — | más de 0,5 | — | fracción de curules | Registro de reglas de M1 (leyes ordinarias); desigualdad estricta | 1 | regla (M1) |
| $\delta_s$ | Banda de curules sobre el gabinete mínimo | 0 (Riker puro) | 0 | 3 | 5 | curules | Regla de esta especificación: suaviza la discontinuidad del gabinete; 0 y 5 como variantes | 5 | fijado por regla |
| $\bar\pi^{J}$ | Probabilidad de condena por una alianza ilícita, con la capacidad judicial de referencia | 0 (apaga la exposición) | 0,01 | sin dato | 0,488 | probabilidad | Sin evidencia para la alianza. `fgn-procesados-v3` (nota H3) da cotas por procesado de otros delitos: 0,038 en delitos electorales (cohortes 2010-2019), 0,109 en el núcleo de corrupción (cohortes 2014-2017) y 0,488 en concierto para delinquir, la cara de las organizaciones, que se usa solo como cota alta. La del político o funcionario aliado no se puede aislar (la base no marca el cargo) y los procesos de aforados (Ley 600) no están. El bajo es regla: por hecho es menos que por procesado. Se sortea log-uniforme entre bajo y alto | 5 | rango de sensibilidad (sin evidencia) |
| $\kappa^{J}_{t}$ | Capacidad judicial relativa | 1 | — | serie | — | razón | Condena por procesado de la serie $c$ de M0 (`fgn-procesados-v3` desde 2010; antes, el WGI de estado de derecho de `wb-wgi-colombia` como instrumento, como la lee M6) entre la de las cohortes 2014-2017; 1 sin dato (antes de 1996); las cohortes de menos de 9 años, truncadas, se reemplazan por la última madura | 1 | entrada |
| $f_{FP}$ | Falsos positivos: condena sin alianza sobre condena con alianza | 0 | 0 | 0,11 | 0,222 | razón | Sin dato del falso positivo de la condena (no es observable). El alto es una cota de regla con un proxy: la absolución entre las decisiones de fondo del núcleo de corrupción (22,2 %, `fgn-procesados-v3`; una absolución no es una condena falsa). El central es el punto medio, como el $\varepsilon_{FP}$ de M3, con el que comparte el sorteo (una sola detección) | 5 | rango de sensibilidad |
| $\tilde P$ | Pena relativa del delito de la alianza | 0 | — | 1 | — | relativa | Fijada en 1: el concierto para delinquir (art. 340) no está en la ficha de `ley-599-2000-codigo-penal`, así que todas las alianzas ilícitas llevan la misma pena. Las penas que sí están (art. 387, 4 a 9 años; art. 410, 64 a 216 meses) no son las de la alianza. No lleva rango propio: $X$ es un producto y el rango de $\bar\pi^{J}$ ya lo recorre. Cuando se lea el art. 340, $\tilde P$ saldrá en meses normalizados con la ley vigente y $\bar\pi^{J}$ y $\tilde P$ serán del mismo delito | 5 | fijado por regla |
| $\bar\rho_{1}$ | Tasa plena de registro de una alianza ilícita en el catálogo | 1 (sin filtro) | 0,01 | sin dato | 1 | probabilidad | Sin evidencia. Entra con fallo o informe oficial (10 de los 38 hechos ilícitos, 26 %, por informe oficial), así que no la acota la probabilidad de condena. No se identifica por separado de $\bar\pi^{J}$ con el catálogo: se sortean con $\bar\rho_{1} \ge \bar\pi^{J}$ y se publica la sensibilidad a su cociente | 5 | rango de sensibilidad (sin evidencia) |
| rezago | Años entre el pacto ilícito y su registro (M8.23) | 0 (sin rezago) | 7 | uniforme | 20 | años | Nota F12A: de 7 a 11 años en los congresistas y unos 20 en un alcalde (cinco casos); variante sin rezago | 5 | rango de sensibilidad (sin evidencia) |
| $\rho_{2,3}$ | Tasa de registro de negociaciones de paz y coaliciones nacionales | 1 | 0,5 | sin dato | 1 | probabilidad | Sin evidencia: son públicas en buena parte (gabinetes, PA-X, actas), pero ninguna fuente da la tasa | 5 | rango de sensibilidad (sin evidencia) |
| $\rho_{4}$ | Tasa de registro de la concertación y de lo regional | 1 | 0 | sin dato | 1 | probabilidad | Sin evidencia: depende de la prensa (9 de los 80 hechos son de prensa verificada) | 5 | rango de sensibilidad (sin evidencia) |
| $\beta_{\text{tec}}$ | Tecnología transferida entre socios | 0 | −1 | sin evidencia | 1 | utilidad por unidad del choque escalado | Sin evidencia: intervalo de exploración de esta especificación ($\beta = 1$: un término entero en el máximo histórico del choque); ningún efecto medido de la clase fija su ancho (regla 5.1: sin cifra para decidir) | 5 | exploración |
| $\beta_{\text{ext}}$ | Apoyo externo a un actor no estatal como recurso | 0 | −1 | sin evidencia | 1 | ídem | Ídem | 5 | exploración |
| $\beta_{\text{gar}}$ | Garantes en una negociación legal de paz | 0 | −1 | sin evidencia | 1 | ídem | Ídem; no es el $\gamma$ de la matriz (log de momios), que queda «sin estimar» hasta codificar los garantes de los 240 textos colombianos de PA-X | 5 | exploración |
| $\beta_{\text{rev}}$ | Revelación de la justicia de otro país sobre un tipo de alianza ilícita | 0 | −1 | sin evidencia | 1 | ídem | Ídem; la base de alianzas no agregó el caso de 2016 | 5 | exploración |
| $\beta_{\text{idea}}$ | Marco compartido entre las bases | 0 | −1 | sin evidencia | 1 | ídem | Ídem | 5 | exploración |
| $\beta_{\text{ola}}$ | Valor de la movilización en una ola de protesta | 0 | −1 | sin evidencia | 1 | ídem | Ídem | 5 | exploración |
| $\beta_{\text{nat}}$ | Desastre y alianza Estado–organización civil | 0 | −1 | sin evidencia | 1 | ídem | Ídem; un solo caso (1999) | 5 | exploración |
| $\beta_{\text{nat,arm}}$ | Desastre y armado que se ofrece como seguro | 0 | −1 | sin evidencia | 1 | ídem | Ídem; Ibáñez y otros (2019) dan la dirección sin coeficiente | 5 | exploración |
| $\beta_{\text{san}}$ | Pandemia y armados que imponen la cuarentena | 0 | −1 | sin evidencia | 1 | ídem | Cruce sin evidencia (tabla 5.2 de CHOQUES-MOTOR) | 5 | exploración |
| $\beta_{\text{mig}}$ | Migración y redes de frontera | 0 | −1 | sin evidencia | 1 | ídem | Cruce sin evidencia (tabla 5.2) | 5 | exploración |
| $\beta_{\text{eco}}$ | Precio de la renta que administra una alianza | 0 | −1 | sin evidencia | 1 | ídem | Cruce con eventos y sin parámetro (CHOQUES-MOTOR 5.3); un solo episodio | 5 | exploración |
| $n^{\text{gar}}_{\max}$ | Tope del número de garantes en $\chi^{\text{gar}}$ | — | — | 3 | — | países | Máximo observado (mesa de 2022, `pax-colombia-acuerdos-de-paz`); cuenta garantes, no acompañantes | 1 | regla |
| $\delta^{\text{reg}}$ | Probabilidad de dominio desde la que un armado «regula la vida civil» | — | 1/3 | 1/2 | — | probabilidad | Regla de esta especificación | 5 | fijado por regla |
| $K$ | Arranques para escoger el equilibrio | — | 20 | $\max(20, N)$ | 40 | arranques | Regla; se publica la fracción que llega al escogido | 5 | fijado por regla |
| $\varepsilon$, $V_{\max}$ | Tolerancia y tope de vueltas de las mejores respuestas | — | — | $10^{-9}$; 1.000 | — | utilidad; vueltas | Regla de cómputo; se publican | 5 | fijado por regla |
| Unicidad | ARI mínimo y brecha máxima de potencial entre lotes | — | — | 0,9; 1 % | — | índice; fracción | Regla de esta especificación, en `datos/patrones.json` | 5 | regla de validación |
| Cortes del semáforo | Límites de las bandas | — | — | 1/3 y 2/3 | — | frecuencia | Regla de reporte, en `datos/patrones.json` antes de calibrar | 5 | regla de reporte |
| $E$ | Corridas del ensamble | — | 1.000 | — | 6.000 | corridas | Arquitectura 2.8: para decidir, 50 conjuntos × 5 semillas × 4 sorteos de lo que no tiene dato (1.000); para las conclusiones finales, hasta 300 conjuntos × 20 semillas (6.000) | 5 | regla de cómputo |
| Umbral de rivalidad | Fracción máxima de díada-año en que dos armados en guerra salen aliados | — | — | 0,10 | — | fracción | Regla de validación de esta especificación, en `datos/patrones.json` | 5 | regla de validación |
| Tolerancia ABC | Distancia aceptada entre la regresión simulada y la del patrón 25 | — | — | — | — | puntos porcentuales | Se fija en `datos/patrones.json` antes de calibrar; sin cifra aquí | 5 | regla de calibración |
| $w_{Y}$ | Peso del arrastre: lo que suma a la utilidad de un par positivo cuando su red ya está con el otro (M8.25) | 0 | 0 | — | 2 | términos de utilidad (adimensional) | Sin estudio colombiano: ningún estudio del catálogo mide el arrastre en la formación de alianzas o coaliciones. El alto, 2, es una regla de esta especificación (la banda de histéresis de M8.10 pasa de 3 a 5 términos como máximo). Prueba de escritorio del 8-dic (11 actores, 60 semillas, 30 años): con 1 y 2, los pares aliados efectivos al final pasan de 17,0 a 17,3 y 18,0 | 5 | exploración (rango de sensibilidad) |
| $\alpha_{N}$ | Exponente de la caída del peso con la distancia de árbol en la red entre actores (F1; M8.24) | no actúa con $w_{Y} = 0$ (no hay vecindad de hoy) | 0,5 | — | 6 | adimensional | Sin estudio colombiano: nadie mide a quién mira un actor para saber con quién se alían los demás. Mismo rango que `M10.F1` (de 0,5 a 6) | 5 | sin evidencia (rango de sensibilidad) |
| $d_{0},\ D_{1},\ r$ | Distancia de ablandamiento, distancia del primer nivel y razón entre niveles de la distancia de árbol entre actores (F1; M8.24) | no actúan con $w_{Y} = 0$ | — | 1 | — | niveles de distancia ($d_{0} = D_{1} = 1$; $r = 2$) | Regla de esta especificación, la misma que en M7.26: tres niveles (mismo tipo, mismo bloque, otro bloque) con distancias 1, 2 y 4 | 5 | fijado por regla |
| $\theta_{i}$ | Umbral de arrastre de cada actor (F3; M8.25) | no actúa con $w_{Y} = 0$ | 0 | — | 1 | fracción | Sin dato: no hay umbrales medidos de élites ni de armados, y M8 no tiene umbrales de hoy que mezclar (en F3 es $\eta = 1$). Se sortea uniforme en [0, 1] al empezar cada corrida y queda fijo, con el generador propio de M8 (la forma de M8.7 para $\xi_{i}$) | 5 | sin evidencia (rango de sensibilidad) |
| $\sigma_{e}$ | Dispersión del logaritmo del peso aleatorio de un enlace de conducta (A1, M8.27) | 0 | 0 | — | 0,5 | desviación estándar de $\ln \omega$ (adimensional) | Sin dato: no hay episodios con la dispersión del efecto medida para estos enlaces; el rango es el de `M10.A1` (techo de exploración propuesto, sin evidencia) y el ancho lo fijará la regla «sin dato» de M0.22 | 5 | sin evidencia (rango de sensibilidad) |
| $\pi_{e}$ | Probabilidad anual de que un enlace de conducta se corte (A1, M8.27) | 0 | 0 | — | 0,3 | probabilidad por año | Sin dato; rango de `M10.A1` (el enlace que pasa pesa $1/(1-\pi) = 1{,}43$ con 0,3) | 5 | sin evidencia (rango de sensibilidad) |
| $\varphi_{e}$ | Persistencia anual del peso aleatorio (A1, M8.27) | no actúa con $\sigma_{e} = 0$ | 0 | — | 0,9 | autocorrelación anual | Sin dato; rango de `M10.A1` (cota dura $\varphi < 1$) | 5 | sin evidencia (rango de sensibilidad) |
| $\rho_{c}$ | Parte de la varianza de $z$ que viene del factor común del motor emisor (A1, M8.27) | no actúa con $\sigma_{e} = 0$ | 0 | — | 0,5 | fracción | Sin dato; rango de `M10.A1` | 5 | sin evidencia (rango de sensibilidad) |

**Libres: uno** ($\mu$), como fija la arquitectura. Todo lo demás es regla, entrada, rango de sensibilidad o exploración, y se publica como tal.

**La escala del patrón 25, sin fijar nada.** El estudio compara municipios de presencia paramilitar alta y baja respecto de 1991: los terceros partidos sacaron en el Senado unos 16,59 puntos más en 2002 (Tabla 3, columna 4). Si se toma como nivel de base el voto medio de terceros antes de 2001 (24,8 %, que es la media nacional y no la de los municipios de presencia alta), esos puntos equivalen a multiplicar los momios por 2,14 ($\ln = 0{,}76$), y los +7,99 con controles de 2006, por 1,48 ($\ln = 0{,}39$). Es un cálculo propio que muestra solo el orden de magnitud. No fija el previo ni el valor: $\mu$ actúa solo donde hay alianza y dominio, que es menos que «presencia alta», así que el valor calibrado puede salir mayor, y con otro nivel de base cambia (con 10 % de terceros, los mismos 16,59 puntos darían $\ln m = 1{,}18$).

## Entradas y salidas

**Entradas**

| Variable | Unidad | De | Cuándo |
|---|---|---|---|
| Magnitudes, rangos y procedencia (previo de $\mu$; rangos de $\bar\pi^{J}$, $f_{FP}$, $\bar\rho_{1}$ y $\rho$; posiciones medidas del Senado desde 2017) | — | M0 | fuera del paso |
| Serie de condena por procesado $c$ (para $\kappa^{J}$; la misma que lee M6) | fracción | M6 (κ^J; en la historia, la serie c del banco de M0) | año anterior |
| Apoyo externo a actores no estatales (UCDP-ESD: 1975-2017, por díada, dirección codificada a mano; 2018-2026 sin dato) | 0 o 1 | M1 (eventos con fecha) | mismo año |
| Garantes de cada proceso de paz (países garantes, sin acompañantes) | número de países | M1 (PA-X) | mismo año |
| Revelaciones de la justicia de otro país y el tipo de alianza que revelan | evento | M1 | mismo año |
| Marco legal de negociación vigente y umbral de mayoría por tipo de norma (registro ADICO) | indicador; fracción de curules | M1 | mismo año |
| Pandemia $Q_t$; damnificados por departamento; precios del año (café, petróleo, oro, coca); adopción de drones y de cuentas de pago digital (M1 ya lista a M8; los damnificados, desde la integración del 5-dic) | 0 o 1; personas; log de USD; fracción | M1 | mismo año |
| Afiliación y fieles por iglesia; densidad organizativa y recursos de cooperación; audiencia | fracción; conteo por 100.000; millones de USD | M7 | mismo año |
| Capacidad de los medios por departamento ($C^{\text{med}}$, que pasa a subregiones como $\nu^{M}$) | índice 0-1 | M7 | mismo año |
| Apoyo a cada agenda por departamento y cohorte ($a_{k,d,c,t}$) | fracción | M7 | mismo año |
| Migrantes venezolanos por departamento (M7 ya lista a M8) | personas | M7 | mismo año |
| Legitimidad $L$ (la $\mathcal{L}$ de M8.9) y confianza interpersonal $T^{p}$ (M8 no usa $T^{p}$ en ninguna ecuación) | fracción | M6 | año anterior |
| Curules por bancada (modo histórico) o por bloque (modo escenario) y votos por bloque | fracción | M5 | mismo año (M5 corre antes y ya lo declara así) |
| Intensidad de la protesta $I_t$ (M5 ya lista a M8) | luchas por año | M5 | mismo año |
| Probabilidad de cada estado de control por unidad y tipo ($\pi$); favorabilidad de controlar ($F$); electores bajo dominio por tipo | fracción; desviaciones estándar; electores | M4 | año anterior |
| Renta de la coca y del oro por unidad, a precio de referencia (M4 ya lista a M8) | USD (coca) e índice exposición × precio (oro); M8.5a los lleva a su escala común | M4 | año anterior |
| Renta capturable local (SGP, SGR, regalías; M3 ya lista a M8) | pesos constantes | M3 | año anterior |
| Valor agregado por sector (renta de los gremios) | billones de pesos constantes | M2 | año anterior |
| Pesos departamento → subregión (población del censo) | fracción | M10 (tabla fija del contrato, con la población de M7) | fuera del paso |
| Contrato, modos, escenarios, cuñas y diseño del ensamble | — | M10 | fuera del paso |

**Peso aleatorio de los enlaces de conducta que entran a M8 (A1, M8.27; 8-dic).** Neutro: $\sigma_{e} = 0$ y $\pi_{e} = 0$, que es el acople de hoy.

| Enlace | Variable $v$ | De | Cuándo | Neutro $v^{0}_{e,t}$ | Escala $h_{e}$ |
|---|---|---|---|---|---|
| e1 | Valor agregado por sector (renta de gremios y empresas) | M2 | año anterior | la serie observada (la corrida base de la misma pareja de parámetros y semilla) | logaritmo |
| e2 | Renta capturable local (SGP, SGR y regalías) | M3 | año anterior | la serie observada (la corrida base) | logaritmo |
| e3 | Probabilidades de cada estado de control $\pi$ y favorabilidad de controlar $F$ (M8.6 y M8.7) | M4 | año anterior | la serie observada (la corrida base) | log-razón para $\pi$ (siguen sumando 1); identidad para $F$ (en desviaciones estándar) |
| e4 | Renta de la coca y del oro por unidad, a precio de referencia | M4 | año anterior | la serie observada (la corrida base) | logaritmo |
| e5 | Electores bajo dominio por tipo de armado (M8.19) | M4 | año anterior | la serie observada (la corrida base) | logaritmo |
| e6 | Resultados electorales: curules por bancada o bloque y votos por bloque | M5 | mismo año | la serie observada (la corrida base) | log-razón (composición que suma 1) |
| e7 | Intensidad de la protesta $I_{t}$ ($\chi^{\text{ola}}$) | M5 | mismo año | la serie observada (media geométrica de 516 luchas por año en 1976-2014, M5.14) | logaritmo |
| e8 | Legitimidad $L$ (la $\mathcal{L}$ de M8.9) | M6 | año anterior | la serie observada (la corrida base) | logit |
| e9 | Capacidad judicial relativa $\kappa^{J}$ (M8.8; la sanción desigual de la clasificación de M10) | M6 (en la historia, la serie $c$ de M0) | año anterior | la serie observada (la corrida base); su valor sin dato es 1 | logaritmo |
| e10 | Capacidad de los medios ($\nu^{M}$), afiliación y fieles por iglesia, densidad organizativa y recursos de cooperación, audiencia (recursos de M8.5) | M7 | mismo año | la serie observada (la corrida base) | logit o logaritmo, según el rango de cada una |
| e11 | Apoyo a cada agenda $a_{k,d,c,t}$ ($\chi^{\text{idea}}$) | M7 | mismo año | la serie observada (la corrida base) | logit |

Quedan con $\sigma = 0$: los estados de choque y eventos de M1 (pandemia, damnificados, precios, adopción de drones y de pagos, apoyo externo, garantes, revelaciones y marco legal), que ya llevan su intervalo de M0 (un efecto, una incertidumbre); los datos de M0 (posiciones del Senado, series de condena observadas); y de M7, la población y los migrantes (contables). La confianza interpersonal de M6 entra al contrato pero M8 no la usa. La clasificación es la de `datos/acople_aleatorio.json`: el criterio es «cuadre frente a reacción», y M8 reacciona a estas variables como señal en vez de sumarlas en una identidad con su emisor.

**Salidas**

| Variable | Unidad | A |
|---|---|---|
| Multiplicador de momios del voto por bloque de M5 y departamento (M8.19; en historia + Δ, su diferencia, M8.19a) | razón | M5, el año siguiente |
| Alianzas electorales entre bancadas, movimientos e iglesias (quién respalda al mismo candidato) | partición | M5, el año siguiente |
| Gabinete $G^{*}$, apoyo $L^{*}$, participación $\sigma_b$ y cuotas de curules $s^{G}$ y $s^{L}$ (en historia + Δ, sus diferencias) | conjunto; fracción | M5, el año siguiente (M5 es el dueño de $s_t$ y de $Q_t$, que le pasa a M3); M10 |
| Multiplicador de los índices de control del armado contrainsurgente (M8.20): solo en exploración; en lo publicado no se emite | log de momios | M4, el mismo año |
| Partición, aliados efectivos, semáforo, riesgo condicional de ruptura y clase de cada par | frecuencia | M10, el mismo año |
| Motivos de cada alianza (M8.22) | utilidad normalizada | M10 (Q5) |
| Diagnósticos: vueltas, unicidad (ARI y brecha de potencial), $\delta_{\text{pares}}$, $\eta^{-}$, potencial | — | M10 |
| Marca de arrastre: $\Delta p_{ij,r,t}$ (qué celdas del semáforo cambian de banda al prender el arrastre) y tamaños de ola $S^{\text{ola}}_{r,t}$ con su $\hat\tau$ (diagnóstico, exploración) | frecuencia; conteo; adimensional | M10, el mismo año |

**Para el contrato (`src/acople/contrato.js`):**

- **Dueño de la coalición y de las cuotas: M5.** M5 ya declara como suyas $s_t$ y $Q_t$, y M3 las lee de M5 el mismo año. M8 entrega a M5, con un año de rezago, el gabinete, el apoyo, las participaciones y sus cuotas de curules ($s^{G}$ y $s^{L}$, con otra sigla para no confundirlas con la $s_t$ de M5), y M5 las convierte en $s_t$ y $Q_t$ (M5.5 ya dice que, con M8 prendido, la cuota sale de la partición de alianzas del año anterior). M8 no le entrega nada a M3. Con M8 apagado rige la coalición observada (modo histórico) o la preelectoral de M5 (modo escenario).
- **El voto.** El objeto es uno: $m$ por bloque de M5 y departamento, que M5 aplica al voto coaccionable de M4 con la forma multinomial de M8.19 y después agrega a sus bloques nacionales. La tabla que lleva cada actor político local a un bloque de M5 se fija antes de calibrar (M8.1).
- **Lectores que faltan en otros motores:** M1 (pandemia, damnificados, precios, adopción de drones y de pagos, revelaciones), M7 (migrantes por departamento), M5 ($I_t$; curules del mismo año), M4 (renta de la coca y del oro) y M3 (renta capturable).
- **Aristas de la página:** faltan M5 → M8 (curules, votos y protesta; mismo año), M6 → M8 (legitimidad y confianza; año anterior: la «confianza» sale de la arista M7 → M8), M3 → M8 (renta capturable; año anterior); M1 → M8 debe sumar pandemia, damnificados, precios, adopción y revelaciones; M4 → M8, las probabilidades de control, los electores y las rentas; M0 → M8, la serie de condena. La arista M8 → M3 que proponía la versión anterior se retira.
- **Escala espacial.** M8 juega en unas 20 subregiones y casi todas sus entradas llegan por departamento: el contrato debe traer una tabla de pesos departamento → subregión (por población del censo, fijada antes de calibrar) para $\nu^{M}$, los damnificados, los migrantes y los pesos $w_{d,r}$ del multiplicador. La calcula M10 con la población de M7.
- **El año de posesión.** M5 corre antes que M8, así que en el año en que se posesiona un gobierno M5 usa la coalición preelectoral y la de M8 rige desde el año siguiente. Es una decisión de orden del paso; no se apoya en ningún estudio de validación.

## Cómo se calibra y cómo se valida

**Calibración**

| Qué | Serie (id) | Periodo | Cómo |
|---|---|---|---|
| $\mu$ (patrón 25) | `acemoglu-robinson-santos-2013-replicacion`: Tabla 3 (Senado, voto de terceros partidos: +16,59 puntos en 2002 y +16,18 en 2006 sin controles; +11,73 y +7,99 con controles; frente a 1991, entre municipios de presencia paramilitar alta y baja) | 1991-2006 | En **modo estructura** (cuñas congeladas en su promedio), M4 y M5 simulan ataques y votos y se corre la misma regresión sobre lo simulado: presencia alta = por encima del percentil 75 de ataques paramilitares por mil habitantes en 1997-2001, con efectos fijos de municipio y año (de departamento mientras M4 no sea municipal). $\mu$ se calibra junto con el bloque de alianzas: cada juego de parámetros del ensamble recibe su propio $\mu$ por ABC de rechazo (malla de 41 valores en el previo, tolerancia de `datos/patrones.json`), y se publican $\mu\,\bar e$ y la fracción de aceptaciones a menos de 5 % del borde del previo. La Tabla 4 (voto presidencial: +4,55 en 2002 y +10,86 en 2006, frente a 1998) no se usa mientras M5 no tenga voto presidencial por departamento. Los dos hechos del catálogo de alianzas que salen de este estudio no validan nada (un estudio, un rol). En modo histórico los votos son los observados y la regresión reproduciría el estudio por construcción |
| Prueba dentro de muestra (patrón 27 hasta 2012) | `datos/alianzas_documentadas.json`: 60 hechos que empiezan hasta 2012 (el acuerdo de 2016 pasa al otro lado del corte), de los que 48 pueden validar: 31 de colusión, 6 de negociación, 5 de coalición y 6 de concertación (clasificación preliminar en el JSON) | 1970-2012 (el catálogo empieza en 1956 y el modelo en 1970) | No ajusta ningún peso: van por regla. Es el criterio dentro de muestra de la compuerta 2 y sirve para estimar el nulo de frecuencias |
| Escalas y medianas (M8.4 y M8.5a) y escalas de los choques ($\chi^{0}$) | Los insumos de M8.5 a M8.8 y los estados de los choques | 1970-2012 ($\chi^{0}$: 1970-2026) | Se calculan una vez, por tipo de arena, y se congelan en `datos/` |
| Eventos de cada choque | Los de «Prueba dentro de muestra» de cada familia | hasta 2012 | Dirección del «si»; no se ajusta nada; los de prensa solo exploran |

**Validación** (patrones reservados: nunca fijan ni ajustan nada)

| Patrón | Serie (id) | Periodo | Criterio: qué haría rechazar el motor |
|---|---|---|---|
| Neutralidad | M4 y M5 con M8 apagado; M5 con M8 prendido sin Δ | 1970-2026 | Con M8 apagado, M4 y M5 deben dar idéntico; con M8 prendido en la corrida base de historia + Δ, M5 debe dar la historia en lo que lee de M8. Si no, M8 no se acopla |
| Convergencia y unicidad (compuerta 5) | Corridas propias | 1970-2026 | Todas las arenas-año convergen dentro de $V_{\max}$ (una que no, es un error de implementación) y la partición escogida con dos lotes de semillas coincide (ARI de 0,9 o más) o difiere en potencial en 1 % o menos, en al menos 95 % de las arenas-año; si no, M8 queda como explorador, sin cifras |
| 27 desde 2013 · retroprueba | `datos/alianzas_documentadas.json`: 11 hechos cerrados de 2013-2025 (los 10 que empiezan en esos años y el acuerdo de 2016, que se forma después del corte), de los que 3 pueden validar: dos de concertación con informe oficial y el acuerdo de 2016 (negociación legal, informe oficial). No validan 6 de prensa verificada, 1 de iglesias con partidos y el de 2022-2026 que solo se sostiene en el informe de 2026; se excluyen además 5 procesos abiertos y 4 hechos de 2026 | 2013-2025 | Con 3 hechos la prueba en el tiempo no se puede hacer (la regla pide al menos 8 familias). Va la salida que fija la arquitectura: validación cruzada dejando una familia fuera en 1970-2025, con los 51 hechos que pueden validar. Debe ganarles a los tres nulos fijados de antemano (frecuencia de cada par en los otros años, «todos con el gobierno» y fechas permutadas) por fuera de su intervalo de 95 % (bootstrap por familia), con el mismo número de alarmas que el nulo de frecuencias, después de pasar las alianzas efectivas del modelo por M8.23. Los hechos que son el mismo episodio que un evento de validación de choques cuentan una sola vez. El «si» queda en calidad baja |
| Ablación | El mismo catálogo | 2013-2025 | Con M8 prendido la predicción no empeora frente a M8 apagado; no cuentan el patrón 25 ni los dos hechos que salen de su estudio |
| Coalición: entradas y salidas | `h2-whogov-4-0-gabinetes-1966-2025`: 33 eventos de partidos en 2015-2025, 19 entradas y 14 salidas (`datos/whogov_eventos.json`, de `tools/whogov_eventos.js`; recontado el 9-dic: 2013 y 2014 no tienen ninguno) | 2015-2025 (2013 y 2014 los usa M5 para calibrar las cuotas: partición P08) | Debe acertar el año (±1) de más eventos que los nulos de persistencia y de frecuencia. Es la única prueba en el tiempo con otra fuente; si la pasa, el «si» de la clase de coalición puede subir a calidad media |
| Coalición: tamaño | `coalicion_senado_inicio` de `datos/politica_gobernabilidad.json` (supuestos documentados; 10 periodos con dato, sin 1970-1974, que es el estado inicial, ni 2026-2030, el año en curso) frente a $s^{L}$; y `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales` (patrón reservado: cuota de curules de 12 gabinetes colombianos, sin saber si es de una cámara o de las dos) frente a $s^{G}$ | 1974-2022; 1978-2010 | El error absoluto medio de $s^{L}$ debe ser menor que el del nulo «Riker puro» (gabinete mínimo por curules, sin utilidades). Con Freudenreich, solo el signo: el logit condicional reestimado sobre las coaliciones simuladas debe dar negativo el número de partidos. El −1,32 es una reestimación propia con los datos de réplica, de 13 democracias de la región y sin cotejar con la Tabla 1 del artículo: es de peldaño 3 y no es un ancla numérica |
| Rivalidad armada | `h6-ucdp-nonstate-conflict-261`: 38 díada-año con 25 muertes o más | 1990-2025 | Los pares con díada no deben salir aliados efectivos en más de 10 % de esas díada-año en su subregión; se reporta también $\eta^{-}$ |
| Choques | Eventos de «Se valida con» de cada familia | posteriores al corte | El par afectado debe cambiar de estado en la ventana del evento (±1 año) más que con las fechas permutadas. Solo dirección, sin cifra; no suma evidencia a la retroprueba, porque varios son los mismos episodios |
| Transiciones de control (Brier, M4) | Transiciones de la bóveda de M4 | 2013-2024 | Con $\mu_T$ recorrido en su intervalo de exploración, el puntaje no puede empeorar; el tramo del intervalo en que empeora se marca. Ya no se da por cumplida «por construcción» |
| Implementación del acuerdo de 2016 (débil) | `kroc-pam-colombia-barometer-2025`: 578 estipulaciones; completas de 23,5 % (dic-2018) a 33,9 % (nov-2024) | 2016-2024 | Solo descriptivo: la alianza legal posterior al acuerdo no debe romperse mientras avanza la implementación |
| Arrastre (prueba de rechazo, 8-dic) | `datos/alianzas_documentadas.json` (retroprueba y ablación de arriba) y `h2-whogov-4-0-gabinetes-1966-2025` (33 eventos de partidos) | 1970-2025 (validación cruzada) y 2015-2025 | Con $w_{Y} > 0$ el modelo debe (1) ganarle a $w_{Y} = 0$ en la retroprueba de validación cruzada por familia, por fuera del intervalo de 95 % (bootstrap por familia), con el mismo número de alarmas; (2) no empeorar la rivalidad armada (menos de 10 % de las díada-año aliadas) ni $\eta^{-}$ ni la ablación; y (3) acertar más el agrupamiento de las entradas de partidos al gabinete: el índice $\sum_{t}\binom{n_{t}}{2}$ de entradas del mismo año frente a las fechas permutadas (19 entradas en 2015-2025: potencia baja). Si no, $w_{Y} = 0$ y el arrastre queda solo como prueba de sensibilidad y mapa de exploración. |
| Peso aleatorio de los enlaces de conducta (A1, 8-dic) | Las salidas de M8 con bóveda: $s^{L}$ frente a `coalicion_senado_inicio` y las entradas y salidas de partidos de WhoGov | 2015-2025 | Como `M10.A1`: la cobertura de 90 % de las bandas con $\hat\sigma$ queda más cerca de 0,90 que con $\sigma = 0$ y el puntaje de intervalo (M0.19, $\alpha = 0{,}10$) baja, con la diferencia fuera de cero por bootstrap por bloques; si no, $\sigma = 0$ por clase de enlaces. Con 3 hechos que pueden validar y 33 eventos de WhoGov la potencia es baja: si no concluye, $\sigma_{e} = 0$ en lo publicado. |

**Calidad que se puede esperar.** Con el catálogo, el «si» queda en calidad baja: después de 2012 solo hay 3 hechos que pueden validar. La única clase con una prueba en el tiempo de verdad es la coalición de gobierno, con los 33 eventos de gabinete de WhoGov de 2015-2025, que vienen de otra fuente; si la pasa, el «si» de esa clase puede subir a calidad media. El «cuánto» existe solo para el voto en el tipo político–armado contrainsurgente. M8 no tiene prueba de Δ: ningún cambio de política sobre alianzas tiene una estimación independiente. Si fallan la retroprueba, la ablación o el Brier, M8 queda como explorador de escenarios y sus números no salen en las respuestas (sección 2.5 de la arquitectura).

**Pendiente fuera de este documento.** `docs/FUENTES-MOTOR.md` le da a Acemoglu, Robinson y Santos (2013) los roles de parámetro y validación en las filas de M4, M8 y M0, y el catálogo le asigna cuatro usos: debe quedar solo como patrón de calibración 25. `datos/procedencia.json` y `datos/patrones.json` no existen todavía; la decisión de rol de ese estudio, las escalas y las tolerancias de M8 van ahí antes de calibrar, y la prueba automática de un estudio, un rol no se puede correr hasta entonces.

## Modo neutro

Con M8 apagado: no hay multiplicador del voto ($\mu = 0$; multiplicador 1 en M5), M8 no le entrega nada a M4 y la coalición y las cuotas vienen forzadas: en modo histórico, las observadas (`datos/politica_gobernabilidad.json`, PresCab y WhoGov); en modo escenario, la coalición preelectoral que arma M5 (por defecto, los partidos que inscribieron al elegido, como dispone la Ley 1909 de 2018 según la nota H2). No hay semáforo. Entonces M4 y M5 dan lo mismo que sin M8 (prueba 1 de la sección 2.5), la coalición reproduce la historia observada y el zoom de Steven no cambia: M9 no lee nada de M8, el motor de Steven no tiene alianzas (limitación L3 del diagnóstico) y M8 no toca `src/`, así que la huella de `tools/regresion.js` queda igual. Con M8 prendido en historia + Δ, la corrida base entrega diferencias nulas (M8.19a) y M5 reproduce la historia: es otra prueba. Poner los seis pesos en 0 no es el neutro: la utilidad vale 0 en todos los pares, todo empata y la partición inicial queda congelada. **Mecanismos del 8-dic.** Con $w_{Y} = 0$, $\sigma_{e} = 0$ y $\pi_{e} = 0$, M8 da exactamente lo de hoy: $u_{ij,t} = \ddot u_{ij,t}$ (prueba de escritorio: diferencia máxima de utilidad 0,0), el potencial, las mejores respuestas y el semáforo son los de M8.12 a M8.21, y $\omega_{e,t} = 1$ deja pasar cada entrada. Con $w_{Y} > 0$ el juego sigue teniendo una partición estable: la utilidad es simétrica, no cambia dentro del año y la identidad del potencial vale (diferencia máxima de $6 \times 10^{-15}$ en 3.000 movimientos con $w_{Y}$ de 0,5 a 2); las mejores respuestas convergieron en 200 de 200 órdenes con $w_{Y}$ de 0 a 2, con a lo sumo 4 vueltas, y las 200 particiones fueron de Nash. Poner $w_{Y} = 0$ no es apagar M8: el neutro del juego sigue siendo M8 apagado.

## Artificios de cómputo

- **Mejores respuestas en un juego potencial exacto** (Monderer y Shapley 1996; Bogomolnaia y Jackson 2002). Cada vuelta recorre $N$ actores y sus grupos: con $N \le 20$ son menos de 4.000 sumas por vuelta, y en la prueba de escritorio bastaron de 2 a 6 vueltas. Microsegundos por arena-año en JavaScript.
- **Escoger el equilibrio** con $K = \max(20, N)$ arranques y el mayor potencial (M8.14): busca el maximizador del potencial, que es el equilibrio que sobrevive a errores pequeños de tipo logit (Blume 1993); recocido simulado si el máximo no se repite entre lotes.
- **Verificación exhaustiva**, solo en las pruebas: con 10 actores hay 115.975 particiones (Bell de 10) y se recorren en segundos; con 12, 4.213.597. Sirve para comprobar que los arranques encuentran el máximo.
- **Congreso por enumeración**: $2^{B-1}$ gabinetes posibles con la bancada del gobierno; con 12 bancadas son 2.048 por año; la banda de $\delta_s$ curules y la sensibilidad a ±2 curules cuestan otra enumeración por perturbación.
- **Ensamble del semáforo**: hipercubo latino de 50 juegos de parámetros × 5 semillas × 4 sorteos de lo que no tiene dato para decidir, y hasta 300 × 20 para las conclusiones finales. Son del orden de $10^6$ juegos pequeños (21 arenas × 57 años): segundos a un minuto con `worker_threads`.
- **Calibración de $\mu$**: por cada juego de parámetros del ensamble, una malla de 41 valores con 20 semillas y ABC de rechazo; no hace falta emulador. El costo lo ponen las corridas de M4 y M5 de 1991-2006 en modo estructura. La regresión de efectos fijos (transformación dentro de cada unidad) es barata.
- **Retroprueba**: bootstrap por familia (2.000 réplicas), 1.000 permutaciones de fechas para el nulo y validación cruzada dejando una familia fuera.
- **Modelo de observación** (M8.23): adelgazamiento binomial de las alianzas efectivas simuladas con la tasa de registro sorteada de su rango y el factor de rezago.
- **Logit condicional de McFadden** reestimado sobre las coaliciones simuladas, para el contraste de signo con Freudenreich; máxima verosimilitud con BFGS.
- **Azar propio**: M8 usa su generador, así que no toca los sorteos de los demás motores ni la huella.
- **Red entre actores y arrastre (F1 y F3).** La matriz $W$ de $N \times N$ por arena y año (con logaritmos para no desbordar con $\alpha_{N}$ grande) y el arrastre como producto $W \hat A_{t-1}$: del orden de $N^{3}$ sumas por arena-año, con $N \le 40$ unas $6 \times 10^{4}$. Los umbrales $\theta_{i}$ se sortean una vez por corrida con el generador propio de M8. Costo: Microsegundos por arena-año en JavaScript (estimado, no medido); no cambia el costo de las mejores respuestas.
- **Ensamble con el arrastre y los pesos de A1.** El hipercubo latino del semáforo suma dos dimensiones ($w_{Y}$ y $\alpha_{N}$) y una de $\sigma$ común a los enlaces de M8; los pesos $\omega_{e,t}$ los sortea M10 con semillas pareadas entre base y contrafactual, y con A1 prendido el ensamble pasa de 5 a 20 semillas por juego de parámetros (M10.A1). Para $\Delta p$ se corre el mismo ensamble con $w_{Y} = 0$ y las mismas semillas. Costo: Duplica el ensamble solo en la corrida de exploración; el publicado corre una vez.
- **Estimador de Hill de las olas (M8.26).** $\hat\tau = 1 + n / \sum \ln(S_{(m)}/S_{\min})$ sobre los tamaños de ola del ensamble. Costo: Despreciable.

**Prueba de escritorio del 5-dic, rehecha con las ecuaciones corregidas** (valores ilustrativos en una subregión de 11 actores, no son resultados; posiciones $\mathcal{U}[0, 1]$ por actor; guiones en `trabajo-local/ecuaciones/M8-correccion/m8_nucleo_v2.py`, `correr_pruebas_v2.py` y `congreso_v2.py`, salidas en `pruebas_v2.txt` y `congreso_v2.txt`):

1. **Convergencia:** 0 de 200 órdenes sin converger con detección baja, central y alta, con 2 a 6 vueltas.
2. **Potencial exacto:** en 3.000 movimientos al azar, la ganancia del actor y el cambio del potencial difieren a lo sumo en $4{,}4 \times 10^{-15}$ (error de redondeo).
3. **El orden importa y los arranques lo resuelven:** con 10 actores y detección baja, 139 de 200 órdenes llegan al máximo global del potencial (que la enumeración de las 115.975 particiones confirma); con 20 arranques, los 100 lotes lo encuentran. Con detección central y alta, 200 de 200.
4. **Ruptura por exposición e histéresis:** con detección baja ($\bar\pi^{J} = 0{,}01$, $\nu^{M} = 0{,}2$) el par gobierno local–armado contrainsurgente es aliado efectivo y suma confianza e inercia (su utilidad pasa de +0,92 a +2,92 en cinco años). Cuando la detección sube ($\bar\pi^{J} = 0{,}488$, $\nu^{M} = 0{,}8$) la alianza se rompe ese mismo año, por poco (−0,04: el recorte deja la exposición en tres escalas, apenas más de lo que suman la confianza y la inercia). Cuando la detección vuelve a bajar, la utilidad del par vuelve a +0,92 pero en 12 años la alianza no se rehace: la partición quedó en otro equilibrio estable.
5. **Tres trampas:** si la escala de la exposición se recalcula cada año, la utilidad del par sale −0,04 con detección baja, central y alta (la detección deja de pesar); si la ganancia se mide desde cero, con detección baja se arma un grupo de 10 de 11 actores que junta al Estado con los dos armados enemigos; con los seis pesos en 0, la partición inicial no se mueve.
6. **Grupos transitivos:** aun con la escala corregida, entre 9 % y 26 % de los pares que comparten grupo tienen utilidad negativa (por ejemplo, la fuerza pública local con el armado contrainsurgente, con detección baja); por eso el semáforo cuenta solo los aliados efectivos.
7. **Posición sin dato:** con 50 sorteos de las posiciones, el par gobierno local–armado contrainsurgente es aliado efectivo en 46 con detección baja y en 29 con la central.
8. **Congreso:** con las curules del Senado de 2010 (bancadas anónimas de 28, 22, 17, 9, 8, 8, 5 y 5 sobre 102) y 500 juegos de utilidades al azar, 12 no tienen gabinete aceptable (el gobierno queda en minoría), y mover una curul entre dos bancadas que no son del gobierno cambia el gabinete en 67 % de los casos con «al menos la mitad» y la regla de Riker pura, en 29 % con mayoría estricta y en 5,5 % con la banda de 3 curules. En un ejemplo con utilidades fijas, el gabinete con la banda suma 55 curules (53,9 %) y el apoyo 72 (70,6 %); los datos traen 82,4 % para la coalición de cinco partidos de ese año (`coalicion_senado_inicio`, supuesto de T06) y 73,5 % para los partidos con ministro (nota H2). Es solo una muestra de que la regla produce gabinetes pequeños con apoyos más grandes.

**Prueba de escritorio del 8-dic (arrastre; valores ilustrativos en la misma subregión de 11 actores, no son resultados; guion `pruebas_m8.py` de la carpeta de trabajo, sobre `m8_nucleo_v2.py`):**

1. **Neutro:** con $w_{Y} = 0$ la utilidad es la de hoy (diferencia máxima 0,0); sin aliados previos el arrastre vale 0 aunque $w_{Y} = 2$ (no arranca solo).
2. **Red:** las filas de $W$ suman 1; con tres bloques y un actor por tipo el nivel 1 está vacío y pesan solo los niveles 2 y 3 (distancias 2 y 4).
3. **Estructura del juego:** para $w_{Y}$ de 0 a 2, la utilidad es simétrica (diferencia 0), la desviación frente a la de hoy es a lo sumo $w_{Y}$, ningún par cambia de signo (0 de 16.500 pares-corridas), 200 de 200 órdenes convergen a una partición de Nash en a lo sumo 4 vueltas, el potencial sube en cada paso y la identidad del potencial se cumple (diferencia máxima de $6 \times 10^{-15}$ en 3.000 movimientos).
4. **Treinta años seguidos, 60 semillas** (arranque: el Estado, la fuerza pública local y el gobierno local en un grupo; el armado contrainsurgente y el crimen organizado en otro): con $w_{Y}$ de 0, 1 y 2, los pares aliados efectivos al final son 17,0, 17,3 ± 1,0 y 18,0 ± 1,9; los años con entradas nuevas, 3 %, 4 % y 5 %; la ola mayor, 13, 13 y 15 pares; los rivales armados aliados efectivos, 0 % de los años en los tres casos. Con arrastre aditivo en todos los pares (sin la puerta de signo) eran 17,0, 22,3 ± 5,7 y 37,0 ± 12,8 pares y los rivales armados quedaban aliados en 0 %, 15 % y 52 % de los años: por eso la puerta. En esta arena chica el efecto con la puerta es pequeño; no prueba que lo sea en la arena nacional.

## Debilidades y alternativas

- **Los grupos son transitivos.** Si $i$ está con $j$ y $j$ con $k$, el modelo pone a $i$ con $k$. En la prueba de escritorio, entre 9 % y 26 % de los pares que comparten grupo tienen utilidad negativa, y en el banco del verificador matemático casi todas las corridas dejaban algún par de enemigos (el Estado y los armados) en el mismo grupo. Por eso el semáforo, la confianza, la inercia y las rupturas usan solo aliados efectivos, y el grupo se publica aparte con $\eta^{-}$. *Alternativas:* un término de hostilidad $-w_H H_{ij}$ para pares en conflicto armado activo (si $H$ sale de UCDP, la validación de rivalidad deja de valer, porque sería eco), o formación de redes con estabilidad por pares (Jackson y Wolinsky 1996); con utilidades aditivas por enlace es trivial (el enlace existe si $u_{ij} > 0$) y pierde la interdependencia, y con externalidades se pierde la garantía de equilibrio.
- **Histéresis.** Con inercia y confianza, una alianza rota no se rehace hasta que sus fundamentos superen una banda de 2 a 3 términos: hay varios equilibrios a lo largo del tiempo, y el estado inicial puede pesar más que la calibración (en el banco del verificador, con los mismos fundamentos, arrancar con todos juntos dejaba un grupo de 11 y arrancar con todos solos, seis grupos, los dos estables por 30 años). Por eso el estado inicial es una dimensión del ensamble (todos solos; solo los hechos del catálogo; con el Frente Nacional), se publica cuántos pares dependen de él y se publica la sensibilidad a $w_C$ y $w_I$ en {0,5; 1; 2}.
- **Tendencia a grupos grandes.** En un juego aditivo un actor suma lo que saca con cada miembro, y muchos pares algo positivos pesan más que un par muy negativo. Medir la ganancia contra un socio típico lo atenúa, no lo elimina. *Alternativa:* un costo fijo de coordinación por socio o términos de tamaño (coalición mínima entre armados, Christia 2012), como variantes de exploración; rompen la aditividad o suman un parámetro.
- **Pesos por regla.** Iguales tras normalizar pueden ajustar mal. *Alternativa:* estimarlos con un logit sobre el catálogo; entonces el catálogo ya no puede validar (eco), así que queda solo para explorar.
- **La escala decide mucho.** La mediana y el cuantil de 1970-2012 dependen de qué pares y años entran al cálculo. Se publican las variantes de cuantil (0,90 y 0,99), la escala conjunta de las dos clases de arena y la ganancia desde cero.
- **Lo que llegó a un juez.** De los hechos con fallo, 20 involucran a paramilitares y 1 a guerrillas. La tasa de registro (M8.23) hace explícito el filtro y el rezago, pero su rango no se puede estimar, y $\bar\rho_{1}$ y $\bar\pi^{J}$ no se separan con el catálogo; el hueco del tipo simétrico político–armado insurgente se muestra como hueco.
- **Detección sin dato para la alianza.** $\bar\pi^{J}$ solo tiene cotas por procesado y de otros delitos (0,038 a 0,488); los aforados (Ley 600) no están en la base de la Fiscalía; el costo de la base no descuenta el rezago entre pacto y condena. *Alternativas:* una variante con descuento anual, cuya tasa no tiene fuente y se recorre; y otra en que el costo recae solo en el miembro no armado del par, porque el armado ya responde por concierto para delinquir (entonces la alianza entre armados no tendría costo de exposición).
- **Amenaza sin productor.** La amenaza común solo cubre lo territorial de M4: la violencia contra organizaciones, movimientos y bancadas no la exporta ningún motor, así que para ellos $T$ vale 0.
- **Posiciones sin datos antes de 2017.** Sin V-Party ni PELA-USAL, las posiciones se sortean y la clase de coalición casi no distingue a un afín de un opuesto (pregunta 2).
- **¿Coalición antes o después de la elección?** Los compromisos preelectorales podrían pesar mucho en la formación de gabinetes (lo sugiere una reestimación propia con los datos de réplica de Freudenreich, de 13 democracias de la región y sin cotejar con el artículo), y la arquitectura arma la coalición después, con cuotas. Como Freudenreich es patrón reservado, no decide el diseño: se corren las dos versiones (compromisos fijos más suma posterior con cuotas, o solo la suma posterior) y se publica la diferencia.
- **Cuotas proporcionales como regla.** La razón de Gamson observada va de 0,66 a 1,79 entre los partidos de un mismo gobierno (2010-2014; nota H2, con PresCab y las curules del Senado) y de 0,99 a 1,56 en cuatro años (1987, 1994, 2012 y 2018) de un panel de calidad baja, con tamaños de cámara inflados. Se valida, no se impone.
- **El multiplicador mide presencia, no el pacto.** El estudio de Acemoglu, Robinson y Santos compara municipios de presencia paramilitar alta y baja respecto de 1991 y mide el voto de terceros partidos; atribuirle todo a la alianza puede inflar $\mu$, y se supone que el bloque del brazo local recoge ese voto. Mientras M4 sea departamental, la regresión se replica con 33 unidades y poca potencia: el criterio se queda en signo y orden de magnitud. La versión de trabajo del NBER da cifras algo distintas (13,71 y 14,54 puntos); se usa la de la revista. La ficha T12 propone anclar el multiplicador al estudio; la arquitectura lo prohíbe (un estudio, un rol), y aquí se sigue la arquitectura.
- **El territorio sin cifra.** Hasta medir el efecto de la alianza en el control (Daly 2021), Q8a no recibe nada de M8 en lo publicado, y en la exploración $\mu_T$ recorre un orden de magnitud a cada lado (pregunta 1).
- **Validación corta.** Después de 2012 hay 11 hechos cerrados y solo 3 pueden validar: 6 son de prensa verificada, uno es de iglesias con partidos y otro solo se sostiene en un informe del año en curso. La prueba en el tiempo del catálogo no se puede hacer en ninguna clase; solo la coalición de gobierno tiene otra fuente (WhoGov). Medios (2 hechos) e iglesias (4) no se validan ni se muestran hasta la ola 2c. De terceros no queda ningún evento de validación que no sea de prensa, y en tecnología, uno. *Alternativa:* que la ola 2c busque fallo, informe oficial o estudio para los hechos de 2013-2025 que hoy solo tienen prensa.
- **El gobierno nacional no colude en la base.** La arquitectura deja la tolerancia local con armados solo como escenario. Es una decisión de diseño que puede sesgar a favor de quien gobierna; por eso se publica también la corrida con la bandera prendida.
- **Crítica de Lucas.** Las reglas de decisión son fijas; una política nueva puede cambiar cómo se alían los actores, y eso no lo ve el modelo.
- **Paso anual.** Los pactos regionales se cerraban de uno a cuatro meses antes de las elecciones (nota F12A); el año los agrega y no distingue el orden dentro del año.
- **El arrastre no tiene evidencia colombiana.** Ningún estudio del catálogo mide cuánto pesa que los aliados de mis aliados se alíen con alguien: $w_{Y}$, $\alpha_{N}$ y los umbrales son rangos de peldaño 5, y la prueba de rechazo (la retroprueba de validación cruzada y el agrupamiento de las entradas al gabinete, con 19 entradas en 2015-2025) tiene poca potencia. Si no gana, $w_{Y} = 0$.
- **El arrastre ensancha la tendencia a los grupos grandes y la histéresis.** Ya había tendencia a grupos grandes (los grupos son transitivos) y una banda de histéresis de 2 a 3 términos; con el arrastre la banda llega a 5 y, sin la puerta de signo, los rivales armados terminaban juntos. La puerta evita el cambio de signo, no la tendencia: se publican $\eta^{-}$ y el tamaño de los grupos con y sin arrastre.
- **La red usa tipos y bloques, no cercanía real.** El nivel de distancia entre actores es una regla (mismo tipo, mismo bloque, otro bloque); la cercanía verdadera (reuniones, financiadores, territorio compartido, posición política) puede ser otra. Variantes: pesar por recursos, la distancia $\lvert\xi_{i} - \xi_{k}\rvert$ de M8.7 o la territorial; sin datos, queda el nivel.
- **La cascada corre entre años y no dentro del año.** La iteración monótona dentro del año de F3 rompería la simetría de pares y con ella el juego potencial; con el año anterior se conserva la partición estable, pero las olas rápidas (varias adhesiones en meses de una misma elección, nota F12A) se agregan en un año.
- **El tamaño de las olas no se puede contrastar.** $\hat\tau$ describe al ensamble; con 19 entradas y 14 salidas de partidos de WhoGov (2015-2025) no se ajusta una potencia, y las demás alianzas del catálogo (80 hechos) son demasiado pocas y de fechas inciertas para medir olas.
- **A1 con escalas congeladas.** Las escalas de M8.4 y M8.5a se calculan una vez sin pesar; un $\omega$ grande puede sacar un valor de la ventana y quedar recortado a tres escalas. Con once enlaces ponderados, el ensamble pide 20 semillas por juego de parámetros.

## Preguntas para Edwin

**Respuestas del 8-dic:**

| Pregunta | Respuesta | Cómo se aplica |
|---|---|---|
| D5 (¿solo un semáforo, con cifra solo para el tipo político–armado contrainsurgente?) | Sí (semáforo al final, etapa E5) | Sin cambio: el arrastre agrega una marca ($\Delta p$), no una cifra. |
| 1 (escribir a la autora de la base de alcaldes, Daly 2021) | Sí: se piden todos los datos, a nombre de Edwin (pregunta 1 de `docs/ECUACIONES-MOTORES.md`) | Opción (a): el canal de M8 al territorio ($\mu_{T}$) sigue sin cifra hasta que responda. |
| 2 (registrarse en V-Party y PELA-USAL) | Sí: V-Party, y PELA-USAL solo si V-Party no cubre los partidos posteriores a 2019 | Opción (b) con (a) de respaldo; mientras llegan, las posiciones de los partidos se sortean. |

**1. ¿Le escribimos a la autora de la base de alcaldes ligados a armados (Daly 2021) para pedirle permiso de usar sus datos y medir cuánto dura el control armado donde gana un alcalde aliado?**

- **Ejemplo.** Hoy la única cifra de M8 es de votos: donde la presencia paramilitar era alta, los terceros partidos sacaron en el Senado de 2002 unos 16 puntos más que donde era baja, comparados con 1991. La base de Daly trae 515 elecciones de alcalde reñidas, 358 ganadas por el candidato ligado a armados en 220 municipios, y el control de cada armado por municipio; con ella se podría medir cuánto más dura el control armado donde ganó el aliado, con un diseño de regresión discontinua. El registro en Harvard Dataverse no declara licencia y pide contactar a la autora antes de usar los datos.
- **Opciones:** (a) escribirle ya, a nombre del proyecto; (b) no usar la base y dejar el canal del territorio sin cifra; (c) usar solo lo que dice el artículo, que da la dirección en inseguridad y crimen pero no la magnitud en el control que necesita M4.
- **Recomendación: (a).** Mientras responde, M8 no le entrega ningún multiplicador a M4 en lo publicado, y el efecto se explora en un intervalo ancho marcado «sin evidencia».

**2. ¿Registramos un correo suyo en V-Party y en PELA-USAL para tener la posición de los partidos?**

- **Ejemplo.** Sin posiciones, cada bancada recibe una posición al azar en cada corrida, y el modelo de coaliciones casi no distingue a un partido afín de uno opuesto. V-Party da la posición izquierda-derecha en lo económico de hasta 13 partidos colombianos entre 1970 y 2019 (no se han revisado los años codificados de cada uno); PELA-USAL, encuestas a legisladores de 1994 a 2021 (no se ha verificado qué legislaturas de Colombia trae). Las dos piden registro; V-Party pide correo, género y aceptar su política de privacidad.
- **Opciones:** (a) registrarse en las dos; (b) solo en V-Party, que cubre más años; (c) ninguna, y usar solo las votaciones del Senado de 2017-2024, que son abiertas (16.733 votos de 202 senadores en 233 proyectos), aunque el 96 % son «sí» y dejan 1970-2016 sin dato.
- **Recomendación: (b) ya,** y (a) si V-Party no alcanza para los partidos posteriores a 2019.

## Referencias de método citadas aquí y no en la arquitectura

- Blume, L. (1993). «The Statistical Mechanics of Strategic Interaction». *Games and Economic Behavior* 5(3): 387-424. Cita de método; no está en el catálogo.
- Gamson, W. (1961). «A Theory of Coalition Formation». *American Sociological Review* 26(3): 373-382. Origen de la razón que la nota H2 calcula; no está en el catálogo como estudio.
- Hubert, L. y Arabie, P. (1985). «Comparing Partitions». *Journal of Classification* 2(1): 193-218. Índice de Rand ajustado; cita de método, no está en el catálogo.
- Kirkpatrick, S., Gelatt, C. D. y Vecchi, M. P. (1983). «Optimization by Simulated Annealing». *Science* 220(4598): 671-680. Cita de método; no está en el catálogo.
- McKay, M. D., Beckman, R. J. y Conover, W. J. (1979). «A Comparison of Three Methods for Selecting Values of Input Variables in the Analysis of Output from a Computer Code». *Technometrics* 21(2): 239-245. Hipercubo latino; cita de método, no está en el catálogo.
- Las demás (Acemoglu, Robinson y Santos 2013; Arjona 2016; Ballester 2004; Bogomolnaia y Jackson 2002; Christia 2012; Fearon 1995; Jackson y Wolinsky 1996; Monderer y Shapley 1996; Riker 1962) están en las referencias de `docs/ARQUITECTURA-MOTOR.md`; Daly (2021), Freudenreich (2016) e Ibáñez y otros (2019) están en el catálogo con los ids citados arriba; Beltrán y Quiroga (2017) es `rel-beltran-quiroga-2017-pentecostalismo-electoral`, el ancla de M5; Lanzetta (c. 1991) se cita en el evento `eco-ruptura-pacto-cafetero-1989` y no tiene ficha propia.

## Verificación

Tres verificadores independientes revisaron la primera versión de este documento y de `datos/motores/M8.json` el 5-dic: uno de matemática (M), uno de evidencia (E) y uno de choques y acople (A). Se aplicaron los hallazgos altos y medios que resultaron correctos al revisar su evidencia, y los bajos que eran baratos; al aplicarlos aparecieron seis correcciones más (C). Lo que no se aplicó tal cual dice por qué.

| Hallazgo | Lente | Gravedad | Qué se hizo |
|---|---|---|---|
| M8.8 restaba $f_{FP}$ a un índice de medios; $\kappa^{J}$ y $\bar\pi^{J}$ contaban dos veces la condena; 0,222 no es condena sin alianza | M | alta | Aplicado: $X$ multiplicativo con $(1 - f_{FP})$ y $f_{FP}$ como razón de condenas; $\bar\pi^{J}$ definida con $\kappa^{J} = 1$; 0,222 rotulado como cota de regla con un proxy (la absolución); recorte de $\tilde X$ a 3 |
| M8.4 no decía con qué parámetros se congela la escala; división por cero; sin recorte | M | alta | Aplicado: escalas constantes en `datos/`, con valores de referencia fijos ($\bar\pi^{J}_{\text{ref}} = 0{,}070$, $\kappa^{J} = 1$, $f_{FP} = 0$, $\tilde P = 1$); respaldo con la desviación estándar; recortes a [−3, 3] y [0, 3]; una escala por tipo de arena |
| La partición transitiva mete enemigos en el mismo grupo y el semáforo los marcaba aliados | M | alta | Aplicado: aliados efectivos $\hat A$ para el semáforo, la confianza, la inercia y las rupturas; el grupo se publica aparte; diagnóstico $\eta^{-}$. El término de hostilidad queda como variante: con UCDP como insumo, la validación de rivalidad sería eco |
| El multiplicador del voto no conservaba la suma, fallaba en 0 o 1 y no encajaba con M5.3 | M | media | Aplicado: forma multinomial, por bloque de M5 y departamento, sobre el voto coaccionable de M4; tabla del actor local al bloque |
| $\mu$ se identifica solo como $\mu\,\bar e$ y el previo podía truncar | M | media | Aplicado: previo ±ln 30; calibración conjunta por juego del ensamble; se publican $\mu\,\bar e$ y la fracción de aceptaciones en el borde; aclarado que la Tabla 3 es de terceros partidos |
| M8.20 no encajaba con M4.7 y $h'$ podía pasar de 1 | M | media | Aplicado: $\ln m^{T}$ en $\eta_{E \to D_k}$ y $\eta_{D_k \to A_k}$, con el signo escrito; se borró el riesgo $h$ |
| Recursos en unidades mezcladas; conjunto de recursos sin enumerar; actores con más necesidades favorecidos | M | media | Aplicado: M8.5a (cada recurso a [0, 1]), conjunto enumerado, regla de necesidad a recurso y $R$ dividida por las necesidades |
| $T$ crecía con el tamaño de la arena; $\theta$ con tres magnitudes; $Q_{95} = 0$ | M | media | Aplicado: media sobre los terceros; $\theta$ = solapamiento territorial con las $\pi$ de M4; respaldo de M8.4. No se cambió que un aliado pueda amenazar: $\theta$ es del año anterior y de M4, que no ve alianzas |
| La distancia sorteada par por par no es una métrica; el territorio crecía con las subregiones; salto en 2017; la prueba usó U[0; 0,5] | M | media | Aplicado: posiciones por actor y corrida; percentil e inversa con datos medidos; promedio sobre subregiones; prueba rehecha con U[0, 1] |
| Histéresis entre años no declarada | M | media | Aplicado: declarada, con el ancho de la banda; el estado inicial es una dimensión del ensamble; sensibilidad a $w_C$ y $w_I$; la prueba de escritorio la muestra |
| La unicidad exacta no se cumple con arenas grandes; la convergencia es una tautología; Blume mal aplicado; $\delta_{\text{pares}}$ con denominador 0 | M | media | Aplicado: ARI de 0,9 o brecha de potencial de 1 %; $K = \max(20, N)$ y recocido simulado; la convergencia queda como prueba de implementación; Blume se cita para el objetivo (el maximizador del potencial), no para el procedimiento; «no aplica» con denominador 0 |
| Gabinete mínimo discontinuo, «al menos la mitad», aceptabilidad no monótona, $\lambda$ mal explicado | M | media | Aplicado: mayoría estricta; banda de 3 curules con la más afín (la perturbación de una curul cambia el gabinete en 5,5 % de los casos frente a 67 %); sensibilidad a ±2 curules; enumeración declarada; $\lambda$ aclarado |
| Los términos de choque tenían escalas incomparables, eran asimétricos y entraban en nivel | M | media | Aplicado: $\tilde\chi = \chi/\chi^{0}$; términos simétricos; el pulso con memoria de terceros se reemplazó por años codificados; $\beta_{\text{gar}}$ en vez de $\gamma_{\text{gar}}$; forma en Δ en historia + Δ; la protesta escalada entre 0 y 1 |
| M8.23 ignoraba que las condenas llegan tarde; $\rho_1$ y $\bar\pi^{J}$ inconsistentes | M | media | Aplicado: tasa de registro con rezago de 7 a 20 años (nota F12A); $\bar\rho_{1}$ con rango propio; se sortean con $\bar\rho_{1} \ge \bar\pi^{J}$ y se publica su cociente |
| M8 prendido no tenía cuña; pesos en 0 no son «sin alianzas» | M | media | Aplicado: M8.19a entrega diferencias para el multiplicador, $s^{G}$, $s^{L}$ y $\sigma_b$; prueba de que la base da la historia; documentado que los pesos en 0 congelan la partición |
| El semáforo es una frecuencia, no una probabilidad; la ruptura era incondicional; diseño del ensamble sin declarar | M | media | Aplicado: rotulado como frecuencia; riesgo de ruptura condicional $h$; hipercubo latino de 50 puntos; sensibilidad de la banda y celdas marcadas |
| Rango de $C$ inalcanzable; historia inicial; jugadores nuevos; identidad de las bancadas | M | baja | Aplicado: rango $[-1/L,\ 1 + \mathcal{L}]$; historia previa = partición inicial; nuevos en 0; identidad por bloque de M5 y orden de tamaño |
| Símbolos con dos o tres sentidos | M | baja | Aplicado: $\Pi$, $\nu^{M}$, $\sigma_b$, $\xi$, $\chi$, $\varphi^{\text{tec}}$, $x^{\text{tec}}$, $x^{\text{ext}}$, $Z_k$, $\mathcal{L}$, $\tilde I^{\text{prot}}$, $s^{G}$ y $s^{L}$; índice $n$ en M8.9; $\bar u$ definido; $S$ aclarado en M8.12. Se mantuvieron $p$ (semáforo) y $\ell$ (rezago), que ya no chocan |
| La prueba de escritorio usó U[0; 0,5]; 2 o 3 hechos validables; 0,49; Jackson y Wolinsky | M | baja | Aplicado: prueba rehecha con las ecuaciones corregidas (números nuevos); conteo reconciliado (3 hechos, otra composición); 0,488; $\delta_{\text{pares}}$ como prueba al estilo de Jackson y Wolinsky |
| El estudio del patrón 25 tenía más de un rol: sus dos hechos validaban | E | media | Aplicado: no validan y pasan a la clase 1; la ablación los excluye. Pendiente fuera de M8: `docs/FUENTES-MOTOR.md`, los usos del catálogo y `datos/procedencia.json`, que no existe |
| $\bar\pi^{J}$ con peldaño 1 y un central de otro delito | E | media | Aplicado: sin central, sorteo log-uniforme, peldaño 5, «sin evidencia»; 0,488 solo como cota alta; recuadro de H3 citado. No se partió en dos parámetros, porque el costo del par es uno; la variante del costo solo para el miembro no armado queda en debilidades |
| $\rho_1$ decía «solo con fallo» y copiaba el rango de $\bar\pi^{J}$ | E | media | Aplicado: «fallo o informe oficial»; rango propio de 0,01 a 1, «sin evidencia» |
| $\rho_{2,3}$ y $\rho_4$ sin derivación | E | media | Aplicado: [0,5; 1] y [0; 1], «sin evidencia», sin la palabra «regla» |
| Eco: drones, votos de 2018 y PA-X como entrada y como validación | E | media | Aplicado: los datos de drones y de votos pasan a contexto (no entran a ecuaciones); el evento de drones no valida; los eventos de PA-X no validan el término de garantes |
| Los mismos episodios validaban dos veces | E | media | Aplicado: la validación de choques solo da la dirección y no suma; cada episodio cuenta una vez |
| Eventos de prensa usados para calibrar y validar | E | media | Aplicado: seis eventos de prensa pasan a «solo exploran» |
| Un evento y un hecho cruzaban el corte de 2012 | E | media | Aplicado: el evento de La Habana sale de la prueba dentro de muestra (contexto, misma familia que el acuerdo); el acuerdo de 2016 pasa a 2013-2025. No se movieron todos los hechos que cruzan el corte: en los ilícitos, el «hasta» es la fecha del último fallo, no el fin de la alianza |
| Freudenreich: cifras de otros países, doble rol y comparación sin cámara | E | media | Aplicado: rotulado (reestimación propia, 13 democracias, peldaño 3, sin cotejar, cámara desconocida) y solo el signo; fuera de la justificación del año de posesión; el error medio de $s^{L}$ sin 1970-1974 ni 2026-2030 |
| Conteos por clase no reproducibles; un hecho validable se apoyaba en un informe del año en curso | E | media | Aplicado: regla, excepciones y conteos en el JSON; ese hecho no valida; tres hechos mal clasificados corregidos (C). La columna de clase en el catálogo queda pedida a la ola 2c |
| $f_{FP}$: proxy, central y dueño de la detección | E | media | Aplicado: «proxy: absolución», central 0,11 como el $\varepsilon_{FP}$ de M3 y sorteo común; $\kappa^{J}$ sale de la serie de M0 que también lee M6 |
| $\tilde P$ rotulado como anclado | E | media | Aplicado: «fijado por regla»; sin rango propio, porque lo recorre $\bar\pi^{J}$; pendiente leer el art. 340 |
| $\mu_T = 0$ en lo publicado contra la regla 5 | E | media | Aplicado: no se emite a M4 en lo publicado (arquitectura 2.5); en exploración ±2,303 «sin evidencia» y calidad baja; el Brier ya no se da por cumplido; dirección de Daly anotada sin cifra |
| El choque económico externo no tenía $\beta$ propio | E | media | Aplicado: $\beta_{\text{eco}}$ en [−1, 1]; la renta va a precio de referencia en M8.5; dirección rotulada como hipótesis; el −36 % citado a Lanzetta y al precio |
| 3.219.239 no son damnificados | E | media | Aplicado: son personas del registro (2.350.207 damnificados y 869.032 afectados); el término usa los damnificados. M7 tiene el mismo rótulo: queda para M7 |
| Persistencia de la protesta de 0,86 | E | media | Aplicado: $\rho_I$ de M5 (0,82; de 0,37 a 0,86) |
| AR(1) de 0,71 con peldaño 1 | E | media | Aplicado: se quitó de M8; es $\rho_A$ de M1 y el apoyo externo ya no lleva persistencia |
| UCDP-ESD termina en 2017 y no separa la dirección | E | media | Aplicado: declarado en entradas; dirección codificada a mano; 2018-2026 sin dato y sorteado |
| Dos observaciones presentadas como bajo y alto; «más de»; «fallo» | E | baja | Aplicado: dos puntos con su año; 1,7 como cota inferior; «acuerdo de culpabilidad»; seis países a la nota F17; nota de preconteo |
| Cifras de las ecuaciones sin fila de parámetro | E | baja | Aplicado: filas para el tope de garantes, los cortes, la rivalidad, $E$, la unicidad, la tolerancia ABC y el umbral de dominio |
| «De 25 % a 41 %» y Tabla 4 | E | baja | Aplicado: «16 puntos más que donde la presencia era baja, respecto de 1991»; supuesto declarado; la Tabla 4 no se usa porque M5 no tiene voto presidencial por departamento |
| V-Party y PELA presentados como cobertura completa | E | baja | Aplicado |
| 52 % a 76 % mezclaba dos medidas; Gamson de calidad baja | E | baja | Aplicado: rango por fuente; Gamson como cuatro años de un panel de calidad baja |
| Dueño de los votos confesionales y de la capacidad judicial | E | baja | Aplicado: votos confesionales de M5; M8 lee la afiliación de M7; $\kappa^{J}$ de M0 con referencia 2014-2017; la confianza es la $L$ de M6 |
| Logit al revés y $\gamma$ con dos sentidos | E | baja | Aplicado: $\operatorname{logit} P = \alpha + \gamma\, n$; $\beta_{\text{gar}}$ distinto de $\gamma$ |
| Los $\beta$ ponían ±1 en las columnas como si fuera de la fuente | E | baja | No aplicado tal cual: la instrucción de Edwin pide cada parámetro con su intervalo ancho marcado «sin evidencia» en las columnas; se rotuló como convención de exploración, sin cifra para decidir |
| Dueño doble de la coalición, las cuotas y $s_t$ | A | alta | Aplicado: M5 es el dueño de $s_t$ y $Q_t$; M8 entrega $G^{*}$, $L^{*}$, $\sigma_b$, $s^{G}$ y $s^{L}$ a M5 el año siguiente; se retiró la salida a M3 |
| El multiplicador apuntaba a un voto por bancada y departamento que M5 no tiene | A | alta | Aplicado: por bloque de M5 y departamento, sobre el voto coaccionable; sin el candidato presidencial |
| $\kappa^{J}$ no tenía productor | A | alta | Aplicado: sale de la serie $c$ de M0 (la que lee M6), referencia 2014-2017, neutro 1 |
| Combatientes, rentas armadas y dos formas de $\theta$ sin productor | A | media | Aplicado: coerción y $\theta$ con las $\pi$ de M4; renta armada con la coca y el oro de M4 (se le pide añadir a M8); las otras formas de $\theta$ se borraron |
| M8.20 frente a M4.7 | A | media | Aplicado (igual que el hallazgo de M8.20 de la lente matemática) |
| La confianza institucional es de M6, no de M7 | A | media | Aplicado: $\mathcal{L}$ = la $L$ de M6, del año anterior; M8 no usa $T^{p}$ y lo dice; la arista de la página se corrige |
| Momento y dueño de las entradas de M5 | A | media | Aplicado: curules del mismo año (se le pide a M5); $I_t$ de M5 (se le pide); el calendario no se usa; las posiciones vienen de M0 |
| Dueño de los votos confesionales | A | media | Aplicado (ver la lente de evidencia) |
| Lecturas de M1 que M1 no declara; 0,71 duplicado | A | media | Aplicado: la lista de lo que se le pide a M1 está en entradas; 0,71 fuera de M8 |
| Términos de choque sin escala | A | media | Aplicado: $\chi^{0}$ y la unidad de cada término; el ancho [−1, 1] declarado como convención |
| Tres términos asimétricos | A | media | Aplicado: simétricos, con prueba de simetría; «armado que regula» definido con $\delta^{k} \ge 1/2$ |
| Desastres, apoyo externo y drones contados dos veces | A | media | Aplicado: el apoyo externo solo para actores no estatales; desastres y drones no se prenden junto con el canal del otro motor |
| Vectores de necesidad y tenencia sin tabla; atribución de drones | A | media | Aplicado: tabla de vectores; $x^{\text{tec}}$ de los armados sorteado; «pendiente» de la matriz copiado |
| El término sanitario usaba el rigor, una política propia | A | media | Aplicado: la exposición es la pandemia $Q_t$, exógena |
| Revelaciones de fuera y lista terrorista sin término | A | media | Aplicado: término $\chi^{\text{rev}}$ con $\beta_{\text{rev}}$ «sin evidencia»; la lista terrorista sale de la validación |
| Listas de eventos sin verificación; uno cruza el corte; un agregado; uno de clase propia; «calibra» sin ajuste | A | media | Aplicado: estado de cada evento; prensa «solo explora»; La Habana movida; el agregado de contramovimientos a contexto; el de pagos marcado como propio; «Prueba dentro de muestra» en vez de «Calibra con» |
| Económico externo sin intervalo propio | A | media | Aplicado (ver la lente de evidencia); el precio al productor para la prueba de estrés; el pacto entra como evento |
| Rezago de ideas fuera de las ecuaciones; idea sin índice | A | media | Aplicado: máximo sobre agendas; base por tabla; el rezago electoral queda en la lectura de M5 y se explica por qué no es un parámetro |
| Id inexistente y cifras mal atribuidas | A | baja | Aplicado: `rel-registraduria-senado-2018-datosgov`; seis países a F17; RUD; AR(1) fuera; las 31 gerencias como contexto de `natural.sociedad` |
| Símbolos que chocan | A | baja | Aplicado (ver la lente matemática) |
| Escala espacial sin regla de paso | A | baja | Aplicado: tabla de pesos departamento → subregión en el contrato, que arma M10 |
| La ventana de las escalas y de la prueba dentro de muestra decía 1956-2012, pero el modelo arranca en 1970 | C | — | Corregido a 1970-2012; el hecho de 1956-1957 no se puede comparar y el Frente Nacional, estado inicial, solo cuenta por su fin |
| Dos hechos del estudio del patrón 25 y una asociación municipal estaban como negociaciones de paz | C | — | Pasan a la clase 1 y no validan |
| El plan de ayuda con un gobierno externo contaba como concertación | C | — | Pasa a la clase 0: los externos no juegan |
| M4 exporta la favorabilidad en desviaciones estándar, no de 0 a 1 | C | — | Se lleva a (0, 1) con la logística en M8.7 |
| La «red binacional» del término migratorio no es un jugador | C | — | Se reemplazó por las organizaciones civiles y étnicas de la subregión de frontera |
| Con la forma anterior del choque económico, el par gremio–gobierno no recibía nada (el gobierno no busca renta) | C | — | El término se define sobre los pares que administran una renta |

Además: `datos/motores/M8.json` se regeneró con el mismo LaTeX de este documento (el guion lo toma de aquí) y se comprobó que parsea.

## Integración (5-dic-2026)

Cambios de contrato que hizo la integración de los motores (detalle en `docs/ECUACIONES-MOTORES.md` y `datos/ecuaciones_motores.json`):

- Entradas al día: κ^J de M6; lo que ya declaran M1, M3, M4, M5 y M7; la renta del oro llega como índice.
- M8.20 entra a M4 por la pérdida del dominio (M4.8), restando, como ya lo aplica M4.

## Cambios del 8-dic

### Qué cambió, por qué y con qué decisión

- **D5.** Las alianzas siguen siendo un semáforo, con cifra solo para el tipo político–armado contrainsurgente: el arrastre no agrega ninguna cifra; solo una marca ($\Delta p$) de qué celdas cambian de banda.
- **Efecto de arrastre (M8.24 a M8.26):** una red entre actores (F1: pesos que caen como potencia de una distancia de árbol de tipo, bloque y arena) y umbrales heterogéneos por actor (F3) suman $w_{Y}$ a la utilidad de un par que ya era positivo cuando la red de cada uno está con el otro. La utilidad sigue siendo simétrica y fija dentro del año, así que el juego sigue siendo potencial y siempre hay partición estable. Se agrega el tamaño de las olas y su exponente (descriptivo).
- **La puerta de signo:** sin ella (arrastre aditivo en todos los pares) los dos armados rivales quedaban aliados efectivos en 15 % y 52 % de los años con $w_{Y}$ de 1 y 2 en la prueba de escritorio; con ella, el signo de ningún par cambia. Es un hallazgo de esta revisión.
- **A1 (M8.27):** los once enlaces de conducta que entran a M8 (valor agregado de M2; renta capturable de M3; control, rentas ilegales y electores de M4; resultados electorales y protesta de M5; legitimidad y capacidad judicial de M6; medios, organizaciones, religión y agendas de M7) llevan el peso aleatorio de `M10.A1`, con su escala $h_{e}$ y $\kappa = 1/(1-\pi)$; los estados de choque y los datos quedan con $\sigma = 0$. Neutro: $\sigma = 0$ y $\pi = 0$.
- **Pruebas de rechazo nuevas:** el arrastre frente a $w_{Y} = 0$ en la retroprueba, la rivalidad, la ablación y el agrupamiento de entradas; A1 frente a $\sigma = 0$. Si no ganan, vuelven a su neutro y quedan como sensibilidad.
- **Textos que se actualizan:** el término de ideas de la reacción a choques usa las ocho agendas de la propuesta de M7 (antes siete); las preguntas 1 y 2 de este documento llevan la respuesta de Edwin.

**Comprobaciones hechas**

- **Dimensiones:** $w_{ik}$ y $Y_{ij}$ son fracciones (las filas de $W$ suman 1; $Y \in [0, 1]$); $\chi^{\text{arr}}$ es un indicador; $w_{Y}$ y $u$ están en términos de utilidad, la misma unidad de los seis pesos de M8.3; $\theta_{i} \in [0, 1]$ como $Y$; $S^{\text{ola}}$ es un conteo de pares; $\omega$ es una razón y $v^{\text{rec}}$ conserva la unidad de $v$.
- **Cotas:** $\lvert u - \ddot u \rvert \le w_{Y} \le 2$; la banda de histéresis pasa de 3 a 5 términos como máximo; $u > 0$ si y solo si $\ddot u > 0$ (0 cambios de signo en 16.500 pares-corridas); la escala $h_{e}$ mantiene $v^{\text{rec}}$ en el rango de $v$.
- **Neutro = hoy, con partición estable:** con $w_{Y} = 0$ la utilidad es la de hoy (diferencia 0,0); con $w_{Y}$ de 0,5 a 2 la utilidad es simétrica, la identidad del potencial vale ($6 \times 10^{-15}$ en 3.000 movimientos), 200 de 200 órdenes de mejores respuestas convergen a una partición de Nash y el potencial sube en cada paso: el juego potencial conserva su partición estable.
- **KaTeX, JSON y regresión:** las fórmulas nuevas compilan con KaTeX 0.16 (verificador `katex_check.cjs`); `datos/motores/M8.json` parsea y dice lo mismo que este documento; `node tools/regresion.js` sigue dando «Sin regresión» (no se tocó `src/`).

### Para la integración

- **Ecuaciones nuevas:** M8.24 a M8.27 (cuatro): M8 pasa de 25 a 29. **Parámetros nuevos:** 8 filas (10 símbolos: $w_{Y}$, $\alpha_{N}$, $d_{0}$, $D_{1}$ y $r$, $\theta_{i}$ y los cuatro de A1), todas peldaño 5, ninguna libre: M8 sigue con un libre ($\mu$); 38 pasa a 46 parámetros. $\hat\tau$ no es un parámetro: sale de la corrida.
- **Variables nuevas del contrato:** ninguna. El arrastre usa solo la partición de M8 del año anterior ($\hat A_{t-1}$); la marca $\Delta p$ y las olas $S^{\text{ola}}$ van a M10 como diagnóstico (mismo año).
- **Flechas:** ninguna nueva. Con A1 pesan las que ya existen y entran a M8 (la clasificación de `datos/acople_aleatorio.json`): M2 → M8 (valor agregado), M3 → M8 (renta capturable), M4 → M8 (control, favorabilidad, rentas ilegales, electores; año anterior), M5 → M8 (resultados electorales y protesta; mismo año), M6 → M8 (legitimidad y sanción; año anterior) y M7 → M8 (medios, religión, organizaciones y agendas; mismo año). M7 pasa a entregar ocho agendas, no siete: la tabla fija de qué departamentos y cohortes forman la base de cada tipo de actor (M8.1, «Ideas y movimientos») debe extenderse a las dos nuevas.
- **Lo que pide M10:** sortear los $\omega_{e,t}$ con el factor común por motor emisor y semillas pareadas; sumar $w_{Y}$, $\alpha_{N}$ y un $\sigma$ común al ensamble; correr la exploración con y sin arrastre con las mismas semillas para $\Delta p$; sumar los parámetros nuevos al cribado de Morris.
- **Formas canónicas:** M8.24, M8.25 y M8.27 usan las de `M10.F1`, `M10.F3` y `M10.A1` con sus letras. Dos precisiones para M10: (1) F1 y F3 suponen un motor que hoy copia a alguien; M8 no, así que su neutro es $w_{Y} = 0$ y no $\alpha = \infty$ ni $\eta = 0$, y F3 entre años (no dentro del año) para conservar el juego potencial; (2) la clasificación de las aristas dice que M8 lee de M4 las rentas de la coca y del oro con A1, aunque M8.5 las usa a precio de referencia: por la escala logarítmica, $v^{\text{rec}}$ sigue siendo positiva.
- **Cuentas de ECUACIONES-MOTORES.md:** la ficha de M8 (25 ecuaciones, 38 parámetros, libres: $\mu$) pasa a 29 ecuaciones y 46 parámetros, con el mismo libre. ARQUITECTURA-MOTOR.md, sección 2.5: el arrastre es exploración y no cambia el semáforo.
- **Citas de método sin verificar en esta sesión:** Clauset, Shalizi y Newman (2009, ajuste de potencias). Ninguna se agregó al catálogo.

### Preguntas para Edwin

**1. ¿El arrastre entra al semáforo que se publica o solo a un mapa aparte «con y sin arrastre»?**

- **Ejemplo.** Hoy dos actores salen «aliados con frecuencia alta» según el ensamble sin arrastre. Con el arrastre prendido, alguna celda podría pasar de «media» a «alta» porque los aliados de sus aliados ya están con el otro; nadie ha medido cuánto pesa eso en Colombia. Con 19 entradas de partidos al gabinete en 2015-2025, la prueba no tiene potencia para decidirlo.
- **Opciones:** (a) Solo un mapa aparte: el semáforo publicado se calcula con $w_{Y} = 0$ y se le agrega una marca en las celdas que cambian de banda con el arrastre. (b) Entra al ensamble del semáforo con $w_{Y}$ de 0 a 2, y el semáforo ya lo incluye. (c) No se incluye.
- **Recomendación:** (a): sin estudio el efecto no es cero, pero su tamaño depende de un parámetro que nadie ha medido, y así el semáforo sigue siendo el de D5 mientras el mapa le dice a Edwin dónde el arrastre podría cambiar la lectura.

### Revisión del 9-dic

- **Adopción digital de M7.** M8 lee `m7.digital` del mismo año, como dice el contrato; la tabla de «Entradas» no la listaba. Es de conducta y lleva A1, como la clasifica `datos/acople_aleatorio.json` (las alianzas responden a la adopción digital).
