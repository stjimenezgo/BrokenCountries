# M9 · Zoom de Steven

> 5-dic-2026 · Rama `contrafactuales-pnd`, sin commits. Especificación del motor M9 de `docs/ARQUITECTURA-MOTOR.md` (sección 2.3, M9; secciones 2.8, 4.4 y 6). Es el motor actual de `src/`, sin tocar sus reglas, más los enganches con valor neutro que piden la arquitectura y el pedido de Edwin de que las ecuaciones reaccionen a choques externos. Este documento no cambia código: los enganches se probaron en una copia del motor fuera del repo, y la huella de `tools/regresion.js` salió idéntica. Las cifras marcadas «exploración del 5-dic» son mediciones propias en esa copia, con 400 semillas y 40 trimestres salvo que se diga otra cosa; sirven para orientar la corrección de la deriva, no la reemplazan. Corregido el mismo día con los hallazgos de tres verificadores (sección «Verificación»). Los datos van en `datos/motores/M9.json`. **Cambios del 8-dic-2026:** la decisión D1 (el zoom queda solo como prueba de estrés), las preguntas 3 y 4 de Edwin (la regla fiscal es solo una referencia; la compuerta se juzga con el límite superior), la norma social de la informalidad con pares en varias escalas y memoria larga (F1 y F2) y los pesos aleatorios de los enlaces de conducta de M2 a M6 (A1) están en la sección «Cambios del 8-dic», al final, con su revisión propia. Esas pruebas se hicieron en otra copia del motor fuera del repo; `src/` no se tocó y `node tools/regresion.js` sigue idéntico.

## Qué resuelve

M9 corre el motor de Steven, sin cambiar sus reglas, como prueba de estrés fiscal de 40 trimestres desde el estado que deja M2 en un año ancla (2010 o después), siempre en pareja con el statu quo y con las mismas semillas. Responde a Q2b (acreedores, calificadoras y FMI), a Q6 (diferencia pareada del riesgo de crisis fiscal entre escenarios de gobernabilidad) y a Q7 (una medida no puede subir el default pareado más que el error Monte Carlo y, donde el statu quo quiebra siempre, no puede adelantar el primer default más de dos errores: M9.38), y sirve para estresar el fisco con choques externos estándar: tasas de EE. UU., aversión global al riesgo, petróleo, retiro del puente del FMI, paros y pandemia. No da probabilidades absolutas de crisis, ni crecimiento o empleo para ordenar medidas (L1), ni el estallido, que sale de M5. **Desde la decisión D1 de Edwin (8-dic) el zoom es solo una prueba de estrés**: ninguna respuesta parte de él ni usa su nivel (el modelo parte de lo que pasó, historia + Δ, y el zoom se corre aparte, siempre en pareja con su statu quo). Sus salidas son diferencias pareadas, pruebas de estrés con fecha y la línea de referencia de la regla fiscal; la aprobación, el crecimiento, el empleo, el estallido y el PIB constante del zoom ya eran diagnóstico (L1 y L6) y lo siguen siendo. Desde 2026 la lectura principal es sin ajuste y compara el trimestre del primer default (M9.38); la regla fiscal es solo una referencia (pregunta 3).

## Estado

Un periodo es un trimestre; las cantidades del lado real están en unidades donde el costo unitario de referencia es 1. «Ancla» es el valor con que M2, M3, M4 y M5 re-anclan el arranque (enganche 1); sin ancla, el arranque es el año base de Steven.

| Símbolo | Qué es | Unidad | Rango | Valor inicial y su fuente |
|---|---|---|---|---|
| $A_i$ | Productividad de la empresa i | índice (costo unitario de referencia = 1) | (0, ∞) | ln A ~ N(0; 0,08²) en el año base (`createWorld`); no se re-ancla |
| $e_i$ | Informalidad de la empresa (con subíndice de empresa; e_t, con subíndice de tiempo, es el tipo de cambio) | fracción | [0, ē_k]; ē_k de 0,15 (minería) a 0,85 (agro y servicios) | 0,3 y luego la óptima (M9.7); agregado de 52,7 % en la base de Steven (medido el 5-dic); ancla de M6: 55,7 % en 2025 (DANE, `informalidad_dane_nacional_geih`) o 68,1 % en 2010 (OIT, `informalidad_ilo_nacional`), según la definición |
| $q_i,\ P_k$ | Producción de la empresa y precio de cada mercado | unidades del modelo | ≥ 0 | equilibrio de Cournot del año base (M9.9) |
| $\hat\pi_i$ | Ganancia suavizada y racha de trimestres con pérdida | unidades del modelo; trimestres | — | ganancia del año base; 0 |
| $\text{cap}_i$ | Capacidad de cada mina o campo | unidades del modelo | ≥ 0 | (M_min/n0)·exp(0,3ε); se agota 1,2 % por trimestre (`config.js`) |
| $\beta_k$ | Barrera de entrada lograda por cabildeo (β_j es el sesgo de cada prestamista y β̄ el tope del puente) | múltiplo del costo de entrada | [0, 3] | 0,15 |
| $I_r,\ H_r,\ S_r,\ M_r,\ F_r$ | Infraestructura, capital humano, seguridad, salud y bomberos por región | índices (Andina = 1) | S en [0,05; 1,2]; M en [0,05; 1,3]; F en [0,02; 1,6] | `REGIONS` de `config.js`; con ancla, S_r0 desde M4 |
| $K_r$ | Crimen por región | índice | [0,05; 3] | 1,3 − S_r0, también con ancla: M4 entrega seguridad y extorsión, no crimen |
| $X_r$ | Extorsión por región (nuevo) | costo por unidad producida | ≥ 0 | 0 (neutro); con M4, ya en costo por unidad (M4.29) |
| $\sigma_r$ | Sobrecosto por epidemia regional de Steven (la pandemia se le suma sin acumularse: σ^eff de M9.4) | fracción del costo | ≥ 0 | 0 |
| $N^L_r,\ u_r$ | Fuerza laboral y desempleo por región | fracción de la población; fracción | u en [0,02; 0,5] | u_r0 de 9 % a 13 % (nacional 10,5 %); ancla GEIH: 11,98 % (2010), 9,40 % (2014), 8,89 % (2025), `desempleo_nacional_geih_dane` en `datos/colombia_historico.json` |
| $d_r,\ y^T_r$ | Índice de demanda e ingreso tendencial | índice | d en [0,6; 1,4] | 1 e ingreso del año base |
| $\bar e_r$ | Informalidad dentro de las empresas de la región en el trimestre anterior (nuevo, para la norma social; es el caso neutro de la señal de pares $P_{r,k,t}$ de M9.39) | fracción | [0, 1] | la del año base, ē_r0 |
| $P^s_t$ | Índice de petróleo y minerales | índice (1 en el ancla) | > 0; en escenario, [0,25; 3] | 1; en modo series, el índice de M1.30 (petróleo, carbón y oro con pesos v_k) relativo al ancla (`f16-bm-pink-sheet-commodities-1960-2026`) |
| $B_t$ | Brent relativo al ancla, solo para la renta petrolera (nuevo, M9.21) | índice (1 en el ancla) | > 0 | 1; en modo series, el precio real del petróleo de M1; en escenario, P^s si el índice es solo petróleo |
| $r^*_t$ | Tasa mundial del zoom (en M1, r* es la tasa de la Fed; aquí, en modo series, es el Tesoro a 5 años i^5 que entrega M1) | fracción anual | [0,005; 0,10] | 0,04 (`P.rf0`); ancla del Tesoro a 5 años: 1,93 % (dic-2010), 1,64 % (dic-2014), 4,77 % (nov-2026), `h7-fred-gs5-gs10-rendimiento-tesoro-mensual` |
| $V_t$ | Aversión global al riesgo: VIX menos su media de 1990-2026, 19,43 (nuevo) | puntos de VIX | — | 0 (neutro); serie `h7-fred-vixcls-indice-volatilidad-cboe`; en escenario, V̄_crisis·C_t |
| $\pi^q_t,\ \pi^A_t,\ \text{IPC}_t$ | Inflación trimestral (M9.33), inflación anual compuesta de los últimos cuatro trimestres (M9.19, M9.26, M9.30, M9.34) e índice de precios | fracción | π^q en [−0,005; 0,6] | meta π* de 3 % anual (π̄^q = 0,75 % por trimestre); inflación mundial π^w de 0,5 % por trimestre; ancla: 3,18 % (2010), 3,66 % (2014), 5,1 % (2025), `inflacion_ipc_dic_dic` |
| $e_t,\ e^{real}_t,\ w^{real}_t$ | Tipo de cambio nominal y real, y salario real | índices | w^real en [0,5; 1,1] | 1 |
| $A^{pol}_t$ | Aprobación del gobierno | fracción | [0,02; 0,98] | 0,45; ancla de M5: 63,1 % (2010) y 43,5 % (2014), promedios anuales de las estimaciones trimestrales de la EAD 3.0 (`ead-aprobacion-presidencial-colombia-1994-2018`; cifras de datos/politica_gobernabilidad.json); la de 2026 solo en el laboratorio local (D11) |
| $\bar g_t,\ h_t$ | Malestar acumulado y sobrecosto por paro (h es el paro; la quita es λ^q y la tenencia de cada prestamista, h_j) | índice; fracción del costo | h ≥ 0 | 0 |
| $\text{aus}_t$ | Austeridad: recorte persistente del gasto discrecional (`w.austerity`) | fracción | [0; 0,4] | 0 |
| $B^{dom},\ B^{fx},\ B^{mul}$ | Deuda en pesos, en dólares y multilateral | pesos; dólares | ≥ 0 | 55 % del PIB, con 35 % del mercado en dólares (ω) y 12 % multilateral; ancla GNC: 38,6 % (2010), 40,2 % (2014), 64,45 % (2025), `gnc_deuda_bruta_pib_compuesta`; con ancla, la composición la da M2 |
| $i^{dom},\ i^{fx},\ i^{mul}$ | Tasas medias del saldo | fracción anual | — | 7,5 %, 5,5 % y 4,5 %; con ancla, regla supuesta: i^fx = r*_ancla + s_ancla, i^mul = i^fx − 1 punto (la diferencia de Steven) e i^dom despejada para que el promedio ponderado sea la tasa implícita del GNC: 7,1 % (2010) y 5,5 % (2014), cálculo con `gnc_intereses_pib_compuesta`; sin dato para 2026 |
| $s_t$ | Spread soberano: no es un estado; se recalcula cada trimestre desde z_t (M9.28) | fracción anual | [0, s̄]; s̄ = 0,40 en neutro | 0,022 en el spread y en el spread previo del tipo de cambio (Steven); con ancla, spread previo = EMBIG del ancla: 172 pb (31-dic-2010), 196 (31-dic-2014), 198 (3-sep-2026), `h7-bcrp-embig-colombia-diario-pd04715xd`, y z^anc en z_t (M9.26) para que el primer trimestre dé ese spread; sin z^anc el zoom arranca en 70, 76 y 301 pb (medido por el verificador) |
| $\text{nota}$ | Calificación soberana | escala A− a D | — | BB+; ancla: BB+ (2010), BBB (2014), entre Baa3 y BB− (2026), `f02-irc-calificacion-credito-historica-1993-2026` |
| $\text{estado},\ \text{rep}_t,\ H_t$ | Situación de la deuda (normal, default u holdouts), reputación y reclamo de los holdouts | —; logit; pesos | — | normal; 0; 0 |
| $W_j,\ \beta_j,\ h_j$ | Capital, sesgo y tenencia de cada prestamista | fracción del PIB; logit; fracción | — | 6 locales, 9 globales y 2 hedge funds; W_j = W_tipo·exp(0,3ε), β_j = β_tipo + 0,3ε (`LENDER_TYPES`) |
| $B^{pte}_t,\ n^{pte}_t$ | Puente del multilateral usado y trimestres de puente | pesos; trimestres | n ≤ 2 | 0; 0 |
| $\sigma^{pol}_t,\ \text{crunch}_t$ | Volatilidad de las reglas y apretón de crédito | fracción | — | 0; 0 |
| $G_t$ | Factor de tamaño de mercado (no es el gasto G^k) | índice | — | 1; luego (1 + g_M)^t |
| $Y_t,\ Y^T_t,\ Y^A_t$ | PIB trimestral del modelo (M9.36), su tendencia trimestral en pesos corrientes (M9.16) y PIB anual Y^A = 4Y^T (razones de deuda y demanda de bonos) | pesos del modelo por trimestre; por año | > 0 | los del año base (calibración de `createWorld`) |
| $Y^c_t$ | PIB a precios constantes del año base (observador nuevo) | billones de pesos del año base | — | 1.600 billones en el año base (`P.displayGDP`) |
| $D^{\text{nor}}_{r,k,t}$ | Desviación de la norma de los pares, con memoria: lo que la empresa de la región r y el sector k ve que hacen sus pares frente al arranque (M9.39 y M9.40; nuevo) | fracción | [−1, 1] | 0 en el arranque: antes del ancla la historia vale el ancla |
| $z_{e,y},\ \omega_{e,y}$ | Estado latente y peso aleatorio del enlace de conducta e en el año y de la corrida (A1, M9.41; nuevo) | adimensional | ω_e ∈ [0, ∞) | ω_e ≡ 1 en neutro (σ_e = 0 y π_e = 0); z estacionario, con y = 0 el año del ancla |

## Ecuaciones

Son las de `src/model.js`, `src/debt.js` y `docs/MODELO.md`, con los valores de `src/config.js`. Las reglas de Steven no cambian; lo nuevo son los enganches, que en neutro dejan la huella idéntica. Al final de cada ecuación van su tipo y su peldaño: las identidades son peldaño 1; las reglas de comportamiento de Steven tienen parámetros plausibles pero no estimados, así que quedan en peldaño 5 hasta que el juego aparte las recalibre con evidencia (peldaño 4); las definiciones con pesos supuestos también son peldaño 5.

### Los enganches

La arquitectura permite a lo sumo siete enganches en `model.js` (sección 6). El observador de PIB constante no es un enganche (solo agrega claves a `record()`), y el cierre de crecimiento con φ = 0 va dentro del enganche 2. En `debt.js` se leen del juego de parámetros los coeficientes del riesgo (M9.26), el término del VIX, z^anc y la prima en pesos (M9.30).

| # | Dónde | Qué hace | Neutro | Prueba en la copia del 5-dic |
|---|---|---|---|---|
| 1 | `createWorld({ anclas, parametros })` | Re-ancla el año de arranque con M2, M3, M4 y M5, fija z^anc y el spread previo con el EMBIG del ancla, y aplica el juego de parámetros aparte (recalibraciones y corrección de la deriva) | sin anclas; valores de `config.js`; z^anc = 0 | en neutro, sí; fuera de neutro, el juego aparte por sustitución en memoria y las anclas fiscales fuera de `createWorld`; z^anc, sin probar |
| 2 | `exogenous` (y `growthFactor`) | Modo series de M1 y una sola función `choquesExternos(w, t)` por trimestre que escribe los choques del trimestre (tasa, índice de precios, Brent, VIX, rigor sanitario, paro forzado, daño natural, impulso de El Niño, gastos de emergencia y de reconstrucción) para que los lean M9.4, M9.19, M9.22, M9.26 y M9.33; senda de g_M de M2 con φ | AR(1) de Steven; mismos sorteos; choques en 0; (1 + g_M)^t | en neutro, sí; fuera de neutro, tasa y Brent observados (anclas de 2010 y 2014); VIX y senda de mercado solo en neutro; rigor sanitario, paro forzado, choques naturales y gastos con fecha no se implementaron en la copia |
| 3 | `execSpending` y `reach()` | Ejecución por partida χ_k y fuga f_k de M3 (M9.17, M9.22) | χ = 1; f = 0 | sí, también con ejecución de 0,76 o fuga de 0,06 en infraestructura |
| 4 | `firmCost` y regiones | Seguridad y extorsión desde M4 (M9.4, M9.18) y el sobrecosto sanitario σ^eff (M9.4) | dinámica de Steven; X = 0; σ^eff = σ | seguridad y extorsión: en neutro, sí; fuera de neutro, no; σ^eff no se implementó |
| 5 | `chooseInformality` (más una llamada en `updateRegions` y dos sumas por región y sector en `accounting`) | Costo de incumplir de M6 y norma social con pares en varias escalas y memoria (M9.7, M9.39 y M9.40) | c^M6 = 0; ρ_s = 0; con ρ_s > 0, 1/α^nor = 0, λ^nor = 0 y δ^nor = 0 devuelven la M9.7 del 5-dic | 5-dic: sí, también con costo de 0,02 o ρ_s de 0,37. 8-dic: sí, en los dos niveles de neutro y con ρ_s de 0,371 fuera de neutro (ver «Cambios del 8-dic») |
| 6 | `updateApproval` | Ecuación de aprobación de M5 (M9.34) | 0,45 + 0,33·tanh(x) | en neutro, sí; fuera de neutro, no |
| 7 | `government` | Regla de reacción fiscal (M9.23), que desde el 8-dic corre solo en la línea de referencia (`zoom.referencia_regla`) y no en la lectura principal; renta petrolera neta con la salida de la renta minera (M9.20-M9.21) y gastos de emergencia y de reconstrucción (M9.22) | regla apagada (v = 0); ε̃ = 0; gastos con fecha en 0 | sí, también con la regla ilustrativa y con la renta petrolera del MFMP (en la copia, con rezago de 3 trimestres y ε dividida por un PIB de 920 billones); la versión de este documento, sin probar |

**Puntos de lectura que pasan de siete.** Los choques que pidió Edwin se escriben en una sola función por trimestre (enganche 2), pero tres de sus lecturas caen en funciones que ningún enganche toca: la destrucción de empresas en `firmDynamics`, el impulso de El Niño en `updateMacro` y el paro forzado en `updateStrikes`, que además debe consumir el sorteo del paro propio aunque haya paro. Son tres puntos más que los siete de la arquitectura: se declaran aquí y se le pide el sí a Steven antes de implementarlos. En neutro todos valen 0.

**A1 y los enganches.** A1 (M9.41) no agrega un punto de enganche en `model.js`: el corredor del zoom escribe el juego de parámetros (ejecución, fuga, costo de M6, extorsión, …) al inicio de cada año de la corrida, antes de llamar a `step`. La copia de prueba lo llamó desde `step` por comodidad; si se deja ahí es una línea más y los puntos pasan de diez a once, así que se propone dejarlo en el corredor. La norma social con F1 y F2 vive en el mismo punto que el enganche 5 (`chooseInformality`), con una llamada en `updateRegions` (que ya tocaba el enganche 5 para `infPrev`) y dos sumas en `accounting`.

**M9.1 · Precio de petróleo y minerales** (dinámica · peldaño 5)

$$
\ln P^s_t = \rho_P\,\ln P^s_{t-1} + \sigma_P\,\epsilon^{P}_t\ \ (\text{neutro: } 0{,}93 \text{ y } 0{,}06),\qquad \text{escenario: } P^s_t \in [0{,}25;\ 3],\qquad \text{series: } \ln P^s_t = \sum_k v_k\big(\ln P_{k,t} - \ln P_{k,t_0}\big)
$$

El índice de petróleo y minerales sigue un AR(1) trimestral alrededor de 1. En modo series (enganche 2) toma los precios reales que entrega M1, relativos al año ancla, y el sorteo se consume igual para no mover las demás fuentes de azar. En escenario el proceso es el de M1 llevado a trimestre (ρ_P y σ_P de la tabla) y se trunca a [0,25; 3]: el riesgo de M9.26 y las regalías son lineales en el nivel del precio y no tienen tope.

**M9.2 · Tasa mundial** (dinámica · peldaño 5)

$$
r^*_t = \text{clip}\big(\mu_r + \rho_{r^*}\,(r^*_{t-1} - \mu_r) + \sigma_{r^*}\,\epsilon^{r}_t,\ 0{,}005,\ 0{,}10\big)\ \ (\text{neutro: } \mu_r = 0{,}04,\ \rho_{r^*} = 0{,}92,\ \sigma_{r^*} = 0{,}0025)
$$

La tasa mundial vuelve a su media con persistencia ρ_r* por trimestre. En modo series es el Tesoro a 5 años observado (i^5 de M1), del orden del plazo medio de la deuda (24 trimestres); en escenario, el proceso de M1 llevado a trimestre. En M1, r* es la tasa de la Fed: aquí el símbolo es la tasa del zoom.

**M9.3 · Desventaja regional y mordida del mínimo** (regla · peldaño 5)

$$
\phi_r = I_r^{-0{,}08}\,H_r^{-0{,}08}\,S_r^{-0{,}04}\,M_r^{-0{,}04},\qquad \omega_r = \sqrt{H_r},\qquad m_r = \max\Big(1,\ \frac{\bar w}{\omega_r}\Big)
$$

Producir cuesta más donde hay menos infraestructura, capital humano, seguridad y salud. El mínimo es nacional y muerde más donde el salario de mercado es bajo.

**M9.4 · Costo marginal de la empresa** (regla · peldaño 5)

$$
c_i = \frac{\phi_r^{s_k}\,u_k\,(1+\sigma^{\text{eff}}_{r,t}+h_t)}{A_i}\Big[(1-\lambda_k)\big(1+\kappa_k(\rho_i-\bar r)\big) + \lambda_k\,\frac{\ell_i}{\bar\ell} + \varepsilon(E)\,e_i + \frac{\theta}{2}\,e_i^2 + c_R\,R + c_K\,K_r + c_X\,X_r\Big],\qquad \ell_i = (1-e_i)\,m_r\,(1+\nu+\tau_w) + e_i,\qquad \sigma^{\text{eff}}_{r,t} = \sigma_{r,t} + a_{san}\,\frac{R_t}{100}
$$

Suma capital, trabajo, costo esperado de evadir, trámites, robos y, como enganche nuevo, extorsión: X_r llega de M4 ya en costo por unidad (M4.29), así que c_X = 1 y la incertidumbre es la de M4; en neutro, X_r = 0. Las epidemias, la pandemia (σ^eff, que no entra al estado σ y por eso no se acumula) y los paros encarecen todo lo que se produce en la región.

**M9.5 · Costo de uso del capital y costo de financiarse** (regla · peldaño 5)

$$
\rho_i = \frac{r_r\,(1 - \zeta\,\tilde\tau_i)}{1-\tilde\tau_i},\quad \tilde\tau_i = \tau_c\,(1-e_i),\qquad r_r = r^*_t + 0{,}7\,s^{K}_t + 0{,}4\,\sigma^{pol}_t + 0{,}03\,(1-S_r) + \text{crunch}_t,\qquad s^K_t = \begin{cases} s_t & \text{normal} \\ 0{,}15 & \text{default u holdouts} \end{cases}
$$

Hall-Jorgenson: la renta encarece invertir (ζ = 0,5 es el valor presente de las deducciones por depreciación). El costo de financiarse suma el riesgo país, la inestabilidad de las reglas, la inseguridad y el apretón de crédito que deja un default; mientras hay default u holdouts, el spread que pasa a las empresas es una constante de Steven (0,15).

**M9.6 · Volatilidad de las reglas** (definición · peldaño 5)

$$
\sigma^{pol}_t = \sqrt{\sum_{q=t-11}^{t}\Big(\sum_{x\in\{\tau_c,\tau_v,\tau_w,\tau_s,t_m\}}\Delta x_q^2 + 0{,}25\,\Delta\bar w_q^2\Big)}
$$

Mide cuánto cambiaron los impuestos y el mínimo en los últimos tres años. Una reforma de 5 puntos sube el costo de capital 2 puntos durante tres años aunque la tasa vuelva atrás. Es una definición con pesos supuestos (0,25 para el mínimo aquí y 0,4 en el costo de capital de M9.5), sin estudio detrás.

**M9.7 · Informalidad óptima, con costo de M6 y norma social** (decisión · peldaño 5)

$$
\begin{gathered} e^*_i = \text{clip}\Big(\frac{\sigma_i - \varepsilon(E) - c^{\text{M6}}_r}{\theta} + \rho_s\,D^{\text{nor}}_{r(i),k(i),t},\ 0,\ \bar e_k\Big),\qquad e_{i,t+1} = e_{i,t} + 0{,}5\,(e^*_i - e_{i,t}) \\ \sigma_i = \frac{\lambda_k\,[m_r(1+\nu+\tau_w)-1]}{\bar\ell} + \tau_c\,\text{margen}_i + \tau_v\,\frac{\gamma_C}{2},\qquad \varepsilon(E) = s_0 + k_E\sqrt{\bar E\,E} \end{gathered}
$$

La empresa compara el ahorro de no cumplir con el costo esperado de que la detecten (en minería no hay término de IVA). Enganches nuevos: el costo de incumplir que calcula M6 (moral y detección por tecnología) y la conformidad con la informalidad de los pares; los dos valen 0 en neutro. M6 da el nivel en el ancla (sus frenos no monetarios ya incluyen el reproche de los pares) y ρ_s solo la desviación de los pares dentro de los 40 trimestres, que vale 0 en el arranque: no se cuenta dos veces. Es estable solo con ρ_s < 1; con ρ_s ≥ 1 aparecen equilibrios múltiples en las esquinas (0 y ē_k). Desde el 8-dic la desviación de los pares $D^{\text{nor}}$ viene de M9.39 (pares de la misma región y, si $\lambda^{\text{nor}}>0$, del mismo sector, con un peso que cae como potencia de la distancia: F1) y de M9.40 (memoria larga: F2); con $1/\alpha^{\text{nor}}=0$, $\lambda^{\text{nor}}=0$ y $\delta^{\text{nor}}=0$ vale lo que valía, $\bar e_{r,t-1}-\bar e_{r,0}$. Como los pesos de F1 y de F2 suman 1, la condición $\rho_s<1$ sigue valiendo para cualquier $\alpha^{\text{nor}}$, $\lambda^{\text{nor}}$ y $\delta^{\text{nor}}$ (probado en la copia; ver «Cambios del 8-dic»).

**M9.8 · Traslado de utilidades** (regla · peldaño 5)

$$
\psi_k = \text{clip}\big(1{,}2\,a_k\,(\tau_c - \tau^n),\ 0,\ 0{,}6\big),\qquad T^c_i = \tau_c\,(1-e_i)\,(1-\psi_k)\max(0,\pi_i)
$$

Con renta más alta que la del vecino (25 %), las empresas pasan utilidades afuera: alcance de 1 en transables, 0,4 en servicios y 0,3 en minería.

**M9.9 · Mercados de Cournot, importaciones y minería** (decisión · peldaño 5)

$$
\begin{gathered} P = \frac{a - b\,Q}{1+\tau_v},\quad b = \frac{a-1}{M_t},\quad M_t = M_{k,0}\,G_t\,d_t \\ P^* = \frac{A + \sum_{j\in\mathcal A} c_j}{n_{\mathcal A} + 1},\quad q^*_i = \frac{P^* - c_i}{B},\quad c_F = K_k\,e^{real}_t\,(1+t_m),\quad q^{min}_i = \text{cap}_i\,\mathbf{1}\big[c_i < P^s_t\,e^{real}_t\big] \end{gathered}
$$

Cournot con costos distintos: nacional con importaciones en agro, manufactura y tecnología; regional en servicios. La solución es exacta: se ordenan los costos y se agregan empresas mientras ganen. La minería toma el precio y produce toda su capacidad solo si el precio cubre el costo: su respuesta al precio es un escalón con salida irreversible (tres trimestres con pérdida y la mina sale; entran por Poisson de 0,35 por trimestre con un costo de 4 trimestres de ventas), no es suave ni simétrica, y su escala depende de los costos de Steven (costo unitario de las minas en el arranque: p5 0,59, mediana 0,69, p95 0,80 del precio; réplica del verificador). Por debajo de P^s ≈ 0,8 el canal minero del zoom no es válido. Su tamaño (8 % del mercado) no se re-ancla; con ancla debería ser el del PIB minero del año (por calcular).

**M9.10 · Tamaño del mercado y cierre de crecimiento** (regla · peldaño 5)

$$
G_t = (1+g_M)^t\ \ \text{(neutro)},\qquad G_t = \prod_{q\le t}\big(1+g_{M,q}\big),\quad g_{M,q} = \bar g_q + \varphi\,\big(\Delta\ln\bar A_q - \bar g_A\big)
$$

El mercado crece a tasa fija (L1). El enganche deja que M2 dé la senda ḡ_q y que, solo para explorar, el crecimiento siga a la productividad con φ: Ā_q es la media geométrica de A_i ponderada por ventas de las empresas vivas y ḡ_A el crecimiento medio de la PTF de M2 en 1970-2025. En respuestas φ = 0. El lazo es estable solo si φ·∂Δln Ā/∂g_M < 1, que no se ha medido (con φ = 1 explota, Anexo A de la arquitectura). En neutro se usa la misma potencia (1 + g_M)^t, no un producto acumulado, porque el redondeo cambiaría la huella.

**M9.11 · Entrada de empresas** (decisión · peldaño 5)

$$
N^{pot}_k\sim\text{Poisson}(\mu_k),\quad \ln A^e\sim\mathcal N\big(\ln\bar A_k + 0{,}001\,t - 0{,}02;\ 0{,}1^2\big),\quad \text{entra si}\ \frac{\pi^e\,(1-\tilde\tau)}{r_r/4 + 0{,}02} > F^0_k\,\bar S_k\,G_t\,(1 + 2R + \beta_k)
$$

Llegan entrantes al azar; cada uno resuelve el Cournot con él adentro y entra si el valor esperado supera la barrera: costo técnico, trámites y lo que lograron los incumbentes cabildeando.

**M9.12 · Salida y relocalización al vecino** (decisión · peldaño 5)

$$
\hat\pi_{i,t} = 0{,}6\,\hat\pi_{i,t-1} + 0{,}4\,\pi_{i,t},\qquad p^{mud}_i = \begin{cases} 0 & \text{si } (1-\mu_k)\,V^n_i \le 0 \\ 0{,}25 & \text{si } V^d_i \le 0 \\ 0{,}10\,\text{logit}^{-1}\Big(\dfrac{(1-\mu_k)\,V^n_i/V^d_i - 1 - 0{,}15}{0{,}05}\Big) & \text{si no} \end{cases}
$$

Sale la empresa con ganancia suavizada negativa tres trimestres seguidos, o por muerte exógena (0,8 % por trimestre). Las transables se mudan al vecino con una probabilidad que crece con la ventaja de irse; si su valor en Colombia ya es negativo, la probabilidad salta a 0,25 por trimestre.

**M9.13 · Productividad de las incumbentes** (dinámica · peldaño 5)

$$
A_{i,t+1} = A_{i,t}\,\exp\big(0{,}004\,(H_r - 0{,}85) + 0{,}002\,(I_r - 0{,}8) + 0{,}006\,\epsilon^A_{i,t}\big)
$$

La productividad crece donde hay capital humano e infraestructura y cae donde faltan. Con estos valores y la frontera de entrada de M9.11, ln A de las empresas vivas sube 0,77 % al año, selección incluida (medido por el verificador): es la deriva de productividad g_A, raíz de L1, porque con mercado de tamaño dado más productividad quiere decir menos empleo.

