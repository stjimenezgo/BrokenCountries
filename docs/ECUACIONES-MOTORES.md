# Las ecuaciones de los motores

> 5-dic-2026 · Rama `contrafactuales-pnd` · Para Edwin. Responde «qué ecuaciones o artificios hacen funcionar a cada motor» y cómo reacciona cada uno a los choques externos: avances tecnológicos, influencias de terceros y movimientos que cambian lo que piensa la sociedad, además de los choques naturales, sanitarios, migratorios y económicos. Junta las once especificaciones de `docs/motores/` (cada una verificada por tres lentes y corregida), el contrato entre motores, el rol de cada estudio y el conteo de parámetros libres. Los datos completos están en `datos/ecuaciones_motores.json`. No cambia código: `src/` no se tocó.

**En cifras:** 11 motores, 313 ecuaciones y 748 parámetros, cada uno con su valor neutro, su rango, su fuente, su peldaño y su rol. El contrato tiene 132 variables compartidas, cada una con un solo dueño; quedan 17 que alguien lee y nadie produce. Había 13 variables con dos dueños (o con ninguno): 9 quedaron corregidas en los archivos de los motores, 2 ya estaban bien (un escritor por modo) y 2 siguen abiertas. Había un solo lazo dentro del mismo año, y quedó roto. Libres declarados: 17 en la cadena anual y 5 en el juego aparte del zoom; la regla de la sección 4.5 admite unos 15.

## 1. El conjunto en una página

**La idea.** Cada año, de 1970 a 2026 (y en escenarios hasta 2040), los motores corren en un orden fijo. Cada uno calcula sus variables y se las pasa a los que corren después; lo que un motor necesita de otro que corre después, lo lee del año anterior. Así no hay lazos dentro del año: el lazo violencia → aprobación → presupuesto → violencia se cierra en dos años, como en la realidad, donde el presupuesto se aprueba el año anterior.

**La base es la historia.** Cada serie es lo que da su ecuación más una *cuña*, la parte que el modelo no explica. Con las cuñas de cada año la corrida base reproduce lo que pasó; un contrafactual conserva las mismas cuñas, cambia una palanca, y su efecto es la diferencia entre las dos corridas: **historia + Δ** (M2.0, M10.1 y M10.4). Dos pruebas cuidan que eso no sea trampa: la de estructura (sin cuñas año a año, ¿explica el modelo la historia?) y la de Δ (¿reproduce hacia atrás el efecto de un cambio de política real?).

**Los choques entran por un solo lado.** M1 es el único dueño del estado de cada choque (un precio, la fase de El Niño, la adopción de una tecnología, la llegada de un éxodo). Cada motor lo convierte en un término de su ecuación con un efecto β que pone M0 con su rango y su peldaño. Sin estudio, β no es cero: es un intervalo simétrico alrededor de cero, marcado «sin evidencia» (sección 3).

**Modos.** Cada motor corre *forzado* (sus entradas son datos), *acoplado* (sus entradas vienen de otros motores) o *neutro* (sus mecanismos apagados, para la huella). Se valida forzado antes de acoplarlo.

| Paso | Motor | Qué calcula | Lee del mismo año | Entrega |
|---|---|---|---|---|
| 1 | M1 · Reloj | Series del año o procesos de escenario; los choques de las siete familias; reglas vigentes; eventos y calendario (M1.1 a M1.36) | — (lo de los demás, del año anterior) | Precios, tasas, clima, desastres, pandemia, migración, ayuda y certificación, tecnología, reglas y eventos, a todos |
| 2 | M7 · Tendencias y creencias | Población, escuela, migrantes por departamento, adopción digital, medios, religión, creencias, agendas y la curva de disposición (M7.1 a M7.22) | M1 | Población, escolaridad, migrantes, adopción, capacidad de los medios, afiliación y apoyo a agendas a M2, M3, M4, M5, M6 y M8 |
| 3 | M5 · Política (primera parte) | Elección si la hay, favorabilidad, coalición y cuotas, agravio, protesta y paro, reformas y cortes (M5.2 a M5.10, M5.12 a M5.16) | M1, M7 | Reformas, normas caídas, cuotas, protesta y paro a M2, M3, M6 y M8 |
| 4 | M8 · Alianzas | Partición estable, gabinete, multiplicadores y semáforo (M8.1 a M8.23), si está prendido | M1, M7, M5 | Multiplicador del voto y gabinete a M5 (año siguiente); semáforo a M10 |
| 5 | M3 · Estado por dentro | Apropiación, embudo de ejecución, obras inconclusas, bien público efectivo con la fuga como cota, capacidad y presencia (M3.1 a M3.29) | M1, M7, M5 | Inversión efectiva y caja a M2; presencia y transferencias a M4; hallazgos a M5 y M6 |
| 6 | M6 · Normas y confianza | Sanción, costo moral y pares; evasión, informalidad, cartera y desvío; legitimidad y confianza (M6.1 a M6.23) | M1, M7, M5, M3 | Evasión e informalidad a M2; freno de la coca a M4; legitimidad y confianza a M2, M4 y M8 (año siguiente) |
| 7 | M4 · Territorio | Favorabilidad, cadena de control, vacíos, violencia, coca, desplazamiento y rentas (M4.1 a M4.31) | M1, M7, M8, M3, M6 | Homicidios y renta de la coca a M2; control y violencia a M3, M5, M6, M7 y M8 (año siguiente) |
| 8 | M2 · Nación | Producción, productividad, capital, fisco, regla fiscal, deuda, inflación y 20 grupos (M2.0 a M2.26) | M1, M7, M5, M3, M6, M4 | PIB, desempleo, inflación, pobreza y fisco a M5, M6, M7 y M9; presupuesto del año siguiente a M3 |
| 9 | M5 (cierre) y M10 | Aprobación del año (M5.1) y gobernabilidad (M5.11); identidades, tres partes de cada cifra y bitácora (M10.10 a M10.18) | M2, M4, M3, M7 | Aprobación al zoom; el registro del año |
| 10 | M9 · Zoom | Prueba de estrés de 40 trimestres, solo cuando se pide (M9.1 a M9.37) | M1 a M6 | Diferencias pareadas a M10; nada vuelve a la cadena |
| fuera | M0 · Banco y M10 · Coordinador | Reglas de la evidencia (M0.1 a M0.21); experimentos, separación de factores, Shapley, malla y validación (M10) | — | Efectos con rango y peldaño; contrato, modos, semillas y palancas |

El orden detallado, con la lista de ecuaciones de cada paso, está en `paso_anual` de `datos/ecuaciones_motores.json`.

## 2. Los motores, uno por uno

Para cada motor: qué hace, sus ecuaciones centrales con una explicación en palabras y cómo reacciona a cada familia de choque. Cada ecuación y cada parámetro, con su neutro, su rango, su fuente, su peldaño y su rol, están en el documento del motor.

### M0 · Banco de evidencia

No simula. Es el reglamento con que una cifra entra al modelo: con qué valor, qué ancho, qué peldaño y qué rol. Tiene 0 parámetros libres. Documento completo: [`docs/motores/M0-banco-de-evidencia.md`](motores/M0-banco-de-evidencia.md).

*21 ecuaciones, 22 parámetros; libres: ninguno. Choques: 7 familias: M0 fija con qué β, ancho y peldaño llega cada una (no recibe choques dentro de la corrida).*

**Ecuaciones centrales**

- **M0.6 · Sin dato.** Un canal sin estudio no vale cero: su efecto se sortea en un intervalo simétrico alrededor de cero, tan ancho como el mayor efecto medido de su clase. Si la clase no tiene ningún efecto medido, el canal no da cifra y queda en exploración.

$$
\tilde\beta_c\sim\mathcal{U}(-a_c,\ a_c),\qquad a_c=\begin{cases}\big\lceil\max_{j\in J(c)}\max\{\lvert L_j\rvert,\ \lvert U_j\rvert\}\big\rceil & \text{si hay estimaciones colombianas no identificadas del canal que no lo validan}\\ \big\lceil\max_{e\in\mathcal{C}(c)}\lvert c_e\rvert\big\rceil & \text{si no, el mayor efecto medido de su clase}\\ \text{sin cifra: exploración} & \text{si su clase no tiene ningún efecto medido}\end{cases}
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

**Reacción a los choques**

M0 no recibe choques dentro de la corrida: su banco queda fijo con su huella. Para cada una de las siete familias fija con qué β, qué ancho y qué peldaño llega el efecto a cada motor (M0.1 a M0.7), y con qué par de estimaciones se prueba esa regla. De los 84 cruces choque × motor, 51 dependen de la regla «sin dato» (M0.6): 9 tienen ancho, 9 están en exploración y 33 en exploración provisional porque su clase está por fijar. Ningún cruce sin β vale cero.


### M1 · Reloj: choques, eventos, reglas y tecnología

Marca el año y trae todo lo que llega de afuera: precios y tasas, clima y desastres, pandemias, migración, terceros (EE. UU., multilaterales, Venezuela), reglas de juego y tecnología. Es el único dueño del estado de cada choque; los demás motores aplican su efecto. Documento completo: [`docs/motores/M1-reloj-y-choques.md`](motores/M1-reloj-y-choques.md).

*36 ecuaciones, 124 parámetros; libres: ninguno. Choques: 19 términos propios en las 7 familias y 43 cruces que solo alimenta (el receptor aplica el efecto).*

**Ecuaciones centrales**

- **M1.2 · Precio de cada materia prima (escenario).** En escenarios, el precio real del café, el petróleo y el carbón vuelve hacia su media y recibe una sorpresa cada año; el del oro es una caminata aleatoria con deriva.

$$
\ln P_{k,t} = \mu_k + \phi_k\,\big(\ln P_{k,t-1} - \mu_k\big) + \varepsilon_{k,t}, \qquad k \in \{\text{café},\ \text{petróleo},\ \text{carbón}\}; \qquad \ln P_{\text{oro},t} = \ln P_{\text{oro},t-1} + g_{\text{oro}} + \varepsilon_{\text{oro},t}
$$

- **M1.7 · Fase de El Niño y La Niña.** La fase de El Niño o La Niña de cada año depende solo de la del año anterior, con las frecuencias de paso de 1970-2025.

$$
\Pr\big(F_t = j \mid F_{t-1} = i\big) = \Pi_{ij}, \qquad i, j \in \{\text{Niña},\ \text{neutral},\ \text{Niño}\}
$$

- **M1.9 · Desastres súbitos y pérdidas de fondo.** Los desastres grandes llegan al azar, unos 0,12 por año, y el daño de cada uno se sortea entre los daños observados (de 0,18 % a 1,88 % del PIB de su año).

$$
N_t \sim \text{Poisson}(\lambda_D), \qquad \Delta_t = \chi \sum_{n=1}^{N_t} d_n, \quad d_n \sim \hat{\mathcal{D}}, \qquad \Delta^{\text{men}}_t = \chi\,\delta_{\text{men}}
$$

- **M1.12 · Contagio dentro del año (SEIR con rigor).** En una pandemia, el contagio se calcula día a día (susceptibles, expuestos, infecciosos y recuperados) y el rigor de las medidas lo baja; la eficacia del rigor se deduce del crecimiento observado en 2020.

