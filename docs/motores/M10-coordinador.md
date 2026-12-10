# M10 · Coordinador: experimentos y medidas

> 5-dic-2026 · Rama `contrafactuales-pnd`, sin commits. Especifica el motor M10 de `docs/ARQUITECTURA-MOTOR.md` (secciones 2.1, 2.2, 2.3, 2.8, 3, 4.2 a 4.5 y 7). Se apoya en `docs/CHOQUES-MOTOR.md`, `datos/matriz_choques.json`, `datos/choques_historicos.json`, `docs/FUENTES-MOTOR.md`, las fichas temáticas T06, T07, T08, T09 y T10, las secciones 11 y 12 de las fichas de plan, `src/experiments.js`, `src/rng.js` y `tools/regresion.js`. No cambia código. Su versión en datos es `datos/motores/M10.json`. El mismo día se corrigió con los hallazgos de tres verificadores (matemática, evidencia, y choques y acople); qué se hizo con cada uno está en «Verificación», al final. El 8-dic se agregaron los operadores A1, F1, F2 y F3 (sección G), la clasificación de las 92 aristas (sección H) y las decisiones de Edwin sobre Q7 (ver «Cambios del 8-dic», al final).

M10 no simula a Colombia: hace funcionar a los demás. Es el «cómo» de cada respuesta: la historia más un Δ, el orden del paso anual, las identidades que se revisan cada año, la atribución, la separación de los choques, la malla de escenarios, las medidas robustas, los emuladores y el presupuesto de corridas. No tiene parámetros libres: sus constantes son decisiones de análisis que se fijan en `datos/patrones.json` antes de calibrar (regla 7 de la sección 4.5).

## Qué resuelve

- **Q1, por qué no funcionaron los planes:** vuelve cada contrafactual de las fichas un «historia + Δ» etiquetado «efecto» o «techo», y lo reparte con valores de Shapley solo entre las causas con efecto medido; el resto sigue como juicio ordinal, sin sumar.
- **Q2a, fuerzas exógenas:** separa la parte de cada grupo de choques exógenos, sin solapes, y la de sus interacciones (Stein y Alpert), deja a los semiendógenos como canal de la política interna y contrasta la dinámica con proyecciones locales.
- **Q6 y Q7, escenarios y medidas:** corre la malla de 3 × 3 × 2 celdas (6 en modo emergente), llama robusta en cada objetivo (riqueza o distribución) a la medida que lo mejora en al menos 80 % de los casos sin subir violencia ni protesta, las ordena por arrepentimiento máximo en dos órdenes separados, uno de riqueza y otro de distribución, deja las medidas sin estudio en la misma tabla y sin puesto, y pide al zoom la diferencia pareada del riesgo de default.
- **Acople y copia (A1, F1, F2 y F3):** define una sola vez el peso aleatorio de un enlace entre motores y los tres operadores de copia de conductas (red autosimilar, memoria larga y cascadas de cola pesada), clasifica las 92 aristas del contrato en contables o de conducta, y dice cómo se reportan sus bandas, cuánto cuestan y cuándo se rechazan (secciones G y H).
- **Todas:** entrega cada cifra partida en contabilidad, efecto medido y dinámica, con su peldaño y la calidad de la dinámica.

## Estado

M10 no tiene un estado que evolucione año a año: guarda lo que necesita para correr, comparar y reportar.

| Símbolo | Qué es | Unidad | Rango | Valor inicial y su fuente |
|---|---|---|---|---|
| $w_{j,t}(\theta,s)$ | Cuña de la serie j en el año t, en la escala $h_j$ de su tipo (M10.1): lo que el motor dueño de la serie no explica. La calcula y la guarda ese motor; M10 lee una copia para sus pruebas y la publica | La de la serie en su escala (niveles, log, logit o log-razón) | Sin límite en esa escala; de vuelta en la escala de la serie, el contrafactual queda en su rango | 0 hasta que existan las series de M0 (`datos/series/`, aún no existen); se calcula en la corrida base de E1, una por juego de parámetros θ y semilla s |
| $w^{\text{niv}}_{j,t}$ | Cuña en niveles: la resta sin transformar (variante de sensibilidad de M10.9) | La de la serie | Sin límite; la variante solo cuenta si el contrafactual queda en el rango de la serie | 0 hasta calcularla en E1 |
| $\bar w_{j}$ | Cuña media del periodo de calibración del motor dueño, en la escala $h_j$; es también la cuña de los años sin dato posteriores al último (escenarios hasta 2040) | La de la serie en su escala | — | Se calcula; periodos $T^{c}$: M2 1970-2005, M3 2000-2015, M4 1993-2012, M5 1994-2014 (ARQUITECTURA-MOTOR §4.2); M6 2005-2012 en cumplimiento y 2004-2014 en confianza, y M7 1996-2012 en creencias (propuestas de sus fichas); M8 no tiene cuñas: se prueba contra sus tres nulos |
| $\omega_{j}$ | Fracción de la variación de la serie que el modelo no explica sin las cuñas año a año, con su intervalo de 90 % por bootstrap por bloques | Fracción | 0 en adelante (pasa de 1 si el modelo lo hace peor que la media); no se define si la serie no varía en $T^{c}$ | Se calcula en la prueba de estructura (M10.6), en niveles y en cambios anuales |
| $\Delta^{(m)}_{j,t}$ | Efecto de la palanca o medida m sobre la serie j | La de la serie | — | 0 en la corrida base (M10.5) |
| $\Delta^{(m)}_{\phi}$ | El mismo efecto con cada forma de la cuña: en la escala de la serie o en niveles, y año a año o congelada | La de la serie | — | Se calcula (M10.9) |
| $\varepsilon_{k,t}$ | Residuo de la identidad k: ejecución, población, desplazamiento, controles, deuda y rango de cada serie | La de la identidad | Debe ser 0 (tolerancia numérica); si no, es un error de código | Se calcula cada año en el paso 10 |
| $\pi(y)$ | Peldaño de la cifra y | Peldaño | 1 a 5 | El de su insumo más débil (ARQUITECTURA-MOTOR §2.2) |
| $q(y)$ | Calidad de la parte de dinámica de la cifra y | Categoría | alta, media o baja | baja, hasta pasar su bóveda y el contraste (M10.19) |
| $\kappa_{m}$ | Parte del efecto de la medida m que depende de efectos débiles: de otro país (peldaño 3), de otro modelo (anclas de peldaño 4) o sin medición (peldaño 5) | Fracción | Normalmente 0 a 1; sale de ese rango si los dos grupos empujan en sentidos opuestos; no se publica si el efecto total no pasa del ruido | Se calcula (M10.18), con $\kappa^{(5)}_m$ (solo peldaño 5) aparte |
| $\phi_{k}$ | Valor de Shapley de la causa k en un plan | La de la salida | — | Sin valor: las fichas de plan traen unas 160 causas con peso ordinal y unos 74 contrafactuales sin etiqueta «efecto» o «techo» todavía (la arquitectura contó 148 y 69 en 14 fichas; la de 1994 suma 12 y 5, conteo de hoy). T08 marca como efecto A6 (peldaño 2, correlacional), A7, A9 y A10 (peldaño 3) y A11 (peldaño 2, cifra [no verificada]); como techo A1 a A5 y A8; y A12 es mixta (techo con el DNP, efecto de segunda mano con Betancur y otros). El Shapley publica el peldaño de cada causa y deja fuera las cifras no verificadas hasta confirmarlas |
| $\hat f_{S}$ | Término de la separación de factores para el grupo de choques S (parte pura o interacción) | La de la salida | — | Se calcula con $2^n$ corridas con sorteos comunes (M10.22) |
| $\chi,\ \chi^{\text{eco}}$ | Participación externa en la variación del crecimiento: con todos los grupos exógenos y, para el contraste con el FAVAR, solo con términos de intercambio, tasa externa y actividad mundial | Fracción | 0 a 1 | Se calcula; contraste publicado: 0,504 en 1986-2011 (FAVAR de Echavarría y otros 2012, Cuadro 1, p. 27) |
| $\text{celda}=(F_g,G_g,C)$ | Celda de la malla de escenarios: favorabilidad y gobernabilidad (las clasifica M5) y confianza (en la escala de la legitimidad L de M6) | Categoría | 18 celdas (3 × 3 × 2) en modo condicionado; 6 (3 × 2) en modo emergente | La define M10.26 con M5.4, la regla de $G_g$ de M5 y M6.15 |
| $R_{m}$ | Robustez de la medida m en cada objetivo o (riqueza Y o distribución D): fracción de casos favorables | Fracción | 0 a 1 | Se calcula (M10.29), con su intervalo de 90 % por bootstrap sobre los juegos θ; vacío para las medidas sin estudio |
| $\mathrm{AR}_{m}$ | Arrepentimiento máximo de la medida m en cada objetivo (y su percentil 90): dos órdenes, uno de riqueza y otro de distribución | Unidades de variación histórica | 0 en adelante | Se calcula (M10.30), con el número de casos y el piso por permutación; vacío para las medidas sin estudio |
| $\hat d_{m}$ | Diferencia pareada del zoom en la tasa de default frente al statu quo | Puntos porcentuales | −100 a 100 | 0 sin medida; referencia del statu quo: 36,4 % de default a 40 trimestres con 800 semillas (ARQUITECTURA-MOTOR §2.3, M9) |
| $\Theta$ | Ensamble de juegos de parámetros con sus semillas | Corridas | 50 × 5 para decidir; 200-300 × 20 al final | Previos de M0 (ARQUITECTURA-MOTOR §4.3) |
| $I(\theta)$ | Implausibilidad de un juego de parámetros | Desviaciones típicas | 0 en adelante | Se calcula en cada ola (M10.39), con el segundo máximo entre criterios |
| $\mu^{*}_{i},\ \sigma_{i}$ | Efectos elementales de Morris: peso e interacción de cada parámetro | Desviaciones típicas de la salida por rango previo del parámetro (normalizado a [0, 1]) | 0 en adelante | Se calculan con 2.640 corridas (M10.36) |
| $S_{i},\ S_{T_i}$ | Índices de Sobol de primer orden y totales | Fracción de la varianza | 0 a 1 (el estimador se recorta a ese rango y lleva su intervalo por bootstrap) | Se calculan sobre el emulador (M10.37) |
| $\hat\beta_{h}$ | Respuesta acumulada a h años estimada con proyecciones locales, por unidad de innovación del choque | La de la salida por unidad de choque | — | Se estima con 1970-2005 (M10.32) |
| $N,\ c,\ \mathcal{B}$ | Corridas, costo por corrida y presupuesto | Corridas; segundos por corrida; horas | — | c sin medir para la cadena; el motor de Steven tarda 0,041 s por partida de 56 años (ARQUITECTURA-MOTOR §2.8); el presupuesto se fija en E0 |
| $\text{der}_{j}$ | Deriva del acople: cuánto cambian las series del motor j al pasar de forzado a acoplado | Desviaciones típicas de cada serie | 0 en adelante | Se calcula al acoplar cada motor, de a pares (M10.42) |
| $\omega_{e,t}$ | Peso aleatorio del enlace de conducta e en el año t (M10.A1): escala lo que llega al receptor de la desviación de la variable respecto de su neutro. Lo sortea M10 por semilla, antes de correr | Adimensional | 0 en adelante, de media 1; con σ = 0 y π = 0 vale 1 siempre | 1 (con σ = 0 y π = 0); con σ > 0, $z_{e,0}\sim\mathcal N(0,1)$ por semilla |
| $z_{e,t}$ | Log-peso estandarizado del enlace e: AR(1) con un factor común por motor emisor (M10.A1) | Adimensional | Estacionario, normal de media 0 y varianza 1 si $\varphi_e<1$ | Un sorteo $\mathcal N(0,1)$ por enlace y semilla |
| $w_{ij}(\alpha)$ | Peso con que la unidad i copia a la j (M10.F1): potencia de la distancia, anidada y normalizada, con la vecindad de hoy como neutro | Adimensional | 0 a 1; las filas suman 1 y $w_{ii}=0$ | $W^{0}$, la vecindad de hoy de cada motor ($\alpha=\infty$) |
| $\pi_k(\delta)$ | Pesos de la diferencia fraccional de orden δ, truncada a K años (M10.F2) | Adimensional | $\pi_0=1$; con $0<\delta<1/2$, $\pi_k<0$ y decrecen como $k^{-\delta-1}$ | 0 para $k\ge1$ (δ = 0) |
| $S_t$ | Tamaño de una cascada del año t: unidades activadas por contagio y no por el empuje directo (M10.F3) | Unidades (o fracción de las N unidades) | 0 a N; con cola pesada la media puede divergir (τ ≤ 2) | Se mide también con los umbrales de hoy (η = 0) |

## Ecuaciones

Cada ecuación dice su tipo y su peldaño. M10 no tiene ecuaciones dinámicas propias: no evoluciona en el tiempo, sino que ordena, mide y compara las de los demás motores. Donde dice «peldaño heredado», la cifra que produce toma el peldaño de su insumo más débil (M10.18); los métodos dicen «sin peldaño», porque su resultado hereda el de sus insumos.

### A. Historia + Δ: las cuñas y sus dos pruebas

**M10.1 · Cuña en la escala de la serie** (identidad · peldaño 1)

$$
w_{j,t}(\theta,s)=h_j\!\left(x^{\text{obs}}_{j,t}\right)-h_j\!\left(f_j\!\left(s^{\text{base}}_{t-1}(\theta,s),\,u^{\text{obs}}_{t};\,\theta,\,\xi_{s}\right)\right),\qquad h_j\in\left\{\text{identidad},\ \ln,\ \operatorname{logit},\ \text{log-razón}\right\}
$$

La cuña es la parte de la serie observada j que el motor dueño de esa serie no explica con su ecuación $f_j$. Se evalúa sobre el estado de la propia corrida base, no sobre el observado, porque el capital, la productividad, la legitimidad o el control no tienen serie; y con los sorteos ξ de la semilla s, así que hay una cuña por juego de parámetros y semilla. Se mide en la escala $h_j$ del tipo de serie: identidad para las que no tienen límite (tasas de crecimiento, balances, inflación), logaritmo para las positivas y los conteos, logit para las fracciones y log-razón para las probabilidades que suman 1. Así, al sumarla en un contrafactual, la serie no puede salir de su rango. La calcula y la guarda el motor dueño; M10 fija la regla y la publica (Chari, Kehoe y McGrattan 2007).

**M10.2 · Cuña en niveles (variante)** (identidad · peldaño 1)

$$
w^{\text{niv}}_{j,t}=x^{\text{obs}}_{j,t}-f_j\!\left(s^{\text{base}}_{t-1},\,u^{\text{obs}}_{t};\,\theta,\,\xi_{s}\right),\qquad x^{(m),\text{niv}}_{j,t}=f_j\!\left(s^{(m)}_{t-1},\,u^{(m)}_{t}\right)+w^{\text{niv}}_{j,t}
$$

La misma resta sin transformar la serie. En una serie positiva, la cuña de M10.1 en logaritmo es la proporcional que pide la arquitectura y esta es la aditiva; en una sin límites las dos coinciden. Sirve solo para medir si el Δ depende de la forma (M10.9): si con ella alguna serie del contrafactual sale de su rango, la variante no cuenta para esa cifra y se dice cuántas veces pasó.

**M10.3 · La base reproduce la historia** (identidad · peldaño 1)

$$
x^{\text{base}}_{j,t}=h_j^{-1}\!\left(h_j\!\left(f_j\!\left(s^{\text{base}}_{t-1},\,u^{\text{obs}}_{t}\right)\right)+w_{j,t}\right)=x^{\text{obs}}_{j,t}\qquad\forall\,j,\ t\in\mathcal{T}^{\text{dato}}_{j}
$$

Con las cuñas año a año, la corrida base es exactamente lo que pasó en cada año con dato: la línea base es la historia. Por eso reproducir la historia no prueba nada (trampa 1) y hacen falta M10.6 y M10.8. En los huecos de una serie (el Gini antes de 2002, la ECP cada dos años) la cuña se interpola entre los años con dato y antes del primero se congela en el primero, como en M6.20. Después del último dato (escenarios hasta 2040) la cuña es la media de calibración $\bar w_j$, no cero, y esos años no tienen «historia».

**M10.4 · Contrafactual y su Δ** (regla · peldaño heredado de su insumo más débil, M10.18)

$$
x^{(m)}_{j,t}=h_j^{-1}\!\left(h_j\!\left(f_j\!\left(s^{(m)}_{t-1},\,u^{(m)}_{t}\right)\right)+w_{j,t}\right),\qquad \Delta^{(m)}_{j,t}=x^{(m)}_{j,t}-x^{\text{base}}_{j,t}
$$

El contrafactual conserva las mismas cuñas, parámetros y semillas, y cambia una palanca m; la respuesta es la diferencia entre las dos corridas (historia + Δ). Con la cuña año a año la base es lo observado; con una forma congelada (M10.9) la base es la corrida congelada, por eso la resta es siempre contra la base de la misma forma. Cada contrafactual va etiquetado «efecto», si su magnitud sale de un estudio con efecto identificado, o «techo», si es la brecha entre dos casos.

**M10.5 · Placebo** (identidad · peldaño 1)

$$
u^{(m)}_{t}=u^{\text{obs}}_{t}\ \ \forall\,t\ \Longrightarrow\ \Delta^{(m)}_{j,t}=0
$$

Una palanca puesta en su valor observado tiene que dar un Δ exactamente cero. Comprueba que las cuñas se cancelan y que las semillas están pareadas.

**M10.6 · Prueba de estructura** (observación · peldaño 4)

$$
\tilde x_{j,t}=h_j^{-1}\!\left(h_j\!\left(f_j\!\left(\tilde s_{t-1},\,u^{\text{obs}}_{t}\right)\right)+\bar w_j\right),\quad \bar w_j=\frac{1}{\lvert T^{c}_{j}\rvert}\sum_{t\in T^{c}_{j}}w_{j,t},\quad \omega_j=\frac{\sum_{t\in T^{c}_{j}}\left(y^{\text{obs}}_{j,t}-\tilde y_{j,t}\right)^{2}}{\sum_{t\in T^{c}_{j}}\left(y^{\text{obs}}_{j,t}-\bar y^{\text{obs}}_{j}\right)^{2}},\quad \omega^{\text{inf}}_{j}>\bar\omega\ \Longrightarrow\ \text{la calidad baja un nivel}
$$

Se corre el modelo sin las cuñas año a año, solo con la cuña media del periodo de calibración $T^{c}$, y se mide qué parte de la variación de la serie queda sin explicar: la serie comparada, $y_j$, va en niveles, como dice la arquitectura, o en cambios anuales si tiene tendencia; se publican las dos formas y se dice cuál decide. Con 20 a 35 años ω̂ es ruidoso, así que lleva su intervalo de 90 % por bootstrap por bloques y la serie baja un nivel de calidad solo si el límite inferior pasa de $\bar\omega$ = 0,5, o si el modelo no le gana a la tendencia lineal del periodo (el nulo de §4.1). Una serie que no varía en $T^{c}$ no tiene ω y se juzga por su nivel; los años sin dato no entran.

**M10.7 · Tendencia de la cuña** (observación · peldaño 4)

$$
w_{j,t}=a_j+\tau_j\,t+e_{j,t},\qquad t_j=\frac{\hat\tau_j}{\widehat{\text{se}}_{\text{NW},b}(\hat\tau_j)},\qquad \lvert t_j\rvert>c^{*}_{j}\!\left(\lvert T^{c}_{j}\rvert,\ \hat\rho_j,\ \alpha^{\text{Holm}}_{\tau}\right)\ \Longrightarrow\ \text{la calidad baja un nivel}
$$

Si la cuña tiene tendencia en el periodo de calibración, el motor deja por fuera algo persistente y sus contrafactuales bajan un nivel, como pide la regla de la cuña grande. Con 15 a 56 años y cuñas persistentes, el valor fijo de 1,96 rechaza «sin tendencia» por puro azar entre 15 y 73 % de las veces. Por eso el error de Newey y West usa un ancho de banda proporcional a la muestra (b fijo, Kiefer y Vogelsang 2005) y el valor crítico c* se calibra por simulación con el AR(1) estimado de cada cuña (ρ̂_j), al nivel $\alpha_{\tau}$ corregido por Holm sobre las series que se prueban. Con menos de 15 años la tendencia solo se reporta como bandera descriptiva.

**M10.8 · Prueba de Δ** (observación · peldaño 2)

$$
\tilde\Delta^{\text{mod}}_{p,y}=\operatorname{mediana}_{\theta,s}\,\Delta^{\text{mod}}_{p,y}(\theta,s)\in\left[\hat\mu_{p,y}-c^{*}_{k}\,\widehat{\text{se}}_{p,y},\ \hat\mu_{p,y}+c^{*}_{k}\,\widehat{\text{se}}_{p,y}\right],\qquad c^{*}_{k}=\begin{cases}1{,}96 & k\le2\ (\text{intervalo de cada estudio})\\ t_{k-1;\,0{,}975} & k\ge3\ (\text{Hartung y Knapp})\end{cases}
$$

Con la misma configuración de cuñas con que responde, el modelo reproduce hacia atrás el efecto de un cambio de política que sí ocurrió (p) sobre un resultado (y), calculado en la misma población que el estudio, y la mediana del ensamble se compara con estimaciones cuasiexperimentales que no se usaron en el banco. Con un solo estudio por resultado (k = 1) no hay metaanálisis: el blanco es el intervalo de 95 % del propio estudio; con dos, el de cada uno. Solo con tres o más estudios del mismo resultado, en la misma unidad, se usan efectos aleatorios (DerSimonian y Laird 1986) con el ajuste de Hartung y Knapp (2001), y se publica también el intervalo de predicción. Mientras falte el error estándar de un estudio, la prueba de ese resultado queda «pendiente» y no cuenta para el criterio 8. Es la única prueba de lo que de verdad se responde, porque ningún patrón mide un Δ.

**M10.9 · Sensibilidad a la forma de la cuña** (regla · peldaño heredado)

$$
\Delta^{(m)}_{\phi}=x^{(m)}_{\phi}-x^{\text{base}}_{\phi},\quad \phi\in\Phi=\{\text{escala anual},\ \text{escala congelada},\ \text{niveles anual},\ \text{niveles congelada}\};\qquad \text{cifra solo si}\ \operatorname{sgn}\tilde\Delta_{\phi}\ \text{es igual en}\ \Phi\ \ \text{y}\ \ \frac{\max_{\phi}\lvert\tilde\Delta_{\phi}\rvert}{\min_{\phi}\lvert\tilde\Delta_{\phi}\rvert}\le\bar r_{\phi}
$$

Cada Δ se calcula con las formas de la cuña (en la escala de la serie o en niveles, y año a año o congelada en su media), siempre contra la base de la misma forma. La regla se aplica a la mediana del ensamble en cada forma, $\tilde\Delta_{\phi}$: sale como cifra solo si tiene el mismo signo en todas y la mayor no pasa de $\bar r_{\phi}$ = 3 veces la menor; se publica además la fracción de casos del ensamble en que cambia de signo. Si en todas las formas la mediana no se distingue de cero, la cifra es «sin efecto detectable», no un bloqueo, y así el placebo pasa. En las series sin límites las dos escalas coinciden y quedan dos formas. Los umbrales (grado de inversión, regla fiscal, default) hacen que la resta no siempre cancele el error (trampa 2).

### B. Paso anual, identidades y azar

**M10.10 · Paso anual** (regla · sin peldaño: es el orden de cómputo)

$$
y^{k}_{t}=F_k\!\left(s^{k}_{t-1},\ \{y^{j}_{t}\}_{j\prec k,\ (j,k)\notin\mathcal{R}},\ \{y^{j}_{t-1}\}_{j\succeq k\ \text{o}\ (j,k)\in\mathcal{R}},\ u_t\right),\qquad \text{M1}\prec\text{M7}\prec\text{M5}\prec\text{M8}\prec\text{M3}\prec\text{M6}\prec\text{M4}\prec\text{M2}\prec\text{registro}\prec\text{M9},\qquad \varrho\!\left(\mathbf{J}\right)<1
$$

Co-simulación de paso fijo anual (Gomes y otros 2018): cada motor usa lo que los anteriores decidieron ese año y lo del año pasado para el resto, sin iterar dentro del año. $\mathcal{R}$ es la lista de lecturas que el contrato declara con rezago aunque el escritor corra antes; hoy, por ejemplo, M6 lee de M3 el bien público efectivo del año anterior. Con esta regla el lazo violencia (M4) → aprobación (M5) → presupuesto (M3) → violencia se cierra en un año, no en dos: M5 lee la violencia del año anterior, y M3 y M4 leen lo del mismo año. Para que tome dos años, como dice la arquitectura (el presupuesto se aprueba el año anterior), el contrato tiene que poner (M5, M3) en $\mathcal{R}$; hoy M3 lee a M5 el mismo año, y la longitud del rezago cambia la estabilidad. Para acoplar, el paso anual linealizado alrededor de la base tiene que ser estable: el radio espectral ϱ de su matriz J, que se estima con pulsos pequeños en cada motor, menor que 1. El orden es una decisión de modelado: se corre al menos un orden alterno como variante de estructura. Con A1, la prueba de estabilidad se repite con los pesos de los enlaces del lazo en su cuantil 99,9 % (M10.A1): un producto de matrices aleatorias puede crecer aunque la matriz promedio sea estable.

**M10.11 · Lo ejecutado no supera lo asignado** (identidad · peldaño 1)

$$
\varepsilon^{\text{ej}}_{g,t}=\max\!\left(0,\ E_{g,t}-A^{\text{vig}}_{g,t}\right)=0\qquad\text{para cada partida } g
$$

En ninguna partida ni nivel de gobierno lo ejecutado (E, de M3) puede pasar de la apropiación vigente ($A^{\text{vig}}$, con adiciones y traslados). No se compara con la apropiación inicial, que sí se puede pasar.

**M10.12 · La población se conserva** (identidad · peldaño 1)

$$
\varepsilon^{\text{pob}}_{t}=\sum_{d}N_{d,t}-\left(N^{\text{obs}}_{t}+\sum_{d}\Delta V_{d,t}\right)=0,\qquad \varepsilon^{\text{desp}}_{t}=\sum_{d}\left(\Delta\text{desp}^{\text{llega}}_{d,t}-\Delta\text{desp}^{\text{sale}}_{d,t}\right)=0
$$

A la escala de M7 (33 departamentos, M7.1): la población de un contrafactual solo se aparta del total observado por la migración externa de más o de menos (ΔV, que trae M1), y el desplazamiento interno de más o de menos (de M4) mueve personas entre departamentos sin crearlas ni destruirlas. Es más exigente que comprobar que los departamentos suman el total, que se cumple por construcción. Los municipios (desde E3) se reparten con la proporción observada del DANE y heredan la prueba.

**M10.13 · Los controles suman 1** (identidad · peldaño 1)

$$
\varepsilon^{\text{ctrl}}_{i,t}=\sum_{(s,k)\in\mathcal{Z}}\pi^{\text{ctrl}}_{i,t}(s,k)-1=0,\qquad \pi^{\text{ctrl}}_{i,t}(s,k)\ge0,\qquad \mathcal{Z}=\left\{E,\ D_I,\ D_C,\ D_O,\ A_I,\ A_C,\ A_O\right\}
$$

En cada departamento o municipio, las probabilidades de los siete estados conjuntos de control de M4 (Estado dominante; disputa o dominio armado de un actor insurgente, contrainsurgente o criminal) suman 1 y ninguna es negativa. Es la π de M4; aquí lleva «ctrl» para no confundirla con el peldaño. Sus cuñas van en log-razón (M10.1), así que no pueden romper la suma ni el signo.

**M10.14 · Identidad de la deuda** (identidad · peldaño 1)

$$
\varepsilon^{\text{deuda}}_{t}=b^{n}_t-\left[\frac{1+i_t}{1+\gamma_t}\,b^{n}_{t-1}+\frac{\sigma^{fx}_{t-1}\,b_{t-1}}{1+\gamma_t}\left(\frac{e_t}{e_{t-1}}-1\right)-pb_t+a_t\right]=0,\qquad b_t=b^{n}_t+F_t
$$

Es la identidad M2.20 de M2, en % del PIB: la deuda neta del fondo de ahorro cambia por los intereses nominales (i) menos el crecimiento del PIB nominal (γ), por la valoración cambiaria de la parte externa ($\sigma^{fx}$, que depende del tipo de cambio e de cada trayectoria y no se congela), por el balance primario (pb) y por la cuña de la deuda $a_t$ (los demás ajustes entre flujo y saldo), que es de M2. Sin el factor (1 + i)/(1 + γ) la versión en proporción del PIB no equivale a la de pesos. En la base $a_t$ es un residuo y ε = 0 por construcción; en un contrafactual $a_t$ queda fija y lo demás se recalcula, de modo que ε detecta que M2 armó su deuda con piezas distintas de las que publica.

**M10.15 · Tolerancia, rango y error de código** (regla · sin peldaño: es método)

$$
\lvert\varepsilon_{k,t}\rvert\le10^{-9}\cdot\max\!\left(1,\ \text{escala}_{k,t}\right)\ \ \forall\,k,t,\qquad x_{j,t}\in\left[\underline{x}_{j},\ \overline{x}_{j}\right]\ \ \forall\,j,t;\qquad\text{si no, la cadena se para y se arregla el código}
$$

Las identidades se cumplen hasta el error de redondeo; la escala de cada una es su término más grande en valor absoluto ese año (la apropiación en M10.11, la población en M10.12, 1 en M10.13 y la deuda del año anterior en M10.14). Además, toda serie de una corrida tiene que quedar en el rango que le da el contrato (regla 3 de §2.1). Una violación es un error de código: la cadena se para y se arregla, no se descarta la corrida, porque descartar solo las que fallan condiciona el resultado y rompe el pareo de la medida con su statu quo. Si alguna vez se tolerara un descarte, se descarta la pareja entera y se publica la tasa por medida. Si la población se redondea a personas enteras, la tolerancia de M10.12 es una persona por departamento.

**M10.16 · Semillas por motor** (regla · sin peldaño: es método)

$$
\text{semilla}_{k,t,i}(s)=\text{mezcla}_{64}\!\left(s,\ \text{id}_{k},\ t,\ i\right),\qquad \text{semilla}_{\text{M9}}(s)=s,\qquad s\ge1,\qquad\text{la misma } s \text{ en todas las ramas de un experimento}
$$

Cada motor nuevo sortea con un flujo propio por año t y unidad i, sacado de la semilla de la partida con una mezcla de 64 bits (splitmix64; Steele, Lea y Flood 2014) y un generador de más estado que mulberry32 (xoshiro128**; Blackman y Vigna 2021), porque mulberry32 tiene un solo ciclo de $2^{32}$ estados y muchos flujos largos pueden traslaparse. Así, prender un motor no cambia los sorteos de los demás, y si una medida cambia cuántos eventos ocurren en un año, el pareo con el statu quo se pierde solo en ese motor, año y unidad, no en el resto de la partida (números aleatorios comunes). El zoom de Steven conserva su generador y su semilla es s misma, porque createWorld usa makeRng(s) con un solo flujo: así la huella no cambia. La semilla 0 se rechaza (makeRng la convierte en 1). En E0 se mide cuántos sorteos consume cada motor por corrida. Desde el 8-dic cada enlace de conducta tiene su propio flujo, $\text{mezcla}_{64}(s,\ \text{id}_e,\ t,\ \text{A1})$, con un factor común por emisor, y F3 sortea sus umbrales una vez por semilla y unidad: el pareo de la medida con su statu quo sigue valiendo y prender A1 no mueve los sorteos de los demás motores.

### C. Cómo sale cada cifra

**M10.17 · Las tres partes de una cifra** (identidad · peldaño por partes: 1 en la contable, el del efecto (2 a 5) y 4 en la dinámica)

$$
\Delta=\underbrace{\left(y^{\text{cont}}-y^{\text{base}}\right)}_{\Delta^{\text{cont}}}+\underbrace{\left(y^{\text{ef}}-y^{\text{cont}}\right)}_{\Delta^{\text{ef}}}+\underbrace{\left(y^{\text{acop}}-y^{\text{ef}}\right)}_{\Delta^{\text{din}}}
$$

Tres corridas parten cada cifra. En la contable la palanca solo mueve identidades y todos los motores quedan forzados con su conducta de la base; en la de efecto se suman los efectos de primera ronda del banco sin propagarlos; en la acoplada todo interactúa. Los rangos de los efectos de $\Delta^{\text{ef}}$ se combinan por muestreo con una distribución fijada antes (triangular sobre bajo, central y alto; uniforme si solo hay bajo y alto, como en el intervalo simétrico de los canales sin evidencia), y se publica el intervalo del 5 al 95 %; no se suman los extremos. Solo la parte de dinámica ($\Delta^{\text{din}}$) lleva calidad. A1 y F1 a F3 solo actúan en la tercera corrida (la acoplada): las dos primeras se calculan con $\omega=1$ y su resultado no cambia con $\sigma$, $\alpha$, $\delta$ ni $\eta$.

**M10.18 · Peldaño de una cifra** (regla · peldaño heredado)

$$
\pi(y)=\max_{\ell\in\mathcal{I}(y)}\pi_{\ell},\qquad \kappa_m=\frac{\frac{1}{2}\big[v_m(\mathcal{G}_{d})-v_m(\varnothing)\big]+\frac{1}{2}\big[v_m(\mathcal{G}_{f}\cup\mathcal{G}_{d})-v_m(\mathcal{G}_{f})\big]}{v_m(\mathcal{G}_{f}\cup\mathcal{G}_{d})-v_m(\varnothing)}
$$

Una cifra vale lo que su insumo más débil (el de peldaño más alto). $\kappa_m$ dice qué parte del efecto de la medida m depende de efectos débiles (grupo $\mathcal{G}_d$: de otro país, peldaño 3; anclas que salen de otro modelo, peldaño 4; y canales sin medición, peldaño 5) frente a los medidos en Colombia y la contabilidad (grupo $\mathcal{G}_f$, peldaños 1 y 2), con el valor de Shapley de dos jugadores para no depender del orden. El denominador es el efecto de los dos grupos juntos menos el de ninguno, que no es cero si la palanca mueve identidades ($\Delta^{\text{cont}}$). Solo se publica si ese denominador pasa del ruido; si no, $\kappa_m$ no está definido. Aparte se publica $\kappa^{(5)}_m$, la parte de los canales sin evidencia, con la misma fórmula.

**M10.19 · Calidad de la dinámica** (decisión · peldaño 4)

$$
q=\begin{cases}\text{alta} & \text{bóveda aprobada},\ \mathcal{H}^{*}\neq\varnothing\ \text{y}\ \left\lvert\Delta^{\text{mod}}_{h}-\hat\beta_{h}\right\rvert\le z_{q}\,\widehat{\text{se}}_{h}\ \ \forall\,h\in\mathcal{H}^{*}\\[6pt] \text{media} & \text{mismo signo en todo el ensamble y en todas las variantes}\\[4pt] \text{baja} & \text{en otro caso}\end{cases}\qquad \mathcal{H}^{*}=\left\{h\le H:\ \lvert\hat\beta_{h}\rvert>z_{q}\,\widehat{\text{se}}_{h}\right\}
$$

Alta exige pasar la bóveda y que la respuesta acumulada del modelo, por unidad de choque, caiga dentro del intervalo de la proyección local (M10.32) en todos los horizontes $\mathcal{H}^{*}$ donde esa proyección se distingue de cero. Si no se distingue de cero en ninguno, la calidad no pasa de media («no distingue de cero»); con 56 años eso suele dejar solo los dos primeros años. El choque es la innovación (el residuo de un AR estimado sobre su serie, no su cambio bruto: con precios de AR(1) de 0,84 a 0,95 la diferencia es un factor de 6 a 20), el modelo recibe la misma senda esperada de ese choque, la variable va en logaritmo del nivel y las dos respuestas son acumuladas. Media, si la dirección se sostiene en todo el ensamble y en las variantes. Baja, en lo demás: muestra mecanismos, no cifras para decidir.

