# M3 · Estado por dentro: del plan a la obra

> 5-dic-2026 · Rama `contrafactuales-pnd` · Especificación del motor M3 (módulo `estado` del catálogo). Sigue las reglas de `docs/ARQUITECTURA-MOTOR.md` (2.1 a 2.8) y la forma de choque de `docs/CHOQUES-MOTOR.md`; las cifras salen de las fichas T02, T03, T04, T13 y T14, de `datos/catalogo_fuentes.json` y de `datos/matriz_choques.json`. No cambia código. Datos de esta página: `datos/motores/M3.json`. Corregida el mismo día con tres verificaciones independientes (matemática, evidencia y choques con acople): lo que se hizo con cada hallazgo está en la sección «Verificación». Las cuentas de prueba (embudo con el PTE, un PPI mínimo y los recálculos de la corrección) se hicieron fuera del repositorio.

## Qué resuelve

Responde Q1 por dentro: sigue cada peso desde el plan plurianual hasta la obra útil (apropiación → compromiso → obligación → pago → obra → bien público efectivo), con la rigidez y la ejecución observadas por nivel y fuente, el rezago entre etapas (reservas y cuentas por pagar), el acervo de obras inconclusas y la fuga solo como cota. Responde Q3 con la capacidad administrativa propia de cada grupo de municipios (la red entre vecinos la lleva M4) y, desde E2, con el monitoreo y el estado de derecho; en el embudo, la capacidad mueve sobre todo el calendario del pago y poco su nivel, y así se reporta. Responde Q4 prendiendo y apagando reglas del presupuesto (tope de reservas, recorte de año electoral, reparto del SGR); Q6, con lo que cuestan en ejecución las cuotas de coalición; y Q7, con palancas de ejecución y capacidad, cuyo efecto llega a M2 como inversión pública efectiva. Además lleva a M2 y M4 el paso de los choques por el Estado (ejecución de la reconstrucción, regalías, ayuda externa, emergencias sanitarias y atención a desplazados).

**Escala:** nación (PGN por fuente: funcionamiento e inversión) y 7 ejecutores territoriales: departamentos y los 6 grupos de municipios por capacidades iniciales del DNP (Ciudades y G1 a G5, con la pertenencia de 2016 fija hacia atrás); municipal (≈1.100 municipios con los límites de 1993) desde E3 si hay datos; se agrega a los 33 departamentos (M4) y a las 6 regiones del zoom (M9) con pesos de gasto observados. **Paso:** anual; quinto en el paso anual (después de M1, M7, M5 y M8; antes de M6, M4 y M2). E1: embudo contable; E2: Policy Priority Inference encima del embudo.

## Estado

| Símbolo | Qué es | Unidad | Rango | Valor inicial y su fuente |
|---|---|---|---|---|
| $A_{\ell,f,t}$ | Apropiación vigente por ejecutor y fuente | billones de pesos de 2015 | ≥ 0 | Nación: PTE desde 2000 (f02-pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes). Territorio: ejecuciones desde 1984 (dnp-ejecuciones-presupuestales-territoriales-1984-1999), con el cambio de cuentas de 1996 |
| $r^{c},\ r^{o},\ r^{p}$ | Tramos del embudo: compromiso/apropiación, obligación/compromiso y pago/obligación | fracción | 0–1 (en logit, recortadas a [0,001; 0,999]) | Inversión del PGN en 2000: 0,803; 0,912 y 0,749 (cálculo sobre la tabla de T13, P3, con el PTE) |
| $Z^{\text{res}}_{\ell,f,t},\ Z^{\text{cxp}}_{\ell,f,t}$ | Rezago que pasa al año siguiente: reservas presupuestales (comprometido y no obligado, C − O) y cuentas por pagar (obligado y no pagado, O − P) | billones de pesos de 2015 | ≥ 0 | 2000: 25,5 % de la apropiación de inversión, de ello 7,0 % reservas y 18,5 % cuentas por pagar (f02-pte-rezago-presupuestal-pgn-2000-2025; T13, P3) |
| $L_{\ell,f,t}$ | Pérdida de apropiación: lo que nunca se compromete | billones de pesos de 2015 | ≥ 0 | 2000: 19,7 % de la apropiación de inversión (f02-pte-perdidas-de-apropiacion-y-ajustes-electorales-pgn-2000-2025) |
| $W_{t}$ | Acervo de obras inconclusas o críticas (capital pagado que no presta servicio) | billones de pesos de 2015 | ≥ 0 | Sin dato antes de 2021. 2021: 2.039 proyectos y 16,2 billones corrientes; 2024: 1.795 y 21,1 (cgr-obras-inconclusas-diagnostico, solo por prensa; registros desde 2005). El arranque sale de una corrida desde 2005 con ω/μ en su rango (M3.13) |
| $B^{\text{rec}}_{d,t}$ | Saldo de la reconstrucción girado al ejecutor y aún no convertido en obra, por diseño (ejecutor único con meta y caja, o fondo de muchos ejecutores) | billones de pesos de 2015 | ≥ 0 | 0 antes de cada desastre; en modo histórico, lo girado a cada ejecutor según el PTE (por cargar) |
| $s_{g,t}$ | Capacidad administrativa territorial propia (índices del DNP empalmados por rangos; sin el efecto de los vecinos, que lleva M4) | índice 0–100 | 1–100 (recortado abajo en 1 para que exista ln s) | IDF medio 53,8 en 2000 (dnp-idf-desempeno-fiscal); IDI medio 60,1 en 2006 (dnp-idi-desempeno-integral-2006-2017); MDM 2016 por grupo: G5 40,2, G3 46,5, Ciudades 67,3 (dnp-mdm-municipal, cálculo de T02) |
| $I^{\text{ef}}_{t}$ | Inversión pública efectiva (flujo que se vuelve capital útil), con su cota | billones de pesos de 2015 | ≥ 0 | Se calcula; no hay dato directo |
| $X_{i,t}$ | E2: propensión del programa i a aplicar su plata al indicador | logit | números reales (sin cota: ver M3.23) | Sorteo uniforme en (−0,5; 0,5), como en el código de PPI (ppi-metodo-y-codigo; T04, P11) |
| $I^{\text{ind}}_{i,t}$ | E2: nivel del indicador del programa i, orientado para que subir sea mejorar | escala del indicador normalizada a 0–1 | 0–1 | Nivel de 2002, primer año con serie de los planes (f15-dnp-planes-desarrollo-nacionales-2002-2022-indicadores; el catálogo no trae indicadores de planes anteriores): la calibración de E2 va de 2002 a 2015 |
| $H_{i,t},\ \text{HC}_{i,t}$ | E2: desvío descubierto acumulado y número de detecciones del programa i | fracción acumulada; conteo | ≥ 0 | 0 al arrancar |
| $\varphi_{i,t}$ | E2: fuga del programa i, escalada a la cota en logit (M3.28) | fracción | 0–1, alrededor de la cota 0,02–0,14 (más con δ_Q) | Igual a la cota del año base |

## Ecuaciones

**Notación.** ℓ ∈ {N, D, C, G1…G5} es el ejecutor (nación, departamentos y grupos de municipios); g, un ejecutor territorial; f ∈ {fun, inv, sgp, sgr, pro}, la fuente (funcionamiento e inversión del PGN, SGP, regalías y recursos propios); k, un componente rígido del gasto; i, un programa (solo en E2); d, el diseño del ejecutor de una reconstrucción; t, el año. Los montos van en billones de pesos de 2015 (con el deflactor del PIB que entrega M2), salvo que se diga otra cosa; los que vienen en dólares se pasan con la TRM y el deflactor del año anterior (M2). En E2 los símbolos llevan índice propio (P^asig, C^contr, I^ind, S^der, γ^av) para no chocar con el pago P, el compromiso C y la inversión I del embudo ni con el estado S de un choque. Las tasas que pasan a logit se recortan a [ε, 1 − ε], con ε = 0,001. «Peldaño» es el de la escalera de evidencia (1 dato; 2 efecto medido en Colombia; 3 en otro país; 4 dinámica calibrada; 5 sin efecto medido).

**Cómo se publica cada cifra.** Lo que sale del embudo (apropiación, compromiso, obligación, pago, rezago, caja, regalías liquidadas, adiciones observadas, inventario de obras y la razón contable de Plan Colombia) es **contabilidad**, con la sola incertidumbre de los datos. Lo que viene de un estudio (la cuenta digital de Ingreso Solidario) es **efecto medido**, con su rango y su peldaño. Lo que agregan θ_cap, ν, la persistencia de la capacidad y PPI es **dinámica del modelo**, la única parte que lleva calidad. La fuga, las obras inconclusas, los tres destinos, la cuota, los errores de detección y la ejecución de la reconstrucción por diseño van aparte, como **cotas**: se publica la banda, no un punto. Los canales sin cifra no entran en las respuestas.

**Modos.** En modo forzado los tramos, la capacidad y los choques son los observados y las cuñas reproducen la historia; en modo acoplado las entradas vienen de los otros motores; en neutro, ver la sección «Modo neutro». Los contrafactuales conservan las cuñas y cambian una palanca (historia + Δ): ejecución, capacidad (s⁰), monitoreo y estado de derecho (E2), reglas (tope de reservas, recorte electoral, reparto del SGR), diseño del ejecutor de una reconstrucción, rescate de obras (χ) y cuota (κ_Q).

### A · Del plan al presupuesto

#### M3.1 · Cobertura presupuestal del plan

$$
\kappa^{\text{plan}}_{p} = \frac{\sum_{t \in p} A^{\text{inv}}_{N,t}}{\text{PPI}^{\text{PGN}}_{p}\,/\,\text{def}_{b(p)}}
$$

Qué parte del plan plurianual de inversiones que dependía del presupuesto nacional llegó a apropiarse en los cuatro años del plan p. El PPI está en pesos del año base del plan b(p) y se pasa a pesos de 2015 con su deflactor (M2); κ^plan puede pasar de 1 si se apropió más de lo planeado. Casi no hay dato: ningún plan tiene un consolidado oficial de ejecución (T13, P2), y los dos puntos que hay no son κ^plan del PGN: un autoinforme del DNP para 2003-2006 (87,3 % de 113 billones del plan plurianual público completo, sin moneda ni año base) y los acuerdos étnicos de 2019-2020 (1,4 de 29 billones: 0,048).

*Tipo:* observación · *Peldaño:* 1

#### M3.2 · Apropiación vigente

$$
A_{\ell,f,t} = A^{0}_{\ell,f,t} + \sum_{c} \text{Ad}^{c}_{\ell,f,t} - \sum_{r} \text{Rd}^{r}_{\ell,f,t}, \qquad c \in \{\text{rec},\ \text{seg},\ \text{sal},\ \text{des}\},\quad r \in \{78,\ \text{el}\},\quad \sum_{r} \text{Rd}^{r}_{\ell,f,t} \le A^{0}_{\ell,f,t} + \sum_{c} \text{Ad}^{c}_{\ell,f,t}
$$

Lo que se puede gastar en el año es el presupuesto aprobado el año anterior (M2 entrega la envolvente y los componentes rígidos; M3 la reparte por ejecutor y fuente), más las adiciones de cada componente (reconstrucción, seguridad, salud y atención a desplazados: ver «Reacción a los choques») y menos las reducciones (el recorte de año electoral y el del tope de reservas). Las reducciones no pasan de lo que hay, así que la apropiación nunca es negativa.

*Tipo:* identidad · *Peldaño:* 1

#### M3.3 · Parte asignable y rigidez

$$
A^{\text{flex}}_{t} = \max\Big(0,\ A_{N,t} - \sum_{k} R_{k,t}\Big), \qquad \rho_{t} = \frac{\sum_{k} R_{k,t}}{A_{N,t}}
$$

El gobierno solo puede repartir lo que queda después del gasto rígido por componente (intereses, pensiones, SGP, salud, servicios personales, vigencias futuras, FEPC y otros). M2 es dueño de la rigidez y de cada R_k; M3 no la recalcula: A^flex es una identidad con piso en 0 y ρ es solo un control. La rigidez que se cita (0,873 a 0,906 en 2019-2025; 0,866 y 0,907 en las proyecciones de 2026 y 2027; h1-carf-analisis-pgn-2027) es sobre el gasto del GNC, otra base que A_N: antes de comparar, M2 la entrega sobre la misma base o se convierte.

*Tipo:* identidad · *Peldaño:* 1

#### M3.4 · Plata que baja al territorio

$$
A_{g,\text{sgp},t} = \varsigma_{g,t}\,R^{\text{li}}_{\text{SGP},t}, \qquad A_{g,\text{sgr},t} = \varsigma^{\text{SGR}}_{g,t}\,\text{Reg}_{t}, \qquad A_{g,\text{pro},t} = \text{Rec}^{\text{loc}}_{g,t-1}, \qquad \sum_{g} \varsigma_{g,t} = 1,\quad \sum_{g} \varsigma^{\text{SGR}}_{g,t} \le 1
$$

Lo que cada ejecutor territorial puede gastar viene del SGP repartido por fórmula (ς), de las regalías repartidas con la regla vigente (ς^SGR: regalías directas y Fondo Nacional de Regalías hasta 2011, SGR de 2012 y de 2020, todas reglas que trae M1; lo que va a fondos nacionales no se asigna a grupos y por eso la suma puede ser menor que 1) y del recaudo propio del año anterior (M4). El SGP entra solo aquí, como fuente del territorio: en la nación es un componente rígido y nunca inversión de N, para no contarlo dos veces. R^li es su parte de libre inversión: la nómina de educación y salud que paga el SGP es gasto corriente, no inversión.

*Tipo:* identidad · *Peldaño:* 1

### B · Embudo presupuestal

#### M3.5 · Cierre contable

$$
A = L + C, \qquad C = P + Z^{\text{res}} + Z^{\text{cxp}}, \qquad Z^{\text{res}} = C - O, \qquad Z^{\text{cxp}} = O - P
$$

Cada peso apropiado termina en una de tres partes: no se compromete (L), se paga en el año (P) o pasa como rezago al año siguiente, partido en reservas (comprometido y no obligado) y cuentas por pagar (obligado y no pagado). En el PTE de 2000-2024 la diferencia entre C − P y el rezago publicado es de 3 puntos como máximo (cálculo de prueba); se vigila como control de datos. El PTE publica las reservas aparte (T13, P3: de 5,3 % a 38,3 % de la apropiación de inversión).

*Tipo:* identidad · *Peldaño:* 1

#### M3.6 · Tramos del embudo

$$
\begin{aligned} C &= r^{c} A, \qquad O = r^{o,\star} C, \qquad P = r^{p} O, \qquad r^{o,\star}_{g,f,t} = \min\big(1 - \epsilon,\ r^{o}_{g,f,t}\,(1 + c_{\text{arm}}\,\zeta^{\text{arm}}_{g,t-1})\big) \\ \operatorname{logit} r^{o}_{g,f,t} &= \eta_{g,f} + \theta_{\text{cap}}\big(\ln s_{g,t-1} - \overline{\ln s}\big) + \sum_{k} \beta_{k}\,\Gamma_{k}\big(S_{k,t-n_{k}},\ \xi_{g}\big) + u_{g,f,t} \end{aligned}
$$

En modo forzado los tramos de la nación son los observados (PTE) y en el territorio la ejecución observada entra como serie exógena (ver «Modo neutro»). En escenario se mueve el tramo de compromiso a obligación, que es el que cambia en los datos: depende de la capacidad del ejecutor, de los choques y de una cuña u que reproduce la historia y se conserva en el contrafactual (historia + Δ); la media de ln s que se resta es la de 2000-2015 y queda fija. Donde domina un armado (ζ: fracción del presupuesto del grupo bajo dominio armado, de M4) la obligación puede subir o bajar hasta 10,3 %, sin evidencia directa, y la cadena usa r^{o,⋆}. Como el rezago se paga casi entero el año siguiente (M3.7), mover r^o corre el pago de un año al otro más de lo que cambia su nivel: con los tramos centrales la caja de largo plazo por peso apropiado es r^c[π_Z + (1 − π_Z)·r^o·r^p] = 0,924 y su derivada en r^o es solo 0,051 (ver «Debilidades», punto 2). En la nación solo actúan los choques y la cuña.

*Tipo:* observación (forzado) y dinámica (escenario) · *Peldaño:* 4

#### M3.7 · Pago del rezago

$$
P^{Z}_{\ell,f,t} = \pi^{\text{res}}\,Z^{\text{res}}_{\ell,f,t-1} + \pi^{\text{cxp}}\,Z^{\text{cxp}}_{\ell,f,t-1}
$$

Al año siguiente se paga casi todo el rezago de inversión (mediana 0,94 en 2000-2024; 0,636 en la cohorte de 2023, cuando las reservas pesaron más). Reservas y cuentas por pagar se pagan a su propio ritmo (π^res y π^cxp, por calcular con los Cuadros 7-8 del PTE); mientras no se calculen, las dos valen π_Z. Lo que no se paga sale del embudo.

*Tipo:* dinámica · *Peldaño:* 1

#### M3.8 · Gasto en caja

$$
E_{\ell,f,t} = P_{\ell,f,t} + P^{Z}_{\ell,f,t}
$$

Lo que de verdad sale de la caja en el año es lo pagado de su propio presupuesto más lo pagado del rezago del año anterior. Es lo que M2 usa en el déficit.

*Tipo:* identidad · *Peldaño:* 1

#### M3.9 · Tope de reservas (Decreto 111 de 1996, art. 78)

$$
\text{Rd}^{78}_{N,t+1} = \min\Big(A^{0,\text{inv}}_{N,t+1},\ \pi_{78}\,\max\big(0,\ Z^{\text{res,inv}}_{N,t} - \tau_{R}\,A^{\text{inv}}_{N,t-1}\big)\Big)
$$

Si las reservas de inversión pasan del 15 % del presupuesto de inversión del año anterior, la norma manda reducir el presupuesto (aquí, el del año siguiente, nunca por debajo de 0). En modo forzado las reservas son la serie del PTE (media 0,165 de la apropiación en 2000-2024). π₇₈ dice cuánto se cumple: el tope se superó en 2001-2006, 2018-2019 y 2021-2024 (en 2020 quedó en 14,8 %; la cuenta con la apropiación del mismo año es aproximada, T13) y no está verificado si hubo recortes, así que va de 0 a 1, sin evidencia. En escenario los tramos salen de la cadena de regímenes (ver «Artificios»), no de sus valores centrales: con los centrales las reservas serían 16,9 % de la apropiación y la regla mordería todos los años, cuando en los datos mordió en 12 de 25. El lazo es estable mientras π₇₈·r^c·(1 − r^o) < 1 − τ_R = 0,85, lo que se cumple en todo el rango observado (r^o ≥ 0,59 da 0,385); el motor avisa si se rompe. Sirve para Q4: prender o apagar la regla.

*Tipo:* regla · *Peldaño:* 5

#### M3.10 · Recorte de año electoral

$$
\text{Rd}^{\text{el}}_{N,t} = \epsilon_{\text{el}}\,A^{\text{sd}}_{N,t}\ \mathbf{1}\big[\text{elección presidencial en } t\big]
$$

En los años de elección presidencial se recortó o aplazó entre 0 y 6,4 % del presupuesto sin deuda (A^sd: apropiación del PGN sin servicio de la deuda, parte de la envolvente que entrega M2; media 3,7 % en 2002-2018). En modo histórico entra el dato de 2002-2018; para 2022 y 2026 la serie no trae decreto y se sortea del rango, marcado; en escenario se sortea del rango observado.

*Tipo:* regla · *Peldaño:* 1

#### M3.11 · Inversión visible y ciclo electoral local

$$
A^{\text{inv,flex}}_{g,t} = I^{\text{vis}}_{g,t} = \min\Big(A^{\text{flex}}_{g,t},\ \bar\iota_{g}\,\big(1 + \nu\,\mathbf{1}\big[\text{elecciones locales en } t\big]\big)\,A^{\text{flex}}_{g,t}\Big)
$$

En el año de elecciones locales los gobiernos municipales pasan parte de su presupuesto flexible (recursos propios, libre inversión del SGP y regalías) de otros usos a inversión que se ve. Es una recomposición: el total no cambia y lo que sube la inversión baja de lo demás (Drazen y Eslava encuentran inversión +15 %, transferencias −30 % y gasto total ≈ +3 %), y la inversión resultante entra a V (M3.12). ι̅_g es la parte que va a inversión en años sin elección (FUT). ν no se puede estimar con efectos fijos de año, porque las elecciones locales caen el mismo año en todos los municipios: se identifica con lo que no es común a todos (la parte flexible de cada municipio, las elecciones atípicas y la diferencia frente a la serie nacional, que no tiene ciclo local) y se prueba contra el patrón reservado 14.

*Tipo:* decisión · *Peldaño:* 4

### C · De la obra al bien público efectivo

#### M3.12 · Pagos de inversión

$$
V_{t} = \sum_{\ell}\ \sum_{f \in \text{inv}(\ell)} E_{\ell,f,t} - E^{\text{rec}}_{t}, \qquad \text{inv}(N) = \{\text{inv}\},\quad \text{inv}(g) = \{\text{sgp}^{\text{li}},\ \text{sgr},\ \text{pro}^{\text{inv}}\}
$$

Se suman los pagos de inversión de todos los ejecutores: la inversión del PGN y, en el territorio, la libre inversión del SGP, las regalías y la parte de los recursos propios que va a inversión. Las transferencias de la nación al territorio nunca cuentan como inversión de N, y lo girado a una reconstrucción (E^rec) va a su saldo (bloque Natural), no aquí.

*Tipo:* identidad · *Peldaño:* 1

#### M3.13 · Acervo de obras inconclusas

$$
W_{t} = (1 - \mu)\,W_{t-1} + \omega\,V_{t}, \qquad W^{\star} = \frac{\omega}{\mu}\,V, \qquad 0{,}080 \le \frac{\omega}{\mu} \le 0{,}291
$$

Cada año una fracción ω de lo pagado queda en obras que no terminan, y el acervo sale a un ritmo μ (rescate o baja). Ni ω ni μ tienen medición propia, así que se acota su cociente con el acervo de equilibrio W⋆: entre el inventario de la Contraloría (21,1 billones, 8,0 % de un año de inversión pública de 265 billones) y los 77 billones «en riesgo» de 2026 (29,1 %; prensa, definición no precisada). Con μ = 0,11, ω va de 0,009 a 0,032. El 0,24 del valor de los proyectos de regalías de 2012-2019 que siguen en ejecución 7 a 14 años después es el acervo de una cohorte, no un flujo anual, y no se usa como techo.