$$
\begin{gathered} \frac{dS}{ds} = -\beta(s)\,\frac{S\,I}{N}, \quad \frac{dE}{ds} = \beta(s)\,\frac{S\,I}{N} - \nu E, \quad \frac{dI}{ds} = \nu E - \gamma I, \quad \frac{dR}{ds} = \gamma I \\[6pt] \beta(s) = R_0\,\gamma\,\Big(1 - \kappa_{\text{rig}}\,\frac{\text{rig}(s)}{100}\Big), \qquad \kappa_{\text{rig}} = \frac{1 - R_{\text{ef}}/R_0}{0{,}872}, \qquad R_{\text{ef}} = \Big(1 + \frac{r_{2020}}{\nu}\Big)\Big(1 + \frac{r_{2020}}{\gamma}\Big), \qquad \frac{1}{\gamma} = T_g - \frac{1}{\nu} \ge 1 \end{gathered}
$$

- **M1.19 · Difusión de Bass.** Una tecnología se adopta por iniciativa propia (p) y por imitación de quienes ya la usan (q), hasta un techo m. En Colombia casi todo ha sido imitación: q/p va de 40 a 415.

$$
\begin{gathered} \frac{dU_k}{dt} = \Big(p_k + q_k\,\frac{U_k}{m_{k,t}}\Big)\big(m_{k,t} - U_k\big)^{+}\,g_{k,t}, \qquad g_{k,t} = 1 + \beta_g\,\text{Pulso}_{t-1}, \qquad U_k(t_{0,k}) = U^{\text{obs}}_{k} \\[6pt] U_k(t) = m_k\,\frac{1 - e^{-(p_k + q_k)(t - t_{0,k})}}{1 + \frac{q_k}{p_k}\,e^{-(p_k + q_k)(t - t_{0,k})}} \qquad \text{(si } m \text{ y } g \text{ no cambian, } U_k(t_{0,k}) = 0 \text{ y } p_k > 0\text{)} \end{gathered}
$$

- **M1.23 · Parámetro que mueven las reglas.** Una regla vigente le suma un cambio a un parámetro de otro motor o le fija un valor; si dos reglas chocan, manda la de más nivel y, a igual nivel, la más reciente.

$$
\theta_{\ell,t} = \theta^{0}_{\ell} + \sum_{j \in \mathcal{J}^{+}_{\ell}} V_{j,t}\,\psi^{X}_{j}\,\Delta\theta_{\ell,j}(t) \qquad \text{o} \qquad \theta_{\ell,t} = \begin{cases} \theta_{\ell,\,j^{*}(t)}(t) & \text{si alguna } j \in \mathcal{J}^{=}_{\ell} \text{ rige} \\ \theta^{0}_{\ell} & \text{si ninguna rige} \end{cases}, \qquad j^{*}(t) = \operatorname{arg\,max}_{j \in \mathcal{J}^{=}_{\ell}:\ V_{j,t} = 1}\big(\text{nivel}_j,\ t^{0}_j\big)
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


### M2 · Nación

La contabilidad y la dinámica de la nación: producción a precios constantes, empleo, productividad, fisco, deuda, sector externo, inflación y distribución en 20 grupos. Responde «cuánto más rica» (Q2 y Q7). Documento completo: [`docs/motores/M2-nacion.md`](motores/M2-nacion.md).

*27 ecuaciones, 76 parámetros; libres: κ_u, ν_u, σ, ε_A, ε_S, ρ_π, σ_w. Choques: 31 términos en los 15 cruces de la matriz que tocan a M2.*

**Ecuaciones centrales**

- **M2.0 · Regla de cuñas: historia + Δ.** Cada serie es lo que da su ecuación más una cuña, la parte que el modelo no explica. Con las cuñas la corrida base es la historia; un contrafactual conserva las cuñas, cambia una palanca, y su efecto es la diferencia.

$$
x_t = f_x\!\left(\mathbf{s}_{t-1},\mathbf{z}_t;\theta\right) + w^x_t,\qquad w^x_t \equiv x^{\text{obs}}_t - f_x\!\left(\mathbf{s}^{\text{obs}}_{t-1},\mathbf{z}^{\text{obs}}_t;\theta\right),\qquad \Delta x_t = f_x\!\left(\mathbf{s}^{\text{cf}}_{t-1},\mathbf{z}^{\text{cf}}_t;\theta\right) - f_x\!\left(\mathbf{s}^{\text{obs}}_{t-1},\mathbf{z}^{\text{obs}}_t;\theta\right)
$$

- **M2.1 · Producción.** El PIB sale del capital en uso, de las horas trabajadas corregidas por educación y de la productividad, con las participaciones de la Penn World Table 11.0.

$$
Y_t = Y_{2021}\,A_t\left(\frac{K^s_t}{K^s_{2021}}\right)^{\alpha_t}\left(\frac{L_t}{L_{2021}}\right)^{1-\alpha_t},\qquad L_t = h_t\,E_t\,H_t,\qquad \alpha_t = 1-\tfrac12\left(\Lambda_t+\Lambda_{t-1}\right),\qquad \ln A_t = \ln\bar A_t + c_t
$$

- **M2.4 · PTF estructural con canales.** La productividad cambia por canales con efecto medido: la violencia (de M4), la apertura, el capital público que sí se volvió obra (de M3), las instituciones y la confianza, los saltos tecnológicos y la IA. Lo que no explican lo absorbe la cuña, y se publica cuánto.

$$
\ln\bar A_t = \ln\bar A_{t-1} - \beta_V\,\Delta\ln V_t + \beta_\tau\,s^M_t\,\Delta\chi_t + \theta_G\,\Delta\ln G^E_t - \alpha_t\,\frac{G^C_t}{K_t}\,\Delta\ln G^C_t + (1-\alpha_t)\,\Delta\!\left(\psi^S_t+\psi^C_t\right) + \sum_i s_{i,t}\,\Delta\ln A^{\text{choq}}_{i,t} + \theta_{IA}\,\Delta F^{IA}_t + w^A_t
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


### M3 · Estado por dentro

Sigue cada peso del plan a la obra: rigidez, apropiación, embudo de ejecución, obras inconclusas y bien público efectivo, con la fuga como cota y nunca como cifra calibrada. En E2 se le monta PPI (Policy Priority Inference). Documento completo: [`docs/motores/M3-estado-por-dentro.md`](motores/M3-estado-por-dentro.md).

*29 ecuaciones, 75 parámetros; libres: ninguno. Choques: 17 términos en las 7 familias.*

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


### M4 · Territorio

Quién controla cada departamento (E1) o municipio (E3): una cadena oculta de 7 estados (Estado, disputa o dominio de un armado insurgente, contrainsurgente o criminal) movida por la favorabilidad de cada actor. Salen violencia, desplazamiento, coca y rentas. Documento completo: [`docs/motores/M4-territorio.md`](motores/M4-territorio.md).

*31 ecuaciones, 77 parámetros; libres: β_c, β_p, ψ_V, ψ_D, φ_q. Choques: 34 términos: 11 con cifra o estimables en la cadena, 1 con intervalo marcado y el resto en exploración.*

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

- **M4.7 · Índices hacia el armado.** Entrar a la disputa y pasar al dominio armado se vuelve más probable con la favorabilidad neta del armado, el contagio de los vecinos y el vacío que dejó un rival.

$$
\eta_{E \to D_k} = \alpha_{ED} + \gamma_k + N_{k,i,t} + \rho^{+}\big(\bar{W}^{arm}_{i,t-1} - \bar{W}^{arm}_{\circ}\big) + \beta_V\,\text{Vac}_{k,i,t}, \qquad \eta_{D_k \to A_k} = \alpha_{DA} + N_{k,i,t} + \rho^{+}\big(\bar{W}^{arm}_{i,t-1} - \bar{W}^{arm}_{\circ}\big)
$$

- **M4.8 · Índices hacia el Estado.** El Estado recupera una unidad con más probabilidad cuanto menor es la favorabilidad del armado. El multiplicador de M8, solo en exploración, resta en la pérdida del dominio del armado aliado.

$$
\eta_{D_k \to E} = \alpha_{DE} - \beta^{-} N_{k,i,t} - \rho^{-}\big(\bar{W}^{arm}_{i,t-1} - \bar{W}^{arm}_{\circ}\big), \qquad \eta_{A_k \to D_k} = \alpha_{AD} - \beta^{-} N_{k,i,t} - \rho^{-}\big(\bar{W}^{arm}_{i,t-1} - \bar{W}^{arm}_{\circ}\big) - \beta_S\,\overline{\text{Rig}}_t - \ln m^{T}_{k,i,t}
$$

- **M4.12 · Observación con tasa de registro y atribución.** Cada fuente registra con su propia tasa por periodo y con error al atribuir el responsable; así se usan juntas siete bases de presencia armada que no coinciden.

$$
y_{f,k',i,t} \mid (s,k) \sim \text{BN}\Big(r_{f,\tau(t)}\,\max\big(\mu_{f,s},\ \varepsilon\big)\,A_f(k' \mid k)\,e_{f,i,t},\ \kappa_f\Big), \qquad \sum_{k'} A_f(k' \mid k) = 1, \qquad \Pr\big(y^{bin}_{f,i,t}=1 \mid s,k\big) = 1 - \exp\big(-r_{f,\tau(t)}\,\mu_{f,s}\,e_{f,i,t}\big)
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


### M5 · Política

Aprobación, elecciones, coalición y cuotas, reformas, cortes, protesta y paro nacional. El estallido de Q6 y Q7 sale de aquí, no de la fórmula del zoom. Documento completo: [`docs/motores/M5-politica.md`](motores/M5-politica.md).

*17 ecuaciones, 80 parámetros; libres: b, z*. Choques: 12 cruces en las 7 familias.*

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

- **M5.14 · Intensidad de la protesta.** Las luchas de un año arrastran buena parte de las del anterior (0,82 en 1976-2014) y suben con el empuje.

$$
\begin{gathered}\ln I_t=(1-\rho_I)\,\mu_I+\rho_I\ln I_{t-1}+\bar\zeta_t+\varepsilon^{I}_t,\qquad \varepsilon^{I}_t\sim\mathcal N(0,\sigma_\varepsilon^{2}),\qquad \sigma_\varepsilon^{2}=\sigma_I^{2}-b^{2},\qquad \bar\zeta_t=\frac{\sum_d P_d\,\zeta_{d,t}}{\sum_d P_d}\\ \ln I^{\infty}=\mu_I+\frac{\bar\zeta}{1-\rho_I}\end{gathered}
$$

- **M5.15 · Paro nacional.** Hay paro nacional cuando el empuje más un ruido propio pasa un punto crítico, calibrado con la frecuencia de 1970-2014 (dos paros grandes).

