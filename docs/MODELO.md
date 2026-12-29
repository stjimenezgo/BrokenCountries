# Broken Countries: el modelo matemático

Este documento describe, ecuación por ecuación, lo que corre por debajo del laboratorio. Cada fórmula tiene su contraparte en `src/model.js`, `src/debt.js` o `src/config.js`, y todos los números que aparecen aquí son parámetros editables en `src/config.js`.

> **Qué es y qué no es.** Es un *laboratorio de mecanismos*: sirve para ver cómo interactúan impuestos, empresas, informalidad, deuda y prestamistas. No es un pronóstico de Colombia ni está estimado econométricamente. Los parámetros son plausibles y están puestos a la vista para discutirlos. El modelo tampoco sabe nada de ideologías: solo ve palancas. La ideología la declara el jugador.

## 1. La idea en una página

Un país estilizado parecido a Colombia, con seis regiones, cinco sectores y un vecino estable. Cada trimestre ocurre esto:

1. **Choques externos.** Se mueven el precio del petróleo y los minerales y la tasa de interés mundial.
2. **Costos.** Cada empresa calcula su costo marginal: capital, trabajo (salario mínimo, prestaciones, parafiscales), riesgo de evadir y trámites.
3. **Mercados.** Las empresas compiten à la Cournot: en mercados nacionales contra importaciones, o en mercados regionales de servicios. La minería toma el precio internacional.
4. **Cuentas.** Se calculan salarios, empleo, impuestos y PIB.
5. **Gobierno.** Ingresos menos gastos menos intereses da el déficit, que hay que financiar.
6. **Mercado de deuda.** Prestamistas heterogéneos deciden cuánto prestar y a qué spread. Si no alcanza, hay recortes de emergencia o default.
7. **Macro.** Se actualizan inflación, tipo de cambio y salario real.
8. **Regiones.** Empleo, informalidad de subsistencia, migración interna, demanda, infraestructura, capital humano, seguridad y salud, más la vida urbana: crimen, incendios, epidemias y huelgas.
9. **Dinámica industrial.** Empresas que se informalizan, salen, se mudan al vecino o entran, e incumbentes que cabildean por barreras.
10. **Política.** Aprobación, pobreza, elecciones y estallido social.

El juego agrega dos bloques más. Entre las regiones y la dinámica industrial: fronteras, grupos armados, narcotráfico, contrabando, desplazamiento, migración y escolaridad (sección 19). Antes de los mercados: comercio exterior, acuerdos y recargos (sección 20).

El juego no tiene una solución analítica cerrada. Las regularidades (la curva de Laffer, la "tasa de países quebrados") **emergen** de agentes que siguen reglas simples.

### Agentes

| Agente | Cuántos | Qué decide |
|---|---|---|
| Empresas | ~130 al inicio (entran y salen) | Cuánto producir, qué tan informal ser, entrar, salir, mudarse al vecino |
| Empresas extranjeras | 3–6 por sector transable | Venden importaciones (compiten en Cournot) |
| Empresas relocalizadas | Las que se fueron | Venden desde el vecino, pagando arancel |
| Prestamistas | ~17 al inicio (entran y salen) | Cuánta deuda soberana tener según su riesgo percibido |
| Regiones | 6 | Empleo, migración, demanda, infraestructura, capital humano, seguridad, salud, crimen, bomberos |
| Gobierno (jugador) | 1 | 14 palancas, 3 reglas de deuda y acciones de crisis |

## 2. Notación y unidades

Un periodo $t$ es un trimestre. Las cantidades del lado real están en unidades donde el costo unitario de referencia es 1. El PIB se muestra en billones de COP reescalando el del año base a 1.600 billones/año. Las participaciones del gasto y los impuestos están en fracción del PIB. Las tasas de interés y los spreads son anuales.

- $k$: sector (agro, manufactura, tecnología, servicios, minería). $r$: región. $i$: empresa. $j$: prestamista.
- $\tau_c,\ \tau_v,\ \tau_w,\ \tau_s,\ t_m$: renta empresarial, IVA, parafiscales, regalías y arancel.
- $\bar w$: salario mínimo relativo al salario de mercado nacional. $R$: índice de trámites (0–1).
- $G^{T}, G^{I}, G^{H}, G^{S}, G^{M}, G^{F}, G^{E}, G^{C}$: transferencias, infraestructura, educación, policía y justicia, salud, bomberos, fiscalización y autoridad de competencia, todas en % del PIB.

## 3. Regiones

Cada región tiene población $n_r$, infraestructura $I_r$, capital humano $H_r$, seguridad $S_r$, salud $M_r$ (Andina = 1) y recursos naturales. Su desventaja de costos es

$$\phi_r = I_r^{-0.08}\, H_r^{-0.08}\, S_r^{-0.04}\, M_r^{-0.04}$$

y el salario de mercado regional es $\omega_r = \sqrt{H_r}$. El salario mínimo es nacional, así que **muerde más en las regiones pobres**: el sobrecosto del mínimo en la región $r$ es

$$m_r = \max\!\left(1,\ \frac{\bar w}{\omega_r}\right).$$

Con $\bar w = 0.95$, el mínimo no muerde en Bogotá ($\omega=1$) y encarece 26% el trabajo formal en la Orinoquía ($\omega \approx 0.81$).

Los bienes públicos convergen lentamente hacia un nivel que depende del gasto:

$$I_{r,t+1} = I_{r,t} + \alpha_I\left(I_{r,0}\sqrt{G^I/\bar G^I} - I_{r,t}\right),\qquad \alpha_I = 0.03$$

Lo mismo vale para $H_r$ con educación ($\alpha_H = 0.012$, es decir, décadas), para $S_r$ con policía y justicia ($\alpha_S = 0.08$), para $M_r$ con salud ($\alpha_M = 0.04$) y para la capacidad de bomberos $F_r$ ($\alpha_F = 0.1$, con $F_{r,0}=1$). **La educación paga después de que el gobierno que la financió ya se fue.** Con las fronteras prendidas (sección 19), $H_r$ sale de los años de estudio de la gente de la región.

**Prioridad regional.** El jugador puede darle a una región un peso $f_r$ (1 por defecto). El gasto en infraestructura, educación, policía, salud y bomberos se reparte con

$$a_r = \frac{f_r}{\sum_s n_s f_s},\qquad G^{X}_r = a_r\, G^{X},$$

así que el total no cambia: lo que gana una región lo pierde el resto. En la ecuación de convergencia, $G^X$ se reemplaza por $G^X_r$.

### 3.1 Vida urbana: crimen, incendios, epidemias y huelgas

Son los sistemas que en SimCity se ven en el mapa. Aquí cada uno entra a las cuentas de las empresas o de los hogares.

**Crimen.** Cada región tiene un crimen de base $K_{r,0} = 1.3 - S_{r,0}$ (más alto donde la seguridad inicial es menor). El crimen se mueve hacia

$$K^*_r = K_{r,0}\left(\frac{u_r}{u_{r,0}}\right)^{0.5}\left(\frac{\text{pob}}{\text{pob}_0}\right)^{0.5}\left(\frac{S_{r,0}}{S_r}\right),\qquad K_{r,t+1} = K_{r,t} + 0.3\,(K^*_r - K_{r,t}).$$

Sube con el desempleo y la pobreza y baja con policía y justicia. Robos y extorsión le cuestan a cada empresa $c_K K_r$ por unidad ($c_K = 0.015$), y el crimen resta aprobación. **El crimen no se arregla solo con policía:** si sube el desempleo, sube aunque el gasto en seguridad no cambie.

**Incendios.** Cada trimestre, cada empresa se incendia y desaparece con probabilidad

$$p^{fuego}_r = \min\left(0.04,\ \frac{0.0008}{F_r^2}\right).$$

Con el gasto de referencia ($F_r=1$) son unos 3 incendios cada 8 años en todo el país; sin bomberos, la probabilidad se dispara.

**Epidemias.** En cada región aparece un brote con probabilidad $0.008\,(M_{r,0}/M_r)^3$ por trimestre. Un brote sube los costos de producir en la región un 6% ($\sigma_r$), se desvanece al 60% por trimestre y sube la pobreza.

**Huelgas.** El malestar acumula

$$g_t = 8\max(0, 1-\text{salario real}) + 5\max(0, \pi-0.05) + 4\,\text{recortes} + 3\max(0, 0.4-\text{aprob}) + 3\,\text{alzas}$$

(suavizado: $\bar g_t = 0.6\bar g_{t-1} + 0.4 g_t$). Un paro empieza con probabilidad $0.25\,\sigma\big((\bar g - 0.6)/0.12\big)$ y encarece toda la producción en $h_t = 0.04 + 0.04\min(1,\bar g)$, que se desvanece al 75% por trimestre. Si el gobierno **negocia**, el paro termina a cambio de un pago único de 1% del PIB trimestral y +2% al salario mínimo, que a su vez sube la informalidad en las regiones pobres. El tipo de paro depende de la causa: de maestros y médicos si hubo recortes, camionero si hubo impuestos nuevos, nacional si el malestar es muy alto.

## 4. Empresas: costos

### 4.1 Costo marginal

Para la empresa $i$ del sector $k$ en la región $r$, con productividad $A_i$:

$$c_i = \underbrace{\frac{\phi_r^{s_k}\,u_k\,(1+\sigma_r+h_t)}{A_i}}_{b_i}\Big[(1-\lambda_k)\big(1+\kappa_k(\rho_i - \bar r)\big) + \lambda_k\frac{\ell_i}{\bar\ell} + \underbrace{\varepsilon(E)\,e_i + \tfrac{\theta}{2}e_i^2}_{\text{costo esperado de evadir}} + c_R\,R + c_K K_r\Big]$$

- $\sigma_r$ es el sobrecosto de una epidemia en la región, $h_t$ el de una huelga y $K_r$ el crimen (sección 3.1).

- $\lambda_k$ es el peso del trabajo, $\kappa_k$ la intensidad de capital y $s_k$ qué tanto le importa la región al sector (al agro poco, a la manufactura mucho).
- $e_i \in [0, \bar e_k]$ es la fracción informal de la empresa.
- El índice de costo laboral es $\ell_i = (1-e_i)\,m_r\,(1+\nu+\tau_w) + e_i$, con prestaciones $\nu = 0.35$ y $\bar\ell = 1.44$. La parte informal paga salario de mercado sin prestaciones ni parafiscales.
- $\varepsilon(E) = s_0 + k_E\sqrt{\bar E\,E}$ es la probabilidad de detección por la multa: crece con la fiscalización $E$ con rendimientos decrecientes.

### 4.2 Costo de uso del capital (Hall–Jorgenson)

El impuesto de renta no solo grava utilidades: encarece invertir. Con tasa efectiva $\tilde\tau_i = \tau_c(1-e_i)$ y deducciones por depreciación con valor presente $z = 0.5$:

$$\rho_i = \frac{r_r\,(1 - z\,\tilde\tau_i)}{1-\tilde\tau_i}$$

El costo de financiarse en la región incluye el riesgo país y la **inestabilidad de las reglas**:

$$r_r = r^* + 0.7\,s_t + 0.4\,\sigma^{pol}_t + 0.03\,(1-S_r) + \text{crunch}_t$$

$$\sigma^{pol}_t = \sqrt{\sum_{q=t-11}^{t}\Big(\sum_{x\in\{\tau_c,\tau_v,\tau_w,\tau_s,t_m\}}\Delta x_q^2 + 0.25\,\Delta\bar w_q^2\Big)}$$

Una reforma tributaria de 5 puntos sube el costo de capital 2 puntos durante tres años, **aunque la tasa vuelva a su nivel original**.

> Sin el costo de uso del capital, el modelo no generaba curva de Laffer para la renta: en Cournot, un impuesto a la utilidad pura no cambia cuánto produce nadie. Fue el primer hallazgo de calibración.

### 4.3 Informalidad óptima

La empresa elige $e_i$ comparando el ahorro marginal de no cumplir con el costo esperado de que la detecten:

$$\min_{e}\; -\sigma_i\,e + \varepsilon(E)\,e + \tfrac{\theta}{2}e^2 \quad\Rightarrow\quad e_i^* = \text{clip}\!\left(\frac{\sigma_i - \varepsilon(E)}{\theta},\ 0,\ \bar e_k\right)$$

$$\sigma_i = \underbrace{\frac{\lambda_k\,[m_r(1+\nu+\tau_w)-1]}{\bar\ell}}_{\text{trabajo}} + \underbrace{\tau_c\,\text{margen}_i}_{\text{renta}} + \underbrace{\tau_v\,\gamma_C/2}_{\text{IVA}}$$

con ajuste parcial $e_{i,t+1} = e_{i,t} + 0.5\,(e_i^* - e_{i,t})$. El tope $\bar e_k$ va de 15% en minería a 85% en agro y servicios. Subir el salario mínimo, los parafiscales o la renta empuja a la informalidad, y la fiscalización la frena.