**M10.20 · Cota de coherencia** (regla · peldaño 1)

$$
\frac{Y^{(m)}_{\text{pc},T}}{Y^{\text{ref}}_{\text{pc},T}}\le\bar\rho_{T}=\frac{Y^{\text{Chile}}_{\text{pc},T}}{Y^{\text{obs}}_{\text{pc},T}}\quad(1{,}64\ \text{en 2025};\ 1{,}10\ \text{en 1990}),\qquad P_{\text{acel}}(h)=1-\left(1-p_{\text{acel}}\right)^{h}
$$

Ningún contrafactual puede dejar a Colombia más rica que la brecha observada con Chile en el mismo año T sin quedar marcado «fuera de soporte»; Panamá (2,00 en 2025) es la variante alta. $Y^{\text{ref}}$ es lo observado en la historia y la corrida base en los escenarios, porque después de 2025 no hay dato. La cota no es independiente: la razón de 2025 con Chile también calibra el β de nivel de T08 (O10), así que para trayectorias que parten de esa calibración el tope informa y no prueba (la A8 de T08 da ×1,65). Los techos no se suman. Una medida cuyo contrafactual cumpla la definición de aceleración de Hausmann, Pritchett y Rodrik (2 puntos o más de crecimiento por habitante sostenidos 8 años y al menos 3,5 % después) se marca «improbable»: en América Latina empieza una con probabilidad de 2,48 % al año, o sea 18 % en 8 años y 22 % en 10 (T08, P7 y P8).

### D. Atribución y separación de los choques

**M10.21 · Quién cuenta como externo** (regla · peldaño 1)

$$
\mathcal{E}=\{k:\ \text{clase}_k=\text{exógeno}\},\qquad z^{(S)}_{k,t}=z^{\text{obs}}_{k,t}+h_k\!\left(s^{(S)}_{t-1},\,z^{(S)}_{\mathcal{E},t}\right)-h_k\!\left(s^{\text{obs}}_{t-1},\,z^{\text{obs}}_{\mathcal{E},t}\right)\quad(k\notin\mathcal{E})
$$

Solo los choques que M1 marca como exógenos entran a la separación de Q2a. Una serie semiendógena (EMBI, calificación, certificación, ayuda, precio de la coca) cambia en un contrafactual según su función de respuesta $h_k$ (la de M1.28), con un año de rezago: responde al estado del país y también a los factores exógenos (aversión al riesgo, tasa externa, precios), que tienen que estar entre sus regresores para que lo que queda sea propio; en cada corrida de la separación se recalcula con los valores de referencia de los grupos apagados. Hoy ninguna $h_k$ está estimada (peldaño 5): la serie queda en lo observado, el canal se marca «exploración» y entra con el intervalo simétrico de la regla 5, y la parte externa de Q2a puede quedar subestimada, lo que se marca. El tipo de cambio no es un choque: es salida de M2.

**M10.22 · Separación de factores** (identidad · peldaño 4)

$$
f_S=Y\!\left(\{x^{\text{obs}}_{k}\}_{k\in S},\ \{x^{\text{ref}}_{k}\}_{k\in\mathcal{E}\setminus S};\ \theta,\ s\right),\qquad \hat f_S=\sum_{T\subseteq S}(-1)^{\lvert S\rvert-\lvert T\rvert}f_T,\qquad \sum_{\varnothing\neq S\subseteq\mathcal{E}}\hat f_S=f_{\mathcal{E}}-f_{\varnothing}
$$

Con $2^n$ corridas, cada una con un grupo S de choques exógenos en su valor observado y el resto apagado, sale la parte pura de cada grupo y la de cada interacción (Stein y Alpert 1993). Lo que se reparte es $f_{\mathcal{E}}$ − $f_{\varnothing}$: lo observado menos el mundo sin ningún choque exógeno, no lo observado. «Apagar» es lo que define M1.27 (restar las sorpresas de la ventana del choque y lo que dejaron después) y la variante es el nivel del año anterior al choque; se publican las dos. Los grupos no se solapan y cada serie exógena es de uno solo (tabla en «Reacción a los choques»): la recesión mundial de 2020 es parte de la actividad mundial $y^*$ (el régimen de crisis global $G_t$ de M1), no un factor aparte. Las $2^n$ corridas usan la misma semilla, porque sin sorteos comunes el término de orden más alto tiene un ruido de unas $2^{n/2}$ veces el de una corrida. Se calculan todos los términos, pero se publican los de orden 3 o menos y el resto agregado, con intervalo por bootstrap sobre las semillas.

**M10.23 · Valor de Shapley** (regla · peldaño heredado)

$$
\phi_k=\sum_{S\subseteq K\setminus\{k\}}\frac{\lvert S\rvert!\,\left(n-\lvert S\rvert-1\right)!}{n!}\Big[v(S\cup\{k\})-v(S)\Big],\qquad v(S)=Y(S)-Y(\varnothing),\quad Y(\varnothing)=Y^{\text{obs}},\qquad \sum_{k\in K}\phi_k=v(K)
$$

Reparte el efecto conjunto de las causas de un plan promediando lo que agrega cada una en todos los órdenes posibles (Shorrocks 2013). En Q1, S es el conjunto de causas que se cambian, y v(∅) = 0 porque sin cambiar nada la corrida es lo observado (M10.3); por eso los φ suman v(K). K contiene solo causas con un contrafactual propio etiquetado «efecto» en el banco, con cifras verificadas y canales con evidencia (la regla 5.1 de CHOQUES-MOTOR deja fuera los canales sin evidencia); la matriz de causas de las fichas sigue como juicio ordinal, sin sumar. Se publica con el peldaño de cada causa, 2 o 3 valores de referencia por causa y las interacciones.

**M10.24 · Shapley desde la separación** (identidad · sin peldaño: es método)

$$
\phi_k=\sum_{S\ni k}\frac{\hat f_S}{\lvert S\rvert},\qquad \sum_{k\in\mathcal{E}}\phi_k=f_{\mathcal{E}}-f_{\varnothing}
$$

Las mismas $2^n$ corridas dan las dos cosas: el valor de Shapley es la suma de los términos de la separación en que participa k, con cada interacción repartida por igual entre sus miembros (Harsanyi 1963). Aquí la convención es la de Q2a: S son los choques que quedan en lo observado, y los φ suman $f_{\mathcal{E}}$ − $f_{\varnothing}$. Con la de Q1 (S son los que se cambian) el reparto es el mismo con el signo contrario. Shapley da un número por causa y la separación muestra lo que pesan juntas; se publican juntos.

**M10.25 · Participación externa** (observación · peldaño 4)

$$
\chi_{[t_0,t_1]}=\frac{\sum_{t}\lvert X_t\rvert}{\sum_{t}\lvert X_t\rvert+\sum_{t}\lvert \text{Int}_t\rvert},\qquad X_t=g^{\text{obs}}_t-f_{\varnothing,t},\qquad \text{Int}_t=f_{\varnothing,t}-\bar g,\qquad \chi^{\text{eco}}:\ \mathcal{E}\to\mathcal{E}_{\text{eco}}=\{\text{TI},\ r^{*},\ y^{*}\}
$$

$X_t$ es el crecimiento que explican juntos los choques exógenos e $\text{Int}_t$ el resto (lo propio, lo semiendógeno y las cuñas) alrededor del crecimiento medio. Es la medida «en valor absoluto» del FAVAR de Echavarría y otros (2012), pero el contraste solo es de lo mismo con $\chi^{\text{eco}}$, que apaga únicamente lo que el FAVAR trata como externo: términos de intercambio, tasa externa y actividad mundial, más el riesgo global si M1 entrega el VIX. Con todos los grupos, ENSO, desastres o el éxodo inflarían X. Se publica también con $\text{Int}_t$ sin la cuña (un modelo con cuñas grandes baja χ por construcción) y con intervalo por bootstrap, y se advierte que $X_t$ netea choques opuestos del mismo año.

### E. Escenarios y medidas robustas

**M10.26 · Malla de escenarios** (regla · peldaño 1)

$$
\text{celda}=\left(F_g,\ G_g,\ C\right),\qquad C\in\left\{L^{b},\ L^{a}\right\},\qquad L^{b}=\frac{T^{b}_{i}-a_{\text{ECP}}}{b_{\text{ECP}}},\ \ L^{a}=\frac{T^{a}_{i}-a_{\text{ECP}}}{b_{\text{ECP}}}\quad(\text{M6.15}),\qquad T^{b}_{i}\approx0{,}11,\ \ T^{a}_{i}\approx0{,}23
$$

La favorabilidad $F_g$ (cuota de curules s, margen y denuncia formal de fraude, M5.4) y la gobernabilidad $G_g$ (reformas mayores aprobadas y no caídas sobre presentadas, sin crisis de legitimidad para la alta) son de M5, con sus umbrales (0,50 y 0,35; 2 puntos; 2/3 y 1/3), que M5 fija en patrones.json con su sensibilidad. M10 las lee y define las cajas. La confianza es la legitimidad L de M6, en la escala del índice LAPOP: los dos niveles se dan como observación de la ECP (media de «mucha confianza» en 15 instituciones) y M6.15 los lleva a esa escala. Cada celda es una caja: dentro de ella s, r y L se sortean uniformes, y la parte de la caja que no se observó en 1970-2025 se marca fuera de soporte. En modo condicionado se fijan las 18 celdas; en modo emergente se fijan F y C (6 celdas) y la gobernabilidad sale del modelo. Dos huecos quedan para M5: un gobierno sin reformas mayores presentadas da $G_g$ = 0/0 (esa presidencia no ancla la celda de G), y antes de 1994 no hubo segunda vuelta (el margen es el de la única vuelta).

**M10.27 · Conteo del diseño** (identidad · sin peldaño: es método)

$$
N_{\text{decidir}}=(M+1)\left(C_{\text{cond}}+C_{\text{emer}}\right)\left(n_{\theta}\,n_{s}+V_{\text{OA}}\,n^{\prime}_{\theta}\,n^{\prime}_{s}\right)+2M\,C_{\text{cond}}\,n_{\theta}\,n_{s}+\left(n_{\phi}-1\right)(M+1)\,C_{\text{cond}}\,n^{\prime}_{\theta}\,n^{\prime}_{s}
$$

M medidas más el statu quo, en las 18 celdas del modo condicionado y las 6 del emergente, con el ensamble para decidir (50 × 5) y las variantes de estructura y de datos en un arreglo ortogonal de $V_{\text{OA}}$ filas (18 para hasta 8 factores, 36 para hasta 11) con un ensamble reducido, por fijar en E0. Se suman las dos corridas extra de las tres partes de cada cifra (contable y de efecto, M10.17) y las otras formas de la cuña ($n_{\phi}$ = 4, M10.9) sobre el ensamble reducido. Con 20 medidas, sin variantes y sin las otras formas: 94.500 corridas en el modo condicionado, 31.500 en el emergente y 180.000 de las dos partes extra; 306.000 en total.

**M10.28 · Choques raros como prueba de estrés** (regla · peldaño heredado)

$$
\lambda_k=\frac{n_k}{57}\le\bar\lambda_{\text{raro}}\ \ (n_k\le3)\ \Longrightarrow\ \Delta^{\text{estrés}}_{m,k}=\Delta_m\!\left(k\ \text{en}\ t^{*}\right)-\Delta_m\!\left(\text{sin}\ k\right)
$$

Un choque con tres casos o menos en 1970-2026 (pandemia, El Niño extremo, desastre con 1.000 o más muertos, éxodo masivo, colapso de un régimen de precios, corte abrupto de la ayuda) no se promedia con su frecuencia: se corre como prueba de estrés en una fecha elegida, que M10 le pasa a M1, y el resultado se publica con y sin él, en columna aparte: no entra a $R_m$ ni a $\text{AR}_m$. Los paros nacionales (cuatro, λ = 0,07), las crisis financieras globales (cuatro) y los sismos de magnitud 7 o más (cinco, λ = 0,09) no son raros con el valor central: van como procesos de sus motores (M5 y M1) en los escenarios, y solo con la variante alta de $\bar\lambda_{\text{raro}}$ (cinco casos) pasan a estrés. Cuando los casos vienen agrupados en episodios (paros, certificación), el intervalo de Poisson es más angosto que el real.

**M10.29 · Robustez de una medida** (regla · peldaño heredado)

$$
\begin{gathered}
z^{Y}_{m,\omega}=\mathbf{1}\{\overline{\Delta Y}_{m,\omega}>0\}\,\mathbf{1}\{\overline{\Delta V}_{m,\omega}\le z_{\text{ruido}}\,\widehat{\text{se}}_{V,m,\omega}\}\,\mathbf{1}\{\overline{\Delta P}_{m,\omega}\le z_{\text{ruido}}\,\widehat{\text{se}}_{P,m,\omega}\}\\[4pt]
z^{D}_{m,\omega}=\mathbf{1}\{\overline{\Delta D}_{m,\omega}<0\}\,\mathbf{1}\{\overline{\Delta V}_{m,\omega}\le z_{\text{ruido}}\,\widehat{\text{se}}_{V,m,\omega}\}\,\mathbf{1}\{\overline{\Delta P}_{m,\omega}\le z_{\text{ruido}}\,\widehat{\text{se}}_{P,m,\omega}\}\\[4pt]
R^{o}_m=\frac{1}{\lvert\Omega\rvert}\sum_{\omega\in\Omega}z^{o}_{m,\omega}\ \ge\ \bar R,\qquad o\in\{Y,D\},\qquad m\in\mathcal{M}^{\text{est}}=\{m:\ \kappa^{(5)}_m\neq1\}
\end{gathered}
$$

Un caso ω es una celda, un juego de parámetros y una variante; las diferencias con el statu quo son medias sobre sus semillas pareadas, con su error estándar. Desde el 8-dic (decisión de Edwin, pregunta 5) cada objetivo se juzga por separado. El caso es favorable en riqueza si la medida sube el crecimiento del PIB por habitante (Y), y en distribución si baja el Gini (D), y en los dos sin subir la violencia (V, de M4) ni la protesta (P, de M5; no el estallido del zoom, que es solo diagnóstico) más que el ruido: $z_{\text{ruido}}$ = 2 errores estándar de la media del caso (son los $\nu_V$ y $\nu_P$). La tolerancia va solo en V y P porque son condiciones de «no empeorar»; en Y y D contaría como éxito no mejorar. Una medida es robusta en un objetivo si $R^{o}_m$ ≥ 0,8 y, en el zoom, no sube el default frente al statu quo pareado (M10.31); puede serlo en uno, en los dos o en ninguno, y no hay una robustez conjunta que ordene. $R^{o}_m$ se publica con su intervalo de 90 % por bootstrap sobre los juegos θ y con la sensibilidad al umbral (0,7 a 0,9). Los canales sin evidencia (regla 5.1), y con ellos σ, α, δ y η de A1 y F1 a F3 mientras sean «sin evidencia», no deciden $R^{o}_m$: se calculan en su neutro y solo ensanchan las bandas. Una medida cuyo efecto sobre Y y D pasa solo por canales sin evidencia ($\kappa^{(5)}_m=1$) no se evalúa: va en la misma tabla, sin puesto, con el estudio que haría falta para darle cifra (decisión de Edwin, pregunta 6). Si $\kappa^{(5)}_m$ no está definido porque el efecto no pasa del ruido, la medida sí se evalúa y se ordena (su arrepentimiento saldrá alto). Con F3 prendido, las medias y los errores estándar de V y P se reemplazan por la mediana pareada y su intervalo de bootstrap (cola pesada, M10.F3).

**M10.30 · Arrepentimiento y orden de las medidas** (decisión · peldaño heredado)

$$
\begin{gathered}
\text{reg}^{Y}_{m,\omega}=\frac{\max_{m^{\prime}}\overline{\Delta Y}_{m^{\prime},\omega}-\overline{\Delta Y}_{m,\omega}}{\sigma_Y},\qquad \text{reg}^{D}_{m,\omega}=\frac{\overline{\Delta D}_{m,\omega}-\min_{m^{\prime}}\overline{\Delta D}_{m^{\prime},\omega}}{\sigma_D}\\[4pt]
\text{AR}^{o}_m=\max_{\omega\in\Omega}\text{reg}^{o}_{m,\omega},\qquad \text{AR}^{o,90}_m=\text{P}_{90}\!\left(\text{reg}^{o}_{m,\omega}\right),\qquad \text{orden}^{o}:\ \ m\prec m^{\prime}\iff\text{AR}^{o}_m<\text{AR}^{o}_{m^{\prime}},\qquad o\in\{Y,D\},\ \ m,m^{\prime}\in\mathcal{M}^{\text{est}}
\end{gathered}
$$

El arrepentimiento de una medida en un caso es cuánto le falta frente a la mejor de ese caso en un objetivo, medido en unidades de la variación histórica de ese objetivo. Desde el 8-dic (decisión de Edwin, pregunta 5) hay dos órdenes separados, uno de riqueza (Y) y otro de distribución (D), y no se combinan: no hay pesos ni «el peor de los dos». Como cada orden compara medidas dentro de un solo objetivo, cambiar $\sigma_Y$ o $\sigma_D$ por otro número positivo no cambia ningún orden, solo las unidades en que se publica el arrepentimiento: la escala del Gini (2,0 o 3,1) deja de ser una decisión pendiente y se publican las dos unidades. ΔY es la diferencia en el crecimiento anual medio del PIB por habitante a lo largo del horizonte, y $\sigma_Y$ = 0,94 puntos es la desviación típica de las seis tasas decenales de 1970-2025; ΔD es la diferencia en el Gini al final del horizonte, y $\sigma_D$ va de 2,0 a 3,1 puntos según cómo se mida su variación (sin evidencia). Se usan las medias sobre las semillas de cada caso. Como el máximo crece con el número de casos aunque las medidas sean iguales, se publican siempre el máximo y el percentil 90, con el número de casos usado y un piso por permutación (el arrepentimiento que darían medidas idénticas con el mismo ruido). Se ordenan de menor a mayor (Savage 1951; Lempert, Popper y Bankes 2003). Solo se ordenan las medidas con estudio, $\mathcal{M}^{\text{est}}$ (las que no dependen solo de canales de peldaño 5, $\kappa^{(5)}_m\neq1$): el arrepentimiento se mide contra la mejor de ellas, y las demás medidas van en la misma tabla, sin puesto, con el estudio que haría falta para darles cifra (decisión de Edwin, pregunta 6). Con F3 prendido, las medias de este cálculo son medianas pareadas (M10.F3).

**M10.31 · Diferencia pareada del zoom** (observación · peldaño 4)

$$
\hat d_m=\frac{1}{S}\sum_{s=1}^{S}\left(Q_{m,s}-Q_{0,s}\right)=\frac{c_m-b_m}{S},\qquad \widehat{\text{se}}(\hat d_m)=\sqrt{\frac{1}{S(S-1)}\sum_{s=1}^{S}\left(Q_{m,s}-Q_{0,s}-\hat d_m\right)^{2}},\qquad \lvert\hat d_m\rvert>z_{\text{par}}\,\widehat{\text{se}}\ \Longrightarrow\ \text{se publica}
$$

Q vale 1 si la partida del zoom con la medida m (o con el statu quo, 0) cae en default en 40 trimestres; las dos usan la misma semilla. $b_m$ cuenta las semillas en que la medida evita el default y $c_m$ las que lo causa. El zoom no da probabilidades absolutas: solo esta diferencia, y solo si pasa de dos errores estándar. Con pocas parejas discordantes ($b_m$ + $c_m$ < 25) la aproximación normal publica diferencias que la prueba exacta no respalda (con 4 y 0, p = 0,125): ahí decide la prueba exacta de McNemar (1947). Con varias medidas se aplica la corrección de Holm (1979).

### F. Validación, emuladores y sensibilidad

**M10.32 · Proyecciones locales** (observación · peldaño 2)

$$
y_{t+h}-y_{t-1}=\alpha_h+\beta_h\,\xi^{k}_{t}+\sum_{l=1}^{L}\boldsymbol{\gamma}^{\prime}_{h,l}\,\boldsymbol{\zeta}_{t-l}+e_{t+h},\qquad \xi^{k}_{t}=z^{k}_{t}-\sum_{l=1}^{p}\hat a_{l}\,z^{k}_{t-l},\qquad h=0,\dots,H
$$

La respuesta acumulada a h años de una variable (y, en logaritmo del nivel) a un choque exógeno k con serie anual (términos de intercambio, tasa externa, ONI, entrada de migrantes) se estima con una regresión por horizonte (Jordà 2005), errores robustos a la autocorrelación y controles ζ (rezagos de la variable y del choque). El choque ξ es su innovación, el residuo de un AR(p) sobre su serie z, no su cambio bruto. Es el rival de otra familia: su $\hat\beta_h$ se compara con la respuesta acumulada del modelo a la misma innovación (M10.19).

**M10.33 · Prueba de Diebold y Mariano** (observación · sin peldaño: es método)

$$
d_{s,h,t}=\left(e^{\text{mod}}_{s,h,t}\right)^{2}-\left(e^{\text{riv}}_{s,h,t}\right)^{2},\qquad \text{DM}^{*}_{s,h}=\frac{\bar d_{s,h}}{\sqrt{\hat\Omega_{s,h}/T}}\sqrt{\frac{T+1-2h+h(h-1)/T}{T}}\ \sim\ t_{T-1},\qquad \text{DM}_{\text{conj}}=\frac{\bar d}{\sqrt{\hat\Omega/T}},\quad \bar d=\frac{1}{3H}\sum_{s=1}^{3}\sum_{h=1}^{H}\bar d_{s,h}
$$

Compara los errores de pronóstico del modelo con los del rival (pronóstico condicional con la misma información: VAR o proyecciones locales con los mismos choques y la cuña media), con pérdida cuadrática, una cola y la corrección para muestras pequeñas de Harvey, Leybourne y Newbold (1997). Con los unos 20 años de la bóveda (T ≈ 20) la prueba por serie tiene poca potencia: si el modelo tiene 20 % menos error cuadrático que el rival, pasar en 2 de 3 series ocurre entre 4 y 8 % de las veces. Por eso la compuerta usa la prueba conjunta de las tres series y los horizontes 1 a H = 4, con una varianza de largo plazo que incluye sus correlaciones (en la línea de Giacomini y White 2006), o la razón de errores cuadráticos con intervalo por bootstrap por bloques y un margen fijado antes. La potencia con el T real se simula y se publica antes de abrir la bóveda. «No significativo» quiere decir que no demostró ganar, no que sea peor.

**M10.34 · Umbral de los reservados contra el azar** (regla · sin peldaño: es método)

$$
k^{*}=\min\left\{k:\ \Pr\!\left(X\ge k\right)<0{,}05\right\},\qquad X=\sum_{i=1}^{n}B_i,\ \ B_i\sim\text{Bernoulli}\!\left(p^{0}_i\right);\qquad p^{0}_i=\frac{1}{2}:\ k^{*}(11)=9,\ k^{*}(10)=9,\ k^{*}(8)=7,\ k^{*}(6)=6
$$

Cuántos patrones reservados hay que acertar para que el azar no lo explique. Cada patrón tiene su propia probabilidad de acierto bajo el nulo, $p^{0}_i$, que se calcula con su regla de acierto (signo, magnitud dentro del intervalo, correlación de 0,5 o más), por permutación o simulando el nulo de §4.1; el umbral sale de la binomial de Poisson con esas $p^{0}_i$. Con $p^{0}_i$ = 0,5 para todos salen los números de la arquitectura, cuyo tamaño real es de 1 a 3,5 % (no 5 %) y cuya potencia es baja: un modelo que acierta 80 % de las veces pasa con probabilidad de 0,26 a 0,62. Seis de los once reservados son de M4 y comparten datos: no son independientes, y se documenta. Si el FAVAR de Echavarría y otros entra como reservado, n = 12 y k*(12) = 10; mientras sea propuesta, se cuenta aparte. El criterio viejo, «7 de 10», lo pasa el puro azar 17 % de las veces (cálculo propio: 0,172).

**M10.35 · Estabilidad del orden** (regla · sin peldaño: es método)

$$
\tau_b=\frac{n_c-n_d}{\sqrt{\left(n_0-n_1\right)\left(n_0-n_2\right)}}\ge0{,}7,\qquad n_0=\binom{M}{2}
$$

La tau de Kendall en su versión b, que maneja empates ($n_1$ y $n_2$ son los pares empatados en cada orden; Kendall 1945), entre los órdenes de medidas de dos mitades del ensamble y entre variantes de estructura: $n_c$ son los pares en el mismo orden y $n_d$ los invertidos. Con pocas medidas el umbral no sirve: con 3 o 4, τ ≥ 0,7 exige el orden idéntico, que por azar sale 4 % de las veces con 4. Con menos de 6 medidas se exige que coincidan la mejor y la peor y se publica un intervalo de τ por bootstrap. Un orden estable no prueba que sea correcto: se publica con el rango entre variantes. Desde el 8-dic se calcula por separado en cada uno de los dos órdenes (riqueza y distribución): los dos deben pasar, o ese orden sale sin puesto.

**M10.36 · Cribado de Morris** (observación · sin peldaño: es método)

$$
EE^{(r)}_i=\frac{\tilde Y\!\left(\mathbf{x}^{(r)}+\delta\,\mathbf{e}_i;\,s_r\right)-\tilde Y\!\left(\mathbf{x}^{(r)};\,s_r\right)}{\delta},\qquad \mu_i=\frac{1}{n_{\text{tr}}}\sum_{r}EE^{(r)}_i,\qquad \mu^{*}_i=\frac{1}{n_{\text{tr}}}\sum_{r}\left\lvert EE^{(r)}_i\right\rvert,\qquad \sigma_i=\sqrt{\frac{1}{n_{\text{tr}}-1}\sum_{r}\left(EE^{(r)}_i-\mu_i\right)^{2}},\qquad \hat\varepsilon_{EE}=\sqrt{\frac{1}{2m}\sum_{q=1}^{m}\left(EE^{[b]}_{q}-EE^{[a]}_{q}\right)^{2}}
$$

Mueve un parámetro a la vez a lo largo de $n_{\text{tr}}$ = 20 trayectorias al azar, con la misma semilla $s_r$ en todos los puntos de cada trayectoria; sin eso, el ruido de Monte Carlo infla $\mu^*$, y un parámetro inerte saldría con $\mu^*$ de 0,85 a 1,7 desviaciones. Los parámetros van normalizados a [0, 1] en su rango previo y la salida en desviaciones típicas (Ỹ), así que $\mu^*_i$ se lee como cuánto mueve la salida recorrer el rango del parámetro, y se puede comparar entre salidas. Un parámetro ficticio que no entra al modelo sale, con las semillas comunes, con efecto exactamente 0: prueba que cada punto es determinista y que el pareo funciona, pero no mide el ruido (corregido el 9-dic, al cribar el zoom). El ruido $\hat\varepsilon_{EE}$ se mide repitiendo $m$ ≈ 10 pasos con otro bloque de semillas (bloques $a$ y $b$), sin los parámetros inertes, cuyo efecto es 0 exacto: un efecto es claro si $\mu^*_i > 2\hat\varepsilon_{EE}$ y no se distingue de cero si $\mu^*_i \le \hat\varepsilon_{EE}$ (sin efecto, $\mu^*$ saldría en unas 0,8 $\hat\varepsilon_{EE}$). $\sigma_i$ dice si actúa en interacción o de forma no lineal. Con unos 130 parámetros más el ficticio son 20 × 132 = 2.640 corridas, más unas 20 para el ruido; los 15 a 20 de mayor $\mu^*$ pasan a Sobol y el resto queda en su valor central.

**M10.37 · Índices de Sobol** (observación · sin peldaño: es método)

$$
S_i=\frac{V\!\left(E[Y\mid X_i]\right)}{V(Y)}\approx\frac{\frac{1}{N_{\text{Sob}}}\sum_{j}f(\mathbf{B})_j\left(f(\mathbf{A}^{(i)}_{\mathbf{B}})_j-f(\mathbf{A})_j\right)}{\hat V(Y)},\qquad S_{T_i}=\frac{E\!\left(V[Y\mid\mathbf{X}_{\sim i}]\right)}{V(Y)}\approx\frac{\frac{1}{2N_{\text{Sob}}}\sum_{j}\left(f(\mathbf{A})_j-f(\mathbf{A}^{(i)}_{\mathbf{B}})_j\right)^{2}}{\hat V(Y)}
$$

$S_i$ es la parte de la varianza de la salida que explica el parámetro i solo, y $S_{T_i}$ la que explica con todas sus interacciones; se estiman con dos matrices de muestra, A y B, y las matrices mixtas $\mathbf{A}^{(i)}_{\mathbf{B}}$, una por parámetro (Saltelli y otros 2010; Jansen 1999). Con $N_{\text{Sob}}$ = 1.024 y $d_S$ = 15 a 20 parámetros son $N_{\text{Sob}}(d_S+2)$ = 17.408 a 22.528 evaluaciones, hechas sobre el emulador (con el segundo juego de matrices mixtas serían 32.768 a 43.008). En muestras finitas el estimador puede salir de [0, 1]: se recorta y se publica con su intervalo por bootstrap.

**M10.38 · Emulador gaussiano** (observación · sin peldaño: es método)

$$
\hat Y(\theta_*)=m(\theta_*)+\mathbf{k}_*^{\top}\left(\mathbf{K}+\sigma_n^{2}\mathbf{I}\right)^{-1}(\mathbf{y}-\mathbf{m}),\qquad \hat V(\theta_*)=\max\!\left\{0,\ k(\theta_*,\theta_*)-\mathbf{k}_*^{\top}\left(\mathbf{K}+\sigma_n^{2}\mathbf{I}\right)^{-1}\mathbf{k}_*\right\},\qquad k(\theta,\theta^{\prime})=\sigma^{2}\exp\!\left(-\sum_{l}\frac{(\theta_l-\theta^{\prime}_l)^{2}}{2\ell_l^{2}}\right)
$$

Un proceso gaussiano entrenado con unas 10 corridas por parámetro (hipercubo latino) predice en milisegundos la salida del modelo y su propia incertidumbre en cualquier juego de parámetros; se valida dejando una corrida fuera. La varianza se recorta en 0, porque por redondeo puede salir negativa, y los 22 hiperparámetros (las 20 escalas ℓ, σ² y $\sigma_n^{2}$) se ajustan por máxima verosimilitud con gradiente y varios arranques.

**M10.39 · Implausibilidad** (regla · sin peldaño: es método)

$$
I_p(\theta)=\frac{\left\lvert z_p-\hat Y_p(\theta)\right\rvert}{\sqrt{V^{\text{obs}}_p+V^{\text{disc}}_p+\hat V_p(\theta)}},\qquad I_{(2)}(\theta)>c_I=3\ \Longrightarrow\ \theta\ \text{se descarta}
$$

$I_{(2)}$ es la segunda implausibilidad más alta entre los criterios de calibración (Vernon, Goldstein y Bower 2010). Con el máximo y unos 60 criterios, un juego de parámetros verdadero se descartaría por azar 15 % de las veces; con el segundo máximo, alrededor de 1 %. Cuenta el error de medición, la discrepancia del modelo (con previo estrecho, fijado antes y siempre mayor que 0, así que el denominador no se anula) y el error del emulador. El corte se calibra por simulación con el número efectivo de criterios (dos de la misma serie en años vecinos cuentan como uno); la variante es la implausibilidad multivariada con la covarianza de los criterios y un corte de chi cuadrado. Los criterios categóricos (año exacto, signo) no tienen una I continua: van aparte, como acierto o fallo. Se repite por olas.

**M10.40 · Identificación y parámetros efectivos** (observación · sin peldaño: es método)

$$
\iota=\frac{1}{n_L}\sum_{l=1}^{n_L}\mathbf{1}\left\{\frac{\text{ancho}_{90\%}(\theta_l\mid\text{datos})}{\text{rango previo}(\theta_l)}<0{,}5\right\}\ge0{,}7,\qquad p_{\text{ef}}=\sum_{l:\,V_{\text{prev}}(\theta_l)>0}\max\!\left\{0,\ 1-\frac{V_{\text{post}}(\theta_l)}{V_{\text{prev}}(\theta_l)}\right\}
$$

Al menos 70 % de los libres ($n_L$, sin contar los fijos) debe salir con un intervalo posterior de 90 % menor que la mitad de su rango previo; con un previo uniforme y una posterior normal, eso pide que cada libre aprenda al menos 72 % de su varianza previa. Con 21 libres nominales y 18 patrones de calibración no está mostrado que se pueda: antes de fijar el 0,7 se hacen la recuperación con datos sintéticos y la matriz de sensibilidad parámetro × patrón, y solo quedan libres los que tienen al menos un patrón propio. $p_{\text{ef}}$ cuenta cuántos parámetros aprendió de verdad el modelo (cuánto se encoge su varianza), no cuántos tiene; los términos negativos (previos truncados, posteriores con varios picos) se recortan a 0.

**M10.41 · Presupuesto de corridas** (regla · sin peldaño: es método)

$$
\frac{c\cdot\sum_{e}N_e}{3600\cdot P}\le\mathcal{B},\qquad \text{si se recorta de } n_{\text{plan}} \text{ a } n_{\text{real}} \text{ semillas}:\ \ \text{se}^{\text{MC}}_{\text{real}}=\text{se}^{\text{MC}}_{\text{plan}}\cdot\sqrt{n_{\text{plan}}/n_{\text{real}}}
$$

El costo por corrida (c, en segundos) se mide en E0 y fija cuántas corridas caben en cada etapa con P procesos en paralelo; el presupuesto va en horas. Si no alcanzan, se dice qué se recortó y cuánto crece el error de Monte Carlo (de 20 a 5 semillas, el doble). La fórmula vale para el error de muestreo de las semillas, no para la banda del ensamble de parámetros, que no se encoge así. Un recorte de cómputo nunca se presenta como incertidumbre estadística.

**M10.42 · Deriva del acople** (observación · peldaño 4)

$$
\text{der}_{j}=\frac{1}{\lvert\mathcal{S}_j\rvert}\sum_{x\in\mathcal{S}_j}\frac{1}{\sigma_x}\sqrt{\frac{1}{\lvert T^{c}_{j}\rvert}\sum_{t\in T^{c}_{j}}\left(x^{\text{acop}}_{t}-x^{\text{forz}}_{t}\right)^{2}},\qquad \text{der}_j>\bar d_{\text{acop}}\ \text{en dos intentos}\ \Longrightarrow\ \text{el motor }j\text{ pasa a escenario exógeno}
$$

Es la regla 4 de la arquitectura hecha medida. Cada motor corre primero forzado, con entradas observadas, y solo si reproduce sus patrones se acopla, de a pares; entonces se mide cuánto cambian sus series al recibir lo que calculan los otros, en desviaciones típicas de cada serie, sobre su periodo de calibración y sin cuñas año a año. Si no pasa su prueba forzada, o si su deriva pasa del umbral fijado en patrones.json, en dos intentos se degrada a escenario exógeno: sus salidas se leen como datos o escenarios y no se acopla (la «regla de corte» de la tabla de riesgos). El orden de acople por pares y el umbral se fijan antes, y la deriva se publica con las variantes. Es distinta de $\Delta^{\text{din}}$ (M10.17), que mide el efecto de una palanca.

### G. Operadores de acople y de copia (8-dic-2026)