$$
\begin{gathered}\text{Paro}_t=\mathbf{1}\big[\bar\zeta_t+\eta_t\ge z^{*}\big],\qquad \eta_t\sim\mathcal N(0,\sigma_\eta^{2}),\ \ \eta_t\perp\varepsilon^{I}_t\qquad\Rightarrow\qquad \Pr(\text{Paro}_t)=\Phi\Big(\frac{\bar\zeta_t-z^{*}}{\sigma_\eta}\Big)\\ \Pr\big(\text{Paro}^{\text{cf}}_t=1\mid\text{Paro}^{\text{obs}}_t=1\big)=\min\Big(1,\ \frac{1-\Phi(a^{\text{cf}}_t)}{1-\Phi(a^{\text{obs}}_t)}\Big),\qquad \Pr\big(\text{Paro}^{\text{cf}}_t=1\mid\text{Paro}^{\text{obs}}_t=0\big)=\max\Big(0,\ 1-\frac{\Phi(a^{\text{cf}}_t)}{\Phi(a^{\text{obs}}_t)}\Big),\qquad a_t=\frac{z^{*}-\bar\zeta_t}{\sigma_\eta}\end{gathered}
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


### M6 · Normas y confianza

Por qué se cumple o no una regla: ganancia frente a tres frenos (sanción esperada, costo moral y reproche de los pares). Es el dueño de la legitimidad y de la confianza. Documento completo: [`docs/motores/M6-normas-y-confianza.md`](motores/M6-normas-y-confianza.md).

*23 ecuaciones, 61 parámetros; libres: μ, λ_L. Choques: 19 términos en las 7 familias.*

**Ecuaciones centrales**

- **M6.1 · Índice neto de incumplir.** Para cada tipo de persona, el índice de incumplir suma la ganancia y resta tres frenos: la sanción esperada, el costo moral (que crece con la legitimidad) y el reproche de los pares.

$$
z_{\tau,d,r,t}=\zeta_{d,t}+\delta_{\tau}+\varphi^{G}_{\tau}\,G_{d,r,t}-\varphi^{S}_{\tau}\,S_{d,r,t}-\varphi^{M}_{\tau}\,\mu\,\bigl(L_{r,t-1}-L_{\mathrm{cal}}\bigr)-\varphi^{P}_{\tau}\,\psi_{d,t}\,\bigl(1-\bar x_{d,r,t}\bigr)+K_{d,r,t}
$$

- **M6.2 · Sanción esperada.** La sanción esperada junta la probabilidad de que lo descubran, la de que lo condenen y el tamaño de la pena; la severidad pesa a lo sumo lo que pesa la certeza.

$$
S_{d,r,t}=\beta^{\pi}_{d}\ln\frac{\max\{\pi_{d,r,t},\,\epsilon\,\pi_{d,0}\}}{\pi_{d,0}}+\beta^{\mathrm{FE}}\,\mathrm{FE}_{t}\,\mathbf{1}[d=\text{iva}]+\Bigl(\beta^{\mathrm{aud}}\,\Delta p^{\mathrm{aud}}_{t}+\beta^{PD}\,\Delta\mathrm{PD}_{t}+\beta^{rev}\,\mathrm{rev}^{\text{ext}}_{t}\Bigr)\mathbf{1}[d=\text{fon}]+\beta^{c}_{d}\ln\frac{\max\{c_{d,t},\,\epsilon\,c_{d,0}\}}{c_{d,0}}+\beta^{q}_{d}\ln\frac{\max\{q_{d,t},\,\epsilon\,q_{d,0}\}}{q_{d,0}},\qquad 0\le\beta^{q}_{d}\le\beta^{\pi}_{d},\quad \beta^{\mathrm{aud}}\ge 0
$$

- **M6.5 · Reproche de los pares y punto fijo.** El reproche depende de cuántos incumplen ese mismo año, así que el motor busca la fracción que es consistente consigo misma.

$$
\bar x_{d,r,t}=x_{d,r,t}\ \ \text{(punto fijo de M6.1 a M6.3)},\qquad \psi_{d,t}=\psi_{d}\Bigl[1+\gamma_{\psi}\bigl(A^{\text{idea}}_{t}-A^{\text{idea}}_{0}\bigr)\Bigr],\qquad \psi_{d}=\frac{\rho_{\mathrm{rec}}}{\sum_{\tau}w_{\tau}\,\tilde x_{\tau,d}\bigl(1-\tilde x_{\tau,d}\bigr)\,\varphi^{P}_{\tau}}\Bigg|_{\text{año ancla}},\qquad \tilde x=\max\{x,\,0{,}05\}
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


### M7 · Tendencias y creencias

Lo que cambia despacio en la sociedad: población, ciudad, escuela, religión, medios, adopción digital, creencias e ideas. Su capa de creencias es la parte con menos evidencia del sistema. Documento completo: [`docs/motores/M7-tendencias-y-creencias.md`](motores/M7-tendencias-y-creencias.md).

*25 ecuaciones, 96 parámetros; libres: ninguno. Choques: 30 términos (27 de M7): 5 con cifra, 2 con dato por construir, 11 con intervalo, 9 en exploración y 3 de M5; más 20 casillas de creencias × familias.*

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


### M8 · Actores y alianzas

Quién se alía con quién: un juego por pares que siempre tiene equilibrio. Da un semáforo; la única cifra de impacto es la del voto donde un armado contrainsurgente domina. Documento completo: [`docs/motores/M8-actores-y-alianzas.md`](motores/M8-actores-y-alianzas.md).

*25 ecuaciones, 38 parámetros; libres: μ. Choques: 7 términos, uno por familia; ninguno con evidencia: exploración.*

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


### M9 · Zoom de Steven

El motor actual de Steven, sin cambiar sus reglas, como prueba de estrés fiscal de 40 trimestres en diferencias pareadas contra su propio statu quo. No ordena medidas. Documento completo: [`docs/motores/M9-zoom-de-steven.md`](motores/M9-zoom-de-steven.md).

*37 ecuaciones, 61 parámetros; libres: g_M, g_A, c_0, c_V, c_r. Choques: 7 familias y 14 cruces, como diferencias pareadas en el zoom.*

**Ecuaciones centrales**

- **M9.7 · Informalidad óptima, con costo de M6 y norma social.** Cada empresa compara lo que ahorra por no cumplir con el costo esperado de que la detecten; los enganches nuevos suman el costo de incumplir de M6 y la conformidad con los pares, que valen 0 en neutro.

$$
\begin{gathered} e^*_i = \text{clip}\Big(\frac{\sigma_i - \varepsilon(E) - c^{\text{M6}}_r}{\theta} + \rho_s\,\big(\bar e_{r,t-1}-\bar e_{r,0}\big),\ 0,\ \bar e_k\Big),\qquad e_{i,t+1} = e_{i,t} + 0{,}5\,(e^*_i - e_{i,t}) \\ \sigma_i = \frac{\lambda_k\,[m_r(1+\nu+\tau_w)-1]}{\bar\ell} + \tau_c\,\text{margen}_i + \tau_v\,\frac{\gamma_C}{2},\qquad \varepsilon(E) = s_0 + k_E\sqrt{\bar E\,E} \end{gathered}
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


### M10 · Coordinador

Hace funcionar el conjunto: historia + Δ con cuñas, el paso anual, las tres partes de cada cifra, la separación de factores, Shapley, la malla de escenarios, las medidas robustas y la validación. Documento completo: [`docs/motores/M10-coordinador.md`](motores/M10-coordinador.md).

*42 ecuaciones, 38 parámetros; libres: ninguno. Choques: ningún β propio: las 7 familias le llegan como factor de diseño.*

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

- **M10.30 · Arrepentimiento y orden de las medidas.** Las medidas se ordenan por su peor arrepentimiento: cuánto le falta a cada una frente a la mejor de cada caso, en riqueza o en distribución, medido contra la variación histórica.

$$
\text{reg}_{m,\omega}=\max\left\{\frac{\max_{m^{\prime}}\overline{\Delta Y}_{m^{\prime},\omega}-\overline{\Delta Y}_{m,\omega}}{\sigma_Y},\ \frac{\overline{\Delta D}_{m,\omega}-\min_{m^{\prime}}\overline{\Delta D}_{m^{\prime},\omega}}{\sigma_D}\right\},\qquad \text{AR}_m=\max_{\omega\in\Omega}\text{reg}_{m,\omega},\qquad \text{AR}^{90}_m=\text{P}_{90}\!\left(\text{reg}_{m,\omega}\right)
$$

**Reacción a los choques**

M10 no tiene un β propio: las siete familias le llegan como factor de diseño. Solo los choques exógenos entran a la separación de factores de Q2a (M10.21 y M10.22); los semiendógenos (calificaciones, ayuda, certificación, precio de la coca) siguen su regla de respuesta y conservan su residuo; los raros (pandemia, El Niño extremo, sismo de magnitud 7 cerca de una ciudad) van como pruebas de estrés y no como promedio (M10.28); y cada familia tiene su contraste con otra familia de modelos.


## 3. La capa de choques común

Cada motor suma a su ecuación anual un término por choque (`docs/CHOQUES-MOTOR.md`, sección 1.1):

$$
x_{j,t} = f_j\big(\mathbf{s}_{t-1},\ \text{palancas}_t\big) + \sum_{k}\sum_{c}\beta_{j,k,c}\,g_c\big(S_{k,t-\ell},\ \text{exposición}_i\big) + w_{j,t}
$$

El estado del choque S lo produce M1; el canal g lo vuelve una variable del motor (exposición por choque, umbral, logit); ℓ es el rezago; β sale del banco de M0 con su rango y su peldaño, y cada efecto entra por un solo canal, para no contarlo dos veces; w es la cuña. **Tres clases:** exógenos (precios, tasa de la Reserva Federal, clima, sismos, COVID, el éxodo venezolano), semiendógenos (calificaciones, ayuda y certificación de EE. UU., comercio con Venezuela, precio de la coca, FMI; también las ideas, que llegan de afuera y se adoptan según el país) y propios (las decisiones de política). La separación de factores de Q2a usa solo los exógenos (M10.21).

**Sin estudio no es cero** (M0.6): el efecto se sortea en un intervalo simétrico, tan ancho como el mayor efecto medido de su clase; si la clase no tiene ningún efecto medido, el canal queda en exploración, sin cifra. Un efecto medido en otro país entra con su intervalo abierto al doble (M0.3).

$$
\tilde\beta_c\sim\mathcal{U}(-a_c,\ a_c),\qquad a_c=\begin{cases}\big\lceil\max_{j\in J(c)}\max\{\lvert L_j\rvert,\ \lvert U_j\rvert\}\big\rceil & \text{si hay estimaciones colombianas no identificadas del canal que no lo validan}\\ \big\lceil\max_{e\in\mathcal{C}(c)}\lvert c_e\rvert\big\rceil & \text{si no, el mayor efecto medido de su clase}\\ \text{sin cifra: exploración} & \text{si su clase no tiene ningún efecto medido}\end{cases}
$$

**Cómo se propaga cada familia.**