### 4.4 Traslado de utilidades

Las empresas trasladan utilidades al vecino (precios de transferencia) en proporción a la brecha de tasas:

$$\psi_k = \text{clip}\big(1.2\cdot\text{alcance}_k\cdot(\tau_c - \tau^n),\ 0,\ 0.6\big)$$

donde el alcance vale 1 en transables, 0.4 en servicios y 0.3 en minería. El impuesto de renta efectivamente pagado es $T^c_i = \tau_c(1-e_i)(1-\psi_k)\max(0,\pi_i)$.

## 5. Mercados: Cournot y el paradigma Estructura–Conducta–Desempeño

### 5.1 Demanda

La demanda inversa de consumidores es lineal, y el IVA abre una cuña entre lo que paga el consumidor y lo que recibe el productor:

$$P = \frac{a - b\,Q}{1+\tau_v},\qquad b = \frac{a-1}{M_t},\qquad M_t = M_0\,(1+g)^t\,d_t$$

con $a = 3.5$, crecimiento potencial $g = 0.65\%$ trimestral y un índice de demanda $d_t$ (sección 7). En transables el mercado es nacional. En servicios hay un mercado por región, de tamaño proporcional a $n_r H_r$.

### 5.2 Equilibrio de Cournot con costos heterogéneos

Con demanda $P = A - BQ$ y costos $c_i$, cada empresa maximiza $(P - c_i)q_i$. Las condiciones de primer orden dan $P - c_i = Bq_i$. Sumando sobre el conjunto activo $\mathcal A$:

$$P^* = \frac{A + \sum_{j\in\mathcal A} c_j}{|\mathcal A|+1},\qquad q_i^* = \frac{P^* - c_i}{B}\ \ (i\in\mathcal A)$$

El conjunto activo se arma ordenando por costo y agregando empresas mientras $c_i < P^*$. La ganancia es $\pi_i = B\,q_i^{*2} - f_k$.

**Importaciones.** En cada sector transable compiten $n_F$ jugadores extranjeros con costo

$$c_F = K_k\,e^{real}_t\,(1+t_m)$$

donde $K_k$ se calibra para reproducir la penetración de importaciones del año base (12% agro, 38% manufactura, 45% tecnología). Un arancel más alto o una devaluación real los sacan del mercado y dejan más espacio y más margen a los locales.

**Minería.** Es tomadora de precio: produce su capacidad si $c_i < P^s_t\,e^{real}_t$, y la capacidad se agota al 1,2% por trimestre (hay que explorar para sostenerla).

### 5.3 Estructura, conducta y desempeño

Cournot conecta los tres pisos del paradigma de Bain. Con elasticidad de la demanda $\eta$, la condición de primer orden se puede escribir como

$$\frac{P - c_i}{P} = \frac{s_i}{\eta}\qquad\Rightarrow\qquad \underbrace{\sum_i s_i\frac{P-c_i}{P}}_{\text{Lerner de la industria (desempeño)}} = \frac{\overbrace{\sum_i s_i^2}^{\text{HHI (estructura)}}}{\eta}$$

La estructura (cuántas empresas hay y qué tan desiguales son) determina los márgenes. Pero la estructura es endógena, porque depende de la conducta: entrar, salir, mudarse, informalizarse y **cabildear**.

**Captura regulatoria.** Los sectores con márgenes altos presionan por más barreras, salvo que una autoridad de competencia lo frene:

$$\beta_{k,t+1} = (1-0.04)\,\beta_{k,t} + 0.8\,\max(0,\ L_k - 0.11)\,(1-\eta^C),\qquad \eta^C = \frac{G^C}{G^C + 0.0005}$$

Así un arancel alto produce un circuito: menos importaciones, más margen, más cabildeo, más barreras, menos entrada y más margen.

## 6. Dinámica industrial: entrada, salida, relocalización

**Entrada.** Por cada mercado llegan $N^{pot}\sim\text{Poisson}(\mu_k)$ entrantes potenciales con productividad $\ln A \sim \mathcal N(\ln \bar A_k + 0.001\,t - 0.02,\ 0.1^2)$. Cada uno resuelve el Cournot que habría con él adentro y entra si

$$V^e = \frac{\pi^e\,(1-\tilde\tau)}{r_r/4 + 0.02} \;>\; F_k = \varphi_k\,\bar S_k\,(1+g)^t\,\big(1 + 2R + \beta_k\big)$$

La barrera de entrada $F_k$, medida en trimestres de ventas típicas, tiene tres capas: el costo técnico $\varphi_k$, los trámites $R$ y lo que hayan logrado los incumbentes cabildeando ($\beta_k$).

**Salida.** La empresa sale si su ganancia suavizada $\hat\pi_{i,t} = 0.6\,\hat\pi_{i,t-1} + 0.4\,\pi_{i,t}$ es negativa tres trimestres seguidos, o por muerte exógena (0,8% trimestral).

**Relocalización al vecino.** Las empresas transables comparan el valor de quedarse con el de irse:

$$V^d_i = \frac{\hat\pi_i\,(1-\tilde\tau_i)}{r_r/4 + 0.02},\qquad V^n_i = \frac{\Big[\big(\tfrac{P(1-0.04)}{1+t_m} - c^n_i\big)q_i - f_k\Big](1-\tau^n)}{(r^*+0.02)/4 + 0.02}$$

donde $c^n_i$ es su costo en el vecino (costo laboral 1,30, renta 25%, sin reformas). Pierden una fracción $\mu_k$ del valor al mudarse (60% agro, 35% manufactura, 15% tecnología). La probabilidad trimestral de irse es logística:

$$h_i = 0.10\cdot\text{logit}^{-1}\!\left(\frac{(1-\mu_k)V^n_i/V^d_i - 1 - 0.15}{0.05}\right)$$

Desde el vecino siguen vendiéndole a Colombia **pagando arancel**: el arancel también retiene inversión (el *tariff-jumping*), aunque encarezca todo lo demás.

**Productividad.** La de cada empresa cambia cada trimestre en $\Delta\ln A_i = 0.004\,(H_r - 0.85) + 0.002\,(I_r - 0.8) + 0.006\,\epsilon$.

## 7. Hogares, empleo y demanda

**Empleo.** Cada empresa emplea $\lambda_k b_i q_i / \omega_r$ trabajadores (escalado por región en la calibración), más el empleo público $0.6\,\cdot$ (valor agregado público). De la fuerza laboral $N^L_r$ que no consigue empleo en una empresa ni en el Estado, la mitad se rebusca (informalidad de subsistencia) y la otra mitad queda desempleada:

$$\text{fuera}_r = 1 - \frac{\text{empleos}_r}{N^L_r},\qquad u_r = 0.5\cdot\text{fuera}_r$$

$$\text{informalidad}_r = \frac{\sum_i e_i\,\text{empleos}_i + 0.5\,\text{fuera}_r N^L_r}{\sum_i \text{empleos}_i + 0.5\,\text{fuera}_r N^L_r}$$

**Migración interna** (Harris–Todaro simplificado): $N^L_r$ se mueve hacia regiones con menos desempleo, a una velocidad de $0.03\,(u - u_r)$ por trimestre.

**Ingreso y demanda.** El ingreso regional es salarios (ajustados por salario real) más empleo público, transferencias y la mitad de las utilidades. La demanda responde al ingreso frente a su tendencia, no al nivel, así que el componente keynesiano es transitorio:

$$y^T_{r,t} = 0.92\,y^T_{r,t-1}(1+g) + 0.08\,y_{r,t},\qquad d_{r,t+1} = 0.8\,d_{r,t} + 0.2\Big[1 + 0.7\Big(\tfrac12\tfrac{y_r}{y^T_r} + \tfrac12\tfrac{y}{y^T} - 1\Big)\Big]$$

## 8. Gobierno

**Ingresos** (reales, multiplicados por el nivel de precios):

$$T = \underbrace{\sum_i \tau_c(1-e_i)(1-\psi_k)\pi_i^+}_{\text{renta}} + \underbrace{\sum_i \tau_v\gamma_C(1-e_i)P q_i + \tau_v\gamma_C P Q^M}_{\text{IVA}} + \underbrace{\sum_i \tau_w(1-e_i)m_r\lambda_k b_i q_i}_{\text{parafiscales}} + \underbrace{\tau_s\sum_{i\in\text{min}} P^s q_i}_{\text{regalías}} + \underbrace{\tfrac{t_m}{1+t_m}\sum c_F Q^M}_{\text{aranceles}} + T^{otros}$$

$T^{otros}$ (renta de personas, predial, GMF y demás) se calibra para que el recaudo del año base sea 22,5% del PIB, y luego se mueve con la formalidad.

**Gastos.** Transferencias, infraestructura, educación, policía y justicia, salud (3%), bomberos (0,2%), fiscalización y competencia, más un gasto inflexible de 2,3% del PIB (pensiones y funcionamiento), todo como % del PIB tendencial, más los intereses y los pagos únicos para levantar huelgas. Salud, bomberos y gasto inflexible suman lo mismo que el antiguo 5,5% de gasto inflexible, así que el año base no cambia.

**Déficit y financiamiento.**

$$D_t = G_t + iB_t - T_t,\qquad \text{necesidad neta}_t = D_t - \text{emisión}_t$$

La deuda sigue la identidad de siempre. En % del PIB, con tasa $i$, crecimiento nominal $\gamma$ y balance primario $pb$:

$$b_{t+1} = b_t\,\frac{1+i_t}{1+\gamma_t} - pb_t$$

Si $i > \gamma$ (bola de nieve), se necesita superávit primario solo para estabilizar. Y como en este modelo $i$ depende del spread, y el spread de la deuda, la dinámica tiene un punto de quiebre.

**Si el mercado no alcanza:** primero se recorta hasta 40% del gasto discrecional (sube el desempleo y cae la aprobación). Si aun así no alcanza, **default**.

## 9. El mercado de deuda: "siempre aparece alguien que presta"

### 9.1 Riesgo percibido

Todos los prestamistas ven los mismos fundamentales, resumidos en un logit común:

$$z_t = -4.3 + 3.5(b_t - 0.6) + 12(\text{déf}_t - 0.04) + 6\,\sigma^{pol}_t + 3\max(0,\ 0.4 - \text{aprob}_t) - 0.8(P^s_t - 1) + 8\max(0,\ \pi_t - 0.06) + 10(r^*_t - 0.04) + \text{rep}_t - 0.6\cdot\mathbb 1[\text{pignorado}]$$

Pero cada prestamista $j$ tiene su propio sesgo $\beta_j$ (optimismo o pesimismo), así que su probabilidad anual de default es

$$p_j = \frac{1}{1+e^{-(z_t+\beta_j)}}$$

### 9.2 Cuánto quiere prestar cada uno

Con recuperación esperada $R_j$ (pérdida $L_j = 1 - R_j$), el exceso de retorno esperado a un spread $s$ es $(1-p_j)s - p_jL_j$ y su varianza es $\approx p_j(1-p_j)L_j^2$. Con aversión al riesgo $\gamma_j$, la fracción de su capital $W_j$ que quiere en bonos del país es

$$w_j(s) = \min\left(\bar w_j\,\mathcal M_j(\text{nota}),\ \frac{(1-p_j)s - p_jL_j}{\gamma_j\,L_j^2\,p_j(1-p_j)}\right)^+$$

donde $\mathcal M_j$ es el **mandato**: un fondo de pensiones puede tener mucho BB+, poco B y nada en default.

| Tipo | $\gamma$ | $R$ | $\bar w$ | Mandato | Cuándo aparece |
|---|---|---|---|---|---|
| Pensiones y bancos locales | 6 | 35% | 55% | estricto | siempre |
| Fondos globales | 4 | 40% | 30% | sensible al grado de inversión | spreads bajos |
| Hedge funds | 1,5 | 40% | 60% | ninguno | spreads de 4–8% |
| Fondos buitre | 0,6 | 70% (litigan) | 90% | ninguno | spreads > 8% o default |

### 9.3 El spread

El spread es el mínimo que hace que alguien quiera tener toda la deuda:

$$s_t^* = \min\Big\{s \in [0, 0.4] : \sum_j w_j(s)\,W_j\,Y_t \ \ge\ B_t + \text{necesidad}_t\Big\}$$

Si ni con 40% alcanza, el faltante es lo que no se pudo refinanciar. Cuando la nota cae, los mandatos recortan la demanda de los conservadores de golpe: el **precipicio del grado de inversión**.

### 9.3.1 El colchón: la señal que avisa antes del precipicio

El spread puede estar tranquilo justo antes de la crisis, porque mide el precio, no cuánta demanda queda. Por eso el modelo calcula el **colchón del mercado**: cuánto compraría el mercado, aun al spread máximo, frente a lo que hay que financiar,