Cuatro operadores nuevos, que M10 define una sola vez y que los demás motores usan con las mismas letras: **A1** (peso aleatorio de un enlace entre motores), **F1** (a quién se copia, en una red autosimilar), **F2** (memoria larga) y **F3** (cascadas de cola pesada). Los cuatro tienen un valor neutro que devuelve exactamente las ecuaciones del 5-dic (se prueba con la huella), ninguno es libre (regla 4.5: se estiman con su propia muestra o van como rango de sensibilidad) y, hasta que haya datos municipales y episodios, todos entran como intervalo «sin evidencia» (peldaño 5) o como exploración: ensanchan las bandas y no deciden el orden de las medidas (regla 5.1). Estado de cada parámetro (M0.22): (2) estimado con datos colombianos, (3) intervalo «sin evidencia» con techo o (4) exploración, sin cifra. Hoy todos están en (4): en las respuestas valen su neutro y solo el mapa de exploración los recorre; en cuanto M0 les dé un intervalo (casos 2 y 3) entran al ensamble y ensanchan las bandas. Letras: en M10 $\pi$, $\varphi$, $\kappa$ y $\omega$ ya tenían otros usos (peldaño de una cifra $\pi(y)$, forma de la cuña $\varphi\in\Phi$, parte débil de una medida $\kappa_m$, fracción sin explicar $\omega_j$ y caso $\omega\in\Omega$). En los operadores nuevos llevan el subíndice del enlace o del año ($\omega_{e,t}$, $\kappa_{e,t}$, $\varphi_e$, $\pi_e$) y los usos viejos conservan los suyos; los demás motores usan las letras del encargo tal cual.

**M10.A1 · Peso aleatorio de un enlace entre motores** (regla · peldaño heredado; sus parámetros, 5 mientras no haya σ medido)

$$
\begin{gathered}
h_e\!\left(v^{\text{rec}}_{e,t}\right)=h_e\!\left(v^{0}_{e,t}\right)+\omega_{e,t}\Big[h_e\!\left(v_{e,t}\right)-h_e\!\left(v^{0}_{e,t}\right)\Big]\ \ \Longleftrightarrow\ \ h_e\!\left(v^{\text{rec}}_{e,t}\right)=h_e\!\left(v_{e,t}\right)+\left(\omega_{e,t}-1\right)\Big[h_e\!\left(v_{e,t}\right)-h_e\!\left(v^{0}_{e,t}\right)\Big]\\[6pt]
\omega_{e,t}=\kappa_{e,t}\,\exp\!\Big(\sigma_e\,z_{e,t}-\tfrac{1}{2}\sigma_e^{2}\Big),\qquad \kappa_{e,t}=\frac{B_{e,t}}{1-\pi_e},\qquad B_{e,t}\sim\text{Bernoulli}\!\left(1-\pi_e\right)\\[6pt]
z_{e,t}=\varphi_e\,z_{e,t-1}+\sqrt{1-\varphi_e^{2}}\,\Big(\sqrt{\rho_c}\,\eta_{i,t}+\sqrt{1-\rho_c}\,\varepsilon_{e,t}\Big),\qquad z_{e,0},\ \eta_{i,t},\ \varepsilon_{e,t}\ \overset{\text{iid}}{\sim}\ \mathcal N(0,1)\\[6pt]
\mathbb E\!\left[\omega_{e,t}\right]=1,\qquad \operatorname{Var}\!\left[\omega_{e,t}\right]=\frac{e^{\sigma_e^{2}}}{1-\pi_e}-1,\qquad \operatorname{Corr}\!\left(\omega_{e,t},\omega_{e,t+k}\right)=\frac{e^{\sigma_e^{2}\varphi_e^{k}}-1}{e^{\sigma_e^{2}}-1}\ \ (\pi_e=0),\qquad \sigma_e=0,\ \pi_e=0\ \Longrightarrow\ v^{\text{rec}}_{e,t}\equiv v_{e,t}
\end{gathered}
$$

Cada enlace de conducta e (del motor i al motor j, con la variable v) llega al receptor con un peso $\omega_{e,t}$ de media 1 que cambia cada año con memoria y que, con probabilidad $\pi_e$, se corta. Con $\sigma_e=0$ y $\pi_e=0$ el peso vale 1 y el enlace es el hidráulico de hoy. Los enlaces contables (identidades de plata, presupuesto y población) quedan con $\sigma=0$ siempre (sección H). Los parámetros de A1 no son libres: se estiman por clase de enlaces con la dispersión del efecto entre episodios (M0.22) o van como rango de sensibilidad.

- **Qué pesa y contra qué.** $v^{0}$ es el valor neutro de esa entrada en el contrato. Si el contrato dice «la serie observada» o «la historia», $v^{0}_{e,t}$ es la trayectoria de la corrida base de la misma pareja $(\theta,s)$: en los años con dato es lo observado (M10.3) y en los escenarios, la referencia. Entonces la base no cambia con $\omega$ ($\omega$ solo pesa cuánto del cambio respecto de la base le llega al receptor) y el placebo de M10.5 da $\Delta=0$ con cualquier camino de $\omega$. Si el neutro es una constante (el multiplicador del voto de M8 vale 1, el del territorio 0 y la razón de momios del desvío de M6 vale 1), la base sí cambia con $\omega$ por semilla y la cuña la absorbe (M10.1 ya es por semilla). La escala $h_e$ es la del tipo de la variable (identidad, logaritmo, logit o log-razón), la misma de las cuñas: con identidad es la fórmula $v^{\text{rec}}=v^{0}+\omega\,(v-v^{0})$; con las otras, $v^{\text{rec}}$ no sale de su rango y una composición que suma 1 sigue sumando 1. Una variable discreta (0 o 1, lista, partición) no se pondera: llega intacta y se pondera el término de respuesta que produce en el receptor. El receptor usa $v^{\text{rec}}$ en sus ecuaciones de conducta; el emisor y sus cuentas no cambian. Se escribe con $(\omega-1)$ y, con $\omega=1$, el código devuelve $v$ sin pasar por la escala $h_e$ (interruptor): el neutro es idéntico bit a bit, sin el redondeo de ir y volver de un logaritmo o un logit. En un corte el receptor ve $v^{0}$; en un canal de stock puede justificarse que vea el último valor recibido ($v^{\text{rec}}_{e,t}=v^{\text{rec}}_{e,t-1}$): cada motor declara cuál usa, y con $\pi=0$ no importa.
- **Discretización.** El paso es anual, como el del conjunto (M10.10). $z$ es la discretización exacta a un año de un proceso de Ornstein y Uhlenbeck de media 0 y varianza 1, $\mathrm{d}z=-\lambda z\,\mathrm{d}t+\sqrt{2\lambda}\,\mathrm{d}W$, con $\varphi=e^{-\lambda}$ (vida media de $\ln2/\lambda$ años: 1 con $\varphi=0{,}5$ y 6,6 con $\varphi=0{,}9$). El peso se sortea una vez por enlace y año, para todos los años de la corrida y antes de correr; el receptor usa $\omega_{e,t}$ en el año en que lee la variable, aunque lea la del año anterior.
- **Dimensiones y cotas.** $\omega$, $z$, $\eta$, $\varepsilon$, $\sigma$, $\varphi$, $\rho_c$ y $\pi$ no tienen unidad; $v^{\text{rec}}$ tiene la de $v$. Cotas: $\sigma_e\ge0$; $0\le\varphi_e<1$ (con $\varphi_e=0$ el peso no tiene memoria); $0\le\rho_c\le1$ ($\rho_c=0$: cada enlace sortea solo; $\rho_c=1$: todos los de un emisor se mueven juntos); $0\le\pi_e<1$. $\omega\ge0$ siempre: A1 escala el efecto y lo anula en un corte, pero nunca le cambia el signo. Con $\pi_e=0$ el peso queda entre 0,84 y 1,17 en 90 % de los años con $\sigma=0{,}1$, entre 0,58 y 1,57 con 0,3 y entre 0,39 y 2,01 con 0,5 (cálculo propio). Cuando un enlace con cortes pasa, pesa $1/(1-\pi_e)$ veces lo que pesaría sin ellos: 1,43 con $\pi_e=0{,}3$.
- **Por qué la media es 1 y cuál es la varianza.** Dos correcciones la dejan en 1. El factor $-\sigma^{2}/2$ cancela el sesgo de la exponencial ($\mathbb E\,e^{\sigma z}=e^{\sigma^{2}/2}$). Y $\kappa$ vale $1/(1-\pi)$ cuando el enlace pasa, no 1, porque el $\beta$ que estima un estudio ya promedia los años en que el enlace no funcionó: con $\kappa=1$ la media sería $1-\pi$ y el efecto central bajaría. La forma del encargo («$\kappa=1$ si no se corta») coincide con esta cuando $\pi=0$. La varianza es $e^{\sigma^{2}}/(1-\pi)-1\approx(\sigma^{2}+\pi)/(1-\pi)$: con cortes mandan los cortes (con $\sigma=0{,}2$ y $\pi=0{,}3$ el coeficiente de variación pasa de 0,20 a 0,70). Con un receptor lineal, media 1 del peso es media igual del efecto; con uno no lineal (umbrales, logit) no, por la desigualdad de Jensen: la mediana de la respuesta se mueve, y por eso se publican la mediana y la banda, no solo la media. La media, la varianza, la autocorrelación y la correlación entre enlaces del mismo emisor ($\rho_c$) se comprobaron con $10^{5}$ a $4\cdot10^{5}$ caminos: la media sale entre 0,9997 y 1,0025 y lo demás coincide con las fórmulas.
- **Estabilidad.** (i) $\varphi_e<1$ vuelve a $z$ estacionario con varianza 1 desde el primer año ($z_{e,0}\sim\mathcal N(0,1)$); (ii) todos los momentos de $\omega$ existen: $\mathbb E[\omega^{p}]=e^{p(p-1)\sigma^{2}/2}/(1-\pi)^{p-1}$; (iii) el lazo entre motores se prueba con los pesos de sus enlaces en el cuantil 99,9 %, $\omega^{\text{alto}}_e=e^{3{,}09\,\sigma_e-\sigma_e^{2}/2}/(1-\pi_e)$ (4,1 con $\sigma=0{,}5$ y $\pi=0$): el radio espectral del paso anual (M10.10) debe seguir menor que 1 con ellos. El radio espectral con el peso medio no basta, porque un producto de matrices aleatorias puede crecer aunque la matriz promedio sea estable. Si no pasa, el enlace se acopla con el $\sigma$ más alto que pase y se publica ese $\sigma$ efectivo.
- **Con historia + Δ.** $\omega$ es parte de los sorteos $\xi_s$ de la semilla $s$ (M10.1). Cada enlace usa su propio flujo, sacado con la mezcla de M10.16: $\text{semilla}_{e,t}(s)=\text{mezcla}_{64}(s,\ \text{id}_e,\ t,\ \text{A1})$, y el factor común de un emisor $i$ con $\text{mezcla}_{64}(s,\ \text{id}_i,\ t,\ \text{A1}\eta)$. La base y todos los contrafactuales de una semilla usan el mismo camino de $\omega$ (semillas pareadas): el $\Delta$ de cada semilla es la respuesta de la medida a ese acople, y el pareo no se pierde si la medida cambia cuántos eventos ocurren. La cuña (M10.1 y M10.3) queda igual y por pareja $(\theta,s)$: no cambia con $\omega$ en los enlaces de neutro observado y se recalcula por semilla en los de neutro constante. M10.5 (placebo) y M10.9 (formas de la cuña) valen sin cambio, con los mismos caminos. La prueba de estructura (M10.6) se corre con $\sigma=0$ y con $\hat\sigma$, y se publica cuánto sube la fracción sin explicar $\omega_j$ de cada serie.
- **En las tres partes de cada cifra.** A1 no toca la contabilidad ni el efecto medido. La corrida contable deja todos los motores forzados con su conducta de la base y la de efecto suma los efectos de primera ronda sin propagarlos: en las dos, $\omega=1$ y la cifra es idéntica con $\sigma=0$ o con $\sigma>0$ (prueba de invariancia). Todo lo de A1 cae en $\Delta^{\text{din}}$, la única parte que lleva calidad (M10.19): la calidad alta compara la mediana pareada del modelo, no su media, con la proyección local. Si el efecto de un enlace viene de un metaanálisis (M0.5), el banco entrega el intervalo de la media y $\sigma$ sale de la heterogeneidad $\hat\tau$, para no contar dos veces la dispersión entre contextos (M0.22). Mientras $\sigma$ sea «sin evidencia», la cifra que depende de él queda en peldaño 5 si su índice total de Sobol pasa el umbral de M0.8, y esa parte entra a $\kappa^{(5)}_m$ (M10.18).
- **Cómo se reportan las bandas.** Para cada caso (celda, juego de parámetros, variante) el $\Delta$ se calcula por semilla, pareado con la base. La banda es el intervalo entre los percentiles 5 y 95 de esos $\Delta$ sobre juegos y semillas, no una media más o menos errores estándar. Se publican siempre dos: con $\sigma=0$ y con $\sigma$ en su intervalo (cuando M0 le da uno, casos 2 y 3 de M0.22; mientras esté en exploración, que es hoy, el intervalo corre en un mapa aparte y sin cifras para decidir), y la razón de anchos $W_{90}(\sigma)/W_{90}(0)$, para que se vea cuánto de la banda es acople aleatorio; la parte de la varianza que le toca al grupo $\{\sigma,\varphi,\pi,\rho_c\}$ sale de los índices de Sobol por grupo (M10.37). Mientras $\sigma$ sea «sin evidencia» (regla 5.1), $R_m$ y $\text{AR}_m$ se calculan con $\sigma=0$ y solo las bandas se ensanchan; la tabla de medidas lleva las dos columnas.
- **Costo en corridas.** Sortear los pesos cuesta un vector de normales por enlace y año, despreciable frente a una corrida; lo que cuesta es que la varianza que agregan pide más semillas: de $n_s=5$ a $n^{\text{A1}}_s=20$ por juego de parámetros, el mismo $n^{\text{fin}}_s$ del ensamble final (con 5 semillas el error de Monte Carlo es el doble, M10.41). Con $M=20$ medidas, 18 + 6 celdas y $n_\theta=50$, M10.27 pasa de 306.000 corridas a 1.224.000 (cuatro veces: 378.000 en las celdas condicionadas, 126.000 en las emergentes y 720.000 de las dos partes extra), que son 14 h a 0,041 s por corrida y 340 h a 1 s. La prueba de rechazo corre además la bóveda con $\sigma=0$ y con $\hat\sigma$: $2\times50\times20=2.000$ corridas por serie, despreciable.
- **Qué se identifica y qué no.** $\sigma_e$ de un enlace solo no se identifica: se estima por clase de enlaces (mecanismo y receptor) con la dispersión del efecto entre episodios, descontado el error de medida (M0.22), y hacen falta al menos 10 episodios por clase. En una simulación (cálculo propio, error relativo de 0,15 por episodio, 4.000 réplicas) el $\hat\sigma$ de una clase con $\sigma=0{,}3$ queda entre 0,00 y 0,53 con 3 episodios, entre 0,03 y 0,47 con 6, entre 0,14 y 0,43 con 10 y entre 0,19 y 0,40 con 20 (percentiles 5 y 95); si $\sigma=0$, más de la mitad de las veces sale 0 y el percentil 95 va de 0,12 a 0,21. $\varphi$ y $\rho_c$ no se identifican con la dispersión entre episodios: piden la serie anual del efecto o los residuos de varios enlaces del mismo emisor, y quedan como rango de sensibilidad. $\pi$ se estima por conteo (con 0 episodios sin efecto en $n$, $\pi\le3/n$). Un episodio de $L$ años promedia $\omega$, así que su dispersión es menor que la de un año: el factor $g(\varphi,L)$ de M0.22 lo corrige con $\varphi$ en su rango.

**Pruebas de rechazo de M10.A1.**

- **Cobertura fuera de muestra.** En la bóveda (2013-2024) la cobertura de 90 % de las bandas con $\hat\sigma$ no mejora frente a $\sigma=0$: $\sigma$ vuelve a 0, por clase de enlaces (si ninguna mejora, A1 queda apagado). «Mejorar» pide las dos cosas: la cobertura más cerca de 0,90 y el puntaje de intervalo de Gneiting y Raftery (M0.19, $\alpha=0{,}10$) más bajo, con el intervalo de 90 % de la diferencia, por bootstrap por bloques, fuera de cero. Con 12 años la potencia es baja: se simula y se publica antes de abrir la bóveda (como en M10.33), y «no mejora» quiere decir que no demostró mejorar, no que empeore.
- **Neutro exacto.** Con $\sigma=0$ y $\pi=0$, $v^{\text{rec}}\equiv v$ bit a bit y no se consumen sorteos: la huella de `tools/regresion.js` no cambia.
- **Media 1.** En $10^{5}$ caminos, $\lvert\bar\omega-1\rvert$ es menor que 3 errores estándar efectivos (con $n(1-\varphi)/(1+\varphi)$ observaciones independientes).
- **Invariancia contable.** La corrida contable y la de efecto dan lo mismo con $\sigma>0$ y con $\sigma=0$, y las identidades (M10.11 a M10.14) siguen dentro de la tolerancia (M10.15).
- **Pareo.** El camino de $\omega$ de la base y el de cada contrafactual de una semilla tienen la misma huella, y un placebo da $\Delta=0$.
- **Recuperación sintética de $\sigma$.** Con episodios simulados de $\sigma$ conocido, la regla de M0.22 recupera $\sigma$ dentro del intervalo esperado, y no se aplica con menos de 10 episodios por clase.
- **Estabilidad con pesos altos.** El radio espectral del paso anual es menor que 1 con los pesos del lazo en su cuantil 99,9 %.

**M10.F1 · Red autosimilar: a quién se copia** (regla · peldaño 5 mientras α no esté medido; 3 con un estudio de otro país (rango doble); 2 con un panel municipal colombiano)

$$
\begin{gathered}
I_{i,t}=\sum_{j\neq i}w_{ij}(\alpha)\,s_{j,t-1},\qquad w_{ij}(\alpha)=\big(1-\zeta_i(\alpha)\big)\,W^{0}_{ij}+\zeta_i(\alpha)\,q_{ij}(\alpha),\qquad \sum_{j\neq i}w_{ij}(\alpha)=1\\[6pt]
q_{ij}(\alpha)=\frac{(d_{ij}+d_0)^{-\alpha}\,\mathbf 1\{j\notin\mathcal N_i\}}{\sum_{k\notin\mathcal N_i\cup\{i\}}(d_{ik}+d_0)^{-\alpha}},\qquad \zeta_i(\alpha)=\frac{\sum_{k\notin\mathcal N_i\cup\{i\}}(d_{ik}+d_0)^{-\alpha}}{\sum_{k\neq i}(d_{ik}+d_0)^{-\alpha}},\qquad \mathcal N_i=\{j:\ W^{0}_{ij}>0\}\\[6pt]
\text{anidado:}\ \ d_{ij}=D_{\ell(i,j)},\quad D_{\ell}=D_1\,r^{\ell-1},\quad m_\ell(i)=\frac{\big(b^{\ell}-b^{\ell-1}\big)\big(D_\ell+d_0\big)^{-\alpha}}{\sum_{\ell'=1}^{L}\big(b^{\ell'}-b^{\ell'-1}\big)\big(D_{\ell'}+d_0\big)^{-\alpha}},\qquad \alpha_c=\frac{\ln b}{\ln r}\\[6pt]
\alpha\to\infty\ \Longrightarrow\ \zeta_i\to0,\ \ w_{ij}\to W^{0}_{ij};\qquad \alpha\to0\ \Longrightarrow\ q_{ij}\to\text{uniforme};\qquad \rho\big(w(\alpha)\big)=1,\ \ I_{i,t}\in\big[\min_j s_{j,t-1},\ \max_j s_{j,t-1}\big]
\end{gathered}
$$

Lo que una unidad copia es un promedio de lo que hacen las demás en el año anterior, con pesos que suman 1 y caen como una potencia de la distancia, anidados en municipio ⊂ subregión ⊂ departamento ⊂ nación con la misma regla en cada nivel. Con $\alpha$ grande solo cuentan los vecinos de hoy; con $\alpha$ chico, el contagio es nacional. F1 es el operador de copia de la adopción de tecnologías e ideas (M7), los umbrales de protesta (M5), el reproche de los pares y la norma de la informalidad (M6), el contagio de la violencia (M4) y la conversión religiosa (M7).

- **Qué copia cada unidad.** $s_{j,t-1}$ es el estado del año anterior de la unidad $j$ en el proceso que se copia; $I_{i,t}$ es un promedio ponderado de lo que hacen las demás. $d_{ij}$ puede ser geográfica (km entre centroides), de red (vías, comercio o migración) o social (cohorte o grupo). Con la distancia de árbol ($d_{ij}=D_{\ell(i,j)}$, la del nivel más bajo que comparten $i$ y $j$) la regla es la misma en cada nivel, y las otras distancias entran construyendo el árbol por agrupación jerárquica.
- **Discretización.** Las unidades son los municipios (unos 1.100), sus subregiones, los 33 departamentos y la nación; $d_{ij}$ se mide entre centroides (o entre nodos de la red o del grupo) y la influencia usa el estado del año anterior $s_{j,t-1}$, como todo lo que se copia en el paso anual: no hay lazo en el mismo año. La potencia es continua en $d$; la jerarquía la discretiza en $L$ niveles con una distancia $D_\ell$ por nivel.
- **Neutro: la vecindad de hoy.** $W^{0}$ es la matriz de vecindad que hoy usa cada motor (contigüidad, la misma subregión o un grafo propio; cada motor escribe cuál). El peso se reparte entre un cercano, que conserva la forma de $W^{0}$ y pesa $1-\zeta_i$, y un lejano, que sigue la potencia: $\zeta_i(\alpha)$ es la fracción de la masa $\sum_k(d_{ik}+d_0)^{-\alpha}$ que cae fuera de la vecindad. Con $\alpha\to\infty$ la masa lejana se anula y $w=W^{0}$ exacto (en el código, el interruptor $\alpha=\infty$ usa $W^{0}$ y no calcula potencias); con $\alpha\to0$ la parte lejana es uniforme (contagio nacional). Si los vecinos de hoy están a la misma distancia (distancia de árbol), la mezcla es la forma del encargo, $w_{ij}\propto(d_{ij}+d_0)^{-\alpha}$ normalizada; la mezcla solo cambia la forma dentro de la vecindad, para que el neutro sea exacto aun si la de hoy no es uniforme. Si un motor hoy copia del promedio nacional, lo dice y su neutro es su caso.
- **Dimensiones y cotas.** $\alpha$ es adimensional y positivo; $d_{ij}$ y $d_0$ van en la misma unidad (km o saltos); $d_0>0$ ablanda la potencia para que dos unidades pegadas no pesen infinito y solo importa en la parte cercana ($w$ depende de $d/d_0$). Los pesos son no negativos, suman 1 por fila y $w_{ii}=0$. $\alpha_c=\ln b/\ln r$ es la dimensión de la jerarquía ($b$ hijos por bloque, $r$ el cociente entre las distancias de dos niveles): con $\alpha<\alpha_c$ cada escala pesa más que la anterior (manda lo lejano: contagio nacional); con $\alpha>\alpha_c$ manda lo cercano; en $\alpha=\alpha_c$ cada escala pesa lo mismo para distancias mucho mayores que $d_0$. Coincide con el exponente de Kleinberg (2000), que es la dimensión. Para la geografía plana $\alpha_c\approx2$. En un árbol de prueba de 64 unidades ($b=4$, $r=2$, $\alpha_c=2$) la masa de los tres anillos es 0,24, 0,34 y 0,42 con $\alpha=2$ (la de los más lejanos crece porque hay más unidades) y 0,83, 0,15 y 0,02 con $\alpha=6$ (cálculo propio).
- **Estabilidad.** $W(\alpha)$ es no negativa y estocástica por filas: su radio espectral es 1 para todo $\alpha$, $I_{i,t}$ queda entre el mínimo y el máximo de $s_{j,t-1}$ y no amplifica; no agrega inestabilidad frente a la vecindad de hoy (también estocástica por filas). Lo que cambia es la velocidad con que se mezcla el sistema: el segundo valor propio $\lambda_2(\alpha)$ sube con $\alpha$ (0,02, 0,19, 0,44, 0,85 y 0,997 con $\alpha=0$, 1, 2, 4 y 8 en el árbol de prueba): con $\alpha$ chico lo que pasa en un lugar llega a todos en un paso. La estabilidad del lazo (M10.10) se vuelve a medir con el $\alpha$ de cada juego de parámetros.
- **Con historia + Δ.** F1 no sortea nada ($\alpha$ es una coordenada de $\theta$), así que no agrega semillas: la cuña es por pareja $(\theta,s)$ y cambia con $\alpha$, y el $\Delta$ de una medida conserva el $\alpha$ de su juego. Lo que sí cambia es lo que viaja: una medida que mueve a una unidad ahora llega con peso a las lejanas, no solo a las vecinas.
- **En las tres partes de cada cifra.** Solo en la dinámica: la contabilidad y el efecto medido no usan la red, y su invariancia se prueba con $\alpha$ en cualquier valor. Un $\alpha$ sin evidencia pasa la cifra a peldaño 5 si su índice total de Sobol pasa el umbral de M0.8, y esa parte entra a $\kappa^{(5)}_m$.
- **Cómo se reportan las bandas.** $\alpha$ entra al ensamble $\Theta$ como una coordenada más cuando M0 le da un intervalo (casos 2 y 3 de M0.22; en exploración, que es hoy, solo corre en el mapa de exploración) y se reporta el grupo $\{\alpha,d_0\}$ con sus índices de Sobol; no decide $R_m$ ni $\text{AR}_m$ mientras sea «sin evidencia» (esas se calculan con $\alpha=\infty$).
- **Costo en corridas.** Sin corridas extra: $\alpha$ es una coordenada de $\Theta$. Por corrida, el cálculo anidado cuesta $O(N\,L)$ por variable y año, con $N\approx1.100$ municipios y $L=3$ niveles: unas 4.400 operaciones, frente a unas 6.600 de una vecindad de 6 vecinos y 1,2 millones de la matriz completa ($N^{2}$). La forma completa no sirve; la anidada sí, y es exacta con distancia de árbol (diferencia de $10^{-17}$ en el árbol de prueba). En el cribado de Morris y en el emulador entra un $\alpha$ por cada proceso que copia (hasta 6): +120 corridas de Morris (20 trayectorias por 6) y unas 60 de entrenamiento del emulador.
- **Qué se identifica y qué no.** $\alpha$ pide variación espacial: con series nacionales no existe. Con un panel municipal (hoy sin cargar: CINEP, MinTIC, SIMCI, CNMH y HRDAG, Superfinanciera, cuando lleguen) se estima con el correlograma espacial por franjas de distancia, y hacen falta eventos en al menos 3 franjas. $d_0$ se fija con los datos (mediana de la distancia al vecino más cercano) y no se estima, porque en la parte cercana se confunde con $\alpha$. $W^{0}$ no se estima: es la de hoy. Mientras no haya panel, $\alpha$ entra como intervalo sin evidencia (peldaño 5) o, si un estudio de otro país mide cómo cae una influencia con la distancia, como peldaño 3 con el rango doble.

**Pruebas de rechazo de M10.F1.**

- **Neutro y normalización.** $\alpha\to\infty$ da $W^{0}$ (diferencia máxima de $10^{-9}$ con $\alpha=40$ en el árbol de prueba; exacta con el interruptor); las filas suman 1 con error menor que $10^{-12}$; el anidado iguala al completo con distancia de árbol.
- **Fuera de muestra.** Si $W(\hat\alpha)$ no le gana a $W^{0}$ fuera de muestra (bóveda 2013-2024, error de pronóstico a un año por unidad, prueba de Diebold y Mariano de M10.33 con la corrección para pocas muestras), $\alpha$ vuelve a $\infty$ y F1 queda como prueba de sensibilidad.
- **Sin circularidad.** $\alpha$ se estima con el tramo de calibración del motor ($T^{c}$) y se juzga con la bóveda; una versión que mejora solo con los mismos años con que se ajustó no cuenta.

**M10.F2 · Memoria larga** (regla · peldaño 5 mientras δ no esté medido; 3 con un estudio de otro país (rango doble); 2 con un panel municipal colombiano)

$$
\begin{gathered}
\big(1-\rho_x L\big)\,(1-L)^{\delta}\,\big(x_t-\mu\big)=\varepsilon_t,\qquad (1-L)^{\delta}=\sum_{k=0}^{K}\pi_k(\delta)\,L^{k},\qquad \pi_0=1,\quad \pi_k=\pi_{k-1}\,\frac{k-1-\delta}{k}=\frac{\Gamma(k-\delta)}{\Gamma(k+1)\,\Gamma(-\delta)},\qquad \delta=H-\tfrac{1}{2}\\[6pt]
x_t-\mu=\rho_x\,y_{t-1}+\varepsilon_t-\sum_{k=1}^{K}\pi_k(\delta)\,\big(x_{t-k}-\mu\big),\qquad y_t=\sum_{k=0}^{K}\pi_k(\delta)\,\big(x_{t-k}-\mu\big),\qquad \pi_k(\delta)\sim\frac{k^{-\delta-1}}{\Gamma(-\delta)},\qquad \sum_{k=0}^{K}\pi_k(\delta)=\frac{\Gamma(K+1-\delta)}{\Gamma(1-\delta)\,\Gamma(K+1)}\\[6pt]
\text{Bass de orden fraccional }(1-\delta):\ \ A_t=f_{\text{Bass}}\!\left(A_{t-1}\right)+\sum_{k=1}^{K}\tilde w_k(\delta)\,A_{t-k},\qquad \tilde w_k=\frac{-\pi_k(1-\delta)}{\sum_{j=1}^{K}\left(-\pi_j(1-\delta)\right)},\qquad f_{\text{Bass}}(A)=\Big(p+q\,\tfrac{A}{m}\Big)\big(m-A\big),\qquad 0\le\delta<\tfrac{1}{2}\\[6pt]
\delta=0\ \Longrightarrow\ \pi_k=0\ (k\ge1),\ \ \tilde w_1=1,\ \tilde w_{k\ge2}=0\ \Longrightarrow\ x_t-\mu=\rho_x\,(x_{t-1}-\mu)+\varepsilon_t\ \ \text{y}\ \ A_t=A_{t-1}+f_{\text{Bass}}(A_{t-1})
\end{gathered}
$$

Lo que se copia depende de toda la historia, con pesos que caen como una potencia: la diferencia fraccional $(1-L)^{\delta}$ con $\delta=H-1/2$, truncada a $K$ años y con pesos $\pi_k=\Gamma(k-\delta)/[\Gamma(k+1)\Gamma(-\delta)]$. Para un estado que hoy sigue un AR(1) es un ARFIMA(1, δ, 0); para la adopción de una tecnología o una idea, un Bass de orden $1-\delta$. Con $\delta=0$ ($H=1/2$) devuelve el AR o el Bass de hoy.

- **Qué es la memoria.** Los pesos $\pi_k$ se calculan con la recursión $\pi_k=\pi_{k-1}(k-1-\delta)/k$ y no con la función gamma, que no existe en $\delta=0$. Con $\delta>0$ la memoria es larga (las autocovarianzas caen como $k^{2\delta-1}$ y no suman); con $\delta<0$, antipersistente. En el Bass de orden fraccional los pesos de memoria $\tilde w_k$ se renormalizan para que sumen 1 y el techo $m$ se conserve; con $\delta=0$ valen $\tilde w_1=1$ y los demás 0.
- **Discretización.** $(1-L)^{\delta}$ es la discretización de Grünwald y Letnikov de la derivada fraccional con paso de un año (Podlubny 1999), truncada a $K$ rezagos. El estado ampliado de cada unidad son sus últimos $K$ valores, y la ecuación se escribe como un AR de orden $K+1$ cuyas raíces se pueden revisar.
- **Dimensiones y cotas.** $\delta$, $H$ y los pesos no tienen unidad; $K$ va en años enteros. $\lvert\delta\rvert<1/2$ mantiene el proceso estacionario e invertible (Hosking 1981); en el Bass $\delta\in[0,1/2)$: un orden mayor que 1 oscilaría, y el signo lo fija la definición. Truncar en $K$ cambia la ganancia a frecuencia cero del filtro de 0 a $\Gamma(K+1-\delta)/[\Gamma(1-\delta)\Gamma(K+1)]\approx K^{-\delta}/\Gamma(1-\delta)$ (0,29 con $\delta=0{,}3$ y $K=25$): el filtro ve la memoria hasta $K$ años y no más allá, y no se afirma $H$ para escalas mayores. Cuando $\delta$ se estima, $K\le\lfloor\lvert T^{c}\rvert/2\rfloor$ (de 4 años en M6, con 2005-2012, a 18 en M2); en las corridas, $K=20$ por defecto.
- **Estabilidad.** La recursión truncada es un AR finito: es estable si las raíces de $(1-\rho_x z)\sum_{k\le K}\pi_k z^{k}$ están fuera del círculo unidad. En la rejilla $K\in\{5,10,20,30,40\}$, $\delta\in[-0{,}49;\,0{,}49]$ y $\rho_x\in\{0;\,0{,}5;\,0{,}8;\,0{,}95\}$ la raíz más cercana al círculo está a 1,022 (cálculo propio): no hay raíces adentro. En cada corrida se verifica con las raíces del juego de parámetros. El Bass de orden fraccional con pesos renormalizados es monótono y llega a $m$ (0,9995 con $\delta=0{,}4$, $p=0{,}03$ y $q=0{,}4$); sin renormalizar, el techo baja a 0,85.
- **Con historia + Δ.** El estado de F2 incluye $K$ rezagos de cada unidad: la cuña (M10.1) se calcula sobre ese estado ampliado de la base. Los $K$ primeros años de una corrida no tienen historia: los rezagos anteriores al primer dato se igualan a $\mu$ (la media de calibración), y esos años llevan la marca «calentamiento» y no entran a las pruebas (M10.6). F2 no sortea nada: $\delta$ es una coordenada de $\theta$.
- **En las tres partes de cada cifra.** Solo en la dinámica. Aviso de lectura: en el Bass, $\delta$ y $q$ mueven la misma curva (con $p=0{,}03$ y $q=0{,}4$ el tiempo al 50 % pasa de 8 años con $\delta=0$ a 10 con 0,25 y a 12 con 0,4; cálculo propio): una sola curva nacional no los separa.
- **Cómo se reportan las bandas.** $\delta$ entra al ensamble como coordenada cuando M0 le da un intervalo (en exploración, que es hoy, solo corre en el mapa de exploración): simétrico en el ARFIMA, de 0 al techo en el Bass porque la definición fija el signo (M0.6); los índices de Sobol por grupo $\{\delta,K\}$ dicen cuánto de la banda es memoria. No decide $R_m$ ni $\text{AR}_m$ mientras sea «sin evidencia» (se calculan con $\delta=0$).
- **Costo en corridas.** Sin corridas extra. Por corrida, cada ecuación afectada cuesta $K+1$ veces lo que costaba (con $K=20$, 21 veces una ecuación barata) y guarda $N\cdot K$ valores por estado: con 1.100 unidades, 6 estados y $K=20$, 132.000 números, despreciable. En el cribado de Morris entra un $\delta$ por proceso (hasta 6): +120 corridas.
- **Qué se identifica y qué no.** Con una serie nacional de 57 años el error estándar de $\hat\delta$ es de 0,10 con el estimador exacto de un ARFIMA(0, δ, 0) y de 0,19 a 0,24 con Whittle local o GPH ($m=7$), frente a un rango de 1: no se identifica y entra como intervalo sin evidencia. Un panel de 33 departamentos por 30 años daría, si fueran independientes (no lo son: es una cota inferior), 0,025. $\delta$ se confunde con $\rho_x$ en muestras cortas y con $q$ en el Bass.

**Pruebas de rechazo de M10.F2.**