- **Tecnologías: Bass con techo móvil** (M1.19 y M1.20 para las de M1; M7.5 y M7.6 para celular, internet y banda ancha). Ajustes colombianos: celular p = 0,0011, q = 0,456, m = 124 por 100 habitantes (1994-2019); internet p = 0,0025, q = 0,258, m = 77,2 % (1994-2024); banda ancha p = 0,0066, q = 0,271, m = 17,5 por 100 (2000-2024) (ajustes propios de F17 y F19, `CHOQUES-MOTOR.md` §3.1). Con techo fijo, el error fuera de muestra es de 4 a 13 puntos; por eso el techo se mueve con el ingreso, la urbanización y la cobertura, sin coeficientes medidos todavía (peldaño 5). Las semillas y las obligaciones legales entran como saltos con meseta (M1.21).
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

**Choques raros como pruebas de estrés** (M10.28; `CHOQUES-MOTOR.md` §4.3): la pandemia, El Niño extremo (más de +2,25 °C), un sismo de magnitud 7 cerca de una ciudad, un desastre con 1.000 o más muertos, un éxodo masivo, el colapso de un régimen de precios y el corte abrupto de la ayuda tienen de uno a cinco casos en 57 años. No se promedian: se corren con fecha elegida y se reportan con y sin el choque.

## 4. La capa de creencias de M7: su estado honesto

**Qué hay.** M7 lleva cinco creencias con datos de encuesta (apoyo a la democracia, tolerancia declarada a saltarse la ley, percepción de corrupción, polarización y rechazo a los migrantes), la afiliación religiosa por cohorte y el apoyo a cada agenda y a su contraagenda. Cada creencia tiene una parte lenta (M7.12), un nivel de largo plazo (M7.13), una capa de choques con la forma común (M7.14) y un modelo de observación con el efecto de casa de cada encuesta, filtrado con Kalman (M7.15).

**Qué está medido y qué no.**

- Las series sí: Latinobarómetro desde 1996, LAPOP desde 2004, la Encuesta de Cultura Política desde 2007, Pew 2014 y 2024, la Encuesta Mundial de Valores.
- La velocidad de ajuste λ no se identifica con 1996-2012, porque no hay quiebre: en la historia se recorre de 0 a 0,9 y la base es una caminata con cuña; para escenarios, λ del apoyo a la democracia va de 0,21 a 0,46, y solo después de correr su validación (V7).
- De los 27 términos de choque de M7, 5 tienen cifra (por ejemplo, la cobertura de internet móvil sube la percepción de corrupción en 0,036 por cobertura plena, de 0 a 0,072, según Guriev, Melnikov y Zhuravskaya, peldaño 3), 2 tienen dato con el parámetro por construir, 11 entran con un intervalo «sin evidencia» y 9 quedan en exploración. Otros 3 son de M5. Las 20 casillas creencia × familia llevan el intervalo de su clase.
- La difusión de ideas no tiene p ni q colombianos: no sube del peldaño 5 sin los microdatos del CINEP y de la ENDR de 2019.

**Quién la lee.** Hoy casi nadie: el apoyo a la democracia, la percepción de corrupción, la polarización y el rechazo a los migrantes son salidas de reporte, sin lector en otra ecuación. Sí se leen la tolerancia (es la misma serie que usa M6), el apoyo a las agendas (M5, M6 y M8) y la afiliación religiosa (M5 y M8). La curva de disposición a movilizarse solo corre en exploración. Por eso la pregunta 13 de la sección 9: ¿deben las creencias mover la protesta, los votos y el cumplimiento, o basta con reportarlas?

**Qué decide la integración.** La confianza institucional (la legitimidad) y la interpersonal son de M6, no de M7: M6 decide con ellas si se cumple, y así un mismo choque no se cuenta dos veces. La arquitectura (sección 2.7) y el diagrama todavía las ponen en M7.

**Cómo se valida.** Se calibra hasta 2012 y se valida con diez pruebas: internet fuera de muestra, afiliación católica, composición religiosa del voto del plebiscito, el plebiscito por departamento (patrón reservado 30), la prueba negativa del voto confesional, la consulta anticorrupción de 2018 (prueba de M5), creencias frente a la persistencia, composición de la protesta, el momento de la contraagenda y la prospectiva de 2027-2028.

## 5. El contrato entre motores

Cada variable compartida tiene **un solo dueño**, que la escribe; los demás solo la leen, en la unidad del dueño y en un momento coherente con el orden del paso. El contrato tiene 132 variables (incluidas las de M0 y M10, que van fuera del paso). Está completo en `contrato` de `datos/ecuaciones_motores.json`, con la unidad, los lectores, el momento y el valor neutro de cada una; la lista `aristas` dice qué pasa de cada motor a cada otro y cuándo, para rehacer el diagrama.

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

### 5.3 Lazos dentro del mismo año

- **M7 (paso 2) ← M5 (paso 3): el empuje e_t de la curva de disposición W (M7.21).** M7 entrega W como función del empuje y M5 la evalúa con su empuje del mismo año; M7 ya no lee nada de M5 en el mismo año. W solo corre en exploración. Estado: corregido.

Con el orden del paso, ningún otro motor lee en el mismo año algo que se calcula después. Los dos casos que parecían lazo no lo son: la aprobación (M5.1) se calcula en el cierre, después de M2 y M4, y la elección usa la del cierre anterior; y M2 lee la protesta y el paro de M5, que salen de valores del año anterior.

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

Mientras no tengan productor, el término que las usa queda en exploración o en su valor neutro, y se dice. Ya resueltas en la integración: f^AG, fracción del experimento de capacidad de Q3 (es una palanca: la entrega M10 (corregido en M2).); Amortizaciones de la deuda (las lleva M2 (serie de SUAMECA en la historia; saldo sobre el plazo medio en escenarios).); Hogares nuevos elegibles e^nue (su dueño es M3 (corregido).); Población que lee M3 (la lee de M7 (corregido).); Transferencias por habitante que lee M4 (las entrega M3 (M3.4).); Legitimidad que lee M4 (m6 (corregido).); Tasas de los TES (m1 las transmite en la historia y M2 las entrega como tasa interna (corregido).).

### 5.5 Las variables, por dueño