*Tipo:* dinámica · *Peldaño:* 5

#### M3.14 · Obra útil del año

$$
Y_{t} = (1 - \omega)\Big[(1 - \lambda)\,V_{t} + \lambda\,V_{t-1}\Big] + \chi\,\mu\,W_{t-1} + \sum_{d} e_{d}\,B^{\text{rec}}_{d,t-1}, \qquad V_{-1} = V_{0}
$$

La obra útil del año es lo pagado que no quedó inconcluso, con un desfase λ entre pago y obra (sin evidencia: la única cifra es una foto de 2026 de los proyectos de regalías, ver la tabla), más la parte del acervo que se rescata (χ, sin evidencia) y lo que cada reconstrucción convierte en obra desde su saldo (e_d, según el diseño del ejecutor). En el primer año se toma V_{−1} = V_0.

*Tipo:* dinámica · *Peldaño:* 5

#### M3.15 · Bien público efectivo y fuga como cota

$$
\begin{aligned} I^{\text{ef}}_{t} &= \Big[1 - \bar\varphi_{t} - s^{Q}_{t}\big(\varphi^{Q}_{t} - \bar\varphi_{t}\big)\Big]\,Y_{t}, \qquad s^{Q}_{t} = \frac{\kappa_{Q,t}\,E^{\text{inv,flex}}_{t}}{V_{t}} \\ \operatorname{logit} \bar\varphi_{t} &= \operatorname{logit} \bar\varphi + \ln \Omega_{t-1}, \qquad \operatorname{logit} \varphi^{Q}_{t} = \operatorname{logit} \bar\varphi_{t} + \delta_{Q}, \qquad \bar\varphi \in \{0{,}02;\ 0{,}06;\ 0{,}14\} \end{aligned}
$$

La fuga no se mide: se recorre su rango previo y se publica la cota «si la fuga estuviera entre 2 % y 14 %, la inversión efectiva sería entre tanto y tanto». Nunca se ajusta para reproducir indicadores. La plata repartida por cuota (la parte s^Q de los pagos de inversión) tiene su propia fuga φ^Q, corrida δ_Q en logit (sin evidencia); por eso la cota alta que se publica es la mayor de φ̄ y φ^Q (hasta 0,31 con φ̄ = 0,14 y δ_Q = 1,02). Ω es la razón de momios del desvío que entrega M6 (neutro 1) y solo se usa en E1. El sobrecosto de obra medido en SECOP II es parte de la fuga y no se suma aparte: el nacional (5,6 %) y el promedio (12,3 %) caben en el rango; el territorial (16,2 %) pasa el techo, aunque incluye ajustes legítimos.

*Tipo:* regla de sensibilidad · *Peldaño:* 5

#### M3.16 · Bien público del gasto corriente

$$
G^{\text{ef}}_{k,t} = (1 - \bar\varphi_{t})\,E_{k,t}, \qquad k \notin \{\text{intereses},\ \text{pensiones}\}
$$

La nómina y las transferencias sectoriales (educación, salud, seguridad) pasan por la misma cota; intereses y pensiones son pagos de ley y no llevan fuga. Es una extensión: la cota se definió para inversión y compras. El único canal medido de la nómina (estudiantes inexistentes en la auditoría censal de 2012: 3,5 % de la cuenta de nómina de transferencias) se reporta como dato y no como prueba, porque ese estudio ya fija el ancho de δ_Q.

*Tipo:* regla de sensibilidad · *Peldaño:* 5

#### M3.17 · Tres destinos de la fuga

$$
\bar\varphi_{t}\,Y_{g,t} = \underbrace{(1 - \sigma^{\text{pol}})(1 - s^{\text{arm}}_{g,t})\,\bar\varphi_{t}\,Y_{g,t}}_{\text{privada}} + \underbrace{\sigma^{\text{pol}}(1 - s^{\text{arm}}_{g,t})\,\bar\varphi_{t}\,Y_{g,t}}_{\to\ \text{M5}} + \underbrace{s^{\text{arm}}_{g,t}\,\bar\varphi_{t}\,Y_{g,t}}_{\to\ \text{M4}}, \qquad s^{\text{arm}}_{g,t} = \sigma^{\text{arm}}\,\zeta^{\text{arm}}_{g,t-1}
$$

La fuga se reparte entre el armado que domina el municipio (va a M4, solo donde domina), las maquinarias políticas (M5, al año siguiente) y bolsillos privados. Con σ^pol, σ^arm y ζ entre 0 y 1 las tres partes quedan entre 0 y 1 y suman la fuga; con ζ = 0 solo quedan la política y la privada. Nada separa estos destinos: es contabilidad, se barre el cuadrado de los dos σ y no se reporta como hallazgo.

*Tipo:* identidad · *Peldaño:* 5

### D · Capacidad y brecha nación–territorio

#### M3.18 · Capacidad administrativa propia

$$
\ln s_{m,t} = \psi\,\ln s_{m,t-1} + (1 - \psi)\,\ln s^{0}_{m,t} + u^{s}_{m,t}, \qquad 1 \le s_{m,t} \le 100
$$

La capacidad de cada municipio se acerca a su propio nivel s⁰ con una persistencia ψ; en escenario s⁰ es el último observado, salvo que la palanca de Q3 lo mueva (por ejemplo, llevar a la mediana a los de abajo). La red entre vecinos de Acemoglu, García-Jimeno y Robinson ya no va aquí: la lleva M4 (M4.16) con la s que entrega M3, para que el multiplicador de los vecinos se aplique una sola vez. ψ no se identifica con la pendiente de MDM sobre su rezago (0,73), que mezcla persistencia con diferencias permanentes entre municipios: va como supuesto hasta estimarlo con efectos fijos por municipio.

*Tipo:* dinámica · *Peldaño:* 5

#### M3.19 · Brecha nación–territorio

$$
B^{\text{cap}}_{t} = \overline{\text{FURAG}}_{N,t} - \overline{\text{FURAG}}_{T,t}, \qquad B^{\text{ej}}_{t} = \operatorname{logit} r^{o}_{N,t} - \sum_{g} \varpi_{g}\,\operatorname{logit} r^{o}_{g,t}
$$

La brecha de capacidad está medida: de 22,9 a 28,7 puntos de FURAG en 2022-2025. Es un dato de contexto: M3 no modela la capacidad de la nación y FURAG no separa los grupos de municipios. La de ejecución (ϖ es el peso de cada grupo en el gasto territorial; tasas recortadas a [ε, 1 − ε]) solo se reporta con medidas comparables entre niveles, y hoy no las hay: el PGN se mide sobre la apropiación y el territorio, en CUIPO, sobre los compromisos y por autorreporte.

*Tipo:* observación · *Peldaño:* 1

#### M3.20 · Presencia estatal efectiva

$$
\mathbf{PE}_{g,t} = \Big(\frac{s_{g,t}}{100},\ \frac{I^{\text{ef}}_{g,t}}{\text{pob}_{g,t}}\Big)
$$

Lo que M4 recibe como presencia del Estado: la capacidad administrativa propia en escala 0-1 y la inversión efectiva por habitante de cada grupo (y de cada departamento, con pesos de gasto), con su cota. M4 estima cuánto pesa cada una en sus transiciones y arma con eso su p^Est; aquí no se inventa un índice.

*Tipo:* identidad · *Peldaño:* 5

### E · Paso 2 (E2): Policy Priority Inference

Se porta el código abierto de PPI (repositorio `oguerrer/ppi`, licencia MIT; ecuaciones leídas en T04, P11) con los cambios que pide la arquitectura y los que exigió la verificación: el castigo en la asignación, ahora como factor (el exponente de la versión 2021 no castiga a quien tiene la brecha entera); la detección con error y por clase de programa; la cuota de coalición; y escalas que no dependen de la unidad del presupuesto. Cada programa i es un funcionario; los que financian componentes rígidos tienen su plata fija. Lo que se reparte es la caja de la parte asignable, E^flex_t (el embudo de M3.5 a M3.8 aplicado a A^flex), así que P^asig es plata pagada, no apropiada. Corre a escala nacional; los programas territoriales quedan para E3. E2 dice qué programas desvían más y cómo responden al monitoreo (el «si»), no cuánto: el nivel lo pone la cota (M3.28).

#### M3.21 · Asignación de la autoridad central

$$
\begin{aligned} P^{\text{asig}}_{i,t} &= (1 - \kappa_{Q,t})\,E^{\text{flex}}_{t}\,\frac{w_{i,t}}{\sum_{j \notin Q} w_{j,t}}\quad (i \notin Q), \qquad P^{\text{asig}}_{i,t} = \kappa_{Q,t}\,E^{\text{flex}}_{t}\,\upsilon_{i,t}\quad (i \in Q), \qquad \sum_{i \in Q} \upsilon_{i,t} = 1 \\ w_{i,t} &= \text{br}_{i,t}\,e^{-k_{h}\,h_{i,t}}, \qquad \text{br}_{i,t} = \min\Big(1,\ \frac{(T_{i} - I^{\text{ind}}_{i,t})^{+}}{T_{i} - I^{\text{ind}}_{i,0}}\Big), \qquad T_{i} > I^{\text{ind}}_{i,0} \end{aligned}
$$

El gobierno reparte la caja asignable según qué tan lejos está cada indicador de su meta del PND (br) y le da menos a los programas donde descubrió desvío (el factor e^{−k_h·h}, que actúa aunque la brecha esté entera). Los indicadores se orientan para que subir sea mejorar y la meta debe quedar por encima del nivel inicial; si todos los pesos dan 0, se reparte como el año anterior. Una fracción κ_Q se reparte por cuota de coalición entre los socios (υ); esa plata no pasa por el castigo.

*Tipo:* decisión · *Peldaño:* 4

#### M3.22 · Contribución y desvío

$$
C^{\text{contr}}_{i,t} = \frac{P^{\text{asig}}_{i,t}}{1 + \exp\!\big(-(X_{i,t} - \delta_{Q}\,\mathbf{1}[i \in Q])\big)}, \qquad D_{i,t} = P^{\text{asig}}_{i,t} - C^{\text{contr}}_{i,t}, \qquad \operatorname{logit} d_{i,t} = \delta_{Q}\,\mathbf{1}[i \in Q] - X_{i,t}
$$

Cada programa es un funcionario que aplica al indicador una parte de su plata (C^contr) y no aplica el resto (D; d = D/P^asig). La plata de cuota puede rendir distinto: δ_Q corre el logit del desvío en la misma escala en que corre la fuga en E1 (M3.15), sin evidencia, con intervalo simétrico.

*Tipo:* decisión · *Peldaño:* 4

#### M3.23 · Aprendizaje por prueba y error

$$
X_{i,t} = X_{i,t-1} + s_{i,t}\,\lvert \Delta F_{i} \rvert, \qquad s_{i,t} = \begin{cases} \operatorname{sgn}\big(\Delta F_{i}\,\Delta X_{i}\big) & \text{si } \Delta F_{i}\,\Delta X_{i} \ne 0 \\ s_{i,t-1} & \text{si es } 0 \end{cases}, \qquad \Delta F_{i} = F_{i,t-1} - F_{i,t-2},\quad \Delta X_{i} = X_{i,t-1} - X_{i,t-2}
$$

El funcionario repite lo que le funcionó: si aplicar más le dio más beneficio, sigue aplicando más; si no, cambia de rumbo; si nada cambió, conserva el rumbo anterior, como en el código. X no tiene cota ni equilibrio: el desvío al final depende del número de programas y de los años simulados, así que N y T se fijan en la prueba de recuperación y se reporta la sensibilidad.

*Tipo:* dinámica · *Peldaño:* 4

#### M3.24 · Detección con error

$$
\begin{aligned} \Pr(\theta_{i,t} = 1) &= q_{m,t}\,\frac{P^{\text{asig}}_{i,t}}{\max_{j \in \mathcal{K}(i)} P^{\text{asig}}_{j,t}}\,d_{i,t}, \qquad \Pr(\hat\theta = 1 \mid \theta = 1) = 1 - \varepsilon_{FN}, \qquad \Pr(\hat\theta = 1 \mid \theta = 0) = \varepsilon_{FP}\,q_{m,t} \\ q_{m,t} &= \min\Big(1,\ \max\Big(0,\ \frac{\text{CC}_{t} + 2{,}5}{5} + \beta_{\text{med}}\big(M_{t} - \bar M\big)\Big)\Big), \qquad r_{l,t} = \frac{\text{RL}_{t} + 2{,}5}{5} \end{aligned}
$$

La probabilidad de descubrir el desvío sube con la calidad del monitoreo (control de la corrupción del WGI), con el desvío y con el tamaño del programa frente al mayor de su clase 𝒦(i) (flexibles o rígidos, para que un programa rígido grande no anule la detección de los flexibles). La detección se equivoca: un caso descubierto que no se esclarece (ε_FN, condicional a que el caso entró) y una acusación sin desvío (ε_FP); sus tasas se recorren. Los medios (M7) suben el monitoreo, sin cifra todavía (M̄ es la media de la ventana de calibración); una revelación de un tercero fija θ̂ = 1.

*Tipo:* observación · *Peldaño:* 5

#### M3.25 · Beneficio del funcionario

$$
F_{i,t} = \Delta I^{\text{rel}}_{i,t}\,\big(1 - d_{i,t}\big) + \big(1 - \hat\theta_{i,t}\,r_{l,t}\big)\,d_{i,t}, \qquad \Delta I^{\text{rel}}_{i,t} = \frac{\Delta I^{\text{ind}}_{i,t}}{\sum_{j} \lvert \Delta I^{\text{ind}}_{j,t} \rvert}
$$

El funcionario gana reputación cuando su indicador avanza y se queda con lo no aplicado si no lo descubren; si lo descubren, el estado de derecho (r_l) le quita una parte. El premio por avanzar va normalizado por todos los avances y vale del orden de 1/N, mientras el de desviar es del orden de 1: es la forma de PPI y se reporta como límite. Con E2 prendido M6 apaga su M6.10 y este beneficio no lleva término moral de M6, para no contar dos veces la detección.

*Tipo:* decisión · *Peldaño:* 4

#### M3.26 · Avance de los indicadores con derrames

$$
\begin{aligned} \gamma^{\text{av}}_{i,t} &= \min\Big(1,\ \beta_{i}\,\frac{\tilde c_{i,t} + \sum_{j} C^{\text{contr}}_{j,t} \,/\, \sum_{j} P^{\text{asig}}_{j,t}}{1 + e^{-S^{\text{der}}_{i,t}}}\Big), \qquad \tilde c_{i,t} = \frac{N\,\tilde C_{i,t}}{\sum_{j} P^{\text{asig}}_{j,t}} \\ S^{\text{der}}_{i,t} &= \sum_{j} \mathcal{A}_{ji}\,\mathbf{1}\big[I^{\text{ind}}_{j,t} > I^{\text{ind}}_{j,t-1}\big], \qquad I^{\text{ind}}_{i,t+1} = \begin{cases} I^{\text{ind}}_{i,t} + \alpha_{i} & \text{con probabilidad } \gamma^{\text{av}}_{i,t} \\ I^{\text{ind}}_{i,t} - \alpha'_{i} & \text{si no} \end{cases} \end{aligned}
$$

Cada indicador avanza con una probabilidad que sube con la plata aplicada y con los avances de los indicadores que lo empujan (la red de derrames 𝒜). C̃ es C^contr si el indicador es instrumental y 0 si es colateral; la plata del programa va en unidades del programa medio y la de todos como fracción, para que la probabilidad no dependa de la unidad del presupuesto, y se recorta en 1.

*Tipo:* dinámica · *Peldaño:* 4

#### M3.27 · Historial de desvío descubierto

$$
H_{i,t} = H_{i,t-1} + \hat\theta_{i,t}\,d_{i,t}, \qquad \text{HC}_{i,t} = \text{HC}_{i,t-1} + \hat\theta_{i,t}, \qquad h_{i,t} = \begin{cases} \dfrac{H_{i,t}/\text{HC}_{i,t}}{\max_{j:\,\text{HC}_{j,t} > 0} H_{j,t}/\text{HC}_{j,t}} & \text{si } \text{HC}_{i,t} > 0 \text{ y ese máximo es positivo} \\ 0 & \text{si no} \end{cases}
$$

Se lleva la cuenta del desvío descubierto en cada programa; esa memoria es la que la autoridad castiga al asignar. Un programa nunca descubierto tiene h = 0.

*Tipo:* identidad · *Peldaño:* 4

#### M3.28 · Puente entre PPI y la cota de fuga

$$
\operatorname{logit} \varphi_{i,t} = \operatorname{logit} \bar\varphi_{t} + \big(\operatorname{logit} d_{i,t} - \overline{\operatorname{logit} d}_{0}\big), \qquad \overline{\operatorname{logit} d}_{0} = \text{media de } \operatorname{logit} d \text{ en } 2002\text{-}2015
$$

Lo que PPI llama desvío no es plata robada: es lo que no se aplica al indicador, y en el código empieza entre 38 % y 62 %. Por eso PPI solo dice qué programas desvían más y cómo responden al monitoreo (el «si»), y el nivel lo pone la cota de la fuga (el «cuánto»). El puente va en logit: φ queda entre 0 y 1 y la plata de cuota se corre lo mismo que en E1 (δ_Q).

*Tipo:* regla · *Peldaño:* 5

#### M3.29 · Hallazgos que van a M6

$$
\mathcal{H}_{t} = \begin{cases} \text{hallazgos observados (AGR y Fiscalía)} & \text{en E1} \\ \sum_{i} \hat\theta_{i,t}\,\varphi_{i,t}\,P^{\text{asig}}_{i,t} & \text{en E2} \end{cases}, \qquad p^{\text{aud}}_{t} = \begin{cases} \text{cobertura observada del control fiscal} & \text{en E1} \\ \frac{1}{N}\sum_{i} \Pr(\theta_{i,t} = 1) & \text{en E2} \end{cases}
$$

Lo que M6 recibe como detección del año: en E1, los hallazgos observados, que son un piso de lo detectado; en E2, el desvío que el modelo descubre, en pesos y con la cota. Va con la probabilidad de auditoría que pide M6: en E1, la cobertura observada del control fiscal (auditorías sobre entidades sujetas; el catálogo trae 31.103 auditorías de la AGR en 2018-2022, no el universo: por calcular); en E2, la probabilidad media de descubrir.

*Tipo:* observación · *Peldaño:* 5

### F · Acople aleatorio de las entradas (8-dic)

#### M3.30 · Peso aleatorio de las entradas de conducta (A1)

$$
h_e\!\left(v^{\text{rec}}_{e,t}\right) = h_e\!\left(v^{0}_{e,t}\right) + \omega_{e,t}\Big[h_e\!\left(v_{e,t}\right) - h_e\!\left(v^{0}_{e,t}\right)\Big],\qquad v \in \big\{\text{medios}^{\text{M7}}_{t},\ \Omega^{\text{M6}}_{t-1},\ \text{rev}^{\text{M6}}_{t-1},\ \zeta^{\text{arm}}_{g,t-1}\big\},\qquad \sigma_e = \pi_e = 0\ \Rightarrow\ v^{\text{rec}} \equiv v
$$

Las cuatro entradas de conducta de M3 (la capacidad de los medios de M7, el desvío Ω y la memoria de revelaciones de M6, y el dominio por grupo de M4, que entra en M3.6 como ζ^arm) llegan con el peso aleatorio de M10.A1: media 1, con memoria y con cortes ocasionales; las ecuaciones de M3 que las usan leen v^rec. La referencia v⁰ es la de la corrida base de la misma semilla, así que la base no cambia con ω y solo se pondera el cambio. Las demás entradas (la plata de M2, las reglas, el calendario y las series de M1, la configuración de M10) son contables o datos y pasan con σ = 0. Los parámetros σ_e, π_e, φ_e y ρ_c están en exploración (M0.22): en las respuestas valen 0 y solo corren en el mapa de exploración. Clasificación: `datos/acople_aleatorio.json` (aristas 13, 43 y 54).

*Tipo:* regla · *Peldaño:* 5

## Reacción a los choques

Cada choque entra por M1 y se suma como un término aditivo, con su rezago, en la variable de M3 que mueve: un tramo de ejecución (en logit), una adición o reducción de la apropiación (por componente: Ad^rec, Ad^seg, Ad^sal, Ad^des en M3.2), la asignación, la capacidad o la detección (forma general de `docs/CHOQUES-MOTOR.md`, 1.1):

$$
x_{\text{M3},t} = f\big(\text{estado}_{t-1},\ \text{palancas}_{t}\big) + \sum_{k}\sum_{c} \beta_{k,c}\,\Gamma_{c}\big(S_{k,t-n_{k}},\ \xi_{g}\big) + u_{t}
$$

S es el estado del choque k (con la forma que le da su proceso en M1), n_k su rezago en años, Γ el canal, ξ la exposición del ejecutor, β el efecto del banco con su rango y su peldaño, y u la cuña. Sin estudio, β entra como intervalo simétrico alrededor de cero, tan ancho como el mayor efecto medido de su clase; si ninguna fuente mide un efecto de esa clase, el canal no da cifra (exploración, peldaño 5). Un canal sin cifra no se pone en 0 en silencio: se excluye de las respuestas con una nota en el tablero y solo corre en exploración, con el intervalo de prueba que fije M10 y la marca «exploración». Los montos en dólares se pasan a billones de pesos de 2015 con la TRM y el deflactor del año anterior (M2). Las siete familias le llegan a M3: hay un cruce con motor `estado` por familia en `datos/matriz_choques.json`. El cruce `natural.fiscal` es de M2 (motor fiscal): M2 aprueba el monto de la reconstrucción y M3 lo ejecuta. Lo que la matriz pone en el Estado y es de otro motor (la ventana institucional y las reglas nuevas, la regularización de migrantes, el ciclo del dengue, la cooperación y la adopción de cuentas, en M1; la restitución de tierras, en M4) M3 lo lee y no lo recalcula, para que cada variable tenga un solo dueño. La separación de factores de Q2a usa solo los choques exógenos.

### Tecnología · `tecnologia.estado` (solidez media)