- **Neutro exacto.** $\delta=0$ da $\pi_k=0$ para $k\ge1$ (la recursión lo da exacto) y $\tilde w_1=1$: el AR(1) y el Bass de hoy; en la prueba, diferencia máxima 0 con el Bass de hoy.
- **Fuera de muestra.** Si el intervalo de $\hat\delta$ contiene 0, o si el ARFIMA no le gana al AR(1) fuera de muestra (M10.33), $\delta$ vuelve a 0 y F2 queda como prueba de sensibilidad.
- **Quiebres.** Un cambio de régimen imita memoria larga (Diebold e Inoue 2001): $\hat\delta$ se vuelve a estimar con quiebres en las fechas conocidas (1999, 2002, 2016), y si cae a casi 0, la memoria era un quiebre.
- **Estabilidad.** Las raíces del polinomio truncado están fuera del círculo unidad en cada juego de parámetros.

**M10.F3 · Cascadas de cola pesada** (regla · peldaño 5 mientras η y τ no estén medidos; 3 con un estudio de otro país (rango doble))

$$
\begin{gathered}
a^{(r+1)}_{i}=\max\Big\{a^{(r)}_{i},\ \mathbf 1\Big[\,e_{i,t}+\sum_{j\neq i}w_{ij}(\alpha)\,a^{(r)}_{j}\ \ge\ \theta_i\Big]\Big\},\qquad S_t=\sum_{i}a^{(\infty)}_{i}-\sum_{i}a^{(0)}_{i},\qquad \theta_i\sim F^{\text{umb}}_{\eta}=(1-\eta)\,F^{\text{hoy}}+\eta\,\mathcal U(0,1)\\[6pt]
\nu=(1-\eta)\,\nu_0+\eta,\quad \nu_0=f^{\text{hoy}}\!\big(\bar I\big),\qquad \mathbb P(S>s)\propto s^{-(\tau-1)}\ \ \text{para}\ \ s_{\min}\le s\le s_{\max},\qquad s_{\max}\approx\min\Big\{N,\ \frac{1}{\nu-1-\ln\nu}\Big\}\ \ (\nu<1)\\[6pt]
\nu=1\ \Longrightarrow\ \tau=\tfrac{3}{2}\ \text{(campo medio)};\qquad \tau\le2\ \Rightarrow\ \mathbb E[S]\ \text{diverge};\quad \tau\le3\ \Rightarrow\ \operatorname{Var}[S]\ \text{diverge};\qquad \eta=0\ \Longrightarrow\ \theta_i\sim F^{\text{hoy}}
\end{gathered}
$$

Umbrales heterogéneos sobre la red de F1: una unidad se activa (protesta, conversión, violencia, retiro de depósitos) cuando su empuje propio más la fracción ponderada de las activas llega a su umbral, y la activación de una sube la de las demás. El tamaño $S$ de las cascadas sigue una potencia, $\mathbb P(S>s)\propto s^{-(\tau-1)}$, dentro de un rango; $\tau$ se contrasta con los tamaños observados. Con $\eta=0$ los umbrales son los de hoy.

- **Qué es.** La unidad $i$ se activa cuando el empuje propio $e_{i,t}$ más $\sum_j w_{ij}a_j$ llega a su umbral $\theta_i$, y se itera hasta un punto fijo dentro del año (monótono: nadie se desactiva dentro de la cascada, y termina en a lo sumo $N$ pasadas). $S_t$ es el tamaño de la cascada: las unidades activadas por contagio y no por el empuje directo. La iteración es interna del motor y no rompe «sin iterar dentro del año» de M10.10, que habla de los lazos entre motores.
- **Discretización.** La cascada es la versión discreta de un contagio continuo: dentro del año hay pasadas sucesivas, sin duración propia, hasta el punto fijo, y $S_t$ se mide al final del año. Las unidades y la red son las de F1.
- **Los umbrales de hoy y el único parámetro nuevo.** $F^{\text{hoy}}$ es la distribución de umbrales que ya usa cada motor (en M7.21, casi uniforme con masas en 0 y en 1/2). El parámetro nuevo es $\eta\in[0,1]$, la proporción de umbrales uniformes que se mezcla: con $\eta=0$ son los umbrales de hoy exactos. El umbral uniforme es el caso crítico (cada unidad que se activa activa, en promedio, a una más: $\nu=1$); mezclar $\eta$ acerca la razón de ramificación $\nu=(1-\eta)\nu_0+\eta$ a 1, desde abajo o desde arriba. $\nu$ no es un parámetro: se mide en la corrida.
- **Qué cola sale, y qué no se impone.** $\tau$ no se pone: sale de la corrida y se contrasta con los tamaños observados. La referencia de campo medio es la ramificación crítica: con $\nu=1$, $\mathbb P(S>s)\propto s^{-1/2}$, o $\tau=3/2$ (la simulación da pendientes de −0,489, −0,499 y −0,500 en $s\in[10,100]$, $[100,1.000]$ y $[1.000,10.000]$). Con $\nu<1$ la potencia se corta en $s_c=1/(\nu-1-\ln\nu)\approx2/(1-\nu)^{2}$ unidades (43 con $\nu=0{,}8$, 187 con 0,9 y 773 con 0,95; cálculo propio con la distribución de Borel): esa es la parte «dentro de un rango». Con $\nu\ge1$ hay cascadas que cubren todo el sistema. En una red de vecindad local ($\alpha>\alpha_c$) la dimensión baja y el exponente cambia: no se afirma aquí, se mide por simulación y se contrasta. En la literatura empírica de tamaños de eventos suele hallarse $\tau$ entre 2 y 3 (Newman 2005), pero no hay una medida colombiana.
- **Dimensiones y cotas.** $S$ cuenta unidades (o la fracción $S/N$); $\tau$ y $\nu$ no tienen unidad; $\eta$ es adimensional en $[0,1]$ y $0\le\theta_i\le1$. Con $\tau\le2$ la media de $S$ diverge y con $\tau\le3$ la varianza; en una corrida, truncada en $N$: con $\nu=1$ la media truncada crece como $\sqrt{2s_{\max}/\pi}$ (7 con $s_{\max}=100$, 25 con 1.000 y 79 con 10.000).
- **Estabilidad.** La iteración es una función monótona sobre $\{0,1\}^{N}$: converge en a lo sumo $N$ pasadas, sin ciclos. No hay inestabilidad numérica; sí una de modelo: cerca de $\nu=1$ el resultado es muy sensible al empuje, y por eso $\eta$ y $\alpha$ se recorren juntos. $R_{\max}=50$ pasadas cortan las cascadas que no hayan terminado, y se cuenta cuántas veces pasa (debe ser 0).
- **Con historia + Δ.** Los umbrales $\theta_i$ se sortean una vez por semilla y unidad (flujo $\text{mezcla}_{64}(s,\ \text{id}_k,\ 0,\ i)$, M10.16) y se quedan: base y contrafactual usan los mismos. La cuña absorbe la diferencia agregada entre lo observado y lo modelado, pero una cascada es no lineal y el error no cancela al restar (trampa 2): cada $\Delta$ de F3 pasa por M10.9 (formas de la cuña) y su signo no puede cambiar entre formas.
- **En las tres partes de cada cifra.** Solo en la dinámica, como F1 y F2.
- **Cómo se reportan las bandas.** Con cola pesada la media y el error estándar no sirven: la banda de un $\Delta$ de F3 es el intervalo entre los percentiles 5 y 95 de los $\Delta$ pareados, y se publica además $\mathbb P(S>s)$ para $s$ fijos (10 y 100) con su intervalo por bootstrap pareado. La regla de «dos errores estándar» de M10.29 y M10.31, que supone una media que converge, se reemplaza por la mediana pareada y su intervalo de bootstrap, y la compuerta de significancia usa esa mediana. Se publican también $s_{\max}$ y cuántas veces se tocó el techo $N$. $\eta$ sigue la misma regla que $\alpha$ y $\delta$: entra al ensamble cuando M0 le da un intervalo y, mientras esté en exploración, solo corre en el mapa.
- **Costo en corridas.** Resolver una cola pide más semillas que una media: con 100 observaciones en la cola, el error estándar de $\hat\tau$ es $(\tau-1)/\sqrt{n}=0{,}10$ con $\tau=2$. Por eso F3 se corre con $n^{\text{F3}}_s=100$ semillas en un ensamble reducido de $n^{\prime}_\theta=10$ juegos, en las celdas en que está prendido: $(M+1)\,C\,n^{\prime}_\theta\,n^{\text{F3}}_s=21\times24\times10\times100=504.000$ corridas con $M=20$ y 18 + 6 celdas, o 5,7 h a 0,041 s y 140 h a 1 s por corrida. Cada corrida cuesta hasta $R_{\max}$ veces el barrido de F1 en los años de cascada.
- **Qué se identifica y qué no.** $\hat\tau$ sale solo de la cola, y la cola dice cuán cerca de 1 está $\nu$, no por qué: $\eta$ y $\alpha$ no se separan con tamaños, hace falta además el alcance espacial de cada cascada (cuántas franjas de distancia cruza). Con una cola de $n$ observaciones, $\hat\tau$ tiene error $(\hat\tau-1)/\sqrt{n}$: para llegar a 0,1 hacen falta 25, 100 y 225 observaciones con $\tau=1{,}5$, 2 y 2,5. No hay $\alpha$, $H$ ni $\tau$ medidos en Colombia: se estiman con microdatos municipales (CINEP, MinTIC, SIMCI, CNMH y HRDAG, Superfinanciera) cuando lleguen; mientras tanto entran como intervalo sin evidencia (peldaño 5) o, con estudios de otros países, como peldaño 3 con el rango doble.

**Pruebas de rechazo de M10.F3.**

- **Neutro exacto.** $\eta=0$ devuelve $F^{\text{hoy}}$: mismos umbrales y mismos sorteos (no se consumen sorteos de $\eta$).
- **Protocolo de Clauset, Shalizi y Newman (2009)** sobre cada serie observada de tamaños (protestas, olas de violencia, conversiones, retiros de depósitos): cola de al menos 100 observaciones, $s_{\min}$ por mínima distancia de Kolmogorov y Smirnov, p-valor de bondad de ajuste de 0,10 o más por bootstrap, y razón de verosimilitud no favorable a la lognormal ni a la exponencial. Si la serie no pasa, no hay $\tau$ observado: F3 no se contrasta y queda como exploración.
- **Contraste.** El $\tau$ del modelo cae dentro del intervalo de $\hat\tau$ observado; si no, se reporta como discrepancia y no se ajusta.
- **Fuera de muestra.** Si la versión con $\eta>0$ y $\alpha$ finito no le gana a la de hoy fuera de muestra, queda solo como prueba de sensibilidad.
- **Cuenta de techos.** Las pasadas de $R_{\max}$ y los techos $N$ tocados deben ser 0, o se declaran.

### H. Clasificación de las 92 aristas: dónde va A1

**Criterio: cuadre frente a reacción.** Si el receptor *suma* la variable en una identidad que comparte con el emisor (plata, presupuesto, población o composición), o la recibe como dato, regla o configuración, el enlace es **contable** y $\sigma=0$ siempre: la plata debe cuadrar. Si el receptor *reacciona* a la variable como señal, el enlace es **de conducta** y lleva A1. Se decide por variable y por lector con el campo de variables del contrato (`datos/ecuaciones_motores.json`, lista «aristas»); una arista es de conducta si alguna de sus variables lo es, y entonces solo esas variables llevan A1 y las demás pasan con $\sigma=0$.

- **M0 y M10.** Las flechas de M0 llevan el banco de evidencia (valores con huella, fuera del paso) y las de M10 la configuración del experimento (modo, semilla, palancas): $\sigma=0$. Las que llegan a M10 son lecturas para identidades, pruebas y reporte: $\sigma=0$.
- **Hacia el zoom (M9).** El zoom de Steven no cambia (`src/` intacto) y su azar son las semillas pareadas (M10.16): las flechas hacia M9 pasan con $\sigma=0$ para no mezclar dos azares.
- **Identidades de plata y de población.** Recaudo, deuda, balance, presupuesto, caja, inversión, transferencias y fugas contables; población, migrantes, desplazamiento y tierra: $\sigma=0$. Evasión, informalidad y cartera, al entrar a las cuentas de M2 (recaudo = potencial × (1 − evasión); ocupados = formales + informales), también.
- **Reglas, hechos legales y eventos con fecha.** Reformas, normas caídas, cláusula de escape, calendario y eventos: $\sigma=0$.
- **Las flechas de M1 (11).** Precios, tasas, clima, pandemia, migración, ayuda, certificación, tecnología, reglas, calendario y eventos pasan con $\sigma=0$. Es una decisión de este diseño, no del encargo: son datos externos o reglas, y la variación de su efecto entre episodios ya está en el ancho del banco (intervalo de la media o de predicción de M0.5, ancho «sin dato» de M0.6): un efecto lleva una sola incertidumbre. Ver la pregunta 1 de «Cambios del 8-dic».
- **Conducta.** Aprobación, protesta, paro, votos y alianzas, cumplimiento, legitimidad, confianza, creencias, adopción, religión, violencia y control armado, coca, presencia estatal percibida y los desempeños económicos que los mueven: llevan A1. Las probabilidades de control se ponderan en log-razón y siguen sumando 1; una variable discreta no se pondera, se pondera su término de respuesta.
- **Variables mixtas.** Cuando una entrada del contrato junta una señal y plata (presencia estatal con inversión por habitante, hallazgos con recursos discrecionales, densidad organizativa con recursos de cooperación, recaudo percibido por M6), la parte en plata pasa con $\sigma=0$ y mientras el contrato no las separe, la variable entera queda con $\sigma=0$: la integración debe partirlas.

**Resultado.** De las 92 aristas, 40 son de conducta y 52 contables; de los 298 pares (arista, variable) del contrato, 76 llevan A1. Las 52 contables son 10 de M0, 9 de M10 y 11 de M1 (30), más 22 de identidades, reglas, lecturas de M10 y el zoom. La tabla muestra, por arista, el tipo, el rango de $\sigma$, $\varphi$ y $\pi$ (neutro 0; peldaño 1 en las contables y 5 en las de conducta, fuente M0.22) y lo que pasa con $\sigma=0$. Los datos completos por arista (variables con su razón, $\sigma$, $\varphi$, $\pi$ con neutro, rango, fuente y peldaño, clase y factor común) están en `datos/acople_aleatorio.json`. En las 40 de conducta, $\sigma$, $\varphi$, $\pi$ y $\rho_c$ van de 0 a 0,5; 0,9; 0,3 y 0,5 como rango de sensibilidad, «sin evidencia» (peldaño 5): ninguna clase de enlaces tiene todavía una dispersión del efecto entre episodios medida, y por eso $\sigma$ queda en 0 en las respuestas y el intervalo solo corre en el mapa de exploración (M0.22). En las 52 contables, $\sigma=0$ siempre (peldaño 1).

| # | Enlace | Cuándo | Tipo | σ; φ; π (rango) | Lleva A1 en | Por qué |
|---|---|---|---|---|---|---|
| 0 | M1 → M2 | mismo año | contable | 0; —; — | — | dato, regla o evento de M1 |
| 1 | M1 → M3 | año ant. | contable | 0; —; — | — | dato, regla o evento de M1 |
| 2 | M1 → M4 | mismo año | contable | 0; —; — | — | dato, regla o evento de M1 |
| 3 | M1 → M5 | año ant. | contable | 0; —; — | — | dato, regla o evento de M1 |
| 4 | M1 → M8 | mismo año | contable | 0; —; — | — | dato, regla o evento de M1 |
| 5 | M1 → M9 | paso 11 | contable | 0; —; — | — | zoom (M9) |
| 6 | M1 → M5 | mismo año | contable | 0; —; — | — | dato, regla o evento de M1 |
| 7 | M1 → M3 | mismo año | contable | 0; —; — | — | dato, regla o evento de M1 |
| 8 | M1 → M7 | mismo año | contable | 0; —; — | — | dato, regla o evento de M1 |
| 9 | M1 → M6 | mismo año | contable | 0; —; — | — | dato, regla o evento de M1 |
| 10 | M1 → M10 | cierre (9) | contable | 0; —; — | — | lectura de M10 |
| 11 | M7 → M1 | año ant. | contable | 0; —; — | — | población o composición |
| 12 | M7 → M2 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | adopción digital | reacción de agentes; σ = 0 en población o composición |
| 13 | M7 → M3 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | capacidad de los medios | reacción de agentes; σ = 0 en población o composición |
| 14 | M7 → M4 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | escolaridad; capacidad de los medios | reacción de agentes; σ = 0 en población o composición |
| 15 | M7 → M5 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | escolaridad; adopción digital; afiliación religiosa; apoyo a las agendas; densidad organizativa | reacción de agentes; σ = 0 en función o escala, población o composición |
| 16 | M7 → M6 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | adopción digital; capacidad de los medios; tolerancia a saltarse la ley; apoyo a las agendas | reacción de agentes; σ = 0 en población o composición |
| 17 | M7 → M8 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | adopción digital; capacidad de los medios; afiliación religiosa; apoyo a las agendas; densidad organizativa | reacción de agentes; σ = 0 en población o composición |
| 18 | M7 → M10 | cierre (9) | contable | 0; —; — | — | lectura de M10 |
| 19 | M7 → M5 | cierre (9) | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | capacidad de los medios | reacción de agentes |
| 20 | M5 → M7 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | resultados electorales | reacción de agentes |
| 21 | M5 → M8 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | resultados electorales; cuota y celdas de la coalición; protesta | reacción de agentes |
| 22 | M5 → M10 | cierre (9) | contable | 0; —; — | — | lectura de M10 |
| 23 | M5 → M3 | mismo año | contable | 0; —; — | — | regla o hecho legal, reparto que suma 1 |
| 24 | M5 → M2 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | protesta; paro nacional | reacción de agentes; σ = 0 en identidad de plata, regla o hecho legal |
| 25 | M5 → M9 | paso 11 | contable | 0; —; — | — | zoom (M9) |
| 26 | M5 → M1 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | protesta | reacción de agentes; σ = 0 en regla o hecho legal |
| 27 | M5 → M6 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | paro nacional | reacción de agentes |
| 28 | M8 → M5 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | multiplicador del voto; alianzas electorales; gabinete y apoyo | reacción de agentes |
| 29 | M8 → M10 | cierre (9) | contable | 0; —; — | — | lectura de M10 |
| 30 | M8 → M4 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | multiplicador del territorio | reacción de agentes |
| 31 | M3 → M2 | mismo año | contable | 0; —; — | — | identidad de plata |
| 32 | M3 → M10 | cierre (9) | contable | 0; —; — | — | lectura de M10 |
| 33 | M3 → M4 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | presencia estatal | reacción de agentes; σ = 0 en cota contable |
| 34 | M3 → M5 | año ant. | contable | 0; —; — | — | cota contable |
| 35 | M3 → M5 | cierre (9) | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | hallazgos y auditoría | reacción de agentes |
| 36 | M3 → M6 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | hallazgos y auditoría | reacción de agentes |
| 37 | M3 → M6 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | bien público efectivo | reacción de agentes |
| 38 | M3 → M9 | paso 11 | contable | 0; —; — | — | zoom (M9) |
| 39 | M3 → M1 | año ant. | contable | 0; —; — | — | regla o hecho legal |
| 40 | M3 → M8 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | renta capturable | reacción de agentes |
| 41 | M6 → M2 | mismo año | contable | 0; —; — | — | identidad de plata |
| 42 | M6 → M9 | paso 11 | contable | 0; —; — | — | zoom (M9) |
| 43 | M6 → M3 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | desvío Ω; memoria de revelaciones | reacción de agentes |
| 44 | M6 → M4 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | disposición a incumplir (coca) | reacción de agentes |
| 45 | M6 → M4 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | legitimidad | reacción de agentes |
| 46 | M6 → M8 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | legitimidad; confianza interpersonal; sanción desigual | reacción de agentes |
| 47 | M6 → M10 | año ant. | contable | 0; —; — | — | lectura de M10 |
| 48 | M6 → M2 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | confianza interpersonal | reacción de agentes |
| 49 | M6 → M7 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | memoria de revelaciones; sanción desigual | reacción de agentes |
| 50 | M6 → M10 | cierre (9) | contable | 0; —; — | — | lectura de M10 |
| 51 | M4 → M8 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | control armado; favorabilidad; coca; renta del oro; electores bajo dominio | reacción de agentes |
| 52 | M4 → M10 | cierre (9) | contable | 0; —; — | — | lectura de M10 |
| 53 | M4 → M6 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | población bajo dominio | reacción de agentes |
| 54 | M4 → M3 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | dominio por grupo | reacción de agentes; σ = 0 en identidad de plata, población o composición |
| 55 | M4 → M2 | mismo año | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | homicidios; capacidad en red | reacción de agentes; σ = 0 en identidad de plata |
| 56 | M4 → M5 | cierre (9) | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | homicidios | reacción de agentes |
| 57 | M4 → M7 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | violencia letal | reacción de agentes; σ = 0 en población o composición |
| 58 | M4 → M1 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | coca | reacción de agentes |
| 59 | M4 → M2 | año ant. | contable | 0; —; — | — | población o composición |
| 60 | M4 → M5 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | electores bajo dominio | reacción de agentes |
| 61 | M4 → M9 | paso 11 | contable | 0; —; — | — | zoom (M9) |
| 62 | M2 → M1 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | PIB | reacción de agentes; σ = 0 en identidad de plata, regla o hecho legal |
| 63 | M2 → M5 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | PIB; desempleo; inflación; pobreza y Gini | reacción de agentes |
| 64 | M2 → M9 | paso 11 | contable | 0; —; — | — | zoom (M9) |
| 65 | M2 → M10 | cierre (9) | contable | 0; —; — | — | lectura de M10 |
| 66 | M2 → M4 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | valor agregado | reacción de agentes |
| 67 | M2 → M8 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | valor agregado | reacción de agentes; σ = 0 en función o escala |
| 68 | M2 → M6 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | ingreso por habitante; desempleo; inflación; pobreza y Gini; ocupados bajo el mínimo; recaudo | reacción de agentes |
| 69 | M2 → M7 | año ant. | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | ingreso por habitante; desempleo | reacción de agentes |
| 70 | M2 → M5 | cierre (9) | conducta | 0 a 0,5; 0 a 0,9; 0 a 0,3 | desempleo; inflación | reacción de agentes |
| 71 | M2 → M3 | año ant. | contable | 0; —; — | — | identidad de plata |
| 72 | M9 → M10 | paso 11 | contable | 0; —; — | — | lectura de M10 |
| 73 | M0 → M1 | fuera | contable | 0; —; — | — | banco de evidencia |
| 74 | M0 → M2 | fuera | contable | 0; —; — | — | banco de evidencia |
| 75 | M0 → M3 | fuera | contable | 0; —; — | — | banco de evidencia |
| 76 | M0 → M4 | fuera | contable | 0; —; — | — | banco de evidencia |
| 77 | M0 → M5 | fuera | contable | 0; —; — | — | banco de evidencia |
| 78 | M0 → M6 | fuera | contable | 0; —; — | — | banco de evidencia |
| 79 | M0 → M7 | fuera | contable | 0; —; — | — | banco de evidencia |
| 80 | M0 → M8 | fuera | contable | 0; —; — | — | banco de evidencia |
| 81 | M0 → M9 | fuera | contable | 0; —; — | — | banco de evidencia |
| 82 | M0 → M10 | fuera | contable | 0; —; — | — | banco de evidencia |
| 83 | M10 → M1 | fuera | contable | 0; —; — | — | configuración del experimento |
| 84 | M10 → M2 | fuera | contable | 0; —; — | — | configuración del experimento |
| 85 | M10 → M3 | fuera | contable | 0; —; — | — | configuración del experimento |
| 86 | M10 → M4 | fuera | contable | 0; —; — | — | configuración del experimento |
| 87 | M10 → M5 | fuera | contable | 0; —; — | — | configuración del experimento |
| 88 | M10 → M6 | fuera | contable | 0; —; — | — | configuración del experimento |
| 89 | M10 → M7 | fuera | contable | 0; —; — | — | configuración del experimento |
| 90 | M10 → M8 | fuera | contable | 0; —; — | — | configuración del experimento |
| 91 | M10 → M9 | fuera | contable | 0; —; — | — | configuración del experimento |

**M11 (motor financiero).** Lo diseña otro agente. Sus aristas (de y hacia M2, M1, M6 y el zoom) se clasifican en la integración con este mismo criterio. Adelanto: el balance, los depósitos, el crédito y las reservas son plata y pasan con $\sigma=0$; la confianza de los depositantes, el retiro de depósitos y la reacción de los bancos a la regulación son conducta y llevan A1 (y F3 para las corridas de depósitos).

### I. Revisión propia del 8-dic: dimensiones, cotas, identificabilidad y neutro

Cada operador se revisó con cuatro preguntas. Las comprobaciones numéricas son cálculo propio (Python, NumPy y SciPy, semillas fijas), fuera del repositorio.

| Operador | Dimensiones | Cotas | Identificabilidad | Neutro |
|---|---|---|---|---|
| A1 | $\omega$, $z$, $\sigma$, $\varphi$, $\rho_c$, $\pi$ sin unidad; $v^{\text{rec}}$ en la unidad de $v$; $\pi$ y $\varphi$ por año. | $\sigma\ge0$, $0\le\varphi<1$, $0\le\rho_c\le1$, $0\le\pi<1$ (tope 0,3), $\omega\ge0$; $\operatorname{Var}\omega=e^{\sigma^{2}}/(1-\pi)-1$; cuantil 99,9 % de 4,1 con $\sigma=0{,}5$. Corregido: $\kappa=1/(1-\pi)$ para que la media sea 1. | $\sigma$ por clase con 10 o más episodios ($\hat\sigma$ entre 0,14 y 0,43 con 10 episodios si $\sigma=0{,}3$); $\varphi$ y $\rho_c$ no se identifican con episodios; $\pi$ por conteo. | $\sigma=0$ y $\pi=0$: $v^{\text{rec}}\equiv v$ exacto, sin consumir sorteos. |
| F1 | $\alpha$ sin unidad; $d$ y $d_0$ en km o saltos; $w$ sin unidad; $I$ en la unidad de $s$. Revisado: $w$ depende de $d/d_0$. | $\alpha>0$; $w\ge0$, filas que suman 1, $w_{ii}=0$; $\rho(w)=1$ y $I\in[\min s,\max s]$; $\alpha_c=\ln b/\ln r$. Probado: anidado = completo con distancia de árbol (diferencia 10⁻¹⁷). | $\alpha$ pide variación espacial (panel municipal con eventos en 3 o más franjas de distancia); $d_0$ se fija con datos y se confunde con $\alpha$ en lo cercano. | $\alpha=\infty$: $w=W^{0}$ exacta (interruptor); con $\alpha=40$ la diferencia es de $10^{-9}$. |
| F2 | $\delta$, $H$, $\pi_k$, $\tilde w_k$ sin unidad; $K$ en años; $\rho_x$ sin unidad. | $\lvert\delta\rvert<1/2$ (Bass: $0\le\delta<1/2$); $K\le\lfloor\lvert T^{c}\rvert/2\rfloor$ al estimar; raíces del polinomio truncado a 1,022 o más del círculo unidad en la rejilla probada; $\sum\tilde w_k=1$ conserva el techo $m$. | Con 57 años el error estándar de $\hat\delta$ es de 0,10 a 0,24: no se identifica con series nacionales; con 33 departamentos por 30 años, 0,025 como cota inferior; se confunde con $\rho_x$ y con $q$. | $\delta=0$: $\pi_k=0$ ($k\ge1$) y $\tilde w_1=1$; diferencia 0 con el AR y el Bass de hoy. |
| F3 | $S$ en unidades (o fracción); $\tau$, $\nu$, $\eta$ sin unidad; $e$ y $\theta$ son fracciones de las unidades activas (0 a 1). | $0\le\eta\le1$; $\nu<1$ da corte en $s_c\approx2/(1-\nu)^{2}$; $\tau\le2$ sin media y $\tau\le3$ sin varianza; a lo sumo $N$ pasadas. Probado: pendiente −0,5 de $\mathbb P(S>s)$ con $\nu=1$. | $\hat\tau$ pide 100 observaciones en la cola para un error de 0,10 con $\tau=2$; $\eta$ y $\alpha$ no se separan con tamaños. | $\eta=0$: umbrales de hoy exactos. |
| Clasificación | No aplica (es una tabla). | Cada una de las 92 aristas tiene tipo; 76 de 298 pares llevan A1; las probabilidades de control suman 1 por la escala log-razón. | Es un juicio por variable y lector: se puede cambiar un campo sin tocar las ecuaciones; las variables mixtas esperan que el contrato las separe. | Con $\sigma=0$ en las 92 el acople es el de hoy. |

## Reacción a los choques

M10 no reacciona como los demás motores: no tiene una variable de estado con un término β·g(S, exposición) (sección 1.1 de `docs/CHOQUES-MOTOR.md`) y no es motor receptor de ningún cruce de la matriz: cada cruce lo lee el motor que recibe el canal, con su β, que fija M0. A M10 cada familia le llega como un factor del diseño de los experimentos, de seis maneras:

1. si entra o no a la separación de Q2a (solo los exógenos, en grupos que no se solapan; M10.21 y M10.22);
2. cómo se trata en los contrafactuales (los semiendógenos cambian con su función de respuesta $h_k$ de M1.28, o quedan en lo observado y marcados «exploración» si no está estimada);
3. si va como prueba de estrés con fecha, por rara (tres casos o menos en 57 años), y no como promedio (M10.28);
4. con qué se contrasta su dinámica (proyecciones locales con la innovación del choque; M10.32);
5. qué ventana de tiempo debe cubrir un experimento para ver su efecto;
6. y, hacia adelante, qué choque nuevo con fecha (una tecnología, una idea o un movimiento) se ensaya en los escenarios de Q6 y Q7, con y sin él.

Por eso todas las familias le llegan, y ninguna con un β propio: los β son de M1 a M9 y los fija M0. Los nombres de módulo de la matriz se traducen a motores con la tabla a de `docs/FUENTES-MOTOR.md`, que da el motor principal y el secundario: economía y fiscal a M2 y M9; estado a M3; territorio e ilegal a M4; tierra a M4 y M2; política a M5; sociedad a M5 y M7; medios a M7 y M6; religión a M7 y M8; opinión a M6 y M7; alianzas a M8. En cada familia se listan todos sus cruces con los motores que la matriz les asigna y su solidez.

**Canales sin evidencia.** Los cruces sin evidencia (§5.2 de `docs/CHOQUES-MOTOR.md`), los que tienen eventos pero no magnitud (§5.3) y todo canal que M0 marque `sin_evidencia` entran a Θ como un intervalo simétrico [−a, a] (regla 5.1), solo para ensanchar las bandas. No entran a K ni al Shapley (M10.23), no deciden $R_m$ ni $\text{AR}_m$ (se calculan con esos canales en su neutro), y la parte de cada cifra que depende de ellos se publica como $\kappa^{(5)}_m$ (M10.18). Una medida cuyo efecto pasa solo por ellos ($\kappa^{(5)}_m=1$) va en la misma tabla de medidas, sin puesto y con el estudio que haría falta para darle cifra (decisión de Edwin, pregunta 6). Lo mismo vale para $\sigma$, $\varphi$, $\pi$, $\rho_c$, $\alpha$, $\delta$ y $\eta$ de A1 y F1 a F3 mientras no estén medidos: ensanchan las bandas y no deciden.

**Grupos de la separación de Q2a (M10.22).** Ninguno se solapa y cada serie exógena es de uno solo; todas las series son de M1. Son 9 grupos (512 corridas por juego y semilla); la variante de 6 los junta por familia (64) y la de 10 separa el petróleo del resto de los precios (1.024). M1.29 cuenta 7 familias (128 corridas por pregunta), pero ideas y movimientos es semiendógena y de terceros solo entran los eventos con fecha decidida afuera.

| Grupo | Series | Familia | Nota |
|---|---|---|---|
| TI | Precios del café, el petróleo, el carbón y el oro (términos de intercambio) | Económico externo | Exógeno |
| $r^*$ | Tasa de la Reserva Federal | Económico externo | Exógeno |
| $y^*$ | Actividad mundial, con el régimen de crisis global $G_t$ de M1 (1982, 1998, 2009 y 2020) | Económico externo y sanitario | La recesión mundial de 2020 está aquí, no en el grupo sanitario |
| ENSO | ONI: fase e intensidad de El Niño y La Niña | Natural | Exógeno |
| Desastres | Sismos, avalanchas e inundaciones con su daño | Natural | Los extremos raros van también como estrés |
| Epidemia | Pandemia en curso y contagio del SEIR de M1.12, con el rigor en lo observado | Sanitario | El rigor es propio: no entra aquí |
| Éxodo | Flujo de migrantes venezolanos desde 2015 | Migratorio | El desplazamiento interno no: lo genera M4 |
| Tecnología | Fechas de llegada $\tau_k$ de M1: celular (1994), internet (1995), drones armados (2019), recobro mejorado de petróleo (2023), IA generativa (2024) y los saltos agrícolas con meseta (variedad Colombia en 1982 y variedades resistentes desde 2005) | Tecnología | La adopción no (es semiendógena); el arroz de 1966-1974 y la mecanización empiezan antes de 1970 y entran como condición inicial |
| Terceros | Eventos con fecha decidida afuera: cierre del puente aéreo andino (1994), revelación de dic-2016 en EE. UU., caída de la ayuda oficial de 2023 y cierre de USAID en 2025 | Terceros | Las demás series de terceros son semiendógenas |

### Tecnología

**Qué le llega.** La fecha de llegada de cada tecnología (exógena), su adopción en Colombia (semiendógena) y las obligaciones legales que fijan el ritmo, como la factura electrónica desde el 15-jun-2020 (propias).

**Término** (clase: mixta: llegada exógena, adopción semiendógena y obligaciones legales propias):

$$
\hat f^{\,\text{tec}}=f\!\left(\tau_{k}=\tau^{\text{obs}}_{k}\ \forall k\right)-f\!\left(\tau_{k}=\infty\ \forall k\right),\qquad \Delta^{\text{adop}}_{k}=f\!\left(\vartheta^{\text{obs}}_{k}\right)-f\!\left(\vartheta^{\text{ref}}_{k}\right),\quad \vartheta_k=(p_k,q_k,m_k),\qquad \Delta^{\text{nueva}}_{m}=\Delta_m\!\left(\tau_{\text{nueva}}=t^{*}\right)-\Delta_m\!\left(\text{sin llegada}\right)
$$

En Q2a solo cuenta como fuerza externa que las tecnologías lleguen (el contrafactual es que no lleguen): es un solo grupo de la separación, con las fechas de llegada de M1. Que se adopten más rápido o más lento que en un país de referencia es propio: va a Q1 y Q7, no a Q2a; la referencia $\vartheta^{\text{ref}}$ es Brasil, con el rango duplicado porque es otro país. Hacia adelante, una tecnología nueva con fecha de escenario t* (por ejemplo, la IA generativa, con 26 a 38 % de los empleos expuestos y 2 a 5 % sustituibles en América Latina; CHOQUES-MOTOR §4.1) es un factor de los escenarios de Q6 y Q7, con su difusión de Bass y con y sin ella. Los hitos de adopción (despegue del celular, internet generalizado, 3G), las decisiones propias (subastas, factura electrónica, Ingreso Solidario) y el rendimiento de la coca o el oro de aluvión (semiendógenos) no entran al grupo exógeno.