| Variable | Unidad | Dueño | Lectores y momento | Neutro |
|---|---|---|---|---|
| Precios reales de las materias primas, ln P (café, petróleo, carbón, oro) (corregida) | log del índice real (2000 = 100, deflactado con el MUV) | M1 | M2, M4, M8: mismo año; M3, M5: año anterior; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | la serie observada; hacia el zoom, el AR(1) de Steven |
| Precio interno del café (corregida) | log de pesos constantes por carga de 125 kg | M1 | M2, M4, M5: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Términos de intercambio TI | índice, 2000 = 100 | M1 | M2: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Tasa de la Reserva Federal, Tesoro a 5 y 10 años, inflación de EE. UU. y MUV | % anual; índice | M1 | M2: mismo año; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | la serie observada; hacia el zoom, el AR(1) de Steven |
| Régimen de crisis global G | 0 o 1 | M1 | M2: mismo año; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | 0 |
| Exposiciones fijas por municipio E y precio por exposición x | unidad de la exposición × log del precio | M1 | M3, M4, M5, M7: mismo año | exposiciones fijas; x = 0 sin choque de precio |
| EMBI (spread), calificaciones, VIX y tasas de los TES observados (corregida) | puntos básicos; escala; puntos; % anual | M1 | M2: mismo año; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | la serie observada |
| Fase, pico y categoría de El Niño y La Niña | categoría; °C | M1 | M2, M3, M4: mismo año | la serie observada; sin choque, fase neutral |
| Desastres N, daño Δ y pérdidas de fondo | conteo; % del PIB | M1 | M2, M3, M4, M7, M8: mismo año | 0 |
| Emergencias por municipio (corregida) | conteo | M1 | M3: año anterior; M4: mismo año | 0 |
| Pandemia Q, rigor de las medidas y tasa de ataque | 0 o 1; índice 0-100; fracción | M1 | M2, M3, M4, M5, M6, M7, M8: mismo año; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | 0 |
| Dengue | casos por 100.000 | M1 | M3: mismo año | la media de la ventana |
| Flujo y stock nacionales de migrantes venezolanos | personas | M1 | M2, M3, M7: mismo año | la serie observada; sin éxodo, 0 |
| Exposición fija por enclave s^V_m (participación de cada municipio) (corregida) | fracción (suma 1) | M1 | M4: mismo año | fija (censo de 2018) |
| Ayuda de EE. UU. A | millones de USD de 2025 (año fiscal) | M1 | M3: año anterior; M4, M8: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Ayuda oficial al desarrollo y cooperación | millones de USD | M1 | M3: año anterior; M7: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Certificación D y exención W (corregida) | 0 o 1 | M1 | M3, M4, M5, M6: mismo año | certificado (D = 0) |
| Exportaciones al socio que se cierra X^V y cierre K | millones de USD; 0 o 1 | M1 | M2, M4: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Financiamiento multilateral disponible B^max | millones de USD | M1 | M2: mismo año; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | ausente (no 0) |
| Desembolsos observados del FMI, el Banco Mundial y el BID | millones de USD | M1 | M2: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Llegada τ_k y cobertura municipal de cada tecnología | año; % de centros poblados | M1 | M4, M7: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Adopción de las tecnologías de M1: cuentas de pago digital, IA y variedades resistentes | fracción | M1 | M2, M3, M8: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Ataques con drones armados | ataques por año | M1 | M3, M4, M8: mismo año | 0 |
| Rendimiento de la hoja de coca | t de hoja por ha y año | M1 | M4: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Avance de los saltos técnicos w_k y epidemia de roya | fracción; 0 o 1 | M1 | M2: mismo año | 0 |
| Reglas vigentes V y parámetros que fijan θ (registro ADICO), con aranceles, extradición, tarifas, aportes, factura electrónica y regla fiscal | 0 o 1; unidad de cada parámetro | M1 | M2, M3, M4, M5, M6, M8: mismo año; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | las reglas observadas |
| Índice de estabilidad de reglas | fracción de las reglas vigentes | M1 | M2: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Calendario electoral y del plan | 0 o 1 | M1 | M3, M4, M5: mismo año | las fechas reales |
| Eventos con fecha: acuerdos y procesos de paz, desmovilización, anuncio de 2014, apoyo externo y garantes, revelaciones, escándalos, emergencias declaradas | evento | M1 | M3, M4, M5, M6, M7, M8: mismo año | los eventos observados; sin evento, 0 |
| Eventos de ideas y normas por agenda | conteo; suma con signo | M1 | M7: mismo año | 0 |
| Producción de petróleo y de café y exportaciones por producto (corregida) | barriles; sacos de 60 kg; millones de USD | M1 | M2: mismo año; M3: año anterior | la serie observada; en escenarios, la trayectoria de M10 |
| Remesas y renta neta al exterior (corregida) | % del PIB | M1 | M2: mismo año | la serie observada; en escenarios, la trayectoria de M10 |
| Precios de la coca en finca y de la cocaína (solo modo histórico) | USD por kg | M1 | M4: mismo año | la serie observada |
| Damnificados por departamento (corregida) | personas | M1 | M5, M6, M7, M8: mismo año | 0 |
| Regularización de migrantes (fracción con permiso) | fracción | M1 | M2, M3, M6: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Decisiones de política observadas (tarifas, salario mínimo, aportes, fiscalización, aspersión y erradicación, rigor) (corregida) | unidad de cada palanca | M1 | M2, M4, M6: mismo año; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | las decisiones observadas; en escenarios, las palancas de M10 |
| Agenda de reformas observada (tipo, recaudo pedido y fecha) | evento | M1 | M5: mismo año | la agenda observada; en escenarios, la de M10 |
| Series de contexto: población del DANE y la ONU, WGI, V-Dem (con la censura de internet) y presencia de terceros (corregida) | varias | M1 | M3, M5, M6, M7: mismo año | la serie observada (modo histórico); en escenarios, su proceso |
| Clase de cada choque, interruptores aplicados y bitácora de choques | — | M1 | M10: mismo año, en el cierre (paso 9) | — |
| Series trimestrales del modo series | log; fracción | M1 | M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | nada (el exogenous de Steven) |
| Población por departamento, cohorte y área; urbanización; población en edad de trabajar y de votar (corregida) | personas; fracción | M7 | M1: año anterior; M2, M3, M4, M5, M6, M8: mismo año; M10: mismo año, en el cierre (paso 9) | la serie observada |
| Escolaridad por cohorte, área y departamento | años | M7 | M2, M4, M5: mismo año | la serie observada |
| Migrantes venezolanos por departamento y edad (corregida) | personas | M7 | M2, M4, M5, M6, M8: mismo año | la serie observada |
| Adopción de celular, internet y banda ancha; fracción que se informa por redes; cobertura 3G por departamento (corregida) | por 100 habitantes; %; fracción | M7 | M2, M5, M6, M8: mismo año | la serie observada |
| Capacidad de los medios para revelar escándalos (corregida) | índice 0-1 | M7 | M3, M4, M6, M8: mismo año; M5: mismo año, en el cierre (paso 9) | el índice con los componentes observados |
| Afiliación religiosa y fieles por iglesia, con la parte atribuida a choques | fracción; personas | M7 | M5, M8: mismo año | la serie observada |
| Tolerancia declarada a saltarse la ley J | fracción | M7 | M6: mismo año | la serie observada |
| Apoyo a la democracia, percepción de corrupción, polarización y rechazo a los migrantes | fracción | M7 | M10: mismo año, en el cierre (paso 9) | la serie observada |
| Apoyo a cada agenda y a su contraagenda (A^idea, adherentes de movimientos) | fracción | M7 | M5, M6, M8: mismo año | la serie observada o el nivel inicial |
| Curva de disposición a movilizarse W(·), entregada como función del empuje (corregida) | función | M7 | M5: mismo año | no se usa |
| Densidad organizativa y recursos de cooperación | entidades por 100.000; millones de USD | M7 | M5, M8: mismo año | la serie observada |
| Resultados electorales: continuidad, curules por bloque, NEP y participación | 0 o 1; fracción | M5 | M7: año anterior; M8: mismo año; M10: mismo año, en el cierre (paso 9) | los resultados observados |
| Cuota de la coalición s, celda de favorabilidad F_g y gobernabilidad G_g (corregida) | fracción; categoría | M5 | M8: mismo año; M10: mismo año, en el cierre (paso 9) | la coalición observada |
| Cuotas del gabinete Q (corregida) | fracción | M5 | M3: mismo año | el reparto observado en ministro-días |
| Reformas aprobadas: tipo, fecha de vigencia, fracción retenida y recaudo de la ley | lista | M5 | M2, M3: mismo año; M9: mismo año, en el paso 10 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 9); M1: año anterior | las reformas observadas |
| Reformas retiradas y hundidas | lista | M5 | M2: mismo año; M10: mismo año, en el cierre (paso 9) | las observadas |
| Acuerdos de gasto tras un paro | billones de pesos | M5 | M2: mismo año | los observados; en escenarios, exploración |
| Normas caídas en las cortes y su efecto diferido | lista | M5 | M2, M3: mismo año; M1: año anterior | los fallos observados |
| Intensidad de la protesta I | luchas por año; índice I/e^μ | M5 | M2, M8: mismo año; M10: mismo año, en el cierre (paso 9); M1: año anterior | la serie del CINEP |
| Paro nacional | 0 o 1; días | M5 | M2, M6: mismo año; M9: mismo año, en el paso 10 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 9) | los paros observados |
| Aprobación presidencial A | fracción; logit | M5 | M9: mismo año, en el paso 10 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 9) | la serie de la EAD |
| Multiplicador de momios del voto por bloque y departamento | razón | M8 | M5: año anterior | 1 (μ = 0) |
| Alianzas electorales entre bancadas, movimientos e iglesias | partición | M8 | M5: año anterior | sin alianzas |
| Gabinete G*, apoyo L*, participaciones y cuotas de curules s^G y s^L | conjunto; fracción | M8 | M5: año anterior; M10: mismo año, en el cierre (paso 9) | la coalición observada |
| Multiplicador del control del territorio ln m^T (solo exploración) (corregida) | log de momios | M8 | M4: mismo año | 0: en lo publicado no se emite |
| Partición, aliados efectivos, semáforo, riesgo de ruptura, clase de cada par, motivos y diagnósticos | — | M8 | M10: mismo año, en el cierre (paso 9) | sin alianzas |
| Inversión pública efectiva I^ef, con su cota por la fuga | billones de pesos de 2015 | M3 | M2: mismo año | ejecución 1 y fuga 0 |
| Gasto ejecutado en caja, rezago (reservas y cuentas por pagar) y apropiación vigente por partida y nivel (corregida) | billones de pesos de 2015 | M3 | M2: mismo año; M10: mismo año, en el cierre (paso 9) | la ejecución observada |
| Obras inconclusas y saldo de reconstrucción | billones de pesos de 2015 | M3 | M2: mismo año; M10: mismo año, en el cierre (paso 9) | 0 |
| Presencia estatal efectiva: capacidad propia s/100 e inversión efectiva por habitante (corregida) | índice 0-1; pesos de 2015 por habitante | M3 | M4: mismo año | la capacidad y la inversión observadas |
| Transferencias por habitante (SGP y regalías) | pesos de 2015 por habitante | M3 | M4: mismo año | las observadas |
| Fuga armada contable (cota) | billones de pesos de 2015 | M3 | M4: mismo año | 0 |
| Fuga política contable hacia maquinarias (cota) (corregida) | % del PIB | M3 | M5: año anterior | 0 |
| Hallazgos, probabilidad de auditoría, recursos discrecionales y fuga de base (corregida) | billones de pesos de 2015; fracción | M3 | M5: mismo año, en el cierre (paso 9); M6: mismo año | los hallazgos observados; fuga de base en su rango |
| Bien público efectivo por habitante | pesos de 2015 por habitante | M3 | M6: año anterior | ejecución 1 y fuga 0 |
| Ejecución en caja por partida e_k y fuga (enganches execSpending y reach) | fracción | M3 | M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | e = 1 y fuga 0 |
| Pulso g de los programas que pagan en cuenta y hogares nuevos elegibles e^nue (corregida) | 0 o 1; fracción de hogares | M3 | M1: año anterior | 0 |
| Renta capturable local: SGP, SGR, regalías y recursos propios | billones de pesos de 2015 | M3 | M8: año anterior | la observada |
| Evasión del IVA y de la renta de sociedades | fracción del recaudo potencial | M6 | M2: mismo año | la historia observada |
| Informalidad laboral y necesidad (corregida) | fracción de los ocupados | M6 | M2: mismo año; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | la historia observada |
| Pago de la cartera declarada | fracción de los deudores | M6 | M2: mismo año | 0,05 y 0,02 |
| Razón de momios del desvío Ω (solo en E1) | razón | M6 | M3: año anterior | 1 |
| Disposición a incumplir de los cultivadores de coca (exploración) (corregida) | fracción (M4 la pasa a su freno en logit) | M6 | M4: mismo año | inc = inc_0 (freno 0) |
| Legitimidad L (confianza institucional, índice de cinco ítems de LAPOP) (corregida) | fracción | M6 | M4, M8, M10: año anterior | la historia observada |
| Confianza interpersonal T^p (corregida) | fracción (M2 la usa en %) | M6 | M2, M8: año anterior | la historia observada |
| Memoria de revelaciones R y revelaciones internas | revelaciones de exposición nacional | M6 | M3, M7: año anterior | 0 |
| Sanción desigual DS y capacidad judicial relativa κ^J (corregida) | índice; razón | M6 | M7, M8: año anterior | lo observado; κ^J = 1 |
| Costo de incumplir para chooseInformality | unidades de costo del zoom | M6 | M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | 0 |
| Tipos, reparto por motivo y normas de papel | fracción; puntos; lista | M6 | M10: mismo año, en el cierre (paso 9) | tipos apagados |
| Probabilidad de cada estado de control por unidad y tipo | fracción | M4 | M8: año anterior; M10: mismo año, en el cierre (paso 9) | la historia filtrada |
| Población bajo dominio armado por tipo | fracción | M4 | M6: año anterior | la historia filtrada |
| Dominio armado por grupo de municipios | fracción de municipios | M4 | M3: año anterior | la historia filtrada |
| Tasa de homicidios (corregida) | por 100.000 habitantes | M4 | M2: mismo año; M5, M10: mismo año, en el cierre (paso 9) | la serie observada |
| Violencia letal por responsable, por departamento | por 100.000 habitantes | M4 | M7: año anterior | la serie observada |
| Favorabilidad por actor (descriptiva) y neta de cada armado | desviaciones estándar; logit | M4 | M8: año anterior; M10: mismo año, en el cierre (paso 9) | los componentes observados |
| Coca: hectáreas, producción potencial y renta realizada | ha; t de cocaína; USD | M4 | M2: mismo año; M1, M8: año anterior | la serie observada |
| Renta del oro (corregida) | índice (exposición × precio) | M4 | M8: año anterior | la observada |
| Precios de la coca y cocaína al consumidor (escenarios) | USD por kg; % de cambio | M4 | M10: mismo año, en el cierre (paso 9) | los observados |
| Desplazamiento por municipio de origen | personas | M4 | M2, M3, M7: año anterior | la serie observada |
| Tierra abandonada acumulada | ha | M4 | M2: año anterior | la observada |
| Recaudo propio territorial | pesos | M4 | M3: año anterior | el observado |
| Presupuesto territorial bajo dominio armado, por tipo y grupo | pesos | M4 | M3: año anterior | la historia filtrada |
| Electores bajo dominio y en disputa, por tipo y departamento | electores; fracción del voto | M4 | M5, M8: año anterior | la historia filtrada |
| Seguridad, crimen y extorsión por región del zoom | índices; costo por unidad de producto | M4 | M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | κ_s = χ = 0 (el zoom queda idéntico) |
| Capacidad estatal en red de municipios (agencias) y su agregado nacional (pendiente) | agencias; desviaciones estándar del WGI con el puente de M0 | M4 | M2: mismo año | φ = 0 (sin red) |
| PIB real, PIB por habitante y crecimiento | billones de pesos constantes de 2015; % | M2 | M1, M5: año anterior; M9: mismo año, en el paso 10 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 9) | la serie observada (con la cuña) |
| Crecimiento de tendencia del PIB y de la fuerza laboral, para el zoom | por trimestre | M2 | M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | los de config.js |
| Valor agregado nacional y por sector | billones de pesos constantes | M2 | M4, M8: año anterior | la serie observada |
| Ingreso por habitante, nacional y por departamento | pesos constantes | M2 | M6, M7: año anterior | la serie observada |
| Desempleo y participación laboral | % de la fuerza laboral; fracción | M2 | M5: mismo año, en el cierre (paso 9); M5, M6, M7: año anterior; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | la serie observada |
| Inflación, su meta, la inflación esperada y el salario real (corregida) | % anual; índice | M2 | M5: mismo año, en el cierre (paso 9); M5, M6: año anterior; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | la serie observada |
| Pobreza, Gini e ingreso de los 20 grupos | %; índice 0-1; pesos constantes | M2 | M5, M6: año anterior; M9: mismo año, en el paso 10 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 9) | las series oficiales con sus cortes |
| Ocupados con ingreso menor que el mínimo y carga legal (pendiente) | fracción | M2 | M6: año anterior | la observada |
| Recaudo por impuesto y total; impuestos por grupo | % del PIB | M2 | M6: año anterior; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | la serie observada |
| Balance global y primario, intereses, ajuste flujo-saldo y umbral de la regla | % del PIB | M2 | M9: mismo año, en el paso 10 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 9) | la serie observada |
| Deuda bruta y neta, su composición, la tasa efectiva y la tasa interna (TES) (corregida) | % del PIB; % anual | M2 | M9: mismo año, en el paso 10 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 9) | la serie observada |
| Rigidez y gasto rígido por componente, con su piso legal | fracción; % del PIB | M2 | M3: año anterior; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | la observada |
| Presupuesto aprobado para el año siguiente (envolvente y componentes rígidos), monto de reconstrucción, PIB nominal y deflactor (corregida) | billones de pesos; índice | M2 | M3: año anterior; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | el aprobado observado |
| Cláusula de escape activada y gasto de emergencia con fecha (corregida) | 0 o 1; % del PIB | M2 | M1: año anterior; M9: mismo año, en el paso 10 (solo cuando se pide el zoom) | la observada |
| Tipo de cambio real y nominal (TRM) (corregida) | índice; pesos por dólar | M2 | M1, M3: año anterior; M9: mismo año, en el paso 10 (solo cuando se pide el zoom); M10: mismo año, en el cierre (paso 9) | la serie observada |
| Ingreso nacional disponible y ganancia de intercambio | billones de pesos constantes | M2 | M10: mismo año, en el cierre (paso 9) | la serie observada |
| Participaciones sectoriales del valor agregado | fracción | M2 | M10: mismo año, en el cierre (paso 9) | la serie observada |
| Estado del año (para las escalas de M8) | — | M2 | M8: año anterior | la historia |
| Diferencias pareadas del zoom: default a 40 trimestres, primer default, deuda, déficit, spread, nota, colchón, cola, deriva, estallido (diagnóstico), bitácora y PIB constante | puntos de probabilidad; trimestres; fracción del PIB; pb | M9 | M10: mismo año, en el paso 10 (solo cuando se pide el zoom) | la huella de tools/regresion.js |
| Efectos con su rango, anchos «sin dato», peldaños, procedencia y etiquetas de los contrafactuales | la de cada canal | M0 | M1, M2, M3, M4, M5, M6, M7, M8, M9, M10: fuera del paso | 0 si es aditivo; 1 si es multiplicativo |
| Series observadas con cortes y error de medida | la de cada serie | M0 | M1, M10: fuera del paso | la serie observada |
| Patrones con métrica, tolerancia, nulos y huella | — | M0 | M10: fuera del paso | — |
| Hechos de alianza (80) | registros | M0 | M8: fuera del paso | — |
| Contrato, modo de cada motor, celda de escenario, semillas, palancas, interruptores, pedidos del zoom y tablas fijas (pesos departamento → subregión) | — | M10 | M1, M2, M3, M4, M5, M6, M7, M8, M9: fuera del paso | un solo juego de parámetros, modo neutro |
| Cuña de cada serie en su escala, con la serie modelada sin cuña | la de cada serie | dueño de cada serie | M10: fuera del paso | la cuña año a año |
| Qué serie, periodo y canal usó cada coeficiente estimado | registros | cada motor (M2 a M8 y M10) | M0: fuera del paso | — |
| Bitácora causal y tres partes de cada cifra | — | cada motor (M1 a M9) | M10: mismo año, en el cierre (paso 9) | — |