$$c_t = \frac{\sum_j w_j(0.4)\,W_j\,Y_t}{B_t + \text{necesidad}_t}, \qquad c^-_t = c_t \text{ evaluado con una nota menos}.$$

Con $c_t < 1$ el mercado se cierra. La señal temprana es $c^-_t < 1$: el país está **a una nota del precipicio**. En las partidas del statu quo que terminan en default, $c^-_t$ pasa por debajo de 100% años antes, mientras el spread sigue en 4–5%. El asesor de crédito público del juego vigila esta serie.

### 9.4 El techo que se mueve

Los prestamistas entran según un proceso de Poisson cuya tasa crece con el spread:

$$\lambda^{entrada}_t = 0.12 + \min\Big(2.5,\ \frac{\max(0, s_t - 0.03)}{0.02}\cdot 0.5\Big)$$

y su tipo depende del spread: con spreads bajos entran locales y globales, con spreads medios hedge funds, y con spreads altos o en default, buitres. Esto modela lo que Edwin describía de Argentina: cada vez que el país parecía llegar a su techo de endeudamiento, **aparecía alguien que valoraba el riesgo distinto** (más optimista, menos regulado o con mejor recuperación esperada por litigar), y el techo subía artificialmente. El costo es que la deuda sigue creciendo, el default llega más tarde y más grande, y los acreedores finales son los que litigan.

## 10. Default, fondos buitre y reestructuración

- **Antes del default, un puente:** cuando el mercado se cierra, el multilateral presta de emergencia (como la línea de crédito flexible que Colombia tiene con el FMI) hasta 4% del PIB y por 2 trimestres. Lo que no cubra se recorta del gasto discrecional (hasta 40%). Si se acaba el puente y el mercado sigue cerrado, hay default. El puente se recupera de a poco cuando el mercado vuelve a prestar.
- **En default:** no se pagan intereses de mercado, que se acumulan como mora. El tipo de cambio salta 20%, el crédito privado se encarece 6 puntos (que se disipan 15% por trimestre) y el déficit primario se cubre con recortes o emisión.
- **Ventas forzadas:** cada trimestre, locales y globales venden 30% de sus bonos a 30 centavos por dólar a hedge funds y buitres, según la capacidad de estos.
- **Oferta de reestructuración** con quita $h$: el prestamista $j$ acepta si $1 - h \ge R_j$. A los locales la paciencia se les agota y su $R_j$ baja 1,5 puntos por trimestre de default.
- **Cláusulas de acción colectiva (CAC):** si acepta al menos 75%, todos quedan obligados. Si no hay CAC, o si los buitres compraron más de 25%, quedan **holdouts**.
- **Holdouts:** su reclamo crece 9% anual y bloquean el acceso a crédito nuevo (como la orden *pari passu* contra Argentina en 2012–2016). Si las regalías están pignoradas, las embargan.
- **Acuerdo con holdouts:** se les paga 100% más intereses emitiendo deuda nueva, como Argentina en 2016. El laboratorio muestra el retorno que obtuvieron los buitres.
- **Pignorar regalías** baja el spread hoy (-0,6 en el logit y +12 puntos de recuperación), pero hace más difícil reestructurar y entrega las regalías en una crisis. Queda amarrado 5 años.

## 11. Macroeconomía mínima

$$\pi_t = \bar\pi + 0.4(\pi_{t-1}-\bar\pi) + 1.0\,\frac{\text{emisión}_t}{Y_t} + 0.25\,\Delta\ln e_{t-1} + 0.08(d_t-1) + \epsilon_t$$

$$\Delta\ln e_t = (\pi_t - \pi^*) + 0.6\,\Delta s_t - 0.25\,\Delta\ln P^s_t + 0.4\,\frac{\text{emisión}_t}{Y_t} - 0.05\ln e^{real}_t + \text{choque}_t$$

El salario real se erosiona con la inflación por encima de la meta y se recupera 15% por trimestre. La deuda en dólares (35%) se infla con cada devaluación: es el **pecado original**.

## 12. Política: aprobación, pobreza y estallido

$$\text{pobreza}_t = 0.33 + 0.9(u - 0.105) + 0.4(\text{inf} - \text{inf}_0) + 0.3\max(0, \pi - 0.04) - 2.5(G^T - 0.07) - 0.5(\text{salario real} - 1) - (G^M - 0.03) + 0.5\,\bar\sigma$$

$$x_t = -10(u-0.105) - 6(\text{pob}-0.33) - 5(\pi-0.04) + 4(\Delta\ln Y - 0.025) + 4(G^T-0.07) + 3(G^I+G^H+G^S-0.09) + 4(G^M - 0.03) - (\bar K - 1) - 4h_t - 5\,\text{alzas}_t - 4\,\text{recortes}_t - 0.6\,\mathbb 1[\text{default}]$$

donde $\bar\sigma$ es la epidemia promedio ponderada por población y $\bar K$ el crimen relativo al de base.

$$\text{aprob}_{t+1} = 0.75\,\text{aprob}_t + 0.25\,\big(0.45 + 0.33\tanh x_t\big)$$

Hay elecciones cada 16 trimestres y se gana con 40%. Hay **estallido social** si durante dos trimestres seguidos la aprobación está por debajo de 25% o la pobreza sube más de 10 puntos.

## 13. La curva de Laffer: de la parábola a lo emergente

**Forma reducida.** Si la base gravable cae linealmente con la tasa, $B(\tau) = B_0(1 - \tau/\tau_{max})$, el recaudo es una parábola:

$$R(\tau) = \tau B_0\Big(1-\frac{\tau}{\tau_{max}}\Big),\qquad \tau^* = \frac{\tau_{max}}{2}$$

Con una base de elasticidad constante, $B(\tau) = B_0(1-\tau)^{\varepsilon}$, el pico está en $\tau^* = 1/(1+\varepsilon)$.

**En el laboratorio nadie programa la parábola.** La base se achica porque las empresas responden por cinco canales:

1. Se informalizan (sección 4.3).
2. Invierten menos, porque sube el costo de uso del capital (4.2).
3. Trasladan utilidades (4.4).
4. Dejan de entrar o salen (6).
5. Se mudan al vecino (6).

La pestaña *Curva de Laffer* corre la economía 8 años para cada tasa y ajusta $R(\tau) = a\tau + b\tau^2$, cuyo pico es $\tau^* = -a/(2b)$. Con los parámetros actuales (6 semillas):

| Impuesto | Pico del recaudo propio | Pico del recaudo **total** |
|---|---|---|
| Renta empresarial | ≈ 45–50% | ≈ 15–40% (ruidoso) |
| IVA | ≈ 55–60% | ≈ 25% |
| Arancel | ≈ 10% | ≈ 5% |

El recaudo total se maximiza con tasas más bajas que el recaudo propio, porque subir un impuesto también achica la base de los demás. Esa es la versión "sistémica" de Laffer que la intuición suele pasar por alto.

## 14. Calibración

Lo que se **calibra** en el año base (el país arranca en un equilibrio coherente):

- Se descartan las empresas que no serían viables y se deja que la informalidad se acomode.
- El costo de los importados reproduce la penetración de importaciones observada.
- La escala de empleo por región reproduce el desempleo regional (9%–13%; nacional 10,5%).
- $T^{otros}$ lleva el recaudo a 22,5% del PIB. El déficit inicial queda en ≈ 3% del PIB, con una deuda de 55%.

Momentos que **resultan** (no se imponen): informalidad ≈ 53%, márgenes de Lerner de 10–14% (33% en minería) y spread ≈ 220 pb con nota BB+.

Lo que es **supuesto**: casi todo lo demás. Las elasticidades más influyentes son la respuesta de la informalidad al costo laboral ($\theta$), la sensibilidad del riesgo percibido a la deuda y al déficit, y la capacidad de los prestamistas.

### 14.1 Arranque en un año real (anclas) y juego de parámetros

`createWorld({ seed, policy, anclas, parametros })` puede arrancar el motor en un año real (2010, 2014 o 2026) en lugar del año base estilizado, y darle a ese mundo un juego de parámetros aparte. Las dos opciones son **por mundo**: se guardan en `w.ancla` y `w.par`, no tocan `P` ni `REGIONS`, y dos mundos con opciones distintas conviven en el mismo proceso. El código está en `src/anclas.js` (validación) y en los puntos de `createWorld`, `initDebt` y `commonZ` que cada campo toca.

**Neutro.** Sin `anclas` ni `parametros` (o con `{}`) el mundo es el de siempre, al último decimal (`node tools/regresion.js`), y ninguna de las dos opciones consume sorteos de `w.rng`. Una clave desconocida, en cualquier nivel, lanza un error con su nombre: un error de dedo no pasa en silencio. Todos los campos son opcionales; el que falta queda en su valor neutro.

**`anclas`.** Fracciones, no puntos porcentuales (0,386 = 38,6 %); el spread en fracción anual (0,0172 = 172 pb).

| Campo | Unidad | Neutro | Qué hace |
|---|---|---|---|
| `anio` | año entero | — | Solo etiqueta (2010, 2014 o 2026). |
| `deuda_bruta_pib` | fracción del PIB anual | 0,55 | Saldo inicial de la deuda (`initDebt`). |
| `balance_primario_pib` | fracción del PIB (superávit > 0) | +0,65 % (el recaudo de `P.targetRevenue`) | El recaudo de otras fuentes (`w.calib.otherRev`) se despeja para que recaudo menos gasto primario del año base dé este balance; `P.targetRevenue` no se toca. |
| `composicion_deuda` `{ fxShare, multiShare }` | fracción del mercado en dólares; fracción multilateral | 0,35; 0,12 | Composición inicial y de la deuda que se emite después. |
| `tasas_del_saldo` `{ iDom, iFx, iMulti }` | anual | 0,075; 0,055; 0,045 | Tasas medias del saldo inicial. |
| `spread_previo` | anual | 0,022 | `w.debt.spread`, `w.macro.prevSpread` y el costo de capital con que se calibra el año base. |
| `z_anc` | logit | 0 | Término nuevo de `commonZ` (abajo). |
| `nota` | escala del motor (`A-` … `CC`) | `BB+` | `w.debt.rating` inicial. |
| `tasa_mundial` | anual | 0,04 | `w.macro.rf` inicial y centro del término de la tasa en `commonZ`. |
| `inflacion` | anual | 0,03 | Inflación anual y esperada; la trimestral es la anual entre 4, como la meta. |
| `deficit_suavizado` | fracción del PIB | 0,05 | `w.macro.deficitGDP`. |
| `aprobacion` | fracción | 0,45 | `w.macro.approval`. |
| `indice_petroleo` | índice (1 en el ancla) | 1 | `w.macro.commodity`. |
| `desempleo_por_region` `{ id: u }` | fracción de la fuerza laboral | `u0` de `REGIONS` | Se fija antes de calibrar el empleo; el primer registro trae el desempleo nacional ponderado. |
| `informalidad_por_region` `{ id: i }` | fracción del empleo | la que resulta (≈ 53 % nacional) | Cada región despeja su fracción de subsistencia (el 0,5 de la sección 7) para reproducirla. |
| `seguridad_por_region` `{ id: S }` | índice (Andina = 1) | `sec` de `REGIONS` | Seguridad inicial `S_r0` (de M4); el crimen inicial queda en 1,3 − `S_r0`. |

Los `id` de región son `caribe`, `antioquia`, `andina`, `santanderes`, `pacifico` y `llanos`; las regiones que no se nombran quedan como en el año base.

- **Balance primario.** El primer registro (`w.hist[0].primaryBalance`, clave nueva) trae el dato. En el primer trimestre simulado el balance se mueve: el modelo neutro sube ≈ 0,1 puntos en ese trimestre (el mercado crece y el gasto sigue a la tendencia) y cada semilla trae sus choques (desviación ≈ 0,4 puntos, 0,6 en 2026). No se compensan por semilla a propósito: eso confundiría el ruido con la estructura.
- **Informalidad.** Sale de las empresas que le tocaron a la región, así que en las pequeñas cambia mucho con la semilla. Si la meta no está al alcance, se usa el borde y la región queda anotada en `w.calib.informalidadFuera` (vacío si todas se alcanzaron).
- **`z_anc`.** Es la corrección del arranque del riesgo (M9.26): se despeja por ancla, desde fuera, para que el spread medio del primer trimestre sea el EMBIG del año. Entra entero en el primer trimestre y cada trimestre vale 0,95 del anterior (el decaimiento de la reputación); 0 es neutro.
- **Aún sin hacer.** El diseño pide más estado del ancla que viene de otros motores (infraestructura y capital humano por región de M3, aprobación con su propia ecuación de M5, el VIX, series observadas de tasa y petróleo en lugar del AR(1), la regla fiscal). Aquí no están. `P.targetUnemployment` (referencia de la pobreza y la aprobación) tampoco se mueve con el ancla.