**M9.14 · Captura regulatoria** (regla · peldaño 5)

$$
\beta_{k,t+1} = 0{,}96\,\beta_{k,t} + 0{,}8\,\max(0,\ L_k - 0{,}11)\,(1-\eta^C),\qquad \eta^C = \frac{G^C}{G^C + 0{,}0005}
$$

Los sectores con márgenes de Lerner altos cabildean barreras, salvo que la autoridad de competencia lo frene.

**M9.15 · Empleo, desempleo e informalidad por región** (definición · peldaño 5)

$$
\text{fuera}_r = 1 - \frac{\text{empleos}_r}{N^L_r},\quad u_r = (1-s)\,\text{fuera}_r,\quad \text{inf}_r = \frac{\sum_i e_i\,\text{empleos}_i + s\,\text{fuera}_r\,N^L_r}{\sum_i \text{empleos}_i + s\,\text{fuera}_r\,N^L_r},\quad N^L_{r,t} = \ell_{r,t}\,N_0\,(1+g_{LF})^t
$$

Quien no consigue empleo en una empresa o en el Estado se rebusca (fracción s) o queda desempleado. La fracción s = 0,5 es un supuesto de Steven, así que la ecuación es una definición con un peso supuesto; con ancla de informalidad, s se despeja por bisección para reproducirla, como hoy se despeja la escala de empleo para el desempleo. La fuerza laboral migra despacio hacia las regiones con menos desempleo (Complementos).

**M9.16 · Ingreso, tendencia del PIB y demanda** (dinámica · peldaño 5)

$$
\begin{gathered} y^T_{r,t} = 0{,}92\,y^T_{r,t-1}\,(1+\hat g^T) + 0{,}08\,y_{r,t},\qquad \bar Y_t = 0{,}7\,\bar Y_{t-1}\,(1+\hat g^T) + 0{,}3\,Y^{r}_t,\qquad Y^T_t = \text{IPC}_{t-1}\,\bar Y_{t-1} \\ d_{r,t+1} = 0{,}8\,d_{r,t} + 0{,}2\Big[1 + 0{,}7\Big(\tfrac12\,\tfrac{y_r}{y^T_r} + \tfrac12\,\tfrac{y}{y^T} - 1\Big)\Big] \end{gathered}
$$

La demanda responde al ingreso frente a su tendencia, no a su nivel: el componente keynesiano es transitorio. Y^T, la tendencia trimestral del PIB en pesos (Y^r es el PIB real del trimestre), es la escala del gasto, el recaudo y la deuda. Steven usa g_M para el mercado y para la tendencia; en el juego aparte la tendencia ĝ^T es el crecimiento del PIB constante que da M2 (en neutro, ĝ^T = g_M).

**M9.17 · Bienes públicos con ejecución y fuga** (dinámica · peldaño 5)

$$
X_{r,t+1} = X_{r,t} + \alpha_X\Big(X_{r,0}\sqrt{\frac{\chi_k\,(1-\text{aus}_{t-1})\,(1-\text{aus}^{rec}_t)\,(1-f_k)\,a_r\,G^k}{\bar G^k}} - X_{r,t}\Big),\quad (X,k,\alpha_X)\in\{(I,\text{infra},0{,}03),\ (H,\text{educ.},0{,}012),\ (S,\text{policía},0{,}08),\ (M,\text{salud},0{,}04),\ (F,\text{bomberos},0{,}1)\}
$$

Los bienes públicos van despacio hacia lo que el gasto sostiene (a_r es el peso regional del gasto). Enganche nuevo: solo cuenta lo ejecutado (χ_k, de M3) que no se fuga (1 − f_k); en neutro, 1 y 0. Lo gastado no es lo construido: χ_k baja lo que se paga y, con eso, el bien público; f_k baja solo el bien público. El recorte entra dos veces, como en el código: el persistente del trimestre anterior (aus_t−1) y el del trimestre (aus^rec_t, M9.22).

**M9.18 · Crimen** (dinámica · peldaño 5)

$$
K^*_r = K_{r,0}\Big(\frac{u_r}{u_{r,0}}\Big)^{0{,}5}\Big(\frac{\text{pob}}{\text{pob}_0}\Big)^{0{,}5}\frac{S_{r,0}}{S_r},\qquad K_{r,t+1} = K_{r,t} + 0{,}3\,(K^*_r - K_{r,t})
$$

El crimen sube con desempleo y pobreza y baja con policía y justicia. Con ancla, S_r0 viene de M4; K_r0 = 1,3 − S_r0, porque M4 no entrega crimen.

**M9.19 · Incendios, epidemias y paros** (dinámica · peldaño 5)

$$
\begin{gathered} p^{fuego}_r = \min\Big(0{,}04,\ \frac{0{,}0008}{F_r^2}\Big),\qquad p^{epid}_r = \min\Big(1,\ 0{,}008\Big(\frac{M_{r,0}}{M_r}\Big)^3\Big),\qquad \sigma_{r,t+1} = 0{,}6\,\sigma_{r,t} + 0{,}06\,\mathbf{1}[\text{brote}] \\ g_t = 8\max(0,\ 1 - w^{real}_t) + 5\max(0,\ \pi^A_t - 0{,}05) + 4\,\text{aus}_t + 3\max(0,\ 0{,}4 - A^{pol}_t) + 3\,\text{alzas}_t,\qquad \bar g_t = 0{,}6\,\bar g_{t-1} + 0{,}4\,g_t \\ p^{paro}_t = 0{,}25\,\text{logit}^{-1}\Big(\frac{\bar g_t - 0{,}6}{0{,}12}\Big),\qquad h_t = 0{,}04 + 0{,}04\min(1,\bar g_t)\ \text{al empezar; luego } h_{t+1} = 0{,}75\,h_t \text{ hasta } 0{,}005 \end{gathered}
$$

Incendios que destruyen empresas, epidemias que suben los costos de la región 6 % y paros que encarecen producir, con un malestar que suma salario real, inflación anual, recortes, aprobación baja y alzas de impuestos. Mientras dura un paro no empieza otro. Escala: un paro de Steven (h de 0,04 a 0,08, que luego decae) cuesta de 2,7 % a unos 7 % del PIB del primer año (medido; ver h^paro en la tabla de parámetros), de 5 a 28 veces lo que costaron los paros de 2013 y 2021 (0,25 a 0,51 %): es una fuente de la deriva.

**M9.20 · Recaudo** (identidad · peldaño 1)

$$
\begin{gathered} T_t = \sum_i \big(1-\iota^{pet}_i\big)\,\tau_c(1-e_i)(1-\psi_k)\pi_i^+ + \tau_v\gamma_C\Big(\sum_i (1-e_i)P_k q_i + P_k Q^M_k\Big) + \tau_w\sum_i(1-e_i)\,m_r\lambda_k b_i q_i + \tau_s\sum_{i\in\text{min}}P^s q_i + \frac{t_m}{1+t_m}\sum c_F Q^M + T^{otros}_t + T^{pet}_t \\ T^{otros}_t = \kappa_0\,Y_t\,\frac{1-\text{inf}^{emp}_t}{1-\text{inf}^{emp}_0} \end{gathered}
$$

Renta, IVA, parafiscales, regalías, aranceles y el resto; κ0 se calibra para que el recaudo del año base sea el del ancla (22,5 % del PIB en neutro). El fisco del zoom es consolidado: las regalías (τ_s) entran a su recaudo, aunque en Colombia van al SGR y no al GNC. T^pet es el enganche nuevo de la renta petrolera (M9.21); cuando está prendido, la renta de las empresas mineras sale de T_t (ι^pet_i = 1), porque la elasticidad del MFMP ya incluye los impuestos petroleros. Neutro: ι^pet = 0.

**M9.21 · Renta petrolera neta del fisco (enganche nuevo)** (regla · peldaño 4)

$$
T^{pet}_t = Y^T_t\Big[\tilde\varepsilon^{\pm}\,\bar B_{t_0}\,\big(B_{t-4} - 1\big) - \tilde\varepsilon^{F}\Big(\big(\bar B_{t_0}B_t - B^{par}\big)^+ - \big(\bar B_{t_0} - B^{par}\big)^+\Big)\Big],\qquad \tilde\varepsilon = \frac{\varepsilon}{\text{PIB nominal del año de la cifra}}
$$

Dividendos e impuestos petroleros siguen al Brent del año anterior (B, relativo al ancla; en modo series los cuatro trimestres previos al ancla son los observados, y en escenario valen 1), con elasticidad asimétrica (ε̃⁻ si el precio cayó, ε̃⁺ si subió). El déficit del FEPC sigue al Brent del mismo trimestre por encima de la paridad local B^par, medido frente al del ancla, que ya está en el balance de partida; bajo la paridad no pasa a superávit (sin cifra). Unidades: ε está en billones de pesos por dólar y ε̃, dividida por el PIB nominal del año de la cifra, en fracción del PIB anual por dólar; con Y^T trimestral, T^pet es un flujo trimestral. B̄ es el Brent del ancla en dólares; B es real, así que B̄(B − 1) queda en dólares del ancla (sin la inflación de EE. UU. posterior). ε̃^F solo vale en el ancla de 2026. Neutro: ε̃ = 0.

**M9.22 · Gasto, déficit y necesidad de financiamiento** (identidad · peldaño 1)

$$
\begin{gathered} G^{disc}_t = \Big[\Big(\sum_{k\in\text{disc}} \chi_k\,G^k\Big)(1-\text{aus}_{t-1}) + g^{emerg}_t + g^{recons}_t\Big]\,Y^T_t,\qquad G^{fijo}_t = \big(G^E + G^C + \bar G^{rig}\big)\,Y^T_t \\ D^{pre}_t = G^{disc}_t + G^{fijo}_t + \tfrac14\big(i^{dom}_t B^{dom}_t + e_t\,i^{fx}_t B^{fx}_t + e_t\,i^{mul}_t B^{mul}_t\big) - T_t,\qquad \text{nec}_t = D^{pre}_t - \text{emisión}_t,\qquad D_t = D^{pre}_t - \text{rec}_t \\ \text{aus}^{rec}_t = \frac{\text{rec}_t}{G^{disc}_t},\qquad \text{aus}_t = \max\big(0{,}5\,\text{aus}_{t-1},\ \text{aus}^{rec}_t\big) \end{gathered}
$$

El gasto discrecional (transferencias, infraestructura, educación, policía, salud y bomberos) se paga según la ejecución por partida de M3 y con el recorte persistente del trimestre anterior; los gastos de emergencia (pandemia) y de reconstrucción (desastres) entran aparte, con fecha (neutro 0). El rígido incluye Ḡ^rig = 2,3 % del PIB en neutro, que con ancla da M2. Los intereses son trimestrales (tasa anual sobre 4). La necesidad nec_t no resta el recorte: el recorte se resta una sola vez, en la emisión (M9.25), y el déficit que se reporta es D_t.

**M9.23 · Regla de reacción fiscal (enganche 7)** (decisión · peldaño 5)

$$
pb^*_t = pb_0 + \rho_B\,\big(b_t - b^*_{br}\big),\quad b^*_{br} = b^* + \big(b^{bruta} - b^{neta}\big)_{t_0},\quad pb^{pre}_t = \frac{T_t - G^{disc}_t - G^{fijo}_t}{Y^T_t},\quad \text{rec}^{R}_t = \min\Big\{\bar c\,G^{disc}_t,\ v\,\max\big(0,\ pb^*_t - pb^{pre}_t\big)\,Y^T_t\Big\},\quad \text{rec}_t = \min\big\{\max\big(\text{rec}^{merc}_t,\ \text{rec}^{R}_t\big),\ 0{,}4\,G^{disc}_t\big\}
$$

Si la regla está vigente (registro de M1) y M2 no activó la cláusula de escape, el gobierno recorta el gasto discrecional para acercar el balance primario, medido antes del recorte (pb^pre, en fracción del PIB a tasa anual), a una meta que sube con la deuda bruta del trimestre (b_t, sobre el PIB anual). La meta legal es de deuda neta (b*), así que se suma la diferencia entre bruta y neta del año ancla, que da M2. Neutro: v = 0, que apaga la regla; ρ_B = 0 no la apaga: deja una meta fija pb_0. La regla estabiliza la deuda solo si ρ_B > (i − γ)/(1 + γ) en términos anuales (0,017 en la corrida neutra; más de 0,05 con tasas como las de los TES de 2026), y el tope c̄·G^disc limita el ajuste (con c̄ = 0,15, unos 2,9 % del PIB).

**M9.24 · Puente del multilateral, recorte y default** (regla · peldaño 5)

$$
\begin{gathered} \text{falt}_t = \Big(B^{mkt}_t + \text{nec}_t - \max\big(\text{cap}_t,\ B^{mkt}_t(1 - 1/m)\big)\Big)^+,\qquad \text{rec}^{merc}_t = \min\big(\text{falt}_t - \text{puente}_t,\ 0{,}4\,G^{disc}_t\big) \\ \text{falt}_t > 0{,}4\,G^{disc}_t \Rightarrow \begin{cases} \text{puente}_t = \min\big(\text{falt}_t,\ 4\,\bar\beta\,Y^T_t - B^{pte}_t\big) & \text{si } n^{pte}_t < 2 \text{ y } \text{falt}_t - \text{puente}_t \le 0{,}4\,G^{disc}_t \\ \text{default} & \text{si no} \end{cases} \end{gathered}
$$

Cuando el mercado no alcanza (falt es lo que falta después de que los tenedores conservan los bonos que no vencen; cap es lo que compraría el mercado al spread máximo), el multilateral presta hasta β̄ del PIB anual por dos trimestres (como la LCF del FMI); lo que falte se recorta hasta 40 % del gasto discrecional, y si no alcanza hay default. β̄ es una fracción fija del PIB del ancla: con serie, (acceso a la LCF + préstamos de política del BM y el BID) sobre el PIB anual en dólares; 0 desde el 1-oct-2025; sin serie (neutro), 0,04.

**M9.25 · Deuda por identidad** (identidad · peldaño 1)

$$
\begin{gathered} F_t = \frac{B^{mkt}_t}{m} + \text{nec}_t - \text{rec}_t - \text{puente}_t,\qquad B^{mul}_{t+1} = B^{mul}_t + \frac{\text{puente}_t}{e_t} \\ F_t \ge 0:\quad B^{dom}_{t+1} = B^{dom}_t\Big(1-\frac1m\Big) + (1-\omega)\,F_t,\qquad B^{fx}_{t+1} = B^{fx}_t\Big(1-\frac1m\Big) + \frac{\omega\,F_t}{e_t} \\ F_t < 0:\quad B^{x}_{t+1} = k_t\,B^{x}_t\Big(1-\frac1m\Big),\quad k_t = \max\Big(0,\ 1 + \frac{F_t}{(B^{dom}_t + e_t\,B^{fx}_t)(1 - 1/m)}\Big),\qquad b_{t+1} \approx b_t\,\frac{1+i_t/4}{1+\gamma^q_t} - pb^q_t \end{gathered}
$$

Cada trimestre vence 1/m de la deuda de mercado (m = 24 trimestres) y se emite lo que vence más la necesidad, menos el recorte y el puente, con ω = 35 % en dólares; la tasa media se promedia con la nueva. El puente se suma a la deuda multilateral. Si el superávit pasa de los vencimientos (F < 0), se recompra deuda en proporción y las tasas medias no cambian. En proporción del PIB anual es la identidad de siempre con tasas trimestrales (pb^q es el balance primario del trimestre sobre el PIB anual): bola de nieve si i/4 supera al crecimiento nominal trimestral γ^q, más la revaloración de la deuda en dólares.

**M9.26 · Riesgo común percibido (logit)** (decisión · peldaño 5)

$$
z_t = c_0 + z^{anc}\,0{,}95^{\,t} + c_b(b_t - b_0) + c_d(\text{déf}_t - d_0) + c_v\,\sigma^{pol}_t + c_a\max(0,\ a_0 - A^{pol}_t) - c_P\,(P^s_t - 1) + c_\pi\max(0,\ \pi^A_t - \pi_0) + c_r\,(r^*_t - r^*_{t_0}) + \text{rep}_t - 0{,}6\,\mathbf{1}[\text{pignorado}] + c_V\,V_t
$$

Todos los prestamistas ven los mismos fundamentales. Valores de Steven: c0 = −4,3; c_b = 3,5 con b0 = 0,6; c_d = 12 con d0 = 0,04 (déficit suavizado, Complementos); c_v = 6; c_a = 3 con a0 = 0,4; c_P = 0,8; c_π = 8 con π0 = 0,06 sobre la inflación anual; c_r = 10. Nuevos: la aversión global c_V·V_t (neutro 0) y z^anc, que se despeja por ancla para que el spread del primer trimestre sea el EMBIG del ancla y decae con 0,95 por trimestre, el decaimiento de la reputación de Steven, para no agregar un parámetro (neutro 0). El término de la tasa se centra en la del ancla (en neutro, 0,04, como en Steven). El del precio es lineal en el nivel y no tiene tope si P^s crece; por eso P^s se trunca en escenario. En el juego aparte los coeficientes se leen de los parámetros.

**M9.27 · Cuánto quiere prestar cada prestamista** (decisión · peldaño 5)

$$
p_j = \text{logit}^{-1}(z_t + \beta_j),\qquad w_j(s) = \Big[\min\Big(\bar w_j\,\mathcal M_j(\text{nota}),\ \frac{(1-p_j)\,s - p_j L_j}{\gamma_j L_j^2\,p_j(1-p_j)}\Big)\Big]^+,\qquad L_j = 1 - R_j(t)
$$

Cada prestamista pone la fracción de su capital que equilibra retorno y riesgo, con su sesgo, su pérdida si hay default (L_j, con la recuperación R_j de M9.32) y el mandato que le permite la nota (tabla en Complementos). Perder el grado de inversión (BBB → BB+) solo baja el mandato de los fondos globales de 1 a 0,8: el techo del mercado pasa de 0,82 a 0,77 del PIB anual. El precipicio de este mercado está en BB− → B: el techo cae de 0,67 a 0,45, por debajo de la deuda de mercado inicial (0,48), y el spread salta de unos 420 a más de 3.300 pb (réplica del verificador con 200 mercados y s̄ = 0,40).

**M9.28 · Spread y colchón del mercado** (decisión · peldaño 5)

$$
s^*_t = \min\Big\{s\in[0,\bar s]:\ \sum_j w_j(s)\,W_j\,Y^A_t \ge B^{mkt}_t + \text{nec}_t\Big\},\qquad c_t = \frac{\sum_j w_j(\bar s)\,W_j\,Y^A_t}{B^{mkt}_t + \text{nec}_t},\qquad c^-_t = c_t \text{ con una nota menos}
$$

El spread es el mínimo con el que alguien quiere tener toda la deuda de mercado (bisección de 40 pasos); no es un estado: se recalcula cada trimestre. El colchón dice cuánto compraría el mercado al spread máximo; c⁻ < 1 avisa que el país está a una nota del precipicio. Los dos dependen de s̄ y se reportan con él. Con una necesidad casi nula el spread puede salir en 10⁻¹³: no es un spread de mercado.

**M9.29 · Calificación** (regla · peldaño 5)

$$
\text{nota}(p) = \begin{cases} \text{A−} & p < 0{,}004 \\ \text{BBB} & p < 0{,}009 \\ \text{BB+} & p < 0{,}018 \\ \text{BB−} & p < 0{,}035 \\ \text{B} & p < 0{,}07 \\ \text{CCC} & p < 0{,}15 \\ \text{CC} & \text{si no} \end{cases}
$$

La nota sale de la probabilidad de consenso; con la nota cambian los mandatos de los locales y los globales.

**M9.30 · Costo de la deuda nueva** (regla · peldaño 5)

$$
i^{fx}_{nueva} = r^*_t + s_t,\qquad i^{dom}_{nueva} = r^*_t + s_t + \max(0,\ \pi^{e,A}_t - \pi^*) + \psi_{dom}
$$

En dólares se paga la tasa mundial más el spread; en pesos, además, el exceso de la inflación esperada anual sobre la meta de 3 % y una prima ψ_dom de 1 punto en neutro. Con ancla, ψ_dom es la prima bruta de los TES (TES menos Tesoro menos EMBIG) menos ese exceso, que da M2; si no se descuenta, la inflación esperada se cuenta dos veces.

**M9.31 · Entrada de prestamistas** (dinámica · peldaño 5)

$$
n^{L}_t\sim\text{Poisson}\Big(0{,}12 + \min\Big(2{,}5,\ 0{,}5\,\frac{\max(0,\ s^K_t - 0{,}03)}{0{,}02}\Big) + \mathbf{1}[\text{default}]\Big)
$$

Con spreads altos llegan hedge funds y buitres: «siempre aparece alguien que presta», y el techo de la deuda se corre. En default u holdouts se usa s^K = 0,15. El tipo que llega depende del spread (Complementos).

**M9.32 · Default, reestructuración y holdouts** (regla · peldaño 5)

$$
\begin{gathered} \text{acepta}_j \iff 1 - \lambda^{q} \ge R_j(t),\qquad R_j(t) = \text{clip}\big(R_j + 0{,}12\,\mathbf{1}[\text{pignorado}] - 0{,}015\,(t - t^{def})\,\mathbf{1}[j\ \text{local o global}],\ 0{,}05,\ 0{,}95\big) \\ \text{procede si}\ \sum_{j\,\text{acepta}} h_j \ge 0{,}5,\qquad \text{CAC: obliga a todos si}\ \sum_{j\,\text{acepta}} h_j \ge 0{,}75,\qquad H_{t+1} = H_t\,\big(1 + 0{,}09/4\big) \end{gathered}
$$

En default se acumula la mora, los locales y globales venden 30 % de sus bonos a 30 centavos y el piloto automático ofrece quitas λ^q desde el cuarto trimestre (45 % menos 8 puntos por oferta, mínimo 15 %). La oferta procede solo si acepta al menos la mitad; si acepta al menos 75 % y hay CAC, obliga a todos; si no, quedan holdouts que bloquean el mercado hasta que se les paga.

**M9.33 · Inflación, tipo de cambio y salario real** (dinámica · peldaño 5)

$$
\begin{gathered} \pi^q_t = \bar\pi^q + 0{,}4\,(\pi^q_{t-1}-\bar\pi^q) + \frac{\text{emisión}_t}{Y_t} + 0{,}25\,\Delta\ln e_{t-1} + 0{,}08\,(d_t - 1) + u^{\text{Niño}}_t + 0{,}002\,\epsilon^\pi_t,\qquad \bar\pi^q = 0{,}0075 \\ \Delta\ln e_t = (\pi^q_t - \pi^w) + 0{,}6\,\Delta s^e_t - 0{,}25\,\Delta\ln P^s_t + 0{,}4\,\frac{\text{emisión}_t}{Y_t} - 0{,}05\ln e^{real}_t + \chi^{def}_t + 0{,}012\,\epsilon^e_t,\qquad \pi^w = 0{,}005 \\ w^{real}_{t+1} = \text{clip}\big(w^{real}_t + 0{,}15\,(1 - w^{real}_t) - 0{,}5\,(\pi^q_t - \bar\pi^q),\ 0{,}5,\ 1{,}1\big) \end{gathered}
$$

Inflación trimestral con inercia, emisión, devaluación, demanda y, con El Niño, un impulso u^Niño en los dos trimestres de la ventana (choques naturales; neutro 0). El peso se deprecia con la inflación frente a la mundial (π^w = 0,5 % por trimestre), el spread (en default, s^e = 0,25), la caída de commodities y la emisión, y salta 0,2 al entrar en default (χ^def); la deuda en dólares se infla (pecado original). El salario real se erosiona con la inflación sobre la meta trimestral (π̄^q = 0,75 %).

**M9.34 · Pobreza y aprobación** (regla · peldaño 5)

$$
\begin{gathered} \text{pob}_t = 0{,}33 + 0{,}9\,(u - u_0) + 0{,}4\,(\text{inf} - \text{inf}_0) + 0{,}3\max(0,\pi^A - 0{,}04) - 2{,}5\,(G^T - 0{,}07) - 0{,}5\,(w^{real} - 1) - (G^M - 0{,}03) + 0{,}5\,\bar\sigma \\ x_t = -10(u - 0{,}105) - 6(\text{pob} - 0{,}33) - 5(\pi^A - 0{,}04) + 4(\Delta\ln Y - 0{,}025) + 4(G^T - 0{,}07) + 3(G^I + G^H + G^S - 0{,}09) + 4(G^M - 0{,}03) - (\bar K - 1) - 4h_t - 5\,\text{alzas}_t - 4\,\text{aus}_t - 0{,}6\,\mathbf{1}[\text{default}] \\ A^{pol}_{t+1} = 0{,}75\,A^{pol}_t + 0{,}25\,f(x_t),\qquad f(x) = 0{,}45 + 0{,}33\tanh x\ \ \text{(neutro; o la ecuación de M5)} \end{gathered}
$$

Pobreza lineal y aprobación con tangente hiperbólica, con la inflación anual y el crecimiento interanual; el enganche 6 cambia f por la ecuación estimada de M5. Ni la pobreza ni la aprobación del zoom se usan como respuesta de Q6 o Q7 (L6).

**M9.35 · Estallido y elecciones** (regla · peldaño 5)

$$
\text{estallido en } t \iff \big(A^{pol} < 0{,}25\ \lor\ \text{pob} > \text{pob}_0 + 0{,}1\big)\ \text{dos trimestres seguidos};\qquad \text{elección cada 16 trimestres; se gana con } A^{pol} \ge 0{,}4
$$

Son reglas del juego de Steven; en el zoom cuentan solo como diagnóstico. El estallido de Q6 y Q7 sale de M5.

**M9.36 · PIB del modelo y PIB a precios constantes (observador nuevo)** (observación · peldaño 1)

$$
Y_t = \sum_i v_k\,P_{k,t}\,q_{i,t} + G^{VA}_t,\qquad Y^c_t = \sum_i v_k\,P_{k,t_0}\,q_{i,t} + G^{VA}_t
$$

El PIB de Steven usa los precios de cada trimestre; el observador valora las cantidades a los precios del año base (por mercado regional en servicios). Medido el 5-dic: con todas las empresas 10 % más productivas, el PIB a precios del modelo sube 1,6 % y el de precios constantes 10,5 %. No cambia la huella: son claves nuevas de record().

**M9.37 · Diferencia pareada del riesgo de default** (observación · peldaño el del resultado)

$$
\widehat{\Delta p} = \frac1N\sum_{s=1}^{N}\big(D^{(m)}_s - D^{(0)}_s\big),\qquad \widehat{\text{ee}} = \frac1N\sqrt{n_{10} + n_{01} - \frac{(n_{10}-n_{01})^2}{N}}
$$

Misma semilla para la medida (m) y el statu quo (0); n10 y n01 son las semillas que quiebran en una sola de las dos corridas. Solo se publica si la diferencia pasa de dos errores estándar; con n10 + n01 < 25 se usa la prueba exacta (binomial de McNemar). El pareo pierde correlación en cuanto cambia el número de empresas, porque cada empresa consume sorteos de w.rng: con 400 semillas, un cambio mínimo voltea unas 43 y el error queda en 1,6 puntos (verificador); resolver 1 punto pide unas 4.000 semillas.

**M9.38 · Diferencia pareada del trimestre del primer default** (observación · peldaño el del resultado)

$$
\tilde\tau^{(a)}_s=\min\big\{\tau^{(a)}_s,\ T+1\big\},\qquad \Delta_s=\tilde\tau^{(m)}_s-\tilde\tau^{(0)}_s,\qquad \widehat{\Delta\tau}=\frac1N\sum_{s=1}^{N}\Delta_s,\qquad \widehat{\text{ee}}_\tau=\sqrt{\frac{1}{N(N-1)}\sum_{s=1}^{N}\big(\Delta_s-\widehat{\Delta\tau}\big)^2}
$$

$\tau^{(a)}_s$ es el trimestre del primer default de la semilla $s$ en la corrida $a$ ($m$: con la medida; $0$: statu quo) y $T=40$; la semilla que no quiebra en los 40 trimestres cuenta como $T+1=41$ (censura). Es el tiempo medio restringido a la ventana, en pareja: misma semilla y mismo generador. Positivo quiere decir que la medida retrasa el primer default. Se publica junto con la mediana pareada de $\Delta_s$ y los conteos $n^{+}$ (la medida lo retrasa), $n^{-}$ (lo adelanta) y los empates, y solo si $|\widehat{\Delta\tau}|$ supera dos errores y la prueba exacta de los signos (binomial con $n^{+}+n^{-}$ y $p=\tfrac12$) da menos de 0,05. Si una de las dos corridas termina sin default, la censura hace de $\widehat{\Delta\tau}$ una cota inferior del retraso. Desde 2026 el statu quo sin ajuste quiebra en 100 % de las semillas: M9.37 da 0 con error 0 y no distingue medidas, y M9.38 sí (tabla de la exploración del 8-dic). Es la lectura principal desde las anclas donde el statu quo quiebra siempre (pregunta 3 de Edwin); donde no, M9.37 sigue siendo la principal y M9.38 la acompaña. Tiene el mismo defecto de pareo que M9.37: cambia el número de empresas y se pierde correlación.

**M9.39 · Pares de la norma de informalidad: red autosimilar (F1)** (regla · peldaño 5)