$$
\begin{aligned} \operatorname{logit} r^{o}_{N,\text{tr},t} &\mathrel{+}= \beta_{\text{dig}}\big(\text{cta}_{t} - \text{cta}_{2011}\big), \qquad \beta_{\text{dig}} \ge 0 \\ \operatorname{logit} r^{o}_{g,f,t} &\mathrel{+}= \beta_{\text{gd}}\big(U_{\text{gd},g,t} - U_{\text{gd},g,2024}\big) + \beta_{\text{IA},E}\big(U_{\text{IA},g,t} - U_{\text{IA},g,2024}\big) \\ g_{t+1} &= \mathbf{1}\big[\text{programa que paga en cuenta en } t\big], \qquad \Delta\text{cta}_{t+1} = \beta_{\text{IS}}\,e^{\text{nue}}_{t}\,\big(1 - \text{cta}_{t}\big)\ \ \text{(lo suma M1)} \\ \text{Ad}^{\text{dron}}_{N,t+1} &= \kappa_{\text{dron}}\,\big(\text{ataques}_{t} - \text{ataques}_{t-1}\big)^{+}\,\frac{\text{TRM}_{t}}{\text{def}_{t}} \end{aligned}
$$

- **Canal:** pagar por cuenta digital acorta la cadena del decreto al hogar (una transferencia de emergencia se montó en menos de un mes en 2020) y deja rastro: puede subir la ejecución de las transferencias (tr: el tramo de obligación de inclusión social), con signo positivo por la evidencia de una clase vecina y sin magnitud. Al revés, un programa que paga en cuenta sube la adopción: M3 avisa a M1 con el pulso g y la fracción de hogares nuevos elegibles e^nue, y M1, dueño de la adopción de cuentas, suma el salto una sola vez por hogar nuevo (1 − cta le pone techo). Los drones de los armados obligan a reasignar gasto a seguridad: la respuesta escala con el aumento de los ataques, no con un indicador que se repite cada año.
- **Clase:** propio (la política de pagar por cuenta); exógena la técnica.
- **Rezago:** inmediato en la entrega; el salto de adopción, el año siguiente; la inversión antidrones, el año siguiente al aumento de ataques.
- **Parámetros:**
  - Efecto de ser elegible a Ingreso Solidario sobre abrir una cuenta (salto de nivel por hogar): **0,14** fracción (14 puntos; +50 % relativo). Fuente: ipa-ingreso-solidario-2022 (regresión discontinua, 3.563 hogares; efecto local en el umbral). Peldaño 2; ancla (lo suma M1 al salto de adopción: propuesta de contrato).
  - Hogares con pago digital de Ingreso Solidario (abril de 2021): **3.084.987** hogares. Fuente: ipa-ingreso-solidario-2022. Peldaño 1; entrada (numerador de e^nue en 2020-2021).
  - Adultos con cuenta financiera o billetera móvil (bajo = 2011; alto = 2024; el máximo fue 0,597 en 2021): **0,304 / — / 0,571** (bajo / central / alto), fracción de adultos. Fuente: worldbank-findex-colombia (la adopción es de M1). Peldaño 1; entrada (de M1).
  - Cuentas digitales → obligación de las transferencias: **sin cifra**. Sin evidencia de magnitud. Signo positivo por una clase vecina: la contratación electrónica mejoró la calidad de las vías en India y redujo los atrasos en Indonesia, sin efecto en precios (Lewis-Faupel y otros 2016; T10). Ningún efecto de pagos digitales sobre la ejecución o el desvío en el catálogo. Peldaño 5; exploración (sin cifra; signo +).
  - Gobierno e identidad digital → obligación de todos los ejecutores (β_gd, por la adopción U_gd por departamento que entrega M1.38): **sin cifra**. Sin evidencia de magnitud ni de signo en el catálogo. Peldaño 5; exploración (sin cifra; intervalo simétrico cuando M0 le dé uno). Pregunta 10 de Edwin (8-dic).
  - IA generativa en el Estado → obligación (β_IA,E, por la adopción U_IA por departamento de M1.38): **sin cifra**. Sin evidencia. Peldaño 5; exploración. La IA como eje de las tecnologías (pregunta 10 de Edwin); su canal principal sigue en M2 (productividad y empleo).
  - Gasto antidrones por cada ataque adicional con dron: **sin cifra**. Sin evidencia: ningún efecto de la clase; el escudo de 2026 solo da el orden de magnitud de una respuesta (validación). Peldaño 5; exploración (sin cifra).
  - Estimación del proyecto «Escudo Anti Drones» (marzo de 2026; licitación, no ejecutada): **1.690** millones de USD (una vez). Fuente: unmas-colombia-drones-2026 (invitación a 117 empresas de 27 países). Peldaño 1; evento de escenario (el monto de la licitación es su ancla).
- **Valida con:** `tec-drones-armados-2018-2025`, `tec-escudo-antidrones-2026`.
- **Nota:** tec-ingreso-solidario-2020 fijó β_IS y no valida ese canal. β_IS es un efecto local (regresión discontinua en el umbral de elegibilidad) y por hogar; Findex mide adultos: la conversión es una aproximación y se extrapola fuera del umbral. El escudo antidrones (1.690 millones de USD) es la estimación de un proyecto con invitación a 117 empresas en marzo de 2026, no un gasto ejecutado ni anual: entra como evento de escenario, con calendario de desembolso sin evidencia, y valida el orden de magnitud de la respuesta; no fija κ_dron. tec-conpes-ia-2025 salió de la validación de M3: la IA no tenía mecanismo aquí (es de M2). Desde el 8-dic (pregunta 10 de Edwin) la IA y el gobierno digital de M1.38 llegan a M3 por β_IA,E y β_gd, en exploración: no dan cifra en las respuestas. Las cuentas digitales cta siguen siendo de M1 (pagos digitales e inmediatos de M1.38). Parámetro de la matriz que no usa M3: ninguno.

### Terceros · `terceros.estado` (solidez alta en la contabilidad de la ayuda; baja en la revelación)

$$
\begin{aligned} \text{Ad}^{\text{seg}}_{N,t} &= \text{Ad}^{\text{PC}}_{N,t} + \text{Ad}^{\text{dron}}_{N,t}, \qquad \text{Ad}^{\text{PC}}_{N,t} = \beta_{\text{PC}}\,A^{\text{EE.UU.}}_{t-1}\,\frac{\text{TRM}_{t-1}}{\text{def}_{t-1}}, \qquad \lvert \beta_{\text{PC}} \rvert \le c_{\text{PC}} \\ \hat\theta_{i,t} &= 1 \quad \text{si la justicia de otro país revela desvío en el programa } i\ \ \text{(solo E2)} \\ \text{Ad}^{\text{coop}}_{N,t} &= \beta_{\text{coop}}\,\big(A^{\text{coop}}_{t-1} - A^{\text{coop}}_{t-2}\big)\,\frac{\text{TRM}_{t-1}}{\text{def}_{t-1}} \end{aligned}
$$

- **Canal:** la ayuda de EE. UU. viene con gasto propio en los programas cofinanciados (en 2000-2005, de 1,72 a 1,82 dólares propios por dólar de ayuda, cifra no verificada): en la historia eso es contabilidad; en un contrafactual con más o menos ayuda la respuesta del gasto propio no está medida y entra como intervalo simétrico con ese ancho. Una revelación desde fuera fija la detección del programa tocado y castiga su asignación (M3.21); existe solo en E2 y qué programa toca lo fija el escenario (M10). La cooperación (A^coop, serie de M1, sin año fijo en la ecuación) puede recortarse; cuánto repone el Estado no tiene cifra.
- **Clase:** semiendógeno (la ayuda y la certificación dependen en parte de la política interna); la revelación judicial de 2016 es exógena.
- **Rezago:** un año presupuestal (la ayuda se aprueba en el año fiscal de EE. UU.; la razón de 2000-2005 es contemporánea y el rezago es el de la matriz).
- **Parámetros:**
  - Gasto propio por dólar de ayuda de EE. UU. en programas cofinanciados (razón media contable, 2000-2005): **1,72 / 1,82 / 1,82** (bajo / central / alto), USD por USD. Fuente: mejia-restrepo-2008-cede-2008-19-calibracion (6.900 de Colombia sobre 3.800 desembolsados por EE. UU., cita del DNP de 2006); bajo: los mismos 6.900 sobre los 4.006 apropiados que suma el GAO (gao-09-71-plan-colombia vía T07, P4; cálculo de M3). No verificado: T07 no pudo comprobar los 6.900 de Colombia. Peldaño 1; entrada (contable, no verificada).
  - Respuesta del gasto propio a un cambio de la ayuda (en un contrafactual): **−1,82 / 0 / 1,82** (bajo / central / alto), USD por USD. Sin evidencia: la razón contable c_PC no dice cuánto habría gastado el país sin la ayuda; intervalo simétrico con su ancho (regla 5). Peldaño 5; supuesto (sin evidencia).
  - Caída de los fondos humanitarios por el cierre de USAID (2025): **−0,7** fracción de los fondos humanitarios (no de toda la cooperación). Al Jazeera, 3-ene-2026, no leída (citada en apc-colombia-aod-informes, que no trae la cifra). La AOD total cayó 15,1 % en 2024 (APC) y 45 % en 2023 (Banco Mundial, ter-caida-aod-2023). Peldaño 5; supuesto (dato de evento que usa M1).
  - Parte de la cooperación perdida que el Estado repone con presupuesto propio: **sin cifra**. Sin evidencia: ningún efecto de la clase. Peldaño 5; exploración (sin cifra).
  - Efecto de la ayuda sobre la capacidad estatal y de una revelación externa sobre la ejecución de obras: **sin cifra**. Sin evidencia: los estudios de la clase más cercana ya tienen su rol (Avis, Ferraz y Finan 2018, ancla de M6; Olken 2007, patrón reservado de E2). Peldaño 5; exploración (sin cifra).
- **Valida con:** `ter-odebrecht-acuerdo-eeuu-2016-12`, `ter-odebrecht-fallo-tribunal-cundinamarca-2018-12-13`, `ter-odebrecht-aval-corficolombiana-2023-08-10`, `ter-caida-aod-2023`, `ter-cierre-usaid-2025`, `ter-paz-colombia-2016`.
- **Nota:** Los eventos de Odebrecht validan el «si» de la revelación (dirección y rezago del castigo en la asignación, E2), no un monto. Los pagos admitidos (más de 11 millones de USD, acuerdo de culpabilidad Cr. 16-643, anexo B, ¶¶ 51-52) son contexto y salieron de los parámetros, y ter-odebrecht-pagos-colombia-2009-2014 salió de la calibración: es la misma fuente que el acuerdo que valida. El −0,7 de USAID es de los fondos humanitarios (prensa sin leer), no de toda la cooperación: la AOD neta cayó 45 % en 2023 (Banco Mundial) y 15,1 % en 2024 (APC). M3 no lee la certificación (D_t, W_t): actúa por la ayuda que entrega M1 (M1.16). La extradición es sanción esperada (M4 y M6): ter-extradicion-1997-2008, ter-tratado-extradicion-1979, ter-cpi-examen-2004-2021 y ter-ofensiva-antidrogas-1989-1990 son de esos motores. Calibra: ter-plan-colombia-1999-2008 (la razón contable). El efecto de la ayuda en el territorio va por M4 (patrón reservado 24). Parámetros de la matriz que no usa M3: el gasto militar (1,86 % del PIB en 1990 y 3,64 % en 2010, WDI), que queda como chequeo de coherencia sin peso del orden de Ad^PC; las extradiciones (207-208 en 2008), de M4 y M6; y el costo judicial de Odebrecht (800.000 millones de COP), que es un costo del contratista y no del Estado.

### Ideas y movimientos · `ideas_movimientos.estado` (solidez baja)

$$
\begin{aligned} \theta_{\ell,t} &= \theta_{\ell,\,j^{*}(t)} \quad \text{(regla nueva que registra M1: M1.23 y M1.24)} \\ \operatorname{logit} r^{o}_{g,t} &\mathrel{+}= \beta_{\text{carga}}\,L^{\text{mun}}_{g,t}, \qquad L^{\text{mun}}_{g,t} = \frac{\text{luchas contra el ejecutivo municipal}_{g,t}}{\text{pob}_{g,t}\,/\,10^{5}} \end{aligned}
$$

- **Canal:** las olas de movilización terminan en reglas (sentencias, acuerdos, decretos) que cambian parámetros de M3 (por ejemplo, la SU-095 de 2018 cerró el veto local de las consultas): la probabilidad de que nazca la regla es de M1 (p_ola, M1.24) y M3 solo aplica la regla registrada. La protesta carga al gobierno municipal, su blanco más frecuente: luchas por 100.000 habitantes y por año, que M5 entrega por departamento y adversario y M3 pasa a grupos con pesos de población.
- **Clase:** semiendógeno (la llegada de la idea es externa; su adopción y la respuesta, internas).
- **Rezago:** meses a años para la regla (Santurbán: tres meses; consultas: cinco años hasta la SU-095); la carga, el mismo año.
- **Parámetros:**
  - Luchas contra el ejecutivo municipal, 2011-2015 (contra el nacional: 783): **1.279** luchas en cinco años (≈ 256 al año; ≈ 0,56 por 100.000 habitantes al año); un evento puede tener más de un adversario. Fuente: cinep-bdls-luchas-sociales (tableros por periodo, sin año ni municipio; la base por municipio se pide al SIG del CINEP). Peldaño 1; entrada (escala del canal).
  - Consultas sobre minería o petróleo con rechazo, 2013-2018: **10** de 10 consultas. Fuente: registraduria-historico-consultas-populares (en Piedras la tabla marca «ganó el Sí» con las columnas corridas; el rechazo de Piedras sale de la prensa). Peldaño 1; entrada.
  - Carga de la protesta local sobre la obligación municipal: **sin cifra**. Sin evidencia: no hay efecto medido de la clase. Peldaño 5; exploración (sin cifra).
- **Valida con:** `ide-su-095-2018`.
- **Nota:** Las concesiones presupuestales que ganan los paros (0,11 % a 0,63 % del PIB por episodio, T07) entran como gasto rígido nuevo por M2 (cruce ideas_movimientos.fiscal): ide-paro-universitario-2018 e ide-paro-camionero-2024 validan allá. ide-su-214-matrimonio-2016 e ide-c-055-2022 no tocan parámetros de M3. Los eventos que calibraban la regla nueva (ide-santurban-2011, ide-constitucion-1991, ide-tomas-tierra-anuc-1971, ide-paro-universitario-1971, ide-onic-congreso-1982, ide-luchas-cinep-1975-1990, ide-c-355-2006, ide-feminicidio-cely-2012) pasan con ella a M1. La idea anticorrupción (ide-consulta-anticorrupcion-2018) podría subir el monitoreo q_m, pero la matriz no tiene ese cruce con el Estado: queda pendiente.

### Natural · `natural.estado` (solidez alta)

$$
\begin{aligned} \text{Ad}^{\text{rec}}_{g,t+\tau} &= p^{\text{em}}_{g,t-1}\,A^{\text{rec}}_{t-1}\,w_{\tau}, \qquad \tau = 0, 1, 2, \qquad \sum_{\tau} w_{\tau} = 1 \\ B^{\text{rec}}_{d,t} &= (1 - e_{d})\,B^{\text{rec}}_{d,t-1} + E^{\text{rec}}_{d,t}, \qquad Y^{\text{rec}}_{d,t} = e_{d}\,B^{\text{rec}}_{d,t-1}, \qquad e_{d} = 1 - \big(1 - r_{d}(T_{d})\big)^{1/T_{d}} \end{aligned}
$$

- **Canal:** casi todo desastre mayor deja una entidad, un fondo o un comité (ventana institucional): esa regla nace en M1 (p_vent, M1.24) y dice qué diseño de ejecutor recibe la plata. El monto de la reconstrucción lo aprueba M2 (ρ·daño, cruce natural.fiscal); M3 lo reparte por grupo con la parte de cada uno en las emergencias del año (p^em, de las emergencias por municipio de M1), lo apropia como adición en tres años y lo ejecuta: lo girado al ejecutor (E^rec) entra a su saldo y el saldo se vuelve obra a la tasa e_d del diseño, alta con un ejecutor único con meta y caja y baja con un fondo de muchos ejecutores.
- **Clase:** exógeno.
- **Rezago:** de 3 días (comité de 1979) a 3 años (Ley 46 de 1988) para la entidad; la adición, desde el año siguiente al desastre, cuando la aprueba M2; la obra, según e_d: el FOREC se creó cinco días después del sismo de 1999 y cerró en 2,5 años.
- **Parámetros:**
  - Calendario de la adición de reconstrucción (τ = 0, 1, 2): **0,333** fracción por año (un tercio cada año). Supuesto (sin dato fino): tres años, como el FOREC (2,5 años). Peldaño 5; supuesto.
  - Tasa anual con que el saldo de un fondo de muchos ejecutores se vuelve obra: **0,0255 / — / 0,0268** (bajo / central / alto), fracción del saldo por año. e = 1 − (1 − r)^{1/4} con lo ejecutado a cuatro años por el Fondo Adaptación en el Canal del Dique (0,098) y en La Mojana (0,103) (contraloria-fondo-adaptacion-avance-obras); dos proyectos, una fuente de prensa. Peldaño 1; entrada (dos proyectos).
  - Tasa anual con que el saldo de un ejecutor único con meta y caja se vuelve obra: **0,6 / — / 0,7** (bajo / central / alto), fracción del saldo por año. e = 1 − (1 − r)^{1/2,5} con el cierre del FOREC en 2,5 años (conpes-3131-forec); que «cierre» sea 90 % a 95 % ejecutado es supuesto. Peldaño 5; supuesto anclado en un dato.
  - Lo ejecutado a cuatro años con un fondo de muchos ejecutores (Fondo Adaptación, a 31-mar-2015): **0,098 / — / 0,103** (bajo / central / alto), fracción de lo asignado. Fuente: contraloria-fondo-adaptacion-avance-obras (La República, 21-may-2015, que reseña un informe de la Contraloría no localizado): Canal del Dique (98.000 millones de 1 billón; solo siete contratos de la fase 0) y La Mojana (61.596 de 600.000). Las viviendas entregadas (6.787 de 58.087: 0,117) son un conteo, no plata, y no entran. Peldaño 1; entrada (fija e_fondo).
  - Duración de la reconstrucción con ejecutor único (FOREC): **2,5** años. Fuente: conpes-3131-forec. Peldaño 1; entrada (fija e_único con un supuesto de cierre).
- **Valida con:** `nat-avalancha-mocoa-2017`, `nat-huracan-iota-2020`, `nat-sismo-choco-2026`.
- **Nota:** La ejecución de la reconstrucción de Mocoa (2017) y de San Andrés y Providencia tras Iota (2020) valida e_d solo si se consigue su serie (hoy no está en el catálogo); Chocó 2026 es prueba prospectiva del diseño elegido. nat-nina-2010-2011 es en M3 el ancla de e_fondo (el Fondo Adaptación nació de esa ola) y no valida aquí; en M1 ancla p_vent y en M2 valida ρ, con otras fuentes y otros canales. La visibilidad del daño (Popayán movió más que Tumaco) es de la ventana, en M1. Lo que salió de M3: p_ven (dueño M1, que ya tenía p_vent con el mismo dato) y ρ_rec (dueño M2, que ya lo usaba para el gasto de emergencia: con los dos se contaba dos veces); allá se anotan sus correcciones (el bajo de ρ es 0,325; la adición de 2011 fue 5,7 billones y los 14,4 de 2011-2014 son financiación de emergencia y adaptación, no solo reconstrucción). El δ_e anterior no tenía solución: con el rezago pagado al 94 %, ningún corrimiento de r^o reproduce 0,10 a cuatro años; el saldo con tasa e_d sí, y no pierde la plata que el fondo aún no ejecuta.

### Sanitario · `sanitario.estado` (solidez media)

$$
\begin{aligned} \text{Ad}^{\text{sal}}_{t} &= c_{\text{caso}}\,\max\big(0,\ \text{Den}_{t} - \overline{\text{Den}}\big)\,\frac{\text{pob}_{t}}{10^{5}} + \beta_{\text{FOME}}\,Q_{t} \\ \operatorname{logit} r^{o}_{\ell,t} &\mathrel{+}= \beta_{\text{san}}\,\text{rigor}_{t} \end{aligned}
$$

- **Canal:** la emergencia crea fondos y reglas (el FOME en 2020; la regla nace en M1) y prueba la capacidad de entrega (las transferencias nuevas se pagaron por cuenta digital); las epidemias recurrentes cargan el gasto en salud solo por encima de lo normal (la media de la ventana de calibración): un año tranquilo no baja el gasto. La incidencia del dengue (Den, casos por 100.000), la pandemia (Q) y el rigor de las medidas los entrega M1; M3 no los recalcula.
- **Clase:** exógeno (el rigor de las medidas es decisión propia que responde a los casos).
- **Rezago:** días a semanas para las medidas; la carga del dengue, el mismo año.
- **Parámetros:**
  - Rigor medio de las medidas sanitarias (bajo = 2022; alto = aislamiento de 2020): **27,8 / — / 87,2** (bajo / central / alto), índice 0-100. Fuente: oxcgrt-covid-politicas (cálculo de F20); lo entrega M1. Peldaño 1; entrada (de M1).
  - Incidencia normal del dengue (media de la ventana de calibración): **sin cifra**. Se calcula con la serie Den de M1 (ins-informe-evento-dengue-2023). Peldaño 1; dato (por calcular).
  - Costo fiscal por caso de dengue por encima de lo normal: **sin cifra**. Sin dato (por buscar en el INS o en MinSalud): es un costo, no un efecto; el término sale de las respuestas hasta tenerlo. Peldaño 5; sin dato.
  - Adición por un fondo de emergencia sanitaria en escenario: **sin cifra**. En modo histórico entra el monto observado del FOME (dato por cargar); en escenario no hay cifra. Peldaño 5; exploración (sin cifra).
  - Efecto del rigor de las medidas sobre la obligación: **sin cifra**. Sin evidencia: ningún efecto de la clase. Peldaño 5; exploración (sin cifra).