- **Canal.** El de cada efecto en el banco: PTF y empleo expuesto a la IA (M2), ventas declaradas con la factura electrónica (M2 y M6), rendimiento de la coca (M4), umbrales de protesta (M5) y confianza en el gobierno (M6).
- **Rezago.** El pico de adopción de Bass, $t^*=\ln(q/p)/(p+q)$, se cuenta desde el origen del ajuste (1993, adopción casi nula): 13,2 años en el celular y 17,8 en internet, o sea 2006 y 2011, como los picos observados (2006 y 2010-2011). Desde la llegada son 12 años para el celular (1994 a 2006) y 16 para internet (desde 1995, la llegada de M1; de 2 a 7 desde su despegue de 2004-2008). Como t* depende de p, que no trae error (con p ± 0,0005, de 12,4 a 14,5 años en el celular), la ventana de atribución va hasta que la curva llega a 95 % de m: 19,6 años desde el origen en el celular (2013) y 29,1 en internet (2022), cálculo propio con los centrales. No hay proyección local posible: la llegada es una fecha, no una serie con variación anual.
- **Parámetros:**
  - Bass del celular (central 1994-2019): p = 0,0011 (0,0002 a 0,0055), q = 0,456 (0,249 a 0,674) y m = 124 (109,8 a 152,2); bajo = entrenado hasta 2008, alto = 1994-2024; p y q por año; m en suscripciones por 100 habitantes. Fuente: M7 (M7.5 y su tabla), con el ajuste propio de F17 sobre `wdi-colombia-api` (`tecnologia.medios`). Es una estimación propia sin revisión de pares (FUENTES-MOTOR e.2): valor inicial, nunca efecto medido; la razón q/p (375 a 408) es plana en el óptimo. Peldaño 1; estimado (dueño: M7; M10 lo lee).
  - Bass de internet (central 1994-2024): p = 0,0025 (0,0014 a 0,004), q = 0,258 (0,24 a 0,324) y m = 77,2 (67,1 a 78); el rango sale de las ventanas 1994-2019, hasta 2012 y del ajuste de F19; p y q por año; m en % de la población. Fuente: M7 (M7.5), con los ajustes propios de F17 y F19 sobre `wdi-colombia-api` (`tecnologia.medios`). El 79,3 % observado en 2024 ya supera m: el techo se mueve, y M7 lo hace depender de covariables. Peldaño 1; estimado (dueño: M7; M10 lo lee).
  - Error fuera de muestra del Bass del celular, entrenado hasta 2008: 13,2; puntos de adopción en 2009-2019, con m fijo. Fuente: `tecnologia.medios`; M10 ensancha con él la banda de los escenarios. Peldaño 1; entrada.
  - Error fuera de muestra del Bass de internet, entrenado hasta 2012: 4,2; puntos de adopción, con m fijo. Fuente: `tecnologia.medios`. Peldaño 1; entrada.
  - Adopción de referencia $\vartheta^{\text{ref}}$ (Brasil): celular: p = 0,0011, q = 0,303, m = 167; internet: p = 0,0012, q = 0,337, m = 58; p y q por año; m por 100 habitantes (celular) y % de la población (internet). Fuente: `gewehr-2019-bass-tic` (Figuras 2 y 3), vía CHOQUES-MOTOR §3.1; otro país: rango duplicado en M0. Peldaño 3; ancla del contrafactual de adopción (Q1 y Q7).
  - Ventas gravables declaradas por la obligación de facturar en línea (Perú, primer año): 0,074 (obligación, ventas, primer año, intención de tratar). 0,055 es el efecto en las compras y «más de 0,12» el de la adopción efectiva por variables instrumentales, sin limitarse al primer año: son otras magnitudes, así que 0,055 a 0,12 solo es un rango de sensibilidad marcado «cota». Con el semiancho duplicado de M0 ($\kappa_{\text{lugar}}$ = 2): 0,036 a 0,166; fracción de las ventas gravables declaradas (no del IVA: el traslado al IVA es menor que 1). Fuente: `bellon-2022-einvoicing-peru` (`tecnologia.fiscal`); otro país. Peldaño 3; ancla (la fija M0, no M10).
- **Cruces de la matriz.** `tecnologia.economia` (M2 y M1, media), `tecnologia.fiscal` (M2 y M6, media), `tecnologia.estado` (M3, media), `tecnologia.territorio` (M4, baja), `tecnologia.ilegal` (M4, alta), `tecnologia.tierra` (M4, baja), `tecnologia.politica` (M5, media), `tecnologia.sociedad` (M5 y M7, media), `tecnologia.medios` (M7, alta), `tecnologia.opinion` (M6 y M7, media) y `tecnologia.alianzas` (M8, baja).
- **Solidez.** Media: la difusión es de alta solidez, pero casi todos los efectos vienen de otro país (peldaño 3), así que $\kappa_m$ sale alto en las medidas que dependen de ellos.
- **Se valida con:** `tec-factura-electronica-2020` (es propia: no puede aparecer en la parte externa de Q2a) y `tec-internet-generalizado-2012-2017` solo con los años desde 2015, porque M6 propone cortar la confianza en 2014 (la contribución separada de internet a la confianza debe tener el signo del banco). Las dos son datos observados. La llegada de 2004-2008 (`tec-internet-llegada-2004-2008`) fijó los Bass y no valida ese canal.

### Terceros

**Qué le llega.** Ayuda, préstamos y condiciones de EE. UU., el FMI y la banca multilateral; calificaciones y EMBI; certificación; comercio con Venezuela y su cierre; aspersión, interdicción y el cierre del puente aéreo andino; revelaciones de la justicia de otro país y recortes decididos afuera.

**Término** (clase: semiendógeno, con un grupo exógeno de eventos con fecha decidida afuera):

$$
z^{(S)}_{k,t}=z^{\text{obs}}_{k,t}+h_k\!\left(s^{(S)}_{t-1},\,z^{(S)}_{\mathcal{E},t}\right)-h_k\!\left(s^{\text{obs}}_{t-1},\,z^{\text{obs}}_{\mathcal{E},t}\right),\qquad k\notin\mathcal{E}\quad(\text{salvo los eventos con fecha decidida afuera, que forman un grupo de }\mathcal{E})
$$

En un contrafactual, una serie semiendógena cambia con su función de respuesta $h_k$ (M1.28): más deuda, más probable una rebaja; más coca, más probable una descertificación. Hoy ninguna $h_k$ está estimada (peldaño 5): la serie queda en lo observado, el canal se marca «exploración» y entra con el intervalo de la regla 5. Esas series no entran a la separación de Q2a: se reportan como canal de la política interna. De los siete eventos de terceros que la base marca exógenos, entran como un grupo de la separación los cuatro con fecha decidida afuera y efecto en el país: el cierre del puente aéreo andino (1994, que fijó el +50 % de la coca y por eso no valida), la revelación de dic-2016 en EE. UU., la caída de la ayuda oficial de 2023 y el cierre de USAID en 2025. El apoyo de Cuba a un grupo armado insurgente (1975-1984) y el apoyo externo a otro (1978-1988) calibran a M8 y no tienen magnitud: quedan fuera (regla 5.1). La captura del gobernante de Venezuela (ene-2026) cae después de la historia: va como prueba de estrés de escenario (retorno o nueva salida de migrantes). Los hitos locales que siguieron a la revelación son semiendógenos.

- **Canal.** Spread y costo de la deuda (M2 y M9); fuerza pública y cofinanciación (M3 y M4); ataques por la ayuda militar en municipios con base (M4); coca por aspersión, interdicción y el choque andino (M4); comercio (M2); opinión (M6 y M7); garantes y apoyo externo en las alianzas (M8).
- **Rezago.** Comercio con un socio que se cierra: $X_t=X_{t-1}\,e^{-\lambda}$, con λ de 0,38 a 0,73 (retiene de 68 a 48 % por año) durante 2 a 3 años. Ayuda: un año presupuestal. Aspersión: el mismo año; anuncio de sustitución: 1 a 3 años (2014 → récord de 2017); choque andino: un año (1993 → 1994). Revelación: dirección y orden de tiempo sin identificar (solidez baja): la caída de la confianza en partidos y gobierno a los seis meses mezcla el plebiscito y el IVA de 19 %, a los 18 meses ya no se ve (−0,4 puntos, de −3,4 a +2,6) y la confianza en el ejecutivo sube 16,4 en el mismo lapso; no fija la ventana de ningún experimento.
- **Parámetros:**
  - Decaimiento del comercio con Venezuela, 2008-2010: 0,73; tasa continua por año ($X_t=X_{t-1}\,e^{-\lambda}$; retiene 48 %). Fuente: `wits-comercio-bilateral-colombia` (`terceros.economia`): de 6,09 a 1,42 miles de millones de USD. Peldaño 1; estimado.
  - Decaimiento del comercio con Venezuela, 2014-2016: 0,59; tasa continua por año (retiene 55 %). Fuente: `wits-comercio-bilateral-colombia` (`terceros.economia`). Los tres valores son tres episodios, no un rango de incertidumbre. Peldaño 1; estimado.
  - Decaimiento del comercio con Venezuela, 2016-2019: 0,38; tasa continua por año (retiene 68 %). Fuente: `wits-comercio-bilateral-colombia` (`terceros.economia`). Peldaño 1; estimado.
  - Determinaciones de incumplimiento en la certificación, condicionadas a la coca: 0,098 (0,027 a 0,25); por año (IC 95 % exacto de Poisson; 4 casos en 41 años, 1996, 1997, 2025 y 2026, agrupados en 2 episodios: el intervalo real es más ancho). Fuente: CHOQUES-MOTOR §4.1 (`crs-in12610-descertificacion-2025`). Peldaño 1; estimado.
  - Cierre de un socio grande (régimen raro): 0,035 (0,004 a 0,127); por año (IC 95 %; 2 casos en 57 años: 2009-2010 y 2015-2022 con Venezuela). Fuente: CHOQUES-MOTOR §4.1. Peldaño 1; estimado.
  - Canales de terceros en el territorio y en lo ilegal: por referencia: el coeficiente de la ayuda militar lo estima M4 en su cadena y Dube y Naidu (2015) solo valida (patrón reservado 24); aspersión de −0,022 a −0,03 ha por ha (Mejía, Restrepo y Rozo 2017) y +50 % de producción en un año por el choque andino (Angrist y Kugler 2008); las de cada canal. Fuente: `terceros.territorio` y `terceros.ilegal`. Peldaño 2; por referencia (dueño: M4).
  - Efecto de un escalón de calificación en el spread: no es un vacío de M10: es un mecanismo de M9 (lo produce el mercado de deuda del zoom); puntos básicos. Fuente: `terceros.fiscal` (nota); M9. Sin peldaño; mecanismo de M9.
- **Cruces de la matriz.** `terceros.economia` (M2, alta), `terceros.fiscal` (M2 y M9, media), `terceros.estado` (M3 y M4, alta), `terceros.territorio` (M4, alta), `terceros.ilegal` (M4, alta), `terceros.tierra` (M4, baja), `terceros.politica` (M5, baja), `terceros.sociedad` (M7 y M8, baja), `terceros.medios` (M7, baja), `terceros.opinion` (M6 y M7, baja) y `terceros.alianzas` (M8, media).
- **Solidez.** Alta en montos y fechas y en los canales del territorio y lo ilegal (M4); baja en la opinión y la política.
- **Se valida con:** `ter-calificacion-perdida-2021` (debe salir explicada por el estado fiscal, no como fuerza externa; prensa), `ter-odebrecht-acuerdo-eeuu-2016-12` (revelación exógena: entra a la separación y sus hitos locales no; verificado), `ter-cierre-usaid-2025` (exógeno y raro: prueba de estrés de corte de la ayuda; el −70 % es cifra de prensa) y, para los canales de M4, `ter-glifosato-2015-2026` y `ter-anuncio-sustitucion-coca-2014` (decisiones propias posteriores al corte de M4, 2012; verificados). Las de prensa no bastan para subir la calidad.

### Ideas y movimientos

**Qué le llega.** La protesta y los paros, con su intensidad y su persistencia; la llegada de ideas y movimientos nuevos (indígena, de mujeres, estudiantil, contramovimientos) y su difusión por cohortes; las ideas que cambian por escalones (sentencias y leyes) y la presión que retira reformas.

**Término** (clase: semiendógeno, porque la idea puede llegar de afuera pero la movilización depende del país):

$$
\Delta^{\text{idea}}_{m}=\Delta_m\!\left(\text{Evento}_{t^{*}}=1\right)-\Delta_m\!\left(\text{sin evento}\right),\qquad \mathbf{1}\{\overline{\Delta P}_{m,\omega}\le z_{\text{ruido}}\,\widehat{\text{se}}_{P,m,\omega}\}\ \text{dentro de}\ R_m
$$

La llegada de una idea o un movimiento con fecha t* (el $\text{Evento}_t$ de M1, que sube la innovación de la difusión por cohortes de M7, y la $\text{Norma}_t$, que mueve su techo; M5 lleva la movilización) es un factor de los escenarios de Q6 y Q7 y una prueba de estrés: se corre con y sin ella, con los parámetros de M7 y M5 por referencia. No entra a la separación de Q2a, porque la adopción depende del país (semiendógena). La protesta es además una restricción de las medidas robustas: una medida que la sube más que el ruido no cuenta como éxito en ese caso. Los paros nacionales grandes (cuatro en 57 años, agrupados) no son raros con el umbral central de M10.28: los genera M5 como proceso en los escenarios, y solo con la variante alta van como prueba de estrés con una fecha que M10 le pasa a M1.

- **Canal.** Protesta, umbrales y retiro de reformas (M5); agenda, repertorio, cohortes y afiliación religiosa (M7); confianza (M6); veto fiscal y costo de los paros (M2, a través de M5); partidos, consultas y alianzas con movimientos (M5 y M8); protesta contra armados (M4).
- **Rezago.** Persistencia anual de la protesta: ρ de 0,37 (1976-1990) a 0,88 (1991-2016), con 0,86 en todo el periodo, o sea una vida media de 0,7 a 5,4 años (4,6 con 0,86). Ese 0,86 está sesgado al alza, porque mezcla persistencia con la tendencia de la serie, y promedia ciclos de actores que no se mueven juntos. El efecto de una medida sobre la protesta se mide a 5 años como mínimo, de forma provisional hasta reestimar ρ con 1976-2014 y con tendencia; los 20 años que tardaría en disiparse el 95 % solo son una cota superior, sin evidencia. Las actitudes cambian por escalones de 5 a 7 años y las cohortes en décadas (`ideas_movimientos.opinion`).
- **Parámetros:**
  - Persistencia anual de la protesta (ρ): 0,86 en 1976-2016 (e.e. 0,09); 0,37 en 1976-1990; 0,88 en 1991-2016; coeficiente AR(1) del log de las luchas anuales (vidas medias de 0,7; 4,6 y 5,4 años). Fuente: `diaz-pabon-protesta-conflicto-replicacion` (`ideas_movimientos.sociedad`): «indicativo: mezcla persistencia con tendencia, por lo que sobrestima ρ; sin tendencia ni controles». Reestimar con 1976-2014 para no tocar la bóveda de M5. El mismo paquete figura como calibración y validación (patrón 29): procedencia.json debe dejarle un solo rol. Peldaño 1; estimado (indicativo; dueño: M5).
  - Paros nacionales grandes: 0,07 (0,019 a 0,18); por año (IC 95 % exacto de Poisson; 4 casos en 57 años, agrupados en episodios: el intervalo real es más ancho). Fuente: CHOQUES-MOTOR §4.1 (`ide-paro-civico-1977`, `ide-paros-2013`, `ide-paro-21n-2019` e `ide-paro-nacional-2021`). Peldaño 1; estimado.
  - Probabilidad de retiro de una reforma con protesta nacional ($p_{\text{ret}}$): intervalo de 0 a 1, sin evidencia: 2011 y 2021 retiradas, 2019 pasa; probabilidad; n = 3. Fuente: M5.8 (dueño); T06, P12 (sin respaldo estadístico). Peldaño 5; sin evidencia (dueño: M5).
  - Coeficientes de agravio, digital y oportunidad en los umbrales de movilización: son de M5 y de CHOQUES-MOTOR §3.3: con dos retiros no hay estimación; el digital tiene un ancho de otro país (+4,6 puntos porcentuales de probabilidad de protesta por +10 % de penetración de redes, Rusia) y el resto queda en exploración; adimensional. Fuente: CHOQUES-MOTOR §3.3; M5. Peldaño 5; exploración (dueño: M5).
- **Cruces de la matriz.** `ideas_movimientos.economia` (M2, media), `ideas_movimientos.fiscal` (M5 y M2, baja), `ideas_movimientos.estado` (M3 y M1, baja), `ideas_movimientos.territorio` (M4, baja), `ideas_movimientos.ilegal` (M4, baja), `ideas_movimientos.tierra` (M4, baja), `ideas_movimientos.politica` (M5, media), `ideas_movimientos.sociedad` (M5 y M7, media), `ideas_movimientos.medios` (M7, baja), `ideas_movimientos.religion` (M7 y M8, media), `ideas_movimientos.opinion` (M6 y M7, media) e `ideas_movimientos.alianzas` (M8, media).
- **Solidez.** Media en sociedad, política, opinión, religión, economía y alianzas; baja en el resto.
- **Se valida con:** `ide-paro-nacional-2021` (con el retiro de la reforma tributaria) e `ide-paro-21n-2019`, ambos después del corte de M5 (2014); para la llegada de ideas y movimientos, `ide-plebiscito-2016`, `ide-senado-2018-partidos-nuevos` e `ide-elecciones-2022` (política y alianzas) e `ide-contramovimientos-derechos-2015-2024` (el techo móvil: un Bass de techo fijo entrenado hasta 2015 predice unos 36 actores en 2024 frente a 107). Todos verificados. La serie del CINEP de 1975-1990 y los eventos hasta 2014 calibran y no validan.

### Natural

**Qué le llega.** El Niño y La Niña (fase e intensidad), y los sismos, avalanchas e inundaciones con su daño.

**Término** (clase: exógeno):

$$
\hat f_{\text{ENSO}}=f\!\left(\text{ONI}^{\text{obs}}\right)-f\!\left(\text{ONI}\equiv0\right),\qquad \hat f_{\text{des}}=f\!\left(\text{daño}^{\text{obs}}\right)-f\!\left(\text{daño}\equiv0\right)
$$

ENSO y desastres son dos grupos exógenos de la separación: el contrafactual es un clima neutral todos los años y ningún desastre. Los extremos raros (El Niño de +2,5 °C o más, desastre con 1.000 o más muertos) van como pruebas de estrés, no como promedio (el +2,5 °C es el escenario extraordinario de Andrian y otros, el que usa M1; la CEPAL define «extremo» como +2,25 °C); los sismos de magnitud 7 o más (cinco en 57 años) no son raros con el umbral central y M1 los genera como proceso.

- **Canal.** Crecimiento, inflación de alimentos y capital destruido (M2); reconstrucción y gasto (M2 y M3); ventana institucional (M3); eventos por fase de ENSO (M4).
- **Rezago.** Crecimiento en el año del pico; alimentos de 5 a 9 meses después; PIB por habitante hasta 5 años (panel global); reconstrucción en 1 a 3 años (FOREC: 2,5).
- **Parámetros:**
  - Δ del crecimiento con El Niño moderado: −0,5; puntos porcentuales de crecimiento; el estudio no trae intervalo: lo pone M0 por regla. Fuente: `andrian-2024-bid-el-nino-andes` vía CEPAL (2026), Cuadro 2 (`natural.economia`). El original lo leyó el banco de efectos el 9-dic (p. 18 del PDF y Gráfico 6): el escenario moderado es de +1,25 °C en el Niño 3.4 (nota 20, p. 16) y la cifra es una proyección condicional a él. M0 lo combina por metaanálisis con Andrian y Martin (−0,76). Peldaño 2; ancla provisional (la fija M0).
  - Δ del crecimiento con El Niño fuerte: −0,6; puntos porcentuales de crecimiento (sin intervalo del estudio). Fuente: `andrian-2024-bid-el-nino-andes` (cifra verificada en el original por el banco de efectos el 9-dic: p. 18 del PDF y Gráfico 6; escenarios de nota 20, p. 16: 1,25, 1,7 y 2,5 °C); antes, vía CEPAL (2026), Cuadro 2. Peldaño 2; ancla provisional (la fija M0).
  - Δ del crecimiento con El Niño extremo (+2,5 °C en Niño 3.4): −0,9; puntos porcentuales de crecimiento (sin intervalo del estudio; el pico de 2026, +2,73 °C, supera lo que vio el estudio). Fuente: `andrian-2024-bid-el-nino-andes` (cifra verificada en el original por el banco de efectos el 9-dic: p. 18 del PDF y Gráfico 6; escenarios de nota 20, p. 16: 1,25, 1,7 y 2,5 °C); antes, vía CEPAL (2026), Cuadro 2. Peldaño 2; ancla provisional (la fija M0).
  - Reconstrucción sobre daño: 0,54 (0,32 a 1,46); razón (mediana y extremos de cinco desastres). Fuente: `ern-colombia-2004-desastres` (`natural.fiscal`). Peldaño 1; ancla (la fija M0).
  - Distribución estacionaria de la cadena de ENSO (La Niña, neutral, El Niño): 0,38; 0,27; 0,35 frente a frecuencias observadas de 0,39; 0,27; 0,34; fracción de los años. Fuente: cálculo propio con la matriz de CHOQUES-MOTOR §4.1 (la cadena es coherente con lo observado). Peldaño 1; estimado.
  - El Niño extremo (pico ≥ +2,5 °C): 0,035 (0,004 a 0,127); por año (IC 95 %; 2 casos en 57 años: 2015-16 y 2026; con el corte de 2,25 de la CEPAL eran 3, con 1997-98, y 0,053, de 0,011 a 0,154). Fuente: CHOQUES-MOTOR §4.3. Peldaño 1; estimado.
  - Sismo de magnitud 7 o más: 0,09 (0,03 a 0,21); por año (IC 95 %; 5 casos en 57 años, USGS): no es raro con el umbral central. Fuente: CHOQUES-MOTOR §4.1. Peldaño 1; estimado.
- **Cruces de la matriz.** `natural.economia` (M2 y M1, alta), `natural.fiscal` (M2 y M3, alta), `natural.estado` (M3 y M1, alta), `natural.territorio` (M4 y M1, media), `natural.ilegal` (M4, baja), `natural.tierra` (M4, baja), `natural.politica` (M5, baja), `natural.sociedad` (M7 y M8, baja), `natural.alianzas` (M8, baja), `natural.opinion` (M6 y M7, baja, sin evidencia) y `natural.religion` (M7 y M8, baja, sin evidencia).
- **Solidez.** Alta en economía, fisco y Estado; media en territorio; baja o sin evidencia en el resto.
- **Se valida con:** `nat-nino-2014-2016` (−0,59 % del PIB según Melo León y otros, vía CEPAL 2026: es la estimación de un estudio, no un dato observado, y no es independiente de Andrian y otros mientras no se confirme el método de los dos) y `nat-nina-2010-2011` (−0,12 puntos de crecimiento en 2010: salida del modelo de equilibrio general del DNP en CEPAL-BID 2012, peldaño 4, que prueba coherencia con otro modelo y no con la realidad). Cuidado: si Andrian y otros (2024) estimaron con proyecciones locales sobre los mismos datos, el contraste de M10.32 para este canal sería un eco y no puede dar calidad alta; hay que leer el original.

### Sanitario

**Qué le llega.** Epidemias, sobre todo la COVID-19. El rigor de las medidas es una decisión propia (M1) y no es parte del choque.

**Término** (clase: exógeno en la epidemia; el rigor de las medidas es propio):

$$
\hat f_{\text{epi}}=f_{\{\text{epi}\}}-f_{\varnothing},\quad \hat f_{y^{*}}=f_{\{y^{*}\}}-f_{\varnothing},\quad \hat f_{\text{epi},y^{*}}=f_{\{\text{epi},y^{*}\}}-f_{\{\text{epi}\}}-f_{\{y^{*}\}}+f_{\varnothing},\qquad \text{rig}_t=\text{rig}^{\text{obs}}_t\ \text{en las cuatro corridas}
$$

La caída de 2020 mezcla la epidemia, la recesión mundial y el aislamiento. La recesión mundial es parte de la actividad mundial $y^*$ (el régimen de crisis global $G_t$ de M1), no un factor aparte; el aislamiento es propio (M1: el rigor lo decide el gobierno) y no puede quedar en la parte externa. Con cuatro corridas, con el rigor en lo observado en todas, salen la parte pura de la epidemia, la de la recesión mundial y su interacción; las tres suman $x^{\text{obs}}_{2020}$ − $f_{\varnothing,2020}$, la caída frente al mundo sin esos dos choques, no la caída observada. El costo del rigor se publica aparte, como propio, acotado por m. Una pandemia nueva es un choque raro (un caso en 57 años): va como prueba de estrés, repitiendo el perfil de 2020 en un año elegido, con y sin recesión mundial.

- **Canal.** Producción, empleo y pobreza (M2); déficit y regla fiscal suspendida (M2); estrés fiscal (M9); aprobación (M5); fondos y carga sanitaria (M3); reglas armadas en la cuarentena (M4).
- **Rezago.** El mismo trimestre; rebote de +10,8 % en 2021 y +7,3 % en 2022 (WDI, vía la ficha del plan 2018).
- **Parámetros:**
  - Caída del PIB en 2020: −7,2 revisado (la cifra vigente, WDI); −6,8 preliminar (DANE, feb-2021); % del PIB real. Fuente: `dane-pib-2020` (`sanitario.economia`). Peldaño 1; validación.
  - Costo en el PIB por punto de rigor (m): −0,11 a 0; puntos por punto del índice (cota que mezcla el choque mundial). Fuente: `oxcgrt-covid-politicas` (`sanitario.economia`): cálculo de F20 con los datos de 2020, así que no es independiente de la caída de 2020 que se usa para validar (circularidad débil, nota de la matriz). Peldaño 4; supuesto.
  - Déficit del gobierno nacional central, 2019 y 2020: 2,5 en 2019 y 7,8 en 2020 (dos años, no un rango); % del PIB. Fuente: CARF (2023), Tabla 1, vía la ficha del plan 2018 (`ficha-plan-2018:16`; `sanitario.fiscal`). Peldaño 1; validación.
  - Pandemia: 0,018 (0,0004 a 0,098); por año (IC 95 %; 1 caso en 57 años). Fuente: CHOQUES-MOTOR §4.3. Peldaño 1; estimado.
- **Cruces de la matriz.** `sanitario.economia` (M2 y M9, alta), `sanitario.fiscal` (M2, alta), `sanitario.estado` (M3, media), `sanitario.territorio` (M4, media), `sanitario.ilegal` (M4, baja), `sanitario.politica` (M5, media), `sanitario.sociedad` (M5 y M7, baja), `sanitario.opinion` (M6 y M7, baja, sin evidencia) y `sanitario.religion` (M7 y M8, baja, sin evidencia).
- **Solidez.** Alta en economía y fisco; media en Estado, territorio y política; baja o sin evidencia en el resto.
- **Se valida con:** `san-covid-19-2020-2022`: los tres términos exógenos deben sumar $x^{\text{obs}}_{2020}$ − $f_{\varnothing,2020}$ (no la caída observada) y la parte del rigor, que es propia, no puede pasar la cota de m. Las dos pruebas son débiles: la suma es casi una identidad si la interacción queda como residuo, y m sale de los mismos datos de 2020. Una prueba de verdad del aislamiento pediría otra señal, como la caída trimestral por sector del DANE. procedencia.json debe registrar a `dane-pib-2020` como validación y a `oxcgrt-covid-politicas` como supuesto.

### Migratorio

**Qué le llega.** El éxodo venezolano (exógeno: lo decide Venezuela), el desplazamiento forzado interno (semiendógeno: lo genera la violencia que simula M4) y la regularización (propia).

**Término** (clase: mixta: éxodo exógeno, desplazamiento semiendógeno y regularización propia):

$$
\hat f_{\text{mig}}=f\!\left(\text{flujo}^{\text{obs}}_{t}\right)-f\!\left(\text{flujo}_{t}=0\ \ \forall\,t\ge2015\right),\qquad D_t\notin\mathcal{E}
$$

El éxodo es un grupo de la separación (el contrafactual es que no hubiera llegado). El desplazamiento interno $D_t$ nunca es un choque: sale de la violencia de M4 y entra una sola vez. La regularización de 2021 es una palanca propia y va a Q1 y Q7. La captura del gobernante de Venezuela (ene-2026) abre escenarios de retorno o de nueva salida sin frecuencia: van como prueba de estrés.

- **Canal.** Salarios, ingreso, pobreza y Gini (M2); gasto en migrantes (M2); frontera y reparto por enclave (M4).
- **Rezago.** El mismo año; el flujo neto decae como $\text{flujo}_t=F_{\text{pico}}\,e^{-\lambda(t-t_{\text{pico}})}$: λ = 0,21 ajustado con 2018-2024 (vida media de 3,3 años) y 0,12 con 2020-2024 (5,8 años); son dos ventanas que se solapan, no dos regímenes.
- **Parámetros:**
  - Salario por hora por punto de oferta laboral migrante: −0,004; log por punto porcentual. Fuente: `penaloza-pacheco-2022-mercado-laboral` (`migratorio.economia`). Peldaño 2; ancla (la fija M0).
  - Pobreza monetaria por punto de inmigrantes: 0,5; puntos porcentuales por punto. Fuente: `lombardo-2021-cedlas-290-exodo-distribucion` (`migratorio.economia`). Peldaño 2; patrón reservado propuesto por M2 (no fija nada; integración del 5-dic).
  - Decaimiento del flujo migratorio neto: 0,21 (ajuste 2018-2024) y 0,12 (2020-2024): ventanas solapadas, no regímenes; tasa continua por año ($\text{flujo}_t=F_{\text{pico}}\,e^{-\lambda(t-t_{\text{pico}})}$; retiene 81 y 89 % por año). Fuente: `wdi-colombia-api` (SM.POP.NETM), vía CHOQUES-MOTOR §3.5: es una estimación de la ONU, cuyos valores recientes pueden ser proyecciones, e incluye la emigración de colombianos. Peldaño 1; estimado.
  - Éxodo masivo: 0,018 (0,0004 a 0,098); por año (IC 95 %; 1 caso en 57 años). Fuente: CHOQUES-MOTOR §4.3. Peldaño 1; estimado.
- **Cruces de la matriz.** `migratorio.economia` (M2, alta), `migratorio.fiscal` (M2, baja), `migratorio.estado` (M3, media), `migratorio.territorio` (M4 y M2, media), `migratorio.tierra` (M4, media), `migratorio.politica` (M5, baja), `migratorio.sociedad` (M7, baja), `migratorio.medios` (M7, baja) y `migratorio.opinion` (M6 y M7, baja).
- **Solidez.** Alta en economía; media en Estado, territorio y tierra; baja en el resto.
- **Se valida con:** `mig-etpv-2021-2023` (propia: no puede salir en la parte externa; verificado) y `ter-venezuela-frontera-2015-2022` (prensa). El éxodo mismo (`mig-exodo-venezolano-2015-2024`) fijó los efectos y además cae en la bóveda de M2: no valida este canal (nota de la matriz). La serie `mig-desplazamiento-interno-1985-2026` la debe reproducir M4; si apareciera como choque en la separación, habría doble conteo.

### Económico externo

**Qué le llega.** Precios del café, el petróleo, el carbón y el oro; la tasa de la Reserva Federal; la actividad mundial y las crisis financieras globales. El EMBI es semiendógeno; el tipo de cambio no es un choque: es salida de M2.

**Término** (clase: exógeno en precios, tasa y actividad mundial; semiendógeno en el EMBI):

$$
\hat f_{S}=\sum_{T\subseteq S}(-1)^{\lvert S\rvert-\lvert T\rvert}f_{T},\quad S\subseteq\mathcal{E}_{\text{eco}}=\{\text{TI},\ r^{*},\ y^{*}\},\qquad y_{t+h}-y_{t-1}=\alpha_h+\beta_h\,\xi^{\text{TI}}_{t}+\boldsymbol{\gamma}^{\prime}_{h}\,\boldsymbol{\zeta}_{t-1}+e_{t+h}
$$

Es el corazón de Q2a. Los términos de intercambio (TI), la tasa externa ($r^*$) y la actividad mundial ($y^*$, con las crisis financieras globales y la recesión de 2020) son tres grupos de la separación, con sus interacciones. Como se movieron juntos (2008-2009, 2020), apagar uno y dejar otro lleva al modelo fuera de lo observado: su interacción se publica como la parte que no se puede separar, y la variante los junta en un solo grupo. La respuesta del modelo a cada uno se contrasta con una proyección local sobre los mismos datos, con la innovación del choque (ξ) y no con su cambio bruto.

- **Canal.** Ingreso nacional, tipo de cambio real y crecimiento (M2); renta petrolera, regalías y subsidio a los combustibles (M2 y M3); costo de la deuda (M2 y M9); violencia por exposición municipal (M4).
- **Rezago.** Términos de intercambio, el mismo año; dividendos y regalías, un año después (2014 a 2015-2016); tasa de EE. UU., 1 a 3 años; apreciación, 1 a 3 años. Por eso el horizonte de las proyecciones locales es de 4 años.
- **Parámetros:**
  - Efecto en el PIB de un alza de 20 % en el crudo, a un año: 0,2 a 0,3 (el central es el punto medio, no una estimación); % del PIB, un año después. Fuente: autoridades colombianas citadas por el FMI (2006), Country Report 06/408, vía la ficha del plan 2002 (`ficha-plan-2002:6`; `economico_externo.economia`). Modelo oficial no visto; la ficha advierte que extrapolarlo fuera de su rango no vale. Peldaño 4; ancla (la fija M0).
  - AR(1) del log del precio nominal: café, petróleo, oro y carbón: 0,84; 0,87; 0,95; 0,88 (desviación del residuo: 0,27; 0,30; 0,19; 0,29); coeficiente (1970-2025). Fuente: `f16-bm-pink-sheet-commodities-1960-2026` (CHOQUES-MOTOR §4.1, cálculo propio indicativo). Supone un nivel nominal sin deriva ni inflación: hay que reestimarlo en términos reales, con tendencia o con una prueba de raíz unitaria. Peldaño 1; estimado.
  - Crisis financieras globales con efecto en Colombia: 0,07 (0,019 a 0,18); por año (IC 95 %; 4 casos en 57 años: 1982, 1998, 2008 y 2020): no es raro con el umbral central; es el régimen $G_t$ de M1, dentro del grupo $y^*$. Fuente: CHOQUES-MOTOR §4.1. Peldaño 1; estimado.
  - Participación externa en el ciclo, 1986-2011 (contraste de otra familia): 0,504 en 1986-2011; 0,304 en 1998-2000; 0,742 en 2008-2009 (tres periodos, no un rango); fracción del ciclo atribuida a choques externos, en valor absoluto. Fuente: Echavarría, González, López y Rodríguez (2012), Banco de la República, Borradores de Economía 728, Cuadro 1, p. 27 (leído en T07; no está en el catálogo). Peldaño 4; patrón reservado propuesto (modelo de otra familia; se cuenta aparte del umbral binomial).
- **Cruces de la matriz.** `economico_externo.economia` (M2, M1 y M9, alta), `economico_externo.fiscal` (M2 y M9, alta), `economico_externo.estado` (M3, media), `economico_externo.territorio` (M4, alta), `economico_externo.ilegal` (M4, media), `economico_externo.politica` (M5, media), `economico_externo.sociedad` (M5, baja), `economico_externo.religion` (M7, media), `economico_externo.alianzas` (M8, baja) y `economico_externo.opinion` (M6 y M7, baja, sin evidencia).
- **Solidez.** Alta en economía, fisco y territorio; media en Estado, ilegal, política y religión; baja o sin evidencia en el resto.
- **Se valida con:** `eco-caida-petroleo-2014-2016` (pérdida de ingresos petroleros del gobierno de 2,2 a 2,6 % del PIB: cálculo de la ficha del plan 2014 con la elasticidad del MHCP, no dato observado) y `eco-crisis-financiera-global-2008-2009` (crecimiento de 1,1 % en 2009, dato del WDI), ambos después del corte de M2 (2005) y ambos «pendientes» de verificación en la base de choques. `eco-contagio-1998-1999` es de calibración y no valida.