**`parametros`.** El juego aparte: números, uno por clave, con los valores de `config.js` por defecto. Se leen de `w.par`, no de `P`.

| Clave | Qué es | Neutro |
|---|---|---|
| `gM`, `gLF` | Crecimiento trimestral del mercado (y de la tendencia del ingreso) y de la fuerza laboral | 0,0065; 0,0065 |
| `gA` | Escala de la deriva de productividad (`frontierGrowth`, `growthHc`, `growthInfra`), como múltiplo de `config.js` | 1 (`P.gA`, nuevo) |
| `maxSpread` | Tope del spread | 0,40 |
| `rf0` | Media a la que vuelve la tasa mundial | 0,04 |
| `primaPesos` | Prima de la deuda nueva en pesos sobre la tasa mundial más el spread | 0,01 (`P.domPremium`, nuevo) |
| `c0`, `cb`, `cd`, `cv`, `ca`, `cP`, `cPi`, `cr` | Coeficientes de `commonZ` | −4,3; 3,5; 12; 6; 3; 0,8; 8; 10 (`P.risk`, nuevo) |

El riesgo común de la sección 9.1 queda así, con las referencias de Steven fijas (deuda 0,6, déficit 0,04, aprobación 0,4, inflación 0,06):

$$z_t = c_0 + c_b(b_t - 0.6) + c_d(\text{déf}_t - 0.04) + c_v\,\sigma^{pol}_t + c_a\max(0,\ 0.4 - \text{aprob}_t) - c_P(P^s_t - 1) + c_\pi\max(0,\ \pi_t - 0.06) + c_r(r^*_t - r^*_{0}) + \text{rep}_t + z^{anc}\,0.95^{\,t-1} - 0.6\cdot\mathbb 1[\text{pignorado}]$$

donde $r^*_0$ es `tasa_mundial` si hay ancla y `rf0` si no (así cambiar `rf0` no mueve el nivel del riesgo en el arranque).

**Ejemplo.** Arranque en 2014, con la deriva de crecimiento corregida:

```js
import { createWorld, step } from './src/model.js';

const w = createWorld({
  seed: 7,
  anclas: {
    anio: 2014, deuda_bruta_pib: 0.402, balance_primario_pib: -0.0018,
    spread_previo: 0.0196, z_anc: 0.84, nota: 'BBB', tasa_mundial: 0.0164,
    inflacion: 0.0366, aprobacion: 0.435,
    desempleo_por_region: { caribe: 0.1005, antioquia: 0.0822, andina: 0.0868, santanderes: 0.0822, pacifico: 0.1188, llanos: 0.1096 },
  },
  parametros: { gM: 0.0075, gLF: 0.003, maxSpread: 0.12 },
});
for (let i = 0; i < 40; i++) step(w);
console.log(w.hist[0].debtGDP, w.hist[0].u, w.hist.at(-1).debtGDP, w.outcome.default);
```

Se prueba con `node tools/anclas.js` (neutro idéntico, valores anclados, mutantes de cada coeficiente y de `z_anc`, claves desconocidas y mundos intercalados); sale con código 1 si algo falla. `node tools/regresion.js` sigue comparando el neutro con la huella del modelo original.

## 15. Resultados preliminares: tasa de países quebrados

Son 200 partidas de 8 años por paquete, con los mismos choques para todos los paquetes. Las tasas cuentan si el evento ocurrió al menos una vez.

| Paquete | Default | Estallido | Pierde elecciones | Deuda final | Informalidad | Pobreza |
|---|---|---|---|---|---|---|
| Statu quo | 18% | 34% | 79% | 64% | 55% | 35% |
| Más impuestos y más gasto | 100% | 100% | 93% | 65% | 64% | 38% |
| Estado grande con base formal | 20% | 21% | 39% | 66% | 50% | 29% |
| Estado mínimo | 0% | 22% | 78% | 29% | 42% | 37% |
| Populismo fiscal | 100% | 100% | 100% | 80% | 66% | 44% |
| Consolidación ortodoxa | 0% | 51% | 97% | 36% | 52% | 37% |
| Pro-inversión estable | 0% | 8% | 42% | 46% | 44% | 33% |
| Reforma tributaria cada año | 74% | 97% | 100% | 57% | 59% | 40% |

Con crimen, incendios, epidemias y huelgas, y sin puente del multilateral, el statu quo quebraba en 24% de las partidas. El puente (sección 10) no salva a nadie que no corrija, pero corre el default uno o dos trimestres, y algunas partidas que iban a quebrar al final de los 8 años quiebran después: por eso la tasa baja a 18%. Los choques de la vida urbana no quiebran un país sano, pero empujan a uno que ya tiene un déficit de 3% del PIB.

Cómo leerla:

- **No hay un ganador limpio.** Lo que evita el default (consolidación, Estado mínimo) suele perder elecciones o subir la pobreza. La consolidación ortodoxa, además, provoca estallidos en la mitad de las partidas: los recortes desatan paros y el desempleo sube el crimen. Lo que más baja la pobreza (Estado grande con base formal) quiebra a uno de cada cinco países.
- **Cómo se financia importa más que cuánto.** "Más impuestos y más gasto" y "Estado grande con base formal" gastan parecido. El primero sube nómina y salario mínimo, y la base se le va a la informalidad.
- **La inestabilidad cuesta por sí sola.** Cambiar impuestos cada año, sin subirlos en promedio, quiebra al país 3 de cada 4 veces: sube el costo de capital y el riesgo percibido.
- La pestaña *¿Qué palanca pesa más?* descompone cada paquete. Por ejemplo, subir transferencias 2,5 puntos del PIB sin financiarlas lleva por sí solo la tasa de default de 18% a 88%.

Estos números dependen de los parámetros. El punto no es el número exacto, sino **por qué** sale.

## 16. Mecanismos contraintuitivos que el modelo produce

1. **Subir la renta puede bajar el recaudo total:** por informalidad, traslado de utilidades, costo de capital y relocalización.
2. **El salario mínimo nacional golpea a las regiones pobres:** el sobrecosto es mayor donde la productividad es menor, y ahí sube la informalidad.
3. **Los aranceles protegen a los incumbentes, no a los trabajadores:** suben márgenes, financian cabildeo y levantan barreras. Paradójicamente, también retienen empresas que de otro modo exportarían desde el vecino.
4. **La estabilidad vale tanto como el nivel:** reformar seguido sube el costo de capital y el riesgo país.
5. **Los prestamistas nuevos postergan la crisis y la agrandan:** el techo de deuda se corre mientras alguien valore distinto el riesgo.
6. **Pignorar recursos abarata hoy y encarece mañana.**
7. **Las CAC no blindan contra buitres que compran más de 25%.**
8. **La educación es la mejor inversión que ningún gobierno alcanza a cobrar.**
9. **Emitir para financiarse sale caro dos veces:** por la inflación y por la deuda en dólares que se infla con la devaluación.
10. **Recortar salud y policía para cuadrar la caja sale caro:** suben las epidemias y el crimen, que encarecen producir, y los recortes desatan paros. Lo que se ahorra en gasto se pierde en base gravable.
11. **Negociar una huelga cuesta más que el pago:** el alza del mínimo empuja informalidad en las regiones pobres por años.

## 17. Limitaciones y siguientes pasos

- **Calibración seria:** estimar $\theta$, la respuesta de la informalidad al mínimo y a la nómina, con microdatos (GEIH, PILA) y la sensibilidad del spread con datos de EMBI.
- **Agentes que faltan:** el FMI (prestamista condicionado), bancos locales que caen junto con el soberano (*doom loop*), gremios como agentes políticos y el Congreso como veto. Los sindicatos hoy son una regla de malestar, no agentes que negocian.
- **Expectativas:** hoy los agentes son adaptativos y ninguno anticipa la política futura.
- **Juego:** la capa isométrica (`index.html`) dibuja cada empresa de `w.firms` como un edificio. Faltan zonificación, transporte y contaminación, que son lo propio de SimCity (sección 18).
- **Experimento de creencias:** la exportación JSON ya guarda la ideología declarada y la trayectoria de palancas. Con un backend, se podría medir la tasa de países quebrados por ideología declarada y cómo cambian las decisiones de un jugador después de varias partidas.

## 18. SimCity y este modelo: en qué se parecen y en qué no

La interfaz se parece a SimCity a propósito: presupuesto con partidas, leyes, bonos, capas del mapa, periódico e indicador de demanda. El motor es otra cosa.

| | SimCity (1989–2013) | Broken Countries |
|---|---|---|
| Qué simula | Una ciudad: suelo, tráfico, contaminación, servicios | Un país: mercados, empresas, fisco, deuda, política |
| Quién decide | El jugador construye y zonifica; la ciudad responde con reglas | El jugador solo fija políticas; miles de decisiones de agentes producen el resultado |
| Los agentes | Autómatas celulares y "sims" sin objetivos: siguen reglas de vecindad | Empresas que maximizan utilidades (Cournot), eligen informalidad, entran, salen o se van; prestamistas que eligen cartera |
| Impuestos | Subirlos baja la demanda RCI con una curva programada a mano | La caída del recaudo **emerge** de informalidad, inversión, traslado de utilidades y relocalización |
| Precios | No hay: la demanda es un índice | Precios, márgenes y concentración salen del equilibrio de mercado |
| Deuda | Bonos a tasa fija según la deuda; nunca hay default | Spread que sale de prestamistas heterogéneos, rating, default, buitres y holdouts |
| Economía abierta | Ciudades vecinas como comercio simple | Importaciones, tipo de cambio, deuda en dólares y un vecino que compite por las empresas |
| Política | El alcalde no pierde elecciones | Aprobación, elecciones cada 4 años y estallido social |
| Espacio | Su fuerte: cada baldosa importa (tráfico, valor del suelo, contaminación) | Débil: el mapa es una vista de 6 regiones; la ubicación exacta de cada edificio no afecta nada |

**La diferencia de fondo.** SimCity es un modelo **de reglas**: el diseñador decide de antemano cómo responde la demanda a un impuesto o a un parque. Este es un modelo **de decisiones**: el diseñador decide qué quiere cada agente y qué restricciones tiene, y la respuesta agregada (la curva de Laffer, el techo de deuda, la ola de informalidad) aparece sola. Por eso aquí se puede hacer la pregunta de Edwin y contestarla con una frecuencia: en SimCity un país no puede quebrar.

**Lo que SimCity tiene y aquí falta:** la geografía fina. Zonificar, construir vías y ubicar hospitales en una baldosa precisa no existe todavía; la "prioridad de inversión" por región es la versión gruesa. Llevar el modelo a baldosas sería el siguiente paso si se quiere que el mapa sea parte de la economía y no solo su vista.

## 19. Fronteras, grupos armados, migración y escolaridad

Este bloque vive en `src/fronteras.js` y se prende con `createWorld({ fronteras: true })`. La partida de una persona y «En el terreno» siempre corren con él. En el laboratorio se prende en la pestaña «Fronteras y escuela»; la curva de Laffer, la tasa de países quebrados y la mesa de varias personas corren sin él. Apagado, el modelo da lo mismo que antes, al último decimal (`tools/regresion.js`).

**Todo va en desviaciones.** En el año base cada índice vale 1 y ningún efecto mueve el resto del modelo. El azar es propio y siempre se sortea lo mismo, así que dos políticas con la misma semilla viven los mismos choques en la frontera.

Notación: $v$ es un país vecino (Venezuela, Ecuador, Perú, Brasil, Panamá), $r$ una región, el subíndice $0$ el año base, $\sigma(\cdot)$ la logística y $\ell(p) = \ln\frac{p}{1-p}$. $a_{rv}$ es la parte de la presencia armada de la región $r$ que alcanza la frontera con $v$.

### 19.1 El país vecino

La situación del vecino es un vaivén persistente más, rara vez, un éxodo:

$$s_{v,t} = 0.92\,s_{v,t-1} + 0.04\,\epsilon_t,\qquad X_{v,t} = X_{v,t-1} + 0.15\,(g_{v,t} - X_{v,t-1})$$

$$g_{v,t} = 0.90\,g_{v,t-1} + 2.2\cdot\mathbb 1[\text{éxodo}]$$

El éxodo sube en unos dos años, llega a 1 y se apaga en unos seis. $\nu_v = s_v + X_v$ es «qué tan mal está el vecino».

### 19.2 Refugio al otro lado y tensión en la frontera

La fracción de combatientes que está al otro lado crece con la persecución, con la tensión (el vecino coopera menos) y con la crisis del vecino:

$$z_{rv} = \sigma\!\Big(\ell(z^0_v) + 1.5\ln\tfrac{S_r}{S_{r,0}} + 1.5\,(T_v - T^0_v) + 0.5\,\nu_v\Big),\qquad z_r = \sum_v a_{rv}\,z_{rv}$$