- **Valida con:** `san-covid-19-2020-2022`, `san-dengue-2023-2024`, `san-fiebre-amarilla-2024-2026`.
- **Nota:** En modo histórico la adición del FOME entra como dato (contabilidad); en escenario su tamaño no tiene cifra. El ciclo del dengue y su relación con el ONI (r = 0,62 con n = 13, que no da la pendiente) son de M1, que entrega Den. La COVID valida aquí la entrega y la adición; la creación del fondo es de la ventana de M1. Este gasto es parte del de salud que M2 ya cuenta como rígido: entra como adición solo lo que pasa de lo normal. Calibra: san-zika-2015-2016 (solo la carga por encima de lo normal). Anclas del ciclo (san-dengue-2010, 2013, 2016 y 2019): en M1. Parámetros de la matriz que no usa M3: el periodo de tres años del dengue y el Rt de 2021, que son de M1.

### Migratorio · `migratorio.estado` (solidez media)

$$
\text{Ad}^{\text{des}}_{t} = c_{\text{at}}\,\hat D_{t}\,\frac{\text{TRM}_{t-1}}{\text{def}_{t-1}}, \qquad \hat D_{t} = \frac{D^{\text{des}}_{t-1}}{k_{\text{prev}}}, \qquad 1 \le k_{\text{prev}} \le 3{,}8
$$

- **Canal:** el Estado planea la atención a los desplazados con una previsión que se queda corta: en 2001-2002 el registro fue 3,8 veces lo previsto. La atención planeada sale de la previsión, no del registro; la diferencia es atención que falta. El desplazamiento (D^des) lo entrega M4. La regularización de venezolanos, que se adopta por plazo y no por contagio, es de M1, dueño de la regularización; la restitución de tierras es un embudo judicial que va con la tierra (M4, cruce migratorio.tierra).
- **Clase:** propio (la respuesta); el desplazamiento interno es semiendógeno (sale de M4) y el flujo venezolano, exógeno (M1).
- **Rezago:** meses: la atención se planea con el registro del año anterior.
- **Parámetros:**
  - Costo planeado de atención por desplazado previsto: **900** USD de 1999 por persona. Previsión del CONPES 3057 citada en la T-025 de 2004 (corte-t025-2004-estado-cosas-inconstitucional, id nuevo, no está en el catálogo): US$ 360 millones para 400.000 desplazados previstos (cálculo de M3). Es lo planeado, no lo gastado; el gasto efectivo no se buscó. Peldaño 1; entrada (contable).
  - Desplazados previstos para 2001-2002 (bajo) y registrados (alto): razón de 3,8: **400.000 / — / 1.504.112** (bajo / central / alto), personas. Fuente: Corte Constitucional, T-025 de 2004 (id corte-t025-2004-estado-cosas-inconstitucional, nuevo, no está en el catálogo); UARIV e29y-pi4y (cálculo de hueco-choque-2). Peldaño 1; entrada (fija el techo de k_prev).
  - Cuánto se queda corta la previsión: registrados sobre previstos: **1 / — / 3,8** (bajo / central / alto), razón. Supuesto entre la previsión exacta (1) y el error de 2001-2002 (3,8: 1.504.112 registrados frente a 400.000 previstos). Peldaño 5; supuesto (un dato).
  - Subregistro del desplazamiento según el municipio: **0,25 / — / 0,74** (bajo / central / alto), fracción. Fuente: cnmh-2016-tierras-y-conflictos-rurales, p. 328 (cita de la Corte, 2009, de segunda mano: la referencia exacta del auto no se verificó). Peldaño 1; entrada (contexto: corrige el registro de M4).
- **Valida con:** ningún evento propio (ver la nota).
- **Nota:** Sin evento propio de validación: la T-025 de 2004 fijó el techo de k_prev y no puede probarlo. Lo que salió de M3: la regularización y sus parámetros (pre-registros del ETPV: 0,297 en el primer mes, mayo de 2021, y 0,873 acumulado a abril de 2022; PEP para 0,638 de los inscritos en el RAMV), que son de M1; allá se propone usar el ETPV como ancla de la forma (por ejemplo, logística) y el RAMV-PEP de 2018 como validación, un rol cada uno, porque con los dos puntos de un mismo dato la prueba no podía fallar. La restitución pasa a M4 como patrón: 0,284 de las solicitudes inscritas y 11.823 sentencias, 0,0664 por solicitud recibida, que resuelven 18.825 solicitudes (0,106). El subregistro del desplazamiento corrige el registro que da M4. Reglas que registra M1: mig-ley-387-1997, mig-t025-2004, mig-ley-1448-2011 (y su vigencia de 20 años, parámetro de la matriz que usa M1).

### Económico externo · `economico_externo.estado` (solidez media)

$$
\begin{aligned} \text{Reg}_{t} &= \tau_{\text{reg},t}\,P^{\text{pet}}_{t-1}\,Q^{\text{pet}}_{t-1}\,\frac{\text{TRM}_{t-1}}{\text{def}_{t-1}}, \qquad A_{g,\text{sgr},t} = \varsigma^{\text{SGR}}_{g,t}\,\text{Reg}_{t} \\ \operatorname{logit} r^{o}_{g,\text{sgr},t} &= \eta_{g,\text{sgr}} + \theta_{\text{cap}}\big(\ln s_{g,t-1} - \overline{\ln s}\big) + u_{g,\text{sgr},t} \end{aligned}
$$

- **Canal:** las bonanzas llegan al territorio como regalías, liquidadas con un año de rezago con la regla vigente (τ_reg y ς^SGR, de M1; precio y producción también de M1) y pasan por el embudo del ejecutor, con su propio nivel η_sgr y la misma respuesta a la capacidad: no se supone que ese embudo sea más débil que el nacional. Los planes se escriben con precios que luego se derrumban. Por M2 llega además el FEPC (0,42 billones por dólar de brecha entre el precio internacional y el local), que el año siguiente sube el gasto rígido y achica la parte asignable.
- **Clase:** exógeno.
- **Rezago:** un año (liquidación de regalías).
- **Parámetros:**
  - Tasa efectiva de liquidación de regalías: regalías liquidadas sobre el valor de la producción: **sin cifra**. Regla de M1 (f02-marco-regalias-fondo-nacional-y-sgr); en modo forzado sale de las regalías observadas año a año; en escenario, la del último año observado (supuesto). Peldaño 1; regla (M1), contabilidad.
  - Parte del plan 2014-2018 financiada fuera del presupuesto central (privados, SGP, territorios, regalías y descentralizado): **0,63** fracción. Fuente: ficha-plan-2014:1 (63,3 % calculado; leerla como lo que el gobierno «no controla» es del investigador, sin autor citado). Peldaño 1; dato de contexto (contabilidad del plan; no entra en ninguna ecuación).
- **Valida con:** `eco-petroleo-ormuz-2026`.
- **Nota:** Con la regla de liquidación el ingreso por regalías sigue al precio con elasticidad 1 en el agregado: no hace falta otra elasticidad. Dube y Vargas (Tabla VI: 0,04 a 0,17 en el ingreso de capital municipal) no podría fijarla aunque hiciera falta, porque el estudio ya es el patrón de calibración 18 de M4 (Tablas II y IV) y la regla 6 es por estudio. τ_reg es la tasa efectiva (regalías liquidadas sobre el valor de la producción): la relación no tiene por qué ser lineal, así que en modo forzado sale de los datos año a año y en escenario se usa la del último año observado (supuesto). El par «SGR 55,6 % comprometido frente a 87 % nacional» se retiró: T02 lo refutó como medida del SGR y como par comparable. Las regalías de 2002-2008, 2010-2014 y 2014-2016 (eco-auge-petrolero-2002-2008, eco-bonanza-petrolera-2010-2014, eco-caida-petroleo-2014-2016) entran como datos en modo forzado y no ajustan ningún libre.

## Parámetros

«—» quiere decir que no aplica o que no hay cifra; «sin evidencia» va en la fuente. El neutro es el valor que apaga el mecanismo y solo se usa para la huella y la prueba de neutralidad. Rangos: bajo ≤ central ≤ alto en valor numérico; cuando bajo y alto son dos años o dos casos, la columna «qué es» lo dice. Las filas sin cifra no entran en las respuestas (ver «Reacción a los choques»).