## 6. Un estudio, un rol

La regla 6 de la arquitectura: cada estudio tiene un solo rol en todo el sistema (ancla, patrón de calibración o patrón reservado). Se revisaron todas las citas de los once motores contra el catálogo (872 fuentes): 384 usos de 117 estudios y documentos. Las verificaciones de cada motor ya habían quitado la mayoría de los dobles roles; quedan estos:

| Estudio | Roles que tenía | Cómo queda | Estado |
|---|---|---|---|
| Lombardo y otros (2021), `lombardo-2021-cedlas-290-exodo-distribucion` | Patrón reservado propuesto en M2 (pobreza y Gini por punto de inmigrantes) y ancla en la matriz de choques (migratorio.economia), copiada como ancla en M10; M6 toma del mismo informe un dato descriptivo (0,638 de los inscritos en el RAMV con PEP en 2018). | Queda como patrón reservado. El ancla del canal migratorio es Peñaloza-Pacheco (2022), que mide salarios y empleo, lo que mueve el modelo; la pobreza y el Gini de Lombardo prueban si los 20 grupos de M2 lo propagan bien. Corregido en M10; falta la matriz de choques. El dato de M6 se registra partido por variable o se cita de su fuente primaria. Aviso de M0: los dos estudios comparten autor y datos (GEIH 2013-2019), así que esa prueba no es independiente y vale como chequeo de coherencia hasta tener otra estimación. | corregido en M10; pendiente en la matriz |
| Gewehr, Ruffoni y Carvalho (2019), `gewehr-2019-bass-tic` | Ancla en M7 (previos de las tecnologías nuevas) y en M10 (adopción de referencia de Brasil), y par de validación de la regla de anchos de M0 (V3). | Queda como ancla (el uso mejor identificado: son los únicos p y q medidos fuera de Colombia). V3 de M0 se queda sin pares hasta encontrar otro estudio que no fije nada. Corregido en M0. | corregido |
| Drazen y Eslava (2005), patrón reservado 14 | Patrón reservado en M3 y justificación del ancho previo de ν en M3 («algo más del triple de su +15 %»). | Queda como patrón reservado; el previo de ν pasa a previo de diseño y ya no lo cita (si se quiere otro ancho, sale de la regla M0.6). Corregido en M3. | corregido |
| Kugler y Kugler (2009), `kugler-kugler-2009-payroll-taxes` | Ancla en M6 (respuesta de la nómina) y del ancho del costo de M6 en el zoom (M9); M0 lo describía como «objetivo de θ» del zoom, que sería calibrar. | Queda como ancla: M9 no recalibra θ (el desajuste del zoom se publica como error de estructura). Corregido el texto de M0. | corregido |
| Acemoglu, Robinson y Santos (2013) | En los motores, solo patrón de calibración 25 (M8; M4 usa los votos coaccionables como exposición). El catálogo le da cuatro usos y FUENTES-MOTOR le da roles de parámetro y validación en M0, M4 y M8. | Solo patrón de calibración 25. Hay que corregir el catálogo, FUENTES-MOTOR y el diagrama. | pendiente en el registro |
| Olken (2007), `olken-2007-monitoring-corruption` | Patrón reservado de E2 en M3; el catálogo y FUENTES-MOTOR lo llaman ancla de M6, que no lo usa. | Solo patrón reservado (M3). Hay que corregir el catálogo y FUENTES-MOTOR. | pendiente en el registro |
| Estudios de la rebaja de 2012 (Kugler, Kugler y Herrera-Prada 2017; Fernández y Villar 2017; Bernal y otros 2017; Morales y Medina 2016) | Patrón reservado 11 en M6, M9 y M10; el catálogo les da usos de parámetro, calibración y validación. | Solo «reservado 11» en procedencia.json. | pendiente en el registro |
| Mejía, Prem y Vargas (2023), patrón reservado 23 | El mismo rol con dos ids: el artículo en M4 (`prem-vargas-mejia-2023-anuncio-coca`) y el paquete de réplica en M6 (`f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica`). | Unir los ids en el catálogo (M0 halló otros dos estudios con dos ids, entre ellos Caruso y otros). | pendiente en el registro |
| Ch, Shapiro, Steele y Vargas (2018) y los estudios de los patrones 11, 18 y 24 | Patrones (26 reservado; 11 y 24 reservados; 18 de calibración), pero el diagrama los muestra en la columna de M0 con uso «parámetro» o «calibración». | Corregir el diagrama: M0 los guarda, no los usa. | pendiente en el diagrama |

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

**Los treinta patrones de la arquitectura**, con su rol y los motores que los usan:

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

Patrones reservados que proponen las especificaciones y debe decidir el arquitecto: Migración y distribución (Lombardo y otros 2021) (M2); Dividendo de paz y brecha con los pares (T08) (M2); Reformas de 1998-2014 (Congreso Visible y la Cámara) (M5); Separación de Q2a frente al FAVAR de Echavarría y otros (2012) (M10); Prueba de Δ de la reforma del SGR de 2012 (Bonet, Pérez y Marín 2019) (M3); Mejía y Restrepo (2013), «Bushes and Bullets» (M4).

**Por corregir en el registro:** datos/procedencia.json no existe: la prueba automática de un estudio, un rol no puede correr. Este archivo trae la lista de roles para crearlo. Catálogo: Acemoglu, Robinson y Santos (2013) solo patrón 25; Olken (2007) solo reservado de M3; los estudios de la rebaja de 2012 solo reservado 11; unir los ids duplicados. Matriz de choques: Lombardo y otros (2021) como patrón reservado propuesto, no ancla. FUENTES-MOTOR y diagrama: quitar los usos de «parámetro» y «calibración» de los estudios que son patrones (11, 18, 24, 25, 26).

## 7. Libres frente a patrones

La regla de la sección 4.5 de la arquitectura: a lo sumo un parámetro libre por cada tres criterios independientes de calibración que lo mueven (dos criterios de la misma serie en años vecinos cuentan como uno, y no cuentan los que un modelo nulo pasa); al menos un tercio de los patrones nunca calibra; y si más de un tercio de los libres de un motor no se identifica, vuelven a su valor de la literatura o a neutro. El conteo de criterios de esta tabla es a mano: `patrones.json` todavía no existe y el cribado de Morris no se ha corrido.

