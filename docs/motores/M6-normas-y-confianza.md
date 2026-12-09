# M6 · Normas, cumplimiento y confianza

> 5-dic-2026 · Rama `contrafactuales-pnd`, sin commits. Especificación del motor M6 de `docs/ARQUITECTURA-MOTOR.md` (secciones 2.3, 2.8 y 4.5), con la reacción a choques de `docs/CHOQUES-MOTOR.md` y `datos/matriz_choques.json`, y las fuentes de `docs/FUENTES-MOTOR.md` y `datos/catalogo_fuentes.json`. Su par legible por máquina es `datos/motores/M6.json`. No cambia código. Corregida el mismo día con tres verificaciones independientes (matemática, evidencia, y choques y acople); qué se hizo con cada hallazgo está en la sección «Verificación», al final. Las cifras de prueba se calcularon con guiones fuera del repositorio (`simular_m6.py`, `trampas_m6.py`, `trampas_cota.py`, `mu2.py` y, tras la corrección, `recalculo.py`, en la carpeta de trabajo de la sesión).

## Qué resuelve

- **Q5**, su corazón: por qué una empresa, un trabajador, un funcionario o un cultivador se salta una regla, y cuánto pesa cada motivo (ganancia, detección, impunidad, severidad, ilegitimidad, pares, necesidad y coerción), repartido con valores de Shapley por dominio, región y año.
- **Q4**: marca las «normas de papel», reglas del registro ADICO que el motor predice que no se cumplirán. **Q6 y Q7**: pone el eje de confianza de la malla y evalúa medidas como la factura electrónica, los avisos de la DIAN o los aportes de nómina.
- **Q1**: entrega a M2 la evasión y la informalidad, y a M3 cuánto cambian los momios del desvío (por las auditorías, la legitimidad y la coerción), que M3 aplica dentro de su cota de fuga cuando corre en E1; el desvío, su detección modelada en E2 y los hallazgos son de M3, y la fuga sigue siendo una cota.
- **Q2**: muestra cómo el internet móvil, las revelaciones que llegan de fuera, la descertificación, los estallidos, las ideas y movimientos nuevos, la pandemia, los desastres, el desempleo y la inflación mueven la confianza y, por ella, el cumplimiento.

## Estado

Escala: las 6 regiones del zoom (r = Caribe; Antioquia y Eje Cafetero; Andina con Bogotá; Santanderes; Pacífico; Orinoquía y Amazonía) y el agregado nacional con pesos de población; la evasión solo existe como serie nacional, y lo que llega de M2 (desempleo, inflación, Gini, ingresos) es nacional. Paso anual, en el lugar 6 del reloj (después de M3 y antes de M4 y M2). Dominios d: IVA (`iva`), renta de sociedades (`ren`), laboral (`lab`), cartera declarada en mora (`car`), fondos públicos (`fon`, solo el cambio de los momios, para M3 en E1) y coca (`coc`, solo exploración). Años de referencia (el subíndice 0): 2012 para el cumplimiento, 2014 para la confianza, 2019 para normalizar la factura electrónica y el año de arranque para el zoom. Antes de 1996 no hay encuestas de opinión abiertas: todo lo de confianza es latente (peldaño 5).

| Símbolo | Qué es | Unidad | Rango | Valor inicial y su fuente |
|---|---|---|---|---|
| $L_{r,t}$ | Legitimidad del Estado: la confianza institucional latente | fracción, en la escala del índice LAPOP de 5 ítems | [0, 1] | 0,517 en 2008 (índice LAPOP de 5 ítems, `lapop-americasbarometer-colombia`; T09, tabla 1). Para 1996-2007 se infiere con M6.15 desde Latinobarómetro (`latinobarometro-microdatos`) y LAPOP de 4 ítems (2004-2007). Para 1970-1995 es latente: el valor de 1996-1998 ± 50 %, peldaño 5 (regla de T09, P1.3) |
| $L^{c}_{r,t}$ | Legitimidad de fondo, sin la capa de choques del año | igual que $L$ | [0, 1], recortada cada año | Igual a $L$ en el primer año con dato |
| $R_{t}$ | Memoria de las revelaciones de corrupción (pulso que decae) | revelaciones de exposición nacional (1 = una del tamaño del caso de dic-2016: pagos admitidos de más de USD 11 millones, `ficha-plan-2014:12`) | [0, ∞) | 0 en 1970, el primer año de `datos/choques_historicos.json` (arranque convencional) |
| $T^{p}_{r,t}$ | Confianza interpersonal: «se puede confiar en la mayoría» | fracción, en la escala de Latinobarómetro (P9STGBS) | [0, 1], recortada | 0,232 en 1996 (Latinobarómetro; panel de otro agente, no reverificado, T05 P5; se trata como supuesto ± 50 %); en 2023, 0,148 sin ponderar y 0,167 ponderado (`latinobarometro-microdatos`, T09). Para 1970-1995 es latente ± 50 % |
| $w_{\tau,r,t}$ | Proporción de cada tipo entre quienes no incumplen por necesidad: cumplidor (C), vivo (V), rebelde (R) y arrogante (A) | fracción; suman 1 | simplex | No hay frecuencias medidas (T05-19). Previo: la tolerancia declarada a evadir acota los tipos, $w_V+w_A\le 0{,}29$ y $w_V+w_R+w_A\ge 0{,}24$ (en 2023, el 26,4 % ve «algo o muy justificable» evadir impuestos; IC de 24 a 29 %; Latinobarómetro, P22ST de 6 a 10; T05-11); el paso de la actitud al tipo no tiene dato (peldaño 5) y el reparto dentro de esas cotas es plano (Dirichlet(1, 1, 1, 1) truncada) |
| $x_{d,r,t}$ | Fracción que incumple en el dominio d | fracción | [0, 1] | IVA: 0,302 en 2005; renta de sociedades: 0,395 en 2007 (`h1-carf-documento-tecnico-recaudo-por-gestion-2022`, series de la DIAN; en el IVA y la renta es una fracción del recaudo potencial, no de contribuyentes). Laboral: 0,545 en 2001 (13 áreas, empresas de hasta 5 trabajadores; `dane-ech-2001-2006`, serie `informalidad_dane_13areas_t5_2001_2014` de `datos/colombia_historico.json`). Fondos: no se modela el nivel, porque la fuga no se mide; M6 solo calcula el cambio de los momios (M6.10), y usa la fuga de M3 (de 2 % a 14 %) como nivel de base para pasar el ancla de auditorías a momios. Antes del primer dato, latente con la cuña congelada |
| $n_{\text{lab},r,t}$ | Fracción que incumple por necesidad (dominio laboral) | fracción de los ocupados | [0, 1], con $n\,x^{N}\le 0{,}9\cdot 0{,}465$ | Mientras M2 no calcule $H^{\text{perm}}$ con `dane-geih-microdatos`, es el intervalo sin evidencia de 0,40 a 0,50 (central 0,45): «la mitad de los trabajadores gana menos de un salario mínimo» (Pérez Torres 2023 sobre la Misión de Empleo, `nota:T05` [26], sin zona; la prensa, [27], dice 50 % en las grandes ciudades) **[no verificado]**. El id `mision-empleo-2021` no respalda la cifra: su informe no se encontró |
| $p^{\text{algo}}_{t}$, $p^{\text{todo}}_{t}$ | Fracción de los deudores con deudas tributarias ya declaradas y en mora que pagan algo, y que pagan todo, en el año | fracción de los deudores | [0, 1] | 0,05 y 0,02 sin aviso (grupo de control de Ortega y Scartascini, documento IDB-WP-627 de 2015, p. 13; `nota:T05` [2]; T05 P6.1) |
| $c_{t}$, $\mathrm{DS}_{t}$ | Condena dado proceso y sanción desigual (castigo según el actor); M6 es su dueño | fracción; índice de 0 a 1 | [0, 1] | En la historia, los datos de la Fiscalía (`fgn-procesados-v3`, cohortes desde 2010; antes, el WGI de estado de derecho de `wb-wgi-colombia` como instrumento) que trae el banco de M0. En escenarios, constantes en su último valor salvo que M10 los mueva |

## Ecuaciones

Notación: $\Lambda(z)=1/(1+e^{-z})$ es la función logística; el subíndice 0 marca el año de referencia (ver «Estado»); el índice $z$ está en unidades logit (un índice más alto es más incumplimiento). Cada término lleva su propio peldaño; el de cada ecuación es el de la evidencia que la mueve.

**M6.1 · Índice neto de incumplir** (decisión; peldaño 4)

$$z_{\tau,d,r,t}=\zeta_{d,t}+\delta_{\tau}+\varphi^{G}_{\tau}\,G_{d,r,t}-\varphi^{S}_{\tau}\,S_{d,r,t}-\varphi^{M}_{\tau}\,\mu\,\bigl(L_{r,t-1}-L_{\mathrm{cal}}\bigr)-\varphi^{P}_{\tau}\,\psi_{d,t}\,\bigl(1-\bar x_{d,r,t}\bigr)+K_{d,r,t}$$

Para cada tipo de persona, dominio, región y año, el índice suma lo que se gana al incumplir ($G$) y le resta tres frenos: la sanción esperada ($S$, Becker 1968), el costo moral, que crece cuando el Estado es más legítimo ($\mu$, Kirchler, Hoelzl y Wahl 2008), y el reproche de los pares, que se debilita cuando muchos incumplen ($\psi$, Acemoglu y Jackson 2017). $K=\kappa^{\text{ins}}_{d}A^{\text{ins}}_{r,t-1}+\kappa^{\text{con}}_{d}A^{\text{con}}_{r,t-1}$ es la coerción en las zonas de dominio armado, donde cumplir puede ser peligroso, y $\zeta_{d,t}$ es la cuña del año, que absorbe el intercepto (por eso no hay un $a_d$ aparte). La legitimidad entra con un año de rezago: un choque a la confianza mueve el cumplimiento al año siguiente. $L_{\mathrm{cal}}$ es una constante fija de centrado (la legitimidad que entra al índice en el año ancla), distinta de la meta de largo plazo $\bar L_{r}$ de M6.12, para que un escenario que cambie esa meta no mueva el cumplimiento de golpe.

**M6.2 · Sanción esperada** (regla con la forma de Becker; peldaño 3 en los términos de la factura y de las auditorías, 5 en el resto)

$$S_{d,r,t}=\beta^{\pi}_{d}\ln\frac{\max\{\pi_{d,r,t},\,\epsilon\,\pi_{d,0}\}}{\pi_{d,0}}+\beta^{\mathrm{FE}}\,\mathrm{FE}_{t}\,\mathbf{1}[d=\text{iva}]+\Bigl(\beta^{\mathrm{aud}}\,\Delta p^{\mathrm{aud}}_{t}+\beta^{PD}\,\Delta\mathrm{PD}_{t}+\beta^{rev}\,\mathrm{rev}^{\text{ext}}_{t}\Bigr)\mathbf{1}[d=\text{fon}]+\beta^{c}_{d}\ln\frac{\max\{c_{d,t},\,\epsilon\,c_{d,0}\}}{c_{d,0}}+\beta^{q}_{d}\ln\frac{\max\{q_{d,t},\,\epsilon\,q_{d,0}\}}{q_{d,0}},\qquad 0\le\beta^{q}_{d}\le\beta^{\pi}_{d},\quad \beta^{\mathrm{aud}}\ge 0$$

La sanción esperada junta la certeza de que lo descubran (la fiscalización $\pi$; la factura electrónica $\mathrm{FE}$ en el IVA; en los fondos, la cobertura de las auditorías $p^{\mathrm{aud}}$ que entrega M3, el rastro de los pagos por cuenta $\mathrm{PD}$ y las revelaciones de fuera, con $\Delta$ el cambio desde el año ancla), la probabilidad de condena si lo descubren ($c$, la impunidad) y el tamaño de la pena ($q$, la severidad); la severidad pesa a lo sumo lo que pesa la certeza, como resume la revisión de Chalfin y McCrary (2017). Como $S$ entra restando en M6.1, un coeficiente positivo es más detección y menos incumplimiento: $\beta^{\mathrm{aud}}\ge 0$, de modo que más auditoría baja el desvío (antes era negativo y daba lo contrario); los que no tienen estudio ($\beta^{PD}$, $\beta^{rev}$) se recorren con los dos signos. El piso $\epsilon$ = 0,05 es una decisión de cómputo: evita un índice infinito cuando una palanca vale cero (un contrafactual sin fiscalización o una regla sin sanción). La sanción desigual ya no está aquí, porque no hay cita de que el arrogante enfrente menos condena (T05-19): solo mueve la legitimidad (M6.12).

**M6.3 · Elección por tipo y agregación** (identidad; peldaño 1)

$$x_{\tau,d,r,t}=\Lambda\bigl(z_{\tau,d,r,t}\bigr),\qquad x_{d,r,t}=n_{d,r,t}\,x^{N}_{d}+\bigl(1-n_{d,r,t}\bigr)\sum_{\tau\in\{C,V,R,A\}}w_{\tau,r,t}\,x_{\tau,d,r,t}$$

Cada tipo incumple con la probabilidad logística de su índice, que representa que dentro de un mismo tipo la ganancia varía de persona a persona. El total suma a quienes incumplen por necesidad ($x^{N}_{d}$, casi todos) y a los demás según la proporción de cada tipo. En el IVA y la renta la evasión es una fracción del recaudo, no de los contribuyentes: se supone que cada peso de recaudo decide como un contribuyente que evade todo o nada (supuesto de estructura).

**M6.4 · Necesidad** (identidad con datos de M2 y M1; peldaño 1, con el dato aún por calcular)

$$n_{\text{lab},r,t}=u^{m}_{r,t}+\bigl(1-u^{m}_{r,t}\bigr)\,H^{\text{perm}}_{t-1}\!\left(\mathrm{SM}_{t}\right),\qquad u^{m}_{r,t}=s^{m}_{r,t}\bigl(1-g^{m}_{t}\bigr),\qquad n_{\text{lab}}\,x^{N}_{\text{lab}}\le 0{,}9\,\min_{t}x^{\text{obs}}_{\text{lab},t}$$

Incumple por necesidad el migrante sin permiso ($s^{m}$ es la fracción de migrantes en el empleo y $g^{m}$ la fracción que tiene permiso), que no puede ser formal aunque quiera, y, entre los demás, quien no alcanza a ganar el salario mínimo ($H^{\text{perm}}$ es la fracción de ocupados con permiso cuyo ingreso por hora, llevado a tiempo completo, queda por debajo del mínimo $\mathrm{SM}$ de este año, con la distribución de M2 del año anterior en pesos constantes). Calcular $H$ sin los migrantes sin permiso evita contarlos dos veces. La restricción garantiza que la cuña exista: con $n=0{,}50$ y $x^{N}=1$ la informalidad observada de 2013 a 2019 (de 49,4 % a 46,5 %) quedaría por debajo de lo que la necesidad sola ya da, y ningún $\zeta$ la reproduciría. En la propuesta de la arquitectura «por necesidad» era un tipo que se imita; aquí es una circunstancia que se cuenta, porque la necesidad no se copia: la dan el ingreso y la ley.

**M6.5 · Reproche de los pares y punto fijo** (decisión de equilibrio; peldaño 3 por analogía, con equivalencia supuesta)

$$\bar x_{d,r,t}=x_{d,r,t}\ \ \text{(punto fijo de M6.1 a M6.3)},\qquad \psi_{d,t}=\psi_{d}\Bigl[1+\gamma_{\psi}\bigl(A^{\text{idea}}_{t}-A^{\text{idea}}_{0}\bigr)\Bigr],\qquad \psi_{d}=\frac{\rho_{\mathrm{rec}}}{\sum_{\tau}w_{\tau}\,\tilde x_{\tau,d}\bigl(1-\tilde x_{\tau,d}\bigr)\,\varphi^{P}_{\tau}}\Bigg|_{\text{año ancla}},\qquad \tilde x=\max\{x,\,0{,}05\}$$

El reproche depende de cuántos incumplen ese mismo año, así que el motor busca la fracción que es consistente consigo misma. $\psi$ se fija para que, en el año ancla, si los demás incumplen un punto más, cada uno de los que deciden incumpla $\rho_{\mathrm{rec}}$ puntos más: la reciprocidad medida en veredas colombianas (Cárdenas y Ostrom 2004), que en el juego es el aumento de la desviación propia frente a la mejor respuesta por cada unidad que los otros reducen su extracción; leerla como incumplimiento es una equivalencia supuesta. Las ideas nuevas lo endurecen o lo ablandan ($\gamma_{\psi}$, con la adopción neta de M7). Criterio de unicidad por dominio: $(1-n_{d})\,\psi_{d,t}/4<1$. Con la restricción de M6.4, el $x$ de los que deciden en el laboral es al menos 0,16 en el ancla y la pendiente máxima es 0,42: un solo equilibrio. En fondos y coca no hay pares ($\rho_{\mathrm{rec}}=0$): el nivel del desvío no se mide y el contagio entre cultivadores ya está en el rezago espacial de M4.

**M6.6 · Normalización de las anclas** (regla; peldaño el de cada ancla)

$$\beta_{j}\ge 0:\quad \bigl(1-n_{d}\bigr)\sum_{\tau}w_{\tau}\Bigl|\Lambda\bigl(z_{\tau,d}+s_{j}\,\beta_{j}\,\varphi^{j}_{\tau}\bigr)-\Lambda\bigl(z_{\tau,d}\bigr)\Bigr|=\bigl|E_{j}\bigr|\,\bigl[1-\iota_{j}\,(1-n_{d})\,\rho_{\mathrm{rec}}\bigr]\ \ \text{en el año }t_{j},\qquad s_{j}=\operatorname{sign}E_{j}$$

Cada pendiente se fija para que, en su año de normalización $t_{j}$ (2012 para la nómina; 2019, el último año antes de la obligación, para la factura), el motor reproduzca el efecto que midió su estudio ($E_j$, con su signo: positivo si la palanca sube el incumplimiento). Si el estudio midió un efecto de equilibrio, como una reforma que tocó a todos por igual, se descuenta el eco de los pares ($\iota_j=1$) para no contarlo dos veces; si comparó unidades tratadas y no tratadas, no ($\iota_j=0$). Es la forma exacta y se resuelve por bisección, una vez por ancla y por sorteo; para efectos pequeños coincide con la forma cerrada $\beta_j\approx|E_j|[\cdot]/\bigl((1-n_d)\sum_\tau w_\tau x_\tau(1-x_\tau)\varphi^{j}_\tau\bigr)$, que con el alto de la factura se aleja 25 %. Así, prender o apagar los tipos no cambia la respuesta agregada en el año de normalización.

**M6.7 · Ganancia del dominio laboral** (dinámica en forma reducida; peldaño 5 en la informalidad y 2 en el empleo formal)

$$G_{\text{lab},r,t}=\beta^{\tau}\bigl(\tau^{w}_{t}-\tau^{w}_{0}\bigr),\qquad E_{\tau}=\omega_{\text{inf}}\bigl(1-x_{\text{lab}}\bigr)\,\varepsilon_{KK}\ \ \text{por punto},\qquad \iota_{\tau}\in[0,1]$$

Un punto más de aportes sobre la nómina ($\tau^{w}$) vuelve más rentable la informalidad. Kugler y Kugler (2009) miden que el empleo formal manufacturero cae $\varepsilon_{KK}$ = 0,31 % por punto (de 0,08 a 0,69 %); que una fracción $\omega_{\text{inf}}$ de esos empleos pase a la informalidad es un supuesto sin dato (de 0 a 1; el resto iría al desempleo o a la inactividad). Con $\omega_{\text{inf}}$ = 0,5, $n$ = 0,45, $x^{N}$ = 0,9, la informalidad de 2012 (0,511) e $\iota_{\tau}$ = 0 (el estudio compara plantas con cambios de tasa distintos), la pendiente queda en 0,009 por punto; recorriendo todos esos insumos dentro de sus intervalos y de la restricción de M6.4, va de 0 a 0,040.

**M6.8 · Detección por la factura electrónica** (dinámica en forma reducida; peldaño 3 en las ventas declaradas y 5 en el traslado al IVA)

$$\beta^{\mathrm{FE}}=\operatorname{logit}\bigl(\bar x_{\text{iva}}\bigr)-\operatorname{logit}\Bigl(\bar x_{\text{iva}}-\bigl(1-\bar x_{\text{iva}}\bigr)\,\kappa_{\mathrm{FE}}\,b_{\mathrm{FE}}\Bigr),\qquad \kappa_{\mathrm{FE}}\,b_{\mathrm{FE}}\le 0{,}9\,\frac{\bar x_{\text{iva}}}{1-\bar x_{\text{iva}}},\qquad \iota_{\mathrm{FE}}=0$$