| Símbolo | Qué es | Neutro | Bajo | Central | Alto | Unidad | Fuente | Peldaño | Rol |
|---|---|---|---|---|---|---|---|---|---|
| $r^{c}_{N}$ | Compromiso sobre apropiación, inversión del PGN (2000-2024) | 1 | 0,803 | 0,939 | 0,981 | fracción | f02-pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes, Cuadros 2 y 5, fila III (T13, P11, e.compromiso) | 1 | entrada (serie observada) |
| $r^{o}_{N}$ | Obligación sobre compromiso, inversión del PGN | 1 | 0,59 | 0,82 | 0,93 | fracción | Mismo libro del PTE (T13, P11, e.obl_sobre_comp; bajo 2024, alto 2013) | 1 | entrada (serie observada) |
| $r^{p}_{N}$ | Pago sobre obligación, inversión del PGN | 1 | 0,75 | 0,9 | 0,99 | fracción | Mismo libro del PTE (T13, P11, e.pago_sobre_obl; bajo 2000, alto 2025). Dos regímenes: 2000-2017 y desde 2018, por práctica o registro según T13 | 1 | entrada (serie observada) |
| $\pi_{Z}$ | Rezago de inversión pagado al año siguiente (reservas y cuentas por pagar juntas) | 1 | 0,636 | 0,94 | 0,984 | fracción | f02-pte-rezago-presupuestal-pgn-2000-2025, Cuadros 1-2 y 7-8, fila III (cálculo del verificador de T13; bajo cohorte 2023, alto cohorte 2015) | 1 | entrada (serie observada) |
| $\pi^{\text{res}},\ \pi^{\text{cxp}}$ | Parte de las reservas y de las cuentas por pagar que se paga al año siguiente | 1 | — | — | — | fracción | Por calcular con f02-pte-rezago-presupuestal-pgn-2000-2025, Cuadros 7-8 por componente; mientras tanto π^res = π^cxp = π_Z (con eso r^o casi no mueve el nivel pagado: M3.6) | 1 | entrada (por calcular) |
| $\epsilon$ | Recorte de las tasas antes de pasarlas a logit | — | — | 0,001 | — | fracción | Regla numérica de esta especificación: evita el logit de 0 o de 1 y deja definida la cuña donde la ejecución observada es 1 | — | regla numérica |
| $\eta_{g,f}$ | Nivel medio del logit de la obligación por ejecutor y fuente (incluido η_sgr) | — | — | — | — | logit | Se calcula: media de logit r^o en 2000-2015 (nación) y en la serie territorial disponible; no es un libre | 1 | dato (por calcular) |
| $\overline{\ln s}$ | Media de ln s en la ventana de calibración | — | — | — | — | log del índice | Se calcula con 2000-2015 y queda fija en el contrafactual | 1 | dato (por calcular) |
| $\tau_{R}$ | Tope legal de reservas de inversión | — | — | 0,15 | — | fracción del presupuesto de inversión del año anterior | Decreto 111 de 1996, art. 78 (f02-marco-estatuto-organico-presupuesto-y-ley-planeacion; T13, P1) | 1 | regla (M1) |
| $\pi_{78}$ | Cumplimiento del tope: fracción del exceso de reservas que se recorta al año siguiente | 0 | 0 | — | 1 | fracción | Sin evidencia: el tope se superó en 2001-2006, 2018-2019 y 2021-2024 y no está verificado si hubo recortes (T13, P3 y P13). Lazo estable si π₇₈·r^c·(1 − r^o) < 0,85 | 5 | supuesto (sin evidencia) |
| $\epsilon_{\text{el}}$ | Recorte o aplazamiento en año de elección presidencial, sobre el PGN sin deuda | 0 | 0 | 0,037 | 0,064 | fracción | f02-pte-perdidas-de-apropiacion-y-ajustes-electorales-pgn-2000-2025, hoja «ajustes año electoral» (T13, e.recorte_electoral; 2002-2018; sin decreto en la serie para 2022 y 2026) | 1 | entrada |
| $r^{o}_{g}$ | Obligación sobre compromiso, inversión de municipios y departamentos (CUIPO, autorreporte, 2023-2025) | 1 | 0,915 | 0,925 | 0,942 | fracción | f02-cgr-cuipo-ejecucion-gastos-2023-2026, cuenta 2.3 (T03, P3.b). No se cruza con el MDM, que llega a 2021 | 1 | dato de contexto |
| $r^{c}_{g}$ | Compromiso sobre apropiación en el territorio (puntos sueltos de alcances distintos) | 1 | 0,556 | 0,876 | 0,95 | fracción | T14-M07: Contraloría vía prensa (2014, recursos territoriales de inversión); SGP de propósito general 2024 (T14, P4.1); ficha PND 2006 (2008-2009, no solo territorial) | 1 | entrada (puntos sueltos) |
| $r^{p}_{g},\ \pi_{Z,g}$ | Pago sobre obligación y pago del rezago en el territorio | 1 | — | — | — | fracción | Sin dato: CUIPO no trae apropiación ni rezago (T03); en el territorio la ejecución observada entra como serie exógena (pagos sobre compromisos de 0,89 a 0,91 en municipios y departamentos, 2023-2025) | 1 | sin dato (serie exógena) |
| $\varsigma_{g,t}$ | Reparto del SGP por grupo (fórmula vigente) | — | — | — | — | fracción (suma 1) | Regla de M1 (registro ADICO: arts. 356-357 de la Constitución y sus actos legislativos) aplicada a los criterios de la fórmula | 1 | regla (M1) |
| $\varsigma^{\text{SGR}}_{g,t}$ | Reparto de las regalías por grupo | — | — | — | — | fracción (suma ≤ 1) | Regla de M1 (f02-marco-regalias-fondo-nacional-y-sgr: regalías directas y Fondo Nacional de Regalías hasta 2011; SGR de 2012 y de 2020); lo que va a fondos nacionales no se asigna a grupos | 1 | regla (M1) |
| $\tau_{\text{reg},t}$ | Tasa efectiva de liquidación de regalías: regalías liquidadas sobre el valor de la producción | — | — | — | — | fracción | Regla de M1 (f02-marco-regalias-fondo-nacional-y-sgr); en modo forzado sale de las regalías observadas año a año; en escenario, la del último año observado (supuesto) | 1 | regla (M1), contabilidad |
| $\bar\iota_{g}$ | Parte del presupuesto flexible del grupo que va a inversión en años sin elección | — | — | — | — | fracción | Se calcula con el FUT (dnp-ciffit-fut-cuipo) y las ejecuciones de 2000-2015, por grupo | 1 | dato (por calcular) |
| $\nu$ | Recomposición del presupuesto flexible hacia inversión visible en año de elecciones locales | 0 | −0,5 | — | 0,5 | cambio relativo | Sin evidencia previa: ancho supuesto de ±0,5, previo de diseño. Integración del 5-dic: no se justifica con el +15 % de Drazen y Eslava, que es el patrón reservado 14 y no puede fijar nada (regla 6); si se quiere otro ancho, sale de la regla M0.6. Se estima con dnp-ejecuciones-presupuestales-territoriales-2000-2012 y dnp-ciffit-fut-cuipo (elecciones de 2003, 2007, 2011 y 2015) con variación que no es común a todos los municipios | 4 | estimado (previo supuesto) |
| $\lambda$ | Desfase de un año entre pago y obra: fracción de lo pagado que se vuelve obra al año siguiente | 0 | 0 | — | 0,37 | fracción | Sin evidencia. La única cifra es una foto de 2026 de los proyectos de regalías en ejecución (dnp-sgr-proyectos-ejecucion: avance financiero 67,2 % y físico 61,0 %, promedios simples): es un acervo, no un flujo; leída como desfase de un año da 0,092 si los proyectos duran un año y 0,37 si duran cuatro (cálculo de la verificación). Ponderados por valor, los terminados tienen física 70,8 % y financiera 68,7 % (T03, P3.c): de ahí el piso 0 | 5 | rango de sensibilidad (sin evidencia) |
| $\omega$ | Fracción de los pagos de inversión que queda cada año en obra inconclusa | 0 | 0,004 | — | 0,073 | fracción por año (se sortea con μ: ω/μ entre 0,080 y 0,291) | Sin medición. ω/μ va de 21,1/265 a 77/265: el acervo de equilibrio queda entre el inventario de 2024 (cgr-obras-inconclusas-diagnostico, prensa) y los 77 billones «en riesgo» de nov-2026 (prensa, definición no precisada), sobre 265 billones de inversión pública de 2024 (T03, P4). Con μ = 0,11 da 0,009-0,032; con μ de 0,05 a 0,25, 0,004-0,073. El 0,24 de los proyectos de regalías de 2012-2019 aún en ejecución (T13, P6) es el acervo de una cohorte, no un flujo, y no se usa | 5 | rango de sensibilidad (cota) |
| $\mu$ | Salida anual del acervo de obras inconclusas (rescate o baja) | 0 | 0,05 | 0,11 | 0,25 | fracción por año | Sin evidencia del rango. El central es un cálculo propio sobre un autoinforme sin fecha de corte («Salvando Obras»: 9,36 billones movilizados sobre el inventario de 21,1, es decir 0,444 acumulado; T03, P4.c) repartido en cuatro años de forma lineal (0,111; con salida exponencial, 0,136; en cinco años, 0,089). El rango es supuesto | 5 | rango de sensibilidad (sin evidencia) |
| $\chi$ | Fracción de las salidas del acervo que se rescata como obra útil | 0 | 0 | — | 1 | fracción | Sin evidencia: el autoinforme dice «movilizados», no terminados | 5 | supuesto (sin evidencia) |
| $\bar\varphi$ | Fuga: fracción del gasto que no llega a bien público (corrupción, captura o sobrecosto) | 0 | 0,02 | 0,06 | 0,14 | fracción del gasto de inversión y compras | T03, P4.e (supuesto de sensibilidad): bajo 0,02, supuesto por encima de lo detectado (agr-auditorias-hallazgos: menos de 0,001 del gasto, que no lo fija); central 0,06 ≈ sobrecosto nacional de obra (secop-ii-contratos-electronicos); alto 0,14, orden de magnitud de la ineficiencia del BID 2018 (prensa) y de la creencia del GAFI citada en wb-notas-anticorrupcion-2022 | 5 | rango de sensibilidad (nunca se calibra) |
| $\Omega_{t}$ | Razón de momios del desvío frente al año ancla (solo en E1) | 1 | — | — | — | razón | M6.10 (dueño M6); M6 la apaga con E2 prendido | 3 | entrada (M6) |
| $\sigma^{\text{pol}}$ | Parte de la fuga que va a maquinarias políticas (de lo que no va al armado) | 0 | 0 | — | 1 | fracción | Sin evidencia: nada separa los destinos (ARQUITECTURA-MOTOR, 2.3); se barre el cuadrado de los dos σ con la forma de M3.17, que deja todas las partes entre 0 y 1 | 5 | rango de sensibilidad (solo contabilidad) |
| $\sigma^{\text{arm}}$ | Parte de la fuga que va al armado que domina, donde domina | 0 | 0 | — | 1 | fracción | Sin evidencia; el único dato con fallo es un pacto regional con regla de contratación de 10 % (T12, P5; un caso) | 5 | rango de sensibilidad (solo contabilidad) |
| $\delta_{Q}$ | Corrimiento del logit de la fuga (en E1) y del desvío (en E2) de la plata repartida por cuota | 0 | −1,02 | 0 | 1,02 | cambio en logit (es el log de una razón de proporciones; para proporciones chicas es casi lo mismo) | Sin evidencia. Ancho = mayor efecto medido de su clase (alineación política → desvío): Fergusson, Harker, Molina y Yamín (2023), «Political Incentives and Corruption: Evidence from Ghost Students», documento de trabajo, Tabla 3, p. 37 (hasta 1,588 puntos con polinomio cuadrático; 1,40 con lineal), y pp. 17-18 (0,9 % en los no alineados): ln((0,9 + 1,59)/0,9) = 1,02; en logit, 1,03. No está en el catálogo | 5 | supuesto (sin evidencia); el estudio queda como ancla del ancho |
| $\kappa_{Q}$ | Fracción de la caja asignable que se reparte por cuota de coalición | 0 | — | — | — | fracción | Identidad de M3: inversión flexible de los sectores cuyo ministro es de un partido socio (cuotas del gabinete de M8, o de M5 en modo histórico: h2-prescab-colombia-gabinetes-1958-2018, h2-whogov-4-0-gabinetes-1966-2025) sobre la inversión flexible (PTE). Sin dato de que el ministerio implique reparto por cuota: «sin partido» pesa 52-76 % de los ministros en 2003-2010 y desde 2018 (FUENTES-MOTOR, g.1) | 5 | derivada (sin dato) |
| $\upsilon_{i}$ | Reparto de la plata de cuota entre los socios | — | — | — | — | fracción (suma 1) | Cuotas del gabinete por bancada (M8; M5 en modo histórico), en proporción a los ministerios de cada socio | 1 | entrada |
| $c_{\text{arm}}$ | Cambio relativo de la obligación territorial donde domina un armado | 0 | −0,103 | 0 | 0,103 | cambio relativo | Sin evidencia directa; ancho de Ricciulli (2020), −10,3 % del recaudo municipal tras La Violencia, Tabla 3, p. 16 (f16-ricciulli-costo-fiscal-conflicto-la-violencia), por la regla de T12, P7. Ese estudio es el ancla de ζ en M4 (recaudo): aquí no fija ni prueba nada, el canal es otro (ejecución) y no tiene signo, así que no cuenta dos veces el efecto del recaudo. Su intervalo de confianza llega a −0,205 | 5 | supuesto (sin evidencia) |
| $\psi$ | Persistencia anual de la capacidad municipal alrededor de su propio nivel | 1 | 0,1 | — | 0,9 | coeficiente | Supuesto (sin evidencia del valor anual). La pendiente de MDM t+1 sobre t (0,70-0,75; dnp-mdm-municipal, T02, P6.2) mezcla persistencia y niveles permanentes; con la de cuatro años (0,69), un AR(1) alrededor del nivel propio da ψ ≈ 0,12 con 69 % de la varianza en niveles (cálculo propio, sin error de medida, que lo subiría). Se estima con efectos fijos por municipio o GMM de panel con dnp-idi-desempeno-integral-2006-2017 | 5 | supuesto (por estimar) |
| $\theta_{\text{cap}}$ | Elasticidad del logit de la obligación territorial a la capacidad | 0 | −2 | — | 2 | logit por unidad de ln s | Sin evidencia (T14: no hay elasticidad capacidad → ejecución). ±2 es solo el rango previo de la estimación, no de publicación. El contraste de 1,12 logit en CUIPO 2023 compara municipios (0,924) con establecimientos públicos territoriales (0,798), tipos de entidad y no grupos de capacidad; municipios y departamentos van de 0,915 a 0,942 (0,42 logit). Se estima a nivel municipal con FUT y ejecuciones de 2000-2015 frente a los componentes del IDF y del IDI que no incluyen ejecución | 5 | estimado (pendiente; se juzga fuera de muestra) |
| $B^{\text{cap}}$ | Brecha de capacidad nación − territorio (FURAG) | — | 22,9 | 25,8 | 28,7 | puntos (0-100) | funcion-publica-furag-mipg, 2022-2025 (recalculado en T04; central = media de los cuatro años; T02 solo tenía 2022 y 2025, 23,5 y 22,9, y por eso no reprodujo el 28,7 de 2023) | 1 | dato de contexto |
| $\alpha_{i},\ \alpha'_{i}$ | Tamaño de un avance y de un retroceso del indicador i | — | 0,01 | — | 0,99 | (0, 1) | Cotas del algoritmo de PPI (ppi-metodo-y-codigo; T04, P11); no publicados para Colombia (ppi-colombia-undp-2024) | 4 | estimado (prueba de recuperación) |
| $\beta_{i}$ | Normalización del gasto y los derrames a una probabilidad de avance | — | 0,01 | — | 0,99 | adimensional (con la plata en unidades del programa medio) | Ídem | 4 | estimado (prueba de recuperación) |
| $\mathcal{A}_{ji}$ | Red de derrames entre indicadores | 0 | — | — | — | peso de la arista | Se estima con una regresión dispersa sobre primeras diferencias con un orden acíclico fijado (el PNUD usó sparsebn; T04, P11) | 4 | estimado (prueba de recuperación) |
| $T_{i}$ | Meta del indicador i en el PND (orientada como el indicador) | — | — | — | — | escala del indicador (0-1) | f15-dnp-planes-desarrollo-nacionales-2002-2022-indicadores (metas por plan desde 2002) | 1 | entrada |
| $q_{m}$ | Calidad del monitoreo: (control de la corrupción del WGI + 2,5)/5 | — | 0,375 | 0,437 | 0,485 | [0, 1] | wb-wgi-colombia (bajo 2000, central mediana 2010-2024, alto 2004; diferencias de 0,1 en el índice no son significativas); transformación propuesta en T04, P12 (el PNUD no publica la suya). V-Dem no se empalma: E2 arranca en 2002 y no lo necesita | 4 | entrada: dato de peldaño 1 con transformación supuesta |
| $r_{l}$ | Estado de derecho: (estado de derecho del WGI + 2,5)/5 | — | 0,264 | 0,412 | 0,437 | [0, 1] | wb-wgi-colombia (bajo 2000, central mediana 2010-2024, alto 2016); misma transformación | 4 | entrada: dato de peldaño 1 con transformación supuesta |
| $k_{h}$ | Intensidad del castigo en la asignación (factor e^{−k_h·h}) | 0 | 0 | 1 | 1 | adimensional | PPI 2021 (PPI4SD) castiga en la asignación (1; aquí como factor, porque el exponente del código no castiga con la brecha entera); PPI 3 no (0) y castiga solo en el beneficio (T04, P11) | 4 | variante de estructura |
| $\varepsilon_{FN}$ | Falso negativo: caso descubierto (θ = 1) que no se esclarece | 0 | 0 | — | 0,8 | fracción | Cota alta: falso negativo 2 de H3 (el caso entra y no se esclarece: 78,6-80,3 % de los procesos del núcleo de corrupción nunca salen de indagación, cohortes 2014-2017; fgn-procesos-v3). Es lo que mide ε_FN en M3.24, condicional a que el caso entró; es cota alta porque parte de la indagación inactiva es archivo legítimo. Los hechos que nunca entran van por q_m, no aquí | 5 | rango de sensibilidad |
| $\varepsilon_{FP}$ | Falso positivo: acusación sin desvío (por unidad de monitoreo) | 0 | 0 | — | 0,222 | fracción | Sin evidencia de la tasa de acusación sin desvío. La cifra que hay, 22,2 % de absoluciones entre las decisiones de fondo del núcleo de corrupción (fgn-procesados-v3; H3), es una tasa de falsos descubrimientos, Pr(sin desvío \| acusado): otra cantidad. El techo usa su orden de magnitud (supuesto) y el cociente de falsos descubrimientos modelado se compara con ella sin peso | 5 | supuesto (sin evidencia) |
| $\beta_{\text{med}}$ | Efecto de la detección de escándalos por los medios (M7) sobre el monitoreo | 0 | — | — | — | por unidad del índice de M7 | Sin evidencia: ningún efecto de la clase con magnitud en el catálogo (fergusson-vargas-vela-sunlight-disinfects no trae cifra) | 5 | exploración (sin cifra) |
| $\bar M$ | Media del índice de medios de M7 en la ventana de calibración | — | — | — | — | índice 0-1 | Se calcula con 2002-2015 | 1 | dato (por calcular) |
| $\overline{\operatorname{logit} d}_{0}$ | Media del logit del desvío de PPI en la corrida base (centra el puente con la cota) | — | — | — | — | logit | Se calcula en la corrida de 2002-2015, con N y T fijos | 4 | estimado |
| $\beta_{\text{IS}}$ | Efecto de ser elegible a Ingreso Solidario sobre abrir una cuenta (salto de nivel por hogar) | 0 | — | 0,14 | — | fracción (14 puntos; +50 % relativo) | ipa-ingreso-solidario-2022 (regresión discontinua, 3.563 hogares; efecto local en el umbral) | 2 | ancla (lo suma M1 al salto de adopción: propuesta de contrato) |
| $\text{hog}^{\text{IS}}$ | Hogares con pago digital de Ingreso Solidario (abril de 2021) | — | — | 3.084.987 | — | hogares | ipa-ingreso-solidario-2022 | 1 | entrada (numerador de e^nue en 2020-2021) |
| $\text{cta}_{t}$ | Adultos con cuenta financiera o billetera móvil (bajo = 2011; alto = 2024; el máximo fue 0,597 en 2021) | — | 0,304 | — | 0,571 | fracción de adultos | worldbank-findex-colombia (la adopción es de M1) | 1 | entrada (de M1) |
| $\beta_{\text{dig}}$ | Cuentas digitales → obligación de las transferencias | 0 | — | — | — | logit por unidad de fracción de adultos con cuenta | Sin evidencia de magnitud. Signo positivo por una clase vecina: la contratación electrónica mejoró la calidad de las vías en India y redujo los atrasos en Indonesia, sin efecto en precios (Lewis-Faupel y otros 2016; T10). Ningún efecto de pagos digitales sobre la ejecución o el desvío en el catálogo | 5 | exploración (sin cifra; signo +) |
| $\kappa_{\text{dron}}$ | Gasto antidrones por cada ataque adicional con dron | 0 | — | — | — | millones de USD por ataque | Sin evidencia: ningún efecto de la clase; el escudo de 2026 solo da el orden de magnitud de una respuesta (validación) | 5 | exploración (sin cifra) |
| $\Delta A^{\text{dron}}$ | Estimación del proyecto «Escudo Anti Drones» (marzo de 2026; licitación, no ejecutada) | 0 | — | 1.690 | — | millones de USD (una vez) | unmas-colombia-drones-2026 (invitación a 117 empresas de 27 países) | 1 | evento de escenario (el monto de la licitación es su ancla) |
| $c_{\text{PC}}$ | Gasto propio por dólar de ayuda de EE. UU. en programas cofinanciados (razón media contable, 2000-2005) | — | 1,72 | 1,82 | 1,82 | USD por USD | mejia-restrepo-2008-cede-2008-19-calibracion (6.900 de Colombia sobre 3.800 desembolsados por EE. UU., cita del DNP de 2006); bajo: los mismos 6.900 sobre los 4.006 apropiados que suma el GAO (gao-09-71-plan-colombia vía T07, P4; cálculo de M3). No verificado: T07 no pudo comprobar los 6.900 de Colombia | 1 | entrada (contable, no verificada) |
| $\beta_{\text{PC}}$ | Respuesta del gasto propio a un cambio de la ayuda (en un contrafactual) | 0 | −1,82 | 0 | 1,82 | USD por USD | Sin evidencia: la razón contable c_PC no dice cuánto habría gastado el país sin la ayuda; intervalo simétrico con su ancho (regla 5) | 5 | supuesto (sin evidencia) |
| $\Delta_{\text{USAID}}$ | Caída de los fondos humanitarios por el cierre de USAID (2025) | 0 | — | −0,7 | — | fracción de los fondos humanitarios (no de toda la cooperación) | Al Jazeera, 3-ene-2026, no leída (citada en apc-colombia-aod-informes, que no trae la cifra). La AOD total cayó 15,1 % en 2024 (APC) y 45 % en 2023 (Banco Mundial, ter-caida-aod-2023) | 5 | supuesto (dato de evento que usa M1) |
| $\beta_{\text{coop}}$ | Parte de la cooperación perdida que el Estado repone con presupuesto propio | 0 | — | — | — | pesos por peso | Sin evidencia: ningún efecto de la clase | 5 | exploración (sin cifra) |
| $\beta_{\text{ayuda}}$ | Efecto de la ayuda sobre la capacidad estatal y de una revelación externa sobre la ejecución de obras | 0 | — | — | — | — | Sin evidencia: los estudios de la clase más cercana ya tienen su rol (Avis, Ferraz y Finan 2018, ancla de M6; Olken 2007, patrón reservado de E2) | 5 | exploración (sin cifra) |
| $\text{luchas}^{\text{mun}}$ | Luchas contra el ejecutivo municipal, 2011-2015 (contra el nacional: 783) | — | — | 1.279 | — | luchas en cinco años (≈ 256 al año; ≈ 0,56 por 100.000 habitantes al año); un evento puede tener más de un adversario | cinep-bdls-luchas-sociales (tableros por periodo, sin año ni municipio; la base por municipio se pide al SIG del CINEP) | 1 | entrada (escala del canal) |
| $n^{\text{cons}}$ | Consultas sobre minería o petróleo con rechazo, 2013-2018 | — | — | 10 | — | de 10 consultas | registraduria-historico-consultas-populares (en Piedras la tabla marca «ganó el Sí» con las columnas corridas; el rechazo de Piedras sale de la prensa) | 1 | entrada |
| $\beta_{\text{carga}}$ | Carga de la protesta local sobre la obligación municipal | 0 | — | — | — | logit por lucha por 100.000 habitantes al año | Sin evidencia: no hay efecto medido de la clase | 5 | exploración (sin cifra) |
| $w_{\tau}$ | Calendario de la adición de reconstrucción (τ = 0, 1, 2) | — | — | 0,333 | — | fracción por año (un tercio cada año) | Supuesto (sin dato fino): tres años, como el FOREC (2,5 años) | 5 | supuesto |
| $e_{\text{fondo}}$ | Tasa anual con que el saldo de un fondo de muchos ejecutores se vuelve obra | 1 | 0,0255 | — | 0,0268 | fracción del saldo por año | e = 1 − (1 − r)^{1/4} con lo ejecutado a cuatro años por el Fondo Adaptación en el Canal del Dique (0,098) y en La Mojana (0,103) (contraloria-fondo-adaptacion-avance-obras); dos proyectos, una fuente de prensa | 1 | entrada (dos proyectos) |
| $e_{\text{único}}$ | Tasa anual con que el saldo de un ejecutor único con meta y caja se vuelve obra | 1 | 0,6 | — | 0,7 | fracción del saldo por año | e = 1 − (1 − r)^{1/2,5} con el cierre del FOREC en 2,5 años (conpes-3131-forec); que «cierre» sea 90 % a 95 % ejecutado es supuesto | 5 | supuesto anclado en un dato |
| $r^{\text{rec},4}$ | Lo ejecutado a cuatro años con un fondo de muchos ejecutores (Fondo Adaptación, a 31-mar-2015) | 1 | 0,098 | — | 0,103 | fracción de lo asignado | contraloria-fondo-adaptacion-avance-obras (La República, 21-may-2015, que reseña un informe de la Contraloría no localizado): Canal del Dique (98.000 millones de 1 billón; solo siete contratos de la fase 0) y La Mojana (61.596 de 600.000). Las viviendas entregadas (6.787 de 58.087: 0,117) son un conteo, no plata, y no entran | 1 | entrada (fija e_fondo) |
| $T^{\text{rec}}$ | Duración de la reconstrucción con ejecutor único (FOREC) | — | — | 2,5 | — | años | conpes-3131-forec | 1 | entrada (fija e_único con un supuesto de cierre) |
| $\text{rigor}_{t}$ | Rigor medio de las medidas sanitarias (bajo = 2022; alto = aislamiento de 2020) | — | 27,8 | — | 87,2 | índice 0-100 | oxcgrt-covid-politicas (cálculo de F20); lo entrega M1 | 1 | entrada (de M1) |
| $\overline{\text{Den}}$ | Incidencia normal del dengue (media de la ventana de calibración) | — | — | — | — | casos por 100.000 | Se calcula con la serie Den de M1 (ins-informe-evento-dengue-2023) | 1 | dato (por calcular) |
| $c_{\text{caso}}$ | Costo fiscal por caso de dengue por encima de lo normal | 0 | — | — | — | pesos de 2015 por caso | Sin dato (por buscar en el INS o en MinSalud): es un costo, no un efecto; el término sale de las respuestas hasta tenerlo | 5 | sin dato |
| $\beta_{\text{FOME}}$ | Adición por un fondo de emergencia sanitaria en escenario | 0 | — | — | — | billones de pesos de 2015 por año de pandemia | En modo histórico entra el monto observado del FOME (dato por cargar); en escenario no hay cifra | 5 | exploración (sin cifra) |
| $\beta_{\text{san}}$ | Efecto del rigor de las medidas sobre la obligación | 0 | — | — | — | logit por punto de rigor | Sin evidencia: ningún efecto de la clase | 5 | exploración (sin cifra) |
| $c_{\text{at}}$ | Costo planeado de atención por desplazado previsto | 0 | — | 900 | — | USD de 1999 por persona | Previsión del CONPES 3057 citada en la T-025 de 2004 (corte-t025-2004-estado-cosas-inconstitucional, id nuevo, no está en el catálogo): US$ 360 millones para 400.000 desplazados previstos (cálculo de M3). Es lo planeado, no lo gastado; el gasto efectivo no se buscó | 1 | entrada (contable) |
| $\hat D,\ D$ | Desplazados previstos para 2001-2002 (bajo) y registrados (alto): razón de 3,8 | — | 400.000 | — | 1.504.112 | personas | Corte Constitucional, T-025 de 2004 (id corte-t025-2004-estado-cosas-inconstitucional, nuevo, no está en el catálogo); UARIV e29y-pi4y (cálculo de hueco-choque-2) | 1 | entrada (fija el techo de k_prev) |
| $k_{\text{prev}}$ | Cuánto se queda corta la previsión: registrados sobre previstos | 1 | 1 | — | 3,8 | razón | Supuesto entre la previsión exacta (1) y el error de 2001-2002 (3,8: 1.504.112 registrados frente a 400.000 previstos) | 5 | supuesto (un dato) |
| $s^{\text{sub}}$ | Subregistro del desplazamiento según el municipio | — | 0,25 | — | 0,74 | fracción | cnmh-2016-tierras-y-conflictos-rurales, p. 328 (cita de la Corte, 2009, de segunda mano: la referencia exacta del auto no se verificó) | 1 | entrada (contexto: corrige el registro de M4) |
| $\kappa^{\text{dep}}$ | Parte del plan 2014-2018 financiada fuera del presupuesto central (privados, SGP, territorios, regalías y descentralizado) | — | — | 0,63 | — | fracción | ficha-plan-2014:1 (63,3 % calculado; leerla como lo que el gobierno «no controla» es del investigador, sin autor citado) | 1 | dato de contexto (contabilidad del plan; no entra en ninguna ecuación) |
| $\beta_{\text{gd}}$ | Efecto de la adopción del gobierno e identidad digital (U_gd, M1.38) en el logit de la obligación | 0 | — | — | — | logit por unidad de adopción | Sin evidencia: ningún efecto del gobierno digital en la ejecución en el catálogo. Exploración: sin cifra hasta que M0 le dé un intervalo (simétrico, M0.6). Pregunta 10 de Edwin (8-dic) | 5 | sin evidencia |
| $\beta_{\text{IA},E}$ | Efecto de la adopción de IA generativa en el Estado (U_IA, M1.38) en el logit de la obligación | 0 | — | — | — | logit por unidad de adopción | Sin evidencia: el canal principal de la IA es M2. Exploración: sin cifra (simétrico cuando tenga intervalo, M0.6). Pregunta 10 de Edwin (8-dic) | 5 | sin evidencia |
| $\sigma_e$ | Dispersión del peso aleatorio de cada entrada de conducta (A1) | 0 | 0 | — | 0,5 | adimensional | Sin evidencia: ninguna clase de enlaces tiene dispersión medida entre episodios (M0.22). Rango de sensibilidad 0 a 0,5, solo en el mapa de exploración | 5 | rango de sensibilidad |
| $\pi_e$ | Probabilidad de que el enlace se corte un año (A1) | 0 | 0 | — | 0,3 | probabilidad anual | Sin evidencia. Rango 0 a 0,3, solo en el mapa de exploración | 5 | rango de sensibilidad |
| $\varphi_e$ | Memoria anual del peso (A1) | 0 | 0 | — | 0,9 | adimensional | Sin evidencia: no se identifica con la dispersión entre episodios (M10.A1). Rango 0 a 0,9 | 5 | rango de sensibilidad |
| $\rho_c$ | Parte común del peso entre las entradas que salen del mismo motor (A1) | 0 | 0 | — | 0,5 | adimensional | Sin evidencia. Rango 0 a 0,5 | 5 | rango de sensibilidad |

## Entradas y salidas

**M3 es dueño de:** la apropiación vigente con sus adiciones y reducciones del año (por componente), los tramos del embudo, el rezago (reservas y cuentas por pagar), el gasto en caja, el acervo de obras inconclusas, el saldo y la ejecución de cada reconstrucción, la inversión efectiva y sus cotas, la capacidad administrativa propia de cada grupo, la cuota κ_Q (derivada de las cuotas del gabinete), los hallazgos y, en E2, la asignación por programa y la detección. **Lee y no escribe:** la envolvente, la rigidez, la TRM y el monto aprobado de reconstrucción (M2); las reglas, incluidas las que nacen tras una emergencia o una ola, la regularización de migrantes, el dengue, la cooperación y la adopción de cuentas (M1); las cuotas del gabinete (M8, o M5 en modo histórico); el presupuesto bajo dominio armado, el recaudo y el desplazamiento (M4); y la razón de momios del desvío (M6). La red de capacidad entre vecinos es de M4. Las propuestas de contrato que esto implica están en «Debilidades y alternativas», punto 8.

**Entradas**

| Variable | Unidad | De | Cuándo |
|---|---|---|---|
| Envolvente del gasto primario aprobado para t y componentes rígidos R_k, con el SGP y la apropiación sin deuda A^sd (M3 la reparte por ejecutor y fuente; arista nueva: no está en el diagrama) | billones de pesos de 2015 | M2 | año anterior |
| Rigidez ϱ por componente y piso legal, sobre el gasto del GNC (M3 no la recalcula: la pasa a la base de A_N) | fracción | M2 | año anterior |
| PIB nominal, deflactor y TRM (para pasar los dólares a pesos de 2015) | billones de pesos; índice; pesos por dólar | M2 | año anterior |
| Monto aprobado de reconstrucción A^rec (ρ·daño, cruce natural.fiscal) | billones de pesos de 2015 | M2 | año anterior |
| Fracción de hogares nuevos elegibles a transferencias que pagan en cuenta, e^nue | fracción de hogares | dato de los programas (historia) o palanca de M10 (escenarios); M3 es su dueño y lo reenvía a M1 | año anterior |
| Reglas del presupuesto y del reparto (tope de reservas, Ley de Garantías, fórmulas del SGP, liquidación y reparto de regalías, OCAD), reglas nuevas tras una emergencia o una ola (M1.24) y diseño del ejecutor de cada reconstrucción | registro ADICO | M1 | mismo año |
| Calendario electoral nacional y local | indicador | M1 | mismo año |
| Emergencias por municipio, para repartir la reconstrucción por grupo (p^em) | conteo | M1 | mismo año (M3 usa t−1) |
| Pandemia Q y rigor de las medidas | 0 o 1; índice 0-100 | M1 | mismo año |
| Dengue Den | casos por 100.000 | M1 | mismo año |
| Precio y producción de petróleo | USD por barril; barriles | M1 | mismo año (M3 usa t−1) |
| Ayuda de EE. UU. A_t y cooperación A^coop | millones de USD | M1 | mismo año (M3 usa t−1) |
| Revelación de desvío por un tercero (evento con fecha; el programa tocado lo fija el escenario de M10) | evento | M1 | mismo año |
| Adultos con cuenta (adopción de pagos digitales de M1) y ataques con dron | fracción; número | M1 | mismo año |
| WGI de control de la corrupción y de estado de derecho | índice −2,5 a 2,5 | M1 | mismo año |
| Población por grupo y por departamento | personas | M7 | mismo año |
| Reformas aprobadas que tocan el gasto y normas caídas en las cortes | lista | M5 | mismo año |
| Cuotas del gabinete por bancada y sector (las escribe M5; con M8 prendido, con la partición de M8 del año anterior) | fracción | M5 | mismo año |
| Luchas contra el ejecutivo municipal, por departamento y año | luchas | sin productor: M5 no baja a municipio (el término queda en exploración) | mismo año |
| Capacidad de los medios para revelar escándalos M_t | índice 0-1 | M7 | mismo año |
| Razón de momios del desvío Ω (solo en E1) | razón (neutro 1) | M6 | año anterior |
| Presupuesto territorial bajo dominio armado, por tipo (para ζ) | billones de pesos de 2015 | M4 | año anterior |
| Recaudo propio territorial | billones de pesos de 2015 | M4 | año anterior |
| Desplazamiento por grupo D^des | personas | M4 | año anterior |
| Magnitudes, rangos, peldaño y procedencia | — | M0 | fuera del paso |
| Contrato, modo (forzado, acoplado o neutro), escenario y experimento | — | M10 | fuera del paso |
| Adopción de las tecnologías de M1.38 por departamento: gobierno e identidad digital U_gd, IA generativa U_IA y pagos digitales e inmediatos (con las cuentas cta) | fracción | M1 | mismo año |
| Pesos aleatorios ω de las cuatro entradas de conducta (A1, sorteados antes de correr) | adimensional | M10 | fuera del paso |