$$
\begin{gathered} P_{r,k,t}=\sum_{\ell}W_{\ell}\,\bar e_{\ell,t}=\frac{\sum_{(q,j)}\varsigma\big(d_{(r,k),(q,j)}\big)\,I_{q,j,t}}{\sum_{(q,j)}\varsigma\big(d_{(r,k),(q,j)}\big)\,J_{q,j,t}},\qquad W_{\ell}=\frac{n_\ell\,\varsigma(d_\ell)}{\sum_{\ell'}n_{\ell'}\,\varsigma(d_{\ell'})} \\ \varsigma(d)=\begin{cases}(d+d_0)^{-\alpha^{\text{nor}}} & \alpha^{\text{nor}}<\infty \\ \mathbf 1[d=0] & 1/\alpha^{\text{nor}}=0\end{cases},\qquad d_{(r,k),(q,j)}=g_{rq}+\lambda^{\text{nor}}\,\mathbf 1[j\neq k],\qquad d_0=1 \end{gathered}
$$

Cada empresa de la región $r$ y el sector $k$ copia a sus pares, no solo a los de su región. $I_{q,j,t}$ es el empleo informal de las empresas de la región $q$ y el sector $j$ en el trimestre $t$, $J_{q,j,t}$ su empleo total (el $\bar e$ de hoy: informalidad ponderada por empleo, sin los de subsistencia de M9.15), $\ell$ indexa los anillos (grupos $(q,j)$ ordenados por su distancia $d$ a $(r,k)$) y $n_\ell=J_\ell$. La distancia son los saltos entre regiones en el grafo de contigüidad de las 6 regiones ($g_{rq}$ vale 0 en la misma región; tabla abajo, supuesto) más $\lambda^{\text{nor}}$ si el sector es otro. El peso cae como potencia de la distancia, con la misma regla en cada nivel: la misma celda región-sector ⊂ la misma región ⊂ las regiones vecinas ⊂ el resto del país. Con α grande solo cuentan los pares más cercanos; con α chico, el contagio es nacional. **Neutro:** $1/\alpha^{\text{nor}}=0$ y $\lambda^{\text{nor}}=0$ dejan solo a los pares de la misma región, de cualquier sector, y $P_{r,k,t}=\bar e_{r,t}$, el de hoy. La suma incluye a la propia empresa porque el $\bar e_r$ de hoy la incluye (una región tiene unas 20 empresas: el sesgo es de 1/20), y así el neutro devuelve exactamente lo de hoy. Con $\lambda^{\text{nor}}>0$ y $1/\alpha^{\text{nor}}=0$ los pares son los de su región y su sector. Los pesos suman 1, así que $P$ es un promedio de las informalidades de los demás: si todas suben un punto, $P$ sube un punto, y la ganancia total de los pares sigue siendo $\rho_s$; F1 solo reparte de dónde viene. Ni α ni λ están medidos en Colombia (peldaño 5): entran como rango de sensibilidad y se estimarán con microdatos regionales de informalidad (GEIH por área y rama) cuando lleguen. Este documento no cita un α de otro país: sin cifra verificada no hay peldaño 3.

Saltos entre las 6 regiones, $g_{rq}$ (supuesto: contigüidad departamental agregada a las 6 regiones; por verificar con el DANE):

|  | Caribe | Antioquia y Eje Cafetero | Andina | Santanderes | Pacífico | Orinoquía y Amazonía |
| --- | --- | --- | --- | --- | --- | --- |
| Caribe | 0 | 1 | 2 | 1 | 2 | 2 |
| Antioquia y Eje Cafetero | 1 | 0 | 1 | 1 | 1 | 2 |
| Andina | 2 | 1 | 0 | 1 | 1 | 1 |
| Santanderes | 1 | 1 | 1 | 0 | 2 | 1 |
| Pacífico | 2 | 1 | 1 | 2 | 0 | 1 |
| Orinoquía y Amazonía | 2 | 2 | 1 | 1 | 1 | 0 |

Fracción de la influencia que viene de fuera de la propia región, con $\lambda^{\text{nor}}=0$ y $d_0=1$, ponderada por el empleo de cada región en el arranque (Caribe 21 %, Antioquia y Eje 20 %, Andina 36 %, Santanderes 7 %, Pacífico 12 %, Orinoquía y Amazonía 4 %; cálculo propio en la copia, 20 semillas):

| α^nor | Caribe | Antioquia y Eje | Andina | Santanderes | Pacífico | Orinoquía y Amazonía | Nacional | Fuera de la celda región-sector (λ = 1) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60 % | 66 % | 44 % | 86 % | 76 % | 92 % | 61 % | 75 % |
| 2 | 38 % | 49 % | 27 % | 75 % | 59 % | 83 % | 43 % | 59 % |
| 3 | 20 % | 33 % | 15 % | 59 % | 40 % | 69 % | 28 % | 41 % |
| 4 | 10 % | 19 % | 8 % | 42 % | 25 % | 51 % | 17 % | 26 % |
| 6 | 2 % | 6 % | 2 % | 15 % | 7 % | 20 % | 5 % | 9 % |
| 10 | 0 % | 0 % | 0 % | 1 % | 0 % | 1 % | 0 % | 1 % |
| ∞ | 0 % | 0 % | 0 % | 0 % | 0 % | 0 % | 0 % | — |

**M9.40 · Memoria de la norma (F2)** (dinámica · peldaño 5)

$$
\begin{gathered} D^{\text{nor}}_{r,k,t}=\sum_{q=1}^{K^{\text{nor}}}\tilde w_q\,\big(P_{r,k,t-q}-P_{r,k,0}\big),\qquad \tilde w_q=\frac{-\pi_q\big(1-\delta^{\text{nor}}\big)}{\sum_{j=1}^{K^{\text{nor}}}\big(-\pi_j\big(1-\delta^{\text{nor}}\big)\big)},\qquad P_{r,k,s}=P_{r,k,0}\ \ (s\le 0) \\ \pi_0(\delta')=1,\qquad \pi_q(\delta')=\pi_{q-1}(\delta')\,\frac{q-1-\delta'}{q}=\frac{\Gamma(q-\delta')}{\Gamma(q+1)\,\Gamma(-\delta')},\qquad \delta^{\text{nor}}=H^{\text{nor}}-\tfrac12\in[0,\tfrac12) \end{gathered}
$$

Lo que se copia es el nivel de lo que hacen los demás, no un estado con su propia dinámica; por eso los pesos son los del Bass de orden fraccional $1-\delta$ de M10.F2, que M10 define para «lo que se copia»: $\tilde w_q$ es el peso del trimestre $q$ hacia atrás ($q=1$ es el último), con $\pi_q(\delta')$ por la recursión de la diferencia fraccional $(1-L)^{\delta'}$ de orden $\delta'=1-\delta$, renormalizados para sumar 1. Los $\pi_k(\delta)$ del ARFIMA(1, δ, 0) de M10.F2 son para estados con AR(1) propio y no se usan aquí (en este documento $\pi_q(\cdot)$ con argumento es el peso fraccional; no la inflación ni la ganancia). Con $\delta=0$ ($H=\tfrac12$): $\pi_1(1)=-1$ y $\pi_q(1)=0$ para $q\ge2$, así que $\tilde w=(1,0,0,\dots)$ exacto y $D^{\text{nor}}=P_{r,k,t-1}-P_{r,k,0}$, la desviación del último trimestre: la M9.7 del 5-dic. Los pesos son positivos, decrecen como $q^{\delta-2}$ y suman 1: si los pares quedan quietos en otro nivel, a la larga $D^{\text{nor}}$ llega al mismo nivel que sin memoria, así que los puntos de equilibrio no cambian; cambia el camino (la norma reacciona más lento y retiene un choque). Con δ = 0,2 ($H=0{,}7$) el último trimestre pesa 0,81 y los cuatro últimos 0,94; con δ = 0,4 ($H=0{,}9$), 0,63 y 0,85. Antes del arranque la historia vale el ancla ($P_{r,k,s}=P_{r,k,0}$ si $s\le0$): la desviación previa es 0. M6 da el nivel del ancla y la diferencia pareada de frenos no monetarios del año de arranque (M6.18), y esta memoria solo guarda lo que los pares hacen dentro de los 40 trimestres: no se cuenta dos veces. $K^{\text{nor}}=40$ trimestres (toda la corrida) es una decisión de análisis (el valor por defecto de M10 es de 20 años). $\delta\in[0,\tfrac12)$ es el dominio del Bass fraccional; el tope de exploración es 0,4.

**M9.41 · Peso aleatorio de un enlace de conducta (A1)** (regla · peldaño 5, exploración)

$$
\begin{gathered} h_e\big(v^{\text{rec}}_{e,y}\big)=h_e\big(v^0_e\big)+\omega_{e,y}\Big[h_e\big(v_{e,y}\big)-h_e\big(v^0_e\big)\Big],\qquad h_e=\text{identidad, con }v^{\text{rec}}\text{ recortado al rango de }v \\ \omega_{e,y}=\kappa_{e,y}\,\exp\!\big(\sigma_e\,z_{e,y}-\tfrac12\sigma_e^2\big),\qquad \kappa_{e,y}=\frac{B_{e,y}}{1-\pi^{\omega}_e},\qquad B_{e,y}\sim\text{Bernoulli}\big(1-\pi^{\omega}_e\big) \\ z_{e,y}=\phi^{\omega}_e\,z_{e,y-1}+\sqrt{1-(\phi^{\omega}_e)^2}\,\Big(\sqrt{\rho^{\omega}_c}\,\eta^{\omega}_{i,y}+\sqrt{1-\rho^{\omega}_c}\,\epsilon^{\omega}_{e,y}\Big),\qquad z_{e,0},\ \eta^{\omega}_{i,y},\ \epsilon^{\omega}_{e,y}\ \overset{\text{iid}}{\sim}\ \mathcal N(0,1),\qquad \mathbb E\big[\omega_{e,y}\big]=1 \end{gathered}
$$

Es el A1 de M10.A1. Para cada enlace de conducta $e$ (motor emisor $i$ → M9, variable $v$) el zoom no recibe $v$ sino $v^{\text{rec}}$: el valor neutro $v^0_e$ más el peso $\omega_{e,y}$ por la desviación. El peso cambia al azar cada año $y$ de la corrida, con memoria ($\phi^{\omega}_e$), un factor común $\eta^{\omega}_{i,y}$ para los enlaces que salen del mismo motor (correlación $\rho^{\omega}_c$) y cortes ocasionales ($\pi^{\omega}_e$: ese año llega $v^0_e$). En este documento ω sin subíndice es la fracción en dólares de la deuda de mercado (tabla de parámetros); el peso de A1 es siempre $\omega_e$ o $\omega_{e,y}$. Las letras de A1 llevan la marca ω (en superíndice) donde chocan con las de este documento ($\phi$ es el cierre de crecimiento, $\pi$ la inflación, $\eta$ el multilateral). **Media 1:** el factor $-\sigma_e^2/2$ cancela el sesgo de la exponencial y $\kappa=1/(1-\pi^{\omega}_e)$ cuando el enlace pasa compensa los cortes, así que $\mathbb E[\omega_{e,y}]=1$ con y sin cortes (medido: 0,9984 con π = 0,1 y 0,9987 con 0,3); cuando pasa, pesa $1/(1-\pi^{\omega}_e)$ veces. **Escala $h_e$:** M10 pondera en la escala de la variable (identidad, logaritmo, logit o log-razón) y una variable discreta no se pondera: se pondera su término de respuesta (el paro de M5 entra como $h^{paro}\,\omega_{e,y}$). En M9 se pondera en identidad con recorte al rango de la variable ($\chi_k$ y $f_k$ en [0, 1], $S_r$ en [0,05; 1,2], $A^{pol}$ en [0,02; 0,98]), porque los neutros de $\chi_k$ (1), $f_k$ (0) y $c^{\text{M6}}$ (0) son bordes donde el logit y el logaritmo no existen. **Limitación:** el recorte rompe la media 1 del efecto cuando muerde: con $\chi=0{,}42$ (infraestructura, 2024-2025), σ = 0,5 y π = 0, el recorte a 0 actúa en 8,9 % de los años y la media de $\chi^{\text{rec}}$ sube de 0,421 a 0,447 (0,458 con π = 0,1); con σ ≤ 0,1 o con $\chi\ge0{,}83$ no actúa. **Neutro:** $\sigma_e=0$ y $\pi^{\omega}_e=0$ dan ω ≡ 1 y el acople «hidráulico» de hoy; con ω = 1 el código devuelve $v$ sin pasar por la escala (interruptor de M10.A1: idéntico bit a bit). Los enlaces contables (identidades de plata, presupuesto, población) quedan con σ = 0 siempre. ω se sortea una vez por año de la corrida (y = 0 es el año del ancla, para el estado inicial; los años 1 a 10 cubren los 40 trimestres, igual en los cuatro de cada año), con un generador propio por enlace y por motor emisor (nunca `w.rng`) y la misma semilla en la corrida de la medida y en la del statu quo: el pareo se conserva, porque los pesos no dependen de la trayectoria. $\sigma_e$ se calibraría con la dispersión del efecto entre episodios observados; para estos enlaces no la hay, así que se aplica la regla «sin dato» de M0 y, mientras la integración la copia aquí, el intervalo de exploración de la tabla de parámetros. Prueba de rechazo: si la cobertura de las bandas fuera de muestra (re-anclaje de 2014-2024) no mejora frente a $\sigma_e=0$, σ vuelve a 0 y A1 queda como sensibilidad. **Conflicto con M10, que decide la integración:** M10 (sección H y `datos/acople_aleatorio.json`) clasifica todas las flechas hacia M9 (M2, M3, M4, M5 y M6) como contables con σ = 0 «para no mezclar dos azares»: el zoom de Steven no cambia y su azar son las semillas pareadas. El encargo de este documento era aplicar A1 a las entradas de M2 a M6, y se siguió (la tabla de «Entradas y salidas» se queda), pero en neutro las dos lecturas coinciden. Opciones: (a) σ = 0 hacia el zoom, como M10, con la tabla como clasificación conductual para cuando se prenda; (b) A1 prendido hacia el zoom solo en el mapa de exploración. Recomendación: (b), porque es la regla de M10 para todo el modelo (σ en 0 en las respuestas y el intervalo solo en el mapa) y deja ver cuánto de la banda del zoom es transmisión incierta sin tocar la compuerta 4.

### Complementos de Steven

Detalles del código que las ecuaciones de arriba no muestran y que cambian los resultados.

**Mandatos por nota** (`LENDER_TYPES` en src/config.js)

$$
\mathcal M_{\text{loc}} = (1;\ 1;\ 1;\ 0{,}9;\ 0{,}6;\ 0{,}3;\ 0{,}15;\ 0),\qquad \mathcal M_{\text{glob}} = (1;\ 1;\ 0{,}8;\ 0{,}6;\ 0{,}35;\ 0{,}1;\ 0{,}05;\ 0)\qquad \text{para A−, BBB, BB+, BB−, B, CCC, CC y D}
$$

Fracción del tope w̄_j que cada tipo puede tener según la nota; hedge funds y buitres no tienen mandato. Con s̄ = 0,40, el techo del mercado (todos en su tope) es de 0,82 del PIB anual con A− o BBB, 0,77 con BB+, 0,67 con BB−, 0,45 con B y 0,23 con CCC (verificador); la deuda de mercado inicial es 0,48.

**Llegada y salida de prestamistas** (`lenderDynamics` en src/debt.js)

$$
\Pr(\text{local},\ \text{global},\ \text{hedge},\ \text{buitre}) = \begin{cases} (0;\ 0;\ 0{,}4;\ 0{,}6) & \text{default, holdouts o } s > 0{,}08 \\ (0;\ 0{,}3;\ 0{,}6;\ 0{,}1) & 0{,}04 < s \le 0{,}08 \\ (0{,}3;\ 0{,}6;\ 0{,}1;\ 0) & s \le 0{,}04 \end{cases}
$$

El tipo de cada prestamista que llega (M9.31) depende del spread; los que no son locales salen tras 8 trimestres sin bonos.

**Déficit suavizado en el riesgo** (`government` en src/model.js)

$$
\text{déf}_t = 0{,}75\,\text{déf}_{t-1} + 0{,}25\,\frac{D_t}{Y_t}
$$

El déficit que ven los prestamistas en M9.26 es un promedio móvil del déficit trimestral sobre el PIB trimestral (tasa anual).

**Mora en default** (`interestDue` y `defaultDynamics` en src/debt.js)

$$
B^{x}_{t+1} = B^{x}_t\Big(1 + \frac{i^{x}_t}{4}\Big)\ \ (x = \text{dom},\ \text{fx}),\qquad \text{intereses pagados} = \tfrac14\,e_t\,i^{mul}_t\,B^{mul}_t
$$

En default solo se paga al multilateral; la deuda de mercado acumula la mora.

**Spread mientras hay default u holdouts** (`prepare` y `updateMacro` en src/model.js; `quote` y `lenderDynamics` en src/debt.js)

$$
s^K_t = 0{,}15,\qquad s^e_t = 0{,}25,\qquad s^{hold}_t = \max(0{,}06,\ s_t)
$$

Tres constantes de Steven fijan el spread del costo de capital y de la llegada de prestamistas (0,15), del tipo de cambio (0,25) y del bloqueo de los holdouts (0,06, que también queda tras reestructurar). Con s̄ de 0,093 a 0,12 quedan por encima del tope normal: al entrar en default, Δs = 0,25 − s mete de 8 a 10 puntos de devaluación (0,6·Δs), sea cual sea s̄.

**Migración interna** (`updateRegions` en src/model.js)

$$
\ell_{r,t+1} \propto \ell_{r,t}\,\big(1 + 0{,}03\,(u_{\text{nac},t} - u_{r,t})\big)
$$

La fuerza laboral se mueve despacio hacia las regiones con menos desempleo; las participaciones se normalizan para sumar 1.

**Cotas** (src/model.js y src/debt.js)

$$
\beta_k \in [0;\ 3],\quad \pi^q \in [-0{,}005;\ 0{,}6],\quad \text{fuera}_r \le 0{,}9,\quad u_r \in [0{,}02;\ 0{,}5],\quad A^{pol} \in [0{,}02;\ 0{,}98],\quad \text{pob} \in [0{,}05;\ 0{,}8],\quad R_j \in [0{,}05;\ 0{,}95]
$$

Topes del código que las ecuaciones no muestran: cuando uno muerde, la respuesta al choque se corta.

**Pago a los holdouts** (`settleHoldouts` en src/debt.js)

$$
B^{dom}_{t+1} = B^{dom}_t + H_t\quad \text{(al acordar)}
$$

Se les paga el 100 % más intereses emitiendo deuda en pesos, como Argentina en 2016; el piloto automático lo hace a los 8 trimestres.

## Reacción a los choques

La forma general de `docs/CHOQUES-MOTOR.md` (sección 1.1) es un término aditivo con rezago:

$$
x_{j,t} = f_j(\text{estado}_{t-1},\ \text{palancas}_t) + \sum_k\sum_c \beta_{j,k,c}\,g_c\big(S_{k,t-\ell},\ \text{exposición}_i\big) + \text{cuña}_{j,t}
$$

En M9 cambian dos cosas. No hay cuña: el zoom no reproduce la historia, y la diferencia pareada cancela lo que es común a las dos corridas. Y el choque no llega por un término nuevo en cualquier ecuación: llega por las variables que el motor ya tiene (precio de commodities, tasa, sobrecosto regional, puente, gasto, palancas), en modo series (enganche 2) o en el estado inicial que deja M2. En la matriz de choques, el zoom aparece en cuatro cruces: `terceros.fiscal`, `sanitario.economia`, `economico_externo.economia` y `economico_externo.fiscal`. Con la traducción de módulos de la arquitectura (economía y fiscal → M2 y M9; también en M10), le tocan los catorce cruces de economía y fisco: la tabla dice cuáles tienen término propio, cuáles le llegan por otro motor y cuáles no aplican.

**Los catorce cruces de economía y fisco.**

| Cruce | Cómo le llega a M9 | Término o razón |
|---|---|---|
| `tecnologia.economia` | No aplica | La productividad del zoom no se usa para comparar medidas (L1): con mercado de tamaño dado, más productividad sube el desempleo. El crecimiento le llega por g_M de M2. |
| `tecnologia.fiscal` | Por M6 | c^M6 en M9.7: detección de la evasión por tecnología (factura electrónica), pedido nuevo a M6; fijo en los 40 trimestres. |
| `terceros.economia` | Por M2 | Venezuela, el TLC y las preferencias mueven el crecimiento de M2, que pasa al zoom como la senda ḡ_q (M9.10). |
| `terceros.fiscal` | Término propio | Puente β̄ (M9.24) y nota → mandatos (M9.27, M9.29); la condicionalidad del FMI, como regla vigente (M9.23). |
| `ideas_movimientos.economia` | Término propio | Paro forzado h^paro con fecha (M9.4, M9.19), por el registro de eventos de M1. |
| `ideas_movimientos.fiscal` | Por M1, M5 y M6 | Reformas con fecha (palancas τ, solo en el re-anclaje), aprobación de M5 (enganche 6) y legitimidad de M6 → c^moral (M9.7). |
| `natural.economia` | Término propio, apagado | Destrucción de empresas δ_r e impulso de inflación de El Niño u^Niño (M9.33); solo en pruebas de estrés con fecha. |
| `natural.fiscal` | Término propio, apagado | Gasto de reconstrucción g^recons (M9.22); solo en pruebas de estrés con fecha. |
| `sanitario.economia` | Término propio | Sobrecosto σ^eff = σ + a_san·R/100 en todas las regiones (M9.4). |
| `sanitario.fiscal` | Término propio, con fecha | Gasto de emergencia g^emerg (M9.22) y regla apagada por la cláusula de escape de M2 (M9.23); la matriz pone este cruce solo en M2. |
| `migratorio.economia` | Por M2 | Fuerza laboral, desempleo e informalidad iniciales y g_LF; el salario del zoom no responde a la oferta. |
| `migratorio.fiscal` | Por M2 | Gasto en migrantes dentro de la rigidez anclada Ḡ^rig. |
| `economico_externo.economia` | Término propio | P^s (M9.1), r* (M9.2) y V (M9.26): minería, regalías, tipo de cambio, riesgo y costo de capital. |
| `economico_externo.fiscal` | Término propio | Renta petrolera neta T^pet (M9.21) y costo de la deuda nueva (M9.30). |

**De M1 al `exogenous` del zoom.** Cada trimestre, en modo series, el enganche 2 reemplaza el AR(1) por la serie que entrega M1 y consume igual el sorteo que habría usado. En modo escenario, M1 es el dueño de los procesos y el zoom los lee llevados a trimestre (ρ_P, σ_P, ρ_r*, σ_r* y μ_r de la tabla de parámetros); en neutro corre el AR(1) de Steven. Tres filas son pedidos nuevos: M1 hoy no declara hacia M9 el rigor sanitario, las reglas vigentes ni los paros y las decisiones de política.

| Serie de M1 | Variable del zoom | Cómo se pasa | Neutro |
|---|---|---|---|
| Índice de petróleo, carbón y oro de M1.30 (precios reales, log de USD de 2000; `f16-bm-pink-sheet-commodities-1960-2026`) con pesos v_k de exportación (petróleo: 40,9 % en 2010, 52,2 % en 2014 y 29,9 % en 2024, `petroleo_participacion_exportaciones_pct_comtrade`) | $\ln P^s_t$ | suma de v_k·(ln P_k,t − ln P_k,t0); la serie anual se repite en sus cuatro trimestres o la mensual se promedia; en escenario, el proceso de M1 llevado a trimestre y truncado a [0,25; 3] | AR(1) con 0,93 y 0,06 |
| Precio real del petróleo (Brent) de M1 | $B_t$ | ln(P_t/P_t0), solo para la renta petrolera (M9.21) | sin uso (ε̃ = 0) |
| Tesoro a 5 años i^5 (`h7-fred-gs5-gs10-rendimiento-tesoro-mensual`) | $r^*_t$ | promedio del trimestre, en fracción; en escenario, el proceso de M1 llevado a trimestre | AR(1) con 0,92 y 0,0025 alrededor de 0,04 |
| VIX (`h7-fred-vixcls-indice-volatilidad-cboe`), solo en modo histórico; en escenario, el régimen de crisis global de M1 (aquí $C_t$; la ficha de M1 lo llama $G_t$) | $V_t$ | promedio del trimestre menos 19,43 (media de 1990-2026); en escenario, $V_t = \bar V_{crisis}\,C_t$, con $\bar V_{crisis}$ = 9,8 puntos | 0 |
| Financiamiento multilateral disponible $B^{max}_t$ (`fmi-acuerdos-colombia`; préstamos de política del BM y el BID) | $\bar\beta$ | millones de USD sobre el PIB anual en dólares del ancla (con el tipo de cambio que da M2), fijo en la corrida | sin serie, 0,04 (M1 pone 0: el contrato debe distinguir «ausente» de 0) |
| Rigor del aislamiento $R_t$ (`oxcgrt-covid-politicas`); pedido nuevo: hoy M1 lo entrega a M2, M3 y M5 | $\sigma^{eff}_{r,t}$ | $a_{san}\,R_t/100$ en todas las regiones, sin acumularse | 0 |
| Reglas vigentes del registro ADICO (regla fiscal); pedido nuevo: hoy M1 las entrega a M2, M3, M4, M5, M6 y M8. La cláusula de escape la decide M2 el mismo año | enganche 7 | prendida o apagada por trimestre, pero desde el 8-dic solo en la línea de referencia (`zoom.referencia_regla`); la lectura principal corre con la regla apagada | apagada (v = 0) |
| Paros nacionales con fecha y decisiones de política observadas (registro de eventos de M1 en modo histórico; en escenario, su proceso de protesta, con λ = 0,07 paros grandes al año); pedido nuevo: M5 no los entrega al zoom | $h_t$ y palancas $\tau_{x,t}$ | $h^{paro}$ en el trimestre de la fecha del evento; la senda de palancas como la función `dynamic` de `experiments.js` | paro propio; palancas del ancla |

### Tecnología

**Término.** Ninguno propio en el zoom. Camino por el que llega:

$$
c^{\text{M6}}_r = c^{\text{moral}}_r + \Delta\varepsilon^{\text{tec}}_r\quad(\text{entra en M9.7; fijo durante los 40 trimestres})
$$

- **Canal.** No tiene término propio en el zoom. La factura electrónica y los pagos digitales suben la detección de la evasión o bajan el costo de cumplir; eso lo calcula M6 y llega por el enganche de informalidad (M9.7). M6 hoy declara solo c^moral hacia M9: la detección por tecnología es un pedido nuevo, con unidad de costo del zoom y neutro 0, y la conversión desde ventas declaradas la hace M6 (con su coeficiente sin evidencia). El efecto de la tecnología en la productividad no se usa: en el zoom, más productividad sube el desempleo (L1).
- **Por qué no tiene término propio.** Un efecto, un canal: la tecnología ya entra a la evasión por M6 y M2, y el cruce `tecnologia.fiscal` no incluye a M9. Darle otro término en el zoom contaría dos veces el mismo efecto. Una adopción posterior al ancla no entra en los 40 trimestres: el zoom corre después del paso anual y no ve los años siguientes; una senda anual de M6 sería un pedido a M10.
- **Clase.** Propio, como en la matriz: la obligación de facturar es una decisión de política, aunque la técnica llegue de fuera.
- **Rezago.** El primer año tras la obligación (Perú); en Colombia la DIAN no vio el efecto en el recaudo de enero de 2024 (matriz); en el zoom, el valor que deja M6 en el ancla y nada más.
- **Parámetros:**
  - Aumento de las ventas gravables declaradas por la obligación de facturar en línea (Perú): 0,036 / 0,074 / 0,166 (bajo / central / alto). Unidad: fracción de las ventas declaradas (rango duplicado, regla de M0, como en M2 y M6; el original va de 0,055, efecto en las compras, a más de 0,12, adopción efectiva por variables instrumentales; 0,074 es el efecto de la obligación en las ventas). Fuente: `bellon-2022-einvoicing-peru`. Peldaño 3; rol: ancla (de M6, no de M9).
- **Cruce de la matriz.** `tecnologia.fiscal` (por M6); `tecnologia.economia` no aplica. Solidez: media (en M2 y M6); en M9 no aplica.
- **Se valida con:** `tec-factura-electronica-2020`.

### Influencia de terceros (FMI, banca multilateral y calificadoras)

**Término.**

$$
\bar\beta = \frac{B^{max}_{t_0}}{\text{PIB}^{USD}_{t_0}}\ \ (\text{sin serie: } 0{,}04),\qquad B^{max} = \text{acceso}^{LCF} + \text{DPL}^{BM} + \text{DPL}^{BID},\qquad \text{nota}_t = \text{nota}(p_t)\ \text{(M9.29)} \Rightarrow \mathcal M_j(\text{nota}_t)\ \text{(M9.27)}
$$

- **Canal.** El FMI (Línea de Crédito Flexible) y los préstamos de política del Banco Mundial y el BID son el puente de M9.24: su tope es una fracción fija del PIB anual del ancla, con el tipo de cambio que da M2. Las calificadoras no son una serie: la nota sale del zoom (M9.29) y mueve los mandatos (M9.27); en el zoom el escalón del grado de inversión es chico y el precipicio está en BB− → B. La condicionalidad del FMI entra como regla vigente (enganche 7).
- **Clase.** Semiendógeno.
- **Rezago.** Mismo trimestre de la crisis; la nota, con el riesgo del trimestre.
- **Parámetros:**
  - Acceso de la LCF por año: de 8.100 a 17.200. Unidad: millones de USD (equivalentes aproximados: 11.500 en 2016, 11.400 en 2018, 17.200 tras sep-2020, 9.800 en 2022 y 8.100 en 2024; 0 desde el 1-oct-2025; sin dato de 2010-2015 en el catálogo). Fuente: `fmi-acuerdos-colombia`. Peldaño 1; rol: entrada.
  - Acceso de la LCF sobre el PIB (orden de magnitud): de 0,0175 a 0,0637. Unidad: fracción del PIB anual (8.100 millones en 2024 y 17.200 en 2020, con una TRM supuesta de 3.700, la del evento de Ormuz, sobre el PIB nominal del DANE; la conversión exacta usa el tipo de cambio que da M2). Para las anclas de 2010 y 2014 se recorre este intervalo, sin evidencia del año. Fuente: cálculo de este documento con `fmi-acuerdos-colombia` y `pib_corriente_dane_base2015`. Peldaño 1; rol: entrada.
  - Préstamos de política del Banco Mundial en 2008 y 2021: de 1.150 a 2.050. Unidad: millones de USD (bajo = 2008, alto = 2021). Fuente: `wb-projects-api-colombia`. Peldaño 1; rol: entrada.
  - Préstamos de política del BID en 2009, 2020 y 2021: 500 / 850 / 1.118 (2009 / 2020 / 2021). Unidad: millones de USD (2009, 2020 y 2021; en las notas del catálogo, que separa los de política de las aprobaciones totales). Fuente: `idb-projects-dataset`. Peldaño 1; rol: entrada.
  - Cambio del EMBIG de Colombia frente a América Latina tras una rebaja, a 1 día: 9,9. Unidad: pb (9 rebajas; signo esperado en 7 de 9; H7 §4.3). Fuente: `h7-bcrp-embig-colombia-diario-pd04715xd`. Peldaño 1; rol: validación.
  - Alza del EMBIG en los seis meses siguientes a la pérdida del grado de inversión de 2021: 103. Unidad: pb (de 243,5 en jun-2021 a 346,5 en dic-2021, promedios mensuales; América Latina +35; caso confundido con el paro y la reforma retirada; H7 §4.3). Fuente: `h7-bcrp-embig-colombia-mensual-pn01133xm`. Peldaño 1; rol: validación.
- **Cruce de la matriz.** `terceros.fiscal` (término propio); `terceros.economia` por M2. Solidez: media.
- **Se valida con:** `ter-calificacion-perdida-2021`, `ter-calificacion-rebajas-2025-2026`.
- **Nota.** `ter-calificacion-recuperacion-2011` cae en la ventana de calibración (1998-2014) y `ter-lcf-fmi-2009-2025` es la fuente de β̄: ninguno valida. La pérdida del grado de 2021 está confundida con el paro y la reforma retirada: solo confirma la dirección de los dos canales juntos. Las rebajas de 2025-2026 son un caso en contra: el spread bajó (tabla de validación).

### Ideas y movimientos sociales

**Término.**

$$
h_t = h^{paro}\ \text{en el trimestre de un paro nacional del registro de M1 (luego decae 0,75 por trimestre)},\qquad \tau_{x,t} = \tau^{obs}_{x,t}\ \text{(reformas con fecha, solo en el re-anclaje)},\qquad c^{\text{moral}} \leftarrow L_{t-1}\ \text{(M6)}
$$

- **Canal.** La calle llega al zoom por tres vías. Los paros nacionales, como sobrecosto de producir (el canal de M9.19) con el tamaño h^paro de los paros observados; los trae el registro de eventos de M1 (modo histórico) o su proceso de protesta (escenario), porque M5 no los entrega al zoom, y en ese trimestre se sigue consumiendo el sorteo del paro propio. Las reformas retiradas o aprobadas, como senda de palancas con fecha, solo en el re-anclaje (en la prueba de estrés las palancas son las del ancla). Y las ideas que cambian lo que piensa la sociedad local mueven la legitimidad en M6, que pasa a c^moral con un año de rezago (M9.7); la aprobación puede venir de la ecuación de M5 (enganche 6). La conformidad con los pares ρ_s queda fija en los 40 trimestres: es la parte del constructo social que el zoom no mueve. Desde el 8-dic lo que se mueve es la norma que ven los pares ($D^{\text{nor}}$, M9.39 y M9.40), con la informalidad de las demás empresas, no ρ_s. Los cruces de opinión (`ideas_movimientos.opinion`, `tecnologia.opinion`, `terceros.opinion`) son de M6 y M7 y no entran a M9 salvo por c^moral. El estallido de Q6 y Q7 no sale del zoom.
- **Clase.** Semiendógeno.
- **Rezago.** El paro, el trimestre de su fecha (un evento anual se pone en el trimestre de la fecha de `choques_historicos.json`); la legitimidad, un año; retirar una reforma, de días a semanas (4 días en 2021).
- **Parámetros:**
  - Costo de un episodio de paro nacional grande (objetivo para calibrar h^paro): 0,0025 / 0,0046 / 0,0051 (bajo / central / alto). Unidad: fracción del PIB anual (bajo: paros de 2013, 1,8 billones sobre 714; alto: mayo de 2021, 6,1 billones sobre 1.193; central: punto medio de 2021, sin evidencia propia; otras estimaciones de 2021 pasan de 10 billones, ≈ 0,84 %, solo como sensibilidad). Fuente: `cinep-informe-luchas-2013` (Anif citada por el CINEP, que «desconoce la metodología»; la cita dice 0,4 % del PIB, pero 1,8 billones son 0,25 % del PIB del DANE) y `lafm-fedesarrollo-costo-paro-2021` (4,8 a 6,1 billones; el 0,5-0,6 % del catálogo usa un PIB de 1.000 billones); PIB de `pib_corriente_dane_base2015`. Peldaño 1; rol: ancla (contabilidad gruesa, sin método publicado).
- **Cruce de la matriz.** `ideas_movimientos.economia` (término propio) e `ideas_movimientos.fiscal` (por M1, M5 y M6); la matriz no pone a M9 en ninguno: los toma por la traducción de módulos (economía y fiscal → M2 y M9). Solidez: media (economía) y baja (fiscal).
- **Se valida con:** `ide-paro-camionero-2024`, `ter-calificacion-perdida-2021`.
- **Nota.** `ide-paro-nacional-2021` fijó h^paro (anclaje) y no valida; `ide-paro-21n-2019` no trae magnitud ni está en la matriz como validación fiscal. El paro camionero de 2024 valida la regla de costo con un paro corto (0,24 billones por día según Fenalco, no oficial); la pérdida del grado de 2021 está confundida con el canal de terceros.

### Choques naturales

**Término.**

$$
\delta_r = \kappa_\delta\,\frac{\text{daño}_r}{Y^A_r},\qquad g^{recons}_{t_d+\ell} = \frac{\kappa^{rec}\,\text{daño}_{t_d}}{L}\ \ (\ell = 1,\dots,L),\qquad u^{\text{Niño}}_t = (1 - 0{,}4)\,\frac{\Delta\pi^{\text{Niño}}}{2}\ \ \text{en los trimestres 2 y 3 tras el inicio}
$$

- **Canal.** En el diseño actual no le llega: el zoom recibe el daño ya hecho por el estado fiscal que deja M2. Se propone, apagado por defecto y solo para pruebas de estrés con fecha elegida, reusar canales que el motor ya tiene: la destrucción de empresas (como un incendio grande en la región, M9.19), con δ_r ligado al daño por κ_δ; el gasto de reconstrucción como gasto discrecional adicional (M9.22), y El Niño como impulso de inflación (M9.33), repartido en los dos trimestres de la ventana y escalado por la inercia de 0,4 para que el nivel de precios suba en total Δπ^Niño. δ_r y g^recons describen el mismo choque y se fijan juntos; el daño lo pone la prueba de estrés (M10) o el registro de M1, que hoy lo entrega solo a M2 y M3.
- **Por qué queda apagado.** Los cruces `natural.*` de la matriz no incluyen a M9, y una prueba de estrés con un solo evento no se valida: queda como escenario con fecha (`nat-sismo-choco-2026`, `nat-nino-2026`).
- **Clase.** Exógeno.
- **Rezago.** Daño inmediato; reconstrucción en L trimestres (1 a 3 años; FOREC, 2,5); inflación de alimentos en los meses 5 a 9.
- **Parámetros:**
  - κ^rec: inversión de reconstrucción sobre daño: 0,32 / 0,54 / 1,46 (bajo / central / alto). Unidad: razón (cinco desastres). Fuente: `ern-colombia-2004-desastres`. Peldaño 1; rol: ancla.
  - Inflación con El Niño, por intensidad: 1,7 / 2,3 / 3,3 (moderado / fuerte / extremo). Unidad: puntos porcentuales de inflación anual; son tres intensidades, no un rango de incertidumbre (el del estudio no se leyó). Fuente: `andrian-2024-bid-el-nino-andes` (vía CEPAL 2026; el catálogo no trae parámetros y el original no se abrió: no se pudo verificar; si el coeficiente fuera del panel andino y no de Colombia, iría en peldaño 3 con el rango duplicado). Peldaño 2; rol: ancla.
  - Costo del terremoto de 2026: de 2,3 a 2,8. Unidad: % del PIB de 2026 (bajo: daños y pérdidas de 44,65 billones, Bases del PND 2026, pp. 449-452, vía la ficha del plan 2026; alto: 54 billones de reconstrucción de Minvivienda, prensa, sobre unos 1.940 billones; el 3,4 % del catálogo divide por los 1.600 billones de Steven). Fuente: `terremoto-2026-balance-prensa` y la ficha del plan 2026. Peldaño 1; rol: entrada.
  - L: trimestres de reconstrucción: 4 / 10 / 12 (bajo / central / alto). Unidad: trimestres. Fuente: matriz `natural.fiscal` (rezago: reconstrucción en 1 a 3 años; FOREC, 2,5 años). Peldaño 1; rol: ancla.
  - κ_δ: fracción de empresas destruidas por unidad de daño sobre el PIB anual de la región: de 0 a 1. Unidad: razón. Fuente: sin evidencia: no hay función de daño por región del zoom (DesInventar municipal, por leer: CHOQUES-MOTOR §7); se fija por escenario. Peldaño 5; rol: supuesto.
- **Cruce de la matriz.** `natural.economia` y `natural.fiscal` (en la matriz van a M1, M2 y M3; en M9 solo como prueba de estrés). Solidez: alta en M2 y M3; en M9 solo escenario, sin validación.
- **Se valida con:** nada en el zoom (solo escenario).

### Choques sanitarios

**Término.**

$$
\sigma^{\text{eff}}_{r,t} = \sigma_{r,t} + a_{san}\,\frac{R_t}{100}\ \ \text{(todas las regiones; no entra al estado } \sigma\text{)},\qquad g^{emerg}_t\ \text{en } G^{disc}_t\ \text{(M9.22)},\qquad \text{regla apagada con la cláusula de escape (M2)}
$$

- **Canal.** Una pandemia entra como el sobrecosto de la epidemia de Steven (M9.4 y M9.19), pero en todas las regiones a la vez, con el rigor R_t que da M1 (índice de OxCGRT) y como superposición: no entra al estado σ, que decae 0,6 por trimestre y, con R sostenido, acumularía 2,5 veces lo escrito. La exposición es uniforme en regiones y sectores (supuesto). El lado fiscal es el gasto de emergencia con fecha g^emerg (en el re-anclaje, la senda de 2020-2021 que da M2) y la regla apagada por la cláusula de escape, que decide M2.
- **Clase.** Exógeno.
- **Rezago.** El mismo trimestre. En el zoom no hay rebote: con σ = 0,10 cuatro trimestres, el PIB constante cae de 9 a 12 % y sigue 1,9 % abajo 19 trimestres después, por la salida de empresas (verificador); en los datos hubo rebote de +10,8 % en 2021 y +7,3 % en 2022.
- **Parámetros:**
  - m: costo en el PIB por punto de rigor: de −0,11 a 0. Unidad: puntos porcentuales del PIB por punto del índice; cota, no estimación: −6,8 % sobre un rigor medio de 63,2 en 2020, que mezcla el choque mundial. Fuente: cálculo de F20 con OxCGRT y DANE (nota de la matriz `sanitario.economia`; `oxcgrt-covid-politicas` solo da el índice). Peldaño 5; rol: supuesto, sin evidencia del efecto (la matriz la lleva en peldaño 4).
  - Rigor del aislamiento: 27,8 / 63,2 / 87,2 (media de 2022 / media de 2020 / 25-mar a 31-ago-2020). Unidad: índice de 0 a 100. Fuente: `oxcgrt-covid-politicas`. Peldaño 1; rol: entrada.
  - Ingreso Solidario pagado a abril de 2021 (parte del gasto de emergencia): 5,6. Unidad: billones de pesos (la senda completa la da M2). Fuente: `ipa-ingreso-solidario-2022`. Peldaño 1; rol: entrada.
- **Cruce de la matriz.** `sanitario.economia` (término propio) y `sanitario.fiscal` (gasto de emergencia y cláusula de escape; la matriz lo pone solo en M2). Solidez: alta (en la matriz); en el zoom, a_san sin evidencia propia.
- **Se valida con:** `san-covid-19-2020-2022`.
- **Nota.** Valida solo la dirección y el orden de magnitud del déficit (2,46 → 7,79 % del PIB en 2019-2020), con el gasto de emergencia y la cláusula de escape; el PIB no valida, porque la cota de a_san sale de 2020 (circularidad débil, como avisa la matriz).

### Choques migratorios

**Término.** Ninguno propio en el zoom. Camino por el que llega:

$$
N^L_{r,t_0},\ u_{r,t_0},\ \text{inf}_{t_0}\ \text{(de M2)},\qquad g_{LF}\ \text{(juego aparte)},\qquad \bar G^{rig}\ \text{(rigidez anclada)}
$$

- **Canal.** No tiene término propio. La migración llega por el estado inicial que deja M2 (fuerza laboral, desempleo e informalidad), por el crecimiento de la fuerza laboral del juego aparte y por la rigidez anclada (el gasto en migrantes, con techo recomendado de 0,5 % del PIB al año).
- **Por qué no tiene término propio.** En el zoom el salario de mercado no responde a la oferta (ω_r = √H_r): un choque de oferta iría entero a desempleo e informalidad de subsistencia, contra lo medido (salario −0,4 % y empleo de baja calificación −0,1 puntos por punto de migrantes; Peñaloza-Pacheco 2022). Mejor que lo cargue M2.
- **Clase.** Exógeno (el éxodo venezolano desde 2015).
- **Rezago.** No aplica.
- **Parámetros:**
  - Salario por hora por punto de oferta laboral migrante (lo que el zoom no puede reproducir): −0,004. Unidad: log por punto porcentual. Fuente: `penaloza-pacheco-2022-mercado-laboral`. Peldaño 2; rol: ancla (de M2).
- **Cruce de la matriz.** `migratorio.economia` y `migratorio.fiscal` (por M2). Solidez: alta en M2; en M9 no aplica.
- **Se valida con:** nada en el zoom (solo escenario).

### Choques económicos externos

**Término.**

$$
\ln P^s_t\ \text{(M9.1)},\qquad r^*_t\ \text{(M9.2)},\qquad c_V\,V_t\ \text{en } z_t\ \text{(M9.26)},\qquad T^{pet}_t\ \text{(M9.21)},\qquad i^{dom}_{nueva},\ i^{fx}_{nueva}\ \text{(M9.30)}
$$

- **Canal.** El precio del petróleo y los minerales mueve la minería (que deja de producir si el precio no cubre el costo: un escalón que no vale por debajo de P^s ≈ 0,8), las regalías, el tipo de cambio (−0,25 Δln P^s) y el riesgo (−0,8 (P^s − 1), lineal en el nivel); el enganche nuevo agrega la renta petrolera del fisco con un año de rezago y el FEPC en contra, solo con el Brent (ε̃⁻, ε̃⁺, ε̃^F y B^par en la tabla de parámetros). La tasa de EE. UU. mueve el riesgo (centrada en la del ancla), la deuda nueva y el costo de capital. El VIX es nuevo: explica más del spread que la tasa.
- **Clase.** Exógeno (precios, tasa de la Fed y VIX); el EMBIG y la nota son semiendógenos: salen del zoom.
- **Rezago.** Precio, el mismo trimestre; renta petrolera, 4 trimestres (los previos al ancla, observados); tasa, por la renovación (plazo medio de 24 trimestres, supuesto de Steven; la matriz da de 1 a 3 años para que la tasa llegue al servicio de la deuda).
- **Parámetros:**
  - AR(1) anual del log del precio real del petróleo (M1): 0,74 / 0,84 / 0,95 (bajo / central / alto). Unidad: coeficiente (en nominal, 0,87; con n = 55 no se descarta raíz unitaria, T07). Fuente: M1, cálculo sobre `f16-bm-pink-sheet-commodities-1960-2026`, 1970-2025 (e.e. 0,053). Peldaño 1; rol: estimado (de M1).
  - Sorpresa anual del log del precio real del petróleo (M1): 0,24 / 0,28 / 0,34 (bajo / central / alto). Unidad: log por año (el central es el residuo de 1971-2025; los extremos, desviaciones del cambio en subperiodos). Fuente: M1, cálculo sobre `f16-bm-pink-sheet-commodities-1960-2026`. Peldaño 1; rol: estimado (de M1).
  - AR(1) trimestral del Tesoro a 5 años, 1990-2026: 0,963. Unidad: coeficiente (σ = 0,42 pp por trimestre; H7 §4.6). Fuente: `h7-fred-gs5-gs10-rendimiento-tesoro-mensual`. Peldaño 1; rol: estimado (de M1).
  - EMBIG por punto de VIX, cambios trimestrales con el Tesoro a 5 años como control, 1998-2014: 8,32. Unidad: pb por punto (e.e. 1,20; R² 0,62; n = 53; con el de 10 años, 8,94); en 2015-2026, 4,98 (e.e. 1,09), reservado para validar. Fuente: cálculo de este documento con `h7-bcrp-embig-colombia-diario-pd04715xd`, `h7-bcrp-tesoro-ee-uu-diario-5-10-30` y `h7-fred-vixcls-indice-volatilidad-cboe` (asociación, no efecto). Peldaño 1; rol: calibración.
  - Alza del EMBIG en los picos del VIX: 285 / 290 / 325 (1998T3 / 2002T3 / 2008T4). Unidad: pb (promedio trimestral frente a los dos trimestres previos, con +8, +14 y +36 puntos de VIX). Fuente: cálculo de este documento con `h7-bcrp-embig-colombia-diario-pd04715xd` y `h7-fred-vixcls-indice-volatilidad-cboe`. Peldaño 1; rol: calibración.
- **Cruce de la matriz.** `economico_externo.economia`; `economico_externo.fiscal`. Solidez: alta.
- **Se valida con:** `eco-inflacion-tasas-globales-2022-2023`, `eco-combustibles-fepc-2021-2022`, `eco-apreciacion-peso-2025`.
- **Nota.** `eco-crisis-financiera-global-2008-2009` es anterior al primer ancla (2010) y se queda en M2. `eco-caida-petroleo-2014-2016` y la bonanza de 2010-2014 caen en la ventana con que se estimó ε (2002-2018): son anclaje del canal petrolero, no validación; el re-anclaje de 2015-2024 los usa para probar el zoom entero. `eco-petroleo-ormuz-2026` comparte fuente con ε^F: es chequeo de coherencia.

### Pruebas de estrés estándar

Las diferencias pareadas se miden bajo un juego fijo de choques. Estos son los estándar: el tamaño sale de un episodio observado, se aplican con fecha elegida (CHOQUES-MOTOR §4.3) y se reportan con y sin el choque. M1 genera la senda; M10 elige la fecha y pide la prueba.

| Prueba | Tamaño y forma | Duración | Fuente del tamaño | Dueño |
|---|---|---|---|---|
| Caída del petróleo | Brent de 98,9 a 52,4 y 44,0 dólares (−47 % en un año y −55 % en dos), en modo series | 8 trimestres; luego la serie observada o el proceso de M1 | `eco-caida-petroleo-2014-2016`; Pink Sheet (`f16-bm-pink-sheet-commodities-1960-2026`) | M1 (senda); M10 (fecha) |
| Alza de la tasa de EE. UU. | Tesoro a 5 años +3,54 puntos (de 1,23 % en dic-2021 a 4,77 % en oct-2023) | 7 trimestres de subida; luego la persistencia del proceso | `eco-inflacion-tasas-globales-2022-2023`; GS5 de FRED (`h7-fred-gs5-gs10-rendimiento-tesoro-mensual`, cálculo de este documento) | M1; M10 |
| Aversión global al riesgo | VIX +36 puntos en el trimestre (2008T4: de 22,9 a 58,6 en promedio trimestral); variante moderada, +12 a +16 (2020T1-T2) | 1 a 2 trimestres, con regreso a la media | `h7-fred-vixcls-indice-volatilidad-cboe` (cálculo de este documento) | M1; M10 |
| Retiro del puente | β̄ = 0, como desde el 1-oct-2025 | toda la corrida | `fmi-acuerdos-colombia` | M1 (B^max); M10 |
| Paro nacional | h^paro = 0,0097 en un trimestre (cuesta unos 0,46 % del PIB, el central de 2021), que luego decae con la regla de Steven | 1 trimestre más el decaimiento | `lafm-fedesarrollo-costo-paro-2021`; medición de este documento | M1 (evento); M10 |
| Pandemia | rigor de 87 en dos trimestres y de 66 en el siguiente (perfil de 2020), con y sin recesión mundial (VIX y petróleo de 2020) | 3 trimestres | `oxcgrt-covid-politicas`; CHOQUES-MOTOR §4.3 | M1; M10 |

**Notas a la reacción.**

- **Petróleo, 2014-2016 (exploración del 5-dic).** Con la deuda y el balance primario del GNC de 2014 y el Brent observado (de 98,9 a 52,4 y 44,0 dólares), el zoom quiebra en 91,5 % de las semillas a 40 trimestres; con solo la tasa observada, en 0,3 %; con solo el Brent, en 97,8 %, y quitando el término del commodity en el riesgo, en 98,5 %. En la mediana de las semillas, todas las minas dejan de producir en algún trimestre: el daño viene del escalón de la minería del zoom, que no es válido por debajo de P^s ≈ 0,8 (M9.9), no de la percepción de riesgo.
- **La pérdida de 2,2 a 2,6 % del PIB** en ingresos petroleros que trae la ficha del plan 2014 sale de la misma elasticidad del MFMP que fija ε⁻: no sirve para validar el canal (sería eco); el FMI da ≈ 3 %. Tampoco el déficit de 2015-2017 es una prueba independiente del canal petrolero, porque ε se estimó con 2002-2018: valida el zoom entero en el re-anclaje, no la elasticidad.
- **Ormuz, 2026.** El evento `eco-petroleo-ormuz-2026` dice que con Brent de 100 dólares los ingresos petroleros suben 4,8 billones (0,24 % del PIB) y el FEPC cuesta unos 13,5 (0,7 %): el signo neto de un alza es negativo para el fisco. No cuadra con ε̃⁺ de 2002-2018: el alza de 69,1 a 100 dólares daría +0,88 % del PIB de ingresos, unas 3,5 veces más (el evento no dice desde qué precio mide el +4,8). Por eso, en el ancla de 2026 ε̃⁺ va como intervalo sin evidencia. Comparte fuente con ε^F: es chequeo de coherencia, no prueba.
- **Paros.** El paro forzado usa el canal de M9.19, pero con su propio tamaño h^paro, calibrado con el costo de los paros de 2013 y 2021: el h de Steven (0,04 a 0,08) cuesta de 2,7 a unos 7 % del PIB del primer año, de 5 a 28 veces lo observado. En el trimestre del paro forzado se sigue consumiendo el sorteo del paro propio, para no mover las demás fuentes de azar.
- **El estallido** que responde Q6 y Q7 sale de M5 (protesta), no de la regla de aprobación y pobreza del zoom (L6).

## Parámetros

«Neutro» es el valor que deja la huella idéntica: en los enganches nuevos, el que apaga el mecanismo; en los parámetros de Steven, su valor de `config.js`; «—» en el neutro quiere decir que no aplica porque otro valor ya apaga el mecanismo. Bajo, central y alto son el rango que se recorre. Donde no hay estudio, el rango es un intervalo marcado «sin evidencia» (regla 5 de la arquitectura): ±50 % para los supuestos de Steven, sin llegar a 0, que apagaría el canal, y ±30 % para las elasticidades petroleras; un «—» en bajo, central o alto quiere decir que esa cifra la entrega otro motor por ancla o que se despeja. Cada fuente tiene un solo rol (regla 6). En seis filas el neutro de Steven queda fuera del rango (σ_P, ρ_r*, σ_r*, μ_r, s̄ y g_LF): pasar del neutro al rango es un cambio de estructura, no una sensibilidad, así que Morris se corre alrededor del central y el neutro se reporta aparte.

| Símbolo | Qué es | Neutro | Bajo | Central | Alto | Unidad | Fuente | Peldaño | Rol |
|---|---|---|---|---|---|---|---|---|---|
| $\chi_{\text{infra}}$ | Ejecución de la infraestructura: obligado sobre apropiado del sector transporte (ejecución en caja de M3) | 1 | 0,42 | 0,83 | 0,92 | razón | M3, «Correspondencia con el zoom» (PTE, hojas C8A y C8B; T03, P3.a): 0,51 a 0,92 en 2000-2018, ≈ 0,83 en 2010-2018 y 0,42-0,43 en 2024-2025; con ancla, el del año. Lo no ejecutado no se paga después (no hay rezago presupuestal en el zoom): con 0,56 en todas las partidas el default pasa de 40 % a 0 % (verificador), por eso la ejecución va por partida | 1 | entrada (de M3) |
| $\chi_{\text{educ}}$ | Ejecución de educación (ídem) | 1 | 0,94 | — | 1 | razón | M3, ídem: 0,94 a 1,00; con ancla, el del año | 1 | entrada (de M3) |
| $\chi_{\text{salud}}$ | Ejecución de salud y protección social (ídem) | 1 | 0,93 | — | 0,99 | razón | M3, ídem: 0,93 a 0,99 en 2019-2025; con ancla, el del año | 1 | entrada (de M3) |
| $\chi_{\text{pol}}$ | Ejecución de defensa y policía (ídem) | 1 | 0,88 | — | 0,99 | razón | M3, ídem: 0,88 a 0,99; con ancla, el del año | 1 | entrada (de M3) |
| $\chi_{\text{transf}}$ | Ejecución de inclusión social, para las transferencias (ídem) | 1 | 0,72 | — | 0,96 | razón | M3, ídem: 0,72 a 0,96; con ancla, el del año | 1 | entrada (de M3) |
| $\chi_{\text{bomb}}$ | Ejecución de bomberos y gestión del riesgo (la media de la inversión) | 1 | — | 0,77 | — | razón | M3, ídem; la fiscalización y la competencia van con 1, como hoy la austeridad | 1 | entrada (de M3) |
| $f_k$ | Fuga: lo pagado que no se vuelve bien público (de M3); baja el bien público, no el gasto | 0 | 0,02 | 0,06 | 0,14 | fracción | T03, sección P11: rango previo, «no calibrar» (anclas en hallazgos fiscales, SECOP II y BID 2018) | 5 | rango de sensibilidad |
| $c^{\text{M6}}_r$ | Costo de incumplir que no es la multa: moral y detección por tecnología (de M6) | 0 | −0,039 | 0 | 0,039 | costo por unidad de informalidad (fracción del costo unitario) | sin evidencia mientras M6 no la entregue: el ancho es el corrimiento de σ_i que produce la reforma de 1993 en manufactura, el sector del estudio: 0,45 × (0,105 a 0,125) / 1,44 = 0,033 a 0,039 (`kugler-kugler-2009-payroll-taxes`; T05, Tabla 1, p. 27); se usa el alto | 5 | entrada (de M6), marcada sin evidencia |
| $\rho_s$ | Conformidad con la informalidad de los pares (norma social) | 0 | 0,247 | 0,371 | 0,392 | puntos de informalidad propia por punto de los pares | el ρ_rec de M6: Cárdenas y Ostrom (2004), «What Do People Bring into the Game», CAPRi WP 32, Tabla 1, pp. 26-27 (T09 [18]); mismo valor, peldaño y rol que en M6, con un solo registro en procedencia. M6 da el nivel en el ancla y M9 solo la desviación en los 40 trimestres. Su equivalencia con la informalidad es un supuesto (T09): se publica también la variante sin pares (ρ_s = 0). Estable solo con ρ_s < 1 (verificador: a 40 trimestres la informalidad media pasa de 0,581 con ρ_s = 0 a 0,641 con 0,784 y 0,719 con 1) Desde el 8-dic multiplica $D^{\text{nor}}$ (M9.39 y M9.40), no $\bar e_{r,t-1}-\bar e_{r,0}$; con $1/\alpha^{\text{nor}}$, $\lambda^{\text{nor}}$ y $\delta^{\text{nor}}$ en neutro es lo mismo. Sigue siendo un solo registro con el ρ_rec de M6: si M6 lo lee como respuesta de un solo vecindario (multiplicador social), M9 toma el mismo valor efectivo y vuelve a comprobar ρ_s < 1 | 3 | ancla (de M6) |
| $c_X$ | Peso de la extorsión de M4 en el costo | 0 | — | 1 | — | adimensional | X_r llega de M4 ya en costo por unidad (M4.29): con M4 conectado el peso es 1 y la incertidumbre es la del coeficiente χ de M4 (0 a 0,015 por unidad de aumento del dominio o la disputa, sin evidencia; el tope es el costo del robo de Steven, crime.theft) | 5 | conversión de unidades (la incertidumbre es de M4) |
| $\varphi$ | Cierre de crecimiento | 0 | 0 | 0 | 0,5 | adimensional | Anexo A de la arquitectura: con φ = 1 el cierre explota; con regla fiscal, 13 de 20 defaults y 0,37 % de crecimiento al año. El lazo es estable solo si φ·∂Δln Ā/∂g_M < 1, sin medir: 0,5 es tope de exploración, sin fuente | 5 | ninguno: solo exploración (0 en las respuestas) |
| $g_M$ | Crecimiento trimestral del tamaño de mercado | 0,0065 | 0,005 | 0,0065 | 0,0075 | por trimestre | `config.js`; en el juego aparte, con g_A, contra la senda de M2 leída con el observador de PIB constante (exploración del 5-dic: 0,0075 deja el desempleo en 10,9 % a 40 trimestres y el PIB constante en 2,65 % al año). En Steven hace dos oficios (mercado y tendencia del ingreso, M9.16); en el juego aparte la tendencia es ĝ^T de M2 | 4 | libre (juego aparte) |
| $g_A$ | Escala de la deriva de productividad (frontierGrowth, growthHc y growthInfra) | 1 | 1 | — | 2,5 | múltiplo de los valores de `config.js` (0,001; 0,004; 0,002 por trimestre) | con los valores de Steven, ln A de las empresas vivas sube 0,77 % al año (verificador). Para que el PIB constante crezca como en M2 (2,7 a 3 % al año) con la fuerza laboral de los datos (1,2 %) y sin tendencia en el desempleo, la deriva tendría que ser de 1,5 a 1,8 % al año (g_Y ≈ g_LF + g_A); con los pares (g_M, g_LF) que se exploraron ninguno da las dos cosas (verificador). Previo de búsqueda, sin evidencia: de los valores de Steven a 2,5 veces, porque haría falta duplicar la deriva medida; la relación entre la escala y la deriva no es lineal (hay selección) | 4 | libre (juego aparte), solo con el sí de Steven |
| $g_{LF}$ | Crecimiento trimestral de la fuerza laboral | 0,0065 | 0,0022 | 0,003 | 0,0046 | por trimestre | proxy con la población: crecimiento anual de 0,87 % (2015) a 1,86 % (2018) y media de 1,20 % en 2011-2024 (`wdi-colombia-api`, SP.POP.TOTL en datos/wdi_wgi.json); la fuerza de trabajo de la GEIH (`dane-geih-microdatos`) queda por calcular. El neutro (0,0065, igual a g_M) es el de Steven: hace crecer la fuerza laboral 2,6 % al año, el doble de la población | 2 | ancla (proxy) · el neutro de Steven queda fuera del rango |
| $\bar s$ | Tope del spread | 0,4 | 0,0928 | 0,1076 | 0,12 | fracción anual | EMBIG diario de 1998-2014, la ventana de calibración: percentil 99 de 928 pb y máximo de 1.076 pb (24-sep-2002); cálculo de este documento con `h7-bcrp-embig-colombia-diario-pd04715xd`. El alto (1.200 pb) es de exploración, sin fuente. s̄ cambia el significado del colchón c y c⁻: se reportan juntos | 1 | ancla (1998-2014) · el neutro de Steven queda fuera del rango |
| $z^{anc}$ | Corrección del arranque del riesgo (por ancla) | 0 | — | — | — | logit | se despeja por ancla para que el spread del primer trimestre sea el EMBIG del ancla (172, 196 y 198 pb); decae con 0,95 por trimestre (el decaimiento de la reputación de Steven). Sin ella, el zoom arranca en 70, 76 y 301 pb (verificador) | 1 | ancla (despeje por año ancla) |
| $c_0$ | Intercepto del riesgo común | −4,3 | −5 | −4,3 | −3,5 | logit | `src/debt.js` (supuesto de Steven). Objetivo de 1998-2014 por régimen: 162 pb con grado de inversión (22-jun-2011 a 31-dic-2014) y 392 sin él (17-mar-2000 a 15-mar-2011); en 1998-1999, con grado de inversión, 528 pb (crisis): la nota sola explica poco (cálculo de este documento con la serie diaria). Previo de búsqueda: de −5,0 a −3,5, el tramo en que la réplica del verificador da de 79 a 424 pb | 4 | libre (juego aparte) |
| $c_r$ | Peso de la tasa de EE. UU. en el riesgo común | 10 | −10 | 0 | 10 | logit por unidad de tasa | sin evidencia de signo: en 1998-2014 el EMBIG trimestral baja 16 pb por punto del Tesoro a 5 años con el VIX como control (e.e. 24; n = 53; con el de 10 años, −30, e.e. 28; cálculo de este documento con las series de H7). Con la pendiente local del zoom cerca del arranque (unos 171 pb por logit) eso es c_r ≈ −9 ± 14, que no rechaza ni −10 ni 10 | 4 | libre (juego aparte) |
| $c_V$ | Peso de la aversión global (VIX) en el riesgo común | 0 | 0,016 | — | 0,105 | logit por punto de VIX | sin evidencia del coeficiente: el patrón es la pendiente de 1998-2014, 8,3 pb por punto de VIX (e.e. 1,2; Tesoro a 5 años como control; cálculo de este documento), que dividida por la pendiente local del zoom (de 79 a 513 pb por logit entre z = −5,0 y −3,5; réplica del verificador) da de 0,016 a 0,105. Se calibra con el bloque de deuda forzado, no con una pendiente | 4 | libre (juego aparte) |
| $c_b$ | Peso de la deuda en el riesgo común | 3,5 | 1,75 | 3,5 | 5,25 | logit por unidad de deuda/PIB | `src/debt.js` (supuesto de Steven); sin estudio colombiano: ±50 % sin evidencia; fijo en el juego aparte | 5 | supuesto |
| $c_d$ | Peso del déficit en el riesgo común | 12 | 6 | 12 | 18 | logit por unidad de déficit/PIB | `src/debt.js` (supuesto de Steven); sin estudio colombiano: ±50 % sin evidencia; fijo en el juego aparte | 5 | supuesto |
| $c_v$ | Peso de la volatilidad de las reglas en el riesgo común | 6 | 3 | 6 | 9 | logit por unidad de σ^pol | `src/debt.js` (supuesto de Steven); sin evidencia (±50 %): el EMBIG de 2011-2021 promedió 202 pb con grado de inversión aunque hubo leyes tributarias en 2012, 2014, 2016, 2018 y 2019 | 5 | por recalibrar |
| $c_P$ | Peso del precio de commodities en el riesgo común | 0,8 | 0,4 | 0,8 | 1,2 | logit por unidad del índice | `commonZ` en src/debt.js (supuesto de Steven); sin evidencia, ±50 %. Lineal en el nivel de P^s: sin tope si el precio sube; por eso P^s se trunca en escenario | 5 | supuesto |
| $c_a$ | Peso de la aprobación baja en el riesgo común (con a0 = 0,4) | 3 | 1,5 | 3 | 4,5 | logit por unidad de aprobación bajo 0,4 | `commonZ` en src/debt.js (supuesto de Steven); sin evidencia, ±50 %. Es el canal por el que los paros y las ideas llegan al riesgo | 5 | supuesto |
| $c_\pi$ | Peso de la inflación anual sobre 6 % en el riesgo común | 8 | 4 | 8 | 12 | logit por unidad de inflación | `commonZ` en src/debt.js (supuesto de Steven); sin evidencia, ±50 % | 5 | supuesto |
| $\mu_r$ | Media de la tasa mundial (r*_0) | 0,04 | 0,0281 | 0,0377 | — | fracción anual | media del Tesoro a 5 años: 3,77 % en 1990-2026 y 2,81 % en 2000-2026 (H7 §4.6, `h7-fred-gs5-gs10-rendimiento-tesoro-mensual`); con ρ cercano a 1 las medias se estiman mal y valen como descripción. El riesgo se centra en la tasa del ancla (M9.26), así que cambiar μ_r no mueve su nivel | 1 | entrada (de M1, dueño del proceso) · el neutro de Steven queda fuera del rango |
| $\rho_P$ | Persistencia trimestral del log del índice de precios | 0,93 | 0,893 | 0,937 | 0,981 | coeficiente | versión trimestral del AR(1) anual del precio real del petróleo de M1 (0,74 / 0,84 / 0,95), ajustando los momentos de los promedios anuales y no con ρ^(1/4) (cálculo de este documento; con el objetivo nominal de T07 da 0,916 / 0,950 / 0,981, como halló el verificador). Se recorre por pares con σ_P, no en caja. Si P^s es la mezcla de M1.30, el proceso lo da M1 por producto | 1 | entrada (de M1, dueño del proceso) |
| $\sigma_P$ | Desviación del choque trimestral del log del índice de precios | 0,06 | 0,172 | 0,187 | 0,211 | log por trimestre | ídem con la sorpresa anual de M1 (0,24 / 0,28 / 0,34). Desviación estacionaria del log trimestral: 0,38 / 0,54 / 1,10, frente a 0,16 de Steven; en el cambio anual de los promedios, la de Steven es 0,093 y la del central, 0,29. Con n = 55 no se descarta raíz unitaria (T07): la deriva se mide también con φ = 1 | 1 | entrada (de M1, dueño del proceso) · el neutro de Steven queda fuera del rango |
| $\rho_{r^*}$ | Persistencia trimestral de la tasa mundial | 0,92 | 0,94 | 0,963 | 0,966 | coeficiente | Tesoro a 5 años: 0,940 (2000-2026) y 0,963 (1990-2026); a 10 años, 0,966 (H7 §4.6, `h7-fred-gs5-gs10-rendimiento-tesoro-mensual`) | 1 | entrada (de M1, dueño del proceso) · el neutro de Steven queda fuera del rango |
| $\sigma_{r^*}$ | Desviación del choque trimestral de la tasa mundial | 0,0025 | 0,0036 | 0,0042 | 0,0044 | fracción por trimestre | Tesoro a 10 años, 1990-2026: 0,36 pp; a 5 años: 0,42 (`h7-fred-gs5-gs10-rendimiento-tesoro-mensual`); fondos federales, 1990-2026: 0,44 (`h7-fred-fedfunds-dff-tasa-efectiva-fondos-federales`; en 1970-2026, 0,90, fuera del rango porque el zoom usa el Tesoro a 5 años desde 1990); H7 §4.6 | 1 | entrada (de M1, dueño del proceso) · el neutro de Steven queda fuera del rango |
| $\theta$ | Curvatura del costo de evadir | 0,35 | 0,35 | 0,35 | 1,4 | fracción del costo | no identificado. El objetivo de Kugler y Kugler es −0,27 % de empleo formal por punto de aportes con la lectura A de T05 (semielasticidad) o unos −0,5 % con la lectura B (elasticidad, con τ ≈ 0,5); T05 dejó pendiente cuál es (`kugler-kugler-2009-payroll-taxes`, Tabla 3: −0,16 a −0,50). El zoom da −4,9 % con θ = 0,35 y −2,7 % con 1,4 (exponente ≈ 0,43: haría falta θ de unos 300), así que θ queda en el valor de Steven y el desajuste es error de estructura (importaciones). 1,4 es de exploración, sin fuente | 5 | supuesto (no identificado) |
| $\psi_{dom}$ | Prima de la deuda nueva en pesos | 0,01 | — | — | — | fracción anual | prima bruta por ancla (TES a 5 años − Tesoro a 5 años − EMBIG): 3,67 pp (dic-2010), 2,71 (dic-2014) y 6,67 (nov-2026, con el EMBIG del 3-sep; 6,58 con el mensual de sep-2026, 207 pb); H7 §4.2 y §4.7, `h7-suameca-tes-cero-cupon-2003-2026`. ψ_dom = prima bruta − (π^e − π*)^+ de M2 en cada ancla, ±1 punto sin evidencia; sin cifra hasta descontarla | 1 | ancla (una por año ancla, después del descuento) |
| $\tilde\varepsilon^{-}$ | Renta petrolera del GNC por dólar de caída del Brent | 0 | 0,000326 | 0,000466 | 0,000606 | fracción del PIB anual por dólar (0,0466 % del PIB) | 0,429 billones de pesos de 2017 por dólar (MFMP 2019, recuadro 2.A, vía la ficha del plan 2014, fuente [6]) sobre el PIB nominal de 2017 (920,5 billones, `pib_corriente_dane_base2015` en datos/colombia_historico.json); ±30 % sin evidencia (el FMI da ≈ 3 % del PIB de pérdida, frente a 2,2-2,6 % con esta elasticidad). Promedio de 2002-2018, asimétrico y no lineal (el MFMP advierte que no es lineal ni constante): usarlo para caídas de 47 a 55 dólares es extrapolación. Suma impuestos y dividendos (212 + 217, sin rotular en la ficha) | 4 | ancla (anclas de 2010 y 2014) |
| $\tilde\varepsilon^{+}$ | Renta petrolera del GNC por dólar de alza del Brent | 0 | 0,000199 | 0,000284 | 0,000369 | fracción del PIB anual por dólar (0,0284 % del PIB) | 0,261 billones de pesos de 2017 por dólar (145 + 116, misma fuente) sobre 920,5 billones; ±30 % sin evidencia. En el ancla de 2026, sin evidencia entre 0,00008 (lo que implica el evento de Ormuz: +4,8 billones con el Brent de 69,1 a 100, sobre 1.940 billones, si esa es la base) y 0,000284 | 4 | ancla |
| $\tilde\varepsilon^{F}$ | Déficit del FEPC por dólar del Brent sobre la paridad | 0 | 0,000151 | 0,000216 | 0,000281 | fracción del PIB anual por dólar (0,0216 % del PIB) | 0,42 billones por dólar (CARF 2026 vía la ficha del plan 2022, `ficha-plan-2022:4` en datos/matriz_choques.json) sobre unos 1.940 billones de PIB de 2026 (ficha del plan 2026: 44,65 / 0,023); ±30 % sin evidencia. Solo en el ancla de 2026: en 2010 y 2014 no hay cifra y el término vale 0 | 1 | ancla (solo 2026) |
| $B^{par}$ | Paridad local del precio de los combustibles | — | — | 68 | — | dólares por barril | supuesto: 100 − 13,5/0,42 ≈ 68 (evento `eco-petroleo-ormuz-2026`: déficit del FEPC de 13,5 billones con Brent de 100); por derivar con el CARF | 5 | supuesto (solo 2026) |
| $b^*$ | Ancla de deuda de la regla fiscal | — | — | 0,55 | — | fracción del PIB (deuda neta) | Ley 2155 de 2021 vía MFMP 2025 (T03, fuente [31], secundaria); texto en `f02-marco-regla-fiscal-y-comite-autonomo`. El zoom lleva deuda bruta: la regla usa b* + (bruta − neta) del año ancla, con las dos de M2 (T03: las definiciones difieren hasta 10 puntos) | 1 | entrada (regla de M1) |
| $b^{\text{lím}}$ | Límite de deuda de la regla fiscal | — | — | 0,71 | — | fracción del PIB (deuda neta) | ficha del plan 2026; es un tope legal, no un rango de b* | 1 | entrada (regla de M1) |
| $pb_0$ | Meta de balance primario con la deuda en el ancla | — | — | — | — | fracción del PIB | el balance primario del año ancla, que da M2 (con la regla legal, la meta que fija la ley para ese año) | 1 | entrada (de M2) |
| $\rho_B$ | Reacción del balance primario a la deuda (Bohn) | — | −0,052 | 0,009 | 0,07 | puntos de balance por punto de deuda | de M2: MCO de 1971-2005, antes de la regla (e.e. 0,030; no se distingue de cero). Con el central la regla no estabiliza la deuda del zoom: el umbral (i − γ)/(1 + γ) es 0,017 en la corrida neutra y pasa de 0,05 con tasas como las de los TES de 2026. Desde 2012 manda la regla legal de M2, que M9.23 aproxima de forma lineal | 1 | estimado (de M2) |
| $v$ | Velocidad del recorte por la regla | 0 | 0 | — | 1 | fracción de la brecha que se cierra por trimestre | sin evidencia: (0; 1]; 0 apaga la regla. La exploración usó 0,25 solo como ilustración | 5 | supuesto |
| $\bar c$ | Tope del recorte por la regla | 0 | 0 | — | 0,4 | fracción del gasto discrecional | sin evidencia: (0; 0,4], porque el recorte total ya tiene tope de 0,4; 0 también apaga. Con 0,15 el ajuste posible es de unos 2,9 % del PIB (0,15 × 0,19) | 5 | supuesto |
| $\bar\beta$ | Tope del puente del multilateral | 0,04 | 0 | — | 0,0637 | fracción del PIB anual (por dos trimestres) | `config.js`; con serie, (acceso a la LCF + préstamos de política del BM y el BID) sobre el PIB en dólares del ancla: unos 6,4 % en 2020 y 1,7 % en 2024 (con TRM supuesta de 3.700), 0 desde el 1-oct-2025 (ancla de 2026); en 2010 y 2014, sin dato en el catálogo, se recorre ese intervalo | 1 | entrada (de M1) |
| $a_{san}$ | Sobrecosto por unidad de rigor del aislamiento (R/100) | 0 | 0 | — | 0,12 | fracción del costo | sin evidencia propia: el alto reproduce en el zoom la cota de F20 (σ ≈ 0,09 sostenido da −9,6 % = −0,11 × 87,2; verificador), y esa cota mezcla el choque mundial: se recorre entre 0 y la cota, no se ajusta a 2020 | 5 | supuesto (derivado del zoom) |
| $h^{paro}$ | Sobrecosto inicial de un paro nacional forzado (luego decae con la regla de Steven) | 0 | 0,0072 | 0,0097 | 0,0101 | fracción del costo | medido en la copia del motor del verificador (400 semillas pareadas, un trimestre de paro que luego decae 0,75 por trimestre): h = 0,007 cuesta 0,24 % del PIB del primer año; 0,0085, 0,31 %; 0,012, 0,74 %; 0,04, 2,7 % (e.e. de unos 0,06 puntos; cálculo de este documento). Los tres valores dan el costo de 2013 (0,25 %), el central de 2021 (0,46 %) y el alto de 2021 (0,51 %); con más de 10 billones (≈ 0,84 %), 0,0135 | 4 | ancla (objetivo: costo de un episodio) |
| $0{,}7\ (s)$ | Traslado del spread soberano al costo de capital de las empresas | 0,7 | 0,35 | 0,7 | 1,05 | fracción | `config.js` (cap.spreadPass); sin fuente: falta un spread corporativo colombiano abierto (H7); ±50 % sin evidencia | 5 | por recalibrar |
| $0{,}4\ (\sigma^{pol})$ | Traslado de la volatilidad de las reglas al costo de capital | 0,4 | 0,2 | 0,4 | 0,6 | fracción | `config.js` (cap.policyVol); sin evidencia, ±50 %, por la misma razón que c_v | 5 | por recalibrar |
| $0{,}25\ (\Delta\bar w^2)$ | Peso del salario mínimo en la volatilidad de las reglas (M9.6) | 0,25 | 0,125 | 0,25 | 0,375 | adimensional | `policyVolatility` en src/model.js (supuesto de Steven); sin evidencia, ±50 % | 5 | supuesto |
| $s$ | Fracción de quienes no consiguen empleo que se rebusca (M9.15) | 0,5 | 0,25 | 0,5 | 0,75 | fracción | `config.js` (subsistence); con ancla de informalidad se despeja por bisección; sin ancla, ±50 % sin evidencia | 5 | supuesto (con ancla, despeje) |
| $0{,}25\ (\Delta\ln P^s)$ | Traslado del precio de commodities al tipo de cambio (M9.33) | 0,25 | 0,125 | 0,25 | 0,375 | elasticidad | `updateMacro` en src/model.js (supuesto de Steven); sin evidencia, ±50 % | 5 | supuesto |
| $0{,}6\ (\Delta s)$ | Traslado del spread al tipo de cambio (M9.33) | 0,6 | 0,3 | 0,6 | 0,9 | devaluación por unidad de spread | `updateMacro` en src/model.js (supuesto de Steven); sin evidencia, ±50 % | 5 | supuesto |
| $\chi^{def}$ | Devaluación al entrar en default (M9.33) | 0,2 | 0,1 | 0,2 | 0,3 | log | `declareDefault` en src/debt.js (supuesto de Steven); sin evidencia, ±50 % | 5 | supuesto |
| $s^K$ | Spread del costo de capital y de la llegada de prestamistas en default u holdouts | 0,15 | 0,075 | 0,15 | 0,225 | fracción anual | `prepare` en src/model.js y `lenderDynamics` en src/debt.js (supuesto de Steven); sin evidencia, ±50 %; alternativa: ligarlo a s̄ o validarlo con el EMBIG de 1998-2002 | 5 | supuesto |
| $s^e$ | Spread del tipo de cambio en default u holdouts | 0,25 | 0,125 | 0,25 | 0,375 | fracción anual | `updateMacro` en src/model.js (supuesto de Steven); sin evidencia, ±50 %. Al entrar en default mete de 8 a 10 puntos de devaluación sea cual sea s̄ | 5 | supuesto |
| $s^{hold}$ | Piso del spread con holdouts y tras reestructurar | 0,06 | 0,03 | 0,06 | 0,09 | fracción anual | `quote` y `restructure` en src/debt.js (supuesto de Steven); sin evidencia, ±50 % | 5 | supuesto |
| $\omega$ | Fracción en dólares de la deuda de mercado nueva | 0,35 | — | 0,35 | — | fracción | `config.js` (fxShare); con ancla, la composición de la deuda del GNC que da M2 | 1 | entrada (de M2) |
| $m$ | Plazo medio de la deuda de mercado | 24 | 12 | 24 | 36 | trimestres | `config.js` (maturityQ), supuesto de Steven sin fuente: la vida media del portafolio del GNC está por buscar (MHCP); ±50 % sin evidencia | 5 | supuesto |
| $\bar G^{rig}$ | Gasto rígido (pensiones, nómina y otros) | 0,023 | — | — | — | fracción del PIB | `config.js` (inflexibleSpending); con ancla, la rigidez de M2 (su dueño; M3 la lee), reconstruida con `h1-carf-analisis-pgn-2027` | 1 | entrada (de M2) |
| $g^{emerg}_t$ | Gasto de emergencia con fecha (pandemia) | 0 | — | — | — | fracción del PIB por trimestre | senda de M2 en el re-anclaje (Ingreso Solidario: 5,6 billones a abril de 2021, `ipa-ingreso-solidario-2022`); en escenario, la de la prueba de estrés | 1 | entrada (de M2) |
| $\bar V_{crisis}$ | Exceso del VIX en un año de crisis global (escenario) | 0 | 6,18 | 9,76 | 13,27 | puntos de VIX | VIX medio del año menos su media de 1990-2026 (19,43) en los años de crisis global de M1 con VIX: 1998 (6,2), 2008 (13,3) y 2020 (9,8); cálculo de este documento con `h7-fred-vixcls-indice-volatilidad-cboe` | 1 | entrada (escenario) |
| $\mathcal M_j(\text{nota})$ | Mandatos de los prestamistas por nota | — | — | — | — | fracción del tope | tabla de Steven (`LENDER_TYPES`; Complementos): perder el grado de inversión cambia poco el techo del mercado y el salto está en BB− → B | 5 | supuesto |
| $\alpha^{\text{nor}}$ | Exponente de la distancia en los pares de la norma de informalidad (F1, M9.39) | ∞ (1/α^nor = 0: solo la misma región) | 1 | — | 6 | adimensional (d_0 = 1 salto entre regiones) | Sin evidencia: no hay α medido en Colombia y este documento no cita uno de otro país (con el estudio verificado sería peldaño 3, con el rango duplicado). Rango de exploración: con α = 1 el 61 % de la influencia viene de fuera de la propia región (de 44 % en Andina a 92 % en Orinoquía y Amazonía) y con α = 6, el 5 % (cálculo propio con el empleo de la copia; tabla de M9.39). Se estimará con microdatos regionales de informalidad (GEIH por área y rama) cuando lleguen. Prueba de rechazo: si la versión con α finito no le gana a la de hoy fuera de muestra, queda solo como sensibilidad | 5 | rango de sensibilidad |
| $\lambda^{\text{nor}}$ | Costo de distancia por cambiar de sector entre pares (F1, M9.39) | 0 | 0 | — | 2 | saltos entre regiones | Sin evidencia: 0 es que el sector no importa; 2 es que cambiar de sector cuesta dos saltos entre regiones, un tope de exploración sin fuente. Con λ = 1 y α = 6, el 9 % de la influencia viene de fuera de la celda región-sector. No hay estudio colombiano de pares por rama | 5 | rango de sensibilidad |
| $\delta^{\text{nor}}$ | Orden de la diferencia fraccional de la memoria de la norma, δ = H − 1/2; los pesos son los del Bass de orden 1 − δ de M10.F2 (M9.40) | 0 (H = 1/2) | 0 | — | 0,4 | adimensional (H^nor = δ^nor + 1/2) | Sin evidencia: no hay H medido en Colombia ni se cita uno de otro país. El dominio del Bass fraccional es [0, 1/2) y el tope de 0,4 (H = 0,9) es de exploración. Con δ = 0,2 el último trimestre pesa 0,81 y con 0,4 pesa 0,63 | 5 | rango de sensibilidad |
| $K^{\text{nor}}$ | Trimestres de memoria de la norma (F2, M9.40) | no aplica (con δ = 0 solo pesa el último trimestre) | 8 | 40 | 40 | trimestres | Decisión de análisis: 40 es toda la corrida; 8 (dos años) es la sensibilidad. El valor por defecto de M10 es de 20 años. Lo anterior al arranque vale el ancla, así que no hay historia que recortar | 5 | decisión de análisis |
| $d_0$ | Unidad de distancia de F1: se suma a la distancia antes de elevarla a −α (M9.39) | 1 | 1 | 1 | 1 | saltos entre regiones | Estructura de F1: fija la escala de la distancia y no se ajusta | 5 | estructura |
| $g_{rq}$ | Saltos entre las regiones r y q en el grafo de contigüidad de las 6 regiones (M9.39) | no aplica | 0 | — | 2 | saltos | Supuesto: contigüidad departamental agregada a las 6 regiones (matriz en M9.39); por verificar con el DANE. Con 1/α^nor = 0 no entra | 5 | supuesto |
| $\sigma_e$ | Dispersión del logaritmo del peso aleatorio del enlace de conducta e (A1, M9.41) | 0 | 0 | — | 0,5 | adimensional | Sin dato: para estos enlaces no hay dispersión del efecto entre episodios que calibre σ. Se aplica la regla «sin dato» de M0 y, mientras la integración la copia aquí, este intervalo de exploración (con σ = 0,5 el coeficiente de variación de ω_e es 0,53). Enlaces contables: 0 siempre. Prueba de rechazo: si la cobertura de las bandas fuera de muestra no mejora frente a σ = 0, σ vuelve a 0. Escala h_e: identidad con recorte al rango de la variable (M9.41) | 5 | exploración |
| $\phi^{\omega}_e$ | Persistencia anual del logaritmo del peso del enlace e (A1) | 0 | 0 | — | 0,9 | por año | Sin evidencia; solo importa si σ_e > 0. Medido en la copia: la autocorrelación del logaritmo de ω_e sale igual al φ puesto (0,500 y 0,899) | 5 | exploración |
| $\pi^{\omega}_e$ | Probabilidad de que el enlace e se corte un año y llegue v^0_e (A1) | 0 | 0 | — | 0,1 | por año | Sin evidencia. Con κ = 1/(1 − π) cuando el enlace pasa, la media de ω es 1 con cortes (medido: 0,998 con π = 0,1 y con 0,3); cuando pasa, pesa 1/(1 − π) veces | 5 | exploración |
| $\rho^{\omega}_c$ | Correlación del logaritmo del peso entre los enlaces que salen del mismo motor (A1) | 0 | 0 | — | 0,5 | adimensional | Sin evidencia. Medido en la copia: 0,299 con 0,3 y 0,500 con 0,5, también en el año del ancla | 5 | exploración |

## Entradas y salidas

M9 corre al final del paso anual (paso 11 de la sección 2.8 (10 antes de M11)), con lo que deja M2 en ese mismo año, y no le devuelve nada a M1-M8: el acople es de una sola vía. En la prueba de estrés, las palancas del zoom son las del ancla; la medida solo cambia el estado fiscal inicial que deja en M2.

**Entradas**

| Variable | Unidad | De qué motor viene | Cuándo |
|---|---|---|---|
| Deuda bruta y neta del GNC sobre el PIB al cierre del año ancla (la neta, para convertir la meta de la regla) | fracción del PIB | M2 | mismo año |
| Balance primario sobre el PIB (fija κ0 y pb_0) | fracción del PIB | M2 | mismo año |
| Tasa implícita y composición de la deuda (pesos, dólares, multilateral) | fracción anual; fracciones | M2 | mismo año |
| Desempleo nacional y por región (región con participaciones del censo) | fracción | M2 | mismo año |
| Informalidad (fija la fracción de subsistencia s), por la ruta directa | fracción de los ocupados | M6 (dueño; M2 no la reenvía) | mismo año |
| Pobreza, inflación esperada, tipo de cambio real y nominal, PIB nominal y real (para leer g_M y ĝ^T con el observador) | fracción; índice; pesos por dólar; billones de pesos | M2 | mismo año |
| Rigidez del gasto, Ḡ^rig, y gasto rígido por componente | fracción del PIB | M2 (dueño; M3 la lee) | mismo año |
| Senda del crecimiento del mercado ḡ_q, tendencia ĝ^T y crecimiento de la fuerza laboral g_LF | por trimestre | M2 | mismo año |
| Activación de la cláusula de escape y gasto de emergencia con fecha (M2 ya lo declara) | 0 o 1; fracción del PIB | M2 | mismo año |
| Ejecución por partida χ_k (e_k en la ficha de M3) | razón | M3 | mismo año |
| Fuga f_k (φ̄ en la ficha de M3; rango, no cifra) | fracción | M3 | mismo año |
| Seguridad S_r0 y extorsión X_r por región (33 departamentos a 6 regiones); M4 no entrega crimen: K_r0 = 1,3 − S_r0 | índice; costo por unidad de producto | M4 | mismo año |
| Costo de incumplir c^M6_r: el costo moral (M6 lo declara) más la detección por tecnología (sin productor: 0 mientras tanto) | unidades de costo del zoom | M6 | mismo año (con la legitimidad del año anterior) |
| Aprobación inicial y ecuación de aprobación si se pide (enganche 6) | fracción | M5 | mismo año |
| Índice de precios reales de commodities (M1.30) y Brent, Tesoro a 5 años i^5, régimen de crisis global, VIX (solo modo histórico) y financiamiento multilateral disponible B^max (neutro «ausente», no 0) | log; % anual; 0 o 1; puntos; millones de USD | M1 | mismo año; trimestre a trimestre en modo series; en escenario, sus procesos llevados a trimestre |
| Rigor sanitario R_t, reglas vigentes y decisiones de política observadas (M1 ya las declara a M9) y paros nacionales con fecha (de M5) | índice; 0 o 1; evento; palancas | M1 y M5 | mismo año; el paro y las reformas, en el trimestre de su fecha |
| Anclas de mercado del año ancla: EMBIG (spread previo y z^anc), calificación, Brent y Tesoro (M1, modo histórico); TES a 5 años, tipo de cambio nominal y PIB nominal (M2) | pb; escala; dólares; % anual; pesos por dólar; billones | M1 y M2 | mismo año |
| Parámetros, rangos, peldaño y procedencia | — | M0 | fuera del paso |
| Modo, semillas, escenario, juego de parámetros y pruebas de estrés estándar (fecha y tamaño) | — | M10 | fuera del paso |

**Enlaces que llegan de M2 a M6 (A1, M9.41).** *Conducta:* la entrada es el resultado de lo que deciden agentes (entidades, armados, votantes, gobierno) y la fuerza con que pasa al zoom es incierta: lleva ω_e. *Contable:* identidades de plata, presupuesto y población, o series observadas del ancla: σ = 0 siempre. Los enlaces de M1 y de M7 en adelante no entran aquí (M1 entrega datos y procesos propios; M7 a M10 no escriben en el zoom).

| Variable | Emisor | Clase | $v^0$ | Escala h_e y recorte | Cuándo se sortea ω_e | Entra en | Probado en la copia |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ejecución por partida $\chi_k$ | M3 | conducta | 1 (ejecución plena, la de Steven) | identidad, [0, 1] | cada año de la corrida | M9.17, M9.22 | sí |
| Fuga $f_k$ | M3 | conducta | 0 | identidad, [0, 1] | cada año de la corrida | M9.17 | sí |
| Seguridad inicial $S_{r0}$ | M4 | conducta | la de Steven (`REGIONS`) | identidad, [0,05; 1,2] | solo el del ancla (y = 0): es un nivel inicial y el crimen $K_{r0}=1{,}3-S_{r0}$ la sigue | M9.18 | no |
| Extorsión $X_r$ | M4 | conducta | 0 | identidad, ≥ 0 | cada año de la corrida | M9.4 | sí |
| Aprobación inicial y ecuación de aprobación | M5 | conducta | 0,45 y $0{,}45+0{,}33\tanh x$ | identidad, [0,02; 0,98] | el del ancla para el nivel; cada año para la ecuación | M9.34 | no |
| Tamaño del paro forzado $h^{paro}$ | M5 | conducta | 0 | el paro (0 o 1) no se pondera: se pondera $h^{paro}$ (identidad, ≥ 0) | el año del paro | M9.19 | no |
| Costo de incumplir $c^{\text{M6}}_r$ (moral y detección por tecnología) | M6 | conducta | 0 | identidad, sin recorte (con v^0 = 0 conserva el signo) | cada año de la corrida | M9.7 | sí |
| Reacción fiscal $\rho_B$ | M2 | conducta | 0 (regla apagada) | identidad, sin recorte (con v^0 = 0 conserva el signo) | cada año; solo en la línea de referencia | M9.23 | no |
| Deuda bruta y neta, balance primario, tasa implícita y composición, TES, tipo de cambio, PIB nominal y real, pobreza e inflación esperada | M2 | contable | — | — | σ = 0 siempre | M9.20 a M9.25, M9.30, M9.33 | — |
| Desempleo, informalidad inicial (de M6), fuerza laboral, senda de mercado $\bar g_q$, tendencia $\hat g^T$, rigidez $\bar G^{rig}$, gasto de emergencia y cláusula de escape | M2 y M6 | contable | — | — | σ = 0 siempre | M9.10, M9.15, M9.16, M9.22 | — |

$\bar g_q$ y $\hat g^T$ quedan contables: son la senda de las cuentas de M2 (función de producción y su banda propia), no una respuesta de agentes al zoom; ponerles ω_e contaría dos veces la incertidumbre que M2 ya entrega en su banda. $\rho_B$ sí es conducta del gobierno (estimada con 1971-2005, no se distingue de cero), pero solo mueve la línea de referencia. En la copia de prueba se implementaron cuatro de los ocho enlaces de conducta (ejecución, fuga, costo de M6 y extorsión); seguridad, aprobación, paro y $\rho_B$ quedan por probar. **Conflicto con M10:** M10 (sección H y `datos/acople_aleatorio.json`) deja todas estas flechas hacia M9 en σ = 0 como contables, «para no mezclar dos azares»; esta tabla sigue el encargo (A1 en M2 a M6) y queda como clasificación conductual. En neutro las dos lecturas coinciden; la integración decide entre (a) σ = 0 hacia el zoom, como M10, y (b) A1 prendido solo en el mapa de exploración (recomendado: es la regla de M10 para todo el modelo).

**Salidas**

| Variable | Nombre en el contrato | Unidad | A qué motor va | Cuándo |
|---|---|---|---|---|
| Diferencia pareada en la probabilidad de default a 40 trimestres, con su error (M9.37) | `zoom.default_pareado` | puntos de probabilidad | M10 | mismo año (paso 11), solo cuando se pide |
| Diferencia pareada del trimestre del primer default, censurada a 40 trimestres, con su error, la mediana pareada y los signos (M9.38): lectura principal desde las anclas donde el statu quo quiebra siempre (2026) | `zoom.trimestre_default` | trimestres | M10 | mismo año (paso 11), solo cuando se pide |
| Diferencias en deuda/PIB, déficit, spread y nota a 4, 20 y 40 trimestres (distribución) | `zoom.deuda_pib, zoom.deficit_pib, zoom.spread, zoom.nota` | fracción del PIB; pb; escala | M10 | mismo año (paso 11), solo cuando se pide |
| Colchón del mercado c y c⁻ (alerta temprana), con el s̄ usado | `zoom.colchon` | razón | M10 | mismo año (paso 11), solo cuando se pide |
| Fracción de corridas con spread mayor de 1.000 pb | `zoom.cola_spread` | fracción | M10 | mismo año (paso 11), solo cuando se pide |
| Deriva del statu quo por ancla (default a 40 trimestres, con su intervalo de 95 % y su límite superior: la compuerta 4 se juzga con él) | `zoom.deriva` | fracción de semillas | M10 (compuerta 4) | mismo año (paso 11), solo cuando se pide |
| Línea de referencia de la regla fiscal: las mismas diferencias pareadas (M9.37 y M9.38) con la regla vigente prendida (M9.23), al lado de la lectura principal; nunca la reemplaza | `zoom.referencia_regla` | puntos de probabilidad; trimestres | M10 | mismo año (paso 11), solo cuando se pide |
| Pesos ω_e de A1 por enlace y año de la corrida, para reproducir el pareo (diagnóstico) | `zoom.pesos_a1` | adimensional | M10 (bitácora) | mismo año (paso 11), solo cuando se pide |
| Diferencia pareada en el estallido del zoom (solo diagnóstico: el de Q6 y Q7 sale de M5) | `zoom.estallido` | puntos de probabilidad | M10 | mismo año (paso 11), solo cuando se pide |
| Bitácora del zoom: eventos con fecha de las dos corridas (default, puente, recortes, rebajas de nota, paros, relocalizaciones) | `zoom.bitacora` | registro | M10 | mismo año (paso 11), solo cuando se pide |
| PIB a precios constantes del zoom (diagnóstico; no ordena medidas) | `zoom.pib_constante` | billones de pesos del año base | M10 (tablero) | mismo año (paso 11), solo cuando se pide |

No son salidas para responder: la aprobación, el crecimiento y el empleo del zoom, ni su estallido, que va a M10 solo como diagnóstico. No se usan para comparar medidas (L1 y L6).

**Nombres en el contrato.** Todas las variables del zoom llevan el prefijo `zoom.` en `src/acople/contrato.js`, para que no se confundan con las de M1, M2 y M5 que se llaman igual: el spread observado es `embig_obs` (dueño M1) y el del zoom es `zoom.spread`; la aprobación, el desempleo, la inflación y el tipo de cambio del zoom no salen del zoom. `zoom.estallido` y `zoom.pib_constante` van marcadas «solo diagnóstico» (L1 y L6). M10 las pide fuera del paso; el diagrama las marca como del mismo año porque corren en el paso 11.

**El spread tiene dos dueños distintos, y no se cruzan.** El EMBIG observado es una serie de M1, y M2 la usa tal cual (en un contrafactual de M2 el spread no cambia). Su reacción a la deuda, al déficit y a la nota es de M9, como dice la ficha de M2, pero solo dentro del zoom y en diferencias pareadas: M9 no le devuelve el spread a M2 en el paso anual. Si el coordinador quisiera ese lazo, tendría que ir con un año de rezago, y el zoom dejaría de ser una prueba aislada.

## Cómo se calibra y cómo se valida

**Calibración** (juego de parámetros aparte; `config.js` no cambia; cada ventana de datos tiene un solo rol: 1998-2014 calibra y 2015-2026 valida):

| Patrón | Serie | Periodo |
|---|---|---|
| Nivel del spread por régimen de calificación (c_0): 162 pb con grado de inversión (22-jun-2011 a 31-dic-2014) y 392 sin él (17-mar-2000 a 15-mar-2011) | `h7-bcrp-embig-colombia-diario-pd04715xd` con las fechas de `f02-irc-calificacion-credito-historica-1993-2026` (cálculo de este documento) | 1998-2014 |
| Respuesta del spread al VIX y a la tasa (c_V y c_r), con el bloque de deuda forzado (M9.26 a M9.29 con deuda, déficit, nota, Tesoro a 5 años y VIX observados): pendientes (8,3 pb por punto de VIX; −16 pb por punto del Tesoro, no significativa) y picos del VIX (1998T3, 2002T3 y 2008T4: de +285 a +325 pb) | EMBIG diario, `h7-bcrp-tesoro-ee-uu-diario-5-10-30` y `h7-fred-vixcls-indice-volatilidad-cboe`, en promedios trimestrales | 1998-2014 |
| Tope del spread (s̄): percentil 99 (928 pb) y máximo (1.076 pb) | EMBIG diario | 1998-2014 |
| Arranque del riesgo (z^anc): se despeja por ancla para que el primer trimestre dé el EMBIG del ancla | EMBIG diario (172, 196 y 198 pb) | 31-dic-2010, 31-dic-2014 y 3-sep-2026 |
| Procesos del precio y de la tasa (ρ_P, σ_P, ρ_r*, σ_r*, μ_r): no se calibran en M9; se leen de M1 y se llevan a trimestre con los momentos de los promedios anuales | M1 sobre `f16-bm-pink-sheet-commodities-1960-2026` y `h7-fred-gs5-gs10-rendimiento-tesoro-mensual` | 1970-2025 y 1990-2026 |
| Crecimiento del mercado y deriva de productividad (g_M y g_A), con g_LF fijo: senda real de M2 y desempleo sin tendencia, con el observador de PIB constante | `pib_crec_dane_empalmado` (datos/colombia_historico.json), vía M2 | por ancla |
| Crecimiento de la fuerza laboral (g_LF) | `dane-geih-microdatos` (fuerza de trabajo); mientras tanto, población de `wdi-colombia-api` | 2010-2024 |
| Rigidez del gasto (Ḡ^rig): la da M2, su dueño (para M9 es una entrada, no una calibración) | `h1-carf-analisis-pgn-2027` (reconstrucción de 2000-2018 con el Portal de Transparencia Económica) | 2019-2025 |
| Prima de la deuda en pesos (ψ_dom): prima bruta de los TES menos el exceso de inflación esperada de M2 | `h7-suameca-tes-cero-cupon-2003-2026` | en cada ancla |
| Tamaño del paro forzado (h^paro): costo de un episodio, medido en la copia del motor (rol: ancla, como en M2; partición P12) | `cinep-informe-luchas-2013` y `lafm-fedesarrollo-costo-paro-2021` | 2013 y 2021 |
| Renta petrolera neta (ε̃⁻, ε̃⁺, ε̃^F): anclas, divididas por el PIB nominal del año de la cifra | MFMP 2019 vía la ficha del plan 2014; CARF 2026 vía las fichas de los planes 2022 y 2026; `pib_corriente_dane_base2015` | 2002-2018 y 2026 |
| Norma social y A1 (α^nor, λ^nor, δ^nor, K^nor, σ_e, φ^ω_e, π^ω_e, ρ^ω_c): no se calibran en M9; sin patrón, entran como rango de sensibilidad o exploración | sin serie todavía: GEIH por área y rama (`dane-geih-microdatos`) y CINEP por municipio, por pedir; no hay episodios con dispersión del efecto para σ_e | — |

**Cómo se corrige la deriva** (en el juego aparte, con el visto bueno de Steven, antes de cualquier uso en Q6 o Q7):

1. Se fijan con datos las anclas: g_LF (población, hasta tener la fuerza de trabajo de la GEIH), el tope del spread y z^anc (EMBIG de 1998-2014 y del ancla), los procesos del precio y de la tasa (de M1, llevados a trimestre), la prima en pesos (TES menos la inflación esperada de M2), las elasticidades petroleras de cada ancla, la rigidez y el puente. Los procesos de commodities con su volatilidad observada entran solo con P^s truncado y con costos heterogéneos de los campos petroleros; si no, el zoom quiebra por el escalón de la minería.
2. Se calibran c_0, c_V y c_r con el bloque de deuda forzado contra el EMBIG de 1998-2014 (niveles por régimen, pendientes y picos del VIX), por mínimos cuadrados sobre la trayectoria y no con una pendiente local, porque la pendiente del spread frente al riesgo cambia de 79 a 513 pb por logit según el estado.
3. Se calibran g_M y g_A contra la senda de M2 y un desempleo sin tendencia, con g_LF fijo por datos, ancla por ancla. Con la deriva de productividad de Steven (0,77 % al año) no hay g_M que dé las dos cosas: si Steven no acepta liberar g_A, g_M se fija con M2 y la tendencia del desempleo se publica como patrón fallido (regla 6 de la sección 4.5).
4. Desde 2012, la regla vigente corre solo como línea de referencia (`zoom.referencia_regla`), con la reacción que estime M2; la lectura principal del statu quo es sin ajuste (pregunta 3 de Edwin, 8-dic).
5. Se mide la deriva desde 2010, 2014 y 2026 con 200 semillas por ancla, también con los procesos de M1 en escenario y con φ = 1 en el precio (raíz unitaria), y se aplica la compuerta 4 con el límite superior del intervalo de 95 % (pregunta 4 de Edwin, 8-dic), con A1 apagado y, como sensibilidad, prendido. Lo que quede se publica; no se agrega otra perilla para bajarla (regla 6 de la sección 4.5).

**Libres.** El juego aparte ajusta cinco: g_M, g_A, c_0, c_V y c_r (g_A, solo con el sí de Steven). La arquitectura contaba 0 nuevos y tres recalibraciones; con la regla de su sección 4.5 (a lo sumo un libre por cada tres criterios independientes) estos cinco piden unos quince criterios. Los que hay: el EMBIG por régimen en 1998-2014 (dos niveles, más el de 1998-1999 con grado de inversión en crisis), sus pendientes frente al VIX y la tasa (dos), la respuesta a los picos del VIX de 1998, 2002 y 2008 (tres) y la senda de M2 y la tendencia del desempleo en cada ancla (seis): unos catorce, a contar con el cribado de Morris antes de fijarlos. Si son menos de quince, g_A no se libera. Lo demás del juego aparte es ancla (dato), entrada de otro motor o supuesto marcado. Los parámetros nuevos del 8-dic (α^nor, λ^nor, δ^nor, K^nor, d_0, g_rq y los de A1) no son libres: son supuestos, estructura, decisiones de análisis o rangos de sensibilidad sin patrón, así que el conteo no cambia: cinco libres (g_M, g_A, c_0, c_V y c_r) y unos catorce criterios.

**Validación** (nada de esto ajusta parámetros):

| Patrón | Serie | Periodo | Criterio y qué haría rechazar |
|---|---|---|---|
| Neutralidad | `tools/regresion.js` contra `tools/regresion.golden.json` | — | 0 diferencias con todo en neutro. Se cumplió el 5-dic en una copia del motor fuera del repo con los enganches de entonces: 5 partidas, Monte Carlo de 8 paquetes y Laffer idénticos. Si un enganche cambia la huella en neutro, no entra. 8-dic: repetida en otra copia con la norma social de F1 y F2 y con A1: huella idéntica (ver «Cambios del 8-dic»). Falta repetirla con z^anc, σ^eff, paro forzado, gastos con fecha, choques naturales, ι^pet y truncado del precio. |
| Deriva del statu quo (compuerta 4) | statu quo desde 2010, 2014 y 2026, 200 semillas por ancla, con la corrección del juego aparte; también con los procesos de M1 y con φ = 1 | 40 trimestres | El límite superior del intervalo de 95 % (Wald: $\hat p+1{,}96\sqrt{\hat p\,(1-\hat p)/N}$) por debajo de 20 % en cada ancla (pregunta 4 de Edwin, 8-dic): con 200 semillas pide un medido de 15 % o menos, con 400 de 16,25 % y con 1.000 de 17,6 %. Se mide con A1 apagado y se repite con A1 prendido como sensibilidad. Si no, el zoom no entra a Q6 ni a Q7. Hoy, desde la base de Steven: 40,3 % ± 4,8 (400 semillas, medido el 5-dic). |
| Trimestre del primer default desde 2026 (lectura principal, M9.38) | statu quo sin ajuste desde 2026 y perturbaciones con signo conocido por la contabilidad (más o menos recaudo), 400 semillas pareadas | 40 trimestres | Δτ con el signo que da la contabilidad (más recaudo retrasa el primer default, menos recaudo lo adelanta) y mayor que dos errores; la mediana del trimestre del primer default no se mueve más de un trimestre entre 200 y 400 semillas. Rechaza: signo contrario o error mayor que el efecto. Exploración del 8-dic: +1,63 trimestres por un punto más de recaudo (ee 0,13), con 275 semillas a favor, 35 en contra y 90 iguales. |
| Norma social con pares en varias escalas y memoria (prueba de rechazo de F1 y F2) | informalidad por región y por rama fuera de muestra: re-anclaje de 2014-2024 contra la GEIH por área y rama (`dane-geih-microdatos`, por calcular) | 2015-2024 | El error del cambio de la informalidad por región y rama, con $\alpha^{\text{nor}}$, $\lambda^{\text{nor}}$ y $\delta^{\text{nor}}$ fuera de neutro, es menor que el de la norma de hoy (neutro), con prueba de Diebold-Mariano; si no, F1 y F2 quedan solo como prueba de sensibilidad. Con 6 regiones y 5 sectores la potencia es baja: lo probable es que no se distinga y quede la de hoy. |
| Pesos aleatorios de A1 (prueba de rechazo) | cobertura de las bandas de deuda/PIB y déficit del re-anclaje con σ_e > 0 frente a σ_e = 0 | 2015-2024 | Si la cobertura de las bandas fuera de muestra no mejora frente a σ_e = 0, σ_e vuelve a 0 y A1 queda como sensibilidad. |
| Re-anclaje 2014-2024 | trayectorias observadas de la tasa, el Brent, el VIX, las reformas y los paros; déficit y deuda de `gnc_balance_global_pib_compuesta` y `gnc_deuda_bruta_pib_compuesta`; calificaciones de `f02-irc-calificacion-credito-historica-1993-2026` | 2015-2024 | Al menos 80 % de semillas sin default; dirección correcta del déficit (2,41 → 3,02 → 4,04 → 3,65 % en 2014-2017; 2,46 → 7,79 % en 2019-2020) y de la deuda (40,2 → 46,0 %; 48,4 → 65,0 %); el cruce BBB → BB+ a menos de 4 trimestres de mayo de 2021. El tramo de 2015-2017 no es independiente para el canal petrolero (ε se estimó con 2002-2018). Si falla, el zoom queda solo para estrés desde 2026, con calidad baja. |
| Nivel del spread fuera de la calibración | EMBIG diario por régimen (`h7-bcrp-embig-colombia-diario-pd04715xd`) | 2015-2026 | Medias por régimen cerca de las observadas en la ventana reservada: 225 pb con grado de inversión (1-ene-2015 a 18-may-2021) y 323 pb sin él (19-may-2021 a 3-sep-2026; cálculo de este documento). La tolerancia y el nulo (la media de 1998-2014) se fijan en patrones.json antes de calibrar. |
| Escalón del grado de inversión (2021) | EMBIG mensual (`h7-bcrp-embig-colombia-mensual-pn01133xm`) alrededor de la pérdida de 2021 | jun-2021 a dic-2021 | En el zoom el cruce BBB → BB+ solo baja el mandato de los fondos globales (techo de 0,82 a 0,77 del PIB): la subida del spread en los dos trimestres siguientes no debe pasar de unos 100 pb (en los datos: +103 en seis meses, +68 por encima de América Latina, y +9,9 a 1 día en promedio de 9 rebajas; caso confundido con el paro y la reforma retirada). El precipicio del zoom (BB− → B) no tiene dato colombiano con que validarse. |
| Rebajas de 2025-2026 (caso en contra) | EMBIG diario alrededor de las rebajas de Moody's y S&P (`ter-calificacion-rebajas-2025-2026`; H7 §4.3) | jun-2025 a abr-2026 | En los datos el spread bajó 45 y 50 pb en los 20 días siguientes, junto con América Latina. El mecanismo nota → mandatos → spread predice una subida: si en el zoom el cruce BB+ → BB− sube el spread más de lo que sube sin el cruce (diferencia pareada), el canal de la nota queda con calidad baja en la dinámica. |
| Cola del spread fuera de la calibración | EMBIG diario | 2015-2026 | En 2015-2026 el EMBIG no pasó de 522 pb (20-oct-2022; p99 de 455) y ningún día de 1.000 (cálculo de este documento). Desde el ancla de 2014 con las series observadas, la mediana de las semillas no debe pasar de 522 pb en ningún trimestre de 2015-2024. En el statu quo de Steven, 47 % de las corridas pasa de 1.000 pb en algún trimestre (medido el 5-dic): la corrección debe volverlo raro. |
| Respuesta al VIX y a la tasa fuera de la calibración | EMBIG, Tesoro a 5 años y VIX trimestrales; `eco-inflacion-tasas-globales-2022-2023` | 2015-2026 | El bloque de deuda forzado, calibrado con 1998-2014, da una pendiente frente al VIX dentro de dos errores de la observada en 2015-2026 (5,0 pb por punto, e.e. 1,1; en 1998-2014 fue 8,3), y el alza de tasas de 2022-2023 (Tesoro a 5 años de 1,23 % a 4,77 %) sube los intereses sobre el recaudo en la dirección de los datos (CARF: unos 3 de cada 10 pesos). Rechaza: pendiente fuera de dos errores o dirección contraria. |
| Pandemia: déficit de 2019-2020 | `san-covid-19-2020-2022`; `gnc_balance_global_pib_compuesta` | 2019-2021 | Con el gasto de emergencia y la cláusula de escape, el déficit del zoom sube en el orden de los datos (2,46 → 7,79 % del PIB). Solo dirección y orden de magnitud; el PIB no valida, porque la cota de a_san sale de 2020. |
| Paro corto (2024) | `ide-paro-camionero-2024` | sep-2024 | Con h^paro calibrado con 2013 y 2021, un paro de unos días cuesta del orden de lo que dieron los gremios (0,24 billones por día, Fenalco; no oficial). Rechaza si el costo del zoom se aleja más de un orden de magnitud. |
| FEPC de 2022 (orden de magnitud) | `eco-combustibles-fepc-2021-2022` | 2021-2022 | Con la paridad local de 2022 (por buscar), la forma del término del FEPC da un déficit del orden de 31 a 38 billones con el Brent sobre 90 dólares. Prueba la forma, no el coeficiente de 2026. |
| Valoración de la deuda en dólares (2025) | `eco-apreciacion-peso-2025` | 2025 | Con la apreciación observada y la composición de M2, la identidad M9.25 baja la deuda unos 2,9 puntos del PIB (en deuda neta, en los datos). Rechaza si el signo o el orden de magnitud no cuadran. |
| Patrón reservado 11: rebaja de parafiscales de 2012 | `f13-fernandez-villar-2017-parafiscales-informalidad`, `f13-bernal-et-al-2017-cambio-parafiscales-renta` y Kugler, Kugler y Herrera-Prada (2017) | 2012-2014 | La informalidad de los grupos afectados cae dentro del intervalo de 95 % del metaanálisis (Fernández y Villar: 4,8 puntos). Aviso: el canal de importaciones del zoom exagera la respuesta del empleo formal (−4,9 % por punto de aportes frente a −0,27 % de Kugler y Kugler con la lectura A, o unos −0,5 % con la B). |
| Rival de otra familia | análisis estocástico de sostenibilidad de la deuda (al estilo del FMI) con los mismos choques | por ancla | La diferencia pareada de M9 coincide en dirección y orden de magnitud; si no coincide, la parte de dinámica no pasa de calidad media. |
| Prospectiva 2027-2028 | distribución del spread y de la nota desde el ancla de 2026, registrada con fecha (D9) | 2027-2028 | Los valores observados caen dentro de la banda de 80 % registrada antes de conocerlos. |

### La deriva, medida en una copia fuera del repo (exploración del 5-dic)

Statu quo desde la base de Steven, semillas 1000-1399, 40 trimestres. El intervalo es de 95 %. La arquitectura midió 36,4 % con 800 semillas en tres lotes, que iban de 34 % a 40 %; este lote da 40,3 %, dentro de esa variación. La regla ilustrativa usa un valor sin fuente y solo muestra el orden de magnitud. Son mediciones con los enganches de entonces: no incluyen las correcciones de esta versión.

| Juego de parámetros | Default a 40 trimestres | Estallido | Desempleo a 40 trimestres | Nota |
|---|---|---|---|---|
| Base de Steven (neutro) | 40,3 % (± 4,8) | 56,8 % | 12,7 % | recaudo de 22,5 % a 20,6 %; informalidad de 52,7 % a 57,9 %; deuda de 55 % a 63 % |
| Peso de la tasa de EE. UU. en z = 0 | 41,3 % (± 4,8) | 59,3 % | 12,9 % | sin efecto con el AR(1): la tasa no se aleja de 4 % |
| Tope del spread de 1.200 pb | 29,5 % (± 4,5) | 54,8 % | 12,7 % |  |
| Tasa con el AR(1) del Tesoro a 5 años | 39 % (± 4,8) | 57,8 % | 12,5 % | sin efecto |
| g_M = 0,0075 | 23,8 % (± 4,2) | 34,3 % | 10,9 % | desempleo casi sin tendencia |
| g_M = 0,0075 y tope de 1.200 pb | 17,3 % (± 3,7) | 31,5 % | 10,8 % | PIB constante de 2,65 % al año |
| g_LF = 0,0030 (población) | 23,8 % (± 4,2) | 22 % | 7,2 % | el desempleo cae |
| g_LF = 0,0030 y tope de 1.200 pb | 16,8 % (± 3,7) | 14,8 % | 7,2 % |  |
| g_LF = 0,0030 y g_M = 0,0045 (desempleo sin tendencia) | 46,8 % (± 4,9) | 48,8 % | 10,2 % | PIB constante de 1,26 % al año |
| Lo mismo con tope de 1.200 pb | 39,5 % (± 4,8) | 43,8 % | 10,1 % |  |
| Regla ilustrativa (ρ_B = 0,05, sin fuente) | 28 % (± 4,4) | 57,8 % | 12,7 % | solo para ver el orden de magnitud |

Desde anclas fiscales (deuda bruta y balance primario del GNC de `datos/colombia_historico.json`; el resto, como en la base de Steven):

| Ancla | AR(1) de Steven | Tasa y Brent observados | Series más tope del spread y peso de la tasa en 0 | Nota |
|---|---|---|---|---|
| 2010 (deuda 38,6 %; balance primario −1,13 %) | 31,5 % | 0,5 % | 6,5 % | con la tasa y el Brent observados casi nadie quiebra: tasas bajas y bonanza |
| 2014 (deuda 40,2 %; balance primario −0,18 %) | 7,3 % | 91,5 % | 91,5 % | solo la tasa observada: 0,3 %; solo el Brent observado: 97,8 %; sin el término del commodity en z: 98,5 %; la minería deja de producir |
| 2026 (deuda 64,45 %; balance primario −3,54 %) | 100 % | sin serie futura | 100 % | también con tasa inicial de 4,77 %, prima en pesos de 6,7 puntos, tope del spread y regla ilustrativa |

Lo que dice la exploración:

- **La deriva no es sobre todo del spread.** En el statu quo, el desempleo, la informalidad y la caída del recaudo vienen de L1 (más productividad con mercado de tamaño dado). El tope del spread ayuda (de 40,3 % a 29,5 %), el peso de la tasa no mueve nada con el AR(1), y el crecimiento es la perilla más fuerte.
- **No hay una perilla limpia.** Con la fuerza laboral de los datos (1,2 % al año) el default baja a 23,8 %, pero el desempleo cae a 7,2 %; si se ajusta g_M para que el desempleo no tenga tendencia, el default vuelve a 46,8 %, con un PIB constante de 1,26 % al año. Con la deriva de productividad de Steven no hay par (g_M, g_LF) que dé la senda de M2 y el desempleo sin tendencia: por eso g_A entra como libre en el juego aparte, con el sí de Steven, y se publica la deriva que quede, ancla por ancla.
- **Dos anclas fallan por razones de estructura**, no de calibración fina: 2014 por el escalón de la minería y 2026 por el déficit primario de partida. La compuerta 4 (menos de 20 % de default a 40 trimestres en cada ancla) hoy no se pasaría.
- **El error es mayor que el Monte Carlo.** El pareo pierde correlación cuando cambia el número de empresas (M9.37), y la exploración de la renta petrolera usó un rezago de 3 trimestres y una conversión de ε que el documento no escribía: las cifras de petróleo se repiten con M9.21 corregida.

**Qué haría rechazar el motor.** Que la huella cambie en neutro (el enganche no entra); que el límite superior del intervalo de 95 % de la deriva corregida llegue a 20 % en cualquier ancla (pregunta 4 de Edwin; el zoom sale de Q6 y Q7); que F1 y F2 no le ganen a la norma de hoy fuera de muestra (quedan como sensibilidad) o que A1 no mejore la cobertura de las bandas (σ vuelve a 0); que el re-anclaje de 2014-2024 quiebre en más de 20 % de las semillas o yerre la dirección del déficit y la deuda (el zoom queda solo para estrés desde 2026, con calidad baja); y que su diferencia pareada contradiga en dirección a un análisis de sostenibilidad de otra familia con los mismos choques (la dinámica no pasa de calidad media).

### Primer default desde 2026, norma social y compuerta (exploración del 8-dic)

Copia del motor fuera del repo (`src/` del repo no se tocó), con los enganches del 5-dic más los de esta versión (norma social con F1 y F2 y A1 sobre cuatro enlaces). Ancla de 2026 como en la exploración del 5-dic (deuda 64,45 %, balance primario −3,54 %, spread de 198 pb, tasa de 4,77 %), semillas 1000-1399 (400) y 40 trimestres. Son cifras de orientación (exploración del 8-dic, copia fuera del repo), no de decisión.

**Trimestre del primer default, statu quo desde 2026.**

| Statu quo desde 2026 | Default a 40 trimestres | p10 | p25 | Mediana | p75 | p90 | Mínimo y máximo |
| --- | --- | --- | --- | --- | --- | --- | --- |
| sin ajuste (lectura principal) | 100 % | 5 | 6 | 7 | 9 | 11 | 2 y 23 |
| con la regla ilustrativa (referencia; ρ = 0,05, ancla de 55 %, sin fuente) | 100 % | 5 | 6 | 8 | 10 | 11 | 2 y 27 |

Con la regla ilustrativa el statu quo sigue quebrando siempre (como ya decía la tabla de anclas del 5-dic): la regla retrasa la mediana un trimestre pero no cambia si hay default. Eso pesa en la pregunta 3: la regla no le devuelve resolución a M9.37, y por eso es referencia y no lectura principal.

**Diferencias pareadas** (M9.37 frente a M9.38):

| Perturbación (400 semillas pareadas) | M9.37: Δ del default, en puntos (n10, n01) | M9.38: Δτ en trimestres (ee) | Mediana pareada | + / − / = |
| --- | --- | --- | --- | --- |
| 1 punto más de recaudo (déficit inicial −1 punto del PIB) | 0 (0, 0) | +1,63 (0,13) | +1 | 275 / 35 / 90 |
| 0,5 punto más de recaudo | 0 (0, 0) | +0,64 (0,10) | 0 | 186 / 42 / 172 |
| regla ilustrativa (referencia) | 0 (0, 0) | +0,40 (0,11) | 0 | 114 / 67 / 219 |
| fuga de 0,06 en infraestructura | 0 (0, 0) | −0,01 (0,01) | 0 | 5 / 7 / 388 |
| misma corrida (control) | 0 (0, 0) | 0 (0) | 0 | 0 / 0 / 400 |

M9.37 da 0 con error 0 en todas las filas, porque las 400 semillas quiebran con y sin la medida; M9.38 mide el retraso de un punto de recaudo y no publica la fuga de 0,06, que no mueve el primer default.

**Norma social con F1 y F2** (informalidad media de las empresas, sin los de subsistencia):

| Norma social (100 semillas, base de Steven, ρ_s = 0,371 salvo que se diga) | Informalidad de las empresas a t = 8, 20 y 40 (%) | Empresas en su tope a t = 40 |
| --- | --- | --- |
| ρ_s = 0 | 53,92 / 56,07 / 58,81 | 8,6 % |
| la de hoy (neutro) | 54,03 / 56,98 / 60,41 | 9,3 % |
| α = 2 (1/α = 0,5) | 54,01 / 56,81 / 60,28 | 9,4 % |
| α = 1 | 54,01 / 56,85 / 60,07 | 9,5 % |
| λ = 1, α = ∞ | 54,02 / 56,82 / 59,87 | 9,3 % |
| δ = 0,2 (H = 0,7) | 54,01 / 56,92 / 60,50 | 9,3 % |
| δ = 0,4 (H = 0,9) | 53,99 / 56,79 / 60,45 | 9,3 % |
| α = 2, λ = 1, δ = 0,3 | 53,97 / 56,65 / 60,04 | 9,4 % |
| ρ_s = 0,9, la de hoy | 54,24 / 60,18 / 68,65 | 12,9 % |
| ρ_s = 0,9, δ = 0,4 | 54,13 / 58,96 / 66,50 | 12,3 % |
| ρ_s = 0,9, con α = 2, λ = 1, δ = 0,3 | 54,05 / 58,70 / 66,13 | 10,7 % |
| ρ_s = 1,2, la de hoy (inestable) | 54,39 / 64,79 / 78,55 | 26,0 % |
| ρ_s = 1,2, δ = 0,4 | 54,21 / 61,19 / 74,44 | 18,2 % |
| ρ_s = 1,2, con α = 2, λ = 1, δ = 0,3 | 54,09 / 61,37 / 79,76 | 16,3 % |

F1 casi no mueve la media nacional (unas décimas de punto: la ganancia total de los pares sigue siendo ρ_s) pero reparte la influencia: la desviación estándar de la informalidad entre las 6 regiones a t = 40 pasa de 10,48 puntos (la de hoy, ρ_s = 0,371) a 9,64 con α = 2 y 9,49 con α = 1 (9,23 sin pares), y de 12,13 a 9,31 con ρ_s = 0,9 y α = 1. Con los pesos de M10.F2 la memoria casi no mueve la media con ρ_s = 0,371 (décimas de punto: los pesos caen rápido y los cuatro últimos trimestres suman 0,85 a 0,94) y retrasa algo el contagio con ρ_s alto (t = 40: 68,65 → 66,50 con δ = 0,4 y ρ_s = 0,9). Con ρ_s < 1 ninguna combinación llevó a las esquinas (9 a 13 % de las empresas en su tope, frente a 8,6 % sin pares); con ρ_s = 1,2 y sin memoria sube a 26 %, y con δ = 0,4 solo baja a 18 %: la memoria retrasa pero no evita. Las diferencias entre configuraciones son de décimas de punto con 100 semillas: orientan, no deciden.

**La compuerta 4 con el límite superior.** Con $N$ semillas por ancla y un default medido $\hat p$, la compuerta pasa si $\hat p+1{,}96\sqrt{\hat p\,(1-\hat p)/N}<0{,}20$ (intervalo de Wald de 95 %, el del ejemplo de la pregunta 4). Wilson y Clopper-Pearson, más estrictos con pocas semillas, se dan para contrastar (cálculo propio):

| Semillas por ancla | Medido máximo que pasa, Wald | Wilson | Clopper-Pearson | Si el default real es 20 %, pasa con el valor medido / con el límite superior (Wald) | Si el real es 15 %, pasa con el límite superior |
| --- | --- | --- | --- | --- | --- |
| 200 | 15,0 % (30 de 200; IC 10,1 a 19,9) | 14,0 % (28; 9,9 a 19,5) | 14,0 % (28; 9,5 a 19,6) | 47 % / 4 % | 55 % |
| 400 | 16,25 % (65 de 400; IC 12,6 a 19,9) | 16,0 % (64; 12,7 a 19,9) | 16,0 % (64; 12,5 a 20,0) | 48 % / 3 % | 78 % |
| 1.000 | 17,6 % (176 de 1.000; IC 15,2 a 20,0) | 17,5 % (175; 15,3 a 20,0) | 17,5 % (175; 15,2 a 20,0) | 49 % / 3 % | 99 % |

Con el límite superior, un zoom cuyo default real es 20 % pasa 3 a 4 de cada 100 veces (con el valor medido, casi la mitad), y uno de 15 % pasa 55 % de las veces con 200 semillas, pero 99 % con 1.000 (unos 8 s por ancla): por eso la compuerta se corre con 1.000 semillas. Wald es 1 a 2 puntos del medido más laxo que Wilson o Clopper-Pearson con 200 semillas y casi igual desde 400.

## Modo neutro

Todos los enganches en neutro: sin anclas y con los valores de config.js, z^anc = 0 (enganche 1); AR(1) de Steven en exogenous, consumiendo los mismos sorteos, sin truncar el precio y con todos los choques en 0: VIX, rigor sanitario (σ^eff = σ), paro forzado, gastos de emergencia y de reconstrucción, destrucción por desastres e impulso de El Niño (2); ejecución 1 y fuga 0 (3); dinámica regional propia y extorsión 0 (4); costo de M6 0 y norma social 0 (5; con ρ_s > 0, 1/α^nor = 0, λ^nor = 0 y δ^nor = 0 devuelven la del 5-dic); aprobación 0,45 + 0,33·tanh(x) (6); regla fiscal apagada (v = 0), renta petrolera neta 0 e ι^pet = 0 (7); φ = 0 con la misma potencia (1 + g_M)^t y ĝ^T = g_M; coeficientes de z de debt.js y prima en pesos 0,01; observador de PIB constante como claves nuevas de record().

**8-dic.** A1 apagado: σ_e = 0 y π_e = 0 en todos los enlaces (ω_e ≡ 1), sin consumir `w.rng`. La regla fiscal vive solo en la línea de referencia; la lectura principal corre con v = 0. En otra copia del motor, con la norma social de F1 y F2 y con A1, la huella de `tools/regresion.js` sigue idéntica, y los dos niveles de neutro (ρ_s = 0 con F1 y F2 fuera de neutro; ρ_s = 0,371 con los tres parámetros en neutro, por el atajo y por el camino general) dan la historia completa idéntica, bit a bit, en 40 semillas × 40 trimestres; A1 con σ = 0 y π = 0 también, con cuatro enlaces fuera de neutro, con y sin el ancla de 2026.

En neutro reproduce el modelo de Steven, no la historia: deuda de 55 %, recaudo de 22,5 %, desempleo de 10,5 %, informalidad de 52,7 %, spread de 220 pb y nota BB+, con 40,3 % de default a 40 trimestres (400 semillas); el verificador matemático lo repitió (60 semillas × 41 trimestres × 13 variables, 0 diferencias; 40,0 % con 100 semillas). Verificación: huella de tools/regresion.js idéntica en una copia del motor con los enganches de entonces (5-dic-2026). Fuera de neutro se probaron la ejecución, la fuga, el costo de M6, la norma social, el peso de la tasa, la prima en pesos, la regla, la renta petrolera y el modo series (tasa y Brent): todos cambian la partida. La extorsión, la aprobación de M5, el VIX y la senda de mercado se probaron solo en neutro. El rigor sanitario, el paro forzado, los gastos con fecha y los choques naturales no se implementaron en la copia, y tampoco las correcciones de esta versión (z^anc, renta petrolera en fracción del PIB con ι^pet y la paridad, truncado del precio): quedan por probar, en neutro y fuera de él, con el cambio esperado de cada partida. 8-dic: en otra copia, con la norma social de F1 y F2 y con A1, huella idéntica y los dos niveles de neutro de la norma social idénticos bit a bit (40 semillas × 40 trimestres); A1 con σ = 0 y π = 0 idéntico en 30 semillas, con y sin ancla de 2026.

Con anclas y series pero con los enganches de comportamiento en neutro, el zoom arranca del estado observado; aun así no reproduce la historia: es una prueba de estrés de 10 años, y lo único que se publica son diferencias pareadas.

## Artificios de cómputo

- **Equilibrio de Cournot por ordenamiento.** Ordena costos y agrega empresas mientras ganen; solución exacta en O(n log n) por mercado (3 nacionales, 6 regionales de servicios) y un Cournot de prueba por entrante. Costo: parte del paso trimestral.
- **Bisección del spread.** 40 pasos sobre la demanda de 16 a unos 120 prestamistas (de 16 a 68 en neutro; hasta 117 con c_V alto; verificador), más el colchón con una nota menos. Con una necesidad casi nula el spread puede salir en 10⁻¹³, que no es informativo. Costo: parte del paso trimestral.
- **Calibración del año base.** 12 vueltas de viabilidad e informalidad y bisección de 40 pasos del costo de los importados por sector; con ancla, bisección de la fracción de subsistencia s para la informalidad y despeje de z^anc para el spread. Costo: una vez por corrida.
- **Azar con semilla.** Generador mulberry32 con normales de Box-Muller; Poisson de Knuth (normal si λ > 30). Cada mecanismo nuevo con azar usa su propio generador: tocar w.rng cambia todas las partidas; en modo series los sorteos se consumen igual, y el paro forzado consume el sorteo del paro propio. Costo: despreciable.
- **Pesos de pares y memoria.** Saltos entre regiones por búsqueda en anchura sobre 6 nodos; peso $\varsigma(d)$ por grupo (región, sector) con las sumas de empleo informal y total del trimestre; $\tilde w_q$ (Bass fraccional de M10.F2) por recursión y normalizados una vez por corrida; $D^{\text{nor}}$ por convolución truncada de 40 términos. Costo: 6 × 5 grupos × 40 términos por trimestre: despreciable.
- **Pesos aleatorios de A1.** Los 11 años de ω_e se calculan al crear el mundo, con un generador mulberry32 por enlace y otro por motor emisor, sembrados con (semilla, nombre); no tocan `w.rng` y se consumen igual aunque σ sea 0. Costo: despreciable.
- **Tiempo medio restringido y signos.** Primer default por semilla (`w.outcome.default`), media y error de las diferencias pareadas (M9.38), mediana y prueba exacta de los signos. Costo: despreciable.
- **Intervalo de la compuerta.** Wald de 95 % sobre el default medido de 200, 400 o 1.000 semillas; Wilson y Clopper-Pearson como contraste. Costo: despreciable.
- **Monte Carlo pareado.** Las mismas semillas para la medida y el statu quo (números aleatorios comunes); error de la diferencia de McNemar (M9.37), con la prueba exacta si n10 + n01 < 25; 200 semillas por ancla para la deriva, 400 a 800 para publicar y unas 4.000 para resolver 1 punto, porque el pareo pierde correlación cuando cambia el número de empresas. Alternativa: azar por contador (semilla, trimestre, empresa o prestamista) en una variante fuera de la huella. Costo: unos 8 ms por corrida de 40 trimestres en este PC (7.200 corridas en 58 s el 5-dic); la huella, 5 a 6 s.
- **Inferencia indirecta del juego aparte.** Ajuste de c_0, c_V y c_r con el bloque de deuda forzado contra el EMBIG de 1998-2014 (niveles, pendientes y picos), y de g_M y g_A contra la senda de M2, por malla o Nelder-Mead. Costo: unos 1,6 s por evaluación (200 semillas × 40 trimestres); una malla de 50 puntos, unos 2 minutos.
- **Cribado y sensibilidad.** Morris sobre los parámetros del juego aparte antes de contar libres (regla de 4.5), alrededor del central; ρ_P y σ_P se recorren por pares. El ruido de un efecto se mide repitiendo unos 10 pasos con otras semillas (M10.36). Hecho el 9-dic sobre las salidas de la compuerta (`docs/E0-deriva-corregida.md`, sección 6): el primer default de 2026 lo mandan c_b y c_d, y la compuerta de 2010, c_0. También contra los 14 criterios de calibración (sección 6, segunda corrida): c_0, c_r y g_M mueven los 14, así que la regla 4.5 se cumple con 3 libres (tope 4). Pero dentro de los rangos ningún punto llega a los saltos de los picos del VIX ni a la pendiente frente al VIX: falta el término del VIX (enganche 2) y se repite el cribado cuando llegue. Costo: unas 20 trayectorias × (k+1) evaluaciones, más unas 20 para el ruido (con k = 14 y 100 semillas por punto, 1.455 s con 6 hilos contra la compuerta y 2.053 s contra los criterios).

## Debilidades y alternativas

- **No es un modelo de crecimiento (L1).** Con todas las empresas 10 % más productivas, el PIB a precios del modelo sube 1,6 % y el de precios constantes 10,5 %, y el desempleo pasa de 10,2 % a 11,3 % (medido el 5-dic). *Alternativa:* no usar el crecimiento ni el empleo del zoom para comparar medidas; el crecimiento viene de M2 por g_M.
- **La deriva sale sobre todo del mercado de trabajo, no del spread.** En el statu quo el desempleo sube de 10,5 % a 12,7 % y la informalidad de 52,7 % a 57,9 %; el recaudo cae de 22,5 % a 20,6 %. El tope del spread baja el default de 40,3 % a 29,5 %; el crecimiento (g_M o g_LF) lo baja más, pero mueve el desempleo, y con la deriva de productividad de Steven no hay g_M que dé a la vez la senda de M2 y un desempleo sin tendencia. *Alternativa:* corregir con g_M y g_A contra M2, g_LF desde los datos y el tope del EMBIG, y publicar la deriva por ancla; no prometer < 20 % antes de medir.
- **El canal del petróleo es un escalón.** El AR(1) de Steven da 0,093 de desviación del cambio anual del log, frente a 0,29 del proceso real de M1 llevado a trimestre. Las minas arrancan con costos de 0,59 a 0,80 del precio (p5 a p95): bajo P^s ≈ 0,8 salen casi todas, y con el Brent observado de 2015-2016 desde el ancla de 2014 el zoom quiebra en 91,5 % a 97,8 % de las semillas. *Alternativa:* costos heterogéneos de los campos petroleros en el juego aparte (dato por buscar: costos de extracción de la ANH o de Ecopetrol); mientras tanto, P^s truncado y el canal declarado no válido bajo 0,8; si no alcanza, usar el zoom solo para estrés de tasas y spread.
- **La renta petrolera del fisco es nueva y frágil.** Con la elasticidad del MFMP en fracción del PIB (0,0466 % del PIB por dólar de caída), el déficit del zoom sube 2 a 3 puntos en 2015-2017 (exploración con rezago de 3 trimestres, por repetir); el observado subió de 2,41 % a 4,04 %. En 2026 la elasticidad de 2002-2018 da unas 3,5 veces el ingreso que implica el evento de Ormuz, y el FEPC invierte el signo. *Alternativa:* ε̃ por ancla: la del MFMP en 2010 y 2014; en 2026, intervalo sin evidencia y el FEPC con su paridad. Leer el recuadro 2.A del MFMP 2019 para separar dividendos de impuestos.
- **El mercado de deuda no está calibrado.** El peso de la tasa de EE. UU. tiene el signo contrario al de los datos; el tope de 4.000 pb es 3,7 veces el máximo observado; el precipicio está en BB− → B y no en el grado de inversión, cuyo escalón en el zoom es chico; la pendiente del spread frente al riesgo cambia de 79 a 513 pb por logit según el estado; parte del spread es prima de riesgo (un tercio según Longstaff y otros 2011), así que leer el spread como probabilidad la sobrestima. *Alternativa:* juego aparte calibrado con el bloque de deuda forzado y el EMBIG de 1998-2014, con 2015-2026 reservado; VIX y z^anc por ancla.
- **Las tasas en pesos del zoom son demasiado bajas.** La deuda nueva en pesos paga la tasa mundial más spread más un punto; la curva de TES pide 2,7 a 6,7 puntos de prima bruta (13,74 % a 10 años en nov-2026). *Alternativa:* ψ_dom por ancla desde los TES, menos el exceso de inflación esperada de M2.
- **La volatilidad de las reglas castiga cada reforma sin respaldo.** En la tabla de Steven, «reforma tributaria cada año» quiebra 74 % de las veces; Colombia tuvo leyes tributarias en 2012, 2014, 2016, 2018, 2019, 2021 y 2022 y su EMBIG promedió 202 pb con grado de inversión en 2011-2021. *Alternativa:* recalibrar c_v y el 0,4 del costo de capital con el EMBIG; mientras tanto, marcarlos sin evidencia (±50 %).
- **La respuesta del empleo formal a los aportes es exagerada.** Un punto de aportes baja el empleo formal manufacturero del zoom 4,9 % (θ = 0,35) o 2,7 % (θ = 1,4); Kugler y Kugler miden −0,27 % (lectura A) o unos −0,5 % (lectura B). Casi todo pasa por las importaciones (+2 puntos de participación por punto de aportes): θ no alcanza. *Alternativa:* en la prueba de estrés el zoom no aplica las palancas de la medida: solo arranca del estado fiscal que deja M2.
- **El paro de Steven es mucho más caro que los observados.** Un paro propio (h de 0,04 a 0,08, que decae 0,75 por trimestre) cuesta de 2,7 % a unos 7 % del PIB del primer año, frente a 0,25 a 0,51 % de los paros de 2013 y 2021, y Steven los dispara con probabilidad de hasta 0,25 por trimestre. *Alternativa:* paros forzados con h^paro calibrado (0,0072 a 0,0101); el paro propio se cuenta como fuente de deriva y se recalibra en el juego aparte con el visto bueno de Steven.
- **Una pandemia no tiene rebote en el zoom.** Con σ = 0,10 cuatro trimestres el PIB constante cae de 9 a 12 % y sigue 1,9 % abajo 19 trimestres después (salida irreversible de empresas; verificador); en los datos el PIB rebotó 10,8 % en 2021. *Alternativa:* leer la pandemia del zoom por el lado fiscal (déficit) y con a_san entre 0 y la cota; una entrada de empresas que recupere sería un cambio de regla.
- **Ejecutar menos mejora la caja.** Lo no ejecutado no se paga después (el zoom no tiene rezago presupuestal): con una ejecución de 0,56 en todas las partidas el default pasa de 40 % a 0 % (verificador). *Alternativa:* χ por partida de M3, casi 1 fuera de la inversión, y la prueba de ejecución con esos valores.
- **El pareo pierde correlación.** Con 400 semillas, un cambio mínimo (fuga de 0,02 en infraestructura) voltea 43 semillas y el error de la diferencia queda en 1,6 puntos (verificador). *Alternativa:* unas 4.000 semillas para resolver 1 punto, McNemar exacto con pocos discordantes, o azar por contador en una variante.
- **Desde 2026 el statu quo sin ajuste quiebra siempre (decidido el 8-dic: es la lectura principal).** Con deuda de 64,45 % y balance primario de −3,54 %, 100 % de default a 40 trimestres (mediana del primer default: trimestre 7; con la regla ilustrativa también 100 %, mediana 8); M9.37 pierde resolución. *Alternativa:* M9.38, el trimestre del primer default, es la lectura principal; la regla vigente es solo la línea de referencia (pregunta 3). Un trimestre de diferencia se resuelve con 400 semillas (ee de 0,1 a 0,13); el pareo sigue perdiendo correlación si cambia el número de empresas.
- **Definiciones fiscales distintas.** El recaudo de Steven es 22,5 % del PIB; el del GNC fue 16,3 % en 2025 (gasto de 22,69 % menos déficit de 6,35 %, cálculo con datos/colombia_historico.json); hay cuatro definiciones de deuda, y el fisco del zoom es consolidado (las regalías van a su recaudo). *Alternativa:* re-anclar con una sola definición (deuda bruta y balance primario del GNC), ajustar el recaudo con el balance primario, no con el nivel, y convertir la meta de deuda neta de la regla a bruta.
- **Acople de una sola vía.** Un default del zoom no cambia la violencia, la protesta ni el voto de M4 y M5 en esos 10 años. *Alternativa:* es a propósito: el zoom es una prueba de estrés, no un módulo acoplado.
- **Sin sector financiero.** No hay bancos que caigan con el soberano (doom loop). *Alternativa:* decisión D8 de la arquitectura.
- **Los pares fractales no tienen medición.** α, λ y H no están medidos en Colombia ni este documento cita uno de otro país: los parámetros de F1 y F2 son rango de sensibilidad (peldaño 5). Con 6 regiones y 5 sectores solo se podrían identificar α y λ juntos, y la memoria pide series trimestrales largas de informalidad regional que no hay. *Alternativa:* Neutro por defecto; se estiman con microdatos regionales (GEIH por área y rama) cuando lleguen; prueba de rechazo: si no le ganan a la norma de hoy fuera de muestra, quedan como sensibilidad.
- **A1 agrega azar sin dato, y M10 lo deja apagado hacia el zoom.** σ_e no tiene dispersión de episodios que lo calibre; ω cambia cada año en una corrida de 10 años, lo que agrega varianza a cada semilla y puede mover la compuerta; el recorte al rango rompe la media 1 del efecto cuando muerde (χ = 0,42 con σ = 0,5: de 0,421 a 0,447); y M10 clasifica todas las flechas hacia M9 como contables con σ = 0. *Alternativa:* A1 apagado (σ = 0) en la lectura principal y en la compuerta, prendido solo en el mapa de exploración (opción b); vuelve a 0 si no mejora la cobertura fuera de muestra.
- **La memoria larga cubre solo 40 trimestres, arranca de una historia plana y pesa poco.** K = 40 es toda la corrida y lo anterior al arranque vale el ancla; con los pesos de M10.F2 (caen como q^(δ−2)) los cuatro últimos trimestres suman 0,85 a 0,94 y la memoria casi no mueve la media con ρ_s = 0,371; un caso inestable (ρ_s = 1,2) solo baja de 78,6 % a 74,4 % de informalidad a t = 40 con δ = 0,4. *Alternativa:* K = 8 como sensibilidad, y la historia observada de la informalidad regional como pasado cuando haya serie trimestral.

## Preguntas para Edwin

Las dos preguntas de la versión del 5-dic quedaron decididas el 8-dic (`docs/DECISIONES-EDWIN.md`, preguntas 3 y 4 de las ecuaciones); no quedan abiertas.

**1 (decidida el 8-dic). En la prueba de estrés desde 2026 (y desde cualquier ancla de 2012 en adelante), ¿el statu quo del zoom lleva la regla fiscal vigente o se corre «sin ajuste», como en el juego de Steven?**

- **Ejemplo.** Desde 2026, con deuda de 64,5 % del PIB y balance primario de −3,5 %, el zoom sin ajuste quiebra en 100 % de las semillas antes de 10 años (exploración del 5-dic). Así, cualquier medida sale «igual» (100 % frente a 100 %) y solo se puede comparar cuándo llega el default. Con la regla prendida (ancla de deuda neta de 55 %, cláusula de escape hasta 2027), el statu quo deja de ser un default seguro y la diferencia pareada vuelve a medir algo, pero depende de cuánto cumple el gobierno la regla, que estima M2.
- **Opciones:**
  - (a) Statu quo con las reglas vigentes en cada ancla: la regla fiscal con su cláusula de escape y la reacción que estime M2.
  - (b) Statu quo sin ajuste, como en el juego de Steven, y comparar el trimestre del primer default.
  - (c) Las dos, con (a) como lectura principal y (b) como sensibilidad.
- **Recomendación:** (c). (a) es lo que de verdad rige en Colombia desde 2012, y (b) muestra cuánto pesa que la regla se cumpla. Hay que consultarlo con Steven, porque cambia qué significa «statu quo» en su laboratorio.
- **Decisión de Edwin (8-dic):** «La regla fiscal es solo una referencia.»
- **Cómo se aplica:** Lectura principal sin ajuste, comparando también el trimestre del primer default (M9.38); la regla fiscal se muestra como línea de referencia (`zoom.referencia_regla`). Es la opción (b) como lectura principal y la (a) como referencia: al revés de la recomendación (c), que ponía (a) como lectura principal y (b) como sensibilidad. Con la regla ilustrativa el statu quo desde 2026 sigue quebrando en 100 % de las semillas (mediana del primer default: trimestre 8 frente a 7), así que no habría devuelto resolución a M9.37 (con la reacción real que estime M2 y la cláusula de escape podría ser distinto: no se midió).

**2 (decidida el 8-dic). ¿La compuerta 4 (menos de 20 % de default a 40 trimestres en cada ancla) se juzga con el valor medido o con el límite superior de su intervalo de 95 %?**

- **Ejemplo.** Con 200 semillas por ancla, un default medido de 17 % tiene un intervalo de 95 % de 11,8 % a 22,2 %: pasa con el valor medido y no con el límite superior. Uno de 15 % va de 10,0 % a 19,9 %: pasa con las dos lecturas. Con la lectura del valor medido, un zoom cuyo default real es de 20 % pasaría la compuerta cerca de la mitad de las veces.
- **Opciones:**
  - (a) El valor medido, como dice hoy la arquitectura.
  - (b) El límite superior del intervalo de 95 % por debajo de 20 % (con 200 semillas, un medido de unos 15 % o menos).
  - (c) El valor medido, pero con 1.000 semillas por ancla (intervalo de unos ±2,5 puntos).
- **Recomendación:** (b). Es la única lectura en la que pasar la compuerta muestra que el default está por debajo de 20 %, y con 1.000 semillas por ancla (unos 8 s de cómputo) la exigencia baja a un medido de unos 17,5 %.
- **Decisión de Edwin (8-dic):** El límite superior del intervalo de 95 %.
- **Cómo se aplica:** La compuerta 4 pasa si el límite superior (Wald) queda por debajo de 20 %: un medido de 15 % o menos con 200 semillas, 16,25 % con 400 y 17,6 % con 1.000 (Wilson y Clopper-Pearson, 1 a 2 puntos más estrictos con 200). Se recomienda correrla con 1.000 semillas por ancla.

## Verificación

Tres verificadores independientes revisaron este motor el 5-dic con tres lentes (matemática, evidencia y choques y acople). La tabla dice qué encontró cada uno y qué se hizo. Donde dos lentes vieron lo mismo va una sola fila. Antes de aplicar se revisó la evidencia: se repitieron sus réplicas (mercado de deuda, AR(1) de promedios anuales) y se recalcularon con los datos de H7 las cifras del EMBIG por ventana, las pendientes frente al VIX y el Tesoro, el exceso del VIX en las crisis y el costo de paros chicos en la copia del motor. Los guiones están fuera del repo, en la carpeta de trabajo de esta tarea.

| Hallazgo | Lente | Gravedad | Qué se hizo |
|---|---|---|---|
| M9.22 y M9.25 restaban el recorte dos veces, y aust no estaba definido | matemática | alta | Aplicado: nec_t ya no resta el recorte (D^pre); el recorte se resta una vez, en F_t, y el déficit reportado es D^pre − rec. aus_t es el estado persistente (máximo de 0,5·aus_t−1 y aus^rec_t): G^disc usa aus_t−1, M9.17 los dos factores y M9.19 y M9.34 aus_t, como en el código. |
| M9.21 mezclaba unidades (billones por dólar multiplicados por Y^T) y dos años de precios | matemática, evidencia, choques y acople | alta | Aplicado: ε̃ = ε dividida por el PIB nominal del año de la cifra (0,429 y 0,261 sobre 920,5 billones de 2017, DANE; 0,42 sobre unos 1.940 de 2026), en fracción del PIB anual por dólar, con Y^T trimestral; el término usa solo el Brent B_t, no la mezcla P^s; ±30 % sin evidencia; peldaño 4. |
| La serie del EMBIG tenía tres roles y la calibración invadía 2015-2026: los 202 pb calibraban c_0 y validaban; s̄ y la cola salían del mismo periodo | evidencia, choques y acople, matemática | alta | Aplicado con cálculo propio sobre las series diarias de H7, que reproduce sus cifras exactas: calibración solo con 1998-2014 (162 pb con grado de inversión en 2011-2014 y 392 sin él; p99 de 928 y máximo de 1.076 para s̄; 8,3 pb por punto de VIX con el Tesoro a 5 años) y validación solo con 2015-2026 (225 y 323 pb; máximo de 522; 5,0 pb por punto de VIX). |
| Doble conteo del impuesto petrolero: ε incluye impuestos y el zoom ya cobra renta y regalías a sus mineras | evidencia, choques y acople | media | Aplicado: con T^pet prendido la renta de las empresas mineras sale de T_t (ι^pet); las regalías siguen, porque no están en ε (van al SGR, no al GNC). La parte de dividendos (212 + 217 y 145 + 116) no está rotulada en la ficha: queda por leer el recuadro 2.A. |
| «La elasticidad vale para ±51 USD» | evidencia | media | No aplicado tal cual: ese número es el tamaño de un contrafactual (exceso de 51 dólares sobre 2015-2018 en la síntesis), no un rango de validez del MFMP. Se escribe lo que sí dice la ficha: promedio de 2002-2018, no lineal ni constante; usarla para caídas de 47 a 55 dólares es extrapolación. |
| ε^F de 2026 se aplicaba en todas las anclas y solo al alza | evidencia, choques y acople | media | Aplicado: solo en el ancla de 2026; el FEPC se mide frente a la paridad local (unos 68 dólares, 100 − 13,5/0,42, supuesto) y contra el déficit del ancla, sin superávit bajo la paridad (sin cifra). |
| El chequeo de Ormuz no cuadra con los ε | matemática | alta | Aplicado: con ε̃⁺ el alza de 69,1 a 100 dólares daría +0,88 % del PIB, unas 3,5 veces el +0,24 % del evento; en el ancla de 2026, ε̃⁺ va como intervalo sin evidencia (0,00008 a 0,000284) y Ormuz queda como coherencia. |
| El riesgo es lineal en el nivel de P^s: un boom puede borrar la deuda | matemática | media | Aplicado en parte: P^s se trunca a [0,25; 3] en escenario, sin tocar la regla de Steven (en neutro no se trunca y no muerde). No se cambió −c_P(P^s − 1) por −c_P·ln P^s: sería cambiar una regla de Steven, y el juego aparte solo cambia parámetros; queda como alternativa si Steven la acepta. |
| ρ_P y σ_P se llevaron de anual a trimestral como si el dato anual fuera puntual (el Pink Sheet es promedio anual) | matemática, evidencia | media | Aplicado con cálculo propio de los momentos de los promedios anuales, que confirma el 0,916 / 0,950 / 0,981 y 0,183 / 0,209 / 0,221 del verificador con el objetivo nominal (el 0,23 de la lente de evidencia es 0,221). Como el dueño del proceso es M1 y el zoom lee precios reales, se usan sus objetivos: ρ_P 0,893 / 0,937 / 0,981 y σ_P 0,172 / 0,187 / 0,211, por pares, con la desviación estacionaria. |
| Dos dueños de los procesos en modo escenario (M1 y M9) y deriva medida solo con el AR(1) de Steven | choques y acople | media | Aplicado: M1 es el dueño y M9 lee sus procesos llevados a trimestre (rol «entrada de M1»); la deriva se mide también con los procesos de M1 y con φ = 1 (raíz unitaria). |
| c_V no se identifica con una pendiente: el mercado de deuda tiene un escalón, y está en BB− → B, no en el grado de inversión | matemática | media | Aplicado: se repitió la réplica del verificador (pendientes de 79 a 513 pb por logit; salto de 424 a 3.316 pb entre BB− y B). c_V va con intervalo sin evidencia de 0,016 a 0,105 y se calibra con el bloque de deuda forzado; se corrigió el texto de M9.27; la validación de 2021 pasó a medir un escalón chico; s̄ se reporta con el colchón. |
| El spread no es estado: las anclas de 172, 196 y 198 pb no se cumplen en t = 1 | matemática | media | Aplicado: z^anc por ancla, que decae con 0,95 (el decaimiento de la reputación de Steven, para no agregar parámetros), y spread previo igual al EMBIG del ancla. |
| El paro de Steven cuesta unas 10 veces su ancla y la nota decía que el paro forzado «usa el mismo h_t» | matemática, evidencia | media | Aplicado con medición propia: el paro decae con la regla de Steven, así que el costo no escala lineal y se midió directo (400 semillas): h^paro = 0,0072 / 0,0097 / 0,0101, no 0,0055-0,008. El paro de Steven es de 5 a 28 veces más caro que lo observado (fuente de deriva). Se quitó «usa el mismo h_t». |
| El ancla del costo de los paros (0,4 / 0,5 / 0,6 % del PIB) tenía fuentes y cuentas mal puestas | evidencia, choques y acople | media | Aplicado y corregido más allá del hallazgo: la cifra de 2013 es de Anif citada por el CINEP (`cinep-informe-luchas-2013`) y 1,8 billones son 0,25 % del PIB del DANE, no 0,4 %; 4,8 a 6,1 billones de 2021 son 0,40 a 0,51 % de 1.193 billones, no 0,5-0,6 %. Es el costo de un episodio; el central es el punto medio de 2021; más de 10 billones, solo sensibilidad; el paro de 2021 pasa a anclaje. La matriz y M2 conservan 0,4 / 0,5 / 0,6: hay que corregirlos allá. |
| Choque sanitario: sin intervalo, acumulación de 2,5 veces en el estado, sin rebote, exposición uniforme | matemática | media | Aplicado: σ^eff como superposición; a_san de 0 a 0,12, derivado del zoom; el rezago dice que no hay rebote; la exposición uniforme queda dicha como supuesto. |
| a_san se ajustaba a −0,11, una cota de 2020 que mezcla el choque mundial, y la COVID validaba lo mismo | evidencia, choques y acople | media | Aplicado: a_san se recorre de 0 a la cota; m va como cota, peldaño 5, citando a F20; la COVID valida solo el déficit; se agregó el lado fiscal (g^emerg y la cláusula de escape de M2) y el cruce `sanitario.fiscal`. |
| g_M y g_LF no se identifican juntos; g_M hace dos oficios; falta la deriva de productividad g_A | matemática | media | Aplicado: g_A como libre del juego aparte (con el sí de Steven) y ĝ^T separado en M9.16; cinco libres con su cuenta de criterios; si Steven no acepta, la tendencia del desempleo se publica como patrón fallido. |
| θ no se identifica con el objetivo de Kugler y Kugler, y la unidad del objetivo tiene dos lecturas | matemática, evidencia | media | Aplicado: θ queda en 0,35 como supuesto no identificado (peldaño 5); se escriben las dos lecturas (−0,27 % y unos −0,5 %); 1,4 va marcado de exploración; sale de la tabla de calibración y el patrón 11 sigue como validación. |
| M9.23: faltaba pb_0, había circularidad, ρ_B = 0 no apaga, sin condición de Bohn, unidades sin decir, neutros nulos | matemática | media | Aplicado: pb^pre antes del recorte y b_t del trimestre; filas para pb_0, v y c̄, con neutro 0 explícito en v y c̄; condición de estabilidad y tope de unos 2,9 % del PIB. |
| ρ_B ya tiene intervalo en M2 | evidencia | media | Aplicado: −0,052 / 0,009 / 0,07 de M2, no el [0; 0,5] de la lente matemática, porque hay estimación; con el central la regla no estabiliza la deuda (umbral de 0,017). |
| b* es deuda neta y el zoom lleva deuda bruta; ancla y límite mezclados en una fila | evidencia | media | Aplicado: la regla usa b* + (bruta − neta) del año ancla, con las dos de M2; ancla (0,55) y límite (0,71) en filas separadas. |
| Filas con «—» sin el intervalo que pide la regla 5 | matemática, evidencia | media | Aplicado: intervalos marcados en todas las filas que lo admiten (c_V, a_san, h^paro, v, c̄, L, κ_δ; z^anc se despeja), ±50 % para los supuestos de Steven y ±30 % para las ε. No se tomó el ±100 % de la lente de evidencia: llega a 0, que apaga el canal (regla 5: sin estudio no es cero). Las cifras que da otro motor por ancla quedan con «—» y su dueño. |
| Constantes que deciden la reacción a los choques no tenían fila (c_P, c_a, c_π, r*_0, ω, m, traspasos al tipo de cambio, Ḡ^rig, V̄_crisis, 0,2 en default) | evidencia, choques y acople | media | Aplicado: una fila por constante; μ_r con H7 §4.6; V̄_crisis = 9,8 puntos, calculado con el VIX de 1998, 2008 y 2020. |
| χ_k: un solo rango de la inversión aplicado a todas las partidas; la fila se contradecía; ejecutar menos mejora la caja | matemática, evidencia | media | Aplicado: χ por partida, de la tabla de M3 (transporte 0,42-0,92; educación 0,94-1,00; salud 0,93-0,99; policía 0,88-0,99; inclusión social 0,72-0,96; bomberos 0,77), «obligado sobre apropiado (ejecución en caja de M3)»; se advierte que lo no ejecutado no se paga después. |
| Unidades de tiempo mezcladas (intereses, identidad de la deuda, inflación trimestral y anual, π* y π^w) | matemática | media | Aplicado: intereses con tasa sobre 4, identidad trimestral, π^A en M9.19, M9.26, M9.30 y M9.34, π^q en M9.33, π* anual distinto de π^w. |
| La identidad lineal permitía deuda negativa (falta la recompra) | matemática | media | Aplicado en M9.25, con las tasas medias sin cambio en esa rama. |
| Constantes de spread en default (0,15; 0,25; 0,06) sin documentar | matemática | media | Aplicado: filas de parámetros y un complemento, con el salto de 8 a 10 puntos de devaluación al entrar en default. |
| El pareo pierde correlación y la compuerta 4 decide con el valor puntual | matemática | media | Aplicado: McNemar exacto con n10 + n01 < 25; unas 4.000 semillas para 1 punto; azar por contador como alternativa fuera de la huella. La lectura de la compuerta pasa a Edwin (pregunta 2), con la recomendación del límite superior. |
| La minería responde con un escalón y su exposición no se re-ancla | matemática | media | Aplicado en parte: el escalón y su invalidez bajo P^s ≈ 0,8 quedan dichos, y los costos heterogéneos siguen como alternativa. No se pesó el sector por la participación del petróleo en las exportaciones: el 8 % es su peso en el mercado del zoom y lo que se re-ancla es el PIB minero del año; las exportaciones ya pesan el índice P^s (M1.30). |
| Choques naturales incompletos: δ_r sin ligar al daño, L sin fila, Δπ sin ecuación, intensidades como rango | matemática | media | Aplicado: δ_r = κ_δ·daño/PIB regional, L en trimestres, u^Niño en M9.33 escalado por la inercia, e intensidad separada de incertidumbre. |
| Cinco entradas no figuran en las salidas de su emisor (rigor, reglas, cláusula de escape, paros y reformas) | choques y acople | media | Aplicado: filas por variable y dueño; rigor, reglas, paros y decisiones de política como pedidos nuevos a M1; cláusula de escape de M2; paros y reformas por M1 y no por M5. La etiqueta de la arista M1 → M9 en datos_pagina.json no se tocó (es otro archivo). |
| Puente: neutro contradictorio con M1, LCF sin años de anclas, conversión pendiente, préstamos de política sin ecuación | evidencia, choques y acople | media | Aplicado: «sin serie» = 0,04 y se pide a M1 el neutro «ausente»; β̄ fijo en la corrida = (LCF + préstamos de política del BM y el BID) / PIB en dólares del ancla; serie de la LCF por año, sin 2010-2015 en el catálogo (intervalo de 1,7 a 6,4 % del PIB, con TRM supuesta). Las cifras del BID sí están en las notas del catálogo (la lente decía que no). El 17.200 constante de M1 se señala para M1. |
| Eventos de validación que no pueden validar (anteriores al ancla, en la ventana de calibración, fuente del insumo o anclaje) | evidencia, choques y acople | media | Aplicado: fuera la crisis de 2008-2009, la recuperación de 2011, la LCF, el paro de 2021 y el 21N; la caída de 2014-2016 pasa a anclaje del canal petrolero; 2021 se marca como caso confundido. No se tomó la bonanza de 2010-2014 como validación: también cae en la ventana 2002-2018 de ε. |
| Eventos de validación sin criterio; las rebajas de 2025-2026 van en contra del mecanismo | choques y acople | media | Aplicado: filas con criterio y regla de rechazo para las rebajas de 2025-2026 (caso en contra), las tasas de 2022-2023, el FEPC de 2022, la valoración de 2025, el paro corto de 2024 y la pandemia. |
| Variables compartidas sin espacio de nombres | choques y acople | media | Aplicado: nombres `zoom.*` en las salidas y un párrafo para el contrato (`embig_obs` es de M1). |
| No había pruebas de estrés estándar | choques y acople | media | Aplicado: tabla de seis pruebas con tamaños de datos (Brent −47 % y −55 %; Tesoro +3,54 puntos; VIX +36; β̄ = 0; paro nacional; pandemia), duración y dueño. |
| Faltaban tres de los catorce cruces de economía y fisco, sin decir si era decisión u olvido | choques y acople | media | Aplicado: tabla de los catorce cruces con «término propio», «por otro motor» o «no aplica». |
| Tecnología: nivel fijo, cadena abierta con M6, estimandos mezclados, clase distinta de la matriz | evidencia, choques y acople | media | Aplicado: rango duplicado 0,036 / 0,074 / 0,166, como en M2 y M6, con los estimandos aclarados; clase «propio», como la matriz; nota de la DIAN; pedido a M6 con unidad y neutro; se dice que una adopción posterior al ancla no entra. |
| Ideas y movimientos: faltaba la ruta de opinión y legitimidad; ρ_s fijo sin decirlo | choques y acople | media | Aplicado: ideas → legitimidad (M6) → c^moral con un año de rezago; ρ_s fijo como la parte del constructo social que el zoom no mueve; los cruces de opinión, nombrados. |
| ρ_s duplicaba los pares de M6 con otro peldaño y otro rol | evidencia | media | Aplicado: ρ_s es el ρ_rec de M6 (0,247 / 0,371 / 0,392, peldaño 2, un solo registro); M6 da el nivel en el ancla y M9 la desviación en los 40 trimestres; páginas 26-27; se agrega la condición ρ_s < 1 (lente matemática, baja). |
| Más de siete puntos de enganche, y la verificación fuera de neutro no cubría los choques de Edwin | choques y acople | media | Aplicado: una sola función de choques por trimestre y tres puntos de lectura extra declarados para el sí de Steven; el documento dice que el rigor, el paro forzado, los gastos con fecha y los choques naturales no se implementaron en la copia. |
| ψ_dom contaba la inflación esperada dos veces y sus «bajo / central / alto» eran tres anclas | evidencia, matemática | media | Aplicado: prima bruta por ancla y ψ_dom = prima bruta − exceso de inflación esperada de M2, sin cifra hasta entonces (±1 punto); EMBIG del mismo mes en 2026 (6,58); tasas iniciales con una regla explícita. |
| c_r y c_V: el mismo dato con dos peldaños, el Tesoro a 10 años, sin conversión de pb a logit | evidencia | media | Aplicado: la pendiente es un dato (peldaño 1, patrón de calibración) y el coeficiente es libre (peldaño 4); pendientes de 1998-2014 con el Tesoro a 5 años; conversión por la pendiente local del zoom; c_r sin evidencia de signo. |
| g_LF se rotulaba ancla de peldaño 1 con un proxy y un rango más estrecho que el observado | evidencia | media | Aplicado: proxy con la población, peldaño 2, rango observado de 0,0022 a 0,0046 por trimestre; se explica el neutro. |
| Rutas dobles o mal atribuidas: informalidad, crimen y rigidez | choques y acople | baja | Aplicado: informalidad directa de M6; K_r0 = 1,3 − S_r0 siempre; rigidez de M2, su dueño, que M3 lee. |
| Anclas de mercado sin fila de entrada | choques y acople | baja | Aplicado: fila nueva con dueños M1 y M2. |
| Salidas «mismo año» frente a «fuera del paso» de M10 | choques y acople | baja | Aplicado: «mismo año (paso 10), solo cuando se pide», con nota sobre el diagrama. |
| Símbolos con dos significados | matemática, choques y acople | baja | Aplicado en parte: σ_r*, ρ_r*, μ_r, λ^q, p^mud, χ^def, κ^rec, g^recons, ζ, aus, Y^A, Y^T y z^anc; e_i y e_t, β y G aclarados en la tabla de estado. No se renombró r*: se aclara que es la tasa del zoom y que en M1 es la de la Fed. |
| Detalles de Steven que cambian resultados y no estaban escritos | matemática | baja | Aplicado: sección de complementos (mandatos, llegada de prestamistas, déficit suavizado, mora, spread en default, migración interna, cotas y holdouts), y en las ecuaciones p^epid con tope 1, las recursiones de σ y del paro, g_t, h_i = 0,25, el piso de 50 % en la reestructuración y la recuperación. |
| Rezagos y formas sin cerrar: B_t−4 en el arranque, rezago de 3 en la copia, FEPC asimétrico, precio real contra dólares nominales, plazo de la tasa | matemática, choques y acople | baja | Aplicado: los cuatro trimestres previos al ancla son los observados; la cifra de 2015-2017 queda marcada para repetir; el FEPC sin superávit se declara supuesto; B̄(B − 1) queda en dólares del ancla; el plazo de 24 trimestres se contrasta con la matriz. |
| Faltaban las medias de largo plazo de la tasa y del precio | matemática | baja | Aplicado para la tasa (μ_r) y el centrado de z en la tasa del ancla. Para el precio no se agregó μ_P: su media de largo plazo por ancla está por calcular con el Pink Sheet, y queda dicho. |
| El neutro de Steven queda fuera del rango en varias filas | matemática | baja | Aplicado: marca en esas filas y Morris alrededor del central. |
| M9.10 sin definiciones y φ sin condición | matemática | baja | Aplicado: Ā_q, ḡ_A, la condición del lazo y φ hasta 0,5. |
| Artificios: el número de prestamistas y el spread de 10⁻¹³ | matemática | baja | Aplicado. |
| Terremoto de 2026: el denominador era el PIB de Steven y el bajo se atribuía al PNUD | evidencia, choques y acople | baja | Aplicado y corregido: el 2,3 % es de las Bases del PND 2026 (daños y pérdidas), no del PNUD; el alto es 54 / 1.940 ≈ 2,8 %. |
| El Niño: bajo, central y alto eran intensidades, y el peldaño no se podía verificar | evidencia, choques y acople, matemática | baja | Aplicado: etiquetas de intensidad y peldaño 2 con la nota de que no se pudo verificar. |
| Citas incompletas: σ_r, los 35 días, el BID, la EAD, los TES, el +103 | evidencia, choques y acople | baja | Aplicado: fondos federales con su id; los días salen de M9 (no entran a ninguna ecuación); BID en las notas del catálogo; EAD como promedios anuales de datos/politica_gobernabilidad.json; TES y +103 de H7 §4.7 y §4.3. |
| El ancho de c^M6 usaba el sector equivocado | evidencia | baja | Aplicado: manufactura (λ = 0,45) y 10,5 a 12,5 puntos: ±0,039. |
| M9.6 y M9.15 rotuladas «identidad» con pesos de Steven | evidencia | baja | Aplicado: «definición» de peldaño 5, con filas para 0,25, 0,4 y s. |

Además:

- Se leyeron `docs/ARQUITECTURA-MOTOR.md`, `docs/CHOQUES-MOTOR.md`, `docs/FUENTES-MOTOR.md`, `docs/DIAGNOSTICO-MOTOR.md`, `docs/MODELO.md`, `src/model.js`, `src/debt.js`, `src/config.js`, `src/rng.js`, `src/cournot.js`, `src/experiments.js`, `tools/regresion.js`, `datos/matriz_choques.json`, `datos/choques_historicos.json`, `datos/catalogo_fuentes.json`, `datos/colombia_historico.json`, `datos/wdi_wgi.json`, `datos/politica_gobernabilidad.json`, las fichas T03, T05, T06, T07 y T09, las secciones 9, 11 y 12 de las fichas de plan de 2010 a 2026, la nota H7, las especificaciones de M1 a M6 y M10 y `datos_pagina.json` del diagrama.
- `node tools/regresion.js` pasa sobre `src/` sin cambios. En una copia del motor fuera del repo, con los enganches 1 a 7 de entonces, el observador y los coeficientes de `debt.js` como parámetros, la huella sale idéntica; los enganches que agrega esta versión quedan por probar.
- Las exploraciones (deriva, anclas, petróleo, aportes y observador) y las mediciones de esta corrección se corrieron en copias fuera del repo; los guiones están en la carpeta de trabajo de esta tarea.
- `datos/motores/M9.json` se generó desde la misma fuente que este documento y se comprobó que parsea y que su LaTeX tiene llaves y entornos balanceados.

## Integración (5-dic-2026)

Cambios de contrato que hizo la integración de los motores (detalle en `docs/ECUACIONES-MOTORES.md` y `datos/ecuaciones_motores.json`):

- Pedidos a M1 y M2 ya atendidos; el paro viene de M5; la detección por tecnología no tiene productor.

## Cambios del 8-dic

> 8-dic-2026 · La decisión D1 y las preguntas 3 y 4 de Edwin (`docs/DECISIONES-EDWIN.md`) y sus dos pedidos nuevos (acople con peso aleatorio y copia de conductas con modelos fractales), aplicados al zoom, con F2 y A1 en la forma canónica de M10 (`docs/motores/M10-coordinador.md`, M10.A1 y M10.F2). Las pruebas se hicieron en una copia del motor fuera del repo.

### Qué cambió, por qué y con qué decisión

- **D1 · el motor actual, solo como prueba.** El zoom queda como prueba de estrés aparte, siempre en pareja con su statu quo, y no como base de ninguna respuesta (encabezado y «Qué resuelve»). No cambia ninguna regla de Steven. Decisión D1 de Edwin.
- **Pregunta 3 · la regla fiscal es solo una referencia.** La lectura principal desde 2026 va sin ajuste y compara el trimestre del primer default (M9.38, salida `zoom.trimestre_default`); la regla corre en una línea de referencia (`zoom.referencia_regla`). Por qué: sin ajuste el statu quo quiebra en 100 % de las semillas (mediana del primer default: trimestre 7) y con la regla ilustrativa también (mediana 8), así que M9.37 da 0 en los dos casos y solo M9.38 mide (+1,63 trimestres por un punto más de recaudo, ee 0,13; exploración del 8-dic, 400 semillas). Cambian el enganche 7, la serie de reglas de M1, las salidas, la validación, la debilidad de 2026, el paso 4 de la corrección de la deriva y las preguntas.
- **Pregunta 4 · la compuerta 4 con el límite superior.** Regla con fórmula (Wald de 95 %: $\hat p+1{,}96\sqrt{\hat p(1-\hat p)/N}<0{,}20$): pide un medido de 15 % o menos con 200 semillas, 16,25 % con 400 y 17,6 % con 1.000 (Wilson y Clopper-Pearson, 1 a 2 puntos más estrictos con 200). Con el límite superior un zoom con default real de 20 % pasa 3 a 4 de cada 100 veces; con el valor medido, casi la mitad. Se corre con 1.000 semillas por ancla y con A1 apagado. Cambian la validación, «Qué haría rechazar el motor», el paso 5 de la deriva y las preguntas.
- **Norma social con pares en varias escalas (F1, M9.39) y memoria larga (F2, M9.40).** M9.7 pasa de $\rho_s(\bar e_{r,t-1}-\bar e_{r,0})$ a $\rho_s D^{\text{nor}}_{r(i),k(i),t}$. F1: los pares son las empresas de la misma región y, con λ > 0, del mismo sector, con un peso que cae como $(d+d_0)^{-\alpha}$ según los saltos entre regiones y el cambio de sector. F2: la norma que se copia es un promedio de los últimos K trimestres con los pesos $\tilde w_q$ del Bass de orden fraccional de M10.F2, que M10 define para «lo que se copia» (caen como $q^{\delta-2}$, con $\delta=H-\tfrac12$); los $\pi_k(\delta)$ del ARFIMA(1, δ, 0) son para estados con AR(1) propio y no se usan aquí. Los pesos suman 1, así que no cambian los equilibrios, solo el reparto y el camino. Por qué: pedido de Edwin del 8-dic (copia de conductas con influencia autosimilar y memoria larga); la versión de hoy queda como caso particular (1/α = 0, λ = 0, δ = 0).
- **A1 en las entradas de M2 a M6 (M9.41), con la forma canónica de M10.A1.** Ocho enlaces de conducta (ejecución y fuga de M3; seguridad y extorsión de M4; aprobación y paro de M5; costo de incumplir de M6; reacción fiscal de M2) reciben $h_e(v^{\text{rec}})=h_e(v^0)+\omega_e[h_e(v)-h_e(v^0)]$, con $\kappa=B/(1-\pi)$ y $B\sim\text{Bernoulli}(1-\pi)$ (media de ω exactamente 1), escala $h_e$ de identidad con recorte al rango de la variable (una variable discreta no se pondera: el paro entra como $h^{paro}\omega_e$) y ω sorteado una vez por año de la corrida con generador propio y pareado entre la medida y el statu quo; el resto de lo que llega de M2 a M6 es contable y queda con σ = 0 siempre (tabla en «Entradas y salidas»). Neutro: σ = 0 y π = 0. Por qué: pedido de Edwin del 8-dic (acople con peso aleatorio). **Conflicto abierto:** M10 deja todas las flechas hacia M9 en σ = 0 (ver «Para la integración»).
- **Parámetros nuevos (10 filas, ninguna libre):** α^nor, λ^nor y δ^nor (rango de sensibilidad, peldaño 5), K^nor (decisión de análisis, 5), d_0 (estructura, 5), g_rq (supuesto, 5) y σ_e, φ^ω_e, π^ω_e y ρ^ω_c (exploración, 5). ρ_s no cambia de valor ni de rol, solo pasa a multiplicar $D^{\text{nor}}$; su peldaño pasa de 2 a 3 (por analogía), como lo declara M6 para el mismo ρ_rec: el juego de bienes comunes de las veredas no es de impuestos ni de empleo.
- **Texto nuevo:** M9.38 a M9.41; tabla de A1 en «Entradas y salidas»; dos salidas nuevas (`zoom.referencia_regla`, `zoom.pesos_a1`); tres filas de validación (primer default desde 2026, rechazo de F1 y F2, rechazo de A1); tres debilidades nuevas y una reescrita; subsección «Primer default desde 2026, norma social y compuerta (exploración del 8-dic)»; preguntas 1 y 2 marcadas como decididas.
- **Lo que no cambió:** `src/` (el repo no se tocó: `git status --short src` vacío y `node tools/regresion.js` dice «Sin regresión»), las reglas de Steven, los cinco libres del juego aparte, los demás documentos.

### Revisión propia

- **Dimensiones y unidades.** $P_{r,k,t}$, $D^{\text{nor}}$ y $\bar e$ son fracciones del empleo (sin unidad); $\rho_s$ es «puntos de informalidad propia por punto de los pares», así que $\rho_s D^{\text{nor}}$ queda en fracción como $e^*_i$. $d$ y $g_{rq}$ están en saltos entre regiones, $\alpha$, $\delta$ y los $\tilde w_q$ no tienen unidad, $K^{\text{nor}}$ está en trimestres (M9 es trimestral; en M6 es anual), $\Delta\tau$ en trimestres, $\omega_e$ no tiene unidad y $v^{\text{rec}}$ queda en la unidad de $v$.
- **Cotas.** Los pesos de F1 son no negativos y suman 1, así que $P\in[\min\bar e,\max\bar e]\subset[0,1]$; los $\tilde w_q$ son positivos, decrecen (monótonos) y suman 1 (error de $10^{-12}$ en la copia; mínimo de $8\cdot10^{-4}$ con δ = 0,4), luego $D^{\text{nor}}\in[-1,1]$. $\omega_e\ge0$ y su media es 1 con y sin cortes (0,9987 con π = 0 y σ = 0,3; 0,9984 con π = 0,1 y 0,9987 con π = 0,3, sobre 400.000 sorteos). El recorte al rango de la variable rompe la media 1 del efecto cuando muerde: solo ocurre con $\chi_k$ bajo (0,42) y σ ≥ 0,3 (2,4 a 11,6 % de los años; la media de $\chi^{\text{rec}}$ sube de 0,42 a 0,424-0,458); con $\chi\ge0{,}83$ no actúa. $\delta<\tfrac12$ es el dominio del Bass fraccional. Con $\rho_s<1$ la norma no lleva a las esquinas en ninguna de las siete configuraciones probadas (9 a 13 % de las empresas en su tope, frente a 8,6 % sin pares); con $\rho_s=1{,}2$ y sin memoria, 26 %.
- **Identificabilidad.** α, λ, H (δ), σ_e, φ^ω_e, π^ω_e y ρ^ω_c no se identifican con ningún dato de hoy: no hay patrón que los mueva, así que son supuestos o rangos de sensibilidad y no suman libres (M9 sigue con cinco: g_M, g_A, c_0, c_V y c_r, unos catorce criterios). F1 reparte la influencia y no la amplifica (pesos que suman 1): α y ρ_s solo se separarían con datos de informalidad por región y por rama, y con 6 regiones y 5 sectores solo α y λ juntos. Los parámetros efectivos que agrega esta versión son 0.
- **El neutro devuelve lo de hoy, en dos niveles.** (1) ρ_s = 0: con F1 y F2 fuera de neutro la historia completa (`w.hist` y `w.outcome`, hash por semilla) es idéntica a ρ_s = 0 y a la huella: 40 semillas × 40 trimestres, y `node tools/regresion.js` en la copia da «Sin regresión». (2) ρ_s = 0,371 con 1/α = 0, λ = 0 y δ = 0: idéntica bit a bit a la fórmula del 5-dic, por el atajo y por el camino general (pesos (1, 0, …)), en las mismas 40 semillas. Con F1 o F2 fuera de neutro la partida cambia (α, λ, δ por separado y juntos).
- **A1.** Con σ = 0 y π = 0 la historia completa es idéntica con cuatro enlaces fuera de neutro (ejecución, fuga, costo de M6 y extorsión), con φ de 0,5 y de 0,9, 30 semillas, con y sin el ancla de 2026 (el interruptor de M10.A1 devuelve $v$ sin pasar por la escala cuando ω = 1); con σ = 0,5 y π = 0,1 pero entradas neutras también (A1 no consume `w.rng`); con σ = 0,3 o con cortes la partida cambia. Los ω de la misma semilla son idénticos en la corrida de la medida y en la del statu quo (pareo), distintos entre semillas; autocorrelación de $\ln\omega_e$ medida 0,500 y 0,899 (φ = 0,5 y 0,9) y correlación entre enlaces del mismo motor 0,299 y 0,500 (ρ_c = 0,3 y 0,5), también en el año del ancla.
- **F2.** Con δ = 0 los pesos son $(1,0,0,\dots)$ exactos; con δ > 0 son positivos, suman 1 y caen como $q^{\delta-2}$ (razón $\tilde w_{20}/\tilde w_{10}$ = 0,298 con δ = 0,3 frente a $2^{\delta-2}$ = 0,308). Pesos medidos: δ = 0,2: $\tilde w_1$ = 0,81, cuatro últimos 0,94; δ = 0,4: 0,63 y 0,85 (con K = 8: 0,83 y 0,97; 0,69 y 0,93).
- **KaTeX, JSON y archivos.** `katex_check.cjs` sobre el .md y el .json: 705 expresiones probadas (eran 325 antes de esta versión), 0 errores. El JSON parsea; el .md y el .json no tienen BOM ni retornos de carro; el .md y el .json dicen lo mismo en todo lo que se tocó (las dos salen de las mismas cadenas, `textos.py` y `cambios.py` de la carpeta de trabajo).
- **Lo que no se probó.** Seguridad inicial, aprobación, paro y ρ_B con A1 (no están en la copia); F1 y F2 con las anclas de 2010 y 2014; la prueba de rechazo fuera de muestra (necesita la GEIH por área y rama, por calcular); los enganches del 5-dic que la copia no tenía (z^anc, σ^eff, paro forzado, gastos con fecha, choques naturales, ι^pet y truncado del precio) siguen por repetir. Las cifras de la exploración son de una copia fuera del repo y orientan, no deciden.

### Para la integración

- **Variables nuevas (dueño M9, salen a M10, mismo año, paso 11, «solo cuando se pide»):** `zoom.referencia_regla` y `zoom.pesos_a1`. Cambian de lectura `zoom.trimestre_default` (principal desde las anclas donde el statu quo quiebra siempre) y `zoom.deriva` (con su límite superior).
- **Flechas nuevas:** ninguna entre motores. A1 usa las que ya existen, M2 → M9 (ρ_B), M3 → M9 (χ_k, f_k), M4 → M9 (S_r0, X_r), M5 → M9 (aprobación y paro) y M6 → M9 (c^M6), y las marca como de conducta; el resto de M2 a M6 hacia M9 es contable (σ = 0). Momento: el del contrato (mismo año, paso 11); ω_e se sortea por año dentro de la corrida, y nada vuelve a la cadena. M10 debe entregar la semilla y los σ_e.
- **ECUACIONES-MOTORES.md y datos/ecuaciones_motores.json:** sección 9, preguntas 3 y 4 decididas; sección 7, M9 sigue con 5 libres declarados; M9 pasa de 37 a 41 ecuaciones y suma 10 parámetros, y ρ_s pasa de peldaño 2 a 3 (el mismo registro que ρ_rec de M6); el contrato suma las dos salidas.
- **ARQUITECTURA-MOTOR.md:** sección 2.3 (M9: solo prueba de estrés, D1); sección 4.4, criterio de la deriva del zoom y compuerta 4 (límite superior del intervalo de 95 %, con 1.000 semillas); sección 6 (enganche 5 con F1 y F2; A1 desde el corredor, no desde `model.js`).
- **M10:** el criterio de Q7 con M9.38 donde el statu quo quiebra siempre; pedir `zoom.referencia_regla` al lado de la lectura principal; sembrar los ω_e pareados.
- **M6:** ρ_s sigue siendo el mismo registro que ρ_rec; si M6 lo lee como respuesta de un solo vecindario (multiplicador social), M9 toma el mismo valor efectivo y vuelve a comprobar ρ_s < 1. M6.18 no cambia: pasa la diferencia pareada de frenos no monetarios del año de arranque, y la memoria de M9.40 solo guarda lo de los 40 trimestres.
- **A1 y F2 canónicos (M0 y M10):** M9.41 usa $\kappa=B/(1-\pi)$ y la escala $h_e$ de M10.A1 (en M9 identidad con recorte, porque los neutros de χ, f y c^M6 son bordes), y M9.40 los pesos del Bass fraccional de M10.F2; las letras φ, π, ρ y ω de A1 chocan con las de M9 y van con la marca ω, y el peso lleva siempre subíndice porque ω a secas es la fracción de la deuda en dólares.
- **Conflicto con M10, que decide la integración (pregunta técnica, no para Edwin):** M10 (sección H y `datos/acople_aleatorio.json`) clasifica todas las flechas hacia M9 (M2, M3, M4, M5 y M6) como contables con σ = 0, «para no mezclar dos azares» (el zoom de Steven no cambia y su azar son las semillas pareadas). El encargo de M9 era aplicar A1 a las entradas de M2 a M6, y se siguió: la tabla de «Entradas y salidas» se queda. En neutro las dos lecturas coinciden. Opciones: (a) σ = 0 hacia el zoom, como M10, con la tabla como clasificación conductual para cuando se prenda; (b) A1 prendido hacia el zoom solo en el mapa de exploración. Recomendación: (b), porque es la regla de M10 para todo el modelo (σ en 0 en las respuestas y el intervalo solo en el mapa) y deja ver cuánto de la banda del zoom es transmisión incierta sin tocar la compuerta 4.
- **procedencia.json y catálogo:** sin estudios nuevos; no hay fuente para α, H, λ ni σ_e (peldaño 5). Cárdenas y Ostrom sigue como ancla de ρ_s (un solo registro con M6).
- **Diagrama y matriz de choques:** sin aristas ni cruces nuevos.
- **Steven:** falta su sí para el enganche 5 con F1 y F2, para llamar A1 desde el corredor y para los puntos de lectura del 5-dic. La copia de prueba (con `norma.js` y `a1.js`) está en la carpeta de trabajo, fuera del repo.

### Preguntas para Edwin

No quedan preguntas nuevas para Edwin: las preguntas 3 y 4 se aplicaron como están. Lo que queda abierto es el sí de Steven (arriba) y una pregunta técnica de la integración, no de Edwin: si A1 prende hacia el zoom como pide el encargo de M9 o queda en σ = 0 como en M10 (opciones (a) y (b) arriba; recomendación (b)).