## Parámetros

Son todos de M10 y ninguno es libre: se fijan antes de calibrar y se publican con su sensibilidad. «Sin evidencia» marca los valores que no tienen fuente: son decisiones de análisis o rangos de sensibilidad propuestos. Los métodos no tienen peldaño («no aplica»). Los umbrales de las celdas de favorabilidad y gobernabilidad son de M5 (M5.4) y no se repiten aquí. Los de los operadores A1 y F1 a F3 (desde la fila de $\sigma_e$) los define M10, pero su valor y su peldaño los entrega M0 (M0.22); tampoco son libres: o se estiman con su propia muestra o van como rango de sensibilidad.

| Símbolo | Qué es | Neutro | Bajo | Central | Alto | Unidad | Fuente | Peldaño | Rol |
|---|---|---|---|---|---|---|---|---|---|
| $\bar\omega$ | Umbral de la cuña grande en la prueba de estructura (se compara con el límite inferior del intervalo de 90 % de ω̂) | infinito: nunca baja la calidad | 0,4 | 0,5 | 0,6 | fracción de la variación | ARQUITECTURA-MOTOR §2.1 y §4.4, criterio 8 (central); el rango y el uso del límite inferior son una propuesta, sin evidencia | no aplica | decisión de análisis |
| $\alpha_{\tau}$ | Nivel de la prueba de tendencia de la cuña, con corrección de Holm sobre las series que se prueban | 0 (nunca baja la calidad) | 0,01 | 0,05 | 0,1 | probabilidad (el valor crítico sale de simular el AR(1) de cada cuña, con b fijo) | Convención de 1, 5 y 10 %; Kiefer y Vogelsang (2005); Holm (1979). La arquitectura dice «tiene tendencia» sin umbral: propuesta, sin evidencia | no aplica | decisión de análisis |
| $T_{\min}$ | Años mínimos para aplicar la prueba de tendencia; con menos, la tendencia es solo una bandera descriptiva | infinito: no se prueba | — | 15 | — | años | Sin evidencia: propuesta del verificador matemático (5-dic-2026) | no aplica | decisión de análisis |
| $z_{\Delta}$ | Ancho de la prueba de Δ | sin prueba | — | 1,96 | — | errores estándar del propio estudio (intervalo de 95 %); con 3 o más estudios del mismo resultado, el t de Hartung y Knapp con k − 1 grados | ARQUITECTURA-MOTOR §4.1, patrón 11, que pide el intervalo del metaanálisis; con un estudio por resultado no hay metaanálisis (Hartung y Knapp 2001; IntHout y otros 2014) | no aplica | decisión de análisis |
| $\text{tol}$ | Tolerancia numérica de las identidades | sin control | — | 10⁻⁹ | — | fracción de la escala de la identidad (su término más grande) | Error de redondeo en doble precisión; sin evidencia empírica (es numérica) | no aplica | decisión numérica |
| $z_{q}$ | Ancho del intervalo de la proyección local para la calidad alta y para decidir en qué horizontes se distingue de cero | sin contraste | 1,64 | 1,96 | 2,58 | errores estándar de $\hat\beta_h$ | Convención de 90, 95 y 99 %; la arquitectura dice «dirección y orden de magnitud» sin cifra: propuesta, sin evidencia | no aplica | decisión de análisis |
| $\bar\rho_{T}$ | Cota de coherencia del PIB por habitante contrafactual frente al de referencia en el año T | sin cota | — | 1,64 | 2 | razón Chile/Colombia del año T (alto: Panamá/Colombia); los valores son los de 2025 (en 1990, 1,10 y 1,03) | T08, P7: cálculo propio con `wdi-colombia-api` (paridad de compra de 2021). No es independiente: la razón de 2025 con Chile calibra también el β de nivel de T08 (O10) | 1 | cota de soporte |
| $p_{\text{acel}}$ | Probabilidad anual de que empiece una aceleración del crecimiento (2 puntos o más por habitante sostenidos 8 años y al menos 3,5 % después); marca una medida como improbable | sin marca | 0,0197 | 0,0248 | 0,043 | probabilidad por año (bajo = África, central = América Latina, alto = Asia); en h años, $1-(1-p)^h$: 18 % en 8 años y 22 % en 10 con el central | Hausmann, Pritchett y Rodrik (2005), pp. 5 y 9, citados en T08, P8; M10 lee el valor que ancla M1 | 3 | cota de soporte |
| $T_i^{\,b}$ | Nivel bajo del eje de confianza, como observación de la ECP (M6.15 lo lleva a la escala de la legitimidad L de M6) | la observada de cada año | 0,08 | 0,11 | — | fracción con «mucha confianza», media de 15 instituciones (ECP) | Hipótesis de escenario de T09, P7: el nivel de 2021 (0,155, ECP 2021, que no es reservada) con otro choque como el de 2019-2021: ×0,68 da 0,105 ≈ 0,11 y restando los 7,2 puntos, 0,08. No usa la ECP 2023, que T09 propone como patrón reservado (`dane-ecp-microdatos`) | no aplica | supuesto de escenario (sin evidencia) |
| $T_i^{\,a}$ | Nivel alto del eje de confianza: el observado en 2019 con la ECP (M6.15 lo lleva a la escala de L) | la observada de cada año | — | 0,23 | — | fracción con «mucha confianza», media de 15 instituciones (ECP) | T09, P7 (`dane-ecp-microdatos`: 0,227 en 2019, 15 instituciones); en el índice LAPOP equivale al nivel de 2008-2011 (0,47 a 0,52) | 1 | entrada (nivel observado) |
| $C$ | Celdas de la malla | 1 (solo la celda observada) | — | 18 | — | celdas (18 en modo condicionado; 6 en modo emergente, donde la gobernabilidad sale del modelo) | ARQUITECTURA-MOTOR §2.3 (M10), §2.8 y §3 (Q6) | no aplica | decisión de análisis |
| $n_{\theta}$ | Juegos de parámetros del ensamble para decidir | 1 | — | 50 | — | juegos | ARQUITECTURA-MOTOR §2.8 y §4.3 | no aplica | decisión de cómputo |
| $n_{s}$ | Semillas por juego para decidir | 1 | — | 5 | — | semillas | ARQUITECTURA-MOTOR §2.8 y §4.3 | no aplica | decisión de cómputo |
| $n^{\text{fin}}_{\theta}$ | Juegos de parámetros del ensamble final (3 o 4 conclusiones) | 1 | 200 | 250 | 300 | juegos | ARQUITECTURA-MOTOR §4.3 (200 a 300; 250 es el punto medio) | no aplica | decisión de cómputo |
| $n^{\text{fin}}_{s}$ | Semillas por juego del ensamble final | 1 | — | 20 | — | semillas | ARQUITECTURA-MOTOR §4.3 | no aplica | decisión de cómputo |
| $\bar R$ | Umbral de robustez de una medida ($\hat R_m$ se publica con su intervalo) | 0 (todas serían robustas) | 0,7 | 0,8 | 0,9 | fracción de casos favorables | ARQUITECTURA-MOTOR §3, Q7 (central); el rango es una sensibilidad propuesta, sin evidencia | no aplica | decisión de análisis |
| $z_{\text{par}}$ | Errores estándar que debe pasar una diferencia pareada del zoom para publicarse (con McNemar exacto si hay menos de 25 parejas discordantes y Holm si hay varias medidas) | 0 (se publica todo) | — | 2 | — | errores estándar | ARQUITECTURA-MOTOR §2.3 (M9) | no aplica | decisión de análisis |
| $z_{\text{ruido}}$ | Ruido tolerado en violencia y protesta para contar un caso como favorable (los $\nu_V$ y $\nu_P$ de M10.29) | infinito: la restricción no actúa | — | 2 | — | errores estándar de la media del caso sobre sus semillas | Sin evidencia: decisión nueva. La arquitectura (§3, Q7) pide «sin subir la violencia ni la protesta» sin umbral; el 2 de §2.3 es para el zoom | no aplica | decisión de análisis |
| $\bar\lambda_{\text{raro}}$ | Frecuencia bajo la cual un choque va como prueba de estrés y no como promedio (un solo umbral para todas las familias) | 0 (todo se promedia) | 0,018 | 0,053 | 0,088 | casos por año (1, 3 y 5 casos en 57 años) | CHOQUES-MOTOR §4.3 («con uno a tres casos»); bajo y alto, sensibilidad propuesta | 1 | decisión de análisis |
| $\sigma_{Y}$ | Escala de la riqueza en el arrepentimiento | — | — | 0,94 | — | puntos de crecimiento anual medio del PIB por habitante (ΔY es el promedio anual sobre el horizonte) | Cálculo propio: desviación típica de las seis tasas decenales de T08, O1 (3,15; 1,19; 0,79; 2,64; 2,37; 1,34; wdi-colombia-api); con las tasas redondeadas del patrón 1 da 0,95 | 1 | escala de unidades (el 8-dic dejó de cambiar el orden: pregunta 5) |
| $\sigma_{D}$ | Escala de la distribución en el arrepentimiento | — | 2 | 3,1 | — | puntos del Gini (ΔD es la diferencia en el Gini al final del horizonte) | Sin evidencia. 3,1 es la desviación típica de los cuatro valores del patrón 10 (55,1; 58,5; 50,9; 54,4), que son puntos de giro de tramos de encuesta no comparables; 2,0 es la de los 30 datos de 1980-2024 (SI.POV.GINI de wdi-colombia-api, con cortes). Dentro de un tramo comparable el Gini cambió hasta 5,3 puntos en 12 años (1988-2000) Con dos órdenes separados, 2,0 o 3,1 solo cambian las unidades del arrepentimiento: se publican las dos. | no aplica | escala de unidades (el 8-dic dejó de cambiar el orden: pregunta 5) |
| $\bar\tau$ | Tau-b de Kendall mínima entre órdenes de medidas (con menos de 6 medidas, además la misma mejor y la misma peor) | sin control | — | 0,7 | — | tau | ARQUITECTURA-MOTOR §4.4, criterio 7 | no aplica | decisión de análisis |
| $\alpha_{\text{bin}}$ | Nivel del umbral de los patrones reservados contra el azar (binomial de Poisson con la probabilidad de acierto de cada patrón bajo su nulo) | sin control | — | 0,05 | — | probabilidad | ARQUITECTURA-MOTOR §4.4, criterio 4 | no aplica | decisión de análisis |
| $n_{\text{tr}}$ | Trayectorias del cribado de Morris | 0 | — | 20 | — | trayectorias | ARQUITECTURA-MOTOR §4.3 | no aplica | decisión de cómputo |
| $p$ | Niveles de la malla de Morris (paso δ = p/[2(p − 1)] = 2/3) | — | — | 4 | — | niveles | Morris (1991); valor usual en Saltelli y otros (2008) | no aplica | convención de método |
| $N_{\text{Sob}}$ | Muestra base de los índices de Sobol | 0 | — | 1.024 | — | puntos | ARQUITECTURA-MOTOR §4.3 | no aplica | decisión de cómputo |
| $d_{S}$ | Parámetros que pasan del cribado a Sobol | 0 | 15 | — | 20 | parámetros | ARQUITECTURA-MOTOR §4.3 | no aplica | decisión de análisis |
| $c_{I}$ | Corte de implausibilidad, aplicado al segundo máximo entre criterios | infinito | — | 3 | — | desviaciones típicas | ARQUITECTURA-MOTOR §4.3; Vernon, Goldstein y Bower (2010); regla de las tres sigmas de Pukelsheim (1994); el corte se calibra por simulación con el número efectivo de criterios | no aplica | convención de método |
| $\bar\iota$ | Fracción mínima de parámetros libres identificados (se fija después de la recuperación sintética y la matriz parámetro × patrón) | 0 | — | 0,7 | — | fracción de los libres | ARQUITECTURA-MOTOR §4.4, criterio 6 | no aplica | decisión de análisis |
| $a_{\iota}$ | Ancho máximo del intervalo posterior de 90 % frente al rango previo | — | — | 0,5 | — | fracción del rango previo | ARQUITECTURA-MOTOR §4.4, criterio 6 | no aplica | decisión de análisis |
| $n_{\text{emu}}/d$ | Corridas de entrenamiento del emulador por parámetro | — | — | 10 | — | corridas por dimensión | Loeppky, Sacks y Welch (2009), regla práctica; sin evidencia propia | no aplica | convención de método |
| $H$ | Horizonte de las proyecciones locales | 0 | 2 | 4 | 6 | años | Sin evidencia: cubre los rezagos de 1 a 3 años de `economico_externo.economia` y `economico_externo.fiscal` | no aplica | decisión de análisis |
| $L$ | Rezagos de control de las proyecciones locales (rezagos de y y del choque) | 0 | 1 | 2 | 4 | años | Sin evidencia | no aplica | decisión de análisis |
| $n_{\mathcal{E}}$ | Grupos de choques exógenos en la separación (sin solapes) | 0 | 6 | 9 | 10 | grupos ($2^n$ corridas por juego y semilla) | Sin evidencia: partición propuesta (tabla de grupos en «Reacción a los choques»): 9 grupos de series exógenas; 6 si se juntan por familia; 10 si se separa el petróleo del resto de los precios | no aplica | decisión de cómputo |
| $\bar r_{\phi}$ | Razón máxima entre el mayor y el menor Δ de las formas de la cuña para que salga cifra | infinito: basta el mismo signo | 2 | 3 | 5 | razón de valores absolutos | Sin evidencia: propuesta del verificador matemático (5-dic-2026) | no aplica | decisión de análisis |
| $\bar d_{\text{acop}}$ | Umbral de deriva del acople (M10.42) por encima del cual un motor no se acopla | infinito: todo se acopla | — | sin fijar | — | desviaciones típicas de las series del motor | ARQUITECTURA-MOTOR §2.1, regla 4, y §8 («se mide la deriva entre forzado y acoplado; regla de corte»); el valor no tiene evidencia: se fija en patrones.json antes de acoplar | no aplica | decisión de análisis |
| $c$ | Costo por corrida de la cadena acoplada | — | — | sin medir | — | segundos por corrida de 56 años | Sin medir; la única referencia medida es el motor de Steven: 0,041 s por partida de 56 años (ARQUITECTURA-MOTOR §2.8) | no aplica | entrada (se mide en E0) |
| $\mathcal{B}$ | Presupuesto de cómputo por etapa | sin límite | — | sin fijar | — | horas de cómputo | Se fija en E0 con c medido | no aplica | decisión de cómputo |
| $\sigma_e$ | Dispersión del log-peso de un enlace de conducta (A1, M10.A1) | 0 | 0 | sin cifra | 0,5 | adimensional (desviación típica del logaritmo del peso) | Techo de exploración propuesto, sin evidencia: con 0,5 el peso tiene coeficiente de variación de 0,53 y queda entre 0,39 y 2,01 en 90 % de los años (cálculo propio). Se estima por clase de enlaces con la dispersión del efecto entre episodios (M0.22); con menos de 10 episodios por clase no se estima | 5 | rango de sensibilidad (exploración) |
| $\varphi_e$ | Persistencia anual del log-peso de un enlace (A1) | no aplica con σ = 0 | 0 | sin cifra | 0,9 | por año | Cota dura $0\le\varphi<1$ (estacionariedad). El tope 0,9 es de exploración, del orden de la persistencia anual de la protesta (0,82 a 0,88, CINEP vía M0), que es una referencia y no una medida de este peso. Sin evidencia | 5 | rango de sensibilidad |
| $\pi_e$ | Probabilidad anual de que un enlace de conducta se corte y llegue su valor neutro (A1) | 0 | 0 | sin cifra | 0,3 | probabilidad por año | Cota $0\le\pi<1$; el tope 0,3 es de exploración: el enlace que pasa pesa 1/(1 − π) = 1,43 y la varianza del peso es $e^{\sigma^{2}}/(1-\pi)-1$. Sin evidencia; se estimaría con la fracción de episodios en que el efecto no aparece (con 0 de n, π ≤ 3/n) | 5 | rango de sensibilidad |
| $\rho_c$ | Parte de la varianza de z que viene del factor común del motor emisor, compartido por sus enlaces de conducta (A1) | no aplica con σ = 0 | 0 | sin cifra | 0,5 | fracción | Cota dura $0\le\rho_c\le1$; el tope 0,5 es de exploración. Sin evidencia: se estimaría con la correlación entre los residuos del efecto de enlaces que salen del mismo motor | 5 | rango de sensibilidad |
| $q_{\omega}$ | Cuantil del peso con que se prueba la estabilidad de un lazo (A1) | no aplica (con σ = 0 el peso es 1) | — | 0,999 | — | probabilidad | Decisión de análisis de este documento: da $\omega^{\text{alto}}=e^{3{,}09\sigma-\sigma^{2}/2}/(1-\pi)$; sin evidencia | no aplica | decisión de análisis |
| $n^{\text{A1}}_{s}$ | Semillas por juego de parámetros cuando A1 está prendido | 5 | 10 | 20 | 40 | semillas | Igual a $n^{\text{fin}}_{s}$ (ARQUITECTURA-MOTOR §4.3): la varianza que agrega A1 pide el ensamble de 20 semillas, y con 5 el error de Monte Carlo es el doble (M10.41) | no aplica | decisión de cómputo |
| $\alpha$ | Exponente de decaimiento de la influencia con la distancia (F1, M10.F1) | infinito: solo $W^{0}$, la vecindad de hoy | 0,5 | sin cifra | 6 | adimensional | Sin evidencia colombiana. Referencia de estructura: $\alpha_c=\ln b/\ln r$, la dimensión de la jerarquía (cerca de 2 para la geografía plana); Kleinberg (2000) muestra que el exponente igual a la dimensión es el que reparte el peso por igual entre escalas. Con un estudio de otro país que mida el decaimiento con la distancia: peldaño 3 con el rango doble (M0.22) | 5 | rango de sensibilidad (exploración) |
| $d_0$ | Distancia de ablandamiento de la potencia (F1) | no aplica (con α = ∞ no actúa) | — | por calcular | — | km, o saltos en el grafo | Dato derivado, no estimado: la mediana de la distancia al vecino más cercano de los centroides municipales (bajo y alto, la mitad y el doble); sin cifra hasta cargar los centroides | 1 | dato derivado |
| $L$ | Niveles de la jerarquía anidada (F1): municipio, subregión, departamento y nación | no aplica | — | 3 | — | niveles por encima del municipio | ARQUITECTURA-MOTOR §2.6 (escalas del territorio) | no aplica | estructura |
| $\delta$ | Orden de la diferencia fraccional, δ = H − 1/2 (F2, M10.F2) | 0 (el AR o el Bass de hoy, H = 1/2) | −0,4 | 0 | 0,4 | adimensional | Cota dura $\lvert\delta\rvert<1/2$ (estacionario e invertible, Hosking 1981); 0,4 deja margen con el borde. Sin evidencia colombiana: el error estándar de $\hat\delta$ con 57 años es de 0,10 a 0,24 sobre un rango de 1 (cálculo propio). En el Bass, de 0 al techo 0,4 (la definición fija el signo: orden $1-\delta\le1$; M0.6). Con un estudio de otro país: peldaño 3 con el rango doble | 5 | rango de sensibilidad (exploración) |
| $K$ | Años de memoria que se guardan (F2) | no aplica (con δ = 0 todos los pesos $\pi_k$, $k\ge1$, valen 0) | 10 | 20 | 30 | años | Decisión de análisis, sin evidencia: $K\le\lfloor\lvert T^{c}\rvert/2\rfloor$ cuando δ se estima (de 4 años en M6 a 18 en M2); en las corridas 20 por defecto, y lo que pase de la ventana estimada es extrapolación | no aplica | decisión de análisis |
| $\eta$ | Proporción de umbrales uniformes que se mezcla con los de hoy (F3, M10.F3) | 0 (los umbrales de hoy) | 0 | sin cifra | 1 | adimensional | Cota dura $0\le\eta\le1$. Sin evidencia colombiana; de 0 al techo porque la definición fija el signo (M0.6). El umbral uniforme es el caso crítico ($\nu=1$) de Granovetter (1978) y Watts (2002) | 5 | rango de sensibilidad (exploración) |
| $\hat\tau$ | Exponente de la cola de los tamaños de cascada observados (contraste, no insumo; F3) | no aplica | 1,5 | sin cifra | 3,5 | adimensional (exponente de la densidad; $\mathbb P(S>s)$ cae con pendiente $-(\tau-1)$) | Ventana de comparación propuesta, sin evidencia colombiana: 3/2 es la ramificación crítica de campo medio (verificada por simulación) y 2 a 3 es lo que suele hallarse en tamaños de eventos (Newman 2005). Se estima con el protocolo de Clauset, Shalizi y Newman (2009) cuando lleguen los microdatos | 5 | contraste (supuesto) |
| $R_{\max}$ | Pasadas máximas de una cascada dentro del año (F3) | — | — | 50 | — | pasadas | Decisión de cómputo; la iteración termina en a lo sumo N pasadas, y las veces que se toca $R_{\max}$ se cuentan | no aplica | decisión de cómputo |
| $n^{\text{F3}}_{s}\ \text{y}\ n^{\prime}_{\theta}$ | Semillas por juego y juegos de parámetros del ensamble reducido con que se corre F3 | 1 | — | 100 | — | semillas (100) y juegos (10) | Cálculo propio: con 100 observaciones en la cola el error estándar de $\hat\tau$ es $(\tau-1)/\sqrt{n}$ = 0,10 con τ = 2 | no aplica | decisión de cómputo |

## Entradas y salidas

**Entradas** (M10 lee; no es dueño de ninguna de estas variables):

| Variable | Unidad | De | Cuándo |
|---|---|---|---|
| Efectos con rango, diseño, canal único, peldaño y cita literal | la de cada efecto | M0 (`datos/efectos.json`, por construir) | fuera del paso, antes de correr |
| Rol de cada estudio: ancla, patrón de calibración o patrón reservado | categoría | M0 (`datos/procedencia.json`, por construir) | fuera del paso |
| Patrones con métrica, tolerancia, modelo nulo y criterio de rechazo, con su huella | — | M0 (`datos/patrones.json`, por construir) | fuera del paso, antes de calibrar |
| Series observadas de 1970-2025 (unas 60 nacionales) | la de cada serie | M0 (`datos/series/`, por construir) | fuera del paso (corrida base) |
| Cuñas de cada serie en su escala, con las series modeladas sin cuña | la de cada serie | M2, M3, M4, M5, M6 y M7 (el dueño de cada serie) | fuera del paso, después de la corrida base (para M10.6 a M10.9 y el tablero) |
| Serie, clase (exógeno, semiendógeno o propio) y fecha de cada choque; interruptores aplicados y bitácora de choques | la de cada choque | M1 | mismo año (modo histórico) |
| Procesos de escenario de los choques y su frecuencia | por año | M1 | fuera del paso (modo escenario) |
| Población por departamento (M7.1), con sus diferencias por desplazamiento y por migración externa | personas | M7 | mismo año (paso 10, para M10.12) |
| Favorabilidad $F_g$ y gobernabilidad $G_g$ con sus celdas (M5.4 y su regla), la cuota $s_g$ y el margen; protesta $I_t$ y paros | categoría; fracción; puntos; luchas por año | M5 | mismo año (paso 10; Q6 y Q7) |
| Semáforo de alianzas | categoría | M8 | mismo año |
| Apropiación vigente y gasto ejecutado por partida y nivel de gobierno | billones de pesos de 2015 | M3 | mismo año (paso 10, para M10.11) |
| Legitimidad L (escala del índice LAPOP) y su observación con la ECP (M6.15) | fracción | M6 | año siguiente (M10 la lee después de correr, para verificar la celda C) |
| Probabilidad de los siete estados conjuntos de control por unidad (π de M4) y homicidios | fracción; por 100.000 habitantes | M4 | mismo año (paso 10, para M10.13) |
| Deuda b, deuda neta del fondo $b^{n}$ y fondo F; tasa efectiva i; crecimiento del PIB nominal γ; balance primario pb; tipo de cambio e y parte externa $\sigma^{fx}$; cuña de la deuda a; PIB por habitante a precios constantes, Gini y pobreza | % del PIB; tasas; índice; pesos constantes; puntos | M2 | mismo año (paso 10, para M10.14 y el tablero) |
| Diferencias pareadas en default a 40 trimestres (y en estallido, solo diagnóstico); deltas fiscales | puntos porcentuales; % del PIB | M9 | fuera del paso, cuando se pide (el diagrama lo marca como mismo año) |
| Bitácora: qué movió cada cambio | registro | M1 a M9 | mismo año |
| Estructura territorial y distancias: árbol municipio ⊂ subregión ⊂ departamento ⊂ nación, distancias $d_{ij}$ (geográfica, de red o social) y $d_0$ (propuesta: M0 las entrega como dato) | km o saltos; adimensional | M0 (por construir: datos geográficos y de red del DANE, el IGAC y los motores) | fuera del paso, al crear la versión |
| Parámetros de A1 y F1 a F3 por clase (σ, φ, π, ρ_c, α, δ, η y τ) con su peldaño y su estado: estimado, intervalo sin evidencia o exploración | los de cada parámetro | M0 (M0.22) | fuera del paso, al crear la versión |
| Episodios observados del efecto de cada enlace y tamaños observados de cascadas (protestas, olas de violencia, conversiones, retiros de depósitos) | efecto por episodio; unidades activadas | M0 (microdatos del CINEP, MinTIC, SIMCI, CNMH y HRDAG, y Superfinanciera, cuando lleguen) | fuera del paso |

El diagrama solo tiene las aristas de M0, M8 y M9 hacia M10: faltan las de M1 a M7, que son lecturas del paso 10 (identidades) o de después de correr (cuñas, legitimidad y tablero), y la de M6 para el eje de confianza. Algunos dueños aún no declaran a M10 como lector: M2 de la deuda bruta y neta, su composición y la tasa efectiva (hoy solo a M9); M3 de la apropiación y el gasto ejecutado; y M4 de la π por unidad (hoy solo manda mapas).

**Salidas** (M10 es dueño del contrato, de los modos, de la regla y la forma de las cuñas, de la configuración de cada corrida y del tablero):

| Variable | Unidad | A | Cuándo |
|---|---|---|---|
| Contrato de cada variable compartida: unidad, dueño, lectores, rango, neutro, peldaño y fuente | — | M1, M2, M3, M4, M5, M6, M7, M8, M9 | fuera del paso, antes de correr |
| Modo de cada motor: forzado, acoplado o neutro | categoría | M1, M2, M3, M4, M5, M6, M7, M8, M9 | fuera del paso, antes de correr |
| Regla y forma de la cuña: escala de cada tipo de serie, forma φ y si es año a año o congelada | — | M2, M3, M4, M5, M6, M7 | fuera del paso, antes de correr |
| Celda de escenario, juego de parámetros y semilla de cada motor (la del zoom es s misma) | — | M1, M2, M3, M4, M5, M6, M7, M8, M9 | fuera del paso, antes de correr |
| Palanca o medida del experimento, con su año de entrada en vigor | la de la palanca | M1 (la activa en su año y la pasa a M2, M3, M4 y M6), M5 (agenda de reformas en escenario), M2 (parámetros de una regla que rige toda la corrida, como $s^{B}$) | fuera del paso, antes de correr |
| Interruptores de la separación (los grupos que se apagan), su senda de referencia y las fechas de las pruebas de estrés | — | M1 | fuera del paso, antes de correr |
| Modo, semilla pareada, escenario, juego de parámetros y pedido de la prueba de estrés (ancla y medida) | — | M9 | fuera del paso (paso 11, cuando se pide) |
| Cada cifra con peldaño, rango, sus tres partes y la calidad de la dinámica | la de la cifra | tablero (página y laboratorio) | fuera del paso, después de correr |
| Atribución por plan (Shapley) y separación de factores con sus interacciones | la de la salida | tablero: Q1 y Q2a | fuera del paso, después de correr |
| Orden de medidas con su robustez y su intervalo, su arrepentimiento y la parte que depende de peldaños 3, 4 y 5 | — | tablero: Q6 y Q7 | fuera del paso, después de correr |
| Bitácora causal del año | texto | tablero | mismo año (paso 10) |
| Huellas SHA-256 de patrones y predicciones | — | tercero que sella (decisión D9: Edwin o Steven, siempre alguien que no construye) | fuera del paso, antes de calibrar |
| Peso aleatorio $\omega_{e,t}$ de cada enlace de conducta de las 40 aristas de la sección H, sorteado por semilla antes de correr, para todos los años (con su factor común por emisor) | adimensional | M1 (desde M2, M4 y M5), M2, M3, M4, M5, M6, M7, M8 | fuera del paso, antes de correr; el receptor lo usa en el mismo año o en el anterior, según la arista |
| Bandas con y sin A1 y F1 a F3, razón de anchos, $\mathbb P(S>s)$, $\tau$ del modelo, $\nu$ y $s_{\max}$ | la de la cifra; adimensional | tablero: Q6 y Q7 | fuera del paso, después de correr |

Cada cuña es del motor dueño de su serie (M2.0, la u de M3, la $w^{y}$ de M4, las $\varepsilon^{A}$ y $\varepsilon^{I}$ de M5, M6.20 y la ε de M7): la calcula con la regla y la forma que fija M10, y M10 la lee después de la corrida base para sus pruebas y la publica. M10 no escribe ninguna variable dentro del paso: lo que le llega a un motor en el año lo trae M1 (palancas con fecha, interruptores) o lo fija el contrato antes de correr.

## Cómo se calibra y cómo se valida

**M10 no se calibra contra patrones:** no tiene libres (tabla de la sección 4.5: «—»). Lo que sí ajusta con datos es esto:

| Qué | Serie (id del catálogo) | Periodo |
|---|---|---|
| Cuñas año a año de cada serie compartida (las calcula el motor dueño con la regla M10.1) | Series de M0: `wdi-colombia-api`, `pwt-11-0`, `f02-fmi-public-finances-modern-history-colombia`, `f02-dian-recaudo-anual-por-impuesto-1970-2026`, `f02-irc-deuda-gnc-historico-mensual` y las de cada motor | 1970-2025, en los años con dato |
| Cuñas congeladas de la prueba de estructura | Las mismas | $T^{c}$ de cada motor: M2 1970-2005; M3 2000-2015; M4 1993-2012; M5 1994-2014; M6 2005-2012 (cumplimiento) y 2004-2014 (confianza); M7 1996-2012 (creencias) |
| Valor crítico de la prueba de tendencia | AR(1) estimado de cada cuña; simulación con b fijo | $T^{c}$ de cada motor |
| Proyecciones locales (rival de otra familia) | `wdi-colombia-api` (PIB), `f16-bm-pink-sheet-commodities-1960-2026` (precios), `h7-fred-fedfunds-dff-tasa-efectiva-fondos-federales` (tasa externa), `noaa-oni-enso` (ONI); innovaciones con un AR de cada choque | 1970-2005 para construir; 2006-2025 solo dentro de la bóveda, que corre el tercero |
| Escalas del arrepentimiento (solo unidades, no blanco) | T08, O1 (`wdi-colombia-api`) y SI.POV.GINI de `wdi-colombia-api` | 1970-2025 |
| Emuladores | Corridas del propio modelo en un hipercubo latino | E1 a E6 |
| Costo por corrida | Prototipo mínimo: M2, embudo de M3 y M4 con 33 departamentos | E0 |

**Validación.** Cada criterio queda fijado en `datos/patrones.json` antes de calibrar, con su huella entregada a un tercero (decisión D9: Edwin o Steven, siempre alguien que no construye):