**Salidas**

| Variable | Unidad | A | Cuándo |
|---|---|---|---|
| Inversión pública efectiva I^ef, con su cota por φ̄; M2 no la vuelve a multiplicar por la ejecución ni por la fuga | billones de pesos de 2015 | M2 | mismo año |
| Gasto ejecutado en caja E, con lo girado a reconstrucciones, y rezago Z^res y Z^cxp, para la identidad fiscal, y apropiación vigente por partida y nivel | billones de pesos de 2015 | M2, M10 | mismo año |
| Acervo de obras inconclusas W y saldo de reconstrucción B^rec, capital pagado que aún no presta servicio | billones de pesos de 2015 | M2, M10 | mismo año |
| Presencia estatal efectiva: capacidad s/100 e inversión efectiva por habitante, por grupo y por departamento | índice 0-1; pesos de 2015 por habitante | M4 | mismo año |
| Transferencias por habitante (SGP y regalías), por grupo y por departamento | pesos de 2015 por habitante | M4 | mismo año |
| Fuga armada contable, cota | billones de pesos de 2015 | M4 | mismo año |
| Fuga política contable hacia maquinarias, cota | % del PIB | M5 | año siguiente |
| Hallazgos ℋ, probabilidad de auditoría p^aud, recursos discrecionales D y fuga de base φ̄ | billones de pesos de 2015; fracción | M6, M5 (cierre) | mismo año |
| Bien público efectivo por habitante, para el intercambio fiscal de la legitimidad | pesos de 2015 por habitante | M6 | año siguiente |
| Ejecución en caja por partida e_k = (P + P^Z)/A (enganche en execSpending) y fuga φ̄ (enganche en reach), con neutro 1 y 0 | fracción | M9 | mismo año |
| Pulso g de los programas que pagan en cuenta y fracción de hogares nuevos elegibles | 0 o 1; fracción de hogares | M1 | año siguiente |
| Renta capturable local: SGP, regalías y recursos propios por grupo y por departamento | billones de pesos de 2015 | M8 | año siguiente |
| Tres partes de cada cifra (contabilidad, efecto medido y dinámica), cotas y bitácora causal | — | M10 | mismo año |

**Correspondencia con el zoom (M9).** La ejecución en caja por partida es e_k = (P_k + P^Z_k)/A_k: lo pagado del año más el rezago pagado, sobre lo apropiado, por sector del PGN (PTE, hojas C8A y C8B, y el rezago por sector; por calcular). En el agregado de la inversión, con los tramos centrales, vale 0,924 (0,693 del año y 0,231 del rezago). La obligación sobre apropiación por sector (T03, P3.a) es la ejecución dentro del año y subestima la caja de un horizonte de varios años en unos 0,15; mientras se calcula e_k, sirve de piso: `infra` ← transporte (0,51 a 0,92 en 2000-2018, ≈0,83 en 2010-2018, 0,42-0,43 en 2024-2025); `education` ← educación (0,94 a 1,00); `health` ← salud y protección social (0,93 a 0,99 en 2019-2025); `security` ← defensa y policía (0,88 a 0,99); `transfers` ← inclusión social (0,72 a 0,96); `fire` ← la media de la inversión (0,77); `enforcement` y `competition` ← 1, como hoy hace la austeridad. En `execSpending` se multiplica lo que se paga (entra al déficit del zoom); la austeridad es la decisión de recortar la apropiación y e_k es la ejecución de lo apropiado, así que al anclar el zoom se usa la apropiación vigente (después de recortes) para no contar dos veces los aplazamientos. En `reach()` la cantidad es la raíz del gasto por su peso regional sobre la referencia: (1 − φ̄) debe multiplicar fuera de la raíz para que la cota del zoom sea la misma de I^ef; si va dentro, el bien público cae √(1 − φ̄) (7 % y no 14 % con φ̄ = 0,14) y así se debe publicar. Neutro: 1 y 0. La ficha de M9 llama a χ_k «pagado sobre apropiado» y cita la obligación: debe usar e_k así definido; y la rigidez va de M2 a M3 y a M9, no al revés.

## Cómo se calibra y cómo se valida

Se calibra con 2000-2015 (nación) y 1984-2015 (territorio); la bóveda es 2016-2025, con solo indicadores o años que el PNUD no usó para PPI. M3 corre primero forzado, con entradas observadas, y se acopla solo si pasa sus pruebas. Casi nada se ajusta: los tramos son datos, θ_cap y ν se estiman con su propia muestra y se juzgan fuera de muestra, ψ queda como supuesto hasta estimarlo con efectos fijos, y lo que no tiene con qué estimarse queda como cota. Un rol por estudio: Fergusson, Harker, Molina y Yamín (2023) es ancla del ancho de δ_Q; Olken (2007) es patrón reservado de E2 (el catálogo y `FUENTES-MOTOR`, §8, lo llaman ancla de M6, pero M6 no lo usa: hay que corregir ese registro); Drazen y Eslava (2005), patrón reservado 14; el PNUD (2024) solo da la estructura de PPI, porque no publicó parámetros. Salieron de M3 para no cumplir dos roles: Avis, Ferraz y Finan (2018), que es ancla de M6 y M3 ya no aplica ni prueba; Acemoglu, García-Jimeno y Robinson (2015), ancla de la red en M4; y el acuerdo de culpabilidad de Odebrecht como parámetro y como calibración (queda solo como validación del «si»). Las series que fijan una cota y aparecen en una prueba se parten por variable, y la partición va a `datos/procedencia.json`: de fgn-procesos-v3, la etapa del proceso (ε_FN) frente al conteo de procesos (piso de lo detectado); de secop-ii-contratos-electronicos, el sobrecosto (ancla de φ̄) frente a los contratos por mes (Ley de Garantías); de dnp-sgr-proyectos-ejecucion, el avance físico y financiero (λ, sin evidencia) frente a los proyectos nuevos por año (ciclo local); agr-auditorias-hallazgos solo valida (piso de lo detectado) y no fija el piso de φ̄.

**Calibración y estimación**

| Patrón | Serie (id del catálogo) | Periodo |
|---|---|---|
| Embudo nacional en modo forzado (no ajusta nada: las tasas son datos; el rezago se parte en reservas y cuentas por pagar) | f02-pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes; f02-pte-rezago-presupuestal-pgn-2000-2025; f02-pte-perdidas-de-apropiacion-y-ajustes-electorales-pgn-2000-2025 | 2000-2015 |
| Pago de reservas y de cuentas por pagar por separado (π^res y π^cxp) | f02-pte-rezago-presupuestal-pgn-2000-2025, Cuadros 7-8 por componente (por calcular) | 2000-2015 |
| Regímenes de los tramos para el modo escenario (cadena de Markov, con el quiebre de 2018 en r^p) | f02-pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes | 2000-2015 para las pruebas; 2000-2025 para los escenarios desde 2026 |
| Embudo territorial en modo forzado: la ejecución observada entra como serie exógena (no se simulan tramos) | dnp-ejecuciones-presupuestales-territoriales-1984-1999; dnp-ejecuciones-presupuestales-territoriales-2000-2012; dnp-ciffit-fut-cuipo (FUT); f02-cgr-chip-presupuesto-gastos-historico-2008-2020 (solo 2008-2015) | 1984-2015 |
| Muestra de estimación de θ_cap: logit fraccional a nivel municipal con efectos fijos de municipio y año, s_{t−1} instrumentada (por ejemplo, con la capacidad de los vecinos) y solo con los componentes del IDF y del IDI que no incluyen ejecución; controles de ruralidad, población, dependencia de transferencias y presencia armada. Mide solo la variación dentro de cada municipio. El formato corto de 2000-2012 puede no separar compromiso y obligación: por verificar al bajar los datos | FUT y ejecuciones municipales × dnp-idf-desempeno-fiscal y dnp-idi-desempeno-integral-2006-2017 | 2000-2015 |
| Persistencia de la capacidad ψ: panel dinámico con efectos fijos por municipio o GMM | dnp-idi-desempeno-integral-2006-2017 | 2006-2015 |
| Muestra de estimación de ν: inversión municipal alrededor de las elecciones locales, con variación que no es común a todos los municipios (interacción del año electoral con la parte flexible de cada uno, elecciones atípicas y diferencia frente a la serie nacional, que no tiene ciclo local); sin efectos fijos de año para el término común y con el primer año de cada periodo como control | dnp-ejecuciones-presupuestales-territoriales-2000-2012; dnp-ciffit-fut-cuipo; f02-pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes (serie de contraste) | 2000-2015 (elecciones locales de 2003, 2007, 2011 y 2015) |
| E2: factores de PPI por indicador (α, α′, β) y red de derrames 𝒜, tras la prueba de recuperación con datos sintéticos (N y T fijos, con su sensibilidad) | f15-dnp-planes-desarrollo-nacionales-2002-2022-indicadores; ppi-metodo-y-codigo; wb-wgi-colombia | 2002-2015 |
| Choques: ningún evento ajusta un libre de M3. En modo forzado las adiciones observadas (reconstrucción, FOME, seguridad) y las regalías liquidadas entran como datos | ter-plan-colombia-1999-2008 da la razón contable c_PC; mig-t025-2004, el techo de k_prev; nat-nina-2010-2011 (Fondo Adaptación), e_fondo; nat-sismo-eje-cafetero-1999 (FOREC), e_único. Los eventos que calibraban la ventana institucional y las reglas nuevas pasan a M1 | 1999-2015 |

**Validación**

| Patrón | Serie | Periodo | Criterio |
|---|---|---|---|
| Patrón reservado 13: indicadores del PND y de los ODS con PPI calibrado en 2002-2015 | f15-dnp-sinergia-seguimiento-pnd-2022-2026; f15-dnp-planes-desarrollo-nacionales-2002-2022-indicadores (solo indicadores o años que el PNUD no usó) | 2016-2025 | Con N y T fijos: 2 de cada 3 indicadores dentro de su banda; metas cumplidas por plan ±15 puntos, solo en los planes con serie (desde 2002; los anteriores no tienen serie y no se prueban). Si falla, M3 queda como embudo contable (compuerta 2) |
| Patrón reservado 14: ciclo político del gasto municipal | Drazen y Eslava (2005), «Electoral Manipulation via Expenditure Composition: Theory and Evidence», NBER WP 11085 (no está en el catálogo; vía T06; la arquitectura cita la versión publicada de 2010, no cotejada): inversión +15 %, transferencias −30 %, gasto total ≈ +3 % en año electoral | 1987-2000 | El ν estimado en 2000-2015 da una subida de la inversión visible con signo positivo y del mismo orden (entre un tercio y el triple de 15 %); si no, ν vuelve a 0 |
| θ_cap fuera de muestra | dnp-mdm-municipal × f02-cgr-chip-presupuesto-gastos-historico-2008-2020 (obligación sobre compromiso por grupo en los mismos años; CUIPO 2023-2025 no se cruza con el MDM, que llega a 2021) | 2016-2020 | Primero, un cálculo de potencia: si con los grupos y los años que hay no se distingue θ_cap de 0, no es prueba y θ_cap queda como supuesto. Si hay potencia, gana al nulo (la media de cada grupo en 2012-2015) en error cuadrático; si no, la ejecución territorial queda como serie exógena |
| Prueba de estructura del embudo nacional | f02-pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes | 2016-2025 | Se juzga en la caja E y en la inversión efectiva, no en r^o, que en la nación solo tiene cuña: con los tramos sorteados de la cadena de regímenes de 2000-2015 y la cuña congelada en su media, la caja modelada gana a la media del periodo. Si la cuña de r^o explica más de la mitad de su variación (2024: 0,57) o tiene tendencia, la calidad de la dinámica baja un nivel y los tramos nacionales quedan como series exógenas |
| Brecha de capacidad nación − territorio (chequeo de coherencia, sin peso) | funcion-publica-furag-mipg | 2022-2025 | M3 no modela la capacidad de la nación y FURAG no separa los grupos: solo se mira que el orden de los grupos por capacidad no contradiga la brecha observada (22,9 a 28,7 puntos) |
| Caída de proyectos nuevos de regalías en el primer año de cada periodo local | dnp-sgr-proyectos-ejecucion (mzgh-shtp; T13, t.ciclo_local; proyectos nuevos por año, variable distinta del avance) | 2016, 2020 y 2024 | Signo negativo (observado: −54 %, −21 % y −49 %) |
| Respuesta del desvío al monitoreo (E2) | olken-2007-monitoring-corruption (−8 puntos de gasto no explicado al subir la auditoría de 4 % a 100 %; Indonesia, peldaño 3; patrón reservado, único rol) | — | Al subir q_m de 0,04 a 1 con r_l en su valor, φ baja pero no llega a cero (en el estudio la fuga no desaparece aunque se audite todo). Se compara el signo, no la magnitud, porque el desvío de PPI depende de N y T. Se rechaza el mecanismo de detección si φ sube o se anula |
| Piso de lo detectado | agr-auditorias-hallazgos (0,03 a 0,38 billones al año; solo este rol); fgn-procesos-v3 (conteo de procesos del núcleo de corrupción por municipio y año, cota inferior; la etapa del proceso es la que fija ε_FN) | 2018-2022; 2010-2026 | El desvío detectado modelado (M3.29) queda por encima del piso observado y por debajo de la cota de fuga |
| Acervo de obras inconclusas (coherencia, sin peso) | cgr-obras-inconclusas-diagnostico (2021 y 2024, por prensa) | 2021-2024 | Con ω/μ en su rango, el acervo modelado sube de 2021 a 2024 como el inventario (16,2 → 21,1 billones corrientes). El nivel de 2024 fija el piso de ω/μ: no es prueba |
| Ejecución de la reconstrucción por diseño del ejecutor | nat-avalancha-mocoa-2017; nat-huracan-iota-2020 (si se consigue la serie de ejecución; hoy no está en el catálogo); nat-sismo-choco-2026 (prospectiva) | 2017-2030 | Lo convertido en obra a uno y a cuatro años queda dentro de la banda del diseño elegido (e_d en su rango) en al menos dos de tres eventos; si no, el canal vuelve a exploración |
| Prueba de Δ: reforma del SGR de 2012 (Acto Legislativo 05 de 2011) | Estimación cuasiexperimental que no esté en el banco (Bonet, Pérez y Marín 2019 y Pérez 2022 solo están en resumen: falta la magnitud) | 2012-2015 | El Δ del modelo en la inversión ejecutada de municipios productores frente a no productores tiene el signo y el orden de la estimación; si cambia de signo con la forma de la cuña, no se publica como cifra |
| Ley de Garantías (regla prendida o apagada) | secop-ii-contratos-electronicos (T06, P9: ×0,20 de contratos por mes en febrero-junio y ×2,8 en enero; variable distinta del sobrecosto que ancla φ̄) | 2022 y 2026 | Efecto neto anual entre −11 % y +4 % de los contratos del semestre; el modelo anual no ve el calendario dentro del año |
| Choques que validan (eventos posteriores al corte) | tec-drones-armados-2018-2025, tec-escudo-antidrones-2026, ter-odebrecht-acuerdo-eeuu-2016-12, ter-caida-aod-2023, ter-cierre-usaid-2025, ide-su-095-2018, san-covid-19-2020-2022, eco-petroleo-ormuz-2026 y los demás de cada bloque | 2016-2030 | Por bloque, como dice «Qué haría rechazar el motor»: dirección y rezago en los canales con cifra; en los que solo tienen signo, la dirección; los canales sin cifra no se validan ni se publican |

**Qué haría rechazar el motor (o una parte):**

1. El cierre contable no cuadra (A ≠ L + P + Z^res + Z^cxp más allá del redondeo), lo ejecutado supera lo asignado o alguna apropiación sale negativa: error, se corrige antes de cualquier cifra.
2. θ_cap: si la prueba de 2016-2020 no tiene potencia, θ_cap queda como supuesto y no se publica; si la tiene y θ_cap no le gana al nulo, el mecanismo de capacidad se apaga (θ_cap = 0) y la ejecución territorial queda como serie exógena.
3. ν da el signo contrario al del patrón 14, o fuera de un tercio a tres veces su magnitud: ν vuelve a 0.
4. E2 no pasa la compuerta 2 (menos de 70 % de los factores de PPI identificados en la prueba de recuperación, o menos de 2 de cada 3 indicadores dentro de su banda en la bóveda): M3 se queda como embudo contable, sin funcionarios que deciden, y Q1 por dentro baja a calidad baja en su parte de dinámica.
5. Con el monitoreo al máximo la fuga sube o desaparece (contra Olken): se rechaza el mecanismo de detección de E2.
6. La prueba de estructura (en la caja y la inversión efectiva) muestra que la cuña de r^o explica más de la mitad de su variación o tiene tendencia: la dinámica baja un nivel y los tramos nacionales quedan exógenos.
7. En un escenario π₇₈·r^c·(1 − r^o) llega a 0,85 o más: el lazo del tope de reservas es inestable; el motor avisa y esa corrida no se publica.
8. Con ω/μ en su rango el acervo modelado de 2021-2024 no sube como el inventario: se revisa la cota (sin peso en las compuertas).
9. El Δ de la reforma del SGR cambia de signo con la forma de la cuña (aditiva o proporcional, congelada o año a año): no se publica como cifra.
10. Choques. Natural: lo convertido en obra queda fuera de la banda del diseño en dos de tres eventos con serie: e_d vuelve a exploración. Terceros: si en un evento la ayuda baja y el gasto propio modelado sube por más que el ancho de β_PC, error de signo o de unidad. Tecnología, Ideas, Sanitario y Migratorio: sus canales de comportamiento no tienen cifra, así que no se validan ni se publican; lo contable (adiciones observadas, regalías liquidadas) se reproduce por identidad.

## Modo neutro

Con la bandera «ejecución = 1» (r^c = r^o = r^p = 1 y π^res = π^cxp = 1 fijados fuera del logit: el neutro no es un punto de la ecuación logit, que no llega a 1), ω = λ = 0, e_d = 1, φ̄ = 0 y Ω = 1, σ^pol = σ^arm = 0, θ_cap = ν = 0, ψ = 1 con u^s = 0 (capacidad congelada en lo observado; con u^s ≠ 0 sería una caminata aleatoria), δ_Q = κ_Q = k_h = 0, c_arm = 0, todos los β de choque en 0 y las reglas del tope de reservas y del recorte electoral apagadas, M3 deja pasar cada peso apropiado como bien público en el mismo año. Eso reproduce: hacia el zoom, el modelo de Steven (execSpending y reach() con ejecución 1 y fuga 0: la huella de tools/regresion.js no cambia); hacia M2, la inversión observada como capital efectivo (M2 sin el canal de M3); hacia M4, M5 y M6, flujos de fuga nulos y la capacidad observada. En modo forzado histórico, M3 reproduce por identidad solo la nación en 2001-2025 (tramos, reservas y cuentas por pagar observados; el rezago de 2000 arranca de su dato y V_{−1} = V_0); en el territorio no hay apropiación, pago ni rezago con que cerrar el embudo (CUIPO no los trae y el compromiso territorial son puntos sueltos), así que la ejecución observada de 1984-2025 entra como serie exógena y no se simulan tramos. Con φ̄ = 0 y ω en su piso da la cota alta del bien público efectivo. La prueba de neutralidad: con M3 en neutro, M2 y M9 dan idéntico a sus corridas sin M3.

## Artificios de cómputo

- Embudo contable (M3.1 a M3.17): aritmética por ejecutor, fuente y año (8 × 5 × 57 celdas); microsegundos por corrida.
- Tramos en modo escenario: cadena de Markov de regímenes ajustada al PTE (con el quiebre de 2018 en el pago), en vez de valores centrales; un sorteo por corrida. Con los centrales el tope de reservas mordería todos los años.
- Logit fraccional de Papke y Wooldridge con efectos fijos de municipio y año para θ_cap, por mínimos cuadrados reponderados sobre unos 17.600 municipio-años (≈1.100 municipios × 16 años, menos donde falten datos); milisegundos.
- ν: estudio de eventos con variación que no es común a todos los municipios (interacción con la parte flexible, elecciones atípicas y contraste con la serie nacional); milisegundos.
- ψ: panel dinámico con efectos fijos por municipio o GMM; milisegundos.
- Barridos de las cotas (φ̄ × los dos σ × ω/μ × χ × e_d × errores de detección): unas 1.500 corridas del embudo; segundos. Se publica la banda, no una media.
- PPI (E2): simulación de agentes por Monte Carlo. Una corrida con 100 programas y 26 años tardó 21 ms en Python en la prueba de juguete (en JavaScript, del orden de unos pocos ms). La calibración por ajuste multiplicativo iterativo del código de PPI usa de 10 a 1.000 simulaciones por iteración y más de 100 iteraciones: de 10^4 a 10^5 corridas, unos minutos en Node con worker_threads; la prueba de recuperación con unos 20 juegos sintéticos, del orden de una hora. N y T quedan fijos y se reporta la sensibilidad del desvío a los dos.
- Red de derrames de PPI: el PNUD la estima con sparsebn (R), que no hay en JavaScript ni se puede instalar. Se porta una regresión dispersa (lasso por descenso de coordenadas) sobre primeras diferencias con un orden acíclico fijado; costo menor.
- Cribado de Morris con 20 trayectorias sobre unos 30 parámetros de M3, sin las filas que son datos o estados (tramos observados, cuentas, rigor, luchas, desplazados): unas 620 corridas del embudo (segundos); con PPI prendido, minutos.
- Chequeo de símbolos al generar esta especificación: cada símbolo de las ecuaciones tiene su fila en Estado, Parámetros o Entradas.
- M3 no usa EM, curvas de Bass ni la red de vecinos (son de M4 y M1); los choques aleatorios de escenario (Poisson de desastres, Markov de ENSO) llegan hechos desde M1.

