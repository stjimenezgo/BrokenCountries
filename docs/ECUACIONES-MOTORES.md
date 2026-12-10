# Las ecuaciones de los motores

> 5-dic-2026, puesto al día el 8-dic-2026 · Rama `contrafactuales-pnd` · Para Edwin. Responde «qué ecuaciones o artificios hacen funcionar a cada motor» y cómo reacciona cada uno a los choques externos: avances tecnológicos, influencias de terceros y movimientos que cambian lo que piensa la sociedad, además de los choques naturales, sanitarios, migratorios y económicos. Junta las doce especificaciones de `docs/motores/` (las once del 5-dic, cada una verificada por tres lentes y corregida, y M11, el motor financiero del 8-dic, que todavía no ha pasado esa verificación), el contrato entre motores, el rol de cada estudio y el conteo de parámetros libres. El 8-dic se aplicaron las decisiones de Edwin (`docs/DECISIONES-EDWIN.md`) y sus dos pedidos nuevos: el acople con peso aleatorio y la copia de conductas con modelos fractales (sección 10). Los datos completos están en `datos/ecuaciones_motores.json`, y la clasificación de las aristas en `datos/acople_aleatorio.json`. No cambia código: `src/` no se tocó.

**En cifras (8-dic, con la revisión y las respuestas del 9-dic):** 12 motores, 371 ecuaciones y 960 parámetros, cada uno con su valor neutro, su rango, su fuente, su peldaño y su rol (el 5-dic eran 11 motores, 313 ecuaciones y 748 parámetros). El contrato tiene 164 variables compartidas, cada una con un solo dueño (32 son del 8-dic: las de M11, las de los operadores A1 y F1 a F3, las de la senda climática, la IA y las agendas, y tres que salieron de partir entradas mixtas); quedan 20 que alguien lee y nadie produce (17 del 5-dic y 3 nuevas). Con los dobles dueños hay 20 casos: 14 corregidos (tres cerrados el 9-dic con la revisión de M2), 2 abiertos (la red de capacidad estatal de AGJR y la capacidad que lee M2) y el resto ya estaba bien; ningún lazo dentro del mismo año (el único que había quedó roto, y M11 se acomodó entre M4 y M2 sin crear otro). Las 106 aristas del contrato (92 del 5-dic y 14 de M11) quedaron clasificadas: 55 de conducta, que llevan el peso aleatorio, y 51 contables, que no (tras la respuesta 18 de Edwin, 9-dic; el 8-dic eran 45 y 61). Libres declarados: 16 en la cadena anual y 5 en el juego aparte del zoom (21 en total); la regla de la sección 4.5 admite unos 15. Antes del recuento de M4 del 10-dic eran 18, 23 y unos 16.

## 1. El conjunto en una página

**La idea.** Cada año, de 1970 a 2026 (y en escenarios hasta 2040), los motores corren en un orden fijo. Cada uno calcula sus variables y se las pasa a los que corren después; lo que un motor necesita de otro que corre después, lo lee del año anterior. Así no hay lazos dentro del año: el lazo violencia → aprobación → presupuesto → violencia se cierra en dos años, como en la realidad, donde el presupuesto se aprueba el año anterior.

**La base es la historia.** Cada serie es lo que da su ecuación más una *cuña*, la parte que el modelo no explica. Con las cuñas de cada año la corrida base reproduce lo que pasó; un contrafactual conserva las mismas cuñas, cambia una palanca, y su efecto es la diferencia entre las dos corridas: **historia + Δ** (M2.0, M10.1 y M10.4). Dos pruebas cuidan que eso no sea trampa: la de estructura (sin cuñas año a año, ¿explica el modelo la historia?) y la de Δ (¿reproduce hacia atrás el efecto de un cambio de política real?).

**Los choques entran por un solo lado.** M1 es el único dueño del estado de cada choque (un precio, la fase de El Niño, la adopción de una tecnología, la llegada de un éxodo). Cada motor lo convierte en un término de su ecuación con un efecto β que pone M0 con su rango y su peldaño. Sin estudio, β no es cero: es un intervalo alrededor de cero, marcado «sin evidencia» (sección 3); es simétrico, salvo cuando la contabilidad o la definición fijan el signo, y entonces va de cero al techo (decisión 7 de Edwin, 8-dic).

**Modos.** Cada motor corre *forzado* (sus entradas son datos), *acoplado* (sus entradas vienen de otros motores) o *neutro* (sus mecanismos apagados, para la huella). Se valida forzado antes de acoplarlo.

**Dos cosas nuevas desde el 8-dic.** (1) **Acople con peso aleatorio y copia fractal** (pedido de Edwin): lo que un motor le manda a otro ya no llega siempre igual. Cada enlace de conducta lleva un peso de media 1 que cambia al azar cada año, con memoria y cortes ocasionales (A1); y los modelos de imitación (adopción de tecnologías e ideas, umbrales de protesta, reproche de los pares, norma de la informalidad, contagio de la violencia, conversión religiosa) pasan a copiar con influencia autosimilar entre escalas (F1), memoria larga (F2) y cascadas de cola pesada (F3). Todos tienen un valor neutro que devuelve exactamente las ecuaciones del 5-dic; ninguno es libre; y mientras no haya datos municipales y episodios, entran como intervalo «sin evidencia» o como exploración. Está explicado en la sección 10. (2) **Un motor financiero, M11** (decisión D8), que corre en el paso 8, entre M4 y M2: las tasas, el crédito, la vivienda, la mora y el costo fiscal de los rescates, con la crisis de 1999 como prueba de estructura y de orden de magnitud.

| Paso | Motor | Qué calcula | Lee del mismo año | Entrega |
|---|---|---|---|---|
| 1 | M1 · Reloj | Series del año o procesos de escenario; los choques de las siete familias, con la senda climática creciente y la cartera de tecnologías con la IA como eje; reglas vigentes (con las financieras); eventos y calendario (M1.1 a M1.39) | — (lo de los demás, del año anterior) | Precios, tasas, clima, desastres, pandemia, migración, ayuda y certificación, tecnología, reglas y eventos, a todos |
| 2 | M7 · Tendencias y creencias | Población, escuela, migrantes por departamento, adopción digital en red y con memoria, medios, religión, creencias, ocho agendas y la curva de disposición (M7.1 a M7.22, M7.26 a M7.31) | M1 | Población, escolaridad, migrantes, adopción, capacidad de los medios, afiliación y apoyo a las ocho agendas a M2, M3, M4, M5, M6, M8 y M11 |
| 3 | M5 · Política (primera parte) | Elección si la hay, favorabilidad, coalición y cuotas, agravio, protesta y paro, agendas a votos, reformas y cortes (M5.2 a M5.10, M5.12 a M5.18) | M1, M7 | Reformas, normas caídas, cuotas, protesta y paro a M2, M3, M6 y M8; reformas financieras a M11 |
| 4 | M8 · Alianzas | Partición estable, gabinete, multiplicadores, semáforo y marca de arrastre (M8.1 a M8.27), si está prendido | M1, M7, M5 | Multiplicador del voto y gabinete a M5 (año siguiente); semáforo y marca de arrastre a M10 |
| 5 | M3 · Estado por dentro | Apropiación, embudo de ejecución, obras inconclusas, bien público efectivo con la fuga como cota, capacidad y presencia (M3.1 a M3.29) | M1, M7, M5 | Inversión efectiva y caja a M2; presencia y transferencias a M4; hallazgos a M5 y M6 |
| 6 | M6 · Normas y confianza | Sanción, costo moral y pares en varias escalas; evasión, informalidad, cartera y desvío; legitimidad y confianza; mapa de trampas (M6.1 a M6.27) | M1, M7, M5, M3 | Evasión e informalidad a M2 y M11; freno de la coca a M4; legitimidad y confianza a M2, M4, M8 y M11 (año siguiente) |
| 7 | M4 · Territorio | Favorabilidad, cadena de control, vacíos y contagio en red, olas, violencia, coca, desplazamiento, rentas e índice público por municipio (M4.1 a M4.35) | M1, M7, M8, M3, M6 | Homicidios y renta de la coca a M2; control y violencia a M3, M5, M6, M7 y M8 (año siguiente) |
| 8 | M11 · Sistema financiero (nuevo) | Regla del Banco de la República, tasas, crédito, vivienda, mora, capital, corridas, rescate de FOGAFIN e indicador de crisis (M11.0 a M11.21) | M1, M7, M5, M6 (de M2, el año anterior) | Brecha de crédito, vivienda, tasa y costo de los rescates a M2; agravio de los deudores a M5 (año siguiente); banca a M9 |
| 9 | M2 · Nación | Producción, productividad, capital, fisco, regla fiscal, deuda, inflación y 20 grupos, con la IA y el crédito (M2.0 a M2.28) | M1, M7, M5, M3, M6, M4, M11 | PIB, desempleo, inflación, pobreza y fisco a M5, M6, M7, M9 y M11 (año siguiente); presupuesto del año siguiente a M3 |
| 10 | M5 (cierre) y M10 | Aprobación del año (M5.1) y gobernabilidad (M5.11); identidades, tres partes de cada cifra y bitácora (M10.10 a M10.18) | M2, M4, M3, M7, M11 | Aprobación al zoom; el registro del año |
| 11 | M9 · Zoom | Prueba de estrés de 40 trimestres, solo cuando se pide y solo como prueba (M9.1 a M9.41) | M1 a M6 y M11 | Diferencias pareadas a M10; nada vuelve a la cadena |
| fuera | M0 · Banco y M10 · Coordinador | Reglas de la evidencia (M0.1 a M0.22); experimentos, separación de factores, Shapley, malla, validación y los operadores A1 y F1 a F3 (M10) | — | Efectos con rango y peldaño; contrato, modos, semillas, palancas y pesos aleatorios |

Los documentos de motor escritos antes de M11 dicen «cierre, paso 9» y «paso 10»: con M11 en el paso 8 son el 10 y el 11. El orden detallado, con la lista de ecuaciones de cada paso, está en `paso_anual` de `datos/ecuaciones_motores.json`. M11 lee de M2 solo el año anterior y le entrega a M2 el mismo año, así que el lazo crédito → producción → mora → crédito se cierra en dos años y no hay lazo dentro del año.

## 2. Los motores, uno por uno

Para cada motor: qué hace, qué cambió el 8-dic, sus ecuaciones centrales con una explicación en palabras y cómo reacciona a cada familia de choque. Cada ecuación y cada parámetro, con su neutro, su rango, su fuente, su peldaño y su rol, están en el documento del motor. Los operadores A1 y F1 a F3 se explican en la sección 10.

### M0 · Banco de evidencia

No simula. Es el reglamento con que una cifra entra al modelo: con qué valor, qué ancho, qué peldaño y qué rol. Tiene 0 parámetros libres. Documento completo: [`docs/motores/M0-banco-de-evidencia.md`](motores/M0-banco-de-evidencia.md).

*22 ecuaciones, 24 parámetros; libres: ninguno. Choques: 7 familias: M0 fija con qué β, ancho y peldaño llega cada una (no recibe choques dentro de la corrida).*

**Qué cambió el 8-dic.** M0.6 admite el intervalo de cero al techo cuando la contabilidad o la definición fijan el signo (decisión 7); M0.18 pasa a 30 cotejos al azar, hechos por cualquiera, con la cota exacta de Clopper y Pearson (decisión 2); M0.22 (nueva) fija de dónde sale cada parámetro de A1 y de F1 a F3. El sello de las huellas lo guarda Edwin o Steven, siempre alguien que no construye (D9). De 21 a 22 ecuaciones y de 22 a 24 parámetros.

**Ecuaciones centrales**

- **M0.6 · Sin dato.** Un canal sin estudio no vale cero: su efecto se sortea en un intervalo alrededor de cero, tan ancho como el mayor efecto medido de su clase. El intervalo es simétrico, salvo cuando la contabilidad o la definición fijan el signo (por ejemplo, el gasto fiscal por la migración venezolana): entonces va de cero al techo, con la misma marca «sin evidencia» (decisión 7 de Edwin, 8-dic). Si la clase no tiene ningún efecto medido, el canal no da cifra y queda en exploración.

$$
\tilde\beta_c\sim\mathcal{U}\big(\underline\beta_c,\ \bar\beta_c\big),\qquad [\underline\beta_c,\ \bar\beta_c]=\begin{cases}\big[\min\{0,\ s_c\,a_c\},\ \max\{0,\ s_c\,a_c\}\big] & \text{si la contabilidad o la definición fijan el signo}\ s_c\in\{-1,+1\}\\ \big[-a_c,\ a_c\big] & \text{si no}\end{cases}\qquad a_c=\begin{cases}\big\lceil\max_{j\in J(c)}\max\{\lvert L_j\rvert,\ \lvert U_j\rvert\}\big\rceil & \text{si hay estimaciones colombianas no identificadas del canal que no lo validan}\\ \big\lceil\max_{e\in\mathcal{C}(c)}\lvert c_e\rvert\big\rceil & \text{si no, el mayor efecto medido de su clase}\\ \text{sin cifra: exploración} & \text{si su clase no tiene ningún efecto medido}\end{cases}
$$

- **M0.3 · Transporte de un intervalo estadístico desde otro país o desde un diseño solo correlacional.** Un intervalo medido en otro país, o con un diseño solo correlacional, se abre al doble a cada lado de su centro; las dos razones no se suman.

$$
L'_e = c_e-\kappa\,(c_e-L_e),\qquad U'_e = c_e+\kappa\,(U_e-c_e),\qquad \kappa=\max\{\kappa_{\text{lugar}},\ \kappa_{\text{diseño}}\}
$$

- **M0.8 · Peldaño de un resultado.** Una cifra vale lo que su insumo más débil: se publica con el peor peldaño entre los insumos que de verdad la mueven y la forma en que se propagó.

$$
k(R)=\max\Big\{k_{\text{prop}}(R),\ \max_{i\in I(R)} k_i\Big\},\qquad I(R)=\Big\{i:\ \hat S_{T,i}>\max\big\{z_{1-0{,}05/n}\,\widehat{\mathrm{ee}}_i,\ s_{\min}\big\}\Big\},\qquad k_{\text{prop}}=\begin{cases}1 & \text{solo identidades y efectos directos}\\ 4 & \text{pasa por dinámica calibrada}\\ 5 & \text{pasa por decisiones de agentes sin efecto medido}\end{cases}
$$

- **M0.9 · Partes de una cifra.** Cada cifra se parte en contabilidad, efecto medido (lo que dan los estudios, solos y juntos) y dinámica del modelo; solo la última lleva calidad.

$$
X=X^{\text{cont}}+X^{\text{ef}}+X^{\text{int}}+X^{\text{din}},\quad X^{\text{cont}}=X\big\vert_{\beta=\beta^{0},\ \text{sin din.}},\quad X^{\text{ef}}=\sum_e\Big(X\big\vert_{e,\ \text{sin din.}}-X^{\text{cont}}\Big),\quad X^{\text{int}}=X\big\vert_{\text{todos},\ \text{sin din.}}-X^{\text{cont}}-X^{\text{ef}},\quad X^{\text{din}}=X-X\big\vert_{\text{todos},\ \text{sin din.}}
$$

- **M0.12 · Prueba de procedencia.** Cuenta las fallas de procedencia (un estudio con dos roles, un evento que fija y valida el mismo canal, un periodo que calibra y valida, un id sin fuente); la versión pasa solo si son cero.

$$
\begin{gathered}F=\sum_{[s]}\mathbf{1}\big\{\lvert \mathrm{rol}([s])\cap\mathcal{R}^{\text{exc}}\rvert>1\big\}+\sum_{c,c'}\big\lvert E^{\text{fija}}_c\cap E^{\text{val}}_{c'}\big\rvert\,\mathbf{1}\big\{c=c'\ \lor\ (M_c\cap M_{c'}\neq\varnothing\ \land\ d_{cc'}=0)\big\}+\sum_{c,d}\big\lvert T^{\text{cal}}_{d,c}\cap T^{\text{val}}_{d,c}\big\rvert+\lvert\mathcal{I}^{\text{sr}}\rvert+\lvert\mathcal{F}^{\text{pat}}\rvert+\lvert\mathcal{V}^{\text{sc}}\rvert,\qquad \text{pasa}\iff F=0 \\ W=\sum_{c\neq c'}\big\lvert E^{\text{fija}}_c\cap E^{\text{val}}_{c'}\big\rvert\,\mathbf{1}\big\{\text{familia}(c)=\text{familia}(c')\ \land\ M_c\cap M_{c'}=\varnothing\big\}\qquad\text{(aviso)}\end{gathered}
$$

- **M0.22 · Evidencia de los parámetros del acople aleatorio y de la copia fractal** (nueva, 8-dic). Los parámetros de A1 y de F1 a F3 (σ, φ, π, ρ_c, α, δ, η y τ) no son libres: M0 les da un valor según de dónde salgan: datos colombianos con su intervalo (peldaño 2), un estudio de otro país con el rango doble (peldaño 3), un intervalo «sin evidencia» con su techo (peldaño 5) o exploración sin cifra. Pide un mínimo de episodios y de observaciones, y evita contar dos veces la dispersión entre contextos: el intervalo de la media va con σ si el enlace es de conducta, y el de predicción va con σ = 0 si es contable. Hoy todos están en exploración.

$$
\hat\sigma_c^{2}=\ln\!\left(1+\frac{\hat\tau_c^{2}}{\hat\mu_c^{2}}\,\frac{1}{g(\varphi,L)}\right),\qquad [\underline\vartheta,\ \bar\vartheta]=\begin{cases}\big[\hat\vartheta-c^{*}\,\widehat{\text{se}},\ \hat\vartheta+c^{*}\,\widehat{\text{se}}\big]\cap\Theta_{\vartheta} & \text{estimado con datos colombianos}\ (n\ge n^{\min}):\ \text{peldaño 2}\\ \big[\hat\vartheta-\kappa_{\text{lugar}}(\hat\vartheta-L),\ \hat\vartheta+\kappa_{\text{lugar}}(U-\hat\vartheta)\big]\cap\Theta_{\vartheta} & \text{estimado en otro país: peldaño 3}\\ \big[\vartheta^{0},\ \bar a_c\big]\ \text{o}\ \big[-\bar a_c,\ \bar a_c\big] & \text{con valor medido en su clase y sin estudio propio: sin evidencia, peldaño 5}\\ \text{sin cifra: exploración} & \text{si la clase no tiene ningún valor medido}\end{cases}
$$

**Reacción a los choques**

M0 no recibe choques dentro de la corrida: su banco queda fijo con su huella. Para cada una de las siete familias fija con qué β, qué ancho y qué peldaño llega el efecto a cada motor (M0.1 a M0.7), y con qué par de estimaciones se prueba esa regla. De los 84 cruces choque × motor del 5-dic, 51 dependen de la regla «sin dato» (M0.6): 9 tienen ancho, 9 están en exploración y 33 en exploración provisional porque su clase está por fijar. Ningún cruce sin β vale cero.

**Desde el 8-dic.** M0.6 admite el intervalo de cero al techo cuando la contabilidad o la definición fijan el signo (el caso escrito es `migratorio.fiscal`, de 0 a 0,5 % del PIB). Con M11 la matriz de choques tiene 91 cruces (los 7 nuevos son `<familia>.financiero`), y M0 todavía clasifica los 84 del 5-dic: los 7 de M11 están por clasificar. La regla de M0.22 cambia qué intervalo de un metaanálisis se entrega a un enlace: el de la media con σ si el enlace es de conducta, el de predicción con σ = 0 si es contable.


### M1 · Reloj: choques, eventos, reglas y tecnología

Marca el año y trae todo lo que llega de afuera: precios y tasas, clima y desastres, pandemias, migración, terceros (EE. UU., multilaterales, Venezuela), reglas de juego y tecnología. Es el único dueño del estado de cada choque; los demás motores aplican su efecto. Documento completo: [`docs/motores/M1-reloj-y-choques.md`](motores/M1-reloj-y-choques.md).

*39 ecuaciones, 141 parámetros; libres: ninguno. Choques: 19 términos propios en las 7 familias y 50 cruces que solo alimenta (43 del 5-dic y los 7 de M11; el receptor aplica el efecto); el 8-dic suma la senda climática (M1.37), la cartera de tecnologías con la IA como eje (M1.38) y la cobertura satelital (M1.39).*

**Qué cambió el 8-dic.** M1.37 (senda climática), M1.38 (cartera de tecnologías con la IA como eje) y M1.39 (cobertura efectiva con internet satelital) son nuevas; M1.19 y M1.20 pasan a Bass en red con memoria larga (F1 y F2); M1.8 a M1.10 llevan el clima creciente; M1.33 suma la IA a los drones. A1 y F3 no entran a M1. De 36 a 39 ecuaciones y de 124 a 141 parámetros.

**Ecuaciones centrales**

- **M1.2 · Precio de cada materia prima (escenario).** En escenarios, el precio real del café, el petróleo y el carbón vuelve hacia su media y recibe una sorpresa cada año; el del oro es una caminata aleatoria con deriva.

$$
\ln P_{k,t} = \mu_k + \phi_k\,\big(\ln P_{k,t-1} - \mu_k\big) + \varepsilon_{k,t}, \qquad k \in \{\text{café},\ \text{petróleo},\ \text{carbón}\}; \qquad \ln P_{\text{oro},t} = \ln P_{\text{oro},t-1} + g_{\text{oro}} + \varepsilon_{\text{oro},t}
$$

- **M1.7 · Fase de El Niño y La Niña.** La fase de El Niño o La Niña de cada año depende solo de la del año anterior, con las frecuencias de paso de 1970-2025.

$$
\Pr\big(F_t = j \mid F_{t-1} = i\big) = \Pi_{ij}, \qquad i, j \in \{\text{Niña},\ \text{neutral},\ \text{Niño}\}
$$

- **M1.9 · Desastres súbitos y pérdidas de fondo.** Los desastres grandes llegan al azar, unos 0,12 por año, y el daño de cada uno se sortea entre los daños observados (de 0,18 % a 1,88 % del PIB de su año). Desde el 8-dic la frecuencia y la severidad llevan la senda climática (M1.37): con el multiplicador en 1 son las de hoy.

$$
N_t \sim \text{Poisson}\big(\lambda_D\,\xi_t\big), \qquad \Delta_t = s_t\sum_{n=1}^{N_t} d_n, \quad d_n \sim \hat{\mathcal{D}}, \qquad \Delta^{\text{men}}_t = \chi_t\,\delta_{\text{men}}, \qquad \chi_t = \xi_t\,s_t
$$

- **M1.12 · Contagio dentro del año (SEIR con rigor).** En una pandemia, el contagio se calcula día a día (susceptibles, expuestos, infecciosos y recuperados) y el rigor de las medidas lo baja; la eficacia del rigor se deduce del crecimiento observado en 2020.

$$
\begin{gathered} \frac{dS}{ds} = -\beta(s)\,\frac{S\,I}{N}, \quad \frac{dE}{ds} = \beta(s)\,\frac{S\,I}{N} - \nu E, \quad \frac{dI}{ds} = \nu E - \gamma I, \quad \frac{dR}{ds} = \gamma I \\[6pt] \beta(s) = R_0\,\gamma\,\Big(1 - \kappa_{\text{rig}}\,\frac{\text{rig}(s)}{100}\Big), \qquad \kappa_{\text{rig}} = \frac{1 - R_{\text{ef}}/R_0}{0{,}872}, \qquad R_{\text{ef}} = \Big(1 + \frac{r_{2020}}{\nu}\Big)\Big(1 + \frac{r_{2020}}{\gamma}\Big), \qquad \frac{1}{\gamma} = T_g - \frac{1}{\nu} \ge 1 \end{gathered}
$$

- **M1.19 · Difusión de Bass en red, con memoria larga (F1 y F2).** Una tecnología se adopta por iniciativa propia (p) y por imitación de quienes ya la usan (q), hasta un techo m. En Colombia casi todo ha sido imitación: q/p va de 40 a 415. Desde el 8-dic la imitación mira a una red de departamentos, con pesos que caen como una potencia de la distancia (F1), y recuerda toda la historia de la adopción (F2); con α → ∞ y δ = 0 es el Bass de hoy.

$$
\begin{gathered} \frac{dU_{k,i}}{dt} = (1-L)^{\delta_k}\,f_{k,i,t}, \qquad f_{k,i,t} = \Big(p_{k,i,t} + q_k\,I_{k,i,t}\Big)\big(m_{k,i,t} - U_{k,i}\big)^{+}\,g_{k,t}, \qquad g_{k,t} = 1 + \beta_g\,\text{Pulso}_{t-1}, \qquad U_{k,i}(t_{0,k}) = U^{\text{obs}}_{k,i} \\[6pt] I_{k,i,t} = \sum_{j \ne i} w_{ij,t}\,\frac{U_{k,j}}{m_{k,j,t}}, \qquad w_{ij,t} = \frac{\Omega_{j,t}\,(d_{ij} + d_0)^{-\alpha_k}}{\sum_{l \ne i}\Omega_{l,t}\,(d_{il} + d_0)^{-\alpha_k}}, \qquad p_{k,i,t} = p_k\,\frac{e^{\varsigma_p\,z_{i,t}}}{\sum_{l}\Omega_{l,t}\,e^{\varsigma_p\,z_{l,t}}} \\[6pt] U_{k,i}(t_{n+1}) = U_{k,i}(t_n) + h^{\,1-\delta_k}\sum_{j=0}^{J}\pi_j(\delta_k)\,f_{k,i}(t_{n-j}), \qquad \pi_j(\delta) = \frac{\Gamma(j-\delta)}{\Gamma(j+1)\,\Gamma(-\delta)}, \qquad h = \tfrac{1}{12}, \quad J = 12K, \quad \delta_k = H_k - \tfrac12 \\[6pt] U_k(t) = m_k\,\frac{1 - e^{-(p_k + q_k)(t - t_{0,k})}}{1 + \frac{q_k}{p_k}\,e^{-(p_k + q_k)(t - t_{0,k})}} \qquad \text{(neutro: } \delta_k = 0,\ \varsigma_p = 0,\ \varsigma_Z = 0,\ m \text{ y } g \text{ constantes, } U_k(t_{0,k}) = 0 \text{ y } p_k > 0\text{)} \end{gathered}
$$

- **M1.23 · Parámetro que mueven las reglas.** Una regla vigente le suma un cambio a un parámetro de otro motor o le fija un valor; si dos reglas chocan, manda la de más nivel y, a igual nivel, la más reciente.

$$
\theta_{\ell,t} = \theta^{0}_{\ell} + \sum_{j \in \mathcal{J}^{+}_{\ell}} V_{j,t}\,\psi^{X}_{j}\,\Delta\theta_{\ell,j}(t) \qquad \text{o} \qquad \theta_{\ell,t} = \begin{cases} \theta_{\ell,\,j^{*}(t)}(t) & \text{si alguna } j \in \mathcal{J}^{=}_{\ell} \text{ rige} \\ \theta^{0}_{\ell} & \text{si ninguna rige} \end{cases}, \qquad j^{*}(t) = \operatorname{arg\,max}_{j \in \mathcal{J}^{=}_{\ell}:\ V_{j,t} = 1}\big(\text{nivel}_j,\ t^{0}_j\big)
$$

- **M1.37 · Senda climática 2027-2040** (nueva, 8-dic). El cambio climático se acrecienta (decisión 11): la pérdida esperada de los desastres se multiplica por un factor que crece de 1 hacia +8 % a +39 % al llegar al año de referencia, repartido entre más frecuencia y más severidad. Con el factor en 1 son las tasas de 1970-2026, que quedan como neutro y como sensibilidad. El horizonte de ese aumento es una pregunta abierta.

$$
\mathcal{C}_t = \min\Big\{1,\ \Big(\frac{\max\{t-2026,\ 0\}}{T_{\text{ref}} - 2026}\Big)^{\theta_c}\Big\}, \qquad \chi_t = 1 + \big(\chi_T - 1\big)\,\mathcal{C}_t, \qquad \xi_t = \chi_t^{\,\phi_f}, \qquad s_t = \chi_t^{\,1-\phi_f}
$$

- **M1.38 · Cartera de tecnologías 2027-2040 y su paso a la nación** (nueva, 8-dic). Los escenarios de 2027 a 2040 traen una cartera de cinco tecnologías, con la IA generativa como eje (decisión 10): pagos inmediatos (Bre-B), internet satelital, gobierno e identidad digital, y biotecnología y variedades adaptadas. Cada una difunde con Bass en red y memoria (M1.19), con su unidad de adopción y su canal por dueño; la IA llega a M2, M3, M4, M5, M6, M7 y M11. El neutro es 0 y la lista está pendiente de aprobación.

$$
U_{k,t} = \sum_i \Omega^{k}_{i,t}\,U_{k,i,t}, \qquad \Omega^{k}_{i,t} = \frac{x_{k,i,t-1}}{\sum_j x_{k,j,t-1}}, \qquad F^{IA}_t \equiv U_{\text{IA},t}
$$

**Reacción a los choques**

M1 no aplica efectos: produce el estado de cada choque con su proceso, y el motor que lo recibe aplica el efecto. Su ecuación M1.27 define qué es «apagar» un choque y M1.28 cómo responde un choque semiendógeno (calificaciones, certificación, precio de la coca) en un contrafactual.

- **Tecnología.** Curvas de Bass con techo móvil para las tecnologías que lleva M1 (M1.19 y M1.20), saltos técnicos con meseta (M1.21), rendimiento de la hoja de coca (M1.32) y el flujo de ataques con drones (M1.33). La llegada y la cobertura van a M4, M6 y M7.

$$
m_{k,t} = \operatorname{logit}^{-1}\Big(\operatorname{logit}\bar m_k + b_k\,\big(Z_{t-1} - Z_{\text{ref}}\big)\Big), \qquad Z_t = \tfrac{1}{3}\Big(z\big(\ln y_t\big) + z\big(u_t\big) + z\big(\text{cob}_{k,t}\big)\Big)
$$

- **Terceros.** Ayuda de EE. UU. como pulso con memoria que recorta la certificación (M1.16), episodios de certificación con exención (M1.17), socio que se cierra y reabre (M1.18) y financiamiento multilateral disponible (M1.36).

$$
\ln A^{\text{base}}_t = \mu_A + \rho_A\,\big(\ln A^{\text{base}}_{t-1} - \mu_A\big) + \varepsilon_{A,t}, \qquad A_t = A^{\text{base}}_t\,\Big(1 - s^{\text{mil}}\,D_{t-1}\big[\kappa^{W}_A\,W_{t-1} + \kappa^{\neg W}_A\,(1 - W_{t-1})\big]\Big)
$$

- **Ideas y movimientos.** Eventos y normas por agenda (M1.31) y reglas que nacen tras una ola de movilización o una emergencia (M1.24).

$$
\text{Ev}_{k,t} = \sum_{e \in \mathcal{E}_k} \mathbf{1}\{t_e = t\}, \qquad \text{Norma}_{k,t} = \sum_{j \in \mathcal{J}_k} \varsigma_j\,V_{j,t}, \qquad \text{en escenarios:}\ \ N^{\text{ide}}_t \sim \text{Poisson}(\lambda_{\text{ide}})
$$

- **Natural.** Cadena de Markov de El Niño y La Niña (M1.7) con su intensidad (M1.8), desastres de Poisson con daño remuestreado (M1.9) y emergencias por municipio según la fase (M1.10).

$$
n_{m,h,t} \sim \text{BinNeg}\big(\text{media } \lambda_{m,h}\; g_{h}(F_t)\;\zeta_{r(m),t},\ \text{dispersión } \alpha_h\big), \qquad h \in \{\text{inundación y movimiento en masa},\ \text{incendio}\}
$$

- **Sanitario.** Llegada de una pandemia (M1.11), contagio dentro del año con el rigor de las medidas (M1.12) y dengue (M1.13).

$$
E^{D}_t \sim \text{Bernoulli}\big(h_D\,\mathbf{1}\{s^{D}_t \ge 3\}\big), \qquad \ln \text{Den}_t = a_D + b_D\,E^{D}_t + \theta_D\,\mathbf{1}\{F_{t-1} = \text{Niño}\} + u_t, \qquad u_t \sim \mathcal{N}(0, \sigma_u^2)
$$

- **Migratorio.** Pulso migratorio de dos tramos (M1.14) y exposición fija por enclave (M1.15), que M4 usa para bajar a municipio el total por departamento de M7.

$$
F^{V}_t = F_p\; h(t - t_p), \qquad h(u) = \begin{cases} \hat h_u & u < 0 \\ e^{-\lambda_1 u} & 0 \le u \le 2 \\ e^{-2\lambda_1 - \lambda_2 (u - 2)} & u > 2 \end{cases}, \qquad M^{V}_t = \max\big\{0,\ (1 - \delta_V)\,M^{V}_{t-1} + F^{V}_t\big\}
$$

- **Económico externo.** Precios reales por AR(1) o remuestreo por regímenes (M1.2), crisis global con sorpresas conjuntas (M1.3), tasa de la Reserva Federal (M1.4), términos de intercambio (M1.5), exposición municipal fija (M1.6), inflación de EE. UU. y Tesoro (M1.34) y precio interno del café (M1.35).

$$
\begin{gathered} G_t \sim \text{Bernoulli}\big(1 - e^{-\lambda_G}\big), \qquad \boldsymbol{\varepsilon}_t = \hat{\boldsymbol{\varepsilon}}_{\tilde t} - \bar{\boldsymbol{m}}(\lambda_G), \qquad \tilde t \sim \text{Uniforme}\big(\mathcal{T}_{G_t}\big), \qquad \bar{\boldsymbol{m}}(\lambda_G) = e^{-\lambda_G}\,\boldsymbol{m}_0 + \big(1 - e^{-\lambda_G}\big)\,\boldsymbol{m}_1 \\[6pt] \mathcal{T}_1 = \{1982,\ 1998,\ 2009,\ 2020\}, \qquad \mathcal{T}_0 = \{1971, \ldots, 2025\} \setminus \mathcal{T}_1 \end{gathered}
$$

**Desde el 8-dic.** (1) *Natural:* la pérdida esperada de los desastres crece con el tiempo en los escenarios (M1.37; decisión 11), con el pico de ENSO corrido hasta 0,30 °C por década (M1.8), y la frecuencia y la severidad de M1.9 y M1.10 llevan el multiplicador. (2) *Tecnología:* la IA generativa es el eje de la cartera 2027-2040 (M1.38) y entrega su adopción por departamento a M2, M3, M5, M6, M7 y M11; la cobertura efectiva suma el internet satelital (M1.39). (3) *Financiero:* M1 produce el estado de las siete familias para el cruce nuevo `<familia>.financiero`, que aplica M11; y registra las reglas financieras (ADICO) y cuatro eventos propuestos por M11. A1 y F3 no entran a M1: sus 11 flechas hacia los demás motores quedan con σ = 0 mientras Edwin no conteste la pregunta 18 de la sección 9.


### M2 · Nación

La contabilidad y la dinámica de la nación: producción a precios constantes, empleo, productividad, fisco, deuda, sector externo, inflación y distribución en 20 grupos. Responde «cuánto más rica» (Q2 y Q7). Documento completo: [`docs/motores/M2-nacion.md`](motores/M2-nacion.md).

*29 ecuaciones, 88 parámetros; libres: κ_u, ν_u, σ, ε_A, ε_S, ρ_π, σ_w. Choques: 31 términos en los 15 cruces de la matriz que tocan a M2; el 8-dic, la IA y el clima creciente llegan por las mismas ecuaciones (M2.3, M2.4, M2.6, M2.7, M2.22 y M2.27) y el crédito y la vivienda de M11 por M2.9 y M2.6.*

**Qué cambió el 8-dic.** M2.27 (incidencia de la IA en los 20 grupos) y M2.28 (peso aleatorio de A1) son nuevas; los términos de conducta de M2.3 a M2.6, M2.9, M2.11, M2.14, M2.16, M2.22 y M2.23 llevan la marca «rec»; entra el crédito de M11 con coeficientes de neutro 0. El clima creciente llega por las mismas ecuaciones. De 27 a 29 ecuaciones y de 76 a 88 parámetros (revisión del 9-dic: el crédito llega solo por los puentes de M11 del mismo año, ν_L, ν_N, ν_c y ν_H, y el rescate como a^resc en M2.20; salen Ψ, ν_Ψ y ζ_Ψ).

**Ecuaciones centrales**

- **M2.0 · Regla de cuñas: historia + Δ.** Cada serie es lo que da su ecuación más una cuña, la parte que el modelo no explica. Con las cuñas la corrida base es la historia; un contrafactual conserva las cuñas, cambia una palanca, y su efecto es la diferencia.

$$
x_t = f_x\!\left(\mathbf{s}_{t-1},\mathbf{z}_t;\theta\right) + w^x_t,\qquad w^x_t \equiv x^{\text{obs}}_t - f_x\!\left(\mathbf{s}^{\text{obs}}_{t-1},\mathbf{z}^{\text{obs}}_t;\theta\right),\qquad \Delta x_t = f_x\!\left(\mathbf{s}^{\text{cf}}_{t-1},\mathbf{z}^{\text{cf}}_t;\theta\right) - f_x\!\left(\mathbf{s}^{\text{obs}}_{t-1},\mathbf{z}^{\text{obs}}_t;\theta\right)
$$

- **M2.1 · Producción.** El PIB sale del capital en uso, de las horas trabajadas corregidas por educación y de la productividad, con las participaciones de la Penn World Table 11.0.

$$
Y_t = Y_{2021}\,A_t\left(\frac{K^s_t}{K^s_{2021}}\right)^{\alpha_t}\left(\frac{L_t}{L_{2021}}\right)^{1-\alpha_t},\qquad L_t = h_t\,E_t\,H_t,\qquad \alpha_t = 1-\tfrac12\left(\Lambda_t+\Lambda_{t-1}\right),\qquad \ln A_t = \ln\bar A_t + c_t
$$

- **M2.4 · PTF estructural con canales.** La productividad cambia por canales con efecto medido: la violencia (de M4), la apertura, el capital público que sí se volvió obra (de M3), las instituciones y la confianza, los saltos tecnológicos y la IA. Lo que no explican lo absorbe la cuña, y se publica cuánto. Desde el 8-dic la IA entra en red y con memoria (la adopción de M1.38) y el crédito de M11 con un coeficiente de neutro 0.

$$
\ln\bar A_t = \ln\bar A_{t-1} - \beta_V\,\Delta\ln V^{\text{rec}}_t + \beta_\tau\,s^M_t\,\Delta\chi_t + \theta_G\,\Delta\ln G^{E,\text{rec}}_t - \alpha_t\,\frac{G^C_t}{K_t}\,\Delta\ln G^C_t + (1-\alpha_t)\,\Delta\!\left(\psi^S_t+\psi^C_t\right) + \sum_i s_{i,t}\,\Delta\ln A^{\text{choq}}_{i,t} + \theta_{IA}\,\Delta F^{IA,\text{rec}}_t + \zeta_\Psi\,\Delta\Psi^{\text{rec}}_{t-1} + w^A_t
$$

- **M2.15 · Recaudo por impuesto.** El recaudo de cada impuesto es tarifa por base por la parte que no se evade; la evasión la calcula M6.

$$
R_{j,t} = \tau_{j,t}\,B_{j,t}\left(1-ev_{j,t}\right),\qquad \ln B_{j,t} = \ln B_{j,t-1} + \Delta\ln\!\left(P_{t-\ell_j}Y_{t-\ell_j}\right) + \frac{\eta-1}{100}\,\Delta\hat y_{t-\ell_j} - \varepsilon^B\,\frac{\Delta\tau_{j,t}}{\bar\tau_j} + w^B_{j,t},\qquad R_t = \frac{100}{P_tY_t}\left(\sum_j R_{j,t} + R^{\text{pet}}_t + R^{\text{único}}_t\right)
$$

- **M2.18 · Balance primario: reacción fiscal estimada y regla fiscal.** Hasta 2011, el balance primario responde a la deuda y al ciclo como lo hizo en 1971-2005 (reacción de Bohn); desde 2012 sigue la regla fiscal, con su cláusula de escape.

$$
\begin{aligned} pb^*_t &= \begin{cases}\rho_0 + \left(\rho_b + \Delta\rho^{\text{estr}}\,\mathbf 1[\text{estrés}_t]\right) b_{t-1} + \rho_y\,\hat y_t + \rho_T\,tt_t - (1-s_R)\,g^{\text{choq}}_t + w^{pb}_t, & t\le 2011\\[4pt] \mathcal R_t\!\left(b^{n}_{t-1}\right) + \dfrac{\eta\,R_t\,\hat y_t}{100} + \left(R^{\text{pet}}_t-R^{\text{pet,LP}}_t\right) - d_t - \mathbf 1[\text{escape}_t]\,(1-s_R)\,g^{\text{choq}}_t, & t\ge 2012\end{cases}\\[6pt] \mathcal R_t(b) &= \begin{cases} int_t - \bar d^{\,1473}_t, & 2012\le t\le 2021\\ \underline{pb}^{\,\text{trans}}_t, & 2022\le t\le 2025\\ \left[1-\Lambda(b)\right]\left[pb^{\text{ancla}}+\kappa_R\,(b-\bar b)\right] + \Lambda(b)\,\underline{pb}, & t\ge 2026\end{cases}\qquad \Lambda(b) = \frac{1}{1+e^{-(b-b^{\max})/0{,}5}}\\[6pt] g^{\text{flex}}_t &= \max\!\left\{\underline g^{\,\text{flex}}_t,\ R_t - g^{\text{rig}}_t - g^{\text{choq}}_t - pb^*_t\right\},\qquad \hat y_t = 100\left(\ln Y_t - \tau^{(t)}_t\right) \end{aligned}
$$

- **M2.20 · Deuda.** La deuda del año es la del anterior con sus intereses, menos lo que crece el PIB, más lo que pesa una devaluación sobre la deuda externa, menos el superávit primario, más otros ajustes.

$$
b^{n}_t = \frac{1+i_t/100}{1+\gamma_t}\,b^{n}_{t-1} + \frac{\sigma^{fx}_{t-1}\,b_{t-1}}{1+\gamma_t}\left(\frac{e_t}{e_{t-1}}-1\right) - pb_t + a_t,\qquad b_t = b^{n}_t + F_t = b^{M}_t + b^{\text{mer}}_t,\qquad b^{M}_t = \frac{b^{M}_{t-1}}{1+\gamma_t}\,\frac{e_t}{e_{t-1}} + \frac{100\,e_t\left(\text{des}^M_t-\text{am}^M_t\right)}{P_tY_t},\qquad 1+\gamma_t=\frac{P_tY_t}{P_{t-1}Y_{t-1}}
$$

- **M2.27 · Incidencia de la IA en los 20 grupos** (nueva, 8-dic). La IA no pega igual a todos los grupos: el desempleo que causa (de 2 % a 5 % de los empleos son sustituibles del todo) se reparte entre los 20 grupos según su exposición (3,9 % del empleo urbano y 0,8 % del rural) y un gradiente por decil. El factor que traduce la adopción a empleos expuestos va de 26 % a 38 %, duplicado de 20 % a 44 %.

$$
\begin{gathered} A^{IA}_t = (1-\nu_u)\,A^{IA}_{t-1} + 100\,\sigma_{IA}\,\Delta F^{IA,\text{rec}}_t\left(1-\frac{u_{t-1}}{100}\right),\qquad \lambda^{IA}_{g,t} = \xi_g\,\frac{A^{IA}_t}{100-u_t},\qquad \mu_{g,W,t} = \mu_{g,W}\left(1-\lambda^{IA}_{g,t}\right) \\[6pt] \xi_g = \frac{\tilde\xi_g}{\sum_h s^{E}_h\,\tilde\varphi_h},\qquad \tilde\xi_g = e_{a(g)}\left(1+\gamma_{\text{dec}}\,\frac{r_g-5{,}5}{4{,}5}\right),\qquad N^{IA}_t = \varepsilon^{\text{exp}}\,F^{IA}_t \end{gathered}
$$

- **M2.28 · Peso aleatorio de los enlaces de conducta (A1)** (nueva, 8-dic). Los enlaces de conducta que M2 recibe (los que pasan por un coeficiente de comportamiento) llegan con un peso de media 1 que cambia al azar cada año, con memoria y cortes; los enlaces contables, no. Con σ = 0 y π = 0 son las ecuaciones de hoy. Está escrito en los términos de conducta de M2.3 a M2.6, M2.9, M2.11, M2.14, M2.16, M2.22 y M2.23 con la marca «rec».

$$
\begin{gathered} v^{\text{rec}}_{e,t} = v^{0}_{e,t} + \omega_{e,t}\,\big(v_{e,t} - v^{0}_{e,t}\big),\qquad \omega_{e,t} = \kappa_{e,t}\,e^{\sigma_e z_{e,t} - \sigma_e^2/2},\qquad \kappa_{e,t} \sim \text{Bernoulli}(1-\pi_e) \\[6pt] z_{e,t} = \phi_e\,z_{e,t-1} + \sqrt{1-\phi_e^2}\,\Big(\sqrt{\rho_c}\,\eta_{i(e),t} + \sqrt{1-\rho_c}\,\epsilon_{e,t}\Big),\qquad \eta_{i,t},\ \epsilon_{e,t} \sim \mathcal{N}(0,1)\ \text{independientes} \\[6pt] \sigma_e = 0,\ \pi_e = 0 \ \Rightarrow\ v^{\text{rec}}_{e,t} = v_{e,t}\ \text{(el acople de hoy)};\qquad \text{enlaces contables: } \sigma_e = 0,\ \pi_e = 0\ \text{siempre} \end{gathered}
$$

**Reacción a los choques**

- **Tecnología** · solidez media (2 términos). Salto de productividad con meseta en un sector (semillas, mecanización) y la roya; la IA, sin evidencia. La factura electrónica la aplica M6.

$$
\Delta\Xi_{k,t} = \Delta_k\left[\varpi_k(t)-\varpi_k(t-1)\right]\ \text{(M2.11)};\qquad \ln A^{\text{roya}}_{\text{agro},t} = s^{\text{café}}_t\,\ln\!\left[1-\ell\,(1-r_t)\right]\mathbf 1[\text{roya}_t]\ \text{(nivel, M2.11)};\qquad u_t \mathrel{+}= 100\,\sigma_{IA}\,\Delta F^{IA}_t\left(1-\tfrac{u_{t-1}}{100}\right)\ \text{(M2.3)};\qquad \ln\bar A_t \mathrel{+}= \theta_{IA}\,\Delta F^{IA}_t\ \text{(M2.4)}
$$

- **Terceros** · solidez alta (2 términos). Un socio que se cierra (Venezuela) o se abre (preferencias andinas, TLC) mueve exportaciones y ciclo; el FMI y la banca multilateral cambian la composición y el costo de la deuda, no su nivel.

$$
X^{(p)}_t = X^{(p)}_{t-1}\exp\!\left[-\lambda_X K_t + g_{ap}\,\text{ap}_t\left(1-\frac{X^{(p)}_{t-1}}{X^{\max}}\right)\right]\ \text{(en M1; } g_{ap}\text{ propuesto)};\qquad c_t \mathrel{+}= \zeta_X\,\frac{X^{(p)}_t-\bar X^{(p)}_t}{P_tY_t/e_t}\ \text{(M2.6)}
$$

- **Ideas y movimientos** · solidez media (2 términos). Los paros nacionales destruyen producción en proporción a su intensidad (de 0,25 % a 0,51 % del PIB por un paro grande: el de 2013 y el de 2021); el veto de la calle a las reformas llega por M5.

$$
c_t \mathrel{-}= c_P\,I^{\text{paro}}_t\ \text{(M2.6)},\qquad I^{\text{paro}}_t = \text{Paro}_t\,\frac{I_t}{I_{2021}};\qquad \ln Q^{\text{oil}}_t,\ \ln Q^{\text{carbón}}_t \mathrel{+}= \Delta Q^{\text{consulta}}\,N^{\text{cons}}_t\ \ \text{(en M1, hasta la SU-095 de 2018)}
$$

- **Natural** · solidez alta (2 términos). El Niño baja el crecimiento del año del pico según su intensidad (−0,5, −0,6 o −0,9 puntos, Andrian y otros vía CEPAL, ancla provisional) y sube la inflación de alimentos; los desastres destruyen capital y abren reconstrucción.

$$
c^N_t = \rho_N\,c^N_{t-1} + \frac{\beta_N(k_t)}{100}\,\frac{s^{\text{agro}}_t}{s^{\text{agro}}_{\text{ref}}}\ \text{(M2.6)};\qquad \pi_t \mathrel{+}= \beta^\pi_N(k_{t-1})\ \text{(M2.22)};\qquad D_t = D^s_t + \frac{\Delta^{\text{men}}_t}{100}\,Y_t,\ \ D^s_t = \frac{\text{daño}_t}{100}\,Y_t\ \text{(M2.7)},\quad c^D_t = -\frac{\beta_D}{100}\,\text{daño}_t + \alpha_t\ln\frac{K_t}{K_t-D^s_t}\ \text{(M2.6)}
$$

- **Sanitario** · solidez alta (2 términos). La pandemia y el aislamiento hunden la producción en proporción al rigor medio de las medidas; el gasto de emergencia sube el déficit.

$$
c_t \mathrel{+}= \frac{m_C}{100}\,\bar R_t\ \text{(M2.6)},\qquad \beta^{\text{SEIR}}(t)=\beta_0\left(1-\kappa\,\frac{R(t)}{100}\right)\ \text{(en M1)}
$$

- **Migratorio** · solidez alta (3 términos). La llegada de migrantes sube la fuerza laboral y la oferta informal: por punto de migrantes, el salario por hora baja 0,4 % (Peñaloza-Pacheco 2022); el gasto en atención no tiene estudio.

$$
N^L_t = \text{part}_t\,PET_t + \text{part}^V_t\,M^{V,PET}_t\ \text{(M2.2)};\qquad u_t \mathrel{+}= -\beta^{mig}_e\,\Delta s^{mig}_t\,\nu^{\text{baja}}_t\ \text{(M2.3)};\qquad \mu_{g,\text{inf},t} = \mu_{g,\text{inf}}\,e^{\beta^{mig}_w s^{mig}_{g,t}}\ \text{(M2.23)};\qquad REM_t\ \text{(M2.13 y M2.23, una sola vez)}
$$

- **Económico externo** · solidez alta (2 términos). Los precios de exportación mueven el ciclo, el ingreso nacional y el tipo de cambio real; la renta petrolera sigue al precio con un año de rezago.

$$
c_t \mathrel{+}= \beta_T\tfrac{(X/Y)_t}{(X/Y)_{\text{ref}}}\ln\frac{TOT_t}{TOT^{\text{tend}}_t}\ \text{(M2.6)};\quad TT_t\ \text{(M2.13)};\quad \Delta\ln q_t \mathrel{-}= a_T\,\Delta\ln TOT_t\ \text{(M2.14)};\quad \ln\iota^*_t \mathrel{-}= \nu_r\left(r^*_t+\tfrac{\mathit{sp}_t}{100}-\pi^*_t-\bar r\right)\ \text{(M2.9)};\quad \pi_t \mathrel{+}= 100\,\mu_e\,\Delta\ln e_{t-1} + \mu_*\left(\pi^*_t-\bar\pi^*\right)\ \text{(M2.22)}
$$

**Desde el 8-dic.** La IA como eje llega a M2.3, M2.4 y M2.27 con σ_IA (2 % a 5 %) y θ_IA sin evidencia; el clima creciente (más daño y más categorías extremas de El Niño) llega por las mismas ecuaciones (M2.6, M2.7 y M2.22), con β_N, β^π_N, β_D y ρ_R estimados con el clima de 1970-2026 y supuestos constantes; el canal financiero de M11 entra por M2.9 y M2.6 (crédito y vivienda) y por la identidad de la deuda (costo de los rescates), con neutro 0.


### M3 · Estado por dentro

Sigue cada peso del plan a la obra: rigidez, apropiación, embudo de ejecución, obras inconclusas y bien público efectivo, con la fuga como cota y nunca como cifra calibrada. En E2 se le monta PPI (Policy Priority Inference). Documento completo: [`docs/motores/M3-estado-por-dentro.md`](motores/M3-estado-por-dentro.md).

*30 ecuaciones, 81 parámetros; libres: ninguno. Choques: 17 términos en las 7 familias. Revisión del 9-dic: M3.30 lleva A1 a sus cuatro entradas de conducta (medios de M7; desvío y revelaciones de M6; dominio por grupo de M4) y el tramo de obligación recibe el gobierno digital y la IA de M1.38 (β_gd y β_IA,E, en exploración, sin cifra).*

**Qué cambió el 8-dic.** M3 no tuvo sección del 8-dic: sus 29 ecuaciones y 75 parámetros son los del 5-dic. Falta que declare la adopción por departamento de la IA, el gobierno digital y los pagos inmediatos (M1.38) y los pesos de A1 que le llegan.

**Ecuaciones centrales**

- **M3.6 · Tramos del embudo.** Cada peso apropiado pasa por compromiso, obligación y pago. En escenarios, el paso de compromiso a obligación depende de la capacidad del ejecutor y de los choques, más una cuña que reproduce la historia.

$$
\begin{aligned} C &= r^{c} A, \qquad O = r^{o,\star} C, \qquad P = r^{p} O, \qquad r^{o,\star}_{g,f,t} = \min\big(1 - \epsilon,\ r^{o}_{g,f,t}\,(1 + c_{\text{arm}}\,\zeta^{\text{arm}}_{g,t-1})\big) \\ \operatorname{logit} r^{o}_{g,f,t} &= \eta_{g,f} + \theta_{\text{cap}}\big(\ln s_{g,t-1} - \overline{\ln s}\big) + \sum_{k} \beta_{k}\,\Gamma_{k}\big(S_{k,t-n_{k}},\ \xi_{g}\big) + u_{g,f,t} \end{aligned}
$$

- **M3.13 · Acervo de obras inconclusas.** Cada año una parte de lo pagado queda en obras que no terminan, y el acervo sale a un ritmo propio. Ninguno de los dos se mide: solo se acota su cociente con el inventario de la Contraloría.

$$
W_{t} = (1 - \mu)\,W_{t-1} + \omega\,V_{t}, \qquad W^{\star} = \frac{\omega}{\mu}\,V, \qquad 0{,}080 \le \frac{\omega}{\mu} \le 0{,}291
$$

- **M3.15 · Bien público efectivo y fuga como cota.** La fuga no se mide: se recorre entre 2 % y 14 % y se publica como cota («si la fuga estuviera entre tanto y tanto, la inversión efectiva sería esta»). La plata repartida por cuota puede tener otra fuga, sin evidencia.

$$
\begin{aligned} I^{\text{ef}}_{t} &= \Big[1 - \bar\varphi_{t} - s^{Q}_{t}\big(\varphi^{Q}_{t} - \bar\varphi_{t}\big)\Big]\,Y_{t}, \qquad s^{Q}_{t} = \frac{\kappa_{Q,t}\,E^{\text{inv,flex}}_{t}}{V_{t}} \\ \operatorname{logit} \bar\varphi_{t} &= \operatorname{logit} \bar\varphi + \ln \Omega_{t-1}, \qquad \operatorname{logit} \varphi^{Q}_{t} = \operatorname{logit} \bar\varphi_{t} + \delta_{Q}, \qquad \bar\varphi \in \{0{,}02;\ 0{,}06;\ 0{,}14\} \end{aligned}
$$

- **M3.17 · Tres destinos de la fuga.** Lo fugado se reparte, como pura contabilidad, entre bolsillos privados, maquinarias políticas (va a M5) y el armado que domina el municipio (va a M4).

$$
\bar\varphi_{t}\,Y_{g,t} = \underbrace{(1 - \sigma^{\text{pol}})(1 - s^{\text{arm}}_{g,t})\,\bar\varphi_{t}\,Y_{g,t}}_{\text{privada}} + \underbrace{\sigma^{\text{pol}}(1 - s^{\text{arm}}_{g,t})\,\bar\varphi_{t}\,Y_{g,t}}_{\to\ \text{M5}} + \underbrace{s^{\text{arm}}_{g,t}\,\bar\varphi_{t}\,Y_{g,t}}_{\to\ \text{M4}}, \qquad s^{\text{arm}}_{g,t} = \sigma^{\text{arm}}\,\zeta^{\text{arm}}_{g,t-1}
$$

- **M3.21 · Asignación de la autoridad central.** En E2, el gobierno reparte la plata asignable según qué tan lejos está cada indicador de su meta del plan y le da menos a los programas donde descubrió desvío; una parte se reparte por cuota.

$$
\begin{aligned} P^{\text{asig}}_{i,t} &= (1 - \kappa_{Q,t})\,E^{\text{flex}}_{t}\,\frac{w_{i,t}}{\sum_{j \notin Q} w_{j,t}}\quad (i \notin Q), \qquad P^{\text{asig}}_{i,t} = \kappa_{Q,t}\,E^{\text{flex}}_{t}\,\upsilon_{i,t}\quad (i \in Q), \qquad \sum_{i \in Q} \upsilon_{i,t} = 1 \\ w_{i,t} &= \text{br}_{i,t}\,e^{-k_{h}\,h_{i,t}}, \qquad \text{br}_{i,t} = \min\Big(1,\ \frac{(T_{i} - I^{\text{ind}}_{i,t})^{+}}{T_{i} - I^{\text{ind}}_{i,0}}\Big), \qquad T_{i} > I^{\text{ind}}_{i,0} \end{aligned}
$$

- **M3.22 · Contribución y desvío.** Cada programa aplica una parte de su plata al indicador y no aplica el resto; la plata de cuota puede rendir distinto, con un intervalo simétrico porque nadie lo ha medido.

$$
C^{\text{contr}}_{i,t} = \frac{P^{\text{asig}}_{i,t}}{1 + \exp\!\big(-(X_{i,t} - \delta_{Q}\,\mathbf{1}[i \in Q])\big)}, \qquad D_{i,t} = P^{\text{asig}}_{i,t} - C^{\text{contr}}_{i,t}, \qquad \operatorname{logit} d_{i,t} = \delta_{Q}\,\mathbf{1}[i \in Q] - X_{i,t}
$$

**Reacción a los choques**

- **Tecnología** · solidez media. Pagar por cuenta digital puede subir la ejecución de las transferencias (signo positivo, sin magnitud); los programas que pagan en cuenta suben la adopción de cuentas, que suma M1.

$$
\begin{aligned} \operatorname{logit} r^{o}_{N,\text{tr},t} &\mathrel{+}= \beta_{\text{dig}}\big(\text{cta}_{t} - \text{cta}_{2011}\big), \qquad \beta_{\text{dig}} \ge 0 \\ g_{t+1} &= \mathbf{1}\big[\text{programa que paga en cuenta en } t\big], \qquad \Delta\text{cta}_{t+1} = \beta_{\text{IS}}\,e^{\text{nue}}_{t}\,\big(1 - \text{cta}_{t}\big)\ \ \text{(lo suma M1)} \\ \text{Ad}^{\text{dron}}_{N,t+1} &= \kappa_{\text{dron}}\,\big(\text{ataques}_{t} - \text{ataques}_{t-1}\big)^{+}\,\frac{\text{TRM}_{t}}{\text{def}_{t}} \end{aligned}
$$

- **Terceros** · solidez alta en la contabilidad de la ayuda. La ayuda de EE. UU. trae gasto propio en los programas cofinanciados (1,72 a 1,82 dólares por dólar en 2000-2005); una revelación de desvío hecha por una justicia extranjera toca el programa que revela.

$$
\begin{aligned} \text{Ad}^{\text{seg}}_{N,t} &= \text{Ad}^{\text{PC}}_{N,t} + \text{Ad}^{\text{dron}}_{N,t}, \qquad \text{Ad}^{\text{PC}}_{N,t} = \beta_{\text{PC}}\,A^{\text{EE.UU.}}_{t-1}\,\frac{\text{TRM}_{t-1}}{\text{def}_{t-1}}, \qquad \lvert \beta_{\text{PC}} \rvert \le c_{\text{PC}} \\ \hat\theta_{i,t} &= 1 \quad \text{si la justicia de otro país revela desvío en el programa } i\ \ \text{(solo E2)} \\ \text{Ad}^{\text{coop}}_{N,t} &= \beta_{\text{coop}}\,\big(A^{\text{coop}}_{t-1} - A^{\text{coop}}_{t-2}\big)\,\frac{\text{TRM}_{t-1}}{\text{def}_{t-1}} \end{aligned}
$$

- **Ideas y movimientos** · solidez baja. Las olas de movilización terminan en reglas que cambian parámetros de M3 (la regla nace en M1); la protesta local contra el alcalde cargaría la ejecución, en exploración.

$$
\begin{aligned} \theta_{\ell,t} &= \theta_{\ell,\,j^{*}(t)} \quad \text{(regla nueva que registra M1: M1.23 y M1.24)} \\ \operatorname{logit} r^{o}_{g,t} &\mathrel{+}= \beta_{\text{carga}}\,L^{\text{mun}}_{g,t}, \qquad L^{\text{mun}}_{g,t} = \frac{\text{luchas contra el ejecutivo municipal}_{g,t}}{\text{pob}_{g,t}\,/\,10^{5}} \end{aligned}
$$

- **Natural** · solidez alta. Casi todo desastre mayor deja una entidad o un fondo; la reconstrucción (0,54 veces el daño, de 0,32 a 1,46) se vuelve obra según el diseño del ejecutor.

$$
\begin{aligned} \text{Ad}^{\text{rec}}_{g,t+\tau} &= p^{\text{em}}_{g,t-1}\,A^{\text{rec}}_{t-1}\,w_{\tau}, \qquad \tau = 0, 1, 2, \qquad \sum_{\tau} w_{\tau} = 1 \\ B^{\text{rec}}_{d,t} &= (1 - e_{d})\,B^{\text{rec}}_{d,t-1} + E^{\text{rec}}_{d,t}, \qquad Y^{\text{rec}}_{d,t} = e_{d}\,B^{\text{rec}}_{d,t-1}, \qquad e_{d} = 1 - \big(1 - r_{d}(T_{d})\big)^{1/T_{d}} \end{aligned}
$$

- **Sanitario** · solidez media. La emergencia crea fondos (el FOME de 2020) y las epidemias recurrentes cargan el gasto en salud solo por encima de lo normal.

$$
\begin{aligned} \text{Ad}^{\text{sal}}_{t} &= c_{\text{caso}}\,\max\big(0,\ \text{Den}_{t} - \overline{\text{Den}}\big)\,\frac{\text{pob}_{t}}{10^{5}} + \beta_{\text{FOME}}\,Q_{t} \\ \operatorname{logit} r^{o}_{\ell,t} &\mathrel{+}= \beta_{\text{san}}\,\text{rigor}_{t} \end{aligned}
$$

- **Migratorio** · solidez media. La atención a los desplazados se planea con una previsión que se queda corta: en 2001-2002 el registro fue 3,8 veces lo previsto.

$$
\text{Ad}^{\text{des}}_{t} = c_{\text{at}}\,\hat D_{t}\,\frac{\text{TRM}_{t-1}}{\text{def}_{t-1}}, \qquad \hat D_{t} = \frac{D^{\text{des}}_{t-1}}{k_{\text{prev}}}, \qquad 1 \le k_{\text{prev}} \le 3{,}8
$$

- **Económico externo** · solidez media. Las bonanzas llegan al territorio como regalías, con un año de rezago, y pasan por el embudo del ejecutor.

$$
\begin{aligned} \text{Reg}_{t} &= \tau_{\text{reg},t}\,P^{\text{pet}}_{t-1}\,Q^{\text{pet}}_{t-1}\,\frac{\text{TRM}_{t-1}}{\text{def}_{t-1}}, \qquad A_{g,\text{sgr},t} = \varsigma^{\text{SGR}}_{g,t}\,\text{Reg}_{t} \\ \operatorname{logit} r^{o}_{g,\text{sgr},t} &= \eta_{g,\text{sgr}} + \theta_{\text{cap}}\big(\ln s_{g,t-1} - \overline{\ln s}\big) + u_{g,\text{sgr},t} \end{aligned}
$$

**Desde el 8-dic.** Sin cambios en M3. Pendiente: declarar el efecto sin cifra de la adopción de la IA y del gobierno digital en su capacidad propia, y los pagos inmediatos en sus programas (M1.38).


### M4 · Territorio

Quién controla cada departamento (E1) o municipio (E3): una cadena oculta de 7 estados (Estado, disputa o dominio de un armado insurgente, contrainsurgente o criminal) movida por la favorabilidad de cada actor. Salen violencia, desplazamiento, coca y rentas. Documento completo: [`docs/motores/M4-territorio.md`](motores/M4-territorio.md).

*35 ecuaciones, 95 parámetros; libres: ψ_V, ψ_D, φ_q (β_c y β_p, rangos de sensibilidad desde el 10-dic). Choques: 34 términos: 16 con cifra o estimables en la cadena, 3 con intervalo marcado (migración en el control y en la coca, y la cobertura celular β_cob, medida el 8-dic con el panel de 2015-2020) y 15 en exploración sin cifra.*

**Qué cambió el 8-dic.** D6 (desde 1993), D7 y pregunta 15 (mapas por municipio con intervalo, clase y calidad, M4.34), pregunta 14 (cobertura celular, M4.35), contagio con núcleo de potencia (M4.10, F1), olas de violencia (M4.33, F3) y peso aleatorio (M4.32, A1). F2 no se agrega. De 31 a 35 ecuaciones y de 77 a 95 parámetros.

**Ecuaciones centrales**

- **M4.5 · Favorabilidad neta: lo que la cadena identifica.** Lo que entra a la cadena es cuánto más le conviene controlar la unidad a cada armado que al Estado: la diferencia de sus favorabilidades, con los componentes estandarizados y los choques.

$$
N_{k,i,t} = F_{k,i,t} - F_{E,i,t} = \sum_{c} \delta_{k,c}\, z_{c,i,t} + G_{k,i,t} - G_{E,i,t}, \qquad \delta_{k,c} = \beta_{k,c} - \beta_{E,c}, \qquad k \in \{I, C, O\}
$$

- **M4.4 · Suma de los choques.** Los choques entran sumados a la favorabilidad, un término por familia; la sanitaria entra aparte, en la salida del dominio armado. Ningún choque entra por dos canales.

$$
G_{a,i,t} = G^{tec}_{a,i,t} + G^{ter}_{a,i,t} + G^{ide}_{a,i,t} + G^{nat}_{a,i,t} + G^{mig}_{a,i,t} + G^{eco}_{a,i,t}
$$

- **M4.6 · Transiciones entre estados vecinos.** Cada año una unidad solo puede pasar a un estado vecino: del Estado a la disputa, de la disputa a un dominio o a otro armado, y del dominio a la disputa. Quedarse es la referencia del logit.

$$
\Pr\big(Z_{i,t}=v \mid Z_{i,t-1}=u\big) = \frac{\exp(\eta_{u \to v,i,t})}{\sum_{w \in \mathcal{V}(u)} \exp(\eta_{u \to w,i,t})}, \quad \eta_{u \to u}=0, \quad \mathcal{V}(E)=\{E, D_k\},\ \mathcal{V}(D_k)=\{E, D_k, A_k, D_j\},\ \mathcal{V}(A_k)=\{D_k, A_k\}
$$

- **M4.7 · Índices hacia el armado.** Entrar a la disputa y pasar al dominio armado se vuelve más probable con la favorabilidad neta del armado, el contagio de los vecinos y el vacío que dejó un rival. Desde el 8-dic el contagio usa la red de potencia anidada de M4.10 (F1); con α → ∞ son solo los vecinos de hoy.

$$
\eta_{E \to D_k} = \alpha_{ED} + \gamma_k + N_{k,i,t} + \rho^{+}\big(\bar{W}^{arm,(r)}_{i,t}(\alpha) - \bar{W}^{arm}_{\circ}(\alpha)\big) + \beta_V\,\text{Vac}_{k,i,t}, \qquad \eta_{D_k \to A_k} = \alpha_{DA} + N_{k,i,t} + \rho^{+}\big(\bar{W}^{arm,(r)}_{i,t}(\alpha) - \bar{W}^{arm}_{\circ}(\alpha)\big), \qquad \bar{W}^{arm,(0)}_{i,t}(\alpha) = \bar{W}^{arm}_{i,t-1}(\alpha)
$$

- **M4.8 · Índices hacia el Estado.** El Estado recupera una unidad con más probabilidad cuanto menor es la favorabilidad del armado. El multiplicador de M8, solo en exploración, resta en la pérdida del dominio del armado aliado. Desde el 8-dic comparte con M4.7 el contagio en red (F1).

$$
\eta_{D_k \to E} = \alpha_{DE} - \beta^{-} N_{k,i,t} - \rho^{-}\big(\bar{W}^{arm}_{i,t-1}(\alpha) - \bar{W}^{arm}_{\circ}(\alpha)\big), \qquad \eta_{A_k \to D_k} = \alpha_{AD} - \beta^{-} N_{k,i,t} - \rho^{-}\big(\bar{W}^{arm}_{i,t-1}(\alpha) - \bar{W}^{arm}_{\circ}(\alpha)\big) - \beta_S\,\overline{\text{Rig}}_t - \ln m^{T,rec}_{k,i,t}
$$

- **M4.12 · Observación con tasa de registro y atribución.** Cada fuente registra con su propia tasa por periodo y con error al atribuir el responsable; así se usan juntas siete bases de presencia armada que no coinciden.

$$
y_{f,k',i,t} \mid (s,k) \sim \text{BN}\Big(r_{f,\tau(t)}\,\max\big(\mu_{f,s},\ \varepsilon\big)\,A_f(k' \mid k)\,e_{f,i,t},\ \kappa_f\Big), \qquad \sum_{k'} A_f(k' \mid k) = 1, \qquad \Pr\big(y^{bin}_{f,i,t}=1 \mid s,k\big) = 1 - \exp\big(-r_{f,\tau(t)}\,\mu_{f,s}\,e_{f,i,t}\big)
$$

- **M4.10 · Rezago espacial: núcleo de potencia anidado (F1)** (nueva, 8-dic). El contagio de la actividad armada deja de contar solo a los vecinos: mezcla la vecindad de hoy con una parte lejana que cae como una potencia de la distancia, anidada en municipio, subregión, departamento y nación. Con α → ∞ (el neutro) es lo de hoy, exacto.

$$
\begin{gathered}
\bar{W}^{arm}_{i,t-1}(\alpha) = \sum_{j \neq i} w_{ij}(\alpha)\,\pi^{arm}_{j,t-1}, \qquad \pi^{arm}_{j,t-1} = 1 - \pi_{j,t-1}(E), \qquad w_{ij}(\alpha) = \big(1-\zeta_i(\alpha)\big)\,W^{0}_{ij} + \zeta_i(\alpha)\,q_{ij}(\alpha), \qquad \sum_{j \neq i} w_{ij}(\alpha) = 1 \\[6pt]
q_{ij}(\alpha) = \frac{(d_{ij}+d_0)^{-\alpha}\,\mathbf{1}\{j \notin \mathcal{N}_i\}}{\sum_{k \notin \mathcal{N}_i \cup \{i\}} (d_{ik}+d_0)^{-\alpha}}, \qquad \zeta_i(\alpha) = \frac{\sum_{k \notin \mathcal{N}_i \cup \{i\}} (d_{ik}+d_0)^{-\alpha}}{\sum_{k \neq i} (d_{ik}+d_0)^{-\alpha}}, \qquad \mathcal{N}_i = \{j : W^{0}_{ij} > 0\} \\[6pt]
\text{anidado:}\ \ d_{ij} = D_{\ell(i,j)},\quad D_{\ell} = D_1\,r^{\ell-1},\quad m_{\ell}(i) = \frac{n_{\ell}(i)\,(D_{\ell}+d_0)^{-\alpha}}{\sum_{\ell'=1}^{3} n_{\ell'}(i)\,(D_{\ell'}+d_0)^{-\alpha}}, \qquad \bar{W}^{E}_{i,t-1} = 1 - \bar{W}^{arm}_{i,t-1}, \qquad \alpha = \infty \Rightarrow w_{ij} = W^{0}_{ij}
\end{gathered}
$$

- **M4.33 · Olas de violencia: cascada dentro del año con umbrales heterogéneos (F3)** (nueva, 8-dic). Solo en el modo de olas, en escenarios y contrafactuales: unidades con umbrales heterogéneos se contagian en cascada dentro del año. El tamaño no es un parámetro: sale de la corrida y se contrasta con el CNMH de 1993-2012 (τ̂ = 2,50 ± 0,05 para asesinatos selectivos y 3,69 ± 0,05 para masacres; la lognormal ajusta igual o mejor, así que es un contraste y no una prueba de potencia).

$$
\begin{gathered}
a^{(0)}_{i,t} = \mathbf{1}\big[u_{i,t} < p^{0}_{i,t}\big], \qquad a^{(r+1)}_{i,t} = \max\Big\{a^{(r)}_{i,t},\ \mathbf{1}\big[u_{i,t} < p^{(r)}_{i,t}\big]\Big\}, \qquad u_{i,t} \sim \mathcal{U}(0,1), \qquad p^{0}_{i,t} = 1 - \frac{1}{1 + \sum_{k}\exp \eta^{(0)}_{E \to D_k}} \\[6pt]
p^{(r)}_{i,t} = \begin{cases} \sigma\Big(\ln\dfrac{p^{0}_{i,t}}{1-p^{0}_{i,t}} + \rho^{+}\sum_{j \neq i} w_{ij}(\alpha)\,a^{(r)}_{j,t}\Big) & \text{con prob. } 1-\eta\ \ (\text{umbral de hoy}) \\[8pt] \min\Big(1,\ p^{0}_{i,t} + \sum_{j \neq i} w_{ij}(\alpha)\,a^{(r)}_{j,t}\Big) & \text{con prob. } \eta\ \ (\text{umbral uniforme}) \end{cases} \\[6pt]
S_t = \sum_{i} a^{(R)}_{i,t} - \sum_{i} a^{(0)}_{i,t}, \qquad R \le R_{\max}, \qquad \Pr(S > s) \propto s^{-(\tau-1)}\ \ (s_{\min} \le s \le s_{\max}), \qquad \iota_{olas} = 0 \Rightarrow \text{campo medio de M4.14}
\end{gathered}
$$

- **M4.35 · Efecto de la cobertura celular en la violencia: diseño de estimación (pregunta 14)** (nueva, 8-dic). Estudio de evento sobre el primer año con 4G en la cabecera, con el estimador de Sun y Abraham: con 2015-2020 el efecto en la violencia no se distingue de cero (homicidios +5,1 %, de −6,5 a +18,1; asesinatos selectivos −4,4 %, de −12,5 a +4,4). Peldaño 2 con identificación débil; 2021-2024 queda sellado para validar.

$$
\begin{gathered}
\ln\big(1 + y_{i,t}\big) = \alpha_i + \lambda_{d(i),t} + \sum_{g \in \mathcal{G}}\ \sum_{\ell \neq -1} \delta_{g,\ell}\,\mathbf{1}[G_i = g]\,\mathbf{1}[t - g = \ell] + x_{i,t}'\gamma + u_{i,t}, \qquad \widehat{\text{ATT}}_{\ell} = \sum_{g} \frac{N_g}{\sum_{g'} N_{g'}}\,\hat{\delta}_{g,\ell}, \qquad \widehat{\text{ATT}} = \frac{1}{\lvert\mathcal{L}^{+}\rvert}\sum_{\ell \ge 0}\widehat{\text{ATT}}_{\ell} \\[6pt]
\hat{\beta}_{cob} \in \Big\{\beta :\ \ln \mathbb{E}\big[V_{i,t}\mid \beta,\ \text{cob}_{i,t} = 1\big] - \ln \mathbb{E}\big[V_{i,t}\mid 0\big] \in \text{IC}_{95}\big(\widehat{\text{ATT}}\big)\Big\}, \qquad H_0: \delta_{g,\ell} = 0\ \ (\ell = -2, -3)
\end{gathered}
$$

**Reacción a los choques**

- **Tecnología** · solidez alta en la coca (rendimiento en peldaño 1). El rendimiento de la hoja de coca sube la producción con la misma área (peldaño 1); drones armados y cobertura celular, en exploración.

$$
G^{tec}_{k,i,t} = \beta_{dr}\,A^{dr}_t\,\pi^{arm}_{i,t-1} + \beta_{cob}\,\text{cob}_{i,t}; \qquad y_t,\ c_t \to R^{coca,pot}_{i,t}\ (\text{M4.25}); \qquad \lambda_d \to V\ (\text{M4.17}); \qquad \theta_{oro} \to R^{oro}\ (\text{M4.25})
$$

- **Terceros** · solidez alta. La ayuda militar de EE. UU. cambia la favorabilidad de cada armado cerca de las bases (coeficiente estimado en la cadena; Dube y Naidu solo validan); también aspersión, erradicación y refugio en Venezuela.

$$
G^{ter}_{k,i,t} = \beta^{A}_{k}\Big[\ln\Big(1 + \frac{A_t}{\bar{A}}\Big) - \ln 2\Big]\text{base}_i + \beta_{ven,k}\,\text{front}_i\,\big(1 - K_t\big), \quad k \in \{I, C, O\}; \qquad \Gamma^{er},\ \text{Asp} \to q\ (\text{M4.21}); \qquad s_{and},\ \theta_{an} \to z\ (\text{M4.22}); \qquad \beta_{dev} \to u\ (\text{M4.23})
$$

- **Ideas y movimientos** · solidez baja. Protesta contra armados, educación, legitimidad, autonomías étnicas y cambio político local entran como componentes de la favorabilidad; casi todo en exploración, porque varias entradas no tienen productor.

$$
G^{ide}_{k,i,t} = -\sum_{g,m}\beta_{et,g,m}\,\text{aut}^{g,m}_{i,t}; \qquad \text{protesta, educación, legitimidad y cambio político local: componentes de } N \text{ con su peso } \delta; \qquad \Gamma^{er,ef}_t \propto \exp\big(-\phi_{coc}\,\text{Mov}^{coc}_t\big)\ (\text{M4.21})
$$

- **Natural** · solidez media. El Niño y La Niña cambian el ingreso agrícola local, un costo de oportunidad como el café; los desastres cambian la presencia del Estado.

$$
G^{nat}_{k,i,t} = \beta_{N}\,\text{ONI}_t\,\widetilde{\text{ex}}_i + \beta_{seq}\,\text{ONI}^{+}_t\,\text{am}_i, \qquad G^{nat}_{E,i,t} = \beta_{des}\,\text{Des}_{i,t}, \qquad \beta_{inu} \to T^{ab}\ (\text{M4.28})
$$

- **Sanitario** · solidez media en el territorio. Donde dominan, los armados imponen reglas sanitarias, y eso baja la salida del dominio durante la emergencia (exploración).

$$
\eta_{A_k \to D_k} = \dots - \beta_{S}\,\overline{\text{Rig}}_t\ (\text{M4.8}), \qquad p^{finca}_t = s_f\,p^{may}_t\,\exp\!\big(-\beta_{S,c}\,\overline{\text{Rig}}_t/100\big)\ (\text{M4.24})
$$

- **Migratorio** · solidez media. La llegada de venezolanos por municipio entra a la favorabilidad con un intervalo sin evidencia (±0,24 en logaritmo).

$$
G^{mig}_{k,i,t} = \beta_{M}\,\tilde{x}^{M}_{i,t}, \qquad \tilde{x}^{M}_{i,t} = \frac{F^{V}_{i,t}/\text{pob}_{i,t}}{\max_{j,\tau}\big(F^{V}_{j,\tau}/\text{pob}_{j,\tau}\big)}; \qquad \beta_{M,c} \to u\ (\text{M4.23}); \qquad \text{Dsp} \to T^{ab}\ (\text{M4.28})
$$

- **Económico externo** · solidez alta en el territorio. Costo de oportunidad y rapacidad: si cae el café, reclutar sale más barato; si sube el petróleo, hay más renta que capturar (patrón de calibración 18, Dube y Vargas).

$$
G^{eco}_{k,i,t} = -\beta_c\,\widetilde{\ln p}^{\,caf}_t\,\text{caf}_i + \beta_p\,\widetilde{\ln p}^{\,pet}_t\,\big(\text{prod}_i + \kappa_{ol}\,\text{ole}_i\big); \qquad p^{oro}_t \to R^{oro}\ (\text{componente}); \qquad S^{dem}_t \to p^{may}\ (\text{M4.24}); \qquad \beta_{bon} \to T^{ab}\ (\text{M4.28})
$$

**Desde el 8-dic.** *Tecnología (cobertura celular):* β_cob pasa de exploración sin cifra a un intervalo medido con 2015-2020 (de −0,63 a +0,89 logit, peldaño 2 con identificación débil, sin validar); en los escenarios hacia 2040 entra con ese intervalo centrado en 0, no con una cifra de decisión. *Violencia:* el contagio de M4.7 y M4.8 usa la red de F1 y, solo en exploración, las olas de F3. Los demás cruces no cambian.


### M5 · Política

Aprobación, elecciones, coalición y cuotas, reformas, cortes, protesta y paro nacional. El estallido de Q6 y Q7 sale de aquí, no de la fórmula del zoom. Documento completo: [`docs/motores/M5-politica.md`](motores/M5-politica.md).

*19 ecuaciones, 96 parámetros; libres: b, z*. Choques: 12 cruces en las 7 familias; el 8-dic, las ocho agendas mueven el voto de los partidos nuevos (M5.17) y la protesta y el paro llevan memoria larga, contagio y cascada (M5.14 y M5.16).*

**Qué cambió el 8-dic.** D11 (todos los gobiernos), protesta con memoria larga (M5.14, F2), contagio y cascada del paro (M5.16, F1 y F3), agendas a votos (M5.17) y peso aleatorio (M5.18, A1). De 17 a 19 ecuaciones y de 80 a 96 parámetros; los libres siguen siendo b y z*.

**Ecuaciones centrales**

- **M5.1 · Aprobación.** La aprobación tiene una parte persistente (luna de miel, desgaste, desempleo, inflación, homicidios y paros) y una transitoria (escándalos y choques). Corre en el cierre del año.

$$
\begin{gathered}\tilde x_t=\bar x+N_t\,\lambda+(1-N_t)\,\rho_A\,(\tilde x_{t-1}-\bar x)-\delta\,\tau_t+\beta_u\,(u_t-\bar u)+\beta_\pi\,(\pi_t-\pi^{m}_t)+\beta_h\ln\frac{h_t}{\bar h}+\beta_P\,\text{Paro}_t+\varepsilon^{A}_t\\ \Pi_t=(1-N_t)\,\rho_\Pi\,\Pi_{t-1}+\beta_E\,E_t+\sum_k\Gamma^{A}_{k,t},\qquad x_t=\tilde x_t+\Pi_t,\qquad A_t=\frac{1}{1+e^{-x_t}}\end{gathered}
$$

- **M5.2 · Continuidad en la elección presidencial.** En año de elección, la coalición saliente conserva la presidencia si la aprobación del cierre anterior supera un umbral; cualquier umbral entre 0,362 y 0,384 acierta las seis elecciones de 1994-2014.

$$
\Pr(\text{Cont}_e=1)=\sigma\Big(\kappa_E\,\big(A_{e-1}+\beta_{\text{resp}}\,R^{\text{ext}}_e-A^{*}\big)+\ln\bar m^{\text{cont}}_{e}\Big),\qquad \kappa_E\to\infty\ \Rightarrow\ \text{Cont}_e=\mathbf{1}\big[A_{e-1}+\beta_{\text{resp}}\,R^{\text{ext}}_e\ge A^{*}\big]
$$

- **M5.7 · Destino de una reforma en cada legislatura.** Cada reforma se aprueba con la probabilidad base de su tipo si no se retiró; el tamaño de la coalición entra centrado en cero, porque no se ha encontrado esa relación.

$$
\Pr(\text{aprobada}_{r,t})=\big(1-\Pr(\text{retirada}_{r,t})\big)\;\sigma\!\big(\alpha_{k(r)}+\beta_s\,(s_t-\tfrac12)+\beta_A\,(x_{t-1}-\bar x)\big),\qquad \sigma(\alpha_k)=p_k,\quad k\in\{\text{trib},\text{est},\text{pol},\text{plan}\},\qquad \sigma(z)=\frac{1}{1+e^{-z}}
$$

- **M5.13 · Empuje de la movilización.** El empuje de la protesta es el agravio por su escala más los choques: la amplificación digital, el reparto entre departamentos según su conexión y las agendas que movilizan.

$$
\begin{gathered}\zeta_{d,t}=b\,\tilde G_{d,t}+\Gamma^{P}_{d,t}+\omega\,O_t-c\,R^{\text{rep}}_t\\ \Gamma^{P}_{d,t}=b\,\tilde G_{d,t}\,\chi\max\!\Big(0,\ln\frac{D_t+\varepsilon_D}{D_{2008}+\varepsilon_D}\Big)+\psi\,\big(\tilde D_{d,t}-\overline{\tilde D}_t\big)+\xi\,\Delta A^{\text{mov}}_{d,t},\qquad \tilde D_{d,t}=\ln(D_{d,t}+\varepsilon_D),\qquad \overline{\tilde D}_t=\frac{\sum_d P_d\,\tilde D_{d,t}}{\sum_d P_d}\end{gathered}
$$

- **M5.14 · Intensidad de la protesta, con memoria larga (F2).** Las luchas de un año arrastran buena parte de las del anterior (0,82 en 1976-2014) y suben con el empuje. Desde el 8-dic la memoria puede ser larga (F2); con δ_I = 0 es el AR(1) de hoy, y con 39 años la verosimilitud no separa las dos, así que δ_I queda sin cifra.

$$
\begin{gathered}\ln I_t=\mu_I+x_t,\qquad x_t=\rho_I\,y_{t-1}+\bar\zeta_t+\varepsilon^{I}_t-\sum_{k=1}^{K_I}\pi_k(\delta_I)\,x_{t-k},\qquad y_t=\sum_{k=0}^{K_I}\pi_k(\delta_I)\,x_{t-k},\qquad \varepsilon^{I}_t\sim\mathcal N(0,\sigma_\varepsilon^{2}),\qquad \sigma_\varepsilon^{2}=\sigma_I^{2}-b^{2},\qquad \bar\zeta_t=\frac{\sum_d P_d\,\zeta_{d,t}}{\sum_d P_d}\\ (1-\rho_I L)(1-L)^{\delta_I}x_t=\bar\zeta_t+\varepsilon^{I}_t,\qquad \pi_0=1,\qquad \pi_k(\delta_I)=\pi_{k-1}\,\frac{k-1-\delta_I}{k}=\frac{\Gamma(k-\delta_I)}{\Gamma(k+1)\,\Gamma(-\delta_I)},\qquad \delta_I=H_I-\tfrac12\\ \delta_I=0\ \Rightarrow\ \pi_{k\ge1}=0,\ y_t=x_t,\ \ln I_t=(1-\rho_I)\,\mu_I+\rho_I\ln I_{t-1}+\bar\zeta_t+\varepsilon^{I}_t\ \ (\text{la ecuación de hoy}),\qquad \ln I^{\infty}=\mu_I+\frac{\bar\zeta}{1-\rho_I}\ \ (\delta_I=0),\qquad b\,\Psi_T\le1{,}39,\qquad \Psi_T=\sum_{k=0}^{T-1}\psi_k,\ \ \sum_k\psi_kL^k=(1-L)^{-\delta_I}(1-\rho_I L)^{-1}\end{gathered}
$$

- **M5.15 · Paro nacional.** Hay paro nacional cuando el empuje más un ruido propio pasa un punto crítico, calibrado con la frecuencia de 1970-2014 (dos paros grandes).

$$
\begin{gathered}\text{Paro}_t=\mathbf{1}\big[\bar\zeta_t+\eta_t\ge z^{*}\big],\qquad \eta_t\sim\mathcal N(0,\sigma_\eta^{2}),\ \ \eta_t\perp\varepsilon^{I}_t\qquad\Rightarrow\qquad \Pr(\text{Paro}_t)=\Phi\Big(\frac{\bar\zeta_t-z^{*}}{\sigma_\eta}\Big)\\ \Pr\big(\text{Paro}^{\text{cf}}_t=1\mid\text{Paro}^{\text{obs}}_t=1\big)=\min\Big(1,\ \frac{1-\Phi(a^{\text{cf}}_t)}{1-\Phi(a^{\text{obs}}_t)}\Big),\qquad \Pr\big(\text{Paro}^{\text{cf}}_t=1\mid\text{Paro}^{\text{obs}}_t=0\big)=\max\Big(0,\ 1-\frac{\Phi(a^{\text{cf}}_t)}{\Phi(a^{\text{obs}}_t)}\Big),\qquad a_t=\frac{z^{*}-\bar\zeta_t}{\sigma_\eta}\end{gathered}
$$

- **M5.16 · Contagio entre unidades y cascada del paro (F1 y F3)** (nueva, 8-dic). El paro nacional se contagia entre departamentos con la red de F1 (hoy, solo exploración) y, con una fracción de umbrales uniformes, como cascada de cola pesada (F3): 4 paros en 57 años no distinguen potencia de lognormal. El paro nacional sigue siendo el de M5.15, con un solo dueño; la cascada solo corre en exploración.

$$
\begin{gathered}I^{P}_{d,t}=\sum_{d'\ne d}w_{dd'}(\alpha_P)\,s_{d',t-1},\qquad s_{d,t}=\ln\big(1+\text{luchas}_{d,t}\big),\qquad \zeta^{F1}_{d,t}=\zeta_{d,t}+\lambda_P\,\big(I^{P}_{d,t}-\bar I^{P}_{t}\big),\qquad \bar I^{P}_{t}=\frac{\sum_d P_d\,I^{P}_{d,t}}{\sum_d P_d}\\ e_{d,t}=\Phi\Big(\frac{\zeta^{F1}_{d,t}-z^{*}_{\text{dep}}}{\sigma_{\text{dep}}}\Big),\qquad e^{\kappa}_{d,t}(n)=\Phi\Big(\frac{\zeta^{F1}_{d,t}+\kappa_c\,\mathbf 1\{\lvert\mathcal V(d)\rvert\ge1\}\,\mathbf 1\{n\ge\min(2,\lvert\mathcal V(d)\rvert)\}-z^{*}_{\text{dep}}}{\sigma_{\text{dep}}}\Big),\qquad u_{d,t}\sim\mathcal U(0,1)\\ a^{(0)}_{d,t}=\mathbf 1\big[u_{d,t}<e_{d,t}\big],\qquad a^{(r+1)}_{d,t}=\max\Big\{a^{(r)}_{d,t},\ \mathbf 1\big[u_{d,t}<p^{(r)}_{d,t}\big]\Big\},\qquad \tilde n^{(r)}_{d,t}=\lvert\mathcal V(d)\rvert\sum_{d'\ne d}w_{dd'}(\alpha_P)\,a^{(r)}_{d',t}\\ p^{(r)}_{d,t}=\begin{cases}e^{\kappa}_{d,t}\big(\tilde n^{(r)}_{d,t}\big)&\text{con prob. }1-\eta_P\ \ (\text{umbral de hoy})\\[4pt]\min\Big(1,\ e_{d,t}+\sum_{d'\ne d}w_{dd'}(\alpha_P)\,a^{(r)}_{d',t}\Big)&\text{con prob. }\eta_P\ \ (\text{umbral uniforme})\end{cases}\\ S^{P}_t=\frac{\sum_d P_d\,a^{(R)}_{d,t}}{\sum_d P_d},\qquad \text{Paro}^{\text{dep}}_t=\mathbf 1\big[S^{P}_t\ge M_c\big],\qquad \Pr(S>s)\propto s^{-(\tau-1)}\ \ (s_{\min}\le s\le s_{\max}),\qquad \text{Paro}_t=\text{Paro}^{\text{dep}}_t\ \text{si}\ \iota_{F3}=1\end{gathered}
$$

- **M5.17 · Agendas a votos** (nueva, 8-dic). Las ocho agendas de M7 mueven el voto de los partidos nuevos y, en una consulta sobre la agenda, dan el resultado directo, con la participación de la elección. La contraagenda no tiene bloque propio: solo cuenta en el voto de las consultas. Con los parámetros en neutro son las ecuaciones de hoy; se prueba con el plebiscito de 2016, la consulta anticorrupción de 2018 y las consultas mineras.

$$
\begin{gathered}\Delta\Gamma^{V}_{\text{ag},\text{nuevos},d,e}=e_{\text{mov}}\,\frac{1}{\lvert\mathcal K_e\rvert}\sum_{k\in\mathcal K_e}\big(A^{\text{rec}}_{k,d,e}-A_{k,d,e-4}\big),\qquad \text{Adh}^{\text{mov}}_{d,e}:=\frac{1}{\lvert\mathcal K_e\rvert}\sum_{k\in\mathcal K_e}A_{k,d,e}\\ Y_{k,d,e}=\frac{\mu_k\,A^{\text{rec}}_{k,d,e}}{\mu_k\,A^{\text{rec}}_{k,d,e}+O^{\text{rec}}_{k,d,e}},\qquad p^{\text{cons}}_{k,d,e}=p_{d,e}\Big(1-\nu_k\big(1-A^{\text{rec}}_{k,d,e}-O^{\text{rec}}_{k,d,e}\big)\Big),\qquad \text{vale si}\ \ \frac{\sum_d\text{Elec}_{d,e}\,p^{\text{cons}}_{k,d,e}}{\sum_d\text{Elec}_{d,e}}\ge\bar p^{\text{quórum}}_{k}\end{gathered}
$$

**Reacción a los choques**

- **Tecnología** · solidez media (2 términos). La cobertura 3G sube el voto por partidos nuevos donde no hay censura (efecto medido en Europa, peldaño 3); las redes amplifican el agravio en la protesta, sin evidencia.

$$
\Delta\Gamma^{V}_{\text{3G},\text{nuevos},d,e}=\gamma^{\text{rel}}_{3G}\;v_{\text{nuevos},d,e-4}\,\big(c^{3G}_{d,e}-c^{3G}_{d,e-4}\big)\,(1-\text{cens}_e)
$$

- **Terceros** · solidez baja. La descertificación cuesta aprobación por la señal; una revelación desde fuera es un escándalo más; el respaldo o castigo externo a un candidato entra en la elección.

$$
\Gamma^{A,\text{ter}}_{t}=\beta_{\text{cert}}\,\mathbf{1}\big[\text{descertificación}_t\big],\qquad E_t=E^{\text{int}}_t+E^{\text{ext}}_t\ \ (\text{en }\Pi_t),\qquad \beta_{\text{resp}}\,R^{\text{ext}}_e\ \ (\text{en M5.2})
$$

- **Ideas y movimientos** · solidez media (3 términos). Los adherentes que lleva M7 se vuelven votos (con umbrales legales) y empujan la protesta (exploración).

$$
\Delta\Gamma^{V}_{\text{mov},\text{nuevos},d,e}=e_{\text{mov}}\,\big(\text{Adh}^{\text{mov}}_{d,e}-\text{Adh}^{\text{mov}}_{d,e-4}\big),\qquad \Gamma^{P,\text{idea}}_{d,t}=\xi\,\Delta A^{\text{mov}}_{d,t}\ \ (\text{dentro de }\Gamma^{P})
$$

- **Natural** · solidez baja. Un desastre visible mueve la aprobación según la respuesta del Estado y abre emergencias económicas.

$$
\Gamma^{A,\text{nat}}_{t}=\beta_{\text{nat}}\,\frac{\sum_d\text{dam}_{d,t}}{\sum_d P_d},\qquad \Pr\big(\text{emergencia}_t\mid\text{desastre}_t\big)=\sigma\big(\alpha_N+\beta_N\,\text{vis}_t+\gamma_N\,\text{muertos}_t\big)
$$

- **Sanitario** · solidez media (2 términos). Efecto de agrupación: la aprobación salta al empezar la emergencia y se desgasta en meses.

$$
\Gamma^{A,\text{san}}_{t}=\psi_S\,f_S\,\mathbf{1}\big[\text{empieza una emergencia sanitaria en } t\big]
$$

- **Migratorio** · solidez baja. La llegada de migrantes resta votos a la continuidad y sube la participación (signos como hipótesis, hasta leer Rozo y Vargas).

$$
\Delta\Gamma^{V}_{\text{mig},\text{cont},d,e}=\beta_{\text{mig}}\,\big(s^{\text{mig}}_{d,e}-s^{\text{mig}}_{d,e-4}\big),\qquad p_{d,e}=p_{d,e-4}+\Delta p^{\text{res}}_{d,e}+\delta_{\text{mig}}\,\big(s^{\text{mig}}_{d,e}-s^{\text{mig}}_{d,e-4}\big)
$$

- **Económico externo** · solidez —. La economía llega a la aprobación por el desempleo y la inflación de M2; un choque adverso de precios sube el voto confesional, y la caída del café entra al agravio.

**Desde el 8-dic.** *Ideas y movimientos:* las ocho agendas de M7 mueven el voto de los partidos nuevos y las consultas (M5.17); la protesta lleva memoria larga y el paro, contagio y cascada de cola pesada en exploración (M5.14 y M5.16). *Tecnología:* la IA (U_IA de M1.38) entra con intervalo sin evidencia o sin cifra. Con M11, el agravio de los deudores es un octavo motivo del agravio (M5.12; sin M11 quedan siete).


### M6 · Normas y confianza

Por qué se cumple o no una regla: ganancia frente a tres frenos (sanción esperada, costo moral y reproche de los pares). Es el dueño de la legitimidad y de la confianza. Documento completo: [`docs/motores/M6-normas-y-confianza.md`](motores/M6-normas-y-confianza.md).

*27 ecuaciones, 73 parámetros; libres: μ, λ_L. Choques: 19 términos en las 7 familias; el 8-dic, el reproche de los pares en varias escalas y con memoria (M6.24 y M6.25) y la tolerancia acotando los tipos (M6.27).*

**Qué cambió el 8-dic.** Reproche de los pares en varias escalas (M6.24, F1) y con memoria (M6.25, F2), peso aleatorio (M6.26, A1) y tolerancia que acota los tipos (M6.27, decisión 13); las trampas, como mapa de exploración sin cifras (decisión 8). De 23 a 27 ecuaciones y de 61 a 73 parámetros.

**Ecuaciones centrales**

- **M6.1 · Índice neto de incumplir.** Para cada tipo de persona, el índice de incumplir suma la ganancia y resta tres frenos: la sanción esperada, el costo moral (que crece con la legitimidad) y el reproche de los pares. Desde el 8-dic el reproche usa los pares en varias escalas y con memoria (M6.24 y M6.25).

$$
z_{\tau,d,r,t}=\zeta_{d,t}+\delta_{\tau}+\varphi^{G}_{\tau}\,G_{d,r,t}-\varphi^{S}_{\tau}\,S_{d,r,t}-\varphi^{M}_{\tau}\,\mu\,\bigl(L_{r,t-1}-L_{\mathrm{cal}}\bigr)-\varphi^{P}_{\tau}\,\psi_{d,t}\,\bigl(1-\bar x^{\text{par}}_{d,r,t}\bigr)+K_{d,r,t}
$$

- **M6.2 · Sanción esperada.** La sanción esperada junta la probabilidad de que lo descubran, la de que lo condenen y el tamaño de la pena; la severidad pesa a lo sumo lo que pesa la certeza.

$$
S_{d,r,t}=\beta^{\pi}_{d}\ln\frac{\max\{\pi_{d,r,t},\,\epsilon\,\pi_{d,0}\}}{\pi_{d,0}}+\beta^{\mathrm{FE}}\,\mathrm{FE}_{t}\,\mathbf{1}[d=\text{iva}]+\Bigl(\beta^{\mathrm{aud}}\,\Delta p^{\mathrm{aud}}_{t}+\beta^{PD}\,\Delta\mathrm{PD}_{t}+\beta^{rev}\,\mathrm{rev}^{\text{ext}}_{t}\Bigr)\mathbf{1}[d=\text{fon}]+\beta^{c}_{d}\ln\frac{\max\{c_{d,t},\,\epsilon\,c_{d,0}\}}{c_{d,0}}+\beta^{q}_{d}\ln\frac{\max\{q_{d,t},\,\epsilon\,q_{d,0}\}}{q_{d,0}},\qquad 0\le\beta^{q}_{d}\le\beta^{\pi}_{d},\quad \beta^{\mathrm{aud}}\ge 0
$$

- **M6.5 · Reproche de los pares y punto fijo.** El reproche depende de cuántos incumplen ese mismo año, así que el motor busca la fracción que es consistente consigo misma. Desde el 8-dic los pares son el vecindario, el municipio, el sector, la región y la nación, con memoria (F1 y F2), y un multiplicador social χ_ρ (neutro 1) que es la única vía por la que F1 puede crear una trampa.

$$
\begin{gathered}\bar x^{\text{par}}_{d,r,t}=\sum_{k=1}^{K^{\text{par}}}\tilde w_{k}\bigl(\delta^{\text{par}}\bigr)\,\hat x_{d,r,t-k+1}\quad\bigl(\hat x_{d,r,t}\ \text{de M6.24; el del año}\ t\ \text{es el punto fijo de M6.1 a M6.3}\bigr)\\ \psi_{d,t}=\psi_{d}\Bigl[1+\gamma_{\psi}\bigl(A^{\text{idea}}_{t}-A^{\text{idea}}_{0}\bigr)\Bigr],\qquad \psi_{d}=\frac{\rho_{\mathrm{rec}}}{\chi_{\rho}\sum_{\tau}w_{\tau}\,\tilde x_{\tau,d}\bigl(1-\tilde x_{\tau,d}\bigr)\,\varphi^{P}_{\tau}}\Bigg|_{\text{año ancla}},\qquad \tilde x=\max\{x,\,0{,}05\}\end{gathered}
$$

- **M6.12 · Meta de la legitimidad.** La legitimidad de fondo busca una meta que sube cuando el Estado entrega más bien público por cada peso que pide (de M3 y M2), y baja con el dominio armado (de M4) y la sanción desigual.

$$
L^{*}_{r,t}=\bar L_{r}+\theta_{Ex}\bigl(\mathrm{Ex}_{r,t-1}-1\bigr)-\theta_{V}\bigl(A^{\text{ins}}_{r,t-1}+A^{\text{con}}_{r,t-1}-A_{r,0}\bigr)-\theta_{DS}\bigl(\mathrm{DS}_{t-1}-\mathrm{DS}_{0}\bigr),\qquad \mathrm{Ex}_{r,t}=\frac{\mathrm{BPE}_{r,t}\,/\,\bigl(t^{\text{leg}}_{t}\,y_{r,t}\bigr)}{\mathrm{BPE}_{r,0}\,/\,\bigl(t^{\text{leg}}_{0}\,y_{r,0}\bigr)}
$$

- **M6.13 · Capa de choques sobre la legitimidad.** Encima se suman los choques del año: internet sin censura, revelaciones de corrupción, descertificación, desempleo, inflación, damnificados y pandemia.

$$
L_{r,t}=\operatorname{clip}_{[0,1]}\Bigl(L^{c}_{r,t}+\bigl(\beta^{0}_{3G}+\beta^{c}_{3G}\,\mathrm{Cens}_{t}\bigr)\mathrm{Cov}_{r,t}-\theta_{R}\,e^{R}_{r}\,R_{t}-\theta_{\mathrm{cert}}\,\mathrm{Cert}_{t}+\beta_{U}\bigl(U_{t-1}-U_{0}\bigr)+\beta_{\pi}\bigl(\pi^{\text{inf}}_{t-1}-\pi^{\text{inf}}_{0}\bigr)+\beta_{D}\,\mathrm{Dam}_{r,t}+\beta_{S}\,\mathrm{San}_{t}\Bigr)
$$

- **M6.16 · Confianza interpersonal.** La confianza entre personas va despacio hacia una meta que baja con la desigualdad, y recibe encima los golpes del desempleo y de la pandemia.

$$
T^{p,c}_{r,t}=T^{p,c}_{r,t-1}+\lambda_{p}\Bigl(\bar T^{p}+\beta_{G}\bigl(100\,\mathrm{Gini}_{t-1}-100\,\mathrm{Gini}_{0}\bigr)-T^{p,c}_{r,t-1}\Bigr)+\zeta^{p}_{r,t},\qquad T^{p}_{r,t}=\operatorname{clip}_{[0,1]}\Bigl(T^{p,c}_{r,t}+\beta^{p}_{U}\bigl(U_{t-1}-U_{0}\bigr)+\beta^{p}_{S}\,\mathrm{San}_{t}\Bigr)
$$

- **M6.24 · Pares en varias escalas: vecindario, municipio, sector, región y nación (F1)** (nueva, 8-dic). Lo que quien decide ve de sus pares no es solo su región: son los del vecindario, los del resto de su municipio, de su sector, de su región y del país, con pesos de F1. Con 1/α = 0 queda el reproche de hoy.

$$
\begin{gathered}\hat x_{d,r,t}=\sum_{\ell\in\mathcal L}W_{\ell}\,\hat x^{\,\ell}_{d,r,t},\qquad W_{\ell}=\frac{n_{\ell}\,\bigl(D_{\ell}+d_{0}\bigr)^{-\alpha^{\text{par}}}}{\sum_{\ell'\in\mathcal L}n_{\ell'}\,\bigl(D_{\ell'}+d_{0}\bigr)^{-\alpha^{\text{par}}}},\qquad D_{\ell}=D_{1}\,\bigl(r^{\text{par}}\bigr)^{\ell-1},\qquad \mathcal L=\{V,\,M,\,R,\,N\}\ \ \bigl(\cup\,\{S\}\ \text{si}\ \iota_{S}=1\bigr)\\ \hat x^{\,V}_{d,r,t}=\hat x^{\,M}_{d,r,t}=\hat x^{\,R}_{d,r,t}=x_{d,r,t},\qquad \hat x^{\,N}_{d,r,t}=x_{d,-r,t}=\frac{\sum_{q\neq r}s^{\text{pob}}_{q}\,x_{d,q,t}}{1-s^{\text{pob}}_{r}},\qquad \hat x^{\,S}_{d,r,t}=x^{\text{sec}}_{d,r,t}\\ \hat x_{d,r,t}=\bigl(1-\zeta^{\text{par}}_{r}\bigr)\,x_{d,r,t}+\zeta^{\text{par}}_{r}\,x_{d,-r,t},\quad \zeta^{\text{par}}_{r}=W_{N}\ \ (\iota_{S}=0),\qquad \alpha^{\text{par}}\to\infty\ \Longrightarrow\ W_{V}\to1,\ \ \zeta^{\text{par}}_{r}\to0,\ \ \hat x_{d,r,t}=x_{d,r,t}\end{gathered}
$$

- **M6.25 · Memoria de la norma (F2)** (nueva, 8-dic). El reproche recuerda varios años, con pesos que caen como una potencia (el núcleo de memoria de F2 para lo que se copia). Con δ = 0 es el reproche del año anterior, como hoy.

$$
\begin{gathered}\bar x^{\text{par}}_{d,r,t}=\sum_{k=1}^{K^{\text{par}}}\tilde w_{k}\,\hat x_{d,r,t-k+1},\qquad \tilde w_{k}=\frac{-\pi_{k}\bigl(1-\delta^{\text{par}}\bigr)}{\sum_{j=1}^{K^{\text{par}}}\bigl(-\pi_{j}\bigl(1-\delta^{\text{par}}\bigr)\bigr)},\qquad \pi_{0}=1,\ \ \pi_{k}\bigl(1-\delta^{\text{par}}\bigr)=\pi_{k-1}\bigl(1-\delta^{\text{par}}\bigr)\,\frac{k-2+\delta^{\text{par}}}{k}\\ \delta^{\text{par}}=H^{\text{par}}-\tfrac12,\qquad \hat x_{d,r,s}=\hat x_{d,r,s_{0}}\ \ (s\le s_{0}),\qquad \delta^{\text{par}}=0\ \Longrightarrow\ \tilde w=(1,0,0,\dots)\ \Longrightarrow\ \bar x^{\text{par}}_{d,r,t}=\hat x_{d,r,t}\end{gathered}
$$

- **M6.27 · La tolerancia de M7 acota los tipos (decisión 13)** (nueva, 8-dic). La decisión 13 de Edwin dice que la tolerancia mueve el cumplimiento: en escenarios M6 lee la tolerancia de M7 y con ella acota los tipos de persona (M6.21). Con los tipos apagados no entra; es una pregunta abierta.

$$
\begin{gathered}s^{A}_{t}=w_{V,r,t}+w_{A,r,t},\qquad s^{B}_{t}=w_{V,r,t}+w_{R,r,t}+w_{A,r,t},\qquad J^{\text{rec}}_{t}\ \text{de M6.26}\\ s^{A}_{t}>J^{\text{rec}}_{t}:\ \ q=\frac{J^{\text{rec}}_{t}}{s^{A}_{t}},\ \ w'_{V}=q\,w_{V},\ \ w'_{A}=q\,w_{A},\ \ w'_{C}=w_{C}+(1-q)\,s^{A}_{t}\\ s^{B}_{t}<J^{\text{rec}}_{t}:\ \ \Delta=\min\bigl\{J^{\text{rec}}_{t}-s^{B}_{t},\ w_{C}\bigr\},\ \ w'_{V}=w_{V}+\Delta\,\frac{w_{V}}{s^{A}_{t}},\ \ w'_{A}=w_{A}+\Delta\,\frac{w_{A}}{s^{A}_{t}},\ \ w'_{C}=w_{C}-\Delta\end{gathered}
$$

**Reacción a los choques**

- **Tecnología** · solidez media (3 términos). La cobertura 3G baja la confianza en el gobierno donde no hay censura (Guriev y otros, peldaño 3); la factura electrónica sube la detección de la evasión del IVA.

$$
\Delta L_{r,t}=\bigl(\beta^{0}_{3G}+\beta^{c}_{3G}\,\mathrm{Cens}_{t}\bigr)\,\mathrm{Cov}_{r,t}
$$

- **Terceros** · solidez baja (3 términos). Una revelación de sobornos hecha por una justicia extranjera baja la confianza, como un pulso con memoria; la descertificación también.

$$
\Delta L_{r,t}=-\theta_{R}\,e^{R}_{r}\,R_{t},\qquad R_{t}=\rho_{R}\,R_{t-1}+\mathrm{rev}^{\text{ext}}_{t}
$$

- **Ideas y movimientos** · solidez baja (2 términos). Un paro nacional grande baja la legitimidad de fondo y el golpe se queda.

$$
\Delta L^{c}_{r,t}=\theta_{I}\,\mathrm{Paro}_{t}
$$

- **Natural** · solidez baja (3 términos). La respuesta del Estado a los damnificados puede subir o bajar la confianza (intervalo sin evidencia).

$$
\Delta L_{r,t}=\beta_{D}\,\mathrm{Dam}_{r,t}
$$

- **Sanitario** · solidez baja (3 términos). Agrupación breve en torno al gobierno y caída después; golpe a la confianza interpersonal.

$$
\Delta L_{r,t}=\beta_{S}\,\mathrm{San}_{t},\qquad \Delta T^{p}_{r,t}=\beta^{p}_{S}\,\mathrm{San}_{t}
$$

- **Migratorio** · solidez contabilidad (2 términos). El migrante sin permiso no puede ser formal; la regularización lo devuelve a la decisión común (contabilidad).

$$
\Delta n_{\text{lab},r,t}=\bigl(1-H^{\text{perm}}_{t-1}\bigr)\,\Delta u^{m}_{r,t},\qquad u^{m}_{r,t}=s^{m}_{r,t}\bigl(1-g^{m}_{t}\bigr)
$$

- **Económico externo** · solidez —. La recesión, el desempleo y la inflación bajan la confianza institucional y la interpersonal.

**Desde el 8-dic.** *Tecnología:* la IA entra sin cifra. *Ideas y movimientos:* la tolerancia de M7 acota los tipos en escenarios (M6.27) y el reproche de los pares usa varias escalas y memoria (M6.24 y M6.25). *Económico externo:* con M11, la propensión a no pagar deudas privadas sería una variable nueva de M6 (hoy sin productor).


### M7 · Tendencias y creencias

Lo que cambia despacio en la sociedad: población, ciudad, escuela, religión, medios, adopción digital, creencias e ideas. Su capa de creencias es la parte con menos evidencia del sistema. Documento completo: [`docs/motores/M7-tendencias-y-creencias.md`](motores/M7-tendencias-y-creencias.md).

*31 ecuaciones, 110 parámetros; libres: ninguno. Choques: 30 términos (27 de M7): 5 con cifra, 2 con dato por construir, 11 con intervalo, 9 en exploración y 3 de M5; más 20 casillas de creencias × familias.*

**Qué cambió el 8-dic.** F1 (M7.26), F2 (M7.27), conversión religiosa por redes (M7.28), F3 (M7.29), A1 (M7.30) y las ocho agendas con su contraagenda (M7.31); la capa de creencias es experimental, con su prueba de rechazo (D12). De 25 a 31 ecuaciones y de 96 a 110 parámetros.

**Ecuaciones centrales**

- **M7.5 · Adopción de cada tecnología (Bass por departamento).** La adopción del celular, el internet y la banda ancha empieza cuando la tecnología llega al departamento (de M1) y crece por iniciativa propia y por imitación de los vecinos, hasta un techo.

$$
\frac{dA^{\text{tec}}_{k,d}}{dt} = \mathbf{1}\left[t \ge \tau_{k,d}\right]  \Gamma_{k}(t)\left[p_{k} + q_{k}  \min\left\lbrace 1,\ \sum_{j} w_{dj} \frac{A^{\text{tec}}_{k,j}}{m_{k,j}(t)}\right\rbrace\right]\left(m_{k,d}(t) - A^{\text{tec}}_{k,d}\right)^{+}
$$

- **M7.6 · Techo móvil de la tecnología.** El techo sube con el ingreso, la urbanización y la cobertura; sus coeficientes no tienen cifra, así que con ellos en cero el techo es el fijo del ajuste.

$$
m_{k,d}(t) = \max\left\lbrace m^{\min}_{k},\ m^{\text{tope}}_{k}  \sigma\left(\alpha_{k} + b^{y}_{k}  \tilde y_{d,t-1} + b^{u}_{k}  \tilde u_{d,t} + b^{c}_{k}  \widetilde{\text{cob}}_{k,d,t}\right)\right\rbrace, \qquad \alpha_{k} = \text{logit}\frac{\bar m_{k}}{m^{\text{tope}}_{k}}, \qquad \Gamma_{k}(t) = \max\left\lbrace 0,\ 1 + \beta^{g}_{k}  \text{pulso}_{k,t}\right\rbrace
$$

- **M7.10 · Choques en la afiliación.** Los choques mueven la fracción evangélica como una capa encima de la cadena de afiliación, sin acumularse año tras año.

$$
\tilde r_{E,d,c,t} = \max\left\lbrace 0,\ \hat r_{E,d,c,t}  \exp\left(\sum_{f \in \mathcal{L}} \beta^{f}_{E}  g_{f,d,t}\right) + \sum_{f \in \mathcal{P}} \frac{\beta^{f}_{E}}{100}  g_{f,d,t}\right\rbrace, \qquad r_{j,d,c,t} = \frac{\tilde r_{j,d,c,t}}{\sum_{l} \tilde r_{l,d,c,t}}, \qquad \tilde r_{j \ne E} = \hat r_{j}
$$

- **M7.12 · Componente lento de cada creencia.** Cada creencia se acerca cada año una fracción λ a su nivel de largo plazo y salta con quiebres fechados; con 1996-2012 λ no se identifica, así que la base es una caminata con cuña.

$$
\hat x_{k,d,c,t+1} = \text{clip}_{[0,1]}\left(\hat x_{k,d,c,t} + \lambda_{k}\left(x^{\ast}_{k,d,c,t} - \hat x_{k,d,c,t}\right) + \sum_{e} \Delta^{\text{q}}_{k,e}  \mathbf{1}[t+1 = t_{e}] + \epsilon_{k,t+1}\right), \qquad \epsilon_{k,t} \sim \mathcal{N}\left(0,\ \sigma^{2}_{\epsilon,k}\right)
$$

- **M7.14 · Creencia con choques (forma común de CHOQUES-MOTOR 1.1).** La creencia que se reporta es la parte lenta más un término por familia de choque; juntos, los términos sin evidencia no la mueven más que su mayor cambio observado entre dos olas de encuesta.

$$
x_{k,d,c,t} = \text{clip}_{[0,1]}\left(\hat x_{k,d,c,t} + \sum_{f \in \mathcal{C}_{k}} \beta_{k,f}  g_{f,d,t} + \text{clip}_{[-\Delta^{\max}_{k},\ \Delta^{\max}_{k}]}\left(\sum_{f \in \mathcal{S}_{k}} \beta_{k,f}  g_{f,d,t}\right)\right)
$$

- **M7.16 · Difusión de una idea por cohorte (Bass con techo móvil).** El apoyo a una agenda crece en cada cohorte por influencia externa y por imitación, hasta un techo que mueven las normas y los eventos.

$$
\frac{da_{k,d,c}}{dt} = r_{k,d,t}\left(M_{k,d,c,t} - a_{k,d,c}\right), \qquad r_{k,d,t} = \max\left\lbrace 0,\ p_{k,d,t} + q_{0}  \min\left\lbrace 1,\ \frac{\tilde A_{k,d,t}}{M_{k,d,t}}\right\rbrace\right\rbrace, \qquad \tilde A_{k,d,t} = (1-\omega^{\text{esp}})  A_{k,d,t} + \omega^{\text{esp}}\sum_{j} w_{dj}  A_{k,j,t}
$$

- **M7.26 · A quién se copia: red autosimilar (F1)** (nueva, 8-dic). A quién se copia en la difusión de la tecnología, las ideas y la religión: el cercano conserva la tabla de vecindad de hoy y el lejano cae como potencia de una distancia de árbol (limítrofes, región, nación), con homofilia por cohorte. Con α = ∞ es la tabla de hoy.

$$
\begin{gathered} w_{dj}(\alpha)=\left(1-\zeta_{d}(\alpha)\right)\bar W^{0}_{dj}+\zeta_{d}(\alpha)\,q_{dj}(\alpha),\qquad q_{dj}(\alpha)=\frac{\left(d_{dj}+d_{0}\right)^{-\alpha}\mathbf 1\lbrace j\notin\mathcal N_{d}\rbrace}{\sum_{k\notin\mathcal N_{d}\cup\lbrace d\rbrace}\left(d_{dk}+d_{0}\right)^{-\alpha}},\qquad \zeta_{d}(\alpha)=\frac{\sum_{k\notin\mathcal N_{d}\cup\lbrace d\rbrace}\left(d_{dk}+d_{0}\right)^{-\alpha}}{\sum_{k\neq d}\left(d_{dk}+d_{0}\right)^{-\alpha}},\qquad d_{dj}=D_{1}\,r^{\ell(d,j)-1} \\ \sum_{j}w^{\text{div}}_{dj}\frac{A^{\text{tec}}_{k,j}}{m_{k,j}(t)}\ \longrightarrow\ w^{\text{div}}_{dd}\frac{A^{\text{tec}}_{k,d}}{m_{k,d}(t)}+\left(1-w^{\text{div}}_{dd}\right)\sum_{j\neq d}w_{dj}(\alpha_{\text{tec}})\frac{A^{\text{tec}}_{k,j}}{m_{k,j}(t)} \\ \tilde A_{k,d,c,t}=(1-\omega^{\text{esp}})\sum_{c'}\psi_{cc'}\,a_{k,d,c',t}+\omega^{\text{esp}}\sum_{j\neq d}w_{dj}(\alpha_{\text{idea}})\,A_{k,j,t},\qquad \psi_{cc'}=\frac{n_{d,c'}\left(\lvert c-c'\rvert+d_{0}\right)^{-\alpha^{\text{soc}}}}{\sum_{c''}n_{d,c''}\left(\lvert c-c''\rvert+d_{0}\right)^{-\alpha^{\text{soc}}}} \end{gathered}
$$

- **M7.27 · Memoria larga de la adopción: Bass de orden fraccional (F2)** (nueva, 8-dic). Memoria larga de la adopción: un Bass de orden fraccional, con los pesos de F2 en subpasos. Con δ = 0 deja correr el RK4 y el paso exponencial de hoy (por una corrección aditiva, porque el esquema crudo no los reproduce).

$$
\begin{gathered} x_{n}=\sum_{k=1}^{K_{h}}\tilde w_{k}(\delta)\,x_{n-k}+\Delta t^{\gamma}f\left(x_{n-1},t_{n-1}\right),\qquad \tilde w_{k}=\frac{-\pi_{k}(1-\delta)}{\sum_{j=1}^{K_{h}}\left(-\pi_{j}(1-\delta)\right)},\qquad \pi_{k}(1-\delta)=\frac{\Gamma(k-1+\delta)}{\Gamma(k+1)\,\Gamma(-1+\delta)},\qquad \gamma=1-\delta,\quad \delta=H-\tfrac{1}{2} \\ x^{(\delta)}_{n}=\operatorname{clip}\left(x^{\text{hoy}}_{n}+x^{\text{GL},\delta}_{n}-x^{\text{GL},0}_{n}\right),\qquad \delta=0\ \Rightarrow\ \tilde w_{1}=1,\ \tilde w_{k\ge 2}=0\ \Rightarrow\ x^{(0)}_{n}=x^{\text{hoy}}_{n},\qquad \Delta t=\tfrac{1}{12},\quad K_{h}=12K \end{gathered}
$$

- **M7.29 · Cascada de umbrales sobre la red, con cola pesada (F3)** (nueva, 8-dic). Umbrales de la curva de disposición mezclados con uniformes (la proporción η) sobre la red de F1, en campo medio (lo que entrega M7.22; con η = 0, el de hoy) y como cascada por unidades (exploración, de donde salen el tamaño S y su exponente).

$$
\begin{gathered} F^{\text{umb}}_{\eta}(z)=(1-\eta)\,F^{\text{umb}}(z)+\eta\,\mathbf 1[z\ge 0]\min\lbrace 1,z\rbrace,\qquad \mathcal M_{d,n+1}=W^{\eta}_{k,d,t}\left((1-\omega^{\text{red}})\,\mathcal M_{d,n}+\omega^{\text{red}}\sum_{j\neq d}w_{dj}(\alpha_{\text{casc}})\,\mathcal M_{j,n}\right),\qquad \mathcal M_{d,0}=0 \\ a^{(r+1)}_{i}=\max\left\lbrace a^{(r)}_{i},\ \mathbf 1\left[e_{i,t}+\sum_{j\neq i}w_{ij}(\alpha_{\text{casc}})\,a^{(r)}_{j}\ge\theta_{i}\right]\right\rbrace,\qquad \theta_{i}\sim F^{\text{umb}}_{\eta},\qquad S_{t}=\sum_{i}a^{(\infty)}_{i}-\sum_{i}a^{(0)}_{i},\qquad \Pr(S>s)\propto s^{-(\tau-1)},\quad s_{\min}\le s\le s_{\max} \end{gathered}
$$

- **M7.31 · Agendas y contraagendas: un registro, las mismas ecuaciones** (nueva, 8-dic). Registro de las ocho agendas, cada una con su contraagenda, que usan las mismas ecuaciones (M7.16 a M7.20): paz, ambiente, mujeres, diversidad, anticorrupción, protesta, migrantes y autonomía territorial y étnica. La lista es una propuesta pendiente de aprobación; la 7 y la 8 quedan en exploración.

$$
\mathcal K=\lbrace \text{paz},\ \text{ambiente},\ \text{mujeres},\ \text{diversidad},\ \text{anticorrupción},\ \text{protesta},\ \text{migrantes},\ \text{autonomía}\rbrace,\qquad \forall k\in\mathcal K:\ \left(a_{k,d,c},\ o_{k,d,c}\right)\ \text{siguen M7.16 a M7.20 y M7.26 con los mismos parámetros},\qquad A_{k,d,t}+O_{k,d,t}\le 1
$$

**Reacción a los choques**

- **Tecnología** · solidez alta (4 términos). La llegada y la cobertura que trae M1 fijan cuándo empieza la adopción y cuánto puede subir su techo.

$$
\frac{dA^{\text{tec}}_{k,d}}{dt} = \mathbf{1}\left[t \ge \tau_{k,d}\right]  \Gamma_{k}(t)\left[p_{k} + q_{k}  \min\left\lbrace 1,\ \sum_{j} w_{dj} \frac{A^{\text{tec}}_{k,j}}{m_{k,j}(t)}\right\rbrace\right]\left(m_{k,d}(t) - A^{\text{tec}}_{k,d}\right)^{+}
$$

- **Terceros** · solidez baja (4 términos). Una revelación que viene de afuera (Odebrecht) sube la percepción de corrupción; las plataformas y redes externas no tienen serie.

$$
\beta_{G,\text{rev}}  g_{\text{rev}} = \theta^{\text{rev}}_{G}  R^{\text{rev}}_{t-1}
$$

- **Ideas y movimientos** · solidez media en la casilla (5 términos). Una agenda gana adeptos por exposición e imitación hasta un techo que mueven normas y eventos; las cohortes jóvenes tienen techos más altos.

$$
\frac{da_{k,d,c}}{dt} = r_{k,d,t}\left(M_{k,d,c,t} - a_{k,d,c}\right), \qquad M_{k,d,t} = \text{clip}_{[0,1]}\left(M_{0,k,d} + \sum_{e} \gamma_{k,e}  \mathbf{1}[t \ge t_{e}]\right)
$$

- **Natural** · solidez baja (4 términos). La respuesta a los damnificados puede mover la opinión sobre el sistema (sin evidencia).

$$
\beta_{D,\text{nat}}  g_{\text{nat}} = \frac{\beta^{\text{nat}}_{D}}{100} \sum_{t'=t-3}^{t} \frac{\min\left\lbrace \text{damn}_{d,t'}/N_{d,t'},\ \bar s^{\text{nat}}\right\rbrace}{0{,}1}
$$

- **Sanitario** · solidez baja (4 términos). En 2020 cayó el apoyo a la democracia en las dos encuestas, pero no se separa del estallido (sin evidencia).

$$
\beta_{D,\text{san}}  g_{\text{san}} = \frac{\beta^{\text{san}}_{D}}{100}  \mathbf{1}[\text{pandemia}_{t}]
$$

- **Migratorio** · solidez baja (5 términos). Los migrantes son población nueva, con menos derechos al inicio; la regularización los integra.

$$
V_{d,c,t} = \omega^{V}_{d,t}  \omega^{V,c}_{t}  V_{t}, \qquad N_{d,c,a,t} \ni \Delta V_{d,c,a,t}
$$

- **Económico externo** · solidez —. Un choque económico regional sube la afiliación pentecostal (Brasil, años noventa; rango duplicado).

**Desde el 8-dic.** *Tecnología:* la adopción digital pasa a Bass en red con memoria larga (M7.5, M7.6, M7.26 y M7.27), y la IA hacia los medios entra sin cifra. *Ideas y movimientos:* la difusión de ideas y la conversión religiosa usan la red (M7.16 y M7.28), la curva de disposición tiene la mezcla de umbrales y la cascada (M7.29) y las agendas son ocho (M7.31). Los 11 términos sin ningún efecto medido siguen en exploración, sin cifra (decisión 9).


### M8 · Actores y alianzas

Quién se alía con quién: un juego por pares que siempre tiene equilibrio. Da un semáforo; la única cifra de impacto es la del voto donde un armado contrainsurgente domina. Documento completo: [`docs/motores/M8-actores-y-alianzas.md`](motores/M8-actores-y-alianzas.md).

*29 ecuaciones, 46 parámetros; libres: μ. Choques: 7 términos, uno por familia; ninguno con evidencia: exploración.*

**Qué cambió el 8-dic.** Arrastre con red y umbrales (M8.24 a M8.26): solo agrega una marca de qué celdas cambian de banda, el semáforo sigue siendo el de D5; y peso aleatorio (M8.27, A1). De 25 a 29 ecuaciones y de 38 a 46 parámetros.

**Ecuaciones centrales**

- **M8.3 · Utilidad por pares.** Lo que dos actores sacan de estar juntos es igual para los dos: suma complementariedad, amenaza común, confianza e inercia, y resta distancia de fines y costo de exposición. Los choques suman su propio término.

$$
u_{ij,t} = w_R\,\tilde R_{ij,t} + w_T\,\tilde T_{ij,t} - w_D\,\tilde D_{ij,t} - w_X\,\tilde X_{ij,t} + w_C\,C_{ij,t} + w_I\,I_{ij,t} + \sum_{k}\beta_k\, \tilde\chi_{k,ij,t}, \qquad u_{ij,t} = u_{ji,t}
$$

- **M8.12 · Potencial.** Como cada par gana lo mismo, lo que gana un actor al cambiarse de grupo es lo que sube el potencial; por eso siempre existe una partición estable.

$$
\Phi(\Pi) = \sum_{S \in \Pi}\ \sum_{\{i,j\} \subseteq S} u_{ij,t}, \qquad U_i(S'\cup\{i\}) - U_i(S) = \Phi(\Pi') - \Phi(\Pi)
$$

- **M8.13 · Mejores respuestas.** Por turnos, cada actor se pasa al grupo que más le da; se para cuando nadie quiere moverse.

$$
S_i \leftarrow \underset{S \in \Pi \cup \{\varnothing\}}{\arg\max}\; U_i\!\left(S \cup \{i\}\right) \qquad \text{hasta que} \qquad U_i(S_i) \ge U_i(S \cup \{i\}) - \varepsilon \ \ \forall i,\ \forall S \in \Pi \cup \{\varnothing\}
$$

- **M8.17 · Gabinete mínimo ganador, con banda.** El gobierno arma el gabinete más afín entre los que suman a lo sumo 3 curules más que el mínimo ganador.

$$
G^{*}_{t} = \underset{G \in \mathcal{W}^{\delta}_t}{\arg\max}\ \sum_{b \in G\setminus\{g\}} u_{gb,t}, \qquad \mathcal{W}^{\delta}_t = \left\{ G \in \mathcal{W}_t : \sum_{b \in G} s_{b,t} \le \min_{G' \in \mathcal{W}_t}\sum_{b \in G'} s_{b,t} + \delta_s \right\}
$$

- **M8.19 · Multiplicador del voto (la única cifra).** Donde el actor político local es aliado de un armado contrainsurgente que domina, los momios de su voto se multiplican por e^μ. Es la única cifra de M8 (patrón de calibración 25).

$$
\ln m_{b,d,t+1} = \mu \sum_{r} w_{d,r}\, \hat A^{\text{contra}}_{b,r,t}\,\delta^{\text{contra}}_{r,t-1}, \qquad v^{\prime}_{b,d,t+1} = \frac{m_{b,d,t+1}\, v_{b,d,t+1}}{\sum_{b'} m_{b',d,t+1}\, v_{b',d,t+1}}
$$

- **M8.21 · Semáforo.** El semáforo es la fracción de corridas del ensamble en que dos actores quedan aliados: baja, media o alta. Es una frecuencia bajo los rangos declarados, no una probabilidad.

$$
p_{ij,r,t} = \frac{1}{E}\sum_{e=1}^{E} \hat A^{(e)}_{ij,r,t}, \qquad h_{ij,r,t+1} = \frac{\sum_{e} B^{(e)}_{ij,r,t+1}}{\sum_{e} \hat A^{(e)}_{ij,r,t}}, \qquad \text{banda} = \begin{cases} \text{baja} & p < 1/3 \\ \text{media} & 1/3 \le p < 2/3 \\ \text{alta} & p \ge 2/3 \end{cases}
$$

- **M8.25 · Arrastre con umbrales heterogéneos (F3)** (nueva, 8-dic). El arrastre: a un par le conviene más aliarse cuando los aliados de sus aliados ya están con el otro (red de F1, umbrales heterogéneos de F3). Solo suma a un par que ya era positivo, así que la utilidad sigue siendo simétrica y el juego sigue teniendo partición estable. No agrega ninguna cifra: solo la marca de qué celdas del semáforo cambian de banda.

$$
\begin{gathered} Y_{ij,t}=\tfrac{1}{2}\left(\frac{\sum_{k\neq i,j}w_{ik,t}\,\hat A_{jk,t-1}}{1-w_{ij,t}}+\frac{\sum_{k\neq i,j}w_{jk,t}\,\hat A_{ik,t-1}}{1-w_{ji,t}}\right),\qquad \chi^{\text{arr}}_{ij,t}=\mathbf{1}\left[Y_{ij,t}>0,\ Y_{ij,t}\ge\tfrac{1}{2}\left(\theta_{i}+\theta_{j}\right)\right],\qquad \theta_{i}\sim\mathcal U[0,1] \\ u_{ij,t}=\ddot u_{ij,t}+w_{Y}\,\chi^{\text{arr}}_{ij,t}\,\mathbf{1}\left[\ddot u_{ij,t}>0\right],\qquad \ddot u_{ij,t}=\text{la utilidad de M8.3},\qquad w_{Y}=0\ \Rightarrow\ u_{ij,t}=\ddot u_{ij,t} \end{gathered}
$$

**Reacción a los choques**

- **Tecnología** · solidez baja. La tecnología que un socio transfiere (drones entre armados; pagos entre el Estado y los operadores móviles) suma a la complementariedad.

$$
\chi^{\text{tec}}_{ij,t} = \tfrac{1}{2}\left(y^{\text{tec}}_{i}\,x^{\text{tec}}_{j} + y^{\text{tec}}_{j}\,x^{\text{tec}}_{i}\right) \varphi^{\text{tec}}_{t}
$$

- **Terceros** · solidez media para el «si». El apoyo externo a un armado, los garantes de un proceso de paz y las revelaciones de la justicia de otro país cambian el valor de cada par.

$$
\chi^{\text{ext}}_{ij,t} = \tfrac{1}{2}\left(y^{\text{coer}}_{i}\,x^{\text{ext}}_{j,t} + y^{\text{coer}}_{j}\,x^{\text{ext}}_{i,t}\right), \qquad \chi^{\text{gar}}_{ij,t} = \mathbf{1}[c_{ij,t} = 2]\;\frac{\min\!\left(n^{\text{gar}}_{ij,t},\,3\right)}{3}, \qquad \chi^{\text{rev}}_{ij,t} = \mathbf{1}[c_{ij,t} = 1]\;\mathbf{1}\!\left[\tau_{ij} \in \mathcal{T}^{\text{rev}}_{t}\right]
$$

- **Ideas y movimientos** · solidez media para el «si». Un marco compartido acerca los fines de dos actores, y una ola de protesta valoriza a los movimientos como socios.

$$
\chi^{\text{idea}}_{ij,t} = \max_{k}\ \min\!\left(a_{i,k,t},\ a_{j,k,t}\right), \qquad \chi^{\text{ola}}_{ij,t} = \tfrac{1}{2}\left(y^{\text{mov}}_{i}\,\hat x^{\text{mov}}_{j,t} + y^{\text{mov}}_{j}\,\hat x^{\text{mov}}_{i,t}\right)\tilde I^{\text{prot}}_{t}
$$

- **Natural** · solidez baja. Tras un desastre, el Estado (o el armado que regula) necesita la capacidad local de las organizaciones civiles.

$$
\chi^{\text{nat}}_{ij,t} = \mathbf{1}\!\left[\{i,j\} = \{\text{Estado},\ \text{org. civil}\}\right]\frac{\text{dam}_{r,t}}{\text{pob}_{r,t}}, \qquad \chi^{\text{nat,arm}}_{ij,t} = \mathbf{1}\!\left[\{i,j\} = \{\text{armado que regula},\ \text{org. civil}\}\right]\frac{\text{dam}_{r,t}}{\text{pob}_{r,t}}
$$

- **Sanitario** · solidez sin evidencia. Hipótesis: los armados que imponen la cuarentena negocian con las comunidades.

$$
\chi^{\text{san}}_{ij,t} = \mathbf{1}\!\left[\{i,j\} = \{\text{armado que regula},\ \text{org. civil}\}\right] Q_{t}
$$

- **Migratorio** · solidez sin evidencia. Hipótesis: redes binacionales entre armados y comunidades de frontera.

$$
\chi^{\text{mig}}_{ij,t} = \mathbf{1}\!\left[r \in \text{frontera},\ \{i,j\} = \{\text{armado},\ \text{org. civil o étnica}\}\right]\frac{\text{mig}_{r,t}}{\text{pob}_{r,t}}
$$

- **Económico externo** · solidez —. El valor de una alianza que administra una renta sube con el precio de esa renta.

**Desde el 8-dic.** *Ideas y movimientos:* el término de ideas usa las ocho agendas de M7. El arrastre por red (M8.24 a M8.26) no cambia ninguna reacción a choques: agrega una marca, no una cifra.


### M9 · Zoom de Steven

El motor actual de Steven, sin cambiar sus reglas, como prueba de estrés fiscal de 40 trimestres en diferencias pareadas contra su propio statu quo. No ordena medidas. Documento completo: [`docs/motores/M9-zoom-de-steven.md`](motores/M9-zoom-de-steven.md).

*41 ecuaciones, 71 parámetros; libres: g_M, g_A, c_0, c_V, c_r. Choques: 7 familias y 14 cruces, como diferencias pareadas en el zoom; sin cruces ni aristas nuevas el 8-dic.*

**Qué cambió el 8-dic.** D1 (el zoom solo como prueba de estrés), la regla fiscal como referencia y el trimestre del primer default como lectura principal (M9.38), compuerta 4 con el límite superior, pares de la norma en varias escalas (M9.39, F1) y con memoria (M9.40, F2) y peso aleatorio (M9.41, A1, solo en el mapa de exploración). De 37 a 41 ecuaciones y de 61 a 71 parámetros.

**Ecuaciones centrales**

- **M9.7 · Informalidad óptima, con costo de M6 y norma social.** Cada empresa compara lo que ahorra por no cumplir con el costo esperado de que la detecten; los enganches nuevos suman el costo de incumplir de M6 y la conformidad con los pares, que valen 0 en neutro. Desde el 8-dic los pares son los de varias escalas y con memoria (M9.39 y M9.40).

$$
\begin{gathered} e^*_i = \text{clip}\Big(\frac{\sigma_i - \varepsilon(E) - c^{\text{M6}}_r}{\theta} + \rho_s\,D^{\text{nor}}_{r(i),k(i),t},\ 0,\ \bar e_k\Big),\qquad e_{i,t+1} = e_{i,t} + 0{,}5\,(e^*_i - e_{i,t}) \\ \sigma_i = \frac{\lambda_k\,[m_r(1+\nu+\tau_w)-1]}{\bar\ell} + \tau_c\,\text{margen}_i + \tau_v\,\frac{\gamma_C}{2},\qquad \varepsilon(E) = s_0 + k_E\sqrt{\bar E\,E} \end{gathered}
$$

- **M9.17 · Bienes públicos con ejecución y fuga.** Los bienes públicos van despacio hacia lo que el gasto sostiene, contando solo lo ejecutado (de M3) que no se fuga.

$$
X_{r,t+1} = X_{r,t} + \alpha_X\Big(X_{r,0}\sqrt{\frac{\chi_k\,(1-\text{aus}_{t-1})\,(1-\text{aus}^{rec}_t)\,(1-f_k)\,a_r\,G^k}{\bar G^k}} - X_{r,t}\Big),\quad (X,k,\alpha_X)\in\{(I,\text{infra},0{,}03),\ (H,\text{educ.},0{,}012),\ (S,\text{policía},0{,}08),\ (M,\text{salud},0{,}04),\ (F,\text{bomberos},0{,}1)\}
$$

- **M9.23 · Regla de reacción fiscal (enganche 7).** Si rige la regla fiscal y M2 no activó la cláusula de escape, el gobierno recorta gasto discrecional para acercar el balance primario a su meta.

$$
pb^*_t = pb_0 + \rho_B\,\big(b_t - b^*_{br}\big),\quad b^*_{br} = b^* + \big(b^{bruta} - b^{neta}\big)_{t_0},\quad pb^{pre}_t = \frac{T_t - G^{disc}_t - G^{fijo}_t}{Y^T_t},\quad \text{rec}^{R}_t = \min\Big\{\bar c\,G^{disc}_t,\ v\,\max\big(0,\ pb^*_t - pb^{pre}_t\big)\,Y^T_t\Big\},\quad \text{rec}_t = \min\big\{\max\big(\text{rec}^{merc}_t,\ \text{rec}^{R}_t\big),\ 0{,}4\,G^{disc}_t\big\}
$$

- **M9.26 · Riesgo común percibido (logit).** El riesgo que ven los prestamistas sube con la deuda, el déficit, la volatilidad política, la baja aprobación, la inflación, la tasa de EE. UU. y la aversión global.

$$
z_t = c_0 + z^{anc}\,0{,}95^{\,t} + c_b(b_t - b_0) + c_d(\text{déf}_t - d_0) + c_v\,\sigma^{pol}_t + c_a\max(0,\ a_0 - A^{pol}_t) - c_P\,(P^s_t - 1) + c_\pi\max(0,\ \pi^A_t - \pi_0) + c_r\,(r^*_t - r^*_{t_0}) + \text{rep}_t - 0{,}6\,\mathbf{1}[\text{pignorado}] + c_V\,V_t
$$

- **M9.28 · Spread y colchón del mercado.** El spread es el mínimo con el que el mercado acepta tener toda la deuda; el colchón dice cuánto compraría al spread máximo.

$$
s^*_t = \min\Big\{s\in[0,\bar s]:\ \sum_j w_j(s)\,W_j\,Y^A_t \ge B^{mkt}_t + \text{nec}_t\Big\},\qquad c_t = \frac{\sum_j w_j(\bar s)\,W_j\,Y^A_t}{B^{mkt}_t + \text{nec}_t},\qquad c^-_t = c_t \text{ con una nota menos}
$$

- **M9.37 · Diferencia pareada del riesgo de default.** Con las mismas semillas para la medida y el statu quo, el zoom publica la diferencia en la probabilidad de default, y solo si pasa dos errores estándar.

$$
\widehat{\Delta p} = \frac1N\sum_{s=1}^{N}\big(D^{(m)}_s - D^{(0)}_s\big),\qquad \widehat{\text{ee}} = \frac1N\sqrt{n_{10} + n_{01} - \frac{(n_{10}-n_{01})^2}{N}}
$$

- **M9.38 · Diferencia pareada del trimestre del primer default** (nueva, 8-dic). La diferencia pareada del trimestre del primer default (con la semilla que no quiebra contada como 41) es la lectura principal desde 2026, porque sin ajuste el statu quo quiebra en 100 % de las semillas y la diferencia del default a 40 trimestres da 0. La regla fiscal corre aparte, como línea de referencia.

$$
\tilde\tau^{(a)}_s=\min\big\{\tau^{(a)}_s,\ T+1\big\},\qquad \Delta_s=\tilde\tau^{(m)}_s-\tilde\tau^{(0)}_s,\qquad \widehat{\Delta\tau}=\frac1N\sum_{s=1}^{N}\Delta_s,\qquad \widehat{\text{ee}}_\tau=\sqrt{\frac{1}{N(N-1)}\sum_{s=1}^{N}\big(\Delta_s-\widehat{\Delta\tau}\big)^2}
$$

- **M9.39 · Pares de la norma de informalidad: red autosimilar (F1)** (nueva, 8-dic). La norma de informalidad que copia cada empresa viene de sus pares en varias escalas (su región, su sector, otras regiones), con pesos de F1 que suman 1: no cambian los equilibrios, solo el reparto y el camino. Con 1/α = 0 y λ = 0 es la fórmula de hoy, bit a bit.

$$
\begin{gathered} P_{r,k,t}=\sum_{\ell}W_{\ell}\,\bar e_{\ell,t}=\frac{\sum_{(q,j)}\varsigma\big(d_{(r,k),(q,j)}\big)\,I_{q,j,t}}{\sum_{(q,j)}\varsigma\big(d_{(r,k),(q,j)}\big)\,J_{q,j,t}},\qquad W_{\ell}=\frac{n_\ell\,\varsigma(d_\ell)}{\sum_{\ell'}n_{\ell'}\,\varsigma(d_{\ell'})} \\ \varsigma(d)=\begin{cases}(d+d_0)^{-\alpha^{\text{nor}}} & \alpha^{\text{nor}}<\infty \\ \mathbf 1[d=0] & 1/\alpha^{\text{nor}}=0\end{cases},\qquad d_{(r,k),(q,j)}=g_{rq}+\lambda^{\text{nor}}\,\mathbf 1[j\neq k],\qquad d_0=1 \end{gathered}
$$

**Reacción a los choques**

- **Tecnología** · solidez media (en M2 y M6). Sin término propio: llega por el costo de incumplir que entrega M6 al enganche de informalidad.

- **Terceros** · solidez media. El puente del FMI y la banca multilateral, con tope como fracción del PIB del ancla, y la nota, que sale del propio zoom.

$$
\bar\beta = \frac{B^{max}_{t_0}}{\text{PIB}^{USD}_{t_0}}\ \ (\text{sin serie: } 0{,}04),\qquad B^{max} = \text{acceso}^{LCF} + \text{DPL}^{BM} + \text{DPL}^{BID},\qquad \text{nota}_t = \text{nota}(p_t)\ \text{(M9.29)} \Rightarrow \mathcal M_j(\text{nota}_t)\ \text{(M9.27)}
$$

- **Ideas y movimientos** · solidez media (economía) y baja (fiscal). Los paros nacionales como sobrecosto de producir, con el tamaño de los observados; las reformas con fecha solo en el re-anclaje.

$$
h_t = h^{paro}\ \text{en el trimestre de un paro nacional del registro de M1 (luego decae 0,75 por trimestre)},\qquad \tau_{x,t} = \tau^{obs}_{x,t}\ \text{(reformas con fecha, solo en el re-anclaje)},\qquad c^{\text{moral}} \leftarrow L_{t-1}\ \text{(M6)}
$$

- **Natural** · solidez alta en M2 y M3. Solo en pruebas de estrés con fecha: destrucción de empresas, gasto de reconstrucción y la inflación de El Niño.

$$
\delta_r = \kappa_\delta\,\frac{\text{daño}_r}{Y^A_r},\qquad g^{recons}_{t_d+\ell} = \frac{\kappa^{rec}\,\text{daño}_{t_d}}{L}\ \ (\ell = 1,\dots,L),\qquad u^{\text{Niño}}_t = (1 - 0{,}4)\,\frac{\Delta\pi^{\text{Niño}}}{2}\ \ \text{en los trimestres 2 y 3 tras el inicio}
$$

- **Sanitario** · solidez alta (en la matriz). Una pandemia como sobrecosto en todas las regiones a la vez, con el rigor de M1; el gasto de emergencia, y la regla apagada si M2 activa la cláusula de escape.

$$
\sigma^{\text{eff}}_{r,t} = \sigma_{r,t} + a_{san}\,\frac{R_t}{100}\ \ \text{(todas las regiones; no entra al estado } \sigma\text{)},\qquad g^{emerg}_t\ \text{en } G^{disc}_t\ \text{(M9.22)},\qquad \text{regla apagada con la cláusula de escape (M2)}
$$

- **Migratorio** · solidez alta en M2. Sin término propio: llega por el estado inicial que deja M2.

- **Económico externo** · solidez —. El precio del petróleo y los minerales mueve la minería, las regalías, el tipo de cambio y el riesgo; la tasa de EE. UU. y el VIX mueven el riesgo común.

**Desde el 8-dic.** Sin cruces nuevos. El zoom sigue recibiendo los choques por las variables que ya tiene; con M11 recibe cinco entregas de la banca (tenencia de TES, capitalización, margen, indicador de crisis y apoyos de liquidez) que cierran el lazo banca-soberano.


### M10 · Coordinador

Hace funcionar el conjunto: historia + Δ con cuñas, el paso anual, las tres partes de cada cifra, la separación de factores, Shapley, la malla de escenarios, las medidas robustas y la validación. Documento completo: [`docs/motores/M10-coordinador.md`](motores/M10-coordinador.md).

*46 ecuaciones, 53 parámetros; libres: ninguno. Choques: ningún β propio: las 7 familias le llegan como factor de diseño; A1 y F1 a F3 no son choques.*

**Qué cambió el 8-dic.** Los operadores A1, F1, F2 y F3 en forma canónica (M10.A1, M10.F1, M10.F2 y M10.F3, sección 10), la clasificación de las aristas, dos órdenes de medidas (M10.29, M10.30 y M10.35: riqueza y distribución) y los 30 cotejos de la decisión 2. De 42 a 46 ecuaciones y de 38 a 53 parámetros.

**Ecuaciones centrales**

- **M10.1 · Cuña en la escala de la serie.** La cuña de cada serie es lo observado menos lo que explica el motor dueño de esa serie, medida en la escala de su tipo (nivel, logaritmo o logit).

$$
w_{j,t}(\theta,s)=h_j\!\left(x^{\text{obs}}_{j,t}\right)-h_j\!\left(f_j\!\left(s^{\text{base}}_{t-1}(\theta,s),\,u^{\text{obs}}_{t};\,\theta,\,\xi_{s}\right)\right),\qquad h_j\in\left\{\text{identidad},\ \ln,\ \operatorname{logit},\ \text{log-razón}\right\}
$$

- **M10.4 · Contrafactual y su Δ.** Un contrafactual conserva cuñas, parámetros y semillas y cambia una palanca; su respuesta es la diferencia con la base.

$$
x^{(m)}_{j,t}=h_j^{-1}\!\left(h_j\!\left(f_j\!\left(s^{(m)}_{t-1},\,u^{(m)}_{t}\right)\right)+w_{j,t}\right),\qquad \Delta^{(m)}_{j,t}=x^{(m)}_{j,t}-x^{\text{base}}_{j,t}
$$

- **M10.6 · Prueba de estructura.** La prueba de estructura corre sin las cuñas año a año: si la cuña explica más de la mitad de la variación de una serie, o tiene tendencia, la calidad baja un nivel.

$$
\tilde x_{j,t}=h_j^{-1}\!\left(h_j\!\left(f_j\!\left(\tilde s_{t-1},\,u^{\text{obs}}_{t}\right)\right)+\bar w_j\right),\quad \bar w_j=\frac{1}{\lvert T^{c}_{j}\rvert}\sum_{t\in T^{c}_{j}}w_{j,t},\quad \omega_j=\frac{\sum_{t\in T^{c}_{j}}\left(y^{\text{obs}}_{j,t}-\tilde y_{j,t}\right)^{2}}{\sum_{t\in T^{c}_{j}}\left(y^{\text{obs}}_{j,t}-\bar y^{\text{obs}}_{j}\right)^{2}},\quad \omega^{\text{inf}}_{j}>\bar\omega\ \Longrightarrow\ \text{la calidad baja un nivel}
$$

- **M10.8 · Prueba de Δ.** La prueba de Δ exige que el modelo reproduzca hacia atrás el efecto de un cambio de política real, dentro del intervalo de estudios que no se usaron para construirlo.

$$
\tilde\Delta^{\text{mod}}_{p,y}=\operatorname{mediana}_{\theta,s}\,\Delta^{\text{mod}}_{p,y}(\theta,s)\in\left[\hat\mu_{p,y}-c^{*}_{k}\,\widehat{\text{se}}_{p,y},\ \hat\mu_{p,y}+c^{*}_{k}\,\widehat{\text{se}}_{p,y}\right],\qquad c^{*}_{k}=\begin{cases}1{,}96 & k\le2\ (\text{intervalo de cada estudio})\\ t_{k-1;\,0{,}975} & k\ge3\ (\text{Hartung y Knapp})\end{cases}
$$

- **M10.22 · Separación de factores.** La separación de factores corre todas las combinaciones de choques exógenos prendidos y apagados y saca la parte de cada uno y de sus interacciones.

$$
f_S=Y\!\left(\{x^{\text{obs}}_{k}\}_{k\in S},\ \{x^{\text{ref}}_{k}\}_{k\in\mathcal{E}\setminus S};\ \theta,\ s\right),\qquad \hat f_S=\sum_{T\subseteq S}(-1)^{\lvert S\rvert-\lvert T\rvert}f_T,\qquad \sum_{\varnothing\neq S\subseteq\mathcal{E}}\hat f_S=f_{\mathcal{E}}-f_{\varnothing}
$$

- **M10.30 · Arrepentimiento y orden de las medidas.** Las medidas se ordenan por su peor arrepentimiento: cuánto le falta a cada una frente a la mejor de cada caso, en riqueza o en distribución, medido contra la variación histórica. Desde el 8-dic hay dos órdenes separados, uno por objetivo (decisión 5), y las medidas sin estudio van en la tabla sin puesto, con el estudio que haría falta (decisión 6).

$$
\begin{gathered}
\text{reg}^{Y}_{m,\omega}=\frac{\max_{m^{\prime}}\overline{\Delta Y}_{m^{\prime},\omega}-\overline{\Delta Y}_{m,\omega}}{\sigma_Y},\qquad \text{reg}^{D}_{m,\omega}=\frac{\overline{\Delta D}_{m,\omega}-\min_{m^{\prime}}\overline{\Delta D}_{m^{\prime},\omega}}{\sigma_D}\\[4pt]
\text{AR}^{o}_m=\max_{\omega\in\Omega}\text{reg}^{o}_{m,\omega},\qquad \text{AR}^{o,90}_m=\text{P}_{90}\!\left(\text{reg}^{o}_{m,\omega}\right),\qquad \text{orden}^{o}:\ \ m\prec m^{\prime}\iff\text{AR}^{o}_m<\text{AR}^{o}_{m^{\prime}},\qquad o\in\{Y,D\},\ \ m,m^{\prime}\in\mathcal{M}^{\text{est}}
\end{gathered}
$$

- **M10.A1 · Peso aleatorio de un enlace entre motores** (nueva, 8-dic). Peso aleatorio de un enlace de conducta (fórmula en la sección 10): llega con un peso de media 1, con memoria y cortes; con σ = 0 y π = 0 es el acople de hoy; los enlaces contables quedan con σ = 0 siempre.

- **M10.F1 · Red autosimilar: a quién se copia** (nueva, 8-dic). Red autosimilar: a quién se copia, con pesos que suman 1 y caen como una potencia de la distancia, anidados de municipio a nación (fórmula en la sección 10).

- **M10.F2 · Memoria larga** (nueva, 8-dic). Memoria larga: lo que se copia depende de toda la historia, con pesos que caen como una potencia (fórmula en la sección 10).

- **M10.F3 · Cascadas de cola pesada** (nueva, 8-dic). Cascadas de cola pesada: umbrales heterogéneos sobre la red de F1; el tamaño sigue una potencia dentro de un rango (fórmula en la sección 10).

**Reacción a los choques**

M10 no tiene un β propio: las siete familias le llegan como factor de diseño. Solo los choques exógenos entran a la separación de factores de Q2a (M10.21 y M10.22); los semiendógenos (calificaciones, ayuda, certificación, precio de la coca) siguen su regla de respuesta y conservan su residuo; los raros (pandemia, El Niño extremo, sismo de magnitud 7 cerca de una ciudad) van como pruebas de estrés y no como promedio (M10.28); y cada familia tiene su contraste con otra familia de modelos.

**Desde el 8-dic.** A1 y F1 a F3 no son choques. El pedido de Edwin sobre si los choques externos de M1 también llevan peso aleatorio queda abierto (pregunta 18 de la sección 9; hoy σ = 0 en esas 11 flechas). La estimación de la cobertura celular y los cruces `<familia>.financiero` se corren como factores de diseño.


### M11 · Sistema financiero: bancos, vivienda indexada, crisis y bancarización

Lleva el sistema financiero colombiano, año por año desde 1970, por tipo de entidad (bancos, vivienda y cooperativas): la regla del Banco de la República y las tasas, la represión financiera, el UPAC y la UVR, el crédito, el precio de la vivienda, la mora, el capital, las corridas y quiebras, y el costo fiscal de los rescates; y le entrega a M2 lo que hoy M2 recibe como dato suelto o no recibe. Con él, tres contrafactuales de las fichas (CF-1970-4, el UPAC; CF-1978-4, la exclusión del crédito privado; y la parte financiera de CF-1998-2) tienen motor, y la crisis de 1999 pasa de «solo choques y cuñas» a una prueba de estructura, de cierre contable y de orden de magnitud (no es prueba ciega: sus anclas son de 1997-2004). Corre en el paso 8, entre M4 y M2. Es nuevo: todavía no ha pasado la verificación de tres lentes. Documento completo: [`docs/motores/M11-financiero.md`](motores/M11-financiero.md).

*22 ecuaciones, 80 parámetros; libres: θ_H. Choques: 7 cruces <familia>.financiero (uno por familia de choque): solo tecnologia.financiero tiene un efecto medido en Colombia (β_dig, peldaño 2); en los otros seis los términos sin estudio van de cero a su techo contable (peldaño 5) o quedan sin cifra.*

**Qué cambió el 8-dic.** Motor nuevo (decisión D8 de Edwin: sí a un módulo financiero), con 22 ecuaciones (M11.0 a M11.21), 80 parámetros, un libre (θ_H, por debajo del tope de 2) y los siete cruces `<familia>.financiero`. A1 se aplica a los enlaces de conducta M2 → M11, M6 → M11, M11 → M2 y M11 → M5; F1 y F3, a la capa de entidades (corridas y contagio); F2 queda en M1. Con M11 apagado o con todos sus canales en neutro, M2 es la de hoy.

**Ecuaciones centrales**

- **M11.1 · Regla del Banco de la República y tasa de política.** Hasta 1999 el banco central fija una tasa administrada (la Junta Monetaria y luego la banda cambiaria); desde la inflación objetivo, la tasa de política sigue una regla con suavizamiento frente a la brecha de inflación y de producto (suavizamiento de 0,61, de 0,41 a 0,81; Julio 2006). La fecha del cambio de régimen es una regla de M1 y la palanca de «flotar antes» (CF-1998-2).

$$
\begin{aligned} i^{pol}_t &= \omega^{IT}_t\left[\pi^{meta}_t+\rho_i\left(i^{pol}_{t-1}-\pi^{meta}_{t-1}\right)+(1-\rho_i)\left(\bar r^{n}+\theta_F\left(r^*_t-\bar r^*\right)+\varphi_\pi\left(\pi^{e}_t-\pi^{meta}_t\right)+\varphi_y\,\hat y_{t-1}\right)\right]+\left(1-\omega^{IT}_t\right) i^{adm}_t \end{aligned}
$$

- **M11.3 · Cuña regulatoria: la represión financiera como reglas de M1.** La represión financiera es una cuña entre el margen que cobrarían los bancos sin regulación y el que cobran, por tres vías: el encaje, las inversiones forzosas y el impuesto a las transacciones financieras (2 por mil desde 1998, 3 por mil en 2001 y 4 por mil desde 2003). Las reglas son de M1.

$$
\rho^{rep}_{i,t}=\frac{e_{i,t}\left(i^{ref}_t-r^{e}_t\right)+f_{i,t}\left(i^{ref}_t-r^{f}_t\right)}{100\,\left(1-e_{i,t}-f_{i,t}\right)}+\tau^{GMF}_t\,\nu^{rot}_t,\qquad \rho^{rep}_t=\sum_i\frac{A_{i,t-1}}{\sum_jA_{j,t-1}}\,\rho^{rep}_{i,t}
$$

- **M11.5 · Indexación de la vivienda: UPAC y UVR, y la reliquidación.** El UPAC de 1972 corregía con la inflación; desde 1994 quedó atado a la DTF; la Ley 546 de 1999 creó la UVR, atada al IPC, y mandó reliquidar los préstamos desde 1993. Es una regla que trae M1 y que un contrafactual puede mover (CF-1970-4 y la parte financiera de CF-1998-2).

$$
\begin{aligned} cm_t&=\frac{(1-\omega^U_t)\,\pi^{e}_t+\omega^U_t\,\kappa^U_t\,i^{DTF}_t}{100},\qquad U_t=U_{t-1}\left(1+cm_t\right)\\ B^-_t&=(1-\alpha^{am}_t)\,\frac{1+cm_t}{1+\pi^e_t/100}\,B_{t-1}+N_t,\qquad \tilde B^-_t=(1-\alpha^{am}_t)\,\tilde B_{t-1}+N_t\\ T^{relq}_t&=\varrho^{relq}_t\left(B^-_t-\tilde B^-_t\right)^+,\qquad B_t=B^-_t-T^{relq}_t-X_t,\qquad \tilde B_t=\left(1-x_t\right)\tilde B^-_t,\quad x_t=\frac{X_t}{B^-_t-T^{relq}_t} \end{aligned}
$$

- **M11.7 · Crédito al sector privado sobre el PIB.** Es una corrección de errores estimada por Villar, Salamanca y Murcia (2005, anexo C: la corrección va de 1976 a 2003, con 28 observaciones, y la etapa de niveles de 1974 a 2003, con 30). Sus ocho coeficientes son de peldaño 3: serie de tiempo solo correlacional (M0.3). A largo plazo el crédito sube 0,35 por cada punto de endeudamiento externo privado y baja 2,27 por cada punto de cuña de represión.

$$
\begin{aligned}\Delta\ell_t&=-\kappa_\ell\left(\ell_{t-1}-\ell^*_{t-1}\right)+\varphi_0\,\Delta e^{ext}_t+\varphi_1\,\Delta e^{ext}_{t-1}-\varphi_2\,\Delta\rho^{rep}_t-\varphi_3\,\Delta\rho^{rep}_{t-1}-\psi_K\,\ell_{t-1}\,\Xi_{t-1}+\beta_a\,\Delta a_t+w^\ell_t\\ \ell^*_t&=\ell_0+a_1\,e^{ext}_t-a_2\,\rho^{rep}_t,\qquad \Xi_{t-1}=\sum_i\frac{A_{i,t-1}}{\sum_jA_{j,t-1}}\,\frac{\left(\kappa^{tgt}_{i,t}-\kappa_{i,t-1}\right)^+}{\kappa^{tgt}_{i,t}}\end{aligned}
$$

- **M11.9 · Precio real de la vivienda y LTV.** El precio real de la vivienda tiene inercia, responde al flujo de crédito hipotecario (θ_H, el único parámetro libre de M11), a la tasa real y vuelve a su razón con el ingreso por habitante. Reproduce la forma del índice de precios de vivienda usada del Banco de la República: sube 16,6 % real entre 1992 y 1995 y baja 23,4 % entre 1995 y 2000.

$$
\begin{aligned}\Delta\ln p^H_t&=\mu_H+\rho_p\left(\Delta\ln p^H_{t-1}-\mu_H\right)+\theta_H\,\Delta\ln B_t-\theta_\rho\,\frac{\rho^{m}_t-\bar\rho^{m}}{100}-\theta_{rev}\left(\ln p^H_{t-1}-\ln y^{pc}_{t-1}-\ln\bar q^H\right)+w^p_t\\ H^V_t&=(1-\delta_H)\,H^V_{t-1}+\frac{N_t}{LTV^0_t\,p^H_t},\qquad LTV_t=\frac{B_t}{p^H_t\,H^V_t},\qquad \rho^m_t=i^c_{V,t}-\pi^e_t\end{aligned}
$$

- **M11.10 · Mora por tipo.** La mora de cada tipo se acerca a un objetivo en log-momios que suma el LTV (β_LTV = 0,28; Carranza y Estrada 2007), el desempleo y la tasa real (sin estimación colombiana: intervalo con techo contable), la norma de pago de los deudores y los alivios. Hallazgo propio: con los valores centrales, el canal con estudio explica menos de medio punto de los 13,4 puntos que subió la mora de las CAV entre 1997 y 1999, así que hoy M11 no pasa su prueba de estructura en 1999; se reporta y no se arregla con otro parámetro.

$$
\begin{aligned}\operatorname{logit} m_{i,t}&=(1-\kappa_m)\operatorname{logit}m_{i,t-1}+\kappa_m\Big[\operatorname{logit}\bar m_i+\varsigma^H_{i}\,\beta_{LTV}\ln\frac{LTV_t}{\overline{LTV}}+\beta_u\left(u_{t-1}-u^*\right)+\beta_r\left(\rho^c_{i,t}-\bar\rho^c\right)+\beta_N\left(x^{pago}_t-\bar x\right)\Big]+w^m_{i,t}\\ \rho^c_{i,t}&=i^c_{i,t}-\pi^e_t,\qquad m^{rep}_{i,t}=m_{i,t}\left(1-\chi^{al}\,\lambda^{al}_{i,t}\right)\end{aligned}
$$

- **M11.13 · Corridas de depósitos: umbrales heterogéneos (F3) y contagio entre entidades (F1).** Una entidad pierde depósitos cuando su riesgo de quiebra más la fracción ponderada de las entidades que ya corrieron llega a su umbral: umbrales heterogéneos (F3) y contagio por la red (F1), solo si la capa de entidades está prendida; sin ella, todas corren al mismo umbral. Cota inferior observada: seis bancos perdieron más de la mitad de sus depósitos en 1998.

$$
\begin{aligned}R_{i,t}&=\varrho^{max}\left(1-\chi^{ins}_{i,t}\right)\Pi_{i,t},\qquad \Pi_{i,t}=\frac{\sum_{k\in i}A_{k,t}\,x_{k,t}}{\sum_{k\in i}A_{k,t}},\qquad \theta_k\sim(1-\eta)\,\delta_{\bar\theta}+\eta\,\mathcal U(0,1)\\ x^{(r+1)}_{k}&=\max\Big\{x^{(r)}_{k},\ \mathbf 1\Big[P^{f}_{k,t}+\sum_{j\ne k}w_{kj}\,x^{(r)}_{j}\ \ge\ \theta_k\Big]\Big\},\quad x^{(0)}_k=\mathbf 1\!\left[P^f_{k,t}\ge\theta_k\right],\quad w_{kj}=\frac{\left(d_{kj}+d_0\right)^{-\alpha}}{\sum_{l\ne k}\left(d_{kl}+d_0\right)^{-\alpha}}\\ S_t&=\sum_kx^{(\infty)}_k-\sum_kx^{(0)}_k,\qquad \mathrm P(S>s)\propto s^{-(\hat\tau-1)},\ \ s_{min}\le s\le s_{max};\qquad \text{campo medio:}\ \ \Pi_{i,t}=\Phi\!\left(\frac{\ln\kappa^*_t-\ln\kappa^{pre}_{i,t}+\tfrac12\sigma_\kappa^2}{\sigma_\kappa}\right)\ \ (\eta=0,\ \alpha\to\infty)\end{aligned}
$$

- **M11.15 · Rescate de FOGAFIN y costo fiscal.** El Estado paga el faltante de capital de la banca pública por completo y una parte (φ^priv) del de los privados, más la reliquidación de la vivienda, el apoyo de liquidez y los alivios; recupera una fracción (73,7 % según FOGAFIN 2009). El costo neto es lo desembolsado menos lo recuperado y entra a la identidad de la deuda de M2 (M2.20).

$$
\begin{aligned}\mathcal D_t&=\sum_i\varphi_{i,t}\,S_{i,t}+\varsigma^{relq}_t\,T^{relq}_t+\lambda^{LS}\sum_iR_{i,t}\,D^{base}_{i,t}+\Gamma^{al}_t,\qquad \varphi_{i,t}=\varpi^{pub}_{i,t}+\left(1-\varpi^{pub}_{i,t}\right)\varphi^{priv}\\ \mathcal R_t&=\varrho^{rec}\sum_{s=1}^{S_{rec}}\frac{\mathcal D_{t-s}}{S_{rec}},\qquad C^{net}_t=\mathcal D_t-\mathcal R_t,\qquad K_{i,t}=\hat K_{i,t}+S_{i,t},\qquad a^{resc}_t=100\,\frac{C^{net}_t}{Y_t}\ \ (\text{M2.20})\end{aligned}
$$

- **M11.17 · Del crédito a la inversión y al consumo (hacia M2).** Del crédito a la inversión y al consumo (hacia M2): el flujo de crédito a las empresas mueve el objetivo de la inversión privada de M2.9 y el de consumo a los hogares, el ciclo de M2.6, frente a la corrida de referencia. Los coeficientes van de 0 a 1 (cota contable), de peldaño 5 y fuera del Shapley; con 0 es M2 de hoy. A1 pesa este enlace como conducta.

$$
\ln\iota^*_t\ \mathrel{+}=\ \frac{\nu_L}{\bar\iota}\left(\Delta\ell^{f}_t-\Delta\ell^{f,ref}_t\right)\ \text{(M2.9)};\qquad c_t\ \mathrel{+}=\ \nu_c\left(\Delta\ell^{h}_t-\Delta\ell^{h,ref}_t\right)\ \text{(M2.6)}
$$

- **M11.19 · Bancarización, pagos digitales y migrantes.** La bancarización crece con una curva logística y con dos empujes: la adopción de cuentas de pago digital (M1) y la regularización de los migrantes. Ingreso Solidario subió 14 puntos la apertura de cuentas entre los elegibles (peldaño 2); la apertura no es uso.

$$
\begin{aligned}a_t&=a_{t-1}+g_a\,a_{t-1}\left(1-a_{t-1}\right)+\beta_{dig}\left(1-a_{t-1}\right)\Delta F^{dig}_t,\qquad a^V_t=a^V_{t-1}+g_a\,a^V_{t-1}\left(1-a^V_{t-1}\right)+\beta_{reg}\left(1-a^V_{t-1}\right)\Delta\mathrm{Reg}_t\\ a^{tot}_t&=\left(1-\mu^V_t\right)a_t+\mu^V_t\,a^V_t\end{aligned}
$$

**Reacción a los choques**

M11 no genera choques: los recibe de M1 en siete cruces, uno por familia (`<familia>.financiero`, cruces nuevos de la matriz). Solo `tecnologia.financiero` tiene un efecto medido en Colombia (peldaño 2); en los otros seis, los términos sin estudio van de cero a su techo contable (peldaño 5) o quedan sin cifra.

- **Tecnología** · solidez baja. Los pagos del Estado por cuenta digital abren cuentas (Ingreso Solidario: +14 puntos en la apertura; peldaño 2) y por la bancarización llegan al crédito y a los depósitos; los pagos inmediatos (Bre-B), la fintech de crédito y la IA en el scoring no tienen efecto medido en Colombia: sin cifra.

$$
\Delta a_t \mathrel{+}= \beta_{dig}\left(1-a_{t-1}\right)\Delta F^{dig}_t\ \text{(M11.19)};\qquad m_{i,t}\ \text{y}\ \ell_{i,t}\ \text{con fintech de crédito o IA en el scoring: sin término (exploración sin cifra)}
$$

- **Terceros** · solidez media. Una rebaja de las calificadoras sube el spread y baja el valor de los TES de la banca (Moody's bajó a Colombia el 11-ago-1999); Basilea y el FMI llegan como reglas de M1 (Ley 45 de 1990; el servicio ampliado de 1999 trajo reformas, pero el rescate lo pagó el Estado).

$$
i^W_t=r^*_t+\frac{sp_t}{100},\qquad MTM_{i,t}\ \text{(M11.11)};\qquad \kappa^{min}_{i,t},\ \kappa^{tgt}_{i,t}\ \text{(reglas de M1, Basilea)};\qquad \omega^{IT}_t\ \text{(M11.1)}
$$

- **Ideas y movimientos** · solidez baja. Las sentencias C-383 y C-700 y la Ley 546 de 1999 son reglas que cambian la indexación y mandan reliquidar; el precedente de protección judicial de los deudores cambia la norma de pago (β_N, sin cifra) y entrega el agravio de los deudores a M5.

$$
\omega^U_t=0,\ \ \varrho^{relq}_t=1\ \ \text{(M11.5, reglas de M1)};\qquad \beta_N\left(x^{pago}_t-\bar x\right)\ \text{(M11.10)};\qquad G^{deb}_t\ \text{(M11.20, hacia M5)}
$$

- **Natural** · solidez baja. Un desastre o un Niño fuerte deteriora la cartera agropecuaria y de vivienda de las zonas afectadas: no hay estudio colombiano de su efecto en la mora (exploración sin cifra); los alivios (La Niña de 2010-2011, el terremoto del Eje Cafetero) son reglas de M1 y su costo entra al rescate.

$$
m_{i,t}\ \mathrel{+}=\ \beta^m_D\,\mathrm{daño}_t\,s^{ag}_{i,t}+\beta^m_N\,k_t\ \ \text{(sin cifra, M11.10)};\qquad \Gamma^{al}_t\ \text{(M11.15)}
$$

- **Sanitario** · solidez media. Las circulares de 2020 de la Superfinanciera permitieron gracia y prórrogas y crearon el programa de acompañamiento a deudores (9,8 billones de pesos redefinidos a sep-2020): un alivio baja la mora reportada mientras dura y la devuelve al terminar. El desempleo de 2020 entra por M2 con un año de rezago.

$$
m^{rep}_{i,t}=m_{i,t}\left(1-\chi^{al}\lambda^{al}_{i,t}\right)\ \text{(M11.10)};\qquad \Gamma^{al}_t\ \text{(M11.15)}
$$

- **Migratorio** · solidez baja. Los migrantes llegaron con un acceso mucho menor al sistema (cerca de 27 % con producto frente a 94,6 % en 2023); la regularización (PEP, ETPV) les abre las cuentas, con efecto entre 0 y 1 como cota contable y sin medición propia.

$$
a^V_t=a^V_{t-1}+g_a\,a^V_{t-1}\left(1-a^V_{t-1}\right)+\beta_{reg}\left(1-a^V_{t-1}\right)\Delta\mathrm{Reg}_t,\qquad a^{tot}_t=\left(1-\mu^V_t\right)a_t+\mu^V_t\,a^V_t\ \text{(M11.19)}
$$

- **Económico externo** · solidez media. La subida de tasas de EE. UU. de 1979-1981 y la moratoria de México (1982), el auge de capitales de 1991-1994 y su reversión de 1997-1998 mueven el endeudamiento externo privado y con él el crédito; la crisis global de 2008-2009 es la prueba negativa: el motor no debe producir una crisis con ese choque.

$$
\Delta\ln e^{ext}_t=-\varepsilon_r\Delta r^*_t-\varepsilon_G\,G_t-\varepsilon_{sp}\frac{\Delta sp_t}{100}+\varepsilon_T\Delta\ln TOT_t\ \text{(M11.6)};\quad \theta_F\left(r^*_t-\bar r^*\right)\ \text{(M11.1)};\quad \Delta\ell_t\ \text{(M11.7)}
$$


## 3. La capa de choques común

Cada motor suma a su ecuación anual un término por choque (`docs/CHOQUES-MOTOR.md`, sección 1.1):

$$
x_{j,t} = f_j\big(\mathbf{s}_{t-1},\ \text{palancas}_t\big) + \sum_{k}\sum_{c}\beta_{j,k,c}\,g_c\big(S_{k,t-\ell},\ \text{exposición}_i\big) + w_{j,t}
$$

El estado del choque S lo produce M1; el canal g lo vuelve una variable del motor (exposición por choque, umbral, logit); ℓ es el rezago; β sale del banco de M0 con su rango y su peldaño, y cada efecto entra por un solo canal, para no contarlo dos veces; w es la cuña. **Tres clases:** exógenos (precios, tasa de la Reserva Federal, clima, sismos, COVID, el éxodo venezolano), semiendógenos (calificaciones, ayuda y certificación de EE. UU., comercio con Venezuela, precio de la coca, FMI; también las ideas, que llegan de afuera y se adoptan según el país) y propios (las decisiones de política). La separación de factores de Q2a usa solo los exógenos (M10.21).

**Sin estudio no es cero** (M0.6): el efecto se sortea en un intervalo alrededor de cero, tan ancho como el mayor efecto medido de su clase. El intervalo es simétrico, salvo cuando la contabilidad o la definición fijan el signo (el gasto fiscal por la migración venezolana, de 0 a 0,5 % del PIB; no la plata de cuota): entonces va de cero al techo, con la misma marca «sin evidencia» (decisión 7 de Edwin, 8-dic). Si la clase no tiene ningún efecto medido, el canal queda en exploración, sin cifra. Un efecto medido en otro país entra con su intervalo abierto al doble (M0.3). Con M0.22, el intervalo de un metaanálisis que se entrega a un enlace es el de la media con σ si el enlace es de conducta, o el de predicción con σ = 0 si es contable.

$$
\tilde\beta_c\sim\mathcal{U}\big(\underline\beta_c,\ \bar\beta_c\big),\qquad [\underline\beta_c,\ \bar\beta_c]=\begin{cases}\big[\min\{0,\ s_c\,a_c\},\ \max\{0,\ s_c\,a_c\}\big] & \text{si la contabilidad o la definición fijan el signo}\ s_c\in\{-1,+1\}\\ \big[-a_c,\ a_c\big] & \text{si no}\end{cases}\qquad a_c=\begin{cases}\big\lceil\max_{j\in J(c)}\max\{\lvert L_j\rvert,\ \lvert U_j\rvert\}\big\rceil & \text{si hay estimaciones colombianas no identificadas del canal que no lo validan}\\ \big\lceil\max_{e\in\mathcal{C}(c)}\lvert c_e\rvert\big\rceil & \text{si no, el mayor efecto medido de su clase}\\ \text{sin cifra: exploración} & \text{si su clase no tiene ningún efecto medido}\end{cases}
$$

**Cómo se propaga cada familia.**

- **Tecnologías: Bass con techo móvil** (M1.19 y M1.20 para las de M1; M7.5 y M7.6 para celular, internet y banda ancha; desde el 8-dic, en red y con memoria larga: F1 y F2, M7.26 y M7.27). Ajustes colombianos: celular p = 0,0011, q = 0,456, m = 124 por 100 habitantes (1994-2019); internet p = 0,0025, q = 0,258, m = 77,2 % (1994-2024); banda ancha p = 0,0066, q = 0,271, m = 17,5 por 100 (2000-2024) (ajustes propios de F17 y F19, `CHOQUES-MOTOR.md` §3.1). Con techo fijo, el error fuera de muestra es de 4 a 13 puntos; por eso el techo se mueve con el ingreso, la urbanización y la cobertura, sin coeficientes medidos todavía (peldaño 5). Las semillas y las obligaciones legales entran como saltos con meseta (M1.21).
- **Ideas: Bass por cohorte con techo que se mueve por escalones** (M7.16 a M7.19). Las actitudes cambian por escalones y no por curvas suaves: «nunca se justifica la homosexualidad» cae de 62,6 % (1998) a 45,6 % (2005) y se queda en 45,5 % (2012). Ninguna idea colombiana tiene p y q propios: van los genéricos, marcados como supuesto, hasta tener los microdatos del CINEP.
- **Movilización: umbrales y contagio complejo** (M7.21 y M7.22; protesta y paro en M5.13 a M5.15). Umbrales casi uniformes con picos en 0 y 0,5 (González-Bailón y otros 2011, España, peldaño 3); persistencia anual de las luchas de 0,82 (CINEP 1976-2014).

$$
W_{k,d,t}(\mathcal{M}) = \mathbf{1}[A_{k,d,t} > 0]\ A_{k,d,t}  F^{\text{umb}}\left(h  \min\left\lbrace 1,\ \frac{\mathcal{M}}{A_{k,d,t}}\right\rbrace + (1-h)  \mathcal{M} + \varphi_{k}  G_{d,t} + e_{t}\right), \qquad F^{\text{umb}}(z) = \mathbf{1}[z \ge 0]\left(\pi_{0} + (1 - \pi_{0} - \pi_{1/2})\min\lbrace 1, z\rbrace + \pi_{1/2}  \mathbf{1}[z \ge 1/2]\right)
$$

- **Opinión: Deffuant y Hegselmann-Krause** (M7.23 y M7.24): solo experimentos, sin cifras, porque esa familia de modelos casi no tiene validación empírica.
- **Terceros:** la ayuda como pulso con memoria (M1.16: ρ = 0,68 y media de 343 millones de dólares de 2025), la certificación como umbral con exención (M1.17: un episodio empieza con probabilidad 0,049 al año y sigue con 2/3) y el socio que se cierra con decaimiento hacia un piso (M1.18: 0,75 a 0,77 por año con un piso de 150 millones).

$$
\ln A^{\text{base}}_t = \mu_A + \rho_A\,\big(\ln A^{\text{base}}_{t-1} - \mu_A\big) + \varepsilon_{A,t}, \qquad A_t = A^{\text{base}}_t\,\Big(1 - s^{\text{mil}}\,D_{t-1}\big[\kappa^{W}_A\,W_{t-1} + \kappa^{\neg W}_A\,(1 - W_{t-1})\big]\Big)
$$

- **Natural:** Markov de tres estados para El Niño y La Niña (M1.7) y Poisson para los desastres (M1.9: 0,123 al año, de 0,049 a 0,277 si la lista de desastres está incompleta).
- **Sanitario:** SEIR diario con el rigor de las medidas (M1.12: R0 de 2,2, con 1,4 a 3,9 de Li y otros 2020; la eficacia del rigor, 0,39, se deduce del crecimiento de 2020) y el dengue con El Niño del año anterior (M1.13).
- **Migratorio:** pulso de dos tramos (M1.14): con el pico de 495.524 personas en 2018, predice 2025 con −3,5 % de error, frente a −11,8 % del pulso de un tramo.

$$
F^{V}_t = F_p\; h(t - t_p), \qquad h(u) = \begin{cases} \hat h_u & u < 0 \\ e^{-\lambda_1 u} & 0 \le u \le 2 \\ e^{-2\lambda_1 - \lambda_2 (u - 2)} & u > 2 \end{cases}, \qquad M^{V}_t = \max\big\{0,\ (1 - \delta_V)\,M^{V}_{t-1} + F^{V}_t\big\}
$$

- **Económico externo:** AR(1) de los precios reales con sorpresas remuestreadas por régimen y crisis global de Poisson (M1.2 y M1.3; crisis global: 0,07 al año). El AR(1) estacionario falla fuera de muestra en el carbón y el oro; el remuestreo por regímenes sí reproduce la frecuencia de saltos de los cuatro precios.

**Choques raros como pruebas de estrés** (M10.28; `CHOQUES-MOTOR.md` §4.3): la pandemia, El Niño extremo (+2,5 °C o más, el escenario extraordinario de Andrian y otros; la CEPAL lo define en +2,25 °C), un sismo de magnitud 7 cerca de una ciudad, un desastre con 1.000 o más muertos, un éxodo masivo, el colapso de un régimen de precios y el corte abrupto de la ayuda tienen de uno a cinco casos en 57 años. No se promedian: se corren con fecha elegida y se reportan con y sin el choque.

**Lo nuevo del 8-dic en la capa de choques.**

- **Tecnología: la IA generativa como eje** (decisión 10). La cartera 2027-2040 de M1.38 trae cinco tecnologías (IA generativa, pagos inmediatos, internet satelital, gobierno e identidad digital, biotecnología y variedades adaptadas), cada una con Bass en red y memoria, su unidad de adopción y su canal por dueño; la IA llega a M2 (productividad y empleo, con la incidencia por grupo de M2.27), M3 (capacidad propia, sin cifra), M4 (cobertura y drones), M5, M6 y M7 (con intervalo sin evidencia o sin cifra) y M11 (scoring y fintech, sin cifra). El internet satelital suma a la cobertura terrestre (M1.39). Cruce nuevo: `tecnologia.financiero`.
- **Natural: el clima se acrecienta** (decisión 11). En los escenarios la pérdida esperada de los desastres se multiplica por un factor creciente (de +8 % a +39 % al llegar al año de referencia, M1.37), repartido en frecuencia y severidad, y el pico de ENSO se corre hasta 0,30 °C por década (M1.8); las tasas de 1970-2026 quedan como neutro y como sensibilidad. Los coeficientes de M2 (β_N, β^π_N, β_D y ρ_R) se estimaron con el clima de 1970-2026 y se suponen constantes. El horizonte del aumento es una pregunta abierta (sección 9).
- **Financiero: una familia nueva de cruces** (M11, decisión D8). Cada una de las siete familias de choque tiene un cruce `<familia>.financiero` (91 cruces en total en la matriz); el estado lo produce M1 y lo aplica M11. Solo el de tecnología tiene un efecto medido en Colombia.
- **Acople aleatorio y copia fractal.** No son choques, pero cambian cómo viajan: los enlaces de conducta llevan un peso aleatorio (A1) y la copia de conductas (adopción, ideas, umbrales, reproche, contagio) usa red, memoria y cascadas (F1 a F3). Sección 10.

## 4. La capa de creencias de M7: su estado honesto

**Estatus (8-dic).** Decisión D12 de Edwin: la capa de creencias entra como **experimental**, con su prueba de rechazo (V7; y V11 y V12 para los operadores fractales y A1), y la dinámica de opinión (M7.23 y M7.24) va sin cifras. Si una creencia no pasa su validación, queda como reporte.

**Qué hay.** M7 lleva cinco creencias con datos de encuesta (apoyo a la democracia, tolerancia declarada a saltarse la ley, percepción de corrupción, polarización y rechazo a los migrantes), la afiliación religiosa por cohorte y el apoyo a cada una de las ocho agendas (siete hasta el 5-dic) y a su contraagenda. Cada creencia tiene una parte lenta (M7.12), un nivel de largo plazo (M7.13), una capa de choques con la forma común (M7.14) y un modelo de observación con el efecto de casa de cada encuesta, filtrado con Kalman (M7.15).

**Qué está medido y qué no.**

- Las series sí: Latinobarómetro desde 1996, LAPOP desde 2004, la Encuesta de Cultura Política desde 2007, Pew 2014 y 2024, la Encuesta Mundial de Valores.
- La velocidad de ajuste λ no se identifica con 1996-2012, porque no hay quiebre: en la historia se recorre de 0 a 0,9 y la base es una caminata con cuña; para escenarios, λ del apoyo a la democracia va de 0,21 a 0,46, y solo después de correr su validación (V7).
- De los 27 términos de choque de M7, 5 tienen cifra (por ejemplo, la cobertura de internet móvil sube la percepción de corrupción en 0,036 por cobertura plena, de 0 a 0,072, según Guriev, Melnikov y Zhuravskaya, peldaño 3), 2 tienen dato con el parámetro por construir, 11 entran con un intervalo «sin evidencia» y 9 quedan en exploración. Otros 3 son de M5. Las 20 casillas creencia × familia llevan el intervalo de su clase.
- La difusión de ideas no tiene p ni q colombianos: no sube del peldaño 5 sin los microdatos del CINEP y de la ENDR de 2019.

**Quién la lee.** Hoy casi nadie: el apoyo a la democracia, la percepción de corrupción, la polarización y el rechazo a los migrantes son salidas de reporte, sin lector en otra ecuación. Sí se leen la tolerancia (es la misma serie que usa M6), el apoyo a las agendas (M5, M6 y M8) y la afiliación religiosa (M5 y M8). La curva de disposición a movilizarse solo corre en exploración. Por eso la pregunta 13 de la sección 9, **decidida el 8-dic**: la tolerancia mueve el cumplimiento (M6 la lee en escenarios, con los tipos prendidos; M6.27); el apoyo a la democracia, la percepción de corrupción, la polarización, el rechazo a los migrantes y la curva de disposición siguen como reporte o exploración hasta pasar su validación.

**Qué decide la integración.** La confianza institucional (la legitimidad) y la interpersonal son de M6, no de M7: M6 decide con ellas si se cumple, y así un mismo choque no se cuenta dos veces. La arquitectura (sección 2.7) lo dice desde el 8-dic; el diagrama de la página todavía las pone en M7.

**Cómo se valida.** Se calibra hasta 2012 y se valida con diez pruebas: internet fuera de muestra, afiliación católica, composición religiosa del voto del plebiscito, el plebiscito por departamento (patrón reservado 30), la prueba negativa del voto confesional, la consulta anticorrupción de 2018 (prueba de M5), creencias frente a la persistencia, composición de la protesta, el momento de la contraagenda y la prospectiva de 2027-2028.

## 5. El contrato entre motores

Cada variable compartida tiene **un solo dueño**, que la escribe; los demás solo la leen, en la unidad del dueño y en un momento coherente con el orden del paso. El contrato tiene 164 variables (incluidas las de M0 y M10, que van fuera del paso; 132 el 5-dic). Está completo en `contrato` de `datos/ecuaciones_motores.json`, con la unidad, los lectores, el momento y el valor neutro de cada una; la lista `aristas` (106: las 92 del 5-dic, con su número, y 14 de M11) dice qué pasa de cada motor a cada otro y cuándo, para rehacer el diagrama; `datos/acople_aleatorio.json` dice de cada una si es contable o de conducta (sección 5.6). El paso anual tiene M11 en el lugar 8: los «paso 9» y «paso 10» de los documentos de motor escritos antes son el 10 y el 11.

### 5.1 Lo que se corrigió en los archivos de los motores

- **M0:** Gewehr y otros (2019) es ancla de M7 y M10: sus pares no pueden validar la regla de anchos (V3). Kugler y Kugler no es objetivo de θ en M9.
- **M1:** Los TES observados entran a la fila del mercado de deuda (los leen M2 y M9). M3 lee las emergencias por municipio (reparte la reconstrucción con el año anterior). M6 lee la certificación. La fila de producción suma las exportaciones por producto (M2) y M3 como lector. Las remesas van con la renta neta al exterior que lee M2. M8 lee los damnificados. M9 lee las decisiones de política observadas. La censura de internet (V-Dem) es de M1 y la leen M5 y M6. Un solo reparto de los migrantes: el total por departamento es de M7 y M4 lo baja a municipio con el enclave fijo de M1.
- **M2:** M6 lee la inflación (año siguiente). La fila de deuda suma la tasa interna (los TES en la historia) y a M10 como lector. El presupuesto aprobado incluye el monto de reconstrucción que lee M3; M9 lee el PIB nominal. La cláusula de escape va con el gasto de emergencia y la lee M9. M2 ya no reenvía la informalidad: M9 la lee de M6, su dueño. M3 lee la TRM del año anterior. Las amortizaciones quedan en M2. La capacidad en red la entregará M4 cuando restaure su red; la capacidad propia es de M3. f^AG es una palanca de M10, no una salida de M4.
- **M3:** e^nue es de M3, no de M2. La población se lee de M7. Las cuotas se leen de M5. Las luchas contra el ejecutivo municipal no tienen productor. La caja va con la apropiación vigente y la lee M10. Los hallazgos van con los recursos discrecionales y la fuga de base; los lee también M5. El previo de ν ya no se justifica con el patrón reservado 14.
- **M4:** Unidades de los precios como las da M1. Rendimiento de la hoja: ya está en M1; la conversión a cocaína queda en M4. Migración por municipio: total de M7 por departamento repartido con el enclave de M1. M1 ya declara el rigor y los eventos a M4. La presencia de M3 ya llega en 0-1; las transferencias ya las entrega M3. El freno de la coca sale de la disposición a incumplir de M6; el índice de cumplimiento local no tiene productor. La legitimidad es de M6. El multiplicador de M8 llega en log de momios y resta en la pérdida del dominio (M4.8). M4.16: la presencia de M3 entra por sus dos partes (sin dividir otra vez por 100) y la red de AGJR queda asignada a M4, por restaurar. M10 lee los homicidios.
- **M5:** M5 es el único dueño de la cuota y de las cuotas; con M8 prendido las calcula con la partición de M8 del año anterior. M1 ya declara el café y las exposiciones a M5; la censura es de M1; la fuga política llega en % del PIB.
- **M6:** Los pagos por cuenta no tienen productor; M2 ya declara la inflación; la cobertura 3G llega de M7.
- **M7:** Contrato de entradas al día: lo que ya publican M1, M4, M5 y M6; la sanción desigual llega de M6. La curva de disposición se entrega como función del empuje: M7 ya no lee el empuje de M5 en el mismo año (era el único lazo dentro del año). Lectores que faltaban: M3, M6 y M8 leen la población; M8, los migrantes; M5, la capacidad de los medios.
- **M8:** Entradas al día: κ^J de M6; lo que ya declaran M1, M3, M4, M5 y M7; la renta del oro llega como índice. M8.20 entra a M4 por la pérdida del dominio (M4.8), restando, como ya lo aplica M4.
- **M9:** Pedidos a M1 y M2 ya atendidos; el paro viene de M5; la detección por tecnología no tiene productor.
- **M10:** Lombardo y otros (2021) es patrón reservado (M2), no ancla.

**Lo que se corrigió el 8-dic** (en este contrato, no en los archivos de los motores):

- **M0 y M10:** variables nuevas fuera del paso: `m0.parametros_a1_f` (parámetros de A1 y F1 a F3 por clase, dueño M0), `m0.red` (estructura territorial y distancias, dueño M0, que leen M1, M4, M5, M6, M7, M8 y M10) y `m10.pesos` (los pesos de A1, sorteados antes de correr con semillas pareadas). M10 es lector de los neutros constantes (`m8.mult_voto`, `m8.mult_territorio`, `m6.omega` y `m6.coca`), porque su cuña se recalcula por semilla.
- **M1:** el registro ADICO suma las reglas financieras; M1 transmite la tasa de política observada y registra la crisis bancaria (año anterior); `m1.senda_climatica` (informativa para M10); la adopción de la IA, los pagos digitales, el internet satelital y el gobierno digital (`m1.tec_adopcion`) la leen M5, M6, M7 y M11 además de M2, M3 y M8; la cobertura efectiva con el satelital reemplaza a la terrestre. M1 pide a M2 el ingreso por habitante por departamento (año anterior).
- **M2:** entrega a M11 la brecha del producto y la monetización del déficit (variables nuevas) y lee de M11 el crédito, la vivienda, la tasa y el costo de los rescates. `m2.empleo_ia` es informativa para M10.
- **M3:** las entradas mixtas se partieron en señal y plata: `m3.presencia` (capacidad propia) y `m3.inversion_habitante` (pesos), `m3.hallazgos` (hallazgos y probabilidad de auditoría) y `m3.recursos_discrecionales`. M3 no tuvo sección del 8-dic.
- **M4:** ya no figura como lector de la capacidad de los medios (su documento no la usa); entrega `m4.olas` y `m4.indice_publico` a M10.
- **M5:** el PIB entra solo como denominador de la fuga (plata); M5 no lee el Gini. Entrega `m5.consultas` y `m5.ola_paro` a M10.
- **M6:** `m6.mapa_trampas` (exploración, solo cuando se pide). La confianza y la legitimidad son de M6 (la arquitectura lo dice desde el 8-dic). El recaudo hacia M6 es la carga legal por el ingreso (plata): contable.
- **M7:** `m7.organizaciones` se partió en densidad (señal) y `m7.cooperacion` (plata); `m7.agendas` pasa a ocho; `m7.cascadas` y `m7.cola` son nuevas.
- **M8 y M9:** `m8.arrastre`; `m9.referencia_regla` y `m9.pesos_a1`. A1 hacia el zoom: regla de la integración, solo en el mapa de exploración.
- **M11:** 12 variables propias (tasas, UPAC y UVR, cuña regulatoria, cartera y brecha de crédito, mora, capital, vivienda, endeudamiento externo, rescates, indicador de crisis, banca para el zoom y bancarización) y 14 aristas nuevas.

Cada archivo corregido termina con una sección «Integración (5-dic-2026)» y su JSON trae la clave `integracion`. Las correcciones se hicieron sobre los `.md` y `.json`: volver a correr el generador de un motor sin ellas las revierte.

### 5.2 Variables con dos dueños (o con ninguno)

| Variable | Dueños que había | Cómo quedó | Estado |
|---|---|---|---|
| Red de capacidad estatal entre municipios (AGJR) | ninguno: M3 se la pasó a M4 y M4 a M3 | Dueño M4 (la pendiente está en agencias); M4.16 se restaura. Pendiente. | pendiente |
| Reparto de los migrantes | M1 (por municipio, con el enclave) y M7 (por departamento) | M7 es dueño del total por departamento; M4 lo baja a municipio con la exposición fija de M1 (corregido). | corregido |
| Cuota de la coalición s y cuotas Q | M5 y M8 | M5 escribe; con M8 prendido las calcula con la partición de M8 del año anterior (corregido). | corregido |
| Legitimidad y confianza | M6 y M7 (arquitectura, diagrama y M8) | M6 (corregido en M4, M7 y M8; falta el diagrama). | corregido |
| Informalidad hacia el zoom | M6 y M2 (la reenviaba) | Una sola ruta: M9 la lee de M6 (corregido). | corregido |
| Capacidad estatal que lee M2 | M3 (capacidad propia) y M4 (red) | M3 es dueño de la capacidad propia; la red y su agregado, de M4 (pendiente con la red). | pendiente |
| Sanción desigual y capacidad judicial | M0 (serie) y M6 | M6; en la historia es la serie del banco (corregido en M7 y M8). | corregido |
| Cobertura 3G | M1 (municipal) y M7 (por departamento) | Dos variables: la municipal de M1 y la departamental de M7, que la convierte (corregido en M6). | corregido |
| Censura de internet | M1 y M7 | M1 (V-Dem; en escenarios, el eje de M10) (corregido en M5). | corregido |
| Precio de la coca | M1 (historia) y M4 (escenarios) | Uno por modo: en la historia M4 corre forzado con la serie de M1; sin cambio. | ok |
| Cláusula de escape | M1 (registro) y M2 | M2 la escribe; M1 la registra desde t + 1; sin cambio. | ok |
| Tasa interna de la deuda | M1 (TES observados) y M2 | M2 es dueño de la tasa interna; M1 transmite la serie observada (corregido). | corregido |
| Multiplicador del territorio de M8 | M8.20 (lo pone en M4.7) y M4.8 (en la pérdida del dominio, con otro signo) | M4.8 resta ln m^T (corregido en M4 y M8). | corregido |
| Crédito y condiciones financieras hacia M2 (índice Ψ de M2 y brecha de crédito de M11) | M11 y M2: dos puertas para un mismo canal (M2.9 y M2.4 con ν_Ψ y ζ_Ψ; M11.17 y M11.18 con ν_L, ν_c, ν_H y ν_V) | Cerrado el 9-dic con la revisión de M2: un solo camino, el de M11, que corre en el paso 8, antes que M2 (M11.17 y M11.18: ν_L y ν_N en M2.9, ν_c y ν_H en M2.6, frente a la corrida de referencia). Ψ, ν_Ψ y ζ_Ψ se retiraron de M2. Dueño único: M11 (m11.cartera y m11.vivienda). | corregido |
| Costo fiscal de los rescates y ajuste de flujos de la deuda (M2.20) | M2 (lo deja en la cuña de otros ajustes) y M11 (𝒟, ℛ y C^net, con su reparto) | Cerrado el 9-dic con la revisión de M2: M2.20 suma a^resc_t de M11 (m11.rescates, M11.15; contable, σ = 0) aparte de los otros ajustes a_t. Con M11 apagado vale 0 y el rescate sigue en la cuña, como el 5-dic. Dueño único: M11. | corregido |
| Tasa interna de los TES (i^dom) y tasa de política (i^pol) | M2 y M11 | M2 es dueño de i^dom y M11 de i^pol y la prima; en escenarios i^dom = i^pol + prima (M2.21); en la historia M1 transmite la observada. | corregido |
| ρ_s de M9 y ρ_rec de M6 (reproche de los pares) | M6 y M9 | Un solo registro, dueño M6 (peldaño 3 por analogía); M9 lo lee con el mismo valor efectivo ρ_rec/χ_ρ y vuelve a comprobar ρ_s < 1. | corregido |
| Paro nacional (M5.15) y la cascada de M5.16 | M5 (dos ecuaciones) | M5.15 es el único dueño de Paro_t (con ι_F3 = 0); la cascada solo corre en exploración y entrega S^P_t, una variable aparte (m5.ola_paro). | ok |
| Tamaño de las olas | M4 (violencia), M5 (paro), M7 (ideas) y M8 (arrastre) | Cuatro variables distintas con cuatro dueños (m4.olas, m5.ola_paro, m7.cascadas y m8.arrastre) y un solo operador (F3 de M10). | ok |
| Inversión efectiva de M3 hacia M2 (efectividad I^ef/I^G) | M3 (plata) y M2 (e16, conducta) | Cerrado el 9-dic con la revisión de M2: M2 clasifica e16 como contable (σ = 0), porque la suma al capital público en pesos, igual que M10 (arista 31). θ_G es un parámetro de M2 sobre su propio capital efectivo, no el peso del enlace. Dueño único: M3 (m3.inversion_efectiva); ya no hace falta partir la variable. | corregido |

### 5.3 Lazos dentro del mismo año

- **M7 (paso 2) ← M5 (paso 3): el empuje e_t de la curva de disposición W (M7.21).** M7 entrega W como función del empuje y M5 la evalúa con su empuje del mismo año; M7 ya no lee nada de M5 en el mismo año. W solo corre en exploración. Estado: corregido.

Con el orden del paso (ahora de once pasos), ningún otro motor lee en el mismo año algo que se calcula después: se comprobó contra las 164 variables del contrato y sus lectores. M11 corre en el paso 8, antes que M2: lee de M2 solo el año anterior (PIB y su tendencia, brecha del producto, desempleo, inflación, ingreso por habitante, deuda, tasa interna y monetización) y de M1, M5, M6 y M7 lo del mismo año, y le entrega a M2 el mismo año. El lazo crédito → producción → mora → crédito se cierra, como el de violencia, aprobación y presupuesto, en dos años. Con el orden del paso, ningún otro motor lee en el mismo año algo que se calcula después. Los dos casos que parecían lazo no lo son: la aprobación (M5.1) se calcula en el cierre, después de M2 y M4, y la elección usa la del cierre anterior; y M2 lee la protesta y el paro de M5, que salen de valores del año anterior.

### 5.4 Variables huérfanas: alguien las lee y nadie las produce

| Variable | La lee | Propuesta |
|---|---|---|
| Gasto contra la producción y contra el tráfico de coca (Γ^er, Γ^in) | M4 | M1 lo transmite como decisión de política observada (hay dos fotos: 1999-2000 y 2005-2006) y M10 lo fija en escenarios; M3 no lo calcula. |
| Autonomías étnicas: solicitudes y reconocimientos de títulos colectivos | M4 | M1 transmite el registro de la ANT como serie de contexto. |
| Protestas contra actores armados por unidad | M4 | M5, con la forma de Moreno León (2021), cuando lleguen los microdatos del CINEP; mientras tanto el término queda en exploración. |
| Resultados electorales locales (quién gana la alcaldía y si es una fuerza antes excluida) | M4 | En la historia, M1 transmite la serie de la Registraduría; en escenarios no hay productor (M5 no lleva alcaldías): M10 los fija como escenario. |
| Luchas contra el ejecutivo municipal, por departamento | M3 | M5, cuando lleguen los microdatos del CINEP; mientras tanto el término de M3 queda en exploración. |
| Cobertura de programas con efecto medido (por ejemplo, Familias en Acción) | M7 | M3, que ya sigue los programas que pagan en cuenta; mientras tanto, la serie observada como dato. |
| Violencia contra la prensa por departamento | M7 | M1 transmite la serie de la FLIP como dato; M4 no la modela. |
| Muertes por choques de un contrafactual, por departamento | M7 | M1 entrega la tasa de ataque; M7 las calcula con su población o M4 entrega las violentas (M4.17). |
| Presencia de terceros que promueven agendas, redes religiosas externas y decisiones de plataforma | M7 | No hay serie: trayectorias de escenario de M10, marcadas como supuesto. |
| Pulsos de política por agenda | M7 | M1 los agrega a sus eventos de ideas (M1.31). |
| Fracción de los pagos públicos hecha por cuenta | M6 | M3 (canal de pago de sus programas, M3.4); mientras tanto β^PD corre en exploración. |
| Ocupados bajo el mínimo por región y sobre una rejilla de salarios mínimos | M6 | M2 la entrega desagregada con sus 20 grupos y la rejilla; hoy da un número nacional. |
| Índice de cumplimiento local (componente del recaudo potencial del Estado) | M4 | M6 lo entrega por región (1 menos la informalidad regional) o M4 lo quita de la lista. |
| Conversión de hoja a cocaína | M4 | Parámetro de M4 con la serie de UNODC; M1 solo da el rendimiento de la hoja. |
| Detección por tecnología en el costo de incumplir del zoom | M9 | M6, cuando haya efecto; vale 0 mientras tanto. |
| Spread soberano en los escenarios hacia 2040 | M2 | M1 no lo genera y el zoom no lo devuelve: M2 lo toma de una trayectoria de escenario de M10, con su intervalo. |
| Capacidad estatal en red (agencias) y su agregado nacional | M2 | M4 restaura M4.16 (ver m4.capacidad_red). |
| Propensión a no pagar deudas privadas x^pago (norma de pago de los deudores, con el reproche de los pares de M6.5 y el costo moral de M6.1) | M11 | M6 es el dueño propuesto (M11 lo pidió el 8-dic y el documento de M6 no lo declara): una variable nueva con el mismo mecanismo de la norma de cumplimiento. Mientras no exista, β_N = 0 (neutro) y M11.10 no la usa. |
| Informalidad y evasión por rama de actividad (anillo del sector de M6.24, solo con ι_S = 1) | M6 | M2 entrega hoy un número nacional; la rama sale de la GEIH y de las cuentas por sector de M2 (M2.10 y M2.11). M6 es el dueño de la informalidad y de la evasión: lo que falta es el dato por rama (M0 o M2). Mientras no exista, ι_S = 0 y el anillo del sector queda apagado. |
| Registro de consultas, plebiscitos y referendos con su agenda, fecha y quórum, y resultados de las elecciones de 2022 y 2026 (Senado, primera y segunda vuelta) | M5 | M1 como dato con fecha (la Registraduría, por bajar). M5.17 y la celda de entrada de los gobiernos 2022-2026 y 2026-2030 (D11) lo necesitan; mientras no llegue, la celda queda «sin dato». |

Mientras no tengan productor, el término que las usa queda en exploración o en su valor neutro, y se dice. Ya resueltas en la integración: f^AG, fracción del experimento de capacidad de Q3 (es una palanca: la entrega M10 (corregido en M2).); Amortizaciones de la deuda (las lleva M2 (serie de SUAMECA en la historia; saldo sobre el plazo medio en escenarios).); Hogares nuevos elegibles e^nue (su dueño es M3 (corregido).); Población que lee M3 (la lee de M7 (corregido).); Transferencias por habitante que lee M4 (las entrega M3 (M3.4).); Legitimidad que lee M4 (m6 (corregido).); Tasas de los TES (m1 las transmite en la historia y M2 las entrega como tasa interna (corregido).).

**Resueltas el 8-dic:** Confianza interpersonal e institucional (arquitectura, sección 2.7) (M6 es el único dueño de L y T^p (se reafirmó el 8-dic, con M6.24 a M6.27); la sección 2.7 de la arquitectura lo dice desde el 8-dic. Falta el diagrama de la página.); Entradas mixtas (presencia estatal, hallazgos, organizaciones y recaudo hacia M6) (Partidas en señal (lleva A1) y plata (σ = 0): m3.presencia y m3.inversion_habitante; m3.hallazgos y m3.recursos_discrecionales; m7.organizaciones y m7.cooperacion. El recaudo hacia M6 es carga legal por ingreso, plata: contable, sin partir.); Neutros constantes (m8.mult_voto, m8.mult_territorio, m6.omega, m6.coca) (M10 es lector (cierre) de las cuatro.); Capacidad de los medios hacia M4 (M4 no la usa (su documento lo dice): se quitó el lector y se corrigió datos/acople_aleatorio.json.); A1 hacia el zoom: M10 (σ = 0) frente a M9 (A1 aplicado a ocho enlaces) (Regla escrita: σ = 0 hacia M9 en todas las respuestas y en la compuerta 4; A1 corre hacia el zoom solo en el mapa de exploración, en los enlaces de «zoom_exploracion» de datos/acople_aleatorio.json. En neutro coinciden. Falta el sí de Steven para llamar A1 desde el corredor.); Tasa interna de los TES frente a la tasa de política (M2 sigue siendo dueño de i^dom; M11 lo es de i^pol y de la prima de los TES; en escenarios M2.21 calcula i^dom = i^pol + prima. En la historia M2 conserva la observada.)

### 5.5 Las variables, por dueño

| Variable | Unidad | Dueño | Lectores y momento | Neutro |
|---|---|---|---|---|
| Precios reales de las materias primas, ln P (café, petróleo, carbón, oro) (corregida) | log del índice real (2000 = 100, deflactado con el MUV) | M1 | M2, M4, M8: mismo año; M3, M5: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | la serie observada; hacia el zoom, el AR(1) de Steven |
| Precio interno del café (corregida) | log de pesos constantes por carga de 125 kg | M1 | M2, M4, M5: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Términos de intercambio TI | índice, 2000 = 100 | M1 | M2, M11: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Tasa de la Reserva Federal, Tesoro a 5 y 10 años, inflación de EE. UU. y MUV | % anual; índice | M1 | M2, M11: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | la serie observada; hacia el zoom, el AR(1) de Steven |
| Régimen de crisis global G | 0 o 1 | M1 | M2, M11: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | 0 |
| Exposiciones fijas por municipio E y precio por exposición x | unidad de la exposición × log del precio | M1 | M3, M4, M5, M7: mismo año | exposiciones fijas; x = 0 sin choque de precio |
| EMBI (spread), calificaciones, VIX y tasas de los TES observados (corregida) | puntos básicos; escala; puntos; % anual | M1 | M2, M11: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | la serie observada |
| Fase, pico y categoría de El Niño y La Niña | categoría; °C | M1 | M2, M3, M4, M11: mismo año | la serie observada; sin choque, fase neutral |
| Desastres N, daño Δ y pérdidas de fondo | conteo; % del PIB | M1 | M2, M3, M4, M7, M8, M11: mismo año | 0 |
| Emergencias por municipio (corregida) | conteo | M1 | M3: año anterior; M4: mismo año | 0 |
| Pandemia Q, rigor de las medidas y tasa de ataque | 0 o 1; índice 0-100; fracción | M1 | M2, M3, M4, M5, M6, M7, M8, M11: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | 0 |
| Dengue | casos por 100.000 | M1 | M3: mismo año | la media de la ventana |
| Flujo y stock nacionales de migrantes venezolanos | personas | M1 | M2, M3, M7, M11: mismo año | la serie observada; sin éxodo, 0 |
| Exposición fija por enclave s^V_m (participación de cada municipio) (corregida) | fracción (suma 1) | M1 | M4: mismo año | fija (censo de 2018) |
| Ayuda de EE. UU. A | millones de USD de 2025 (año fiscal) | M1 | M3: año anterior; M4, M8: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Ayuda oficial al desarrollo y cooperación | millones de USD | M1 | M3: año anterior; M7: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Certificación D y exención W (corregida) | 0 o 1 | M1 | M3, M4, M5, M6: mismo año | certificado (D = 0) |
| Exportaciones al socio que se cierra X^V y cierre K | millones de USD; 0 o 1 | M1 | M2, M4: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Financiamiento multilateral disponible B^max | millones de USD | M1 | M2: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | ausente (no 0) |
| Desembolsos observados del FMI, el Banco Mundial y el BID | millones de USD | M1 | M2: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Llegada τ_k y cobertura municipal de cada tecnología, con la cobertura efectiva cob^ef_{m,t} (terrestre más internet satelital) (ajustada el 8-dic) | año; % de centros poblados | M1 | M4, M7: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Adopción de las tecnologías de M1: U_{k,t} y U_{k,i,t} de la IA generativa, los pagos digitales e inmediatos (Bre-B), el internet satelital y el gobierno digital; variedades resistentes y adaptadas r_t y w_{k,t}; y, propuesta, la fintech de crédito F^fin (ajustada el 8-dic) | fracción | M1 | M2, M3, M8, M5, M6, M7, M11: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Ataques con drones armados | ataques por año | M1 | M3, M4, M8: mismo año | 0 |
| Rendimiento de la hoja de coca | t de hoja por ha y año | M1 | M4: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Avance de los saltos técnicos w_k y epidemia de roya | fracción; 0 o 1 | M1 | M2: mismo año | 0 |
| Reglas vigentes V y parámetros que fijan θ (registro ADICO), con aranceles, extradición, tarifas, aportes, factura electrónica y regla fiscal (ajustada el 8-dic) | 0 o 1; unidad de cada parámetro | M1 | M2, M3, M4, M5, M6, M8, M11: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | las reglas observadas |
| Índice de estabilidad de reglas | fracción de las reglas vigentes | M1 | M2: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Calendario electoral y del plan | 0 o 1 | M1 | M3, M4, M5: mismo año | las fechas reales |
| Eventos con fecha: acuerdos y procesos de paz, desmovilización, anuncio de 2014, apoyo externo y garantes, revelaciones, escándalos, emergencias declaradas (ajustada el 8-dic) | evento | M1 | M3, M4, M5, M6, M7, M8, M11: mismo año | los eventos observados; sin evento, 0 |
| Eventos de ideas y normas por agenda | conteo; suma con signo | M1 | M7: mismo año | 0 |
| Producción de petróleo y de café y exportaciones por producto (corregida) | barriles; sacos de 60 kg; millones de USD | M1 | M2: mismo año; M3: año anterior | la serie observada; en escenarios, la trayectoria de M10 |
| Remesas y renta neta al exterior (corregida) | % del PIB | M1 | M2: mismo año | la serie observada; en escenarios, la trayectoria de M10 |
| Precios de la coca en finca y de la cocaína (solo modo histórico) | USD por kg | M1 | M4: mismo año | la serie observada |
| Damnificados por departamento (corregida) | personas | M1 | M5, M6, M7, M8: mismo año | 0 |
| Regularización de migrantes (fracción con permiso) | fracción | M1 | M2, M3, M6, M11: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Decisiones de política observadas (tarifas, salario mínimo, aportes, fiscalización, aspersión y erradicación, rigor) (corregida) | unidad de cada palanca | M1 | M2, M4, M6: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | las decisiones observadas; en escenarios, las palancas de M10 |
| Agenda de reformas observada (tipo, recaudo pedido y fecha) | evento | M1 | M5: mismo año | la agenda observada; en escenarios, la de M10 |
| Series de contexto: población del DANE y la ONU, WGI, V-Dem (con la censura de internet) y presencia de terceros (corregida) | varias | M1 | M3, M5, M6, M7: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Clase de cada choque, interruptores aplicados y bitácora de choques | — | M1 | M10: mismo año, en el cierre (paso 10) | — |
| Series trimestrales del modo series | log; fracción | M1 | M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | nada (el exogenous de Steven) |
| Senda climática 2027-2040: multiplicador de la pérdida esperada χ_t, su reparto en frecuencia ξ_t y severidad s_t, y el corrimiento del pico de ENSO ϖ_O (informativos: ya están dentro de Δ_t, N_t, n_{m,h,t} y cat_t) (nueva, 8-dic) | razón; °C por década | M1 | M10: mismo año, en el cierre (paso 10) | χ_t = 1 y ϖ_O = 0: las tasas de 1970-2026 |
| Población por departamento, cohorte y área; urbanización; población en edad de trabajar y de votar (corregida; ajustada el 8-dic) | personas; fracción | M7 | M1: año anterior; M2, M3, M4, M5, M6, M8, M11: mismo año; M10: mismo año, en el cierre (paso 10) | la serie observada |
| Escolaridad por cohorte, área y departamento | años | M7 | M2, M4, M5: mismo año | la serie observada |
| Migrantes venezolanos por departamento y edad (corregida) | personas | M7 | M2, M4, M5, M6, M8: mismo año | la serie observada |
| Adopción de celular, internet y banda ancha; fracción que se informa por redes; cobertura 3G por departamento (corregida) | por 100 habitantes; %; fracción | M7 | M2, M5, M6, M8: mismo año | la serie observada |
| Capacidad de los medios para revelar escándalos (corregida; ajustada el 8-dic) | índice 0-1 | M7 | M3, M6, M8: mismo año; M5: mismo año, en el cierre (paso 10) | el índice con los componentes observados |
| Afiliación religiosa y fieles por iglesia, con la parte atribuida a choques | fracción; personas | M7 | M5, M8: mismo año | la serie observada |
| Tolerancia declarada a saltarse la ley J (ajustada el 8-dic) | fracción | M7 | M6: mismo año | la serie observada |
| Apoyo a la democracia, percepción de corrupción, polarización y rechazo a los migrantes | fracción | M7 | M10: mismo año, en el cierre (paso 10) | la serie observada |
| Apoyo A_{k,d,t} y oposición O_{k,d,t} a cada una de las ocho agendas y a su contraagenda (M7.31); adherentes de movimientos (ajustada el 8-dic) | fracción | M7 | M5, M6, M8: mismo año | la serie observada o el nivel inicial |
| Curva de disposición a movilizarse W(·), entregada como función del empuje (corregida) | función | M7 | M5: mismo año | no se usa |
| Densidad organizativa (señal: la protesta y las alianzas responden a ella) (ajustada el 8-dic) | entidades por 100.000 | M7 | M5, M8: mismo año | la serie observada |
| Recursos de cooperación (plata) (nueva, 8-dic) | millones de USD | M7 | M5, M8: mismo año | la serie observada |
| Tamaño de la cascada S_{k,d,t} de cada agenda (F3, M7.29): fracción de las unidades del departamento que se movilizan (nueva, 8-dic) | fracción de las unidades | M7 | M5: mismo año; M10: mismo año, en el cierre (paso 10) | el punto fijo de campo medio de hoy (η = 0) |
| Razón de ramificación ν_{k,d,t} y exponente τ̂ de la cola de los tamaños simulados (reporte de la corrida) (nueva, 8-dic) | razón; adimensional | M7 | M10: mismo año, en el cierre (paso 10) | sin τ̂ |
| Resultados electorales: continuidad, curules por bloque, NEP y participación | 0 o 1; fracción | M5 | M7: año anterior; M8: mismo año; M10: mismo año, en el cierre (paso 10) | los resultados observados |
| Cuota de la coalición s, celda de favorabilidad F_g y gobernabilidad G_g (corregida; ajustada el 8-dic) | fracción; categoría | M5 | M8: mismo año; M10: mismo año, en el cierre (paso 10) | la coalición observada |
| Cuotas del gabinete Q (corregida) | fracción | M5 | M3: mismo año | el reparto observado en ministro-días |
| Reformas aprobadas: tipo, fecha de vigencia, fracción retenida y recaudo de la ley (ajustada el 8-dic) | lista | M5 | M2, M3, M11: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10); M1: año anterior | las reformas observadas |
| Reformas retiradas y hundidas | lista | M5 | M2: mismo año; M10: mismo año, en el cierre (paso 10) | las observadas |
| Acuerdos de gasto tras un paro | billones de pesos | M5 | M2: mismo año | los observados; en escenarios, exploración |
| Normas caídas en las cortes y su efecto diferido | lista | M5 | M2, M3, M11: mismo año; M1: año anterior | los fallos observados |
| Intensidad de la protesta I | luchas por año; índice I/e^μ | M5 | M2, M8: mismo año; M10: mismo año, en el cierre (paso 10); M1: año anterior | la serie del CINEP |
| Paro nacional | 0 o 1; días | M5 | M2, M6: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10) | los paros observados |
| Aprobación presidencial A | fracción; logit | M5 | M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10) | la serie de la EAD |
| Resultado de cada consulta, plebiscito o referendo sobre una agenda: Sí por departamento, participación y si valió (M5.17) (nueva, 8-dic) | fracción | M5 | M10: mismo año, en el cierre (paso 10) | sin consulta (ν = 0, μ = 1): Y = A/(A + O) |
| Tamaño de la ola de paro S^P_t (cascada de cola pesada sobre departamentos; exploración, sin cifra para decidir) (nueva, 8-dic) | fracción de la población | M5 | M10: mismo año, en el cierre (paso 10) | η_P = 0: la regla de hoy; el paro nacional sigue siendo m5.paro (M5.15) |
| Multiplicador de momios del voto por bloque y departamento | razón | M8 | M5: año anterior; M10: mismo año, en el cierre (paso 10) | 1 (μ = 0) |
| Alianzas electorales entre bancadas, movimientos e iglesias | partición | M8 | M5: año anterior | sin alianzas |
| Gabinete G*, apoyo L*, participaciones y cuotas de curules s^G y s^L | conjunto; fracción | M8 | M5: año anterior; M10: mismo año, en el cierre (paso 10) | la coalición observada |
| Multiplicador del control del territorio ln m^T (solo exploración) (corregida) | log de momios | M8 | M4: mismo año; M10: mismo año, en el cierre (paso 10) | 0: en lo publicado no se emite |
| Partición, aliados efectivos, semáforo, riesgo de ruptura, clase de cada par, motivos y diagnósticos | — | M8 | M10: mismo año, en el cierre (paso 10) | sin alianzas |
| Marca de arrastre Δp_{ij,r,t} (qué celdas del semáforo cambian de banda al prender el arrastre) y tamaños de ola S^ola_{r,t} con su τ̂ (diagnóstico, exploración) (nueva, 8-dic) | frecuencia; conteo; adimensional | M8 | M10: mismo año, en el cierre (paso 10) | w_Y = 0: la utilidad de hoy |
| Inversión pública efectiva I^ef, con su cota por la fuga | billones de pesos de 2015 | M3 | M2: mismo año | ejecución 1 y fuga 0 |
| Gasto ejecutado en caja, rezago (reservas y cuentas por pagar) y apropiación vigente por partida y nivel (corregida) | billones de pesos de 2015 | M3 | M2: mismo año; M10: mismo año, en el cierre (paso 10) | la ejecución observada |
| Obras inconclusas y saldo de reconstrucción | billones de pesos de 2015 | M3 | M2: mismo año; M10: mismo año, en el cierre (paso 10) | 0 |
| Presencia estatal efectiva, parte de capacidad propia s/100 (señal: el control del territorio responde a ella) (corregida; ajustada el 8-dic) | índice 0-1 | M3 | M4: mismo año | la capacidad y la inversión observadas |
| Inversión efectiva por habitante (plata: la parte en pesos de la presencia estatal) (nueva, 8-dic) | pesos de 2015 por habitante | M3 | M4: mismo año | la inversión observada |
| Transferencias por habitante (SGP y regalías) | pesos de 2015 por habitante | M3 | M4: mismo año | las observadas |
| Fuga armada contable (cota) | billones de pesos de 2015 | M3 | M4: mismo año | 0 |
| Fuga política contable hacia maquinarias (cota) (corregida) | % del PIB | M3 | M5: año anterior | 0 |
| Hallazgos y probabilidad de auditoría (señal: aprobación y cumplimiento responden a ellos) (corregida; ajustada el 8-dic) | fracción; billones de pesos de 2015 | M3 | M5: mismo año, en el cierre (paso 10); M6: mismo año | los hallazgos observados; fuga de base en su rango |
| Recursos discrecionales (adiciones por emergencia y regalías) y fuga de base (plata) (nueva, 8-dic) | billones de pesos de 2015; fracción | M3 | M6: mismo año | los observados; fuga de base en su rango |
| Bien público efectivo por habitante | pesos de 2015 por habitante | M3 | M6: año anterior | ejecución 1 y fuga 0 |
| Ejecución en caja por partida e_k y fuga (enganches execSpending y reach) | fracción | M3 | M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | e = 1 y fuga 0 |
| Pulso g de los programas que pagan en cuenta y hogares nuevos elegibles e^nue (corregida) | 0 o 1; fracción de hogares | M3 | M1: año anterior | 0 |
| Renta capturable local: SGP, SGR, regalías y recursos propios | billones de pesos de 2015 | M3 | M8: año anterior | la observada |
| Evasión del IVA y de la renta de sociedades | fracción del recaudo potencial | M6 | M2: mismo año | la historia observada |
| Informalidad laboral y necesidad (corregida) | fracción de los ocupados | M6 | M2, M11: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | la historia observada |
| Pago de la cartera declarada (ajustada el 8-dic) | fracción de los deudores | M6 | M2, M11: mismo año | 0,05 y 0,02 |
| Razón de momios del desvío Ω (solo en E1) | razón | M6 | M3: año anterior; M10: mismo año, en el cierre (paso 10) | 1 |
| Disposición a incumplir de los cultivadores de coca (exploración) (corregida) | fracción (M4 la pasa a su freno en logit) | M6 | M4: mismo año; M10: mismo año, en el cierre (paso 10) | inc = inc_0 (freno 0) |
| Legitimidad L (confianza institucional, índice de cinco ítems de LAPOP) (corregida) | fracción | M6 | M4, M8, M10, M11: año anterior | la historia observada |
| Confianza interpersonal T^p (corregida) | fracción (M2 la usa en %) | M6 | M2, M8: año anterior | la historia observada |
| Memoria de revelaciones R y revelaciones internas | revelaciones de exposición nacional | M6 | M3, M7: año anterior | 0 |
| Sanción desigual DS y capacidad judicial relativa κ^J (corregida) | índice; razón | M6 | M7, M8: año anterior | lo observado; κ^J = 1 |
| Costo de incumplir para chooseInformality | unidades de costo del zoom | M6 | M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | 0 |
| Tipos, reparto por motivo y normas de papel | fracción; puntos; lista | M6 | M10: mismo año, en el cierre (paso 10) | tipos apagados |
| Mapa de trampas de baja confianza (exploración): categoría por celda de la rejilla de los ejes sin medir, sin cifras (nueva, 8-dic) | categoría (sin trampa, trampa nacional, bolsillo regional, caída inducida por el azar del enlace, sin información) | M6 | M10: mismo año, en el cierre (paso 10) | sin mapa |
| Probabilidad de cada estado de control por unidad y tipo (ajustada el 8-dic) | fracción | M4 | M8: año anterior; M10: mismo año, en el cierre (paso 10) | la historia filtrada |
| Población bajo dominio armado por tipo | fracción | M4 | M6: año anterior | la historia filtrada |
| Dominio armado por grupo de municipios | fracción de municipios | M4 | M3: año anterior | la historia filtrada |
| Tasa de homicidios (corregida) | por 100.000 habitantes | M4 | M2: mismo año; M5, M10: mismo año, en el cierre (paso 10) | la serie observada |
| Violencia letal por responsable, por departamento | por 100.000 habitantes | M4 | M7: año anterior | la serie observada |
| Favorabilidad por actor (descriptiva) y neta de cada armado | desviaciones estándar; logit | M4 | M8: año anterior; M10: mismo año, en el cierre (paso 10) | los componentes observados |
| Coca: hectáreas, producción potencial y renta realizada | ha; t de cocaína; USD | M4 | M2: mismo año; M1, M8: año anterior | la serie observada |
| Renta del oro (corregida) | índice (exposición × precio) | M4 | M8: año anterior | la observada |
| Precios de la coca y cocaína al consumidor (escenarios) | USD por kg; % de cambio | M4 | M10: mismo año, en el cierre (paso 10) | los observados |
| Desplazamiento por municipio de origen | personas | M4 | M2, M3, M7: año anterior | la serie observada |
| Tierra abandonada acumulada | ha | M4 | M2: año anterior | la observada |
| Recaudo propio territorial | pesos | M4 | M3: año anterior | el observado |
| Presupuesto territorial bajo dominio armado, por tipo y grupo | pesos | M4 | M3: año anterior | la historia filtrada |
| Electores bajo dominio y en disputa, por tipo y departamento | electores; fracción del voto | M4 | M5, M8: año anterior | la historia filtrada |
| Seguridad, crimen y extorsión por región del zoom | índices; costo por unidad de producto | M4 | M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | κ_s = χ = 0 (el zoom queda idéntico) |
| Capacidad estatal en red de municipios (agencias) y su agregado nacional (pendiente) | agencias; desviaciones estándar del WGI con el puente de M0 | M4 | M2: mismo año | φ = 0 (sin red) |
| Tamaño de las olas de violencia S_t y de cada ola (solo en el modo de olas; exploración, sin cifra para decidir) (nueva, 8-dic) | unidades (municipios) | M4 | M10: mismo año, en el cierre (paso 10) | sin olas (ι_olas = 0): el campo medio de hoy |
| Índice público de favorabilidad armada por municipio y año, con intervalo de 90 %, probabilidad de cada una de las cinco clases y calidad (alta, media o baja) (nueva, 8-dic) | desviaciones estándar; probabilidad; categoría | M4 | M10: mismo año, en el cierre (paso 10) | el índice descriptivo con pesos iguales (M4.2) |
| Tasa de política del Banco de la República i^pol, tasa de referencia (DTF y luego IBR), tasas de captación y de colocación por tipo y agregadas, y prima de los TES (nueva, 8-dic) | % anual | M11 | M2: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M1: año anterior; M10: mismo año, en el cierre (paso 10) | la serie observada (M1 transmite la observada); con M11 apagado, M2 conserva la r^dom fija |
| Valor del UPAC y de la UVR U_t y corrección monetaria cm_t (nueva, 8-dic) | índice; fracción | M11 | M10: mismo año, en el cierre (paso 10) | la regla observada (UPAC con la DTF desde 1994; UVR con el IPC desde la Ley 546 de 1999) |
| Cuña regulatoria de la represión financiera ρ^rep (encaje, inversiones forzosas e impuesto a las transacciones llevados a margen) (nueva, 8-dic) | fracción | M11 | M10: mismo año, en el cierre (paso 10) | las reglas observadas |
| Cartera sobre el PIB por tipo de entidad y total; brecha de crédito a las empresas y de consumo (flujos como fracción del PIB frente a la corrida de referencia) (nueva, 8-dic) | fracción del PIB | M11 | M2: mismo año; M10: mismo año, en el cierre (paso 10) | la serie observada; brecha 0 (ν_L = ν_c = 0) |
| Mora por tipo y total (reportada y contable) y agravio de los deudores G^deb (alza de la mora de hogares) (nueva, 8-dic) | fracción | M11 | M5: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10) | la serie observada |
| Capitalización por tipo de entidad, faltante de capital y número de entidades (nueva, 8-dic) | fracción; billones de pesos de 2015; entidades | M11 | M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10) | la serie observada |
| Precio real de la vivienda (IPVU), razón préstamo-valor LTV y crédito hipotecario nuevo N (nueva, 8-dic) | índice; fracción; billones de pesos de 2015 | M11 | M2: mismo año; M10: mismo año, en el cierre (paso 10) | la serie observada |
| Endeudamiento externo privado e^ext (nueva, 8-dic) | fracción del PIB | M11 | M10: mismo año, en el cierre (paso 10) | la serie observada |
| Desembolsos de rescate 𝒟, recuperaciones ℛ y costo neto C^net de los rescates de FOGAFIN, con su reparto (banca pública, privada, cooperativas, deudores hipotecarios y otras operaciones) (nueva, 8-dic) | billones de pesos de 2015 | M11 | M2: mismo año; M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10) | la serie observada de FOGAFIN; 0 sin crisis |
| Indicador de crisis bancaria 𝓑 (nueva, 8-dic) | 0 o 1 | M11 | M1: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10) | el observado |
| Banca para el zoom: tenencia de TES por la banca H^T, capitalización del sistema κ^sys, margen de intermediación s^sys y apoyos de liquidez (nueva, 8-dic) | % del PIB; fracción; puntos | M11 | M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | la serie observada; sin M11, M9 queda «sin sector financiero» |
| Bancarización a_t y bancarización de los migrantes a^V_t (nueva, 8-dic) | fracción de los adultos | M11 | M10: mismo año, en el cierre (paso 10); M6: año anterior | la serie observada |
| PIB real, PIB por habitante y crecimiento | billones de pesos constantes de 2015; % | M2 | M1, M5, M11: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10) | la serie observada (con la cuña) |
| Crecimiento de tendencia del PIB y de la fuerza laboral, para el zoom | por trimestre | M2 | M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | los de config.js |
| Valor agregado nacional y por sector | billones de pesos constantes | M2 | M4, M8: año anterior | la serie observada |
| Ingreso por habitante, nacional y por departamento (ajustada el 8-dic) | pesos constantes | M2 | M6, M7, M1, M11: año anterior | la serie observada |
| Desempleo y participación laboral | % de la fuerza laboral; fracción | M2 | M5: mismo año, en el cierre (paso 10); M5, M6, M7, M11: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | la serie observada |
| Inflación, su meta, la inflación esperada y el salario real (corregida) | % anual; índice | M2 | M5: mismo año, en el cierre (paso 10); M5, M6, M11: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | la serie observada |
| Pobreza, Gini e ingreso de los 20 grupos | %; índice 0-1; pesos constantes | M2 | M5, M6: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10) | las series oficiales con sus cortes |
| Ocupados con ingreso menor que el mínimo y carga legal (pendiente) | fracción | M2 | M6: año anterior | la observada |
| Recaudo por impuesto y total; impuestos por grupo | % del PIB | M2 | M6: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | la serie observada |
| Balance global y primario, intereses, ajuste flujo-saldo y umbral de la regla | % del PIB | M2 | M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10) | la serie observada |
| Deuda bruta y neta, su composición, la tasa efectiva y la tasa interna (TES) (corregida) | % del PIB; % anual | M2 | M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10); M11: año anterior | la serie observada |
| Rigidez y gasto rígido por componente, con su piso legal | fracción; % del PIB | M2 | M3: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | la observada |
| Presupuesto aprobado para el año siguiente (envolvente y componentes rígidos), monto de reconstrucción, PIB nominal y deflactor (corregida) | billones de pesos; índice | M2 | M3: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | el aprobado observado |
| Cláusula de escape activada y gasto de emergencia con fecha (corregida) | 0 o 1; % del PIB | M2 | M1: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom) | la observada |
| Tipo de cambio real y nominal (TRM) (corregida) | índice; pesos por dólar | M2 | M1, M3: año anterior; M9: mismo año, en el paso 11 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 10) | la serie observada |
| Ingreso nacional disponible y ganancia de intercambio | billones de pesos constantes | M2 | M10: mismo año, en el cierre (paso 10) | la serie observada |
| Participaciones sectoriales del valor agregado | fracción | M2 | M10: mismo año, en el cierre (paso 10) | la serie observada |
| Estado del año (para las escalas de M8) | — | M2 | M8: año anterior | la historia |
| Empleo expuesto a la IA generativa A^IA_t, desempleo atribuible a la IA por grupo λ^IA_{g,t} (M2.27) y empleos desplazados N^IA_t = ε^exp·F^IA_t (nueva, 8-dic) | fracción de los ocupados; puntos; personas | M2 | M10: mismo año, en el cierre (paso 10) | 0 (F^IA = 0 o σ_IA = 0) |
| Brecha del producto ŷ (la tendencia ḡ viaja con el PIB, m2.pib) (nueva, 8-dic) | % | M2 | M11: año anterior | la serie observada |
| Monetización del déficit m (parte de la expansión de la base que financia al Gobierno) (nueva, 8-dic) | % del PIB | M2 | M11: año anterior | la serie observada |
| Diferencias pareadas del zoom: default a 40 trimestres, trimestre del primer default (M9.38; lectura principal desde 2026), deuda, déficit, spread, nota, colchón, cola, deriva con su límite superior de 95 % (compuerta 4), estallido (diagnóstico), bitácora y PIB constante (ajustada el 8-dic) | puntos de probabilidad; trimestres; fracción del PIB; pb | M9 | M10: mismo año, en el paso 11 (solo cuando se pide el zoom) | la huella de tools/regresion.js |
| Línea de referencia de la regla fiscal: las mismas diferencias pareadas (M9.37 y M9.38) con la regla vigente prendida (M9.23), al lado de la lectura principal; nunca la reemplaza (nueva, 8-dic) | puntos de probabilidad; trimestres | M9 | M10: mismo año, en el paso 11 (solo cuando se pide el zoom) | la huella de tools/regresion.js |
| Pesos ω_e de A1 por enlace y año de la corrida del zoom, para reproducir el pareo (diagnóstico) (nueva, 8-dic) | adimensional | M9 | M10: mismo año, en el paso 11 (solo cuando se pide el zoom) | ω ≡ 1 |
| Efectos con su rango, anchos «sin dato», peldaños, procedencia y etiquetas de los contrafactuales | la de cada canal | M0 | M1, M2, M3, M4, M5, M6, M7, M8, M9, M10, M11: fuera del paso | 0 si es aditivo; 1 si es multiplicativo |
| Series observadas con cortes y error de medida | la de cada serie | M0 | M1, M10: fuera del paso | la serie observada |
| Patrones con métrica, tolerancia, nulos y huella | — | M0 | M10: fuera del paso | — |
| Hechos de alianza (80) | registros | M0 | M8: fuera del paso | — |
| Parámetros de A1 y de F1 a F3 por clase de enlace o de conducta (σ, φ, π, ρ_c, α, δ, η, τ), con su peldaño y su estado (estimado con su intervalo, intervalo sin evidencia o exploración), y los episodios y tamaños de cascada observados que los respaldan (nueva, 8-dic) | los de cada parámetro | M0 | M10, M1, M2, M4, M5, M6, M7, M8, M9, M11: fuera del paso | σ = 0, π = 0, α = ∞, δ = 0 y η = 0: el acople y las ecuaciones de hoy |
| Estructura territorial y distancias: árbol municipio ⊂ subregión ⊂ departamento ⊂ nación, centroides, distancias geográficas, de red y sociales (D_ℓ, d_ij, d_0) (nueva, 8-dic) | km o saltos; niveles | M0 | M1, M4, M5, M6, M7, M8, M10: fuera del paso | el observado (DANE, IGAC y Marco Geoestadístico Nacional, por cargar); con α = ∞ solo cuentan los vecinos de hoy |
| Contrato, modo de cada motor, celda de escenario, semillas, palancas, interruptores, pedidos del zoom y tablas fijas (pesos departamento → subregión) | — | M10 | M1, M2, M3, M4, M5, M6, M7, M8, M9, M11: fuera del paso | un solo juego de parámetros, modo neutro |
| Peso aleatorio ω_{e,t} de cada enlace de conducta (A1), con su factor común por motor emisor, sorteado con semillas pareadas antes de correr para todos los años (nueva, 8-dic) | adimensional (media 1) | M10 | M1, M2, M3, M4, M5, M6, M7, M8, M9, M11: fuera del paso | ω ≡ 1 (σ = 0 y π = 0), sin consumir sorteos |
| Cuña de cada serie en su escala, con la serie modelada sin cuña | la de cada serie | dueño de cada serie | M10: fuera del paso | la cuña año a año |
| Qué serie, periodo y canal usó cada coeficiente estimado | registros | cada motor (M2 a M8, M10 y M11) | M0: fuera del paso | — |
| Bitácora causal y tres partes de cada cifra | — | cada motor (M1 a M9 y M11) | M10: mismo año, en el cierre (paso 10) | — |

### 5.6 Las aristas: contables y de conducta (8-dic)

Las 106 aristas del contrato (las 92 del 5-dic y 14 que trae M11, que van numeradas desde la 92) se clasificaron con el criterio de M10 (sección H): **cuadre frente a reacción**. Si el receptor *suma* la variable en una identidad que comparte con el emisor (plata, presupuesto, población, composición) o la recibe como dato, regla o configuración, el enlace es **contable** y el peso aleatorio vale 1 siempre: la plata debe cuadrar. Si el receptor *reacciona* a la variable como señal, es de **conducta** y lleva A1. Una arista es de conducta si alguna de sus variables lo es; entonces solo esas llevan A1 y las demás pasan con σ = 0.

- **Resultado:** 45 aristas de conducta y 61 contables; de los 401 pares (arista, variable), 82 llevan A1. Los 45 de conducta salen de: M7 7, M5 5, M8 2, M3 5, M6 8, M4 8, M2 8, M11 2. De las 92 del 5-dic, 40 son de conducta y 52 contables (M10); las 14 de M11 suman 5 de conducta (M2 → M11, dos de M6 → M11, M11 → M2 y M11 → M5) y 9 contables.
- **Las 11 flechas de M1** (precios, tasas, clima, pandemia, migración, ayuda, certificación, tecnología, reglas, calendario y eventos) quedan con σ = 0 mientras Edwin no responda la pregunta 18 de la sección 9: son datos externos y la variación de su efecto entre episodios ya está en el ancho del banco, y un efecto lleva una sola incertidumbre.
- **Hacia el zoom (M9): regla escrita de la integración.** M10 dejó todas las flechas hacia M9 con σ = 0 (el zoom de Steven no cambia y su azar son las semillas pareadas); el documento de M9 siguió el encargo y aplicó A1 a ocho enlaces de conducta. Se resuelve así: σ = 0 hacia M9 en todas las respuestas y en la compuerta 4, y A1 corre hacia el zoom solo en el mapa de exploración, en los enlaces de `zoom_exploracion` de `datos/acople_aleatorio.json`. Es la regla de M10 para todo el modelo (σ en 0 en las respuestas y el intervalo solo en el mapa hasta que haya diez episodios por clase). En neutro las dos lecturas coinciden. Falta el sí de Steven para llamar A1 desde el corredor.
- **Entradas mixtas partidas:** presencia estatal, hallazgos y organizaciones (señal con A1; plata con σ = 0).
- **Correcciones de los motores receptores aplicadas:** M4 no usa la capacidad de los medios; la parte en pesos de la presencia estatal es plata; M5 usa el PIB solo como denominador y no lee el Gini; M6 suma los ocupados bajo el mínimo en una identidad y lee el recaudo como carga legal por el ingreso (plata).
- **Diferencias con los motores que no se aplicaron** (para decidir con M10): M2 clasifica como conducta la efectividad de la inversión pública (e16) y las relaciones e01 a e15 que vienen de M1; M1 sugiere como conducta tres enlaces que M10 clasifica como regla, población y plata. Están en «diferencias_con_los_motores» del archivo.

## 6. Un estudio, un rol

La regla 6 de la arquitectura: cada estudio tiene un solo rol en todo el sistema (ancla, patrón de calibración o patrón reservado). Se revisaron todas las citas de los doce motores contra el catálogo (936 fuentes; 872 el 5-dic): 414 usos de 132 estudios y documentos (384 usos de 117 el 5-dic). Las verificaciones de cada motor ya habían quitado la mayoría de los dobles roles; quedan estos:

| Estudio | Roles que tenía | Cómo queda | Estado |
|---|---|---|---|
| Lombardo y otros (2021), `lombardo-2021-cedlas-290-exodo-distribucion` | Patrón reservado propuesto en M2 (pobreza y Gini por punto de inmigrantes) y ancla en la matriz de choques (migratorio.economia), copiada como ancla en M10; M6 toma del mismo informe un dato descriptivo (0,638 de los inscritos en el RAMV con PEP en 2018). | Queda como patrón reservado. El ancla del canal migratorio es Peñaloza-Pacheco (2022), que mide salarios y empleo, lo que mueve el modelo; la pobreza y el Gini de Lombardo prueban si los 20 grupos de M2 lo propagan bien. Corregido en M10; falta la matriz de choques. El dato de M6 se registra partido por variable o se cita de su fuente primaria. Aviso de M0: los dos estudios comparten autor y datos (GEIH 2013-2019), así que esa prueba no es independiente y vale como chequeo de coherencia hasta tener otra estimación. | corregido en M10; pendiente en la matriz |
| Gewehr, Ruffoni y Carvalho (2019), `gewehr-2019-bass-tic` | Ancla en M7 (previos de las tecnologías nuevas) y en M10 (adopción de referencia de Brasil), y par de validación de la regla de anchos de M0 (V3). | Queda como ancla (el uso mejor identificado: son los únicos p y q medidos fuera de Colombia). V3 de M0 se queda sin pares hasta encontrar otro estudio que no fije nada. Corregido en M0. | corregido |
| Drazen y Eslava (2005), patrón reservado 14 | Patrón reservado en M3 y justificación del ancho previo de ν en M3 («algo más del triple de su +15 %»). | Queda como patrón reservado; el previo de ν pasa a previo de diseño y ya no lo cita (si se quiere otro ancho, sale de la regla M0.6). Corregido en M3. | corregido |
| Kugler y Kugler (2009), `kugler-kugler-2009-payroll-taxes` | Ancla en M6 (respuesta de la nómina) y del ancho del costo de M6 en el zoom (M9); M0 lo describía como «objetivo de θ» del zoom, que sería calibrar. | Queda como ancla: M9 no recalibra θ (el desajuste del zoom se publica como error de estructura). Corregido el texto de M0. | corregido |
| Acemoglu, Robinson y Santos (2013) | En los motores, solo patrón de calibración 25 (M8; M4 usa los votos coaccionables como exposición). El catálogo le da cuatro usos y FUENTES-MOTOR le da roles de parámetro y validación en M0, M4 y M8. | Solo patrón de calibración 25. El 10-dic se corrigieron el catálogo (sus usos quedan en «calibración»), FUENTES-MOTOR y el diagrama de la página (en las columnas de M0, M4, M5 y M8 figura como patrón de calibración 25). | corregido |
| Olken (2007), `olken-2007-monitoring-corruption` | Patrón reservado de E2 en M3; el catálogo y FUENTES-MOTOR lo llaman ancla de M6, que no lo usa. | Solo patrón reservado (M3). El catálogo (usos: «validación») y FUENTES-MOTOR, corregidos el 10-dic. | corregido |
| Estudios de la rebaja de 2012 (Kugler, Kugler y Herrera-Prada 2017; Fernández y Villar 2017; Bernal y otros 2017; Morales y Medina 2016) | Patrón reservado 11 en M6, M9 y M10; el catálogo les da usos de parámetro, calibración y validación. | Solo «reservado 11» en procedencia.json. El catálogo (usos: «validación») y FUENTES-MOTOR, corregidos el 10-dic. | corregido |
| Mejía, Prem y Vargas (2023), patrón reservado 23 | El mismo rol con dos ids: el artículo en M4 (`prem-vargas-mejia-2023-anuncio-coca`) y el paquete de réplica en M6 (`f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica`). | Unidos en el catálogo el 10-dic (M0.11, paquete y artículo): queda `f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica` con el artículo en `ids_unidos`, y las citas de M4 y M6 usan ese id, así que procedencia.json lo registra como un solo estudio reservado. El mismo día se unieron los otros dos estudios con dos ids: Caruso y otros (2021) y Van den Bulte y Stremersch (2004). | corregido |
| Ch, Shapiro, Steele y Vargas (2018) y los estudios de los patrones 11, 18 y 24 | Patrones (26 reservado; 11 y 24 reservados; 18 de calibración), pero el diagrama los muestra en la columna de M0 con uso «parámetro» o «calibración». | Corregido el 10-dic en el diagrama de la página y en la tabla de M0 de FUENTES-MOTOR: M0 los guarda, no los usa, y cada uno figura con su patrón (26, 23, 24 y 11 reservados; 18 como prueba de signo de β_c y β_p; Olken, reservado de M3). | corregido |
| FOGAFIN y Universidad Externado (2009), `fogafin-2009-crisis-financiera-noventa` | Ancla de ϱ^rec (73,7 % recuperado de lo desembolsado) y ϱ^max (cota inferior de 0,5 por los seis bancos con más de 50 % de depósitos perdidos, nota 231) y, a la vez, patrón reservado 33 (costo fiscal bruto 15,4 %, recuperado 11,3 % y neto 4,1 % del PIB de 1999, cuadros 17 y 18) en M11. | Resuelto en la revisión del 9-dic por partición por variable: la razón recuperado/desembolsado (cuadros 17 y 18) es el ancla de ϱ^rec; el nivel bruto comprometido (15,4 % del PIB de 1999) es el patrón reservado 33. El neto (4,1 %) sale de la validación, porque es el bruto por (1 − ϱ^rec). Cifras verificadas en el original. | corregido |

**No son dobles roles** los datos que una especificación parte por periodo o por variable, siempre que `datos/procedencia.json` lo registre así:

- **EAD de aprobación (`ead-aprobacion-presidencial-colombia-1994-2018`):** M5 calibra con 1993T4-2014T4 y valida con 2015T1-2021T4.
- **CINEP (`cinep-bdls-luchas-sociales`, `diaz-pabon-protesta-conflicto-replicacion`):** M5 estima y calibra con 1975-2014; M7 calibra con los tableros hasta 2006-2010 y valida con 2011-2019; M6 ya no lo usa para ρ_R.
- **LAPOP y Latinobarómetro:** M6 y M7 calibran hasta 2012-2014 y validan después; los pares que fijan un ancho (2018 → 2020 del apoyo a la democracia; confianza en el presidente 2008-2014) salen de la validación.
- **Encuesta de Cultura Política del DANE:** M6 calibra con ella el choque conjunto de 2019-2021 (y quita esos años de su validación); M7 la usa solo para validar otras variables (percepción de corrupción y afiliación).
- **Evasión de la DIAN vía CARF (`h1-carf-documento-tecnico-recaudo-por-gestion-2022`):** M6 calibra con 2005-2012 y valida con 2015-2019.
- **EMBIG diario (`h7-bcrp-embig-colombia-diario-pd04715xd`):** M9 calibra con 1998-2014 y valida con 2015-2026.
- **Calificaciones (`f02-irc-calificacion-credito-historica-1993-2026`):** M9 usa los regímenes de 1998-2014 (pérdida de 1999 y recuperación de 2011) para calibrar el spread; por eso el patrón reservado 6 solo puede validar con la pérdida de 2021 y la rebaja de 2026.
- **WhoGov 4.0:** M5 calibra las cuotas con datos hasta 2014 y M8 valida las entradas y salidas de partidos con 2013-2025: se solapan 2013 y 2014. Propuesta: M8 valida desde 2015.
- **UCDP no estatal (`h6-ucdp-nonstate-conflict-261`):** M4 lo usa para el previo de diseño del reemplazo entre armados y M8 para validar que los rivales no salgan aliados: variables distintas.
- **ERN (2004):** Ancla de daños y reconstrucción (M1, M2) y conteo de desastres de 1970-2005; la prueba de M1 usa 2006-2025 con otras fuentes.
- **SECOP II, Fiscalía, auditorías territoriales y proyectos del SGR:** M3 los parte por variable: lo que fija una cota frente a lo que se prueba.
- **Fedesarrollo y CINEP (costo de los paros de 2021 y 2013):** Ancla del costo de los paros en M2 y en el zoom (M9 despeja su tamaño con la misma cifra): el mismo rol en los dos.
- **Cobertura celular y violencia (Q14): `mintic-cobertura-movil-centro-poblado-2015-2023`, `mindefensa-policia-homicidio-municipal` y la tabla sysu-pezb del CNMH (`cnmh-sievcac-datos-gov-co-api`):** M4 estima el canal de la cobertura con 2015-2020 y lo valida con 2021-2024, sellado con huella y abierto por un tercero (D9). Esas series quedan «vistas» para las demás pruebas de M4 en 2015-2020; solo 2021-2024 sigue ciega.
- **Tablas del CNMH (`cnmh-sievcac-datos-gov-co-api`): 39qq-a72j, sysu-pezb y d78j-f66e:** Se registran por id: 39qq-a72j (acciones bélicas) estima la cadena de M4; sysu-pezb y d78j-f66e (asesinatos selectivos y masacres) son prueba y contraste de las olas (F3).
- **HRDAG (`hrdag-jep-cev-subregistro-1985-2018`):** M4 calibra ψ_V con el subregistro nacional (patrón 15); el contraste de las olas de F3 usaría el HRDAG por municipio, que no se bajó: otra variable y otra escala.
- **CINEP (`cinep-bdls-luchas-sociales`) y ACLED:** M5 estima y calibra con 1975-2014; el CINEP de 2015-2019 valida la memoria larga (δ_I) y la cascada de M5.16, y ACLED (desde 2018) valida por departamento 2019 y 2021 cuando llegue.
- **Costo de las crisis de 1982-1986 (patrón 34 de M11):** Honohan y Klingebiel (2000) y Laeven y Valencia (2008 y 2018) coinciden en 5,0 % del PIB (corregido el 9-dic: el 13,2 % era otra fila del cuadro); el criterio es la banda de ×0,5 a ×2 de esa cifra; solo valida.

**Los treinta y nueve patrones** (los treinta de la arquitectura y los nueve de M11, del 31 al 39; el 12 ya no calibra y el 21 no cuenta), con su rol y los motores que los usan:

| # | Patrón | Uso | Fuente | Motores |
|---|---|---|---|---|
| 1 | PIB por habitante por década | calibración | WDI (`wdi-colombia-api`) | M2 |
| 2 | Caídas del PIB por habitante (1982-83, 1999, 2020) | calibración | WDI | M2 |
| 3 | PTF casi plana | calibración | PWT 11.0 (`pwt-11-0`) | M2 |
| 4 | Cambio estructural (agro y ciudad) | calibración | WDI y GGDC | M2 |
| 5 | Deuda del GNC | calibración | MinHacienda y Banco de la República | M2 |
| 6 | Ningún default; pérdida del grado de inversión en 2021 | reservado (solo 2021 y 2026 (1999 y 2011 entran a la calibración de M9)) | Calificadoras | M2 |
| 7 | Inflación | calibración | Banco de la República y DANE | M2 |
| 8 | Rigidez, recaudo y evasión | calibración | Banco de la República, MFMP, DIAN y CARF | M2, M6 |
| 9 | Desempleo e informalidad | calibración | DANE | M2, M6 |
| 10 | Gini y pobreza | calibración | Banco Mundial y DANE | M2 |
| 11 | Rebaja de parafiscales de 2012 | reservado | Kugler, Kugler y Herrera-Prada 2017; Fernández y Villar 2017; demás estudios de la reforma | M6, M9, M10 |
| 12 | Ejecución y pérdidas | ya no calibra (sus partes quedan como chequeos sin peso) | Ficha 2010, BID 2018, Contraloría | M3 |
| 13 | Indicadores del PND y de los ODS con PPI | reservado | DNP (Sinergia) | M3 |
| 14 | Ciclo político del gasto municipal | reservado | Drazen y Eslava 2005 | M3 |
| 15 | Homicidios | calibración | Banco Mundial y UNODC; HRDAG | M4 |
| 16 | Expansión armada | calibración | CNMH y paquetes de replicación | M4 |
| 17 | Persistencia y contagio de la actividad armada | reservado | Sánchez y Chacón 2005 | M4 |
| 18 | Café y petróleo frente a la violencia | calibración | Dube y Vargas 2013 | M4 |
| 19 | Coca | calibración | SIMCI y UNODC | M4 |
| 20 | Desplazamiento | calibración | RUV y CNMH | M4 |
| 21 | Violencia selectiva donde el dominio es incompleto | no cuenta | Kalyvas 2006 | M4 |
| 22 | Asesinatos de líderes tras el cese al fuego de 2014 | reservado | Prem, Rivera, Romero y Vargas 2022 | M4 |
| 23 | El anuncio de 2014 y la coca | reservado | Mejía, Prem y Vargas 2023 | M4, M6 |
| 24 | Ayuda militar de EE. UU. y ataques paramilitares | reservado | Dube y Naidu 2015 | M4 |
| 25 | Parapolítica y voto | calibración | Acemoglu, Robinson y Santos 2013 | M8 |
| 26 | Predial y formalización según el armado | reservado | Ch, Shapiro, Steele y Vargas 2018 | M4, M6 |
| 27 | Catálogo de alianzas y rupturas | C hasta 2012; R después | datos/alianzas_documentadas.json | M8 |
| 28 | Victorias estrechas de una fuerza antes excluida | reservado | Fergusson, Querubín, Ruiz y Vargas 2021 | M4 |
| 29 | Aprobación, paros y confianza | calibración | EAD e Invamer; CINEP; LAPOP; Latinobarómetro | M5, M6 |
| 30 | Plebiscito de 2016 | reservado | Registraduría | M5, M7 |
| 31 | Precio real de la vivienda en tres fases (−12,6 % 1989-1992, +16,6 % 1992-1995, −23,4 % 1995-2000, +1,3 % 2000-2004; Cali, Medellín y Bogotá) | calibración | Banco de la República, IPVU (`escobar-et-al-2006-ipvu`) | M11 |
| 32 | Mora hipotecaria y del sistema en 1997-1999 (CAV 8,7 %, 13,3 % y 22,1 %; sistema 7,1 %, 10,7 % y 13,8 %) y solvencia | calibración (se espera que falle) | Uribe y Vargas (2002) (`uribe-vargas-2002-reforma-crisis-consolidacion`) | M11 |
| 33 | Costo fiscal de 1998-2008 (bruto 15,4 % del PIB de 1999, recuperado 11,3 % y neto 4,1 %, con su reparto) | reservado | FOGAFIN (2009), cuadros 17 y 18 (`fogafin-2009-crisis-financiera-noventa`); partido por variable con el ancla de ϱ^rec: la razón recuperado/desembolsado es el ancla y el costo bruto es el patrón (procedencia.json, P18) | M11 |
| 34 | Costo de la crisis de 1982-1986 (5,0 % del PIB en las tres medidas) | reservado | Honohan y Klingebiel (2000); Laeven y Valencia (2008 y 2018) | M11 |
| 35 | Resistencia de 2008-2009 (prueba negativa: no debe haber crisis) | reservado | Banco de la República, Reporte de Estabilidad Financiera de marzo de 2010 (`banrep-ref-2010-03`) | M11 |
| 36 | Bancarización 2010-2023 (62 % a 94,6 %) | reservado | Banca de las Oportunidades y Superfinanciera | M11 |
| 37 | Crédito sobre el PIB 2004-2026 (signo y momento de las caídas y recuperaciones) | reservado | Superfinanciera y Banco de la República | M11 |
| 38 | Mora de consumo y total 2022-2024 | reservado | Superfinanciera; La República (fuente secundaria) | M11 |
| 39 | Pandemia: alivios y mora 2020-2022 | reservado | Superfinanciera (programa de apoyo a deudores) | M11 |

Patrones reservados que proponen las especificaciones y debe decidir el arquitecto: Migración y distribución (Lombardo y otros 2021) (M2); Dividendo de paz y brecha con los pares (T08) (M2); Reformas de 1998-2014 (Congreso Visible y la Cámara) (M5); Separación de Q2a frente al FAVAR de Echavarría y otros (2012) (M10); Prueba de Δ de la reforma del SGR de 2012 (Bonet, Pérez y Marín 2019) (M3); Mejía y Restrepo (2013), «Bushes and Bullets» (M4).

**Por corregir en el registro (5-dic y 8-dic):** datos/procedencia.json no existe: la prueba automática de un estudio, un rol no puede correr. Este archivo trae la lista de roles para crearlo. Catálogo: Acemoglu, Robinson y Santos (2013) solo patrón 25; Olken (2007) solo reservado de M3; los estudios de la rebaja de 2012 solo reservado 11; unir los ids duplicados. Matriz de choques: Lombardo y otros (2021) como patrón reservado propuesto, no ancla. FUENTES-MOTOR y diagrama: quitar los usos de «parámetro» y «calibración» de los estudios que son patrones (11, 18, 24, 25, 26).

**Por corregir desde el 8-dic:** 8-dic. Tablas del CNMH por id (39qq-a72j, sysu-pezb y d78j-f66e) y la serie partida de la cobertura celular (2015-2020 calibra, 2021-2024 valida): deben registrarse en datos/procedencia.json con su partición. 8-dic. FOGAFIN (2009) con dos roles en M11 (ancla de ϱ^rec y patrón reservado 33): decidir en M11 (ver «dobles_roles»). 8-dic. Los cuatro eventos que propone M11 (eco-crisis-bancaria-1982-1986, eco-crisis-bancaria-1998-2000, ide-deudores-upac-c700-1999 y ter-basilea-adopcion-1990) no están en datos/choques_historicos.json: M1 debe registrarlos. 8-dic. M11 no ha pasado la verificación de tres lentes (matemática, evidencia, choques y acople); la compuerta queda pendiente al integrarlo.

## 7. Libres frente a patrones

La regla de la sección 4.5 de la arquitectura: a lo sumo un parámetro libre por cada tres criterios independientes de calibración que lo mueven (dos criterios de la misma serie en años vecinos cuentan como uno, y no cuentan los que un modelo nulo pasa); al menos un tercio de los patrones nunca calibra; y si más de un tercio de los libres de un motor no se identifica, vuelven a su valor de la literatura o a neutro. El conteo de criterios de esta tabla es a mano: `patrones.json` todavía no existe y el cribado de Morris no se ha corrido.

| Motor | Tope de la arquitectura | Libres declarados | Patrones de calibración | Reservados | Criterios independientes | Libres que admite la regla | Nota |
|---|---|---|---|---|---|---|---|
| M0 | 0 | 0 | — | — | — | 0 | No simula: sus reglas se prueban con V1 a V6 (procedencia, cobertura de los anchos, auditoría). |
| M1 | 0 | 0 | — | — | — | 0 | Todo es estimado con su propia muestra (AR(1), Markov, Poisson, Bass) y se prueba fuera de muestra (estimar hasta 2005, probar 2006-2025). |
| M2 | 8 | 7: κ_u, ν_u, σ, ε_A, ε_S, ρ_π, σ_w | 1, 2, 3, 4, 5, 7, 8, 9, 10 | 6 | unos 19 en 1970-2005 antes de la prueba contra el nulo: 3 del patrón 1, 2 del 2, 2 del 3, 3 del 4, 2 del 5, 2 del 7, 1 del 8, 2 del 9 y 2 del 10 | 3 | Por grupo: σ, ε_A y ε_S tienen 3 criterios (patrón 4), así que admiten 1; κ_u y ν_u tienen 2 del patrón 9 más 2 de las caídas del patrón 2, así que admiten 1; ρ_π tiene 2 y el cambio de ancla la cumple por construcción, así que no admite ninguno; σ_w tiene 3 (Gini de 1980 y 1999 y la pobreza de 2002-2005), así que admite 1. Propuesta: κ_u, ν_u y ρ_π pasan a «estimado» (ya tienen su MCO en 1970-2005 y se juzgan en la bóveda), y del trío del cambio estructural queda uno libre; lo confirma el cribado de Morris al sellar patrones.json. |
| M3 | 3 | 0 | — | 13, 14 | — | 0 | El patrón 12 ya no calibra: mezcla definiciones distintas, contiene la fuga y su inventario de obras es posterior al corte; sus partes quedan como chequeos de coherencia sin peso. θ_cap, ψ y ν se estiman con su muestra y se juzgan fuera de muestra. |
| M4 | 5 | 3: ψ_V, ψ_D, φ_q | 15, 16, 18, 19, 20 | 17, 22, 23, 24, 26, 28 | patrón 18: un estudio con dos criterios (café y petróleo) más dos episodios que se agregan (ruptura del pacto cafetero de 1989 y bonanza de 2010-2012); patrón 15: total y dos picos de HRDAG; patrón 20: año, lugar y nivel del pico; patrón 19: año y nivel del pico y mínimo de 2012 | 3 | 10-dic: recuento hecho al sellar. El café y el petróleo tienen a lo sumo dos criterios independientes cada uno (1994-2005 y 2006-2012; el pacto cafetero de 1989 salió por D6), así que β_c y β_p pasan a rango de sensibilidad y el patrón 18 queda como su prueba de signo. Los tres libres que quedan tienen tres criterios cada uno (patrones 15, 20 y 19); φ_q necesita la serie anual del gasto antidrogas, que hoy es huérfana. Antes: Cumple si el patrón 18 llega a seis criterios independientes; si no, β_p pasa a rango de sensibilidad (lo dice M4). φ_q necesita la serie anual del gasto antidrogas, que hoy es huérfana. 8-dic (D6): las ventanas de los patrones 15, 16, 17, 18, 24 y 26 empiezan en 1993; el conteo de criterios de β_p (y quizá β_c) se rehace al sellar y puede bajar los libres de M4 de 5 a 3 o 4 (a rango de sensibilidad). Ningún parámetro nuevo (α, d_0, D_1, r, b, σ_e, φ_e, π_e, ρ_c, κ_w, S) es libre; β_cob es un intervalo medido (peldaño 2, identificación débil), no un libre. |
| M5 | 2 | 2: b, z* | 29 | 30 | b: la regresión de las luchas sobre el agravio (1976-2014); z*: la frecuencia de 2 paros en 45 años y ninguna falsa alarma | 1 | b se ajusta con una regresión en su propia muestra: es un «estimado» y se juzga en 2015-2026. z* tiene 2 o 3 criterios: queda como único libre. 8-dic: siguen siendo dos libres (b y z*); δ_I, α_P, η_P, λ_P, μ_k, ν_k y los de A1 son rangos de sensibilidad o sin evidencia; la cota de b pasa a bΨ_T ≤ 1,39. |
| M6 | 2 | 2: μ, λ_L | 8, 9, 29 | 11 | evasión del IVA y de la renta (2005-2012), informalidad y cotizantes (2001-2012), confianza (1996-2014) y el choque conjunto de 2019-2021 | 2 | Ninguno de los dos se identifica con la historia nacional: por la regla 3 se recorren como rango hasta pasar la prueba de identificación. En la práctica, 0 libres. 8-dic: α^par, δ^par, χ_ρ y los de A1 (σ_e, φ_e, π_e, ρ_c) son rangos de sensibilidad sin evidencia y no suman libres; μ y λ_L siguen siendo los dos. |
| M7 | 0 | 0 | — | 30 | — | 0 | Los parámetros de Bass y de las creencias se estiman hasta 2012 y se prueban con V1 a V10 (V4 es el patrón reservado 30, compartido con M5). 8-dic: 14 filas de parámetros nuevas (F1, F2, F3 y A1), todas de peldaño 5 y ninguna libre; V11 y V12 son sus pruebas de rechazo. |
| M8 | 1 | 1: μ | 25, 27 | 27 | patrón 25: voto de terceros en el Senado de 2002 y 2006, voto del ganador presidencial y voto nominal | 1 | El patrón 27 calibra hasta 2012 y valida desde 2013; solo 3 hechos cerrados después de 2012 pueden validar, así que va validación cruzada. 8-dic: el arrastre (w_Y, α_N, d_0, D_1, r, θ_i) y A1 son de peldaño 5 y ninguno es libre; M8 sigue con un libre (μ). |
| M9 | 0 | 5: g_M, g_A, c_0, c_V, c_r | — | 11 | unos 14: EMBIG por régimen (3), pendientes frente al VIX y la tasa (2), picos del VIX de 1998, 2002 y 2008 (3) y la senda de M2 y el desempleo en cada ancla (6) | 4 | Solo en el juego aparte de la corrección de la deriva; config.js no cambia. Con menos de 15 criterios, g_A no se libera (y además pide el sí de Steven). 8-dic: los 10 parámetros nuevos (α^nor, λ^nor, δ^nor, K^nor, d_0, g_rq y los de A1) son rangos de sensibilidad o supuestos de peldaño 5 y no son libres; ρ_s pasa de peldaño 2 a 3 (el mismo registro que ρ_rec de M6). |
| M10 | — | 0 | — | 11 | — | 0 | Decisiones de análisis fijadas antes de calibrar; ningún libre. 8-dic: σ_e, φ_e, π_e, ρ_c, α, δ, η y τ̂ son de peldaño 5 (rango de sensibilidad); q_ω, n^A1_s, K, R_max y n^F3_s son decisiones de análisis sin peldaño; d_0 es un dato derivado (peldaño 1). |
| M11 | 2 | 1: θ_H | 31, 32 | 33 a 39 | patrón 31: las tres fases del IPVU real y las tres caídas por ciudad; el 32 (mora de 1997-1999) se espera que falle y no agrega parámetro | 1 | Un solo libre, θ_H (respuesta del precio de la vivienda al flujo de crédito hipotecario), por debajo del tope de 2. Se calibra con el patrón 31 por olas y ABC; antes de gastar corridas se verifica que se identifique (Sobol de primer orden o rango del jacobiano) y, si no, vuelve a su previo y el canal del precio de la vivienda queda en neutro. Los estimados (κ_m, ρ_p, θ_rev, μ_H, g_a, r̄^n, θ^q) salen de regresiones en 1970-2005; los anclados no se tocan. Villar, Salamanca y Murcia (2005), Gómez-González y Kiefer (2006), Carranza y Estrada (2007) y Julio (2006) son anclas, así que lo que ellos usaron no es patrón de calibración. La crisis de 1999 es prueba de estructura, de cierre contable y de orden de magnitud, no prueba ciega. |

**Cuenta.** La arquitectura preveía 21 libres nominales (M2 8, M3 3, M4 5, M5 2, M6 2, M8 1) frente a 18 patrones de calibración y 11 reservados; con M11 son 22 por libre declarado (23 por su tope de 2). Las especificaciones declaraban 18 libres en la cadena anual (M2 7, M4 5, M5 2, M6 2, M8 1 y M11 1; desde el recuento del 10-dic, 16, con M4 en 3) y 5 más en el juego aparte del zoom, que la arquitectura contaba como recalibraciones (23 en total; 21 desde el recuento). Se usan 19 patrones de calibración (1, 2, 3, 4, 5, 7, 8, 9, 10, 15, 16, 18, 19, 20, 25, 27, 29, y 31 y 32 de M11; el 12 dejó de calibrar) y 18 reservados (6, 11, 13, 14, 17, 22, 23, 24, 26, 28 y 30, y 33 a 39 de M11; el 27 valida desde 2013), así que la reserva de un tercio se cumple (18 de 39). Los parámetros nuevos del 8-dic (A1, F1 a F3, el arrastre, los pares en varias escalas, las olas, β_cob y los de M11 salvo θ_H) no son libres: son rangos de sensibilidad, estimados con su propia muestra o intervalos medidos.

**Lo que no cumple.** Con los criterios que hay, la regla admite unos 15 libres, no 21 (antes del recuento de M4 del 10-dic, unos 16 frente a 23; el 5-dic, unos 15 frente a 22). M2 es el que más se pasa: sus 7 libres tienen unos 19 criterios en 1970-2005, pero repartidos por grupo solo sostienen 3. M5 tiene 2 donde la regla admite 1, y los 2 de M6 no se identifican con la historia nacional, así que en la práctica son rangos. La propuesta, que no cambia ninguna ecuación: pasar a «estimado» (juzgado fuera de muestra) lo que ya tiene su propia regresión (κ_u, ν_u y ρ_π en M2; b en M5), dejar uno solo del trío del cambio estructural, y confirmarlo con el cribado de Morris al sellar `patrones.json`. Si no se hace, el conteo efectivo queda por encima de la regla y se publica así.

## 8. Lo que queda abierto

- M4: restaurar la red de capacidad de Acemoglu, García-Jimeno y Robinson en M4.16 (ln c = a + φ·Ω·ln c, matriz del paquete de AGJR, φ·ρ(Ω) ≤ 0,9, puente de M0 entre la capacidad de M3 y las agencias) y declarar su capacidad en red a M2. Hoy nadie la calcula.
- Huérfanas por cerrar (20): las 17 del 5-dic (gasto antidrogas, autonomías étnicas, protesta contra armados y luchas municipales con los microdatos del CINEP, elecciones locales en escenarios, cobertura de programas, violencia contra la prensa, muertes por departamento, terceros que promueven agendas, pulsos de política, pagos públicos por cuenta, mínimo por región, índice de cumplimiento local, conversión hoja-cocaína, detección por tecnología en el zoom, spread en escenarios y capacidad en red) y las 3 del 8-dic: la propensión a no pagar deudas privadas (M6), la informalidad y evasión por rama (M2 o M0) y el registro de consultas y los resultados electorales de 2022 y 2026 (M1, Registraduría).
- M2: bajar los libres a los que admite la regla 4.5 (propuesta: κ_u, ν_u y ρ_π a «estimado»; uno del trío σ, ε_A, ε_S) y confirmarlo con el cribado de Morris al sellar patrones.json. M5: pasar b a «estimado»; z* queda como único libre.
- M2 y M11: un solo canal del crédito hacia M2 (la brecha de crédito de M11.17 y M11.18, o el índice Ψ de M2.9 y M2.4); M2.20 debe separar a^resc (costo neto de los rescates, de M11) de los otros ajustes; M2.21 debe usar i^pol + prima en escenarios; M2 debe entregar como variables de contrato la brecha del producto, la monetización y el ingreso por habitante. Hoy ν_Ψ = ζ_Ψ = 0.
- M3 no tuvo sección del 8-dic: debe declarar la adopción por departamento de la IA, el gobierno digital y los pagos inmediatos (M1.38), el efecto de U_IA y U_gd en su capacidad propia (sin cifra) y los pesos de A1 que le llegan (M7, M4 y M6 hacia M3).
- M6: declarar x^pago (propensión a no pagar deudas privadas) que pide M11, y decidir si lee la bancarización (opcional). M1: agregar el 4G municipal y el cambio de definición del panel de MinTIC de 2021, las reglas financieras al registro ADICO, F^fin y los cuatro eventos de M11, el registro de consultas y los resultados de 2022 y 2026.
- M10: sumar a las palancas y al ensamble las de M11 (ι^UPAC, ψ^sub, ω^U, ω^IT, encaje, topes, φ^priv, α, η, σ y π de A1) y los cuatro contrafactuales financieros; clasificar con M0 los 7 cruces de M11 (M0 clasifica 84 y la matriz tiene 91).
- Steven: su sí para el enganche 5 con F1 y F2, para llamar A1 desde el corredor (hacia el zoom, solo en el mapa de exploración) y para los puntos de lectura del 5-dic.
- Diagrama (datos_pagina.json): regenerar las aristas desde este contrato (la lista «aristas» de este archivo, ahora 106); la confianza y la legitimidad salen de M6; agregar M11 y distinguir en cada flecha si es contable o de conducta (datos/acople_aleatorio.json).
- Registro de procedencia (datos/procedencia.json, por crear): los roles de esta integración, las particiones por periodo y por variable, y los arreglos del catálogo (Acemoglu, Robinson y Santos 2013 solo patrón 25; Olken 2007 solo reservado de M3; los estudios de la rebaja de 2012 solo reservado 11; unir los dos ids de Mejía, Prem y Vargas 2023 y los otros dos estudios con dos ids; Lombardo y otros 2021 como reservado en la matriz de choques; FOGAFIN con un solo rol).
- Matriz de choques y CHOQUES-MOTOR.md: Lombardo y otros (2021) pasa de ancla a patrón reservado propuesto en migratorio.economia; los 9 eventos que fijan un parámetro y validan otro cruce con un motor en común necesitan que procedencia.json diga que miden variables distintas. Con M11 la matriz tiene 91 cruces, 80 con entrada y 11 sin entrada; M1 (ϖ_O) y M2 (θ_IA) usan «de cero al techo» con un signo que sale de una teoría: por M0.6 deberían ser simétricos o quedar en exploración.
- Las tablas de patrones (patrones.json) y de efectos (efectos.json) no existen: la regla 4.5 se juzga hoy con un conteo de criterios a mano, que hay que repetir contra los modelos nulos.
- Generadores de cada motor: las correcciones del 5-dic y del 8-dic se hicieron sobre los .md y .json; volver a correr un generador sin ellas las revierte.
- Correr el prototipo mínimo (M2, embudo de M3, M4 por departamento y ahora M11) para medir el costo por corrida antes de prometer la malla de escenarios; A1 y F1 a F3 multiplican las corridas (M10: costo en corridas), y la cascada de F3 pide 100 semillas en el ensamble reducido de 10 juegos.
- **Hecho el 8-dic** (de la lista del 5-dic): la sección 2.7 de la arquitectura ya pone la confianza y la legitimidad en M6; el catálogo suma 63 fuentes nuevas (ninguna marcada «accesible» sin verificar); la matriz de choques suma los 7 cruces `<familia>.financiero`; `docs/PROPUESTAS-PARA-EDWIN.md` trae las medidas, las tecnologías y las agendas; el guion de la cobertura celular está en `tools/q14/`.

## 9. Preguntas que esperan su decisión

**Estado al 8-dic.** Edwin respondió las 15 preguntas del 5-dic y las 13 de diseño de la arquitectura y las matrices de choques (`docs/DECISIONES-EDWIN.md`). Esta sección tiene dos partes: la **parte A** conserva las 15 preguntas del 5-dic con su respuesta, marcadas como decididas; la **parte B** es la lista nueva y consolidada de las preguntas que quedan para Edwin, de los doce motores y de las propuestas, sin repetir y en orden de urgencia (las primeras frenan datos o el orden de Q7). Las preguntas técnicas las resolvió esta integración (el dueño de la confianza, de la red de capacidad, del reparto de los migrantes y de las cuotas; A1 hacia el zoom; las entradas mixtas) y están en las secciones 5 y 8.

### Parte A. Las 15 preguntas del 5-dic, decididas

**1. ¿Firmamos a su nombre las solicitudes de datos que hoy frenan tres motores?**

**Decidida el 8-dic. Respuesta de Edwin: Todos (CINEP, ENDR, ACLED, base de alcaldes de Daly y V-Party).** Las solicitudes van a nombre de Edwin.

*Ejemplo.* Sin los microdatos del CINEP (unas 23.000 luchas de 1975-2015 con fecha y municipio), M5 calibra los paros grandes con dos casos (1977 y 2013) y solo a escala nacional, y la difusión de ideas de M7 no sube del peldaño 5. ACLED validaría por departamento los paros de 2019 y 2021. La Encuesta Nacional de Diversidad Religiosa de 2019 (11.034 casos, microdatos no publicados) daría la religión por región. La base de alcaldes de Daly (2021: 515 elecciones reñidas, 358 ganadas por el candidato ligado a armados en 220 municipios) le daría cifra al único canal de M8 hacia el territorio, que hoy no tiene ninguna. V-Party daría la posición de hasta 13 partidos de 1970 a 2019; sin ella, la distancia entre dos bancadas se sortea al azar. V-Party pide correo, género y aceptar su política de privacidad; ACLED, una cuenta con su correo.

- (a) Todas: CINEP, ENDR, ACLED, la carta a Daly y V-Party (y PELA-USAL solo si V-Party no cubre los partidos posteriores a 2019).
- (b) Solo las que no piden datos suyos más allá del nombre: CINEP, ENDR y Daly.
- (c) Ninguna: la protesta queda nacional, las ideas en peldaño 5, el canal de M8 al territorio sin cifra y las posiciones de los partidos al azar.

*Recomendación:* (a). Ninguna se puede pedir sin su nombre, ninguna tiene un costo conocido, y son las que más suben de peldaño a M5, M7 y M8.

**2. ¿Quién coteja a mano una muestra de las cifras del banco, y cuántas?**

**Decidida el 8-dic. Respuesta de Edwin: Al azar, cualquiera.** 30 cotejos al azar, hechos por cualquiera que lo declare, con la cota exacta de Clopper y Pearson (9,5 % sin errores, 14,9 % con uno y 19,5 % con dos); no se reparten por peldaño.

*Ejemplo.* Con unos 120 efectos en el banco, el 10 % que pide la arquitectura son 12 cotejos; si los 12 salen bien, el error real todavía puede llegar a 20,8 % (cota de 95 %, sin reposición). Para poder decir «menos de 10 %» hacen falta 26 cotejos sin error; con 30, la cota baja a 7,5 %, y con un error en 30 queda en 13,3 %.

- (a) 12 cotejos, el 10 %.
- (b) 30 cotejos al azar, repartidos por peldaño.
- (c) Todas las anclas (hoy 49 en la matriz de choques).

*Recomendación:* (b), hechos por alguien que no construye el modelo: Steven, si también guarda el sello, o usted.

**3. En la prueba de estrés del zoom desde 2026, ¿el statu quo lleva la regla fiscal vigente o se corre «sin ajuste», como en el juego de Steven?**

**Decidida el 8-dic. Respuesta de Edwin: La regla fiscal es solo una referencia.** La lectura principal desde 2026 va sin ajuste y compara el trimestre del primer default (M9.38, salida zoom.trimestre_default); la regla corre en una línea de referencia (zoom.referencia_regla).

*Ejemplo.* Desde 2026, con deuda de 64,5 % del PIB y balance primario de −3,5 %, el zoom sin ajuste quiebra en 100 % de las semillas antes de 10 años: cualquier medida sale «igual» (100 % frente a 100 %). Con la regla prendida, el statu quo deja de ser un default seguro y la diferencia pareada vuelve a medir algo.

- (a) Con las reglas vigentes en cada ancla: la regla fiscal con su cláusula de escape y la reacción que estima M2.
- (b) Sin ajuste, comparando el trimestre del primer default.
- (c) Las dos, con (a) como lectura principal y (b) como sensibilidad.

*Recomendación:* (c), consultado con Steven, porque cambia qué significa «statu quo» en su laboratorio.

**4. ¿La compuerta del zoom (menos de 20 % de default a 40 trimestres) se juzga con el valor medido o con el límite superior de su intervalo?**

**Decidida el 8-dic. Respuesta de Edwin: Límite superior.** La compuerta 4 se juzga con el límite superior del intervalo de 95 % de Wald (pide un medido de 15 % o menos con 200 semillas, 16,25 % con 400 y 17,6 % con 1.000), con 1.000 semillas por ancla y A1 apagado.

*Ejemplo.* Con 200 semillas por ancla, un default medido de 17 % tiene un intervalo de 95 % de 11,8 % a 22,2 %: pasa con el valor medido y no con el límite superior. Con la lectura del valor medido, un zoom cuyo default real es 20 % pasaría la compuerta cerca de la mitad de las veces.

- (a) El valor medido, como dice hoy la arquitectura.
- (b) El límite superior del intervalo de 95 %.
- (c) El valor medido, con 1.000 semillas por ancla.

*Recomendación:* (b): es la única lectura en la que pasar muestra que el default está por debajo de 20 %. Con 1.000 semillas (unos 8 segundos por ancla) la exigencia baja a un medido de unos 17,5 %.

**5. ¿Cómo se comparan una medida que da más riqueza y otra que reparte mejor, para ordenarlas en Q7?**

**Decidida el 8-dic. Respuesta de Edwin: Objetivo por objetivo.** Dos órdenes separados, uno de riqueza y otro de distribución, sin pesos entre ellos (M10.29, M10.30 y M10.35).

*Ejemplo.* La medida A sube el crecimiento del PIB por habitante 0,3 puntos al año y baja el Gini 0,5; la B lo sube 0,1 y baja el Gini 2. Medida cada diferencia frente a su variación histórica (0,94 puntos de crecimiento y 3,1 de Gini), gana la B; con pesos iguales también; con 80 % del peso en la riqueza gana la A.

- (a) Sin pesos: cada objetivo frente a su variación histórica, y cuenta el peor de los dos.
- (b) Pesos que usted fija entre riqueza y distribución.
- (c) Dos órdenes separados, uno por objetivo.

*Recomendación:* (a), con los dos órdenes de (c) publicados al lado. La escala del Gini (2,0 con los 30 datos de 1980-2024, o 3,1) también la decide usted; mientras tanto se publican las dos.

**6. ¿Las medidas sin estudio entran al orden de Q7, o van en la misma tabla sin puesto?**

**Decidida el 8-dic. Respuesta de Edwin: Como se recomendó.** Las medidas sin estudio van en la misma tabla, sin puesto, con el estudio que haría falta.

*Ejemplo.* La medida A tiene estudio y suma entre +0,3 y +0,6 puntos de crecimiento; la B no tiene estudio y entra con −0,9 a +0,9, el mayor efecto medido de su clase. Ordenadas por arrepentimiento, B queda debajo de A por construcción: el orden diría «es peor» cuando lo cierto es «no se sabe».

- (a) Ordenarlas con su intervalo: quedan al fondo.
- (b) En la misma tabla, sin puesto, con el estudio que haría falta para darles cifra.
- (c) Darles un previo suyo, marcado como juicio suyo, y ordenarlas con él.

*Recomendación:* (b).

**7. Cuando un efecto no tiene estudio pero la contabilidad fija su signo, ¿se muestra de cero a su techo en vez de un intervalo simétrico?**

**Decidida el 8-dic. Respuesta de Edwin: Sí: de cero al techo.** Solo cuando la contabilidad o la definición fijan el signo, con la misma marca «sin evidencia» (M0.6). Es el caso del gasto fiscal por la migración venezolana (0 a 0,5 % del PIB); no lo es la plata de cuota.

*Ejemplo.* El gasto fiscal por la migración venezolana no está medido y el Comité de la Regla Fiscal recomendó hasta 0,5 % del PIB al año: con la regla simétrica iría de −0,5 % a +0,5 %, y un gasto negativo no existe. En cambio, nadie sabe si la plata que se reparte por cuota para sostener la coalición rinde menos o más: ahí el signo no lo fija la contabilidad, y suponer que rinde menos sería una afirmación política.

- (a) Siempre simétrico.
- (b) De cero al techo solo cuando la contabilidad o la definición fijan el signo (el gasto en migrantes sí; la plata de cuota no), con la misma marca «sin evidencia».
- (c) Sin cifra hasta tener estudio.

*Recomendación:* (b): no muestra signos imposibles y no le pone signo a lo que nadie ha medido.

**8. ¿Las trampas de baja confianza salen en las respuestas como escenario o solo como un mapa de exploración sin cifras?**

**Decidida el 8-dic. Respuesta de Edwin: Mapa.** Mapa de exploración sin cifras (salida m6.mapa_trampas); no entra a la malla de Q7 ni a ningún orden.

*Ejemplo.* Con el reproche de los pares medido en Colombia (0,37) y el costo moral en su máximo de prueba (2,0), la evasión del IVA de 23 % tendría un segundo equilibrio, malo, si una caída de 10 % del intercambio fiscal bajara la confianza unos 9 puntos o más; con 5 puntos no hay trampa. Nadie ha medido esos puntos y la historia descarta 12 o más.

- (a) Mapa de exploración, sin cifras: dónde existiría la trampa según valores no medidos.
- (b) Escenario en la malla de Q7, con calidad baja.
- (c) No mostrarlas.

*Recomendación:* (a): la cifra dependería de dos parámetros sin estudio; el mapa dice qué habría que medir.

**9. ¿Los términos de M7 cuya clase no tiene ningún efecto medido quedan sin cifra, o entran con un intervalo sacado de los datos?**

**Decidida el 8-dic. Respuesta de Edwin: Sin cifra.** Los términos de M7 sin ningún efecto medido quedan en exploración; los mecanismos fractales nuevos entran como intervalo de peldaño 5 sin valor central.

*Ejemplo.* Hay 11 términos así (cooperación, eventos y redes en las ideas, escalones del techo, agravio en los umbrales, organizaciones tras desastres, medios ante desastres, presencia de migrantes, encuadre de prensa, sanción desigual y polarización de élites). Darles el mayor cambio observado de su variable (por ejemplo, ±0,10 en el rechazo a los migrantes) haría que esa serie dejara de validar.

- (a) Mantenerlos en exploración, sin cifra.
- (b) Darles el mayor cambio observado, y perder esas pruebas.

*Recomendación:* (a): con (b) los intervalos saldrían de los mismos datos que deberían juzgarlos.

**10. ¿Qué tecnologías nuevas quiere ver llegar en los escenarios de 2027 a 2040?**

**Decidida el 8-dic. Respuesta de Edwin: Las que se propongan, con la IA como eje.** Cartera de cinco tecnologías para 2027-2040 con la IA generativa como eje (M1.38 y M1.39); lista propuesta, pendiente de aprobación (docs/PROPUESTAS-PARA-EDWIN.md).

*Ejemplo.* La IA generativa expone de 26 % a 38 % de los empleos en América Latina y de 2 % a 5 % son sustituibles del todo (OIT y Banco Mundial 2024, rango duplicado por ser de otra región). Si se difundiera como el celular, el internet o la banda ancha, la adoptarían entre 2 % y 10 % de los puestos expuestos en 2030, entre 14 % y 61 % en 2035 y entre 38 % y 96 % en 2040.

- (a) Solo las que tienen datos en Colombia: IA generativa y drones armados.
- (b) Además las que usted nombre, cada una sin efecto medido y con intervalo ancho.
- (c) Ninguna nueva.

*Recomendación:* (a), más una «tecnología genérica» de exploración para ver qué tan sensible es cada respuesta a una llegada que nadie ha medido.

**11. ¿Los escenarios hasta 2040 suponen que El Niño, La Niña y los desastres siguen como en 1970-2026, o con más daño por el cambio climático?**

**Decidida el 8-dic. Respuesta de Edwin: Con más daño: el cambio climático se acrecienta.** La pérdida esperada crece con el tiempo en todos los escenarios (M1.37; multiplicador de +8 % a +39 % al llegar a T_ref); el horizonte de ese aumento queda como pregunta abierta.

*Ejemplo.* Con las frecuencias de 1970-2026 hay 82 % de probabilidad de al menos un desastre grande entre 2027 y 2040, con un daño acumulado de mediana 1,2 % del PIB y percentil 95 de 4,5 %. La única cifra de cambio climático del catálogo sube la pérdida esperada entre 8 % y 39 %, sin decir en qué plazo.

- (a) Frecuencias de 1970-2026, y el clima solo como prueba de estrés.
- (b) Multiplicar la pérdida por 1,08 a 1,39 en todos los escenarios.
- (c) Las dos, lado a lado.

*Recomendación:* (c): la base estacionaria es la que tiene evidencia; el multiplicador es oficial pero sin horizonte, así que va al lado y marcado.

**12. ¿Qué agendas sociales debe seguir el modelo?**

**Decidida el 8-dic. Respuesta de Edwin: Las que se propongan.** Ocho agendas con su contraagenda (M7.31); lista propuesta, pendiente de aprobación (docs/PROPUESTAS-PARA-EDWIN.md).

*Ejemplo.* Hoy solo dos agendas tienen más de un punto de serie colombiana: la aceptación de la homosexualidad (37,4 %, 54,4 % y 54,5 % en 1998, 2005 y 2012) y el aborto (27,7 % y 26,2 % lo justifican al menos algo en 1998 y 2012). Si la lista sale de los datos, el modelo hablará de lo que se midió y no de lo que importa.

- (a) Usted lista de 5 a 8 agendas, cada una con su contraagenda, y se buscan sus series.
- (b) La lista sale de los datos disponibles.

*Recomendación:* (a), con la regla de que cada agenda lleva su contraagenda y las mismas ecuaciones.

**13. ¿Las creencias de M7 deben mover la protesta, los votos y el cumplimiento, o basta con reportarlas?**

**Decidida el 8-dic. Respuesta de Edwin: Como se recomendó.** La tolerancia mueve el cumplimiento (M6 la lee en escenarios, con los tipos prendidos); la curva de disposición, el apoyo a la democracia, la percepción de corrupción, la polarización y el rechazo a los migrantes quedan como reporte o exploración hasta validarse.

*Ejemplo.* Hoy M5 no lee la curva de disposición a movilizarse ni el apoyo a la democracia, y M6 usa la tolerancia observada, no la de M7. Así, que la percepción de corrupción suba con el internet o que el apoyo a la democracia caiga se ve en el tablero, pero no cambia la protesta, los votos ni el cumplimiento. Es la decisión D12 del diagrama.

- (a) M5 toma la curva y la percepción de corrupción como octavo motivo del agravio (con intervalo «sin evidencia»), y M6 lee la tolerancia de M7 en escenarios.
- (b) Las creencias quedan como reporte y la curva como exploración.

*Recomendación:* (a) para la tolerancia, que ya es una sola serie con la de M6, y (b) para la curva y la percepción de corrupción hasta que pase su validación: hoy moverían la protesta sin evidencia.

**14. ¿Medimos ya con datos colombianos el efecto de la cobertura celular en la violencia, o lo dejamos sin cifra hasta abrir la bóveda?**

**Decidida el 8-dic. Respuesta de Edwin: Sí, medirlo ya.** Se estimó con 2015-2020 (el 4G en la cabecera no cambia la violencia de forma distinguible de cero: homicidios +5,1 %, de −6,5 a +18,1; asesinatos selectivos −4,4 %, de −12,5 a +4,4; peldaño 2, identificación débil) y 2021-2024 queda sellado para validar.

*Ejemplo.* Hoy los drones (61 ataques en 2024 y 333 en 2025) y la cobertura entran al territorio como exploración. El panel de MinTIC empieza en 2015, dentro de la bóveda de M4 (2013-2024): medirlo ya obliga a estimar con 2015-2020 y validar con 2021-2024.

- (a) Medirlo ya.
- (b) Medirlo después de abrir la bóveda, solo para escenarios hacia 2040.
- (c) No medirlo.

*Recomendación:* (b), salvo que el canal haga falta antes de E3.

**15. ¿El mapa de favorabilidad de los armados se publica por subregión o solo queda en el laboratorio?**

**Decidida el 8-dic. Respuesta de Edwin: Sí, municipio a municipio.** Se publica el índice por municipio con intervalo de 90 %, clase y calidad; nunca un número solo, sin rankings, gris donde la calidad es baja y el mapa de calidad al lado (M4.34).

*Ejemplo.* Una subregión con coca, oro, frontera y poca presencia estatal saldría en el percentil 90 de favorabilidad armada. Cada componente es un dato público, pero el índice armado puede leerse como «dónde le conviene a un armado».

- (a) Publicar el índice de todos los actores.
- (b) Publicar los componentes (coca, oro, frontera, presencia del Estado) y dejar el índice armado en el laboratorio.
- (c) Solo laboratorio.

*Recomendación:* (b): da lo que usted pidió sin publicar un ranking de dónde conviene ser armado.

### Parte B. Las 21 preguntas de la integración del 8-dic (respondidas por Edwin el 9-dic)

**1. ¿Se piden ya los balances por entidad de la Superfinanciera y de FOGAFIN, a nombre de Edwin, para medir cómo se contagian las corridas?**


*Respuesta de Edwin (9-dic):* **No.** No se piden los balances por entidad. El contagio entre entidades de M11 (F1 y F3) queda en exploración, sin cifra.
*De:* M11, pregunta 2.

*Ejemplo.* Hoy el motor financiero corre con el promedio de cada tipo de entidad y deja el contagio entre entidades en un intervalo «sin evidencia» (el exponente de la red y el de las cascadas no se han medido en Colombia). Con los balances mensuales por entidad de 1995 a hoy y la lista de liquidaciones se estiman los dos y se prueba si el contagio explica mejor que el promedio las 28 quiebras de 82 entidades de 1998-2001 y los seis bancos que perdieron más de la mitad de sus depósitos en 1998. Como los pedidos de la decisión 1, este va a su nombre.

- (a) Pedirlos ya, junto con los demás datos que frenan motores.
- (b) Esperar a que el motor pase su prueba de estructura y pedirlos si el contagio hace falta.
- (c) No pedirlos: dejar el contagio como prueba de sensibilidad.

*Recomendación:* (a): sin esos datos F1 y F3 no salen del peldaño 5 y la capa de entidades queda apagada; pedirlos no cuesta nada si no se usan y los datos tardan semanas.

**2. ¿Aprueba la lista corta de 14 medidas para comparar en Q7?**


*Respuesta de Edwin (9-dic):* **Sí.** La lista corta de 14 medidas queda aprobada para Q7.
*De:* docs/PROPUESTAS-PARA-EDWIN.md, pregunta 1.

*Ejemplo.* Quedan fuera de los órdenes la reforma pensional, la laboral, la tributaria, la de salud, la de tierras y la descentralización, porque ninguna tiene un estudio de su efecto: aparecen en la tabla con costo e intervalo y con el estudio que haría falta. Entran cinco medidas que no estaban en la propuesta de 23 (MED-02, 25, 30, 31 y 36); MED-31 solo como control de violencia, sin puesto.

- (a) Aprobar la lista como está.
- (b) Aprobarla y sumar las candidatas que usted nombre, hasta 15.
- (c) Cambiar la regla para que las reformas entren con puesto y su intervalo ancho (contradice la decisión 6).

*Recomendación:* (a), y pedir los estudios de la sección 9 del documento antes de sumar candidatas.

**3. ¿Se parten MED-24 (salud) y MED-34 (seguridad urbana) en dos filas cada una?**


*Respuesta de Edwin (9-dic):* **Sí.** MED-24 pasa a MED-24a (atención primaria) y MED-24b (aseguramiento); MED-34 pasa a MED-34a (urbanismo social y veda de armas) y MED-34b (patrullaje focalizado con servicios).
*De:* docs/PROPUESTAS-PARA-EDWIN.md, pregunta 2.

*Ejemplo.* MED-34 junta el urbanismo social con veda de armas (efecto medido y local) y el patrullaje focalizado (sin efecto agregado y con desplazamiento). Sin partirla, la fila entera parece tan sólida como su mitad mejor.

- (a) Partir las dos, como propuso la brecha 02.
- (b) Dejarlas enteras.

*Recomendación:* (a).

**4. ¿Qué hacemos con las medidas financieras, de las que solo el techo de las tasas de interés tiene varios estudios colombianos y todos de resumen?**


*Respuesta de Edwin (9-dic):* **Como se recomendó.** FIN-02 (techo de las tasas) entra a la lista corta, y a los órdenes solo cuando M11 pase su bóveda; FIN-03 a FIN-05 quedan como candidatas.
*De:* docs/PROPUESTAS-PARA-EDWIN.md, pregunta 3.

*Ejemplo.* La evidencia dice que un techo que aprieta reduce el crédito formal (9 % menos entre septiembre de 2023 y noviembre de 2024, según un informe), pero no mide cuánto sube o baja la inversión.

- (a) FIN-02 (techo de tasas) en la lista corta, y FIN-03, 04 y 05 como candidatas.
- (b) Todas como candidatas hasta que M11 pase su bóveda.
- (c) Ninguna.

*Recomendación:* (a): entra a los órdenes solo cuando M11 pase su bóveda, y mientras tanto se corre para ver su efecto sobre el crédito.

**5. Las medidas sin costo conocido (MED-15, MED-18 y MED-30), ¿entran a la lista corta o esperan el dato?**


*Respuesta de Edwin (9-dic):* **Sí.** MED-15, MED-18 y MED-30 entran con su costo como intervalo de cero al techo, marcado; no pueden salir robustas hasta tener el dato.
*De:* docs/PROPUESTAS-PARA-EDWIN.md, pregunta 4.

*Ejemplo.* La capacidad local tiene el mejor estudio colombiano de territorio, pero no se conoce cuánto cuesta cada agencia. Con el costo en blanco, la prueba de estrés no puede decir si sube el default.

- (a) Entran con el costo como intervalo de cero a un techo, marcado, y no pueden salir «robustas» hasta tener el dato.
- (b) Esperan el dato.

*Recomendación:* (a): su evidencia es la más sólida y el dato falta por conseguir, no por falta de efecto.

**6. ¿La IA generativa arranca de cero en 2024 o del uso que ya mide el DANE?**


*Respuesta de Edwin (9-dic):* **Desde cero.** La adopción de la IA generativa arranca de cero en 2024 (M1.38).
*De:* M1, pregunta 2 y docs/PROPUESTAS-PARA-EDWIN.md (tecnologías, pregunta 2).

*Ejemplo.* El DANE midió en 2024 que el 18,0 % de los usuarios de internet de 5 años y más usó herramientas de IA (20,4 % en cabeceras y 8,1 % en el rural), pero eso es de personas y de cualquier herramienta, no de empleos expuestos. Con los ocho pares (p, q) de Colombia, arrancando de 0 la adopción en los empleos expuestos va de 1,5 % a 9 % en 2030 y de 37 % a 96 % en 2040; arrancando de 0,18, de 50 % a 93 % en 2030 y de 92 % a 100 % en 2040. El resultado de M2 sobre empleo cambia por un factor de varios según la elección.

- (a) De 0 en 2024: lo que no se midió en trabajadores no se supone.
- (b) De 0,18: el uso de personas como aproximación del laboral.
- (c) Pedir al DANE un módulo de uso de IA en el trabajo (GEIH o ENTIC Empresas) y, mientras tanto, (a) como principal y (b) como sensibilidad.

*Recomendación:* (c): la única medida es de otra unidad; arrancar de ella sin decirlo sería elegir el resultado.

**7. ¿Aprueba la cartera de cinco tecnologías para 2027-2040, con la IA generativa como eje?**


*Respuesta de Edwin (9-dic):* **Sí.** Las cinco tecnologías de M1.38, con la IA como eje, quedan aprobadas.
*De:* docs/PROPUESTAS-PARA-EDWIN.md (tecnologías, pregunta 1).

*Ejemplo.* Los pagos inmediatos (Bre-B) ya existen y tienen cifras de uso; el internet satelital apenas empieza y no tiene una sola cifra de suscriptores. Las dos entran con el mismo trato: adopción sin medir y efectos como intervalo «sin evidencia». Las cinco: IA generativa, pagos inmediatos, internet satelital, gobierno e identidad digital, y biotecnología y variedades adaptadas.

- (a) Aprobar las cinco.
- (b) Aprobar la IA, los pagos inmediatos y la biotecnología (las tres con una serie colombiana), y dejar el internet satelital y el gobierno digital para cuando haya datos.
- (c) Cambiar la lista (por ejemplo, sumar la energía solar en los techos cuando M2 tenga precio de la energía).

*Recomendación:* (a): cada una tiene su canal claro y su neutro de 0, y quitar una no ahorra nada.

**8. ¿Cómo leemos el horizonte del aumento de +8 % a +39 % en la pérdida esperada por el clima?**


*Respuesta de Edwin (9-dic):* **Como se recomendó.** El aumento de +8 % a +39 % de la pérdida se lee a 2050 en línea recta (principal) y a 2040 como banda alta (M1.37).
*De:* M1, pregunta 1.

*Ejemplo.* La nota del Banco Mundial no dice a qué año se refiere; la estrategia que la origina (E2050) y el CCDR de 2023 miran a 2050. Si es a 2050 y el aumento crece en línea recta desde 2026, la pérdida esperada de 2040 es 5 % a 23 % mayor (central, 14 %); si todo el aumento ya cayera en 2040, sería 8 % a 39 % mayor. En el ejemplo de los desastres grandes de 2027-2040, el daño directo acumulado esperado pasa de 1,61 % del PIB (sin clima) a 1,64 % (bajo), 1,73 % (central) o 2,05 % (alto).

- (a) 2050, en línea recta: central de +14 % en 2040.
- (b) 2040: todo el aumento dentro del horizonte (+39 % en el extremo alto).
- (c) Las dos, lado a lado: (a) como lectura principal y (b) como la banda alta.

*Recomendación:* (c): la cifra no trae horizonte, así que cualquier lectura es un supuesto; mostrar las dos evita elegir por la fuente. Lo que no se puede es volver a la versión estacionaria como principal: ya la decidió usted.

**9. ¿Aprueba esta lista de ocho agendas, cada una con su contraagenda, y la forma de nombrarlas?**


*Respuesta de Edwin (9-dic):* **Sí.** Las ocho agendas de M7.31 quedan aprobadas, con la 7 (migrantes) y la 8 (autonomía) en exploración.
*De:* M7, pregunta 1 y docs/PROPUESTAS-PARA-EDWIN.md (agendas, pregunta 1).

*Ejemplo.* La agenda 3 junta los derechos de las mujeres y la decisión reproductiva, y su contraagenda dice «mantener los papeles de género tradicionales y restringir el aborto». La 5 y la 7 no traen una segunda serie para su contraagenda: esa contraagenda es la tolerancia a saltarse la ley (J) y el rechazo a los migrantes (A^mig), que M7 ya mide; la 8 (autonomía territorial y étnica) solo tiene resultados de consultas populares, no una encuesta de actitudes. Las series de las agendas 1, 2, 4 y 6 están en parte «por verificar» en las rondas de LAPOP y WVS.

- (a) Aprobar las ocho, con la 7 y la 8 marcadas como exploración.
- (b) Aprobar las seis primeras y dejar migrantes y autonomía para cuando haya datos.
- (c) Cambiar la lista o los nombres (por ejemplo, separar el aborto de los derechos de las mujeres, que son dos series distintas).

*Recomendación:* (a): cada agenda lleva su contraagenda y las mismas ecuaciones, y la 7 y la 8 quedan en exploración sin cifra, como las demás de peldaño 5.

**10. Cuando las fuentes dan costos distintos de una crisis, ¿cuál cifra se muestra primero: la neta de FOGAFIN o un rango entre todas?**


*Respuesta de Edwin (9-dic):* **Sí.** Va primero la cifra neta de FOGAFIN; las otras, como variantes marcadas.
*De:* M11, pregunta 3.

*Ejemplo.* Para 1998-2008, FOGAFIN (2009) reconstruyó 15,4 % del PIB de 1999 desembolsado, 11,3 % recuperado y 4,1 % neto; Junguito habla de cerca de 6 %; Carranza y Estrada, de más de 10 %. Para 1982, las tres medidas dan 5,0 %. Una sola cifra puede parecer más precisa de lo que es; un rango sin explicar puede confundir. El informe de FOGAFIN es oficial (regla de «informe oficial» de la decisión D11) y dice cómo calculó cada número.

- (a) La cifra neta de FOGAFIN primero, con las otras como variantes marcadas y su definición.
- (b) Un rango entre todas, con la de FOGAFIN señalada.
- (c) La bruta de FOGAFIN, que es la que se parece más al flujo que ve la deuda.

*Recomendación:* (a): sigue la regla del informe oficial, es la única con método y desglose publicados, y deja las otras visibles para quien quiera compararlas. Tiene un costo: el informe de FOGAFIN fija a la vez la recuperación (ϱ^rec) y el patrón reservado 33; hay que decidir en M11 cuál de los dos roles conserva.

**11. ¿Cómo entra M11 a M2: con un solo índice de crédito, o con ese índice y el costo fiscal de un rescate financiero?**


*Respuesta de Edwin (9-dic):* **Los dos.** M11 entra a M2 con el crédito (puentes M11.17 y M11.18) y con el costo neto de los rescates (a^resc en M2.20).
*De:* M2, pregunta 1 (con el contrato de M11).

*Ejemplo.* Hoy la identidad de la deuda (M2.20) deja un ajuste de flujos de +1,5 puntos del PIB al año en 1976-2005 (44 puntos acumulados, frente a 31,6 de aumento de la deuda), en buena parte por la crisis de 1999, y esa parte la absorbe la cuña. Un índice de crédito mueve la inversión y la productividad, pero no explica que una crisis de bancos le cueste plata al Estado: eso es contabilidad (σ = 0 en A1), no conducta.

- (a) Solo el crédito (el índice Ψ de M2 o la brecha de crédito de M11): el rescate sigue en la cuña de la deuda.
- (b) El crédito y un segundo enlace contable, «costo fiscal del rescate financiero», que suma a la identidad de la deuda (M2.20).
- (c) Solo el enlace contable, sin crédito en M2.

*Recomendación:* (b): el crédito es de conducta (peso aleatorio) y el rescate es contabilidad (plata que debe cuadrar). Ya está así en el contrato (m11.cartera y m11.rescates hacia M2), con la brecha de crédito de M11 como única puerta del crédito; falta su sí y que M2 y M11 acuerden la definición.

**12. Para el contrafactual de la crisis de 1999, ¿corremos «el UPAC atado al IPC desde 1994» (una regla distinta) o también «la Corte no hubiera fallado» (otra conducta de la Corte)?**


*Respuesta de Edwin (9-dic):* **Ambas.** El contrafactual de 1999 se corre en dos variantes: (a) el UPAC atado al IPC desde 1994 (regla); (b) además, sin la decisión de la Corte de 1999 sobre el sistema (evento apagado en M1, con M1.28 para lo semiendógeno).
*De:* M11, pregunta 1.

*Ejemplo.* La sentencia C-700 del 16 de septiembre de 1999 declaró inexequible el sistema UPAC y la Ley 546 de ese año mandó reliquidar cada préstamo con la UVR desde enero de 1993. La primera versión cambia solo la regla: con la corrección monetaria igual a la inflación desde 1994, los saldos no habrían crecido más que los precios y no habría reliquidación que pagar. La segunda versión supone que la Corte decide distinto: obliga al modelo a decir cómo habría fallado una corte, algo para lo que no hay datos, y toca la regla de neutralidad (los actores son funciones, no personas ni cortes con voluntad).

- (a) Solo la regla: el fallo es un dato y se mueve la indexación (UPAC con IPC desde 1994).
- (b) La regla y la conducta de la Corte, con un intervalo sin evidencia en la probabilidad de que fallara distinto.
- (c) Ninguna de las dos: la crisis de 1999 se muestra solo como historia, sin contrafactual propio.

*Recomendación:* (a): conserva lo que el modelo puede medir (cuánto pesó la atadura a la DTF en la mora y en el costo de los rescates) y no atribuye conducta a la Corte.

**13. ¿Cómo se llama el mapa público del índice armado?**


*Respuesta de Edwin (9-dic):* **Sí.** El mapa se llama «Condiciones favorables al control armado».
*De:* M4, pregunta 1.

*Ejemplo.* «Favorabilidad de los armados» es lo que usted pidió, pero en un mapa por municipio puede leerse como «dónde le conviene a un armado» y marcar a sus habitantes.

- (a) «Condiciones favorables al control armado», con la nota de que no predice presencia ni juzga a sus habitantes y con el mapa del Estado al lado.
- (b) «Favorabilidad de los armados», como lo dijo usted.
- (c) «Zonas de disputa potencial».

*Recomendación:* (a): dice lo mismo sin atribuirle una intención al municipio.

**14. ¿Qué se muestra en el mapa municipal donde la calidad del índice es baja?**


*Respuesta de Edwin (9-dic):* **Gris.** Donde la calidad del índice es baja, el municipio va en gris y «sin cifra».
*De:* M4, pregunta 2.

*Ejemplo.* De unos 1.100 municipios, algunos tienen casi todos sus componentes sin dato en 1993-2000 (la coca municipal parte de 2001) y su clase más probable no pasa de 50 %.

- (a) Gris y «sin cifra».
- (b) La clase más probable, rayada.
- (c) El valor con su intervalo ancho.

*Recomendación:* (a): un número, aunque lleve intervalo, tiende a leerse como un hecho; lo rayado ya cubre a los de calidad media con la clase poco clara.

**15. Antes de publicar los mapas por municipio y los gobiernos de 2022-2026 y 2026-2030, ¿se mantiene la revisión jurídica y la de Steven que pedía la opción (a) de la arquitectura?**


*Respuesta de Edwin (9-dic):* **No.** No se agrega la revisión jurídica ni la de Steven antes de publicar los mapas municipales y los gobiernos de 2022-2030. Sigue la regla de no afirmar delitos sin fallo o informe oficial.
*De:* integración del 8-dic (decisiones D7 y D11 con la opción (a) de la arquitectura).

*Ejemplo.* Usted decidió que todo es público y por municipio, pero el texto de D11 que usted vio traía la revisión jurídica y la de Steven antes de publicar como parte de la opción más cauta, y la decisión no dice si se conserva. La ficha T06 le pone «favorabilidad baja» a un gobierno de cuatro meses por 0,96 puntos de margen en la segunda vuelta; en una página, eso se lee como afirmación política con nombre.

- (a) Se mantiene: revisión jurídica y de Steven de cada tipo de página una sola vez, antes de publicarla.
- (b) Solo la de Steven, que además guarda el sello de las pruebas.
- (c) Ninguna: se publica con las advertencias y la regla de no afirmar delitos sin fallo o informe oficial.

*Recomendación:* (a): una sola revisión por tipo de página cuesta poco y cubre el riesgo de injuria o calumnia; conserva la decisión de que todo sea público.

**16. La prueba ciega de 2027-2028, ¿se registra por municipio o por subregión?**


*Respuesta de Edwin (9-dic):* **Sí.** La prueba ciega de 2027-2028 se registra por subregión; por municipio, solo si E3 pasa su compuerta.
*De:* integración del 8-dic (ARQUITECTURA-MOTOR.md §4.2, punto 6, frente a D7).

*Ejemplo.* La arquitectura del 5-dic decía «nada se publica por municipio» y registraba la prospectiva por subregión; usted decidió mapas por municipio (D7). Registrar por municipio da más puntos de prueba y un mapa más fino, pero obliga a publicar con fecha y huella un índice por municipio antes de saber si el motor municipal pasa su compuerta.

- (a) Por subregión, como estaba, y por municipio solo después de que E3 pase su compuerta.
- (b) Por municipio y por subregión desde el registro.
- (c) Solo por departamento.

*Recomendación:* (a): la prueba ciega solo vale si se registra antes de mirar; registrar un nivel que quizá no pase la compuerta 3 la dejaría sin uso.

**17. ¿Agregamos «La Niña extrema» a las pruebas de estrés con fecha?**


*Respuesta de Edwin (9-dic):* **Sí.** «La Niña extrema» entra a las pruebas de estrés con fecha.
*De:* M1, pregunta 3.

*Ejemplo.* La Niña de 2010-2011 dejó daños y pérdidas por 11,2 billones de pesos, cerca de 2 % del PIB, la mayor de las pérdidas hidrometeorológicas que lista el Banco Mundial; como fue una temporada de lluvias y no un evento súbito, el generador de M1 (desastres súbitos de 250 muertos o más) no la produce y la senda climática no la alcanzaría: en los escenarios solo habría pérdidas de fondo de 0,10 a 0,18 % del PIB por año.

- (a) Sí, como prueba de estrés con fecha que elige M10 (daño de 2 % del PIB repartido en el año), con y sin ella.
- (b) Como proceso: cada La Niña con pico de 1,0 °C o más trae un daño estacional con probabilidad propia (hace falta la serie de emergencias por mes y fase de la UNGRD).
- (c) No.

*Recomendación:* (a) ya, y (b) cuando la UNGRD entregue la serie: con un solo caso no hay frecuencia útil.

**18. ¿Los choques externos de M1 (precios, clima, pandemia, migración, ayuda) también llevan el peso aleatorio de A1, o solo la conducta de los motores?**


*Respuesta de Edwin (9-dic):* **Sí, llevan peso.** Los choques externos de M1 también llevan A1 (10 flechas de M1 pasan a conducta). Lo que el receptor suma como plata, población o regla, lo que va al zoom y las lecturas de M10 siguen con σ = 0. El banco entrega en esos enlaces el intervalo de la media del efecto (M0.22).
*De:* M10, pregunta 1.

*Ejemplo.* Hoy el efecto de los términos de intercambio en el PIB es una cifra por corrida: 0,0267 por cada log de términos de intercambio, con rango de 0,0108 a 0,0636 (Hernández 2013, vía M0). Una caída de 20 % resta 0,60 % del PIB. Con peso aleatorio de σ = 0,3, el mismo choque restaría de 0,35 % a 0,93 % según el año, en 90 % de los casos. Ese desacuerdo entre episodios (1986, 1998, 2014-2016) es lo que A1 modelaría, pero el banco ya lo abre con su rango: si se suman las dos cosas se cuenta dos veces, salvo que el banco entregue el intervalo de la media y el peso ponga la dispersión.

- (a) No por ahora: las 11 flechas de M1 pasan con σ = 0 y su variación entre episodios queda en el ancho del banco (M0.5 y M0.6). A1 corre solo en las aristas de conducta de los demás motores.
- (b) Sí, desde ya: el banco entrega el intervalo de la media (no el de predicción) y σ sale de la heterogeneidad entre episodios (M0.22), en las 11 flechas de M1.
- (c) Sí, pero solo en la separación de factores de Q2a y en los choques con varios episodios medidos (precios y clima).

*Recomendación:* (a): hoy ninguna clase tiene σ medida, así que (b) y (c) solo agregarían bandas sin evidencia; y es reversible, porque el tipo de cada arista es un campo de datos/acople_aleatorio.json. Cambia 11 aristas y 97 pares (arista, variable).

**19. ¿El arrastre entra al semáforo de alianzas que se publica o solo a un mapa aparte «con y sin arrastre»?**


*Respuesta de Edwin (9-dic):* **Aparte.** El arrastre de M8 va en un mapa aparte «con y sin arrastre», marcado; el semáforo publicado no lo incluye.
*De:* M8, pregunta 1.

*Ejemplo.* Hoy dos actores salen «aliados con frecuencia alta» según el ensamble sin arrastre. Con el arrastre prendido, alguna celda podría pasar de «media» a «alta» porque los aliados de sus aliados ya están con el otro; nadie ha medido cuánto pesa eso en Colombia. Con 19 entradas de partidos al gabinete en 2015-2025, la prueba no tiene potencia para decidirlo.

- (a) Solo un mapa aparte: el semáforo publicado se calcula con w_Y = 0 y se le agrega una marca en las celdas que cambian de banda con el arrastre.
- (b) Entra al ensamble del semáforo con w_Y de 0 a 2, y el semáforo ya lo incluye.
- (c) No se incluye.

*Recomendación:* (a): sin estudio el efecto no es cero, pero su tamaño depende de un parámetro que nadie ha medido, y así el semáforo sigue siendo el de D5 mientras el mapa le dice dónde el arrastre podría cambiar la lectura.

**20. ¿Adónde van los votos de quien se opone a una agenda?**


*Respuesta de Edwin (9-dic):* **Al predominante que no gobierna.** Los adherentes de la contraagenda mueven el voto del partido o coalición con más curules que no está en el gobierno (M5.17, eficiencia e_opo).
*De:* M5, pregunta 1.

*Ejemplo.* Quien apoya la agenda de derechos de las mujeres puede votar por un partido nuevo (eso ya está, con la eficiencia de 0 a 0,33 del voto confesional), pero quien se opone podría votar por la continuidad, por la oposición o por un partido confesional, y ningún estudio colombiano lo dice: el voto cristiano de 2014 no predijo el No del plebiscito de 2016.

- (a) Sin bloque propio: la contraagenda solo cuenta en el voto de las consultas.
- (b) Al bloque confesional, con signo y tamaño sin evidencia.
- (c) Al bloque de continuidad.

*Recomendación:* (a): (b) y (c) escribirían en el modelo una afirmación política que ningún dato respalda.

**21. ¿Debe la tolerancia a saltarse la ley mover el cumplimiento también cuando los tipos de persona están apagados, que es la configuración base?**


*Respuesta de Edwin (9-dic):* **Sí.** La tolerancia de M7 mueve el cumplimiento también con los tipos apagados (M6.28, β_J de cero al techo por definición).
*De:* M6, pregunta nueva.

*Ejemplo.* Con los tipos apagados M6 trata a todos como un solo tipo y la tolerancia no entra a ninguna decisión: aunque en un escenario la tolerancia a evadir impuestos suba de 26 % (Latinobarómetro 2023) a 35 %, el cumplimiento no se mueve. Con los tipos prendidos sí (M6.27), pero esa capa no tiene frecuencias de tipos medidas.

- (a) Solo con los tipos prendidos, como en M6.27: exploración, peldaño 5.
- (b) También en la base, con un coeficiente de la tolerancia sobre el costo moral: no hay estudio de su efecto en Colombia y, sin ningún efecto medido en su clase (M0.6), quedaría en exploración sin cifra y no movería la base.
- (c) Solo como reporte.

*Recomendación:* (a): cumple lo que usted pidió (la tolerancia mueve el cumplimiento) donde hay un mecanismo y no mete en la base un efecto sin estudio; si llega un estudio, pasa a (b).

## 10. Acople aleatorio y copia fractal (8-dic)

Edwin hizo dos pedidos nuevos el 8-dic. Los dos se escribieron como cuatro **operadores** que M10 define una sola vez (M10.A1, M10.F1, M10.F2 y M10.F3, sección G de `docs/motores/M10-coordinador.md`) y que los demás motores usan con las mismas letras. Tienen tres propiedades comunes: (1) un **valor neutro** que devuelve exactamente las ecuaciones del 5-dic (se prueba con la huella de `tools/regresion.js`); (2) **ninguno es libre**: sus parámetros se estiman con su propia muestra o van como rango de sensibilidad (regla 4.5); (3) **hoy ninguno tiene evidencia colombiana** (no hay α, H ni τ medidos, ni dispersión de un efecto entre episodios), así que entran como intervalo «sin evidencia» (peldaño 5) o como exploración: ensanchan las bandas y no deciden el orden de las medidas. Cada uno tiene su **prueba de rechazo**: si la versión nueva no le gana a la de hoy fuera de muestra (bóveda 2013-2024), vuelve a su neutro y queda como prueba de sensibilidad.

### 10.1 A1 · Peso aleatorio de un enlace entre motores

**En palabras.** Hasta hoy lo que un motor le manda a otro llegaba tal cual: un acople «hidráulico». Ahora cada enlace de **conducta** (el receptor reacciona a la variable como señal) llega con un peso ω de media 1 que cambia al azar cada año, con memoria (φ), con un factor común por motor emisor (la fracción ρ_c de su varianza) y con cortes ocasionales: con probabilidad π el enlace se corta ese año y llega el valor neutro v⁰. El receptor usa v^rec = v⁰ + ω·(v − v⁰): pesa el cambio respecto del valor de referencia, que es el neutro del contrato o, si el contrato dice «la serie observada» o «la historia», la corrida base de la misma pareja de parámetros y semilla (así la base no cambia con ω). La escala del peso es la de la variable (la de las cuñas), para que v^rec no salga de su rango y las composiciones sigan sumando 1. Los enlaces **contables** (identidades de plata, presupuesto y población; datos externos de M1; M0; M10; el zoom) llevan σ = 0 siempre. Base y contrafactual comparten los sorteos (semillas pareadas): en la historia las cuñas se calculan por semilla y en los escenarios el resultado sale como bandas.

**Corrección del encargo.** Con cortes, κ = 1/(1 − π) cuando el enlace pasa, y no 1: así la media de ω es 1 (con κ = 1 sería 1 − π). Coincide con el encargo cuando π = 0.

$$
\begin{gathered}
h_e\!\left(v^{\text{rec}}_{e,t}\right)=h_e\!\left(v^{0}_{e,t}\right)+\omega_{e,t}\Big[h_e\!\left(v_{e,t}\right)-h_e\!\left(v^{0}_{e,t}\right)\Big]\ \ \Longleftrightarrow\ \ h_e\!\left(v^{\text{rec}}_{e,t}\right)=h_e\!\left(v_{e,t}\right)+\left(\omega_{e,t}-1\right)\Big[h_e\!\left(v_{e,t}\right)-h_e\!\left(v^{0}_{e,t}\right)\Big]\\[6pt]
\omega_{e,t}=\kappa_{e,t}\,\exp\!\Big(\sigma_e\,z_{e,t}-\tfrac{1}{2}\sigma_e^{2}\Big),\qquad \kappa_{e,t}=\frac{B_{e,t}}{1-\pi_e},\qquad B_{e,t}\sim\text{Bernoulli}\!\left(1-\pi_e\right)\\[6pt]
z_{e,t}=\varphi_e\,z_{e,t-1}+\sqrt{1-\varphi_e^{2}}\,\Big(\sqrt{\rho_c}\,\eta_{i,t}+\sqrt{1-\rho_c}\,\varepsilon_{e,t}\Big),\qquad z_{e,0},\ \eta_{i,t},\ \varepsilon_{e,t}\ \overset{\text{iid}}{\sim}\ \mathcal N(0,1)\\[6pt]
\mathbb E\!\left[\omega_{e,t}\right]=1,\qquad \operatorname{Var}\!\left[\omega_{e,t}\right]=\frac{e^{\sigma_e^{2}}}{1-\pi_e}-1,\qquad \operatorname{Corr}\!\left(\omega_{e,t},\omega_{e,t+k}\right)=\frac{e^{\sigma_e^{2}\varphi_e^{k}}-1}{e^{\sigma_e^{2}}-1}\ \ (\pi_e=0),\qquad \sigma_e=0,\ \pi_e=0\ \Longrightarrow\ v^{\text{rec}}_{e,t}\equiv v_{e,t}
\end{gathered}
$$

**Parámetros** (todos de peldaño 5, rango de sensibilidad hasta que M0 mida la dispersión de su clase, M0.22): σ_e de 0 a 0.5 (neutro 0); φ_e de 0 a 0.9; π_e de 0 a 0.3 (neutro 0); ρ_c de 0 a 0.5. Se calibra σ con la dispersión del efecto entre episodios observados (10 o más por clase); si no hay, rige la regla «sin dato» de M0 y σ queda en 0 en las respuestas, con el intervalo solo en el mapa de exploración. **Prueba de rechazo:** si la cobertura de las bandas fuera de muestra (bóveda 2013-2024) no mejora frente a σ = 0, σ vuelve a 0 (por clase de enlaces).

### 10.2 F1 · Red autosimilar: a quién se copia

**En palabras.** Lo que una unidad copia es un promedio de lo que hacen las demás el año anterior, con pesos que suman 1 y que caen como una potencia de la distancia, (d + d₀)^(−α), anidados en municipio ⊂ subregión ⊂ departamento ⊂ nación con la misma regla en cada nivel. Con α grande solo cuentan los vecinos (el caso de hoy); con α chico, el contagio es nacional. La distancia puede ser geográfica, de red (vías, comercio, migración) o social (cohorte, grupo). Con α → ∞ el interruptor devuelve exactamente la tabla de vecindad de hoy.

$$
\begin{gathered}
I_{i,t}=\sum_{j\neq i}w_{ij}(\alpha)\,s_{j,t-1},\qquad w_{ij}(\alpha)=\big(1-\zeta_i(\alpha)\big)\,W^{0}_{ij}+\zeta_i(\alpha)\,q_{ij}(\alpha),\qquad \sum_{j\neq i}w_{ij}(\alpha)=1\\[6pt]
q_{ij}(\alpha)=\frac{(d_{ij}+d_0)^{-\alpha}\,\mathbf 1\{j\notin\mathcal N_i\}}{\sum_{k\notin\mathcal N_i\cup\{i\}}(d_{ik}+d_0)^{-\alpha}},\qquad \zeta_i(\alpha)=\frac{\sum_{k\notin\mathcal N_i\cup\{i\}}(d_{ik}+d_0)^{-\alpha}}{\sum_{k\neq i}(d_{ik}+d_0)^{-\alpha}},\qquad \mathcal N_i=\{j:\ W^{0}_{ij}>0\}\\[6pt]
\text{anidado:}\ \ d_{ij}=D_{\ell(i,j)},\quad D_{\ell}=D_1\,r^{\ell-1},\quad m_\ell(i)=\frac{\big(b^{\ell}-b^{\ell-1}\big)\big(D_\ell+d_0\big)^{-\alpha}}{\sum_{\ell'=1}^{L}\big(b^{\ell'}-b^{\ell'-1}\big)\big(D_{\ell'}+d_0\big)^{-\alpha}},\qquad \alpha_c=\frac{\ln b}{\ln r}\\[6pt]
\alpha\to\infty\ \Longrightarrow\ \zeta_i\to0,\ \ w_{ij}\to W^{0}_{ij};\qquad \alpha\to0\ \Longrightarrow\ q_{ij}\to\text{uniforme};\qquad \rho\big(w(\alpha)\big)=1,\ \ I_{i,t}\in\big[\min_j s_{j,t-1},\ \max_j s_{j,t-1}\big]
\end{gathered}
$$

**Parámetros:** α de 0,5 a 6 (neutro ∞), d₀ (dato derivado de la estructura territorial, peldaño 1, por calcular), D₁ y r de la distancia de árbol. Pide variación espacial (un panel municipal con eventos en tres o más franjas de distancia) y se confunde con ρ en lo cercano.

### 10.3 F2 · Memoria larga

**En palabras.** Lo que se copia depende de toda la historia, con pesos que caen como una potencia: la diferencia fraccional (1 − L)^δ con δ = H − 1/2, truncada a K años (K = 20, de 10 a 30) y con pesos π_k = Γ(k − δ)/(Γ(k + 1)Γ(−δ)). Para un estado que hoy sigue un AR(1), es un ARFIMA(1, δ, 0); para la adopción de una tecnología o una idea, es un Bass de orden 1 − δ, con los pesos renormalizados para que el techo se conserve. Con δ = 0 (H = 1/2) devuelve el AR o el Bass de hoy.

$$
\begin{gathered}
\big(1-\rho_x L\big)\,(1-L)^{\delta}\,\big(x_t-\mu\big)=\varepsilon_t,\qquad (1-L)^{\delta}=\sum_{k=0}^{K}\pi_k(\delta)\,L^{k},\qquad \pi_0=1,\quad \pi_k=\pi_{k-1}\,\frac{k-1-\delta}{k}=\frac{\Gamma(k-\delta)}{\Gamma(k+1)\,\Gamma(-\delta)},\qquad \delta=H-\tfrac{1}{2}\\[6pt]
x_t-\mu=\rho_x\,y_{t-1}+\varepsilon_t-\sum_{k=1}^{K}\pi_k(\delta)\,\big(x_{t-k}-\mu\big),\qquad y_t=\sum_{k=0}^{K}\pi_k(\delta)\,\big(x_{t-k}-\mu\big),\qquad \pi_k(\delta)\sim\frac{k^{-\delta-1}}{\Gamma(-\delta)},\qquad \sum_{k=0}^{K}\pi_k(\delta)=\frac{\Gamma(K+1-\delta)}{\Gamma(1-\delta)\,\Gamma(K+1)}\\[6pt]
\text{Bass de orden fraccional }(1-\delta):\ \ A_t=f_{\text{Bass}}\!\left(A_{t-1}\right)+\sum_{k=1}^{K}\tilde w_k(\delta)\,A_{t-k},\qquad \tilde w_k=\frac{-\pi_k(1-\delta)}{\sum_{j=1}^{K}\left(-\pi_j(1-\delta)\right)},\qquad f_{\text{Bass}}(A)=\Big(p+q\,\tfrac{A}{m}\Big)\big(m-A\big),\qquad 0\le\delta<\tfrac{1}{2}\\[6pt]
\delta=0\ \Longrightarrow\ \pi_k=0\ (k\ge1),\ \ \tilde w_1=1,\ \tilde w_{k\ge2}=0\ \Longrightarrow\ x_t-\mu=\rho_x\,(x_{t-1}-\mu)+\varepsilon_t\ \ \text{y}\ \ A_t=A_{t-1}+f_{\text{Bass}}(A_{t-1})
\end{gathered}
$$

**Parámetros:** δ de −0,4 a 0,4 (Bass: de 0 a 0,4; neutro 0). Con 57 años el error estándar de δ es de 0,10 a 0,24: no se identifica con series nacionales (con 33 departamentos por 30 años, 0,025 como cota inferior) y se confunde con ρ y con q. Un cambio de régimen imita memoria larga (Diebold e Inoue), así que δ se vuelve a estimar con quiebres en las fechas conocidas.

### 10.4 F3 · Cascadas de cola pesada

**En palabras.** Umbrales heterogéneos sobre la red de F1: una unidad se activa (protesta, conversión religiosa, violencia, retiro de depósitos) cuando su empuje propio más la fracción ponderada de las activas llega a su umbral, y la activación de una sube la de las demás. El tamaño S de las cascadas sigue una potencia, P(S > s) ∝ s^(−(τ−1)), dentro de un rango, y τ se contrasta con los tamaños observados (con el protocolo de Clauset, Shalizi y Newman, 2009: al menos 100 observaciones en la cola). Con η = 0 los umbrales son los de hoy.

$$
\begin{gathered}
a^{(r+1)}_{i}=\max\Big\{a^{(r)}_{i},\ \mathbf 1\Big[\,e_{i,t}+\sum_{j\neq i}w_{ij}(\alpha)\,a^{(r)}_{j}\ \ge\ \theta_i\Big]\Big\},\qquad S_t=\sum_{i}a^{(\infty)}_{i}-\sum_{i}a^{(0)}_{i},\qquad \theta_i\sim F^{\text{umb}}_{\eta}=(1-\eta)\,F^{\text{hoy}}+\eta\,\mathcal U(0,1)\\[6pt]
\nu=(1-\eta)\,\nu_0+\eta,\quad \nu_0=f^{\text{hoy}}\!\big(\bar I\big),\qquad \mathbb P(S>s)\propto s^{-(\tau-1)}\ \ \text{para}\ \ s_{\min}\le s\le s_{\max},\qquad s_{\max}\approx\min\Big\{N,\ \frac{1}{\nu-1-\ln\nu}\Big\}\ \ (\nu<1)\\[6pt]
\nu=1\ \Longrightarrow\ \tau=\tfrac{3}{2}\ \text{(campo medio)};\qquad \tau\le2\ \Rightarrow\ \mathbb E[S]\ \text{diverge};\quad \tau\le3\ \Rightarrow\ \operatorname{Var}[S]\ \text{diverge};\qquad \eta=0\ \Longrightarrow\ \theta_i\sim F^{\text{hoy}}
\end{gathered}
$$

**Parámetros:** η (la proporción de umbrales uniformes que se mezcla con los de hoy) de 0 a 1 (neutro 0); τ̂ de 1,5 a 3,5, que no es un parámetro sino un contraste: sale de la corrida. Con τ ≤ 2 la media del tamaño diverge y con τ ≤ 3, su varianza.

### 10.5 Quién usa qué

| Motor | Operadores | Dónde | Neutro |
|---|---|---|---|
| M0 | Regla de evidencia de los parámetros | M0.22 (y M0.6 de cero al techo) | todos en exploración |
| M10 | Define los cuatro y sortea los pesos | M10.A1, M10.F1, M10.F2 y M10.F3 | σ = 0, π = 0, α = ∞, δ = 0, η = 0 |
| M1 | F1 y F2 | M1.19 y M1.20 (Bass en red con memoria, 33 departamentos) | α = ∞, δ = 0 |
| M2 | A1 | M2.28 (marca «rec» en M2.3 a M2.6, M2.9, M2.11, M2.14, M2.16, M2.22 y M2.23) | σ = π = 0 |
| M3 | ninguno todavía | su documento no se tocó el 8-dic | — |
| M4 | A1, F1 y F3 (F2 no se agrega) | M4.32, M4.10 y M4.33 | σ = π = 0, α = ∞, η = 0 (olas apagadas) |
| M5 | A1, F1, F2 y F3 | M5.18, M5.16, M5.14 y M5.16 | σ = π = 0, α = ∞, δ_I = 0, η = 0 |
| M6 | A1, F1 y F2 | M6.26, M6.24 y M6.25 | σ = π = 0, 1/α = 0, δ = 0 |
| M7 | A1, F1, F2 y F3 | M7.30, M7.26 y M7.28, M7.27 y M7.29 | σ = π = 0, α = ∞, δ = 0, η = 0 |
| M8 | A1, F1 y F3 | M8.27, M8.24 y M8.25 | σ = π = 0; w_Y = 0 (el arrastre) |
| M9 | A1, F1 y F2 | M9.41 (solo en el mapa de exploración), M9.39 y M9.40 | σ = π = 0, 1/α = 0, λ = 0, δ = 0 |
| M11 | A1 en cuatro enlaces; F1 y F3 | M11.17, M11.18 y M11.20; M11.13 (capa de entidades) | σ = π = 0, α → ∞, η = 0 |

### 10.6 Las aristas

De las 106 aristas del contrato, 45 son de conducta y llevan A1 y 61 son contables (sección 5.6). La clasificación está en `datos/acople_aleatorio.json`, que dice de cada una el tipo, el rango de σ, φ y π, qué variables llevan A1 y por qué. Las flechas de choque de M1 llevan A1 desde la respuesta 18 de Edwin (9-dic); hacia el zoom, A1 solo corre en el mapa de exploración.

### 10.7 Qué cuesta y qué falta

A1 y F1 a F3 multiplican las corridas: M10 pide 20 sorteos de los pesos por juego de parámetros (n^A1_s = 20) y 100 semillas para las cascadas de F3 (n^F3_s = 100) en el ensamble reducido de 10 juegos, y suma sus parámetros al cribado de Morris. Falta que M3 declare los pesos que le llegan, que M0 reciba los episodios y los microdatos municipales (CINEP, MinTIC, SIMCI, CNMH, HRDAG y Superfinanciera) y que Steven dé su sí para llamar A1 y los enganches 5 con F1 y F2 desde el corredor del zoom. Nada de esto se probó en el repositorio: son especificaciones, y las pruebas de neutralidad de cada motor (con σ = 0 y π = 0, α = ∞, δ = 0 y η = 0, las ecuaciones de hoy) se hicieron en copias de escritorio fuera de `src/`.

## Cambios del 8-dic

### Qué cambió, por qué y con qué decisión

- **De once a doce motores** (decisión D8 de Edwin): M11, el motor financiero, entra al paso anual en el lugar 8 (entre M4 y M2), con sus 12 variables y 14 aristas; el paso anual pasa a once pasos.
- **Operadores A1 y F1 a F3** (pedido del 8-dic): sección nueva 10; el contrato suma `m0.parametros_a1_f`, `m0.red` y `m10.pesos`; las 106 aristas quedan clasificadas.
- **Decisiones de Edwin** (`docs/DECISIONES-EDWIN.md`): 2 (30 cotejos al azar, M0.18), 3 (la regla fiscal como referencia, M9.38), 4 (compuerta con el límite superior), 5 y 6 (dos órdenes y medidas sin puesto, M10.29 y M10.30), 7 (de cero al techo, M0.6), 8 (mapa de trampas), 9 (términos de M7 sin cifra), 10 (IA como eje, M1.38), 11 (clima creciente, M1.37), 12 (ocho agendas, M7.31), 13 (la tolerancia mueve el cumplimiento, M6.27), 14 (cobertura celular, M4.35), 15 (mapa municipal, M4.34), D6 (desde 1993), D7, D9 (el sello lo guarda Edwin o Steven), D11 (todos los gobiernos) y D12 (creencias experimentales).
- **Cuentas:** de 313 a 369 ecuaciones y de 748 a 950 parámetros; de 132 a 164 variables del contrato; de 17 a 20 huérfanas; de 11 a 12 motores; de 30 a 39 patrones; de 17 a 18 libres en la cadena anual.
- **Sección 9:** las 15 preguntas del 5-dic quedan marcadas como decididas; la lista nueva y consolidada tiene 21 preguntas.

### Para la integración

Los generadores de cada motor y los de esta integración están en la carpeta de trabajo; quien los corra de nuevo sin las correcciones revierte lo hecho. M11 y M3 son los motores que más trabajo piden: M11 no ha pasado la verificación de tres lentes y M3 no tuvo sección del 8-dic.

### Preguntas para Edwin

Las 21 de la parte B de la sección 9.

## Revisión del 9-dic

Revisión hecha a mano sobre lo integrado el 8-dic, con estos resultados:
- **Crédito hacia M2, un solo camino.** El índice Ψ de M2 (año anterior, con ν_Ψ y ζ_Ψ) salió. El crédito llega por los puentes de M11.17 y M11.18 del mismo año (M11 corre en el paso 8, antes que M2): ν_L y ν_N en M2.9, ν_c y ν_H en M2.6. El costo neto de los rescates entra aparte como a^resc_t en la identidad de la deuda (M2.20). El puente hipotecario se llamaba ν_V en M11 y chocaba con ν_V de M2.9; ahora es ν_N.
- **FOGAFIN (2009).** Cifras verificadas en el original (15,4 % del PIB comprometido; 73,7 % recuperado, 11,3 % del PIB). El doble rol se resolvió por partición por variable: la razón recuperado/desembolsado es el ancla de ϱ^rec y el nivel bruto es el patrón reservado 33; el neto sale de la validación.
- **Regla de cero al techo.** θ_IA (M2) pasa a intervalo simétrico, porque ninguna identidad fija su signo. ϖ_O (M1) conserva el signo, pero como supuesto de escenario de la decisión 11 de Edwin, no como efecto.
- **M3.** Se le agregó su parte del 8-dic (no tuvo agente): A1 en cuatro entradas y las tecnologías de M1.38 en exploración.
- **Numeración del paso.** En M4, M5, M9 y M10 lo vigente dice ahora cierre en el paso 10 y zoom en el 11; el historial de «Verificación» quedó como estaba.
- **Eventos.** `eco-crisis-bancaria-1998-2000` entró a `datos/choques_historicos.json`. Los otros tres que propuso M11 quedan pendientes de verificar (las fuentes no coinciden en lo que declaró la C-700; el atado a la DTF lo tumbó la C-383 de 1999).
- **Datos de `tools/q14`.** Los extractos con licencia CC BY-SA 4.0 se quedan en el repositorio; los datos sellados de validación (2021-2024) quedan fuera por `.gitignore`.
- **Comprobado por programa:** cada variable del contrato tiene un solo registro; ninguna lectura del mismo año va contra el orden del paso (las siete aparentes son el cierre y el registro del zoom); las 106 aristas coinciden entre los dos archivos; las 370 ecuaciones tienen su lugar en el paso; los motores embebidos coinciden con `datos/motores/`.
- **Respuesta 18 de Edwin (9-dic): los choques externos de M1 también llevan A1.** Diez flechas de M1 pasan a conducta: el estado de cada choque (precios, tasas, términos de intercambio, clima, desastres, pandemia, migración, ayuda, certificación, tecnología, drones, eventos) llega con el peso aleatorio al término de respuesta del receptor. Siguen con σ = 0 lo que el receptor suma como plata, población o regla (reglas, calendario, contexto, producción, remesas, desembolsos y la ayuda que M3 contabiliza), lo que va al zoom y las lecturas de M10. Para no contar dos veces la dispersión, en esos enlaces el banco entrega el intervalo de la media del efecto (M0.22) y la variación año a año la pone ω; σ sigue en exploración hasta tener 10 episodios por clase. Cuentas nuevas: 55 aristas de conducta y 51 contables; 161 de 401 pares (arista, variable) llevan A1.