La obligación de facturar en línea deja ver ventas que antes no se declaraban: en Perú subieron 7,4 % el primer año ($b_{\mathrm{FE}}$, Bellon y otros 2022, intención de tratar). Solo una parte $\kappa_{\mathrm{FE}}$ llega al IVA, que descuenta los créditos de las compras (sin evidencia: de 0 a 1). Es M6.6 con un solo tipo; con tipos se resuelve por bisección. Con la evasión de 2019 (0,232) y $\kappa_{\mathrm{FE}}$ = 1, la cota alta, da 0,35 unidades del índice por unidad de $\mathrm{FE}$ (de 0 a 0,81 con los rangos): hasta 5,7 puntos menos de evasión con la obligación completa (de 0 a 11,4), sin contar el eco de los pares. La cota impide que el argumento del logit se vuelva negativo.

**M6.9 · Cobro de la cartera declarada** (decisión en forma reducida; peldaño 2)

$$p^{\text{algo}}_{t}=p_{0}+\sum_{k}\delta_{k}\,\mathrm{cr}_{k,t},\qquad p^{\text{todo}}_{t}=p^{\text{todo}}_{0}+\sum_{k}\delta^{\text{todo}}_{k}\,\mathrm{cr}_{k,t},\qquad \sum_{k\in\{\text{carta},\,\text{correo},\,\text{visita}\}}\mathrm{cr}_{k,t}\le 1$$

De los deudores con deudas ya declaradas y en mora, el 5 % paga algo y el 2 % paga todo sin aviso; cada canal suma $\delta_k$ a pagar algo (carta 4,2, correo 15,3 y visita 13,6 puntos) y $\delta^{\text{todo}}_k$ a pagar todo (2,6, 11,0 y 9,5) por deudor asignado al canal, con $\mathrm{cr}_k$ la fracción asignada (Ortega y Scartascini 2015, intención de tratar). Los canales se excluyen, como en el experimento: combinarlos no tiene evidencia. El recaudo que llega a M2 queda entre $p^{\text{todo}}$ y $p^{\text{algo}}$ de la deuda. Es un efecto de corto plazo (los autores advierten que universalizar la visita puede perder efecto) y solo vale para lo ya declarado: el experimento no mide la evasión de lo no declarado (T05, P6.3).

**M6.10 · Desvío de fondos: razón de momios para M3** (regla de acople; peldaño 3 en las auditorías y 5 en el resto)

$$\Omega_{r,t}=\exp\bigl(z_{\text{fon},r,t}-z_{\text{fon},r,0}\bigr),\qquad G_{\text{fon},r,t}=\beta^{G,D}\ln\frac{D_{r,t}}{D_{r,0}},\qquad \beta^{\mathrm{aud}}=-\ln\frac{\bigl(1-\bar\varphi\bigr)\bigl(1-0{,}08\bigr)}{1-0{,}92\,\bar\varphi}\ \ \text{por unidad de cobertura}$$

El desvío no se mide, así que M6 no entrega un nivel: entrega cuánto cambian los momios de desviar frente al año ancla ($\Omega$), con el índice de M6.1 de un solo tipo y sin pares, que en fondos lleva las auditorías, los pagos por cuenta y las revelaciones de fuera (M6.2), la legitimidad, la coerción y la ganancia que traen los recursos discrecionales $D$ (adiciones por emergencia y regalías, de M3). M3 lo aplica a los momios de su fuga al año siguiente, $\operatorname{logit}\bar\varphi_{t}=\operatorname{logit}\bar\varphi+\ln\Omega_{t-1}$, solo cuando corre en E1; con E2 prendido modela su propia detección y M6.10 se apaga. Una auditoría baja 8 % la corrupción posterior en municipios de Brasil (Avis, Ferraz y Finan 2018, cifra del resumen): pasada a momios con la fuga de M3 como base ($\bar\varphi$ de 2 % a 14 %) da $\beta^{\mathrm{aud}}$ de 0,085 a 0,096 por unidad de cobertura del control fiscal; suponer que el efecto de haber sido auditado se suma en proporción a la cobertura es un supuesto. Prueba de signo: con 0,10 más de cobertura, $\Omega$ = 0,991, menor que 1. Vale 1 en neutro.

**M6.11 · Legitimidad de fondo** (dinámica; peldaño 4)

$$L^{c}_{r,t}=\operatorname{clip}_{[0,1]}\Bigl(L^{c}_{r,t-1}+\lambda_{L}\bigl(L^{*}_{r,t}-L^{c}_{r,t-1}\bigr)+\theta_{I}\,\mathrm{Paro}_{t}+\zeta^{L}_{r,t}\Bigr)$$

Cada año, la legitimidad de fondo cierra una fracción $\lambda_L$ de la distancia a su meta. Un paro nacional grande ($\mathrm{Paro}_t$, 0 o 1, de M5) la mueve de un golpe, y el golpe se queda. Se recorta en [0, 1] cada año para que el estado oculto no derive: sin recorte, un paro cada año desde 2019 con $\theta_I$ = −0,102 y $\lambda_L$ = 0 llevaba $L^{c}$ a −1,7 en 2040 (simulación de la verificación). Las dos caídas grandes de la confianza institucional no se recuperaron: la de 2012-2013 (índice LAPOP de 44,6 a 32,2, y 30,8 en 2023; coincide con el paro agrario de 2013 y puede ser en parte del instrumento) y la de 2019-2021 (media de 15 instituciones de la ECP de 22,7 a 15,5, y 15,2 en 2023; coincide con los paros de 2019 y 2021 y con la pandemia, que la ECP no separa). $\zeta^{L}$ es la cuña.

**M6.12 · Meta de la legitimidad** (regla; peldaño 5)

$$L^{*}_{r,t}=\bar L_{r}+\theta_{Ex}\bigl(\mathrm{Ex}_{r,t-1}-1\bigr)-\theta_{V}\bigl(A^{\text{ins}}_{r,t-1}+A^{\text{con}}_{r,t-1}-A_{r,0}\bigr)-\theta_{DS}\bigl(\mathrm{DS}_{t-1}-\mathrm{DS}_{0}\bigr),\qquad \mathrm{Ex}_{r,t}=\frac{\mathrm{BPE}_{r,t}\,/\,\bigl(t^{\text{leg}}_{t}\,y_{r,t}\bigr)}{\mathrm{BPE}_{r,0}\,/\,\bigl(t^{\text{leg}}_{0}\,y_{r,0}\bigr)}$$

La meta parte del nivel de largo plazo $\bar L_{r}$ (el eje de escenarios: confianza alta o baja) y sube cuando el Estado entrega más bien público efectivo ($\mathrm{BPE}$, de M3) por cada peso que le pide a quien cumple ($t^{\text{leg}}y$: la carga legal por el ingreso), que es el intercambio fiscal de Levi (1988). Baja con el dominio armado ($A$, de M4) y con la sanción desigual ($\mathrm{DS}$). Ninguno de los tres efectos tiene estudio: entran como intervalo o como exploración.

**M6.13 · Capa de choques sobre la legitimidad** (dinámica; peldaño 3 en la cobertura y 5 en el resto)

$$L_{r,t}=\operatorname{clip}_{[0,1]}\Bigl(L^{c}_{r,t}+\bigl(\beta^{0}_{3G}+\beta^{c}_{3G}\,\mathrm{Cens}_{t}\bigr)\mathrm{Cov}_{r,t}-\theta_{R}\,e^{R}_{r}\,R_{t}-\theta_{\mathrm{cert}}\,\mathrm{Cert}_{t}+\beta_{U}\bigl(U_{t-1}-U_{0}\bigr)+\beta_{\pi}\bigl(\pi^{\text{inf}}_{t-1}-\pi^{\text{inf}}_{0}\bigr)+\beta_{D}\,\mathrm{Dam}_{r,t}+\beta_{S}\,\mathrm{San}_{t}\Bigr)$$

Sobre la legitimidad de fondo se suman los choques del año: la cobertura de internet móvil, que la baja si no hay censura (Guriev, Melnikov y Zhuravskaya 2021); las revelaciones de corrupción ($R$, con la exposición $e^{R}_{r}$ de cada región); la descertificación; el desempleo y la inflación del año anterior (M2 corre después de M6; en modo histórico se usan las series observadas del mismo año); los damnificados de los últimos tres años, y la pandemia. Cada uno es un efecto de nivel y dura lo que dura su causa. Los choques que coinciden en el tiempo (2019-2021) se sortean juntos y se filtran contra la caída observada (ver calibración).

**M6.14 · Pulso de las revelaciones** (dinámica; peldaño 5)

$$R_{t}=\rho_{R}\,R_{t-1}+\mathrm{rev}^{\text{dom}}_{t}+\mathrm{rev}^{\text{ext}}_{t},\qquad \mathrm{rev}^{\text{dom}}_{t}=C^{\text{med}}_{t}\,N^{\text{dom}}_{t}$$

Una revelación de corrupción, hecha en el país o llegada de fuera (como el acuerdo de culpabilidad de una constructora ante la justicia de EE. UU. en dic-2016), deja una memoria que se borra a la tasa $1-\rho_R$ por año. Cada revelación se fecha en el año de la primera ola de encuesta posterior (la de dic-2016 cuenta en 2017). Las internas son las de exposición nacional con fallo o informe oficial del registro de M1 ($N^{\text{dom}}$; en escenarios, un sorteo de Poisson con la tasa histórica escalada por el desvío que detecta M3 frente a su media de 2000-2015), pesadas por la capacidad de los medios para revelar ($C^{\text{med}}$, de 0 a 1, de M7).

**M6.15 · Observación de la legitimidad** (observación; peldaño 1)

$$y_{k,r,t}=a_{k}+b_{k}\,L_{r,t}+\epsilon_{k,r,t},\qquad \epsilon_{k,r,t}\sim\mathcal{N}\bigl(0,s^{2}_{k}\bigr),\qquad (a,b)_{\text{LAPOP}}=(0,1)$$

Cada encuesta (LAPOP, Encuesta de Cultura Política, Latinobarómetro, BARCAS) ve la legitimidad con su propio nivel y su ruido; el índice LAPOP de 5 ítems fija la escala. Las rondas de LAPOP de 2020 y 2021, levantadas en otro modo, entran como un instrumento aparte, con su propio nivel. Así se juntan instrumentos que no empalman sin pegarlos a mano.

**M6.16 · Confianza interpersonal** (dinámica; peldaño 5)

$$T^{p,c}_{r,t}=T^{p,c}_{r,t-1}+\lambda_{p}\Bigl(\bar T^{p}+\beta_{G}\bigl(100\,\mathrm{Gini}_{t-1}-100\,\mathrm{Gini}_{0}\bigr)-T^{p,c}_{r,t-1}\Bigr)+\zeta^{p}_{r,t},\qquad T^{p}_{r,t}=\operatorname{clip}_{[0,1]}\Bigl(T^{p,c}_{r,t}+\beta^{p}_{U}\bigl(U_{t-1}-U_{0}\bigr)+\beta^{p}_{S}\,\mathrm{San}_{t}\Bigr)$$

La confianza entre personas se mueve despacio hacia una meta que baja con la desigualdad (Knack y Zak 2001, de otros países; la prueba de dirección con datos colombianos falla, así que es un rango de sensibilidad), y recibe encima, como capa de nivel, los golpes del desempleo y de la pandemia: esos coeficientes se estimaron en niveles, y sumados como flujo un desempleo alto sostenido se acumularía año tras año. El Gini llega de M2 de 0 a 1 y se pasa a puntos. No entra en la decisión de cumplir: la leen M2 (productividad) y M8 (alianzas).

**M6.17 · Tipos: imitación y conversión por ideas** (dinámica; peldaño 5, exploración)