| Motor | Tope de la arquitectura | Libres declarados | Patrones de calibración | Reservados | Criterios independientes | Libres que admite la regla | Nota |
|---|---|---|---|---|---|---|---|
| M0 | 0 | 0 | — | — | — | 0 | No simula: sus reglas se prueban con V1 a V6 (procedencia, cobertura de los anchos, auditoría). |
| M1 | 0 | 0 | — | — | — | 0 | Todo es estimado con su propia muestra (AR(1), Markov, Poisson, Bass) y se prueba fuera de muestra (estimar hasta 2005, probar 2006-2025). |
| M2 | 8 | 7: κ_u, ν_u, σ, ε_A, ε_S, ρ_π, σ_w | 1, 2, 3, 4, 5, 7, 8, 9, 10 | 6 | unos 19 en 1970-2005 antes de la prueba contra el nulo: 3 del patrón 1, 2 del 2, 2 del 3, 3 del 4, 2 del 5, 2 del 7, 1 del 8, 2 del 9 y 2 del 10 | 3 | Por grupo: σ, ε_A y ε_S tienen 3 criterios (patrón 4), así que admiten 1; κ_u y ν_u tienen 2 del patrón 9 más 2 de las caídas del patrón 2, así que admiten 1; ρ_π tiene 2 y el cambio de ancla la cumple por construcción, así que no admite ninguno; σ_w tiene 3 (Gini de 1980 y 1999 y la pobreza de 2002-2005), así que admite 1. Propuesta: κ_u, ν_u y ρ_π pasan a «estimado» (ya tienen su MCO en 1970-2005 y se juzgan en la bóveda), y del trío del cambio estructural queda uno libre; lo confirma el cribado de Morris al sellar patrones.json. |
| M3 | 3 | 0 | — | 13, 14 | — | 0 | El patrón 12 ya no calibra: mezcla definiciones distintas, contiene la fuga y su inventario de obras es posterior al corte; sus partes quedan como chequeos de coherencia sin peso. θ_cap, ψ y ν se estiman con su muestra y se juzgan fuera de muestra. |
| M4 | 5 | 5: β_c, β_p, ψ_V, ψ_D, φ_q | 15, 16, 18, 19, 20 | 17, 22, 23, 24, 26, 28 | patrón 18: un estudio con dos criterios (café y petróleo) más dos episodios que se agregan (ruptura del pacto cafetero de 1989 y bonanza de 2010-2012); patrón 15: total y dos picos de HRDAG; patrón 20: año, lugar y nivel del pico; patrón 19: año y nivel del pico y mínimo de 2012 | 4 | Cumple si el patrón 18 llega a seis criterios independientes; si no, β_p pasa a rango de sensibilidad (lo dice M4). φ_q necesita la serie anual del gasto antidrogas, que hoy es huérfana. |
| M5 | 2 | 2: b, z* | 29 | 30 | b: la regresión de las luchas sobre el agravio (1976-2014); z*: la frecuencia de 2 paros en 45 años y ninguna falsa alarma | 1 | b se ajusta con una regresión en su propia muestra: es un «estimado» y se juzga en 2015-2026. z* tiene 2 o 3 criterios: queda como único libre. |
| M6 | 2 | 2: μ, λ_L | 8, 9, 29 | 11 | evasión del IVA y de la renta (2005-2012), informalidad y cotizantes (2001-2012), confianza (1996-2014) y el choque conjunto de 2019-2021 | 2 | Ninguno de los dos se identifica con la historia nacional: por la regla 3 se recorren como rango hasta pasar la prueba de identificación. En la práctica, 0 libres. |
| M7 | 0 | 0 | — | 30 | — | 0 | Los parámetros de Bass y de las creencias se estiman hasta 2012 y se prueban con V1 a V10 (V4 es el patrón reservado 30, compartido con M5). |
| M8 | 1 | 1: μ | 25, 27 | 27 | patrón 25: voto de terceros en el Senado de 2002 y 2006, voto del ganador presidencial y voto nominal | 1 | El patrón 27 calibra hasta 2012 y valida desde 2013; solo 3 hechos cerrados después de 2012 pueden validar, así que va validación cruzada. |
| M9 | 0 | 5: g_M, g_A, c_0, c_V, c_r | — | 11 | unos 14: EMBIG por régimen (3), pendientes frente al VIX y la tasa (2), picos del VIX de 1998, 2002 y 2008 (3) y la senda de M2 y el desempleo en cada ancla (6) | 4 | Solo en el juego aparte de la corrección de la deriva; config.js no cambia. Con menos de 15 criterios, g_A no se libera (y además pide el sí de Steven). |
| M10 | — | 0 | — | 11 | — | 0 | Decisiones de análisis fijadas antes de calibrar; ningún libre. |

**Cuenta.** La arquitectura preveía 21 libres nominales (M2 8, M3 3, M4 5, M5 2, M6 2, M8 1) frente a 18 patrones de calibración y 11 reservados. Las especificaciones declaran 17 libres en la cadena anual (M2 7, M4 5, M5 2, M6 2, M8 1) y 5 más en el juego aparte del zoom, que la arquitectura contaba como recalibraciones. Se usan 17 patrones de calibración (1, 2, 3, 4, 5, 7, 8, 9, 10, 15, 16, 18, 19, 20, 25, 27, 29; el 12 dejó de calibrar) y 11 reservados (6, 11, 13, 14, 17, 22, 23, 24, 26, 28 y 30; el 27 valida desde 2013), así que la reserva de un tercio se cumple (11 de 30).

**Lo que no cumple.** Con los criterios que hay, la regla admite unos 15 libres, no 22. M2 es el que más se pasa: sus 7 libres tienen unos 19 criterios en 1970-2005, pero repartidos por grupo solo sostienen 3. M5 tiene 2 donde la regla admite 1, y los 2 de M6 no se identifican con la historia nacional, así que en la práctica son rangos. La propuesta, que no cambia ninguna ecuación: pasar a «estimado» (juzgado fuera de muestra) lo que ya tiene su propia regresión (κ_u, ν_u y ρ_π en M2; b en M5), dejar uno solo del trío del cambio estructural, y confirmarlo con el cribado de Morris al sellar `patrones.json`. Si no se hace, el conteo efectivo queda por encima de la regla y se publica así.

## 8. Lo que queda abierto

- M4: restaurar la red de capacidad de Acemoglu, García-Jimeno y Robinson en M4.16 (ln c = a + φ·Ω·ln c, matriz del paquete de AGJR, φ·ρ(Ω) ≤ 0,9, puente de M0 entre la capacidad de M3 y las agencias) y declarar su capacidad en red a M2. Hoy nadie la calcula.
- Huérfanas por cerrar (17): gasto antidrogas (M1/M10), autonomías étnicas (M1), protesta contra armados y luchas municipales (M5, con los microdatos del CINEP), elecciones locales en escenarios (M10), cobertura de programas (M3), violencia contra la prensa (M1), muertes por departamento (M7), terceros que promueven agendas (M10), pulsos de política (M1), pagos públicos por cuenta (M3), mínimo por región (M2), índice de cumplimiento local (M6 o quitarlo), conversión hoja-cocaína (parámetro de M4), detección por tecnología en el zoom (M6), spread en escenarios (M10 con su intervalo) y capacidad en red (M4).
- M2: bajar los libres a los que admite la regla 4.5 (propuesta: κ_u, ν_u y ρ_π a «estimado»; uno del trío σ, ε_A, ε_S) y confirmarlo con el cribado de Morris al sellar patrones.json.
- M5: pasar b a «estimado» (regresión en su propia muestra); z* queda como único libre.
- Diagrama (datos_pagina.json): regenerar las aristas desde este contrato (la lista «aristas» de este archivo); la confianza y la legitimidad salen de M6, no de M7; faltan M2 → M3, M3 → M1, M5 → M8, M5 → M6, M5 → M1, M6 → M8, M3 → M8 y las de M1 a M9 hacia M10.
- Arquitectura, sección 2.7: la fila «Confianza interpersonal e institucional» pasa de M7 a M6.
- Registro de procedencia (datos/procedencia.json, por crear): los roles de esta integración, las particiones por periodo y por variable, y los arreglos del catálogo (Acemoglu, Robinson y Santos 2013 solo patrón 25; Olken 2007 solo reservado de M3; los estudios de la rebaja de 2012 solo reservado 11; unir los dos ids de Mejía, Prem y Vargas 2023 y los otros dos estudios con dos ids; Lombardo y otros 2021 como reservado en la matriz de choques).
- Matriz de choques (datos/matriz_choques.json) y CHOQUES-MOTOR.md: Lombardo y otros (2021) pasa de ancla a patrón reservado propuesto en migratorio.economia; los 9 eventos que fijan un parámetro y validan otro cruce con un motor en común necesitan que procedencia.json diga que miden variables distintas (hallazgo de M0).
- Generadores de cada motor (en la carpeta de trabajo de la sesión): las correcciones de esta integración se hicieron sobre los .md y .json; volver a correr un generador sin ellas las revierte. El guion parches.py de la integración las vuelve a aplicar.
- Las tablas de patrones (patrones.json) y de efectos (efectos.json) no existen: la regla 4.5 se juzga hoy con un conteo de criterios a mano, que hay que repetir contra los modelos nulos.
- Correr el prototipo mínimo (M2, embudo de M3 y M4 por departamento) para medir el costo por corrida antes de prometer la malla de escenarios.

## 9. Preguntas que esperan su decisión

Las de los once motores, sin repetir, en orden de urgencia (las dos primeras frenan la etapa E0). Las técnicas las resolvió esta integración: el dueño de la confianza (M6), el dueño de la red de capacidad (M4), el del reparto de los migrantes (M7) y el de las cuotas (M5).

**1. ¿Firmamos a su nombre las solicitudes de datos que hoy frenan tres motores?**

*Ejemplo.* Sin los microdatos del CINEP (unas 23.000 luchas de 1975-2015 con fecha y municipio), M5 calibra los paros grandes con dos casos (1977 y 2013) y solo a escala nacional, y la difusión de ideas de M7 no sube del peldaño 5. ACLED validaría por departamento los paros de 2019 y 2021. La Encuesta Nacional de Diversidad Religiosa de 2019 (11.034 casos, microdatos no publicados) daría la religión por región. La base de alcaldes de Daly (2021: 515 elecciones reñidas, 358 ganadas por el candidato ligado a armados en 220 municipios) le daría cifra al único canal de M8 hacia el territorio, que hoy no tiene ninguna. V-Party daría la posición de hasta 13 partidos de 1970 a 2019; sin ella, la distancia entre dos bancadas se sortea al azar. V-Party pide correo, género y aceptar su política de privacidad; ACLED, una cuenta con su correo.

- (a) Todas: CINEP, ENDR, ACLED, la carta a Daly y V-Party (y PELA-USAL solo si V-Party no cubre los partidos posteriores a 2019).
- (b) Solo las que no piden datos suyos más allá del nombre: CINEP, ENDR y Daly.
- (c) Ninguna: la protesta queda nacional, las ideas en peldaño 5, el canal de M8 al territorio sin cifra y las posiciones de los partidos al azar.

*Recomendación:* (a). Ninguna se puede pedir sin su nombre, ninguna tiene un costo conocido, y son las que más suben de peldaño a M5, M7 y M8.

**2. ¿Quién coteja a mano una muestra de las cifras del banco, y cuántas?**

