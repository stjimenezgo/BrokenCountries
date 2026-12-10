# M7 · Tendencias y creencias

> 5-dic-2026 · Rama `contrafactuales-pnd`. Especificación del motor M7 de `docs/ARQUITECTURA-MOTOR.md` (secciones 2.3 y 2.7), con la capa de creencias que pidió Edwin el 5-dic y la reacción a choques de `docs/CHOQUES-MOTOR.md`. No cambia código ni toca `src/`. Datos de esta especificación: `datos/motores/M7.json`. Corregida el mismo día con los hallazgos de tres verificaciones (matemática, evidencia, y choques y acople): la sección «Verificación», al final, dice qué se hizo con cada uno. Las cifras marcadas «cálculo propio» salen de guiones de prueba en la carpeta de trabajo, fuera del repositorio (`calc_m7.py` y los de la verificación); cada una dice sus supuestos. En la matriz de choques los motores tienen nombre de módulo: medios y religión son M7; opinión es M6 y M7; sociedad civil es M5 y M7. Actualizada el 8-dic-2026 con las decisiones de Edwin (D12 y las preguntas 9, 12 y 13) y con los mecanismos fractales y el peso aleatorio de los enlaces: ver «Cambios del 8-dic», al final.

## Qué resuelve

M7 lleva lo que en la sociedad cambia despacio (población y ciudad, escuela, religión, internet y medios, migración) y las creencias que no son la confianza (apoyo a la democracia, tolerancia declarada a saltarse la ley, percepción de corrupción, polarización, rechazo a los migrantes y apoyo a cada agenda), por departamento y cohorte, con su reacción a la tecnología, a los terceros y a las ideas nuevas; la confianza la lleva M6 con la misma forma de ecuación. Responde **Q8a** (las tendencias que mueven los recursos de cada actor) y aporta a **Q2a** y **Q2b** (tecnología, terceros y movimientos), a **Q6** y **Q7** (creencias y polarización) y a **Q5** (tolerancia e ideas que usa M6). Dice **si** y **cuándo** cambia una creencia; **cuánto**, solo donde hay estudio, casi siempre de otro país (peldaño 3) o como intervalo marcado (peldaño 5). No tiene parámetros libres en el sentido de la arquitectura (sección 4.5: nada se ajusta para reproducir un patrón), pero los del nivel de las creencias, los desvíos, los efectos de casa y la varianza de la cuña se estiman con pocas olas, se identifican mal y se cuentan como parámetros efectivos (regla 7 de 4.5). Hoy ninguna creencia de M7 tiene lector en las ecuaciones de otro motor, salvo la adopción de ideas (M6.17 y M8): su reacción a los choques se reporta (pregunta 3).

**Estatus de la capa de creencias (decisión D12, 8-dic).** Edwin aceptó la capa de creencias como **experimental**, con su prueba de rechazo: si V7 tiene potencia de 0,8 o más y las creencias no le ganan a la persistencia en dos intentos, bajan a series exógenas con escenarios; si V7 no concluye, quedan en el peldaño 5. La dinámica de opinión (M7.23 y M7.24) va **sin cifras**, y los términos de choque cuya clase no tiene ningún efecto medido (pregunta 5 de este documento, 9 de `docs/ECUACIONES-MOTORES.md`) quedan **sin cifra**, como exploración. Dos reglas más del 8-dic (pregunta 13 de ese documento): la tolerancia a saltarse la ley $J$ mueve el cumplimiento (M6 la lee en escenarios), y lo demás de la capa (apoyo a la democracia, percepción de corrupción, polarización, rechazo a los migrantes y la curva de disposición) es reporte hasta que pase su validación. La copia de conductas (adopción de tecnología, difusión de ideas, conversión religiosa y umbrales de movilización) gana tres mecanismos fractales, con la forma que define M10 (red autosimilar F1, memoria larga F2 y cascadas de cola pesada F3; M7.26 a M7.29); los enlaces de conducta que entran a M7 llevan un peso aleatorio (A1, M7.30) y la lista de agendas pasa a ocho (M7.31). Todos tienen un valor neutro que devuelve las ecuaciones de hoy y su prueba de rechazo (V11 y V12; sección «Cambios del 8-dic»).

## Estado