| Patrón | Serie | Periodo | Criterio |
|---|---|---|---|
| Recuperación sintética | Modelo de juguete con Δ y contribuciones conocidas | — | Cuñas con error menor que la tolerancia; placebo igual a 0; Shapley y la separación suman el total; Shapley igual al reparto de Harsanyi; las series del contrafactual quedan en su rango. Si falla, no se publica nada. |
| Prueba de Δ: rebaja de aportes de nómina de la Ley 1607 de 2012 (patrón reservado 11) | `f13-kugler-kugler-herrera-2017-reforma-2012-formalidad`, `f13-fernandez-villar-2017-parafiscales-informalidad`, `f13-bernal-et-al-2017-cambio-parafiscales-renta` (`f13-morales-medina-2016-reforma-2012-empleo` sale: da empleos en niveles y solo se leyó el resumen) | 2013-2015 | Pendiente: hoy no se puede correr. Cada resultado sale de un solo estudio y ninguno trae en el catálogo su error estándar: hay que leerlo de cada PDF (los tres se leyeron en verif-F13) y guardarlo en `datos/efectos.json`. Con un estudio no hay metaanálisis: la mediana del Δ del modelo, con cuñas año a año y en la población del estudio, debe caer en el intervalo de 95 % de ese estudio en cada resultado: informalidad de los afectados −4,8 puntos (Fernández y Villar; trabajadores afectados), empleo formal +4,3 % (Bernal y otros; micro y pequeñas empresas) y paso de informal a formal +3,5 puntos (Kugler, Kugler y Herrera; quienes ganan menos de 10 salarios mínimos). Si falla con todas las formas de la cuña, los Δ de ese canal no salen como cifra. El parámetro sale de otra reforma (Kugler y Kugler 2009), así que es una prueba de verdad. El catálogo les da a estos estudios usos de parámetro, calibración y validación: procedencia.json debe registrarlos solo como «reservado 11». |
| Prueba de Δ: regla fiscal de 2011, reforma tributaria de 2016 y lado del recaudo de la Ley 1607 (CREE) | Sin estimación cuasiexperimental en el catálogo (la Ley 1607 es la reforma tributaria de 2012: su lado de los aportes es la fila anterior) | — | Pendiente (ola 2a, punto 7); mientras tanto no cuenta. |
| Separación de Q2a frente a otra familia (patrón reservado propuesto) | Echavarría, González, López y Rodríguez (2012), Borradores de Economía 728, Cuadro 1, p. 27 (leído en T07; registrar en procedencia.json) | 1986-2011 | Propuesta, por fijar en patrones.json: $\chi^{\text{eco}}$ (solo términos de intercambio, tasa externa y actividad mundial) a 15 puntos o menos de 0,504 en 1986-2011 y el mismo orden de los periodos (2008-2009 mayor que 1986-2011, y este mayor que 1998-2000), con intervalo por bootstrap. Los 15 puntos no tienen evidencia; la diferencia entre el 0,40 de Abrego y Österholm y el 0,504 apenas los respalda. 1986-2005 y 1998-2000 son de la calibración de M2: solo 2008-2009 es posterior a su corte, y con periodos de 2 y 3 años el orden es una prueba débil. Se cuenta aparte del umbral binomial (si entrara, k*(12) = 10). Si falla, la dinámica de Q2a no pasa de media. |
| Reparto de la caída de 2020 | `san-covid-19-2020-2022` (`dane-pib-2020`) | 2020 | Los tres términos exógenos (epidemia, recesión mundial e interacción, con el rigor en lo observado) suman $x^{\text{obs}}$ − $f_{\varnothing}$ de 2020, la caída frente al mundo sin esos dos choques, y no −7,2 %; el costo del rigor, que es propio, no pasa la cota de m. Es una prueba débil: m sale de los mismos datos de 2020. |
| Contraste de la dinámica con proyecciones locales | Las de la calibración, en la bóveda de cada motor | 2006-2026 (M2) | Lo corre el tercero que abre la bóveda; sin él, ninguna cifra sale con calidad alta. |
| Rival de la nación | Pronóstico condicional con la misma información (VAR o proyecciones locales con los mismos choques y la cuña media) | 2006-2026 | M2 le gana en la prueba conjunta de Diebold y Mariano sobre las tres series y los horizontes 1 a 4, o en la razón de errores cuadráticos con intervalo por bootstrap por bloques y un margen fijado antes (compuerta 1). Con T = 20 la prueba por serie casi nunca pasa aunque el modelo sea mejor: la potencia simulada con el T real se publica antes de abrir la bóveda, y «no significativo» no quiere decir «peor». |
| Patrones reservados | Los 11 marcados R en la sección 4.1 de la arquitectura | Según el patrón | Aciertos de al menos k* de la binomial de Poisson con la probabilidad de acierto de cada patrón bajo su nulo (con 0,5 para todos: 9 de 11, 9 de 10, 7 de 8, 6 de 6). Se documenta que seis de los once son de M4 y comparten datos, y se publica la potencia. |
| Estabilidad del orden de medidas | Ensamble partido en mitades y variantes de estructura | E4 a E6 | Tau-b de Kendall de 0,7 o más (compuerta 4) y, con menos de 6 medidas, la misma mejor y la misma peor; si no, la tabla de medidas sale sin orden. |
| Prueba del paso | M4 y M5 trimestrales frente a anuales; un orden alterno de los motores | 1993-2024 | Mismos signos y tau-b de Kendall de 0,7 o más en el orden de medidas. |
| Estabilidad de los lazos (M10.10) | Pulsos pequeños en cada motor alrededor de la base | E1 a E4, al acoplar | Radio espectral del paso anual linealizado menor que 1; si no, el lazo no se acopla y se reporta. |
| Deriva del acople (M10.42) | Cada motor forzado frente a acoplado, de a pares | $T^{c}$ de cada motor | Deriva por debajo del umbral fijado en patrones.json; si un motor no pasa su prueba forzada o su deriva en dos intentos, se degrada a escenario exógeno (regla 4 de §2.1). |
| Huella y procedencia | node `tools/regresion.js` (existe) y `tools/procedencia.js` con `datos/procedencia.json` (por construir) | Cada commit | Idéntico en neutro, con la semilla del zoom igual a s; ningún estudio con dos roles. |
| Deriva del zoom antes de usar diferencias pareadas | 200 semillas desde 2010, 2014 y 2026 | 40 trimestres | Default del statu quo menor de 20 % (criterio 5 de la sección 4.4); si no, M10 no le pide diferencias al zoom para Q6 ni Q7. |
| Prospectiva 2027-2028 | Predicciones de M2 (crecimiento, déficit y deuda) con fecha y huella | 2027-2028 | Se comparan con los datos oficiales cuando salgan; es la única prueba ciega. |
| A1: cobertura fuera de muestra | Series de la bóveda de cada motor (las de la compuerta 1) y episodios observados por clase de enlaces | 2013-2024 | La cobertura de 90 % de las bandas con $\hat\sigma$ queda más cerca de 0,90 que con $\sigma=0$ y el puntaje de intervalo (M0.19, $\alpha=0{,}10$) baja, con la diferencia fuera de cero por bootstrap por bloques; si no, $\sigma=0$ (por clase). La potencia con 12 años se simula y se publica antes de abrir la bóveda; lo corre el tercero que abre la bóveda (D9). |
| A1: neutro, media 1, invariancia contable y pareo | Simulación sintética de $10^{5}$ caminos y la huella | — | Con $\sigma=0$ y $\pi=0$, $v^{\text{rec}}\equiv v$ y `tools/regresion.js` da «Sin regresión»; $\lvert\bar\omega-1\rvert$ menor que 3 errores estándar efectivos; la corrida contable y la de efecto idénticas con $\sigma>0$; el mismo camino de $\omega$ en la base y en cada contrafactual de una semilla. |
| F1: neutro, normalización y anidado | Árbol sintético de 64 unidades ($b=4$, $r=2$, $d_0=0{,}5$) | — | $\alpha=\infty$ da $W^{0}$ exacta; las filas suman 1 con error menor que $10^{-12}$; el anidado iguala al completo con distancia de árbol (diferencia menor que $10^{-12}$); $\rho(w)=1$. |
| F2: neutro, estabilidad y quiebres | Series sintéticas ARFIMA(1, δ, 0) con $\delta$ conocido, con y sin un quiebre | — | $\delta=0$ da el AR(1) y el Bass de hoy con diferencia 0; raíces del polinomio truncado fuera del círculo unidad; $\hat\delta$ recupera $\delta$ sin quiebre y cae a casi 0 con un quiebre que se declara (Diebold e Inoue 2001). |
| F1, F2 y F3 fuera de muestra | Panel municipal (CINEP, MinTIC, SIMCI, CNMH y HRDAG, Superfinanciera) cuando llegue | Calibración hasta $T^{c}$ de cada motor; bóveda 2013-2024 | La versión con $\alpha$, $\delta$ o $\eta$ en su intervalo le gana a la de hoy en la prueba de Diebold y Mariano de M10.33 (error de pronóstico a un año por unidad); si no, el operador queda solo como prueba de sensibilidad. |
| F3: tamaños de cascada | Series observadas de tamaños (protestas, olas de violencia, conversiones, retiros de depósitos) | Según la serie | Protocolo de Clauset, Shalizi y Newman (2009): cola de 100 observaciones o más, p-valor de bondad de ajuste de 0,10 o más y razón de verosimilitud no favorable a la lognormal ni a la exponencial; $\tau$ del modelo dentro del intervalo de $\hat\tau$. Hoy no hay microdatos: «pendiente». |

**Qué haría rechazar a M10:**

- si la recuperación sintética falla, nada sale como cifra;
- si ninguna prueba de Δ disponible pasa, se publican solo la contabilidad y el efecto medido, y la dinámica no sale como cifra (criterio 8 de la sección 4.4); hoy ninguna se puede correr, porque faltan los errores estándar;
- si una corrida viola una identidad o saca una serie de su rango, es un error de código: la cadena se para hasta arreglarlo;
- si un Δ cambia de signo entre formas de la cuña, o la mayor pasa de $\bar r_{\phi}$ veces la menor, esa cifra no se publica;
- si el orden de las medidas tiene una tau-b de Kendall menor de 0,7, la tabla de medidas sale sin orden (compuerta 4);
- si el paso anual acoplado no es estable (radio espectral de 1 o más), ese lazo no se acopla;
- si $\sigma$ no mejora la cobertura y el puntaje de intervalo de la bóveda frente a $\sigma=0$, vuelve a 0, por clase de enlaces (A1);
- si $\alpha$, $\delta$ o $\eta$ en su intervalo no le ganan a la versión de hoy fuera de muestra, el operador (F1, F2 o F3) queda solo como prueba de sensibilidad;
- si con $\sigma>0$ cambia la contabilidad o el efecto medido de una cifra (partes 1 y 2 de M10.17), es un error de código;
- si el radio espectral con los pesos en su cuantil 99,9 % es 1 o más, el enlace se acopla con un $\sigma$ menor o no se acopla;
- si la serie de tamaños no pasa el protocolo de Clauset, Shalizi y Newman, F3 no se contrasta y queda como exploración.

## Modo neutro

M10 apagado no hace experimentos: un solo juego de parámetros (los de `src/config.js` para el zoom y los centrales de M0 para lo demás), una semilla por partida (la del zoom es la misma s), la celda observada, todos los motores en modo neutro, ninguna palanca movida y sin cuñas. Así la cadena reproduce el modelo de Steven: node `tools/regresion.js` da idéntico (5 partidas de 40 trimestres con las semillas 1, 2, 3, 7 y 42; Monte Carlo de 8 paquetes con 60 corridas de 32 trimestres, semillas 1000 a 1059; curva de Laffer del IVA). Hacia la historia, con los motores forzados y las cuñas año a año, la corrida base reproduce lo observado (M10.3) y cualquier palanca en su valor observado da un Δ igual a 0 (M10.5).

Los valores que lo apagan: cuñas en 0 (o sin cuñas), $n_{\theta}=n_{s}=1$, $C=1$, ninguna palanca, $\bar R=0$, $z_{\text{par}}=0$, $\bar\lambda_{\text{raro}}=0$ y la semilla del zoom igual a la de la partida. Los umbrales de calidad ($\bar\omega$, $\bar r_{\phi}$, $c_I$, $\bar d_{\text{acop}}$) y el ruido tolerado ($z_{\text{ruido}}$) en neutro son infinitos, y el nivel de la prueba de tendencia ($\alpha_{\tau}$) es 0: no bajan nada. El neutro sirve para la huella y la prueba de neutralidad, no como supuesto de las respuestas.

Los cuatro operadores del 8-dic se apagan con $\sigma=0$ y $\pi=0$ (A1: $v^{\text{rec}}\equiv v$ exacto), $\alpha=\infty$ (F1: usa $W^{0}$, la vecindad de hoy de cada motor), $\delta=0$ (F2: $\pi_k=0$ para $k\ge1$ y $\tilde w_1=1$) y $\eta=0$ (F3: los umbrales de hoy). Con eso devuelven exactamente las ecuaciones del 5-dic, no consumen sorteos y no cambian la huella de `tools/regresion.js`. Ese neutro es solo para la huella y la comparación: con $\sigma$, $\alpha$, $\delta$ y $\eta$ «sin evidencia», las respuestas llevan sus intervalos en las bandas (peldaño 5) y no deciden el orden de las medidas.

## Artificios de cómputo