## Debilidades y alternativas

1. La fuga no se mide y domina la banda. Con los tramos centrales, cada peso apropiado para inversión termina pagado en 0,924 (0,693 en el año y 0,231 del rezago; cálculo de prueba sobre el PTE); el bien público efectivo va de 0,79 a 0,90 por peso con ω en su piso y de 0,74 a 0,84 con ω en su techo (0,073; con la cota de 0,24 que se usaba daba 0,60 a 0,69). Con plata de cuota y δ_Q arriba, la fuga de esa plata llega a 0,31. El ancho sale de dos cotas (φ̄ y ω/μ), no de datos. Si la ola 2a trae el valor de las adiciones de SECOP II u otra auditoría censal como la de la nómina educativa de 2012 (3,5 % de la cuenta), la fuga de ese canal pasa a parámetro.
2. La capacidad mueve el calendario más que el nivel. Con un solo pago del rezago al 94 %, la caja de largo plazo por peso apropiado es r^c[π_Z + (1 − π_Z)·r^o·r^p]: va de 0,883 con r^o = 0 a 0,933 con r^o = 1, y su derivada es 0,051. Una palanca de capacidad que sube r^o de 0,82 a 0,925 (θ_cap = 2 y medio punto de ln s) adelanta unos 9 centavos por peso al año en que se apropia y sube el nivel pagado en 0,5 centavos en la nación y 0,2 en el territorio, menos que el ancho de la cota de fuga (12 centavos). Es lo que dicen los datos (T13: «la inercia es de calendario más que de pérdida»), y Q3 lo reporta así, calendario y nivel por separado. Si reservas y cuentas por pagar se pagan a ritmos distintos (la cohorte de 2023, con más reservas, pagó solo 0,636), la capacidad movería también el nivel: por eso π^res y π^cxp se calculan aparte.
3. El acervo de obras inconclusas solo se ve por prensa y con definiciones que cambian (2.039 proyectos en 2021, 1.753 en 2023, 1.795 en 2024, «más de 1.050» y «unas 1.800» en 2026). Ni ω ni μ tienen medición; se acota su cociente con el inventario de 2024 y los 77 billones «en riesgo» de 2026, que entonces no pueden ser prueba. La arquitectura pone el inventario en el patrón de calibración 12, pero su fecha cae después del corte de M3 (2015). Propuesta: sacarlo del patrón 12 y usarlo como cota.
4. El patrón 12 mezcla cosas que no se pueden calibrar. «SGR 55,6 % frente a 87 % nacional» compara definiciones distintas (T02 lo refutó como medida del SGR y como par comparable), y la «ineficiencia de 4,8 % del PIB» (BID 2018, vía prensa) contiene la fuga: calibrar con ella sería calibrar la fuga por la puerta de atrás. Propuesta: partir el patrón 12. La ejecución por grupo pasa a ser la muestra de estimación de θ_cap (se juzga fuera de muestra, no como patrón); el inventario, cota de ω/μ; y la ineficiencia del BID, chequeo de coherencia sin peso.
5. Usa 0 de los 3 libres que la arquitectura le permite: θ_cap y ν se estiman con su propia muestra (2000-2015) y se juzgan fuera de muestra; ψ queda como supuesto hasta estimarlo con efectos fijos por municipio; y lo que no tiene con qué estimarse (ω, μ, χ, π₇₈, los destinos, e_único) queda como cota o intervalo marcado. Si la compuerta 2 pide un libre en E2 (por ejemplo, un factor de PPI agrupado por sector), hay espacio.
6. Los datos territoriales son autorreporte y CUIPO no trae apropiación ni rezago: el primer tramo del embudo territorial casi no tiene dato (0,556 en 2014 por prensa; 0,876 en el SGP de propósito general de 2024), no hay pago ni rezago territorial, y la brecha de ejecución nación-territorio no se mide con bases comparables. Por eso en el territorio la ejecución observada entra como serie exógena. Lo que sí está medido es la brecha de capacidad (FURAG). Alternativa: medir la ejecución territorial por proyecto (SGR, Mapa de Inversiones), donde la unidad es comparable.
7. La obligación no es obra entregada: puede incluir anticipos (Decreto 111, art. 89). El embudo la usa como cota superior de lo entregado y agrega el desfase λ, que no tiene medición: la foto de 2026 de las regalías es un acervo (6 puntos de avance financiero sobre el físico, en promedios simples, y al revés en los terminados ponderados por valor) y convertirla en un desfase de un año exige suponer cuánto duran los proyectos. Además, ω y λ se aplican a toda la inversión, que no es toda obra: cuando exista la parte de obra por sector (PTE, hojas C8A y C8B), se aplican solo a ella.
8. Propuestas de contrato (un dueño por variable). (a) M2 es dueño de la envolvente, la rigidez por componente y el monto de reconstrucción (ρ, cruce natural.fiscal); M3 reparte por ejecutor y fuente y ejecuta; el déficit de M2 usa la caja de M3, que ya trae lo girado a la reconstrucción, y no vuelve a sumar ρ·daño. (b) La red de capacidad de Acemoglu, García-Jimeno y Robinson es de M4 (M4.16, en su unidad: agencias); M3 le entrega su capacidad propia y no la propaga, así el multiplicador de los vecinos entra una vez (la propuesta anterior era la contraria; se cambió porque la pendiente está medida en agencias, no en los índices del DNP). (c) Falta la arista M2 → M3 (presupuesto aprobado, año anterior). (d) El enganche de M9 separa lo que se paga (execSpending) de lo que se vuelve bien público (reach), con e_k = (P + P^Z)/A. (e) M1 es dueño de las reglas que nacen tras una emergencia o una ola (p_vent y p_ola, M1.24), de la regularización de migrantes, del dengue, de la cooperación y de la adopción de cuentas; M3 las lee. Para p_vent se sugiere a M1 contar solo eventos de antes de 2015 que no tengan otro rol (Viejo Caldas, Armero y Eje Cafetero: 3 de 3, intervalo exacto de 0,29 a 1) o la lista completa de emergencias mayores, Tumaco incluida (el ERN dice que no generó la reacción). (f) M1 suma el salto de adopción con β_IS cuando M3 manda el pulso g y los hogares nuevos elegibles; hoy M1 deja ese efecto sin evidencia. (g) M1 manda a M3 las revelaciones de terceros (hoy solo las manda a M5 a M8) y las emergencias por municipio (hoy solo a M4). (h) Con E2 prendido, M6 apaga M6.10 y M3 es el único dueño de la detección; en E1, M3 aplica la Ω de M6 a su cota. (i) Las cuotas del gabinete por bancada son de M8 si está prendido y de M5 en modo histórico; κ_Q es una identidad de M3. (j) M4 entrega el presupuesto bajo dominio armado, del que M3 saca ζ por grupo con pesos fijos de departamento a grupo, y arma su p^Est con s/100 y la inversión efectiva por habitante; los gastos en erradicación e interdicción que M4 pide a M3 no son de M3 (los da M1 en modo histórico y M10 en escenario). (k) M5 entrega las luchas por departamento y adversario; recibe la fuga política en % del PIB. (l) M6 recibe el bien público efectivo por habitante y la probabilidad de auditoría; M8, la renta capturable local; M7 pide a M3 la cobertura de programas con efecto medido, que M3 no produce (es una serie de transferencias). (m) Aristas que faltan en el diagrama de la página (`datos_pagina.json`, que no se tocó aquí): M2 → M3, M3 → M1, M8 → M3, M3 → M8 y la protesta de M5 → M3; la etiqueta de M1 → M3 debería nombrar todo lo que M3 lee.
9. PPI. No hay datos ni parámetros publicados para Colombia; la versión 3 castiga en el beneficio y no en la asignación (T04), así que la base es la versión 2021, con el castigo como factor, y la 3 queda como variante de estructura; con dos momentos por indicador solo se identifica una combinación de α y α′; la red del PNUD se estima con sparsebn (R); y la salida que da la arquitectura para los factores que no se recuperen («quedan fijos en el valor del PNUD») no se puede usar porque esos valores no se publicaron: el indicador queda exógeno o se agrupa por sector, marcado. X no tiene equilibrio: en una prueba de la verificación el desvío final fue 0,56 con 5 programas y 0,45 con 400 a 26 años, y 0,65 frente a 0,32 a 100 años; y el premio por avanzar, normalizado por todos los avances, vale del orden de 1/N, así que desviar casi siempre rinde. En la prueba de juguete (12 programas, 400 semillas), con r_l = 0,41 el desvío no baja de forma monótona con el monitoreo (0,469 con q_m = 0,04; 0,434 con 0,44; 0,466 con 1) y con r_l = 1 sí (de 0,456 a 0,273): la prueba de Olken no se pasa por construcción. Variante por probar: premio por avanzar sin normalizar por N.
10. Capacidad. La red entre vecinos (en agencias, corte de c. 1995) es de M4. En M3, ψ no se identifica con la pendiente agrupada y queda como supuesto (0,1 a 0,9): con ψ = 0,73 una palanca tarda unos 7 años en llegar al 90 % de su efecto, con ψ = 0,12 menos de 2. Los índices cambian de método (IDI → MDM en 2016; IDF en 2019-2020) y se empalman por rangos, y los grupos del MDM se definen en 2016 y se aplican hacia atrás. El efecto de la capacidad sobre la ejecución no tiene estudio: θ_cap se estima con datos observacionales, puede recoger confusores (ingreso, ruralidad, conflicto) y simultaneidad (el IDF y el IDI tienen componentes de ejecución, que se quitan del índice antes de estimar).
11. Cuotas. No hay medida de cuánta inversión se reparte por cuota (la «mermelada» no tiene fuente abierta) ni de su pérdida de eficiencia. El sustituto por gabinetes es ruidoso: «sin partido» pesa 52-76 % de los ministros en 2003-2010 y desde 2018. La arquitectura supone «menor eficiencia»; la regla 5 pide un intervalo simétrico (pregunta para Edwin).
12. El ciclo electoral ν puede confundirse con el de planeación (el primer año de cada periodo local caen los proyectos nuevos de regalías): se estiman juntos, y como las elecciones locales son el mismo año en todo el país, ν se identifica solo con lo que varía entre municipios. Antes de 2000 (nación) y de 1984 (territorio) no hay serie: para los planes de 1970-1999 M3 solo tiene puntos documentales (42,7 % de gastos más reservas de inversión en reservas en 1979; «49,4 centavos por peso» en los ochenta; rezago de 1,1 % del PIB en 1990; pago de 48 % en 1999) y responde con calidad baja.
13. Reconstrucción. La tasa con que el saldo se vuelve obra tiene un dato por diseño: dos proyectos del Fondo Adaptación, por prensa, y el cierre del FOREC, que exige suponer qué es «cerrar». Los dos diseños se confunden con el tipo de obra y de desastre (un sismo con 68 % del daño en vivienda en 1999; un canal, una zona inundable y vivienda en 2010-2011), así que la diferencia entre ellos es una cota, no un efecto del diseño.
14. Alternativas de diseño. (a) Quedarse en el embudo (E1) con regresiones de forma reducida para los tramos, sin agentes: más robusto, pero sin el «si» de Q1 por dentro. (b) Un modelo principal-agente de corrupción con la regla de Becker de M6 en vez de PPI: la disuasión queda más clara, pero se pierden los efectos cruzados entre indicadores. (c) Un índice externo de eficiencia de la inversión pública, como la evaluación PIMA del FMI, que no está en el catálogo (T13 lo deja pendiente).

## Preguntas para Edwin

**¿El modelo debe suponer que la plata que se reparte en cuotas para sostener la coalición rinde menos?**

- **Ejemplo:** supongamos que una cuarta parte de la inversión flexible (que pesa cerca de 0,9 % del PIB) se reparte por cuota: unos 0,2 puntos del PIB. Con la regla de «sin evidencia» (intervalo simétrico de ±1,02 en logit, el ancho del mayor efecto medido de su clase), la fuga de esa plata iría de 2,3 % a 15,0 % en vez del 6 % central: entre −0,007 y +0,018 puntos del PIB al año. Con el supuesto que trae la arquitectura («menor eficiencia») iría de 6 % a 15,0 %, y el costo de la gobernabilidad en Q6 saldría siempre positivo.
- **Opciones:** (a) intervalo simétrico (regla 5): el mecanismo existe, sin signo hasta tener evidencia; (b) supuesto de pérdida: solo el lado de arriba; (c) apagarlo hasta medirlo.
- **Recomendación: (a).** Ningún estudio mide la eficiencia de la plata de cuota. Suponer el signo es una afirmación política que, aunque se aplique a todos los gobiernos, pesa más en los de coaliciones grandes, y el único efecto medido cercano (la alineación partidista entre alcalde y gobernador sube los «estudiantes fantasma») mide otra cosa.
- **Ya resuelta (respuesta 7 de Edwin, 5-dic):** «de cero al techo» solo cuando la contabilidad o la definición fijan el signo; la plata de cuota no lo tiene, así que va con el intervalo simétrico, opción (a).

## Verificación

Tres verificadores independientes revisaron esta especificación el 5-dic-2026, cada uno con una lente (matemática, evidencia, y choques con acople). Abajo va cada hallazgo con lo que se hizo; «aplicado en parte», «con otra dirección» y «no aplicado» dicen por qué. Las cuentas de la verificación y de la corrección se rehicieron fuera del repositorio. Lo que toca a otros motores (M1, M2, M4, M5, M6, M8 y M9) y al diagrama queda aquí como propuesta de contrato: esta corrección solo cambió los dos archivos de M3.