La seguridad que de verdad alcanza a los grupos armados es la del Estado menos lo que se pierde al otro lado:

$$\tilde S_r = \frac{S_r}{S_{r,0}}\cdot\frac{1 - z_r}{1 - z_{r,0}}$$

La tensión $T_v \in (0,1)$ se acerca 25 % por trimestre a

$$T^*_v = \sigma\!\Big(\ell(T^0_v) + 0.8\,(\hat Z_v - 1) + 0.4\,(\hat N_v - 1) + 0.3\,(\hat K_v - 1) + 0.3\ln\tfrac{I_v}{I_{v,0}} + d_{v,t}\Big)$$

donde $\hat Z_v$ son los combatientes refugiados, $\hat N_v$ la cocaína que sale por esa frontera, $\hat K_v$ el contrabando que entra e $I_v$ los migrantes que llegan (los tres primeros con año base 1) y $d_{v,t} = 0.85\,d_{v,t-1} + 0.25\,\epsilon_t$ es el choque diplomático. **Es un lazo:** perseguir empuja a cruzar, el refugio tensa la relación, y con más tensión se refugian más.

El paso formal se cierra con probabilidad trimestral $0.0088\,(T_v/0.45)^4$ y se reabre con $0.06\,(1-T_v)/0.55$. Cerrado, quita hasta 6 % del mercado de servicios de la región (según $a_{rv}$), sube el contrabando 65 % en esa frontera y frena las entradas solo 25 %, porque quedan las trochas.

### 19.3 Grupos armados

$$A^*_r = \left(\frac{\text{rentas}_r}{\text{rentas}_{r,0}}\right)^{0.5}\left(\frac{u_r}{u_{r,0}}\right)^{0.3} e^{-0.06\,(E_r - E_{r,0})}\;\tilde S_r^{-0.6},\qquad A_{r,t+1} = A_{r,t} + 0.10\,(A^*_r - A_{r,t})$$

Las rentas de cada región suman su parte de la coca (1,5 % del PIB en el país), un cobro sobre el contrabando que pasa por sus fronteras (0,11 %: 0,17 % sobre todo el contrabando, por el 65 % que entra por tierra) y otras (extorsión y oro, 0,5 %). $E_r$ son los años de estudio.

### 19.4 Coca, cocaína y rutas

El área sembrada responde a lo atractiva que es cada región y se va de donde aprieta el Estado a donde no (**efecto globo**). Con $\kappa_r = \frac{A_r}{\tilde S_r}\left(\frac{u_r}{u_{r,0}}\right)^{0.3}$ y $V = \sum_r \omega_r\kappa_r$ ($\omega_r$ es la parte del área del país):

$$C^*_r = \kappa_r\,V^{0.4 - 1},\qquad C_{r,t+1} = C_{r,t} + 0.15\,(C^*_r - C_{r,t})$$

Si toda la presión sube 10 %, el área baja 4 %; si sube en una sola región, cae allí y crece en las demás. Lo que llega al mercado sale de una contienda en razón entre los armados y el Estado (la forma de M4.21, en `docs/motores/M4-territorio.md`, con $q_0 = 0.52$ y $x_r = A_r/\tilde S_r$):

$$Q_r = C_r\,\frac{x_r}{1 - q_0 + q_0\,x_r}$$

La cocaína se reparte entre siete salidas (cinco fronteras y dos costas) con pesos $m_h e^{1.5(T_v - T^0_v)}\,\tilde S^{-1}$: cerrar una ruta desvía parte hacia las otras. $m_h$ es la parte del año base: la de cada frontera, 0,36 en el Pacífico y 0,24 en el Caribe. En las dos costas cuenta $S_r/S_{r,0}$, sin corregir por refugio.

### 19.5 Contrabando

La cuña es lo que se ahorra quien no paga arancel ni IVA, $\tau = (1+t_m)(1+\tau_v) - 1$. En cada frontera

$$\hat K_v = \exp\!\Big(3\,(\tau - \tau_0) - 0.3\ln\tfrac{G^E}{G^E_0} - 0.3\ln\tilde S_v + 0.5\,\nu_v + 0.5\cdot\mathbb 1[\text{cerrada}]\Big)$$

$$k = \min\!\Big(0.6,\ 0.10\Big[m_{mar}\hat K_{mar} + \sum_v m_v\hat K_v\Big]\Big)$$

$\tilde S_v$ es la media geométrica de $\tilde S_r$ en las regiones de esa frontera, con peso por la presencia armada que la alcanza. Por mar entra $m_{mar}$ = 0,35, que solo responde a la cuña y a la fiscalización. Si $k$ llega al tope, todos los $\hat K_v$ bajan en la misma proporción.

$k$ es la parte de las importaciones que entra de contrabando. Deja en la aduana solo la fracción $\frac{1-k}{1-k_0}$ del arancel y del IVA a importados (cobrados sobre el precio legal), y abarata el importado medio en $(k-k_0)\frac{\tau}{1+\tau}$, así que también le quita mercado a la empresa local.

### 19.6 Violencia y desplazamiento

$$V_r = A_r^{0.7}\left(\frac{K_r}{K_{r,0}}\right)^{0.3},\qquad D_r = D_{r,0}\,V_r^{0.63}$$

$K_r$ es el crimen de la sección 3.1, cuya meta ahora se multiplica por $A_r^{0.25}$. Duplicar la violencia multiplica el desplazamiento por 1,55 (M4.19). El 35 % de los desplazados sale de la región: 5 % de ellos cruza una frontera y el resto se reparte entre las demás regiones con peso $\text{población}_s/V_s$ y lleva su educación: entre ellos, la parte con educación superior es 0,35 de la de su región. Los que están en transición (dos años en promedio) suman a la pobreza 0,37 puntos por punto de población.

### 19.7 Migración desde y hacia otros países

**Entran y vuelven extranjeros**, con $M_v$ los que ya viven aquí:

$$I_v = I_{v,0}\,e^{1.9\,\nu_v}\,(1 - 0.25\cdot\mathbb 1[\text{cerrada}]),\qquad B_v = I_{v,0}\,\frac{M_v}{M_{v,0}}\,e^{-\nu_v}$$

Se reparten donde ya viven sus compatriotas, corregido por el desempleo de cada región: con más desempleo llegan menos. Cuando son más los que vuelven, salen en proporción a la gente que hay y más de donde hay más desempleo.

**Salen nacionales**, por separado los que tienen educación superior ($s$) y los que no ($n$):

$$X^g_r = X^g_0\,\exp\!\Big(\beta^g_y\,b_r + \beta^g_V\,(V_r - 1) + \beta^g_u\,(u_r - u_{r,0})\Big)\left(\text{diáspora}^g\right)^{\beta^g_R},\qquad b_r = \ln e^{real} - \ln\frac{y_r}{y_{r,0}}$$

$b_r$ es la brecha con el exterior: cuánto menos gana aquí un trabajador, en dólares y frente al año base. Quien tiene educación superior responde más a la brecha ($\beta_y$ = 1,5 contra 0,7) y quien no la tiene, más a la violencia (0,6 contra 0,3), al desempleo (4 contra 3) y a la red de los que ya se fueron (0,5 contra 0,4). La diáspora sigue al flujo a 2,1 % por trimestre.

### 19.8 Escuela, escolaridad y fuga de capital humano

La cobertura en secundaria sube con el gasto y los subsidios y baja con la violencia y la pobreza:

$$c_r = \sigma\!\Big(\ell(c_{r,0}) + 0.8\ln\tfrac{G^H_r}{\bar G^H} - 0.35\,(V_r - 1) - 1.5\,(\text{pob} - 0.33) + 0.37\big(\tfrac{G^T}{0.07} - 1\big)\Big)$$

Cada región lleva dos grupos de personas, con educación superior $H^s_r$ y sin ella $H^n_r$ (suman $N_r$, su población frente a la trayectoria del año base), y los años de estudio $h_r$ del segundo. Cambian por relevo de generaciones ($\mu = 0.012$ por trimestre) y por quién llega y quién se va:

$$\Delta H^s_r = \mu\,(\bar e_{r}\tfrac{c_r}{c_{r,0}}N_r - H^s_r) + 0.18\,\text{llegan}_r + \text{desplazados netos}^s_r - \tfrac14\,(X^s_r - X^s_0)\,H^s_r$$

y lo mismo para $H^n_r$. $\text{llegan}_r$ es el neto trimestral de extranjeros, entradas menos retornos; si es negativo, sale con la composición de la región en vez del 0,18. El último término es la **fuga de capital humano**. La escolaridad media y el capital humano (que reemplaza la convergencia de $H_r$ de la sección 3) son

$$E_r = 16\,e_r + h_r\,(1 - e_r),\quad e_r = \frac{H^s_r}{N_r},\qquad H_r = H_{r,0}\;q_r\;e^{\,0.10\,(E_r - E_{r,0})}$$

con $q_r$ la calidad, que se acerca a $(G^H_r/\bar G^H)^{0.33}$ al mismo ritmo $\mu$. Un gasto en educación sostenido lleva el capital humano al mismo nivel de largo plazo que el modelo sin este bloque (diferencia menor a 7 %).

### 19.9 Qué cambia en el resto del modelo

| Canal | Efecto |
|---|---|
| Población | La fuerza laboral de la región se multiplica por $N_r$ y el tamaño de sus mercados por $N_r^{0.75}$ |
| Capital humano | Costos, salario de mercado y productividad de las empresas (secciones 3, 4 y 6) |
| Contrabando | Recaudo de arancel e IVA, y precio con el que compite la empresa local |
| Remesas y narcotráfico | Ingreso de los hogares; del dinero del narcotráfico se queda en el país la mitad, 0,75 % del PIB (supuesto). Más dólares aprecian el tipo de cambio ($-4\,\Delta$ de esos dólares en % del PIB) |
| Gasto | Atender migrantes (0,07 del PIB por habitante al año) y desplazados en transición (0,10) |
| Pobreza y crimen | Desplazados en transición y grupos armados |
| Aprobación | $-0.10\,(D/D_0 - 1) - 0.2\,(\bar T - \bar T_0)$ se suma a $x_t$ (sección 12). $\bar T$ pondera cada frontera por su contrabando del año base |

**En «En el terreno»** el mapa sigue a la región: las baldosas de coca siguen a $C_r$ y las de minería ilegal a $A_r$. Si el índice baja 5 % en un trimestre, cada baldosa de ese uso se va con probabilidad de 5 %; si sube, avanza sobre el monte vecino en la misma proporción. Además, aunque el índice no se mueva, cada baldosa toma otra de monte con probabilidad de 1 % por trimestre. El tope es 1,15 veces las del comienzo por el índice, redondeado hacia arriba. También hay efecto en sentido contrario: sustituir la coca o sacar la minería ilegal del mapa sube la seguridad de la región, y con eso bajan los grupos armados y la coca; si lo ilegal crece en el mapa, la seguridad baja. La suerte de las fronteras es distinta en cada partida y la misma para el país «sin tus decisiones». Los colegios que se construyen en el mapa suman a la calidad $q_r$.

### 19.10 De dónde sale cada número