Escala: la nación y 33 departamentos (32 y Bogotá), con seis cohortes de nacimiento (hasta 1945, 1946-1960, 1961-1975, 1976-1990, 1991-2005 y desde 2006) y dos áreas (urbana y rural); paso anual. Las creencias son fracciones de los adultos (18 años o más) que sostienen la actitud. Antes de 1996 no hay ninguna encuesta de opinión abierta: las creencias de 1970-1995 son latentes, con el valor de 1996-1998 y una banda de ±50 %, marcadas «supuesto» (peldaño 5), y el modelo no saca conclusiones sobre creencias antes de 1996 (ficha T09, §1.3). La percepción de corrupción ($G$) y el rechazo a los migrantes ($A^{\text{mig}}$) empiezan en 2017 y 2018: no tienen ningún dato antes del corte de 2012. Los subíndices son: $d$ departamento, $c$ cohorte, $a$ área, $t$ año ($t'$, un año anterior), $k$ tecnología, creencia o agenda según el bloque, $j$ religión ($C$ católica, $E$ evangélica o protestante, $N$ ninguna u otra), $f$ familia de choque, $e$ evento con fecha y $s$ encuesta. La confianza institucional ($L$, que M6 llama legitimidad: el índice de cinco ítems de LAPOP) y la interpersonal ($T^{p}$) no son estado de M7: su dueño es M6 (M6.11 a M6.16), que las necesita para decidir cumplir, y M7 le entrega lo que las mueve (ver «Entradas y salidas»; la decisión de dueño está en la pregunta 4).

| Símbolo | Qué es | Unidad | Rango | Valor inicial y su fuente |
|---|---|---|---|---|
| $N_{d,c,a,t}$ | Población por departamento, cohorte de nacimiento y área (urbana o rural) | personas | ≥ 0 | 1970: 20.811.782 en la nación (`wdi-colombia-api`, SP.POP.TOTL; archivo `datos/wdi_wgi.json`); por departamento, censo de 1973 (`ipums-international-colombia`) y proyecciones del DANE de 1985 a 2042 por municipio, área, sexo y edad (`f16-dane-proyecciones-poblacion-municipal-1985-1994`, `h4-dane-proyecciones-poblacion-municipal-area-sexo-edad`), que también sirven en los escenarios hasta 2040 |
| $U_{d,t},\ u_{d,t}$ | Población urbana (stock) y fracción urbana | personas; fracción | ≥ 0; 0 a 1 | Fracción urbana de 0,582 en 1970 y 0,785 en 2024 en la nación (`wdi-colombia-api`, SP.URB.TOTL.IN.ZS; archivo `datos/wdi_wgi.json`; el catálogo transcribe 78,3 % en 2023 y 78,8 % en 2025) |
| $H_{d,c,a,t}$ | Escolaridad promedio de la cohorte (25 a 64 años) por área | años | 0 a 16 | 3,43 en 1970 y 8,97 en 2015 en la nación (`barro-lee-escolaridad`); por departamento, censos (`ipums-international-colombia`, `dane-cnpv-2018-microdatos`). El salto de 7,31 a 8,96 entre 2005 y 2010 parece de fuente (nota F11) |
| $V_{d,c,t}$ | Migrantes venezolanos presentes, por departamento y cohorte | personas | ≥ 0 | 145.504 en 2015 (stock de la ONU, `wdi-colombia-api`); 2.808.905 el 31-jul-2024 (`migracion-colombia-informe-venezolanos-2024`), con reparto por departamento verificado solo para julio-agosto de 2024 (Tabla 1 del informe: los informes mensuales de 2017-2023 existen y no se bajaron, F20) |
| $A^{\text{cel}}_{d,t}$ | Suscripciones móviles | por 100 habitantes | 0 a 200 | 0 en 1993 (convención de $t_0$ del ajuste de Bass: el año anterior al primer dato positivo, no una observación); 0,25 en 1994; 51,9 en 2005; 174,1 en 2024 (`wdi-colombia-api`) |
| $A^{\text{int}}_{d,t}$ | Usuarios de internet | % de la población | 0 a 100 | 0 en 1993 (convención de $t_0$); 0,2 en 1995; 2,2 en 2000; 36,5 en 2010; 79,3 en 2024 (`wdi-colombia-api`) |
| $A^{\text{bda}}_{d,t}$ | Banda ancha fija | por 100 habitantes | 0 a 100 | 0 en 1999 (convención de $t_0$; la serie empieza en 2000); 5,9 en 2010, 10,8 en 2014 y 17,2 en 2024 (`wdi-colombia-api`; evento `tec-plan-vive-digital-2010`) |
| $N^{\text{red}}_{d,t}$ | Fracción de la población que se informa por redes sociales | fracción | 0 a 1 | 0,72 de los internautas en 2022 y 0,61 en 2024 (`reuters-dnr-colombia`, encuesta en línea); antes de 2016, sin dato |
| $C^{\text{not}}_{t}$ | Confianza en las noticias | fracción | 0 a 1 | 0,34 (2024: la página de 2025 dice 32 %, dos puntos menos que en 2024), 0,32 (2025) y 0,25 (2026) (`reuters-dnr-colombia`, encuesta en línea); 0,272 en LAPOP 2021 (`lapop-americasbarometer-colombia`, vía T09 §6.1, cifra de F09 sin releer) |
| $C^{\text{med}}_{d,t}$ | Capacidad de los medios para revelar escándalos (índice por regla) | índice | 0 a 1 | Componentes: libertad de expresión de V-Dem 0,59 en 1970 (`vdem-v16-country-year-colombia`, espejo de OWID sin cotejar); 851 de 1.122 unidades DIVIPOLA (municipios y áreas no municipalizadas) con emisora en 2026 (`mintic-listado-emisoras-2026-11`); 353 municipios sin medios locales en 2019 (`flip-cartografias-informacion-2019`: fuente secundaria, IJNet; la página de la FLIP da 404); 152 periodistas asesinados en 1977-2015 (`cnmh-la-palabra-y-el-silencio-2015`; la FLIP cuenta 143 como ligados al oficio) |
| $r_{j,d,c,t},\ \hat r_{j,d,c,t}$ | Afiliación religiosa de la cohorte ($j$: católica, evangélica o protestante, ninguna u otra); $\hat r$ es la cadena sin choques | fracción | 0 a 1; suman 1 | 1970: católicos 0,95, estimación modelada de la World Religion Database (`rel-pew-religion-latinoamerica-2014`, p. 28); 1996: 0,876 (`latinobarometro-microdatos`, cálculo con microdatos de hueco-choque-3 en CHOQUES-MOTOR); protestantes 0,003 en 1951 y 0,053 en 2000 (`rel-beltran-2013-pluralizacion`); «otra» es 2 % en Pew 2014 y 2024 y se suma a «ninguna» |
| $R_{j,d,t}$ | Afiliación religiosa agregada | fracción | 0 a 1 | Identidad (M7.11) |
| $\Phi_{j,d,t}$ | Fieles adultos de cada iglesia | personas | ≥ 0 | Identidad (M7.11) |
| $D_{d,c,t}$ | Apoyo a la democracia (LAPOP ING4, fracción en 5-7). No es la «penetración digital» $D_{d,t}$ que lee M5 | fracción | 0 a 1 | 0,738 en 2004 (T09, Tabla 1, cálculo con microdatos de `lapop-americasbarometer-colombia`); Latinobarómetro desde 1996, por calcular |
| $J_{d,c,t}$ | Tolerancia declarada a saltarse la ley (justifica pagar un soborno, LAPOP EXC18) | fracción | 0 a 1 | 0,211 en 2008 (T09, Tabla 1; `lapop-americasbarometer-colombia`): cinco olas antes del corte (2008-2012); banda: evadir impuestos «algo o muy justificable», 0,264 en 2023 (`latinobarometro-microdatos`, T05-11) |
| $G_{d,c,t}$ | Percepción de corrupción: cree que la corrupción aumentó en el último año (ECP). No es el agravio económico de M5.12 | fracción | 0 a 1 | 0,792 en 2017 (solo cabeceras); 0,649 en 2019 nacional (0,667 en cabeceras), 0,732 en 2021 y 0,515 en 2023 (`dane-ecp-microdatos`, T09, Tabla 3). 2017 y 2019-2023 no empalman (coberturas distintas); antes de 2017 no hay dato. Banda: 74,9 % y 75,8 % creen corruptos a más de la mitad de los políticos (LAPOP 2016 y 2018, otro ítem, ya en el techo) |
| $P^{\text{ciu}}_{d,t}$ | Polarización ciudadana: fracción en los extremos de la escala ideológica (1-2 o 9-10) | fracción | 0 a 1 | 0,333 en 2004, 0,209 en 2013, 0,321 en 2018 y 0,309 en 2023 (`lapop-americasbarometer-colombia`, T09 §6.1) |
| $P^{\text{eli}}_{t}$ | Polarización de las élites (V-Dem v2cacamps); serie de entrada, sin dinámica propia | puntos del modelo de medición | −3,8 a 3,9 | 0,456 en 1970; 1,892 en 2024 (`vdem-v16-country-year-colombia`; T09 §P8, fila 13, marca sospechoso el salto de 2023 a 2024) |
| $\hat x_{k,d,c,t}$ | Componente lento de cada creencia evaluativa ($D$, $J$, $G$, $P^{\text{ciu}}$, $A^{\text{mig}}$), sin los choques | fracción | 0 a 1 | El nivel del primer año con encuesta; en modo histórico $G$ y $A^{\text{mig}}$ no tienen nivel antes de 2017 y 2018 |
| $a_{k,d,c,t},\ A_{k,d,t}$ | Apoyo a la agenda $k$ (las ocho de la propuesta del 8-dic: paz negociada, ambiente frente a extracción, derechos de las mujeres y decisión reproductiva, diversidad sexual, anticorrupción, derecho a protestar, acogida de migrantes y autonomía territorial y étnica; hasta el 7-dic eran siete, con el aborto aparte), por cohorte y agregado | fracción de adultos | 0 a 1 | Diversidad sexual 0,374 en 1998 («se justifica al menos algo», `wvs-colombia-olas-1998-2012`, sin ponderar); aborto 0,277 en 1998; protesta legal 0,53 (18-29 años) y 0,44 (30 o más) en 2023 (`lapop-colombia-2023-pulso-democracia`); por cohorte, con la edad de la WVS (por calcular); las demás, sin serie |
| $o_{k,d,c,t},\ O_{k,d,t}$ | Apoyo a la contraagenda $k$, por cohorte y agregado | fracción de adultos | 0 a 1; $A + O \le 1$ | Sin serie de actitudes. Los actores organizados contra derechos (31 fundados hasta 2014 y 107 en 2024; `f14-payne-2026-actores-contra-derechos-en-america-latina`) son organizaciones, no una fracción de adultos: solo fechan el escalón del techo (V9) |
| $P^{\text{div}}_{k,d,t}$ | División por agenda | índice | 0 a 1 | Identidad (M7.20) |
| $A^{\text{mig}}_{d,c,t}$ | Rechazo a los migrantes: le molesta mucho o algo tener un vecino venezolano | fracción | 0 a 1 | 0,148 en 2018, 0,246 en 2021 y 0,210 en 2023 (`lapop-americasbarometer-colombia`, pregunta de media muestra); antes de 2018, sin dato |
| $W_{k,d,t}(\mathcal{M})$ | Curva de disposición a movilizarse: fracción de la población que se sumaría si una fracción $\mathcal{M}$ de su grupo ya está movilizada | función de [0, 1] en [0, 1] | — | Identidad (M7.21), con $A_{k}$ y la forma de los umbrales; hoy sin lector en M5 |
| $\text{Org}_{d,t},\ \text{Org}^{\text{rec}}_{d,t}$ | Densidad organizativa (entidades sin ánimo de lucro y juntas de acción comunal) y recursos de cooperación que reciben | entidades por 100.000 habitantes; millones de USD | ≥ 0 | Solo conteos nacionales: 5.152 entidades sin ánimo de lucro nuevas en 2020 y 7.818 en 2024 (`rues-esal-confecamaras`); 63.833 organizaciones comunales en 2018 (`conpes-3955-accion-comunal`); ayuda oficial neta de 1.885 millones de USD en 2022 y 1.031 en 2023 (`wdi-colombia-api`). Por departamento, sin serie |
| $\epsilon_{k,t}$ | Cuña de cada creencia y serie: lo que el modelo no explica | la de la variable | — | Residuo de la corrida base con los parámetros de esa corrida (M7.25); la serie suavizada que usa el modo neutro se guarda como dato (M7.15) |
| $\mathcal{K}$ | Agendas que sigue el modelo, cada una con su contraagenda | conjunto | 8 agendas | Propuesta del 8-dic (sección «Agendas y contraagendas»), pendiente de la aprobación de Edwin; antes eran siete |
| $S_{k,t}$ | Tamaño de la cascada de movilización de la agenda $k$: unidades (municipios) que se suman por contagio y no por el empuje directo (F3, M7.29); por departamento, su fracción $S_{k,d,t}$ | conteo; fracción | 0 a $N$ (unidades); 0 a 1 | Se calcula; solo en exploración. Sin dato hasta tener los microdatos del CINEP. Neutro: el punto fijo de campo medio $\mathcal M^{\ast}_{k,d,t}$ de M7.22 |
| $\nu_{k,d,t}$ | Razón de ramificación de la cascada: pendiente de $W^{\eta}_{k,d,t}$ en su punto fijo (cuántas unidades activa, en promedio, una activa); no es un parámetro: se mide en la corrida | razón | ≥ 0; 1 es el caso crítico | Se calcula |
| $I^{E}_{d,c,t}$ | Influencia de la red (la propia cohorte y los otros departamentos) sobre la conversión a evangélica (M7.28) | fracción | 0 a 1 | Se calcula con $\hat r_{E}$ (sin la capa de choques); con $\beta^{\text{red}} = 0$ no actúa |
| $\omega_{e,t}$ | Peso aleatorio del enlace de conducta $e$ que entra a M7 (A1, M7.30) | razón | ≥ 0; media 1 | 1 (neutro: $\sigma_{e} = 0$ y $\pi_{e} = 0$) |

## Ecuaciones

Cada ecuación dice su tipo (identidad, dinámica, observación, decisión o regla) y su peldaño. Una cifra vale lo que su insumo más débil: el peldaño de la ecuación es el de su parte más floja.

### A. Estructura de la población

**M7.1 · Población** (identidad; peldaño 1)

$$
N_{d,c,a,t} = \max\left\lbrace 0,\ N^{\text{obs}}_{d,c,a,t} + \sum_{t' \le t-1} s_{c,t',t}\left(\Delta \text{desp}^{\text{llega}}_{d,c,a,t'} - \Delta \text{desp}^{\text{sale}}_{d,c,a,t'} - \Delta \text{muertes}_{d,c,a,t'}\right) + \Delta V_{d,c,a,t}\right\rbrace
$$

La población es la observada (censos y proyecciones del DANE, que llegan a 2042 y sirven también en los escenarios) más lo que cambie un contrafactual: desplazados que salen o llegan, muertes de más o de menos por violencia, pandemia o desastres, y migrantes venezolanos; las diferencias de años anteriores se suman con su supervivencia $s$ y la población no baja de cero. En la corrida base las diferencias son cero, y el desplazamiento interno no cambia la población nacional (salidas y llegadas suman lo mismo).

**M7.2 · Urbanización** (identidad; peldaño 1)

$$
U_{d,t} = U^{\text{obs}}_{d,t} + \sum_{t' \le t-1}\left(\kappa^{\text{urb}}  \Delta \text{desp}^{\text{llega}}_{d,t'} - \kappa^{\text{sale}}  \Delta \text{desp}^{\text{sale}}_{d,t'}\right) + \Delta V^{\text{urb}}_{d,t}, \qquad u_{d,t} = \min\left\lbrace 1,\ \frac{U_{d,t}}{N_{d,t}}\right\rbrace
$$

La población urbana es un stock: la observada, más la parte de las llegadas de un contrafactual que va a las cabeceras y menos la parte de las salidas que sale de ellas; la fracción urbana es ese stock sobre la población. Las dos fracciones $\kappa$ no tienen dato (el RUV registra 1.001.596 llegadas frente a 10,8 millones de salidas) y se recorren de 0 a 1.

**M7.3 · Escolaridad por cohorte** (identidad; peldaño 2)

$$
H_{d,c,a,t} = H^{\text{obs}}_{d,c,a,t} + \sum_{t' \le t-1} \tau_{p,a}  \Delta\text{cob}_{p,d,t'}  f^{12\text{-}17}_{c,t'}
$$

La escolaridad de cada cohorte y área es la observada; si un contrafactual cambia la cobertura de un programa con efecto medido, la parte de la cohorte que tenía de 12 a 17 años ($f$) suma la asistencia que ganó, con el efecto de su área (0,052 urbano y 0,101 rural en Familias en Acción). Cada año de asistencia ganado cuenta como un año de escolaridad.

**M7.4 · Migrantes por departamento y edad** (identidad; peldaño 1)

$$
V_{d,c,t} = \omega^{V}_{d,t}  \omega^{V,c}_{t}  V_{t}, \qquad \sum_{d} \omega^{V}_{d,t} = \sum_{c} \omega^{V,c}_{t} = 1, \qquad \Delta V_{d,c,t} = V^{\text{cf}}_{d,c,t} - V^{\text{base}}_{d,c,t}
$$

El stock nacional de migrantes venezolanos llega de M1 y M7 lo reparte por departamento y por edad: M7 es dueño de ese reparto, M1 del stock y de la exposición por enclave. El reparto por departamento está verificado solo para julio-agosto de 2024; antes, se usa el del censo de 2018 (supuesto).

### B. Tecnología y medios

**M7.5 · Adopción de cada tecnología (Bass por departamento)** (dinámica; peldaño 4)

$$
\frac{dA^{\text{tec}}_{k,d}}{dt} = \mathbf{1}\left[t \ge \tau_{k,d}\right]  \Gamma_{k}(t)\left[p_{k} + q_{k}  \min\left\lbrace 1,\ \sum_{j} w_{dj} \frac{A^{\text{tec}}_{k,j}}{m_{k,j}(t)}\right\rbrace\right]\left(m_{k,d}(t) - A^{\text{tec}}_{k,d}\right)^{+}
$$

La adopción empieza el año en que la tecnología llega al departamento ($\tau$, de M1) y crece por innovación ($p$) y por imitación de la parte de su potencial que ya usan los vecinos ($q$) hasta un techo $m$; si el techo queda por debajo de lo adoptado, la adopción se congela en vez de bajar. $p$, $q$ y $\bar m$ se toman juntos, como un vector del mismo ajuste, y se integra con RK4 y 12 subpasos por año, porque el paso anual se atrasa (celular: 23,4 por 100 en 2005 frente a 45,4 de la curva y 51,9 observados; cálculo propio). Con los mecanismos del 8-dic (M7.26 y M7.27), los pesos $w_{dj}$ pasan a la red autosimilar y la derivada puede ser de orden fraccional; con $\alpha = \infty$ y $\delta = 0$ es exactamente esta ecuación.

**M7.6 · Techo móvil de la tecnología** (regla; peldaño 5)

$$
m_{k,d}(t) = \max\left\lbrace m^{\min}_{k},\ m^{\text{tope}}_{k}  \sigma\left(\alpha_{k} + b^{y}_{k}  \tilde y_{d,t-1} + b^{u}_{k}  \tilde u_{d,t} + b^{c}_{k}  \widetilde{\text{cob}}_{k,d,t}\right)\right\rbrace, \qquad \alpha_{k} = \text{logit}\frac{\bar m_{k}}{m^{\text{tope}}_{k}}, \qquad \Gamma_{k}(t) = \max\left\lbrace 0,\ 1 + \beta^{g}_{k}  \text{pulso}_{k,t}\right\rbrace
$$

El techo de cada departamento sube con el ingreso, la urbanización y la cobertura, medidos como desvío de su media nacional en la ventana del ajuste (la tilde), y nunca pasa del tope de la definición ($m^{\text{tope}}$). Con los $b$ en cero el techo es exactamente el del ajuste fijo $\bar m$; los $b$ y el pulso de política no tienen cifra, así que el techo móvil es exploración (peldaño 5) y $\Gamma$ nunca es negativo.

**M7.7 · Exposición a noticias por redes** (identidad; peldaño 1)

$$
N^{\text{red}}_{d,t} = \frac{A^{\text{int}}_{d,t}}{100}  s^{\text{red}}_{t}
$$

La fracción de la población que se informa por redes es la de internautas por la parte de ellos que usa redes para noticias (72 % en 2022 y 61 % en 2024, según una encuesta en línea). En escenarios, $s^{\text{red}}$ es una trayectoria de escenario entre esos dos datos.

**M7.8 · Capacidad de los medios** (regla; peldaño 5)

$$
C^{\text{med}}_{d,t} = \text{clip}_{[0,1]}\left(\tfrac{1}{3}\left[\tilde F_{t} + \tilde n^{\text{med}}_{d,t} + \left(1 - \tilde v_{d,t}\right)\right]\right), \qquad \tilde x = \frac{x - x^{\min}}{x^{\max} - x^{\min}}
$$

Un índice de 0 a 1 de qué tanto pueden los medios revelar un escándalo: libertad de expresión (V-Dem), medios locales por habitante y violencia contra la prensa, cada uno llevado a 0-1 con su mínimo y su máximo de 1970-2026, con pesos iguales por regla y recortado a [0, 1] en los contrafactuales. Su efecto en la detección, que usan M3 y M6, no está medido.

### C. Religión

**M7.9 · Cambio de afiliación dentro de la cohorte** (dinámica; peldaño 4)

$$
\hat{\mathbf{r}}_{d,c,t+1} = \hat{\mathbf{r}}_{d,c,t}\left(\mathbf{I} + \mathbf{Q}\right), \qquad Q_{jl} = \zeta_{j \to l}\ (j \ne l), \qquad Q_{jj} = -\sum_{l \ne j} \zeta_{j \to l}, \qquad j, l \in \lbrace C, E, N\rbrace
$$

Cada año una parte de cada religión pasa a otra con tasas anuales derivadas de la matriz de Pew (religión de crianza frente a la de hoy); las tres religiones tienen sus dos salidas y ninguna es absorbente mientras sus tasas sean positivas. Con relevo de cohortes, salidas de los católicos de 0,5 % a 1 % al año y una cohorte que entra con 60 % de católicos dan de −0,8 a −1,0 puntos al año, frente a −1,07 en 1996-2024 (cálculo propio, ilustrativo: población estacionaria de 18 a 87 años). Con M7.28 las tasas hacia la evangélica pueden depender de la red; con $\beta^{\text{red}} = 0$ son estas.

**M7.10 · Choques en la afiliación** (regla; peldaño 3)

$$
\tilde r_{E,d,c,t} = \max\left\lbrace 0,\ \hat r_{E,d,c,t}  \exp\left(\sum_{f \in \mathcal{L}} \beta^{f}_{E}  g_{f,d,t}\right) + \sum_{f \in \mathcal{P}} \frac{\beta^{f}_{E}}{100}  g_{f,d,t}\right\rbrace, \qquad r_{j,d,c,t} = \frac{\tilde r_{j,d,c,t}}{\sum_{l} \tilde r_{l,d,c,t}}, \qquad \tilde r_{j \ne E} = \hat r_{j}
$$

Los choques mueven la fracción evangélica como una capa encima de la cadena, igual que en las creencias: no entran al estado, así que un choque sostenido no se suma año tras año. Los medidos en logaritmo ($\mathcal L$: E1, T4, R4 y G4) multiplican la fracción y los medidos en puntos ($\mathcal P$: N2 y S2) la suman; después se reescala para que todo sume uno (lo que gana la evangélica sale de las otras en proporción, supuesto).

**M7.11 · Entrada de cohortes y agregación** (identidad; peldaño 1)

$$
\hat{\mathbf{r}}_{d,c_{0},t+1} = \frac{N^{\text{viejo}}_{d,c_{0},t}  \hat{\mathbf{r}}_{d,c_{0},t}\left(\mathbf{I} + \mathbf{Q}\right) + N^{\text{nuevo}}_{d,t+1}  \mathbf{r}^{\text{crianza}}_{t+1}}{N^{\text{viejo}}_{d,c_{0},t} + N^{\text{nuevo}}_{d,t+1}}, \qquad R_{j,d,t} = \sum_{c} w_{d,c,t}  r_{j,d,c,t}, \qquad \Phi_{j,d,t} = R_{j,d,t}  N^{18+}_{d,t}
$$

Cada año la cohorte más joven mezcla a sus miembros, que cambian con $\mathbf Q$, con los que cumplen 18 años, que entran con la religión en que se criaron; la composición del departamento es el promedio de sus cohortes, y los fieles adultos son esa fracción por los adultos de M7.1. Sin una ecuación de transmisión entre generaciones, la crianza fija el largo plazo: de 0,41 a 0,58 de católicos con la matriz de 2024 y una crianza de 0,50 a 0,79 (cálculo propio, ilustrativo), así que la composición proyectada desde 2026 es exploración.

### D. Creencias: apoyo a la democracia, tolerancia, percepción de corrupción, polarización y rechazo a los migrantes

**M7.12 · Componente lento de cada creencia** (dinámica; peldaño 4)

$$
\hat x_{k,d,c,t+1} = \text{clip}_{[0,1]}\left(\hat x_{k,d,c,t} + \lambda_{k}\left(x^{\ast}_{k,d,c,t} - \hat x_{k,d,c,t}\right) + \sum_{e} \Delta^{\text{q}}_{k,e}  \mathbf{1}[t+1 = t_{e}] + \epsilon_{k,t+1}\right), \qquad \epsilon_{k,t} \sim \mathcal{N}\left(0,\ \sigma^{2}_{\epsilon,k}\right)
$$

Cada creencia se acerca cada año una fracción $\lambda$ a su nivel de largo plazo, salta con los quiebres fechados y queda entre 0 y 1. Con 1996-2012 $\lambda$ no se identifica (no hay quiebre): en modo histórico se recorre de 0 a 0,9 y el modo base es la caminata aleatoria con cuña ($\lambda = 0$); el 0,34 del apoyo a la democracia sale de 2016-2018, que es patrón reservado, y solo entra en escenarios después de correr V7.

**M7.13 · Nivel de largo plazo** (regla; peldaño 5)

$$
x^{\ast}_{k,d,c,t} = \bar x_{k} + o_{k,d} + \xi_{k,c} + \boldsymbol{\theta}_{k}^{\top}  \tilde{\mathbf{z}}_{d,t-1}, \qquad \tilde{\mathbf{z}} = \frac{\mathbf{z} - \bar{\mathbf{z}}_{\text{base}}}{\text{sd}_{\text{base}}(\mathbf{z})}, \qquad \mathbf{z} = \left(\text{Vic},\ \text{DS},\ P^{\text{eli}}\right)
$$

El nivel de largo plazo es la media de la creencia, más el desvío del departamento y de la cohorte, más lo que mueven la victimización armada (M4), la sanción desigual (M0) y la polarización de las élites, medidas en desviaciones estándar entre departamentos del año base. Ninguno de esos efectos está medido en Colombia; la media y los desvíos se estiman con las encuestas hasta 2012 con previos declarados y se identifican mal con pocas olas.

**M7.14 · Creencia con choques (forma común de CHOQUES-MOTOR 1.1)** (regla; peldaño 5)

$$
x_{k,d,c,t} = \text{clip}_{[0,1]}\left(\hat x_{k,d,c,t} + \sum_{f \in \mathcal{C}_{k}} \beta_{k,f}  g_{f,d,t} + \text{clip}_{[-\Delta^{\max}_{k},\ \Delta^{\max}_{k}]}\left(\sum_{f \in \mathcal{S}_{k}} \beta_{k,f}  g_{f,d,t}\right)\right)
$$

La creencia que se reporta es el componente lento más un término por familia de choque (con cifra, $\mathcal C$; intervalo sin evidencia, $\mathcal S$), con su rezago y la exposición del departamento acotada al soporte del estudio que fijó su ancho. Los términos sin evidencia juntos no mueven la creencia más que su mayor cambio entre olas consecutivas ($\Delta^{\max}$) y el resultado queda entre 0 y 1; un punto de una escala 0-100 cuenta como 0,01 de fracción, porque no hay factor de conversión medido.

**M7.15 · Lo que mide cada encuesta** (observación; peldaño 1)

$$
y_{s,k,t} = \bar x^{s}_{k,t} + \eta_{s,k} + \nu_{s,k,t}, \qquad \bar x^{s}_{k,t} = \sum_{c} w^{s}_{c,t}  x_{k,c,t}, \qquad \nu_{s,k,t} \sim \mathcal{N}\left(0,\ \text{deff}\ \frac{\bar x^{s}_{k,t} (1 - \bar x^{s}_{k,t})}{n_{s,t}}\right)
$$

Cada encuesta mide la creencia o la afiliación de la población ponderada por las cohortes de su muestra, más un sesgo propio (el efecto de casa) y un error de muestreo que depende del estado, no del dato. El filtro gaussiano es una aproximación para niveles centrales; la religión, con tres categorías, va con un logit multinomial.

### E. Ideas y agendas

**M7.16 · Difusión de una idea por cohorte (Bass con techo móvil)** (dinámica; peldaño 5)

$$
\frac{da_{k,d,c}}{dt} = r_{k,d,t}\left(M_{k,d,c,t} - a_{k,d,c}\right), \qquad r_{k,d,t} = \max\left\lbrace 0,\ p_{k,d,t} + q_{0}  \min\left\lbrace 1,\ \frac{\tilde A_{k,d,t}}{M_{k,d,t}}\right\rbrace\right\rbrace, \qquad \tilde A_{k,d,t} = (1-\omega^{\text{esp}})  A_{k,d,t} + \omega^{\text{esp}}\sum_{j} w_{dj}  A_{k,j,t}
$$

El apoyo a una agenda en cada cohorte se acerca a su techo a una tasa que suma la influencia externa ($p$) y la imitación ($q$) y nunca es negativa; si el techo baja, el apoyo baja hacia él a la misma tasa. Se integra como M7.5, en tiempo continuo con 12 subpasos, pero con el paso exponencial exacto $a \leftarrow M - (M - a) e^{-r/12}$, que mantiene el apoyo entre su valor y el techo; ninguna idea colombiana tiene $p$ y $q$ estimados, así que es exploración. Con M7.26 la imitación mira a la red (y a la propia cohorte, con $r_{k,d,c,t}$) y con M7.27 la derivada puede tener memoria larga; con $\alpha = \infty$, $\alpha^{\text{soc}} = 0$ y $\delta = 0$ es exactamente esta ecuación.

**M7.17 · Influencia externa de la idea** (regla; peldaño 5)

$$
p_{k,d,t} = p_{0} + \beta^{\text{med}}_{k}  N^{\text{red}}_{d,t} + \beta^{\text{ev}}_{k}  \text{Ev}_{k,t} + \beta^{\text{ext}}_{k}  X_{k,d,t}
$$

La influencia externa sube con la exposición a redes, con los eventos que ponen el tema en la agenda ($\text{Ev}$, 0 o 1) y con la presencia de terceros que la promueven ($X$, de 0 a 1): ahí entra la influencia de terceros. Ninguno de los tres coeficientes está estimado y $X$ no tiene serie: exploración.

**M7.18 · Techo de la idea y dinámica de la contraidea** (regla; peldaño 5)

$$
M_{k,d,t} = \text{clip}_{[0,1]}\left(M_{0,k,d} + \sum_{e} \gamma_{k,e}  \mathbf{1}[t \ge t_{e}]\right), \qquad M^{O}_{k,d,t} = \text{clip}_{[0,1]}\left(M^{O}_{0,k,d} + \sum_{e} \gamma^{O}_{k,e}  \mathbf{1}[t \ge t_{e}]\right), \qquad M + M^{O} \le 1, \qquad \frac{do_{k,d,c}}{dt} = r^{O}_{k,d,t}\left(M^{O}_{k,d,c,t} - o_{k,d,c}\right)
$$

El techo de una agenda y el de su contraagenda se mueven en escalón con normas y eventos fechados y juntos no pasan de 1 (si pasan, se reescalan en proporción); la contraagenda se difunde con la forma de M7.16, con sus propios $p$ y $q$ (los genéricos) y su techo. En Colombia no hay medición de cuánto mueven los eventos: el aborto no se movió tras la C-355 (72,3 % y 73,8 % lo creían nunca justificable en 1998 y 2012) y el escalón de la homosexualidad (1998-2005) es anterior a las sentencias de 2011 y 2016.

**M7.19 · Relevo de cohortes** (identidad; peldaño 1)

$$
A_{k,d,t} = \sum_{c} w_{d,c,t}  a_{k,d,c,t}, \qquad M_{k,d,c,t} = \text{clip}_{[0,1]}\left(M_{k,d,t} + \delta^{\text{año}}_{k}\left(\bar b_{c,t} - \bar b_{t}\right)\right), \qquad \delta^{\text{año}}_{k} = \frac{\delta^{\text{coh}}_{k}}{\bar\Delta^{\text{edad}}}
$$

El apoyo del departamento es el promedio de sus cohortes, y cada cohorte tiene su propio techo, más alto cuanto más reciente es su año medio de nacimiento ($\bar b$): la brecha generacional no se borra con la difusión, y la idea puede crecer cuando los jóvenes reemplazan a los mayores. Los que cumplen 18 años entran a la cohorte más joven con su nivel; la brecha medida entre 18-29 años y 30 o más se divide por la diferencia de edad media de los dos grupos, y con una sola serie nacional $p$, $q$ y la brecha no se separan (hacen falta series por cohorte).

**M7.20 · División por agenda** (identidad; peldaño 1)

$$
P^{\text{div}}_{k,d,t} = 4  A_{k,d,t}  O_{k,d,t}, \qquad A_{k,d,t} + O_{k,d,t} \le 1
$$

Mide qué tan partida está la población adulta en una agenda: vale 1 cuando la mitad apoya y la mitad se opone, y baja con el consenso o con los indiferentes. Un voto partido por mitades no es lo mismo: en el plebiscito de 2016 (49,8 % y 50,2 % de los votos válidos, con participación de 37,43 %) $A$ y $O$ como fracción del censo electoral serían unos 0,186 y 0,188, y $P^{\text{div}}$ sería 0,14.

### F. De la idea a la movilización

**M7.21 · Curva de disposición a movilizarse (umbrales y contagio complejo)** (decisión; peldaño 3)

$$
W_{k,d,t}(\mathcal{M}) = \mathbf{1}[A_{k,d,t} > 0]\ A_{k,d,t}  F^{\text{umb}}\left(h  \min\left\lbrace 1,\ \frac{\mathcal{M}}{A_{k,d,t}}\right\rbrace + (1-h)  \mathcal{M} + \varphi_{k}  G_{d,t} + e_{t}\right), \qquad F^{\text{umb}}(z) = \mathbf{1}[z \ge 0]\left(\pi_{0} + (1 - \pi_{0} - \pi_{1/2})\min\lbrace 1, z\rbrace + \pi_{1/2}  \mathbf{1}[z \ge 1/2]\right)
$$

Quien apoya la agenda se suma cuando la fracción movilizada que ve, más el empuje del detonante ($e$), supera su umbral; los umbrales siguen la distribución medida en España (casi uniforme, con picos en 0 y 0,5) y nadie tiene umbral negativo. Vivir entre adoptantes ($h$) multiplica lo que se ve por $h/A + (1 - h)$, que depende de $A$; la percepción de corrupción baja los umbrales, sin coeficiente estimado. En el contrato, $W$ va a M5 como función del empuje $e$: M5 pone su empuje del mismo año (y quita el término del agravio, que ya lleva), así M7, que corre antes, no lee nada de M5 en el mismo año. M7.29 le pone la mezcla de umbrales $\eta$ y la red; con $\eta = 0$ y $\omega^{\text{red}} = 0$ es esta curva.

**M7.22 · Cascada (puente hacia M5, que hoy no la lee)** (regla; peldaño 3)

$$
\mathcal{M}_{n+1} = W_{k,d,t}\left(\mathcal{M}_{n}\right), \qquad \mathcal{M}_{0} = 0, \qquad \mathcal{M}^{\ast}_{k,d,t} = \lim_{n \to \infty} \mathcal{M}_{n}
$$

La cascada parte de cero con el empuje dentro de la curva y se detiene en el primer punto fijo, y siempre se reporta cuántos puntos fijos hay. Con $\pi_0 = 0{,}005$, $\pi_{1/2} = 0{,}1$ y un empuje de 0,002 (supuestos) la participación va de 0,17 % a 1,15 % de la población con $A$ de 0,2 a 0,6 y $h$ de 0 a 0,3, con elasticidad al empuje de 0,27; con $\pi_{1/2} = 0$ hay un solo punto fijo, y con $\pi_{1/2}$ de 0,1 o 0,2 aparecen tres desde $h = 0{,}9$, o desde $h$ de 0,3 a 0,6 si $A$ es de 0,6 a 0,8 (cálculo propio). M7.29 es su extensión con red y cola pesada; con $\eta = 0$ y $\omega^{\text{red}} = 0$ es esta cascada.

### G. Experimentos opcionales, sin cifras

**M7.23 · Dinámica de opinión de Deffuant** (dinámica; peldaño 5)

$$
\text{si } \left|z_{i} - z_{j}\right| < d_{D}:\quad z_{i} \leftarrow z_{i} + \mu (z_{j} - z_{i}),\quad z_{j} \leftarrow z_{j} + \mu (z_{i} - z_{j}), \qquad 0 < \mu \le \tfrac{1}{2}
$$

Dos personas que piensan parecido (a menos de $d_D$) se acercan una fracción $\mu$; con $d_D$ pequeño la sociedad se parte en grupos. Es solo para explorar: $d_D$ y $\mu$ no están estimados para Colombia.

**M7.24 · Dinámica de opinión de Hegselmann y Krause** (dinámica; peldaño 5)

$$
z_{i} \leftarrow \frac{1}{\left|\mathcal{V}_{i}\right|}\sum_{j \in \mathcal{V}_{i}} z_{j}, \qquad \mathcal{V}_{i} = \left\lbrace j : \left|z_{i} - z_{j}\right| \le \varepsilon_{\text{HK}} \right\rbrace
$$

Cada persona adopta el promedio de quienes piensan a menos de $\varepsilon_{\text{HK}}$ de ella. Igual que M7.23, es un experimento sin cifras: esta familia de modelos tiene poca validación empírica (Flache y otros 2017).

### H. Cómo se reporta

**M7.25 · Historia más diferencia** (identidad; peldaño 1)

$$
x^{\text{resp}}_{t} = x^{\text{obs}}_{t} + \left(x^{\text{cf}}_{t} - x^{\text{base}}_{t}\right), \qquad \epsilon_{t} = x^{\text{obs}}_{t} - \hat x^{\text{base}}_{t}(\boldsymbol{\vartheta})
$$

La respuesta es la historia observada más la diferencia entre la corrida contrafactual y la base, las dos con las mismas cuñas, que son el residuo de la corrida base con el vector de parámetros $\vartheta$ de esa corrida. Si la cuña explica más de la mitad de la variación de una creencia, su diferencia baja de calidad (regla 1 de la arquitectura).

### I. Copia de conductas: red, memoria larga y cascadas (8-dic)

Los modelos de imitación de M7 (adopción de tecnología, difusión de ideas por cohorte, conversión religiosa y umbrales de movilización) pasan a tener influencia autosimilar entre escalas (F1), memoria larga (F2) y cascadas de cola pesada (F3), con la versión de hoy como caso particular (pedido del 8-dic). Cada mecanismo tiene un valor neutro que devuelve sin cambio las ecuaciones de las secciones A a H. Ningún exponente ($\alpha$, $H$, $\tau$) está medido en Colombia: entran como intervalos de peldaño 5 y compiten con su neutro fuera de muestra (V11). Además, M7.30 pesa al azar los enlaces de conducta que entran a M7 (A1) y M7.31 registra las ocho agendas.

**M7.26 · A quién se copia: red autosimilar (F1)** (regla; peldaño 5)

$$
\begin{gathered} w_{dj}(\alpha)=\left(1-\zeta_{d}(\alpha)\right)\bar W^{0}_{dj}+\zeta_{d}(\alpha)\,q_{dj}(\alpha),\qquad q_{dj}(\alpha)=\frac{\left(d_{dj}+d_{0}\right)^{-\alpha}\mathbf 1\lbrace j\notin\mathcal N_{d}\rbrace}{\sum_{k\notin\mathcal N_{d}\cup\lbrace d\rbrace}\left(d_{dk}+d_{0}\right)^{-\alpha}},\qquad \zeta_{d}(\alpha)=\frac{\sum_{k\notin\mathcal N_{d}\cup\lbrace d\rbrace}\left(d_{dk}+d_{0}\right)^{-\alpha}}{\sum_{k\neq d}\left(d_{dk}+d_{0}\right)^{-\alpha}},\qquad d_{dj}=D_{1}\,r^{\ell(d,j)-1} \\ \sum_{j}w^{\text{div}}_{dj}\frac{A^{\text{tec}}_{k,j}}{m_{k,j}(t)}\ \longrightarrow\ w^{\text{div}}_{dd}\frac{A^{\text{tec}}_{k,d}}{m_{k,d}(t)}+\left(1-w^{\text{div}}_{dd}\right)\sum_{j\neq d}w_{dj}(\alpha_{\text{tec}})\frac{A^{\text{tec}}_{k,j}}{m_{k,j}(t)} \\ \tilde A_{k,d,c,t}=(1-\omega^{\text{esp}})\sum_{c'}\psi_{cc'}\,a_{k,d,c',t}+\omega^{\text{esp}}\sum_{j\neq d}w_{dj}(\alpha_{\text{idea}})\,A_{k,j,t},\qquad \psi_{cc'}=\frac{n_{d,c'}\left(\lvert c-c'\rvert+d_{0}\right)^{-\alpha^{\text{soc}}}}{\sum_{c''}n_{d,c''}\left(\lvert c-c''\rvert+d_{0}\right)^{-\alpha^{\text{soc}}}} \end{gathered}
$$

A quién se copia, con la forma de F1 que define M10 (`M10.F1`). Hoy cada departamento mira solo a los limítrofes de la tabla de la DIVIPOLA: $w^{\text{div}}_{dj}$ es esa tabla, $\bar W^{0}_{dj} = w^{\text{div}}_{dj}/(1 - w^{\text{div}}_{dd})$ la misma renormalizada sobre los otros departamentos, y $\mathcal N_{d}$ los limítrofes ($w^{\text{div}}_{dj} > 0$). Con la red autosimilar el peso se reparte entre un cercano, que conserva la tabla y pesa $1 - \zeta_{d}$, y un lejano, que cae como una potencia de la distancia: $\zeta_{d}(\alpha)$ es la fracción de la masa $\sum_{k}(d_{dk}+d_{0})^{-\alpha}$ que cae fuera de los limítrofes. La distancia es de árbol, con la misma regla en cada nivel: $\ell(d,j)$ vale 1 para los limítrofes, 2 para los de la misma región natural que no limitan y 3 para el resto de la nación, y $d_{dj} = D_{1} r^{\ell - 1}$ con $D_{1} = d_{0} = 1$ y $r = 2$ (regla: la jerarquía de dos niveles sobre los departamentos, con los limítrofes como primer anillo). Con $\alpha \to \infty$ la masa lejana se anula y $w = \bar W^{0}$ exacto (en el código, el interruptor $\alpha = \infty$ usa la tabla y no calcula potencias); con $\alpha = 0$ la parte lejana es uniforme (contagio nacional). Los pesos son no negativos, cada fila suma 1 y $w_{dd} = 0$, así que la influencia es un promedio y queda donde quedan sus insumos. En la tecnología (M7.5) solo se redistribuye la parte de la fila que hoy va a otros departamentos, $1 - w^{\text{div}}_{dd}$; la parte propia no cambia. En las ideas (M7.16) la imitación propia pesa más a la propia cohorte si $\alpha^{\text{soc}} > 0$ (homofilia: la distancia social son los pasos entre cohortes, $n_{d,c'}$ los adultos de cada cohorte); su neutro es $\alpha^{\text{soc}} = 0$, no $\infty$, porque hoy la imitación mira al promedio de todo el departamento ($A_{k,d,t}$), y con 0 es ese promedio; por eso $r_{k,d,t}$ de M7.16 pasa a $r_{k,d,c,t}$, con $\tilde A_{k,d,c,t}$ en lugar de $\tilde A_{k,d,t}$. Los pesos se calculan con logaritmos para no desbordar con $\alpha$ grande. Las distancias de las variantes (kilómetros, carreteras, flujos de desplazamiento o de migración interna) reemplazan a la de árbol y no cambian la forma. Ningún exponente está medido en Colombia (peldaño 5): $\alpha$ entra como rango de sensibilidad, y sin ese rango, con el neutro.

**M7.27 · Memoria larga de la adopción: Bass de orden fraccional (F2)** (dinámica; peldaño 5)

$$
\begin{gathered} x_{n}=\sum_{k=1}^{K_{h}}\tilde w_{k}(\delta)\,x_{n-k}+\Delta t^{\gamma}f\left(x_{n-1},t_{n-1}\right),\qquad \tilde w_{k}=\frac{-\pi_{k}(1-\delta)}{\sum_{j=1}^{K_{h}}\left(-\pi_{j}(1-\delta)\right)},\qquad \pi_{k}(1-\delta)=\frac{\Gamma(k-1+\delta)}{\Gamma(k+1)\,\Gamma(-1+\delta)},\qquad \gamma=1-\delta,\quad \delta=H-\tfrac{1}{2} \\ x^{(\delta)}_{n}=\operatorname{clip}\left(x^{\text{hoy}}_{n}+x^{\text{GL},\delta}_{n}-x^{\text{GL},0}_{n}\right),\qquad \delta=0\ \Rightarrow\ \tilde w_{1}=1,\ \tilde w_{k\ge 2}=0\ \Rightarrow\ x^{(0)}_{n}=x^{\text{hoy}}_{n},\qquad \Delta t=\tfrac{1}{12},\quad K_{h}=12K \end{gathered}
$$

Memoria larga (F2, `M10.F2`): lo que se copia depende de toda la historia de la adopción, con pesos que caen como una potencia: $\sum_{k}\pi_{k}L^{k} = (1-L)^{1-\delta}$ con $\delta = H - 1/2$. Es el Bass de orden $1 - \delta$: $x$ es la adopción $A^{\text{tec}}_{k,d}$ con $f$ el lado derecho de M7.5, o el apoyo $a_{k,d,c}$ con $f = r_{k,d,c,t}(M_{k,d,c,t} - a_{k,d,c})$ de M7.16; los pesos de memoria $\tilde w_{k}$ se renormalizan para que sumen 1 y el techo se conserve. Con $\delta = 0$, $\tilde w_{1} = 1$ y los demás 0: el término de memoria no existe y corre el RK4 de M7.5 y el paso exponencial de M7.16, exactos. Con $\delta > 0$ la adopción se atrasa y se acerca al techo más despacio (relajación de ley de potencia): con el vector central del celular y $\delta$ de 0,1 a 0,3 sin reestimar, la de 2005 baja de 45,4 a 41,0, 38,5 y 37,8 por 100 y el 90 % del techo tarda 20, 23 y 26 años en vez de 18 (cálculo de escritorio, no un ajuste). Dimensión: con $\gamma < 1$, $p$ y $q$ se miden por año$^{\gamma}$ y no por año; por eso se reestiman juntos con $\delta$ y los $p_{0}$ y $q_{0}$ genéricos de las ideas se leen en esa unidad sin reajuste (supuesto). Cómputo: el esquema de memoria es un Euler de paso $\Delta t$ (con $\delta = 0$ se aparta de RK4 unos 2,7 por 100 con $\Delta t = 1/12$), así que entra como corrección aditiva a lo de hoy, $x^{\text{GL},\delta} - x^{\text{GL},0}$, y el error frente a una malla de 1/240 es de 0,9, 2,5 y 5,1 por 100 con $\delta$ de 0,1, 0,2 y 0,3 a 12 subpasos por año, y de 0,2, 0,7 y 1,6 a 48 (se usan 48 si $\delta > 0{,}2$; cálculo propio). El resultado se recorta a $[0, m]$ en tecnología y a $[0, 1]$ en ideas, y el paso es estable: $\Delta t^{\gamma} r \le 0{,}24$ con $r \le 0{,}82$ y $\gamma \ge 0{,}5$. Ningún $H$ está medido en Colombia (peldaño 5).

**M7.28 · Conversión religiosa por redes (F1)** (dinámica; peldaño 5)

$$
\begin{gathered} \zeta_{o\to E,d,c,t}=\zeta_{o\to E}\,\frac{\upsilon_{d,c,t}}{\bar\upsilon^{\,o}_{t}},\qquad \upsilon_{d,c,t}=\operatorname{clip}_{[0,\,\upsilon_{\max}]}\left(1+\beta^{\text{red}}\left(\frac{I^{E}_{d,c,t}}{\bar I^{E}_{t}}-1\right)\right),\qquad o\in\lbrace C,N\rbrace \\ I^{E}_{d,c,t}=(1-\omega^{\text{rel}})\sum_{c'}\psi^{\text{rel}}_{cc'}\,\hat r_{E,d,c',t}+\omega^{\text{rel}}\sum_{j\neq d}w_{dj}(\alpha_{\text{rel}})\,\hat R_{E,j,t},\qquad \bar\upsilon^{\,o}_{t}=\frac{\sum_{d,c}N_{d,c,t}\,\hat r_{o,d,c,t}\,\upsilon_{d,c,t}}{\sum_{d,c}N_{d,c,t}\,\hat r_{o,d,c,t}} \end{gathered}
$$

Hoy la tasa de paso a la evangélica es la misma en todo lugar y cohorte (M7.9). Con la red (F1) es mayor donde la fracción evangélica del entorno (la propia cohorte del departamento y los otros departamentos, con los pesos de M7.26 y $\psi^{\text{rel}}_{cc'}$ con $\alpha^{\text{soc}}_{\text{rel}}$) supera la media nacional $\bar I^{E}_{t}$, con la elasticidad $\beta^{\text{red}}$. El multiplicador se divide por su media ponderada por los que pueden convertirse ($o$: católicos o sin afiliación), así que la tasa nacional sigue siendo la de Pew. Las tasas hacia las otras religiones no cambian y $Q_{jj}$ se recalcula para que cada fila siga sumando 0. Se usa $\hat r$ (la cadena sin la capa de choques de M7.10; $\hat R_{E,j,t}$ es su agregado por departamento, como en M7.11) para que un choque no entre al estado por esta vía. Cota: $\upsilon \in [0, \upsilon_{\max}]$; si $\bar\upsilon^{\,o}_{t} < 0{,}1$ se deja $\upsilon = 1$ y se marca. Con $\beta^{\text{red}} = 0$: $\upsilon = 1$, $\bar\upsilon = 1$ y las tasas son las de hoy. Lo que se sabe: 74 % de los protestantes colombianos fueron criados católicos (Pew 2014), y la conversión por vínculos personales es la tesis de Stark y Bainbridge (1980; cita de método, no verificada en esta sesión). Ningún estudio colombiano mide el canal: peldaño 5.

**M7.29 · Cascada de umbrales sobre la red, con cola pesada (F3)** (decisión; peldaño 5)

$$
\begin{gathered} F^{\text{umb}}_{\eta}(z)=(1-\eta)\,F^{\text{umb}}(z)+\eta\,\mathbf 1[z\ge 0]\min\lbrace 1,z\rbrace,\qquad \mathcal M_{d,n+1}=W^{\eta}_{k,d,t}\left((1-\omega^{\text{red}})\,\mathcal M_{d,n}+\omega^{\text{red}}\sum_{j\neq d}w_{dj}(\alpha_{\text{casc}})\,\mathcal M_{j,n}\right),\qquad \mathcal M_{d,0}=0 \\ a^{(r+1)}_{i}=\max\left\lbrace a^{(r)}_{i},\ \mathbf 1\left[e_{i,t}+\sum_{j\neq i}w_{ij}(\alpha_{\text{casc}})\,a^{(r)}_{j}\ge\theta_{i}\right]\right\rbrace,\qquad \theta_{i}\sim F^{\text{umb}}_{\eta},\qquad S_{t}=\sum_{i}a^{(\infty)}_{i}-\sum_{i}a^{(0)}_{i},\qquad \Pr(S>s)\propto s^{-(\tau-1)},\quad s_{\min}\le s\le s_{\max} \end{gathered}
$$

Cascada de cola pesada (F3, `M10.F3`): umbrales heterogéneos sobre la red de F1. $W^{\eta}_{k,d,t}$ es la curva de M7.21 con $F^{\text{umb}}_{\eta}$ en lugar de $F^{\text{umb}}$. El parámetro nuevo es $\eta \in [0, 1]$, la proporción de umbrales uniformes que se mezcla con los de hoy (casi uniformes con masas en 0 y en 1/2, de González-Bailón y otros 2011, peldaño 3): con $\eta = 0$ son los de hoy exactos. Dos modos, el segundo solo en exploración. (a) Campo medio, que es lo que entrega M7.22: cada departamento ve su propia movilización y, con peso $\omega^{\text{red}}$, la de los demás con los pesos de F1 (M7.26); la cascada parte de 0 y se detiene en el primer punto fijo $\mathcal M^{\ast}$. Con $\eta = 0$ y $\omega^{\text{red}} = 0$ cada departamento da el punto fijo de hoy (prueba de escritorio: diferencia de $2 \times 10^{-14}$). Mezclar $\eta$ no es «más cascada»: la mezcla uniforme quita los que arrancan solos y la masa de 0,5, y en el ejemplo la participación baja de 1,55 % con $\eta = 0$ a 1,33 %, 1,09 % y 0,54 % con $\eta$ de 0,25, 0,5 y 1; lo que acerca a 1 es la razón de ramificación $\nu$ (la pendiente de $W^{\eta}$ en el punto fijo; no es un parámetro: se mide en la corrida). (b) Cascada por unidades: cada unidad $i$ (el municipio, unos 1.100; la red de F1 es la municipal, anidada en subregión, departamento y nación) se activa, y nunca se desactiva dentro del año, cuando su empuje propio $e_{i,t}$ (el $e$ de M7.21 más $\varphi_{k} G$) más la fracción ponderada de activas llega a su umbral $\theta_{i}$; $S_{t}$ cuenta las unidades activadas por contagio y no por el empuje directo, y se agrega a departamento como $S_{k,d,t}$. El exponente $\tau$ no se pone: sale de la corrida y se contrasta con los tamaños observados. La referencia de campo medio es la ramificación crítica ($\nu = 1$): $P(S > s) \propto s^{-1/2}$, o $\tau = 3/2$. En la prueba de escritorio (1.000 unidades, red completa, 40.000 corridas) el estimador de Hill dio $\hat\tau$ de 1,46 a 1,48 con $\eta$ de 0, 0,5 y 1, con la cola topada por el número de unidades (máximo 985 a 999): solo muestra que el simulador reproduce la referencia, no es una medida. Es lo que alimenta la protesta de M5, solo en exploración (pregunta 13): M5 lee $S_{k,d,t}$ donde hoy lee $\Delta A^{\text{mov}}$ (M5.13), y en lo publicado no lo lee. Con cola pesada la media no sirve: la banda es el intervalo entre los percentiles 5 y 95 de los tamaños pareados (M10.F3). Notación: $\eta$ sin subíndices es la mezcla de F3; no es el efecto de casa $\eta_{s,k}$ de M7.15 ni el factor común $\eta_{i,t}$ de M7.30.

**M7.30 · Peso aleatorio de los enlaces de conducta que entran a M7 (A1)** (regla; peldaño 5)

$$
\begin{gathered} h_{e}\left(v^{\text{rec}}_{e,t}\right)=h_{e}\left(v^{0}_{e,t}\right)+\omega_{e,t}\left[h_{e}\left(v_{e,t}\right)-h_{e}\left(v^{0}_{e,t}\right)\right],\qquad \omega_{e,t}=\kappa_{e,t}\,e^{\sigma_{e}z_{e,t}-\sigma_{e}^{2}/2},\qquad \kappa_{e,t}=\frac{B_{e,t}}{1-\pi_{e}},\quad B_{e,t}\sim\text{Bernoulli}(1-\pi_{e}) \\ z_{e,t}=\varphi_{e}\,z_{e,t-1}+\sqrt{1-\varphi_{e}^{2}}\left(\sqrt{\rho_{c}}\,\eta_{i,t}+\sqrt{1-\rho_{c}}\,\varepsilon_{e,t}\right),\qquad \sigma_{e}=0,\ \pi_{e}=0\ \Rightarrow\ \omega_{e,t}=1,\ v^{\text{rec}}_{e,t}\equiv v_{e,t} \end{gathered}
$$

Cada enlace de conducta que entra a M7 (seis, en la tabla «Peso aleatorio de los enlaces de conducta» de la sección «Entradas y salidas») llega con el peso $\omega_{e,t}$ de `M10.A1`: media 1, con memoria ($\varphi_{e}$), con cortes de probabilidad $\pi_{e}$ (si se corta un año, llega el neutro $v^{0}$; si pasa, pesa $1/(1-\pi_{e})$) y con un factor común $\eta_{i,t}$ para los enlaces que salen del mismo motor ($\rho_{c}$). $h_{e}$ es la escala del tipo de variable (identidad, logaritmo, logit o log-razón): con ella $v^{\text{rec}}$ no sale de su rango (sin ella, con $\sigma = 0{,}5$ el desempleo de 8,6 % con neutro de 13,2 % salía negativo en 1 % de los años; con logaritmo no; cálculo propio). Una variable discreta no se pondera: se pondera el término de respuesta que produce. Quedan con $\sigma = 0$ los enlaces contables (población, plata, cobertura de programas, desplazamiento) y los estados de choque de M1, que ya llevan su intervalo de M0 (un efecto, un canal). El emisor y sus cuentas no cambian: solo lo que M7 lee. Base y contrafactual comparten los sorteos (semillas pareadas): en la historia, las cuñas se calculan por semilla; en los escenarios, el resultado sale como bandas. Con $\sigma_{e} = 0$ y $\pi_{e} = 0$, $\omega = 1$ y llega $v$ exacto (neutro). La letra $\varphi_{e}$ (persistencia) lleva el subíndice del enlace y no es el $\varphi_{k}$ de M7.21. Prueba de rechazo (V12): si la cobertura de las bandas fuera de muestra (bóveda 2013-2024) no mejora frente a $\sigma = 0$, $\sigma$ vuelve a 0.

**M7.31 · Agendas y contraagendas: un registro, las mismas ecuaciones** (regla; peldaño 1)

$$
\mathcal K=\lbrace \text{paz},\ \text{ambiente},\ \text{mujeres},\ \text{diversidad},\ \text{anticorrupción},\ \text{protesta},\ \text{migrantes},\ \text{autonomía}\rbrace,\qquad \forall k\in\mathcal K:\ \left(a_{k,d,c},\ o_{k,d,c}\right)\ \text{siguen M7.16 a M7.20 y M7.26 con los mismos parámetros},\qquad A_{k,d,t}+O_{k,d,t}\le 1
$$

Registro de las ocho agendas que propone el 8-dic (pregunta 12 de `docs/ECUACIONES-MOTORES.md`), cada una con su contraagenda. La regla es una sola: todas las agendas y todas las contraagendas usan las mismas ecuaciones y los mismos parámetros genéricos ($p_{0}$, $q_{0}$, $\omega^{\text{esp}}$, $\alpha_{\text{idea}}$, $\delta_{\text{idea}}$), se redactan como lo que cada lado apoya, sin nombrar partidos ni personas, y solo se distinguen por su serie, su nivel inicial y sus eventos con fecha. $A + O \le 1$: lo que falta son los indiferentes. El peldaño es 1 en los niveles (series de encuesta y resultados electorales) y 5 en la dinámica. La lista, las series y su estado están en la sección «Agendas y contraagendas»; la lista es una decisión de valor y espera la aprobación de Edwin.

## Reacción a los choques

Todos los choques entran por M1 y llegan a M7 con la forma general de `docs/CHOQUES-MOTOR.md` (sección 1.1): cada variable suma un término por choque, $\beta \cdot g(S, \text{expo})$, con su rezago y la exposición del lugar; $\epsilon$ es la cuña.

$$
x_{j,t} = f_{j}\left(\text{estado}_{t-1},\ \text{palancas}_{t}\right) + \sum_{k}\sum_{c} \beta_{j,k,c}  g_{c}\left(S_{k,t-\ell},\ \text{expo}_{i}\right) + \epsilon_{j,t}
$$

- Las siete familias le llegan a M7. En cada una se dice qué casillas tienen cifra, cuáles entran como intervalo, cuáles quedan como exploración y cuáles son de otro motor; la tabla «Creencias × familias», al final de esta sección, completa las casillas de las cinco creencias.
- Un choque sin estudio no es cero (regla 5 de la arquitectura): entra como un intervalo simétrico alrededor de cero, tan ancho como el mayor efecto medido de su clase de canal (CHOQUES-MOTOR 5.1), con el valor central del estudio y sin duplicar (la duplicación es del rango de un efecto con cifra de peldaño 3). Para una creencia de M7, el ancho es el extremo del IC de 95 % de esa misma creencia si la matriz lo midió (solo S1); si no, el `intervalo` de la casilla de la matriz.
- Si ninguna fuente mide un efecto de la clase, el ancho es el mayor cambio entre ediciones consecutivas de la variable que mueve el término, siempre que esa serie no calibre ni valide nada (R3 y S4). Si la serie calibra o valida ($\gamma$, G2, G3, $\theta^{\text{SD}}$, $\theta^{\text{eli}}$) o no hay serie (R2, I3, I5, N3, N4, E3, los $b$ del techo y el pulso de política), el término queda como exploración sin cifra, como permite CHOQUES-MOTOR 5.1: es una excepción a la regla 5 de la arquitectura y la decide Edwin (pregunta 5). El neutro (cero) solo sirve para la huella y la prueba de neutralidad.
- Los términos sin evidencia de una misma creencia juntos no la mueven más que su mayor cambio entre olas consecutivas ($\Delta^{\max}$), y cada creencia queda entre 0 y 1 (M7.14). La exposición de cada término se acota al soporte del estudio que fijó su ancho. Un punto de una escala 0-100 cuenta como 0,01 de fracción: no hay factor de conversión medido.
- Los choques de la afiliación y de las creencias son capas de nivel: no entran al estado, así que un choque sostenido no se acumula año tras año (M7.10 y M7.14). Un efecto medido por episodio entra de forma lineal en el lapso del episodio ($L$). Las exposiciones por departamento se miden en desviaciones estándar entre departamentos del año base cuando el estudio da el efecto por desviación estándar.
- De las siete casillas de opinión de la matriz, lo que mueve la confianza institucional y la interpersonal es de M6 (M6.11 a M6.16), como está escrito en su especificación; aquí entra lo que mueve las demás creencias y las ideas. Para las creencias de M7 el corte de calibración es 2012.
- Tres casillas tienen otro dueño y M7 no las duplica: redes y protesta (`tecnologia.sociedad`), agravio por la pobreza (`sanitario.sociedad`) y precios y paros (`economico_externo.sociedad`) son de M5.
- Cuenta: 30 términos, 27 de ellos de M7. De esos, 5 tienen cifra con dato o estudio (peldaños 1 a 4), 2 son dato disponible con el parámetro por construir, 11 entran como intervalo marcado «sin evidencia» y 9 quedan como exploración: sin cifra o con valores genéricos supuestos, como la difusión de ideas y los umbrales. Además, la tabla de creencias × familias suma 20 casillas con el intervalo de su clase, 7 en exploración y 1 que lleva M6.

### Tecnología

La llegada es exógena (M1 trae la fecha y la cobertura); la adopción la calcula M7. Es la familia con la mejor cifra sobre creencias, aunque sea de otros países.

**T1 · Adopción de la tecnología** (cruce `tecnologia.medios`; solidez: alta)

$$
\frac{dA^{\text{tec}}_{k,d}}{dt} = \mathbf{1}\left[t \ge \tau_{k,d}\right]  \Gamma_{k}(t)\left[p_{k} + q_{k}  \min\left\lbrace 1,\ \sum_{j} w_{dj} \frac{A^{\text{tec}}_{k,j}}{m_{k,j}(t)}\right\rbrace\right]\left(m_{k,d}(t) - A^{\text{tec}}_{k,d}\right)^{+}
$$

- Canal: La llegada y la cobertura que trae M1 fijan cuándo empieza la adopción y cuánto puede subir su techo; la adopción la leen M2, M5, M6 y M8. Una tecnología nueva entra con la fecha que le pone el escenario.
- Clase: exógeno (llegada); la adopción la calcula M7.
- Rezago: Continuo (máxima adopción: celular 2006, internet 2010-2011, banda ancha 2012).
- Qué da: cifra con dato o estudio.
- Parámetros: $(p, q, \bar m)^{\text{cel}}_{2008}$ = (0,0002; 0,674; 109,8), por año; por año; suscripciones por 100 habitantes; peldaño 1, estimado (vector de prueba); $(p, q, \bar m)^{\text{cel}}_{2019}$ = (0,0011; 0,456; 123,9), por año; por año; suscripciones por 100 habitantes; peldaño 1, estimado (vector central); $(p, q, \bar m)^{\text{cel}}_{2024}$ = (0,0055; 0,249; 152,2), por año; por año; suscripciones por 100 habitantes; peldaño 1, estimado (vector alterno); $(p, q, \bar m)^{\text{int}}_{2012}$ = (0,0014; 0,321; 72,4), por año; por año; % de la población; peldaño 1, estimado (vector de prueba); $(p, q, \bar m)^{\text{int}}_{2019}$ = (0,0015; 0,324; 67,1), por año; por año; % de la población; peldaño 1, estimado (vector alterno); $(p, q, \bar m)^{\text{int}}_{2024}$ = (0,0025; 0,258; 77,2), por año; por año; % de la población; peldaño 1, estimado (vector central); $(p, q, \bar m)^{\text{int}}_{\text{F19}}$ = (0,004; 0,24; 78), por año; por año; % de la población; peldaño 1, estimado (vector alterno); $(p, q, \bar m)^{\text{bda}}_{2012}$ = (0,0025; 0,526; 10,3), por año; por año; por 100 habitantes; peldaño 1, estimado (vector de prueba); $(p, q, \bar m)^{\text{bda}}_{2024}$ = (0,0066; 0,271; 17,5), por año; por año; por 100 habitantes; peldaño 1, estimado (vector central); $p^{\text{nueva}}$ = sin valor central (0,001 a 0,007), por año; peldaño 4, rango de sensibilidad; $q^{\text{nueva}}$ = sin valor central (0,25 a 0,46), por año; peldaño 4, rango de sensibilidad; $\bar m^{\text{nueva}}$ = sin cifra, la de la tecnología; peldaño 5, sin evidencia (sin cifra); $m^{\text{tope}}_{k}$ = fijado por regla (100 a 200), internet 100 (% de la población); banda ancha 100 y celular 200 por 100 habitantes (el rango del estado); no es incertidumbre; peldaño 1, regla; $b^{y}_{k},\ b^{u}_{k},\ b^{c}_{k}$ = sin cifra, unidades de logit por unidad de desvío (ln del ingreso; fracción urbana; fracción cubierta); peldaño 5, sin evidencia (sin cifra); $\beta^{g}_{k}$ = sin cifra, fracción por pulso ($\text{pulso}_{k,t} = 1$ en el año del evento, de M1); peldaño 5, sin evidencia (sin cifra).
- Valida con: tramo 2013-2017 de `tec-internet-generalizado-2012-2017` y serie de internet 2013-2024 de `wdi-colombia-api` con el ajuste entrenado hasta 2012 (validación); 2012 y antes, calibración.
- Prueba: V1: el techo fijo entrenado hasta 2012 tiene menos error en 2013-2024 que la tendencia lineal; el techo móvil se prueba dejando departamentos fuera, no en el tiempo.
- Nota: Anclaje (no prueban este canal): `tec-celular-llegada-1994`, `tec-celular-despegue-2005`, `tec-internet-llegada-2004-2008`. Con techo fijo, el error fuera de muestra es de 13,2 puntos (celular, ajuste hasta 2008, en 2009-2019), 4,2 (internet, hasta 2012) y 4,6 (banda ancha, hasta 2012): una realización por serie. Antes del punto de inflexión el techo no se identifica (con el internet hasta 2012 caben techos de 54 a 129; simulación de la verificación), así que en escenarios es parámetro de escenario y los extremos se toman como vectores, nunca mezclando p, q y m de ajustes distintos.

**T2 · Percepción de corrupción** (cruce `tecnologia.opinion`; solidez: media)

$$
\beta_{G,\text{tec}}  g_{\text{tec}} = \theta^{\text{corr}}  \text{cob}^{3G}_{d,t}
$$

- Canal: El internet móvil sin censura sube la percepción de corrupción ($G$, aquí) y baja la confianza en el gobierno, que es de M6 (M6.13); la forma reducida es de Guriev y otros, 116 países. Es un término de nivel: equivale a sumar $\theta^{\text{corr}} \Delta\text{cob}$ de la matriz desde cobertura cero.
- Clase: exógeno (llegada).
- Rezago: Contemporáneo con la cobertura.
- Qué da: cifra con dato o estudio.
- Parámetros: $\theta^{\text{corr}}$ = 0,036 (0 a 0,072), fracción de $G$ por unidad de cobertura 3G (0 a 1); peldaño 3, supuesto.
- Valida con: serie de la ECP «la corrupción aumentó», 2017-2023 (`dane-ecp-microdatos`; toda posterior al corte: solo el signo), tramo 2013-2017 de `tec-internet-generalizado-2012-2017`, `tec-internet-movil-3g-demanda-2012-2014`.
- Prueba: Falla si el modelo necesita el canal para reproducir la serie de 2017 a 2023, que baja de 79 % a 52 % mientras la cobertura sube (signo contrario).
- Nota: $G$ no tiene dato antes de 2017: en modo histórico no tiene nivel calibrado y este término solo se prueba por su signo. No hay cobertura municipal de 3G antes de 2015: para 2008-2014 el término usa la cobertura nacional (los abonados 3G de 2012-2014 son una cota inferior), igual en todos los departamentos y marcada supuesto; no se reparte por urbanización, que ya entra en el techo de M7.6.

**T3 · Redes y protesta (dueño M5)** (cruce `tecnologia.sociedad`; solidez: media)

- Canal: Dueño M5: la elasticidad de la protesta a la penetración de redes (0,46 en la probabilidad y 1,9 en los manifestantes; Enikolopov y otros, Rusia) y el término celular × recesión (Manacorda y Tesei, solo el signo) van en forma reducida en M5. M7 solo le entrega $N^{\text{red}}$ y $A^{\text{cel}}$ (lo que M5 llama penetración digital $D_{d,t}$).
- Clase: exógeno (llegada).
- Rezago: Contemporáneo.
- Qué da: nada en M7: el término es de M5.
- Parámetros: ninguno en M7.
- Valida con: `ide-paro-21n-2019`, `ide-paro-nacional-2021`.
- Prueba: Es de M5.
- Nota: Se deja en M5: la curva de umbrales con la distribución medida da elasticidades menores que 1 (0,27 en el ejercicio propio, con $\pi_0 = 0{,}005$, $\pi_{1/2} = 0{,}1$, empuje de 0,002, $A = 0{,}4$ y $h = 0{,}3$, todos supuestos) y no reproduce el 1,9: los umbrales dicen si hay cascada; la evidencia dice cuánto.

**T4 · Iglesias en redes y emisoras** (cruce `tecnologia.religion`, sin entrada en la matriz; solidez: sin evidencia)

$$
\beta^{\text{tec}}_{E}  g_{\text{tec},E}, \qquad g_{\text{tec},E} = \frac{N^{\text{red}}_{d,t} - \bar N^{\text{red}}_{\text{base}}}{\text{sd}_{\text{base}}\left(N^{\text{red}}\right)}\quad \text{(capa en logaritmo de M7.10)}
$$

- Canal: Las iglesias crecen o se movilizan por redes y emisoras (135 emisoras con concesionario de nombre religioso en 2026, conteo aproximado).
- Clase: exógeno (llegada).
- Rezago: Sin dato.
- Qué da: intervalo simétrico marcado «sin evidencia».
- Parámetros: $\beta^{\text{tec}}_{E}$ = 0 (−0,061 a 0,061), unidades de ln por desviación estándar de $N^{\text{red}}$ entre departamentos del año base; peldaño 5, sin evidencia.
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Sin prueba: no hay serie de afiliación por cobertura de internet.
- Nota: Intervalo de su clase, como R4 y G4. Lo cerraría la afiliación por cobertura de internet en LAPOP o en el Latinobarómetro por región.

### Terceros

Semiendógena: la fecha la pone el tercero, el efecto depende de lo que hace el país. Aquí entran la justicia extranjera, la cooperación y las ONG, las redes religiosas externas y las plataformas globales.

**R1 · Revelación externa y percepción de corrupción** (cruce `terceros.opinion`; solidez: baja)

$$
\beta_{G,\text{rev}}  g_{\text{rev}} = \theta^{\text{rev}}_{G}  R^{\text{rev}}_{t-1}
$$

- Canal: Una revelación que viene de afuera (el acuerdo de culpabilidad de Odebrecht ante la justicia de EE. UU., dic-2016) baja la confianza en partidos, Congreso y gobierno: eso es de M6 (M6.13 y M6.14). Aquí solo entra lo que hace con la percepción de corrupción ($G$), que lee la memoria de revelaciones de M6 ($R_{t}$ en M6.14; aquí $R^{\text{rev}}$, para no confundirla con la afiliación agregada $R_{j,d,t}$).
- Clase: semiendógeno (la fecha la fija la justicia extranjera; los hitos locales dependen de la colombiana).
- Rezago: Un año: lee la memoria de M6 del año anterior (M6 hoy no la publica: ver «Entradas»).
- Qué da: intervalo simétrico marcado «sin evidencia».
- Parámetros: $\theta^{\text{rev}}_{G}$ = 0 (−0,1 a 0,1), fracción de $G$ por unidad de memoria de revelaciones; peldaño 5, sin evidencia.
- Valida con: `ter-odebrecht-acuerdo-eeuu-2016-12`, `ter-odebrecht-capturas-2017-01`, «más de la mitad o todos los políticos son corruptos» de LAPOP 2016 y 2018 (74,9 % y 75,8 %; otro ítem, no $G$).
- Prueba: Informativa: el ítem de LAPOP no se mueve (+0,9 puntos, −3,4 a +5,2), dentro del intervalo; $G$ no tiene dato de 2016.
- Nota: La caída de la confianza en partidos y gobierno (−6,2 y −6,9 a seis meses, sin rastro a los dieciocho) valida a M6. La otra mitad de la casilla, la opinión sobre EE. UU. y Venezuela y la descertificación, no son creencias de M7: M6 las lleva como evento.

**R2 · Cooperación y ONG** (cruce `terceros.sociedad`; solidez: baja)

$$
\text{Org}^{\text{rec}}_{d,t} = \text{Org}^{\text{rec}}_{0,d} + a^{\text{AOD}}  \omega^{\text{AOD}}_{d}  \text{AOD}_{t-1}, \qquad p_{k,d,t} \ni \beta^{\text{ext}}_{k}  X_{k,d,t}
$$

- Canal: La ayuda canalizada por ONG financia organizaciones de víctimas y de derechos (recursos que lee M8) y es influencia externa en la difusión de sus agendas (M7.17).
- Clase: semiendógeno.
- Rezago: Un año (ciclo de la cooperación).
- Qué da: exploración, sin cifra para decidir.
- Parámetros: $a^{\text{AOD}}$ = sin cifra, recursos por millón de USD de ayuda; peldaño 5, sin evidencia (sin cifra); $\text{Org}^{\text{rec}}_{0,d},\ \omega^{\text{AOD}}_{d}$ = sin cifra, millones de USD; fracción; peldaño 5, sin evidencia (sin cifra); $\beta^{\text{ext}}_{k}$ = sin cifra, por año por unidad de $X_{k,d,t}$ (0 a 1); peldaño 5, sin evidencia (sin cifra).
- Valida con: `ter-caida-aod-2023`, `ter-cierre-usaid-2025`.
- Prueba: Informativa: no hay serie de recursos por departamento.
- Nota: Ayuda oficial neta de 1.885 millones de USD (2022) a 1.031 (2023) y 727 según la APC (2024). Sin efecto de la clase y sin serie: exploración (excepción a la regla 5).

**R3 · Plataformas globales** (cruce `terceros.medios`; solidez: baja)

$$
s^{\text{red}}_{t} = s^{\text{red,obs}}_{t} + \beta^{\text{plat}}  \text{plat}_{t}
$$

- Canal: Las decisiones de las plataformas extranjeras (algoritmos, retiro de noticias) cambian quién se informa por redes y con qué confianza (34 % confía en las noticias en 2024 y 25 % en 2026); $\text{plat}_t$ vale 1 en un año con una decisión así.
- Clase: semiendógeno.
- Rezago: Sin dato.
- Qué da: intervalo simétrico marcado «sin evidencia».
- Parámetros: $\beta^{\text{plat}}$ = 0 (−0,11 a 0,11), fracción por año con una decisión ($\text{plat}_t = 1$); peldaño 5, sin evidencia; $s^{\text{red}}_{t}$ = sin valor central (0,61 a 0,72), fracción (bajo = 2024, alto = 2022; no es incertidumbre; en escenarios, trayectoria entre los dos); peldaño 1, entrada.
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Sin prueba: no hay serie de decisiones de plataforma; en escenarios, M10 fecha la decisión.
- Nota: Para no contar dos veces, la penetración de las plataformas es del canal de tecnología; aquí entra solo lo que decide el tercero. Intervalo por el mayor cambio de la propia serie (regla de esta sección).

**R4 · Redes religiosas externas** (cruce `terceros.religion`, sin entrada en la matriz; solidez: sin evidencia)

$$
\beta^{\text{ter}}_{E}  g_{\text{ter},E}, \qquad g_{\text{ter},E} = \frac{X^{\text{rel}}_{d,t} - \bar X^{\text{rel}}_{\text{base}}}{\text{sd}_{\text{base}}\left(X^{\text{rel}}\right)}\quad \text{(capa en logaritmo de M7.10)}
$$

- Canal: Redes pentecostales con vínculos externos aceleran la conversión desde el catolicismo (74 % de los protestantes fueron criados católicos, «casi tres cuartas partes»).
- Clase: semiendógeno.
- Rezago: Años.
- Qué da: intervalo simétrico marcado «sin evidencia».
- Parámetros: $\beta^{\text{ter}}_{E},\ \beta^{\text{mig}}_{E}$ = 0 (−0,061 a 0,061), unidades de ln por desviación estándar de la exposición entre departamentos del año base; peldaño 5, sin evidencia.
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Sin prueba: la exposición no existe.
- Nota: No hay serie del origen ni de la financiación de las denominaciones: $X^{\text{rel}}$ no existe hoy, así que el intervalo no se puede aplicar hasta construirla.

### Ideas y movimientos

Semiendógena: la idea llega de afuera, su adopción depende del país. Es el corazón de la capa de creencias.

**I1 · Difusión de una agenda** (cruce `ideas_movimientos.opinion`; solidez: media en la casilla; lo que usa M7 es exploración)

$$
\frac{da_{k,d,c}}{dt} = r_{k,d,t}\left(M_{k,d,c,t} - a_{k,d,c}\right), \qquad M_{k,d,t} = \text{clip}_{[0,1]}\left(M_{0,k,d} + \sum_{e} \gamma_{k,e}  \mathbf{1}[t \ge t_{e}]\right)
$$

- Canal: Una agenda nueva gana adeptos por exposición y por imitación hasta un techo que mueven las normas y los eventos; las cohortes jóvenes tienen techos más altos.
- Clase: semiendógeno (la idea llega de afuera; su adopción depende del país).
- Rezago: Escalones de 5 a 7 años; cohortes en décadas.
- Qué da: exploración, sin cifra para decidir.
- Parámetros: $p_{0}$ = 0,03 (0 a 0,06), por año (tiempo continuo, sin verificar en el original); peldaño 5, supuesto (genérico de otro dominio); $q_{0}$ = 0,38 (0 a 0,76), por año (tiempo continuo, sin verificar en el original); peldaño 5, supuesto (genérico de otro dominio); $\gamma_{k,e},\ \gamma^{O}_{k,e}$ = sin cifra, fracción de techo por evento; peldaño 5, sin evidencia (sin cifra); $\delta^{\text{coh}}_{k}$ = 0,1 (0,09 a 0,13), fracción: brecha entre 18-29 años y 30 o más en un solo corte (2023); en M7.19 se divide por $\bar\Delta^{\text{edad}}$; peldaño 3, supuesto; $\delta^{\text{coh}}_{k'}$ = sin valor central (0 a 0,13), fracción; peldaño 5, sin evidencia; $M_{0,k,d},\ M^{O}_{0,k,d}$ = sin valor central, fracción de adultos; peldaño 5, rango de sensibilidad.
- Valida con: `ide-su-214-matrimonio-2016`, `ide-c-055-2022`, `ide-plebiscito-2016`, `ide-contramovimientos-derechos-2015-2024`.
- Prueba: V8 (orden del crecimiento de las agendas frente a los motivos del CINEP) y V9 (fecha del escalón de la contraagenda).
- Nota: Ninguna idea colombiana tiene $p$ y $q$ estimados: exploración (peldaño 5) hasta estimarlos con la serie de luchas LGBTI del CINEP o la de la WVS. Calibración anterior al corte: `ide-mandato-por-la-paz-1997`, `ide-eflac-bogota-1981`.

**I2 · Quiebres del apoyo a la democracia** (cruce `ideas_movimientos.opinion`; solidez: media)

$$
\hat x_{D,t+1} \mathrel{+}= \Delta^{\text{q}}_{D,e}  \mathbf{1}[t+1 = t_{e}], \qquad e \in \lbrace \text{ruptura},\ \text{alternancia}\rbrace
$$

- Canal: Las rupturas de élites y las alternancias mueven en escalón el apoyo a la democracia, y el salto decae con $\lambda_D$. Los golpes de los estallidos a la confianza los pone M6 (M6.11).
- Clase: semiendógeno.
- Rezago: Modo histórico: la fecha del evento. Escenarios: un año, porque la alternancia la da M5 el año anterior (M7 corre antes que M5).
- Qué da: cifra con dato o estudio.
- Parámetros: $\Delta^{\text{q}}_{D,2016}$ = −0,219, fracción; peldaño 1, entrada (evento con fecha); $\Delta^{\text{q}}_{D,\text{alt}}$ = 0,04 (0 a 0,08), fracción; decae con $\lambda_D$; peldaño 3, ancla.
- Valida con: prospectiva de 2027-2028 del apoyo a la democracia (V10).
- Prueba: Prospectiva: acierta si, tras la próxima alternancia, el apoyo a la democracia de la primera ola posterior sube entre 0 y 0,08; falla si queda fuera.
- Nota: En modo histórico el quiebre de 2016 es un dato con fecha y no se valida con él mismo. En escenarios la alternancia la da M5 (que hoy publica su resultado electoral a M8 y M10, no a M7) y una ruptura de élites solo entra si el escenario de M10 la pone con fecha: con un solo caso (2016) no hay frecuencia para sortearla. La vida media del salto no tiene dato.

**I3 · Agenda en redes** (cruce `ideas_movimientos.medios`; solidez: baja)

$$
p_{k,d,t} = p_{0} + \beta^{\text{med}}_{k}  N^{\text{red}}_{d,t} + \beta^{\text{ev}}_{k}  \text{Ev}_{k,t}
$$

- Canal: Los movimientos se organizan en redes y los eventos mediáticos suben la influencia externa de la idea.
- Clase: semiendógeno.
- Rezago: Días (dentro del año).
- Qué da: exploración, sin cifra para decidir.
- Parámetros: $\beta^{\text{med}}_{k}$ = sin cifra, por año por unidad de $N^{\text{red}}$; peldaño 5, sin evidencia (sin cifra); $\beta^{\text{ev}}_{k}$ = sin cifra, por año por evento ($\text{Ev}_{k,t} = 1$); peldaño 5, sin evidencia (sin cifra).
- Valida con: `ide-paro-nacional-2021`, `ide-ideologia-de-genero-2016`.
- Prueba: Informativa (exploración).
- Nota: Calibración anterior al corte: `ide-marcha-contra-farc-2008` (10.000 miembros en menos de tres días y 250.000 después). Sin efecto de la clase: exploración (excepción a la regla 5).

**I4 · Religión y contraagendas** (cruce `ideas_movimientos.religion`; solidez: media)

$$
\hat{\mathbf{r}}_{d,c,t+1} = \hat{\mathbf{r}}_{d,c,t}\left(\mathbf{I} + \mathbf{Q}\right), \qquad \frac{do_{k,d,c}}{dt} = r^{O}_{k,d,t}\left(M^{O}_{k,d,c,t} - o_{k,d,c}\right)
$$

- Canal: Auge evangélico y secularización por cambio de afiliación y relevo de cohortes; la contraagenda sube su techo con los mismos eventos que mueven la agenda.
- Clase: semiendógeno.
- Rezago: Décadas (cohortes); escalones con los eventos.
- Qué da: cifra con dato o estudio.
- Parámetros: $\zeta^{2014}_{C \to E}$ = 0,0044 (0,0026 a 0,0085), por año; peldaño 4, supuesto (modo histórico); $\zeta^{2014}_{C \to N}$ = 0,0015 (0,0008 a 0,0032), por año; peldaño 4, supuesto (modo histórico); $\zeta^{2014}_{E \to \cdot}$ = sin valor central (0 a 0,0504), por año; peldaño 5, sin evidencia; $\zeta^{2014}_{N \to \cdot}$ = sin valor central (0 a 0,0577), por año; peldaño 5, sin evidencia; $\zeta^{2024}_{C \to E}$ = 0,0043 (0,0024 a 0,0085), por año; peldaño 4, supuesto (escenarios desde 2026); $\zeta^{2024}_{C \to N}$ = 0,0078 (0,0047 a 0,0149), por año; peldaño 4, supuesto (escenarios desde 2026); $\zeta^{2024}_{E \to \cdot}$ = 0,024 (0,0131 a 0,0504), por año; peldaño 4, supuesto (escenarios desde 2026); $s_{E \to C}$ = sin valor central (0 a 0,4), fracción de las salidas; peldaño 4, supuesto (escenarios desde 2026); $\zeta^{2024}_{N \to E}$ = 0,0089 (0,0013 a 0,0316), por año; peldaño 4, supuesto (escenarios desde 2026); $\zeta^{2024}_{N \to C}$ = sin valor central (0 a 0,0261), por año; peldaño 4, supuesto (escenarios desde 2026); $r^{\text{crianza}}_{C}$ = sin valor central (0,5 a 0,79), fracción (bajo = afiliación actual de 18-34 años, cota inferior de su crianza; alto = crianza de todos los adultos; la protestante y ninguna u otra se reparten el resto en proporción 11 a 10); peldaño 5, rango de sensibilidad.
- Valida con: `ide-cambio-religioso-1996-2024` (tramo 2013-2024; V2), `ide-contramovimientos-derechos-2015-2024` (V9), `ide-plebiscito-2016` (V3 a V5).
- Prueba: V2: la afiliación católica queda dentro de ±3 puntos en dos de cada tres olas de 2013-2024 y con menos error que la tendencia lineal.
- Nota: Prueba de la contraagenda: un Bass de techo fijo entrenado hasta 2015 predice unos 36 actores en 2024 frente a 107 observados (Payne 2026, cálculo de hueco-choque-4); los actores son organizaciones, no la fracción $O$, y solo fechan el escalón.

**I5 · Disposición a movilizarse** (cruce `ideas_movimientos.sociedad`; solidez: media en la casilla; lo que usa M7 es exploración)

$$
W_{k,d,t}(\mathcal{M}) = \mathbf{1}[A_{k,d,t} > 0]\ A_{k,d,t}  F^{\text{umb}}\left(h  \min\left\lbrace 1,\ \frac{\mathcal{M}}{A_{k,d,t}}\right\rbrace + (1-h)  \mathcal{M} + \varphi_{k}  G_{d,t} + e_{t}\right), \qquad F^{\text{umb}}(z) = \mathbf{1}[z \ge 0]\left(\pi_{0} + (1 - \pi_{0} - \pi_{1/2})\min\lbrace 1, z\rbrace + \pi_{1/2}  \mathbf{1}[z \ge 1/2]\right)
$$

- Canal: Quien apoya la agenda se suma cuando suficientes de su grupo ya están movilizados; vivir entre adoptantes facilita la cascada. M5 lleva la protesta realizada y hoy no lee esta curva.
- Clase: semiendógeno.
- Rezago: Dentro del año.
- Qué da: exploración, sin cifra para decidir.
- Parámetros: $F^{\text{umb}}$ = forma, sin cifra; peldaño 3, ancla; $\pi_{0}$ = sin valor central (0 a 0,05), fracción; peldaño 5, rango de sensibilidad; $\pi_{1/2}$ = sin valor central (0 a 0,2), fracción; peldaño 5, rango de sensibilidad; $h$ = sin valor central (0 a 0,95), fracción; peldaño 5, rango de sensibilidad; $\varphi_{k}$ = sin cifra, fracción de umbral por unidad de $G$; peldaño 5, sin evidencia (sin cifra); $e_{t}$ = serie de datos, fracción de la población movilizada que se ve; peldaño 5, entrada (de M5).
- Valida con: `ide-paro-21n-2019`, `ide-paro-nacional-2021`, composición del CINEP 2011-2019 (`cinep-bdls-luchas-sociales`).
- Prueba: Informativa: M5 no lee la curva, y la participación del modelo depende de $\pi_0$ y $\pi_{1/2}$, que son supuestos; no se contrasta con el 0,4 % del 21N.
- Nota: Con $\pi_0 = 0{,}005$, $\pi_{1/2} = 0{,}1$ y un empuje de 0,002 (supuestos) la participación va de 0,17 % a 1,15 % de la población (elasticidad al empuje de 0,27); con $\pi_{1/2} = 0$ hay un solo punto fijo, y con $\pi_{1/2}$ de 0,1 o 0,2 aparecen tres desde $h = 0{,}9$, o desde $h$ de 0,3 a 0,6 con $A$ de 0,6 a 0,8 (cálculo propio). La masa crítica de 25 % (Centola y otros 2018, laboratorio) solo sirve de contraste de forma: no entra como parámetro.

### Naturaleza

Exógena. En creencias y religión no hay efecto distinguible de cero con datos colombianos: todo es intervalo.

**N1 · Desastres y apoyo a la democracia** (cruce `natural.opinion`; solidez: baja; marca: sin evidencia)

$$
\beta_{D,\text{nat}}  g_{\text{nat}} = \frac{\beta^{\text{nat}}_{D}}{100} \sum_{t'=t-3}^{t} \frac{\min\left\lbrace \text{damn}_{d,t'}/N_{d,t'},\ \bar s^{\text{nat}}\right\rbrace}{0{,}1}
$$

- Canal: La respuesta del Estado a los damnificados puede mover la opinión sobre el sistema; su efecto en la confianza es de M6 (M6.13). La exposición se acota al mayor valor de la muestra que fijó el ancho ($\bar s^{\text{nat}}$, por calcular).
- Clase: exógeno.
- Rezago: 0 a 3 años.
- Qué da: intervalo simétrico marcado «sin evidencia».
- Parámetros: $\beta^{\text{nat}}_{D}$ = 0 (−5,5 a 5,5), puntos de la escala 0-100 (0,055 de fracción) por +10 pp de población damnificada en los últimos 0 a 3 años; peldaño 5, sin evidencia.
- Valida con: `nat-sismo-choco-2026` (prospectiva V10, con la LAPOP o el Latinobarómetro de 2027 si traen los departamentos golpeados).
- Prueba: V10: acierta si el cambio del apoyo a la democracia en los departamentos golpeados por el sismo de 2026, frente a los demás, cae dentro del intervalo; si las encuestas de 2027 no traen esos departamentos, no se evalúa.
- Nota: Anclaje (fijaron el ancho y no prueban este canal): `nat-nina-2010-2011`, `nat-ola-invernal-2010-2011-rud-departamentos`. LAPOP no tiene Chocó ni La Guajira en 2008-2014. El mismo intervalo de clase va a $J$, $G$, $P^{\text{ciu}}$ y $A^{\text{mig}}$ (tabla de creencias × familias).

**N2 · Desastres y afiliación** (cruce `natural.religion`; solidez: baja; marca: sin evidencia)

$$
\beta^{\text{nat}}_{E}  g_{\text{nat},E}, \qquad g_{\text{nat},E} = \sum_{t'=t-6}^{t} \frac{\text{damn}_{d,t'}/N_{d,t'}}{0{,}1}\quad \text{(capa en puntos de M7.10)}
$$

- Canal: Las iglesias median la ayuda y pueden ganar fieles tras un desastre.
- Clase: exógeno.
- Rezago: 0 a 6 años (la medición usa las rondas de 2011 a 2017).
- Qué da: intervalo simétrico marcado «sin evidencia».
- Parámetros: $\beta^{\text{nat}}_{E}$ = 0 (−5 a 5), puntos porcentuales por +10 pp de población damnificada en los últimos 0 a 6 años (se dividen por 100 en M7.10); peldaño 5, sin evidencia.
- Valida con: `nat-sismo-choco-2026` (prospectiva V10).
- Prueba: V10, como N1, con la afiliación evangélica.
- Nota: LAPOP y el Latinobarómetro dan signos contrarios en los evangélicos tras La Niña de 2010-2011.

**N3 · Damnificados y organizaciones** (cruce `natural.sociedad`; solidez: baja)

$$
\Delta \text{Org}_{d,t} = a^{\text{nat}}  \text{damn}_{d,t}
$$

- Canal: La reconstrucción da recursos a las organizaciones que la ejecutan (31 gerencias zonales a cargo de ONG en el FOREC).
- Clase: exógeno.
- Rezago: Mismo año.
- Qué da: exploración, sin cifra para decidir.
- Parámetros: $a^{\text{nat}}$ = sin cifra, entidades por 100.000 habitantes, por damnificado; peldaño 5, sin evidencia (sin cifra).
- Valida con: `nat-sismo-choco-2026`.
- Prueba: Informativa (exploración).
- Nota: Sin magnitud y sin serie por departamento: exploración (excepción). Entradas: 3.219.239 damnificados en 2010-2011 y 486.917 en el sismo de 2026 (prensa que cita a la UNGRD, `terremoto-2026-balance-prensa`).

**N4 · Desastres y medios** (cruce `natural.medios`, sin entrada en la matriz; solidez: sin evidencia)

$$
\Delta C^{\text{med}}_{d,t} = \beta^{\text{nat}}_{\text{med}}  \frac{\text{damn}_{d,t}}{N_{d,t}}
$$

- Canal: Un desastre visible concentra la cobertura y sube la detección de fallas.
- Clase: exógeno.
- Rezago: Sin dato.
- Qué da: exploración, sin cifra para decidir.
- Parámetros: $\beta^{\text{nat}}_{\text{med}}$ = sin cifra, índice por unidad de damnificados sobre población; peldaño 5, sin evidencia (sin cifra).
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Sin prueba.
- Nota: Sin efecto de la clase y sin serie de $C^{\text{med}}$: exploración (excepción). Lo cerraría la cobertura de Armero, de La Niña de 2010-2011 y del sismo de 2026.

### Salud

Exógena. La pandemia no se separa del estallido de 2019-2021 en ninguna encuesta: todo es intervalo.

**S1 · Pandemia y apoyo a la democracia** (cruce `sanitario.opinion`; solidez: baja; marca: sin evidencia)

$$
\beta_{D,\text{san}}  g_{\text{san}} = \frac{\beta^{\text{san}}_{D}}{100}  \mathbf{1}[\text{pandemia}_{t}]
$$

- Canal: Las dos encuestas muestran caídas del apoyo a la democracia (−8,5 puntos porcentuales en el Latinobarómetro, nov-2020; −6,2 puntos de la escala 0-100 en LAPOP, antes del paro de 2021), negativas y con intervalos que excluyen cero, pero que no se separan de las protestas de 2020. El efecto en la confianza es de M6.
- Clase: exógeno.
- Rezago: Contemporáneo.
- Qué da: intervalo simétrico marcado «sin evidencia».
- Parámetros: $\beta^{\text{san}}_{D}$ = 0 (−13,1 a 13,1), puntos porcentuales (0,131 de fracción) durante la pandemia; peldaño 5, sin evidencia.
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Informativa: la caída observada mezcla la pandemia con las protestas.
- Nota: El ancho es el del IC de la misma creencia (regla de esta sección); el de la casilla, ±7,3 de la confianza en el gobierno, va a las demás creencias. Anclaje: `san-covid-19-2020-2022`, `ide-confianza-lapop-2021-antes-y-durante-paro`, `ide-caida-confianza-2019-2023`. El salto de la aprobación en 2020 (+18,3 puntos, EAD) es de M5.

**S2 · Pandemia y afiliación** (cruce `sanitario.religion`; solidez: baja; marca: sin evidencia)

$$
\beta^{\text{san}}_{E}  \mathbf{1}[\text{pandemia}_{t}]\quad \text{(capa en puntos de M7.10)}
$$

- Canal: Cultos cerrados y paso al culto virtual.
- Clase: exógeno.
- Rezago: Contemporáneo; la medición abarca dos años (2019-2021 en la ECP).
- Qué da: intervalo simétrico marcado «sin evidencia».
- Parámetros: $\beta^{\text{san}}_{E}$ = 0 (−5,6 a 5,6), puntos porcentuales durante la pandemia (se dividen por 100 en M7.10); peldaño 5, sin evidencia.
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Informativa.
- Nota: La ECP y el Latinobarómetro se contradicen; «ninguna» sigue su tendencia previa (+0,9 puntos al año en 2015-2018). Anclaje: `san-religion-ecp-lb-2018-2023`.

**S3 · Agravio por la pobreza (dueño M5)** (cruce `sanitario.sociedad`; solidez: baja)

- Canal: Dueño M5: la pobreza que deja la pandemia sube el agravio económico (M5.12) y baja el umbral de la protesta del año siguiente; M7 no lo duplica. La percepción de corrupción $G$ de M7 es otra cosa, y M5 hoy no la lee.
- Clase: exógeno.
- Rezago: Un año (2020 → 2021).
- Qué da: nada en M7: el término es de M5.
- Parámetros: ninguno en M7.
- Valida con: `ide-paro-nacional-2021`, `san-covid-19-2020-2022`.
- Prueba: Es de M5.
- Nota: El agravio objetivo (pobreza) lo lee M5 de M2.

**S4 · Pandemia y medios** (cruce `sanitario.medios`, sin entrada en la matriz; solidez: sin evidencia)

$$
\Delta C^{\text{not}}_{t} = \beta^{\text{san}}_{\text{not}}  \mathbf{1}[\text{pandemia}_{t}]
$$

- Canal: Desinformación y más audiencia de noticias.
- Clase: exógeno.
- Rezago: Sin dato.
- Qué da: intervalo simétrico marcado «sin evidencia».
- Parámetros: $\beta^{\text{san}}_{\text{not}}$ = 0 (−0,07 a 0,07), fracción durante la pandemia; peldaño 5, sin evidencia.
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Informativa: el ancho sale de la propia serie.
- Nota: Sin efecto de la clase: intervalo por el mayor cambio de la propia serie (regla de esta sección). Lo cerraría el Reuters DNR de 2020-2021.

### Migración

Exógena el éxodo; propia la regularización; semiendógeno el desplazamiento interno, que lo genera M4. En M7 casi todo es contabilidad de población.

**G1 · Población migrante** (cruce `migratorio.sociedad`; solidez: baja)

$$
V_{d,c,t} = \omega^{V}_{d,t}  \omega^{V,c}_{t}  V_{t}, \qquad N_{d,c,a,t} \ni \Delta V_{d,c,a,t}
$$

- Canal: Los migrantes son población nueva, con menos derechos al inicio; la regularización los integra.
- Clase: exógeno (el éxodo) y propio (la regularización).
- Rezago: Mismo año.
- Qué da: dato disponible, parámetro por construir.
- Parámetros: $\omega^{V}_{d,t}$ = serie de datos, fracción del stock nacional; peldaño 1, entrada; $\omega^{V,c}_{t}$ = serie de datos, fracción del stock nacional; peldaño 1, entrada.
- Valida con: `mig-exodo-venezolano-2015-2024`, `mig-etpv-2021-2023`.
- Prueba: Identidad: la suma de los departamentos iguala el stock nacional de M1.
- Nota: Contabilidad (peldaño 1): 2.808.905 venezolanos presentes el 31-jul-2024. El reparto por departamento solo está verificado para julio-agosto de 2024: dato disponible, parámetro por construir para 2017-2023.

**G2 · Actitud hacia los migrantes** (cruce `migratorio.opinion`; solidez: baja)

$$
A^{\text{mig}}_{d,c,t} = \hat A^{\text{mig}}_{d,c,t} + \beta^{\text{mig}}  \frac{V_{d,t}/N_{d,t}}{\max_{d}\left(V/N\right)_{2024}}
$$

- Canal: Una mayoría ve a los migrantes como daño y a la vez apoya su acceso a salud y escuela.
- Clase: exógeno.
- Rezago: Sin dato.
- Qué da: exploración, sin cifra para decidir.
- Parámetros: $\beta^{\text{mig}}$ = sin cifra, fracción por unidad de $V/N$ normalizada; peldaño 5, sin evidencia (sin cifra).
- Valida con: `mig-actitud-venezolanos-lapop-lb-2018-2024`, `mig-exodo-venezolano-2015-2024`.
- Prueba: Signo: el rechazo sube de 2018 a 2021 (14,8 % a 24,6 %) y baja en 2023 (21,0 %); con tres olas, informativa.
- Nota: Niveles sin coeficiente: exploración (excepción). La serie de LAPOP valida, así que no puede fijar el ancho.

**G3 · Encuadre en los medios** (cruce `migratorio.medios`; solidez: baja)

$$
\Delta A^{\text{mig}}_{d,c,t} = \beta^{\text{enc}}  \text{enc}_{t}
$$

- Canal: La prensa ligó al principio la violencia de las protestas de 2019-2021 con la migración y cambió el foco después; $\text{enc}_{t}$ es la fracción de la cobertura que liga migración y violencia (sin serie).
- Clase: exógeno.
- Rezago: Semanas.
- Qué da: exploración, sin cifra para decidir.
- Parámetros: $\beta^{\text{enc}}$ = sin cifra, fracción por unidad de $\text{enc}_t$ (0 a 1); peldaño 5, sin evidencia (sin cifra).
- Valida con: `ide-paro-21n-2019`, `ide-paro-nacional-2021`, `mig-exodo-venezolano-2015-2024`.
- Prueba: Informativa.
- Nota: Sin parámetros (Ciesielski y Hormaza 2024) y sin serie del encuadre: exploración (excepción).

**G4 · Migración y afiliación** (cruce `migratorio.religion`, sin entrada en la matriz; solidez: sin evidencia)

$$
\beta^{\text{mig}}_{E}  g_{\text{mig},E}, \qquad g_{\text{mig},E} = \frac{V_{d,t}/N_{d,t} - \overline{(V/N)}_{\text{base}}}{\text{sd}_{\text{base}}(V/N)}\quad \text{(capa en logaritmo de M7.10)}
$$

- Canal: Las iglesias acogen migrantes y pueden ganar fieles.
- Clase: exógeno.
- Rezago: Años.
- Qué da: intervalo simétrico marcado «sin evidencia».
- Parámetros: $\beta^{\text{ter}}_{E},\ \beta^{\text{mig}}_{E}$ = 0 (−0,061 a 0,061), unidades de ln por desviación estándar de la exposición entre departamentos del año base; peldaño 5, sin evidencia.
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Sin prueba.
- Nota: Lo cerraría la afiliación de los venezolanos en la ECP.

**G5 · Desplazamiento interno (lo genera M4)** (cruce `migratorio.territorio`, dueño M4; solidez: media)

$$
\Delta \text{desp}^{\text{llega}}_{d,t} = \sum_{o} \Omega^{\text{desp}}_{o \to d}  \Delta \text{desp}^{\text{sale}}_{o,t}, \qquad N_{d,c,a,t} \ni \sum_{t' \le t-1} s_{c,t',t}\left(\Delta \text{desp}^{\text{llega}}_{d,c,a,t'} - \Delta \text{desp}^{\text{sale}}_{d,c,a,t'}\right), \qquad U_{d,t}\ \text{con}\ \kappa^{\text{urb}},\ \kappa^{\text{sale}}
$$

- Canal: M4 simula la violencia y genera el desplazamiento por origen; M7 reparte las llegadas con la matriz origen-destino del RUV y reubica la población y la urbanización. La violencia no entra otra vez como choque.
- Clase: semiendógeno (el desplazamiento interno; la clase «exógeno» de la casilla de la matriz es la de la migración venezolana).
- Rezago: Un año: M4 corre después de M7 y entrega el desplazamiento del año anterior.
- Qué da: dato disponible, parámetro por construir.
- Parámetros: $\Omega^{\text{desp}}_{o \to d}$ = fijado por regla, fracción de las salidas de $o$ (las filas suman 1); peldaño 1, regla (por construir); $\kappa^{\text{urb}}$ = sin valor central (0 a 1), fracción; peldaño 5, rango de sensibilidad; $\kappa^{\text{sale}}$ = sin valor central (0 a 1), fracción; peldaño 5, rango de sensibilidad.
- Valida con: conservación de la población (identidad de la sección 2.8 de la arquitectura); la prueba del desplazamiento es de M4, con el RUV de 2013-2026.
- Prueba: Identidad: el desplazamiento interno no cambia la población nacional.
- Nota: Pico de 810.350 desplazados en 2002 (RUV). Las llegadas registradas son 1.001.596 frente a 10,8 millones de salidas: el destino es el de las registradas. `mig-desplazamiento-interno-1985-2026` fijó el crecimiento y el decaimiento en M4 (anclaje) y no valida aquí. Dato disponible, parámetro por construir.

### Economía mundial

Exógena en el precio; el desempleo con que llega a M7 lo calcula M2. Una sola cifra, de Brasil, en religión.

**E1 · Recesión regional y afiliación evangélica** (cruce `economico_externo.religion`; solidez: media)

$$
\beta^{\text{eco}}_{E}  g_{\text{eco},E}, \qquad g_{\text{eco},E} = \tilde S^{\text{eco}}_{d,t}  \min\left\lbrace 1,\ \frac{t - t_{0} + 1}{L}\right\rbrace\quad \text{(capa en logaritmo de M7.10)}
$$

- Canal: Un choque económico regional aumenta la afiliación pentecostal (Brasil, años noventa). $\tilde S^{\text{eco}}$ es el choque acumulado desde el inicio del episodio ($t_0$), en desviaciones estándar entre departamentos; el efecto llega completo en $L = 9$ años y no se suma año tras año.
- Clase: exógeno.
- Rezago: Años: entra de forma lineal en 9 años (el lapso entre los censos del estudio).
- Qué da: cifra con dato o estudio.
- Parámetros: $\beta^{\text{eco}}_{E}$ = 0,061 (0 a 0,122), unidades de ln (0,061 ≈ 6,1 %) por desviación estándar del choque regional acumulado en el episodio; entra de forma lineal en $L$ años; peldaño 3, ancla; $L$ = 9, años; peldaño 5, regla.
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Sin prueba en Colombia: solo ancla. El análogo con 23 olas del Latinobarómetro incluye cero.
- Nota: M1 publica el precio por exposición en logaritmo a M3 y M4, no esta escala: falta en su contrato. Calibración: `ide-cambio-religioso-1996-2024` hasta 2012. Lo cerraría la crisis del café de 1997-2003 por municipio frente a la afiliación por región.

**E2 · Recesión y apoyo a la democracia** (cruce `economico_externo.opinion`; solidez: baja; marca: sin evidencia)

$$
\beta_{D,\text{eco}}  g_{\text{eco}} = \frac{\beta^{\text{eco}}_{D}}{100}\left(\text{clip}_{[8{,}6;\ 20{,}5]}\left(U_{t-1}\right) - \bar U\right)
$$

- Canal: La recesión baja la satisfacción con la democracia y quizá el apoyo; su efecto en la confianza es de M6.
- Clase: exógeno (el precio); el desempleo lo calcula M2.
- Rezago: Un año, por el orden del paso (M2 corre después de M7); la matriz lo mide con el desempleo del año de la ola, así que la comparación con cada ola se corre un año.
- Qué da: intervalo simétrico marcado «sin evidencia».
- Parámetros: $\beta^{\text{eco}}_{D}$ = 0 (−3,9 a 3,9), puntos porcentuales (0,039 de fracción) por punto de desempleo sobre $\bar U$; peldaño 5, sin evidencia; $\bar U$ = 13,2 (8,6 a 20,5), % de la fuerza laboral (central = media de 1996-2012; bajo y alto = mínimo y máximo de 1996-2024, el soporte de la regresión que fijó el ancho; no es incertidumbre); peldaño 1, entrada.
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Informativa: el ancho sale de la misma serie del Latinobarómetro.
- Nota: El desempleo se acota al soporte de la regresión que fijó el ancho (8,6 % a 20,5 % en 1996-2024), y $\bar U$ es la media de 1996-2012 (13,2 %). En primeras diferencias el ancho sería ±2,4 y el signo cambia. Anclaje: `eco-petroleo-1998-2000`, `eco-contagio-1998-1999`, `eco-crisis-financiera-global-2008-2009`.

**E3 · Ciclo y medios** (cruce `economico_externo.medios`, sin entrada en la matriz; solidez: sin evidencia)

$$
\Delta C^{\text{med}}_{d,t} = \beta^{\text{eco}}_{\text{med}}  \tilde S^{\text{eco}}_{t}
$$

- Canal: La pauta y la propiedad de los medios siguen el ciclo económico.
- Clase: exógeno.
- Rezago: Sin dato.
- Qué da: exploración, sin cifra para decidir.
- Parámetros: $\beta^{\text{eco}}_{\text{med}}$ = sin cifra, índice por desviación estándar del choque; peldaño 5, sin evidencia (sin cifra).
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Sin prueba.
- Nota: Sin efecto de la clase y sin serie de $C^{\text{med}}$: exploración (excepción); lo cerrarían los ingresos publicitarios por año (CRC).

**E4 · Precios y paros (dueño M5)** (cruce `economico_externo.sociedad`; solidez: baja)

- Canal: Dueño M5: las caídas de precios agrícolas detonan paros sectoriales (2013) y la carestía, paros cívicos (1977).
- Clase: exógeno.
- Rezago: Meses.
- Qué da: nada en M7: el término es de M5.
- Parámetros: ninguno en M7.
- Valida con: no queda evento de validación (los que hay fijaron el intervalo o no existen).
- Prueba: Es de M5.
- Nota: Eventos de calibración de M5: `ide-paros-2013`, `ide-paro-civico-1977`, `eco-ruptura-pacto-cafetero-1989`.

### Creencias × familias

Cada casilla dice qué término mueve esa creencia con esa familia de choque. Las casillas sin término propio usan la exposición de su familia: cobertura 3G (0 a 1), memoria de revelaciones de M6 del año anterior, damnificados sobre población en los últimos 0 a 3 años, el indicador de pandemia y el desempleo del año anterior sobre $\bar U$ (acotado a 8,6-20,5 %). Los términos sin evidencia de cada fila juntos no pasan del tope de la última columna.

| Creencia | Tecnología | Terceros | Ideas y movimientos | Naturaleza | Salud | Migración | Economía mundial | Tope conjunto $\Delta^{\max}$ |
|---|---|---|---|---|---|---|---|---|
| $D$ (apoyo a la democracia) | intervalo de clase: ±0,10 por unidad de cobertura 3G ($\beta^{\text{tec}}_{k}$) | intervalo de clase: ±0,10 por unidad de $R^{\text{rev}}$ ($\beta^{\text{ter}}_{k}$) | I2 (cifra) | N1 (intervalo ±0,055) | S1 (intervalo ±0,131) | exploración: la casilla de la matriz no tiene ancho (excepción) | E2 (intervalo ±0,039 por punto) | 0,219 |
| $J$ (tolerancia) | intervalo de clase: ±0,10 por unidad de cobertura 3G ($\beta^{\text{tec}}_{k}$) | intervalo de clase: ±0,10 por unidad de $R^{\text{rev}}$ ($\beta^{\text{ter}}_{k}$) | no aplica: lo lleva M6.17 ($A^{\text{idea}}$ convierte los tipos) | intervalo de clase: ±0,055 por +10 pp de damnificados ($\beta^{\text{nat}}_{k}$) | intervalo de clase: ±0,073 ($\beta^{\text{san}}_{k}$) | exploración: la casilla de la matriz no tiene ancho (excepción) | intervalo de clase: ±0,039 por punto de desempleo ($\beta^{\text{eco}}_{k}$) | 0,065 |
| $G$ (percepción de corrupción) | T2 (cifra) | R1 (intervalo ±0,10) | exploración: el único ancho de la clase, el escalón de la WVS, calibra (excepción) | intervalo de clase: ±0,055 por +10 pp de damnificados ($\beta^{\text{nat}}_{k}$) | intervalo de clase: ±0,073 ($\beta^{\text{san}}_{k}$) | exploración: la casilla de la matriz no tiene ancho (excepción) | intervalo de clase: ±0,039 por punto de desempleo ($\beta^{\text{eco}}_{k}$) | 0,217 |
| $P^{\text{ciu}}$ (polarización) | intervalo de clase: ±0,10 por unidad de cobertura 3G ($\beta^{\text{tec}}_{k}$) | intervalo de clase: ±0,10 por unidad de $R^{\text{rev}}$ ($\beta^{\text{ter}}_{k}$) | exploración: el único ancho de la clase, el escalón de la WVS, calibra (excepción) | intervalo de clase: ±0,055 por +10 pp de damnificados ($\beta^{\text{nat}}_{k}$) | intervalo de clase: ±0,073 ($\beta^{\text{san}}_{k}$) | exploración: la casilla de la matriz no tiene ancho (excepción) | intervalo de clase: ±0,039 por punto de desempleo ($\beta^{\text{eco}}_{k}$) | 0,124 |
| $A^{\text{mig}}$ (rechazo a los migrantes) | intervalo de clase: ±0,10 por unidad de cobertura 3G ($\beta^{\text{tec}}_{k}$) | intervalo de clase: ±0,10 por unidad de $R^{\text{rev}}$ ($\beta^{\text{ter}}_{k}$) | exploración: el único ancho de la clase, el escalón de la WVS, calibra (excepción) | intervalo de clase: ±0,055 por +10 pp de damnificados ($\beta^{\text{nat}}_{k}$) | intervalo de clase: ±0,073 ($\beta^{\text{san}}_{k}$) | G2 y G3 (exploración) | intervalo de clase: ±0,039 por punto de desempleo ($\beta^{\text{eco}}_{k}$) | 0,098 |

## Agendas y contraagendas (propuesta del 8-dic)

Propuesta del 8-dic a la pregunta 12 de `docs/ECUACIONES-MOTORES.md` (Edwin: «las que se propongan», de 5 a 8, cada una con su contraagenda). Reglas: (1) todas las agendas y contraagendas usan las mismas ecuaciones (M7.16 a M7.20, M7.26 y M7.27) y los mismos parámetros genéricos; (2) cada una se redacta como lo que cada lado apoya, sin nombrar partidos ni personas y sin llamar «progreso» o «atraso» a ninguno; (3) $A$ y $O$ salen de los dos extremos de la misma pregunta y lo que queda en el medio son los indiferentes ($A + O \le 1$); (4) el peldaño de la serie es el de su nivel (1: dato de encuesta o resultado electoral); la dinámica de cada agenda (p, q, escalones del techo) es peldaño 5 en todas, porque ninguna idea colombiana tiene p y q medidos; (5) «por verificar» quiere decir que no se descargó ni se leyó el cuestionario de la ronda en esta sesión: el ítem y la ronda de Colombia se confirman antes de calibrar. Las cifras entre paréntesis son las que ya están en el repositorio (WVS en frecuencias sin ponderar; LAPOP 2023 del informe).

| # | Agenda (lo que apoya) | Contraagenda (lo que apoya quien se opone) | Serie que la mide | Desde | Peldaño de la serie | Quién la lee |
|---|---|---|---|---|---|---|
| 1 | Resolver el conflicto armado por la negociación | Resolverlo por la fuerza | Apoyo a la salida negociada: ítems de LAPOP y del Observatorio de la Democracia (Uniandes), por calcular con los microdatos (`lapop-americasbarometer-colombia`, `observatorio-democracia-uniandes`); voto del plebiscito del 2-oct-2016 por municipio (Sí 49,8 %, No 50,2 %; `hdx-plebiscito-2016-municipal`); evento: Mandato por la Paz de 1997 (`ide-mandato-por-la-paz-1997`) | 2004 (LAPOP); 2016 (voto) | 1 en los niveles (los ítems, por calcular); 5 en la dinámica | M5 (voto y adherentes de movimientos); M8 (marco compartido) |
| 2 | Priorizar la protección del ambiente frente a la actividad extractiva | Priorizar la actividad extractiva frente a la protección del ambiente | WVS: prioridad entre proteger el ambiente y el crecimiento económico (ítem y olas de Colombia por verificar: 1998, 2005, 2012 y 2018); resultados de las consultas populares municipales sobre minería de 2013 a 2018 (`registraduria-historico-consultas-populares`, `dietz-2018-consultas-mineras`); motivos ambientales del CINEP (3,7 % → 7,1 % → 6,9 % de las luchas) solo para V8 | 1998 (WVS, por verificar); 2013 (consultas) | 1 en los resultados de las consultas; el ítem de WVS, por verificar; 5 en la dinámica | M5 (adherentes de movimientos); M8 (marco compartido) |
| 3 | Ampliar los derechos de las mujeres y la decisión reproductiva | Mantener los papeles de género tradicionales y restringir el aborto | Dos indicadores de la misma agenda: igualdad (LAPOP 2023: derechos de las mujeres, 71 % de 18-29 años frente a 61 % de 30 o más, informe de 2023; otras rondas por verificar) y aborto (WVS: lo justifican al menos algo 27,7 % en 1998 y 26,2 % en 2012; 2005 y 2018 por verificar); eventos: C-355 de 2006 y C-055 de 2022 (`corte-c055-2022-causa-justa`) | 1998 (WVS); 2023 (LAPOP) | 1 en los niveles (WVS en frecuencias sin ponderar); 5 en la dinámica | M5 (adherentes de movimientos); M8 (marco compartido) |
| 4 | Reconocimiento legal de las parejas y familias diversas | Mantener el modelo tradicional de familia | WVS: la homosexualidad se justifica al menos algo (37,4 % en 1998, 54,4 % en 2005, 54,5 % en 2012; 2018 por verificar); LAPOP: aprobación del matrimonio entre personas del mismo sexo (rondas de Colombia por verificar); eventos: C-577 de 2011 y SU-214 de 2016 (`corte-su214-2016-matrimonio-igualitario`) | 1998 (WVS) | 1 en los niveles; 5 en la dinámica | M5 (adherentes de movimientos); M8 (marco compartido) |
| 5 | Más sanción y transparencia frente a la corrupción | Tolerar el incumplimiento de las reglas cuando trae resultados (se mide con $J$, M7.13: no hay segunda serie) | Consulta anticorrupción del 26-ago-2018 (participación 32,06 %; fuente secundaria, el escrutinio oficial está por bajar: `consulta-anticorrupcion-2018-resultados`); percepción de corrupción $G$ de la ECP 2017-2023 (`dane-ecp-microdatos`); la contraagenda con $J$: justificar pagar un soborno (LAPOP, 2008-2023) y evadir impuestos (Latinobarómetro, 0,264 en 2023) | 2008 ($J$); 2017 ($G$); 2018 (consulta) | 1 en los niveles; 5 en la dinámica ($G$ no tiene dato antes de 2017: solo signos) | M6 ($A^{\text{idea}}$ de M6.17 y $J$ para el cumplimiento); M5 (reporte); M8 (marco compartido) |
| 6 | Ampliar el derecho a la protesta | Priorizar el orden público sobre la protesta | LAPOP: aprobación de la protesta legal (2023: 53 % de 18-29 años frente a 44 % de 30 o más, `lapop-colombia-2023-pulso-democracia`; el ítem de manifestaciones en las rondas 2004-2023, por verificar); $A$ y $O$ salen de los dos extremos de la escala | 2023 (verificado); 2004 (por verificar) | 1 en los niveles; 5 en la dinámica | M5 (movilización: $\Delta A^{\text{mov}}$ de M5.13, exploración); M8 (ola de protesta) |
| 7 | Acoger a los migrantes | Limitar su llegada y su permanencia (se mide con $A^{\text{mig}}$, M7.12: no hay segunda serie) | LAPOP: le molesta mucho o algo tener un vecino venezolano = rechazo (0,148 en 2018, 0,246 en 2021, 0,210 en 2023, pregunta de media muestra); la acogida: «no le molesta nada» de la misma pregunta (categorías por verificar) | 2018 | 1 en los niveles (sin dato antes de 2018: solo signos); 5 en la dinámica | M8 (marco compartido); reporte (M5 no la lee, pregunta 13) |
| 8 | Más autonomía territorial y étnica | Decisiones desde el nivel nacional | Resultados de las consultas populares municipales 1995-2018 (`registraduria-historico-consultas-populares`); registro de consultas previas desde 2019 (`mininterior-dancp-consulta-previa`) y de títulos colectivos (`ant-datos-abiertos-territorios-etnicos`); sin serie de actitudes verificada (un ítem de descentralización de LAPOP, por verificar) | 1995 (consultas) | 1 en los resultados; sin serie de actitudes: la agenda solo se explora; 5 en la dinámica | M4 (autonomías étnicas, variable huérfana: se la entrega M1 como serie de contexto); M5; M8 (marco compartido) |

Qué cambia frente a las siete de hoy: el aborto se une a los derechos de las mujeres (dos indicadores de una agenda, como pide el ejemplo de Edwin), y entran la acogida de migrantes y la autonomía territorial y étnica. Las agendas 5 y 7 no agregan una serie: su contraagenda es una creencia que M7 ya lleva ($J$ y $A^{\text{mig}}$), para no contar dos veces; la 8 no tiene serie de actitudes. Las series con «por verificar» se confirman en la ola 2c antes de calibrar; ninguna se descargó en esta sesión.

## Parámetros

Roles (regla 6 de la arquitectura y CHOQUES-MOTOR 6.1): **ancla** fija un parámetro y no prueba nada; **estimado** sale de un cálculo con su propia muestra y se juzga fuera de ella; **entrada** es dato o evento con fecha; **supuesto** es un valor derivado sin estimación propia; **sin evidencia** es un intervalo simétrico alrededor de cero o, si dice «sin cifra», solo exploración; **regla** es una convención fijada antes de calibrar; **rango de sensibilidad** se recorre sin estimarse. Ninguno es libre. Rangos: «bajo» es el valor numérico menor. En la columna «Neutro», «forzado» quiere decir que en neutro la variable que mueve el parámetro toma su serie observada (sección «Modo neutro»). Los vectores de Bass se muestrean juntos, nunca componente por componente.

| Símbolo | Qué es | Neutro | Bajo | Central | Alto | Unidad | Fuente | Peldaño | Rol |
|---|---|---|---|---|---|---|---|---|---|
| $\kappa^{\text{urb}}$ | Fracción de las llegadas de un contrafactual que van a cabeceras (M7.2) | 0 | 0 | — | 1 | fracción | Sin evidencia: el RUV del catálogo (`ruv-desplazamiento-municipal-datos-gov-co`, por año de ocurrencia; `uariv-ruv-cifras-victimas-por-hechos-municipal`) no da la llegada por área, y las llegadas registradas son 1.001.596 frente a 10,8 millones de salidas (9 %; matriz `migratorio.territorio`): se recorre de 0 a 1 | 5 | rango de sensibilidad |
| $\kappa^{\text{sale}}$ | Fracción de las salidas de un contrafactual que salen de cabeceras (M7.2) | 0 | 0 | — | 1 | fracción | Sin evidencia (mismo registro): se recorre de 0 a 1 | 5 | rango de sensibilidad |
| $\Omega^{\text{desp}}_{o \to d}$ | Destino de los desplazados de cada departamento de origen: reparte las llegadas de M7.1 | — | — | — | — | fracción de las salidas de $o$ (las filas suman 1) | Por construir con el RUV por municipio de llegada (`ruv-desplazamiento-municipal-datos-gov-co`, `uariv-ruv-cifras-victimas-por-hechos-municipal`). Las llegadas registradas cubren 9 % de las salidas: el reparto es el de las registradas (subregistro). M4 no publica la llegada | 1 | regla (por construir) |
| $\omega^{V}_{d,t}$ | Reparto de los migrantes venezolanos por departamento (M7.4) | — | — | — | — | fracción del stock nacional | `migracion-colombia-informe-venezolanos-2024`, Tabla 1 (Bogotá 20,97 %, Antioquia 13,82 %, Norte de Santander 11,73 %), verificado solo para julio-agosto de 2024; los informes mensuales de 2017-2023 existen y no se bajaron (F20). Antes, el reparto del censo de 2018 (`dane-cnpv2018-migrantes-retornados-venezuela`), supuesto | 1 | entrada |
| $\omega^{V,c}_{t}$ | Reparto de los migrantes venezolanos por edad (M7.4) | — | — | — | — | fracción del stock nacional | `migracion-colombia-informe-venezolanos-2024`, Tabla 3: 5-17 años 23,78 %, 18-29 años 29,31 % y 30-39 años 20,59 % (2024); las demás edades y los años anteriores, con la pirámide de los venezolanos del censo de 2018 (por calcular) | 1 | entrada |
| $\tau_{\text{FA},a}$ | Efecto de Familias en Acción en la asistencia escolar de 12 a 17 años (M7.3) | 0 | 0,052 | — | 0,101 | fracción de asistencia por unidad de cobertura (bajo = urbano, de 68,5 % a 73,7 %; alto = rural, de 46,2 % a 56,3 %; cada área usa el suyo: no es incertidumbre) | `f13-attanasio-ifs-2005-familias-en-accion`, Tabla 1 (Attanasio y otros 2005, IFS; evaluación de 2002-2003, vía T10) | 2 | ancla |
| $(p, q, \bar m)^{\text{cel}}_{2008}$ | Vector de Bass del celular entrenado hasta 2008: (0,0002; 0,674; 109,8) (M7.5) | forzado | — | — | — | por año; por año; suscripciones por 100 habitantes | `wdi-colombia-api`, ajuste propio de F17 §3.2 (rejilla en p y q con m despejado por mínimos cuadrados; $t_0$ es el año anterior al primer dato positivo). Error fuera de muestra de 13,2 puntos en 2009-2019 (una sola realización) | 1 | estimado (vector de prueba) |
| $(p, q, \bar m)^{\text{cel}}_{2019}$ | Vector de Bass del celular, ventana 1994-2019: (0,0011; 0,456; 123,9); central de los escenarios | forzado | — | — | — | por año; por año; suscripciones por 100 habitantes | `wdi-colombia-api`, ajuste propio de F17 §3.2 (rejilla en p y q con m despejado por mínimos cuadrados; $t_0$ es el año anterior al primer dato positivo). RMSE 5,9; q/p es plana en el óptimo. El 174,1 de 2024 ya supera el techo | 1 | estimado (vector central) |
| $(p, q, \bar m)^{\text{cel}}_{2024}$ | Vector de Bass del celular, ventana 1994-2024: (0,0055; 0,249; 152,2) | forzado | — | — | — | por año; por año; suscripciones por 100 habitantes | `wdi-colombia-api`, ajuste propio de F17 §3.2 (rejilla en p y q con m despejado por mínimos cuadrados; $t_0$ es el año anterior al primer dato positivo). RMSE 10,7: el rebrote de 2021-2024 deforma el ajuste (el catálogo prefiere 1994-2019) | 1 | estimado (vector alterno) |
| $(p, q, \bar m)^{\text{int}}_{2012}$ | Vector de Bass del internet entrenado hasta 2012: (0,0014; 0,321; 72,4) | forzado | — | — | — | por año; por año; % de la población | `wdi-colombia-api`, ajuste propio de F17 §3.2 (rejilla en p y q con m despejado por mínimos cuadrados; $t_0$ es el año anterior al primer dato positivo). Error fuera de muestra de 4,2 puntos en 2013-2024 (una sola realización) | 1 | estimado (vector de prueba) |
| $(p, q, \bar m)^{\text{int}}_{2019}$ | Vector de Bass del internet, ventana 1994-2019: (0,0015; 0,324; 67,1) | forzado | — | — | — | por año; por año; % de la población | `wdi-colombia-api`, ajuste propio de F17 §3.2 (rejilla en p y q con m despejado por mínimos cuadrados; $t_0$ es el año anterior al primer dato positivo). RMSE 1,0 | 1 | estimado (vector alterno) |
| $(p, q, \bar m)^{\text{int}}_{2024}$ | Vector de Bass del internet, ventana 1994-2024: (0,0025; 0,258; 77,2); central de los escenarios | forzado | — | — | — | por año; por año; % de la población | `wdi-colombia-api`, ajuste propio de F17 §3.2 (rejilla en p y q con m despejado por mínimos cuadrados; $t_0$ es el año anterior al primer dato positivo). RMSE 2,1. El 79,3 % de 2024 ya supera el techo | 1 | estimado (vector central) |
| $(p, q, \bar m)^{\text{int}}_{\text{F19}}$ | Vector de Bass del internet de F19, ventana 1994-2024: (0,004; 0,24; 78) | forzado | — | — | — | por año; por año; % de la población | `wdi-colombia-api`, ajuste propio de F19 (búsqueda en rejilla; RMSE 2,1; indicativo, sin intervalos) | 1 | estimado (vector alterno) |
| $(p, q, \bar m)^{\text{bda}}_{2012}$ | Vector de Bass de la banda ancha fija entrenado hasta 2012: (0,0025; 0,526; 10,3) | forzado | — | — | — | por año; por año; por 100 habitantes | `wdi-colombia-api`, ajuste propio de F17 §3.2 (rejilla en p y q con m despejado por mínimos cuadrados; $t_0$ es el año anterior al primer dato positivo). Error fuera de muestra de 4,6 puntos (la fibra sube el techo) | 1 | estimado (vector de prueba) |
| $(p, q, \bar m)^{\text{bda}}_{2024}$ | Vector de Bass de la banda ancha fija, ventana 2000-2024: (0,0066; 0,271; 17,5); central de los escenarios | forzado | — | — | — | por año; por año; por 100 habitantes | `wdi-colombia-api`, ajuste propio de F17 §3.2 (rejilla en p y q con m despejado por mínimos cuadrados; $t_0$ es el año anterior al primer dato positivo). RMSE 0,53 | 1 | estimado (vector central) |
| $p^{\text{nueva}}$ | Innovación de una tecnología nueva que M1 pone con fecha de escenario (M7.5) | — | 0,001 | — | 0,007 | por año | Rango de los ajustes colombianos de F17 (CHOQUES-MOTOR 4.1); previos de Brasil: celular 0,0011 e internet 0,0012 (Gewehr y otros 2019, vía CHOQUES-MOTOR 3.1). Se muestrea junto con $q$ (q/p de 40 a 400) | 4 | rango de sensibilidad |
| $q^{\text{nueva}}$ | Imitación de una tecnología nueva (M7.5) | — | 0,25 | — | 0,46 | por año | Igual que $p^{\text{nueva}}$; previos de Brasil: 0,303 (celular) y 0,337 (internet) | 4 | rango de sensibilidad |
| $\bar m^{\text{nueva}}$ | Techo de una tecnología nueva (M7.5) | — | — | — | — | la de la tecnología | Sin evidencia: lo fija el escenario de M10 con la llegada $\tau_k$ de M1 | 5 | sin evidencia (sin cifra) |
| $m^{\text{tope}}_{k}$ | Tope de la definición del techo (M7.6) | — | 100 | — | 200 | internet 100 (% de la población); banda ancha 100 y celular 200 por 100 habitantes (el rango del estado); no es incertidumbre | Regla: el máximo de cada variable en la tabla de estado | 1 | regla |
| $m^{\min}_{k}$ | Piso numérico del techo (M7.6) | — | — | 0,01 | — | fracción de $\bar m_k$ | Regla de cómputo: evita dividir por un techo casi nulo en la imitación | 5 | regla |
| $b^{y}_{k},\ b^{u}_{k},\ b^{c}_{k}$ | Coeficientes del techo frente al ingreso, la urbanización y la cobertura (M7.6) | 0 | — | — | — | unidades de logit por unidad de desvío (ln del ingreso; fracción urbana; fracción cubierta) | Sin evidencia: signo no negativo; por estimar con los paneles municipales de MinTIC de 2015-2023 (`mintic-internet-fijo-proveedor-tecnologia-2016-2023`, `mintic-cobertura-movil-centro-poblado-2015-2023`) dejando departamentos fuera, con la cobertura rezagada o instrumentada (es endógena: los operadores construyen donde hay demanda) y con la colinealidad (VIF) de ingreso, urbanización y cobertura reportada. Hasta entonces el techo móvil es exploración | 5 | sin evidencia (sin cifra) |
| $\beta^{g}_{k}$ | Aceleración de la adopción por un pulso de política: subasta, subsidio o ley (M7.6) | 0 | — | — | — | fracción por pulso ($\text{pulso}_{k,t} = 1$ en el año del evento, de M1) | Sin efecto medido de la clase (evento de calibración: `tec-plan-vive-digital-2010`) | 5 | sin evidencia (sin cifra) |
| $w_{dj}$ | Pesos de vecindad entre departamentos (M7.5 y M7.16) | — | — | — | — | fracción (filas suman 1; neutro: solo el propio departamento) | Vecindad de la DIVIPOLA y el Marco Geoestadístico Nacional del DANE, fijada por regla | 1 | regla |
| $s^{\text{red}}_{t}$ | Fracción de internautas que se informa por redes (M7.7) | — | 0,61 | — | 0,72 | fracción (bajo = 2024, alto = 2022; no es incertidumbre; en escenarios, trayectoria entre los dos) | `reuters-dnr-colombia` (encuesta en línea) | 1 | entrada |
| $w^{\text{med}}$ | Peso de cada componente del índice de capacidad de los medios (M7.8) | — | — | 0,3333 | — | fracción | Regla de pesos iguales fijada antes de calibrar, como los pesos de la utilidad de M8; no hay evidencia de pesos | 5 | regla |
| $\beta^{\text{plat}}$ | Cambio de la fracción que se informa por redes por una decisión de las plataformas: algoritmos, retiro de noticias (R3) | 0 | −0,11 | 0 | 0,11 | fracción por año con una decisión ($\text{plat}_t = 1$) | Sin efecto medido de la clase (matriz `terceros.medios`). Ancho: el mayor cambio de la propia serie entre ediciones (0,72 en 2022 a 0,61 en 2024, `reuters-dnr-colombia`), que no calibra ni valida nada más | 5 | sin evidencia |
| $\zeta^{2014}_{C \to E}$ | Tasa anual de paso de católico a evangélico o protestante, modo histórico (M7.9) | forzado | 0,0026 | 0,0044 | 0,0085 | por año | Derivada de `rel-pew-religion-latinoamerica-2014` (n = 1.508; de 92 criados católicos, unos 9,6 son protestantes: el 74 % de 13 es «casi tres cuartas partes», no la cifra exacta), con tasa constante y 25 años de exposición; el rango suma el error de muestreo (IC de 95 %, sin efecto de diseño) y una exposición de 15 a 35 años (cálculo propio). Campo de oct-2013 a feb-2014, posterior al corte, pero la pregunta es retrospectiva | 4 | supuesto (modo histórico) |
| $\zeta^{2014}_{C \to N}$ | Tasa anual de paso de católico a ninguna u otra, modo histórico | forzado | 0,0008 | 0,0015 | 0,0032 | por año | Derivada de Pew 2014 (unos 3,4 de 92 pasaron a ninguna u otra); mismo cálculo. Incluye «otra», como la de 2024 | 4 | supuesto (modo histórico) |
| $\zeta^{2024}_{C \to E}$ | Tasa anual de paso de católico a evangélico o protestante, escenarios | forzado | 0,0024 | 0,0043 | 0,0085 | por año | Derivada de `rel-pew-religion-latinoamerica-2024` (8 de 79 criados católicos; n de Colombia ≈ 1.190, inferido de 178 protestantes que son el 15 %); mismo cálculo | 4 | supuesto (escenarios desde 2026) |
| $\zeta^{2024}_{C \to N}$ | Tasa anual de paso de católico a ninguna u otra, escenarios | forzado | 0,0047 | 0,0078 | 0,0149 | por año | Derivada de Pew 2024 (14 de 79: 13 a ninguna y 1 a otra); mismo cálculo. Con la misma categoría que en 2014 se quintuplica: la secularización se aceleró | 4 | supuesto (escenarios desde 2026) |
| $\zeta^{2024}_{E \to \cdot}$ | Tasa anual de salida de los criados protestantes, escenarios | forzado | 0,0131 | 0,024 | 0,0504 | por año | Derivada de Pew 2024 (5 de 11; unos 131 criados protestantes en la muestra: márgenes anchos); mismo cálculo. La retención que publica el informe (63 % y 65 %) no cuadra con su matriz (72 % y 55 %) | 4 | supuesto (escenarios desde 2026) |
| $s_{E \to C}$ | Parte de las salidas de los criados protestantes que va a la católica; el resto va a ninguna u otra (M7.9) | forzado | 0 | — | 0,4 | fracción de las salidas | Cálculo propio con los márgenes de la matriz de Pew 2024 (la católica recibe 3; de ninguna u otra a protestante pasan unos 2; la cuenta cierra con redondeo de ±1): entre 0 y 2 de las 5 salidas | 4 | supuesto (escenarios desde 2026) |
| $\zeta^{2024}_{N \to E}$ | Tasa anual de paso de ninguna u otra a evangélico o protestante, escenarios | forzado | 0,0013 | 0,0089 | 0,0316 | por año | Márgenes de Pew 2024: de 10 criados en ninguna u otra, unos 2 son hoy protestantes (la protestante recibe 10, de los que 8 vienen de la católica; de 1 a 3 con el redondeo); mismo cálculo | 4 | supuesto (escenarios desde 2026) |
| $\zeta^{2024}_{N \to C}$ | Tasa anual de paso de ninguna u otra a católico, escenarios | forzado | 0 | — | 0,0261 | por año | Márgenes de Pew 2024: entre 0 y 2,5 de 10 (la católica recibe 3, de los que la protestante aporta de 0 a 2); mismo cálculo | 4 | supuesto (escenarios desde 2026) |
| $\zeta^{2014}_{E \to \cdot}$ | Salida de los criados protestantes, modo histórico | forzado | 0 | — | 0,0504 | por año | Sin evidencia antes del corte: Pew 2014 solo da el cambio neto (protestantes +11). Ancho: el alto de 2024, dato posterior al corte usado solo como ancho, no como centro | 5 | sin evidencia |
| $\zeta^{2014}_{N \to \cdot}$ | Salida de los criados en ninguna u otra, modo histórico | forzado | 0 | — | 0,0577 | por año | Sin evidencia antes del corte. Ancho: la suma de los altos de 2024 (0,0316 hacia la protestante y 0,0261 hacia la católica), solo como ancho | 5 | sin evidencia |
| $r^{\text{crianza}}_{C}$ | Religión de crianza de la cohorte que entra a los 18 años: fracción católica (M7.11) | — | 0,5 | — | 0,79 | fracción (bajo = afiliación actual de 18-34 años, cota inferior de su crianza; alto = crianza de todos los adultos; la protestante y ninguna u otra se reparten el resto en proporción 11 a 10) | `rel-pew-religion-latinoamerica-2024` (crianza de los adultos 79/11/10; hoy, 18-34 años 50/15/33). La crianza por edad está por calcular con el archivo de Pew (registro gratuito); hasta entonces, la composición proyectada desde 2026 es exploración | 5 | rango de sensibilidad |
| $\beta^{\text{eco}}_{E}$ | Efecto de un choque económico regional en la afiliación evangélica (E1, M7.10) | 0 | 0 | 0,061 | 0,122 | unidades de ln (0,061 ≈ 6,1 %) por desviación estándar del choque regional acumulado en el episodio; entra de forma lineal en $L$ años | `rel-costa-marcantonio-rocha-pentecostales-recesion` (Brasil, 1991-2000; Tabla 1, col. 4: 1,603 × 0,038; documento de OSF de 2022, que puede diferir de la versión de la revista; para 1991-2010 da 4,6 log-puntos); rango duplicado por regla. El análogo colombiano (`latinobarometro-microdatos`, −0,42 a +0,50 puntos por punto de desempleo) incluye cero | 3 | ancla |
| $L$ | Años en que entra el efecto de un choque de afiliación medido por episodio (E1) | — | — | 9 | — | años | Regla: el lapso del cambio que mide el estudio de Brasil (censos de 1991 y 2000) | 5 | regla |
| $\beta^{\text{nat}}_{E}$ | Desastre y afiliación evangélica (N2) | 0 | −5 | 0 | 5 | puntos porcentuales por +10 pp de población damnificada en los últimos 0 a 6 años (se dividen por 100 en M7.10) | Matriz `natural.religion` (`intervalo`: extremo del IC de LAPOP, +4,97; el Latinobarómetro da −1,72, signo contrario) | 5 | sin evidencia |
| $\beta^{\text{san}}_{E}$ | Pandemia y afiliación evangélica (S2) | 0 | −5,6 | 0 | 5,6 | puntos porcentuales durante la pandemia (se dividen por 100 en M7.10) | Matriz `sanitario.religion` (`intervalo`: IC del Latinobarómetro, −0,68 a +5,63; la ECP da −1,15 con signo contrario) | 5 | sin evidencia |
| $\beta^{\text{ter}}_{E},\ \beta^{\text{mig}}_{E}$ | Redes religiosas externas (R4) y migración (G4) en la afiliación evangélica | 0 | −0,061 | 0 | 0,061 | unidades de ln por desviación estándar de la exposición entre departamentos del año base | CHOQUES-MOTOR 5.2: ancho de la clase, el central de Costa y otros sin duplicar (la duplicación es del rango de un efecto con cifra). No hay serie de la exposición a redes religiosas externas ($X^{\text{rel}}$); la de los migrantes es $V/N$ | 5 | sin evidencia |
| $\beta^{\text{tec}}_{E}$ | Tecnología y afiliación: iglesias en redes y emisoras (T4) | 0 | −0,061 | 0 | 0,061 | unidades de ln por desviación estándar de $N^{\text{red}}$ entre departamentos del año base | Mismo ancho de clase que R4 y G4 (choque externo → afiliación evangélica, Costa y otros). CHOQUES-MOTOR 5.2 dejaba esta casilla sin ancho; se le da el de su clase por coherencia con R4 y G4 y con la regla 5 | 5 | sin evidencia |
| $\lambda_{D}$ | Velocidad de reversión del apoyo a la democracia, modo histórico (M7.12) | forzado | 0 | — | 0,9 | fracción de la brecha por año | Sin evidencia: con 1996-2012 no se identifica (2004-2012 no tiene quiebre: 73,8; 71,0; 67,6; 72,7; 72,2; 72,0; 70,7; 67,4; T09 Tabla 1), y en la simulación de la verificación el intervalo de verosimilitud mide 0,80 de ancho mediano. El alto, 0,9, es el cierre de 2013 a 2014 (posterior al corte, solo como ancho). LAPOP 2016→2018 es patrón reservado (T09 §P7) y lo usa V7 | 5 | rango de sensibilidad |
| $\lambda^{\text{esc}}_{D}$ | Velocidad de reversión del apoyo a la democracia en escenarios, después de V7 | forzado | 0,21 | 0,34 | 0,46 | fracción de la brecha por año | T09 §P8, fila 16: de 2016 a 2018 cierra 56 % de la brecha en dos años. El rango es el error de muestreo de las rondas de LAPOP: 0,25 a 0,42 sin efecto de diseño y 0,21 a 0,46 con efecto de diseño de 2 (cálculo propio). Solo para escenarios desde 2026 y después de correr V7, como las tasas de Pew 2024 | 4 | estimado (escenarios) |
| $\lambda_{k}$ | Velocidad de ajuste de las demás creencias ($J$, $G$, $P^{\text{ciu}}$, $A^{\text{mig}}$) | forzado | 0 | 0 | 0,9 | fracción de la brecha por año (central = modo base: caminata aleatoria con cuña) | Sin evidencia: $J$ tiene cinco olas antes del corte (2008-2012), $P^{\text{ciu}}$ las de LAPOP 2004-2012 (por calcular) y $G$ y $A^{\text{mig}}$ ninguna (primeros datos 2017 y 2018). Se recorre de 0 a 0,9; un previo jerárquico anclado en $\lambda_D$ queda para cuando V7 concluya | 5 | rango de sensibilidad |
| $\bar x_{k}$ | Nivel medio de cada creencia (M7.13) | forzado | — | — | — | fracción | Se estima con las encuestas hasta 2012: $D$ con el Latinobarómetro (1996-2011) y LAPOP (2004-2012), $J$ con LAPOP (2008-2012) y $P^{\text{ciu}}$ con LAPOP (2004-2012). $G$ y $A^{\text{mig}}$ no tienen nivel en modo histórico | 1 | estimado |
| $o_{k,d}$ | Desvío de cada departamento (M7.13) | 0 | — | — | — | fracción | Regresión multinivel con posestratificación (LAPOP con departamento en 2008-2012; Latinobarómetro con el departamento en el rótulo, 2000-2011) y previo jerárquico hacia la región: con 20 a 300 entrevistas por departamento, se contraen | 1 | estimado |
| $\xi_{D,c}$ | Desvío de la cohorte joven en el apoyo a la democracia (M7.13) | 0 | −0,13 | — | −0,03 | fracción (18-29 años frente a 30 o más; bajo = 2010, alto = 2023; no es incertidumbre; solo 2010 es anterior al corte) | `lapop-colombia-2023-pulso-democracia` (informe LAPOP 2023, gráfico 1.13, leído en T09, nota de la Tabla 1: 64 % frente a 77 % en 2010 y 49 % frente a 52 % en 2023; la cifra no está en los parámetros del catálogo). Para las demás creencias, por estimar con microdatos | 1 | entrada |
| $\sigma_{\epsilon,k}$ | Desviación estándar de la cuña anual de cada creencia (M7.12) | 0 | — | — | — | fracción | Regla: previo semi-normal fijado antes de calibrar, con escala igual al error de muestreo de una ola (unos 0,013 con n ≈ 1.500); con pocas olas compite con $\lambda$ y con los efectos de casa | 5 | estimado con previo |
| $\Delta^{\text{q}}_{D,2016}$ | Quiebre del apoyo a la democracia de 2014 a 2016 (M7.12) | 0 | — | −0,219 | — | fracción | `lapop-americasbarometer-colombia` (T09, Tabla 1); el informe de LAPOP lo asocia, citando a otros autores, a la ruptura de las élites. Las demás creencias no tienen quiebres fechados medidos: sus saltos quedan en la cuña | 1 | entrada (evento con fecha) |
| $\Delta^{\text{q}}_{D,\text{alt}}$ | Salto del apoyo a la democracia tras una alternancia en el gobierno (I2) | 0 | 0 | 0,04 | 0,08 | fracción; decae con $\lambda_D$ | Informe Latinobarómetro 2026, cuadro de la p. 13 (Chile +2 y Honduras +6; T09 §P8 fila 20, que lo marca descriptivo y sin vida media); Perú (+9, campo mixto) y Colombia (+10, campo anterior a la segunda vuelta) quedan fuera: no está verificado que sean efecto de la alternancia. Rango duplicado por regla (peldaño 3). No está en `latinobarometro-microdatos` | 3 | ancla |
| $\theta^{\text{corr}}$ | Efecto del internet móvil en la percepción de corrupción $G$ (T2) | 0 | 0 | 0,036 | 0,072 | fracción de $G$ por unidad de cobertura 3G (0 a 1) | `guriev-melnikov-zhuravskaya-3g`: borrador de 2019, Tabla 1, col. 5 (−3,6 puntos en «el gobierno no es corrupto», media 22 %) y versión de oct-2020 (la expansión media de 0,39 sube 1,4 puntos la percepción de corrupción, media 77 %: unos +3,6 por unidad). Punto sin IC: rango ×2 por regla. Magnitud no verificada en el texto (T09 §P8 fila 34). Traslado al ítem de la ECP («aumentó en el último año»), supuesto. El efecto en la confianza es de M6 (M6.13) | 3 | supuesto |
| $\theta^{\text{rev}}_{G}$ | Efecto de la memoria de revelaciones de corrupción ($R^{\text{rev}}$, la $R$ de M6.14) en la percepción de corrupción (R1) | 0 | −0,1 | 0 | 0,1 | fracción de $G$ por unidad de memoria de revelaciones | Sin evidencia: `intervalo` de la matriz `terceros.opinion` (±10 puntos por unidad de exposición, ancho de Guriev y otros). El ítem más cercano, «más de la mitad o todos los políticos son corruptos» de LAPOP, se mueve +0,9 puntos de 2016 a 2018 (−3,4 a +5,2): dentro del intervalo; es otro ítem, no $G$ | 5 | sin evidencia |
| $\beta^{\text{nat}}_{D}$ | Efecto de un desastre en el apoyo a la democracia (N1) | 0 | −5,5 | 0 | 5,5 | puntos de la escala 0-100 (0,055 de fracción) por +10 pp de población damnificada en los últimos 0 a 3 años | Sin estimación para esta creencia: `intervalo` de su casilla (matriz `natural.opinion`, confianza en el presidente, LAPOP 2008-2014, 24 departamentos sin Chocó ni La Guajira); la exposición se acota al mayor valor de esa muestra (por calcular) | 5 | sin evidencia |
| $\beta^{\text{san}}_{D}$ | Efecto de la pandemia en el apoyo a la democracia (S1) | 0 | −13,1 | 0 | 13,1 | puntos porcentuales (0,131 de fracción) durante la pandemia | Extremo del IC de la misma creencia (matriz `sanitario.opinion`, `latinobarometro-microdatos`: nov-2020 frente a 2018, −8,5, IC −13,1 a −4,0); LAPOP antes del paro de 2021 da −6,2 (−8,5 a −3,8). Las dos caídas son negativas y excluyen cero, pero no se separan de las protestas de 2020 | 5 | sin evidencia |
| $\beta^{\text{eco}}_{D}$ | Efecto del desempleo en el apoyo a la democracia (E2) | 0 | −3,9 | 0 | 3,9 | puntos porcentuales (0,039 de fracción) por punto de desempleo sobre $\bar U$ | Sin estimación para esta creencia: `intervalo` de su casilla (matriz `economico_externo.opinion`: confianza en el gobierno frente al desempleo, IC −3,87 a +1,63, `latinobarometro-microdatos`). El constructo más cercano, la satisfacción con la democracia, da −1,01 (−2,47 a +0,44), dentro; en primeras diferencias el signo cambia | 5 | sin evidencia |
| $\bar U$ | Desempleo de referencia y soporte de E2 | — | 8,6 | 13,2 | 20,5 | % de la fuerza laboral (central = media de 1996-2012; bajo y alto = mínimo y máximo de 1996-2024, el soporte de la regresión que fijó el ancho; no es incertidumbre) | `wdi-colombia-api` (SL.UEM.TOTL.ZS, estimación modelada de la OIT; archivo `datos/wdi_wgi.json`): 8,6 en 2015 y 20,5 en 2000; cálculo propio | 1 | entrada |
| $\beta^{\text{tec}}_{k}$ | Cobertura 3G en $D$, $J$, $P^{\text{ciu}}$ y $A^{\text{mig}}$ (casillas sin término propio) | 0 | −0,1 | 0 | 0,1 | fracción por unidad de cobertura 3G (0 a 1) | Ancho de la clase: −0,10 en la confianza en el gobierno con internet sin censura (`guriev-melnikov-zhuravskaya-3g`, Tabla V de la versión de oct-2020; matriz `tecnologia.opinion`) | 5 | sin evidencia |
| $\beta^{\text{ter}}_{k}$ | Revelaciones de terceros en $D$, $J$, $P^{\text{ciu}}$ y $A^{\text{mig}}$ (casillas sin término propio) | 0 | −0,1 | 0 | 0,1 | fracción por unidad de memoria de revelaciones ($R^{\text{rev}}$) | `intervalo` de la matriz `terceros.opinion` (±10 puntos por unidad de exposición) | 5 | sin evidencia |
| $\beta^{\text{nat}}_{k}$ | Desastres en $J$, $G$, $P^{\text{ciu}}$ y $A^{\text{mig}}$ (casillas sin término propio) | 0 | −0,055 | 0 | 0,055 | fracción por +10 pp de población damnificada en los últimos 0 a 3 años | `intervalo` de la matriz `natural.opinion` | 5 | sin evidencia |
| $\beta^{\text{san}}_{k}$ | Pandemia en $J$, $G$, $P^{\text{ciu}}$ y $A^{\text{mig}}$ (casillas sin término propio) | 0 | −0,073 | 0 | 0,073 | fracción durante la pandemia | `intervalo` de la matriz `sanitario.opinion` (confianza en el gobierno, IC hasta +7,34) | 5 | sin evidencia |
| $\beta^{\text{eco}}_{k}$ | Desempleo en $J$, $G$, $P^{\text{ciu}}$ y $A^{\text{mig}}$ (casillas sin término propio) | 0 | −0,039 | 0 | 0,039 | fracción por punto de desempleo sobre $\bar U$ | `intervalo` de la matriz `economico_externo.opinion` | 5 | sin evidencia |
| $\Delta^{\max}_{k}$ | Tope conjunto de los términos sin evidencia de cada creencia (M7.14) | — | 0,065 | — | 0,219 | fracción (bajo = $J$, 2011-2012; alto = $D$, 2014-2016; $G$ 0,217 en 2021-2023, $P^{\text{ciu}}$ 0,124 en 2004-2013 y $A^{\text{mig}}$ 0,098 en 2018-2021; no es incertidumbre) | Regla: el mayor cambio entre olas consecutivas de cada creencia (T09, Tablas 1 y 3 y §6.1; `lapop-americasbarometer-colombia`, `dane-ecp-microdatos`) | 1 | regla |
| $\theta^{\text{Vic}}_{D}$ | Efecto de la victimización armada en el apoyo a la democracia (M7.13) | 0 | −0,171 | 0 | 0,171 | fracción por diferencia entre zona de conflicto y nación (2013); en M7.13 se divide por la diferencia de $\tilde z$ entre zona y nación, por calcular | `observatorio-democracia-uniandes` (muestra especial de 2013, sin controles; T09 §P8 fila 36): ancho de la diferencia observada, no un efecto identificado. La diferencia en la confianza en la fuerza pública (−0,073) es de M6 | 5 | sin evidencia |
| $\theta^{\text{SD}}_{J}$ | Efecto de la sanción desigual en la tolerancia declarada a saltarse la ley (M7.13) | 0 | — | — | — | fracción por desviación estándar de DS | Sin efecto medido de la clase; la serie de $J$ calibra, así que no puede fijar el ancho: exploración (excepción a la regla 5, pregunta 5) | 5 | sin evidencia (sin cifra) |
| $\theta^{\text{eli}}$ | Efecto de la polarización de las élites en la ciudadana (M7.13) | 0 | — | — | — | fracción por desviación estándar de $P^{\text{eli}}$ | Sin efecto medido; la serie de $P^{\text{ciu}}$ calibra (excepción a la regla 5). Dato que lo pone en duda: la dispersión ciudadana no crece mientras V-Dem sube (T09 §6.1) | 5 | sin evidencia (sin cifra) |
| $\eta_{s,k}$ | Efecto de casa de cada encuesta (M7.15) | 0 | — | — | — | fracción | Se estima en M7.15 con las encuestas hasta 2012 y el Latinobarómetro como referencia (`latinobarometro-microdatos`, `lapop-americasbarometer-colombia`, `wvs-colombia-olas-1998-2012`). La ECP (solo cambios, V2) y la ENDR (V3) solo validan y no estiman su efecto. Tamaño posible: entre los adultos de 2019, 78,6 % de católicos en la ECP frente a 57 % en la ENDR (`dane-ecp-microdatos`, nota de verificación de F10) | 1 | estimado |
| $\text{deff}$ | Efecto de diseño de las encuestas | 1 | 1 | — | 2 | multiplicador de la varianza de muestreo | Supuesto: los cálculos con microdatos de los documentos no lo llevan (hueco-choque-3 pide ensanchar) | 5 | rango de sensibilidad |
| $p_{0}$ | Influencia externa genérica de una idea (M7.17) | forzado | 0 | 0,03 | 0,06 | por año (tiempo continuo, sin verificar en el original) | `sultan-farley-lehmann-1990-meta-bass`: promedio de 213 aplicaciones a bienes de consumo, de segunda mano y no verificado en el artículo (Wikipedia lo atribuye a Mahajan, Muller y Bass 1995); rango [0; 2 × central] por regla, como los demás puntos sin IC | 5 | supuesto (genérico de otro dominio) |
| $q_{0}$ | Imitación genérica de una idea (M7.16) | forzado | 0 | 0,38 | 0,76 | por año (tiempo continuo, sin verificar en el original) | `sultan-farley-lehmann-1990-meta-bass` (igual); rango [0; 2 × central] por regla | 5 | supuesto (genérico de otro dominio) |
| $\gamma_{k,e},\ \gamma^{O}_{k,e}$ | Escalón del techo de una agenda o de su contraagenda por una norma o un evento (M7.18) | 0 | — | — | — | fracción de techo por evento | Sin cifra: la evidencia colombiana va en contra (aborto sin cambio tras la C-355; escalón de la homosexualidad, −0,17 en 1998-2005, anterior a las sentencias; `wvs-colombia-olas-1998-2012`). Ese escalón no fija el ancho porque la WVS calibra los niveles de las ideas: exploración (pregunta 5) | 5 | sin evidencia (sin cifra) |
| $\delta^{\text{coh}}_{k}$ | Brecha generacional de las agendas de protesta y de derechos de las mujeres (M7.19) | 0 | 0,09 | 0,1 | 0,13 | fracción: brecha entre 18-29 años y 30 o más en un solo corte (2023); en M7.19 se divide por $\bar\Delta^{\text{edad}}$ | `lapop-colombia-2023-pulso-democracia`, gráficos 1.6 (protesta legal, 0,09), 1.7 (derechos de las mujeres, 0,10) y 1.8 (feministas, 0,13). Una diferencia por edad en un corte no separa cohorte, edad y periodo: se lee como brecha de cohorte por supuesto | 3 | supuesto |
| $\delta^{\text{coh}}_{k'}$ | Brecha generacional de las demás agendas (M7.19) | 0 | 0 | — | 0,13 | fracción | Sin evidencia: no hay medición para esas agendas; el alto es la mayor brecha medida (0,13). Por estimar con microdatos por edad y periodo (WVS, LAPOP) | 5 | sin evidencia |
| $\bar\Delta^{\text{edad}}$ | Diferencia de edad media entre los adultos de 30 o más y los de 18-29 (M7.19) | — | — | — | — | años | Por calcular con la pirámide del DANE de 2023 (`h4-dane-proyecciones-poblacion-municipal-area-sexo-edad`) | 1 | entrada (por calcular) |
| $\beta^{\text{med}}_{k}$ | Efecto de la exposición a redes en la influencia externa de una idea (M7.17, I3) | 0 | — | — | — | por año por unidad de $N^{\text{red}}$ | Sin evidencia (matriz `ideas_movimientos.medios`: β sin estimar); sin efecto medido de la clase: exploración (pregunta 5) | 5 | sin evidencia (sin cifra) |
| $\beta^{\text{ev}}_{k}$ | Efecto de un evento que pone el tema en la agenda (M7.17, I3) | 0 | — | — | — | por año por evento ($\text{Ev}_{k,t} = 1$) | Igual que $\beta^{\text{med}}$ | 5 | sin evidencia (sin cifra) |
| $\beta^{\text{ext}}_{k}$ | Efecto de la presencia de terceros que promueven la agenda (M7.17, R2) | 0 | — | — | — | por año por unidad de $X_{k,d,t}$ (0 a 1) | Igual que $\beta^{\text{med}}$; además $X$ no tiene serie | 5 | sin evidencia (sin cifra) |
| $\omega^{\text{esp}}$ | Peso de los departamentos vecinos en la imitación de una idea (M7.16) | 0 | 0 | — | 1 | fracción | Sin evidencia: el contagio entre lugares exige los microdatos del CINEP; se recorre de 0 a 1 | 5 | rango de sensibilidad |
| $M_{0,k,d},\ M^{O}_{0,k,d}$ | Techos iniciales de la agenda y de la contraagenda (M7.18) | — | — | — | — | fracción de adultos | Sin evidencia: el de la agenda va del nivel observado en el año base a 1, y el de la contraagenda de 0 a 1 menos el de la agenda; sin cifra central | 5 | rango de sensibilidad |
| $F^{\text{umb}}$ | Forma de la distribución de umbrales de movilización (M7.21) | — | — | — | — | — | `gonzalez-bailon-2011-reclutamiento-15m` (15M, España): casi uniforme en [0, 1] con picos en 0 y 0,5 | 3 | ancla |
| $\pi_{0}$ | Fracción de adoptantes con umbral cero (los que arrancan solos) | 0 | 0 | — | 0,05 | fracción | Sin dato: el catálogo no trae el tamaño de los picos; recorrido supuesto | 5 | rango de sensibilidad |
| $\pi_{1/2}$ | Fracción de adoptantes con umbral 0,5 | 0 | 0 | — | 0,2 | fracción | Sin dato: el catálogo no trae el tamaño de los picos; recorrido supuesto | 5 | rango de sensibilidad |
| $h$ | Agrupamiento de los adoptantes: contagio complejo (M7.21) | 0 | 0 | — | 0,95 | fracción | Sin evidencia. `centola-2010-experimento-redes` (54 % frente a 38 %, de una nota del MIT: cifra no leída en el artículo; laboratorio, registro a un foro de salud) solo da la forma: agrupado frente a lazos largos. Leer 1,42 como 1/(1 − h) da 0,3, pero el multiplicador del modelo es h/A + (1 − h) y depende de A (1,41 con A = 0,42; 6,7 con A = 0,05): no fija h | 5 | rango de sensibilidad |
| $\varphi_{k}$ | Corrimiento de los umbrales por la percepción de corrupción (M7.21) | 0 | — | — | — | fracción de umbral por unidad de $G$ | Sin valor (CHOQUES-MOTOR 3.3: pendiente); sin efecto medido de la clase: exploración (pregunta 5) | 5 | sin evidencia (sin cifra) |
| $e_{t}$ | Empuje del detonante dentro de la curva (M7.21 y M7.22) | 0 | — | — | — | fracción de la población movilizada que se ve | Lo pone M5 con el detonante; M5 no lo publica hoy. Los cálculos propios usan 0,002 (supuesto) | 5 | entrada (de M5) |
| $a^{\text{AOD}}$ | Recursos de las organizaciones por la cooperación que reciben (R2) | 0 | — | — | — | recursos por millón de USD de ayuda | Sin evidencia (matriz `terceros.sociedad`); el efecto de la ayuda en la protesta contra armados (Moreno León 2021) es de M4. Sin serie de los recursos: exploración (pregunta 5) | 5 | sin evidencia (sin cifra) |
| $\text{Org}^{\text{rec}}_{0,d},\ \omega^{\text{AOD}}_{d}$ | Recursos de cooperación del año base y parte de la ayuda que llega a cada departamento (R2) | — | — | — | — | millones de USD; fracción | Sin serie por departamento (la APC publica la ayuda por territorio: por bajar) | 5 | sin evidencia (sin cifra) |
| $a^{\text{nat}}$ | Recursos de las organizaciones que reconstruyen tras un desastre (N3) | 0 | — | — | — | entidades por 100.000 habitantes, por damnificado | Sin evidencia (matriz `natural.sociedad`: eventos sin magnitud); sin serie de recursos por departamento: exploración (pregunta 5) | 5 | sin evidencia (sin cifra) |
| $\beta^{\text{mig}}$ | Efecto de la presencia de migrantes en el rechazo a ellos (G2) | 0 | — | — | — | fracción por unidad de $V/N$ normalizada | Sin efecto medido de la clase (matriz `migratorio.opinion`: niveles sin coeficiente). La serie de $A^{\text{mig}}$ valida, así que no fija el ancho: exploración (pregunta 5) | 5 | sin evidencia (sin cifra) |
| $\beta^{\text{nat}}_{\text{med}}$ | Efecto de un desastre visible en la capacidad de los medios de revelar fallas (N4) | 0 | — | — | — | índice por unidad de damnificados sobre población | Sin efecto medido de la clase y sin serie de $C^{\text{med}}$: exploración (pregunta 5) | 5 | sin evidencia (sin cifra) |
| $\beta^{\text{san}}_{\text{not}}$ | Efecto de la pandemia en la confianza en las noticias: desinformación y más audiencia (S4) | 0 | −0,07 | 0 | 0,07 | fracción durante la pandemia | Sin efecto medido de la clase (CHOQUES-MOTOR 5.2). Ancho: el mayor cambio de la propia serie entre ediciones (0,32 en 2025 a 0,25 en 2026, `reuters-dnr-colombia`), que no calibra ni valida nada más | 5 | sin evidencia |
| $\beta^{\text{enc}}$ | Efecto del encuadre de la prensa (migración ligada a violencia) en el rechazo a los migrantes (G3) | 0 | — | — | — | fracción por unidad de $\text{enc}_t$ (0 a 1) | Sin efecto medido (matriz `migratorio.medios`: sin parámetros; Ciesielski y Hormaza 2024); la serie de $A^{\text{mig}}$ valida: exploración (pregunta 5) | 5 | sin evidencia (sin cifra) |
| $\beta^{\text{eco}}_{\text{med}}$ | Efecto del ciclo económico en la pauta y la propiedad de los medios (E3) | 0 | — | — | — | índice por desviación estándar del choque | Sin efecto medido de la clase y sin serie de $C^{\text{med}}$: exploración (pregunta 5) | 5 | sin evidencia (sin cifra) |
| $d_{D},\ \mu$ | Umbral y velocidad de Deffuant (M7.23) | — | — | — | — | $\mu$ entre 0 y 0,5 | Sin estimar para Colombia (`deffuant-2000-confianza-acotada`; `flache-2017-modelos-influencia-social`) | 5 | experimento |
| $\varepsilon_{\text{HK}}$ | Radio de confianza de Hegselmann y Krause (M7.24) | — | — | — | — | — | Sin estimar para Colombia (`hegselmann-krause-2002-confianza-acotada`) | 5 | experimento |
| $\alpha_{k},\ k \in \lbrace \text{tec},\ \text{idea},\ \text{rel},\ \text{casc} \rbrace$ | Exponente de la caída del peso con la distancia de árbol en la red autosimilar (F1; M7.26 a M7.29): grande, solo los vecinos de hoy; pequeño, contagio nacional | ∞ (la tabla de vecindad de hoy; interruptor) | 0,5 | — | 6 | adimensional | Sin estudio colombiano: ningún estudio del catálogo mide a quién copia un departamento una tecnología, una idea o una conversión. Mismo rango que `M10.F1` (de 0,5 a 6; la dimensión de la jerarquía, $\alpha_{c} = \ln b / \ln r$, es la referencia de estructura): es una regla y no un estimado; se estimaría con los paneles municipales de MinTIC, los microdatos del CINEP y la ENDR. Hasta entonces, sensibilidad | 5 | sin evidencia (rango de sensibilidad) |
| $\alpha^{\text{soc}}_{k},\ k \in \lbrace \text{idea},\ \text{rel} \rbrace$ | Exponente de la homofilia por cohorte: peso de la propia cohorte frente a las demás dentro del departamento (M7.26 y M7.28) | 0 | 0 | — | 3 | adimensional | Sin estudio colombiano: ningún estudio del catálogo mide el exponente. La homofilia por edad es un hecho general (McPherson, Smith-Lovin y Cook 2001, Annual Review of Sociology 27; cita de método, no verificada en esta sesión), no un parámetro medido para Colombia. Rango por regla; la distancia entre cohortes son pasos de uno | 5 | sin evidencia (rango de sensibilidad) |
| $d_{0},\ D_{1},\ r$ | Distancia de ablandamiento de la potencia, distancia del primer anillo y razón entre los anillos de la distancia de árbol (F1; M7.26) | no actúan con $\alpha = \infty$ | — | 1 | — | niveles de distancia ($d_{0} = D_{1} = 1$; $r = 2$) | Regla de esta especificación: la distancia entre departamentos es de árbol (limítrofes, misma región, resto de la nación: 1, 2 y 4). `M10.F1` fija $d_{0}$ con la mediana de la distancia al vecino más cercano cuando la distancia es en kilómetros; aquí, con anillos, es $D_{1}$ | 5 | fijado por regla |
| $\omega^{\text{rel}}$ | Peso de los otros departamentos frente a la propia cohorte en la red de la conversión religiosa (M7.28) | 0 | 0 | — | 1 | fracción | Sin estudio colombiano: ningún estudio del catálogo mide el peso. La Encuesta Nacional de Diversidad Religiosa de 2019 (11.034 casos; microdatos sin publicar, pedidos en la pregunta 1) daría la religión por región; el Latinobarómetro por departamento tiene de 12 a 300 entrevistas | 5 | sin evidencia (rango de sensibilidad) |
| $\beta^{\text{red}}$ | Elasticidad de la tasa de paso a la evangélica a la influencia de la red: cuánto más rápido se convierte quien tiene un entorno más evangélico que la media (M7.28) | 0 | 0 | — | 2 | razón de tasas por razón de influencia (adimensional) | Sin estudio colombiano: ningún estudio del catálogo mide este canal en Colombia. Dato de contexto: 74 % de los protestantes fueron criados católicos (Pew 2014, `rel-pew-religion-latinoamerica-2014`), que no dice por qué canal. Tesis de la conversión por vínculos personales: Stark y Bainbridge (1980; cita de método, no verificada). Rango por regla: 2 duplica la tasa donde la influencia es el doble de la media | 5 | sin evidencia (rango de sensibilidad) |
| $\upsilon_{\max}$ | Tope del multiplicador de la tasa de conversión por la red (M7.28) | — | — | 3 | — | razón | Regla de cómputo: evita tasas que se disparan donde la influencia es muchas veces la media; una corrida que lo toca se marca | 5 | fijado por regla |
| $\delta_{k},\ k \in \lbrace \text{tec},\ \text{idea} \rbrace$ | Orden de la memoria larga: $\delta = H - 1/2$; el Bass es de orden $1 - \delta$ (F2; M7.27) | 0 | 0 | — | 0,4 | adimensional | Sin estudio colombiano: ningún estudio del catálogo mide $H$ ni $\delta$ para la adopción de tecnologías o ideas. En el Bass, de 0 al techo 0,4 (la definición fija el signo: orden $1 - \delta \le 1$; mismo rango que `M10.F2`); con $\delta \ge 0{,}5$ el proceso fraccional pierde su varianza finita (Granger y Joyeux 1980; Hosking 1981: citas de método, no verificadas). Los vectores $(p, q, m)$ de F17 y F19 se ajustaron con $\delta = 0$ y están por año: con $\delta > 0$, $p$ y $q$ pasan a medirse por año$^{1-\delta}$ y se reestiman juntos con $\delta$ | 5 | sin evidencia (rango de sensibilidad) |
| $K$ | Años de memoria que se guardan en la diferencia fraccional (F2; M7.27) | no actúa con $\delta = 0$ | 10 | 20 | 30 | años | Decisión de análisis (mismo rango que `M10.F2`, 20 por defecto): lo que pasa de la ventana es extrapolación. Con $K = 20$ el peso que queda fuera es de 0,07 % a 1,4 % con $\delta$ de 0,1 a 0,4 (cálculo propio); la memoria corta es el principio de Podlubny (1999; cita de método, no verificada) | 5 | fijado por regla |
| $\omega^{\text{red}}$ | Peso de la movilización de los otros departamentos frente a la propia en la cascada de campo medio (M7.29) | 0 | 0 | — | 1 | fracción | Sin estudio colombiano: ningún estudio del catálogo mide el contagio de la movilización entre departamentos; lo mediría el CINEP con fecha y municipio (unas 23.000 luchas). Con 0 cada departamento corre la cascada de hoy | 5 | sin evidencia (rango de sensibilidad) |
| $\eta$ | Proporción de umbrales uniformes que se mezcla con los umbrales de hoy (F3; M7.29) | 0 | 0 | — | 1 | adimensional | Sin estudio colombiano: ningún estudio del catálogo mide $\eta$. Cota dura $0 \le \eta \le 1$ y de 0 al techo porque la definición fija el signo (M0.6; mismo rango que `M10.F3`). El umbral uniforme es el caso crítico de ramificación ($\nu = 1$). El único apoyo extranjero es la forma de los umbrales (González-Bailón y otros 2011, España) y, para el tamaño de los eventos, que las huelgas de Chicago (1881-1886) y de París (1890-1899) siguen una ley de potencia de dos a tres órdenes de magnitud (Biggs 2005, American Journal of Sociology 110(6): 1684-1714; el exponente no se verificó aquí) | 5 | sin evidencia (rango de sensibilidad) |
| $\sigma_{e}$ | Dispersión del logaritmo del peso aleatorio de un enlace de conducta (A1, M7.30) | 0 | 0 | — | 0,5 | desviación estándar de $\ln \omega$ (adimensional) | Sin dato: no hay episodios con la dispersión del efecto medida para estos seis enlaces; el rango es el de `M10.A1` (techo de exploración propuesto, sin evidencia) y el ancho lo fijará la regla «sin dato» de M0.22. Se calibraría con la dispersión del efecto entre episodios observados, con al menos 10 por clase de enlaces | 5 | sin evidencia (rango de sensibilidad) |
| $\pi_{e}$ | Probabilidad anual de que un enlace de conducta se corte (A1, M7.30) | 0 | 0 | — | 0,3 | probabilidad por año | Sin dato; rango de `M10.A1` (el enlace que pasa pesa $1/(1-\pi) = 1{,}43$ con 0,3) | 5 | sin evidencia (rango de sensibilidad) |
| $\varphi_{e}$ | Persistencia anual del peso aleatorio (A1, M7.30) | no actúa con $\sigma_{e} = 0$ | 0 | — | 0,9 | autocorrelación anual | Sin dato; rango de `M10.A1` (cota dura de estacionariedad $\varphi < 1$; con 0,7 la autocorrelación de $\ln \omega$ salió 0,70 en la prueba de escritorio) | 5 | sin evidencia (rango de sensibilidad) |
| $\rho_{c}$ | Parte de la varianza de $z$ que viene del factor común del motor emisor (A1, M7.30) | no actúa con $\sigma_{e} = 0$ | 0 | — | 0,5 | fracción | Sin dato; rango de `M10.A1` (con 0,4 la correlación de $\ln \omega$ entre enlaces salió 0,41 en la prueba de escritorio) | 5 | sin evidencia (rango de sensibilidad) |

## Entradas y salidas

**Quién es dueño de qué.** M7 es dueño de las tendencias y de lo que la gente cree; no decide conductas.

- **Con M6.** M6 es dueño de la confianza institucional ($L$, que llama legitimidad: el índice de cinco ítems de LAPOP) y de la interpersonal ($T^{p}$), con su dinámica y sus choques (M6.11 a M6.16), porque las usa para decidir cumplir. M7 lleva las demás creencias y le entrega a M6 lo que mueve la confianza: cobertura y adopción digital, capacidad de los medios para revelar, ideas, cohortes y migrantes. La sección 2.7 de la arquitectura, la arista M7 → M6 de la página, M8 (que lee la confianza «de M7») y el encargo de este motor ponían la confianza en M7; la sección 2.3 y la ficha T09 (§P7), en M6: la decisión está en la pregunta 4. Si queda en M7, M6.11 a M6.16 se mudan aquí sin cambios, porque tienen la misma forma que M7.12 a M7.15. La tolerancia $J$ de M7 y la tolerancia observada $\mathrm{Tol}^{\text{obs}}$ de M6.21 son la misma serie (EXC18): en modo histórico M6 usa el dato y en escenarios debería leer la proyección de M7 (pregunta 3).
- **Con M5.** M5 lee de M7 la penetración digital (lo que M5 llama $D_{d,t}$ es $A^{\text{int}}/100$ o $N^{\text{red}}$ de M7, no el apoyo a la democracia $D$), la cobertura 3G, los adherentes confesionales y de movimientos, los migrantes y la escolaridad. M5 no lee hoy la curva de disposición $W$ ni corre ninguna cascada (su protesta, M5.14, es un AR(1) del logaritmo de las luchas), y su agravio (M5.12) son motivos económicos, no la percepción de corrupción $G$ de M7. Así que $W$, M7.21 y M7.22 quedan como exploración sin lector, y la pregunta 3 decide si M5 los toma. La eficiencia con que los fieles se vuelven votos (un tercio en 2010, Beltrán y Quiroga 2017) y la alternancia son de M5.
- **Con M1.** M1 es dueño de la llegada $\tau_k$ y de la cobertura municipal de cada tecnología (en % de centros poblados), del stock nacional y del flujo de migrantes y de su exposición por enclave, y de los eventos con fecha. M7 calcula la adopción del celular, el internet y la banda ancha, convierte la cobertura de M1 a fracción de la población por departamento con la población de cada centro poblado del censo de 2018 (regla por construir) y reparte los migrantes por departamento y edad. M1 lee de M7, del año anterior, la urbanización y la población, cuyo dueño es M7 (M1 solo transmite la serie observada del DANE).
- **Con M4.** M4 genera la violencia y el desplazamiento por origen; M7 reparte las llegadas y reubica la población. Hoy M4 publica el desplazamiento solo a M2 y M3, y no publica la victimización ni la violencia contra la prensa que lee M7 (ver «Entradas»). M4 pide a M7 las «autonomías étnicas reconocidas», que esta propuesta no lleva: es un registro de títulos colectivos que puede traer M1, o una serie que M7 pasa sin dinámica, según decida el arquitecto.
- **Con M2 y M3.** M2 dice recibir de M7 la fuerza laboral; M7 le da la población en edad de trabajar por área, la escolaridad y los migrantes, y la participación laboral queda en M2. M3 lee la población de M1; con un dueño por variable debería leerla de M7. M3 no publica la cobertura de programas con efecto medido que usa M7.3.

**Entradas**

| Variable | Unidad | De qué motor viene | Cuándo | Contrato |
|---|---|---|---|---|
| Magnitudes, rangos, peldaño y procedencia de cada efecto | — | M0 | fuera del paso | publicada |
| Población observada por municipio, área, sexo y edad (censos y proyecciones del DANE hasta 2042) y supervivencia por edad | personas; fracción | M1 (series que transmite) | mismo año | publicada (M1: series de contexto); M7 es dueño de la población con sus diferencias |
| Llegada $\tau_k$ y cobertura $\text{cob}_{k,m,t}$ de cada tecnología por municipio | año; % de centros poblados | M1 | mismo año | publicada; M7 la convierte a fracción de la población por departamento y no la republica como propia |
| Stock y flujo nacional de migrantes venezolanos $V_t$; exposición por enclave | personas | M1 | mismo año | publicada |
| Eventos con fecha: sentencias, leyes, revelaciones externas, ideas ($\text{Ev}_{k,t}$, 0 o 1) y pulsos de política ($\text{pulso}_{k,t}$, 0 o 1) | indicador | M1 | mismo año | publicada (eventos con fecha); los pulsos de política, por agregar |
| Damnificados por departamento | personas | M1 | mismo año | publicada |
| Pandemia $Q_t$ (indicador) y muertes de choques de un contrafactual por departamento | 0 o 1; personas | M1 | mismo año | publicada la pandemia (M1 ya lista a M7); las muertes por departamento no tienen productor |
| Choque económico regional $\tilde S^{\text{eco}}_{d,t}$: precio por exposición fija, acumulado en el episodio, en desviaciones estándar entre departamentos | desviaciones estándar | M1 | mismo año | falta: M1 publica el precio por exposición en logaritmo a M3 y M4, no esta escala |
| Ayuda oficial al desarrollo; presencia de terceros que promueven cada agenda ($X_{k,d,t}$, 0 a 1), exposición a redes religiosas externas ($X^{\text{rel}}_{d,t}$) y decisiones de plataforma ($\text{plat}_t$, 0 o 1) | millones de USD; índice; indicador | M1 | mismo año | publicada solo la ayuda (series de contexto); $X$, $X^{\text{rel}}$ y $\text{plat}$ no tienen serie: serie exógena de escenario |
| Libertad de expresión y polarización de élites (V-Dem) | índice | M1 (series) | mismo año | publicada |
| Ingreso por habitante por departamento | pesos constantes | M2 | año anterior | publicada (M2 declara a M7) |
| Desempleo | % de la fuerza laboral | M2 | año anterior | publicada (M2 declara a M7) |
| Cobertura de programas con efecto medido (por ejemplo, Familias en Acción) $\Delta\text{cob}_{p,d,t}$ | fracción | M3 | año anterior | falta: M3 no la publica |
| Memoria de revelaciones de corrupción $R^{\text{rev}}$ (la $R_t$ de M6.14) | revelaciones de exposición nacional | M6 | año anterior | publicada (M6 ya la declara a M7, año siguiente) |
| Sanción desigual (castigo según el actor), DS | índice | M6 | año anterior | publicada (M6 es su dueño y la declara a M7; en la historia es la serie del banco) |
| Diferencia del desplazamiento forzado por departamento de origen y cohorte; muertes por violencia de un contrafactual | personas | M4 | año anterior | publicada (M4 ya lista a M7); M7 lo reparte por cohorte y reparte la llegada ($\Omega^{\text{desp}}$) |
| Victimización armada y violencia contra la prensa por departamento | por 100.000 habitantes; conteo | M4 | año anterior | publicada la victimización (M4.17); la violencia contra la prensa no tiene productor |
| Continuidad o alternancia del gobierno (en escenarios dispara el salto del apoyo a la democracia) | 0 o 1 | M5 | año anterior | publicada (M5 ya lista a M7, año siguiente); en modo histórico M1 trae el evento con fecha |
| Empuje del detonante $e_t$ para la curva de disposición: no es entrada (integración del 5-dic): M7 entrega $W$ como función del empuje y M5 la evalúa con su empuje del mismo año | fracción | M5 | no aplica: así no hay lazo dentro del año (M7 corre en el paso 2 y M5 en el 3) | resuelto en la integración |
| Contrato, modos, escenarios (con sus eventos con fecha, como una ruptura de élites) y experimentos | — | M10 | fuera del paso | publicada |

Mientras una entrada marcada «falta» no tenga productor, M7 la toma como serie exógena de escenario (en modo histórico, el dato observado cuando existe) y el término que la usa no corre acoplado.

**Peso aleatorio de los enlaces de conducta que entran a M7 (A1, M7.30; 8-dic).** Neutro: $\sigma_{e} = 0$ y $\pi_{e} = 0$, que es el acople de hoy.

| Enlace | Variable $v$ | De | Cuándo | Neutro $v^{0}_{e,t}$ | Escala $h_{e}$ |
|---|---|---|---|---|---|
| e1 | Ingreso por habitante por departamento ($\tilde y_{d,t-1}$; techo de la tecnología, M7.6) | M2 | año anterior | la serie observada: la trayectoria de la corrida base de la misma pareja de parámetros y semilla | logaritmo |
| e2 | Desempleo $U_{t-1}$ (E2 y las casillas de la tabla de creencias × familias) | M2 | año anterior | la serie observada (la corrida base) | logaritmo |
| e3 | Violencia letal y victimización armada por departamento ($\tilde z^{\text{Vic}}$, M7.13) | M4 | año anterior | la serie observada (la corrida base) | identidad (centrada en el año base) |
| e4 | Resultado electoral: continuidad o alternancia del gobierno (I2) | M5 | año anterior | la serie observada (la corrida base) | no se pondera (discreta): se pondera el salto $\Delta^{\text{q}}_{D,\text{alt}}$ |
| e5 | Memoria de revelaciones de corrupción $R^{\text{rev}}$ (R1 y las casillas de terceros) | M6 | año anterior | la serie observada (la corrida base) | identidad (con neutro 0, $v^{\text{rec}} = \omega v \ge 0$) |
| e6 | Sanción desigual DS ($\tilde z^{\text{SD}}$, M7.13) | M6 | año anterior | la serie del banco en la historia (la corrida base) | identidad (centrada en el año base) |

Quedan con $\sigma = 0$: la población, la llegada y la cobertura de las tecnologías, los migrantes, los damnificados, la pandemia, los precios, la ayuda, la libertad de expresión y la polarización de élites (M1: datos y estados de choque, que ya llevan el intervalo de M0, un efecto, una incertidumbre); la cobertura de programas con efecto medido (M3, palanca de política) y el desplazamiento y las muertes de un contrafactual (M4, contables); los datos de M0. Es la clasificación de `datos/acople_aleatorio.json` (seis enlaces de conducta que entran a M7: M2 → M7, M4 → M7, M5 → M7 y M6 → M7). Lo que M7 entrega (la tolerancia $J$, la adopción, $W$ y $S$, las agendas, la afiliación y la capacidad de los medios) lo pesan M5, M6 y M8 al recibirlo, no M7.

**Salidas**

| Variable | Unidad | A qué motor va | Cuándo | Rango | Neutro | Peldaño |
|---|---|---|---|---|---|---|
| Población por departamento, cohorte y área (estado de M7) y por municipio con el reparto fijo del DANE (no es estado); urbanización; población en edad de trabajar | personas; fracción | M1, M2, M3, M4, M5, M6, M8, M10 | mismo año; M1 la lee el año siguiente | ≥ 0; 0 a 1 | serie observada | 1 |
| Escolaridad por cohorte, área y departamento | años | M2, M4, M5 | mismo año | 0 a 16 | serie observada | 1 |
| Migrantes venezolanos por departamento (M7 es dueño del reparto; M1, del stock y del enclave) | personas | M2, M4, M5, M6, M8 | mismo año | ≥ 0 | serie observada | 1 |
| Adopción de celular, internet y banda ancha; fracción que se informa por redes (la «penetración digital» de M5); cobertura por departamento convertida de la de M1 | por 100 habitantes; %; fracción | M2, M5, M6, M8 | mismo año | 0 a 200; 0 a 100; 0 a 1 | serie observada | 1 en los datos; 4 en escenarios |
| Capacidad de los medios para revelar escándalos: M3 la usa en la detección; M6 pondera con ella los hallazgos de M3 ($\mathrm{rev}^{\text{dom}}$ = hallazgos × $C^{\text{med}}$, con el peso que fije M6); M8 la lee por subregión, agregando los componentes municipales con pesos de población | índice 0-1 | M3, M4, M5, M6, M8 | mismo año | 0 a 1 | índice con los componentes observados | 5 |
| Afiliación religiosa y fieles adultos por iglesia, con la parte atribuida a choques (M7.10); para M8, fieles sobre adultos (0 a 1) | fracción; personas | M5, M8 | mismo año | 0 a 1 | serie observada | 1 en los niveles; 4 en la proyección |
| Tolerancia declarada a saltarse la ley $J$: la misma serie que $\mathrm{Tol}^{\text{obs}}$ de M6.21 (en escenarios, la proyección de M7; decisión del 8-dic: M6 la lee y mueve el cumplimiento) | fracción | M6 | mismo año | 0 a 1 | serie observada | 1 en los datos; 5 en la dinámica |
| Apoyo a la democracia, percepción de corrupción, polarización ciudadana y rechazo a los migrantes: salida de reporte, sin lector en las ecuaciones de otro motor (pregunta 3; decisión del 8-dic: reporte hasta que pasen su validación) | fracción | M10 | mismo año | 0 a 1 | serie observada | 1 en los datos; 5 en la dinámica |
| Apoyo a cada agenda y a su contraagenda ($A^{\text{idea}}$ de M6.17, adherentes de movimientos de M5, adopción de marcos de M8); división por agenda | fracción; índice | M5, M6, M8 | mismo año | 0 a 1 | serie observada o nivel inicial | 5 |
| Curva de disposición a movilizarse: sin lector hoy (M5 no la usa) | función | M5 | mismo año | 0 a 1 | no se usa | 3 en la forma; 5 en los tamaños |
| Tamaño de la cascada $S_{k,d,t}$ (F3, M7.29; exploración): M5 lo lee donde hoy lee $\Delta A^{\text{mov}}$ (M5.13) y en lo publicado no lo lee (pregunta 13) | fracción de las unidades (municipios) del departamento | M5, M10 | mismo año | 0 a 1 | $\mathcal M^{\ast}_{k,d,t}$ de campo medio de hoy ($\eta = 0$) | 5 |
| Razón de ramificación $\nu_{k,d,t}$ y exponente $\hat\tau$ de la cola de los tamaños simulados (reporte de la corrida) | razón; adimensional | M10 | mismo año | $\nu \ge 0$; $\hat\tau$ de 1,5 a 3,5 | sin $\hat\tau$ | 5 |
| Densidad organizativa y recursos de cooperación; para M8, conteo sobre su máximo histórico (0 a 1) | entidades por 100.000; millones de USD | M5, M8 | mismo año | ≥ 0 | serie observada | 1 |
| Peldaño, tres partes de cada cifra y bitácora causal | — | M10 | mismo año | — | — | — |

M7 corre segundo en el paso anual, justo después de M1 y antes de M5, M8, M3, M6, M4 y M2; por eso lo que lee de esos motores es del año anterior. M1, que corre antes, lee del año anterior la población y la urbanización (techo de Bass y modelo epidémico). Aristas que le faltan al diagrama de la página (no se tocó: está fuera de este encargo): M2 → M7, M3 → M7, M4 → M7, M5 → M7 y M6 → M7, todas del año anterior; M7 → M1, del año anterior, y M7 → M10. Las etiquetas M7 → M6 y M7 → M8 dicen «confianza», que M7 no entrega mientras su dueño sea M6.

## Cómo se calibra y cómo se valida

Corte de calibración: **2012** (propuesto en CHOQUES-MOTOR). Todo lo que M7 estima para la prueba histórica usa datos hasta 2012, y 2013-2026 queda para validar; un criterio posterior al corte es de validación aunque su serie también calibre (regla de la sección 4.1 de la arquitectura). Para los escenarios desde 2026, después de correr las pruebas, los parámetros se reestiman con todos los años (los vectores de Bass de 1994-2024, las tasas de Pew 2024 y $\lambda^{\text{esc}}_D$). La estructura (población, ciudad, escuela, migrantes) es contabilidad y no se calibra. Como M7 no tiene libres, «calibrar» aquí quiere decir estimar con la propia muestra y juzgar fuera de ella.

**Calibración (estimación con muestra propia)**

| Patrón | Serie (id del catálogo) | Periodo |
|---|---|---|
| Curvas de Bass del celular, el internet y la banda ancha | `wdi-colombia-api` (WDI y UIT) | hasta 2008 (celular) y 2012 (internet y banda ancha) para la prueba; vectores de 1994-2019 y 1994-2024 para los escenarios |
| Techo con covariables | `mintic-internet-fijo-proveedor-tecnologia-2016-2023`, `mintic-cobertura-movil-centro-poblado-2015-2023` | 2015-2023: posterior al corte, así que no es calibración en el tiempo; se estima y se prueba dejando departamentos fuera, con la cobertura rezagada o instrumentada y el VIF reportado. Hasta correrlo, exploración |
| Nivel, ritmo y efectos de casa de las creencias | `latinobarometro-microdatos`, `lapop-americasbarometer-colombia`, `wvs-colombia-olas-1998-2012` | 1996-2012: $D$ (Latinobarómetro desde 1996, sin ola en 1999 ni 2012; LAPOP desde 2004), $J$ (LAPOP 2008-2012), $P^{\text{ciu}}$ (LAPOP 2004-2012) y WVS de 1998, 2005 y 2012. La ECP antes de 2019 solo tiene tablas publicadas y no trae $G$ antes de 2017: no calibra. $G$ y $A^{\text{mig}}$ no tienen calibración |
| Desvíos por departamento y cohorte (regresión multinivel y edad-periodo-cohorte) | LAPOP (departamento 2008-2012), Latinobarómetro (departamento en el rótulo de la ciudad, 2000-2011); posestratificación con `ipums-international-colombia` y `dane-cnpv-2018-microdatos` | 2000-2012 |
| Afiliación religiosa por cohorte | `latinobarometro-microdatos`, `lapop-americasbarometer-colombia`, `wvs-colombia-olas-1998-2012`; ancla de las tasas: `rel-pew-religion-latinoamerica-2014` (campo de oct-2013 a feb-2014, posterior al corte, con pregunta retrospectiva de la crianza; V2 no usa Pew) | 1996-2012 |
| Apoyo a la paz negociada, para la prueba del plebiscito | `lapop-americasbarometer-colombia` y `observatorio-democracia-uniandes` (ítems de apoyo a la salida negociada, por calcular con los microdatos) | 2004-2012 |
| Ideas: niveles y escalones | `wvs-colombia-olas-1998-2012`; tableros del CINEP por motivo y convocante (`cinep-bdls-luchas-sociales`) hasta el quinquenio 2006-2010; `registraduria-historico-consultas-populares`; actores de `f14-payne-2026-actores-contra-derechos-en-america-latina` hasta 2012 | 1975-2012 (los tableros de 2011-2019 y los actores de 2015-2024 solo validan; 2013-2014 de Payne no se usan) |
| Entradas de medios y polarización de élites | `vdem-v16-country-year-colombia`, `freedom-house-fotp-1980-2017`, `cnmh-la-palabra-y-el-silencio-2015` | 1970-2012: son entradas, no patrones. T09 propone V-Dem 1982-2024 como patrón reservado de la polarización; M7 no estima nada con V-Dem ($\theta^{\text{eli}}$ no tiene cifra) |

**Estudios y roles (un estudio, un rol: cada serie se parte por fecha)**

| Estudio | Rol en M7 | Periodo |
|---|---|---|
| `wdi-colombia-api`, series de TIC | calibración hasta 2012 (2008 en celular); validación 2013-2024 (V1); reestimación para escenarios después de V1 | 1994-2024 |
| `wdi-colombia-api`, población, urbanización, desempleo, ayuda y migrantes | entrada (dato) | 1960-2024 |
| `latinobarometro-microdatos` | calibración (1996-2011); validación (2013-2024: V2 y V7), salvo el par 2018 → nov-2020 del apoyo a la democracia, que fija el ancho de S1 (ancla) y sale de V7; la regresión de 23 olas de la confianza en el gobierno fija el ancho de E2 (ancla) y no valida nada en M7 | 1996-2024 |
| `lapop-americasbarometer-colombia` | calibración (2004-2012); validación (2013-2023: V2 y V7, incluido el par 2016 → 2018, patrón reservado de T09); ancho de N1 con otro ítem (confianza en el presidente, 2008-2014, ancla); después de V7, $\lambda^{\text{esc}}_D$ para escenarios | 2004-2023 |
| `dane-ecp-microdatos` | solo validación: $G$ de 2017-2023 (signo de T2) y cambios de la afiliación de 2019-2023 (V2); no estima efectos de casa | 2017-2023 |
| `wvs-colombia-olas-1998-2012` | calibración (niveles y escalones de las ideas; efectos de casa) | 1998-2012 |
| `rel-pew-religion-latinoamerica-2014` y `rel-pew-religion-latinoamerica-2024` | ancla: fijan las tasas de cambio religioso (que se derivan con un supuesto de exposición, por eso su rol en la tabla de parámetros es «supuesto») y el rango de la crianza; no validan | 2013-2014 y 2024 |
| `rel-endr-2019-beltran-larotta` | solo validación (V3) | 2019 |
| `hdx-plebiscito-2016-municipal`, `lara-rodriguez-plebiscito-2016-municipal`, `rel-basset-2018-plebiscito-cartografia` | solo validación (V4, patrón reservado 30; V5) | 2014-2016 |
| `consulta-anticorrupcion-2018-resultados` | validación de M5 (V6), fuente secundaria | 2018 |
| `cinep-bdls-luchas-sociales` | calibración (tableros hasta 2006-2010); validación (2011-2015 y 2016-2019: V8) | 1975-2019 |
| `f14-payne-2026-actores-contra-derechos-en-america-latina` | calibración (hasta 2012); validación (2015-2024: V9) | hasta 2024 |
| `rel-costa-marcantonio-rocha-pentecostales-recesion` | ancla (E1 y ancho de T4, R4 y G4) | 1991-2000 |
| `guriev-melnikov-zhuravskaya-3g` | ancla ($\theta^{\text{corr}}$ y ancho de las casillas de tecnología) | 2008-2017 |
| `sultan-farley-lehmann-1990-meta-bass` | supuesto ($p_0$ y $q_0$ genéricos) | — |
| `gonzalez-bailon-2011-reclutamiento-15m`, `centola-2010-experimento-redes` | ancla de forma (umbrales; agrupamiento sin cifra) | 2011; 2010 |
| `lapop-colombia-2023-pulso-democracia` | supuesto ($\delta^{\text{coh}}$); entrada ($\xi_{D,c}$: el punto de 2010 en la prueba histórica y el de 2023 solo en escenarios) | 2023 (con un dato de 2010) |
| `observatorio-democracia-uniandes` | ancho de $\theta^{\text{Vic}}_D$ (muestra especial de 2013, ancla); calibración del apoyo a la paz (2004-2012) | 2004-2013 |
| `reuters-dnr-colombia` | entrada ($s^{\text{red}}$, $C^{\text{not}}$) y ancho de R3 y S4 | 2022-2026 |
| `migracion-colombia-informe-venezolanos-2024`, `dane-cnpv2018-migrantes-retornados-venezuela` | entrada | 2018; 2024 |
| `ruv-desplazamiento-municipal-datos-gov-co` | regla ($\Omega^{\text{desp}}$); la prueba del desplazamiento es de M4 | 1985-2026 |
| `vdem-v16-country-year-colombia` | entrada (sin estimación en M7) | 1970-2024 |
| `f13-attanasio-ifs-2005-familias-en-accion` | ancla ($\tau_{\text{FA}}$) | 2002-2003 |
| Paneles de MinTIC | estimado del techo móvil, probado dejando departamentos fuera | 2015-2023 |

**Validación (patrones reservados: nunca fijan ni ajustan nada)**

| Patrón | Serie | Periodo | Criterio |
|---|---|---|---|
| V1 · Internet fuera de muestra | `wdi-colombia-api` | 2013-2024 | Prueba en el tiempo solo del techo fijo: el vector entrenado hasta 2012 (0,0014; 0,321; 72,4) tiene menos error que una tendencia lineal; el error (4,2 puntos) se reporta junto con su distribución sobre ventanas de entrenamiento. El techo móvil no se prueba en el tiempo (sus covariables empiezan en 2015): se prueba dejando departamentos fuera con el panel de MinTIC de 2015-2023, y si no le gana al fijo en esos departamentos, se quita. |
| V2 · Afiliación católica | `latinobarometro-microdatos`; `lapop-americasbarometer-colombia` (2014-2018); `dane-ecp-microdatos` (2019-2023, solo cambios, porque su nivel no empalma) | 2013-2024 | Dentro de ±3 puntos (dos errores de muestreo con n ≈ 1.200) en al menos dos de cada tres olas, y menos error que la tendencia lineal. Si no, la religión vuelve a ser serie exógena. |
| V3 · Composición religiosa de cada voto en el plebiscito | `rel-endr-2019-beltran-larotta` | 2016 (encuesta de 2019) | El modelo reproduce la proporción de evangélicos y pentecostales entre los votos del No (24,6 %) y del Sí (16,4 %) con ±5 puntos. La ENDR solo valida. |
| V4 · Plebiscito por departamento (patrón reservado 30 de la arquitectura) | `hdx-plebiscito-2016-municipal` agregado con la Tabla 3 de la ENDR (resultados oficiales por departamento); `lara-rodriguez-plebiscito-2016-municipal` como segunda compilación | 2016 | En modo forzado, con la participación observada como entrada, el No por departamento que sale del apoyo a la paz tiene correlación de 0,5 o más con el observado, y el No nacional queda a ±5 puntos de 50,2 %. Las ocho encuestas previas fallaron por 4 a 22 puntos: si el modelo falla por lo mismo, se publica la falla y no se recalibra. |
| V5 · Prueba negativa del voto confesional | `rel-basset-2018-plebiscito-cartografia` | 2014-2016 | La parte del No que el modelo explica con la afiliación evangélica no tiene una correlación territorial mayor que la de los datos (insignificante según Basset). Si el modelo hace del voto confesional el motor del No, falla. |
| V6 · Consulta anticorrupción (prueba de M5; no cuenta para M7) | `consulta-anticorrupcion-2018-resultados` (fuente secundaria, Wikipedia); resultados por departamento de la Registraduría, por bajar | 2018 | Pasa a M5 si M5 lee la curva de disposición (pregunta 3). No se usa como patrón hasta bajar el escrutinio oficial: participación de 32,06 % ±3 puntos y correlación de 0,5 o más entre departamentos; el Sí (99 %) no discrimina. |
| V7 · Apoyo a la democracia y demás creencias de M7 | `lapop-americasbarometer-colombia`, `latinobarometro-microdatos` (sin el par 2018 → nov-2020 del apoyo a la democracia, que fijó el ancho de S1) | 2013-2024 | Se fija antes de ver los datos, con su potencia calculada: prueba conjunta de todas las olas y celdas (departamento por ola), con el pronóstico a un paso frente a la persistencia (caminata aleatoria con los mismos quiebres fechados), por remuestreo. Con 6 a 12 pronósticos nacionales la potencia es de 0,24 a 0,31 aun con los parámetros verdaderos (simulación de la verificación): si la potencia es menor que 0,8, V7 no concluye y las creencias se quedan en peldaño 5. $G$ y $A^{\text{mig}}$ no tienen datos antes del corte: solo cuentan para el signo. La confianza (criterio del patrón 29) la valida M6. |
| V8 · Composición de la protesta | `cinep-bdls-luchas-sociales` (tableros de 2011-2015, que cruza el corte, y 2016-2019, que subregistra: «sin información» llega a 44 %) | 2011-2019 | Prueba de signo y orden, no de magnitud: las agendas que más crecen en el modelo (ambiente, diversidad sexual, mujeres) son las que más ganan peso entre el tablero de calibración (2006-2010) y los de validación; motivos ambientales 3,7 % → 7,1 % → 6,9 % y luchas LGBTI 2,2 → 4,0 → 3,75 al año (pisos). Los conteos totales (piso de 362 y pico de 937 al año) son de M5. |
| V9 · Contraagenda | `f14-payne-2026-actores-contra-derechos-en-america-latina` | 2015-2024 | Solo la fecha: con el techo de la contraagenda movido por los eventos fechados de 2016, la aceleración empieza en 2015-2016 y no antes. Los actores son organizaciones, no la fracción $O$, y no hay ecuación que los ligue: la magnitud no se prueba. |
| V10 · Prospectiva ciega | ECP y Latinobarómetro de 2027, LAPOP si hay ronda, y WDI 2027 | 2027-2028 | Se registran con fecha y huella, antes de que salgan, la afiliación católica, el internet, el apoyo a la democracia, la percepción de corrupción y el efecto del sismo de Chocó de 2026. Cada cifra acierta si el dato cae dentro de su intervalo registrado (el del sismo: ±0,055 por 10 pp de damnificados en el apoyo a la democracia y ±0,05 en la afiliación evangélica de los departamentos golpeados frente a los demás) y falla si cae fuera; si la encuesta no trae esos departamentos, no se evalúa. |
| V11 · Los fractales frente a la versión de hoy (prueba de rechazo, 8-dic) | `wdi-colombia-api` (internet y banda ancha), paneles de MinTIC 2015-2023, `latinobarometro-microdatos`, `lapop-americasbarometer-colombia` y `dane-ecp-microdatos` (afiliación) y, cuando lleguen, los microdatos del CINEP y de la ENDR | 2013-2024 (en el tiempo); departamentos dejados fuera (2015-2023) | Cada mecanismo nuevo compite con su neutro, reestimado con la misma muestra de entrenamiento (con $\delta > 0$, $(p, q, m)$ y $\delta$ juntos; $\alpha$ con el tramo de calibración y la prueba con la bóveda, sin circularidad): (i) tecnología (F1 y F2): el error de pronóstico fuera de muestra de internet y banda ancha en 2013-2024 y en los departamentos dejados fuera debe ser menor que el del neutro de V1 (prueba de Diebold y Mariano de M10.33), por fuera de la distribución del error del neutro sobre las ventanas de entrenamiento; (ii) religión (F1): la afiliación por departamento de 2013-2024 (V2) debe tener menos error con $\beta^{\text{red}} > 0$ que con tasas constantes; (iii) ideas (F1 y F2): sin prueba posible hasta tener los microdatos del CINEP y de la ENDR (no hay serie por cohorte ni por lugar que no calibre): queda en exploración y V8 solo juzga el signo; (iv) cascadas (F3): con los microdatos del CINEP, el protocolo de Clauset, Shalizi y Newman (2009) sobre cada serie de tamaños (cola de al menos 100 observaciones, $s_{\min}$ por la mínima distancia de Kolmogorov y Smirnov, bondad de ajuste de 0,10 o más y razón de verosimilitud no favorable a la lognormal ni a la exponencial) y el $\tau$ de la corrida dentro del intervalo del $\hat\tau$ observado; si la serie no pasa, no hay $\tau$ observado y F3 queda como exploración. Si un mecanismo no le gana a su neutro, vuelve a su valor neutro y queda solo como prueba de sensibilidad. |
| V12 · Peso aleatorio de los enlaces de conducta (A1, 8-dic) | Las salidas de M7 con bóveda: `wdi-colombia-api` (internet), `latinobarometro-microdatos` y `dane-ecp-microdatos` (afiliación), `lapop-americasbarometer-colombia` y `latinobarometro-microdatos` (apoyo a la democracia y tolerancia) | 2013-2024 | Como `M10.A1`: la cobertura de 90 % de las bandas con $\hat\sigma$ queda más cerca de 0,90 que con $\sigma = 0$ y el puntaje de intervalo (M0.19, $\alpha = 0{,}10$) baja, con la diferencia fuera de cero por bootstrap por bloques; si no, $\sigma = 0$ por clase de enlaces. Con 12 años la potencia es baja (con la de V7, de 0,24 a 0,31, la prueba sobre las creencias no concluye): cuentan solo las salidas con series largas (internet y afiliación), y «no mejora» quiere decir que no demostró mejorar. |

**Qué lo haría rechazar**

- Si V7 tiene potencia de 0,8 o más y las creencias no le ganan a la persistencia en dos intentos, se degradan a series exógenas con escenarios, que es la M7 de la arquitectura (regla 4 de la sección 2.1). Si la potencia es menor, V7 no concluye y las creencias no suben del peldaño 5.
- Si falla V2, la religión vuelve a ser serie exógena. Si el techo móvil no le gana al fijo en los departamentos dejados fuera, se quita; si el fijo no le gana a la tendencia lineal en 2013-2024 (V1), la adopción queda como serie de escenario.
- Si fallan V4 y V5, el apoyo a las agendas no sirve para explicar votos: las agendas quedan como exploración sin cifra.
- Prueba de estructura: si la cuña de una creencia explica más de la mitad de su variación en 1996-2012, que es lo esperable para el apoyo a la democracia (se mueve por escalones sin causa medida), sus diferencias bajan un nivel de calidad. $G$ y $A^{\text{mig}}$ no tienen datos en 1996-2012: no tienen prueba de estructura y se quedan en exploración.
- Prueba de neutralidad: con M7 en neutro (forzado), M5, M6 y M8 dan idéntico a su corrida forzada; si no, hay un enganche mal hecho.
- Si un mecanismo de copia (F1, F2 o F3) no le gana a su neutro en V11, vuelve a su valor neutro ($\alpha = \infty$, $\alpha^{\text{soc}} = 0$, $\delta = 0$, $\beta^{\text{red}} = 0$, $\omega^{\text{red}} = 0$, $\eta = 0$) y corre solo como prueba de sensibilidad. Si la cobertura de las bandas no mejora con A1 (V12), $\sigma_{e} = 0$.
- Prueba de neutralidad ampliada (8-dic): con todos los mecanismos del 8-dic en su valor neutro, M7 da exactamente lo de hoy (sección «Modo neutro»).

**Peldaño que alcanza**

- **Estructura** (población, ciudad, escuela, migrantes): peldaño 1, contabilidad.
- **Tecnología**: peldaño 1 en los ajustes; 4 como dinámica de escenario con el techo fijo (error fuera de muestra de 4,2 a 13,2 puntos, una realización por serie); el techo móvil, 5 hasta probarlo con departamentos fuera.
- **Religión**: peldaño 1 en los niveles y en la matriz de Pew; 4 en las tasas (supuesto de 25 años de exposición) y en la proyección, si pasa V2; 5 en el largo plazo, que depende de la crianza. El único choque con cifra es de Brasil (peldaño 3).
- **Creencias** (las de M7): peldaño 1 en los niveles; la dinámica lenta queda en 5 hasta que V7 concluya con potencia de 0,8 o más (entonces, 4); sus choques, 3 (internet y percepción de corrupción) o 5 (todo lo demás). Toda cifra que dependa de un choque se publica con el peldaño de ese choque.
- **Ideas y movilización**: peldaño 5 (exploración) hasta estimar $p$ y $q$ con una serie colombiana y pasar V8; los umbrales, 3 en su forma y 5 en sus tamaños.
- **Dinámica de opinión**: peldaño 5, sin cifras.
- **Copia de conductas con red, memoria larga y cola pesada (8-dic)**: peldaño 5 (exploración) en $\alpha$, $\delta$, $\eta$, $\omega^{\text{red}}$ y $\beta^{\text{red}}$, sin estudio colombiano de ninguno (con un estudio de otro país, peldaño 3 con el rango doble); la forma de los umbrales sigue en 3. El peso aleatorio de los enlaces (A1) es peldaño 5.

## Modo neutro

El neutro de M7 es el modo forzado de lo que exporta: población, ciudad, escuela, migrantes, adopción de las tecnologías, afiliación religiosa, creencias y apoyo a las agendas toman la serie observada congelada (para las creencias, la serie suavizada con el filtro de Kalman, calculada una vez con el modo histórico y guardada como dato, que no cambia con el vector de parámetros de cada corrida; antes de 1996, el valor latente marcado; donde no hay serie, el nivel inicial). Por eso la columna «Neutro» dice «forzado» en $p$, $q$ y $\bar m$ de las tecnologías, en las tasas $\zeta$, en $\lambda$ y en $p_0$ y $q_0$: su neutro no es cero (con $A(0) = 0$, $p = q = 0$ dejaría la adopción en cero, y $\zeta = 0$ dejaría la afiliación moverse solo por relevo). Los términos de choque ($\beta$, $\theta$, $\gamma$) valen 0, las diferencias de desplazamiento, migración y muertes valen 0, y las cuñas son el residuo de la corrida base con los parámetros de esa corrida, así que M7.25 da la historia. Qué reproduce: **la historia observada**, y los lectores (M1 a M6, M8 y M10) reciben exactamente lo que recibirían en modo forzado; la prueba de neutralidad se hace contra la corrida forzada, no contra $p = q = 0$. El modelo de Steven no tiene ningún enganche con M7: el zoom (M9) no cambia y la huella de `tools/regresion.js` queda idéntica. **Mecanismos del 8-dic.** Con $\alpha_{k} = \infty$, $\alpha^{\text{soc}}_{k} = 0$, $\delta_{k} = 0$, $\omega^{\text{rel}} = 0$, $\beta^{\text{red}} = 0$, $\omega^{\text{red}} = 0$, $\eta = 0$, $\sigma_{e} = 0$ y $\pi_{e} = 0$, M7 da exactamente lo de hoy: M7.26 devuelve la tabla de vecindad $w^{\text{div}}$ y el agregado $A_{k,d,t}$; M7.27 deja pasar el RK4 de M7.5 y el paso exponencial de M7.16; M7.28 deja las tasas $\zeta$ constantes; M7.29 da el punto fijo $\mathcal M^{\ast}$ de M7.22 y no corre la cascada por unidades; M7.30 deja pasar $v$ sin cambio y sin consumir sorteos. Comprobado en la prueba de escritorio del 8-dic (`pruebas_m7b.py`, carpeta de trabajo): con el interruptor $\alpha = \infty$ la diferencia con la tabla de hoy es 0 (con $\alpha = 40$, $5 \times 10^{-8}$) y las filas de F1 suman 1 con $\alpha$ de 0 a 40; con $\alpha^{\text{soc}} = 0$ la homofilia da el $A_{k,d,t}$ de hoy; con $\delta = 0$ los pesos son 1, −1, 0… y $\tilde w_{1} = 1$; con $\eta = 0$ y $\omega^{\text{red}} = 0$ la cascada difiere de la de hoy en $2 \times 10^{-14}$; con $\sigma = 0$, $\omega = 1$. Lo que el neutro no es: $\delta = 0$ en el esquema de memoria crudo (un Euler) no da RK4 (2,7 por 100 de diferencia); por eso la memoria entra como corrección aditiva y el neutro corre el RK4.

## Artificios de cómputo

| Artificio | Para qué | Costo |
|---|---|---|
| Ajuste de Bass por mínimos cuadrados no lineales | Rejilla en p y q con m despejado por mínimos cuadrados ordinarios en cada punto, como en F17; un vector (p, q, m) por ventana de entrenamiento, y el error fuera de muestra como distribución sobre ventanas. Con el techo por covariables, sobre el panel municipal de MinTIC (unos 1.100 municipios por 28 trimestres), dejando departamentos fuera | Milisegundos por serie; segundos con el panel |
| Runge-Kutta de cuarto orden y paso exponencial exacto, con 12 subpasos por año | Una sola convención de tiempo continuo: RK4 para las tecnologías (celular en 2005: Euler anual 23,4 por 100, forma cerrada y RK4 45,4) y paso exponencial exacto para las ideas, que mantiene el apoyo entre su valor y el techo (con p = 0,03 y q = 0,38, a los 5 años: Euler anual 0,273, exponencial 0,324, forma continua 0,331; cálculo propio) | Despreciable |
| Filtro y suavizador de Kalman | Espacio de estados para cada creencia nacional, con efectos de casa por encuesta y varianza de observación con el estado; aproximación gaussiana en niveles centrales y logit multinomial para la religión. λ no se identifica con 1996-2012: en modo histórico se recorre y en escenarios se usa el previo de $\lambda^{\text{esc}}_D$; varianzas con previo fijado antes de calibrar (Kalman 1960; Nelder y Mead 1965: métodos, no están en el catálogo) | Segundos por creencia (unas 30 olas) |
| Regresión multinivel y posestratificación (MRP) con contracción empírica bayesiana | Desvíos por departamento y cohorte con muestras de 20 a 300 entrevistas por departamento, posestratificados con las celdas del censo (33 × 6 cohortes × 2 áreas × 3 niveles educativos, unas 1.200 celdas), sin cadenas de Markov (Park, Gelman y Bafumi 2004: método, no está en el catálogo) | Segundos |
| Descomposición edad-periodo-cohorte con una restricción declarada | Separar cohorte de periodo exige una restricción (aquí, efectos de cohorte lineales por año de nacimiento, como en M7.19); el problema de identificación es conocido (Mason y otros 1973) y la restricción se publica | Segundos |
| Cadena de Markov de afiliación con relevo de cohortes | Matrices de 3 × 3 por departamento y cohorte (M7.9 a M7.11), con la cohorte más joven mezclada con los que cumplen 18 | Microsegundos por año |
| Punto fijo de la curva de disposición | Iterar desde 0 con el empuje dentro de la curva hasta 2.000 veces y contar los puntos fijos en una rejilla de la movilización (los cruces de W(M) − M); 7 agendas × 33 departamentos × 71 años son unos 3·10⁷ pasos | Menos de un segundo en JavaScript (estimado, no medido) |
| Metaanálisis de efectos aleatorios de DerSimonian y Laird | Combinar estimaciones del mismo cambio en varias encuestas, por ejemplo las caídas del apoyo a la democracia durante la pandemia en el Latinobarómetro y LAPOP (DerSimonian y Laird 1986: método, no está en el catálogo) | Despreciable |
| Intervalos exactos de Poisson y binomiales | Frecuencias raras y muestras chicas: un solo quiebre del apoyo a la democracia en 2004-2023 da 0,05 al año con intervalo exacto de 0,001 a 0,28 (cálculo propio), demasiado ancho para sortearlo en escenarios; proporciones de departamentos con 20 a 100 entrevistas; error de muestreo de las tasas de Pew y de $\lambda^{\text{esc}}_D$ | Despreciable |
| Experimento de Deffuant y de Hegselmann-Krause | Solo exploración, con unos 10.000 agentes nacionales: Deffuant hace unos 10⁷ encuentros por año simulado; Hegselmann-Krause crece con el cuadrado del número de agentes | Segundos a minutos; fuera del ensamble |
| Cribado de Morris sobre los parámetros de M7 | 20 trayectorias sobre los 49 factores con rango de incertidumbre (los vectores de Bass cuentan como un factor por tecnología; se excluyen las reglas, las entradas y los pares que son dos casos y no incertidumbre, como $\tau_{\text{FA}}$, $s^{\text{red}}$, $\xi_{D,c}$, $\bar U$ y $\Delta^{\max}$): unas 1.000 corridas de M7 solo | Segundos. Una corrida completa de M7 (33 departamentos × 6 cohortes × unas 25 variables × 71 años) cuesta del orden de milisegundos: estimado, no medido; se mide en E0 con el prototipo |
| Pesos de la red autosimilar (F1) | Matrices de 33 × 33 por exponente: $\zeta_{d}$ y $q_{dj}$ con logaritmos para no desbordar con $\alpha$ grande (con el interruptor $\alpha = \infty$ se usa la tabla de hoy y no se calculan potencias); se guardan una vez por valor de $\alpha$ del ensamble. Para la cascada por unidades, la forma anidada cuesta $O(N L)$ por año con $N \approx 1.100$ municipios y $L = 3$ niveles (M10.F1) | Microsegundos por corrida; la matriz se calcula una vez |
| Diferencia fraccional de Grünwald-Letnikov con pesos renormalizados y corrección aditiva (F2) | Pesos $\pi_{k}$ por la recursión $\pi_{k} = \pi_{k-1}(k - 1 - \gamma)/k$ y memoria de $12K$ subpasos (48 por año si $\delta > 0{,}2$); lo de hoy (RK4 o paso exponencial) más la diferencia entre el esquema con $\delta$ y con 0. Solo se corre si $\delta > 0$ | Del orden de $3 \times 10^{8}$ multiplicaciones por corrida completa a 12 subpasos (33 departamentos × 8 agendas × 6 cohortes × 684 subpasos × 240 de memoria) y 16 veces más a 48: segundos a minutos en JavaScript (estimado, no medido); una convolución por transformada rápida lo baja a $n \log n$ |
| Cascada por unidades de campo medio y de red (F3) | Iteración monótona sobre unidades binarias hasta el punto fijo (a lo sumo $N$ pasadas; $R_{\max} = 50$ cuenta las que no terminan, que debe ser 0) con umbrales sorteados una vez por semilla y unidad (`M10.F3`); estimador de Hill y ajuste de potencia de Clauset, Shalizi y Newman (2009) para $\hat\tau$. Con cola pesada se piden 100 semillas en un ensamble reducido de 10 juegos | Cada corrida cuesta hasta $R_{\max}$ veces el barrido de F1 en los años de cascada; el ajuste de potencia, segundos con los microdatos del CINEP |
| Pesos aleatorios de enlace (A1) | Un AR(1) por enlace con un factor común por motor emisor, sorteado por M10 con semillas pareadas entre base y contrafactual; 6 enlaces × 71 años. Con A1 prendido el ensamble pasa de 5 a 20 semillas por juego de parámetros (M10.A1) | Despreciable por corrida; cuatro veces el número de corridas del ensamble |

Citas de método que no están en el catálogo: Kalman, R. (1960), *Journal of Basic Engineering* 82(1): 35-45; Nelder, J. y Mead, R. (1965), *The Computer Journal* 7(4): 308-313; Park, D., Gelman, A. y Bafumi, J. (2004), *Political Analysis* 12(4): 375-385; Mason, K., Mason, W., Winsborough, H. y Poole, W. (1973), *American Sociological Review* 38(2): 242-258; DerSimonian, R. y Laird, N. (1986), *Controlled Clinical Trials* 7(3): 177-188. No se verificaron en esta sesión. Citas de método nuevas del 8-dic, no verificadas en esta sesión: Podlubny, I. (1999), *Fractional Differential Equations*, Academic Press; Granger, C. y Joyeux, R. (1980), *Journal of Time Series Analysis* 1(1): 15-29; Hosking, J. (1981), *Biometrika* 68(1): 165-176; Clauset, A., Shalizi, C. y Newman, M. (2009), *SIAM Review* 51(4): 661-703; Stark, R. y Bainbridge, W. (1980), *American Journal of Sociology* 85(6): 1376-1395; McPherson, M., Smith-Lovin, L. y Cook, J. (2001), *Annual Review of Sociology* 27: 415-444. Biggs, M. (2005), «Strikes as Forest Fires: Chicago and Paris in the Late Nineteenth Century», *American Journal of Sociology* 110(6): 1684-1714: su existencia y su tesis (huelgas de Chicago y París en ley de potencia de dos a tres órdenes de magnitud) se verificaron en la página de su autor; está en el catálogo (`biggs-2005-strikes-forest-fires`) y se cita como contexto, sin rol. No encontré en la búsqueda del 8-dic un estudio de adopción con un Bass de orden fraccional: la ecuación es una aplicación del método (derivada de Caputo con memoria; la forma de `M10.F2`), sin precedente de adopción que la respalde.

## Debilidades y alternativas

- **La capa de creencias queda partida en dos motores.** La confianza institucional y la interpersonal son de M6 (así está escrita su especificación, y así lo dicen la sección 2.3 de la arquitectura y T09); la sección 2.7, la página de motores, M8 y el encargo de M7 las ponían aquí (pregunta 4). Partida, la capa exige que un mismo evento (la pandemia, un estallido) mueva la confianza en M6 y el apoyo a la democracia en M7 sin sumarse dos veces.
- **Las creencias de M7 no tienen lector.** Ni M5 ni M6 ni M8 leen hoy el apoyo a la democracia, la percepción de corrupción, la polarización ni el rechazo a los migrantes, y nadie lee la curva de disposición: su reacción a la tecnología, a los terceros y a las ideas, que es lo que pidió Edwin, se reporta pero no mueve a otro motor (pregunta 3).
- **Siete entradas no tienen productor.** Victimización, violencia contra la prensa, llegada y cohorte del desplazamiento (M4), cobertura de programas (M3), memoria de revelaciones (M6), alternancia (M5), choque regional en desviaciones estándar y pandemia (M1): hasta que sus dueños las publiquen, M7 corre forzado en esos términos.
- **No hay encuestas de opinión antes de 1996, y $G$ y $A^{\text{mig}}$ empiezan en 2017 y 2018.** Toda creencia de 1970-1995 es supuesta, y esas dos no tienen calibración ni prueba de estructura: solo validan signos. Alternativa, solo para religión: la reconstrucción retrospectiva con la religión de crianza de Pew 2014.
- **La dinámica lenta no se identifica con 1996-2012.** Sin quiebres antes del corte, $\lambda$ queda casi plano en la verosimilitud (intervalos de 0,80 de ancho en la simulación de la verificación), y el nivel, los desvíos, los efectos de casa y la varianza de la cuña compiten entre sí: se fijan con previos declarados y se cuentan como parámetros efectivos.
- **Los instrumentos no empalman.** Católicos de 78,6 % en la ECP frente a 57 % en la ENDR en 2019; cambio de modo de LAPOP en 2020-2021 (en M6 pasa lo mismo con la confianza interpersonal: 14,8 % frente a 4,5 %). El modelo de observación los separa con efectos de casa, pero con pocas olas por instrumento esos efectos se confunden con el cambio real.
- **Los departamentos tienen pocas entrevistas** (de 12 a 300 por ronda) y LAPOP no tiene Chocó ni La Guajira en 2008-2014: los desvíos departamentales son contracciones hacia la región, y un mapa de creencias por departamento no se publica sin su intervalo.
- **El techo de la tecnología no se identifica antes del punto de inflexión** (con el internet hasta 2012 caben techos de 54 a 129), y en 2024 el celular y el internet ya pasan el techo del ajuste: en escenarios la adopción se congela hasta que el techo móvil la supere, y el techo es parámetro de escenario.
- **Las ideas no tienen p ni q colombianos**, los genéricos (0,03 y 0,38) son de segunda mano y de otro dominio, y ningún escalón de techo tiene un efecto medido; la evidencia que hay va en contra (aborto tras la C-355). Con una sola serie nacional, $p$, $q$ y la brecha de cohorte no se separan. La desigualdad tampoco ayuda: Van den Bulte y Stremersch dan +12,6 en la elasticidad de q/p al Gini sin estándares en competencia y de −2,7 a −3,5 con ellos, así que ni el signo es robusto y no entra. Alternativa: la de la arquitectura, series exógenas con escalones, y la difusión solo como explorador.
- **Los umbrales vienen de España, de laboratorio y de Rusia.** Con la distribución medida el modelo no reproduce la elasticidad de 1,9 de Enikolopov y otros (da 0,27 con $\pi_0 = 0{,}005$, $\pi_{1/2} = 0{,}1$, empuje de 0,002, $A = 0{,}4$ y $h = 0{,}3$, supuestos), el tamaño de los picos de umbral no está publicado y el agrupamiento no tiene cifra. Por eso el tamaño de la movilización lo pone M5 en forma reducida y los umbrales solo dicen si hay cascada. Alternativa: el logit de forma reducida de CHOQUES-MOTOR 3.3.
- **Casi todos los choques sobre las creencias de M7 son intervalos.** El único con cifra (Guriev y otros, 116 países) mueve sobre todo la confianza, que es de M6; aquí solo toca la percepción de corrupción, que en Colombia pasó de 79 % en 2017 a 52 % en 2023 (con 73 % en 2021) mientras la cobertura subía. No hay cobertura municipal de 3G antes de 2015. Alternativa: construir el panel de cobertura de 2008-2014 o usar los rayos como instrumento, como propone CHOQUES-MOTOR.
- **Las cuñas mandan.** El quiebre del apoyo a la democracia (2016) y los de la confianza (2013 y 2019-2021, en M6) no tienen causa medida; la prueba de estructura casi seguro bajará la calidad de las diferencias en creencias.
- **Pew no cuadra consigo mismo y no da todas las salidas.** La retención publicada (63 % y 65 %) no sale de su propia matriz (72 % y 55 %); las tasas anuales salen de suponer 25 años de exposición, y los destinos de las salidas de los protestantes y de los sin afiliación solo se acotan con los márgenes.
- **La secularización se aceleró.** La tasa católico → ninguna u otra derivada pasa de 0,15 % al año con Pew 2014 a 0,78 % con Pew 2024: una tasa constante anclada en 2014 subestimará 2013-2024. Si pasa, se reporta como falla y no se reajusta.
- **El largo plazo religioso lo fija la crianza, que no tiene ecuación.** Con la matriz de 2024 y la crianza constante, la fracción católica de largo plazo va de 0,41 a 0,58 según la crianza que se suponga (cálculo propio, ilustrativo): sin transmisión entre generaciones, la proyección más allá de unos 15 años es exploración.
- **Las agendas se pueden leer como toma de partido.** Todas se tratan igual, cada una con su contraagenda, las mismas ecuaciones y sin nombres de partidos ni personas; aun así, la lista de agendas es una decisión de valor (pregunta 2).
- **La dinámica de opinión tiene poca validación** (Flache y otros 2017): queda como experimento sin cifras.
- **Las pruebas grandes son de un solo caso.** El plebiscito y la consulta son un evento nacional cada uno; la geografía (33 departamentos) da algo de potencia, pero un acierto puede ser suerte.
- **Los fractales no tienen ningún parámetro medido en Colombia.** $\alpha$, $\alpha^{\text{soc}}$, $\delta$, $\eta$, $\omega^{\text{rel}}$, $\omega^{\text{red}}$ y $\beta^{\text{red}}$ son intervalos de peldaño 5: entran como sensibilidad, no como cifra. Si no le ganan al modelo de hoy fuera de muestra (V11), vuelven a su neutro. El único apoyo extranjero es de forma (huelgas de Chicago y París; umbrales de España).
- **El Bass fraccional estira la cola, y eso cambia qué se compara.** Con el vector central del celular (0,0011; 0,456; 123,9), ajustado con $\delta = 0$, y $\delta$ de 0,1 a 0,3 sin reestimar, la adopción de 2005 baja de 45,4 a 41,0, 38,5 y 37,8 por 100 y el 90 % del techo tarda 20, 23 y 26 años en vez de 18; el celular real ya iba en 51,9 (cálculo de escritorio, no un ajuste). Con $\delta > 0$ hay que reestimar $(p, q, m, \delta)$ juntos y comparar fuera de muestra (V11); el vector de hoy con otro $\delta$ es solo un ejemplo. Además, $\delta$ y $q$ mueven la misma curva: una sola serie nacional no los separa.
- **La red usa anillos, no distancias medidas.** Limítrofes, misma región y resto de la nación son una regla; los caminos reales de la copia (carreteras, comercio, migración interna, medios) pueden ser otros, y la región natural no anida a los limítrofes (un departamento limita con otra región). Las variantes con kilómetros, carreteras o flujos reemplazan el anillo; sin datos de cuál mide mejor, queda el anillo.
- **El $\eta$ de F3 no es «más cascada».** Mezclar umbrales uniformes quita a los que arrancan solos y la masa de 0,5: en el ejemplo la participación de campo medio baja de 1,55 % a 0,54 % con $\eta$ de 0 a 1; lo que sube es la razón de ramificación. La cola de tamaños sale solo de la cascada por unidades, que es exploración y no tiene dato colombiano con qué contrastarse hasta los microdatos del CINEP.
- **La lista de ocho agendas es una decisión de valor y dos de sus contraagendas no tienen serie propia.** La contraagenda de la anticorrupción se mide con $J$ y la de la acogida de migrantes, con $A^{\text{mig}}$ (las mismas series de M7.12), y la autonomía territorial y étnica no tiene una serie de actitudes verificada: solo resultados de consultas populares. Las tres quedan en exploración.

## Preguntas para Edwin

**Respuestas del 8-dic** (Edwin respondió D12 y las preguntas de `docs/ECUACIONES-MOTORES.md`; las de este documento se numeran distinto):

| Pregunta de este documento | Respuesta | Cómo se aplica |
|---|---|---|
| 1 (microdatos del CINEP y la ENDR) | Pedirlos todos, a nombre de Edwin (pregunta 1 de `docs/ECUACIONES-MOTORES.md`) | Sin cambio en las ecuaciones: son los datos que estimarían $\alpha$, $\delta$, $\eta$ y $\hat\tau$ (V11). |
| 2 (agendas) | «Las que se propongan», de 5 a 8, cada una con su contraagenda (pregunta 12) | Propuesta de ocho en la sección «Agendas y contraagendas» (M7.31); espera la aprobación de Edwin. |
| 3 (creencias que mueven a otros motores) | Como se recomendó (pregunta 13): la tolerancia mueve el cumplimiento (M6 la lee); lo demás, reporte hasta validar | $J$ va a M6 en escenarios; $W$, $S$, $G$, $D$, $P^{\text{ciu}}$ y $A^{\text{mig}}$ quedan como reporte o exploración. |
| 4 (dueño de la confianza) | Resuelta en la integración del 5-dic: M6 | Sin cambio. |
| 5 (términos sin efecto medido) | Sin cifra (pregunta 9): exploración | Los 11 términos quedan en exploración; los mecanismos fractales nuevos también son intervalos de peldaño 5 sin valor central. |

**1. ¿Pido ya, a su nombre, los microdatos del CINEP y los de la Encuesta Nacional de Diversidad Religiosa de 2019?**

- Ejemplo: Con los tableros públicos hay 9 puntos quinquenales por convocante (las luchas LGBTI pasan de 0 a 4 al año entre 1995 y 2015): no se puede estimar la persistencia de cada movimiento ni el contagio entre municipios, ni darle a ninguna idea p y q propios. Con los microdatos (unas 23.000 luchas de 1975-2015 con fecha y municipio) sí. La ENDR (11.034 casos en 5 regiones, Bogotá y San Andrés; sus microdatos no están publicados) daría la religión por región sin depender de muestras de 20 a 100 casos.
- Opciones: (a) Pedirlos ya: correo a sig@cinep.org.co y solicitud a la Universidad Nacional; la respuesta puede tardar semanas. (b) Seguir con lo público: la difusión de ideas queda como exploración (peldaño 5).
- Recomendación: (a). No cuesta plata, y sin esos datos la parte de ideas no sube del peldaño 5.

**2. ¿Qué agendas quiere que siga el modelo?**

- Ejemplo: Hoy solo dos agendas tienen más de un punto de serie colombiana: la aceptación de la homosexualidad (37,4 %, 54,4 % y 54,5 % en 1998, 2005 y 2012) y el aborto (27,7 % y 26,2 % lo justifican al menos algo en 1998 y 2012). Paz, ambiente, anticorrupción, derechos de las mujeres y derecho a protestar tienen un punto o un resultado electoral. Si la lista sale de los datos, el modelo hablará de lo que se midió y no de lo que importa, el mismo problema de la decisión D10.
- Opciones: (a) Usted lista de 5 a 8 agendas, cada una con su contraagenda, y la ola 2c busca sus series. (b) La lista sale de los datos disponibles.
- Recomendación: (a), con la regla de que cada agenda lleva su contraagenda y las mismas ecuaciones.

**3. ¿Las creencias de M7 deben mover a otros motores, o basta con reportarlas?**

- Ejemplo: Hoy M5 no lee la curva de disposición $W$ ni el apoyo a la democracia, y su agravio son siete motivos económicos; M6 usa la tolerancia observada y no la de M7. Así, que la percepción de corrupción suba con el internet o que el apoyo a la democracia caiga con una ruptura de élites se ve en el tablero, pero no cambia la protesta, los votos ni el cumplimiento.
- Opciones: (a) M5 toma $W$ y la cascada, y la percepción de corrupción como octavo motivo de su agravio (con su coeficiente como intervalo «sin evidencia»); M6 lee la tolerancia $J$ de M7 en escenarios. (b) Las creencias quedan como salida de reporte (Q6 y Q7) y $W$ como exploración sin lector.
- Recomendación: (a) para la tolerancia, que ya es una sola serie con la de M6, y (b) para $W$ y la percepción de corrupción hasta que V7 concluya: hoy sus tamaños son de peldaño 5 y moverían la protesta sin evidencia.

**4. ¿Quién es dueño de la confianza institucional y la interpersonal: M6 o M7?**

- Ejemplo: M6 ya tiene la confianza como estado (M6.11 a M6.16) porque decide con ella si la gente cumple, y T09 la pone ahí; pero la sección 2.7 de la arquitectura, la página de motores y M8, que la lee «de M7», la ponen en M7. Con dos dueños, un mismo choque (la pandemia) se contaría dos veces.
- Opciones: (a) M6 es dueño; M8 y la página la leen de M6. (b) M7 es dueño; M6.11 a M6.16 se mudan a M7 sin cambios y M6 solo los lee.
- Recomendación: (a): menos cambios, y la confianza queda junto a la decisión que la usa.

**5. ¿Los términos sin efecto medido de su clase quedan sin cifra o entran con un intervalo acotado por los datos?**

- Ejemplo: La regla 5 de la arquitectura dice que un efecto sin estudio no es cero sino un intervalo ancho; CHOQUES-MOTOR 5.1 deja sin cifra los canales cuya clase no tiene ningún efecto medido. Aquí ya entran con intervalo los que tienen una serie propia que no calibra ni valida nada (plataformas ±0,11 y noticias en la pandemia ±0,07). Quedan sin cifra 11 términos (cooperación, eventos y redes en las ideas, escalones de techo, agravio en los umbrales, organizaciones tras desastres, medios ante desastres y ciclo, presencia de migrantes, encuadre de prensa, sanción desigual y polarización de élites) porque su serie calibra o valida, o no hay serie.
- Opciones: (a) Mantener la excepción: esos términos son exploración. (b) Darles el mayor cambio observado de su variable aunque esa serie deje de validar (por ejemplo, ±0,10 en el rechazo a los migrantes, que entonces no prueba G2 ni G3).
- Recomendación: (a): con (b) se pierden las pocas pruebas que hay, y los intervalos saldrían de los mismos datos que deberían juzgarlos.

## Verificación

Hallazgos de las tres verificaciones independientes del 5-dic-2026 (matemática, evidencia, y choques y acople) y qué se hizo con cada uno. Los cálculos propios nuevos están en `calc_m7.py` (carpeta de trabajo, fuera del repositorio).

| Hallazgo | Lente | Gravedad | Qué se hizo |
|---|---|---|---|
| El techo móvil de M7.6 no puede superar el fijo; falta $a_k$; con $A > m$ la adopción baja | matemática | alta | Aplicado: techo con tope explícito y $\alpha_k = \text{logit}(\bar m/m^{\text{tope}})$ (con $b = 0$ da $\bar m$ exacto); $(m - A)^+$ y tope de 1 en la imitación (M7.5 y M7.6). |
| La cascada M7.22 no depende del empuje | matemática | alta | Aplicado: el empuje entra dentro de la curva y la cascada parte de 0; se reporta el número de puntos fijos. La elasticidad (0,27) y la participación (0,17 % a 1,15 %) se recalcularon y no cambian: el guion original ya ponía el empuje en la curva, la ecuación escrita no. |
| Los choques de afiliación suman cada año un efecto medido por episodio; exposición sin estandarizar; dos formas; ln 0 | matemática | alta | Aplicado: capa de nivel fuera del estado, entrada lineal en $L$ = 9 años, exposición en desviaciones estándar, una ecuación con términos en logaritmo y en puntos (cada uno en la unidad de su fuente) y forma exponencial sin ln 0 (M7.10, T4, R4, G4, E1). |
| La difusión de ideas M7.16-M7.18 no tiene cotas y diverge con p negativo | matemática | alta | Aplicado: tasa recortada en 0, paso exponencial exacto con 12 subpasos, techos en [0, 1] con $M + M^O \le 1$ y bajada explícita si el techo cae (cálculo propio: con p = −0,5 el apoyo ya no diverge). |
| Ninguna creencia está acotada a [0, 1] | matemática | media | Aplicado: recorte del componente lento y de la creencia con choques, tope conjunto $\Delta^{\max}$ y exposición acotada al soporte (M7.12 y M7.14). Se prefirió el recorte al logit para no cambiar el filtro. |
| λ no se identifica con 1996-2012; λ_D viene de datos posteriores al corte; los parámetros del nivel son libres de hecho | matemática | media | Aplicado: $\lambda_D$ sin central en modo histórico (0 a 0,9); 0,34 solo en escenarios después de V7, con rango recalculado (0,21 a 0,46); $\lambda = 0$ como modo base de las demás; filas para $\bar x$, $o$ y $\sigma_\epsilon$ con previo; «sin libres» pasa a «parámetros efectivos». |
| V7 casi no tiene potencia | matemática | media | Aplicado: criterio fijado con su potencia y prueba conjunta por departamento y ola; con potencia menor que 0,8 no concluye y las creencias no suben de peldaño. |
| La matriz Q está incompleta y N es absorbente | matemática | media | Aplicado: tres religiones (otra se suma a ninguna) con las seis tasas, dos con dato y cuatro acotadas con los márgenes de Pew 2024 (cálculo propio); sin estado absorbente mientras las tasas sean positivas; el largo plazo depende de la crianza y se declara como límite. |
| La crianza de 0,79 es de todos los adultos, no de la cohorte que entra | matemática | media | Aplicado: rango de 0,50 a 0,79 sin central y composición desde 2026 como exploración. |
| Los rangos de Bass son ajustes distintos, no incertidumbre | matemática | media | Aplicado: p, q y m como vectores conjuntos por ventana; el error fuera de muestra es una realización; el techo es parámetro de escenario. |
| La vecindad divide por el techo propio, llegada simultánea y techo nacional por debajo del ajuste | matemática | media | Aplicado: imitación con $A_j/m_j$, fecha de llegada por departamento ($\tau_{k,d}$ de M1) y covariables centradas en la media nacional de la ventana (con $b = 0$ el techo es el del ajuste nacional). |
| Doble conteo de difusión y relevo; recursión ambigua; brecha de 18-29 frente a 30 o más | matemática | media | Aplicado: techo propio por cohorte con brecha por año de nacimiento, mezcla de la cohorte más joven sin sobrescribirla (también en religión, M7.11) y nota de que p, q y la brecha no se separan con una serie nacional. |
| P = 4AO sin A + O ≤ 1; O sin ecuación; el ejemplo mezcla unidades | matemática | media | Aplicado: restricción $A + O \le 1$ en fracciones de adultos, ecuación de $O$ en M7.18, ejemplo del plebiscito corregido (0,14 en fracción del censo electoral); V9 solo prueba la fecha. |
| M7.21: A = 0, z < 0, biestabilidad, lectura de h y contraste del 0,4 % | matemática | media | Aplicado: $W = 0$ si $A = 0$, $\min\lbrace 1, M/A\rbrace$, $F = 0$ si $z < 0$, h sin central, frase de la biestabilidad corregida con una rejilla propia y el 0,4 % del 21N fuera de los contrastes. |
| La columna Neutro no reproduce la historia | matemática | media | Aplicado: neutro = forzado para lo que M7 exporta, serie suavizada guardada como dato, cuñas como residuo con los parámetros de cada corrida y «forzado» en la columna Neutro de p, q, ζ y λ. |
| V1 usa covariables posteriores al corte | matemática | media | Aplicado: V1 prueba en el tiempo solo el techo fijo; el móvil se prueba dejando departamentos fuera, con la cobertura instrumentada y el VIF; hasta entonces es exploración. |
| Faltan parámetros y definiciones de entradas | matemática | media | Aplicado: filas de $m^{\text{tope}}$, $m^{\min}$, $M_0$, $\bar x$, $o$, $\sigma_\epsilon$, $\bar U$, $\Omega^{\text{desp}}$, $\kappa^{\text{sale}}$, $\omega^{V,c}$, $\text{Org}^{\text{rec}}_0$, $\omega^{\text{AOD}}$, $\bar\Delta^{\text{edad}}$, $e_t$ y la tecnología nueva; entradas con unidad y motor; $\alpha_k$ queda determinado y $N^{18+}$ sale de M7.1. |
| Los intervalos de E2, N1 y N2 se vuelven enormes y sin cota | matemática | media | Aplicado en parte: $\bar U$ = 13,2 % y desempleo acotado al soporte medido (8,6 % a 20,5 %), recorte a [0, 1] y tope conjunto. No se puso $\min\lbrace \text{damn}/N; 0{,}1\rbrace$: los 10 pp son la unidad del coeficiente («por +10 pp»), no el soporte medido (el RUD llega a 33,9 % en Chocó y 29,5 % en Magdalena); se acota al mayor valor de la muestra de LAPOP que fijó el ancho, por calcular porque no trae Chocó ni La Guajira. E2 sigue con el ancho de su casilla (regla única); la satisfacción con la democracia queda como contraste. |
| Divisiones por cero y logaritmos de cero | matemática | baja | Aplicado: $m^{\min}$, $\Gamma \ge 0$, $W = 0$ si $A = 0$, forma exponencial en M7.10 y varianza con el estado en M7.15. |
| La varianza de M7.15 usa el dato; gaussiano para fracciones y religión | matemática | baja | Aplicado: varianza con el estado y logit multinomial para la religión. |
| Identidades de población: u > 1, N < 0, conservación, cohortes, mortalidad | matemática | baja | Aplicado: stock urbano con llegadas y salidas, $N \ge 0$, conservación nacional, supervivencia del acumulado, reparto de migrantes por edad y fracción de la cohorte en 12-17 años. |
| θ^Vic y C^med sin escala definida | matemática | baja | Aplicado: $\tilde z$ estandarizada en el año base y $\theta^{\text{Vic}}_D$ dividido por la diferencia de $\tilde z$ entre zona y nación (por calcular); $C^{\text{med}}$ con mínimo y máximo históricos y recorte. |
| θ^corr absoluto sobre otra media; cobertura de 2008-2014 por urbanización | matemática | baja | Aplicado: $\theta^{\text{corr}}$ en la escala de $G$ (la versión de 2020 da +1,4 puntos con media de 77 %, cercana a la de $G$), rol supuesto; la cobertura de 2008-2014 ya no se reparte por urbanización. |
| Dos integradores para la misma forma de Bass | matemática | baja | Aplicado: una convención, tiempo continuo con 12 subpasos en M7.5 y M7.16; $p_0$ y $q_0$ se leen como continuos (sin verificar en el original). |
| I2 dice «mismo año» y la alternancia llega del año anterior | matemática | baja | Aplicado: un año en escenarios, por el orden del paso. |
| Colisiones de notación | matemática | baja | Aplicado: $A^{\text{tec}}$, $\alpha_k$, $b^{y}$, $b^{u}$, $b^{c}$, $d_D$, $P^{\text{div}}$ y $0 < \mu \le 1/2$. |
| λ_D sale de LAPOP 2016→2018, patrón reservado que valida en V7 | evidencia | alta | Aplicado: $\lambda_D$ histórico sin central; el par 2016→2018 queda para V7 y solo después fija $\lambda^{\text{esc}}_D$. |
| G y A^mig no tienen datos antes de 2017 y 2018 | evidencia | alta | Aplicado: se declaran de validación y exploración, con λ sin central; sale «el agravio» de la prueba de estructura y la ECP de 2007-2011 de la calibración. |
| V1 entrena con covariables que no existen antes de 2015 | evidencia | media | Aplicado (con el hallazgo matemático de V1): $b$ sin evidencia hasta correr el panel. |
| Estudios con dos roles | evidencia | media | Aplicado: tabla «Estudios y roles» partida por fecha; Payne calibra hasta 2012; la ENDR y la ECP solo validan; el par 2018 → 2020 del Latinobarómetro sale de V7 porque fija el ancho de S1. |
| Δ^q_alt sin rango duplicado, mal citado y con peldaño subido | evidencia | media | Aplicado: rango duplicado [0; 0,08] con la regla [0, 2 × central] del documento (el hallazgo también admitía 0 a 0,12); cita del informe de 2026, p. 13; decae con $\lambda_D$. |
| Tres métodos para el ancho de las creencias y unidades mezcladas | evidencia | media | Aplicado: una regla escrita (IC de la misma creencia si se midió; si no, `intervalo` de la casilla), 1 punto = 0,01 de fracción declarado y signo negativo anotado en S1. S1 conserva ±13,1 porque es el IC de la misma creencia. |
| Las tasas de Pew son supuestos, no anclas; rango sin muestreo; categorías distintas | evidencia | media | Aplicado: rol supuesto y peldaño 4, rango con muestreo y exposición, «ninguna u otra» en 2014 y 2024, campo de Pew 2014 posterior al corte declarado. |
| h con peldaño 3 y cifra de segunda mano | evidencia | media | Aplicado: h sin central, peldaño 5, Centola solo como forma y con la nota del MIT marcada. |
| p0 y q0 con peldaño 3 | evidencia | media | Aplicado: peldaño 5, rol supuesto genérico, rango [0, 2 × central] y subpasos. |
| δ^coh aplicada a todas las agendas | evidencia | media | Aplicado: solo protesta y derechos de las mujeres (peldaño 3, supuesto); las demás, 0 a 0,13 sin evidencia. |
| Extremos de Bass de ventanas mezcladas; falta el vector de 2012 | evidencia | media | Aplicado: nueve vectores etiquetados, con el de 2012 completo; el 13,2 es del ajuste hasta 2008. |
| G1 y G5 contados como cifra; RUV no citado; anclaje como validación | evidencia | media | Aplicado: «dato disponible, parámetro por construir», ids del RUV, subregistro (9 %), anclaje fuera de «Valida con», reparto verificado solo en 2024 y cuenta corregida. |
| Unidad y escala de β en E1, G4, R4, N1, N2 y S1 | evidencia | media | Aplicado (con el hallazgo matemático de la afiliación): efecto por episodio repartido en 9 años, exposición estandarizada y conversión de puntos a fracción. |
| Filas «sin evidencia» sin intervalo y anchos de clase incoherentes | evidencia | media | Aplicado en parte: cada fila lleva intervalo o «(sin cifra)», y la regla del ancho de clase queda escrita (central sin duplicar, como CHOQUES-MOTOR 5.2). No se ensanchó $\theta^{\text{rev}}_G$ con el IC de LAPOP: ese IC es de otro ítem, no de $G$; se dejó el `intervalo` de la casilla y se anotó que el ítem cercano cae dentro. |
| V8 con cifras de otros quinquenios y el mismo tablero en dos roles | evidencia | media | Aplicado: periodos corregidos, prueba de signo y orden, subregistro de 2016-2019 marcado y tableros separados por fecha. |
| Ids y citas del catálogo | evidencia | baja | Aplicado: `dane-ecp-microdatos`, `f13-attanasio-ifs-2005-familias-en-accion`, ids del RUV, sin `un-wpp-2024` en la urbanización, $\xi$ citado al informe de LAPOP 2023 vía T09 y 0,876 con su procedencia. No se cambió 0,785 de 2024: está en `datos/wdi_wgi.json` (WDI, 78,52 %); ni la población de 1970: `f16-wdi-colombia-estructura-1960-1995` está unido a `wdi-colombia-api` en el catálogo. |
| θ^corr de un borrador y con rol de ancla | evidencia | baja | Aplicado: las dos versiones citadas, equivalente de la expansión media, rol supuesto y la advertencia de T09. |
| m^crit y la elasticidad al Gini sin ecuación | evidencia | baja | Aplicado: salen de la tabla; quedan como nota, con el signo negativo de Van den Bulte y Stremersch con estándares en competencia. |
| Ceros de t0, coberturas de G, ECP 2007-2011, ENDR, municipios, unidad de Org y P^eli | evidencia | baja | Aplicado en la tabla de estado y en la pregunta 1. |
| La crianza de entrada es la de todos los adultos | evidencia | baja | Aplicado (con el hallazgo matemático de la crianza). |
| Fuentes secundarias sin marca | evidencia | baja | Aplicado: V6 (Wikipedia), FLIP (IJNet), sismo (prensa), confianza en noticias de LAPOP (sin releer), 0,34 de 2024 derivado de la página de 2025 y CNMH 152 frente a 143. |
| Cálculos propios con supuestos no dichos; Morris con pares que no son incertidumbre | evidencia | baja | Aplicado: cada cálculo propio dice sus supuestos y el guion (`calc_m7.py`) queda en la carpeta de trabajo; el cribado de Morris excluye los pares y cuenta un factor por vector de Bass. |
| Con la tabla, el Bass hace bajar la adopción en escenarios | choques y acople | alta | Aplicado: $(m - A)^+$, vectores conjuntos y neutro forzado. Los $b$ quedan con signo no negativo pero sin ancho, porque su clase no tiene efecto medido (pregunta 5). |
| La curva W no tiene lector y los dos «agravios» no son el mismo | choques y acople | alta | Aplicado: $W$, M7.21 y M7.22 quedan como exploración sin lector, $G$ pasa a llamarse percepción de corrupción, V6 no cuenta para M7 y se quitó «el agravio llega a M5 dentro de W»; la pregunta 3 decide si M5 los toma. |
| Siete entradas sin productor | choques y acople | alta | Aplicado en M7: columna «Contrato» en las entradas y regla de serie exógena de escenario mientras falten. Los otros motores no se tocaron (fuera del encargo). |
| Variables con dos dueños | choques y acople | alta | Aplicado en M7: cobertura (dueño M1; M7 convierte), migrantes (M1 stock y enclave; M7 reparto), población (dueño M7), alternancia (M5), $J$ como una sola serie con la de M6 y la confianza a la pregunta 4. |
| Las creencias no tienen lector declarado | choques y acople | media | Aplicado: cada salida dice su lector o «salida de reporte, sin lector»; pregunta 3. |
| Las sumas de M7.1 a M7.3 usan el mismo año | choques y acople | media | Aplicado: $t' \le t - 1$ y G5 con un año de rezago. |
| E1 aplica cada año un efecto por episodio | choques y acople | media | Aplicado (con el hallazgo matemático de la afiliación); $\tilde S^{\text{eco}}$ se pide a M1. |
| Doce términos «sin cifra» sin intervalo | choques y acople | media | Aplicado en parte: T4 con el ancho de su clase; R3 y S4 con el mayor cambio de su propia serie, que no tiene otro rol. Los demás quedan en exploración como excepción escrita a la regla 5 (pregunta 5): los anchos propuestos para G2, G3 (±0,10) y $\gamma$ (±0,17) saldrían de series que validan o calibran (regla 6). |
| Falta la tabla de creencias × familias; J y P^ciu sin términos | choques y acople | media | Aplicado: tabla de 5 × 7 con 20 casillas con el intervalo de su clase, 7 en exploración y 1 que lleva M6, con tope conjunto por creencia. |
| G sin calibración y validada con la serie que fija su nivel; T2 en nivel; R1 con otro ítem | choques y acople | media | Aplicado en parte: $G$ sin calibración (la ECP de 2017-2023 solo valida el signo), T2 declarado como término de nivel equivalente a la Δ de la matriz y R1 contrastado con el ítem de LAPOP como otro ítem. No se redefinió $G$ con el ítem de LAPOP: el repositorio solo lo tiene en 2016 y 2018 (matriz `terceros.opinion`), no desde 2004. |
| Roles de eventos que no coinciden con la matriz | choques y acople | media | Aplicado: T1 partido por fecha, G5 sin el anclaje y con su clase aclarada, N1 y N2 como prospectiva V10 con criterio. |
| Unidades y resolución de las salidas | choques y acople | media | Aplicado: normalización a 0-1 para M8, $\mathrm{rev}^{\text{dom}}$ = hallazgos × $C^{\text{med}}$, agregación por subregión y población municipal como reparto fijo; las autonomías étnicas siguen sin dueño. |
| Aristas que faltan en el diagrama | choques y acople | media | No aplicado en la página (fuera de este encargo, que es M7.md y M7.json): M7 lista las aristas que faltan y las etiquetas que sobran. |
| La tecnología nueva no tiene fila; s^red constante | choques y acople | media | Aplicado: filas de tecnología nueva (p de 0,001 a 0,007, q de 0,25 a 0,46, techo de escenario) y $s^{\text{red}}$ como trayectoria de escenario. |
| Sin recorte ni criterio de rechazo por término | choques y acople | media | Aplicado: recorte, tope conjunto, $\bar U$ definido y una «Prueba» en cada término. E2 no pasa a primeras diferencias: el ancho de la casilla es en niveles (las diferencias quedan como nota). |
| Sin proyección de población ni muertes de choques | choques y acople | media | Aplicado en parte: se agregan las muertes de un contrafactual y el reparto de migrantes por edad y área. La proyección sí existe: la del DANE llega a 2042 (`h4-dane-proyecciones-poblacion-municipal-area-sexo-edad`) y sirve de $N^{\text{obs}}$ en los escenarios. |
| Símbolos sin definir | choques y acople | media | Aplicado (con el hallazgo matemático de parámetros faltantes); I3 y R2 listan solo los parámetros de su ecuación. |
| κ^urb y τ_FA | choques y acople | baja | Aplicado: $\kappa^{\text{urb}}$ de 0 a 1 sin evidencia; $\tau_{\text{FA}}$ en fracción, por área. |
| «Log puntos» con dos escalas | choques y acople | baja | Aplicado: «unidades de ln (0,061 ≈ 6,1 %)». |
| Solidez con otro vocabulario que la matriz | choques y acople | baja | Aplicado: alta, media o baja de la matriz y «sin evidencia» como marca aparte; I1 e I5 dicen que lo que usa M7 es exploración. |
| Rezagos de S2, N2, I2 y E2 | choques y acople | baja | Aplicado: S2 contemporáneo (la medición abarca dos años, no es un rezago), N2 con ventana de 0 a 6 años, I2 de un año y E2 documentado. |
| R1 no dice quién lleva la descertificación | choques y acople | baja | Aplicado: nota de que la llevan M6 como evento. |
| El JSON no trae momento, neutro, rango ni ids | choques y acople | baja | Aplicado: `id` y `prueba` en cada choque; `cuando`, `rango`, `neutro` y `peldano` en las salidas; `contrato` en las entradas. |

## Integración (5-dic-2026)

Cambios de contrato que hizo la integración de los motores (detalle en `docs/ECUACIONES-MOTORES.md` y `datos/ecuaciones_motores.json`):

- Contrato de entradas al día: lo que ya publican M1, M4, M5 y M6; la sanción desigual llega de M6.
- La curva de disposición se entrega como función del empuje: M7 ya no lee el empuje de M5 en el mismo año (era el único lazo dentro del año).
- Lectores que faltaban: M3, M6 y M8 leen la población; M8, los migrantes; M5, la capacidad de los medios.

## Cambios del 8-dic

### Qué cambió, por qué y con qué decisión

- **D12.** La capa de creencias entra como experimental con su prueba de rechazo (V7); la dinámica de opinión (M7.23 y M7.24) va sin cifras. Párrafo de estatus al comienzo.
- **Pregunta 9** (5 de este documento): los términos sin ningún efecto medido quedan sin cifra; los 11 de la lista siguen en exploración y los mecanismos fractales nuevos entran como intervalos de peldaño 5 sin valor central.
- **Pregunta 13:** la tolerancia $J$ mueve el cumplimiento (M6 la lee en escenarios); el apoyo a la democracia, la percepción de corrupción, la polarización, el rechazo a los migrantes y la curva $W$ siguen como reporte o exploración hasta que pasen su validación. Se marcó en la tabla de salidas.
- **Pregunta 12:** propuesta de ocho agendas con su contraagenda (M7.31 y sección «Agendas y contraagendas»); cada una con su serie, su año de inicio, su peldaño y quién la lee. Siete eran las de hoy: el aborto se une a mujeres y entran migrantes y autonomía.
- **F1 (M7.26):** red autosimilar con la forma de `M10.F1` para la tecnología (M7.5), las ideas por cohorte (M7.16) y la conversión religiosa (M7.28): cercano que conserva la tabla de vecindad y lejano que cae como potencia de una distancia de árbol (limítrofes, región, nación), y homofilia por cohorte; el neutro es la tabla de hoy ($\alpha = \infty$).
- **F2 (M7.27):** Bass de orden fraccional, con la forma de `M10.F2` en subpasos, para la adopción de celular, internet y banda ancha (M7.5 y M7.6) y para la difusión de ideas (M7.16); neutro $\delta = 0$, que deja correr el RK4 y el paso exponencial de hoy. La memoria entra como corrección aditiva porque el esquema crudo no da RK4 con $\delta = 0$.
- **F3 (M7.29):** umbrales de M7.21 mezclados con uniformes ($\eta$) sobre la red de F1, en campo medio (lo que entrega M7.22, neutro $\eta = 0$) y como cascada por unidades (exploración, de donde sale $S$ y $\hat\tau$); entrega $S_{k,d,t}$ a M5, solo en exploración.
- **Conversión religiosa por redes (M7.28):** las tasas hacia la evangélica dependen de la influencia del entorno, con la tasa nacional de Pew intacta; neutro $\beta^{\text{red}} = 0$.
- **A1 (M7.30):** los seis enlaces de conducta que entran a M7 (ingreso y desempleo de M2, violencia de M4, resultado electoral de M5, revelaciones y sanción desigual de M6) llevan el peso aleatorio de `M10.A1`, con su escala $h_{e}$ y $\kappa = 1/(1-\pi)$; los contables y los estados de choque de M1 quedan con $\sigma = 0$. Neutro: $\sigma = 0$ y $\pi = 0$.
- **Pruebas de rechazo nuevas:** V11 (los fractales frente a su neutro, fuera de muestra, y el protocolo de Clauset y otros para la cola) y V12 (A1 frente a $\sigma = 0$); si no ganan, vuelven a su neutro y quedan como sensibilidad.
- **Textos que se actualizan:** la fila de estado de las agendas pasa de siete a ocho; las preguntas 1 a 5 de este documento llevan la respuesta de Edwin (sección «Preguntas para Edwin»).

**Comprobaciones hechas**

- **Dimensiones:** $w_{dj}$, $\psi_{cc'}$ y $\tilde w_{k}$ son adimensionales y cada fila suma 1 (filas de 33 × 33: suma de 1,000000000000 con $\alpha$ de 0 a 40); $\upsilon$ y $\omega$ son razones; $\eta \in [0, 1]$; con $\gamma < 1$, $p$ y $q$ pasan de «por año» a «por año$^{\gamma}$» (se reestiman); $S$ es un conteo de unidades o su fracción; $v^{\text{rec}}$ conserva la unidad de $v$.
- **Cotas:** la influencia de F1 es un promedio de números en [0, 1]; $\upsilon \in [0, 3]$; el paso de memoria es estable ($\Delta t^{\gamma} r \le 0{,}24$) y la adopción no pasa del techo ni baja de 0 (corridas con $\delta$ de 0,1 a 0,3: techo alcanzado en 31 años 122,7, 120,5 y 117,5 de 123,9); $S \le N$; la escala $h_{e}$ mantiene $v^{\text{rec}}$ en su rango (el desempleo con identidad salía negativo en 1 % de los años con $\sigma = 0{,}5$; con logaritmo, nunca).
- **Neutro = hoy:** el interruptor $\alpha = \infty$ da la tabla de hoy sin diferencia; $\alpha^{\text{soc}} = 0$ da el promedio de hoy ($0{,}478448760548$ en las dos); $\delta = 0$ da los pesos 1, −1, 0… y $\tilde w_{1} = 1$; $\eta = 0$ y $\omega^{\text{red}} = 0$ dan el punto fijo de hoy ($2 \times 10^{-14}$); $\sigma = 0$ da $\omega = 1$. Hallazgos de esta revisión: (1) el esquema de memoria crudo con $\delta = 0$ se aparta de RK4 en 2,7 por 100, por eso la corrección aditiva; (2) con distancias de árbol por región, un limítrofe de otra región quedaba más lejos que un no limítrofe de la misma y $\alpha \to \infty$ no devolvía la tabla de hoy: los limítrofes son el primer anillo.
- **Otras pruebas de escritorio** (`pruebas_m7b.py`, carpeta de trabajo): con $\kappa = 1/(1-\pi)$ la media de $\omega$ sale entre 0,997 y 1,004 con $\pi$ de 0 a 0,3, la autocorrelación 0,70 y la correlación entre enlaces 0,41; la cascada por unidades (1.000 unidades, 40.000 corridas) da $\hat\tau$ de 1,46 a 1,48 con $\eta$ de 0, 0,5 y 1, cerca de la referencia crítica de 3/2 y topada por el número de unidades; $\Delta t^{\gamma} r \le 0{,}24$ en los rangos declarados.
- **KaTeX, JSON y regresión:** las fórmulas nuevas compilan con KaTeX 0.16 (verificador `katex_check.cjs`); `datos/motores/M7.json` parsea y dice lo mismo que este documento; `node tools/regresion.js` sigue dando «Sin regresión» (no se tocó `src/`).

### Para la integración

- **Ecuaciones nuevas:** M7.26 a M7.31 (seis): M7 pasa de 25 a 31. **Parámetros nuevos:** 14 filas (21 símbolos): $\alpha_{k}$ (4), $\alpha^{\text{soc}}_{k}$ (2), $d_{0}$, $D_{1}$ y $r$, $\omega^{\text{rel}}$, $\beta^{\text{red}}$, $\upsilon_{\max}$, $\delta_{k}$ (2), $K$, $\omega^{\text{red}}$, $\eta$ y los cuatro de A1; todos peldaño 5 (sin evidencia o regla), ninguno libre. M7 sigue sin libres. $\hat\tau$ no es un parámetro: sale de la corrida.
- **Variables nuevas del contrato (dueño M7):** $S_{k,d,t}$ (fracción de las unidades del departamento; a M5, mismo año, solo exploración; neutro $\mathcal M^{\ast}$) y $\nu_{k,d,t}$ con $\hat\tau$ (a M10, reporte). **Cambia:** el apoyo a las agendas $A_{k,d,t}$ y $O_{k,d,t}$ pasa de 7 a 8 agendas (a M5, M6 y M8; mismo año): M8 usa la lista en su término de ideas (ya actualizado en `docs/motores/M8-actores-y-alianzas.md`) y M5 en $\Delta A^{\text{mov}}$.
- **Flechas:** ninguna entre motores es nueva. Con A1 pesan las que ya existen y entran a M7 (la clasificación de `datos/acople_aleatorio.json`): M2 → M7 (ingreso y desempleo), M4 → M7 (violencia), M5 → M7 (resultado electoral), M6 → M7 (revelaciones y sanción desigual), todas del año anterior. M7 → M5 ($S$, mismo año, solo exploración) y M7 → M6 ($J$, mismo año, en escenarios; decisión 13) ya existían.
- **Lo que piden M5, M6, M8 y M10:** M5 puede leer $S_{k,d,t}$ donde hoy lee $\Delta A^{\text{mov}}$ (M5.13), solo en exploración; M5, M6 y M8 aplican A1 a lo que reciben de M7; M10 sortea los pesos $\omega_{e,t}$, guarda las tablas de pesos de F1 (departamento por departamento, por valor de $\alpha$), suma $\alpha_{k}$, $\delta_{k}$ y $\eta$ al ensamble y los factores nuevos al cribado de Morris, y corre F3 con 100 semillas en el ensamble reducido de 10 juegos (`M10.F3`).
- **Formas canónicas:** M7.26, M7.27, M7.29 y M7.30 usan las de `M10.F1`, `M10.F2`, `M10.F3` y `M10.A1` con sus letras ($\varphi_{e}$, $\kappa = 1/(1-\pi)$, $h_{e}$, $\tilde w_{k}$, $\eta$). Dos precisiones para M10: (1) F1 supone que los vecinos de hoy son el anillo más cercano de la distancia de árbol; con regiones, un limítrofe de otra región debe contarse en el primer anillo (M7.26); (2) F2 con paso de 1/12 de año necesita la corrección aditiva del neutro (M7.27), porque el esquema crudo con $\delta = 0$ es un Euler y no el RK4 de M7.5.
- **Registro de procedencia (un estudio, un rol):** Biggs (2005) se cita como contexto, sin rol (`biggs-2005-strikes-forest-fires` en el catálogo); Stark y Bainbridge (1980), McPherson y otros (2001), Podlubny (1999), Granger y Joyeux (1980), Hosking (1981) y Clauset y otros (2009) son citas de método sin verificar. Los ítems de las agendas marcados «por verificar» (LAPOP, WVS olas 2005 y 2018, Latinobarómetro) van a la ola 2c.
- **Cuentas de ECUACIONES-MOTORES.md:** la ficha de M7 (25 ecuaciones, 96 parámetros) pasa a 31 ecuaciones y 110 parámetros; «libres: ninguno» no cambia; la sección 4 (capa de creencias) debe decir «experimental» y citar V11 y V12; la sección 9, preguntas 9, 12 y 13, quedan respondidas (la 12 con la lista propuesta, pendiente de aprobación).

### Preguntas para Edwin

**1. ¿Aprueba esta lista de ocho agendas, cada una con su contraagenda, y la forma de nombrarlas?**

- Ejemplo: La agenda 3 junta los derechos de las mujeres y la decisión reproductiva, y su contraagenda dice «mantener los papeles de género tradicionales y restringir el aborto». La 5 y la 7 no traen una segunda serie para su contraagenda: esa contraagenda es la tolerancia a saltarse la ley ($J$) y el rechazo a los migrantes ($A^{\text{mig}}$), que M7 ya mide; la 8 (autonomía territorial y étnica) solo tiene resultados de consultas populares, no una encuesta de actitudes. Las series de las agendas 1, 2, 4 y 6 están en parte «por verificar» en las rondas de LAPOP y WVS.
- Opciones: (a) Aprobar las ocho, con la 7 y la 8 marcadas como exploración. (b) Aprobar las seis primeras y dejar migrantes y autonomía para cuando haya datos. (c) Cambiar la lista o los nombres (por ejemplo, separar el aborto de los derechos de las mujeres, que son dos series distintas).
- Recomendación: (a): cada agenda lleva su contraagenda y las mismas ecuaciones, y la 7 y la 8 quedan en exploración sin cifra, como las demás de peldaño 5.