*Ejemplo.* Con unos 120 efectos en el banco, el 10 % que pide la arquitectura son 12 cotejos; si los 12 salen bien, el error real todavía puede llegar a 20,8 % (cota de 95 %, sin reposición). Para poder decir «menos de 10 %» hacen falta 26 cotejos sin error; con 30, la cota baja a 7,5 %, y con un error en 30 queda en 13,3 %.

- (a) 12 cotejos, el 10 %.
- (b) 30 cotejos al azar, repartidos por peldaño.
- (c) Todas las anclas (hoy 49 en la matriz de choques).

*Recomendación:* (b), hechos por alguien que no construye el modelo: Steven, si también guarda el sello, o usted.

**3. En la prueba de estrés del zoom desde 2026, ¿el statu quo lleva la regla fiscal vigente o se corre «sin ajuste», como en el juego de Steven?**

*Ejemplo.* Desde 2026, con deuda de 64,5 % del PIB y balance primario de −3,5 %, el zoom sin ajuste quiebra en 100 % de las semillas antes de 10 años: cualquier medida sale «igual» (100 % frente a 100 %). Con la regla prendida, el statu quo deja de ser un default seguro y la diferencia pareada vuelve a medir algo.

- (a) Con las reglas vigentes en cada ancla: la regla fiscal con su cláusula de escape y la reacción que estima M2.
- (b) Sin ajuste, comparando el trimestre del primer default.
- (c) Las dos, con (a) como lectura principal y (b) como sensibilidad.

*Recomendación:* (c), consultado con Steven, porque cambia qué significa «statu quo» en su laboratorio.

**4. ¿La compuerta del zoom (menos de 20 % de default a 40 trimestres) se juzga con el valor medido o con el límite superior de su intervalo?**

*Ejemplo.* Con 200 semillas por ancla, un default medido de 17 % tiene un intervalo de 95 % de 11,8 % a 22,2 %: pasa con el valor medido y no con el límite superior. Con la lectura del valor medido, un zoom cuyo default real es 20 % pasaría la compuerta cerca de la mitad de las veces.

- (a) El valor medido, como dice hoy la arquitectura.
- (b) El límite superior del intervalo de 95 %.
- (c) El valor medido, con 1.000 semillas por ancla.

*Recomendación:* (b): es la única lectura en la que pasar muestra que el default está por debajo de 20 %. Con 1.000 semillas (unos 8 segundos por ancla) la exigencia baja a un medido de unos 17,5 %.

**5. ¿Cómo se comparan una medida que da más riqueza y otra que reparte mejor, para ordenarlas en Q7?**

*Ejemplo.* La medida A sube el crecimiento del PIB por habitante 0,3 puntos al año y baja el Gini 0,5; la B lo sube 0,1 y baja el Gini 2. Medida cada diferencia frente a su variación histórica (0,94 puntos de crecimiento y 3,1 de Gini), gana la B; con pesos iguales también; con 80 % del peso en la riqueza gana la A.

- (a) Sin pesos: cada objetivo frente a su variación histórica, y cuenta el peor de los dos.
- (b) Pesos que usted fija entre riqueza y distribución.
- (c) Dos órdenes separados, uno por objetivo.

*Recomendación:* (a), con los dos órdenes de (c) publicados al lado. La escala del Gini (2,0 con los 30 datos de 1980-2024, o 3,1) también la decide usted; mientras tanto se publican las dos.

**6. ¿Las medidas sin estudio entran al orden de Q7, o van en la misma tabla sin puesto?**

*Ejemplo.* La medida A tiene estudio y suma entre +0,3 y +0,6 puntos de crecimiento; la B no tiene estudio y entra con −0,9 a +0,9, el mayor efecto medido de su clase. Ordenadas por arrepentimiento, B queda debajo de A por construcción: el orden diría «es peor» cuando lo cierto es «no se sabe».

- (a) Ordenarlas con su intervalo: quedan al fondo.
- (b) En la misma tabla, sin puesto, con el estudio que haría falta para darles cifra.
- (c) Darles un previo suyo, marcado como juicio suyo, y ordenarlas con él.

*Recomendación:* (b).

**7. Cuando un efecto no tiene estudio pero la contabilidad fija su signo, ¿se muestra de cero a su techo en vez de un intervalo simétrico?**

*Ejemplo.* El gasto fiscal por la migración venezolana no está medido y el Comité de la Regla Fiscal recomendó hasta 0,5 % del PIB al año: con la regla simétrica iría de −0,5 % a +0,5 %, y un gasto negativo no existe. En cambio, nadie sabe si la plata que se reparte por cuota para sostener la coalición rinde menos o más: ahí el signo no lo fija la contabilidad, y suponer que rinde menos sería una afirmación política.

- (a) Siempre simétrico.
- (b) De cero al techo solo cuando la contabilidad o la definición fijan el signo (el gasto en migrantes sí; la plata de cuota no), con la misma marca «sin evidencia».
- (c) Sin cifra hasta tener estudio.

*Recomendación:* (b): no muestra signos imposibles y no le pone signo a lo que nadie ha medido.

**8. ¿Las trampas de baja confianza salen en las respuestas como escenario o solo como un mapa de exploración sin cifras?**

*Ejemplo.* Con el reproche de los pares medido en Colombia (0,37) y el costo moral en su máximo de prueba (2,0), la evasión del IVA de 23 % tendría un segundo equilibrio, malo, si una caída de 10 % del intercambio fiscal bajara la confianza unos 9 puntos o más; con 5 puntos no hay trampa. Nadie ha medido esos puntos y la historia descarta 12 o más.

- (a) Mapa de exploración, sin cifras: dónde existiría la trampa según valores no medidos.
- (b) Escenario en la malla de Q7, con calidad baja.
- (c) No mostrarlas.

*Recomendación:* (a): la cifra dependería de dos parámetros sin estudio; el mapa dice qué habría que medir.

**9. ¿Los términos de M7 cuya clase no tiene ningún efecto medido quedan sin cifra, o entran con un intervalo sacado de los datos?**

*Ejemplo.* Hay 11 términos así (cooperación, eventos y redes en las ideas, escalones del techo, agravio en los umbrales, organizaciones tras desastres, medios ante desastres, presencia de migrantes, encuadre de prensa, sanción desigual y polarización de élites). Darles el mayor cambio observado de su variable (por ejemplo, ±0,10 en el rechazo a los migrantes) haría que esa serie dejara de validar.

- (a) Mantenerlos en exploración, sin cifra.
- (b) Darles el mayor cambio observado, y perder esas pruebas.

*Recomendación:* (a): con (b) los intervalos saldrían de los mismos datos que deberían juzgarlos.

**10. ¿Qué tecnologías nuevas quiere ver llegar en los escenarios de 2027 a 2040?**

*Ejemplo.* La IA generativa expone de 26 % a 38 % de los empleos en América Latina y de 2 % a 5 % son sustituibles del todo (OIT y Banco Mundial 2024, rango duplicado por ser de otra región). Si se difundiera como el celular, el internet o la banda ancha, la adoptarían entre 2 % y 10 % de los puestos expuestos en 2030, entre 14 % y 61 % en 2035 y entre 38 % y 96 % en 2040.

- (a) Solo las que tienen datos en Colombia: IA generativa y drones armados.
- (b) Además las que usted nombre, cada una sin efecto medido y con intervalo ancho.
- (c) Ninguna nueva.

*Recomendación:* (a), más una «tecnología genérica» de exploración para ver qué tan sensible es cada respuesta a una llegada que nadie ha medido.

**11. ¿Los escenarios hasta 2040 suponen que El Niño, La Niña y los desastres siguen como en 1970-2026, o con más daño por el cambio climático?**

*Ejemplo.* Con las frecuencias de 1970-2026 hay 82 % de probabilidad de al menos un desastre grande entre 2027 y 2040, con un daño acumulado de mediana 1,2 % del PIB y percentil 95 de 4,5 %. La única cifra de cambio climático del catálogo sube la pérdida esperada entre 8 % y 39 %, sin decir en qué plazo.

- (a) Frecuencias de 1970-2026, y el clima solo como prueba de estrés.
- (b) Multiplicar la pérdida por 1,08 a 1,39 en todos los escenarios.
- (c) Las dos, lado a lado.

*Recomendación:* (c): la base estacionaria es la que tiene evidencia; el multiplicador es oficial pero sin horizonte, así que va al lado y marcado.

**12. ¿Qué agendas sociales debe seguir el modelo?**

*Ejemplo.* Hoy solo dos agendas tienen más de un punto de serie colombiana: la aceptación de la homosexualidad (37,4 %, 54,4 % y 54,5 % en 1998, 2005 y 2012) y el aborto (27,7 % y 26,2 % lo justifican al menos algo en 1998 y 2012). Si la lista sale de los datos, el modelo hablará de lo que se midió y no de lo que importa.

- (a) Usted lista de 5 a 8 agendas, cada una con su contraagenda, y se buscan sus series.
- (b) La lista sale de los datos disponibles.

*Recomendación:* (a), con la regla de que cada agenda lleva su contraagenda y las mismas ecuaciones.

**13. ¿Las creencias de M7 deben mover la protesta, los votos y el cumplimiento, o basta con reportarlas?**

*Ejemplo.* Hoy M5 no lee la curva de disposición a movilizarse ni el apoyo a la democracia, y M6 usa la tolerancia observada, no la de M7. Así, que la percepción de corrupción suba con el internet o que el apoyo a la democracia caiga se ve en el tablero, pero no cambia la protesta, los votos ni el cumplimiento. Es la decisión D12 del diagrama.

- (a) M5 toma la curva y la percepción de corrupción como octavo motivo del agravio (con intervalo «sin evidencia»), y M6 lee la tolerancia de M7 en escenarios.
- (b) Las creencias quedan como reporte y la curva como exploración.

*Recomendación:* (a) para la tolerancia, que ya es una sola serie con la de M6, y (b) para la curva y la percepción de corrupción hasta que pase su validación: hoy moverían la protesta sin evidencia.

**14. ¿Medimos ya con datos colombianos el efecto de la cobertura celular en la violencia, o lo dejamos sin cifra hasta abrir la bóveda?**

*Ejemplo.* Hoy los drones (61 ataques en 2024 y 333 en 2025) y la cobertura entran al territorio como exploración. El panel de MinTIC empieza en 2015, dentro de la bóveda de M4 (2013-2024): medirlo ya obliga a estimar con 2015-2020 y validar con 2021-2024.

- (a) Medirlo ya.
- (b) Medirlo después de abrir la bóveda, solo para escenarios hacia 2040.
- (c) No medirlo.

*Recomendación:* (b), salvo que el canal haga falta antes de E3.

**15. ¿El mapa de favorabilidad de los armados se publica por subregión o solo queda en el laboratorio?**

*Ejemplo.* Una subregión con coca, oro, frontera y poca presencia estatal saldría en el percentil 90 de favorabilidad armada. Cada componente es un dato público, pero el índice armado puede leerse como «dónde le conviene a un armado».

- (a) Publicar el índice de todos los actores.
- (b) Publicar los componentes (coca, oro, frontera, presencia del Estado) y dejar el índice armado en el laboratorio.
- (c) Solo laboratorio.

*Recomendación:* (b): da lo que usted pidió sin publicar un ranking de dónde conviene ser armado.