| Hallazgo | Lente | Gravedad | Qué se hizo |
|---|---|---|---|
| Con un solo π_Z = 0,94, r^o casi no mueve la caja acumulada (derivada 0,051); δ_e no tiene solución | matemática | alta | Aplicado. El rezago se parte en reservas y cuentas por pagar con π^res y π^cxp (por calcular con el PTE; mientras tanto, iguales a π_Z). M3.6, Q3 y «Debilidades» (punto 2) dicen que la capacidad mueve el calendario y casi no el nivel, con las cifras recalculadas. δ_e se quitó: la reconstrucción va a un saldo que se vuelve obra a la tasa e_d del diseño. No se usó un π_Z^rec, que reproduce el 0,10 a cuatro años pero da por perdida la plata que el fondo aún no ejecuta |
| ν no se identifica: elecciones locales simultáneas contra efectos fijos de año; I^vis no entra a nada y puede pasar del presupuesto | matemática | alta | Aplicado. M3.11 y la muestra de estimación identifican ν con lo que varía entre municipios (parte flexible, elecciones atípicas, contraste con la serie nacional), sin efectos fijos de año para el término común; I^vis se recorta al presupuesto flexible, es recomposición (el total no cambia) y entra a V como la inversión flexible del grupo |
| Símbolos de ecuaciones sin fila (δ_e, ϑ, τ_reg, w_τ, R_max, I_base, inm, ς, ι̅, η) y ρ_den en lugar de la pendiente ϑ | matemática | alta | Aplicado. Se agregaron filas para τ_reg, w_τ, ς, ς^SGR, ι̅, η, la media de ln s, ε, 𝒜, T_i, M̄, Den̄ y los nuevos parámetros de choque; δ_e, ϑ, R_max, I_base, inm y ρ_den salieron con sus ecuaciones (el dengue y la regularización son de M1). Las entradas (TRM, A^rec, p^em, Q, Den, A^coop) están en la tabla de entradas, y el generador revisa que cada símbolo tenga fila |
| Destinos de la fuga: σ^pol y σ^arm en [0, 1] cada uno dejan 21 % de combinaciones con parte privada negativa | matemática | media | Aplicado. M3.17 se reescribió: s^arm = σ^arm·ζ y la política es σ^pol·(1 − s^arm), así las tres partes quedan entre 0 y 1 en todo el cuadrado |
| Techo de ω (0,24) es un acervo leído como flujo: acervo de equilibrio de 578 billones; el criterio 6 no discrimina; μ lineal | matemática | media | Aplicado. Se acota ω/μ entre 0,080 y 0,291 (acervo de equilibrio entre 21,1 y 77 billones); ω va de 0,004 a 0,073 y el 0,24 queda como dato de cohorte. μ declara su divisor lineal (0,111; exponencial 0,136). El criterio del acervo pasó a coherencia sin peso con la subida de 2021 a 2024 |
| λ = 0,092 mide un acervo (brecha de avance) y se usa como flujo de un año; falta el alto; falta V_{−1} | matemática | media | Aplicado. λ pasa a sin evidencia, de 0 a 0,37 (0,092·n con proyectos de uno a cuatro años), con la nota de la foto de 2026; V_{−1} = V_0 se declara en M3.14 |
| Tope de reservas: con los tramos centrales muerde todos los años; el lazo puede ser inestable; C − O no es la serie legal; no hay piso | matemática | media | Aplicado. M3.9 usa la serie de reservas del PTE en modo forzado y tramos de una cadena de regímenes en escenario; el recorte no pasa de la apropiación; se escribió la condición de estabilidad (π₇₈·r^c·(1 − r^o) < 0,85) y el aviso, también como criterio de rechazo |
| r^{o,⋆} no se usa y puede pasar de 1; neutro r = 1 fuera del logit; cuña indefinida con r = 1; media de ln s sin definir | matemática | media | Aplicado. La cadena usa r^{o,⋆} recortado a 1 − ε; las tasas se recortan a [0,001; 0,999] antes del logit; el neutro es una bandera «ejecución = 1»; la media de ln s es la de 2000-2015, fija |
| SGP contado dos veces; A^flex sin piso; ρ en otra base; A^sd sin definir | matemática | media | Aplicado. M3.4 y M3.12 definen el conjunto de inversión por ejecutor (el SGP solo en el territorio y solo su libre inversión); A^flex tiene piso 0; M3 no recalcula la rigidez y avisa de la base del GNC; A^sd se define en M3.10 |
| E2 reparte lo apropiado aunque dice repartir lo pagado; falta Συ = 1; P y C con dos sentidos | matemática | media | Aplicado. M3.21 reparte la caja asignable E^flex; Συ = 1; en E2 los símbolos pasan a P^asig, C^contr, I^ind y S^der |
| Castigo br^{1+k_h·h} no actúa con br = 1; división por T − I_0 sin proteger; sin regla si todos los br son 0 | matemática | media | Aplicado. El castigo es el factor e^{−k_h·h}; indicadores orientados con T_i > I_0; si todos los pesos son 0 se reparte como el año anterior |
| h = 0/0 cuando el programa nunca fue descubierto | matemática | media | Aplicado. M3.27 define h = 0 si HC = 0 o si el máximo no es positivo |
| γ_i mezcla unidades y pasa de 1 cuando sube el presupuesto | matemática | media | Aplicado. M3.26 mide la plata del programa en unidades del programa medio y la de todos como fracción, recorta en 1 y la probabilidad se llama γ^av |
| Aprendizaje sin regla de empate ni equilibrio; el desvío final depende de N y T; el premio por avanzar vale 1/N | matemática | media | Aplicado. M3.23 lleva la regla del código (signo 0 conserva el anterior); N y T se fijan en la prueba de recuperación con su sensibilidad; Olken se compara por signo; el 1/N queda como límite y variante por probar |
| La detección depende de P_i/máx P: un programa rígido grande la anula; q_m sin cota; M̄ sin definir | matemática | media | Aplicado. El máximo se toma dentro de la clase (flexibles o rígidos); q_m se recorta a [0, 1]; M̄ es la media de la ventana de calibración |
| ε_FN y ε_FP salen de proporciones condicionales al revés | matemática | media | Aplicado en parte. ε_FP: correcto, la tasa de absoluciones es de falsos descubrimientos; pasa a supuesto sin evidencia con techo de ese orden y se compara sin peso. ε_FN: en M3.24 está condicionada a que el caso entró (θ = 1), que es justo lo que mide el falso negativo 2 de H3, así que el 0,8 se conserva como cota alta con la aclaración. Se quitaron los centrales de punto medio |
| δ_Q da multiplicadores distintos en E1 y E2; φ^Q pasa la cota; φ_i explota; falta la ecuación de dos fugas; d̄_0 de una caminata | matemática | media | Aplicado. δ_Q corre el logit del desvío en E2 y el de la fuga en E1; el puente M3.28 va en logit (φ entre 0 y 1, sin dividir por d̄_0); M3.15 compone la fuga con la parte s^Q y la cota alta publicada es la mayor de φ̄ y φ^Q (hasta 0,31) |
| ψ no se identifica con la pendiente agrupada; s⁰ en escenario; ln 0; tiempo de ajuste; unicidad de la red | matemática | media | Aplicado. ψ pasa a supuesto (0,1 a 0,9) hasta estimarlo con efectos fijos; s⁰ es el último observado salvo la palanca; s se recorta a [1, 100]; los tiempos de ajuste van en «Debilidades». La red y su condición de unicidad pasan a M4 |
| θ_cap: los efectos de grupo lo absorben; simultaneidad con el índice; rango ±2 mal derivado; validación sin potencia | matemática | media | Aplicado. Estimación municipal con efectos fijos de municipio y año, capacidad instrumentada y sin los componentes de ejecución del índice; ±2 queda como rango de estimación con su origen corregido; la prueba exige antes un cálculo de potencia y usa años con capacidad y ejecución a la vez |
| El modo forzado territorial no es «por identidad»: faltan apropiación, pago, rezago y condiciones iniciales | matemática | media | Aplicado. Por identidad solo la nación en 2001-2025; en el territorio la ejecución observada es serie exógena; se agregó la fila de pago y rezago territoriales sin dato |
| La prueba de estructura del embudo nacional no puede fallar: r^o nacional solo tiene cuña | matemática | media | Aplicado. La prueba se hace sobre la caja y la inversión efectiva, con tramos de la cadena de regímenes; si la cuña domina, los tramos nacionales quedan exógenos |
| Tecnología: Δcta como flujo sin techo y local; el indicador antidrones dispara 1.690 millones cada año; sin conversión de moneda | matemática | media | Aplicado. El salto de cuentas es de nivel, con (1 − cta) y solo hogares nuevos, y lo suma M1; la respuesta antidrones escala con el aumento de ataques (κ_dron, sin cifra) y el escudo es un evento único; los dólares se convierten con la TRM y el deflactor |
| Migratorio: G con dos puntos que también validan; la razón 3,8 no entra; restitución sin ecuación; rangos que son estados en Morris | matemática | media | Aplicado. La regularización pasa a M1 con la propuesta de un rol por dato; la razón 3,8 entra como techo de k_prev en la previsión; la restitución pasa a M4; Morris excluye las filas que son datos o estados |
| Nueve parámetros «sin cifra» no se pueden simular y quedan en 0 sin decirlo | matemática | media | Aplicado en parte. Se explicita que un canal sin cifra se excluye de las respuestas con nota y solo corre en exploración con el intervalo de prueba que fije M10 (no se pone en 0 en silencio); donde hay referencia de clase se usa (β_PC con el ancho de c_PC; signo de β_dig). No se inventaron anchos donde ningún estudio mide la clase: `CHOQUES-MOTOR`, 5.1, manda «sin cifra» en ese caso |
| Natural y económico externo: w_τ suma cuatro pesos; p_ven = 1 determinista; regalías lineales sin TRM; ς sin suma | matemática | baja | Aplicado. w_τ va de 0 a 2; p_ven pasó a M1 con la sugerencia de recalcularlo; las regalías llevan TRM, deflactor y tasa efectiva de los datos; ς suma 1 y ς^SGR, a lo sumo 1 |
| Unidades de β_dig, β_carga, c_PC y Δ_USAID | matemática | baja | Aplicado. β_dig por unidad de fracción; luchas por 100.000 habitantes y por año; c_PC como razón contable y β_PC como respuesta marginal; Δ_USAID solo sobre los fondos humanitarios; conversión de moneda explícita |
| Neutro de ψ, raíz de reach(), doble recorte con la austeridad y doble canal de ejecución hacia M2 | matemática | baja | Aplicado. Neutro con ψ = 1 y u^s = 0; la correspondencia con el zoom dice dónde va (1 − φ̄) en reach() y separa austeridad de ejecución; la salida a M2 aclara que I^ef no se vuelve a multiplicar |
| Colisiones de símbolos y unidad de κ^plan | matemática | baja | Aplicado. Renombres en E2 (P^asig, C^contr, I^ind, S^der, γ^av), D^des, L^mun; κ^plan deflacta el PPI y puede pasar de 1 |
| ω: el techo 0,24 es una cohorte de regalías en ejecución 7 a 14 años después, no un flujo; «más de diez años» | evidencia | alta | Aplicado. Igual que en la lente matemática: ω/μ con el inventario y los 77 billones; «7 a 14 años» en el texto |
| Avis, Ferraz y Finan con dos roles (ancla de M6, patrón reservado de M3); Olken con rol distinto en el catálogo | evidencia | alta | Aplicado. Avis, Ferraz y Finan salió de la validación de M3; Olken queda como patrón reservado de E2 (único uso en el sistema) y se pide corregir el catálogo y `FUENTES-MOTOR`, §8; con E2 prendido M6 apaga M6.10 |
| Eventos con doble rol: Niña 2010-2011, COVID y Popayán 1983; el 5 de 5 de p_ven sale por construcción | evidencia | alta | Aplicado. p_ven sale de M3 (dueño M1) con la sugerencia de recalcularlo con eventos de antes de 2015 sin otro rol (3 de 3, de 0,29 a 1) o con la lista completa; Popayán y Tumaco ya no calibran nada en M3; la COVID valida aquí solo la entrega. La Niña queda en M3 solo como ancla de e_fondo (Fondo Adaptación); sus otros usos (M1, M2) tienen otras fuentes y otros canales, que la regla 6 permite |
| Acemoglu, García-Jimeno y Robinson como serie de calibración (mapa agencias-índice), segundo rol | evidencia | media | Aplicado. La fila salió: la red y su pendiente pasan a M4, en su unidad (agencias) |
| Odebrecht: el mismo acuerdo fija m_rev, calibra y valida | evidencia | media | Aplicado. m_rev salió de los parámetros (queda como contexto en la nota), los pagos de 2009-2014 salieron de la calibración y el acuerdo de 2016 queda solo como validación del «si» |
| Series que fijan una cota y validan (fgn-procesos-v3, agr-auditorias-hallazgos, secop-ii, dnp-sgr-proyectos-ejecucion) | evidencia | media | Aplicado. Partición por variable declarada para registrar en `datos/procedencia.json`; la AGR solo valida (la fuente de φ̄ dice que no fija su piso); el techo de ω ya no sale de dnp-sgr |
| c_arm usa el ancla ζ de M4 (Ricciulli) y cuenta dos veces el efecto armado | evidencia | media | Aplicado en parte. Se declara que el ancho viene del ancla de M4, que el canal es otro (ejecución, no recaudo) y que sin signo no cuenta dos veces nada; se anota el intervalo de confianza (−0,205). No se amplió a ±0,205 porque la regla 5 pide el ancho del efecto medido, no de su intervalo |
| γ: dos dueños con φ de M4, unidad en agencias aplicada a índices DNP, cita de columna y página distinta | evidencia | media | Aplicado con otra dirección. La propuesta era dejar el dueño en M3; se dejó en M4 (como propone la lente de acople), porque la pendiente está medida en agencias y M4.16 ya la usa en esa unidad. La cita y el peldaño van con el parámetro a M4 |
| ψ: con s⁰ propio, la persistencia correcta sería la de dentro del grupo (0,47) | evidencia | media | Aplicado en parte. Se define s⁰ (nivel propio de cada municipio) y ψ pasa a supuesto. No se usa 0,47: en T02 es la pendiente a cuatro años (2016-2020), no anual |
| δ_Q: el ancho debe ser el mayor efecto (1,59), no el central (1,40); la unidad no es un logit | evidencia | media | Aplicado. Ancho ±1,02 = ln(2,49/0,9); se aclara que es el log de una razón de proporciones (1,03 en logit); el ejemplo de la pregunta se rehízo (2,3 % a 15,0 %; −0,007 a +0,018 puntos del PIB) |
| Δ_USAID: la fuente no trae la cifra; es humanitaria y se aplicaba a toda la cooperación; peldaño equivocado | evidencia | media | Aplicado. Fuente real (prensa no leída), peldaño 5, solo fondos humanitarios; la ecuación ya no fija el año y M3 lee la cooperación de M1 |
| c_PC: numerador no verificado, denominadores distintos, intervalo de un solo lado, llamado efecto medido | evidencia | media | Aplicado. Marcado «no verificado», queda como contabilidad y su respuesta en contrafactuales (β_PC) es un intervalo simétrico; salió de la lista de efectos medidos |
| Restitución: 0,0664 son sentencias por solicitud, no solicitudes resueltas (0,106) | evidencia | media | Aplicado. La restitución pasa a M4; la nota da las dos cifras con su nombre correcto |
| ε_FN y ε_FP: 0,8 sería piso y no techo; 22,2 % no es tasa de falso positivo; centrales de punto medio | evidencia | media | Aplicado en parte. ε_FP y los centrales, como en la lente matemática. Se mantuvo 0,8 como cota alta: en M3.24 ε_FN es condicional a que el caso entró; los hechos que nunca entran (falso negativo 1) van por q_m, no por ε_FN |
| λ: 0,092 no está en ninguna ficha, es un acervo de una foto con promedio simple, y ponderado por valor cambia de signo | evidencia | media | Aplicado. λ sin evidencia, de 0 a 0,37, peldaño 5, con las dos lecturas y la conversión declarada como supuesto |
| μ: divisor no declarado; autoinforme sin fecha; «la mitad y el doble» sin evidencia; el piso de ω no sale del inventario | evidencia | media | Aplicado. μ sin evidencia, de 0,05 a 0,25, con el divisor y sus variantes; el texto ya no dice que el piso de ω salga solo del inventario |
| θ_cap: el 1,12 compara tipos de entidad; la validación no tiene años comunes de capacidad y ejecución | evidencia | media | Aplicado. θ_cap pasa a peldaño 5 hasta estimarlo, con el 1,12 descrito; la prueba usa MDM y CHIP de 2016-2020 y el CHIP de calibración se limita a 2008-2015 |
| Choques sin fila de parámetro (δ_e, w_τ, ϑ, τ_reg, R_max, I_base) | evidencia | media | Aplicado (ver la fila de símbolos de la lente matemática). w_τ va de 0 a 2 y τ_reg es la tasa de la regla de M1 |
| ε_reg sin intervalo y sin uso en la ecuación | evidencia | media | Aplicado. ε_reg salió: con la regla de liquidación la elasticidad agregada es 1; la nota aclara que Dube y Vargas (Tabla VI) no podría fijarla porque el estudio ya es el patrón 18 de M4 (Tablas II y IV) |
| ΔA^dron: estimación de licitación sumada cada año, en dólares | evidencia | media | Aplicado. Evento único de escenario y validación del orden de magnitud, con conversión de moneda |
| luchas^mun: el dato es un total nacional quinquenal por adversario y no alimenta la ecuación | evidencia | media | Aplicado. La fila se renombró y da la escala anual por habitante; la ecuación pide a M5 las luchas por departamento y año (propuesta de contrato) y el canal sigue sin cifra |
| Duplicados de dueño: ρ_rec con ρ_R de M2 y p_ven con p_vent de M1 | evidencia | media | Aplicado. ρ pasa a M2 (M3 ejecuta lo que M2 aprueba) y p_ven a M1 |
| «Embudo más débil que el nacional» se apoya en el par 55,6 % frente a 87 %, refutado en T02 | evidencia | media | Aplicado. La frase se quitó; η_sgr no lleva signo supuesto |
| Iniciales de E2: «Sinergia en 2000», pero la fuente empieza en 2002; «planes desde 1990» sin serie | evidencia | media | Aplicado. E2 arranca y calibra desde 2002; el criterio de metas por plan solo cubre planes con serie |
| ν: rango «por regla» sin derivación; cita de 2005 frente a 2010 | evidencia | baja | Aplicado. Se declara como supuesto (algo más del triple de 15 %) y se anota que la arquitectura cita la versión de 2010, no cotejada |
| q_m y r_l: rol y peldaño, redondeos, escala de V-Dem | evidencia | baja | Aplicado. 0,375 / 0,437 / 0,485 y alto de r_l 0,437, recalculados con `datos/wdi_wgi.json`; rol de dato con transformación supuesta; V-Dem sale (E2 arranca en 2002) |
| r_rec4: tres proyectos distintos y uno es un conteo de viviendas | evidencia | baja | Aplicado. r_rec4 usa solo los dos proyectos en plata (0,098 y 0,103) y la vivienda queda fuera; el central se quitó |
| κ_dep mal rotulado; κ_Q con peldaño 1 y sin dato | evidencia | baja | Aplicado. κ_dep, «financiada fuera del presupuesto central», como contexto sin ecuación; κ_Q pasa a peldaño 5, derivada |
| B_cap: T02 no reproducía 28,7; FURAG no separa los grupos G1-G5 | evidencia | baja | Aplicado. B_cap es dato de contexto y su prueba pasó a coherencia sin peso, con la aclaración de T02 |
| Clasificación de «Cómo se publica cada cifra»: ρ_rec y c_PC son contables | evidencia | baja | Aplicado. c_PC pasa a contabilidad y ρ_rec ya no es de M3; en efecto medido queda β_IS |
| Detalles: tope «aproximado», G(11), alto de cta, subregistro de segunda mano, Piedras, 0,325, decretos de 2022 y 2026, alcance del 87,3 %, municipio-años, γ doble, FEPC | evidencia | baja | Aplicado: cada uno en su fila o nota (el 0,325 y la adición de 2011 se anotan para M2, que ahora es dueño de ρ) |
| La capacidad tiene dos dueños y la red se aplica dos veces (M3.18 y M4.16) | choques y acople | alta | Aplicado. M3.18 ya no propaga por vecinos (γ salió de M3); M4.16 es dueño de la red y recibe la capacidad propia de M3 |
| Ad^seg_N se define dos veces con «=» | choques y acople | alta | Aplicado. Ad^seg = Ad^PC + Ad^dron y M3.2 suma las adiciones por componente (rec, seg, sal, des) |
| Pulso antidrones: 1.690 millones repetidos cada año, sin escala y sin conversión | choques y acople | alta | Aplicado. κ_dron·(aumento de ataques)⁺, sin cifra; el escudo es un evento con calendario y sirve de validación del orden de magnitud |
| Recorte de cooperación con el año 2025 dentro de la ecuación, sin efecto en nada y con fuente que no trae la cifra | choques y acople | alta | Aplicado. M3 lee A^coop de M1 sin año fijo; el canal es lo que el Estado repone (β_coop, sin cifra); fuente corregida; 2023 y 2025 quedan como validación |
| Regularización con dos escritores y G sin forma | choques y acople | media | Aplicado. Es de M1 (su tabla ya la entrega); M3 la quitó y deja la propuesta de forma y de roles para M1 |
| p_ven, π_R y «fondo nuevo ≈ 1» duplican M1.24; la COVID fija y valida | choques y acople | media | Aplicado. Salieron de M3; M3 aplica la regla que registra M1; la COVID valida aquí solo la entrega |
| ρ_rec es el ρ_R de M2; w_τ y δ_e sin fila; la suma va de 0 a 3; el daño llega en % del PIB | choques y acople | media | Aplicado. M2 aprueba el monto; M3 lo reparte en tres años (τ = 0 a 2) y lo ejecuta con e_d; el monto llega en billones de 2015 |
| Nadie entrega el daño por grupo en billones | choques y acople | media | Aplicado. El monto llega de M2 y se reparte por grupo con la parte de cada uno en las emergencias por municipio de M1 (propuesta: que M1 las mande también a M3) |
| Dengue recalculado en M3 aunque M1 entrega Den; respuesta simétrica; ΔA^sal sin destino | choques y acople | media | Aplicado. M3 lee Den; la carga es solo lo que pasa de lo normal; entra como Ad^sal |
| El canal sanitario no mueve nada con la pandemia; rigor sin uso | choques y acople | media | Aplicado. Se agregaron β_FOME·Q (el FOME observado en modo histórico) y β_san·rigor, ambos sin cifra |
| Regalías: τ_reg sin fila y ε_reg sin uso; unidades; producción de M1; régimen antes de 2012; η_sgr; κ^dep sin uso | choques y acople | media | Aplicado. Fila de τ_reg (tasa efectiva de la regla de M1, también antes de 2012), conversión de moneda, precio y producción de M1, η en la tabla, ε_reg fuera y κ^dep como contexto. Se usa el precio nacional y no el precio por exposición de M1: la liquidación agregada es nacional |
| Embudo de restitución sin ecuación; D̂ sin fuente | choques y acople | media | Aplicado. La restitución pasa a M4 como patrón; D̂ = registro del año anterior / k_prev |
| Validación migratoria circular: PEP y ETPV son entrada y criterio a la vez | choques y acople | media | Aplicado. Salen de M3 con la regularización y se propone a M1 un rol por dato |
| c_at «sin dato (no se buscó)» aunque la matriz trae la previsión del CONPES 3057 | choques y acople | media | Aplicado. c_at = 900 USD de 1999 por desplazado previsto (360 millones / 400.000), contable, marcado como lo planeado y no lo gastado |
| Montos en dólares sin tipo de cambio | choques y acople | media | Aplicado. Entrada de TRM y deflactor de M2 y conversión escrita en cada ecuación |
| c_PC no verificado y usado como efecto; rezago t−1 | choques y acople | media | Aplicado. Igual que en la lente de evidencia; el rezago se justifica con el de la matriz (año fiscal de EE. UU.) |
| Revelación de terceros: solo existe en E2, M1 no la manda a M3, solidez alta mal puesta, frase sobre efectos medidos | choques y acople | media | Aplicado. «Solo E2», programa tocado fijado por M10, propuesta de que M1 la mande a M3, solidez partida y la frase corregida |
| Certificación, extradición y gasto militar sin término | choques y acople | media | Aplicado. M3 no lee la certificación (actúa por la ayuda de M1); la extradición va a M4 y M6 y sus eventos salieron de M3; el gasto militar es chequeo de coherencia sin peso |
| Tecnología: la interfaz con M1 no coincide; dos escritores de cta; hogares elegibles sin fuente; r^tr indefinido; β_dig sin signo | choques y acople | media | Aplicado. Pulso g (0 o 1) más la fracción de hogares nuevos, de M2; M1 suma el salto; r^tr es el tramo de obligación de las transferencias; β_dig con signo + |
| Validación de tecnología: CONPES de IA sin mecanismo; escudo validado una vez | choques y acople | media | Aplicado. tec-conpes-ia-2025 salió; el escudo valida el orden de magnitud |
| Ideas: efectos sin cifra, sin proveedor, cifras quinquenales, rezago sin valor, eventos que no tocan M3 | choques y acople | media | Aplicado. Regla nueva en M1 (p_ola), luchas anuales por departamento pedidas a M5, unidad por 100.000 habitantes, eventos de validación reducidos a la SU-095 y los paros movidos a M2 |
| κ_Q con tres definiciones y sin dato; υ sin fila; M3 no entrega renta capturable a M8 | choques y acople | media | Aplicado. κ_Q es identidad de M3 con las cuotas de M8 (o M5), peldaño 5; fila de υ; salida de renta capturable a M8 |
| M3 lee un costo moral m que M6 no entrega (entrega Ω); detección modelada dos veces | choques y acople | media | Aplicado. M3 lee Ω (neutro 1) y la aplica a la cota en E1; con E2 prendido M6.10 se apaga y M3.25 no lleva término de M6 |
| Salidas a M4 que no coinciden (Γ^er, transferencias, p^Est, ζ, mapa departamento-grupo) | choques y acople | media | Aplicado. Nuevas salidas de transferencias por habitante y presencia por departamento; s/100 en escala 0-1; ζ desde el presupuesto bajo dominio de M4 con pesos fijos; Γ^er y Γ^in no son de M3 (propuesta de contrato) |
| Salidas a M6, M5, M7 y M8 con unidades distintas | choques y acople | media | Aplicado. Fuga política en % del PIB, bien público por habitante, probabilidad de auditoría y renta capturable; la cobertura de programas que pide M7 no la produce M3 (se dice) |
| e_k del zoom definido como obligación/apropiación, inconsistente con la caja | choques y acople | media | Aplicado. e_k = (P + P^Z)/A, por calcular por sector; la obligación por sector queda como piso; se anotan el sentido de la rigidez y el rótulo de M9 |
| M2 → M3: quién reparte, recálculo de la rigidez, arista ausente | choques y acople | media | Aplicado. M2 entrega envolvente y rigidez; M3 reparte por ejecutor y fuente y no recalcula ρ; la producción de petróleo pasó a M1 |
| Aristas que faltan en `datos_pagina.json` | choques y acople | media | Aplicado en parte. Se listan en «Debilidades» (punto 8m) para quien mantiene el diagrama; `datos_pagina.json` no se tocó porque esta corrección se limita a los dos archivos de M3 |
| Validación de natural: Niña 2010-2011 antes del corte; 14,4 billones no es adición; criterios de choques sin umbral | choques y acople | media | Aplicado en parte. ρ y su validación pasan a M2, con la corrección de la cifra anotada (5,7 de adición en 2011; 14,4 es financiación de emergencia y adaptación). Que la Niña quede antes del corte no aplica a ρ: su cruce, natural.fiscal, corta en 2005. Se escribieron criterios de rechazo por bloque |
| «Año anterior» frente a «mismo año» en las entradas de M1 | choques y acople | baja | Aplicado. «Mismo año (M3 usa t−1)» |
| Parámetros de la matriz que M3 no recoge | choques y acople | baja | Aplicado. Cada nota de bloque dice qué parámetros de la matriz no usa M3 y por qué; los hogares con pago digital de Ingreso Solidario entraron como fila |
| Cuentas y fuentes: alto de cta, Piedras, luchas quinquenales, Lewis-Faupel, símbolo I_t | choques y acople | baja | Aplicado. Máximo de 2021 anotado, nota de Piedras, luchas por año, Lewis-Faupel con calidad y atrasos, intensidad de la protesta como L^mun |
| Ideas anticorrupción y de otros movimientos sin término | choques y acople | baja | No aplicado: la matriz no tiene el cruce ideas × Estado para la consulta anticorrupción y agregar un término sin cruce ni evidencia sería inventarlo; queda como pendiente en la nota del bloque |

## Integración (5-dic-2026)

Cambios de contrato que hizo la integración de los motores (detalle en `docs/ECUACIONES-MOTORES.md` y `datos/ecuaciones_motores.json`):

- e^nue es de M3, no de M2.
- La población se lee de M7.
- Las cuotas se leen de M5.
- Las luchas contra el ejecutivo municipal no tienen productor.
- La caja va con la apropiación vigente y la lee M10.
- Los hallazgos van con los recursos discrecionales y la fuga de base; los lee también M5.
- El previo de ν ya no se justifica con el patrón reservado 14.

## Cambios del 8-dic

M3 no tuvo agente propio el 8-dic; estos cambios los hizo la revisión del 9-dic con las mismas reglas.

- **A1 en las entradas de conducta (M3.30, nueva).** La capacidad de los medios de M7, el desvío Ω y la memoria de revelaciones de M6 y el dominio por grupo de M4 llegan con el peso aleatorio de M10.A1; el resto de las entradas es contable o dato y pasa con σ = 0 (aristas 13, 43 y 54 de `datos/acople_aleatorio.json`). Neutro: σ_e = π_e = 0.
- **Tecnologías de M1.38 (pregunta 10 de Edwin, con la IA como eje).** El gobierno e identidad digital (β_gd) y la IA generativa en el Estado (β_IA,E) entran al logit del tramo de obligación de todos los ejecutores, con la adopción por departamento que entrega M1 frente a 2024. Los dos en exploración, sin cifra: no hay efecto medido en el catálogo. Las cuentas digitales (cta) siguen siendo de M1, ahora dentro de los pagos digitales e inmediatos de M1.38.
- **Copia fractal (F1 a F3).** No aplica: M3 no tiene ecuaciones de imitación entre ejecutores. La difusión de la contratación electrónica entre municipios podría serlo, pero no hay serie para estimarla; queda anotada como pregunta abierta para la etapa E2.
- **Conteos.** De 29 a 30 ecuaciones y de 75 a 81 parámetros (β_gd, β_IA,E y los cuatro de A1). Ninguno es libre.

**Para la integración.** `m1.tec_adopcion` ya lista a M3 como lector del mismo año en el contrato; `m10.pesos` llega fuera del paso. Sin flechas nuevas.