| Artificio | Algoritmo | Corridas | Costo aproximado |
|---|---|---|---|
| Cuñas | Una corrida base forzada por motor y la resta en la escala de cada serie, que hace el motor dueño | 1 por juego de parámetros y semilla | despreciable |
| Paso anual | Co-simulación de Gauss-Seidel de paso fijo, sin iterar dentro del año; los lazos se cierran entre años con los rezagos del contrato y su estabilidad se mide con pulsos (radio espectral) | — (más unos 2 pulsos por motor para el radio espectral) | la suma de los motores; dentro del año no hay convergencia que buscar |
| Huella | SHA-256 de las filas de la historia (`tools/regresion.js`) | 5 partidas + 480 de Monte Carlo + Laffer del IVA | unos 5 s (medido el 5-dic) |
| Separación y Shapley | Las mismas $2^n$ corridas, con la misma semilla, dan los términos de Stein y Alpert (inversión de Möbius) y los valores de Shapley (reparto de Harsanyi); con más de 10 causas, Shapley por permutaciones al azar (Castro, Gómez y Tejada 2009) | $2^n$ por juego y semilla; con n = 9 y 50 × 5: 128.000 | 1,5 h a 0,041 s por corrida; 36 h a 1 s |
| Malla y medidas | Hipercubo latino para los parámetros (McKay, Beckman y Conover 1979), números aleatorios comunes entre medidas y arreglo ortogonal para las variantes (Hedayat, Sloane y Stufken 1999) | 306.000 con 20 medidas, los dos modos y las tres partes, sin variantes ni otras formas de la cuña (94.500 solo en modo condicionado y sin partes); 450.000 en el ensamble final de 4 conclusiones | 3,5 h y 5,1 h a 0,041 s por corrida; 85 h y 125 h a 1 s |
| Robustez y arrepentimiento | Medias por caso sobre las semillas pareadas, conteos y máximos sobre la tabla de casos, bootstrap sobre los juegos θ y piso por permutación | — | despreciable |
| Diferencias pareadas del zoom | Media y error estándar de las diferencias por semilla; McNemar exacto con menos de 25 parejas discordantes; Holm entre medidas | 200 semillas × (M + 1) partidas de 40 trimestres | segundos (unos 0,011 s por partida de 60 trimestres, medido) |
| Cribado de Morris | Trayectorias de un factor a la vez con paso δ = 2/3 y la misma semilla en cada trayectoria; un parámetro ficticio como prueba del pareo y unos 10 pasos repetidos con otras semillas para medir el ruido | 20 × 132 + 20 = 2.660 | 0,7 h a 1 s por corrida |
| Emulador | Proceso gaussiano con núcleo exponencial cuadrático; hiperparámetros por máxima verosimilitud con gradiente y varios arranques; diagnóstico dejando uno fuera (Bastos y O'Hagan 2009) | 10 × d (150 a 200) | invertir una matriz de 200 × 200: despreciable |
| Índices de Sobol | Estimadores de Saltelli y otros (2010) y de Jansen (1999) sobre el emulador, recortados a [0, 1] y con intervalos por bootstrap | 17.408 a 22.528 evaluaciones del emulador, $N_{\text{Sob}}(d_S+2)$ | segundos |
| Ajuste por olas y ABC | Implausibilidad con el segundo máximo sobre 10^5 a 10^6 puntos del emulador, corridas nuevas en la región no implausible y ABC por rechazo o secuencial (Platt 2020) | unas 200 por ola, 3 a 5 olas | 0,2 a 0,3 h por ola a 1 s por corrida |
| Proyecciones locales | Innovaciones del choque con un AR por serie; mínimos cuadrados por horizonte con errores HAC o con rezagos aumentados (Montiel Olea y Plagborg-Møller 2021); bootstrap por bloques | — (datos) | despreciable |
| Diebold y Mariano | Con la corrección de Harvey, Leybourne y Newbold (1997), por serie y conjunta; potencia simulada con el T real | — (y unas 1.000 simulaciones para la potencia) | despreciable |
| Intervalo de la prueba de Δ | El intervalo de 95 % de cada estudio; con 3 o más estudios del mismo resultado, efectos aleatorios con Hartung y Knapp e intervalo de predicción; lo arma M0 | — | despreciable |
| Semillas por motor | splitmix64 para derivar un flujo por (partida, motor, año, unidad) y xoshiro128** en los motores nuevos; el zoom sigue con mulberry32 (`src/rng.js`) y la semilla s | — | despreciable |
| Bitácora causal | Registro por año de lo que anota cada motor, ordenado por la magnitud de cada contribución | — | despreciable |
| Deriva del acople | Cada motor corrido forzado y acoplado de a pares, sin cuñas año a año | 2 por motor y por par, por juego de parámetros | despreciable frente a la malla |
| Peso aleatorio de un enlace (A1) | Normales estándar por enlace y año con el factor común del emisor, filtro AR(1) en la escala de $z$, exponencial con la corrección $-\sigma^{2}/2$ y corte de Bernoulli normalizado; flujos por enlace con splitmix64 (M10.16) | $n^{\text{A1}}_s=20$: 1.224.000 con 20 medidas, 18 + 6 celdas y $n_\theta=50$ (cuatro veces las 306.000 de M10.27) | 14 h a 0,041 s por corrida; 340 h a 1 s |
| Red autosimilar (F1) | Pesos con la potencia de la distancia en una jerarquía municipio ⊂ subregión ⊂ departamento ⊂ nación; promedios por anillo en $O(N\,L)$; la vecindad de hoy como parte cercana | — ($\alpha$ es una coordenada de $\Theta$; +120 de Morris y unas 60 del emulador) | unas 4.400 operaciones por variable y año con $N\approx1.100$ y $L=3$ (la matriz completa serían 1,2 millones) |
| Memoria larga (F2) | Diferencia fraccional con la recursión de pesos, truncada a $K$ años; Bass de orden $1-\delta$ con pesos renormalizados; raíces del polinomio para la estabilidad | — ($\delta$ es una coordenada de $\Theta$; +120 de Morris) | $K+1$ veces la ecuación afectada; 132.000 números por 6 estados con $K=20$ |
| Cascadas de cola pesada (F3) | Umbrales sorteados una vez por semilla y unidad; punto fijo monótono sobre la red de F1; ajuste de la cola con el protocolo de Clauset, Shalizi y Newman | $n^{\text{F3}}_s=100$ por $n^{\prime}_\theta=10$: 504.000 con 20 medidas y 18 + 6 celdas | 5,7 h a 0,041 s; 140 h a 1 s; hasta $R_{\max}$ veces el barrido de F1 por año de cascada |

Los costos en horas son ilustrativos: usan dos cotas, 0,041 s por corrida (lo que tarda hoy el motor de Steven, medido) y 1 s, porque el costo de la cadena acoplada no está medido. Se reemplazan por el costo medido en E0.

**Comprobación con un modelo de juguete.** Para ver que las ecuaciones dan cifras con sentido, se corrió en Python un modelo de deuda inventado, con la renta petrolera de la ficha de 2010 (4,4; 6,9; 6,2; 5,9 y 5,3 % del PIB en 2010-2014), una regla fiscal y un umbral de prima de riesgo supuestos. Nada de esto es una respuesta sobre Colombia:

- con las cuñas año a año, la base reproduce la deuda «observada» con error 0, y el placebo da Δ = 0;
- ahorrar la mitad del exceso de renta de 2011-2014 baja la deuda de 2016 entre 3,1 y 4,0 puntos según la forma de la cuña, sin cambio de signo (M10.9 pasa);
- la prueba de estructura da ω = 1,56 porque la «verdad» del juguete tiene un choque fiscal desde 2015 que la cuña congelada no ve: la regla baja la calidad, como debe;
- con tres causas e interacciones, los valores de Shapley (2,95; 1,55; 0,30) suman el total (4,8), la separación también, y Shapley sale idéntico desde la separación (M10.24);
- con 3 medidas en 18 celdas × 50 × 5, la de menor arrepentimiento (0,46) solo es favorable en 62 % de los casos y la única robusta (80 %) tiene arrepentimiento de 0,71: los dos criterios pueden ordenar distinto, y por eso se publican los dos (en el juguete el ruido es común a las medidas, así que el máximo no crece con el número de casos; con ruido propio de cada medida sí crece, y por eso M10.30 publica un piso por permutación);
- con 200 semillas, 36 % de default en el statu quo y 30 % con la medida, el error estándar pareado es 0,026 (la diferencia de 6 puntos se publica, porque pasa de 5,2) y el no pareado 0,047 (no se publicaría: haría falta 9,4); con 28 parejas discordantes basta la aproximación normal, y McNemar exacto también la respalda (p = 0,036);
- las proyecciones locales con 56 años tienen un error típico de 0,14 a 0,21 por unidad de choque; desde el tercer año no distinguen la respuesta de cero, y por eso M10.19 solo da calidad alta en los horizontes donde sí la distinguen.

Los guiones (`comprobar.py` y `simular.py`) quedaron en la carpeta de trabajo de la sesión, fuera del repositorio.

## Debilidades y alternativas

- La cuña lo absorbe todo y puede cambiar con la política (crítica de Lucas). No hay prueba de que no cambie: se declara como supuesto en cada respuesta, y la crítica de Christiano y Davis (2006) a la contabilidad de ciclos sigue sin verificar. Alternativa: en las variantes, una cuña que dependa de la palanca, y la prueba de Δ como freno.
- Hoy no se puede correr ninguna prueba de Δ. La única con estimaciones independientes, la rebaja de aportes de 2012, tiene un estudio por resultado y el catálogo no guarda sus errores estándar; la regla fiscal de 2011, el lado del recaudo de la reforma de 2012 y la reforma de 2016 no tienen cuasiexperimentos en el catálogo (ola 2a, punto 7). Hasta leer esos errores, el criterio 8 de la sección 4.4 no se cumple y la dinámica no sale como cifra.
- La calidad alta exige un rival de otra familia con los mismos choques, y eso solo existe para choques exógenos con serie anual; con 56 años, además, las proyecciones locales solo se distinguen de cero en los primeros 1 o 2 años, así que la alta solo se podrá ganar en esos horizontes. Las palancas de política de Q1 y Q7 no tienen variación exógena: su dinámica no pasa de media. Alternativa: buscar un cuasiexperimento por palanca.
- Las proyecciones locales con 56 años anuales son ruidosas y sesgadas en muestras pequeñas (en el juguete, error típico de 0,14 a 0,21 por unidad de choque y sesgo del tamaño de la respuesta a 4 años; Herbst y Johannsen 2024). Alternativas: datos trimestrales desde 2000, un VAR bayesiano o el FAVAR de Echavarría y otros como contraste de nivel.
- Shapley depende del valor de referencia de cada causa y reparte las interacciones por igual, lo que puede esconder que dos causas solo pesan juntas. Por eso se publica al lado la separación con sus interacciones y 2 o 3 referencias. Alternativa: valores de Owen por grupos de causas. Mientras M0 no tenga causas con efecto, Q1 queda en juicio ordinal.
- La separación crece como $2^n$: con 9 grupos son 512 corridas por juego y semilla, y con 10, 1.024. La senda «apagada» (la de M1.27 o el nivel previo al choque) cambia los números: se publican las dos. Los términos de orden alto son ruidosos aun con sorteos comunes: se publican agregados.
- Las semiendógenas sin función de respuesta estimada (hoy todas) quedan en lo observado en los contrafactuales: es suponer que no reaccionan, y la parte externa de Q2a puede quedar subestimada. Por eso se marcan «exploración» y llevan el intervalo de la regla 5.
- La malla es gruesa y sus celdas se anclan en menos de 10 presidencias (T06); dar el mismo peso a las 18 celdas es un supuesto, porque no son probabilidades, y partes de algunas cajas nunca se observaron. Alternativa: descubrir escenarios con PRIM (Bryant y Lempert 2010) para decir dónde falla cada medida, en vez de solo contar.
- El umbral de 80 % y el arrepentimiento máximo son convenciones: otras métricas de robustez dan otros órdenes (Herman y otros 2015; McPhail y otros 2018) y el máximo puro lo decide un solo caso extremo. En el juguete, la medida con menor arrepentimiento solo era favorable en 62 % de los casos. Por eso se publican el percentil 90, el intervalo de $R_m$ y la sensibilidad al umbral (0,7 a 0,9).
- Los emuladores gaussianos suavizan los umbrales (grado de inversión, default, regla fiscal), justo donde la resta del Δ falla. Alternativa: clasificar primero el régimen y emular dentro de cada uno, con el diagnóstico de dejar uno fuera.
- Sobol supone parámetros independientes; con previos correlacionados hay que pasar a efectos de Shapley (Owen 2014).
- El paso anual con lazos rezagados puede perder respuestas de semanas (el paro de 2021 y el retiro de la reforma ocurrieron dentro del mismo año). La duración de cada lazo depende de qué lecturas declare el contrato con rezago (el de violencia, aprobación y presupuesto toma hoy un año, no dos), y eso cambia la estabilidad: se mide el radio espectral y se corre un orden alterno. Prueba: M4 y M5 trimestrales (sección 4.3, punto 6). Alternativa: iterar dentro del año hasta un punto fijo.
- La escala de la cuña por tipo de serie (log, logit, log-razón) garantiza el rango, pero cambia la forma principal frente a la aditiva de la arquitectura: la aditiva en niveles queda como variante de sensibilidad, y solo cuenta donde no saca series de su rango.
- El costo por corrida no está medido y el presupuesto puede obligar a recortar. Regla: todo recorte se declara y se dice cuánto crece el error de Monte Carlo (de 20 a 5 semillas, el doble).
- M10 suma muchas decisiones de análisis (formas de la cuña, referencias, umbrales, escalas): son grados de libertad del analista. Mitigación: se fijan antes en `datos/patrones.json`, con huella entregada a un tercero, y se publican todas las variantes.
- El contraste de Q2a con el FAVAR compara un modelo anual con uno trimestral de 1986-2011 cuyo «local» es un residuo y que trata como externos el riesgo global y la actividad mundial: solo $\chi^{\text{eco}}$ es comparable, 1986-2005 es dentro de muestra para M2 y el criterio es de orden de los periodos, no de cifra exacta.
- Los operadores del 8-dic entran sin evidencia colombiana: $\sigma$, $\varphi$, $\pi$, $\rho_c$, $\alpha$, $\delta$, $\eta$ y $\tau$ son intervalos de exploración. Con ellos la banda se ensancha y nada se decide; el riesgo contrario es leer esa banda ancha como incertidumbre medida. Se marcan peldaño 5 y la cifra que dependa de ellos lleva $\kappa^{(5)}_m$.
- El peso aleatorio de A1 es una representación, no una teoría: con un receptor no lineal, media 1 del peso no es efecto medio igual (Jensen), y con enlaces en lazo el producto de pesos puede crecer aunque la media del lazo sea estable. Alternativa que no se probó: pesos que dependan del estado (por ejemplo, de la confianza).
- La clasificación de contable frente a conducta es un juicio por variable y por lector. Las 11 flechas de M1 quedaron contables por decisión de este diseño y no del encargo (pregunta 1), y las variables mixtas (presencia estatal, hallazgos, recursos de cooperación, recaudo percibido) quedan con $\sigma=0$ hasta que el contrato separe la señal de la plata.
- F1 supone que la vecindad de hoy se puede escribir como una matriz $W^{0}$ por filas y que la parte lejana se puede construir con una distancia de árbol. Si un motor copia hoy de otra manera (por ejemplo, del promedio nacional), su neutro es ese caso y F1 solo agrega la parte cercana.
- F2 con $K=20$ solo ve 20 años: la memoria que pase de ahí es extrapolación, y con series de 57 años una memoria larga puede ser un quiebre (Diebold e Inoue 2001). F3 con $\tau\le3$ no tiene varianza y con $\tau\le2$ no tiene media: las reglas de significancia con medias y errores estándar (M10.29 y M10.31) no valen y se usa la mediana pareada.

## Preguntas para Edwin

**Ya decidida el 8-dic.** «¿Cómo comparo una medida que da más riqueza con otra que reparte mejor, para ordenarlas en Q7?» Decidida el 8-dic: objetivo por objetivo, con dos órdenes separados, uno de riqueza y otro de distribución, sin combinarlos. Se aplicó en M10.29, M10.30 y M10.35; la escala del Gini (2,0 o 3,1) deja de cambiar el orden y solo cambia las unidades del arrepentimiento, que se publican en las dos.

**1. ¿Los choques externos de M1 (precios, clima, pandemia, migración, ayuda) también llevan el peso aleatorio de A1, o solo la conducta de los motores?**

- **Ejemplo.** Hoy el efecto de los términos de intercambio en el PIB es una cifra por corrida: 0,0267 por cada log de términos de intercambio, con rango de 0,0108 a 0,0636 (Hernández 2013, vía M0). Una caída de 20 % (ln 0,8 = −0,223) resta 0,60 % del PIB. Con peso aleatorio de $\sigma=0{,}3$, el mismo choque restaría de 0,35 % a 0,93 % según el año, en 90 % de los casos. Ese desacuerdo entre episodios (1986, 1998, 2014-2016) es justamente lo que A1 modelaría, pero el banco ya lo abre con su rango: si se suman las dos cosas se cuenta dos veces, salvo que el banco entregue el intervalo de la media y el peso ponga la dispersión.
- **Opciones:**
  - (a) No por ahora: las 11 flechas de M1 pasan con σ = 0 y su variación entre episodios queda en el ancho del banco (M0.5 y M0.6). A1 corre solo en las 40 aristas de conducta.
  - (b) Sí, desde ya: el banco entrega el intervalo de la media (no el de predicción) y σ sale de la heterogeneidad entre episodios (M0.22), en las 11 flechas de M1.
  - (c) Sí, pero solo en la separación de factores de Q2a y en los choques con varios episodios medidos (precios y clima).
- **Recomendación:** (a): hoy ninguna clase tiene σ medida, así que (b) y (c) solo agregarían bandas sin evidencia; y es reversible, porque el tipo de cada arista es un campo de `datos/acople_aleatorio.json`. Cambia 11 aristas y 97 pares (arista, variable).

## Fuentes de método citadas

Las fuentes de datos y de efectos van con su id del catálogo en cada tabla. Estas son las de método, que el catálogo no trae:

- Andrianakis, I., y otros (2015). «Bayesian History Matching of Complex Infectious Disease Models Using Emulation». PLoS Computational Biology 11(1): e1003968.
- Bastos, L. y O'Hagan, A. (2009). «Diagnostics for Gaussian Process Emulators». Technometrics 51(4): 425-438.
- Blackman, D. y Vigna, S. (2021). «Scrambled Linear Pseudorandom Number Generators». ACM Transactions on Mathematical Software 47(4): artículo 36.
- Bryant, B. y Lempert, R. (2010). «Thinking Inside the Box: A Participatory, Computer-Assisted Approach to Scenario Discovery». Technological Forecasting and Social Change 77(1): 34-49.
- Castro, J., Gómez, D. y Tejada, J. (2009). «Polynomial Calculation of the Shapley Value Based on Sampling». Computers & Operations Research 36(5): 1726-1730.
- Chari, V. V., Kehoe, P. y McGrattan, E. (2007). «Business Cycle Accounting». Econometrica 75(3): 781-836.
- Christiano, L. y Davis, J. (2006). «Two Flaws in Business Cycle Accounting». NBER Working Paper 12647 (por verificar, como dice la arquitectura).
- Clauset, A., Shalizi, C. R. y Newman, M. E. J. (2009). «Power-Law Distributions in Empirical Data». SIAM Review 51(4): 661-703.
- DerSimonian, R. y Laird, N. (1986). «Meta-Analysis in Clinical Trials». Controlled Clinical Trials 7(3): 177-188.
- Diebold, F. X. e Inoue, A. (2001). «Long Memory and Regime Switching». Journal of Econometrics 105(1): 131-159.
- Diebold, F. y Mariano, R. (1995). «Comparing Predictive Accuracy». Journal of Business and Economic Statistics 13(3): 253-263.
- Echavarría, J. J., González, A., López, E. y Rodríguez, N. (2012). «Choques internacionales reales y financieros y su impacto sobre la economía colombiana». Banco de la República, Borradores de Economía 728, Cuadro 1, p. 27 (leído y verificado en la ficha T07; no está en el catálogo).
- Geweke, J. y Porter-Hudak, S. (1983). «The Estimation and Application of Long Memory Time Series Models». Journal of Time Series Analysis 4(4): 221-238.
- Giacomini, R. y White, H. (2006). «Tests of Conditional Predictive Ability». Econometrica 74(6): 1545-1578.
- Gomes, C., Thule, C., Broman, D., Larsen, P. G. y Vangheluwe, H. (2018). «Co-simulation: A Survey». ACM Computing Surveys 51(3): artículo 49.
- Granger, C. W. J. y Joyeux, R. (1980). «An Introduction to Long-Memory Time Series Models and Fractional Differencing». Journal of Time Series Analysis 1(1): 15-29.
- Granovetter, M. (1978). «Threshold Models of Collective Behavior». American Journal of Sociology 83(6): 1420-1443.
- Harris, T. E. (1963). The Theory of Branching Processes. Springer.
- Harsanyi, J. (1963). «A Simplified Bargaining Model for the n-Person Cooperative Game». International Economic Review 4(2): 194-220.
- Hartung, J. y Knapp, G. (2001). «A Refined Method for the Meta-Analysis of Controlled Clinical Trials with Binary Outcome». Statistics in Medicine 20(24): 3875-3889.
- Harvey, D., Leybourne, S. y Newbold, P. (1997). «Testing the Equality of Prediction Mean Squared Errors». International Journal of Forecasting 13(2): 281-291.
- Hedayat, A., Sloane, N. y Stufken, J. (1999). Orthogonal Arrays: Theory and Applications. Springer.
- Hausmann, R., Pritchett, L. y Rodrik, D. (2005). «Growth Accelerations». Journal of Economic Growth 10(4): 303-329 (cifras tomadas de la ficha T08, P8).
- Herbst, E. y Johannsen, B. (2024). «Bias in Local Projections». Journal of Econometrics 240(1): 105655.
- Herman, J., Reed, P., Zeff, H. y Characklis, G. (2015). «How Should Robustness Be Defined for Water Systems Planning under Change?». Journal of Water Resources Planning and Management 141(10): 04015012.
- Holm, S. (1979). «A Simple Sequentially Rejective Multiple Test Procedure». Scandinavian Journal of Statistics 6(2): 65-70.
- Hosking, J. R. M. (1981). «Fractional Differencing». Biometrika 68(1): 165-176.
- IntHout, J., Ioannidis, J. y Borm, G. (2014). «The Hartung-Knapp-Sidik-Jonkman Method for Random Effects Meta-Analysis Is Straightforward and Considerably Outperforms the Standard DerSimonian-Laird Method». BMC Medical Research Methodology 14: 25.
- Jansen, M. (1999). «Analysis of Variance Designs for Model Output». Computer Physics Communications 117(1-2): 35-43.
- Jordà, Ò. (2005). «Estimation and Inference of Impulse Responses by Local Projections». American Economic Review 95(1): 161-182.
- Kendall, M. (1938). «A New Measure of Rank Correlation». Biometrika 30(1-2): 81-93.
- Kendall, M. (1945). «The Treatment of Ties in Ranking Problems». Biometrika 33(3): 239-251.
- Kennedy, M. y O'Hagan, A. (2001). «Bayesian Calibration of Computer Models». Journal of the Royal Statistical Society B 63(3): 425-464.
- Kiefer, N. y Vogelsang, T. (2005). «A New Asymptotic Theory for Heteroskedasticity-Autocorrelation Robust Tests». Econometric Theory 21(6): 1130-1164.
- Kleinberg, J. (2000). «Navigation in a Small World». Nature 406: 845.
- Lempert, R., Popper, S. y Bankes, S. (2003). Shaping the Next One Hundred Years: New Methods for Quantitative, Long-Term Policy Analysis. RAND MR-1626-RPC.
- Loeppky, J., Sacks, J. y Welch, W. (2009). «Choosing the Sample Size of a Computer Experiment: A Practical Guide». Technometrics 51(4): 366-376.
- McKay, M., Beckman, R. y Conover, W. (1979). «A Comparison of Three Methods for Selecting Values of Input Variables in the Analysis of Output from a Computer Code». Technometrics 21(2): 239-245.
- McNemar, Q. (1947). «Note on the Sampling Error of the Difference Between Correlated Proportions or Percentages». Psychometrika 12(2): 153-157.
- McPhail, C., Maier, H., Kwakkel, J., Giuliani, M., Castelletti, A. y Westra, S. (2018). «Robustness Metrics: How Are They Calculated, When Should They Be Used and Why Do They Give Different Results?». Earth's Future 6(2): 169-191.
- Montiel Olea, J. L. y Plagborg-Møller, M. (2021). «Local Projection Inference Is Simpler and More Robust Than You Think». Econometrica 89(4): 1789-1823.
- Morris, M. (1991). «Factorial Sampling Plans for Preliminary Computational Experiments». Technometrics 33(2): 161-174.
- Newman, M. E. J. (2005). «Power Laws, Pareto Distributions and Zipf's Law». Contemporary Physics 46(5): 323-351.
- Owen, A. (2014). «Sobol' Indices and Shapley Value». SIAM/ASA Journal on Uncertainty Quantification 2(1): 245-251.
- Plagborg-Møller, M. y Wolf, C. (2021). «Local Projections and VARs Estimate the Same Impulse Responses». Econometrica 89(2): 955-980.
- Platt, D. (2020). «A Comparison of Economic Agent-Based Model Calibration Methods». Journal of Economic Dynamics and Control 113: 103859.
- Podlubny, I. (1999). Fractional Differential Equations. Academic Press.
- Pukelsheim, F. (1994). «The Three Sigma Rule». The American Statistician 48(2): 88-91.
- Robinson, P. M. (1995). «Gaussian Semiparametric Estimation of Long Range Dependence». The Annals of Statistics 23(5): 1630-1661.
- Saltelli, A., Annoni, P., Azzini, I., Campolongo, F., Ratto, M. y Tarantola, S. (2010). «Variance Based Sensitivity Analysis of Model Output. Design and Estimator for the Total Sensitivity Index». Computer Physics Communications 181(2): 259-270.
- Saltelli, A., y otros (2008). Global Sensitivity Analysis: The Primer. Wiley.
- Savage, L. J. (1951). «The Theory of Statistical Decision». Journal of the American Statistical Association 46(253): 55-67.
- Shapley, L. (1953). «A Value for n-Person Games». En Kuhn, H. y Tucker, A. (eds.), Contributions to the Theory of Games II, Annals of Mathematics Studies 28: 307-317. Princeton University Press.
- Shorrocks, A. (2013). «Decomposition Procedures for Distributional Analysis: A Unified Framework Based on the Shapley Value». Journal of Economic Inequality 11(1): 99-126.
- Steele, G., Lea, D. y Flood, C. (2014). «Fast Splittable Pseudorandom Number Generators». Proceedings of OOPSLA 2014, ACM SIGPLAN Notices 49(10): 453-472.
- Stein, U. y Alpert, P. (1993). «Factor Separation in Numerical Simulations». Journal of the Atmospheric Sciences 50(14): 2107-2115.
- Vernon, I., Goldstein, M. y Bower, R. (2010). «Galaxy Formation: A Bayesian Uncertainty Analysis». Bayesian Analysis 5(4): 619-669.
- Watts, D. J. (2002). «A Simple Model of Global Cascades on Random Networks». Proceedings of the National Academy of Sciences 99(9): 5766-5771.

## Verificación

Tres verificadores independientes revisaron este documento el 5-dic-2026: matemática (cada ecuación como regla de decisión o estimador, con simulaciones), evidencia (cada cifra contra el catálogo, la matriz y las fichas) y choques y acople (contrato, dueños, tiempos y familias de choque). Se aplicaron los hallazgos de gravedad alta y media que resultaron correctos y los bajos que eran baratos; donde un hallazgo estaba equivocado en una parte, se dice por qué. Lo que pide cambios en otros archivos (el diagrama, el catálogo u otros motores) queda anotado como pendiente para su dueño: este documento no los toca. Los guiones de cada verificador y las cuentas de esta corrección (cuentas.py) están en la carpeta de trabajo de la sesión, fuera del repositorio.

| Hallazgo | Lente | Gravedad | Qué se hizo |
|---|---|---|---|
| M10.8: la prueba de Δ no se puede construir (un estudio por resultado, sin errores estándar) | matemática | alta | Aplicado. M10.8 compara la mediana del ensamble con el intervalo del propio estudio (k = 1) y reserva Hartung y Knapp para tres o más estudios; la prueba queda «pendiente» hasta leer los errores estándar y no cuenta para el criterio 8 (también en la validación, las debilidades y el rechazo). |
| M10.7: la regla t > 1,96 rechaza por azar entre 15 y 73 % de las veces | matemática | alta | Aplicado. Valor crítico de b fijo calibrado por simulación con el AR(1) de cada cuña, nivel $\alpha_{\tau}$ con Holm, periodo $T^{c}$ y mínimo de 15 años; el parámetro $\bar t_{\tau}$ pasa a $\alpha_{\tau}$ y se agrega $T_{\min}$. |
| La cuña aditiva saca fracciones y conteos de su rango; M10.2 divide por $f_j$ ≤ 0 | matemática | alta | Aplicado. M10.1 mide la cuña en la escala de cada tipo de serie (identidad, log, logit o log-razón); la aditiva en niveles queda como variante que solo cuenta si respeta el rango (M10.2); M10.15 vigila el rango de toda serie; M10.9 pasa a formas por escala. |
| M10.14: identidad de la deuda vacía y con error de unidades | matemática | alta | Aplicado junto con el hallazgo igual de choques y acople: M10.14 es ahora M2.20, en % del PIB, con (1 + i)/(1 + γ), la valoración cambiaria aparte y la cuña $a_t$ de M2; se dice qué detecta ε en la base y en un contrafactual. |
| M10.19: la calidad alta no usa el error estándar; log de 0; h sin definir; el choque no es una innovación | matemática | alta | Aplicado. Alta exige que la respuesta del modelo caiga en $\hat\beta_h$ ± $z_q$·se en los horizontes donde la proyección local se distingue de cero; si en ninguno, no pasa de media. El choque es la innovación de un AR y las respuestas son acumuladas del log del nivel. $\bar\kappa_{\text{om}}$ se reemplaza por $z_q$. |
| M10.10: el lazo violencia, aprobación y presupuesto dura un año, no dos; sin condición de estabilidad | matemática | media | Aplicado. Texto corregido a un año; M10.10 admite lecturas con rezago declaradas ($\mathcal{R}$) y dice qué haría falta para que fueran dos; radio espectral menor que 1 para acoplar y un orden alterno como variante (filas nuevas de validación y artificios). |
| M10.1 y M10.3 usan estados distintos; semillas; huecos; cuña después de 2025; $T^{c}$ de M6 a M8 | matemática | media | Aplicado. Cuña recursiva sobre el estado de la base, indexada por juego y semilla; M10.3 vale en los años con dato, con interpolación en los huecos y la media de calibración después del último dato; $T^{c}$ de M6 y M7 agregados; M8 no tiene cuñas. |
| M10.6: ω con unos 20 cambios, sin intervalo ni nulo; varianza 0; niveles frente a cambios | matemática | media | Aplicado. ω̂ con intervalo de 90 % por bootstrap por bloques y regla sobre el límite inferior; comparación con la tendencia lineal (nulo de §4.1); niveles y cambios publicados; regla para series sin variación. |
| M10.9: el filtro de signo no mira la magnitud y bloquea el placebo | matemática | media | Aplicado. Mismo signo y razón máxima $\bar r_{\phi}$ = 3 sobre la mediana del ensamble, fracción de casos con cambio de signo, Δ contra la base de la misma forma y «sin efecto detectable» en vez de bloqueo. |
| M10.21: la regla de las semiendógenas no recibe los factores exógenos | matemática | media | Aplicado con el hallazgo de choques y acople sobre $g_k$: $h_k$ (la de M1.28) lleva los exógenos como regresores y se recalcula en cada corrida de la separación; mientras no esté estimada, la parte externa puede quedar subestimada y se marca. |
| M10.22 y M10.24: factores que se solapan (recesión mundial e $y^*$), n sin lista, ruido del término de orden alto | matemática | media | Aplicado, con un cambio: el grupo sanitario es la epidemia y no el aislamiento, porque M1 clasifica el rigor como propio (hallazgo de choques y acople). Tabla de 9 grupos sin solapes; la recesión de 2020 va dentro de $y^*$; sorteos comunes en las $2^n$ corridas; términos de orden mayor que 3 agregados con intervalo por bootstrap; $n_{\mathcal{E}}$ pasa a 6, 9 y 10. |
| El reparto de 2020 no suma la caída observada sino $x^{\text{obs}}$ − $f_{\varnothing}$ | matemática | media | Aplicado en M10.22, M10.24, Sanitario y la validación. |
| M10.29: el caso incluye la semilla; tolerancia solo en V y P; $z_{\text{par}}$ con dos funciones | matemática | media | Aplicado en parte. El caso es celda, juego y variante, con medias pareadas sobre las semillas; $z_{\text{par}}$ se parte en $z_{\text{par}}$ (zoom) y $z_{\text{ruido}}$ (V y P); $\hat R_m$ con intervalo por bootstrap. No se puso tolerancia en Y y D: son condiciones de mejorar, y una tolerancia contaría como éxito no mejorar. |
| M10.30: el máximo crece con los casos; $\sigma_D$ de cuatro niveles; $\sigma_Y$ es 0,95 | matemática | media | Aplicado en parte. Medias por caso, máximo y percentil 90 con el número de casos y piso por permutación; $\sigma_D$ pasa a 2,0-3,1 sin evidencia. $\sigma_Y$ se deja en 0,94: con las tasas sin redondear de T08 (O1) da 0,94; el 0,95 sale de las redondeadas del patrón 1. |
| M10.33: con T = 20 la prueba de Diebold y Mariano casi no tiene potencia | matemática | media | Aplicado. Prueba conjunta sobre series y horizontes, o razón de errores con bootstrap y margen previo; potencia simulada antes de abrir la bóveda; «no significativo» no es «peor». |
| M10.34: el umbral binomial supone p = 0,5 y aciertos independientes | matemática | media | Aplicado. Binomial de Poisson con la probabilidad de acierto de cada patrón bajo su nulo; se documentan la dependencia de los seis reservados de M4 y la potencia. |
| M10.36: Morris sin sorteos comunes; $\mu_i$ sin definir; unidades | matemática | media | Aplicado. Misma semilla por trayectoria, parámetro ficticio como piso de ruido (2.640 corridas), $\mu_i$ definido y salida en desviaciones típicas por rango previo. |
| M10.36 (9-dic, al cribar el zoom): con semillas comunes el ficticio sale con efecto 0 exacto y no es piso de ruido | matemática | media | Aplicado. El ficticio queda como prueba de determinismo y pareo; el ruido de un efecto se mide repitiendo unos 10 pasos con otro bloque de semillas, sin los inertes ($\hat\varepsilon$ = √(media(dif²)/2)); claro si $\mu^*$ > 2$\hat\varepsilon$. Medido en `docs/E0-deriva-corregida.md`, sección 6. |
| M10.39: el máximo sobre unos 60 criterios descarta parámetros verdaderos | matemática | media | Aplicado. Segundo máximo, corte calibrado con el número efectivo de criterios, variante multivariada, criterios categóricos aparte y denominador mayor que 0 por el previo de la discrepancia. |
| M10.16: huella del zoom, flujos que se desfasan, ciclo de mulberry32, semilla 0 | matemática | media | Aplicado. Semilla del zoom igual a s; flujos por motor, año y unidad con splitmix64 y xoshiro128** en los motores nuevos; semilla 0 rechazada; consumo de sorteos medido en E0. |
| M10.40: el 0,7 de identificación no está mostrado; $p_{\text{ef}}$ con términos negativos | matemática | media | Aplicado. Recuperación sintética y matriz parámetro × patrón antes de fijar el 0,7; libres solo con patrón propio; términos negativos recortados y fijos fuera de $n_L$. |
| M10.31: la regla normal publica con pocas parejas discordantes | matemática | baja | Aplicado: McNemar exacto con menos de 25 parejas discordantes y Holm entre medidas. |
| M10.35: con 3 o 4 medidas τ ≥ 0,7 exige el orden idéntico; no maneja empates | matemática | baja | Aplicado: tau-b y, con menos de 6 medidas, mejor y peor iguales con intervalo por bootstrap. |
| M10.18: $\kappa_m$ divide por $\Delta_m$; el peldaño 4 no tiene grupo; π con dos sentidos | matemática | baja | Aplicado: denominador $v(\mathcal{G}_f\cup\mathcal{G}_d)-v(\varnothing)$, publicado solo si pasa del ruido; el peldaño 4 va con los débiles; $\kappa^{(5)}_m$ aparte; la π de los controles lleva «ctrl». |
| M10.26: r = 0/0, margen antes de 1994, muestreo en la caja, 6 celdas en modo emergente | matemática | baja | Aplicado: muestreo uniforme en la caja, con lo no observado fuera de soporte; 6 celdas en modo emergente (también en M10.27); el 0/0 y el margen de la única vuelta quedan anotados para M5, dueña de esas reglas. |
| M10.20: cota por horizonte; probabilidad acumulada; definición incompleta de aceleración | matemática | baja | Aplicado: cota del año T con la base proyectada en escenarios; $1-(1-p)^h$; definición completa de Hausmann, Pritchett y Rodrik. |
| M10.27, M10.37 y M10.41: conteos y unidades | matemática | baja | Aplicado: $N_{\text{decidir}}$ con los dos modos, las tres partes y las formas (306.000 con 20 medidas); Sobol con $N_{\text{Sob}}(d_S+2)$ = 17.408 a 22.528; presupuesto en horas con procesos en paralelo; la fórmula del ancho solo para el error de Monte Carlo. |
| M10.28: paros y crisis (cuatro casos) no cumplen el umbral; λ migratorio leído como fracción | matemática | baja | Aplicado: un solo umbral (tres casos); paros, crisis y sismos de magnitud 7 van como procesos; λ como tasa continua con la fracción que retiene. |
| Bass: ventana de 15 años corta y t* sensible a p; AR(1) de precios nominales | matemática | baja | Aplicado: ventana hasta 95 % de m (19,6 y 29,1 años desde el origen del ajuste), sensibilidad de t* a p y salvedad del AR(1) nominal. |
| M10.11, M10.12 y M10.15: el descarte condiciona; escala sin definir; población que cuadra por construcción; apropiación | matemática | baja | Aplicado: una violación es error de código (la cadena se para); escala definida; población probada con la migración y el desplazamiento de M7.1; apropiación vigente. |
| M10.23 a M10.25: v(∅) = 0 sin decir; signo de Q1 y Q2a; χ con la cuña; sin intervalo | matemática | baja | Aplicado: v(∅) = 0 dicho; convenciones de signo; χ también sin la cuña, con intervalo por bootstrap. |
| M10.17 y notación: rangos de $\Delta^{\text{ef}}$; símbolos repetidos; $S_i$ fuera de [0, 1]; varianza negativa; Nelder-Mead | matemática | baja | Aplicado: muestreo con distribución fijada y percentiles 5-95; controles ζ, resto interno $\text{Int}_t$ y parámetros de Sobol $d_S$; recorte de $S_i$ y de la varianza; gradiente con varios arranques. |
| Prueba de Δ: pide intervalos de metaanálisis que no existen; Morales y Medina en niveles | evidencia | alta | Aplicado con el primer hallazgo: Morales y Medina sale del criterio; la población de cada resultado queda escrita; «pendiente» hasta tener los errores estándar. |
| $T_i^{\,b}$ se construye con la ECP 2023, propuesta como reservada, y no es un dato | evidencia | media | Aplicado: $T_i^{\,b}$ sale del nivel de 2021 (0,155 × 0,68 ≈ 0,11; 0,08 si se resta), con rango 0,08 a 0,11 y rol de supuesto de escenario; el alto es el nivel observado de 2019. |
| $\sigma_D$ sale de cuatro puntos no comparables; faltan las unidades de ΔY y ΔD | evidencia | media | Aplicado: $\sigma_D$ de 2,0 a 3,1, sin evidencia y por decidir con Edwin; ΔY como promedio anual y ΔD como Gini al final del horizonte; pregunta 1 con las dos escalas. |
| Los λ van en «fracción por año»; las ventanas migratorias se solapan | evidencia | media | Aplicado: tasa continua con la fracción que retiene; los tres episodios del comercio en filas aparte; 2018-2024 y 2020-2024 como ventanas solapadas; fuente SM.POP.NETM con la salvedad de la ONU. |
| ρ = 0,86 está sesgado al alza y de él salen ventanas de 5 y 20 años | evidencia | media | Aplicado: salvedad copiada; vidas medias de 0,7, 4,6 y 5,4 años; ventana de 5 años provisional y 20 años solo como cota sin evidencia; procedencia del paquete de Díaz Pabón anotada. |
| Bass: «después de la llegada» cuenta desde el origen del ajuste | evidencia | media | Aplicado: t* desde 1993 (picos en 2006 y 2011); 12 años para el celular y 16 para internet desde su llegada (2 a 7 desde el despegue de 2004-2008); ventana hasta 95 % de m. |
| Bellon: el rango mezcla tres magnitudes y omite el central | evidencia | media | Aplicado: central 0,074 (obligación, ventas, primer año); 0,055 a 0,12 solo como cota de sensibilidad; rango duplicado de 0,036 a 0,166; traslado al IVA menor que 1. |
| La cota m sale del mismo 2020 con que se valida | evidencia | media | Aplicado: la circularidad se dice en Sanitario y en la validación, con la propuesta de validar con la caída trimestral por sector; roles anotados para procedencia.json. |
| Paros nacionales: λ = 0,07 pasa el umbral de choque raro; eventos agrupados | evidencia | media | Aplicado con el hallazgo de choques y acople: un solo umbral, los paros como proceso de M5 y la nota «agrupados: el intervalo real es más ancho» en paros y certificación. |
| El Niño (Andrian y otros): de segunda mano, sin rango y tres intensidades leídas como rango | evidencia | media | Aplicado: tres filas, «vía CEPAL 2026, Cuadro 2; original sin leer», peldaño 2 provisional, Andrian y Martin (−0,76) y la falta de independencia de Melo León. |
| La regla 5.1 (lo sin evidencia queda fuera del Shapley y del orden robusto) no se aplica | evidencia | media | Aplicado: párrafo de canales sin evidencia en «Reacción a los choques» y reglas en M10.23, M10.29 y M10.18 ($\kappa^{(5)}_m$ aparte). |
| Bass sin rangos ni salvedades; peldaño 1 para un ajuste propio | evidencia | media | Aplicado en parte: rangos de M7 y de la matriz, techo que se mueve (79,3 % frente a m = 77,2), error con m fijo y q/p plana. Se deja el peldaño 1 que les da su dueño (M7) con la marca «estimación propia sin revisión de pares», que es una de las dos salidas que propone el hallazgo. |
| $\bar\rho$ = 1,64 calibra el β de nivel y además acota | evidencia | baja | Aplicado: se dice en M10.20 y en la fuente de $\bar\rho$; la cota es la del año T (1,10 en 1990). |
| Crudo: 0,25 es un punto medio, a un año, de un modelo no visto | evidencia | baja | Aplicado, con el informe del FMI (Country Report 06/408); la «caja 2» que cita el hallazgo no se pudo confirmar en la ficha y no se puso. |
| Validaciones que son salidas de otro modelo o de prensa | evidencia | baja | Aplicado: el tipo de cada validación va en cada familia; las de modelo prueban coherencia, no realidad, y las de prensa no bastan para subir la calidad. |
| Revelación: «6-12 meses, sin rastro a los 18» es de solidez baja | evidencia | baja | Aplicado: «dirección y orden de tiempo sin identificar»; no fija ventanas. |
| M10 lista 25 de los 73 cruces sin decir el criterio | evidencia | baja | Aplicado: cada familia lista todos sus cruces con motores y solidez, y se dice que M10 no es receptor de ninguno. |
| Procedencia: usos del catálogo, k*(12), tolerancia de 15 puntos, archivos que no existen | evidencia | baja | Aplicado: la limpieza de los usos queda pendiente para M0; el FAVAR se cuenta aparte (k*(12) = 10 si entra); los 15 puntos van sin evidencia; los archivos van marcados «por construir». |
| La Ley 1607 es la reforma tributaria de 2012 | evidencia | baja | Aplicado: lado de los aportes frente a lado del recaudo (CREE). |
| Umbrales de celda sin rango ni calificativos; $z_{\text{par}}$ en V y P sin fuente | evidencia | baja | Aplicado: los umbrales son de M5 (M5.4, con fraude y crisis de legitimidad) y salen de M10; $z_{\text{ruido}}$ es nuevo y va sin evidencia. |
| Sobol de 17.408 a 43.008 mezcla dos diseños; en la pregunta 1, 0,37 es 0,38 | evidencia | baja | Aplicado. |
| $\phi_k$: falta A12 y el peldaño de cada trayectoria de T08 | evidencia | baja | Aplicado en la tabla de estado y en M10.23. |
| Citas sin página, tabla o id | evidencia | baja | Aplicado: déficit (CARF 2023, Tabla 1), rebote (WDI vía la ficha de 2018), crudo (FMI 2006), λ migratorio (SM.POP.NETM), conteos de Poisson con sus eventos y AR(1) con su ventana. |
| M10.14 no es la identidad M2.20 de M2 | choques y acople | alta | Aplicado (ver la identidad de la deuda); la tabla de entradas pide a M2 todas las piezas. Hoy M2 le declara a M10 el balance, los intereses, el ajuste entre flujo y saldo y el tipo de cambio, pero no la deuda, su composición ni la tasa efectiva: queda anotado para M2. |
| La cuña tiene dos dueños | choques y acople | alta | Aplicado: cada cuña es del motor dueño de su serie; M10 fija la regla y la forma, la lee y la publica; la salida «cuñas» pasa a «regla y forma de la cuña» y se agrega la entrada. |
| El eje de confianza de la malla no existe en la escala de M6 | choques y acople | alta | Aplicado: C se define en la legitimidad L de M6 y los niveles de la ECP se traducen con M6.15; la entrada viene de M6. M7 ya no declara la confianza (lo corrigió su ficha). Falta la arista M6 → M10 en el diagrama. |
| Sanitario: el aislamiento es propio; la recesión mundial es $y^*$ | choques y acople | media | Aplicado: la epidemia con el rigor en lo observado, el rigor aparte con la cota m y la recesión dentro de $y^*$. |
| Dos definiciones de «apagar»; grupos sin lista; falta la salida a M1 | choques y acople | media | Aplicado: «apagar» es M1.27 (variante: el nivel previo); tabla de grupos; salida nueva a M1 con interruptores y fechas de estrés; reconciliado con las 7 familias de M1.29. |
| Terceros: cinco de siete eventos exógenos sin tratar; faltan territorio e ilegal | choques y acople | media | Aplicado: los siete con su destino (cuatro al grupo exógeno, dos fuera porque calibran a M8 sin magnitud y uno a estrés de escenario); canales de M4 por referencia y validación con el glifosato y el anuncio de 2014. |
| La regla $g_k$ no existe en M1 ni en M2; el tipo de cambio no es choque | choques y acople | media | Aplicado: $h_k$ de M1.28, hoy sin estimar (exploración con intervalo); el tipo de cambio sale de la lista. |
| Ideas y movimientos tratada solo como paros | choques y acople | media | Aplicado: factor de llegada de una idea o un movimiento con fecha para Q6, Q7 y estrés, por referencia a M1, M7 y M5; validación con eventos posteriores a 2014; todos los cruces. |
| Tecnología: referencia sin valor, nada hacia adelante, t* desde el origen, coca semiendógena | choques y acople | media | Aplicado: referencia de Brasil (`gewehr-2019-bass-tic`), factor de tecnología nueva (IA) en escenarios, t* desde 1993, lista de llegadas exógenas y coca fuera del grupo. Los priors de Brasil, en Figuras 2 y 3 del estudio. |
| M10.28: los textos contradicen el umbral; el estrés frente a $R_m$; la ruta del paro | choques y acople | media | Aplicado: un solo umbral, columna aparte fuera de $R_m$ y $\text{AR}_m$, y la fecha va por M1. |
| Cruces sin evidencia sin tratamiento; peldaño 5 sin grupo propio en $\kappa_m$ | choques y acople | media | Aplicado con el hallazgo de la regla 5.1: $\kappa^{(5)}_m$ aparte. |
| Falta la deriva entre forzado y acoplado (regla 4) | choques y acople | media | Aplicado: ecuación nueva M10.42, parámetro $\bar d_{\text{acop}}$ sin evidencia, fila de validación y artificio. |
| Ruta de las palancas | choques y acople | media | Aplicado: las palancas con fecha van por M1, que las activa y las pasa a M2, M3, M4 y M6; M5 recibe la agenda; los parámetros de una regla que rige toda la corrida ($s^{B}$) van directo, fuera del paso. |
| Condiciones iniciales del zoom con dos dueños | choques y acople | media | Aplicado: a M9 solo van modo, semilla, escenario, juego de parámetros y el pedido de la prueba; las condiciones son de M2 y los choques de M1. |
| Entradas «mismo año» que el diagrama no tiene; población municipal | choques y acople | media | Aplicado: tiempos corregidos (paso 9 o después de correr) y nota de aristas que faltan; M10.12 por departamento con M7.1. M7 ya declara a M10 y M2 lo hace en parte; quedan M2 (deuda, composición y tasa), M3 y M4, anotadas. |
| La clasificación de la celda tiene dos dueños (M5.4) | choques y acople | media | Aplicado: $F_g$ y $G_g$ son de M5; $s_a$, $s_b$, $\bar M$, $r_a$ y $r_b$ salen de la tabla de M10. |
| M10.19: h sin definir y $\hat\beta_h$ que no se distingue de cero | choques y acople | media | Aplicado con el hallazgo de la calidad alta. |
| χ frente al FAVAR no mide lo mismo; 1986-2005 está dentro de muestra | choques y acople | media | Aplicado: $\chi^{\text{eco}}$ con TI, $r^*$ e $y^*$ (y el VIX si M1 lo entrega) para el contraste; dentro de muestra dicho. |
| Bajo, central y alto que no son intervalos (El Niño, comercio, error del Bass) | choques y acople | baja | Aplicado: filas separadas. |
| λ en «fracción por año» | choques y acople | baja | Aplicado con el hallazgo de evidencia. |
| $p_{\text{ret}}$ con peldaño 1 | choques y acople | baja | Aplicado: peldaño 5, intervalo de 0 a 1, n = 3 y dueño M5 (M5.8). |
| Bass triplicado, IVA sin central, «sin evidencia» sin ancho, escalón de calificación | choques y acople | baja | Aplicado con una corrección: el dueño de las curvas del celular y de internet es M7 (M7.5), no M1, que lleva las tecnologías nuevas; central 0,074; los «sin evidencia» remiten a su dueño o a exploración; el escalón es mecanismo de M9. |
| Consistencia: 7 estados de M4, signo de v(S), $\nu_V$ y $\nu_P$, Sobol, motores secundarios, internet antes del corte | choques y acople | baja | Aplicado todo: M10.13 con los 7 estados, signos, $z_{\text{ruido}}$, Sobol, la tabla de motores principal y secundario, e internet desde 2015. |
| El LaTeX de $p_{\text{acel}}$ tenía un tabulador en vez de \text (hallado al corregir) | propia | baja | Corregido. |

## Integración (5-dic-2026)

Cambios de contrato que hizo la integración de los motores (detalle en `docs/ECUACIONES-MOTORES.md` y `datos/ecuaciones_motores.json`):

- Lombardo y otros (2021) es patrón reservado (M2), no ancla.

## Cambios del 8-dic

### Qué cambió, por qué y con qué decisión

- **Operadores A1, F1, F2 y F3 en forma canónica** (M10.A1, M10.F1, M10.F2 y M10.F3, sección G), con discretización, cotas, estabilidad, historia + Δ, tres partes, bandas, costo en corridas, pruebas de rechazo e identificabilidad; por el pedido nuevo del 8-dic (acople con peso aleatorio y copia fractal).
- **Corrección del encargo en A1:** $\kappa=1/(1-\pi)$ cuando el enlace pasa, no 1, para que $\mathbb E[\omega]=1$ con cortes (con $\kappa=1$ la media sería $1-\pi$); coincide con el encargo cuando $\pi=0$.
- **Referencia $v^{0}$ de A1:** el neutro del contrato; si es «la serie observada» o «la historia», la corrida base de la misma pareja $(\theta,s)$. Así la base no cambia con $\omega$ y solo se pondera el cambio respecto de la base.
- **Escala del peso:** en la escala $h_e$ de la variable (la de las cuñas), para que $v^{\text{rec}}$ no salga de su rango y las composiciones sigan sumando 1.
- **Clasificación de las 92 aristas** (sección H y `datos/acople_aleatorio.json`): 40 de conducta (76 de 298 pares) y 52 contables.
- **Pregunta 5 (decisión de Edwin):** objetivo por objetivo, con dos órdenes separados, uno de riqueza y otro de distribución. M10.29 pasa a $R^{Y}_m$ y $R^{D}_m$, M10.30 a $\text{AR}^{Y}_m$ y $\text{AR}^{D}_m$, y M10.35 mide la estabilidad de cada orden. $\sigma_Y$ y $\sigma_D$ ya no cambian el orden.
- **Pregunta 6 (decisión de Edwin):** las medidas sin estudio ($\kappa^{(5)}_m=1$) van en la misma tabla, sin puesto, con el estudio que haría falta (M10.29, M10.30 y «Canales sin evidencia»).
- **Pregunta 7 (decisión de Edwin)** se aplica en M0.6 (de cero al techo cuando la contabilidad o la definición fijan el signo); aquí sirve a $\sigma$, $\pi$, $\varphi$, $\eta$ y $\delta$ del Bass, cuyo signo fija la definición.
- **Pregunta 2 (decisión de Edwin):** 30 cotejos al azar, hechos por cualquiera, con la cota de Clopper y Pearson (M0.18, en M0).
- **D9, D1 y D13 confirmados.** D9: el sello de las huellas lo guarda Edwin o Steven, siempre alguien que no construye (fila de huellas de «Entradas y salidas» y «Validación»). D1: ya estaba así: historia + Δ con cuñas (M10.1 a M10.4) y el motor actual de Steven (el zoom, M9) solo como prueba de estrés: corre al final, solo cuando se pide, y nada vuelve a la cadena (M10.10 y M10.31). D13: ya estaba así: un rol por estudio y el evento que fija un parámetro no lo valida (M0.12, y «Se valida con» de cada familia).
- **Parámetros nuevos** (todos peldaño 5, rango de sensibilidad, salvo los marcados): $\sigma_e$ [0; 0,5], $\varphi_e$ [0; 0,9], $\pi_e$ [0; 0,3], $\rho_c$ [0; 0,5], $\alpha$ [0,5; 6] (neutro ∞), $\delta$ [−0,4; 0,4] (Bass [0; 0,4]; neutro 0), $\eta$ [0; 1] (neutro 0), $\hat\tau$ [1,5; 3,5] (contraste); de decisión sin peldaño: $q_\omega=0{,}999$, $n^{\text{A1}}_s=20$, $K=20$ [10; 30], $R_{\max}=50$, $n^{\text{F3}}_s=100$; $d_0$ es dato derivado (peldaño 1), por calcular.

### Para la integración

- **Variables nuevas del contrato:** (1) `m10.pesos`, el peso $\omega_{e,t}$ de cada enlace de conducta, dueño M10, sorteado antes de correr para todos los años (fuera del paso); lectores: los receptores de las 40 aristas de conducta (M1 desde M2, M4 y M5; M2; M3; M4; M5; M6; M7; M8). (2) `m0.red`, estructura territorial y distancias (árbol municipio ⊂ subregión ⊂ departamento ⊂ nación, $D_\ell$, $d_0$), propuesta con dueño M0, fuera del paso; lectores: M4, M5, M6, M7 y M8, que usan F1. (3) `m0.parametros_a1_f`, parámetros por clase de A1 y F1 a F3 con peldaño, dueño M0 (M0.22), fuera del paso.
- **Flechas nuevas y su momento:** M10 → M1, M2, M3, M4, M5, M6, M7 y M8 con `m10.pesos`, fuera del paso, antes de correr (el receptor lo aplica al valor que lee en el mismo año o en el anterior, según la arista de la sección H); M0 → M4, M5, M6, M7 y M8 con `m0.red`; M0 → M10 con `m0.parametros_a1_f`. No hay lecturas nuevas dentro del paso: no se crea ningún lazo en el mismo año.
- **Contrato que hay que corregir:** partir las entradas mixtas (`m3.presencia`, `m3.hallazgos`, `m7.organizaciones`, `m2.recaudo` hacia M6) en señal y plata; mientras tanto quedan con $\sigma=0$. Declarar a M10 como lector de los neutros constantes (`m8.mult_voto`, `m8.mult_territorio`, `m6.omega`, `m6.coca`) porque su cuña se recalcula por semilla.
- **M11 (motor financiero):** clasificar sus aristas con el criterio de la sección H y dar el tamaño de sus cascadas (retiro de depósitos) a F3; mientras tanto el adelanto de H es solo una nota.
- **ECUACIONES-MOTORES.md y `datos/ecuaciones_motores.json`:** copiar las 4 ecuaciones nuevas, el cambio de M10.29, M10.30 y M10.35, los parámetros nuevos (M10 pasa de 42 a 46 ecuaciones y de 38 a 53 parámetros) y la clave `clasificacion_aristas` (con el contador 40 y 52); la tabla de la sección 5.5 debe mostrar `m10.pesos`. Cada ecuación nueva trae su LaTeX probado con KaTeX 0.16.
- **Matriz de choques y CHOQUES-MOTOR.md:** la regla de M0.22 (IC de la media con $\sigma$ por clase, o IP con $\sigma=0$) cambia qué intervalo de un metaanálisis se entrega a un enlace.
- **Diagrama:** distinguir en cada flecha si es contable o de conducta (92 en total).

### Preguntas para Edwin

Una, con ejemplo, opciones y recomendación. Las demás decisiones de Edwin (2, 5, 6 y 7, D1, D9 y D13) se aplicaron como las dio.

**1. ¿Los choques externos de M1 (precios, clima, pandemia, migración, ayuda) también llevan el peso aleatorio de A1, o solo la conducta de los motores?**

- **Ejemplo.** Hoy el efecto de los términos de intercambio en el PIB es una cifra por corrida: 0,0267 por cada log de términos de intercambio, con rango de 0,0108 a 0,0636 (Hernández 2013, vía M0). Una caída de 20 % (ln 0,8 = −0,223) resta 0,60 % del PIB. Con peso aleatorio de $\sigma=0{,}3$, el mismo choque restaría de 0,35 % a 0,93 % según el año, en 90 % de los casos. Ese desacuerdo entre episodios (1986, 1998, 2014-2016) es justamente lo que A1 modelaría, pero el banco ya lo abre con su rango: si se suman las dos cosas se cuenta dos veces, salvo que el banco entregue el intervalo de la media y el peso ponga la dispersión.
- **Opciones:**
  - (a) No por ahora: las 11 flechas de M1 pasan con σ = 0 y su variación entre episodios queda en el ancho del banco (M0.5 y M0.6). A1 corre solo en las 40 aristas de conducta.
  - (b) Sí, desde ya: el banco entrega el intervalo de la media (no el de predicción) y σ sale de la heterogeneidad entre episodios (M0.22), en las 11 flechas de M1.
  - (c) Sí, pero solo en la separación de factores de Q2a y en los choques con varios episodios medidos (precios y clima).
- **Recomendación:** (a): hoy ninguna clase tiene σ medida, así que (b) y (c) solo agregarían bandas sin evidencia; y es reversible, porque el tipo de cada arista es un campo de `datos/acople_aleatorio.json`. Cambia 11 aristas y 97 pares (arista, variable).

### Revisión del 9-dic

- **Conteo de aristas tras la integración.** Con las 14 de M11 son 106 aristas: 45 de conducta y 61 contables (82 de 401 pares arista-variable llevan A1). La tabla de la sección H cubre las 92 del 5-dic; las 14 de M11 están clasificadas en `datos/acople_aleatorio.json` con el mismo criterio.
- **Zoom.** Hacia M9, σ = 0 en todas las respuestas y en la compuerta 4; A1 corre solo en el mapa de exploración, en los seis enlaces de `zoom_exploracion` (regla de la integración).
- **Respuesta 18 de Edwin (9-dic): los choques externos de M1 también llevan A1.** Diez flechas de M1 pasan a conducta: el estado de cada choque (precios, tasas, términos de intercambio, clima, desastres, pandemia, migración, ayuda, certificación, tecnología, drones, eventos) llega con el peso aleatorio al término de respuesta del receptor. Siguen con σ = 0 lo que el receptor suma como plata, población o regla (reglas, calendario, contexto, producción, remesas, desembolsos y la ayuda que M3 contabiliza), lo que va al zoom y las lecturas de M10. Para no contar dos veces la dispersión, en esos enlaces el banco entrega el intervalo de la media del efecto (M0.22) y la variación año a año la pone ω; σ sigue en exploración hasta tener 10 episodios por clase. Cuentas nuevas: 55 aristas de conducta y 51 contables; 161 de 401 pares (arista, variable) llevan A1.

### Integración del banco de efectos (9-dic)

- Hernández (2013), `hernandez-2013-tot-pib`: el ejemplo del efecto de los términos de intercambio (A1) usa ahora 0,0267 por log de TOT, con rango de 0,0108 a 0,0636 (antes 0,026 y [0; 0,062]); una caída de 20 % resta 0,60 % del PIB (antes 0,58 %) y con σ = 0,3, de 0,35 % a 0,93 % (antes 0,34 % a 0,91 %).
- Andrian y otros (2024): las pruebas de estrés de este motor pasan a +2,5 °C, el escenario extraordinario que usa M1: El Niño extremo de +2,5 °C (−0,9 puntos) y tasa del pico ≥ +2,5 °C de 0,035 (0,004 a 0,127) con 2 casos en 57 años (2015-16 y 2026), igual que M1 y que `docs/CHOQUES-MOTOR.md` §4.3; con el corte de 2,25 de la CEPAL eran 3 casos (con 1997-98) y 0,053 (0,011 a 0,154). Las tres cifras de Andrian citan ahora el original, que el banco de efectos verificó el 9-dic. (Segunda vuelta del 9-dic.)