$$\begin{gathered}r_{\tau,r,t}=\frac{w_{\tau,r,t}\,e^{\eta\,\Pi_{\tau,r,t}}}{\sum_{\tau'}w_{\tau',r,t}\,e^{\eta\,\Pi_{\tau',r,t}}},\qquad \Pi_{\tau,r,t}=\sum_{d\in\{\text{iva},\,\text{ren},\,\text{lab}\}}\omega_{d}\ln\Bigl(1+e^{z^{\text{vis}}_{\tau,d,r,t}}\Bigr),\qquad g_{t}=\gamma\,\Delta A^{\text{idea}}_{t}\\ w_{C,r,t+1}=r_{C}+g^{+}_{t}\bigl(r_{V}+r_{A}\bigr)-g^{-}_{t}\,r_{C},\qquad w_{\tau,r,t+1}=r_{\tau}\bigl(1-g^{+}_{t}\bigr)+g^{-}_{t}\,r_{C}\,\frac{r_{\tau}}{r_{V}+r_{A}}\ \ (\tau\in\{V,A\}),\qquad w_{R,r,t+1}=r_{R}\end{gathered}$$

Las proporciones de tipos cambian despacio. Primero crece el tipo al que le va mejor a la vista de los demás: su pago es la utilidad esperada de decidir con ruido logístico sobre el índice visible ($z^{\text{vis}}$: ganancia menos sanción y reproche, sin el costo moral, que no se ve), que siempre crece con el incentivo. Después, las ideas nuevas que adopta la gente ($A^{\text{idea}}$, de M7: el apoyo neto a la agenda de legalidad y anticorrupción, menos el de su contraagenda) convierten vivos y arrogantes en cumplidores si suben, o al revés si bajan, con $g^{+}=\min\{\max\{g,0\},1\}$ y $g^{-}=\min\{\max\{-g,0\},1\}$; la conversión se aplica a lo que deja la imitación, así que los pesos nunca son negativos y siempre suman 1. Es exploración: no hay frecuencias de tipos ni velocidades medidas.

**M6.18 · Enganche al zoom de Steven** (regla de acople; peldaño 5)

$$c^{\text{moral}}_{r}=-\theta_{9}\,x^{d}_{\text{lab},r,s}\bigl(1-x^{d}_{\text{lab},r,s}\bigr)\bigl(z^{nm\prime}_{\text{lab},r,s}-z^{nm}_{\text{lab},r,s}\bigr),\qquad z^{nm}_{\text{lab},r,s}=-\mu\bigl(L_{r,s-1}-L_{\mathrm{cal}}\bigr)-\psi_{\text{lab},s}\bigl(1-\bar x_{\text{lab},r,s}\bigr)+K_{\text{lab},r,s},\qquad e^{*}_{f}=\operatorname{clip}\Bigl(\frac{\sigma_{f}-\varepsilon(E)-c^{\text{moral}}_{r}}{\theta_{9}},\,0,\,\bar e_{k}\Bigr)$$

Al zoom le llega, por región, cuánto difieren en su año de arranque $s$ los frenos no monetarios (moral, pares y coerción) entre la corrida con la palanca ($z^{nm\prime}$) y la base ($z^{nm}$), con las mismas cuñas. En la corrida base y en neutro vale 0, así que el statu quo del zoom es el modelo de Steven re-anclado a la informalidad observada; por eso solo vale en comparaciones pareadas (mismo arranque y mismas semillas). Queda fijo los 40 trimestres. Lo que los pares se mueven dentro de esos trimestres lo pone el zoom con su $\rho_s$ (M9.7), que vale 0 en el arranque: el reparto es en el tiempo y no se cuenta dos veces. $\theta_9$ = 0,35 (`P.inf.theta` de `src/config.js`) solo pasa el cambio a unidades de costo, porque se cancela en $e^{*}$: la informalidad de la empresa se mueve lo que se movería la de los que deciden en M6, $x^{d}(1-x^{d})\Delta z^{nm}$. Con $x^{d}$ = 0,19 (2012, valores centrales), un aumento de 0,1 en el índice sube $e$ 1,55 puntos. El término de la legitimidad es común a todos los dominios, así que pasarlo con el índice laboral también cubre el ahorro de renta e IVA de `chooseInformality`; la factura electrónica no llega al zoom: su efecto va a la evasión del IVA, por M2, y la detección por tecnología que pide M9 queda en 0.

**M6.19 · Disposición a incumplir de los cultivadores de coca, para M4** (regla de acople; peldaño 5, exploración)

$$\mathrm{inc}_{r,t}=\Lambda\Bigl(\operatorname{logit}\bigl(\mathrm{inc}_{r,0}\bigr)+z^{nm}_{\text{coc},r,t}-z^{nm}_{\text{coc},r,0}\Bigr),\qquad z^{nm}_{\text{coc},r,t}=-\mu\bigl(L_{r,t-1}-L_{\mathrm{cal}}\bigr)+K_{\text{coc},r,t}$$

M4 recibe la disposición a incumplir en fracción, como dice su contrato: su propia línea base $\mathrm{inc}_{r,0}$, movida solo por el cambio de la legitimidad y de la coerción. La ganancia y la erradicación ya están en el submódulo de Mejía y Restrepo, y el contagio entre vecinos en el rezago espacial de M4: no se cuentan dos veces. En neutro, $\mathrm{inc}=\mathrm{inc}_{0}$.

**M6.20 · Cuñas: historia + Δ** (identidad; peldaño 1)

$$\zeta_{d,t}:\ x_{d,t}\bigl(\zeta_{d,t}\bigr)=x^{\text{obs}}_{d,t}\ \ \text{en los años con dato},\qquad \zeta_{d,t}=\zeta_{d,t^{\text{fin}}}\ \ \text{si }t>t^{\text{fin}},\qquad \Delta x_{d,t}=x_{d,t}\bigl(\text{palanca}',\,\zeta\bigr)-x_{d,t}\bigl(\text{palanca},\,\zeta\bigr)$$

En la corrida base, la cuña de cada año hace que el motor reproduzca lo observado: entre datos se interpola, antes del primero se congela el primero y después del último ($t^{\text{fin}}$: el IVA y la renta en 2019; la informalidad de esta definición en 2019, porque la medición del DANE de 2021 no se encadena) se congela el último. Las cuñas dependen de los parámetros, así que se vuelven a resolver en cada sorteo; con $\rho_{\mathrm{rec}}=0$ y un tipo tienen forma cerrada, $\zeta=\operatorname{logit}\bigl((x^{\text{obs}}-n\,x^{N})/(1-n)\bigr)$ menos los demás términos. Un contrafactual cambia una palanca con las mismas cuñas, y su efecto es la diferencia (regla 1 de la arquitectura).

**M6.21 · Observación del cumplimiento y de los tipos** (observación; peldaño 1 en las series y 5 en el paso a tipos)

$$x^{\text{obs}}_{k,d,t}=a_{k}+b_{k}\,x_{d,t}+\epsilon_{k,t},\qquad w_{V}+w_{A}\le\mathrm{Tol}^{\text{obs}}_{t}\le w_{V}+w_{R}+w_{A}$$

Las series de evasión (DIAN) e informalidad (DANE, con sus cortes de definición) miden el cumplimiento, cada una con su nivel. La evasión del IVA une dos métodos sin año común (Cruz 2011 hasta 2010 y DIAN 2021 desde 2015; 2011 y 2012 se leyeron del gráfico 1): cada método es un instrumento $k$ con su propio nivel, y el corte queda marcado (M0.14). Las preguntas de tolerancia (justificar el soborno o la evasión) no miden conducta: solo acotan, con una desigualdad, cuántos no tienen freno moral (el vivo y el arrogante; el rebelde sí lo tiene), y son de toda la muestra, no solo de quienes no incumplen por necesidad.

**M6.22 · Reparto por motivo** (regla de reporte; hereda el peldaño de cada término)

$$\phi_{j}=\sum_{S\subseteq J\setminus\{j\}}\frac{|S|!\,\bigl(|J|-|S|-1\bigr)!}{|J|!}\Bigl[v\bigl(S\cup\{j\}\bigr)-v(S)\Bigr],\qquad v(S)=x_{d,r,t}\bigl(\text{motivos de }S\text{ en su valor observado y los demás en la referencia}\bigr)$$

Cada motivo recibe su aporte promedio al pasar de la referencia a lo observado, en todos los órdenes posibles, y los aportes suman la diferencia total. Se publica con dos referencias: el mejor valor observado en Colombia desde 1996 y el valor neutro. Cada $v(S)$ se toma en la rama de puntos fijos conectada con lo observado; si alguna de las coaliciones tiene más de un punto fijo, el reparto de esa celda se marca y no se publica como cifra. Los motivos sin cifra (impunidad, severidad, coerción) no entran: se muestran aparte como intervalo sin evidencia.

**M6.23 · Normas de papel** (regla de clasificación; hereda el peldaño)

$$\hat x_{\varrho,t}=\Lambda\Bigl(z_{d(\varrho),t}\ \text{con la sanción O de la regla}\ \varrho\Bigr),\qquad \mathrm{papel}_{\varrho,t}=\mathbf{1}\bigl[\hat x_{\varrho,t}>\bar x^{\mathrm{papel}}\bigr]$$

Para cada regla del registro ADICO de M1 dirigida a personas, empresas o funcionarios de uno de los dominios de M6, el motor predice qué fracción la incumpliría con la sanción que trae la regla, y la marca «de papel» si pasa del umbral (0,5, una decisión de análisis sin evidencia que se recorre de 0,3 a 0,7). Una regla sin sanción («informe y explicación», como la regla fiscal) lleva sus términos de sanción en el piso $\epsilon$ y solo se sostiene con moral y pares. Para reglas de otros dominios no hay cálculo. Mientras la fiscalización, la impunidad y la severidad no tengan cifra, la marca es exploración, salvo en lo que mueve la factura electrónica.

### Equilibrios múltiples: cuándo habría trampas de baja confianza

Hay dos lazos que se refuerzan. Con el reproche de los pares, cuando más gente incumple, incumplir se vuelve más fácil. Con el intercambio fiscal, la evasión baja el recaudo, el recaudo baja el bien público, el bien público baja la legitimidad, y la legitimidad más baja sube la evasión. Si los lazos son fuertes aparece un segundo equilibrio, malo, del que no se sale solo. Cálculo propio con la evasión del IVA de 2019 (0,232), la reciprocidad medida ($\rho_{\mathrm{rec}}$ = 0,371) y la legitimidad recortada en [0, 1], repetido con tres referencias de $L$ (0,354, 0,45 y 0,517):

- **Los pares solos no bastan.** En el IVA haría falta $\rho_{\mathrm{rec}}\ge 0{,}78$, el doble de lo medido (0,25 a 0,39). En el laboral, con la restricción de M6.4, la pendiente máxima del lazo de pares es 0,42. Con los centrales anteriores ($n$ = 0,50 y $x^{N}$ = 1) aparecía un equilibrio con 99,6 % de informalidad, pero era un artificio: dejaban a solo 2 % de los que deciden incumpliendo y disparaban $\psi$.
- **Con el lazo de Levi puede haber trampa**, si la legitimidad responde fuerte al intercambio fiscal. La condición de estabilidad del equilibrio observado tiene forma cerrada, $(1-n)\,\rho_{\mathrm{rec}}+\mu\,\theta_{Ex}\,x_{0}<1$: con $\mu$ = 2,0 se pierde desde $\theta_{Ex}$ = 1,36 y con $\mu$ = 1,5 desde 1,81. Antes de eso, la trampa aparece como un segundo equilibrio desde $\theta_{Ex}$ ≈ 0,87 a 0,90 con $\mu$ = 2,0 (si una caída de 10 % del intercambio fiscal bajara la confianza unos 9 puntos) y desde 1,18 a 1,29 con $\mu$ = 1,5, según la referencia. Entre los dos equilibrios hay un umbral: si un choque empuja la evasión por encima de él, la espiral sigue sola.
- **El equilibrio malo es un rincón, y su nivel no se reporta.** En él la confianza llega a cero por el recorte, cosa que ninguna ronda de LAPOP ha tocado, y su evasión (de 54 % a 69 % con $\mu$ = 2,0, y de 44 % a 57 % con $\mu$ = 1,5) depende de la referencia de $L$ y del recorte, no del mecanismo. Solo se reporta dónde existe la trampa.
- **La historia descarta la parte alta.** Si el umbral de la espiral quedara por debajo de 30,2 % (la evasión de 2005), la evasión de entonces habría despegado y no lo hizo: eso descarta $\theta_{Ex}\ge 1{,}18$ con $\mu$ = 2,0 y $\theta_{Ex}\ge 1{,}57$ con $\mu$ = 1,5, con las tres referencias. Queda una franja estrecha, de valores que nadie ha medido, y el propio $\mu$ no se identifica con la historia nacional (debilidad 1).

Por eso las trampas son exploración (peldaño 5), con su mapa de dónde existirían, y no una cifra.

## Reacción a los choques

La forma general es la de `docs/CHOQUES-MOTOR.md`, sección 1.1: cada choque entra como un término aditivo $\beta\,g(S,\text{exposición})$ con su rezago, y sin estudio entra como intervalo simétrico alrededor de cero, marcado «sin evidencia» (regla 5.1), con el ancho de la regla M0.6: el mayor extremo de los intervalos de confianza entre los ítems del índice $L$ y las especificaciones del cruce. En M6 los choques entran por tres puertas: la legitimidad (M6.13 y M6.11), la detección (M6.2) y la necesidad (M6.4). La cuarta, los tipos y el reproche (M6.17 y M6.5), es la de las ideas y los movimientos nuevos, y es exploración. Los cruces de la matriz que llevan a M6 son ocho: `tecnologia.fiscal`, `tecnologia.opinion`, `terceros.opinion`, `ideas_movimientos.opinion`, `natural.opinion`, `sanitario.opinion`, `economico_externo.opinion` y `migratorio.opinion`. Lo que esos choques hacen al desvío de fondos (cruces `.estado`) entra a los momios de M6.10 solo cuando M3 corre en E1, sin cifra o como intervalo; con E2 prendido lo lleva M3, que es el dueño del desvío. Los parámetros de opinión miden un ítem o una encuesta (el constructo de origen) y llevarlos a $L$ es un supuesto (peldaño 5 en el traslado). Cuando un mismo ancho alimenta términos de M5 o M7, los sorteos son comonótonos: una sola variable uniforme por choque, reescalada por cada ancho.

### Tecnología

#### (a) Internet móvil y legitimidad

$$\Delta L_{r,t}=\bigl(\beta^{0}_{3G}+\beta^{c}_{3G}\,\mathrm{Cens}_{t}\bigr)\,\mathrm{Cov}_{r,t}$$

- **Canal:** la cobertura 3G baja la confianza en el gobierno donde el internet no tiene censura.
- **Clase:** exógena la llegada; semiendógena la adopción.
- **Rezago:** contemporáneo con la cobertura.
- **Parámetro:** $\beta^{0}_{3G}$ = −0,10 por unidad de cobertura con internet sin censura (Tabla V de la versión de oct-2020: el coeficiente de un país sin censura, como Colombia; rango de 0 al doble, regla M0.2 del banco); $\beta^{c}_{3G}$ = +0,105 (de 0 a 0,21); $\mathrm{Cens}$ = 0 para Colombia (supuesto; eje de escenario). M0 y M1 usan el promedio global de −0,063 (IC −0,104 a −0,022, Tabla I), que mezcla países con censura. Constructo de origen: «confía en el gobierno nacional», un indicador binario de Gallup (media de 51 %); llevarlo al índice de 5 ítems es un supuesto. Peldaño 3, ancla. $\mathrm{Cov}$ es la fracción de la población que vive en centros poblados con 3G (MinTIC, pesada con la población de M7); el coeficiente es de 3G y la 4G no se le suma. Como ilustración, con la expansión media de la muestra del estudio (0,39 de cobertura), la legitimidad bajaría 0,039 (de 0 a 0,078 con el rango): 21 % de la caída del índice LAPOP entre 2008 y 2014 (−0,187).
- **Cruce:** `tecnologia.opinion` (solidez media). Lo demás de ese cruce (percepción de corrupción, −0,036, y la elasticidad de q/p al Gini) está en M7.
- **Se valida con:** la variación entre departamentos de la cobertura de MinTIC (`mintic-cobertura-movil-centro-poblado-2015-2023`) frente a LAPOP por departamento en 2016, 2018 y 2023, fuera de la muestra de calibración (es la prueba que pide la sección 7 de `docs/CHOQUES-MOTOR.md`). Los eventos `tec-internet-generalizado-2012-2017` y `tec-internet-movil-3g-demanda-2012-2014` (abonados 3G ×6,5) son entrada: la caída de LAPOP de 2012-2014 está en la muestra de calibración de la confianza y no cuenta como prueba, y la de 2019-2023 (`ide-caida-confianza-2019-2023`) mezcla estallido y pandemia. Antes de 2015 no hay cobertura municipal: se usa la trayectoria nacional de abonados repartida con la cobertura regional de 2015, marcada «supuesto».

#### (b) Factura electrónica y detección del IVA

$$\Delta z_{\text{iva},t}=-\beta^{\mathrm{FE}}\,\mathrm{FE}_{t}$$

- **Canal:** la obligación de facturar en línea sube la certeza de que se vean las ventas.
- **Clase:** propia la obligación (escalones de la DIAN desde el 15-jun-2020); exógena la técnica.
- **Rezago:** el primer año tras la obligación; $\mathrm{FE}_t$ es la fracción obligada al inicio del año.
- **Parámetro:** $b_{\mathrm{FE}}$ = 0,074, solo la intención de tratar del primer año (0,055 en compras y «más de 0,12» por la adopción efectiva son otros estimandos); rango de 0 a 0,148 (de 0 al doble, regla M0.2). $\kappa_{\mathrm{FE}}$, el traslado al IVA, sin evidencia de 0 a 1. Con $\kappa_{\mathrm{FE}}$ = 1 dan $\beta^{\mathrm{FE}}$ = 0,35 y 5,7 puntos menos de evasión con la obligación completa (9,0 con el eco de los pares); con los rangos, de 0 a 11,4 sin pares y de 0 a 18,1 con pares. Peldaño 3 en las ventas, 5 en el traslado; ancla.
- **Un efecto, un canal:** M2 también aplica la cifra de Bellon a la base del IVA (M2.15). M6 propone ser el dueño de la parte del IVA (la factura deja ver ventas: es cumplimiento, no base potencial) y que M2 quite ese término del IVA; mientras M2 lo conserve, $b_{\mathrm{FE}}$ = 0 en M6 en la corrida acoplada. Prueba: con M2 y M6 prendidos, el Δ del recaudo del IVA por la factura es el de un solo canal.
- **Cruce:** `tecnologia.fiscal` (solidez media; módulos M2 y M6).
- **Se valida con:** `tec-factura-electronica-2020`, como prueba hacia adelante cuando la DIAN publique la evasión de 2020 en adelante: con $\mathrm{FE}_t$ y $\mathrm{San}_t$ observadas, el modelo debe acercarse a la evasión publicada más que la corrida sin factura. La DIAN no vio el efecto en el recaudo de enero de 2024, y el rango incluye el cero.

#### (c) Pagos digitales y rastro del desvío

$$\Delta S_{\text{fon},t}=\beta^{PD}\,\Delta\mathrm{PD}_{t}\quad(\text{entra en }\Omega\text{, solo con M3 en E1})$$

- **Canal:** el rastro de los pagos por cuenta ($\mathrm{PD}$, la fracción de los pagos públicos que se hace por cuenta) sube la detección del desvío en la cadena de pago.
- **Clase:** propia. **Rezago:** inmediato en la entrega.
- **Parámetro:** $\beta^{PD}$ sin evidencia, en ±0,20 por unidad de $\mathrm{PD}$: el ancho de la mayor detección medida de su clase (las auditorías de M6.10, con el doble). El ancla de Ingreso Solidario mide cuentas abiertas (+14 puntos), no desvío. Con E2 prendido lo lleva M3 (su `tecnologia.estado`: «cuentas digitales → desvío: sin cifra»).
- **Cruce:** `tecnologia.estado` («sin cifra» en la matriz).
- **Se valida con:** nada todavía.

### Terceros

#### (a) Revelaciones que llegan de fuera

$$\Delta L_{r,t}=-\theta_{R}\,e^{R}_{r}\,R_{t},\qquad R_{t}=\rho_{R}\,R_{t-1}+\mathrm{rev}^{\text{ext}}_{t}$$

- **Canal:** una revelación de sobornos hecha por una justicia extranjera baja la confianza en partidos y gobierno.
- **Clase:** semiendógena: la fecha de la revelación es exógena; los hitos locales (capturas, fallos) dependen de la justicia colombiana.
- **Rezago:** de seis meses a un año; sin rastro a los dieciocho meses. La revelación se fecha en el año de la primera ola posterior: la del 21-dic-2016 cuenta en 2017.
- **Parámetro:** $\theta_R$ sin evidencia, en ±0,10 por unidad de $R$ (1 = una revelación de exposición nacional del tamaño del caso de dic-2016); es el ancho de la matriz por la regla 5.1 y cubre el extremo del IC de la caída observada en el gobierno (−10,1). $e^{R}_{r}$ = 1 en las 6 regiones (supuesto: no hay base de exposición regional). $\rho_R$ sin evidencia, en [0; 0,55]: el techo es el mayor valor que no rechaza la serie de 2016-2018 (lo que queda de la caída al año siguiente, $6{,}2\,\rho_R$ puntos, no puede pasar de 3,4). El techo anterior, 0,9, venía de la persistencia de la protesta, que es patrón de calibración de M5 y cuya AR(1) con tendencia la sobrestima: se retira. Constructo de origen: confianza en partidos y gobierno (Latinobarómetro).
- **Cruce:** `terceros.opinion` (solidez baja).
- **Se valida con:** el signo a seis meses en los partidos: diferencia en diferencias frente a ocho países que el acuerdo no menciona, −5,5 (IC −8,7 a −2,3), con `ter-odebrecht-acuerdo-eeuu-2016-12` de entrada y `ter-caida-confianza-partidos-2016-2017` de resultado; en el gobierno la diferencia es −5,1 (IC −10,4 a +0,2) y la serie cruda (−6,9) mezcla el plebiscito y el IVA de 19 %: es contexto. El momento de dieciocho meses (−0,4; IC −3,4 a +2,6) ya podó $\rho_R$ y no cuenta como prueba. Hitos: `ter-odebrecht-capturas-2017-01`, `ter-odebrecht-expulsion-camara-infraestructura-2017-01-16` y `ter-odebrecht-fallo-tribunal-cundinamarca-2018-12-13`. Las series de la relación con EE. UU. y con Venezuela (`ter-opinion-relacion-eeuu-1997-2024`, `ter-opinion-relacion-venezuela-2010-2023`) no miden la confianza en el Estado y no se usan aquí.

#### (b) La misma revelación sube la detección del desvío en contratos

$$\Delta S_{\text{fon},t}=\beta^{rev}\,\mathrm{rev}^{\text{ext}}_{t}\quad(\text{entra en }\Omega\text{, solo con M3 en E1})$$

- **Canal:** la revelación de fuera abre procesos que suben la detección del desvío en contratos.
- **Clase:** semiendógena. **Rezago:** el de los procesos (años).
- **Parámetro:** $\beta^{rev}$ sin evidencia, en ±0,20 por revelación de exposición nacional, el mismo ancho que $\beta^{PD}$. Con E2 prendido lo lleva M3, que en `terceros.estado` fija $\hat\theta$ = 1 en el programa cuyo desvío revela una justicia extranjera.
- **Cruce:** `terceros.estado`, que trae el tamaño de los pagos admitidos (más de USD 11 millones en 2009-2014) y el costo judicial, no el efecto en la detección.
- **Se valida con:** nada todavía; `ter-odebrecht-aval-corficolombiana-2023-08-10` es un hito de sanción, no de detección.

#### (c) Descertificación y sanciones de Estados Unidos

$$\Delta L_{r,t}=-\theta_{\mathrm{cert}}\,\mathrm{Cert}_{t}$$

- **Canal:** posible golpe a la legitimidad; la única serie es la opinión sobre la relación con EE. UU. (de 44,0 % en 1997 a 82,3 % en 2003), que no separa la descertificación del Plan Colombia ni mide la confianza en el gobierno.
- **Clase:** semiendógena. **Rezago:** de 0 a 1 año.
- **Parámetro:** $\theta_{\mathrm{cert}}$ sin evidencia, en ±0,10 por año con descertificación ($\mathrm{Cert}_t$ = 1), el ancho de la sección 5.2 de `docs/CHOQUES-MOTOR.md` para terceros × opinión. Sin estudio no es cero (regla 5). Comparte el sorteo con $\beta_{\text{cert}}$ de la aprobación en M5.
- **Cruce:** `terceros.opinion` y `terceros.politica`.
- **Se valida con:** solo la dirección, hacia adelante, con LAPOP y Latinobarómetro posteriores a `ter-descertificacion-2025-2026` (15-sep-2025 y 16-sep-2026). `ter-descertificacion-y-visa-1996-1997` cae dentro de la ventana de calibración de Latinobarómetro (1996-2011) y queda solo como contexto. La extradición llega a M4 (narcotráfico), no a M6.

### Ideas y movimientos

#### (a) Estallidos y legitimidad

$$\Delta L^{c}_{r,t}=\theta_{I}\,\mathrm{Paro}_{t}$$

- **Canal:** un paro nacional grande baja la legitimidad de fondo, y el golpe se queda.
- **Clase:** semiendógena.
- **Rezago:** el mismo año, sin recuperación observada.
- **Parámetro:** $\theta_I$ sin evidencia, en ±0,171 por año con paro ($\mathrm{Paro}_t$, 0 o 1, de M5). El ancho es el extremo del IC de la caída de LAPOP dentro de la ronda de 2021, después del 28-abr (−10,2 en las Fuerzas Armadas; IC −17,1 a −3,4; `ide-confianza-lapop-2021-antes-y-durante-paro`), que también cubre el escalón de 2012-2013 (−0,124). Ese episodio queda de anclaje y ya no valida este canal. Constructo de origen: confianza en las Fuerzas Armadas, un ítem del índice.
- **Cruce:** `ideas_movimientos.opinion` (solidez media en el cruce; este término, baja).
- **Se valida con:** `ide-paro-21n-2019` e `ide-paro-nacional-2021` son entradas. El resultado de 2019-2021 (ECP de 22,7 a 15,5) es ahora patrón de calibración del filtro conjunto de los choques que coinciden, y la validación usa lo que vino después: la ECP de 2023 (15,2) y LAPOP de 2023 (30,8) frente a 2018 (35,4), sin las rondas de 2020 y 2021 de LAPOP, que se levantaron en otro modo.

#### (b) Ideas que cambian la norma

$$g_{t}=\gamma\,\Delta A^{\text{idea}}_{t},\qquad \Delta w_{C,t}=g^{+}_{t}\bigl(r_{V}+r_{A}\bigr)-g^{-}_{t}\,r_{C},\qquad \psi_{d,t}=\psi_{d}\Bigl[1+\gamma_{\psi}\bigl(A^{\text{idea}}_{t}-A^{\text{idea}}_{0}\bigr)\Bigr]$$

- **Canal:** un movimiento o una idea nueva, como la intolerancia a la corrupción, convierte vivos y arrogantes en cumplidores y endurece el reproche; su contraagenda hace lo contrario. $A^{\text{idea}}$ es el apoyo a la agenda de legalidad y anticorrupción menos el de su contraagenda, de M7.
- **Clase:** semiendógena: llega de fuera y la adopción depende del país.
- **Rezago:** escalones de 5 a 7 años y relevo de cohortes (Bass con techo móvil de M7).
- **Parámetro:** $\gamma$ sin evidencia, de 0 a $\gamma_{\max}=0{,}065/\bigl(0{,}29\,\max\lvert\Delta A^{\text{idea}}\rvert\bigr)$, el valor con el que la conversión no mueve $w_V+w_A$ más de 0,065 por año (el mayor salto anual de la tolerancia al soborno en LAPOP, 2011-2012), como $\eta$. $\gamma_\psi$ sin evidencia: exploración, acotado por la unicidad del punto fijo ($(1-n)\,\psi_{d,t}/4<1$). Peldaño 5.
- **Cruce:** `ideas_movimientos.opinion`.
- **Se valida con:** la tolerancia al soborno de LAPOP (12,4 % en 2014, 10,4 % en 2018 y 8,3 % en 2021, con el cambio de modo de 2020-2021), solo en dirección, e `ide-consulta-anticorrupcion-2018` (11,67 millones de votos, 32,06 % del censo, por debajo del umbral de un tercio) como evento.

### Natural

#### (a) Damnificados y legitimidad

$$\Delta L_{r,t}=\beta_{D}\,\mathrm{Dam}_{r,t}$$

- **Canal:** la respuesta del Estado a los damnificados puede subir o bajar la confianza.
- **Clase:** exógena.
- **Rezago:** de 0 a 3 años. $\mathrm{Dam}$ es la fracción de la población afectada al menos una vez en los últimos tres años (a lo sumo 1); la ventana es rectangular porque el estudio agrupa las rondas de 2011 a 2014 en un solo «después», y su caída al cuarto año es un artificio de ese diseño.
- **Parámetro:** $\beta_D$ sin evidencia, en ±0,55 por unidad de población damnificada (±5,5 puntos por cada 10 puntos de damnificados: el extremo del IC de la confianza en el presidente con LAPOP y el RUD, el mayor de los cinco ítems del índice).
- **Cruce:** `natural.opinion` (sin evidencia).
- **Se valida con:** ningún evento disponible: la ola invernal de 2010-2011 (`nat-nina-2010-2011`, `nat-ola-invernal-2010-2011-rud-departamentos`) ya fijó el ancho y no puede validarlo. La prueba que queda es hacia adelante (`nat-nino-2026`). El cruce natural × medios (la cobertura de un desastre sube la detección de fallas) no tiene evidencia; si M7 lo trae, entra por $C^{\text{med}}$.

#### (b) Ingreso de los damnificados y necesidad

$$\Delta n_{\text{lab},r,t}=\Delta H^{\text{perm}}_{t-1}\bigl(\mathrm{SM}_{t}\bigr)\,\bigl(1-u^{m}_{r,t}\bigr)$$

- **Canal:** la pérdida de ingreso de los damnificados deja a más ocupados por debajo del mínimo.
- **Clase:** exógena. **Rezago:** el año siguiente (la distribución de M2 es la del año anterior).
- **Parámetro:** ninguno nuevo: contabilidad, peldaño 1.
- **Cruce:** `natural.economia`.
- **Se valida con:** lo valida M2 con su distribución.

#### (c) Desvío en la reconstrucción

$$\Delta G_{\text{fon},r,t}=\beta^{G,D}\,\Delta\ln D_{r,t}\quad(\text{entra en }\Omega\text{, solo con M3 en E1})$$

- **Canal:** la contratación de emergencia de la reconstrucción ($D^{\text{emer}}$, parte de $D$, que M3 lleva como adición de la apropiación) sube la ganancia de desviar.
- **Clase:** exógena. **Rezago:** los años de la reconstrucción.
- **Parámetro:** $\beta^{G,D}$ sin cifra: exploración, peldaño 5. Ninguna fuente del catálogo mide un efecto de los recursos discrecionales sobre el desvío.
- **Cruce:** `natural.estado`, que mide la ventana institucional (5 de 5 emergencias mayores dejaron una entidad o un fondo) y la ejecución del Fondo Adaptación (de 10 a 12 % a cuatro años), no el desvío.
- **Se valida con:** nada todavía.

### Sanitario

#### (a) Pandemia, legitimidad y confianza interpersonal

$$\Delta L_{r,t}=\beta_{S}\,\mathrm{San}_{t},\qquad \Delta T^{p}_{r,t}=\beta^{p}_{S}\,\mathrm{San}_{t}$$

- **Canal:** agrupación breve en torno al gobierno y caída después.
- **Clase:** exógena.
- **Rezago:** el mismo año ($\mathrm{San}$ es el rigor del año sobre el de 2020, de 0 a 1). Son efectos de nivel: duran lo que dura el rigor.
- **Parámetro:** $\beta_S$ sin evidencia, en ±0,15: el mayor extremo de los IC del cruce entre los ítems del índice (Policía −10,75, IC −15,04 a −6,46; Fuerzas Armadas hasta −13,0; gobierno +3,6, IC −0,1 a +7,3, que es el que usa la matriz, ±7,3). $\beta^{p}_{S}$ sin evidencia, en ±0,106 (confianza interpersonal: −7,41, IC −10,64 a −4,18, en el mismo cruce y mezclada con las protestas de 2020).
- **Cruce:** `sanitario.opinion` (sin evidencia).
- **Se valida con:** ninguna serie independiente: `san-covid-19-2020-2022`, `ide-confianza-lapop-2021-antes-y-durante-paro` e `ide-caida-confianza-2019-2023` son anclaje del ancho, y la caída de 2019-2021 es patrón de calibración del filtro conjunto. Las fuentes se contradicen (LAPOP de mar-abr de 2021 no muestra caída en las Fuerzas Armadas; Latinobarómetro y la ECP, de 9 a 11 puntos).

#### (b) Caída del ingreso y necesidad

$$\Delta n_{\text{lab},r,t}=\Delta H^{\text{perm}}_{t-1}\bigl(\mathrm{SM}_{t}\bigr)\,\bigl(1-u^{m}_{r,t}\bigr)$$

- **Canal:** con el ingreso hundido (pobreza de 42,5 % en 2020), más ocupados quedan por debajo del mínimo.
- **Clase:** exógena. **Rezago:** el año siguiente.
- **Parámetro:** ninguno nuevo: contabilidad, peldaño 1.
- **Cruce:** `sanitario.economia`.
- **Se valida con:** nada propio: la informalidad de 2020-2021 no sirve de prueba porque la medición del DANE cambió en 2021.

#### (c) Contratación de emergencia

$$\Delta G_{\text{fon},r,t}=\beta^{G,D}\,\Delta\ln D_{r,t}\quad(\text{entra en }\Omega\text{, solo con M3 en E1})$$

- **Canal:** los fondos y la contratación de emergencia de la pandemia (de M3) suben la ganancia de desviar.
- **Clase:** exógena. **Rezago:** el mismo año.
- **Parámetro:** $\beta^{G,D}$ sin cifra: exploración, peldaño 5 (el mismo coeficiente de la reconstrucción).
- **Cruce:** `sanitario.estado`.
- **Se valida con:** nada todavía.

### Migratorio

#### (a) Migrantes sin permiso y regularización

$$\Delta n_{\text{lab},r,t}=\bigl(1-H^{\text{perm}}_{t-1}\bigr)\,\Delta u^{m}_{r,t},\qquad u^{m}_{r,t}=s^{m}_{r,t}\bigl(1-g^{m}_{t}\bigr)$$

- **Canal:** el migrante sin permiso no puede ser formal; la regularización lo devuelve al resto de la población, donde decide como los demás.
- **Clase:** exógeno el flujo; propia la regularización.
- **Rezago:** meses. El ETPV llegó a 29,7 % de los pre-registros el primer mes y a 87,3 % a los once (`migracion-colombia-etpv-preregistro`), pero eso es pre-registro, una cota de la adopción: la entrega del permiso llega después (supuesto de rezago).
- **Parámetro:** contabilidad con $s^{m}$ (Migración Colombia, `migracion-colombia-informe-venezolanos-2024`) y $g^{m}_t$ como serie, no como constante: 0,638 de los inscritos en el RAMV recibió PEP en 2018 (`lombardo-2021-cedlas-290-exodo-distribucion`, § 7.1) y 0,688 de los venezolanos presentes tenía PPT autorizado en jul-2024 (1.932.074 de 2.808.905; `migracion-colombia-informe-venezolanos-2024`), peldaño 1. Sin dato la informalidad de los regularizados: se recorre entre la de los nacionales y 1.
- **Cruce:** no hay cruce migratorio × M6 con parámetro; lo cubren `migratorio.estado` (regularización) y `migratorio.economia` (salarios, por M2).
- **Se valida con:** `mig-ramv-pep-2018` y `mig-etpv-2021-2023`, y el signo de Bahar, Ibáñez y Rozo: la regularización sube el empleo formal de los venezolanos (`ibanez-bahar-rozo-regularizacion`, rol de validación).

#### (b) Actitudes hacia los migrantes

- **Término:** ninguno: no llegan a la legitimidad con cifra. La actitud hacia los migrantes es una creencia de M7 (su G2), no de M6.
- **Canal:** hay niveles y no un efecto: a 14,8 % le molestaba un vecino venezolano en 2018 y a 24,6 % en 2021.
- **Clase:** exógena. **Rezago:** sin dato.
- **Cruce:** `migratorio.opinion` (solidez baja).
- **Se valida con:** `mig-actitud-venezolanos-lapop-lb-2018-2024`, solo como contexto.

### Económico externo

#### (a) Desempleo, inflación, legitimidad y confianza interpersonal

$$\Delta L_{r,t}=\beta_{U}\bigl(U_{t-1}-U_{0}\bigr)+\beta_{\pi}\bigl(\pi^{\text{inf}}_{t-1}-\pi^{\text{inf}}_{0}\bigr),\qquad \Delta T^{p}_{r,t}=\beta^{p}_{U}\bigl(U_{t-1}-U_{0}\bigr)$$

- **Canal:** la recesión, el desempleo y la inflación bajan la confianza.
- **Clase:** exógena (crisis externas, precios); el desempleo y la inflación llegan por M2.
- **Rezago:** el del año anterior en la corrida acoplada (M2 corre después de M6); contemporáneo en modo histórico, con las series observadas. Son efectos de nivel.
- **Parámetro:** $\beta_U$ sin evidencia, en ±0,039 por punto de desempleo (Latinobarómetro de 1996-2024, cálculo propio: −1,12, IC −3,87 a +1,63; en primeras diferencias cambia de signo); $\beta_{\pi}$ sin evidencia, en ±0,036 por punto de inflación (el segundo regresor de la misma regresión: −1,50, IC −3,58 a +0,57); $\beta^{p}_{U}$ sin evidencia, en ±0,019 (−0,56, IC −1,10 a −0,01 en niveles; −1,86 a +0,35 en primeras diferencias). Desempleo e inflación en puntos de 0 a 100. Constructo de origen: confianza en el gobierno y en las personas (Latinobarómetro).
- **Cruce:** `economico_externo.opinion` (sin evidencia).
- **Se valida con:** ninguna serie independiente: `eco-contagio-1998-1999` y `eco-crisis-financiera-global-2008-2009` son anclaje del ancho. Pendiente de procedencia: el ancho usa olas de 1996-2011, que también calibran la confianza; hay que reestimarlo sin esos años.

#### (b) Recesión y necesidad

$$\Delta n_{\text{lab},r,t}=\Delta H^{\text{perm}}_{t-1}\bigl(\mathrm{SM}_{t}\bigr)\,\bigl(1-u^{m}_{r,t}\bigr)$$

- **Canal:** con menos ingreso, más ocupados quedan por debajo del mínimo.
- **Clase:** exógena. **Rezago:** el año siguiente.
- **Parámetro:** ninguno nuevo: contabilidad, peldaño 1.
- **Cruce:** `economico_externo.economia`.
- **Se valida con:** lo valida M2.

#### (c) Bonanzas, regalías y desvío

$$\Delta G_{\text{fon},r,t}=\beta^{G,D}\,\Delta\ln D_{r,t}\quad(\text{entra en }\Omega\text{, solo con M3 en E1})$$

- **Canal:** más recursos discrecionales ($D$: regalías y rentas que llegan con los precios, de M3) suben la ganancia de desviar.
- **Clase:** exógenos los precios; semiendógenas las reglas de reparto. **Rezago:** el mismo año.
- **Parámetro:** $\beta^{G,D}$ sin cifra: exploración, peldaño 5.
- **Cruce:** `economico_externo.estado` (regalías por el precio).
- **Se valida con:** nada en M6. El signo de Romero y Saavedra (2021), que quitarle al municipio minero parte de sus regalías aumenta la minería ilegal (`romero-saavedra-2021-mineria-ilegal-reforma-replicacion`), serviría para validar un dominio de oro que hoy no existe. El precio de la coca llega a M4, no a M6.

## Parámetros

Rol: **libre** (se ajusta a los patrones de calibración), **anclado** (valor y rango de un estudio; no se ajusta), **derivado** (cálculo con datos), **rango de sensibilidad** (sin evidencia: intervalo ancho y marcado), **exploración** (sin cifra para decidir), **estructura** (forma, no magnitud), **supuesto**, **escenario** (eje de la malla, no incertidumbre) y **decisión de análisis** (fijada antes de calibrar). Rangos de efectos de otro país: si el estudio da un punto sin intervalo, de 0 al doble del punto (regla M0.2 del banco, que ya es el «rango duplicado» de la arquitectura: M0.3 no se aplica encima); si trae su intervalo estadístico, el ancho a cada lado se duplica (M0.3). Sin estudio, el ancho sigue la regla M0.6 (el mayor extremo de los IC del cruce entre los ítems del índice). Los ids `nota:T05` y `nota:T09` son del registro de fuentes internas (fichas), con el número de su lista de referencias.

| Símbolo | Qué es | Neutro | Bajo | Central | Alto | Unidad | Fuente | Peldaño | Rol |
|---|---|---|---|---|---|---|---|---|---|
| $\mu$ | Costo moral por unidad de legitimidad | 0 | 0 | sale de calibrar | 2,0 | unidades logit por unidad de $L$ | Hoy no se identifica con la historia nacional: con los mismos años, la pendiente de logit(evasión del IVA) sobre $L$ es negativa (−0,55 en 2008-2012 y −1,43 en 2012-2015; cálculo propio con `h1-carf-documento-tecnico-recaudo-por-gestion-2022` y `lapop-americasbarometer-colombia`). El alto es una cota de prueba, no una estimación: el rango logit de la evasión del IVA de 2005-2012 (0,393, con 2011 leído del gráfico 1; 0,370 sin 2011) sobre el del índice LAPOP de 2008-2014 (0,195). Se recorre como rango de sensibilidad mientras no pase la prueba de identificación | 4 | libre |
| $\lambda_L$ | Velocidad de ajuste de la legitimidad de fondo | 0 | 0 | sale de calibrar | 0,10 | fracción de la brecha por año | Previo de T09 (P8, n.º 15): el 0 es dato (sin recuperación en LAPOP 2013-2023 ni en la ECP 2021-2023; peldaño 4); el central y el alto son supuestos (peldaño 5). La cuña $\zeta^{L}$ absorbe cualquier trayectoria, así que la historia solo rechaza los valores altos. Se recorre como rango de sensibilidad mientras no pase la prueba de identificación | 5 | libre |
| $L_{\mathrm{cal}}$ | Constante de centrado del costo moral: la legitimidad que entra al índice en el año ancla del cumplimiento | no aplica | 0,472 | 0,472 | 0,472 | fracción de $L$ | Índice LAPOP de 5 ítems de 2011, el que entra en 2012 (`lapop-americasbarometer-colombia`; T09, tabla 1); por región, el latente de M6.15. Fija: no cambia con los escenarios | 1 | derivado |
| $\bar L_{r}$ | Nivel de largo plazo de la legitimidad (meta de M6.12; eje de escenarios) | no aplica | 0,21 | 0,330 | 0,517 | fracción de $L$ | Escenario, no estimación. Alta: 2008 (0,517; en 2008-2011, de 0,47 a 0,52). Baja: el nivel de 2023 (0,308) menos otro choque del tamaño del de 2019-2021 (razón 0,683 de la ECP), regla de T09 (P7). Base: el del año ancla de la confianza (2014) | 5 | escenario |
| $\varepsilon_{KK}$ | Caída del empleo formal manufacturero por punto de aportes de nómina (lectura A) | 0 | 0,0008 | 0,0031 | 0,0069 | fracción del empleo formal por punto de $\tau^{w}$ | `kugler-kugler-2009-payroll-taxes`, Tabla 3, p. 29 (NBER WP 13855; T05, P6.1), años noventa: −0,273 [0,084], −0,305 [0,093] y −0,384 [0,157]; regla M0.4 de M0: mediana y envolvente de los IC de 95 %. Solo manufactura formal. La lectura A (semielasticidad por punto) la respalda la aritmética del texto (−0,2725 × 10 = −2,73 %, p. 18) y la debe confirmar un tercero (T05, pendiente 12). M9 debe declarar la misma fila | 2 | anclado |
| $\omega_{\text{inf}}$ | Fracción del empleo formal perdido que pasa a la informalidad (el resto va al desempleo o a la inactividad) | sin neutro | 0 | 0,5 | 1 | fracción | Sin evidencia: Kugler y Kugler miden empleo formal, no informalidad (T05, P6.1). El central es el punto medio del intervalo. El neutro del canal es $\varepsilon_{KK}=0$ | 5 | rango de sensibilidad |
| $\iota_{\tau}$ | Si el ancla de nómina ya trae el eco de los pares (1) o es un efecto parcial (0) | sin neutro | 0 | 0 | 1 | 0 o 1 | Supuesto: Kugler y Kugler comparan plantas con cambios de tasa distintos según su riesgo, lo que da un efecto parcial (0) si absorben los choques comunes; no se verificó cómo lo hacen, así que se recorre de 0 a 1 | 5 | supuesto |
| $\beta^{\tau}$ | Pendiente de los aportes de nómina en el índice laboral (derivada en M6.7) | 0 | 0 | 0,009 | 0,040 | unidades logit por punto de $\tau^{w}$ | Cálculo propio (M6.6 y M6.7, `recalculo.py`) con la informalidad de 2012 (0,5105), $\varepsilon_{KK}$ = 0,0031, $\omega_{\text{inf}}$ = 0,5, $n$ = 0,45, $x^{N}$ = 0,9 e $\iota_{\tau}$ = 0; el intervalo recorre todos esos insumos dentro de la restricción de M6.4 | 5 | derivado |
| $n_{\text{lab}}$ | Fracción de ocupados que incumple por necesidad, provisional mientras M2 no calcule $H^{\text{perm}}$ con la GEIH | sin neutro | 0,40 | 0,45 | 0,50 | fracción de los ocupados | Sin evidencia, no verificado. El alto es «la mitad de los trabajadores gana menos de un mínimo» (Pérez Torres 2023 sobre la Misión de Empleo, pp. 11-12; `nota:T05` [26], sin zona; la prensa, [27], dice 50 % en las grandes ciudades y 70 % en lo rural). El bajo es un supuesto: si la mitad es nacional y tres de cada cuatro rurales están bajo el mínimo ([26]), en las 13 áreas la fracción es menor. El central es el punto medio. Se cuenta «menor que» el mínimo (el 40 % de los formales gana justo el mínimo; T05, P3). Restricción conjunta: $n\,x^{N}\le 0{,}9\cdot 0{,}465$ | 5 | rango de sensibilidad |
| $x^{N}_{\text{lab}}$ | Informalidad de quienes están en necesidad | sin neutro | 0,8 | 0,9 | 1 | fracción | Supuesto sin evidencia: bajo el mínimo mensual casi no hay empleo formal, pero puede haberlo de tiempo parcial (cotización por semanas; la norma no se citó aquí). El central no está en la cota. Se calcula con `dane-geih-microdatos` | 5 | supuesto |
| $b_{\mathrm{FE}}$ | Aumento de las ventas declaradas con la obligación de facturar en línea (intención de tratar, primer año) | 0 | 0 | 0,074 | 0,148 | fracción de las ventas, primer año | `bellon-2022-einvoicing-peru` (Perú: 0,074). El 0,055 (compras) y el «más de 0,12» (adopción efectiva por variables instrumentales, sin restringir al primer año) son otros estimandos y no hacen rango. De 0 al doble (M0.2) | 3 | anclado |
| $\kappa_{\mathrm{FE}}$ | Traslado de las ventas declaradas al IVA (el IVA neto descuenta los créditos de las compras) | 0 | 0 | sin cifra | 1 | fracción | Sin evidencia: la matriz (`tecnologia.fiscal`) dice que es menor que uno, sin cifra. M2 tiene el mismo parámetro: una sola fila si el canal queda en M6. Las cifras de M6.8 se dan con 1, la cota alta | 5 | rango de sensibilidad |
| $\beta^{\mathrm{FE}}$ | Pendiente de la factura en el índice del IVA (derivada en M6.8) | 0 | 0 | 0,352 | 0,811 | unidades logit por unidad de $\mathrm{FE}$ | Cálculo propio (M6.8, `recalculo.py`) con la evasión de 2019 (0,232) y $\kappa_{\mathrm{FE}}$ = 1, la cota alta del traslado (con 0,5, 0,167); el bajo corresponde a $b_{\mathrm{FE}}$ = 0 o $\kappa_{\mathrm{FE}}$ = 0 | 5 | derivado |
| $\delta_{\text{carta}}$ | Efecto de asignar una carta de la DIAN sobre pagar algo de una deuda declarada (intención de tratar) | 0 | 0,032 | 0,042 | 0,052 | probabilidad | Ortega y Scartascini (2015), IDB-WP-627, Tabla 2, p. 15 (`nota:T05` [2]; no está en el catálogo; la versión de 2020, JEBO 170: 286-300, no se leyó: T05, pendiente 1). Central sin controles (0,039 con controles). Rango: IC de 95 % aproximado con los tamaños de los grupos (control 6.776; carta 5.000), sin efecto de diseño; cálculo propio | 2 | anclado |
| $\delta_{\text{correo}}$ | Efecto de asignar un correo electrónico sobre pagar algo | 0 | 0,141 | 0,153 | 0,165 | probabilidad | Ídem (0,148 con controles; correo 5.000) | 2 | anclado |
| $\delta_{\text{visita}}$ | Efecto de asignar una visita de un funcionario sobre pagar algo | 0 | 0,123 | 0,136 | 0,149 | probabilidad | Ídem (0,133 con controles; visita 4.042). El efecto entre quienes recibieron la visita (+0,88) no se concilia con el 25 % de visitas efectivas y no se usa | 2 | anclado |
| $\delta^{\text{todo}}_{\text{carta}}$ | Efecto de asignar una carta sobre pagar toda la deuda | 0 | 0,019 | 0,026 | 0,033 | probabilidad | Ídem, pago completo (Tabla 2, p. 15; T05, P6.1); IC aproximado | 2 | anclado |
| $\delta^{\text{todo}}_{\text{correo}}$ | Efecto de asignar un correo sobre pagar toda la deuda | 0 | 0,100 | 0,110 | 0,120 | probabilidad | Ídem | 2 | anclado |
| $\delta^{\text{todo}}_{\text{visita}}$ | Efecto de asignar una visita sobre pagar toda la deuda | 0 | 0,085 | 0,095 | 0,105 | probabilidad | Ídem | 2 | anclado |
| $p_{0}$ | Pagar algo de una deuda declarada sin aviso | sin neutro | 0,05 | 0,05 | 0,05 | probabilidad | Ortega y Scartascini (2015), p. 13 (control: 335 de casi 7.000; `nota:T05` [2]) | 2 | derivado |
| $p^{\text{todo}}_{0}$ | Pagar toda la deuda sin aviso | sin neutro | 0,02 | 0,02 | 0,02 | probabilidad | Ídem, p. 13 | 2 | derivado |
| $\beta^{\mathrm{aud}}$ | Reducción de los momios del desvío por unidad de cobertura de las auditorías (positivo: entra restando en M6.1) | 0 | 0 | 0,089 | 0,200 | unidades logit por unidad de cobertura del control fiscal (fracción de entidades auditadas) | `avis-ferraz-finan-2018-audits` (Brasil: −8 % de la corrupción posterior tras haber sido auditado; cifra del resumen, la tabla no se leyó). Pasado a momios con la fuga de M3 como base: 0,085 con 2 %, 0,089 con 6 % y 0,096 con 14 %; de 0 al doble (M0.2; −16 %: hasta 0,200). Que el efecto de haber sido auditado se sume en proporción a la cobertura es un supuesto. Único rol en el sistema: M3 lo retiró de su validación | 3 | anclado |
| $\beta^{PD}$ | Detección del desvío por el rastro de los pagos por cuenta | 0 | −0,20 | 0 | 0,20 | unidades logit por unidad de $\mathrm{PD}$ | Sin evidencia (regla 5.1): el ancho de la mayor detección medida de su clase, $\beta^{\mathrm{aud}}$. Solo con M3 en E1 | 5 | rango de sensibilidad |
| $\beta^{rev}$ | Detección del desvío por una revelación de fuera | 0 | −0,20 | 0 | 0,20 | unidades logit por revelación de exposición nacional | Sin evidencia (regla 5.1): el mismo ancho. Solo con M3 en E1; con E2, M3 fija $\hat\theta$ = 1 | 5 | rango de sensibilidad |
| $\beta^{G,D}$ | Ganancia del desvío por los recursos discrecionales (emergencias y regalías) | 0 | sin cifra | sin cifra | sin cifra | unidades logit por unidad de logaritmo de $D$ | Sin evidencia de su clase: ninguna fuente del catálogo mide un efecto de los recursos discrecionales sobre el desvío. Exploración. Solo con M3 en E1 | 5 | exploración |
| $\rho_{\mathrm{rec}}$ | Reciprocidad: aumento de la desviación propia frente a la mejor respuesta de Nash por cada unidad que los otros siete reducen su extracción | 0 | 0,247 | 0,371 | 0,392 | unidades de esfuerzo por unidad | Cárdenas y Ostrom (2004), CAPRi WP 32, Tabla 1, pp. 26-27 (`nota:T09` [18]; no está en el catálogo): tres tratamientos (comunicación, regulación y etapa 1), no un intervalo; juego de bienes comunes en veredas, datos de 1998. Efecto medido en Colombia pero de otro dominio: peldaño 3 por analogía, y 5 en el paso a «puntos de incumplimiento propio por punto de los demás» (T09, resumen 4a). Se publica también la variante sin pares. Vale 0 en fondos y coca. M9 ya usa el mismo valor para su $\rho_s$, con un solo registro; falta que declare el peldaño 3 | 3 | anclado |
| $\beta^{0}_{3G}$ | Confianza en el gobierno por unidad de cobertura 3G, con internet sin censura | 0 | −0,20 | −0,10 | 0 | fracción de $L$ por unidad de cobertura | `guriev-melnikov-zhuravskaya-3g`, Tabla V (oct-2020): el central de un país sin censura, como Colombia; M0 y M1 usan el promedio global (−0,063; IC −0,104 a −0,022, Tabla I). Constructo de origen: «confía en el gobierno nacional» (Gallup, binario, media de 51 %); el traslado al índice de 5 ítems es un supuesto (peldaño 5). De 0 al doble (M0.2) | 3 | anclado |
| $\beta^{c}_{3G}$ | Término cruzado de la cobertura con la censura | 0 | 0 | 0,105 | 0,21 | fracción de $L$ por unidad de cobertura y de censura | Ídem, Tabla V; de 0 al doble. Con $\mathrm{Cens}=0$ no mueve la corrida base | 3 | anclado |
| $\mathrm{Cens}$ | Censura de internet | sin neutro | 0 | 0 | 1 | índice de 0 a 1 | Base: 0, Colombia sin censura (supuesto de T09, P7; no hay serie). El intervalo es un eje de escenario | 5 | escenario |
| $\theta_R$ | Golpe de una revelación de corrupción a la legitimidad | 0 | −0,10 | 0 | 0,10 | fracción de $L$ por unidad de $R$ | Sin evidencia: el ancho de la matriz (`terceros.opinion`, regla 5.1: ±10 puntos por unidad de exposición), que cubre el extremo del IC de la caída observada en el gobierno (−10,1). Constructo de origen: confianza en partidos y gobierno (Latinobarómetro). Sorteo comonótono con $\beta_{E}$ de M5 y $\theta^{\text{rev}}_{G}$ de M7 | 5 | rango de sensibilidad |
| $\rho_R$ | Persistencia anual de la memoria de revelaciones | 0 | 0 | sin cifra | 0,55 | por año | Sin evidencia. El techo es el mayor valor que no rechaza la serie de 2016-2018 (`latinobarometro-microdatos`, filas de `terceros.opinion`): lo que queda de la caída al año siguiente, $6{,}2\,\rho_R$ puntos, no puede pasar de 3,4. Por eso ese momento ya no cuenta como prueba. El techo anterior (0,9, de la persistencia de la protesta en `diaz-pabon-protesta-conflicto-replicacion`) se retira: es patrón de calibración de M5 y su AR(1) con tendencia sobrestima ρ | 5 | rango de sensibilidad |
| $e^{R}_{r}$ | Exposición de cada región a una revelación nacional | no aplica | 1 | 1 | 1 | fracción | Supuesto: 1 en las 6 regiones, porque no hay base de exposición regional | 5 | supuesto |
| $\theta_{\mathrm{cert}}$ | Golpe de una descertificación o sanción de EE. UU. a la legitimidad | 0 | −0,10 | 0 | 0,10 | fracción de $L$ por año con descertificación | Sin evidencia: el ancho de `docs/CHOQUES-MOTOR.md` 5.2 para terceros × opinión (±10 puntos). Sorteo comonótono con $\beta_{\text{cert}}$ de M5 | 5 | rango de sensibilidad |
| $\theta_I$ | Golpe persistente de un paro nacional | 0 | −0,171 | 0 | 0,171 | fracción de $L$ por año con paro | Sin evidencia (regla M0.6): el extremo del IC de la caída dentro de la ronda de LAPOP de 2021 después del 28-abr (Fuerzas Armadas −10,2; IC −17,1 a −3,4; `ide-confianza-lapop-2021-antes-y-durante-paro`), que cubre el escalón de 2012-2013 (−0,124; T09, P7). Ese episodio queda de anclaje y no valida | 5 | rango de sensibilidad |
| $\beta_U$ | Legitimidad por punto de desempleo | 0 | −0,039 | 0 | 0,039 | fracción de $L$ por punto de desempleo (0-100) | Sin evidencia: extremo del IC de la confianza en el gobierno frente al desempleo (−1,12; IC −3,87 a +1,63; 19 olas de `latinobarometro-microdatos`, cruce `economico_externo.opinion`). Constructo de origen: confianza en el gobierno (Latinobarómetro). Pendiente: reestimar sin los años de calibración (1996-2011) | 5 | rango de sensibilidad |
| $\beta_{\pi}$ | Legitimidad por punto de inflación | 0 | −0,036 | 0 | 0,036 | fracción de $L$ por punto de inflación anual (0-100) | Sin evidencia: el segundo regresor del mismo cruce (−1,50; IC −3,58 a +0,57) | 5 | rango de sensibilidad |
| $\beta_D$ | Legitimidad por población damnificada (al menos una vez en tres años) | 0 | −0,55 | 0 | 0,55 | fracción de $L$ por unidad de población damnificada | Sin evidencia: extremo del IC de la confianza en el presidente (+2,20; IC −1,13 a +5,53 por 10 puntos de damnificados; LAPOP 2008-2014 y el RUD, cruce `natural.opinion`), el mayor de los cinco ítems del índice. Sorteo comonótono con $\beta_{\text{nat}}$ de M5 | 5 | rango de sensibilidad |
| $\beta_S$ | Legitimidad en un año de pandemia | 0 | −0,15 | 0 | 0,15 | fracción de $L$ por año con el rigor de 2020 | Sin evidencia (regla M0.6): el mayor extremo de los IC del cruce `sanitario.opinion` entre los ítems de $L$ (Policía −10,75, IC −15,04 a −6,46; Fuerzas Armadas hasta −13,0; gobierno +3,6, IC −0,1 a +7,3). La matriz usa ±7,3, el del gobierno | 5 | rango de sensibilidad |
| $\theta_{Ex}$ | Legitimidad por intercambio fiscal (Levi) | 0 | sin cifra | sin cifra | sin cifra | fracción de $L$ por unidad de $\mathrm{Ex}$ | Ningún estudio mide su clase: exploración. Con $\mu$ = 2,0 habría trampa desde 0,87 a 0,90 y la historia la descarta desde 1,18 (cálculo propio; sección de equilibrios) | 5 | exploración |
| $\theta_V$ | Legitimidad y dominio armado | 0 | −0,073 | 0 | 0,073 | fracción de $L$ por unidad de población bajo dominio armado | Sin evidencia: ancho del diferencial de nivel de la muestra de zonas de conflicto de LAPOP 2013 frente a la nacional (Fuerzas Armadas −7,3; sin controles; T09, P8 n.º 37). Es una diferencia de nivel, no un efecto causal | 5 | rango de sensibilidad |
| $\theta_{DS}$ | Legitimidad y sanción desigual | 0 | sin cifra | sin cifra | sin cifra | fracción de $L$ por unidad de $\mathrm{DS}$ | Sin evidencia de su clase: exploración | 5 | exploración |
| $\beta_G$ | Confianza interpersonal por punto de Gini | 0 | −0,0152 | 0 | 0,0152 | fracción por punto de Gini (0-100) | Knack y Zak (2001), «Building Trust», MPRA 25055, p. 17 (`nota:T09` [24]; no está en el catálogo): −0,76 puntos por punto, entre países. La prueba de dirección con datos colombianos falla (Gini de 58,5 a 50,9 entre 1999 y 2017 y confianza de la WVS de 10,7 % a 4,5 %; T09, P7), aunque la prueba es débil. Deja de ser ancla: rango de sensibilidad simétrico, del tamaño del extremo del rango del banco para ese punto (de −0,0152 a 0), y M2 no debe leer la parte que mueve el Gini como efecto medido | 5 | rango de sensibilidad |
| $\lambda_p$ | Velocidad de ajuste de la confianza interpersonal | 0 | 0 | sin cifra | 0,10 | fracción de la brecha por año | Sin evidencia; mismo previo que $\lambda_L$, por analogía. Se recorre el rango entero | 5 | rango de sensibilidad |
| $\bar T^{p}$ | Nivel de largo plazo de la confianza interpersonal (escenario) | no aplica | 0,148 | sin cifra | 0,232 | fracción | Escenario. Bajo: 2023 sin ponderar (0,148; `latinobarometro-microdatos`, T09). Alto: 1996 (0,232; panel no reverificado). Base: el del año ancla de la confianza (2014, latente: no hubo ola) | 5 | escenario |
| $\beta^{p}_{U}$ | Confianza interpersonal por punto de desempleo | 0 | −0,019 | 0 | 0,019 | fracción por punto de desempleo | Sin evidencia (regla M0.6): extremo del IC en primeras diferencias (−1,86 a +0,35); en niveles, −0,56 (IC −1,10 a −0,01), cruce `economico_externo.opinion` | 5 | rango de sensibilidad |
| $\beta^{p}_{S}$ | Confianza interpersonal en un año de pandemia | 0 | −0,106 | 0 | 0,106 | fracción por año con el rigor de 2020 | Sin evidencia: extremo del IC de nov-2020 frente a 2018 (−7,41; IC −10,64 a −4,18), cruce `sanitario.opinion` | 5 | rango de sensibilidad |
| $\eta$ | Velocidad de imitación entre tipos | 0 | 0 | sin cifra | $\eta_{\max}$ | por unidad logit de pago y año | Sin evidencia. $\eta_{\max}$ es el valor con el que el cambio anual de $w_V+w_A$ no pasa de 0,065, el mayor salto anual de la tolerancia al soborno (EXC18) en LAPOP (+6,5 puntos en 2011-2012), con el pago ya en unidades logit. Ese ítem valida la variante con tipos solo en 2014-2021, otro periodo | 5 | rango de sensibilidad |
| $\gamma$ | Conversión de tipos por ideas nuevas | 0 | 0 | sin cifra | $\gamma_{\max}$ | por unidad de adopción neta | Sin evidencia. $\gamma_{\max}=0{,}065/(0{,}29\,\max\lvert\Delta A^{\text{idea}}\rvert)$: la conversión no mueve $w_V+w_A$ más de 0,065 por año con el mayor cambio anual de $A^{\text{idea}}$ de M7 | 5 | rango de sensibilidad |
| $\gamma_\psi$ | Endurecimiento del reproche por ideas nuevas | 0 | sin cifra | sin cifra | sin cifra | por unidad de adopción neta | Sin evidencia: exploración, acotada por la unicidad del punto fijo, $(1-n)\,\psi_{d,t}/4<1$ | 5 | exploración |
| $\kappa^{\text{ins}}_{d}$, $\kappa^{\text{con}}_{d}$ | Coerción armada según el tipo de armado | 0 | sin cifra | sin cifra | sin cifra | unidades logit por unidad de población bajo dominio | Sin evidencia: exploración con el signo abierto. El patrón reservado 26 (`f14-ch-shapiro-steele-vargas-2018-impuestos-y-conflicto-municipal`) solo valida el signo de la cadena M4 + M6; no fija nada | 5 | exploración |
| $\beta^{\pi}_{d}$, $\beta^{c}_{d}$, $\beta^{q}_{d}$ | Fiscalización no tecnológica, impunidad y severidad | 0 | sin cifra | sin cifra | sin cifra | unidades logit por unidad de logaritmo | Sin evidencia para lo no declarado: exploración. Estructura: $\beta^{q}\le\beta^{\pi}$ (`chalfin-mccrary-2017-criminal-deterrence`; `becker-1968-crime-and-punishment`) | 5 | exploración |
| $a_{d}$ | Intercepto de cada dominio | 0 | 0 | 0 | 0 | unidades logit | Fijado en 0: es colineal con la cuña $\zeta_{d,t}$, que lo absorbe | 1 | estructura |
| $\delta_{\tau}$ | Desplazamiento propio de cada tipo | 0 | sin cifra | 0 | sin cifra | unidades logit | $\delta_C=0$ por normalización; $\delta_V$, $\delta_R$ y $\delta_A$ no se identifican sin frecuencias de tipos (T05-19): exploración, 0 en la base | 5 | exploración |
| $\varphi^{j}_{\tau}$ | Qué freno mueve a cada tipo (interruptores de 0 o 1; tabla siguiente) | 1 | 0 | 1 | 1 | 0 o 1 | García Villegas (2015), *Droit et société* 91: 593-606, p. 601 (`nota:T05` [8]), y la reseña de Fariñas Dulce (2011), *Eunomía* 1, p. 187 ([9]): la sanción mueve al vivo y la legitimidad al rebelde; del arrogante el autor solo dice que cumple cuando la ley coincide con sus valores y que la policía «no necesariamente» basta (T05-19, verificación C1): sus interruptores no tienen dato | 5 | estructura |
| $\omega_{d}$ | Peso de cada dominio en el pago visible de los tipos (suman 1) | no aplica | 0,333 | 0,333 | 0,333 | fracción | Regla sin evidencia: pesos iguales en los tres dominios con decisión individual y serie (IVA, renta y laboral) | 5 | estructura |
| $\mathrm{Tol}^{\text{obs}}$ | Tolerancia declarada a evadir: cota de los tipos, $w_V+w_A\le\mathrm{Tol}\le w_V+w_R+w_A$ | sin neutro | 0,24 | 0,264 | 0,29 | fracción | Latinobarómetro 2023, P22ST de 6 a 10 (`latinobarometro-microdatos`; T05-11; IC de 95 % sin efecto de diseño). Es de toda la muestra y actitudinal (no mide conducta; posible sesgo de estilo de respuesta, T09, resumen 7); el paso al tipo no tiene dato (T05-19, peldaño 5). Sin freno moral están V y A; el rebelde sí lo tiene | 1 | derivado |
| $\epsilon$ | Piso de los cocientes de la sanción (M6.2 y M6.23) | no aplica | 0,05 | 0,05 | 0,05 | fracción del valor del año ancla | Decisión de cómputo, no evidencia: evita índices infinitos cuando una palanca vale 0 | 5 | decisión de análisis |
| $\bar x^{\mathrm{papel}}$ | Umbral de las normas de papel | no aplica | 0,3 | 0,5 | 0,7 | fracción que incumpliría | Decisión de análisis, sin evidencia; se registra en `datos/patrones.json` (por crear) antes de calibrar | 5 | decisión de análisis |
| $g^{m}_{t}$ | Fracción de los migrantes venezolanos con permiso (serie, no constante) | sin neutro | 0,638 | sin cifra | 0,688 | fracción | Dos puntos de la serie, no incertidumbre: 0,638 de los inscritos en el RAMV recibió PEP en 2018 (`lombardo-2021-cedlas-290-exodo-distribucion`, § 7.1) y 0,688 tenía PPT autorizado en jul-2024 (1.932.074 de 2.808.905; `migracion-colombia-informe-venezolanos-2024`) | 1 | derivado |
| $x^{\text{reg}}$ | Informalidad de los migrantes regularizados | sin neutro | sin cifra | sin cifra | 1 | fracción | Sin dato: se recorre entre la de los nacionales y 1 | 5 | rango de sensibilidad |
| Valores «0» | Referencias: $\pi_{d,0}$, $c_{d,0}$, $q_{d,0}$, $\tau^{w}_{0}$, $\mathrm{DS}_{0}$, $A_{r,0}$, $U_{0}$, $\pi^{\text{inf}}_{0}$, $\mathrm{Gini}_{0}$, $A^{\text{idea}}_{0}$, $p^{\mathrm{aud}}_{0}$, $\mathrm{PD}_{0}$, $D_{r,0}$ | no aplica | sin cifra | sin cifra | sin cifra | la de cada variable | El valor observado, o el latente, del año de referencia: 2012 para el cumplimiento, 2014 para la confianza, 2019 para normalizar la factura y el año de arranque en el zoom | 1 | derivado |

Interruptores de los tipos (estructura, peldaño 5):

| Tipo | Ganancia ($\varphi^{G}$) | Sanción ($\varphi^{S}$) | Costo moral ($\varphi^{M}$) | Pares ($\varphi^{P}$) | Lectura |
|---|---|---|---|---|---|
| Cumplidor (C) | 1 | 1 | 1 | 1 | Responde a todo; su desplazamiento propio vale 0 por normalización |
| Vivo (V) | 1 | 1 | 0 | 1 | Calcula costo y beneficio: «puede decidir cumplir cuando ve que la policía se acerca» |
| Rebelde (R) | 1 | 0 | 1 | 1 | No lo mueve la policía; lo mueve la legitimidad (la sanción en 0 es una inferencia: el autor dice que la policía «no alcanza») |
| Arrogante (A) | 1 | sin dato | sin dato | sin dato | Cumple cuando la ley coincide con sus valores (T05-19); esa palanca no está en M6.1, así que en la exploración sus tres interruptores se recorren de 0 a 1 |

En la configuración base los tipos están apagados (todos los interruptores en 1, un solo tipo). Al prenderlos, M6.6 garantiza que la respuesta agregada del año de normalización sea la misma. Ninguna fuente dice que la ganancia deje de pesar en algún tipo: $\varphi^{G}=1$ en todos.

## Entradas y salidas

**Entradas**

| Variable | Unidad | De dónde viene | Cuándo |
|---|---|---|---|
| Magnitudes, rangos, peldaño y procedencia de cada ancla | la de cada efecto | M0 (banco de evidencia; `datos/efectos.json` y `datos/procedencia.json` están por crear) | fuera del paso |
| Tasa de aportes sobre la nómina $\tau^{w}$ | puntos del salario | M1 (reglas: Ley 100 de 1993, Ley 1607 de 2012) | mismo año |
| Salario mínimo $\mathrm{SM}$ | pesos constantes | M1 (palanca `minWage`) | mismo año |
| Fracción de ocupados con permiso cuyo ingreso por hora, llevado a tiempo completo, es menor que el mínimo, $H^{\text{perm}}$, sobre una rejilla de salarios mínimos | fracción | M2 (pedido: hoy entrega un número nacional con el mínimo del año anterior; sin regiones, es el mismo en las 6) | año anterior |
| Migrantes en el empleo $s^{m}$ y fracción con permiso $g^{m}$ | fracción | M7 (series de migración) y M1 (PEP 2018, ETPV 2021, PPT) | mismo año |
| Fracción obligada a facturar en línea $\mathrm{FE}$, al inicio del año | fracción | M1 (escalones de la DIAN) | mismo año |
| Esfuerzo de fiscalización $\pi$ y fracción de deudores asignada a cada canal de cobro $\mathrm{cr}_k$ (suman a lo sumo 1) | % del PIB; fracción de deudores | M1 (palanca `enforcement`) | mismo año |
| Bien público efectivo per cápita $\mathrm{BPE}$ | pesos constantes por habitante | M3 | año anterior |
| Hallazgos $\mathcal{H}$ (para la tasa de revelaciones internas en escenarios) y probabilidad de auditoría $p^{\mathrm{aud}}$ (en E1, la cobertura observada del control fiscal; en E2, la probabilidad media de descubrir) | billones de pesos de 2015; fracción | M3 (M3.29) | mismo año |
| Recursos discrecionales $D$ (adiciones por emergencia y regalías) y fuga de base $\bar\varphi$ (para pasar el ancla de auditorías a momios) | billones de pesos de 2015; fracción | M3 | mismo año |
| Fracción de los pagos públicos hecha por cuenta $\mathrm{PD}$ | fracción | sin productor (integración del 5-dic: propuesta M3, canal de pago de sus programas); mientras tanto β^PD corre en exploración | mismo año |
| Carga legal $t^{\text{leg}}$ e ingreso per cápita $y$ | fracción; pesos constantes | M2 | año anterior |
| Desempleo $U$ e inflación $\pi^{\text{inf}}$ | % (puntos de 0 a 100) | M2 (ya lista a M6); en modo histórico, las series observadas del mismo año | año anterior |
| Gini | índice de 0 a 1 (M6 lo multiplica por 100) | M2 | año anterior |
| Población bajo dominio armado $A^{\text{ins}}$, $A^{\text{con}}$ | fracción | M4 (de su $\pi$ y de los pesos de población de M7); M6 no usa los homicidios ni la coca que M4 le manda | año anterior |
| Capacidad de los medios para revelar $C^{\text{med}}$ | índice de 0 a 1 | M7 | mismo año |
| Revelaciones internas de exposición nacional $N^{\text{dom}}$ (en la historia) y de fuera $\mathrm{rev}^{\text{ext}}$ | eventos con fecha (con fallo o informe oficial) | M1 (registro de eventos), fechados en el año de la primera ola posterior | mismo año |
| Descertificación $\mathrm{Cert}$ | 0 o 1 | M1 | mismo año |
| Damnificados $\mathrm{Dam}$ (afectados al menos una vez en tres años) y rigor de la pandemia $\mathrm{San}$ (rigor del año sobre el de 2020) | fracción; índice de 0 a 1 | M1 (su corrección ya los entrega a M6; los damnificados llegan en personas por departamento y M6 los pasa a fracción con la población de M7) | mismo año |
| Cobertura 3G $\mathrm{Cov}$: fracción de la población en centros poblados con 3G | fracción | M7, que convierte la cobertura municipal de M1 (MinTIC desde 2015-T4, pesada con la población de M7; antes, la trayectoria nacional de abonados repartida con la cobertura regional de 2015, marcada «supuesto») | mismo año |
| Paro nacional $\mathrm{Paro}_t$ | 0 o 1 | M5 (su corrección ya lo entrega a M6; no es su intensidad $I_t$, que está en luchas por año) | mismo año |
| Adopción neta de la agenda de legalidad y anticorrupción, $A^{\text{idea}}$ (apoyo a la agenda menos a su contraagenda) | fracción | M7 | mismo año |
| Tolerancia declarada a saltarse la ley (cota de los tipos) | fracción | M7 | mismo año |
| Reglas con su sanción (gramática ADICO) | registro | M1 | mismo año |
| Condena dado proceso $c$ y sanción desigual $\mathrm{DS}$, en modo histórico | fracción; índice | Datos del banco de M0 (Fiscalía: `fgn-procesados-v3`, cohortes desde 2010; antes, el WGI de estado de derecho de `wb-wgi-colombia` como instrumento); M6 es su dueño | mismo año |
| Modos, escenarios (ejes: $\bar L$ alta o baja, $\bar T^{p}$, $\mathrm{Cens}$) y experimentos | — | M10 | fuera del paso |

**Salidas** (M6 es el dueño de todas; contrato de la sección 2.8 de la arquitectura)

| Variable | Unidad | Rango | Neutro | Peldaño | A dónde va | Cuándo |
|---|---|---|---|---|---|---|
| Evasión del IVA y de la renta de sociedades $x_{\text{iva}}$, $x_{\text{ren}}$ | fracción del recaudo potencial | [0, 1] | la historia observada | 1 en la historia; el de cada palanca en el Δ | M2 (recaudo = tasa × base × (1 − evasión)) | mismo año |
| Informalidad laboral $x_{\text{lab}}$ y necesidad $n_{\text{lab}}$ | fracción de los ocupados | [0, 1] | la historia observada | 1 en la historia; 5 en la necesidad mientras no se calcule | M2 (distribución y aportes) y M9 (re-anclaje inicial) | mismo año |
| Pago de cartera declarada: pagar algo $p^{\text{algo}}$ y pagar todo $p^{\text{todo}}$ | fracción de los deudores | [0, 1] | 0,05 y 0,02 | 2 | M2 (recaudo por gestión: entre $p^{\text{todo}}$ y $p^{\text{algo}}$ de la deuda) | mismo año |
| Razón de momios del desvío $\Omega$ | razón | (0, ∞) | 1 | 3 en las auditorías; 5 en el resto | M3 (la aplica a los momios de su fuga solo en E1; con E2 prendido, M6.10 se apaga) | año siguiente |
| Disposición a incumplir de los cultivadores de coca $\mathrm{inc}$ | fracción | [0, 1] | la línea base de M4 | 5 | M4 (exploración) | mismo año |
| Legitimidad $L$ | fracción (índice LAPOP de 5 ítems) | [0, 1] | la historia observada, latente donde no hay dato | 1 en la historia; 5 en los choques | M4 (favorabilidad del Estado), M8 (Estado creíble) y M10 (eje de escenarios); M5 solo si se usa su variante con la legitimidad en la aprobación | año siguiente |
| Confianza interpersonal $T^{p}$ | fracción (M2 la pide en %: × 100) | [0, 1] | la historia observada | 1 en la historia; 5 en los choques | M2 (canal de productividad) y M8 | año siguiente |
| Memoria de revelaciones $R$ y revelaciones internas $\mathrm{rev}^{\text{dom}}$ | revelaciones de exposición nacional | [0, ∞) | 0 | 5 | M7 (su $R^{\text{rev}}$); M5 arma sus escándalos con las mismas entradas de M7 y M3 y no lee $R$ | año siguiente |
| Sanción desigual $\mathrm{DS}$ y capacidad judicial relativa $\kappa^{J}=c_{t}/c_{0}$ | índice | [0, 1]; (0, ∞) | lo observado; 1 | 1 en la historia; supuesto en escenarios | M7 ($\mathrm{DS}$) y M8 ($\kappa^{J}$; su corrección lo toma de la serie $c$ del banco de M0, que es lo mismo en la historia; en escenarios debe leerlo de M6) | año siguiente |
| Costo moral para `chooseInformality` $c^{\text{moral}}_{r,t}$ | unidades de costo del zoom | sin tope propio | 0 | 5 | M9 | mismo año |
| Tipos $w_\tau$, reparto por motivo $\phi_j$ y normas de papel | fracción; puntos; lista | — | tipos apagados | 5 | M10 (tablero de Q4 y Q5) y M1 (registro ADICO) | mismo año |

**Puntos del contrato.** Los que no dicen «acordado» o «resuelto» los decide el arquitecto.

1. **Dueño de la confianza.** M6 es dueño de $L$ y de $T^{p}$, porque los choques de opinión de la matriz caen en M6 y la decisión de cumplir los necesita como estado; M7 ya lo acepta en su especificación y M2 y M4 los leen de M6. Falta corregir la sección 2.7 de la arquitectura y el diagrama: la arista M7 → M6 debe decir «cobertura, ideas, capacidad de los medios y tolerancia declarada», y faltan M5 → M6 (paro), M6 → M2 (confianza interpersonal), M6 → M4 (legitimidad), M6 → M7 (revelaciones y sanción desigual), M6 → M8 (legitimidad y confianza interpersonal; su corrección ya las lee de M6) y M6 → M10.
2. **Factura electrónica, un solo canal.** M6 propone ser el dueño del efecto en el IVA (la factura deja ver ventas: es cumplimiento, no base potencial), con su $\kappa_{\mathrm{FE}}$, y que M2 quite su término de la base del IVA (puede conservarlo en la renta, donde M6 no tiene término). Mientras M2 lo conserve, $b_{\mathrm{FE}}$ = 0 en M6 en la corrida acoplada.
3. **Desvío (acordado con la corrección de M3).** M3 es dueño del desvío, de su detección modelada en E2 ($\hat\theta$), de los hallazgos, de la probabilidad de auditoría y de los recursos discrecionales, y se los entrega a M6. M6 le entrega $\Omega$, que M3 aplica a los momios de su fuga solo en E1 ($\operatorname{logit}\bar\varphi_{t}=\operatorname{logit}\bar\varphi+\ln\Omega_{t-1}$); con E2 prendido, M6.10 se apaga y el beneficio del funcionario (M3.25) no lleva término de M6. Avis, Ferraz y Finan queda con un solo rol, ancla de $\beta^{\mathrm{aud}}$ en M6, y Olken sigue como patrón reservado de M3.
4. **Pares en el zoom (acordado con la corrección de M9).** El reparto es en el tiempo: M6.18 pasa la diferencia de los frenos no monetarios, pares incluidos, entre la palanca y la base en el año de arranque, y el $\rho_s$ de M9.7 solo lo que los pares se mueven dentro de los 40 trimestres, que vale 0 en el arranque. M9 ya usa el mismo valor de Cárdenas y Ostrom (0,247-0,371-0,392); falta que declare el peldaño 3 que M6 le da ahora.
5. **Rangos de efectos de otro país (resuelto en M0).** La corrección de M0 fija la regla: un punto sin intervalo va de 0 al doble (M0.2) y M0.3 solo duplica intervalos estadísticos. M6, M5 y M7 ya la siguen.
6. **Anchos compartidos.** $\theta_R$, $\theta_{\mathrm{cert}}$ y $\beta_D$ usan el mismo ancho que términos de M5 ($\beta_E$, $\beta_{\text{cert}}$, $\beta_{\text{nat}}$) y de M7 ($\theta^{\text{rev}}_{G}$). Se tratan como constructos distintos (confianza, aprobación, agravio) con sorteos comonótonos, registrados en `datos/procedencia.json`. La alternativa es que la aprobación y el agravio lean $L$ y no sumen su propio término.
7. **Lazo con M5.** La corrección de M5 dejó la legitimidad fuera de su aprobación (solo entra en una variante que quita sus escándalos), así que en la base no hay lazo. Si se usa esa variante, el lazo legitimidad → aprobación → paro → legitimidad se cierra con un año de rezago; con el paro de 0 o 1 y $L$ recortada no diverge, pero puede encadenar golpes. Su ganancia por vuelta, $\theta_I\,\partial\Pr(\mathrm{Paro})/\partial L$, se reporta en cada corrida acoplada.

## Cómo se calibra y cómo se valida

**Corte propuesto.** La matriz de choques pone a M6 en 2005, el corte de M2, pero con ese corte M6 no tendría con qué calibrar: la evasión empieza en 2005, LAPOP en 2004 y la ECP en 2007. Se propone 2012 para el cumplimiento (la serie de la DIAN tiene un hueco natural en 2013-2014) y 2014 para la confianza, como M5. Lo decide el arquitecto.

**Calibración** (los dos libres, $\mu$ y $\lambda_L$, contra los patrones 8 y 9 y la parte de confianza del patrón 29, que hoy es de M5 y pasaría a M6; y el ajuste histórico de los choques sin evidencia):

| Patrón | Serie (id del catálogo) | Periodo |
|---|---|---|
| 8, parte de evasión: nivel y caída de la evasión del IVA | `h1-carf-documento-tecnico-recaudo-por-gestion-2022` (30,2 % en 2005 a 23,0 % en 2012; Cruz 2011 hasta 2010; 2011 y 2012 leídos del gráfico 1) | 2005-2012 |
| 8, parte de evasión: renta de sociedades | Ídem (Ávila y Cruz 2015: 39,5 % en 2007 a 34,4 % en 2012) | 2007-2012 |
| 9, parte de informalidad: 13 áreas, empresas de hasta 5 trabajadores | `dane-ech-2001-2006` y `dane-geih-microdatos` (serie `informalidad_dane_13areas_t5_2001_2014`: 54,5 % en 2001 y 51,1 % en 2012; abr-jun hasta 2006 y promedio anual desde 2007, con corte de encuesta entre 2006 y 2007) | 2001-2012 |
| 9: cotizantes a pensión sobre ocupados | `dane-geih-microdatos` (29,7 % en 2007 y 30,8 % en 2012; cálculo de T05) | 2007-2012 |
| 29, parte de confianza: índice institucional | `lapop-americasbarometer-colombia` y `observatorio-democracia-uniandes` (5 ítems desde 2008; 4 ítems en 2004-2007) | 2004-2014 |
| 29, parte de confianza: confianza en el gobierno y entre personas | `latinobarometro-microdatos` | 1996-2011 |
| Choque conjunto de 2019-2021 (patrón de calibración que propone T09, P7): filtra juntos los sorteos de $\theta_I$, $\beta_S$, $\beta_U$, $\beta_{\pi}$ y $\beta^{p}_{S}$ | `dane-ecp-microdatos` (media de 15 instituciones de 22,7 a 15,5; razón 0,683) | 2019-2021 |
| Pulso de las revelaciones: poda $\rho_R\le 0{,}55$ | `latinobarometro-microdatos`, filas de `terceros.opinion` (lo que queda a un año: −0,4; IC −3,4 a +2,6) | 2016-2018 |
| Necesidad (entrada, no patrón): ocupados con permiso e ingreso menor que el mínimo | `dane-geih-microdatos` (por calcular, 13 áreas) | 2008-2012 |

Orden: (1) el filtro de Kalman con EM ajusta las ecuaciones de observación de M6.15 con $\lambda_L$ en cada punto de la rejilla; (2) $\mu$ y $\lambda_L$ se ajustan con la prueba de estructura (cuñas fijas en su promedio) y ajuste histórico por olas; (3) las anclas no se tocan; (4) los choques sin evidencia que coinciden en el tiempo se sortean juntos y se descartan las combinaciones cuyo $\Delta L$ de 2019 a 2021, llevado a la escala de la ECP con M6.15, cae fuera del intervalo observado (implausibilidad mayor que 3). Prueba de identificación: si el intervalo posterior de 90 % de $\mu$ o de $\lambda_L$, con la cuña restringida a un proceso de varianza pequeña, no baja de la mitad del previo, ese parámetro vuelve a 0 y su mecanismo se publica como intervalo sin evidencia (regla 3 de la sección 4.5). Con la historia nacional, $\mu$ hoy no pasaría: la pendiente observada tiene el signo contrario.

**Validación** (nunca fija nada):

| Patrón | Serie | Periodo | Criterio (qué haría rechazar) |
|---|---|---|---|
| 11 (reservado): rebaja de aportes de 2012 | `f13-fernandez-villar-2017-parafiscales-informalidad`, `f13-kugler-kugler-herrera-2017-reforma-2012-formalidad`, `f13-bernal-et-al-2017-cambio-parafiscales-renta`, `f13-morales-medina-2016-reforma-2012-empleo` | 2013-2015 | El Δ del motor, con −13,5 puntos de $\tau^{w}$ solo en los tratados (43 %), debe caer dentro del IC de 95 % del metaanálisis de efectos aleatorios, en la unidad que se fije antes en `datos/patrones.json` (por crear). Cálculo previo con los centrales: +4,2 % de empleo formal en los tratados (estudios: +3,4 % y +4,3 %), pero −1,2 puntos de informalidad en los tratados frente a −4,8 (−2,3 con $\omega_{\text{inf}}$ = 1 y −4,4 en el alto de $\varepsilon_{KK}$ y $\omega_{\text{inf}}$). Si sale con el signo contrario, el canal de nómina queda en el valor del ancla y no se usa en Q7 |
| Evasión del IVA fuera de muestra | `h1-carf-documento-tecnico-recaudo-por-gestion-2022` (DIAN 2021: 20,2 % a 23,9 %) | 2015-2019 | El error absoluto medio del motor gana a los tres nulos de M0.15 (la media de 2005-2012, su tendencia lineal y la persistencia del valor de 2012), con la tolerancia $\kappa_\tau\sigma$ ($\sigma$ ≈ 1,5 puntos en 2015-2019). El criterio anterior (±3 puntos en 4 de 5 años) lo pasaban la persistencia (5 de 5) y la media (4 de 5): no contaba. Como 2015-2019 es otro método sin año común con 2005-2010, ese tramo tiene su propio nivel (M6.21) y se prueba su dinámica. Además, la cuña de 2005-2012 no explica más de la mitad de la variación ni tiene tendencia (si no, el bloque del IVA baja a contabilidad más cuña, calidad baja). Riesgo alto: la caída de 2005-2008 (de 30,2 a 23,7) no tiene causa documentada en M6 |
| Renta de sociedades fuera de muestra | Ídem (37,8 % a 31,6 %) | 2015-2019 | Igual que el IVA. El anterior (±9 puntos) lo pasaban la persistencia del valor de 2012 y la media de 2007-2012 |
| Informalidad fuera de muestra | Serie de 13 áreas oct-dic de T05 [12] (51,2 % en 2012; 47,2 % en 2015 a 46,5 % en 2019) y `ilostat-colombia-api` (contraste) | 2013-2019 | El cambio de 2012 a 2019 dentro de la misma agregación (oct-dic), con la rebaja de 2012 como entrada, debe ganar a los nulos de M0.15; el nivel no se compara entre agregaciones. Pendiente: llevar 2015-2019 a `colombia_historico.json` con la agregación de la calibración |
| Confianza institucional sin recuperación | `lapop-americasbarometer-colombia` (2016: 32,4; 2018: 35,4; 2023: 30,8; sin las rondas de 2020 y 2021, de otro modo), `dane-ecp-microdatos` (15,5 en 2021 y 15,2 en 2023), `barcas-microdatos-contrial` (−30 % en 2011-2017; patrón reservado según T09) | 2015-2023, sin 2019-2021 | Con las entradas observadas, el motor no recupera más de la mitad de la caída de 2013 hacia 2018 ni de la de 2019-2021 hacia 2023 (lo observado es casi cero). Si recupera más, se rechaza $\lambda_L$ alto. El choque de 2019-2021 ya no valida: calibra el filtro conjunto |
| Revelación desde fuera | `latinobarometro-microdatos` (filas de validación de `terceros.opinion`) | 2016-2017 | Signo negativo a seis meses en los partidos (diferencia en diferencias frente a ocho países: −5,5; IC −8,7 a −2,3). El gobierno (−5,1; IC −10,4 a +0,2) es contexto. El momento de dieciocho meses ya podó $\rho_R$ y no cuenta |
| Descertificación, solo dirección | `latinobarometro-microdatos` y `lapop-americasbarometer-colombia` posteriores a `ter-descertificacion-2025-2026` | 2025-2027 | Signo del cambio de $L$ hacia adelante; la de 1996-1997 es solo contexto |
| Tolerancia al soborno (variante con tipos) | `lapop-americasbarometer-colombia` (EXC18: 12,4 % en 2014 a 8,3 % en 2021, con 2021 de otro modo) | 2014-2021 | Dirección |
| Salario mínimo e informalidad (prueba de la necesidad) | `mondragon-velez-et-al-2010-informality` (+0,12 puntos por punto de la razón mínimo/mediana; −0,01 a 0,26) | 1984-2006 | La pendiente implícita de M6.4 cae en ese rango |
| Coerción armada (cadena M4 + M6, solo si se prende) | Patrón reservado 26 (`f14-ch-shapiro-steele-vargas-2018-impuestos-y-conflicto-municipal`) | 1988-2013 | Signo de la cadena: menos predial con dominio insurgente, más con contrainsurgente. Los $\kappa$ no toman su signo de aquí |
| Coca (cadena M4 + M6, solo si se prende) | Patrón reservado 23 (`f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica`) | 2008-2018 | Signo y orden de magnitud con el motor acoplado |
| Prospectiva con fecha | Evasión del IVA que publique la DIAN desde 2020 | 2020-2025 | Con $\mathrm{FE}_t$ y $\mathrm{San}_t$ observadas, el motor se acerca a la evasión publicada más que la corrida sin factura (error absoluto medio menor) y queda dentro de la tolerancia de M0.15. Ventanas registradas antes de ver el dato: la factura baja la evasión entre 0 y 11,4 puntos sin pares y entre 0 y 18,1 con pares |

**Contrafactuales de las fichas que M6 puede correr:**

| Pregunta (ficha) | Palanca | Qué da M6 | Etiqueta |
|---|---|---|---|
| ¿Y si la rebaja de aportes se hubiera hecho en 2011? (PND 2010; T05, P12) | $\tau^{w}$ | Δ de empleo formal con el ancla de Kugler y Kugler, y de informalidad con el supuesto $\omega_{\text{inf}}$ | efecto en el empleo formal (peldaño 2); en la informalidad, peldaño 5 |
| ¿Y si la Ley 100 no hubiera subido los aportes 9,5 puntos? (T05, P12) | $\tau^{w}$ | Ídem, con el aviso de doble conteo entre canales | ídem |
| ¿Y si se hubiera cumplido la meta de evasión del IVA de 16,5 %? (PND 2014) | $\mathrm{FE}$ y $\pi$ | Cuánta factura electrónica haría falta: la obligación completa da hasta −5,7 puntos sin pares y −9,0 con ellos (con traslado completo al IVA; 0 si no se traslada), frente a los −6,9 que pedía la meta | techo, salvo la parte de la factura (efecto de peldaño 3 con un traslado sin evidencia) |
| ¿Y si la DIAN hubiera contactado a todos los morosos declarados? (T05, P12) | $\mathrm{cr}_k$ | Pagar algo, de 5 % a cerca de 20 % con el mejor canal (el correo) asignado a todos; pagar todo, de 2 % a 13 %. Combinar canales no tiene evidencia y el efecto es de corto plazo | techo (el experimento no mide el equilibrio) |
| ¿Y si no hubiera caído la confianza institucional en 2013? (T09, P11) | $L$ fija en 0,446 | Δ de evasión e informalidad por $\mu$; si $\mu$ no se identifica, intervalo sin evidencia | techo |
| Recaudo de 1970-1978 con amnistías y evasión (PND 1970 y 1974) | $q$ y $\pi$ | Solo la dirección | exploración |
| Ajuste fiscal de 2021 con consulta previa (PND 2018) | $L$ | Sin cifra: no hay efecto medido de la consulta en la confianza | exploración |

## Modo neutro

Apagan el motor: $\mu=\lambda_L=\lambda_p=0$; $\rho_{\mathrm{rec}}=0$ (sin reproche de pares) y $\gamma_\psi=0$; $\varepsilon_{KK}=b_{\mathrm{FE}}=\kappa_{\mathrm{FE}}=0$ (con eso $\beta^{\tau}=\beta^{\mathrm{FE}}=0$); $\beta^{\pi}=\beta^{c}=\beta^{q}=0$; $\beta^{\mathrm{aud}}=\beta^{PD}=\beta^{rev}=\beta^{G,D}=0$ (con eso $\Omega=1$); $\delta_k=\delta^{\text{todo}}_k=0$ (sin efecto de los avisos); todos los términos de choque en 0 ($\beta^{0}_{3G}=\beta^{c}_{3G}=0$, $\theta_R=\theta_{\mathrm{cert}}=\theta_I=0$, $\beta_U=\beta_{\pi}=\beta_D=\beta_S=0$, $\beta^{p}_{U}=\beta^{p}_{S}=0$); $\theta_{Ex}=\theta_V=\theta_{DS}=0$ y $\beta_G=0$; $\eta=\gamma=0$ (tipos fijos y apagados); $\kappa=0$, y las cuñas de M6.20 reproduciendo lo observado. Con eso:

- M6 entrega a M2, M3 y M4 la **historia observada**: la evasión de la DIAN, la informalidad del DANE y la confianza de las encuestas (latentes donde no hay dato), sin ningún Δ.
- Los enganches quedan en su valor neutro: $c^{\text{moral}}=0$ (el zoom es el **modelo de Steven** y `node tools/regresion.js` da idéntico), $\Omega=1$ (M3 recorre su cota de fuga sin cambio) e $\mathrm{inc}=\mathrm{inc}_{0}$ (M4 sin cambio).
- Prueba de neutralidad: con todo en neutro, $L$ y $T^{p}$ son iguales a lo observado, $c^{\text{moral}}=0$, $\Omega=1$, $\mathrm{inc}=\mathrm{inc}_{0}$ y existe una cuña $\zeta_t$ para todo año con dato (lo garantiza la restricción de M6.4).
- El valor neutro solo sirve para la huella y la prueba de neutralidad; en las respuestas, lo que no tiene estudio entra como intervalo, no como cero (regla 5).

## Artificios de cómputo

| Artificio | Para qué | Costo aproximado |
|---|---|---|
| Logit binario con interacciones sociales: punto fijo por iteración amortiguada; búsqueda de todos los puntos fijos por rejilla y bisección; selección por continuidad desde el año anterior; criterio de unicidad $(1-n)\psi/4<1$ por dominio | M6.1 a M6.5 | 20 a 50 iteraciones por dominio, región y año: menos de 1 ms por año |
| Normalización exacta de las anclas por bisección, una vez por ancla y por sorteo | M6.6 a M6.8 | Despreciable |
| Filtro de Kalman y suavizador con EM (Shumway y Stoffer) para la legitimidad latente con varios instrumentos y huecos (LAPOP de 2020-2021 como instrumento aparte) | M6.15 y la calibración | 57 años × 5 instrumentos × 6 regiones: milisegundos por evaluación |
| Rejilla de 50 × 50 sobre $(\mu,\lambda_L)$ y ajuste histórico por olas (implausibilidad menor que 3), luego ABC, y la prueba de identificación | Calibrar los dos libres | 2.500 corridas de unos 10 ms: menos de 1 minuto |
| Cuñas resueltas de nuevo en cada sorteo (forma cerrada con $\rho_{\mathrm{rec}}=0$) | M6.20 | Despreciable |
| Replicador con pago esperado (softplus) y conversión sobre lo que deja la imitación; comprobación de $w\ge 0$ y $\sum w=1$ en cada paso | M6.17 | Despreciable |
| Shapley exacto sobre los motivos con cifra (hoy 5: ganancia, detección, ilegitimidad, pares y necesidad, con $2^{5}$ = 32 coaliciones; con los 8, 256), con dos referencias y la rama conectada con lo observado | M6.22 | Con 256 coaliciones × 5 dominios × 6 regiones × 57 años, unos 438.000 puntos fijos: un par de segundos en JavaScript |
| Metaanálisis de efectos aleatorios (DerSimonian y Laird) de los cuatro estudios de la rebaja de 2012 | Criterio del patrón 11 (lo corre un tercero) | Despreciable |
| Monte Carlo sobre los intervalos sin evidencia (uniformes; comonótonos los que comparten ancho con M5 y M7), con el filtro conjunto de 2019-2021, el rechazo de los sorteos que violan $n\,x^{N}\le 0{,}9\cdot 0{,}465$, y las pruebas de que $L^{c}$ y $T^{p}$ quedan en [0, 1]; cribado de Morris e índices de Sobol de la arquitectura (4.3) | Bandas y poda | Dentro del presupuesto de corridas de E0 |
| Mapa de bifurcación: puntos fijos sobre una rejilla de $(\mu,\theta_{Ex},\rho_{\mathrm{rec}})$ en el IVA y de $(n,x^{N},\rho_{\mathrm{rec}})$ en el laboral | Trampas de baja confianza (exploración) | 100 × 100 × 4 con 5.000 puntos de búsqueda: segundos |
| Curvas de Bass de M7 para la cobertura y las ideas | Entradas | Las calcula M7 |

## Debilidades y alternativas

1. **$\mu$ y $\lambda_L$ no se identifican con la historia nacional.** La evasión del IVA cae de 30,2 % (2005) a 23,0 % (2012) mientras el índice LAPOP cae de 51,7 (2008) a 44,6 (2012): con los mismos años, la pendiente implícita es negativa (−0,55 en 2008-2012 y −1,43 en 2012-2015), al revés de lo que predice el costo moral, y en 2023 la tolerancia a evadir no cambia con la confianza (diferencias de −0,05 a +0,18 con error de 0,21 a 0,26; T05-12). La cota de 2,0 es de prueba, no de evidencia. La cuña de la legitimidad absorbe cualquier trayectoria, así que $\lambda_L$ solo se rechaza arriba. Si no pasan la prueba de identificación, vuelven a 0 (regla 3 de 4.5). Alternativa: identificar $\mu$ con la variación entre regiones (LAPOP por departamento 2008-2018 frente a la informalidad por ciudad de la GEIH), por construir.
2. **Contrato.** Siete puntos (ver «Entradas y salidas»): el dueño de la confianza y las aristas que faltan, la factura electrónica, el desvío, los pares del zoom, la convención de los rangos, los anchos compartidos y el lazo con M5. El desvío, los pares del zoom y la convención de los rangos ya quedaron acordados con las correcciones de M3, M9 y M0; el resto lo decide el arquitecto.
3. **Corte de calibración.** El 2005 de la matriz deja a M6 sin datos; se proponen 2012 y 2014. También hay que mover la parte de confianza del patrón 29 de M5 a M6.
4. **La necesidad depende de un dato sin verificar.** Si la mitad de los ocupados gana menos del mínimo, casi toda la informalidad laboral sale «por necesidad» y los demás motivos pesan poco en lo laboral. Con $n$ = 0,50 y $x^{N}$ = 1 la historia desde 2013 era imposible de reproducir y aparecía una trampa laboral de 99,6 % que solo venía de esa cifra. Hoy es un intervalo con una restricción; hay que calcularla con la GEIH antes de publicarla.
5. **El ancla de nómina y la unidad del patrón 11.** Kugler y Kugler miden empleo formal manufacturero; su traslado a la informalidad ($\omega_{\text{inf}}$) y si traen el eco de los pares ($\iota_{\tau}$) no tienen dato. Con los centrales, el motor reproduce el empleo formal de la rebaja de 2012 (+4,2 % frente a +3,4 % y +4,3 %) pero solo una cuarta parte de la caída de la informalidad en los tratados (−1,2 frente a −4,8 puntos). La unidad del criterio debe fijarse antes; y la diferencia sugiere que en esos años pesó algo más que el costo (la UGPP vigila los aportes desde 2010), sin que se pueda separar.
6. **Los pares vienen de un juego.** La reciprocidad de Cárdenas y Ostrom (2004) se midió en un juego de bienes comunes en veredas (1998), no en impuestos ni en empleo, y mide la desviación frente a la mejor respuesta, no el incumplimiento propio: peldaño 3 por analogía y variante sin pares.
7. **Anclas de detección de otro país y de otro margen.** La factura electrónica viene de Perú, mide ventas declaradas y no se sabe cuánto llega al IVA; el experimento de la DIAN mide deudas ya declaradas. La fiscalización de lo no declarado, la impunidad y la severidad quedan sin cifra: Q5 no tendrá números para esos motivos hasta que haya un estudio colombiano, o hasta que se estimen con el embudo judicial de la Fiscalía (2010-2026) frente a la evasión. La auditoría viene de Brasil y de la cifra del resumen (la tabla del artículo no se leyó), y pasar de «haber sido auditado» a la cobertura del control fiscal es un supuesto.
8. **Tipos sin frecuencias.** La tipología de García Villegas es una regla de heterogeneidad, no una medición, y su lectura cultural está en disputa (Molano Sierra 2019, citado en T05). Del arrogante no hay dato de qué lo mueve, salvo una ley afín a sus valores que M6.1 no tiene. Por eso la capa de tipos es exploración y no cambia el agregado del año de normalización.
9. **Trampas solo en una franja estrecha, y en un rincón.** Aparecen si la legitimidad responde fuerte al intercambio fiscal, algo que nadie ha medido; la historia ya descarta la parte alta del rango, y el equilibrio malo es el rincón de confianza cero, cuyo nivel no se reporta.
10. **Antes de 1996 todo es latente** (sin encuestas), la evasión no existe antes de 2005 y la informalidad comparable antes de 2001 sale de un estudio que aquí es prueba (Mondragón-Vélez y otros). Para 1970-1995, M6 no da conclusiones sobre confianza (T09).
11. **Riesgos de doble conteo, y cómo se cierran:** la factura electrónica con M2 (un solo canal, punto 2 del contrato); los pares con el $\rho_s$ del zoom (reparto en el tiempo: M6 hasta el arranque, M9 dentro de los 40 trimestres); el desvío con M3 ($\Omega$ solo en E1; con E2, M3 modela su propia detección y M6.10 se apaga); la coca con el rezago espacial de M4 (sin pares en M6); el zoom con su $\theta$ recalibrado con Kugler y Kugler (solo le llega la parte no monetaria); los anchos compartidos con M5 y M7 (sorteos comonótonos); y los migrantes sin permiso en la necesidad ($H$ sin ellos).
12. **Escala regional delgada:** Latinobarómetro trae unos 200 casos por región y LAPOP de 12 a 300 por departamento. La legitimidad regional necesita encogimiento jerárquico hacia la nacional, y lo que llega de M2 es nacional.
13. **Uniformados fuera por ahora.** Q5 los incluye, pero su dominio (abusos con incentivos de alta potencia) espera a que se estime con el paquete de réplica `f14-acemoglu-fergusson-robinson-romero-vargas-2020-falsos-positivos`.
14. **Constructos y procedencia.** Los anchos de los choques de opinión salen de un ítem o de otra encuesta y su traslado a $L$ es un supuesto. Latinobarómetro hace varios papeles por periodo: calibra la confianza en 1996-2011, fija anchos con olas de 1996-2024 (pendiente reestimarlos sin los años de calibración) y, en 2016-2018, poda $\rho_R$ con su ola de 2018 y valida el signo con la de 2017; con la prueba M0.12 estricta, la validación de ese canal quedaría solo hacia adelante. BARCAS solo valida. Ortega y Scartascini, Cárdenas y Ostrom, Knack y Zak, García Villegas y Fariñas no están en el catálogo: se citan con el registro de fichas (`nota:T05`, `nota:T09`) y hay que darles id propio.
15. **Alternativas consideradas:** evasión con aversión al riesgo (Allingham y Sandmo) en vez del logit; el marco de pendiente resbaladiza en dos ejes (poder y confianza) de Kirchler y otros; contagio complejo en redes (Centola y Macy) para las normas; dinámica de opinión (Deffuant, Hegselmann y Krause); la legitimidad en escala logit en vez de recortada. Todas piden más parámetros sin evidencia; se prefirió la forma con menos.

## Preguntas para Edwin

**¿Las trampas de baja confianza deben salir en las respuestas como escenario, o solo como un mapa de exploración sin cifras?**

- **Ejemplo.** Con el reproche de los pares medido en Colombia (0,37) y el costo moral en su máximo de prueba (2,0), la evasión del IVA de 23 % tendría un segundo equilibrio, malo, si una caída de 10 % del intercambio fiscal bajara la confianza unos 9 puntos o más; si la baja 5 puntos, no hay trampa. En ese equilibrio la confianza llega a cero y la evasión queda muy por encima de la actual, pero su nivel exacto depende de supuestos del cálculo y no se puede dar. Nadie ha medido esos 5 o 9 puntos, la historia descarta que la baje 12 o más, y el costo moral mismo no se puede medir con los datos nacionales.
- **Opciones:**
  - (a) Mapa de exploración, sin cifras: dónde existiría la trampa según valores no medidos.
  - (b) Escenario en la malla de Q7, con calidad baja y la marca «sin evidencia».
  - (c) No mostrarlas.
- **Recomendación: (a).** La cifra dependería de dos parámetros sin estudio; el mapa dice qué habría que medir para saberlo.

## Verificación

Tres verificadores independientes revisaron M6 el 5-dic-2026 con tres lentes: matemática y dinámica, evidencia, y choques y acople. Cada hallazgo se revisó contra la fuente antes de aplicarlo (catálogo, matriz, T05, T09, M0, M2, M3, M4, M5, M7, M9 y `src/`), y las cifras nuevas se recalcularon con `recalculo.py`. Los hallazgos repetidos entre lentes van en una sola fila. Ninguno resultó equivocado en lo principal; donde una parte del arreglo propuesto no se siguió, la fila dice por qué.

| Hallazgo | Lente | Gravedad | Qué se hizo |
|---|---|---|---|
| Signo invertido de $\beta^{\mathrm{aud}}$ en M6.2 y M6.10: más auditoría subía el desvío; el −8 % es un cambio relativo del nivel y del haber sido auditado, no de una probabilidad | matemática; evidencia; choques y acople | alta | Correcto. $\beta^{\mathrm{aud}}$ se define positivo (la reducción de los momios) y entra restando en M6.1: con 0,10 más de cobertura, $\Omega$ = 0,991 (prueba de signo). El −8 % se pasa a momios con la fuga de M3 como base (0,085 a 0,096) y la extrapolación a la cobertura del control fiscal queda marcada como supuesto |
| Avis, Ferraz y Finan con dos roles: ancla en M6 y patrón reservado en M3 | evidencia | alta | Correcto. Lo resolvió la corrección de M3, que lo retiró de su validación: queda con un solo rol, ancla de $\beta^{\mathrm{aud}}$ en M6. No se ancló en Olken, como proponía el arreglo, porque Olken es patrón reservado de M3. Se anota que la cifra sale del resumen y que la tabla no se leyó |
| El desvío con dos decisores e interfaces que no casan ($\Omega$ frente al $m$ de M3; $p^{\mathrm{aud}}$ en otra unidad; $G_{\text{fon}}$ sin definir; términos de choque de «fon» repetidos en M3) | choques y acople | alta | Correcto. Se aplicó la opción 2 del hallazgo, la misma que ya aplicó M3: M3 es dueño del desvío, de su detección en E2, de los hallazgos y de $p^{\mathrm{aud}}$ (cobertura del control fiscal, en fracción); M6 le entrega $\Omega$, que M3 aplica a los momios de su fuga solo en E1; con E2 prendido M6.10 se apaga y M3.25 no lleva término de M6; $G_{\text{fon}}$ tiene ecuación; los términos de choque de «fon» solo actúan en E1; punto 3 del contrato |
| $x_{\text{fon}}$ era un índice igual a 1 y a la vez una fracción: $\psi_{\text{fon}}$ no se podía calcular | matemática | alta | Correcto. M6 ya no modela el nivel del desvío: $\Omega$ solo usa cambios del índice de un tipo y sin pares; el nivel de base para pasar las auditorías a momios es la fuga de M3 (de 2 % a 14 %), no un $x_{\text{fon}}$ propio |
| Doble conteo de la factura electrónica con M2 (M2.15 usa la misma cifra de Bellon en la base) | evidencia; choques y acople | alta | Correcto. Un solo canal: M6 propone ser dueño de la parte del IVA y que M2 quite su término del IVA; mientras M2 lo conserve, $b_{\mathrm{FE}}$ = 0 en M6 en la corrida acoplada; prueba de un solo canal; punto 2 del contrato y debilidad 11 |
| Dominio laboral imposible de calibrar con $n$ = 0,50 y $x^{N}$ = 1: la cuña no existe desde 2013 | matemática | alta | Correcto (2013: 0,494 < 0,50). $n$ pasa a intervalo de 0,40 a 0,50; $x^{N}$ a 0,8-0,9-1; restricción $n\,x^{N}\le 0{,}9\cdot 0{,}465$ en M6.4 y prueba de que la cuña existe en el modo neutro |
| Segundo equilibrio laboral de 99,6 % porque $\psi$ se disparaba con $x_d$ pequeño | matemática | alta | Correcto con los centrales viejos. Criterio de unicidad en M6.5 y piso de 0,05 en la normalización; con la restricción de M6.4 la pendiente máxima es 0,42 (recalculada): un solo equilibrio. No se puso el tope a $\psi$ del arreglo: con la restricción no hace falta y anularía el mapa de los pares solos |
| Las cifras de 54 % y 44 % de la trampa son el rincón $L=0$ y dependen de la referencia | matemática | alta | Correcto (recalculado: de 54 % a 69 % con $\mu$ = 2 según la referencia). Se reporta solo dónde existe la trampa y la condición cerrada de estabilidad, $(1-n)\rho_{\mathrm{rec}}+\mu\theta_{Ex}x_0<1$; el nivel salió de la sección y de la pregunta a Edwin; $L^{c}$ se recorta |
| M6.16 sumaba el desempleo y la pandemia como flujo y $T^{p}$ podía salir de [0, 1] | matemática; choques y acople | alta; media | Correcto. $T^{p}$ es ahora la parte lenta (meta con el Gini y cuña) más una capa de nivel del desempleo y la pandemia, recortada en [0, 1], como $L$ |
| M6.17: el pago $x\cdot z$ no es monótono y el replicador imitaba al de menos incentivo | matemática | alta | Correcto ($z$ = −5 paga −0,034 y $z$ = −3, −0,142). El pago es la utilidad esperada $\ln(1+e^{z^{\text{vis}}})$; $\omega_d$ y $z^{\text{vis}}$ quedan definidos |
| $L^{c}$ sin acotar; $I_t$ de «0 o 1 (o intensidad)»; lazo con M5 | matemática | media | Correcto en $L^{c}$ e $I_t$: $L^{c}$ se recorta cada año y M6 lee $\mathrm{Paro}_t$ de 0 o 1. El lazo solo existe si M5 lee $L$, y su corrección decidió no leerla salvo en una variante: queda como condicional (punto 7 del contrato) |
| La conversión por ideas usaba los pesos de antes del replicador y daba pesos negativos | matemática | media | Correcto. La conversión se aplica a lo que deja la imitación, con $g^{+}$ y $g^{-}$ en [0, 1]; ahora también va en la dirección contraria (contraagenda) |
| $\rho_R$ hasta 0,9 contradice la propia validación; el techo venía de una serie con otro rol | matemática; evidencia; choques y acople | media | Correcto. $\rho_R$ de 0 a 0,55 (con olas anuales, un año entre 2017 y 2018; el 0,67 de la lente evidencia usa año y medio); se retira el techo de la protesta; la revelación se fecha en el año de la primera ola; el momento de 18 meses deja de contar como prueba |
| Choques que coinciden en 2019-2021 sorteados por separado | matemática; choques y acople | media | Correcto. Filtro conjunto por ajuste histórico con la ECP de 2019-2021, que pasa a patrón de calibración (como propone T09), y validación con lo posterior |
| M6.9 sumaba tres brazos excluyentes, sin $\sum\mathrm{cr}_k\le 1$, y «cerca de 20 %» era un solo canal | matemática; evidencia | media | Correcto (tres canales daban 0,381). $\sum_k\mathrm{cr}_k\le 1$ con $\mathrm{cr}_k$ la fracción asignada (intención de tratar); «cerca de 20 % con el mejor canal»; efecto de corto plazo |
| Avisos de la DIAN: rangos con y sin controles, «pagó algo» frente a fracción pagada, pago completo, versión de 2020 sin leer, sin id | evidencia | media | Correcto. IC aproximados con los tamaños de los grupos (cálculo propio: 0,032-0,052; 0,141-0,165; 0,123-0,149); $p^{\text{algo}}$ y $p^{\text{todo}}$ con sus efectos; M2 recibe el recaudo entre los dos; aviso de que JEBO 2020 no se leyó; id `nota:T05` [2] |
| Identificabilidad: $a_d$ con la cuña, $\delta_\tau$, $\mu$ (pendiente observada negativa) y $\lambda_L$; cota de $\mu$ con un valor leído de gráfico | matemática; evidencia | media; baja | Correcto (pendientes recalculadas: −0,55 y −1,43). $a_d$ = 0, $\delta_C$ = 0 y los demás $\delta$ en exploración; $\mu$ y $\lambda_L$ se recorren como rango hasta pasar la prueba de identificación; la cota 2,0 queda como cota de prueba, con 2011 marcado (sin él, 0,370 y 1,90) |
| $\bar L_{r}$ hacía dos papeles (meta y centro del costo moral) | matemática | media | Correcto. M6.1 usa $L_{\mathrm{cal}}$ fija (0,472, el valor de 2011); $\bar L_{r}$ solo en M6.12, con fila propia (0,21; 0,330; 0,517) |
| Símbolos sin fila ($a_d$, $\delta_\tau$, $\omega_d$, $z^{\text{vis}}$, $\bar L_r$, $\bar T^{p}$, $e^{R}_r$, $\varphi^{G}$, $\bar x^{d}_{0}$, los «0», $\mathrm{Cens}$ sin intervalo) | matemática; evidencia; choques y acople | media; media; baja | Correcto. Filas nuevas para todos y columna $\varphi^{G}$; los «0» con sus años; el $x^{d}$ del zoom sale de M6.5 en su año de arranque; $\mathrm{Cens}$ como eje de escenario de 0 a 1 con base 0 (no como intervalo de incertidumbre, porque no hay censura que medir) |
| M6.7: el 0,015 usaba $x^{N}$ = 0,95, ausente de la tabla; el rango solo venía de $\varepsilon_{KK}$; $\iota_\tau$ = 1 sin justificar; $\omega_{\text{inf}}$ en su cota; elasticidad manufacturera | evidencia; matemática | alta; media | Correcto (recalculado: 0,0195 con $x^{N}$ = 1 y 0,105 con $n$ = 0,50). Con la tabla nueva la pendiente es 0,009 por punto, de 0 a 0,040 con todos los insumos; $\iota_\tau$ de 0 a 1 con central 0; $\omega_{\text{inf}}$ central 0,5; manufactura marcada |
| El peldaño 2 de M6.7 estaba inflado | evidencia | media | Correcto. Se parte: peldaño 2 en el empleo formal y 5 en la informalidad |
| $\varepsilon_{KK}$ distinto de la regla M0.4 | evidencia | media | Correcto. Unificado con M0.4: 0,0031 (de 0,0008 a 0,0069); la lectura A queda pendiente de un tercero; M9 debe declarar la misma fila |
| Rangos de efectos de otro país sin la regla del banco (M0.2 y M0.3) | evidencia | media | Correcto, y lo resolvió la corrección de M0: un punto sin intervalo va de 0 al doble (M0.2) y M0.3 ya no se aplica encima, solo a intervalos estadísticos. Los rangos de M6 seguían esa regla; ahora se rotulan como del banco (punto 5 del contrato), y $\beta^{c}_{3G}$ pasa de un punto a 0-0,21 |
| $\beta^{0}_{3G}$: tres centrales en tres documentos y cambio de constructo (Gallup binario frente al índice de 5 ítems) | evidencia; matemática | media | Correcto. Se declara que −0,10 es el de un país sin censura y que M0 y M1 usan el global; el traslado al índice es supuesto (peldaño 5); la ilustración usa la expansión real de 0,39 y no de 0 a 0,8 |
| $b_{\mathrm{FE}}$: «rango» que mezcla estimandos y traslado uno a uno al IVA | evidencia; matemática | media; baja | Correcto. $b_{\mathrm{FE}}$ solo 0,074 (intención de tratar), de 0 a 0,148; $\kappa_{\mathrm{FE}}$ de 0 a 1 sin evidencia; reducción de la evasión de 0 a 11,4 puntos (de 0 a 18,1 con pares) |
| $\rho_{\mathrm{rec}}$: definición y peldaño sobrevalorados | evidencia | media | Correcto. Definición de T09; peldaño 3 por analogía (5 en la traducción); tres tratamientos, no un intervalo |
| La cota de tolerancia se presentaba como estimación de los tipos «sin freno moral», con el rebelde incluido | evidencia | media | Correcto. Es una desigualdad sobre $\mathrm{Tol}^{\text{obs}}$; el paso a tipos es peldaño 5; sin freno moral solo V y A; universo distinto anotado |
| Los interruptores del arrogante contradicen la fuente | evidencia | media | Correcto. Sanción, moral y pares del arrogante «sin dato» (de 0 a 1 en la exploración); salen $\varphi^{A}$ y la sanción desigual de M6.2 |
| $n_{\text{lab}}$ citada con un id que no la respalda | evidencia | media | Correcto. Se citan [26] y [27] de T05 (`nota:T05`); intervalo de 0,40 a 0,50 sin evidencia, 13 áreas, «menor que»; el 0,45 es el punto medio |
| Fuentes sin id del catálogo y archivos que no existen (`patrones.json`, `efectos.json`, `procedencia.json`) | evidencia | media | Correcto (los tres no existen). Ids del registro de fichas; el umbral de papel es una decisión de análisis (0,3 a 0,7); «por crear» donde se nombran esos archivos |
| Criterios de validación que pasa un modelo nulo; series que no se comparan | evidencia | media | Correcto (la persistencia pasaba 5 de 5 años en el IVA y la media 4 de 5). Criterios contra los nulos de M0.15; corte entre Cruz y la DIAN marcado; informalidad en la misma agregación (oct-dic) |
| $\kappa^{\text{ins}}$ y $\kappa^{\text{con}}$ tomaban su signo del patrón reservado 26 | evidencia | media | Correcto. Exploración con el signo abierto; el patrón 26 solo valida |
| Los mismos eventos fijaban anchos y validaban ($\theta_I$, $\beta_S$, $\beta^{p}_{S}$) | evidencia; choques y acople | media | Correcto. El paro de 2021 y la caída de 2019-2021 quedan de anclaje o de calibración; la validación usa 2023 frente a 2018 y 2021, sin las rondas de LAPOP de otro modo |
| Anchos «sin evidencia» que no cubren lo observado en su propio cruce | evidencia | media | Correcto. Regla M0.6 con los ítems del índice: $\theta_I$ ±0,171, $\beta_S$ ±0,15, $\beta^{p}_{S}$ ±0,106, $\beta^{p}_{U}$ ±0,019; $\theta_V$ marcado como diferencia de nivel no causal |
| $\beta_G$ quedaba anclado aunque falla su prueba de dirección | evidencia | media | Correcto. Pasa a rango de sensibilidad simétrico, ±0,0152 (el extremo del rango del banco para Knack y Zak), con central 0, y M2 no debe leerlo como efecto medido. No se usó el −0,0228 a +0,0076 del arreglo, que suponía M0.3 encima de M0.2, regla que la corrección de M0 retiró |
| Logaritmos sin definir con palancas en cero; reglas sin sanción o fuera de los dominios | matemática | media | Correcto. Piso $\epsilon$ = 0,05 (decisión de cómputo); reglas sin sanción en el piso; sin cálculo fuera de los dominios; marca de papel en exploración mientras la sanción no tenga cifra. No hizo falta acotar $\mathrm{DS}$: ya no entra en M6.2 |
| M5 no entrega $I$ a M6 y la unidad no casa | choques y acople | media | Correcto. M6 lee $\mathrm{Paro}_t$ (0 o 1), que la corrección de M5 ya le entrega; falta la arista M5 → M6 en el diagrama |
| Dueño de $L$ y $T^{p}$ sin decidir; lectores que no la leen; aristas que faltan | choques y acople | media | Correcto. M6 es dueño (M7 ya lo acepta); $L$ va a M4, M8 y M10 (a M5 solo si la lee); $T^{p}$ va a M2 en fracción (×100); aristas pedidas en el punto 1; campo «dueno» en el JSON |
| Variables sin productor: $\mathrm{rev}^{\text{dom}}$, $R$, $\mathrm{DS}$, $c$ y $\kappa^{J}$ | choques y acople | media | Correcto. M6 es dueño de $c$ y $\mathrm{DS}$ (datos de M0 en la historia; constantes en escenarios), emite $\mathrm{DS}$ a M7, $\kappa^{J}=c_t/c_0$ a M8 (que hoy lo toma de la misma serie de M0) y $R$ a M7; $\mathrm{rev}^{\text{dom}}$ tiene ecuación (M6.14). M5, en su corrección, arma sus escándalos con las mismas entradas de M7 y M3, así que no lee $R$ |
| Entradas de M2: $H$ con el mínimo de este año, regiones y rezago del desempleo | choques y acople | media | Correcto. $H^{\text{perm}}$ sobre una rejilla de mínimos (pedido a M2); desempleo e inflación del año anterior en la corrida acoplada; lo de M2 es nacional |
| Impulsores sin productor ($\mathrm{San}$, $\mathrm{Dam}$, $\mathrm{Cens}$, PD, $D^{\text{emer}}$, $D$) | choques y acople | media | Correcto. Filas de entrada con unidad, dueño y rezago: $\mathrm{San}$ y $\mathrm{Dam}$ de M1, $\mathrm{Cens}$ como eje de escenario de M10, PD de M1 y M3, y los recursos discrecionales $D$ (con $D^{\text{emer}}$) y la probabilidad de auditoría de M3; la corrección de M1 ya lista a M6 entre sus destinatarios, y a M2 se le pide para la inflación |
| La interfaz con M4 no casa (espera $\mathrm{inc}$ en fracción y la legitimidad) | choques y acople | media | Correcto. M6.19 entrega $\mathrm{inc}$ en fracción con la línea base de M4; $L$ va a M4; sale el índice de cumplimiento local, que M4 no lee; se anota qué salidas de M4 no usa M6 |
| El reproche de los pares entraba dos veces en el zoom (M6.18 y el $\rho_s$ de M9.7) | choques y acople | media | Correcto. Se resolvió como en la corrección de M9, repartiendo en el tiempo: M6.18 pasa la diferencia pareada al arranque (pares incluidos) y el $\rho_s$ de M9 solo la desviación dentro de los 40 trimestres; $\rho_s$ ya es el mismo $\rho_{\mathrm{rec}}$; $c^{\text{moral}}$ por región; la factura no llega al zoom |
| Revelación de dic-2016 fechada antes de la ola que la ve | choques y acople | media | Correcto. Se fecha en el año de la primera ola posterior (2017) |
| $e^{R}_r$ sin definir y unidad de $R$ sin fijar | choques y acople | media | Correcto. $e^{R}_r$ = 1 en las 6 regiones (supuesto, con fila) y $R$ en unidades de un caso del tamaño del de dic-2016 |
| La descertificación quedaba en cero («ninguno») | choques y acople | media | Correcto. $\theta_{\mathrm{cert}}$ ±0,10 sin evidencia, sorteo comonótono con $\beta_{\text{cert}}$ de M5 y validación hacia adelante con 2025-2026 |
| Ideas y movimientos sin intervalo; $\Delta\psi$ con el nivel de la adopción | choques y acople | media | Correcto. $\gamma$ de 0 a $\gamma_{\max}$; $\psi_{d,t}=\psi_d[1+\gamma_\psi(A_t-A_0)]$ dentro de M6.5 y M6.1; $A^{\text{idea}}$ es la agenda menos su contraagenda |
| Términos de «fon» sin parámetro ni intervalo, con un mismo símbolo en tres sentidos | choques y acople | media | Correcto. Tres coeficientes con nombre y fila propios, neutro 0: $\beta^{PD}$ y $\beta^{rev}$ (detección) en ±0,20 sin evidencia, el ancho de las auditorías; $\beta^{G,D}$ (ganancia por recursos discrecionales) en exploración, porque ninguna fuente del catálogo mide ese efecto; $G_{\text{fon}}=\beta^{G,D}\ln(D/D_0)$. Solo actúan con M3 en E1 |
| Un mismo ancho alimenta términos de M5 y M7 con sorteos independientes | choques y acople | media | Correcto. Sorteos comonótonos (una variable uniforme por choque) y la alternativa de un solo canal (punto 6 del contrato) |
| Faltaba la inflación y el constructo de origen | choques y acople | media | Correcto. $\beta_{\pi}$ ±0,036 en M6.13; el constructo de origen va en la fuente de cada parámetro de opinión, con el traslado como supuesto. No se agregó una columna, para conservar el formato de la tabla |
| Migrantes sin permiso contados dos veces en la necesidad | matemática; choques y acople | baja | Correcto. $H^{\text{perm}}$ sin ellos; ingreso por hora de tiempo completo; año de la distribución y deflactor declarados |
| La evasión del IVA es un monto, no una probabilidad; traslado de la factura | matemática | baja | Correcto. Supuesto de equivalencia declarado en M6.3 y $\kappa_{\mathrm{FE}}$ en M6.8 |
| Dos reglas de normalización (M6.6 marginal, M6.8 finita); dominio del logit; ventana prospectiva | matemática | baja | Correcto. M6.6 pasa a la forma exacta por bisección; cota en M6.8; las dos ventanas registradas (sin y con pares) |
| Enganche al zoom: año de referencia, comparación pareada, $\theta_9$ que se cancela, solo el índice laboral | matemática | baja | Correcto. Referencia en el año de arranque; solo comparaciones pareadas; se dice que $\theta_9$ se cancela y que el término de legitimidad es común a todos los dominios |
| Modo neutro incompleto; cuña después del último dato; cuñas por sorteo | matemática; choques y acople | baja | Correcto. Lista completa, la última cuña se congela, se recalculan por sorteo (forma cerrada con $\rho_{\mathrm{rec}}=0$) y hay prueba de neutralidad |
| Shapley con varios puntos fijos | matemática | baja | Correcto. Rama conectada con lo observado y marca si alguna coalición tiene más de una raíz |
| Unidades y calendario (desempleo, Gini, damnificados, rezagos, fechas) | matemática | baja | En lo esencial, correcto: desempleo e inflación en puntos, Gini por 100, $\mathrm{Dam}$ «al menos una vez», rezago de $L$ dicho en M6.1 y revelaciones fechadas. Dos matices: M2 sí fija sus unidades (desempleo en %, Gini de 0 a 1), así que el riesgo era la conversión en M6; y la ventana de $\mathrm{Dam}$ sigue rectangular, porque el estudio agrupa 2011-2014 y no da pesos decrecientes |
| $g^{m}$ con el id equivocado y como constante | evidencia; choques y acople | baja | Correcto. Id de Lombardo y otros; $g^{m}$ como serie (0,638 en 2018 y 0,688 en 2024); el ETPV es pre-registro |
| $x^{N}$ sin base y con el central en la cota | evidencia | baja | Correcto. Supuesto con central 0,9 y su razón |
| $T^{p}$ de 1996, peldaño de $\lambda_L$ e ítems de $\eta_{\max}$ | evidencia | baja | Correcto. $T^{p}$ de 1996 ± 50 % como supuesto; $\lambda_L$ con peldaño 4 en el 0 y 5 en el resto; $\eta_{\max}$ y la validación usan el mismo ítem (EXC18) en periodos distintos |
| M6.11 atribuía las caídas solo a los paros; LAPOP de 2020-2021 de otro modo; descertificación de 1996-1997 como validación | evidencia | baja | Correcto. Paro y pandemia nombrados; LAPOP 2020-2021 como instrumento aparte y fuera de la validación; la de 1996-1997 queda como contexto |
| Roles de BARCAS y de Latinobarómetro entre documentos | evidencia | baja | En parte. BARCAS ya solo validaba en M6, lo mismo que propone T09 (el campo «usos» del catálogo no es un rol, según M0.12). Latinobarómetro: roles por periodo anotados (debilidad 14); reestimar los anchos sin 1996-2011 queda pendiente |
| Criterio prospectivo de la factura contra un contrafactual que no se observa; fecha de $\mathrm{FE}_t$ | choques y acople | baja | Correcto. Criterio sobre lo observable (mejor que la corrida sin factura) y $\mathrm{FE}_t$ al inicio del año |
| Validación de la revelación de fuera: el signo en el gobierno no es significativo; eventos omitidos | choques y acople | baja | Correcto. Signo solo en partidos (−5,5); eventos citados o descartados con su razón |
| $\mathrm{Cov}$: 3G, centros poblados y años anteriores a 2015 | choques y acople | baja | Correcto. Definición nueva y supuesto declarado para 2008-2014 |
| Contrato de ocho campos y símbolos sin fila | choques y acople | baja | Correcto en las salidas, que son de M6 (rango, neutro, peldaño, lectores y dueño); las entradas las declara su dueño |
| Cruces: lo que va a M7 y la nota de medios | choques y acople | baja | Correcto. Notas en tecnología (a), migratorio (b) y natural (a) |

## Integración (5-dic-2026)

Cambios de contrato que hizo la integración de los motores (detalle en `docs/ECUACIONES-MOTORES.md` y `datos/ecuaciones_motores.json`):

- Los pagos por cuenta no tienen productor; M2 ya declara la inflación; la cobertura 3G llega de M7.