| Qué | Valor | Fuente |
|---|---|---|
| Coca por región ($\omega_r$) | Pacífico 46,5 %, Orinoquía-Amazonía 21,7 %, Santanderes 18,7 %, Antioquia y Eje 6,6 %, Caribe 6,5 % | [SIMCI 2024](https://www.datos.gov.co/resource/acs4-3wgp.json), sumado por región |
| Desplazados al año ($D_{r,0}$) | 287.800 en el país; Pacífico 42,5 %, Caribe 20,8 %, Santanderes 14,5 % | [Registro Único de Víctimas](https://www.datos.gov.co/resource/krnc-8azs.json), expulsión, promedio 2021-2025 |
| Cobertura en secundaria ($c_{r,0}$) | De 65 % (Pacífico) a 83 % (Andina) | [Ministerio de Educación 2024](https://www.datos.gov.co/resource/ji8i-4anb.json), cobertura neta |
| Dónde viven los venezolanos | Andina 28,9 %, Caribe 22,7 %, Antioquia y Eje 16,9 %, Santanderes 15,8 %, Pacífico 9,5 %, Orinoquía-Amazonía 6,2 % | [Migración Colombia, diciembre de 2024](https://nexusmigracion.cancilleria.gov.co/sites/default/files/documentos/2026-03/Salud_migrantes_venezolanos_Dic%20%282024%29_Migracion_Colombia.pdf), sumado por región |
| Venezolanos en el país ($M_{v,0}$) | 2,84 millones | Migración Colombia, enero de 2026 |
| Escolaridad media | 8,7 años; por región, despejada de $H_{r,0}$ con el retorno de 0,10 | Penn World Table (2023); el reparto es una identidad del modelo, no un dato |
| Adultos con educación superior | 27 % | OCDE, *Education at a Glance* (28-29 %); el reparto por región es supuesto |
| Retorno de un año de estudio | 0,10 | [Banco Mundial (Montenegro y Patrinos, 2014)](https://documents1.worldbank.org/curated/en/830831468147839247/pdf/WPS7020.pdf): 11 % en Colombia en 2012 |
| Violencia → escuela | −0,35 en logit | Escogido para dar cerca de −9 % de años al duplicar la violencia; Rodríguez y Sánchez miden −8,8 % por el conflicto |
| Subsidios → escuela | 0,37 en logit | Familias en Acción: de 5 a 10 puntos más de asistencia entre los 12 y los 17 años |
| Emigrantes con educación superior | 42 % del flujo | [OCDE, *Connecting with Emigrants*](https://www.oecd.org/content/dam/oecd/en/publications/reports/2015/11/connecting-with-emigrants_g1g583ec/9789264239845-en.pdf): pasaron de 25,1 % de 697 mil a 32,2 % de 1.179 mil entre 2000 y 2010. En 2010 vivía fuera el 3,9 % de los colombianos y el 11,7 % de los que tienen educación superior |
| Emigrantes al año | 0,46 % de la población (unos 244 mil) | Supuesto: punto medio entre el saldo de salidas menos entradas de colombianos en 2025 (136 mil) y el promedio de 2022-2025 (unos 350 mil), de [Migración Colombia, abril de 2026](https://portal.migracioncolombia.gov.co/fileadmin/user_upload/20260415-comportamiento-de-los-flujos-migratorios-internacionales-de-ciudadanos-colombianos.pdf). La entidad advierte que ese saldo no mide la emigración definitiva |
| Educación superior responde más a la brecha | Signo | [Grogger y Hanson (2011)](https://www.nber.org/papers/w13821); el tamaño es supuesto |
| Cuña → contrabando | 3 % por punto | [Fisman y Wei (2004)](https://www.nber.org/papers/w8551) |
| Contrabando del año base | 10 % de las importaciones | [DIAN, 2018-2022](https://www.dian.gov.co/dian/cifras/Informesespeciales/04-Panorama-del-Contrabando-en-Colombia.pdf). Cerca del 90 % es subfacturación en la aduana y el resto entra sin declarar; el modelo no las separa y reparte el total entre fronteras y puertos (supuesto) |
| Narcotráfico | 1,5 % del PIB | Dentro de lo estimado: 0,28-1,88 % en 2018 ([Montenegro, Llano e Ibáñez](https://ideas.repec.org/p/col/000089/017669.html)) |
| Violencia → desplazamiento | 0,63 | M4.19, en `docs/motores/M4-territorio.md` |
| Costo del desplazamiento | 0,37 | Ibáñez y Vélez (2008): cada hogar pierde el 37 % del valor presente de su consumo de toda la vida. Usarlo como puntos de pobreza por punto de población es supuesto |
| Población → tamaño del mercado | 0,75 | Escogido para dar cerca de −0,1 puntos de empleo por punto de migrantes. Peñaloza-Pacheco (2022) mide ese efecto en los trabajadores poco calificados; aquí se aplica a todo el empleo |
| Cierre de frontera | 0,0088 por trimestre con Venezuela | Dos cierres en 57 años |
| Migrantes con educación superior al llegar | 18 % | DANE, Pulso de la Migración 2021 (17,9 %) |
| Remesas | 2,87 % del PIB | Banco de la República, 2025 |

**Son supuestos, sin una fuente que los mida:** los niveles de tensión, de refugio y de alcance de cada frontera; las partes de la cocaína y del contrabando que pasan por cada una; todos los pesos de las ecuaciones de tensión, refugio y grupos armados; los del área de coca; los de violencia, desempleo y red en la emigración; cuántos migrantes entran en el año base y cuánto los multiplica un éxodo; qué parte de los desplazados sale de su región o del país, y el costo de atenderlos. También es supuesto todo número de esta sección que no tenga su fuente en la tabla. Están en `BORDERS`, `TERRITORY`, `P.fronteras` y `P.escuela` de `src/config.js`. El refugio de combatientes describe un hecho de la frontera y no dice nada sobre la voluntad de ningún gobierno vecino.

### 19.11 Qué produce

`node tools/fronteras.js 200 16` y `node tools/fronteras.js 200 40`, promedios de 200 semillas.

| Sin tocar palancas | PIB | Desempleo | Pobreza | Aprobación | Impago | Estallido |
|---|---|---|---|---|---|---|
| Trimestre 16, sin el bloque | 1.737 | 10,9 % | 34,8 % | 41,4 % | 1 % | 2,5 % |
| Trimestre 16, con el bloque | 1.736 | 10,9 % | 34,9 % | 41,0 % | 1 % | 3,5 % |
| Trimestre 40, sin el bloque | 1.947 | 13,1 % | 39,2 % | 28,3 % | 34 % | 48 % |
| Trimestre 40, con el bloque | 1.917 | 13,6 % | 40,1 % | 25,3 % | 41 % | 60 % |

En el primer gobierno casi no se nota. A diez años el país que no hace nada queda peor: cuando la economía se daña, crecen los grupos armados, el desplazamiento y la fuga, y eso la daña más.

| Con el bloque, trimestre 16 | Armados | Refugio | Cocaína | Contrabando | Desplazados | Se van con superior | Años de estudio |
|---|---|---|---|---|---|---|---|
| Sin tocar | 103 | 13,1 % | 104 | 10,5 % | 294 mil | 112 mil | 8,68 |
| Seguridad 2 → 3 % | 94 | 15,6 % | 89 | 10,3 % | 272 mil | 102 mil | 8,69 |
| Seguridad 2 → 1 % | 119 | 9,7 % | 133 | 10,9 % | 332 mil | 131 mil | 8,66 |
| Educación 4,5 → 6,5 % | 101 | 12,9 % | 102 | 10,5 % | 290 mil | 122 mil | 8,75 |
| Arancel 8 → 25 % | 98 | 14,2 % | 100 | 19,8 % | 277 mil | 82 mil | 8,71 |

1. **Más seguridad reduce los grupos armados y manda a más de ellos al otro lado:** la fracción refugiada sube de 13,1 % a 15,6 %.
2. **Un arancel alto casi duplica el contrabando.**
3. **La educación tarda:** subir el gasto 44 % suma menos de una décima de año de estudio en un gobierno.

## 20. Comercio exterior y acuerdos comerciales

Este bloque vive en `src/comercio.js` y se prende con `createWorld({ comercio: true })`. La partida de una persona y «En el terreno» siempre corren con él. La mesa de cinco agentes, los experimentos y el laboratorio parten sin él; en el laboratorio se prende en la pestaña «Comercio exterior». Apagado, el modelo de las secciones 1 a 18 da los mismos números de siempre. Usa su propio azar: con la misma semilla, dos gobiernos distintos enfrentan los mismos sorteos.

El año base ya trae su comercio dentro. Por eso todo va en desviaciones: cada índice empieza en 1 y solo se mueve si cambia un arancel, un acuerdo, un recargo, el tipo de cambio real o una frontera.

### 20.1 Socios, acuerdos y recargos

Hay doce socios: Estados Unidos, la Unión Europea (con Reino Unido, Suiza y Noruega), Ecuador, Perú, Venezuela, Brasil y Mercosur, Panamá, México, Chile, China, Centroamérica y Caribe, y el resto. Cada acuerdo $a$ tiene un grado de vigencia $\phi_a \in [0,1]$ y para cada socio $s$ manda el mejor: $\phi_s = \max_a \phi_a$.

- **Denunciar** un acuerdo no tiene efecto enseguida: rige durante el plazo de aviso (dos trimestres en la mayoría, cinco en Mercosur, veinte en la Comunidad Andina) y después cae a $\phi = 0$ de una vez. Mientras corre el aviso se puede retirar la denuncia.
- **Negociar** uno nuevo tarda entre 4 y 15 trimestres. Al entrar en vigor $\phi = 0{,}4$ y sube por partes iguales hasta 1 en 20 trimestres.
- **El acuerdo recíproco con Estados Unidos** no toca aranceles: quita el recargo general.

El arancel que cobra Colombia al sector $k$ que viene de $s$, y el que paga afuera el producto $p$:

$$t_{ks} = \frac{\tau}{\tau_0}\,t^{sin}_{ks}\,(1-\phi_s) + t^{con}_{ks}\,\phi_s \qquad\qquad t^{*}_{ps} = t^{*sin}_{ps}\,(1-\phi_s) + t^{*con}_{ps}\,\phi_s + \rho_{ps}$$

La palanca «Arancel» $\tau$ mueve solo el arancel general, el de quien no tiene acuerdo. Lo pactado no se mueve con ella; si el general queda por debajo de lo pactado, se paga el general. Por eso subir la palanca de 8 % a 16 % sube el arancel que de verdad se cobra de 2,7 % a 4,6 %.

El recargo $\rho$ es lo que un socio cobra por encima de lo pactado. Estados Unidos cobra hoy 12,5 % a unos productos y no a otros. Puede subirlo a 25 %, con probabilidad $0{,}02\,c^2$ por trimestre, donde $c$ es la cocaína que sale (sección 19.4, base = 1). Ecuador puede poner uno de 30 %, con probabilidad $0{,}02\,(T/T_0)^2$, donde $T$ es la tensión en la frontera. Con el motivo alto también tardan más en levantarlo.

### 20.2 Lo que se vende

La venta de cada producto a cada socio va hacia su meta a una velocidad de 15 % por trimestre:

$$X^{*}_{ps} = \left(\frac{1+t^{*}_{ps}}{1+t^{*0}_{ps}}\right)^{-3} e_r \,(1 - 0{,}3\,\mathbb{1}[\text{frontera cerrada}])$$

donde $e_r$ es el tipo de cambio real. El cierre solo cuenta con Ecuador y Venezuela, adonde se vende por tierra. Las ventas de una empresa se multiplican por

$$h_{kr} = 1 + \theta_k \Big(\sum_{p \in k} \omega_{pr} \sum_s \lambda_{ps} X_{ps} - 1\Big)$$

con $\theta_k$ la parte de las ventas del sector que se exporta, $\omega_{pr}$ el peso del producto $p$ en lo que exporta la región $r$ y $\lambda_{ps}$ la parte que compra el socio $s$. Así un recargo a las flores le pega a la región Andina y uno al banano, a Antioquia y al Caribe.

### 20.3 Lo que se compra

Quien importa cambia de proveedor cuando a uno le sube el arancel más que a otro. El costo de lo importado por el sector $k$ es un índice con elasticidad de sustitución 4,4 entre orígenes:

$$P_k = \Big(\sum_s m_{ks} \Big(\frac{1+t_{ks}}{1+t^0_{ks}}\Big)^{1-4{,}4}\Big)^{1/(1-4{,}4)}$$

No todo lo importado compite con lo que se hace aquí. Los bienes de consumo sí: 40 % en agro, 29 % en manufactura y 12 % en tecnología. El resto son insumos y maquinaria.

- La parte que compite encarece al importador en los mercados de Cournot (sección 5) y protege a la empresa nacional.
- La otra parte encarece los costos de todas las empresas: 0,25 por cada punto en manufactura, 0,15 en tecnología, 0,12 en agro, 0,10 en minería y 0,05 en servicios.

Lo que los hogares pagan de más por ese precio sale de su ingreso, y 15 % del alza de los insumos pasa a la inflación.

### 20.4 Recaudo y tipo de cambio

Con acuerdos, Colombia cobra en promedio 2,7 % y no el 8 % de la palanca. El recaudo de aduana del año base baja en esa proporción y la diferencia pasa a «otros ingresos», para que el recaudo total siga siendo el mismo.

Vender más afuera trae dólares y aprecia el peso; comprar menos, también:

$$\Delta \ln e = \dots - 0{,}5\,\Delta(X - M)$$

con las importaciones respondiendo con elasticidad 8 a su precio. **Esos dos números van juntos y salen de medir este motor**, donde lo importado responde mucho más que en los datos (1,5 en el estudio del DNP): con un ajuste cambiario mayor, exportar más bajaría la producción.

### 20.5 De dónde sale cada número

| Dato | Valor | Fuente |
|---|---|---|
| Exportaciones no mineras por producto, socio y región | 14 productos, 5,6 % del PIB | Cálculo propio con los [microdatos de exportaciones del DANE, 2025](https://microdatos.dane.gov.co/index.php/catalog/859). Café, banano, azúcar y palma se reparten por región según dónde se cultivan ([Evaluaciones Agropecuarias, UPRA, 2024](https://www.datos.gov.co/resource/uejq-wxrr.json)) |
| Importaciones por sector y origen, y arancel pagado | 2,8 % en promedio; 76 % entra sin pagar | Cálculo propio con los [microdatos de importaciones del DANE, 2025](https://microdatos.dane.gov.co/index.php/catalog/856). La OMC da la misma cifra de recaudo: [0,4 % del PIB en 2024](https://www.wto.org/english/tratop_e/tpr_e/s472_e.pdf) |
| Parte de lo importado que es consumo | 40, 29 y 12 % | Los mismos microdatos cruzados con la [clasificación por uso del DANE](https://www.dane.gov.co/files/sen/nomenclatura/tablasCorrelativas/correlativa-TOTPARTv79-nov2026.xlsx) |
| Arancel afuera con y sin acuerdo | Por producto y socio | [WITS / UNCTAD TRAINS](https://wits.worldbank.org/) y, donde no hay detalle, los promedios por grupo de la [OMC](https://www.wto.org/english/res_e/statis_e/daily_update_e/tariff_profiles/CO_e.pdf). Banano en Europa: [75 euros por tonelada](https://agriculture.ec.europa.eu/farming/crops/bananas-other-plantain_sv) |
| Recargo de Estados Unidos | 12,5 % desde el 24 de julio de 2026; café, banano y aguacate, exentos | [USTR](https://ricardo-dashboard.s3.eu-west-1.amazonaws.com/reports/forced-labour-section-301-final-action/economies/S301-FL_Colombia.pdf). Acero y aluminio pagan otro, de hasta 50 % ([Analdex](https://analdex.org/wp-content/uploads/2026/12/261216-Analisis-Nuevo-Acuerdo-Estados-Unidos.pdf)) |
| Acuerdo recíproco | Marco anunciado el 16 de diciembre de 2026, sin firmar | [Mincomercio](https://www.mincit.gov.co/prensa/noticias/comercio/acuerdo-arancel-cero-colombia-y-estados-unidos) |
| Recargo de Ecuador | 30 % en febrero de 2026, hasta 100 % en mayo, eliminado en junio | [Expreso](https://www.expreso.ec/economia-y-negocios/tasa-seguridad-productos-colombia-termina-cuatro-meses-vigencia-283970.html) |
| Plazos de denuncia | Comunidad Andina, 5 años; Mercosur, 1 año y 60 días; Estados Unidos y Europa, 6 meses | [Decisión 563, art. 135](https://acuerdoscomerciales.gob.pe/en_vigencia/Comunidad_Andina/Documentos/DEC563.pdf); [ACE 72, art. 44](https://www.gov.br/siscomex/pt-br/arquivos-e-imagens/2020/01/ACE-72.pdf); textos de los tratados |
| Estado de cada acuerdo | Diciembre de 2026 | [Gaceta del Congreso 1105 de 2026](https://www.redjurista.com/Compilaciones2018/gacetasCongreso/2026/gc_1105_2026.pdf) |
| Ventas ante el arancel | −3 | Entre −2, el total del producto ([Boehm y otros, 2023](https://doi.org/10.1257/aer.20210225)), y −5, el reparto entre países ([Fontagné y otros, 2022](http://www.cepii.fr/PDF_PUB/wp/2019/wp2019-17.pdf)) |
| Sustitución entre orígenes | 4,4 | [Feenstra y otros](https://www.frbsf.org/Feenstra.pdf) |
| Ventas ante el tipo de cambio real | 1 | [Misas y otros, 2001, Banco de la República](https://publicaciones.banrepcultural.org/index.php/banrep/article/download/10615/11012/21550) |

**Son supuestos, sin una fuente que los mida:** la probabilidad de cada recargo y que dependa de la cocaína o de la tensión; que Ecuador vuelva con 30 %; la rebaja de Centroamérica y el Caribe, tomada como la mitad del arancel general; el plazo de denuncia de los demás acuerdos; los trimestres de negociación (se apoyan en lo que tardaron los que ya existen); la caída de 30 % de las ventas con la frontera cerrada, que se parece a la de Ecuador entre enero y agosto de 2026 (−31 %, con recargo incluido); el peso de los insumos en los costos; y el paso de 15 % a la inflación.

**Lo que no está:** servicios, turismo, cuotas, reglas de origen, inversión extranjera, y las minas y el petróleo, que siguen su propio precio internacional.

### 20.6 Los límites en el mapa

Los cinco vecinos con frontera terrestre van con su nombre y su línea: Venezuela (2.219 km), Brasil (1.645), Perú (1.626), Ecuador (586) y Panamá (266). En el mar, las líneas siguen los tratados con Ecuador (1975), Panamá (1976), Costa Rica (1984 en el Pacífico), República Dominicana y Haití (1978), Honduras (1986) y Jamaica (1993), y el fallo de la Corte Internacional de Justicia sobre Nicaragua (2012). Con Venezuela no hay límite acordado y el de Costa Rica en el Caribe no está ratificado: esos dos van a puntos en la vista 3D. San Andrés está más cerca del continente que en la realidad para que quepa en el tablero, y las líneas se corrieron con él. Son un esquema, no una carta náutica.

### 20.7 Qué produce

`node tools/comercio.js 240`: cada fila compara 240 semillas con y sin la decisión. Diferencia media en los dos años que terminan en el trimestre indicado.

| Decisión | PIB, trim. 16 | Aprobación | Exportaciones | PIB, trim. 24 | Aprobación | Exportaciones |
|---|---|---|---|---|---|---|
| Salir del TLC con Estados Unidos | −0,1 % | 0,0 | −2,0 % | −0,6 % | −0,6 | −2,5 % |
| Firmar el acuerdo recíproco | 0,0 % | +0,3 | +4,4 % | −0,1 % | −0,1 | +5,5 % |
| Salir del acuerdo con Europa | −0,3 % | −0,5 | −1,7 % | −0,4 % | −0,7 | −1,8 % |
| Salir de la Alianza del Pacífico | −0,3 % | −0,5 | −1,3 % | −0,6 % | −0,9 | −1,7 % |
| Salir de Mercosur | −0,2 % | −0,3 | −1,5 % | −0,6 % | −0,8 | −1,8 % |
| Salir de todos | −0,6 % | −1,4 | −7,8 % | −0,7 % | −1,2 | −9,8 % |
| Arancel 8 → 16 % | −1,7 % | −4,3 | −0,4 % | −2,4 % | −4,9 | −0,7 % |

El error estándar es de 0,2 a 0,4 puntos en PIB y de 0,2 a 0,7 en aprobación: las filas del TLC y del acuerdo recíproco no se distinguen de cero en PIB.

1. **Un acuerdo pesa poco en el total del país y mucho en algunos productos.** Es también lo que encuentran los estudios: antes del TLC con Estados Unidos, Martín y Ramírez (2005) calcularon +0,3 % de PIB y +1,95 % de exportaciones ([resumen en Toro y otros](https://publicaciones.banrepcultural.org/index.php/banrep/article/download/9929/10328/20185)).
2. **Sin este bloque, subir el arancel sale gratis:** el PIB sube 6 % al duplicarlo, porque la sección 5 lo trata solo como protección. Con él, el alza encarece insumos y baja la producción.
3. **El TLC no protege del recargo:** las flores pagan hoy más en Estados Unidos (12,5 %) que lo que pagarían sin tratado ni recargo (6,1 %).

## 21. Lo que pesan la educación, las obras, la salud, el salario mínimo, el IVA, la renta de empresas y los parafiscales

Código en `src/model.js` (`rindeRegion`, `sobrecostoMinimo`) y números en `P.estudios`. Se prende con `createWorld({ estudios: true })`: lo llevan prendido los tres modos del juego. El laboratorio y las tablas de las secciones 15, 19.11 y 20.7 son sin la opción; ahí el motor da lo mismo de siempre.

**Por qué.** En las secciones 4 a 6 la productividad solo abarata: baja el precio, sube la cantidad y las ventas quedan casi iguales, así que el PIB no se entera. Con la gente 10 % mejor preparada el PIB subía 0,4 % a los cuatro años y el desempleo subía 1,4 puntos, porque cada puesto se pagaba mejor y con las mismas ventas alcanzaba para menos puestos. Un punto más del PIB en educación dejaba, a doce años, más desempleo que no hacer nada.

### 21.1 Los acervos agrandan la economía

Cada región puede producir y vender

$$z_r = \left(\frac{H_r}{H_{r,0}}\right)^{0.56}\left(\frac{I_r}{I_{r,0}}\right)^{0.13}\left(\frac{M_r}{M_{r,0}}\right)^{0.08}$$

veces lo del año base, y el país $z = \sum_r n_r z_r$. $z$ multiplica el factor de crecimiento $(1+g_M)^t$ con el que crecen los mercados, los costos fijos y las barreras de entrada; los servicios, que se venden en la región, crecen con $z_r$. En el año base $z = 1$. La velocidad con que se mueve cada acervo es la de la sección 3.

Los exponentes son menores que la respuesta que se busca porque el motor le suma lo suyo (costos más bajos y demanda de los hogares). Se escogieron para que, con el acervo 10 % más alto, la simulación dé lo que miden los estudios:

| Acervo 10 % más alto | Se busca | Da, entre el año 2 y el 12 |
|---|---|---|
| Preparación de la gente | PIB +6,4 % | +5 a +8 %; el desempleo no sube |
| Vías y obras | PIB +2,0 % | +2,0 a +2,4 % |
| Salud | PIB +1,1 % | +1,2 a +1,4 % en los primeros ocho años |

### 21.2 El salario mínimo

El sobrecosto $m_r$ de la sección 3 le subía el costo a **toda** la nómina formal. Ahora un cambio frente al año base lo siente la parte $s = 0.3$ que se mueve con el mínimo:

$$m_r = m_{r,0} + s\,\left(\max(1, \bar w/\omega_r) - m_{r,0}\right)$$

Además, mover el mínimo deja de contar en la inestabilidad de las reglas (sección 4.2): en Colombia se decreta cada año. Antes, **bajarlo** también encarecía el crédito y quitaba 2,9 % del PIB en dos años.

### 21.3 El IVA

La cuña de la sección 5.1 divide por $1+\tau_v$ el precio de **todas** las ventas, pero en la sección 8 el IVA solo se cobra sobre la fracción $\gamma_C = 0.45$ que es consumo final. El productor perdía cerca del doble de lo que entraba al fisco. Ahora un cambio frente al año base abre la cuña que corresponde a lo que se cobra:

$$1 + \tau_{v,0} + \gamma_C\,(\tau_v - \tau_{v,0})$$

Además, mover el IVA deja de contar en la inestabilidad de las reglas (sección 4.2), que encarecía el crédito tres años: el IVA lo paga el consumo y no la inversión. Por esa cuenta, **bajarlo** 3 puntos subía el desempleo. Sigue igual lo demás: más IVA empuja a la informalidad, cuesta aprobación y puede traer paros.

No hay número nuevo. Lo que sale se compara con lo medido, después de subirlo 2,2 puntos (mediana de 18 pares de partidas):

| | Antes | Ahora | Medido |
|---|---|---|---|
| PIB por cada peso recaudado, al año | −4,6 | −1,5 | −1,2 al subirlo, en 51 países ([Gunter y otros, versión preliminar de 2016](https://www.bde.es/f/webpi/SES/seminars/2017/files/sie1713.pdf)); −0,3 a −0,5 en Colombia con todos los impuestos juntos ([2022](http://www.scielo.org.co/scielo.php?script=sci_arttext&pid=S0121-47722022000200609)) |
| PIB por cada peso recaudado, a los dos años | −6,3 | −2,2 | −2 en 51 países y −1,8 en los países en desarrollo; −0,2 a −0,6 en Colombia |
| Recaudo por cada punto de IVA | 0,22 % del PIB | 0,23 % del PIB | 0,2: pasar de 16 a 19 % llevó el recaudo de 4,9 a 5,5 % del PIB ([Clavijo, 2018](https://www.larepublica.co/analisis/sergio-clavijo-500041/impuesto-al-valor-agregado-iva-en-colombia-que-ajustes-requiere-su-estructura-2736630)), sin descontar el ciclo |

Se tomó como referencia el estudio de 51 países porque mide el IVA; el de Colombia junta todos los impuestos y da menos. En el de 51 países el efecto es casi nulo cuando la tarifa inicial es menor de 15 % y llega a −4,7 cuando es de 25 %. El motor no tiene ese cambio de fuerza.

### 21.4 La renta de empresas

**Una sola subida no es inestabilidad.** La cuenta de la sección 4.2 suma el cuadrado de cada cambio, así que subir la tarifa una vez encarecía el crédito tres años, y bajarla también. Ahora de la renta solo cuenta lo que va y vuelve en esos tres años:

$$\max\Big(0,\ \sum_q \Delta\tau_{c,q}^2 - \big(\sum_q \Delta\tau_{c,q}\big)^2\Big)$$

Subirla una vez, o por tramos, da cero. Subirla 3 puntos y bajarla cada año sigue quitándole 1,4 % al PIB en dos años. Lo que la tarifa le cuesta a la inversión sigue en el costo de uso del capital.

**La informalidad responde menos.** Esconder ventas ahorra la renta, y con toda esa respuesta quitar el impuesto (3,4 % del PIB) no costaba recaudo: bajaba tanto la informalidad que los demás impuestos lo devolvían. La medida más cercana es la reforma de 2012, que bajó 13,5 puntos los aportes sobre la nómina: la informalidad cayó 4,8 puntos entre los trabajadores afectados y unos 2,1 en total ([Fernández y Villar, 2017](https://account.economia.lse.ac.uk/index.php/lse-j-elaceaj/article/download/53/61)). En el motor, con toda la respuesta, quitar 9 puntos de parafiscales la baja 8,9 puntos dentro de las empresas y 5,6 en total. Por punto, lo medido es entre 0,25 y 0,36 de lo que hace el motor. De la respuesta a un cambio de la renta se conserva 0,3. Es una medida de la nómina aplicada a la renta: no se encontró una de la renta sola.

Después de subirla 3 puntos (mediana de 18 pares de partidas):

| | Antes | Ahora | Medido |
|---|---|---|---|
| PIB, a los dos años | −2,3 % | −0,2 % | −0,1 %: 0,02 puntos de crecimiento al año por cada punto de tarifa, promedio de 441 estimaciones. Al corregir el sesgo de publicación no se distingue de cero ([Gechert y Heimberger, 2021](https://wiiw.ac.at/do-corporate-tax-cuts-boost-economic-growth-p-5821.html)) |
| PIB, a los cuatro años | −4,0 % | −0,2 % | −0,2 % |
| Recaudo total por cada punto | 0 | 0,04 % del PIB | Cerca de 0,1 % esperaba el Gobierno en 2021: [6,7 billones por pasar de 31 a 35 %](https://www.larepublica.co/economia/conozca-los-puntos-de-recaudo-que-incluye-el-proyecto-de-ley-de-inversion-social-3229708). Es un cálculo previo, no lo que se recaudó |

### 21.5 Los parafiscales

Tenían las dos mismas fallas que la renta de empresas, y aquí la primera pesaba más: **quitarlos** le bajaba 6,4 % al PIB en cuatro años.

**Una sola subida o rebaja no es inestabilidad.** De los parafiscales, como de la renta, solo cuenta lo que va y vuelve en tres años (la fórmula de 21.4). Subirlos 3 puntos y bajarlos cada año sigue quitándole 1,8 % al PIB en dos años.

**La informalidad responde menos.** Lo que ahorra esconder la nómina se calcula con

$$\tau_{n,0} + 0.3\,(\tau_n - \tau_{n,0})$$

El 0,3 sale de la reforma de 2012, la misma de 21.4, que aquí sí mide lo que se mueve. El costo de contratar formalmente (sección 3) sí siente el cambio completo.

Dos años después de moverlos, por cada punto (mediana de 18 pares de partidas):

| | Antes | Ahora | Medido |
|---|---|---|---|
| Informalidad dentro de las empresas, al quitarlos | 1,0 punto | 0,28 | 0,36 entre los afectados: 4,8 puntos por 13,5 ([Fernández y Villar, 2017](https://account.economia.lse.ac.uk/index.php/lse-j-elaceaj/article/download/53/61)) |
| Informalidad total, al quitarlos | 0,66 puntos | 0,36 | 0,16: 2,1 puntos por 13,5 (el mismo estudio) |
| Empleo formal, al subirlos 3 puntos | −3,7 % | −1,0 % | −0,3 % en plantas que ya eran formales, en los años noventa ([Kugler y Kugler, 2008](https://econ-papers.upf.edu/papers/721.pdf)), y 0,3 % en la reforma de 2012 ([Bernal y otros, 2017](https://account.economia.lse.ac.uk/index.php/lse-j-elaceaj/article/download/51/59)) |
| Recaudo total, al subirlos 3 puntos | 0,03 % del PIB | 0,28 % del PIB | Sin medida |

El empleo formal responde cerca de tres veces lo que miden esos dos estudios. Ellos siguen a empresas que ya eran formales; el del motor también cuenta a quien pasa de informal a formal sin cambiar de empresa. La reforma de 2012 cambió los aportes por un impuesto a las utilidades, así que no mide una rebaja sola. No se encontró una medida del efecto en el PIB. Como esa reforma fija aquí el número, no sirve para comprobarlo; en los motores históricos sigue reservada para validar.

### 21.6 De dónde sale cada número

| Qué | Valor | Fuente |
|---|---|---|
| Preparación de la gente → PIB | 0,67 por cada 1 % | Escogido: dos tercios, la parte del trabajo en el producto. Queda por debajo del [FMI (Baldacci y otros, 2004)](https://www.imf.org/external/pubs/ft/wp/2004/wp04217.pdf), donde un punto más del PIB en educación sube el crecimiento cerca de medio punto al año durante 15 años, porque es una comparación entre países y no un experimento |
| Un año de estudio → ingreso | 11 % en Colombia en 2012 | [Banco Mundial (Montenegro y Patrinos, 2014)](https://documents1.worldbank.org/curated/en/830831468147839247/pdf/WPS7020.pdf), anexo 1. El motor usa 10 % (sección 19.10) |
| Gasto por alumno → ingreso del adulto | 10 % más durante doce años: +7,25 % | [Jackson, Johnson y Persico (2016)](https://www.nber.org/papers/w20847), Estados Unidos. Del gasto al acervo el motor es más prudente: 10 % más da +5 % |
| Cuándo rinde | Dos tercios del efecto en la matrícula, en cinco años; en el trabajo, cuando entran esos estudiantes | FMI (2004), y el relevo de 4,8 % al año de la sección 19.8 |
| Capital público → producto | 0,11 por cada 1 % | [Jiménez y Sanaú (CEPAL, 2011)](https://repositorio.cepal.org/bitstream/11362/11510/1/104175190I_en.pdf): 0,108 en la industria colombiana, 1990-2005. [Bom y Ligthart (2014)](https://ideas.repec.org/a/bla/jecsur/v28y2014i5p889-916.html): 0,106 en promedio de 578 estimaciones. El índice $I_r$ es la raíz del capital, así que por cada 1 % del índice son 0,21 |
| Salud → PIB | 0,12 por cada 1 % | Escogido, bajo. El FMI (2004) da 0,4 puntos más de crecimiento por un punto más del PIB en salud; Acemoglu y Johnson (2007) no encuentran que vivir más años suba el ingreso por persona |
| Parte de la nómina que se mueve con el mínimo | 0,3 | Escogido. Cerca del 40 % de los trabajadores formales gana el mínimo ([Becerra y Morales, Banco de la República, 2025](https://banrep.gov.co/es/print/pdf/node/64170)); ganan menos que el resto, así que pesan menos en la nómina, y el alza arrastra parte de los demás salarios |

**Cómo se comprobó el mínimo.** Subirlo 10 % quita entre 6 y 8 % del empleo formal en uno o dos años; [Arango y Rivera (Banco de la República, 2020)](https://www.banrep.gov.co/es/borrador-1107) miden entre 6,2 y 7,2 % en el empleo no calificado de la industria. La informalidad sube 3 puntos; [Arango y Flórez](https://www.banrep.gov.co/es/blog/nueva-evidencia-efecto-salario-minimo-sobre-informalidad-laboral) encuentran hasta 0,7 puntos por cada punto de alza, menos en los trabajadores con más estudio.

**Lo que no está.** El alza del mínimo no sube los precios (el Banco de la República calcula unos 2 puntos de inflación por un alza de 17), y la pobreza no responde al ingreso que trae la educación, solo al empleo, la informalidad y los subsidios. Tampoco los sube el IVA: el [Banco de la República](https://econpapers.repec.org/RePEc:bdr:borrec:1310) calcula 1 punto de inflación por el alza de 16 a 19 %. Las regalías y el arancel siguen como estaban.

### 21.7 Qué produce

Un punto más del PIB cada año, a deuda salvo donde dice IVA (2,2 puntos más de tarifa), frente a no mover nada; mediana de 18 pares de partidas con la misma suerte.

| Decisión | PIB, año 4 | Desempleo | PIB, año 8 | Desempleo | PIB, año 12 | Desempleo |
|---|---|---|---|---|---|---|
| Educación, antes | +1,4 % | −0,1 | +0,9 % | +0,7 | +1,1 % | +1,0 |
| Educación, ahora | +2,5 % | −0,5 | +2,8 % | −0,3 | +3,6 % | 0,0 |
| Vías y obras, antes | +1,5 % | −0,4 | +1,0 % | +0,2 | +0,9 % | −0,3 |
| Vías y obras, ahora | +2,7 % | −0,9 | +2,7 % | −0,5 | +3,0 % | −0,2 |
| Salud, antes | +0,7 % | −0,1 | +0,4 % | +0,3 | −0,2 % | +0,3 |
| Salud, ahora | +1,5 % | −0,4 | +1,5 % | −0,1 | +1,9 % | −0,2 |
| Mínimo +10 %, antes | −9,6 % | +5,5 | −12,2 % | +2,4 | −19,0 % | +5,4 |
| Mínimo +10 %, ahora | −1,1 % | +0,8 | −1,6 % | +2,1 | −2,3 % | +0,3 |
| IVA +2,2 puntos, antes | −4,7 % | +1,7 | −2,9 % | +1,3 | −2,6 % | +0,5 |
| IVA +2,2 puntos, ahora | −1,1 % | +0,4 | −0,8 % | +0,3 | −0,8 % | +0,1 |
| Renta de empresas +3 puntos, antes | −4,0 % | +1,5 | −1,9 % | +0,6 | −1,9 % | +0,1 |
| Renta de empresas +3 puntos, ahora | −0,2 % | +0,1 | −0,3 % | +0,1 | −0,5 % | +0,1 |
| Parafiscales +3 puntos, antes | −5,3 % | +2,2 | −3,6 % | +1,4 | −4,0 % | +0,7 |
| Parafiscales +3 puntos, ahora | −0,6 % | +0,4 | −0,2 % | +0,2 | 0,0 % | −0,1 |
| Sin parafiscales, antes | −6,4 % | +3,1 | −3,9 % | −0,7 | −0,9 % | −0,8 |
| Sin parafiscales, ahora | +1,5 % | −0,7 | +0,8 % | −0,3 | −1,7 % | +0,3 |
| Educación con IVA, antes | −3,3 % | +1,7 | −1,6 % | +1,4 | −0,3 % | +0,7 |
| Educación con IVA, ahora | +1,5 % | −0,2 | +2,4 % | 0,0 | +1,6 % | −0,1 |

A partir del año 15 casi todas las partidas han pasado por un impago, con la medida o sin ella, y la comparación deja de decir algo de la medida.

**Cambia qué gobiernos ganan.** Elecciones ganadas (40 % de aprobación a los cuatro años) por cada paquete en 51 partidas:

| Paquete | Antes | Ahora |
|---|---|---|
| Estado grande con base formal | 49 | 50 |
| Pro-inversión estable | 51 | 47 |
| Más impuestos y más gasto | 4 | 38 |
| Statu quo | 27 | 27 |
| Reforma tributaria cada año | 6 | 12 |
| Consolidación ortodoxa | 14 | 9 |
| Populismo fiscal | 2 | 6 |
| Estado mínimo | 44 | 5 |

Recortar educación, vías y salud ahora le quita producto al país dentro del mismo gobierno. Bajar el IVA de 19 a 10 % y nada más, que antes ganaba 3 de 30 elecciones, gana 25, con 7 puntos más de deuda; subirlo a 30 % gana 1. Quitar la renta de empresas y nada más gana 22 de 30, con 9 puntos más de deuda. Quitar los parafiscales y nada más gana 18, con 10 puntos más de deuda y seis impagos; quitar las dos cosas gana 1, con 21 impagos. No mover nada gana 15, sin impagos.

## Referencias de los mecanismos

- Cournot (1838). Competencia en cantidades. Cowling y Waterson (1976). La relación entre el Lerner de la industria y el HHI.
- Bain (1956). *Barriers to New Competition*. El paradigma Estructura–Conducta–Desempeño.
- Hall y Jorgenson (1967). *Tax Policy and Investment Behavior*. El costo de uso del capital.
- Harris y Todaro (1970). Migración y desempleo.
- Eaton y Gersovitz (1981). La deuda soberana con riesgo de repudio.
- Reinhart, Rogoff y Savastano (2003). *Debt Intolerance*. Los umbrales de deuda bajos en emergentes.
- Eichengreen y Hausmann (1999). El pecado original.
- *NML Capital v. Argentina* (2012–2016). Holdouts y la cláusula *pari passu*.
- Kugler y Kugler (2009) y la literatura sobre la reforma de 2012 en Colombia. Costos laborales no salariales e informalidad.
